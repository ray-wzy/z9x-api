import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CategoryBrowse } from "@/components/CategoryBrowse";
import { CATEGORY_ORDER, SUB_ORDER } from "@/lib/nav-categories";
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
    title: `${name} · Rack 网址导航`,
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

  return (
    <main className="nv-home">
      <nav className="nv-crumb" aria-label="面包屑">
        <Link href="/">首页</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      <header className="nv-hero">
        <h1>{name}</h1>
        <p>{inCategory.length} 个常用入口，按栏目分组。</p>
      </header>

      <CategoryBrowse links={links} category={name} />
    </main>
  );
}
