"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Link as NavLink } from "@/lib/supabase";
import {
  CATEGORY_ORDER as CAT1_ORDER,
  SUB_ORDER,
  catAnchor,
  catMeta,
} from "@/lib/nav-categories";

/**
 * 导航入口浏览区（编辑式目录）。
 * 首页传 links 展示全部分类；分类页额外传 category，只展示该分类。
 */
export function CategoryBrowse({
  links,
  category,
}: {
  links: NavLink[];
  /** 限定只展示某个一级分类（分类页使用） */
  category?: string;
}) {
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();
  const hit = (l: NavLink) =>
    !term ||
    l.name.toLowerCase().includes(term) ||
    l.description.toLowerCase().includes(term) ||
    l.url.toLowerCase().includes(term);

  /** 一级分类 → 二级分类 → 链接 */
  const groups = useMemo(() => {
    const m = new Map<string, Map<string, NavLink[]>>();
    for (const l of links) {
      const c1 = l.category || "其他";
      if (category && c1 !== category) continue;
      const c2 = l.category2 || "";
      if (!m.has(c1)) m.set(c1, new Map());
      const sub = m.get(c1)!;
      if (!sub.has(c2)) sub.set(c2, []);
      sub.get(c2)!.push(l);
    }
    const ordered = [...m.entries()].sort((a, b) => {
      const ia = CAT1_ORDER.indexOf(a[0]);
      const ib = CAT1_ORDER.indexOf(b[0]);
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return ordered.map(([c1, sub]) => {
      const order = SUB_ORDER[c1] ?? [];
      const subs = [...sub.entries()].sort((a, b) => {
        const ia = order.indexOf(a[0]);
        const ib = order.indexOf(b[0]);
        if (ia === -1 && ib === -1) return 0;
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
      return { c1, subs };
    });
  }, [links, category]);

  const total = category
    ? links.filter((l) => (l.category || "其他") === category).length
    : links.length;
  const anyHit = groups.some(({ subs }) =>
    subs.some(([, arr]) => arr.some(hit)),
  );

  return (
    <div className="ed-browse">
      <div className="ed-search">
        <span className="ed-search-mark" aria-hidden>⌕</span>
        <input
          className="ed-search-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`在 ${total} 个入口中搜索…`}
          aria-label="搜索导航入口"
        />
        {q && (
          <button className="ed-search-clear" onClick={() => setQ("")} aria-label="清空搜索">×</button>
        )}
        <span className="ed-search-count">{total} ENTRIES</span>
      </div>

      {groups.map(({ c1, subs }) => {
        const subsHit = subs
          .map(([c2, arr]) => [c2, arr.filter(hit)] as const)
          .filter(([, arr]) => arr.length > 0);
        if (subsHit.length === 0) return null;
        const count = subsHit.reduce((n, [, arr]) => n + arr.length, 0);
        const meta = catMeta(c1);
        return (
          <section key={c1} id={catAnchor(c1)} className="ed-cat">
            <div className="ed-cat-head">
              <span className="ed-cat-no">{meta.no}</span>
              <h2>{c1}</h2>
              <span className="ed-cat-rule" />
              <span className="ed-cat-count">{count}</span>
              {!category && (
                <Link href={`/category/${encodeURIComponent(c1)}`} className="ed-cat-more">
                  独立页 <span aria-hidden>↗</span>
                </Link>
              )}
            </div>
            <div className="ed-cat-body">
              {subsHit.map(([c2, arr]) => (
                <div key={c2 || "_"} className="ed-sub">
                  {c2 && <div className="ed-sub-label">{c2}</div>}
                  <div className="ed-entries">
                    {arr.map((l) => (
                      <a
                        key={l.id}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-entry"
                        title={l.description || l.name}
                      >
                        <span className="ed-entry-name">{l.name}</span>
                        <span className="ed-entry-dots" />
                        <span className="ed-entry-desc">{l.description}</span>
                        <span className="ed-entry-arrow" aria-hidden>↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {!anyHit && (
        <p className="ed-empty">
          <span aria-hidden>⌕</span> 没有找到「{q.trim()}」相关的入口
        </p>
      )}
    </div>
  );
}
