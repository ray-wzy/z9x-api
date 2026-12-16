import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Rack · 全行业导航 · 生活工具 · API 网关",
  description: "覆盖吃喝玩乐、衣食住行与现实所需的行业网址导航，既有生活温度，也有职业纵深。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
