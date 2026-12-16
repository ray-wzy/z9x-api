// 导入种子链接到 Supabase（按 url 去重，可重复执行）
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

const { seedLinks } = await import("../supabase/seed.mts");

async function api(path, init = {}) {
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// 现有 url 集合
const existing = await api("links?select=url");
const have = new Set((existing ?? []).map((l) => l.url));
const toInsert = seedLinks.filter((l) => !have.has(l.url));

console.log(`总种子 ${seedLinks.length} 条，已存在 ${have.size} 条，本次新增 ${toInsert.length} 条`);

const CHUNK = 50;
for (let i = 0; i < toInsert.length; i += CHUNK) {
  const chunk = toInsert.slice(i, i + CHUNK);
  await api("links", { method: "POST", body: JSON.stringify(chunk) });
  console.log(`已写入 ${Math.min(i + CHUNK, toInsert.length)}/${toInsert.length}`);
}

const finalCount = (await api("links?select=id"))?.length ?? 0;
console.log(`数据库链接总数：${finalCount}`);
