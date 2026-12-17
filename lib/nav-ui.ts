// 导航站视觉工具：入口图标配色与 favicon

/**
 * 字母块配色：界面骨架保持中性灰阶，颜色只来自入口本身。
 * 每组是「浅底 + 深字」，饱和度克制，像 Notion / Linear 的头像配色。
 */
const TONES: { bg: string; fg: string }[] = [
  { bg: "#fee2e2", fg: "#b91c1c" },
  { bg: "#ffedd5", fg: "#c2410c" },
  { bg: "#fef3c7", fg: "#a16207" },
  { bg: "#dcfce7", fg: "#15803d" },
  { bg: "#cffafe", fg: "#0e7490" },
  { bg: "#dbeafe", fg: "#1d4ed8" },
  { bg: "#e0e7ff", fg: "#4338ca" },
  { bg: "#f3e8ff", fg: "#7e22ce" },
  { bg: "#fce7f3", fg: "#be185d" },
  { bg: "#f1f5f9", fg: "#475569" },
];

/** 按名称稳定地分配一个配色，同一个站点每次渲染颜色一致 */
export function monogramTone(name: string): { bg: string; fg: string } {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = (h * 31 + name.charCodeAt(i)) >>> 0;
  }
  return TONES[h % TONES.length];
}

/** 取名称首字符作为字母块内容（中文取第一个汉字） */
export function monogramChar(name: string): string {
  const first = Array.from(name.trim())[0] ?? "?";
  return first.toUpperCase();
}

/**
 * 站点自己的 favicon 路径。
 * 直接向站点请求，不经过第三方服务（国内可访问）。
 * 加载失败时由组件回退到字母块。
 */
export function faviconUrl(url: string): string {
  try {
    const u = new URL(url);
    return `${u.protocol}//${u.host}/favicon.ico`;
  } catch {
    return "";
  }
}
