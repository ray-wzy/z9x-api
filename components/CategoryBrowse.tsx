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
 * 导航入口浏览区。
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
    <div className="c-browse">
      <div className="c-browse-bar">
        <span className="c-browse-search-ico">⌕</span>
        <input
          className="c-browse-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`搜索 ${total} 个入口的名称、描述或网址…`}
          aria-label="搜索导航入口"
        />
        {q && (
          <button className="c-browse-clear" onClick={() => setQ("")} aria-label="清空搜索">
            ×
          </button>
        )}
        <span className="c-browse-total">{total} 个</span>
      </div>

      {groups.map(({ c1, subs }) => {
        const subsHit = subs
          .map(([c2, arr]) => [c2, arr.filter(hit)] as const)
          .filter(([, arr]) => arr.length > 0);
        if (subsHit.length === 0) return null;
        const count = subsHit.reduce((n, [, arr]) => n + arr.length, 0);
        const meta = catMeta(c1);
        return (
          <section
            key={c1}
            id={catAnchor(c1)}
            className="c-group"
            style={
              {
                "--cat-color": meta.color,
                "--cat-soft": meta.soft,
              } as React.CSSProperties
            }
          >
            {!category && (
              <div className="c-group-head">
                <span className="c-group-ico" aria-hidden>{meta.icon}</span>
                <h2>{c1}</h2>
                <span className="c-group-count">{count}</span>
                <Link href={`/category/${encodeURIComponent(c1)}`} className="c-group-more">
                  查看全部 <span aria-hidden>→</span>
                </Link>
              </div>
            )}
            {subsHit.map(([c2, arr]) => (
              <div key={c2 || "_"} className="c-sub">
                {c2 && <div className="c-sub-head">{c2}</div>}
                <div className="c-chip-grid">
                  {arr.map((l) => (
                    <a
                      key={l.id}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="c-chip"
                      title={l.description || l.name}
                    >
                      <span className="c-chip-ico">{l.icon || l.name.slice(0, 1)}</span>
                      <span className="c-chip-body">
                        <span className="c-chip-name">{l.name}</span>
                        {l.description && <span className="c-chip-desc">{l.description}</span>}
                      </span>
                      <span className="c-chip-arrow" aria-hidden>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}

      {!anyHit && (
        <p className="c-browse-empty">
          <span className="c-browse-empty-ico" aria-hidden>⌕</span>
          没有找到「{q.trim()}」相关的入口
        </p>
      )}
    </div>
  );
}
