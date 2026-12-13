"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";

const NAV = [
  { href: "/", label: "导航" },
  { href: "/blog", label: "博客" },
  { href: "/console", label: "API 网关" },
  { href: "/admin", label: "管理" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <header className="site-nav">
      <Link href="/" className="brand">
        <span className="logo small">Z9</span>
        <span>z9x-api</span>
      </Link>
      <nav>
        {NAV.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={active ? "nav-link active" : "nav-link"}>
              {item.label}
            </Link>
          );
        })}
        {status === "loading" ? (
          <span className="muted" style={{ margin: 0, fontSize: 13 }}>···</span>
        ) : session ? (
          <div className="user">
            <span>{session.user?.name ?? session.user?.email}</span>
            <button className="ghost sm" onClick={() => signOut()}>退出</button>
          </div>
        ) : (
          <button className="primary sm" onClick={() => signIn("github")}>GitHub 登录</button>
        )}
      </nav>
    </header>
  );
}
