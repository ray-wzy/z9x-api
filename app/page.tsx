import Link from "next/link";
import { getLinks, isSupabaseConfigured, type Link as NavLink } from "@/lib/supabase";
import { demoLinks } from "@/lib/demo-data";
import { LinkGrid } from "@/components/LinkGrid";

export const dynamic = "force-dynamic";

export default async function Home() {
  let links: NavLink[] = demoLinks;
  if (isSupabaseConfigured) {
    try {
      links = await getLinks();
    } catch {
      links = demoLinks;
    }
  }

  return (
    <main className="site">
      <section className="nav-hero">
        <div className="badge">开发者导航 · 技术主题 · API 网关</div>
        <h1>你的全网入口，<span className="accent">一站直达</span></h1>
        <p>常用工具、技术主题、API 网关，聚合在同一个地方。</p>
      </section>

      {!isSupabaseConfigured && (
        <div className="demo-banner">
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据 ·{" "}
          <Link href="/admin">去后台管理</Link>
        </div>
      )}

      <section className="section nav-section">
        <LinkGrid links={links} />
      </section>

      <div className="section promo-row">
        <Link href="/topics" className="promo-card">
          <div className="feature-icon">▤</div>
          <h3>技术主题</h3>
          <p>记录踩坑与思考，Markdown 写作，标签归类。</p>
          <span className="promo-link">去阅读 →</span>
        </Link>
        <Link href="/console" className="promo-card">
          <div className="feature-icon">⇄</div>
          <h3>API 网关</h3>
          <p>一个 Key 转发任意上游，鉴权、限流、凭证透传。</p>
          <span className="promo-link">去使用 →</span>
        </Link>
      </div>
    </main>
  );
}
