import {
  createLink,
  deleteLink,
  getLinks,
  isSupabaseConfigured,
  updateLink,
} from "@/lib/supabase";
import { getActor, hasAtLeast } from "@/lib/permission";
import { rateLimitActor } from "@/lib/rate-limit-actor";

function notConfigured() {
  return Response.json(
    { error: "数据库未配置。请先在 Vercel 配置 Supabase 环境变量。" },
    { status: 503 },
  );
}

/**
 * 导航链接属于站点配置，只有 admin 能增删改。
 * editor 可以读（后台列表要用），但不能写。
 */
export async function GET() {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "editor")) {
    return Response.json({ error: "没有查看权限" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();
  try {
    return Response.json({ links: await getLinks() });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "admin")) {
    return Response.json({ error: "只有管理员能添加导航链接" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "link:create");
  if (limited) return limited;

  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const url = String(body.url ?? "").trim();
    if (!name || !url) {
      return Response.json({ error: "名称和网址都不能为空" }, { status: 400 });
    }
    if (!/^https?:\/\//i.test(url)) {
      return Response.json({ error: "网址必须以 http:// 或 https:// 开头" }, { status: 400 });
    }
    const link = await createLink({
      name,
      url,
      description: String(body.description ?? "").trim(),
      category: String(body.category ?? "其他").trim() || "其他",
      category1: String(body.category1 ?? "").trim(),
      category2: String(body.category2 ?? "").trim(),
      category3: String(body.category3 ?? "").trim(),
      icon: String(body.icon ?? "").trim(),
      sort_order: Number(body.sort_order ?? 0),
    });
    return Response.json({ link }, { status: 201 });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "admin")) {
    return Response.json({ error: "只有管理员能修改导航链接" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "link:update");
  if (limited) return limited;

  try {
    const body = await request.json();
    if (!body.id) return Response.json({ error: "缺少 id" }, { status: 400 });
    const { id, ...patch } = body;
    // 只允许白名单字段，防止前端塞入任意列
    const allowed: Record<string, unknown> = {};
    for (const key of [
      "name",
      "url",
      "description",
      "category",
      "category1",
      "category2",
      "category3",
      "icon",
    ] as const) {
      if (patch[key] !== undefined) allowed[key] = String(patch[key]);
    }
    if (patch.sort_order !== undefined) allowed.sort_order = Number(patch.sort_order);
    if (Object.keys(allowed).length === 0) {
      return Response.json({ error: "没有可更新的字段" }, { status: 400 });
    }
    await updateLink(id, allowed);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "admin")) {
    return Response.json({ error: "只有管理员能删除导航链接" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "link:delete");
  if (limited) return limited;

  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });
    await deleteLink(id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
