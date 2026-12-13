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

export type Link = {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  icon: string;
  sort_order: number;
  created_at: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  cover: string;
  published: boolean;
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

// ---------- 文章 ----------
export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

export async function getAllPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function createPost(input: Omit<Post, "id" | "created_at" | "updated_at">): Promise<Post> {
  const { data, error } = await supabase.from("posts").insert(input).select().single();
  if (error) throw error;
  return data as Post;
}

export async function updatePost(id: string, input: Partial<Post>): Promise<void> {
  const { error } = await supabase.from("posts").update({ ...input, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) throw error;
}

export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw error;
}
