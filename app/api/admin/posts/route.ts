import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  getPostsByStatus,
  isSupabaseConfigured,
  updatePost,
  type PostStatus,
} from "@/lib/supabase";
import { canDeletePost, canEditPost, getActor, hasAtLeast } from "@/lib/permission";
import { rateLimitActor } from "@/lib/rate-limit-actor";

const VALID_STATUS: PostStatus[] = ["draft", "pending", "published", "rejected"];

function notConfigured() {
  return Response.json(
    { error: "数据库未配置。请先在 Vercel 配置 Supabase 环境变量。" },
    { status: 503 },
  );
}

/**
 * GET /api/admin/posts?scope=mine|review|all
 * - creator 默认 mine（只看自己的）
 * - editor / admin 默认 all，可传 scope=review 只看待审
 */
export async function GET(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();

  const scope = new URL(request.url).searchParams.get("scope");

  try {
    let posts;
    if (!hasAtLeast(actor.role, "editor")) {
      // creator 只能看自己的
      if (!actor.profileId) return Response.json({ posts: [] });
      posts = await getPostsByAuthor(actor.profileId);
    } else if (scope === "review") {
      posts = await getPostsByStatus("pending");
    } else {
      posts = await getAllPosts();
    }
    return Response.json({ posts, role: actor.role });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

/** POST /api/admin/posts — 新建。creator 建的默认 draft，editor 以上可直接发布 */
export async function POST(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  // 邀请制：只有 admin 手动开号（存在于 profiles 表）的人才能投稿
  if (!actor.profileId) {
    return Response.json({ error: "你的账号还没有投稿权限，请联系管理员开通。" }, { status: 403 });
  }

  const limited = rateLimitActor(actor, "post:create");
  if (limited) return limited;

  try {
    const body = await request.json();
    const slug = String(body.slug ?? "").trim();
    const title = String(body.title ?? "").trim();
    if (!slug) return Response.json({ error: "slug 不能为空" }, { status: 400 });
    if (!title) return Response.json({ error: "标题不能为空" }, { status: 400 });
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return Response.json({ error: "slug 只能包含小写字母、数字和连字符" }, { status: 400 });
    }

    // 有发布权的人默认直接发布，否则存为草稿
    const status: PostStatus = hasAtLeast(actor.role, "editor") ? "published" : "draft";

    const post = await createPost({
      slug,
      title,
      summary: String(body.summary ?? "").trim(),
      content: String(body.content ?? ""),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      cover: String(body.cover ?? "").trim(),
      status,
      author_id: actor.profileId,
      reject_reason: "",
      submitted_at: null,
    });
    return Response.json({ post }, { status: 201 });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

/**
 * PATCH /api/admin/posts — 更新内容或流转状态
 * body: { id, ...fields } 或 { id, action: "submit" | "publish" | "reject" | "revert", reason? }
 */
export async function PATCH(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "post:update");
  if (limited) return limited;

  try {
    const body = await request.json();
    const id = String(body.id ?? "");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });

    const post = await getPostById(id);
    if (!post) return Response.json({ error: "主题不存在" }, { status: 404 });

    // ---------- 状态流转 ----------
    if (body.action) {
      const isReviewer = hasAtLeast(actor.role, "editor");
      const isAuthor = Boolean(actor.profileId) && post.author_id === actor.profileId;
      const now = new Date().toISOString();

      switch (body.action) {
        case "submit": {
          if (!isAuthor && !isReviewer) {
            return Response.json({ error: "只能提交自己的稿件" }, { status: 403 });
          }
          if (post.status !== "draft" && post.status !== "rejected") {
            return Response.json({ error: `当前状态 ${post.status} 不能提交审核` }, { status: 409 });
          }
          await updatePost(id, {
            status: "pending",
            submitted_at: now,
            reject_reason: "",
            reviewed_by: null,
            reviewed_at: null,
          });
          return Response.json({ ok: true, status: "pending" });
        }

        case "publish": {
          if (!isReviewer) return Response.json({ error: "没有审核权限" }, { status: 403 });
          if (post.status !== "pending" && post.status !== "draft") {
            return Response.json({ error: `当前状态 ${post.status} 不能发布` }, { status: 409 });
          }
          await updatePost(id, {
            status: "published",
            reviewed_by: actor.profileId,
            reviewed_at: now,
            reject_reason: "",
          });
          return Response.json({ ok: true, status: "published" });
        }

        case "reject": {
          if (!isReviewer) return Response.json({ error: "没有审核权限" }, { status: 403 });
          if (post.status !== "pending") {
            return Response.json({ error: "只能驳回待审稿件" }, { status: 409 });
          }
          const reason = String(body.reason ?? "").trim();
          if (!reason) return Response.json({ error: "驳回必须填写理由" }, { status: 400 });
          await updatePost(id, {
            status: "rejected",
            reject_reason: reason,
            reviewed_by: actor.profileId,
            reviewed_at: now,
          });
          return Response.json({ ok: true, status: "rejected" });
        }

        case "revert": {
          if (!isReviewer && !isAuthor) {
            return Response.json({ error: "无权操作" }, { status: 403 });
          }
          await updatePost(id, { status: "draft", reject_reason: "" });
          return Response.json({ ok: true, status: "draft" });
        }

        default:
          return Response.json({ error: "未知操作" }, { status: 400 });
      }
    }

    // ---------- 内容编辑 ----------
    if (!canEditPost(actor, post)) {
      return Response.json({ error: "无权修改这篇主题" }, { status: 403 });
    }

    const patch: Record<string, unknown> = {};
    for (const key of ["title", "summary", "content", "cover", "slug"] as const) {
      if (body[key] !== undefined) patch[key] = String(body[key]);
    }
    if (body.tags !== undefined) {
      patch.tags = Array.isArray(body.tags) ? body.tags.map(String) : [];
    }
    if (body.status !== undefined) {
      if (!VALID_STATUS.includes(body.status)) {
        return Response.json({ error: "非法状态" }, { status: 400 });
      }
      // 直接改状态只允许审核者，且受流转规则约束
      if (!hasAtLeast(actor.role, "editor")) {
        return Response.json({ error: "无权直接修改状态，请使用提交审核" }, { status: 403 });
      }
      patch.status = body.status;
    }

    if (Object.keys(patch).length === 0) {
      return Response.json({ error: "没有可更新的字段" }, { status: 400 });
    }

    await updatePost(id, patch);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

/** DELETE /api/admin/posts?id=xxx */
export async function DELETE(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "post:delete");
  if (limited) return limited;

  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });

    const post = await getPostById(id);
    if (!post) return Response.json({ error: "主题不存在" }, { status: 404 });

    if (!canDeletePost(actor, post)) {
      return Response.json({ error: "无权删除这篇主题" }, { status: 403 });
    }

    await deletePost(id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
