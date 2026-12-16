// 清空 links 后重新导入 v3 种子数据（三级分类：技术 / 生活 / 考编）。
// 运行：node scripts/reset-and-import.mjs
// ⚠️ 会删除 links 表全部记录。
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

// 1) 清空 links 表
const del = await fetch(`${url}/rest/v1/links?id=not.is.null`, {
  method: "DELETE",
  headers,
});
console.log("清空 links:", del.status);

// 2) 导入：category 兼容字段取最细的一级
const { seedLinks } = await import("../supabase/seed.mts");
const rows = seedLinks.map((l) => ({
  name: l.name,
  url: l.url,
  description: l.description,
  category: l.category3 || l.category2 || l.category1,
  category1: l.category1,
  category2: l.category2,
  category3: l.category3,
  icon: l.icon,
  sort_order: l.sort_order,
}));

const CHUNK = 50;
for (let i = 0; i < rows.length; i += CHUNK) {
  const chunk = rows.slice(i, i + CHUNK);
  const res = await fetch(`${url}/rest/v1/links`, {
    method: "POST",
    headers: { ...headers, Prefer: "return=minimal" },
    body: JSON.stringify(chunk),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  console.log(`已写入 ${Math.min(i + CHUNK, rows.length)}/${rows.length}`);
}

const count = await (await fetch(`${url}/rest/v1/links?select=id`, { headers })).json();
console.log(`links 总数：${count.length}`);
