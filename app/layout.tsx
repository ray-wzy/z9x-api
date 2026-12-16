import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Rack · 资源导航 · 技术主题 · API 网关",
  description: "资源导航、技术主题与带鉴权限流的 API 网关。把常用工具放进同一个工具架。",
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
