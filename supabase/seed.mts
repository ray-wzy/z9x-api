// 分类种子数据（v8）：分类结构照搬 x6d.com
// 一级分类 7 个（x6d 导航），二级分类 62 个（x6d 子栏目）
// 运行：node scripts/import-seed.mjs

export type SeedLink = {
  name: string;
  url: string;
  description: string;
  /** 一级分类（x6d 一级导航） */
  category: string;
  /** 二级分类（x6d 子栏目） */
  category2: string;
  icon: string;
  sort_order: number;
};

/** 一级分类顺序（与 x6d 导航一致） */
export const CATEGORY_ORDER: string[] = [
  "电脑软件",
  "安卓软件",
  "宅家自学",
  "活动线报",
  "资源宝库",
  "休闲听看",
  "源码相关",
];

/** 二级分类顺序（与 x6d 子栏目一致） */
export const CATEGORY2_ORDER: string[] = [
  // 电脑软件
  "QQ微信",
  "办公学习",
  "娱乐休闲",
  "系统相关",
  "其他软件",
  "上传下载",
  // 安卓软件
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
  // 宅家自学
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
  // 活动线报
  "流量话费",
  "免费会员",
  "实物活动",
  "游戏活动",
  "红包活动",
  "空间域名",
  "其他活动",
  // 资源宝库
  "书籍资料",
  "设计资源",
  "剪辑资源",
  "办公资源",
  "壁纸资源",
  "编程资源",
  // 休闲听看
  "找点乐子",
  "热门事件",
  "节目推荐",
  "歌单推荐",
  "每日一听",
  // 源码相关
  "网络相关",
  "游戏相关",
  "界面控件",
  "恶搞源码",
  "其他源码",
  "只有源码",
  "源码教程",
];

