"use client";

import { useMemo, useState } from "react";
import type { Link } from "@/lib/supabase";

const CAT1_ORDER = [
  "前端开发",
  "后端与AI",
  "云与部署",
  "设计素材",
  "技术学习",
  "购物电商",
  "外卖美食",
  "出行旅游",
  "医疗健康",
  "影音娱乐",
  "生活服务",
  "考编考试",
];

/**
 * 首页导航：按 12 个用途分类平铺展示。
 */
export function CategoryBrowse({ links }: { links: Link[] }) {
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();
  const hit = (l: Link) =>
    !term ||
    l.name.toLowerCase().includes(term) ||
    l.description.toLowerCase().includes(term) ||
    l.url.toLowerCase().includes(term);

  const groups = useMemo(() => {
    const m = new Map<string, Link[]>();
    for (const l of links) {
      const c1 = l.category || "其他";
      if (!m.has(c1)) m.set(c1, []);
      m.get(c1)!.push(l);
    }
    return [...m.entries()].sort((a, b) => {
      const ia = CAT1_ORDER.indexOf(a[0]);
      const ib = CAT1_ORDER.indexOf(b[0]);
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [links]);

  const total = links.length;
  const anyHit = groups.some(([, arr]) => arr.some(hit));

  return (
    <div className="c-browse">
      <div className="c-browse-bar">
        <input
          className="c-browse-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`在这 ${total} 个入口里搜索名称、描述或网址…`}
          aria-label="搜索导航入口"
        />
        <span className="c-browse-total">共 {total} 个入口</span>
      </div>

      {groups.map(([c1, arr]) => {
        const arrHit = arr.filter(hit);
        if (arrHit.length === 0) return null;
        return (
          <section key={c1} className="c-group">
            <div className="c-group-head">
              <h2>{c1}</h2>
              <span className="c-group-count">{arrHit.length} 个</span>
            </div>
            <div className="c-chip-grid">
              {arrHit.map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-chip"
                  title={l.description}
                >
                  <span className="c-chip-ico">{l.icon || l.name.slice(0, 1)}</span>
                  <span className="c-chip-name">{l.name}</span>
                </a>
              ))}
            </div>
          </section>
        );
      })}

      {!anyHit && <p className="c-browse-empty">没有匹配「{q.trim()}」的入口</p>}
    </div>
  );
}
