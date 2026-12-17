import Link from "next/link";
import { getLinks, getPosts, isSupabaseConfigured, type Link as NavLink, type Post } from "@/lib/supabase";
import { demoLinks, demoPosts } from "@/lib/demo-data";
import { CategoryBrowse } from "@/components/CategoryBrowse";
import { CATEGORY_ORDER } from "@/lib/nav-categories";

export const dynamic = "force-dynamic";

export default async function Home() {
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

  const latestPosts = posts.slice(0, 2);
  const catCount = new Set(links.map((l) => l.category || "其他")).size || CATEGORY_ORDER.length;

  return (
    <main className="c-home">
      {/* 英雄区：短标语 + 数字 */}
      <section className="c-hero c-hero-compact">
        <div className="c-hero-badge"><span className="c-live-dot" /> 精选资源导航</div>
        <h1>
          常用入口，<span className="accent">一页直达</span>
        </h1>
        <p>按栏目分好类，点开就走。</p>
        <div className="c-hero-stats">
          <span><b>{catCount}</b> 个分类</span>
          <span className="c-hero-stats-sep" />
          <span><b>{links.length}</b> 个入口</span>
          <span className="c-hero-stats-sep" />
          <span><b>{CATEGORY_ORDER.length}</b> 个栏目体系</span>
        </div>
      </section>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 22px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      {/* 一级分类浏览（核心） */}
      <CategoryBrowse links={links} />

      {/* 文章为辅 */}
      {latestPosts.length > 0 && (
        <section className="c-home-posts">
          <div className="c-section-head">
            <h2><span className="c-section-ico" aria-hidden>✎</span> 最近更新</h2>
            <Link href="/topics" className="c-section-sub">
              全部文章 <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="c-home-post-grid">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/topics/${post.slug}`} className="c-home-post">
                <span className="c-home-post-ico" aria-hidden>▤</span>
                <span className="c-home-post-date">
                  {new Date(post.created_at).toLocaleDateString("zh-CN")}
                </span>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
