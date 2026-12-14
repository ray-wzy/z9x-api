"use client";

import { useEffect, useState } from "react";
import type { Post, Role } from "@/lib/supabase";
import { PostEditor, StatusBadge } from "@/components/PostEditor";

export default function AdminMine() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [role, setRole] = useState<Role>("creator");
  const [editing, setEditing] = useState<Post | null>(null);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/posts?scope=mine");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "加载失败");
      setPosts(data.posts ?? []);
      if (data.role) setRole(data.role);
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
      setMsg({ type: "ok", text: action === "submit" ? "已提交审核" : "操作成功" });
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

  if (creating || editing) {
    return (
      <>
        <div className="adm-top">
          <div>
            <h1>{editing ? "编辑主题" : "写新主题"}</h1>
            <p className="adm-top-sub">支持 Markdown，保存后可在列表中提交审核</p>
          </div>
        </div>
        <div className="adm-body">
          <PostEditor
            post={editing}
            role={role}
            onDone={() => { setCreating(false); setEditing(null); load(); }}
            onCancel={() => { setCreating(false); setEditing(null); }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>我的投稿</h1>
          <p className="adm-top-sub">共 {posts.length} 篇，草稿和被驳回的可以继续编辑</p>
        </div>
        <div className="adm-top-actions">
          <button className="adm-btn primary" onClick={() => setCreating(true)}>
            + 写新主题
          </button>
        </div>
      </div>

      <div className="adm-body">
        {msg && <div className={`adm-alert ${msg.type}`}>{msg.text}</div>}

        <div className="adm-panel">
          <div className="adm-panel-body tight">
            {posts.length === 0 ? (
              <div className="adm-empty">
                <div className="adm-empty-ico">✎</div>
                <h3>还没有投稿</h3>
                <p>写下你的第一篇技术主题</p>
                <button className="adm-btn primary" onClick={() => setCreating(true)}>
                  开始写作
                </button>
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
                  {posts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="adm-cell-title">{p.title}</div>
                        <div className="adm-cell-sub">
                          /{p.slug}
                          {p.status === "rejected" && p.reject_reason ? ` · ${p.reject_reason}` : ""}
                        </div>
                      </td>
                      <td><StatusBadge status={p.status} /></td>
                      <td className="adm-mono">{new Date(p.updated_at).toLocaleDateString("zh-CN")}</td>
                      <td className="adm-cell-actions">
                        {(p.status === "draft" || p.status === "rejected") && (
                          <>
                            <button className="adm-btn xs" onClick={() => setEditing(p)}>编辑</button>{" "}
                            <button className="adm-btn xs primary" onClick={() => act(p.id, "submit")} disabled={busy}>
                              提交审核
                            </button>{" "}
                          </>
                        )}
                        {p.status === "published" && (
                          <button className="adm-btn xs" onClick={() => setEditing(p)}>查看编辑</button>
                        )}{" "}
                        {(p.status === "draft" || p.status === "rejected") && (
                          <button className="adm-btn xs no" onClick={() => remove(p.id)} disabled={busy}>删除</button>
                        )}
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
