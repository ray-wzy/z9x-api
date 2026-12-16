import crypto from "node:crypto";

const SECRET = process.env.API_KEY_SECRET ?? "dev-only-api-key-secret";

type Claims = { sub: string; iat: number };

const encode = (value: string | Buffer) => Buffer.from(value).toString("base64url");

const PREFIX = "rack_";
/** 旧前缀，保留校验兼容，避免已签发的 Key 失效 */
const LEGACY_PREFIX = "kr_";

/** 签名生成 API Key，无数据库依赖（密钥本身携带用户信息）。 */
export function generateApiKey(subject: string): string {
  const payload = encode(JSON.stringify({ sub: subject, iat: Date.now() } satisfies Claims));
  const signature = encode(crypto.createHmac("sha256", SECRET).update(payload).digest());
  return `${PREFIX}${payload}.${signature}`;
}

/** 校验签名并返回载荷，失败返回 null。 */
export function verifyApiKey(key: string): Claims | null {
  const token = key.startsWith(PREFIX)
    ? key.slice(PREFIX.length)
    : key.startsWith(LEGACY_PREFIX)
      ? key.slice(LEGACY_PREFIX.length)
      : key;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = encode(crypto.createHmac("sha256", SECRET).update(payload).digest());
  const givenBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  if (
    givenBytes.length !== expectedBytes.length ||
    !crypto.timingSafeEqual(givenBytes, expectedBytes)
  ) {
    return null;
  }

  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Claims;
    if (!claims.sub || typeof claims.iat !== "number") return null;
    return claims;
  } catch {
    return null;
  }
}
