"use client";

import { useState } from "react";
import { signIn, useSession } from "next-auth/react";

export default function Console() {
  const { data: session, status } = useSession();
  const [apiKey, setApiKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [targetUrl, setTargetUrl] = useState("https://httpbin.org/get");
  const [upstreamAuth, setUpstreamAuth] = useState("");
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
      const headers: Record<string, string> = {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      };
      if (upstreamAuth.trim()) headers["x-upstream-authorization"] = upstreamAuth.trim();
      const res = await fetch("/api/relay", {
        method: "POST",
        headers,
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
    return <main className="wrap"><p className="muted">加载中…</p></main>;
  }

  if (!session) {
    return (
      <main className="wrap">
        <div className="card empty-state">
          <h2>需要登录</h2>
          <p className="muted">使用 GitHub 登录后才能生成 API Key 和调用网关。</p>
          <button className="primary" onClick={() => signIn("github")}>使用 GitHub 登录</button>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>API 网关</h1>
        <p className="muted">一个 Key 转发任意上游，鉴权、限流、凭证透传全帮你做好。</p>
      </div>

      <section className="card">
        <h2>1. 生成 API Key</h2>
        <p className="muted">密钥由服务端签名生成，无需数据库。请妥善保管。</p>
        <button className="primary" onClick={createKey} disabled={busy}>
          {busy ? "处理中…" : apiKey ? "重新生成" : "生成 API Key"}
        </button>
        {apiKey && (
          <div className="keybox">
            <code>{apiKey}</code>
            <button className="ghost" onClick={() => navigator.clipboard?.writeText(apiKey)}>复制</button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>2. 测试请求转发</h2>
        <p className="muted">
          限流：每 60 秒 10 次。带 <code>Bearer &lt;API Key&gt;</code> 调用 <code>/api/relay</code>。
          上游凭证通过 <code>X-Upstream-Authorization</code> 传入，服务端不存储。
        </p>
        <div className="form">
          <label>目标 URL
            <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} placeholder="https://httpbin.org/get" />
          </label>
          <label>上游凭证（可选，原样透传给上游）
            <input value={upstreamAuth} onChange={(e) => setUpstreamAuth(e.target.value)} placeholder="Bearer <你的上游 key>" />
          </label>
          <label>方法
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
            </select>
          </label>
          <label>Body（JSON）
            <textarea value={payload} onChange={(e) => setPayload(e.target.value)} rows={3} />
          </label>
          <button className="primary" onClick={sendRequest} disabled={busy || !apiKey}>发送请求</button>
        </div>
        {result && <pre className="result">{result}</pre>}
      </section>

      {error && <p className="error">{error}</p>}
    </main>
  );
}
