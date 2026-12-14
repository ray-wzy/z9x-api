"use client";

import { useEffect, useState } from "react";
import type { Profile, Role } from "@/lib/supabase";

const ROLE_LABEL: Record<Role, string> = {
  admin: "管理员",
  editor: "审核员",
  creator: "创作者",
};

export default function AdminUsers() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [me, setMe] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "加载失败");
      setProfiles(data.profiles ?? []);
      setMe(data.me ?? null);
    } catch (e) {
      setMsg({ type: "err", text: e instanceof Error ? e.message : String(e) });
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function patch(id: string, body: { role?: Role; status?: "active" | "disabled" }) {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, ...body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "操作失败");
      setMsg({ type: "ok", text: "已更新" });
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
          <h1>用户权限</h1>
          <p className="adm-top-sub">
            共 {profiles.length} 个账号 · 用户首次登录后自动出现，在此开通权限
          </p>
        </div>
      </div>

      <div className="adm-body">
        {msg && <div className={`adm-alert ${msg.type}`}>{msg.text}</div>}

        <div className="adm-alert warn">
          角色说明：<strong>创作者</strong>只能投稿和编辑自己的草稿；<strong>审核员</strong>可以审核和发布所有稿件；<strong>管理员</strong>拥有全部权限。
        </div>

        <div className="adm-panel">
          <div className="adm-panel-body tight">
            {profiles.length === 0 ? (
              <div className="adm-empty">
                <div className="adm-empty-ico">◔</div>
                <h3>还没有用户</h3>
                <p>用户用 GitHub 登录一次后就会出现在这里</p>
              </div>
            ) : (
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>用户</th>
                    <th>角色</th>
                    <th>状态</th>
                    <th style={{ textAlign: "right" }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((p) => {
                    const isMe = p.id === me;
                    return (
                      <tr key={p.id}>
                        <td>
                          <div className="adm-cell-title">
                            {p.name || "未命名"}
                            {isMe && <span className="adm-mono" style={{ marginLeft: 6 }}>（你）</span>}
                          </div>
                          <div className="adm-cell-sub">GitHub ID {p.github_id}</div>
                        </td>
                        <td>
                          <select
                            value={p.role}
                            disabled={busy || isMe}
                            onChange={(e) => patch(p.id, { role: e.target.value as Role })}
                            style={{ width: "auto", fontSize: 12.5, padding: "5px 9px" }}
                          >
                            <option value="creator">创作者</option>
                            <option value="editor">审核员</option>
                            <option value="admin">管理员</option>
                          </select>
                        </td>
                        <td>
                          <span className={`adm-st ${p.status === "active" ? "published" : "off"}`}>
                            {p.status === "active" ? "正常" : "已禁用"}
                          </span>
                        </td>
                        <td className="adm-cell-actions">
                          {isMe ? (
                            <span className="adm-mono">不可自改</span>
                          ) : p.status === "active" ? (
                            <button
                              className="adm-btn xs no"
                              onClick={() => patch(p.id, { status: "disabled" })}
                              disabled={busy}
                            >
                              禁用
                            </button>
                          ) : (
                            <button
                              className="adm-btn xs"
                              onClick={() => patch(p.id, { status: "active" })}
                              disabled={busy}
                            >
                              恢复
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
