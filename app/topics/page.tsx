import Link from "next/link";
import { getPosts, isSupabaseConfigured, type Post } from "@/lib/supabase";
import { demoPosts } from "@/lib/demo-data";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("zh-CN", { year: "numeric", month: "short", day: "numeric" });
}

export default async function Topics() {
  let posts: Post[] = demoPosts;
  if (isSupabaseConfigured) {
    try {
      posts = await getPosts();
    } catch {
      posts = demoPosts;
    }
  }

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>技术主题</h1>
        <p className="muted">记录踩坑与思考，用 Markdown 写作，按标签归类。</p>
      </div>

      {!isSupabaseConfigured && (
        <div className="demo-banner">
          当前展示演示文章。配置 Supabase 后自动切换为真实内容。
        </div>
      )}

      {posts.length === 0 ? (
        <div className="card empty-state">
          <h2>还没有主题</h2>
          <p className="muted"><Link href="/admin">去后台</Link> 写第一篇吧。</p>
        </div>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <Link key={post.id} href={`/topics/${post.slug}`} className="post-card">
              <div className="post-meta">
                <span>{formatDate(post.created_at)}</span>
                {post.tags?.length > 0 && (
                  <span className="post-tags">
                    {post.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </span>
                )}
              </div>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <span className="post-more">阅读全文 →</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
