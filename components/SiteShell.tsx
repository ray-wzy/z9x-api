"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { monogramChar, monogramTone } from "@/lib/nav-ui";

type NavItem = { href: string; label: string; icon: React.ReactNode };
type NavGroup = { title: string; items: NavItem[] };

export type NavCategory = { name: string };

const ROLE_LABEL: Record<string, string> = {
  admin: "管理员",
  editor: "审核员",
  creator: "创作者",
};

const ico = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const GROUPS: NavGroup[] = [
  {
    title: "浏览",
    items: [
      { href: "/", label: "网址导航", icon: ico("M4 11.5 12 4l8 7.5M6 10v9a1 1 0 0 0 1 1h3.5v-5.5h3V20H17a1 1 0 0 0 1-1v-9") },
      { href: "/topics", label: "生活百科", icon: ico("M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h9") },
    ],
  },
  {
    title: "工具",
    items: [
      { href: "/console", label: "API 网关", icon: ico("M4 8h13m0 0-3.5-3.5M17 8l-3.5 3.5M20 16H7m0 0 3.5-3.5M7 16l3.5 3.5") },
    ],
  },
];

export function SiteShell({
  children,
  categories = [],
}: {
  children: React.ReactNode;
  categories?: NavCategory[];
}) {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const [sideOpen, setSideOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 折叠状态本地持久化
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("rack-side-collapsed") === "1") setCollapsed(true);
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("rack-side-collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  // 路由变化时关闭移动端抽屉与下拉
  useEffect(() => {
    setSideOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // 点击下拉外部关闭
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const role = session?.role ?? "";
  const name = session?.user?.name ?? session?.user?.email ?? "用户";
  const initial = name.trim().slice(0, 1).toUpperCase();
  const avatar = session?.user?.image ?? "";

  // 后台有独立的深色外壳，不套 C 端布局
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <div className={`c-shell ${sideOpen ? "side-open" : ""} ${collapsed ? "side-collapsed" : ""}`}>
      {sideOpen && <div className="c-backdrop" onClick={() => setSideOpen(false)} />}

      {/* 左侧导航 */}
      <aside className="c-side">
        <div className="c-brand-row">
          <Link href="/" className="c-brand">
            <span className="c-brand-mark">R</span>
            <span className="c-brand-text">Rack</span>
          </Link>
          <button
            className="c-fold-btn"
            aria-label={collapsed ? "展开侧栏" : "折叠侧栏"}
            title={collapsed ? "展开侧栏" : "折叠侧栏"}
            onClick={() => setCollapsed((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
              <path d="M9.5 4.5v15" />
              {collapsed ? (
                <path d="m15.5 9.5 2.5 2.5-2.5 2.5" />
              ) : (
                <path d="m15.5 9.5-2.5 2.5 2.5 2.5" />
              )}
            </svg>
          </button>
        </div>

        <nav className="c-nav">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <div className="c-nav-group">{g.title}</div>
              {g.items.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link key={item.href} href={item.href} className={active ? "on" : ""} title={item.label}>
                    <span className="c-nav-ico">{item.icon}</span>
                    <span className="c-nav-label">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}

          {categories.length > 0 && (
            <div>
              <div className="c-nav-group">分类</div>
              <div className="c-nav-cats">
                {categories.map((c) => {
                  const href = `/category/${encodeURIComponent(c.name)}`;
                  let active = false;
                  if (pathname.startsWith("/category/")) {
                    try {
                      active = decodeURIComponent(pathname.slice("/category/".length)) === c.name;
                    } catch {
                      active = pathname === href;
                    }
                  }
                  const tone = monogramTone(c.name);
                  return (
                    <Link key={c.name} href={href} className={active ? "on" : ""} title={c.name}>
                      <span
                        className="c-nav-cat-ico"
                        style={{ background: tone.bg, color: tone.fg }}
                        aria-hidden
                      >
                        {monogramChar(c.name)}
                      </span>
                      <span className="c-nav-cat-name">{c.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        <div className="c-side-foot">
          <Link href="/console" className="c-side-cta" title="API 网关">
            <span className="c-side-cta-ico" aria-hidden>
              {ico("M4 8h13m0 0-3.5-3.5M17 8l-3.5 3.5M20 16H7m0 0 3.5-3.5M7 16l3.5 3.5")}
            </span>
            <span className="c-side-cta-label">API 网关</span>
          </Link>
        </div>
      </aside>

      {/* 右侧主区域 */}
      <div className="c-main">
        {/* 顶栏：只放菜单按钮与用户，不放搜索（搜索在内容区，全站唯一） */}
        <header className="c-top">
          <button
            className="c-menu-btn"
            aria-label="打开菜单"
            onClick={() => (collapsed ? setCollapsed(false) : setSideOpen((v) => !v))}
          >
            {ico("M4 7h16M4 12h16M4 17h16")}
          </button>

          <div className="c-top-right" ref={menuRef}>
            {status === "loading" ? (
              <span className="c-top-loading">···</span>
            ) : session ? (
              <div className="c-user">
                <button
                  className="c-user-trigger"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen}
                >
                  <span className="c-avatar">
                    {avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={avatar} alt="" />
                    ) : (
                      initial
                    )}
                  </span>
                  <span className="c-user-name">{name}</span>
                  <span className="c-user-caret" aria-hidden>▾</span>
                </button>

                {menuOpen && (
                  <div className="c-dropdown">
                    <div className="c-dropdown-head">
                      <div className="c-dropdown-name">{name}</div>
                      {role && <div className="c-dropdown-role">{ROLE_LABEL[role] ?? role}</div>}
                    </div>
                    <Link href="/console">API 网关</Link>
                    {(role === "admin" || role === "editor" || role === "creator") && (
                      <Link href="/admin">工作台</Link>
                    )}
                    <div className="c-dropdown-divider" />
                    <button className="danger" onClick={() => signOut({ callbackUrl: "/" })}>
                      退出登录
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="c-top-btn primary" onClick={() => signIn("github")}>
                登录
              </button>
            )}
          </div>
        </header>

        <div className="c-content">{children}</div>
      </div>
    </div>
  );
}
