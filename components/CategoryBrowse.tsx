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

/** 每个一级分类内的二级小节顺序 */
const SUB_ORDER: Record<string, string[]> = {
  "前端开发": ["框架", "语言与工具", "文档与查询"],
  "后端与AI": ["代码与社区", "数据库与后端", "AI 与大模型"],
  "云与部署": ["云平台", "托管与部署", "运维工具"],
  "设计素材": ["设计工具", "图标与灵感", "图片素材"],
  "技术学习": ["课程与刷题", "社区"],
  "购物电商": ["综合电商", "好物与二手"],
  "外卖美食": ["外卖团购", "生鲜买菜", "菜谱"],
  "出行旅游": ["地图与打车", "票务与住宿", "旅游攻略"],
  "医疗健康": ["问诊与药店", "健康科普", "医保服务"],
  "影音娱乐": ["视频", "音乐与播客", "影视评分"],
  "生活服务": ["支付与通讯", "居住", "快递与缴费"],
  "考编考试": ["公务员", "事业单位", "教师考试", "研究生升学", "职业资格"],
};

/**
 * 首页导航：一级分类平铺 12 组，组内再按二级分类分小节展示。
 */
export function CategoryBrowse({ links }: { links: Link[] }) {
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();
  const hit = (l: Link) =>
    !term ||
    l.name.toLowerCase().includes(term) ||
    l.description.toLowerCase().includes(term) ||
    l.url.toLowerCase().includes(term);

  /** 一级分类 → 二级分类 → 链接 */
  const groups = useMemo(() => {
    const m = new Map<string, Map<string, Link[]>>();
    for (const l of links) {
      const c1 = l.category || "其他";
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
  }, [links]);

  const total = links.length;
  const anyHit = groups.some(({ subs }) =>
    subs.some(([, arr]) => arr.some(hit)),
  );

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

      {groups.map(({ c1, subs }) => {
        const subsHit = subs
          .map(([c2, arr]) => [c2, arr.filter(hit)] as const)
          .filter(([, arr]) => arr.length > 0);
        if (subsHit.length === 0) return null;
        const count = subsHit.reduce((n, [, arr]) => n + arr.length, 0);
        return (
          <section key={c1} className="c-group">
            <div className="c-group-head">
              <h2>{c1}</h2>
              <span className="c-group-count">{count} 个</span>
            </div>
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
                      title={l.description}
                    >
                      <span className="c-chip-ico">{l.icon || l.name.slice(0, 1)}</span>
                      <span className="c-chip-name">{l.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}

      {!anyHit && <p className="c-browse-empty">没有匹配「{q.trim()}」的入口</p>}
    </div>
  );
}
