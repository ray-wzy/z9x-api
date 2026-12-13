"use client";

import { useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import type { Link, Post } from "@/lib/supabase";

type Tab = "links" | "posts";

export default function Admin() {
  const { data: session, status } = useSession();
  const [tab, setTab] = useState<Tab>("links");
  const [links, setLinks] = useState<Link[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setError("");
    try {
      if (tab === "links") {
        const res = await fetch("/api/admin/links");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "加载失败");
        setLinks(data.links ?? []);
      } else {
        const res = await fetch("/api/admin/posts");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "加载失败");
        setPosts(data.posts ?? []);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  useEffect(() => {
    if (status === "authenticated") load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, tab]);

  if (status === "loading") {
    return <main className="wrap"><p className="muted">加载中…</p></main>;
  }

  if (!session) {
    return (
      <main className="wrap">
        <div className="card empty-state">
          <h2>需要登录</h2>
          <p className="muted">后台管理需要 GitHub 登录。</p>
          <button className="primary" onClick={() => signIn("github")}>使用 GitHub 登录</button>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap admin">
      <div className="page-head">
        <h1>后台管理</h1>
        <p className="muted">登录用户均可管理导航链接与技术主题。</p>
      </div>

      <div className="admin-tabs">
        <button className={tab === "links" ? "active" : ""} onClick={() => { setTab("links"); setNotice(""); }}>导航链接</button>
        <button className={tab === "posts" ? "active" : ""} onClick={() => { setTab("posts"); setNotice(""); }}>技术主题</button>
      </div>

      {notice && <p className="notice">{notice}</p>}
      {error && <p className="error">{error}</p>}

      {tab === "links" ? (
        <LinkManager links={links} onReload={load} onNotice={setNotice} onError={setError} />
      ) : (
        <PostManager posts={posts} onReload={load} onNotice={setNotice} onError={setError} />
      )}
    </main>
  );
}

type ManagerProps = {
  onReload: () => void;
  onNotice: (msg: string) => void;
  onError: (msg: string) => void;
};

type LinkManagerProps = ManagerProps & { links: Link[] };
type PostManagerProps = ManagerProps & { posts: Post[] };

function LinkManager({ links, onReload, onNotice, onError }: LinkManagerProps) {
  const [editing, setEditing] = useState<Link | null>(null);
  const [form, setForm] = useState({ name: "", url: "", description: "", category: "", icon: "", sort_order: "0" });
  const [busy, setBusy] = useState(false);

  function startEdit(link: Link) {
    setEditing(link);
    setForm({
      name: link.name, url: link.url, description: link.description,
      category: link.category, icon: link.icon, sort_order: String(link.sort_order),
    });
  }

  function resetForm() {
    setEditing(null);
    setForm({ name: "", url: "", description: "", category: "", icon: "", sort_order: "0" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    onError("");
    try {
      const payload = { ...form, sort_order: Number(form.sort_order) };
      const res = await fetch("/api/admin/links", {
        method: editing ? "PATCH" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(editing ? { id: editing.id, ...payload } : payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "保存失败");
      onNotice(editing ? "链接已更新" : "链接已添加");
      resetForm();
      onReload();
    } catch (e) {
      onError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("确定删除这个链接？")) return;
    setBusy(true);
    onError("");
    try {
      const res = await fetch(`/api/admin/links?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "删除失败");
      onNotice("链接已删除");
      onReload();
    } catch (e) {
      onError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="card">
        <h2>{editing ? "编辑链接" : "添加链接"}</h2>
        <form className="form" onSubmit={save}>
          <div className="form-row">
            <label>名称<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label>网址<input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://…" required /></label>
          </div>
          <div className="form-row">
            <label>分类<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="开发工具" /></label>
            <label>图标<input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="单个字符，可留空" /></label>
          </div>
          <label>描述<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label>排序<input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} /></label>
          <div className="form-actions">
            <button className="primary" disabled={busy}>{busy ? "处理中…" : editing ? "保存修改" : "添加"}</button>
            {editing && <button type="button" className="ghost" onClick={resetForm}>取消</button>}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>现有链接（{links.length}）</h2>
        {links.length === 0 ? (
          <p className="muted">暂无链接。</p>
        ) : (
          <div className="admin-list">
            {links.map((l) => (
              <div className="admin-item" key={l.id}>
                <div className="admin-item-main">
                  <strong>{l.name}</strong>
                  <span className="muted" style={{ margin: 0 }}>{l.category} · {l.url}</span>
                </div>
                <div className="admin-item-actions">
                  <button className="ghost sm" onClick={() => startEdit(l)}>编辑</button>
                  <button className="ghost sm danger" onClick={() => remove(l.id)} disabled={busy}>删除</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function PostManager({ posts, onReload, onNotice, onError }: PostManagerProps) {
  const [editing, setEditing] = useState<Post | null>(null);
  const [form, setForm] = useState({ title: "", slug: "", summary: "", tags: "", content: "", published: true });
  const [busy, setBusy] = useState(false);

  function startEdit(post: Post) {
    setEditing(post);
    setForm({
      title: post.title, slug: post.slug, summary: post.summary,
      tags: (post.tags ?? []).join(", "), content: post.content, published: post.published,
    });
  }

  function resetForm() {
    setEditing(null);
    setForm({ title: "", slug: "", summary: "", tags: "", content: "", published: true });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    onError("");
    try {
      const payload = {
        ...form,
        tags: form.tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
      };
      const res = await fetch("/api/admin/posts", {
        method: editing ? "PATCH" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(editing ? { id: editing.id, ...payload } : payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "保存失败");
      onNotice(editing ? "主题已更新" : "主题已创建");
      resetForm();
      onReload();
    } catch (e) {
      onError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("确定删除这篇主题？")) return;
    setBusy(true);
    onError("");
    try {
      const res = await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "删除失败");
      onNotice("主题已删除");
      onReload();
    } catch (e) {
      onError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="card">
        <h2>{editing ? "编辑主题" : "写新主题"}</h2>
        <form className="form" onSubmit={save}>
          <div className="form-row">
            <label>标题<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
            <label>Slug<input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="my-first-post" required /></label>
          </div>
          <label>摘要<input value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></label>
          <label>标签（逗号分隔）<input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="架构, API" /></label>
          <label>正文（Markdown）<textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={10} required /></label>
          <label className="checkbox"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> 发布</label>
          <div className="form-actions">
            <button className="primary" disabled={busy}>{busy ? "处理中…" : editing ? "保存修改" : "创建"}</button>
            {editing && <button type="button" className="ghost" onClick={resetForm}>取消</button>}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>现有主题（{posts.length}）</h2>
        {posts.length === 0 ? (
          <p className="muted">暂无主题。</p>
        ) : (
          <div className="admin-list">
            {posts.map((p) => (
              <div className="admin-item" key={p.id}>
                <div className="admin-item-main">
                  <strong>{p.title} {!p.published && <span className="tag">草稿</span>}</strong>
                  <span className="muted" style={{ margin: 0 }}>/{p.slug}</span>
                </div>
                <div className="admin-item-actions">
                  <button className="ghost sm" onClick={() => startEdit(p)}>编辑</button>
                  <button className="ghost sm danger" onClick={() => remove(p.id)} disabled={busy}>删除</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
