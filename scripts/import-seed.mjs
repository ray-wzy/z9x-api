// 导入种子链接到 Supabase（按 url 去重；已存在则更新分类与图标，可重复执行）
// 分类只保留一级 category1（技术 / 生活 / 考编），同时把兼容字段 category 同步为一级分类。
// 运行：node scripts/import-seed.mjs

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const env = readFileSync(resolve(root, ".env.local"), "utf8");
const pick = (k) => (env.match(new RegExp(`${k}=(.+)`)) ?? [])[1]?.trim();
const url = pick("NEXT_PUBLIC_SUPABASE_URL");
const key = pick("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) {
  console.error("缺少 Supabase 环境变量");
  process.exit(1);
}

const headers = {
  apikey: key,
  Authorization: `Bearer ${key}`,
  "Content-Type": "application/json",
};

async function api(path, init = {}) {
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { ...headers, ...(init.headers ?? {}) },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

const { seedLinks } = await import("../supabase/seed.mts");

// 统一成数据库行：category 兼容字段同步为一级分类
const rowsAll = seedLinks.map((l) => ({
  name: l.name,
  url: l.url,
  description: l.description,
  category: l.category1,
  category1: l.category1,
  icon: l.icon,
  sort_order: l.sort_order,
}));

// 种子内可能有同 url 的重复条目（如中国人事考试网出现在多个二级分类下），
// 这里按 url 去重：保留最后一条，避免后写覆盖前写导致数据漂移。
const rowByUrl = new Map();
for (const r of rowsAll) rowByUrl.set(r.url, r);
const rows = [...rowByUrl.values()];

const existing = await api("links?select=id,url");
const byUrl = new Map((existing ?? []).map((l) => [l.url, l.id]));

const toInsert = [];
let updated = 0;
for (const r of rows) {
  const id = byUrl.get(r.url);
  if (id) {
    await api(`links?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        name: r.name,
        description: r.description,
        category: r.category,
        category1: r.category1,
        icon: r.icon,
        sort_order: r.sort_order,
      }),
      headers: { Prefer: "return=minimal" },
    });
    updated += 1;
  } else {
    toInsert.push(r);
  }
}

// 清理不在种子里的历史残留（例如分类合并前留下的旧链接），可选。
// 仅当数据库存在不再属于任何种子的 url 时才删除，避免误删手工添加的链接过于激进，
// 这里默认不做删除，只在日志里提示。
const seedUrls = new Set(rows.map((r) => r.url));
const orphan = (existing ?? []).filter((l) => !seedUrls.has(l.url));
if (orphan.length > 0) {
  console.log(`注意：数据库中有 ${orphan.length} 条不在种子里的链接，未自动删除：`, orphan.map((l) => l.url).join(", "));
}
console.log(`总种子 ${rows.length} 条：更新 ${updated} 条，新增 ${toInsert.length} 条`);

const CHUNK = 50;
for (let i = 0; i < toInsert.length; i += CHUNK) {
  const chunk = toInsert.slice(i, i + CHUNK);
  await api("links", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(chunk),
  });
  console.log(`已写入 ${Math.min(i + CHUNK, toInsert.length)}/${toInsert.length}`);
}

const count = await api("links?select=id");
console.log(`数据库链接总数：${(count ?? []).length}`);
