"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { catMeta } from "@/lib/nav-categories";

type NavItem = { href: string; label: string; ico: string };
type NavGroup = { title: string; items: NavItem[] };

export type NavCategory = { name: string };

const ROLE_LABEL: Record<string, string> = {
  admin: "管理员",
  editor: "审核员",
  creator: "创作者",
};

const GROUPS: NavGroup[] = [
  {
    title: "发现",
    items: [
      { href: "/", label: "导航首页", ico: "⌂" },
      { href: "/topics", label: "生活百科", ico: "▤" },
    ],
  },
  {
    title: "工具",
    items: [
      { href: "/console", label: "API 网关", ico: "⇄" },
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
  const router = useRouter();
  const { data: session, status } = useSession();

  const [sideOpen, setSideOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");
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

  // 在 /topics 页时把 URL 里的 q 回填到搜索框
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname === "/topics") {
      const urlQ = new URLSearchParams(window.location.search).get("q") ?? "";
      setQ(urlQ);
    }
  }, [pathname]);

  // 路由变化时关闭移动端抽屉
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

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/topics?q=${encodeURIComponent(term)}` : "/topics");
  }

  const role = session?.role ?? "";
  const name = session?.user?.name ?? session?.user?.email ?? "用户";
  const initial = name.trim().slice(0, 1).toUpperCase();
  const avatar = session?.user?.image ?? "";

  // 后台有独立的深色外壳，不套 C 端布局
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <div className={`c-shell ${sideOpen ? "side-open" : ""} ${collapsed ? "side-collapsed" : ""}`}>
      {/* 移动端遮罩 */}
      {sideOpen && <div className="c-backdrop" onClick={() => setSideOpen(false)} />}

      {/* 左侧导航 */}
      <aside className="c-side">
        <div className="c-brand-row">
          <Link href="/" className="c-brand">
            <span className="c-brand-mark">R</span>
            <span className="c-brand-text">
              Rack
              <span className="c-brand-sub"> 资源导航</span>
            </span>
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
                  <Link key={item.href} href={item.href} className={active ? "on" : ""}>
                    <span className="c-nav-ico">{item.ico}</span>
                    <span>{item.label}</span>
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
                  return (
                    <Link
                      key={c.name}
                      href={href}
                      className={active ? "on" : ""}
                      title={c.name}
                      style={
                        {
                          "--cat-color": catMeta(c.name).color,
                        } as React.CSSProperties
                      }
                    >
                      <span className="c-nav-cat-dot" aria-hidden />
                      <span className="c-nav-cat-name">{c.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        <div className="c-side-foot">
          <Link href="/console" className="c-side-cta">
            <span className="c-side-cta-ico" aria-hidden>⇄</span>
            <span>API 网关</span>
            <span className="c-side-cta-arrow" aria-hidden>→</span>
          </Link>
        </div>
      </aside>

      {/* 右侧主区域 */}
      <div className="c-main">
        {/* 顶部栏：搜索 + 用户菜单 */}
        <header className="c-top">
          <button
            className="c-menu-btn"
            aria-label="打开菜单"
            onClick={() => (collapsed ? setCollapsed(false) : setSideOpen((v) => !v))}
          >
            ☰
          </button>

          <form className="c-top-search" onSubmit={submitSearch}>
            <span className="c-top-search-ico">⌕</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索行业、工具或生活服务…"
              aria-label="搜索行业、工具或生活服务"
            />
          </form>

          <div className="c-top-right" ref={menuRef}>
            {status === "loading" ? (
              <span style={{ fontSize: 13, color: "var(--c-dim-2)" }}>···</span>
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
                  <span className="c-user-caret">▾</span>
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
                GitHub 登录
              </button>
            )}
          </div>
        </header>

        {/* 内容 */}
        <div className="c-content">{children}</div>
      </div>
    </div>
  );
}
