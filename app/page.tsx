import Link from "next/link";
import { getLinks, getPosts, isSupabaseConfigured, type Link as NavLink, type Post } from "@/lib/supabase";
import { demoLinks, demoPosts } from "@/lib/demo-data";
import { CategoryBrowse } from "@/components/CategoryBrowse";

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

  const latestPosts = posts.slice(0, 3);

  return (
    <main className="nv-home">
      <header className="nv-hero">
        <h1>常用入口，一页找齐</h1>
        <p>按用途分好类，点开就走。</p>
      </header>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 20px", maxWidth: "none" }}>
          当前展示演示数据。配置 Supabase 环境变量后自动切换为真实数据。
        </div>
      )}

      {/* 导航主体：搜索 + 分类目录 */}
      <CategoryBrowse links={links} />

      {/* 文章为辅 */}
      {latestPosts.length > 0 && (
        <section className="nv-notes">
          <div className="nv-notes-head">
            <h2>最近更新</h2>
            <Link href="/topics">全部文章</Link>
          </div>
          <div className="nv-notes-list">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/topics/${post.slug}`} className="nv-note">
                <span className="nv-note-title">{post.title}</span>
                <span className="nv-note-summary">{post.summary}</span>
                <span className="nv-note-date">
                  {new Date(post.created_at).toLocaleDateString("zh-CN")}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
