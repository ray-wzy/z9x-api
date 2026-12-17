import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteShell } from "@/components/SiteShell";
import { getLinks, isSupabaseConfigured } from "@/lib/supabase";
import { CATEGORY_ORDER } from "@/lib/nav-categories";
import { demoLinks } from "@/lib/demo-data";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Rack · 全行业导航 · 生活工具 · API 网关",
  description: "覆盖吃喝玩乐、衣食住行与现实所需的行业网址导航，既有生活温度，也有职业纵深。",
};

/** 左侧导航用到的分类快照：分类名，按首页展示顺序排列 */
export type NavCategory = { name: string };

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  let categories: NavCategory[] = [];

  try {
    const links = isSupabaseConfigured ? await getLinks() : demoLinks;
    const names = [...new Set(links.map((l) => l.category || "其他"))];
    categories = names
      .map((name) => ({ name }))
      .sort((a, b) => {
        const ia = CATEGORY_ORDER.indexOf(a.name);
        const ib = CATEGORY_ORDER.indexOf(b.name);
        if (ia === -1 && ib === -1) return 0;
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
  } catch {
    categories = [];
  }

  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          <SiteShell categories={categories}>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
