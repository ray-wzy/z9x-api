import { getServerSession } from "next-auth";
import type { NextRequest } from "next/server";
import { authOptions, isAdminWhitelisted } from "./auth";
import {
  getProfileByGithubId,
  type Post,
  type PostStatus,
  type Profile,
  type Role,
} from "./supabase";

export type Actor = {
  githubId: string;
  profileId: string | null;
  role: Role;
  profile: Profile | null;
};

/** 角色能力矩阵：越靠后权限越大 */
const RANK: Record<Role, number> = { creator: 1, editor: 2, admin: 3 };

export function hasAtLeast(role: Role | undefined, required: Role): boolean {
  if (!role) return false;
  return RANK[role] >= RANK[required];
}

/**
 * 从请求里解析出当前操作者。
 * 返回 null 表示未登录或账号已被禁用。
 */
export async function getActor(_req?: NextRequest): Promise<Actor | null> {
  const session = await getServerSession(authOptions);
  if (!session?.githubId) return null;
  if (session.role === "disabled") return null;

  let profile: Profile | null = null;
  try {
    profile = await getProfileByGithubId(session.githubId);
  } catch {
    profile = null;
  }
  if (profile?.status === "disabled") return null;

  const role: Role =
    isAdminWhitelisted(session.githubId) || profile?.role === "admin"
      ? "admin"
      : ((profile?.role ?? session.role ?? "creator") as Role);

  return {
    githubId: session.githubId,
    profileId: profile?.id ?? session.profileId ?? null,
    role,
    profile,
  };
}

/** 未登录 / 权限不足的标准响应体 */
export function deny(status: 401 | 403, message: string) {
  return { error: message, status };
}

/**
 * 判断当前操作者能否修改某篇文章。
 * - admin / editor：可以改全部（editor 的额外限制在审核动作里）
 * - creator：只能改自己的，且只能改 draft / rejected 状态的
 */
export function canEditPost(actor: Actor, post: Post): boolean {
  if (hasAtLeast(actor.role, "editor")) return true;
  if (actor.role !== "creator") return false;
  if (!actor.profileId || post.author_id !== actor.profileId) return false;
  return post.status === "draft" || post.status === "rejected";
}

/** creator 只能删除自己的草稿 */
export function canDeletePost(actor: Actor, post: Post): boolean {
  if (hasAtLeast(actor.role, "admin")) return true;
  if (actor.role !== "creator") return false;
  if (!actor.profileId || post.author_id !== actor.profileId) return false;
  return post.status === "draft" || post.status === "rejected";
}

/** 状态流转规则：谁能把文章从 A 推到 B */
export function canTransition(actor: Actor, from: PostStatus, to: PostStatus): boolean {
  const isReviewer = hasAtLeast(actor.role, "editor");
  switch (to) {
    case "pending":
      // 提交待审：作者本人或审核者
      return from === "draft" || from === "rejected";
    case "published":
    case "rejected":
      // 审核动作：只有 editor 及以上
      return isReviewer && from === "pending";
    case "draft":
      // 退回到草稿：作者或审核者
      return isReviewer || from === "published" || from === "pending";
    default:
      return false;
  }
}
