import Link from "next/link";
import { getLinks, getPosts, isSupabaseConfigured, type Link as NavLink, type Post } from "@/lib/supabase";
import { demoLinks, demoPosts } from "@/lib/demo-data";
import { CategoryBrowse } from "@/components/CategoryBrowse";
import { CATEGORY2_ORDER } from "@/lib/categories";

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

  return (
    <main className="c-home">
      {/* 简短英雄区：导航为主 */}
      <section className="c-hero c-hero-compact">
        <div className="c-hero-badge">技术 · 生活 · 考编</div>
        <h1>
          要用的入口，<span className="accent">一页找齐</span>
        </h1>
        <p>技术工具为主，生活服务与考编资讯为辅，三级分类，直达常用站点。</p>
      </section>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 22px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      {/* 三级分类浏览（核心） */}
      <CategoryBrowse links={links} order2={CATEGORY2_ORDER} />

      {/* 文章为辅 */}
      {latestPosts.length > 0 && (
        <section className="c-home-posts">
          <div className="c-section-head">
            <h2>文章 · 生活经验</h2>
            <Link href="/topics" className="c-section-sub" style={{ color: "var(--c-accent)" }}>
              查看全部 →
            </Link>
          </div>
          <div className="c-home-post-grid">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/topics/${post.slug}`} className="c-home-post">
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
