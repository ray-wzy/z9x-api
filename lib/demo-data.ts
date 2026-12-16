import type { Link, Post } from "./supabase";

// 未配置 Supabase 时的演示数据，仅用于预览界面。
// 配置环境变量后自动切换到真实数据。

export const demoLinks: Link[] = [
  { id: "1", name: "GitHub", url: "https://github.com", description: "代码托管与协作", category: "代码托管", category1: "技术", category2: "后端开发", category3: "代码托管", icon: "⌘", sort_order: 1, created_at: "" },
  { id: "2", name: "Vercel", url: "https://vercel.com", description: "前端部署平台", category: "托管平台", category1: "技术", category2: "运维部署", category3: "托管平台", icon: "▲", sort_order: 2, created_at: "" },
  { id: "3", name: "Supabase", url: "https://supabase.com", description: "开源后端即服务", category: "BaaS", category1: "技术", category2: "后端开发", category3: "BaaS", icon: "◈", sort_order: 3, created_at: "" },
  { id: "4", name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Web 技术文档", category: "文档手册", category1: "技术", category2: "前端开发", category3: "文档手册", icon: "▤", sort_order: 4, created_at: "" },
  { id: "5", name: "React", url: "https://react.dev", description: "前端框架官方文档", category: "框架", category1: "技术", category2: "前端开发", category3: "框架", icon: "⚛", sort_order: 5, created_at: "" },
  { id: "6", name: "Next.js", url: "https://nextjs.org", description: "React 全栈框架", category: "框架", category1: "技术", category2: "前端开发", category3: "框架", icon: "N", sort_order: 6, created_at: "" },
  { id: "7", name: "httpbin", url: "https://httpbin.org", description: "HTTP 请求测试服务", category: "调试", category1: "技术", category2: "后端开发", category3: "调试", icon: "◉", sort_order: 7, created_at: "" },
  { id: "8", name: "Excalidraw", url: "https://excalidraw.com", description: "手绘风格白板", category: "灵感", category1: "技术", category2: "设计创意", category3: "灵感", icon: "✎", sort_order: 8, created_at: "" },
];

export const demoPosts: Post[] = [
  {
    id: "1",
    slug: "welcome-to-rack",
    title: "欢迎来到 Rack",
    summary: "一个把网址导航、技术主题和 API 网关聚合在一起的应用，为什么要做它。",
    content: `# 欢迎来到 Rack

这是一个把 **网址导航**、**技术主题** 和 **API 网关** 聚合在一起的应用。

## 为什么做这个

- 把常用工具和文章放在一个地方
- 用一个 Key 管理所有 API 调用
- 凭证自带、服务端零存储

## 技术栈

Next.js 15 + Supabase + NextAuth。

\`\`\`bash
npm install
npm run dev
\`\`\`

Happy coding!`,
    tags: ["公告", "随笔"],
    cover: "",
    status: "published",
    published: true,
    author_id: null,
    reject_reason: "",
    reviewed_by: null,
    reviewed_at: null,
    submitted_at: null,
    created_at: "2026-12-13T00:00:00Z",
    updated_at: "2026-12-13T00:00:00Z",
  },
  {
    id: "2",
    slug: "byok-gateway-design",
    title: "为什么 API 网关要走 BYOK 模式",
    summary: "自带凭证、服务端零存储——这是中转类服务避开侵权与责任风险的关键设计。",
    content: `# BYOK 模式

BYOK 即 Bring Your Own Key。用户自带上游凭证，网关只做鉴权、限流和转发。

## 好处

1. 不碰凭证转售，规避侵权
2. 不承担凭证保管责任
3. 自研的治理能力成为真正壁垒

请求头示例：

\`\`\`bash
curl -X POST /api/relay \\
  -H "X-Upstream-Authorization: Bearer <你的凭证>" \\
  -d '{"url":"https://api.example.com"}'
\`\`\``,
    tags: ["架构", "API"],
    cover: "",
    status: "published",
    published: true,
    author_id: null,
    reject_reason: "",
    reviewed_by: null,
    reviewed_at: null,
    submitted_at: null,
    created_at: "2026-12-12T00:00:00Z",
    updated_at: "2026-12-12T00:00:00Z",
  },
];
