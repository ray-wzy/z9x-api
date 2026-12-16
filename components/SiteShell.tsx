"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";

type NavItem = { href: string; label: string; ico: string };
type NavGroup = { title: string; items: NavItem[] };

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
      { href: "/topics", label: "技术主题", ico: "▤" },
    ],
  },
  {
    title: "工具",
    items: [
      { href: "/console", label: "API 网关", ico: "⇄" },
    ],
  },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();

  const [sideOpen, setSideOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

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
    <div className={`c-shell ${sideOpen ? "side-open" : ""}`}>
      {/* 移动端遮罩 */}
      {sideOpen && <div className="c-backdrop" onClick={() => setSideOpen(false)} />}

      {/* 左侧导航 */}
      <aside className="c-side">
        <Link href="/" className="c-brand">
          <span className="c-brand-mark">Z9</span>
          <span>
            z9x-api
            <span className="c-brand-sub"> · 聚合站</span>
          </span>
        </Link>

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
        </nav>

        <div className="c-side-foot">
          <p className="c-side-tip">
            发现好工具，读技术主题，用同一个 Key 转发任意 API。
            <br />
            <Link href="/console">生成你的 API Key →</Link>
          </p>
        </div>
      </aside>

      {/* 右侧主区域 */}
      <div className="c-main">
        {/* 顶部栏：搜索 + 用户菜单 */}
        <header className="c-top">
          <button
            className="c-menu-btn"
            aria-label="打开菜单"
            onClick={() => setSideOpen((v) => !v)}
          >
            ☰
          </button>

          <form className="c-top-search" onSubmit={submitSearch}>
            <span className="c-top-search-ico">⌕</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索技术主题…"
              aria-label="搜索技术主题"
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
