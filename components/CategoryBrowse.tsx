"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Link as NavLink } from "@/lib/supabase";
import { CATEGORY_ORDER, SUB_ORDER, catAnchor, catNo } from "@/lib/nav-categories";
import { faviconUrl, monogramChar, monogramTone } from "@/lib/nav-ui";

/** 单个入口卡片：优先显示站点自己的 favicon，失败回退到彩色字母块 */
function EntryCard({ l }: { l: NavLink }) {
  const [iconOk, setIconOk] = useState(true);
  const tone = monogramTone(l.name);
  const src = faviconUrl(l.url);

  return (
    <a
      href={l.url}
      target="_blank"
      rel="noopener noreferrer"
      className="nv-card"
      title={`${l.name} — ${l.description}`}
    >
      <span
        className="nv-card-ico"
        style={{ background: iconOk ? "#fff" : tone.bg, color: tone.fg }}
        aria-hidden
      >
        {iconOk && src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" loading="lazy" onError={() => setIconOk(false)} />
        ) : (
          monogramChar(l.name)
        )}
      </span>
      <span className="nv-card-body">
        <span className="nv-card-name">{l.name}</span>
        {l.description && <span className="nv-card-desc">{l.description}</span>}
      </span>
    </a>
  );
}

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
  const inputRef = useRef<HTMLInputElement>(null);

  // 按 / 聚焦搜索框
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        const tag = (document.activeElement as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
      const ia = CATEGORY_ORDER.indexOf(a[0]);
      const ib = CATEGORY_ORDER.indexOf(b[0]);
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
    <div className="nv-browse">
      {/* 全站唯一搜索：过滤导航入口 */}
      <div className="nv-search">
        <svg className="nv-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          className="nv-search-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`搜索 ${total} 个入口…`}
          aria-label="搜索导航入口"
        />
        {q ? (
          <button className="nv-search-clear" onClick={() => setQ("")} aria-label="清空搜索">
            清空
          </button>
        ) : (
          <kbd className="nv-search-kbd">/</kbd>
        )}
      </div>

      {groups.map(({ c1, subs }) => {
        const subsHit = subs
          .map(([c2, arr]) => [c2, arr.filter(hit)] as const)
          .filter(([, arr]) => arr.length > 0);
        if (subsHit.length === 0) return null;
        const count = subsHit.reduce((n, [, arr]) => n + arr.length, 0);
        return (
          <section key={c1} id={catAnchor(c1)} className="nv-cat">
            {!category && (
              <div className="nv-cat-head">
                <span className="nv-cat-no">{catNo(c1)}</span>
                <h2>{c1}</h2>
                <span className="nv-cat-count">{count}</span>
                <Link href={`/category/${encodeURIComponent(c1)}`} className="nv-cat-more">
                  全部
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </Link>
              </div>
            )}
            {subsHit.map(([c2, arr]) => (
              <div key={c2 || "_"} className="nv-sub">
                {c2 && <div className="nv-sub-head">{c2}</div>}
                <div className="nv-grid">
                  {arr.map((l) => (
                    <EntryCard key={l.id} l={l} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}

      {!anyHit && (
        <p className="nv-empty">
          没有匹配「{q.trim()}」的入口
        </p>
      )}
    </div>
  );
}
