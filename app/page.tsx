"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

const CURL_EXAMPLE = `curl -X POST https://z9x-api.vercel.app/api/relay \\
  -H "Authorization: Bearer <你的 z9x-api Key>" \\
  -H "X-Upstream-Authorization: Bearer <你的上游凭证>" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://api.example.com/v1/data","method":"GET"}'`;

const FEATURES = [
  { icon: "⌘", title: "统一鉴权", desc: "GitHub 登录换一个 API Key，所有上游调用统一入口，凭证不落地。" },
  { icon: "◈", title: "精准限流", desc: "每 60 秒 10 次的配额，响应头实时返回剩余次数，超限自动 429。" },
  { icon: "▤", title: "用量透明", desc: "每一次调用都可追溯，谁在调、调了多少、还剩多少，一目了然。" },
  { icon: "⇄", title: "通用转发", desc: "任意 HTTP 上游都能转发，自带凭证透传，服务端零存储。" },
];

const STEPS = [
  { n: "01", title: "登录拿 Key", desc: "用 GitHub 一键登录，生成一个属于你的 API Key。" },
  { n: "02", title: "带上上游凭证", desc: "请求时用 X-Upstream-Authorization 带上你自己的凭证。" },
  { n: "03", title: "统一调用", desc: "一个入口转发到任意上游，鉴权、限流、统计全帮你做好。" },
];

function Logo({ small = false }: { small?: boolean }) {
  return <span className={small ? "logo small" : "logo"}>Z9</span>;
}

function Landing() {
  return (
    <main className="site">
      <header className="site-nav">
        <div className="brand"><Logo small /> <span>z9x-api</span></div>
        <nav>
          <a href="#features">特性</a>
          <a href="#how">原理</a>
          <a href="#pricing">定价</a>
          <button className="primary sm" onClick={() => signIn("github")}>GitHub 登录</button>
        </nav>
      </header>

      <section className="hero">
        <div className="badge">免费版现已上线 · 无需信用卡</div>
        <h1>一个 Key，<br /><span className="accent">掌控每一次 API 调用</span></h1>
        <p className="hero-sub">
          z9x-api 是带鉴权、限流和用量统计的 API 代理网关。<br />
          自带上游凭证，通过统一入口调用任意 API——服务端零存储，不碰你的数据。
        </p>
        <div className="hero-actions">
          <button className="primary lg" onClick={() => signIn("github")}>免费开始 →</button>
          <a className="ghost lg" href="#how">了解原理</a>
        </div>
        <p className="hero-note">开源透明 · 零成本起步 · 凭证由你掌控</p>
      </section>

      <section id="features" className="section">
        <h2>为开发者准备的治理能力</h2>
        <p className="section-sub">把重复的鉴权、限流、统计交给网关，你只管调用上游。</p>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="section alt">
        <h2>三步开始</h2>
        <p className="section-sub">从登录到第一次转发，不到一分钟。</p>
        <div className="step-grid">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="step-n">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="code-block">
          <div className="code-head"><span className="dot" /><span className="dot" /><span className="dot" /> <span className="code-title">终端</span></div>
          <pre>{CURL_EXAMPLE}</pre>
        </div>
        <p className="code-note">你的上游凭证只在请求头里透传，z9x-api 不保存、不记录、不转售。</p>
      </section>

      <section id="pricing" className="section">
        <h2>简单透明的定价</h2>
        <p className="section-sub">先用免费版跑通，需要更多时再升级。</p>
        <div className="pricing-grid">
          <div className="price-card current">
            <div className="plan">免费版</div>
            <div className="price">¥0 <span>/ 永久</span></div>
            <ul>
              <li>GitHub 登录</li>
              <li>1 个 API Key</li>
              <li>10 次 / 分钟限流</li>
              <li>通用代理转发</li>
              <li>凭证透传（零存储）</li>
            </ul>
            <button className="primary lg" onClick={() => signIn("github")}>当前方案</button>
          </div>
          <div className="price-card soon">
            <div className="plan">订阅版</div>
            <div className="price">敬请期待</div>
            <ul>
              <li>更高限流配额</li>
              <li>多个 API Key</li>
              <li>用量统计面板</li>
              <li>缓存 / 重试 / 熔断</li>
              <li>预置常用上游</li>
            </ul>
            <button className="ghost lg" disabled>即将推出</button>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="brand"><Logo small /> <span>z9x-api</span></div>
        <p>带治理能力的 API 代理网关 · 凭证由你掌控</p>
      </footer>
    </main>
  );
}

function Dashboard() {
  const { data: session } = useSession();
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

  return (
    <main className="wrap">
      <header className="topbar">
        <div className="brand"><Logo small /> z9x-api</div>
        <div className="user">
          <span>{session?.user?.name ?? session?.user?.email}</span>
          <button className="ghost" onClick={() => signOut()}>退出</button>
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

export default function Home() {
  const { status } = useSession();
  // loading 时也渲染官网：未登录用户首屏即是完整落地页，对 SEO 友好。
  // 已登录用户 hydration 后会短暂看到官网再切到控制台，体验可接受。
  return status === "authenticated" ? <Dashboard /> : <Landing />;
}
