import Link from "next/link";
import { getPosts, isSupabaseConfigured, type Post } from "@/lib/supabase";
import { demoPosts } from "@/lib/demo-data";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("zh-CN", { year: "numeric", month: "short", day: "numeric" });
}

export default async function Topics({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tag?: string }>;
}) {
  const { q = "", tag = "" } = await searchParams;

  let posts: Post[] = demoPosts;
  if (isSupabaseConfigured) {
    try {
      posts = await getPosts();
    } catch {
      posts = demoPosts;
    }
  }

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags ?? [])));

  const term = q.trim().toLowerCase();
  const filtered = posts.filter((p) => {
    const byTag = !tag || (p.tags ?? []).includes(tag);
    const matches =
      !term ||
      p.title.toLowerCase().includes(term) ||
      p.summary.toLowerCase().includes(term) ||
      p.content.toLowerCase().includes(term) ||
      p.slug.toLowerCase().includes(term) ||
      (p.tags ?? []).some((t) => t.toLowerCase().includes(term));
    return byTag && matches;
  });

  function tagHref(t: string) {
    const params = new URLSearchParams();
    if (t) params.set("tag", t);
    if (q.trim()) params.set("q", q.trim());
    const s = params.toString();
    return s ? `/topics?${s}` : "/topics";
  }

  return (
    <main>
      <div className="page-head">
        <h1>生活百科</h1>
        <p className="muted">记录生活经验与实用技巧，用 Markdown 写作，按标签归类。</p>
      </div>

      {/* 文章搜索（站内唯一的文章搜索入口） */}
      <form className="tp-search" action="/topics" method="get">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="搜索文章标题、摘要或正文…"
          aria-label="搜索文章"
        />
        {tag && <input type="hidden" name="tag" value={tag} />}
        <button type="submit" className="primary sm">搜索</button>
      </form>

      {!isSupabaseConfigured && (
        <div className="demo-banner" style={{ margin: "0 0 20px", maxWidth: "none" }}>
          当前展示演示文章。配置 Supabase 后自动切换为真实内容。
        </div>
      )}

      {allTags.length > 0 && (
        <div className="category-tabs" style={{ marginBottom: 18 }}>
          <Link href={tagHref("")} className={tag ? "cat" : "cat active"}>
            全部
          </Link>
          {allTags.map((t) => (
            <Link key={t} href={tagHref(t)} className={tag === t ? "cat active" : "cat"}>
              {t}
            </Link>
          ))}
        </div>
      )}

      {q.trim() && (
        <p className="muted" style={{ marginBottom: 14 }}>
          搜索「{q.trim()}」：共 {filtered.length} 篇
          {" · "}
          <Link href={tag ? `/topics?tag=${encodeURIComponent(tag)}` : "/topics"} style={{ color: "var(--c-accent)" }}>
            清除搜索
          </Link>
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <h2>{q.trim() || tag ? "没有匹配的文章" : "还没有文章"}</h2>
          <p className="muted">
            {q.trim() || tag
              ? "换个关键词或标签试试。"
              : "去后台写第一篇吧。"}
          </p>
        </div>
      ) : (
        <div className="post-list">
          {filtered.map((post) => (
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
