import {
  isSupabaseConfigured,
  listProfiles,
  setProfileRole,
  setProfileStatus,
  type Role,
} from "@/lib/supabase";
import { getActor, hasAtLeast } from "@/lib/permission";
import { rateLimitActor } from "@/lib/rate-limit-actor";

const ROLES: Role[] = ["admin", "editor", "creator"];

function notConfigured() {
  return Response.json({ error: "数据库未配置。" }, { status: 503 });
}

/** GET /api/admin/users — 用户列表（仅 admin） */
export async function GET() {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "admin")) {
    return Response.json({ error: "只有管理员能管理用户" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();
  try {
    return Response.json({ profiles: await listProfiles(), me: actor.profileId });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

/**
 * PATCH /api/admin/users
 * body: { id, role?: Role, status?: "active" | "disabled" }
 */
export async function PATCH(request: Request) {
  const actor = await getActor();
  if (!actor) return Response.json({ error: "请先登录" }, { status: 401 });
  if (!hasAtLeast(actor.role, "admin")) {
    return Response.json({ error: "只有管理员能管理用户" }, { status: 403 });
  }
  if (!isSupabaseConfigured) return notConfigured();

  const limited = rateLimitActor(actor, "user:update");
  if (limited) return limited;

  try {
    const body = await request.json();
    const id = String(body.id ?? "");
    if (!id) return Response.json({ error: "缺少 id" }, { status: 400 });

    // 防止管理员把自己降权或封禁，导致无人可管
    if (id === actor.profileId) {
      return Response.json({ error: "不能修改自己的角色或状态" }, { status: 400 });
    }

    if (body.role !== undefined) {
      if (!ROLES.includes(body.role)) {
        return Response.json({ error: "非法角色" }, { status: 400 });
      }
      await setProfileRole(id, body.role);
    }
    if (body.status !== undefined) {
      if (body.status !== "active" && body.status !== "disabled") {
        return Response.json({ error: "非法状态" }, { status: 400 });
      }
      await setProfileStatus(id, body.status);
    }
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
