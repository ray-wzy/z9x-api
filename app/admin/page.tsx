import Link from "next/link";
import { getActor, hasAtLeast } from "@/lib/permission";
import { getLinks, getPostsByAuthor, getPostsByStatus, isSupabaseConfigured, listProfiles } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const actor = await getActor();
  if (!actor) return null;

  const isReviewer = hasAtLeast(actor.role, "editor");
  const isAdmin = hasAtLeast(actor.role, "admin");

  let links = 0;
  let published = 0;
  let pending = 0;
  let mine = 0;
  let users = 0;

  if (isSupabaseConfigured) {
    try {
      const [l, p, pg, us, my] = await Promise.all([
        getLinks(),
        getPostsByStatus("published"),
        isReviewer ? getPostsByStatus("pending") : Promise.resolve([]),
        isAdmin ? listProfiles() : Promise.resolve([]),
        actor.profileId ? getPostsByAuthor(actor.profileId) : Promise.resolve([]),
      ]);
      links = l.length;
      published = p.length;
      pending = pg.length;
      users = us.length;
      mine = my.length;
    } catch {
      /* 数据库异常时展示 0，不阻塞页面 */
    }
  }

  const stats: { label: string; value: number | string; foot: string; warn?: boolean }[] = isReviewer
    ? [
        { label: "已发布主题", value: published, foot: "对所有人可见" },
        { label: "待审稿件", value: pending, foot: pending > 0 ? "需要处理" : "队列已清空", warn: pending > 0 },
        { label: "导航链接", value: links, foot: "首页展示" },
        { label: "用户账号", value: users, foot: isAdmin ? "含创作者与审核员" : "—" },
      ]
    : [
        { label: "我的投稿", value: mine, foot: "含草稿与被驳回" },
        { label: "已发布主题", value: published, foot: "全站可见" },
        { label: "内容状态", value: pending > 0 ? "审核中" : "正常", foot: "投稿需审核后发布" },
        { label: "账号角色", value: actor.role === "creator" ? "创作者" : "管理员", foot: "可投稿主题" },
      ];

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>概览</h1>
          <p className="adm-top-sub">
            {isReviewer ? "站点运行状态与待办事项" : "你的创作进度"}
          </p>
        </div>
        <div className="adm-top-actions">
          <Link href="/admin/mine" className="adm-btn primary">
            写新主题
          </Link>
        </div>
      </div>

      <div className="adm-body">
        <div className="adm-stats">
          {stats.map((s) => (
            <div key={s.label} className={`adm-stat ${s.warn ? "warn" : ""}`}>
              <div className="adm-stat-label">{s.label}</div>
              <div className="adm-stat-value">{s.value}</div>
              <div className="adm-stat-foot">{s.foot}</div>
            </div>
          ))}
        </div>

        {isReviewer && pending > 0 && (
          <div className="adm-panel">
            <div className="adm-panel-head">
              <h2>待办</h2>
              <Link href="/admin/review" className="adm-btn xs">
                去审核 →
              </Link>
            </div>
            <div className="adm-panel-body">
              <p style={{ fontSize: 13.5, margin: 0, color: "var(--adm-dim)" }}>
                有 <strong style={{ color: "var(--adm-amber)" }}>{pending}</strong> 篇稿件正在等待审核。
                审核通过后立即对全站可见。
              </p>
            </div>
          </div>
        )}

        <div className="adm-panel">
          <div className="adm-panel-head">
            <h2>快捷入口</h2>
          </div>
          <div className="adm-panel-body" style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            <Link href="/admin/mine" className="adm-btn">我的投稿</Link>
            {isReviewer && <Link href="/admin/review" className="adm-btn">待审队列</Link>}
            {isReviewer && <Link href="/admin/posts" className="adm-btn">全部主题</Link>}
            {isAdmin && <Link href="/admin/links" className="adm-btn">导航链接</Link>}
            {isAdmin && <Link href="/admin/users" className="adm-btn">用户权限</Link>}
            <Link href="/" className="adm-btn">返回站点</Link>
          </div>
        </div>
      </div>
    </>
  );
}
