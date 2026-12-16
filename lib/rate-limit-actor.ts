import type { Actor } from "./permission";
import { checkRateLimit, LIMITS, type RateLimitOptions } from "./rate-limit";

/**
 * 对写操作做限流。key 用 githubId，避免不同用户的额度互相挤占。
 * 返回 null 表示放行；返回 Response 表示应该直接 429 返回。
 */
export function rateLimitActor(
  actor: Actor,
  action: string,
  options: RateLimitOptions = LIMITS.write,
): Response | null {
  const limit = checkRateLimit(`${actor.githubId}:${action}`, options);
  if (limit.allowed) return null;

  const retryAfter = Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000));
  return Response.json(
    { error: `操作太频繁，请 ${retryAfter} 秒后再试` },
    {
      status: 429,
      headers: {
        "X-RateLimit-Limit": String(options.max ?? 10),
        "X-RateLimit-Remaining": "0",
        "Retry-After": String(retryAfter),
      },
    },
  );
}
