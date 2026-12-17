// 导航分类顺序（纯常量，供首页浏览与左侧导航共用）
// 分类结构照搬 x6d.com：7 个一级分类 + 62 个二级栏目

/** 分类视觉标识：编号（编辑式目录风格），集中管理便于统一换肤 */
export type CategoryMeta = { no: string; color: string; soft: string };

const ACCENT = "#c8452f";
const SOFT = "#f9eae5";

export const CATEGORY_META: Record<string, CategoryMeta> = {
  "电脑软件": { no: "01", color: ACCENT, soft: SOFT },
  "安卓软件": { no: "02", color: ACCENT, soft: SOFT },
  "宅家自学": { no: "03", color: ACCENT, soft: SOFT },
  "活动线报": { no: "04", color: ACCENT, soft: SOFT },
  "资源宝库": { no: "05", color: ACCENT, soft: SOFT },
  "休闲听看": { no: "06", color: ACCENT, soft: SOFT },
  "源码相关": { no: "07", color: ACCENT, soft: SOFT },
};

/** 取分类视觉标识，未知分类回退到统一样式 */
export function catMeta(name: string): CategoryMeta {
  return CATEGORY_META[name] ?? { no: "—", color: ACCENT, soft: SOFT };
}

/** 一级分类顺序 */
export const CATEGORY_ORDER: string[] = [
  "电脑软件",
  "安卓软件",
  "宅家自学",
  "活动线报",
  "资源宝库",
  "休闲听看",
  "源码相关",
];

/** 每个一级分类内的二级小节顺序（与 x6d 子栏目一致） */
export const SUB_ORDER: Record<string, string[]> = {
  "电脑软件": ["QQ微信", "办公学习", "娱乐休闲", "系统相关", "其他软件", "上传下载"],
  "安卓软件": [
    "实用工具",
    "办公效率",
    "视频播放与编辑",
    "摄影与设计",
    "音乐音频",
    "个性化",
    "教育学习",
    "图书漫画",
    "影音娱乐",
    "社交通讯",
    "健康运动",
    "地图出行与天气",
    "生活服务",
    "财务记账",
    "购物优惠",
    "新闻资讯",
    "游戏辅助",
    "盒子应用",
  ],
  "宅家自学": [
    "健身养生",
    "摄影剪辑",
    "长点知识",
    "自我提升",
    "编程办公",
    "职场关系",
    "装修相关",
    "网络安全",
    "美工修图",
    "新媒体运营",
    "其他教程",
    "技巧分享",
    "Ai相关教程",
  ],
  "活动线报": ["流量话费", "免费会员", "实物活动", "游戏活动", "红包活动", "空间域名", "其他活动"],
  "资源宝库": ["书籍资料", "设计资源", "剪辑资源", "办公资源", "壁纸资源", "编程资源"],
  "休闲听看": ["找点乐子", "热门事件", "节目推荐", "歌单推荐", "每日一听"],
  "源码相关": ["网络相关", "游戏相关", "界面控件", "恶搞源码", "其他源码", "只有源码", "源码教程"],
};

/** 生成锚点 id，供左侧导航跳转与滚动定位 */
export function catAnchor(c: string): string {
  return `cat-${encodeURIComponent(c)}`;
}