export const seedLinks: SeedLink[] = [
  // ===== 电脑软件 =====
  { name: "微信", url: "https://weixin.qq.com", description: "即时通讯与小程序", category: "电脑软件", category2: "QQ微信", icon: "微", sort_order: 1 },
  { name: "腾讯文档", url: "https://docs.qq.com", description: "在线文档与表格", category: "电脑软件", category2: "办公学习", icon: "文", sort_order: 2 },
  { name: "百度统计", url: "https://tongji.baidu.com", description: "网站流量分析", category: "电脑软件", category2: "其他软件", icon: "统", sort_order: 3 },
  { name: "支付宝", url: "https://www.alipay.com", description: "支付与生活缴费", category: "电脑软件", category2: "其他软件", icon: "支", sort_order: 4 },
  { name: "顺丰速运", url: "https://www.sf-express.com", description: "快递下单与运单查询", category: "电脑软件", category2: "上传下载", icon: "⇧", sort_order: 5 },

  // ===== 安卓软件 =====
  { name: "高德地图", url: "https://www.amap.com", description: "地图导航、查路线", category: "安卓软件", category2: "地图出行与天气", icon: "◆", sort_order: 10 },
  { name: "滴滴出行", url: "https://www.didiglobal.com", description: "网约车叫车", category: "安卓软件", category2: "地图出行与天气", icon: "滴", sort_order: 11 },
  { name: "12306", url: "https://www.12306.cn", description: "中国铁路官方购票", category: "安卓软件", category2: "地图出行与天气", icon: "✈", sort_order: 12 },
  { name: "携程", url: "https://www.ctrip.com", description: "机票酒店与旅游预订", category: "安卓软件", category2: "地图出行与天气", icon: "携", sort_order: 13 },
  { name: "马蜂窝", url: "https://www.mafengwo.cn", description: "旅游攻略与游记", category: "安卓软件", category2: "地图出行与天气", icon: "蜂", sort_order: 14 },
  { name: "美团", url: "https://www.meituan.com", description: "外卖、团购与生活服务", category: "安卓软件", category2: "生活服务", icon: "美", sort_order: 20 },
  { name: "饿了么", url: "https://www.ele.me", description: "外卖点餐配送", category: "安卓软件", category2: "生活服务", icon: "饿", sort_order: 21 },
  { name: "大众点评", url: "https://www.dianping.com", description: "餐厅团购与评价", category: "安卓软件", category2: "生活服务", icon: "评", sort_order: 22 },
  { name: "下厨房", url: "https://www.xiachufang.com", description: "菜谱与做法大全", category: "安卓软件", category2: "生活服务", icon: "厨", sort_order: 23 },
  { name: "叮咚买菜", url: "https://www.100.me", description: "生鲜买菜到家", category: "安卓软件", category2: "生活服务", icon: "叮", sort_order: 24 },
  { name: "58同城", url: "https://www.58.com", description: "租房、招聘、二手", category: "安卓软件", category2: "生活服务", icon: "58", sort_order: 25 },
  { name: "贝壳找房", url: "https://www.ke.com", description: "找房与房产信息", category: "安卓软件", category2: "生活服务", icon: "贝", sort_order: 26 },
  { name: "国家电网", url: "https://www.95598.cn", description: "电费缴纳与用电服务", category: "安卓软件", category2: "生活服务", icon: "⚡", sort_order: 27 },
  { name: "淘宝", url: "https://www.taobao.com", description: "综合购物平台", category: "安卓软件", category2: "购物优惠", icon: "淘", sort_order: 30 },
  { name: "京东", url: "https://www.jd.com", description: "正品自营与物流", category: "安卓软件", category2: "购物优惠", icon: "京", sort_order: 31 },
  { name: "拼多多", url: "https://www.pinduoduo.com", description: "低价拼团购物", category: "安卓软件", category2: "购物优惠", icon: "拼", sort_order: 32 },
  { name: "什么值得买", url: "https://www.smzdm.com", description: "优惠爆料与好物推荐", category: "安卓软件", category2: "购物优惠", icon: "值", sort_order: 33 },
  { name: "小红书", url: "https://www.xiaohongshu.com", description: "种草笔记与生活灵感", category: "安卓软件", category2: "购物优惠", icon: "书", sort_order: 34 },
  { name: "闲鱼", url: "https://www.goofish.com", description: "二手闲置交易", category: "安卓软件", category2: "购物优惠", icon: "鱼", sort_order: 35 },
  { name: "丁香医生", url: "https://www.dxy.com", description: "健康科普与疾病查询", category: "安卓软件", category2: "健康运动", icon: "丁", sort_order: 40 },
  { name: "好大夫在线", url: "https://www.haodf.com", description: "在线问诊与预约挂号", category: "安卓软件", category2: "健康运动", icon: "医", sort_order: 41 },
  { name: "国家医保服务平台", url: "https://fuwu.nhsa.gov.cn", description: "医保查询与异地就医", category: "安卓软件", category2: "健康运动", icon: "保", sort_order: 42 },
  { name: "京东健康", url: "https://health.jd.com", description: "在线购药与问诊", category: "安卓软件", category2: "健康运动", icon: "药", sort_order: 43 },
  { name: "薄荷健康", url: "https://www.boohee.com", description: "食物热量与减脂记录", category: "安卓软件", category2: "健康运动", icon: "轻", sort_order: 44 },
  { name: "爱奇艺", url: "https://www.iqiyi.com", description: "视频平台", category: "安卓软件", category2: "影音娱乐", icon: "爱", sort_order: 50 },
  { name: "腾讯视频", url: "https://v.qq.com", description: "影视综艺", category: "安卓软件", category2: "影音娱乐", icon: "腾", sort_order: 51 },
  { name: "芒果TV", url: "https://www.mgtv.com", description: "综艺与影视", category: "安卓软件", category2: "影音娱乐", icon: "芒", sort_order: 52 },
  { name: "豆瓣", url: "https://www.douban.com", description: "电影书籍评分与小组", category: "安卓软件", category2: "影音娱乐", icon: "豆", sort_order: 53 },
  { name: "哔哩哔哩", url: "https://www.bilibili.com", description: "视频学习与知识区", category: "安卓软件", category2: "影音娱乐", icon: "哔", sort_order: 54 },
  { name: "网易云音乐", url: "https://music.163.com", description: "音乐与歌单", category: "安卓软件", category2: "音乐音频", icon: "云", sort_order: 55 },
  { name: "喜马拉雅", url: "https://www.ximalaya.com", description: "听书与播客", category: "安卓软件", category2: "音乐音频", icon: "马", sort_order: 56 },

  // ===== 宅家自学 =====
  { name: "国家公务员局", url: "http://www.scs.gov.cn", description: "国考权威发布与报名", category: "宅家自学", category2: "自我提升", icon: "国", sort_order: 60 },
  { name: "中国人事考试网", url: "https://www.cpta.com.cn", description: "人事考试报名与成绩", category: "宅家自学", category2: "自我提升", icon: "人", sort_order: 61 },
  { name: "华图教育", url: "https://www.huatu.com", description: "公务员考试培训与资讯", category: "宅家自学", category2: "自我提升", icon: "华", sort_order: 62 },
  { name: "粉笔", url: "https://www.fenbi.com", description: "公考刷题与课程", category: "宅家自学", category2: "自我提升", icon: "粉", sort_order: 63 },
  { name: "中公教育", url: "https://www.offcn.com", description: "公务员/事业单位培训", category: "宅家自学", category2: "自我提升", icon: "中", sort_order: 64 },
  { name: "事业单位招聘网", url: "https://www.shiyebian.net", description: "事业单位考试资讯", category: "宅家自学", category2: "自我提升", icon: "事", sort_order: 65 },
  { name: "中国教育考试网", url: "https://ntce.neea.edu.cn", description: "教师资格证报名与查询", category: "宅家自学", category2: "自我提升", icon: "教", sort_order: 66 },
  { name: "教师招聘网", url: "https://www.jiaoshi.com.cn", description: "教师招聘考试信息", category: "宅家自学", category2: "自我提升", icon: "师", sort_order: 67 },
  { name: "中国研究生招生信息网", url: "https://yz.chsi.com.cn", description: "考研报名与调剂", category: "宅家自学", category2: "自我提升", icon: "研", sort_order: 68 },
  { name: "中国学位与研究生教育信息网", url: "https://www.chinadegrees.cn", description: "学位与研究生信息", category: "宅家自学", category2: "自我提升", icon: "学", sort_order: 69 },
  { name: "考研帮", url: "https://www.kaoyan.com", description: "考研资讯与备考", category: "宅家自学", category2: "自我提升", icon: "帮", sort_order: 70 },
  { name: "司法部国家司法考试中心", url: "https://www.moj.gov.cn", description: "法考报名与政策", category: "宅家自学", category2: "自我提升", icon: "法", sort_order: 71 },
  { name: "中国注册会计师协会", url: "https://www.cicpa.org.cn", description: "注会考试报名与查询", category: "宅家自学", category2: "自我提升", icon: "注", sort_order: 72 },
  { name: "中国卫生人才网", url: "https://www.21wecan.com", description: "医师/护士资格考试", category: "宅家自学", category2: "自我提升", icon: "卫", sort_order: 73 },
  { name: "交管12123", url: "https://122.gov.cn", description: "驾照考试与违章查询", category: "宅家自学", category2: "自我提升", icon: "车", sort_order: 74 },
  { name: "国家普通话水平测试", url: "https://bm.cltt.org", description: "普通话水平测试报名", category: "宅家自学", category2: "自我提升", icon: "普", sort_order: 75 },
  { name: "慕课网", url: "https://www.imooc.com", description: "IT 技能在线课", category: "宅家自学", category2: "编程办公", icon: "慕", sort_order: 80 },
  { name: "LeetCode", url: "https://leetcode.cn", description: "算法刷题平台", category: "宅家自学", category2: "编程办公", icon: "L", sort_order: 81 },
  { name: "菜鸟教程", url: "https://www.runoob.com", description: "编程入门教程", category: "宅家自学", category2: "编程办公", icon: "菜", sort_order: 82 },
  { name: "Figma", url: "https://www.figma.com", description: "在线协作设计工具", category: "宅家自学", category2: "美工修图", icon: "F", sort_order: 90 },
  { name: "Canva 可画", url: "https://www.canva.cn", description: "在线平面设计", category: "宅家自学", category2: "美工修图", icon: "C", sort_order: 91 },
  { name: "站酷", url: "https://www.zcool.com.cn", description: "设计师作品与交流", category: "宅家自学", category2: "美工修图", icon: "酷", sort_order: 92 },
  { name: "花瓣", url: "https://huaban.com", description: "灵感与设计素材采集", category: "宅家自学", category2: "美工修图", icon: "花", sort_order: 93 },
  { name: "iconfont", url: "https://www.iconfont.cn", description: "阿里图标库", category: "宅家自学", category2: "美工修图", icon: "⚑", sort_order: 94 },
  { name: "Unsplash", url: "https://unsplash.com", description: "高质量免费图库", category: "宅家自学", category2: "摄影剪辑", icon: "U", sort_order: 95 },
  { name: "Pexels", url: "https://www.pexels.com", description: "免费可商用图片", category: "宅家自学", category2: "摄影剪辑", icon: "P", sort_order: 96 },

  // ===== 活动线报 =====
  { name: "腾讯云", url: "https://cloud.tencent.com", description: "云服务与 CDN", category: "活动线报", category2: "空间域名", icon: "腾", sort_order: 100 },
  { name: "阿里云", url: "https://www.aliyun.com", description: "云服务器与域名", category: "活动线报", category2: "空间域名", icon: "云", sort_order: 101 },
  { name: "Cloudflare", url: "https://www.cloudflare.com", description: "DNS 与网站加速", category: "活动线报", category2: "空间域名", icon: "cf", sort_order: 102 },

  // ===== 资源宝库 =====
  { name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Web 技术权威文档", category: "资源宝库", category2: "编程资源", icon: "▤", sort_order: 110 },
  { name: "React", url: "https://react.dev", description: "React 官方文档", category: "资源宝库", category2: "编程资源", icon: "⚛", sort_order: 111 },
  { name: "Vue", url: "https://cn.vuejs.org", description: "Vue 3 官方中文文档", category: "资源宝库", category2: "编程资源", icon: "V", sort_order: 112 },
  { name: "Next.js", url: "https://nextjs.org", description: "React 全栈框架", category: "资源宝库", category2: "编程资源", icon: "N", sort_order: 113 },
  { name: "TypeScript", url: "https://www.typescriptlang.org", description: "TS 官方文档与演练场", category: "资源宝库", category2: "编程资源", icon: "TS", sort_order: 114 },
  { name: "Can I Use", url: "https://caniuse.com", description: "浏览器特性兼容性查询", category: "资源宝库", category2: "编程资源", icon: "✓", sort_order: 115 },
  { name: "Vite", url: "https://vitejs.dev", description: "现代前端构建工具", category: "资源宝库", category2: "编程资源", icon: "⚡", sort_order: 116 },
  { name: "Tailwind CSS", url: "https://tailwindcss.com", description: "原子化 CSS 框架", category: "资源宝库", category2: "编程资源", icon: "~", sort_order: 117 },
  { name: "GitHub", url: "https://github.com", description: "代码托管与协作", category: "资源宝库", category2: "编程资源", icon: "⌘", sort_order: 118 },
  { name: "Stack Overflow", url: "https://stackoverflow.com", description: "编程问答社区", category: "资源宝库", category2: "编程资源", icon: "S", sort_order: 119 },
  { name: "掘金", url: "https://juejin.cn", description: "开发者技术社区", category: "资源宝库", category2: "编程资源", icon: "掘", sort_order: 120 },
  { name: "CSDN", url: "https://www.csdn.net", description: "开发者技术博客", category: "资源宝库", category2: "编程资源", icon: "C", sort_order: 121 },
  { name: "开源中国", url: "https://www.oschina.net", description: "开源技术社区", category: "资源宝库", category2: "编程资源", icon: "开", sort_order: 122 },
  { name: "Supabase", url: "https://supabase.com", description: "开源后端即服务", category: "资源宝库", category2: "编程资源", icon: "◈", sort_order: 123 },
  { name: "PostgreSQL", url: "https://www.postgresql.org", description: "开源关系型数据库", category: "资源宝库", category2: "编程资源", icon: "▣", sort_order: 124 },
  { name: "Redis", url: "https://redis.io", description: "内存键值数据库", category: "资源宝库", category2: "编程资源", icon: "◉", sort_order: 125 },
  { name: "Docker Hub", url: "https://hub.docker.com", description: "容器镜像仓库", category: "资源宝库", category2: "编程资源", icon: "◫", sort_order: 126 },
  { name: "Vercel", url: "https://vercel.com", description: "前端部署平台", category: "资源宝库", category2: "编程资源", icon: "▲", sort_order: 127 },
  { name: "Hugging Face", url: "https://huggingface.co", description: "模型与数据集社区", category: "资源宝库", category2: "编程资源", icon: "🤗", sort_order: 128 },
  { name: "OpenAI", url: "https://platform.openai.com", description: "OpenAI 开发者平台", category: "资源宝库", category2: "编程资源", icon: "G", sort_order: 129 },
  { name: "DeepSeek", url: "https://www.deepseek.com", description: "深度求索大模型", category: "资源宝库", category2: "编程资源", icon: "深", sort_order: 130 },
  { name: "Kimi", url: "https://kimi.moonshot.cn", description: "长文本 AI 助手", category: "资源宝库", category2: "编程资源", icon: "K", sort_order: 131 },
  { name: "豆包", url: "https://www.doubao.com", description: "字节 AI 助手", category: "资源宝库", category2: "编程资源", icon: "包", sort_order: 132 },
  { name: "文心一言", url: "https://yiyan.baidu.com", description: "百度大模型助手", category: "资源宝库", category2: "编程资源", icon: "文", sort_order: 133 },
  { name: "通义千问", url: "https://tongyi.aliyun.com", description: "阿里大模型助手", category: "资源宝库", category2: "编程资源", icon: "通", sort_order: 134 },

  // ===== 休闲听看 =====
  { name: "豆瓣电影", url: "https://www.douban.com", description: "电影书籍评分与小组", category: "休闲听看", category2: "节目推荐", icon: "豆", sort_order: 140 },

  // ===== 源码相关 =====
  { name: "GitHub 源码", url: "https://github.com", description: "代码托管与协作", category: "源码相关", category2: "网络相关", icon: "⌘", sort_order: 150 },
];
