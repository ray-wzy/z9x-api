-- 清空 links 表，以便重新导入 v2（9 分类）种子数据。
-- 谨慎：会删除全部现有导航链接，仅用于分类体系调整时重置。
-- 在 Supabase SQL Editor 执行，或直接运行 scripts/reset-and-import.mjs。
truncate table links restart identity;
