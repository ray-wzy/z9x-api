import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import {
  createPost,
  deletePost,
  getAllPosts,
  isSupabaseConfigured,
  updatePost,
} from "@/lib/supabase";

async function requireLogin() {
  const session = await getServerSession(authOptions);
  return Boolean(session?.user);
}

function notConfigured() {
  return Response.json(
    { error: "数据库未配置。请先在 Vercel 配置 Supabase 环境变量。" },
    { status: 503 },
  );
}

// GET /api/admin/posts — 列出全部主题（含未发布）
export async function GET() {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    return Response.json({ posts: await getAllPosts() });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// POST /api/admin/posts — 新增
export async function POST(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const body = await request.json();
    const slug = String(body.slug ?? "").trim();
    if (!slug) return Response.json({ error: "slug 不能为空" }, { status: 400 });
    const post = await createPost({
      slug,
      title: String(body.title ?? "").trim(),
      summary: String(body.summary ?? "").trim(),
      content: String(body.content ?? ""),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      cover: String(body.cover ?? "").trim(),
      published: body.published !== false,
    });
    return Response.json({ post }, { status: 201 });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// PATCH /api/admin/posts — 更新
export async function PATCH(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const body = await request.json();
    if (!body.id) return Response.json({ error: "缺少 id" }, { status: 400 });
    const { id, ...patch } = body;
    if (patch.tags && !Array.isArray(patch.tags)) patch.tags = [];
    await updatePost(id, patch);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// DELETE /api/admin/posts?id=xxx — 删除
export async function DELETE(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });
    await deletePost(id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
