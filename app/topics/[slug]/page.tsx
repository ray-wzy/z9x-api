import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, isSupabaseConfigured, type Post } from "@/lib/supabase";
import { demoPosts } from "@/lib/demo-data";
import { Markdown } from "@/components/Markdown";

export const dynamic = "force-dynamic";

export default async function TopicDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post: Post | null = null;

  if (isSupabaseConfigured) {
    try {
      post = await getPostBySlug(slug);
    } catch {
      post = null;
    }
  } else {
    post = demoPosts.find((p) => p.slug === slug) ?? null;
  }

  if (!post) notFound();

  return (
    <main className="wrap article">
      <Link href="/topics" className="back-link">← 返回主题列表</Link>
      <article>
        <div className="article-meta">
          <span>{new Date(post.created_at).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}</span>
          {post.tags?.length > 0 && (
            <span className="post-tags">
              {post.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </span>
          )}
        </div>
        <h1>{post.title}</h1>
        {post.summary && <p className="article-summary">{post.summary}</p>}
        <Markdown content={post.content} />
      </article>
    </main>
  );
}
