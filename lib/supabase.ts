import { createClient } from "@supabase/supabase-js";

// 服务端专用客户端：使用 service_role key 绕过 RLS，可读写。
// 只在服务端（Server Component / Route Handler）使用，切勿暴露到浏览器。
// 用占位值初始化，保证未配置环境变量时也能构建；真正请求会在未配置时失败并给出清晰错误。
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "placeholder-service-role-key";

export const isSupabaseConfigured =
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

export const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// ---------- 类型 ----------
export type Link = {
  id: string;
  name: string;
  url: string;
  description: string;
  /** 兼容字段：展示分类，取 category3 ?? category2 ?? category1 */
  category: string;
  /** 一级大类：技术 / 生活 / 考编 */
  category1: string;
  /** 二级分类 */
  category2: string;
  /** 三级分类（最细） */
  category3: string;
  icon: string;
  sort_order: number;
  created_at: string;
};

/** 内容状态机：草稿 → 待审 → 已发布 / 已驳回 */
export type PostStatus = "draft" | "pending" | "published" | "rejected";

/** 角色：admin 全权，editor 审核，creator 只能动自己的投稿 */
export type Role = "admin" | "editor" | "creator";

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  cover: string;
  status: PostStatus;
  /** 由触发器根据 status 自动同步，仅用于向后兼容查询 */
  published: boolean;
  author_id: string | null;
  reject_reason: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  submitted_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  github_id: string;
  name: string;
  avatar: string;
  email: string;
  role: Role;
  status: "active" | "disabled";
  created_at: string;
  updated_at: string;
};

// ---------- 导航链接 ----------
export async function getLinks(): Promise<Link[]> {
  const { data, error } = await supabase
    .from("links")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Link[];
}

export async function createLink(input: Omit<Link, "id" | "created_at">): Promise<Link> {
  const { data, error } = await supabase.from("links").insert(input).select().single();
  if (error) throw error;
  return data as Link;
}

export async function updateLink(id: string, input: Partial<Link>): Promise<void> {
  const { error } = await supabase.from("links").update(input).eq("id", id);
  if (error) throw error;
}

export async function deleteLink(id: string): Promise<void> {
  const { error } = await supabase.from("links").delete().eq("id", id);
  if (error) throw error;
}

// ---------- 文章：C 端只读已发布 ----------
export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

// ---------- 文章：后台全量 ----------
export async function getAllPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("author_id", authorId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostsByStatus(status: PostStatus): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", status)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function createPost(
  input: Omit<Post, "id" | "created_at" | "updated_at" | "published" | "reviewed_by" | "reviewed_at">,
): Promise<Post> {
  const { data, error } = await supabase.from("posts").insert(input).select().single();
  if (error) throw error;
  return data as Post;
}

export async function updatePost(id: string, input: Partial<Post>): Promise<void> {
  const { error } = await supabase.from("posts").update(input).eq("id", id);
  if (error) throw error;
}

export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw error;
}

export async function getPostById(id: string): Promise<Post | null> {
  const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

// ---------- 用户档案 ----------
export async function getProfileByGithubId(githubId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("github_id", githubId)
    .maybeSingle();
  if (error) throw error;
  return (data as Profile) ?? null;
}

export async function getProfileById(id: string): Promise<Profile | null> {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as Profile) ?? null;
}

export async function upsertProfile(input: {
  github_id: string;
  name?: string;
  avatar?: string;
  email?: string;
}): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      { ...input, updated_at: new Date().toISOString() },
      { onConflict: "github_id", ignoreDuplicates: false },
    )
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function listProfiles(): Promise<Profile[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Profile[];
}

export async function setProfileRole(id: string, role: Role): Promise<void> {
  const { error } = await supabase
    .from("profiles")
    .update({ role, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export async function setProfileStatus(id: string, status: "active" | "disabled"): Promise<void> {
  const { error } = await supabase
    .from("profiles")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

// ---------- 统计 ----------
export async function getStats() {
  const [links, posts, pending, profiles] = await Promise.all([
    supabase.from("links").select("*", { count: "exact", head: true }),
    supabase.from("posts").select("*", { count: "exact", head: true }),
    supabase.from("posts").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
  ]);
  return {
    links: links.count ?? 0,
    posts: posts.count ?? 0,
    pending: pending.count ?? 0,
    users: profiles.count ?? 0,
  };
}
