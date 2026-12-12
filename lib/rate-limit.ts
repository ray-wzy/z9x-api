// MVP 版内存滑动窗口限流。
// 注意：Serverless 每个实例内存独立，正式环境请替换为 Redis / Vercel KV。
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

export function checkRateLimit(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    const resetAt = now + WINDOW_MS;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: MAX_REQUESTS - 1, resetAt };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0, resetAt: bucket.resetAt };
  }

  bucket.count += 1;
  return { allowed: true, remaining: MAX_REQUESTS - bucket.count, resetAt: bucket.resetAt };
}

// 简单清理过期桶，避免长期运行内存增长。
if (buckets.size > 1000) {
  for (const [key, value] of buckets) {
    if (Date.now() >= value.resetAt) buckets.delete(key);
  }
}
