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
    <main className="ed-home">
      {/* 编辑式封面 */}
      <header className="ed-cover">
        <div className="ed-cover-meta">
          <span>RACK · 网址索引</span>
          <span>按用途编排 / {new Date().getFullYear()}</span>
        </div>
        <h1 className="ed-cover-title">
          常用入口，<br />
          <em>一页找齐。</em>
        </h1>
        <div className="ed-cover-foot">
          <p>从写代码到过日子，分好类，点开就走。</p>
          <div className="ed-cover-stats">
            <span><b>{String(catCount).padStart(2, "0")}</b> 分类</span>
            <span><b>{links.length}</b> 入口</span>
          </div>
        </div>
      </header>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 26px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      {/* 目录本体 */}
      <CategoryBrowse links={links} />

      {/* 文章为辅 */}
      {latestPosts.length > 0 && (
        <section className="ed-notes">
          <div className="ed-notes-head">
            <h2>最近更新</h2>
            <Link href="/topics">全部文章 <span aria-hidden>↗</span></Link>
          </div>
          <div className="ed-notes-list">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/topics/${post.slug}`} className="ed-note">
                <span className="ed-note-date">
                  {new Date(post.created_at).toLocaleDateString("zh-CN")}
                </span>
                <span className="ed-note-title">{post.title}</span>
                <span className="ed-note-summary">{post.summary}</span>
                <span className="ed-note-arrow" aria-hidden>↗</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
