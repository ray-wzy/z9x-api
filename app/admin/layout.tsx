import { redirect } from "next/navigation";
import { getActor, hasAtLeast } from "@/lib/permission";
import { isSupabaseConfigured, getPostsByStatus } from "@/lib/supabase";
import { AdminShell } from "@/components/AdminShell";
import type { Role } from "@/lib/supabase";
import "./admin.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "管理后台 · z9x-api",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const actor = await getActor();
  // 未登录时跳顶层登录页（不在 /admin 段内，避免布局递归）
  if (!actor) redirect("/signin");

  // 待审数量：只有审核者需要，creator 不用查
  let pendingCount = 0;
  if (hasAtLeast(actor.role, "editor") && isSupabaseConfigured) {
    try {
      pendingCount = (await getPostsByStatus("pending")).length;
    } catch {
      pendingCount = 0;
    }
  }

  return (
    <AdminShell
      role={actor.role as Role}
      name={actor.profile?.name ?? ""}
      avatar={actor.profile?.avatar ?? ""}
      pendingCount={pendingCount}
    >
      {children}
    </AdminShell>
  );
}
