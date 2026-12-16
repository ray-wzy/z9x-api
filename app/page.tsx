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
    <main>
      <section className="nav-hero" style={{ padding: "20px 0 28px", textAlign: "left" }}>
        <div className="badge">资源导航 · 技术主题 · API 网关</div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 38px)" }}>
          把工具摆上架，<span className="accent">一站直达</span>
        </h1>
        <p>精选开发工具、技术主题、API 网关，收进同一个工具架。</p>
      </section>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 20px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      <section style={{ marginBottom: 28 }}>
        <div className="c-section-head">
          <h2>工具导航</h2>
          <span className="c-section-sub">共 {links.length} 个入口</span>
        </div>
        <LinkGrid links={links} />
      </section>

      <section className="c-section-head">
        <h2>专题</h2>
      </section>
      <div className="promo-row">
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
