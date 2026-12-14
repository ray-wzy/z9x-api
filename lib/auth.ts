import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { getProfileByGithubId, upsertProfile, type Role } from "./supabase";

/**
 * 超管白名单：在环境变量 ADMIN_GITHUB_IDS 里用逗号分隔填 GitHub 数字 ID。
 * 命中者无论数据库里是什么角色，一律视为 admin。
 * 这是"即使数据库被清空也能重新拿回控制权"的兜底通道。
 */
export function getAdminGithubIds(): string[] {
  return (process.env.ADMIN_GITHUB_IDS ?? "")
    .split(/[,，\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isAdminWhitelisted(githubId?: string | null): boolean {
  if (!githubId) return false;
  return getAdminGithubIds().includes(String(githubId));
}

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/" },
  callbacks: {
    async signIn({ user, account, profile }) {
      // 登录即建档：第一次登录自动在 profiles 建一条 creator 记录，
      // 若命中白名单则直接授予 admin。之后每次登录刷新昵称头像。
      const githubId = account?.providerAccountId ?? (profile as { id?: number })?.id?.toString();
      if (!githubId) return true;

      const whitelisted = isAdminWhitelisted(githubId);
      try {
        const existing = await getProfileByGithubId(githubId);
        if (existing?.status === "disabled") return false; // 被封禁的账号直接拒绝登录
        const fresh = await upsertProfile({
          github_id: githubId,
          name: user.name ?? "",
          avatar: user.image ?? "",
          email: user.email ?? "",
        });
        // 白名单兜底：数据库里不是 admin 就提升上去
        if (whitelisted && fresh.role !== "admin") {
          const { setProfileRole } = await import("./supabase");
          await setProfileRole(fresh.id, "admin");
        }
      } catch {
        // 数据库未配置时不影响登录本身
      }
      return true;
    },

    async jwt({ token, user, account }) {
      const githubId = account?.providerAccountId ?? (token.githubId as string | undefined);
      if (githubId) token.githubId = githubId;

      // 每次刷新 token 都回查角色，保证降权/封禁能及时生效
      if (token.githubId) {
        try {
          const p = await getProfileByGithubId(String(token.githubId));
          const role: Role =
            isAdminWhitelisted(String(token.githubId)) || p?.role === "admin"
              ? "admin"
              : (p?.role ?? "creator");
          token.role = p?.status === "disabled" ? "disabled" : role;
          token.profileId = p?.id ?? null;
          token.profileName = p?.name ?? user?.name ?? "";
        } catch {
          token.role = isAdminWhitelisted(String(token.githubId)) ? "admin" : "creator";
        }
      }
      return token;
    },

    async session({ session, token }) {
      session.githubId = (token.githubId as string) ?? null;
      session.role = (token.role as string) ?? "creator";
      session.profileId = (token.profileId as string) ?? null;
      return session;
    },
  },
};
