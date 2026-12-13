-- z9x-api 聚合站数据库结构
-- 在 Supabase 控制台 → SQL Editor 里执行本文件

-- ========== 导航链接表 ==========
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null,
  description text default '',
  category text not null default '其他',
  icon text default '',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ========== 文章表 ==========
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text default '',
  content text not null,
  tags text[] default '{}',
  cover text default '',
  published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========== 索引 ==========
create index if not exists links_category_idx on links (category);
create index if not exists posts_published_idx on posts (published, created_at desc);

-- ========== Row Level Security ==========
-- 公开读取：任何人可看导航和已发布文章
alter table links enable row level security;
alter table posts enable row level security;

create policy "links public read" on links for select using (true);
create policy "posts public read" on posts for select using (published = true);

-- 写入：服务端用 service_role key 绕过 RLS，前端不直接写。
-- 因此不开放 anon / authenticated 的 insert/update/delete 策略。

-- ========== 示例数据（可选）==========
insert into links (name, url, description, category, sort_order) values
  ('GitHub', 'https://github.com', '代码托管与协作', '开发工具', 1),
  ('Vercel', 'https://vercel.com', '前端部署平台', '开发工具', 2),
  ('Supabase', 'https://supabase.com', '开源后端即服务', '开发工具', 3),
  ('MDN Web Docs', 'https://developer.mozilla.org', 'Web 技术文档', '学习资源', 4),
  ('React', 'https://react.dev', '前端框架', '学习资源', 5)
on conflict do nothing;

insert into posts (slug, title, summary, content, tags) values
  ('hello-z9x', '欢迎来到 z9x-api', '这是第一篇示例文章，介绍这个聚合站的由来。',
   E'# 欢迎来到 z9x-api\n\n这是一个把**网址导航**、**技术博客**和 **API 网关**聚合在一起的应用。\n\n## 为什么做这个\n\n- 把常用工具和文章放在一个地方\n- 用一个 Key 管理所有 API 调用\n\n Happy coding!',
   ARRAY['公告', '教程'])
on conflict do nothing;
