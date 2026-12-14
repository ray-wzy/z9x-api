"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/lib/supabase";
import { StatusBadge } from "@/components/PostEditor";

type Filter = "all" | "pending" | "published" | "draft" | "rejected";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "pending", label: "待审核" },
  { key: "published", label: "已发布" },
  { key: "draft", label: "草稿" },
  { key: "rejected", label: "已驳回" },
];

export default function AdminPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/posts");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "加载失败");
      setPosts(data.posts ?? []);
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function act(id: string, action: string, reason?: string) {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/posts", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, action, reason }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "操作失败");
      const label = action === "publish" ? "已发布" : action === "reject" ? "已驳回" : "已撤下";
      setMsg({ type: "ok", text: label });
      load();
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("确定删除这篇主题？删除后不可恢复。")) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "删除失败");
      setMsg({ type: "ok", text: "已删除" });
      load();
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  const shown = filter === "all" ? posts : posts.filter((p) => p.status === filter);

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>主题管理</h1>
          <p className="adm-top-sub">全部主题，共 {posts.length} 篇</p>
        </div>
      </div>

      <div className="adm-body">
        {msg && <div className={`adm-alert ${msg.type}`}>{msg.text}</div>}

        <div className="adm-panel">
          <div className="adm-filters">
            {FILTERS.map((f) => {
              const n = f.key === "all" ? posts.length : posts.filter((p) => p.status === f.key).length;
              return (
                <button
                  key={f.key}
                  className={`adm-chip ${filter === f.key ? "on" : ""}`}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label} {n > 0 ? `(${n})` : ""}
                </button>
              );
            })}
          </div>

          <div className="adm-panel-body tight">
            {shown.length === 0 ? (
              <div className="adm-empty">
                <div className="adm-empty-ico">▤</div>
                <h3>没有符合条件的主题</h3>
                <p>换个筛选条件试试</p>
              </div>
            ) : (
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>标题</th>
                    <th>状态</th>
                    <th>更新时间</th>
                    <th style={{ textAlign: "right" }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="adm-cell-title">{p.title}</div>
                        <div className="adm-cell-sub">/{p.slug}</div>
                      </td>
                      <td><StatusBadge status={p.status} /></td>
                      <td className="adm-mono">{new Date(p.updated_at).toLocaleDateString("zh-CN")}</td>
                      <td className="adm-cell-actions">
                        {p.status === "published" && (
                          <button className="adm-btn xs" onClick={() => act(p.id, "revert")} disabled={busy}>
                            撤下
                          </button>
                        )}{" "}
                        <a className="adm-btn xs" href={`/topics/${p.slug}`} target="_blank" rel="noreferrer">
                          预览
                        </a>{" "}
                        <button className="adm-btn xs no" onClick={() => remove(p.id)} disabled={busy}>
                          删除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
