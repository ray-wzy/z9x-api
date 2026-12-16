import Link from "next/link";
import { getLinks, getPosts, isSupabaseConfigured, type Link as NavLink, type Post } from "@/lib/supabase";
import { demoLinks, demoPosts } from "@/lib/demo-data";
import { LinkGrid } from "@/components/LinkGrid";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  let links: NavLink[] = demoLinks;
  let posts: Post[] = demoPosts;

  if (isSupabaseConfigured) {
    try {
      [links, posts] = await Promise.all([getLinks(), getPosts()]);
    } catch {
      links = demoLinks;
      posts = demoPosts;
    }
  }

  // 分类聚合
  const cats = Array.from(
    links.reduce((m, l) => {
      const c = m.get(l.category) ?? { name: l.category, count: 0, icon: l.icon || l.name.slice(0, 1).toUpperCase() };
      c.count += 1;
      m.set(l.category, c);
      return m;
    }, new Map<string, { name: string; count: number; icon: string }>()),
  ).map(([, v]) => v);

  const latestPosts = posts.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="c-hero">
        <div className="c-hero-badge">资源导航 · 技术主题 · API 网关</div>
        <h1>
          把工具摆上架，<span className="accent">一站直达</span>
        </h1>
        <p>精选开发工具、技术主题、API 网关，收进同一个工具架。找东西不再东翻西找。</p>
      </section>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 22px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      {/* 统计条 */}
      <div className="c-stats">
        <div className="c-stat">
          <div className="c-stat-n accent">{links.length}</div>
          <div className="c-stat-l">导航资源</div>
        </div>
        <div className="c-stat">
          <div className="c-stat-n">{cats.length}</div>
          <div className="c-stat-l">资源分类</div>
        </div>
        <div className="c-stat">
          <div className="c-stat-n">{posts.length}</div>
          <div className="c-stat-l">技术主题</div>
        </div>
        <div className="c-stat">
          <div className="c-stat-n">1</div>
          <div className="c-stat-l">API 网关</div>
        </div>
      </div>

      {/* 分类跳转 */}
      {cats.length > 0 && (
        <section>
          <div className="c-section-head">
            <h2>资源分类</h2>
            <span className="c-section-sub">点击筛选下方链接</span>
          </div>
          <div className="c-cats">
            {cats.map((c) => (
              <Link key={c.name} href={`/?cat=${encodeURIComponent(c.name)}`} className="c-cat-card">
                <div className="c-cat-card-top">
                  <span className="c-cat-card-ico">{c.icon}</span>
                  <span className="c-cat-card-count">{c.count} 个</span>
                </div>
                <div className="c-cat-card-name">{c.name}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 工具导航 */}
      <section style={{ marginBottom: 34 }}>
        <div className="c-section-head">
          <h2>工具导航</h2>
          <span className="c-section-sub">共 {links.length} 个入口</span>
        </div>
        <LinkGrid links={links} initialCategory={cat} />
      </section>

      {/* 最新主题 */}
      {latestPosts.length > 0 && (
        <section style={{ marginBottom: 34 }}>
          <div className="c-section-head">
            <h2>最新主题</h2>
            <Link href="/topics" className="c-section-sub" style={{ color: "var(--c-accent)" }}>
              查看全部 →
            </Link>
          </div>
          <div className="post-list">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/topics/${post.slug}`} className="post-card">
                <div className="post-meta">
                  <span>{new Date(post.created_at).toLocaleDateString("zh-CN")}</span>
                  {post.tags?.length > 0 && (
                    <span className="post-tags">
                      {post.tags.map((t) => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </span>
                  )}
                </div>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <span className="post-more">阅读全文 →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 专题 */}
      <section>
        <div className="c-section-head">
          <h2>更多</h2>
        </div>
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
      </section>
    </main>
  );
}
