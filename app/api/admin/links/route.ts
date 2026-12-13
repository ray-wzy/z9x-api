import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import {
  createLink,
  deleteLink,
  getLinks,
  isSupabaseConfigured,
  updateLink,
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

// GET /api/admin/links — 列出全部链接
export async function GET() {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    return Response.json({ links: await getLinks() });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// POST /api/admin/links — 新增
export async function POST(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const body = await request.json();
    const link = await createLink({
      name: String(body.name ?? "").trim(),
      url: String(body.url ?? "").trim(),
      description: String(body.description ?? "").trim(),
      category: String(body.category ?? "其他").trim(),
      icon: String(body.icon ?? "").trim(),
      sort_order: Number(body.sort_order ?? 0),
    });
    return Response.json({ link }, { status: 201 });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// PATCH /api/admin/links — 更新
export async function PATCH(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const body = await request.json();
    if (!body.id) return Response.json({ error: "缺少 id" }, { status: 400 });
    const { id, ...patch } = body;
    await updateLink(id, patch);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

// DELETE /api/admin/links?id=xxx — 删除
export async function DELETE(request: Request) {
  if (!(await requireLogin())) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!isSupabaseConfigured) return notConfigured();
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });
    await deleteLink(id);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
