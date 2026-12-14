"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SignIn() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.replace("/admin");
  }, [status, router]);

  return (
    <main className="wrap center" style={{ minHeight: "70vh" }}>
      <div className="card empty-state" style={{ maxWidth: 400 }}>
        <h2>登录 z9x-api</h2>
        <p className="muted">管理后台需要 GitHub 账号登录。未开通投稿权限的账号登录后仅可浏览站点。</p>
        <button className="primary" onClick={() => signIn("github", { callbackUrl: "/admin" })}>
          使用 GitHub 登录
        </button>
      </div>
    </main>
  );
}
