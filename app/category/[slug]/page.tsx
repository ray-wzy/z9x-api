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
    title: `${name} · Rack 分类导航`,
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
    <main className="c-home">
      <nav className="c-crumb" aria-label="面包屑">
        <Link href="/">导航首页</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      <section
        className="c-hero c-hero-compact c-cat-hero"
        style={
          { "--cat-color": meta.color, "--cat-soft": meta.soft } as React.CSSProperties
        }
      >
        <div className="c-cat-hero-top">
          <span className="c-cat-hero-ico" aria-hidden>{meta.icon}</span>
          <div>
            <div className="c-hero-badge"><span className="c-live-dot" /> 分类导航</div>
            <h1>{name}</h1>
          </div>
        </div>
        <div className="c-hero-stats">
          <span><b>{inCategory.length}</b> 个入口</span>
          <span className="c-hero-stats-sep" />
          <span><b>{subCount}</b> 个栏目</span>
        </div>
      </section>

      <CategoryBrowse links={links} category={name} />

      <div className="c-cat-back">
        <Link href="/"><span aria-hidden>←</span> 返回全部分类</Link>
      </div>
    </main>
  );
}
