-- z9x-api 角色体系与内容状态机迁移
-- 幂等设计，可重复执行

-- ========== 用户档案与角色 ==========
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  github_id text not null unique,
  name text default '',
  avatar text default '',
  email text default '',
  role text not null default 'creator'
    check (role in ('admin', 'editor', 'creator')),
  status text not null default 'active'
    check (status in ('active', 'disabled')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists profiles_github_id_idx on profiles (github_id);
create index if not exists profiles_role_idx on profiles (role);

alter table profiles enable row level security;
-- 档案不对外暴露，仅服务端 service_role 读写
drop policy if exists "profiles deny all" on profiles;

-- ========== posts 状态机迁移 ==========
-- 新增 status 字段（draft / pending / published / rejected）
alter table posts add column if not exists status text;
alter table posts add column if not exists author_id uuid references profiles (id) on delete set null;
alter table posts add column if not exists reject_reason text default '';
alter table posts add column if not exists reviewed_by uuid references profiles (id) on delete set null;
alter table posts add column if not exists reviewed_at timestamptz;
alter table posts add column if not exists submitted_at timestamptz;

-- 迁移：现有 published=true → published，false → draft
update posts set status = case when published then 'published' else 'draft' end
where status is null;

-- 加上约束与默认值
alter table posts alter column status set default 'draft';
alter table posts alter column status set not null;
alter table posts drop constraint if exists posts_status_check;
alter table posts add constraint posts_status_check
  check (status in ('draft', 'pending', 'published', 'rejected'));

create index if not exists posts_status_idx on posts (status, created_at desc);
create index if not exists posts_author_idx on posts (author_id);

-- ========== RLS：只公开读已发布 ==========
drop policy if exists "posts public read" on posts;
create policy "posts public read" on posts for select using (status = 'published');

-- ========== 同步 published 布尔值，保持向后兼容 ==========
create or replace function sync_posts_published() returns trigger as $$
begin
  new.published := (new.status = 'published');
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists posts_sync_published on posts;
create trigger posts_sync_published before insert or update on posts
  for each row execute function sync_posts_published();
