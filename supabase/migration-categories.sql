-- 三级分类迁移：给 links 表增加 category1 / category2 / category3 三个字段。
-- 其中 category1 是一级大类（技术 / 生活 / 考编），category2 是二级分类，category3 是三级分类。
-- 旧的 category 字段保留（作为展示兼容），实际取 category3 ?? category2 ?? category1。
-- 在 Supabase SQL Editor 里执行，可重复执行。

alter table links add column if not exists category1 text not null default '';
alter table links add column if not exists category2 text not null default '';
alter table links add column if not exists category3 text not null default '';

-- 方便按一级/二级筛选
create index if not exists links_category1_idx on links (category1);
create index if not exists links_category2_idx on links (category2);
