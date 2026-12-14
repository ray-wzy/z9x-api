"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import type { Role } from "@/lib/supabase";

type NavItem = {
  href: string;
  label: string;
  ico: string;
  badge?: number;
  roles: Role[];
};

const ROLE_LABEL: Record<Role, string> = {
  admin: "管理员",
  editor: "审核员",
  creator: "创作者",
};

export function AdminShell({
  children,
  role,
  name,
  avatar,
  pendingCount,
}: {
  children: React.ReactNode;
  role: Role;
  name: string;
  avatar: string;
  pendingCount: number;
}) {
  const pathname = usePathname();

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: "总览",
      items: [{ href: "/admin", label: "概览", ico: "◱", roles: ["admin", "editor", "creator"] }],
    },
    {
      title: "内容",
      items: [
        { href: "/admin/posts", label: "主题管理", ico: "▤", roles: ["admin", "editor"] },
        { href: "/admin/mine", label: "我的投稿", ico: "✎", roles: ["admin", "editor", "creator"] },
        { href: "/admin/review", label: "待审队列", ico: "◎", badge: pendingCount, roles: ["admin", "editor"] },
      ],
    },
    {
      title: "站点",
      items: [
        { href: "/admin/links", label: "导航链接", ico: "⌘", roles: ["admin"] },
        { href: "/admin/users", label: "用户权限", ico: "◔", roles: ["admin"] },
      ],
    },
  ];

  const initial = (name || "U").trim().slice(0, 1).toUpperCase();

  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link href="/" className="adm-brand">
          <span className="adm-brand-mark">Z9</span>
          <span>
            z9x-api
            <span className="adm-brand-sub"> · 管理后台</span>
          </span>
        </Link>

        <nav className="adm-nav">
          {groups.map((g) => {
            const visible = g.items.filter((i) => i.roles.includes(role));
            if (visible.length === 0) return null;
            return (
              <div key={g.title}>
                <div className="adm-nav-group">{g.title}</div>
                {visible.map((item) => {
                  const active =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);
                  return (
                    <Link key={item.href} href={item.href} className={active ? "on" : ""}>
                      <span className="adm-nav-ico">{item.ico}</span>
                      <span>{item.label}</span>
                      {item.badge ? <span className="adm-nav-badge">{item.badge}</span> : null}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="adm-side-foot">
          <div className="adm-side-user">
            <span className="adm-avatar">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt="" />
              ) : (
                initial
              )}
            </span>
            <span className="adm-side-user-meta">
              <span className="adm-side-user-name">{name || "未命名"}</span>
              <span className="adm-role-pill">{ROLE_LABEL[role]}</span>
            </span>
          </div>
          <button className="adm-side-out" onClick={() => signOut({ callbackUrl: "/" })}>
            退出登录
          </button>
        </div>
      </aside>

      <div className="adm-main">{children}</div>
    </div>
  );
}

/** 后台页面通用头部（客户端组件内用） */
export function AdminTop({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="adm-top">
      <div>
        <h1>{title}</h1>
        {subtitle ? <p className="adm-top-sub">{subtitle}</p> : null}
      </div>
      {actions ? <div className="adm-top-actions">{actions}</div> : null}
    </div>
  );
}
