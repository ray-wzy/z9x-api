// 通过 Supabase Management API 执行一条 SQL。需要 PERSONAL_ACCESS_TOKEN。
// 用法：node scripts/run-sql.mjs "select 1"
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const env = readFileSync(resolve(root, ".env.local"), "utf8");
const pick = (k) => (env.match(new RegExp(`${k}=(.+)`)) ?? [])[1]?.trim();

const url = pick("NEXT_PUBLIC_SUPABASE_URL");
const token = process.env.SUPABASE_MGMT_TOKEN ?? pick("SUPABASE_MGMT_TOKEN");
if (!url || !token) {
  console.error("缺少 SUPABASE_MGMT_TOKEN 或 NEXT_PUBLIC_SUPABASE_URL");
  process.exit(1);
}
const ref = url.replace(/^https?:\/\//, "").split(".")[0];

const sql = process.argv[2];
if (!sql) {
  console.error("用法: node scripts/run-sql.mjs \"SQL\"");
  process.exit(1);
}

const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query: sql }),
});
console.log(res.status, await res.text());
