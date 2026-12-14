"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/lib/supabase";

export default function AdminReview() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/posts?scope=review");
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

  async function act(id: string, action: "publish" | "reject", r?: string) {
    if (action === "reject" && !r?.trim()) {
      setMsg({ type: "err", text: "驳回必须填写理由" });
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/posts", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, action, reason: r }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "操作失败");
      setMsg({ type: "ok", text: action === "publish" ? "已通过并发布" : "已驳回" });
      setOpen(null);
      setReason("");
      load();
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>待审队列</h1>
          <p className="adm-top-sub">
            {posts.length > 0 ? `${posts.length} 篇稿件等待处理` : "队列已清空"}
          </p>
        </div>
      </div>

      <div className="adm-body">
        {msg && <div className={`adm-alert ${msg.type}`}>{msg.text}</div>}

        {posts.length === 0 ? (
          <div className="adm-panel">
            <div className="adm-empty">
              <div className="adm-empty-ico">◎</div>
              <h3>没有待审稿件</h3>
              <p>创作者提交后会出现在这里</p>
            </div>
          </div>
        ) : (
          posts.map((p) => (
            <div className="adm-panel" key={p.id}>
              <div className="adm-panel-head">
                <div>
                  <h2>{p.title}</h2>
                  <div className="adm-cell-sub" style={{ marginTop: 4 }}>
                    /{p.slug}
                    {p.submitted_at && ` · 提交于 ${new Date(p.submitted_at).toLocaleString("zh-CN")}`}
                    {p.tags?.length > 0 && ` · ${p.tags.join(" / ")}`}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 7 }}>
                  <button className="adm-btn xs" onClick={() => setOpen(open === p.id ? null : p.id)}>
                    {open === p.id ? "收起" : "详情 / 驳回"}
                  </button>
                  <button className="adm-btn xs ok" onClick={() => act(p.id, "publish")} disabled={busy}>
                    通过
                  </button>
                </div>
              </div>

              {p.summary && (
                <div className="adm-panel-body" style={{ paddingBottom: 0 }}>
                  <p style={{ fontSize: 13.5, color: "var(--adm-dim)", margin: 0, lineHeight: 1.7 }}>
                    {p.summary}
                  </p>
                </div>
              )}

              {open === p.id && (
                <div className="adm-panel-body">
                  <pre
                    style={{
                      background: "#fafbfc",
                      border: "1px solid var(--adm-border)",
                      borderRadius: 7,
                      padding: 16,
                      fontSize: 12.5,
                      lineHeight: 1.75,
                      maxHeight: 360,
                      overflow: "auto",
                      whiteSpace: "pre-wrap",
                      margin: "0 0 14px",
                    }}
                  >
                    {p.content}
                  </pre>
                  <label className="adm-field">
                    <span>驳回理由 <em>填写后点驳回，创作者能看到</em></span>
                    <textarea
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={3}
                      placeholder="例如：内容与本站定位不符，或缺少代码示例…"
                    />
                  </label>
                  <div className="adm-form-actions" style={{ marginTop: 12 }}>
                    <button
                      className="adm-btn no"
                      onClick={() => act(p.id, "reject", reason)}
                      disabled={busy}
                    >
                      确认驳回
                    </button>
                    <a
                      className="adm-btn"
                      href={`/topics/${p.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ opacity: .5, pointerEvents: "none" }}
                    >
                      预览（发布后可看）
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}
