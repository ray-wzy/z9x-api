"use client";

import { useState } from "react";
import type { Post, Role } from "@/lib/supabase";
import { Markdown } from "@/components/Markdown";

export const STATUS_LABEL: Record<string, string> = {
  draft: "草稿",
  pending: "待审核",
  published: "已发布",
  rejected: "已驳回",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`adm-st ${status}`}>{STATUS_LABEL[status] ?? status}</span>;
}

type Props = {
  post?: Post | null;
  role: Role;
  onDone: () => void;
  onCancel?: () => void;
};

/**
 * 主题编辑器。
 * creator：只能存草稿或提交审核
 * editor/admin：可直接发布
 */
export function PostEditor({ post, role, onDone, onCancel }: Props) {
  const isReviewer = role === "admin" || role === "editor";
  const [form, setForm] = useState({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    summary: post?.summary ?? "",
    tags: (post?.tags ?? []).join(", "),
    content: post?.content ?? "",
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  function slugify(s: string) {
    return s.toLowerCase().trim().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-").replace(/^-|-$/g, "");
  }

  async function submit(action: "save" | "saveAndSubmit" | "publish") {
    setBusy(true);
    setErr("");
    try {
      const payload = {
        ...form,
        tags: form.tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
      };

      // 新建
      if (!post) {
        if (!form.slug) {
          setErr("请填写 slug（URL 标识）");
          setBusy(false);
          return;
        }
        const res = await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "保存失败");

        // 新建后若需提交审核/发布，再打一次 PATCH
        if (action !== "save") {
          const act = action === "publish" ? "publish" : "submit";
          const r2 = await fetch("/api/admin/posts", {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ id: data.post.id, action: act }),
          });
          const d2 = await r2.json();
          if (!r2.ok) throw new Error(d2.error ?? "状态更新失败");
        }
        onDone();
        return;
      }

      // 编辑：先存内容
      const res = await fetch("/api/admin/posts", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: post.id, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "保存失败");

      if (action !== "save") {
        const act = action === "publish" ? "publish" : "submit";
        const r2 = await fetch("/api/admin/posts", {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ id: post.id, action: act }),
        });
        const d2 = await r2.json();
        if (!r2.ok) throw new Error(d2.error ?? "状态更新失败");
      }
      onDone();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  const canSubmitReview = !post || post.status === "draft" || post.status === "rejected";
  const canPublishDirectly = isReviewer && (!post || post.status === "draft" || post.status === "pending");

  return (
    <div className="adm-panel">
      <div className="adm-panel-head">
        <h2>{post ? "编辑主题" : "写新主题"}</h2>
        {onCancel && (
          <button className="adm-btn xs" onClick={onCancel}>取消</button>
        )}
      </div>

      {post?.status === "rejected" && post.reject_reason && (
        <div className="adm-reject">
          <strong>驳回理由</strong>
          {post.reject_reason}
        </div>
      )}

      <div className="adm-panel-body">
        {err && <div className="adm-alert err">{err}</div>}
        <div className="adm-form">
          <div className="adm-form-row">
            <label className="adm-field">
              <span>标题</span>
              <input
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((f) => ({
                    ...f,
                    title,
                    // 新建时自动从标题生成 slug
                    slug: !post && !f.slug ? slugify(title) : f.slug,
                  }));
                }}
                placeholder="为什么 API 网关要走 BYOK 模式"
                required
              />
            </label>
            <label className="adm-field">
              <span>Slug <em>URL 标识，小写字母数字和连字符</em></span>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="byok-gateway-design"
                disabled={Boolean(post)}
              />
            </label>
          </div>

          <label className="adm-field">
            <span>摘要 <em>列表页展示，一两句话</em></span>
            <input value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
          </label>

          <label className="adm-field">
            <span>标签 <em>逗号分隔</em></span>
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="架构, API" />
          </label>

          <div className="adm-field">
            <span>正文 <em>支持 Markdown · 右侧实时预览</em></span>
            <div className="adm-split">
              <div className="adm-split-pane">
                <div className="adm-split-label">
                  <span>Markdown</span>
                  <span>{form.content.length} 字</span>
                </div>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={18}
                  placeholder={"# 标题\n\n正文内容…"}
                  required
                />
              </div>
              <div className="adm-split-pane">
                <div className="adm-split-label">
                  <span>预览</span>
                </div>
                <div className="adm-preview">
                  {form.content.trim() ? (
                    <Markdown content={form.content} className="adm-prose" />
                  ) : (
                    <p style={{ color: "var(--adm-dim)", fontSize: 13, margin: 0 }}>
                      在左侧输入后，这里会实时渲染
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="adm-form-actions">
            <button className="adm-btn" onClick={() => submit("save")} disabled={busy}>
              {busy ? "处理中…" : "保存草稿"}
            </button>
            {canSubmitReview && (
              <button className="adm-btn primary" onClick={() => submit("saveAndSubmit")} disabled={busy}>
                提交审核
              </button>
            )}
            {canPublishDirectly && (
              <button className="adm-btn ok" onClick={() => submit("publish")} disabled={busy}>
                直接发布
              </button>
            )}
            <span style={{ fontSize: 12, color: "var(--adm-dim)", marginLeft: "auto" }}>
              {isReviewer ? "你有审核权限，可直接发布" : "投稿需管理员审核后发布"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
