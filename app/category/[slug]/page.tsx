import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CategoryBrowse } from "@/components/CategoryBrowse";
import { CATEGORY_ORDER, SUB_ORDER, catMeta } from "@/lib/nav-categories";
import { getLinks, isSupabaseConfigured, type Link as NavLink } from "@/lib/supabase";
import { demoLinks } from "@/lib/demo-data";

export const dynamic = "force-dynamic";

/** 分类名大小写/编码兼容：URL 里是 encodeURIComponent 后的字符串 */
function decodeName(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = decodeName(slug);
  if (!CATEGORY_ORDER.includes(name)) return { title: "分类不存在 · Rack" };
  return {
    title: `${name} · Rack 网址索引`,
    description: `Rack 的「${name}」分类，收录 ${SUB_ORDER[name]?.length ?? 0} 个栏目下的常用站点。`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const name = decodeName(slug);
  if (!CATEGORY_ORDER.includes(name)) notFound();

  let links: NavLink[] = demoLinks;
  if (isSupabaseConfigured) {
    try {
      links = await getLinks();
    } catch {
      links = demoLinks;
    }
  }

  const inCategory = links.filter((l) => (l.category || "其他") === name);
  const subCount = new Set(inCategory.map((l) => l.category2 || "")).size;
  const meta = catMeta(name);

  return (
    <main className="ed-home">
      <nav className="ed-crumb" aria-label="面包屑">
        <Link href="/">网址索引</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      <header className="ed-cover ed-cover-cat">
        <div className="ed-cover-meta">
          <span>分类 {meta.no}</span>
          <span>RACK · 网址索引</span>
        </div>
        <h1 className="ed-cover-title">
          {name}，<br />
          <em>直达。</em>
        </h1>
        <div className="ed-cover-foot">
          <p>按栏目编排，点击条目在新标签页打开。</p>
          <div className="ed-cover-stats">
            <span><b>{inCategory.length}</b> 入口</span>
            <span><b>{subCount}</b> 栏目</span>
          </div>
        </div>
      </header>

      <CategoryBrowse links={links} category={name} />

      <div className="ed-back">
        <Link href="/"><span aria-hidden>←</span> 返回全部目录</Link>
      </div>
    </main>
  );
}
