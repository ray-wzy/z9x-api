"use client";

import { useEffect, useMemo, useState } from "react";
import type { Link } from "@/lib/supabase";

export function LinkGrid({
  links,
  initialCategory,
}: {
  links: Link[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["全部", ...Array.from(new Set(links.map((l) => l.category)))],
    [links],
  );

  const [active, setActive] = useState(() =>
    initialCategory && links.some((l) => l.category === initialCategory)
      ? initialCategory
      : "全部",
  );

  // 从首页分类卡片跳转过来时同步当前分类
  useEffect(() => {
    if (initialCategory && links.some((l) => l.category === initialCategory)) {
      setActive(initialCategory);
    } else {
      setActive("全部");
    }
  }, [initialCategory, links]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return links.filter((l) => {
      const inCategory = active === "全部" || l.category === active;
      const matches =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.url.toLowerCase().includes(q);
      return inCategory && matches;
    });
  }, [links, query, active]);

  return (
    <>
      <div className="nav-toolbar">
        <input
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索名称、描述或网址…"
        />
      </div>
      <div className="category-tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={c === active ? "cat active" : "cat"}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="muted" style={{ textAlign: "center" }}>没有匹配的链接</p>
      ) : (
        <div className="link-grid">
          {filtered.map((l) => (
            <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="link-card">
              <div className="link-icon">{l.icon || l.name.slice(0, 1).toUpperCase()}</div>
              <div className="link-body">
                <div className="link-name">{l.name}</div>
                <div className="link-desc">{l.description}</div>
              </div>
              <span className="link-arrow">↗</span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
