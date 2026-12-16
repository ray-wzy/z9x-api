"use client";

import { useEffect, useState } from "react";
import type { Link as NavLink } from "@/lib/supabase";

export default function AdminLinks() {
  const [links, setLinks] = useState<NavLink[]>([]);
  const [editing, setEditing] = useState<NavLink | null>(null);
  const [form, setForm] = useState({
    name: "", url: "", description: "",
    category1: "", category2: "", category3: "",
    icon: "", sort_order: "0",
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/links");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "加载失败");
      setLinks(data.links ?? []);
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    }
  }

  useEffect(() => {
    load();
  }, []);

  function reset() {
    setEditing(null);
    setForm({
      name: "", url: "", description: "",
      category1: "", category2: "", category3: "",
      icon: "", sort_order: "0",
    });
  }

  function startEdit(l: NavLink) {
    setEditing(l);
    setForm({
      name: l.name, url: l.url, description: l.description,
      category1: l.category1 ?? "", category2: l.category2 ?? "", category3: l.category3 ?? "",
      icon: l.icon, sort_order: String(l.sort_order),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const payload = {
        ...form,
        category: form.category3 || form.category2 || form.category1 || "其他",
        sort_order: Number(form.sort_order),
      };
      const res = await fetch("/api/admin/links", {
        method: editing ? "PATCH" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(editing ? { id: editing.id, ...payload } : payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "保存失败");
      setMsg({ type: "ok", text: editing ? "链接已更新" : "链接已添加" });
      reset();
      load();
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("确定删除这个链接？")) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/links?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "删除失败");
      setMsg({ type: "ok", text: "链接已删除" });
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
          <h1>导航链接</h1>
          <p className="adm-top-sub">首页展示的工具入口，共 {links.length} 条</p>
        </div>
      </div>

      <div className="adm-body">
        {msg && <div className={`adm-alert ${msg.type}`}>{msg.text}</div>}

        <div className="adm-panel">
          <div className="adm-panel-head">
            <h2>{editing ? "编辑链接" : "添加链接"}</h2>
            {editing && (
              <button className="adm-btn xs" onClick={reset}>
                取消编辑
              </button>
            )}
          </div>
          <div className="adm-panel-body">
            <form className="adm-form" onSubmit={save}>
              <div className="adm-form-row">
                <label className="adm-field">
                  <span>名称</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </label>
                <label className="adm-field">
                  <span>网址</span>
                  <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://…" required />
                </label>
              </div>
              <div className="adm-form-row">
                <label className="adm-field">
                  <span>一级分类 <em>技术 / 生活 / 考编</em></span>
                  <input value={form.category1} onChange={(e) => setForm({ ...form, category1: e.target.value })} placeholder="技术" />
                </label>
                <label className="adm-field">
                  <span>二级分类</span>
                  <input value={form.category2} onChange={(e) => setForm({ ...form, category2: e.target.value })} placeholder="前端开发" />
                </label>
              </div>
              <div className="adm-form-row">
                <label className="adm-field">
                  <span>三级分类</span>
                  <input value={form.category3} onChange={(e) => setForm({ ...form, category3: e.target.value })} placeholder="框架" />
                </label>
                <label className="adm-field">
                  <span>图标 <em>单个字符，可留空</em></span>
                  <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="⌘" />
                </label>
              </div>
              <label className="adm-field">
                <span>描述</span>
                <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </label>
              <label className="adm-field" style={{ maxWidth: 160 }}>
                <span>排序 <em>数字小的在前</em></span>
                <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
              </label>
              <div className="adm-form-actions">
                <button className="adm-btn primary" disabled={busy}>
                  {busy ? "处理中…" : editing ? "保存修改" : "添加"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="adm-panel">
          <div className="adm-panel-head">
            <h2>全部链接</h2>
          </div>
          <div className="adm-panel-body tight">
            {links.length === 0 ? (
              <div className="adm-empty">
                <div className="adm-empty-ico">⌘</div>
                <h3>还没有导航链接</h3>
                <p>在上方表单添加第一条</p>
              </div>
            ) : (
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>名称</th>
                    <th>分类</th>
                    <th>网址</th>
                    <th style={{ textAlign: "right" }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {links.map((l) => (
                    <tr key={l.id}>
                      <td>
                        <div className="adm-cell-title">{l.icon ? `${l.icon} ` : ""}{l.name}</div>
                        {l.description && <div className="adm-cell-sub">{l.description}</div>}
                      </td>
                      <td>
                        <div className="adm-cell-title">
                          {[l.category1, l.category2, l.category3].filter(Boolean).join(" / ") || l.category}
                        </div>
                        {l.category1 && (
                          <div className="adm-cell-sub">{l.category1}</div>
                        )}
                      </td>
                      <td className="adm-mono">{l.url}</td>
                      <td className="adm-cell-actions">
                        <button className="adm-btn xs" onClick={() => startEdit(l)}>编辑</button>{" "}
                        <button className="adm-btn xs no" onClick={() => remove(l.id)} disabled={busy}>删除</button>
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
