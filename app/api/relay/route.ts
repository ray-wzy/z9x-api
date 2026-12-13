import { verifyApiKey } from "@/lib/api-key";
import { checkRateLimit } from "@/lib/rate-limit";

// 基础 SSRF 防护：禁止私网 / 回环地址
const BLOCKED_HOST =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.|\[::)/i;

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization") ?? "";
  const apiKey = authorization.toLowerCase().startsWith("bearer ")
    ? authorization.slice(7).trim()
    : "";

  const claims = apiKey ? verifyApiKey(apiKey) : null;
  if (!claims) {
    return Response.json({ error: "Invalid or missing API key" }, { status: 401 });
  }

  const limit = checkRateLimit(apiKey);
  const responseHeaders = new Headers({
    "X-RateLimit-Limit": "10",
    "X-RateLimit-Remaining": String(limit.remaining),
  });

  if (!limit.allowed) {
    responseHeaders.set(
      "Retry-After",
      String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
    );
    return Response.json({ error: "Rate limit exceeded" }, { status: 429, headers: responseHeaders });
  }

  let input: {
    url?: string;
    method?: string;
    headers?: Record<string, string>;
    body?: unknown;
  };
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON" }, { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(input.url ?? "");
  } catch {
    return Response.json({ error: "Invalid target url" }, { status: 400 });
  }
  if (!["http:", "https:"].includes(target.protocol) || BLOCKED_HOST.test(target.hostname)) {
    return Response.json({ error: "Target host is not allowed" }, { status: 400 });
  }

  const method = (input.method ?? "GET").toUpperCase();
  const forwardHeaders = new Headers(input.headers ?? {});

  // 清理不应透传的逐跳头，防止 z9x-api 自身的 Key 或内部头泄漏给上游。
  forwardHeaders.delete("host");
  forwardHeaders.delete("authorization");
  forwardHeaders.delete("content-length");
  forwardHeaders.delete("x-upstream-authorization");

  // 用户自带的上游凭证：从专用头读取，原样透传给上游，服务端不存储、不缓存。
  // BYOK 治理层模式：避免转售他人 API，也不承担凭证保管责任。
  const upstreamAuth = request.headers.get("x-upstream-authorization");
  if (upstreamAuth) {
    forwardHeaders.set("authorization", upstreamAuth);
  }

  const hasBody = !["GET", "HEAD"].includes(method) && input.body !== undefined;
  const body = hasBody
    ? typeof input.body === "string"
      ? input.body
      : JSON.stringify(input.body)
    : undefined;
  if (hasBody && !forwardHeaders.has("content-type")) {
    forwardHeaders.set("content-type", "application/json");
  }

  try {
    const upstream = await fetch(target.toString(), { method, headers: forwardHeaders, body });
    const text = await upstream.text();
    responseHeaders.set("content-type", upstream.headers.get("content-type") ?? "application/json");
    return new Response(text, { status: upstream.status, headers: responseHeaders });
  } catch (error) {
    return Response.json(
      { error: "Upstream request failed", detail: String(error) },
      { status: 502 },
    );
  }
}
