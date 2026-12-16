"use client";

import { useMemo, useState } from "react";
import type { Link } from "@/lib/supabase";

type Tree = {
  name: string;
  children: Map<string, Map<string, Link[]>>;
};

/** 把扁平的 links 聚合成 一级 → 二级 → 三级 → 链接 的树 */
function buildTree(links: Link[], order2: Record<string, string[]>): Tree[] {
  const root = new Map<string, Map<string, Map<string, Link[]>>>();
  for (const l of links) {
    const c1 = l.category1 || "其他";
    const c2 = l.category2 || "其他";
    const c3 = l.category3 || "其他";
    if (!root.has(c1)) root.set(c1, new Map());
    const m2 = root.get(c1)!;
    if (!m2.has(c2)) m2.set(c2, new Map());
    const m3 = m2.get(c2)!;
    if (!m3.has(c3)) m3.set(c3, []);
    m3.get(c3)!.push(l);
  }
  const cat1Order = ["技术", "生活", "考编"];
  const sortKeys = (names: string[], predefined?: string[]) =>
    names.sort((a, b) => {
      const ia = predefined?.indexOf(a) ?? -1;
      const ib = predefined?.indexOf(b) ?? -1;
      if (ia === -1 && ib === -1) return 0;
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

  return sortKeys([...root.keys()], cat1Order).map((name) => {
    const m2 = root.get(name)!;
    const ordered = new Map<string, Map<string, Link[]>>();
    for (const key of sortKeys([...m2.keys()], order2[name])) {
      ordered.set(key, m2.get(key)!);
    }
    return { name, children: ordered };
  });
}

export function CategoryBrowse({
  links,
  order2,
}: {
  links: Link[];
  order2: Record<string, string[]>;
}) {
  const tree = useMemo(() => buildTree(links, order2), [links, order2]);
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();
  const hit = (l: Link) =>
    !term ||
    l.name.toLowerCase().includes(term) ||
    l.description.toLowerCase().includes(term) ||
    l.url.toLowerCase().includes(term);

  const total = links.length;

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

      {tree.map((c1) => {
        const c1Links: Link[] = [];
        c1.children.forEach((m3) => m3.forEach((arr) => arr.forEach((l) => c1Links.push(l))));
        const c1Hit = c1Links.filter(hit);
        if (c1Hit.length === 0) return null;

        return (
          <section key={c1.name} className="c-group">
            <div className="c-group-head">
              <h2>{c1.name}</h2>
              <span className="c-group-count">{c1Hit.length} 个</span>
            </div>

            {[...c1.children.entries()].map(([c2, m3]) => {
              const c2Links: Link[] = [];
              m3.forEach((arr) => arr.forEach((l) => c2Links.push(l)));
              const c2Hit = c2Links.filter(hit);
              if (c2Hit.length === 0) return null;

              return (
                <div key={c2} className="c-sub">
                  <div className="c-sub-head">
                    <h3>{c2}</h3>
                    <span className="c-sub-count">{c2Hit.length}</span>
                  </div>
                  {/* 三级：每个三级分类一行，前面标三级名 */}
                  <div className="c-sub3-list">
                    {[...m3.entries()].map(([c3, arr]) => {
                      const arrHit = arr.filter(hit);
                      if (arrHit.length === 0) return null;
                      return (
                        <div key={c3} className="c-sub3">
                          <span className="c-sub3-label">{c3}</span>
                          <div className="c-sub3-links">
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
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}

      {tree.every((c1) => {
        const all: Link[] = [];
        c1.children.forEach((m3) => m3.forEach((arr) => arr.forEach((l) => all.push(l))));
        return all.filter(hit).length === 0;
      }) && (
        <p className="c-browse-empty">没有匹配「{q.trim()}」的入口</p>
      )}
    </div>
  );
}
