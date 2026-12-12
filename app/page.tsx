"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();
  const [apiKey, setApiKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [targetUrl, setTargetUrl] = useState("https://httpbin.org/get");
  const [method, setMethod] = useState("GET");
  const [payload, setPayload] = useState('{"hello":"world"}');
  const [result, setResult] = useState("");

  async function createKey() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/key", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "生成失败");
      setApiKey(data.key);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  async function sendRequest() {
    setBusy(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/relay", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          url: targetUrl,
          method,
          body: method === "GET" || method === "HEAD" ? undefined : JSON.parse(payload || "{}"),
        }),
      });
      const text = await res.text();
      setResult(
        `HTTP ${res.status}\nX-RateLimit-Remaining: ${res.headers.get("x-ratelimit-remaining") ?? "-"}\n\n${text}`,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  if (status === "loading") {
    return (
      <main className="wrap">
        <p className="muted">加载中…</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="wrap center">
        <div className="card hero">
          <div className="logo">Z9</div>
          <h1>z9x-api</h1>
          <p className="muted">GitHub 登录 · API Key · 限流转发 —— 零成本 MVP</p>
          <button className="primary" onClick={() => signIn("github")}>
            使用 GitHub 登录
          </button>
          <p className="hint">首次使用请先在 GitHub OAuth App 中登记回调地址。</p>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap">
      <header className="topbar">
        <div className="brand">
          <span className="logo small">Z9</span> z9x-api
        </div>
        <div className="user">
          <span>{session.user?.name ?? session.user?.email}</span>
          <button className="ghost" onClick={() => signOut()}>
            退出
          </button>
        </div>
      </header>

      <section className="card">
        <h2>1. 生成 API Key</h2>
        <p className="muted">密钥由服务端签名生成，无需数据库。请妥善保管。</p>
        <button className="primary" onClick={createKey} disabled={busy}>
          {busy ? "处理中…" : apiKey ? "重新生成" : "生成 API Key"}
        </button>
        {apiKey && (
          <div className="keybox">
            <code>{apiKey}</code>
            <button className="ghost" onClick={() => navigator.clipboard?.writeText(apiKey)}>
              复制
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>2. 测试请求转发</h2>
        <p className="muted">
          默认限流：每 60 秒 10 次。外部调用请带 <code>Bearer &lt;API Key&gt;</code> 访问{" "}
          <code>/api/relay</code>。
        </p>
        <div className="form">
          <label>
            目标 URL
            <input
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://httpbin.org/get"
            />
          </label>
          <label>
            方法
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>PATCH</option>
              <option>DELETE</option>
            </select>
          </label>
          <label>
            Body（JSON）
            <textarea value={payload} onChange={(e) => setPayload(e.target.value)} rows={3} />
          </label>
          <button className="primary" onClick={sendRequest} disabled={busy || !apiKey}>
            发送请求
          </button>
        </div>
        {result && <pre className="result">{result}</pre>}
      </section>

      {error && <p className="error">{error}</p>}
    </main>
  );
}
