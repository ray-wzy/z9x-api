// 分类种子数据（v7）：12 个一级分类 + 二级分类
// 一级 category（平铺 12 组）；二级 category2（组内小节）
// 运行：node scripts/import-seed.mjs

export type SeedLink = {
  name: string;
  url: string;
  description: string;
  /** 一级分类 */
  category: string;
  /** 二级分类 */
  category2: string;
  icon: string;
  sort_order: number;
};

/** 一级分类顺序（首页按此顺序展示） */
export const CATEGORY_ORDER: string[] = [
  "前端开发",
  "后端与AI",
  "云与部署",
  "设计素材",
  "技术学习",
  "购物电商",
  "外卖美食",
  "出行旅游",
  "医疗健康",
  "影音娱乐",
  "生活服务",
  "考编考试",
];

/** 二级分类顺序（每个一级分类内按此顺序展示） */
export const CATEGORY2_ORDER: string[] = [
  // 前端开发
  "框架",
  "语言与工具",
  "文档与查询",
  // 后端与AI
  "代码与社区",
  "数据库与后端",
  "AI 与大模型",
  // 云与部署
  "云平台",
  "托管与部署",
  "运维工具",
  // 设计素材
  "设计工具",
  "图标与灵感",
  "图片素材",
  // 技术学习
  "课程与刷题",
  "社区",
  // 购物电商
  "综合电商",
  "好物与二手",
  // 外卖美食
  "外卖团购",
  "生鲜买菜",
  "菜谱",
  // 出行旅游
  "地图与打车",
  "票务与住宿",
  "旅游攻略",
  // 医疗健康
  "问诊与药店",
  "健康科普",
  "医保服务",
  // 影音娱乐
  "视频",
  "音乐与播客",
  "影视评分",
  // 生活服务
  "支付与通讯",
  "居住",
  "快递与缴费",
  // 考编考试
  "公务员",
  "事业单位",
  "教师考试",
  "研究生升学",
  "职业资格",
];

export const seedLinks: SeedLink[] = [
  // ===== 前端开发 =====
  { name: "React", url: "https://react.dev", description: "React 官方文档", category: "前端开发", category2: "框架", icon: "⚛", sort_order: 2 },
  { name: "Vue", url: "https://cn.vuejs.org", description: "Vue 3 官方中文文档", category: "前端开发", category2: "框架", icon: "V", sort_order: 3 },
  { name: "Next.js", url: "https://nextjs.org", description: "React 全栈框架", category: "前端开发", category2: "框架", icon: "N", sort_order: 4 },
  { name: "TypeScript", url: "https://www.typescriptlang.org", description: "TS 官方文档与演练场", category: "前端开发", category2: "语言与工具", icon: "TS", sort_order: 5 },
  { name: "Vite", url: "https://vitejs.dev", description: "现代前端构建工具", category: "前端开发", category2: "语言与工具", icon: "⚡", sort_order: 7 },
  { name: "Tailwind CSS", url: "https://tailwindcss.com", description: "原子化 CSS 框架", category: "前端开发", category2: "语言与工具", icon: "~", sort_order: 8 },
  { name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Web 技术权威文档", category: "前端开发", category2: "文档与查询", icon: "▤", sort_order: 1 },
  { name: "Can I Use", url: "https://caniuse.com", description: "浏览器特性兼容性查询", category: "前端开发", category2: "文档与查询", icon: "✓", sort_order: 6 },

  // ===== 后端与AI =====
  { name: "GitHub", url: "https://github.com", description: "代码托管与协作", category: "后端与AI", category2: "代码与社区", icon: "⌘", sort_order: 10 },
  { name: "Stack Overflow", url: "https://stackoverflow.com", description: "编程问答社区", category: "后端与AI", category2: "代码与社区", icon: "S", sort_order: 11 },
  { name: "掘金", url: "https://juejin.cn", description: "开发者技术社区", category: "后端与AI", category2: "代码与社区", icon: "掘", sort_order: 16 },
  { name: "CSDN", url: "https://www.csdn.net", description: "开发者技术博客", category: "后端与AI", category2: "代码与社区", icon: "C", sort_order: 17 },
  { name: "Supabase", url: "https://supabase.com", description: "开源后端即服务", category: "后端与AI", category2: "数据库与后端", icon: "◈", sort_order: 12 },
  { name: "PostgreSQL", url: "https://www.postgresql.org", description: "开源关系型数据库", category: "后端与AI", category2: "数据库与后端", icon: "▣", sort_order: 13 },
  { name: "Redis", url: "https://redis.io", description: "内存键值数据库", category: "后端与AI", category2: "数据库与后端", icon: "◉", sort_order: 14 },
  { name: "Docker Hub", url: "https://hub.docker.com", description: "容器镜像仓库", category: "后端与AI", category2: "数据库与后端", icon: "◫", sort_order: 15 },
  { name: "Hugging Face", url: "https://huggingface.co", description: "模型与数据集社区", category: "后端与AI", category2: "AI 与大模型", icon: "🤗", sort_order: 18 },
  { name: "OpenAI", url: "https://platform.openai.com", description: "OpenAI 开发者平台", category: "后端与AI", category2: "AI 与大模型", icon: "G", sort_order: 19 },
  { name: "DeepSeek", url: "https://www.deepseek.com", description: "深度求索大模型", category: "后端与AI", category2: "AI 与大模型", icon: "深", sort_order: 20 },
  { name: "Kimi", url: "https://kimi.moonshot.cn", description: "长文本 AI 助手", category: "后端与AI", category2: "AI 与大模型", icon: "K", sort_order: 21 },
  { name: "豆包", url: "https://www.doubao.com", description: "字节 AI 助手", category: "后端与AI", category2: "AI 与大模型", icon: "包", sort_order: 22 },
  { name: "文心一言", url: "https://yiyan.baidu.com", description: "百度大模型助手", category: "后端与AI", category2: "AI 与大模型", icon: "文", sort_order: 23 },
  { name: "通义千问", url: "https://tongyi.aliyun.com", description: "阿里大模型助手", category: "后端与AI", category2: "AI 与大模型", icon: "通", sort_order: 24 },

  // ===== 云与部署 =====
  { name: "阿里云", url: "https://www.aliyun.com", description: "云服务器与域名", category: "云与部署", category2: "云平台", icon: "云", sort_order: 31 },
  { name: "腾讯云", url: "https://cloud.tencent.com", description: "云服务与 CDN", category: "云与部署", category2: "云平台", icon: "腾", sort_order: 32 },
  { name: "Vercel", url: "https://vercel.com", description: "前端部署平台", category: "云与部署", category2: "托管与部署", icon: "▲", sort_order: 30 },
  { name: "Cloudflare", url: "https://www.cloudflare.com", description: "DNS 与网站加速", category: "云与部署", category2: "托管与部署", icon: "cf", sort_order: 33 },
  { name: "百度统计", url: "https://tongji.baidu.com", description: "网站流量分析", category: "云与部署", category2: "运维工具", icon: "统", sort_order: 34 },
  { name: "腾讯文档", url: "https://docs.qq.com", description: "在线文档与表格", category: "云与部署", category2: "运维工具", icon: "文", sort_order: 35 },

  // ===== 设计素材 =====
  { name: "Figma", url: "https://www.figma.com", description: "在线协作设计工具", category: "设计素材", category2: "设计工具", icon: "F", sort_order: 40 },
  { name: "Canva 可画", url: "https://www.canva.cn", description: "在线平面设计", category: "设计素材", category2: "设计工具", icon: "C", sort_order: 41 },
  { name: "站酷", url: "https://www.zcool.com.cn", description: "设计师作品与交流", category: "设计素材", category2: "图标与灵感", icon: "酷", sort_order: 42 },
  { name: "花瓣", url: "https://huaban.com", description: "灵感与设计素材采集", category: "设计素材", category2: "图标与灵感", icon: "花", sort_order: 43 },
  { name: "iconfont", url: "https://www.iconfont.cn", description: "阿里图标库", category: "设计素材", category2: "图标与灵感", icon: "⚑", sort_order: 44 },
  { name: "Unsplash", url: "https://unsplash.com", description: "高质量免费图库", category: "设计素材", category2: "图片素材", icon: "U", sort_order: 45 },
  { name: "Pexels", url: "https://www.pexels.com", description: "免费可商用图片", category: "设计素材", category2: "图片素材", icon: "P", sort_order: 46 },

  // ===== 技术学习 =====
  { name: "哔哩哔哩", url: "https://www.bilibili.com", description: "视频学习与知识区", category: "技术学习", category2: "课程与刷题", icon: "哔", sort_order: 50 },
  { name: "慕课网", url: "https://www.imooc.com", description: "IT 技能在线课", category: "技术学习", category2: "课程与刷题", icon: "慕", sort_order: 51 },
  { name: "LeetCode", url: "https://leetcode.cn", description: "算法刷题平台", category: "技术学习", category2: "课程与刷题", icon: "L", sort_order: 52 },
  { name: "菜鸟教程", url: "https://www.runoob.com", description: "编程入门教程", category: "技术学习", category2: "课程与刷题", icon: "菜", sort_order: 53 },
  { name: "开源中国", url: "https://www.oschina.net", description: "开源技术社区", category: "技术学习", category2: "社区", icon: "开", sort_order: 54 },

  // ===== 购物电商 =====
  { name: "淘宝", url: "https://www.taobao.com", description: "综合购物平台", category: "购物电商", category2: "综合电商", icon: "淘", sort_order: 60 },
  { name: "京东", url: "https://www.jd.com", description: "正品自营与物流", category: "购物电商", category2: "综合电商", icon: "京", sort_order: 61 },
  { name: "拼多多", url: "https://www.pinduoduo.com", description: "低价拼团购物", category: "购物电商", category2: "综合电商", icon: "拼", sort_order: 62 },
  { name: "什么值得买", url: "https://www.smzdm.com", description: "优惠爆料与好物推荐", category: "购物电商", category2: "好物与二手", icon: "值", sort_order: 63 },
  { name: "小红书", url: "https://www.xiaohongshu.com", description: "种草笔记与生活灵感", category: "购物电商", category2: "好物与二手", icon: "书", sort_order: 64 },
  { name: "闲鱼", url: "https://www.goofish.com", description: "二手闲置交易", category: "购物电商", category2: "好物与二手", icon: "鱼", sort_order: 65 },

  // ===== 外卖美食 =====
  { name: "美团", url: "https://www.meituan.com", description: "外卖、团购与生活服务", category: "外卖美食", category2: "外卖团购", icon: "美", sort_order: 70 },
  { name: "饿了么", url: "https://www.ele.me", description: "外卖点餐配送", category: "外卖美食", category2: "外卖团购", icon: "饿", sort_order: 71 },
  { name: "大众点评", url: "https://www.dianping.com", description: "餐厅团购与评价", category: "外卖美食", category2: "外卖团购", icon: "评", sort_order: 72 },
  { name: "叮咚买菜", url: "https://www.100.me", description: "生鲜买菜到家", category: "外卖美食", category2: "生鲜买菜", icon: "叮", sort_order: 74 },
  { name: "下厨房", url: "https://www.xiachufang.com", description: "菜谱与做法大全", category: "外卖美食", category2: "菜谱", icon: "厨", sort_order: 73 },

  // ===== 出行旅游 =====
  { name: "高德地图", url: "https://www.amap.com", description: "地图导航、查路线", category: "出行旅游", category2: "地图与打车", icon: "◆", sort_order: 80 },
  { name: "滴滴出行", url: "https://www.didiglobal.com", description: "网约车叫车", category: "出行旅游", category2: "地图与打车", icon: "滴", sort_order: 83 },
  { name: "12306", url: "https://www.12306.cn", description: "中国铁路官方购票", category: "出行旅游", category2: "票务与住宿", icon: "✈", sort_order: 81 },
  { name: "携程", url: "https://www.ctrip.com", description: "机票酒店与旅游预订", category: "出行旅游", category2: "票务与住宿", icon: "携", sort_order: 82 },
  { name: "马蜂窝", url: "https://www.mafengwo.cn", description: "旅游攻略与游记", category: "出行旅游", category2: "旅游攻略", icon: "蜂", sort_order: 84 },

  // ===== 医疗健康 =====
  { name: "好大夫在线", url: "https://www.haodf.com", description: "在线问诊与预约挂号", category: "医疗健康", category2: "问诊与药店", icon: "医", sort_order: 91 },
  { name: "京东健康", url: "https://health.jd.com", description: "在线购药与问诊", category: "医疗健康", category2: "问诊与药店", icon: "药", sort_order: 93 },
  { name: "丁香医生", url: "https://www.dxy.com", description: "健康科普与疾病查询", category: "医疗健康", category2: "健康科普", icon: "丁", sort_order: 90 },
  { name: "薄荷健康", url: "https://www.boohee.com", description: "食物热量与减脂记录", category: "医疗健康", category2: "健康科普", icon: "轻", sort_order: 94 },
  { name: "国家医保服务平台", url: "https://fuwu.nhsa.gov.cn", description: "医保查询与异地就医", category: "医疗健康", category2: "医保服务", icon: "保", sort_order: 92 },

  // ===== 影音娱乐 =====
  { name: "爱奇艺", url: "https://www.iqiyi.com", description: "视频平台", category: "影音娱乐", category2: "视频", icon: "爱", sort_order: 100 },
  { name: "腾讯视频", url: "https://v.qq.com", description: "影视综艺", category: "影音娱乐", category2: "视频", icon: "腾", sort_order: 101 },
  { name: "芒果TV", url: "https://www.mgtv.com", description: "综艺与影视", category: "影音娱乐", category2: "视频", icon: "芒", sort_order: 102 },
  { name: "网易云音乐", url: "https://music.163.com", description: "音乐与歌单", category: "影音娱乐", category2: "音乐与播客", icon: "云", sort_order: 103 },
  { name: "喜马拉雅", url: "https://www.ximalaya.com", description: "听书与播客", category: "影音娱乐", category2: "音乐与播客", icon: "马", sort_order: 105 },
  { name: "豆瓣", url: "https://www.douban.com", description: "电影书籍评分与小组", category: "影音娱乐", category2: "影视评分", icon: "豆", sort_order: 104 },

  // ===== 生活服务 =====
  { name: "支付宝", url: "https://www.alipay.com", description: "支付与生活缴费", category: "生活服务", category2: "支付与通讯", icon: "支", sort_order: 110 },
  { name: "微信", url: "https://weixin.qq.com", description: "即时通讯与小程序", category: "生活服务", category2: "支付与通讯", icon: "微", sort_order: 111 },
  { name: "58同城", url: "https://www.58.com", description: "租房、招聘、二手", category: "生活服务", category2: "居住", icon: "58", sort_order: 112 },
  { name: "贝壳找房", url: "https://www.ke.com", description: "找房与房产信息", category: "生活服务", category2: "居住", icon: "贝", sort_order: 113 },
  { name: "顺丰速运", url: "https://www.sf-express.com", description: "快递下单与运单查询", category: "生活服务", category2: "快递与缴费", icon: "⇧", sort_order: 114 },
  { name: "国家电网", url: "https://www.95598.cn", description: "电费缴纳与用电服务", category: "生活服务", category2: "快递与缴费", icon: "⚡", sort_order: 115 },

  // ===== 考编考试 =====
  { name: "国家公务员局", url: "http://www.scs.gov.cn", description: "国考权威发布与报名", category: "考编考试", category2: "公务员", icon: "国", sort_order: 120 },
  { name: "中国人事考试网", url: "https://www.cpta.com.cn", description: "人事考试报名与成绩", category: "考编考试", category2: "公务员", icon: "人", sort_order: 121 },
  { name: "华图教育", url: "https://www.huatu.com", description: "公务员考试培训与资讯", category: "考编考试", category2: "公务员", icon: "华", sort_order: 122 },
  { name: "粉笔", url: "https://www.fenbi.com", description: "公考刷题与课程", category: "考编考试", category2: "公务员", icon: "粉", sort_order: 123 },
  { name: "中公教育", url: "https://www.offcn.com", description: "公务员/事业单位培训", category: "考编考试", category2: "事业单位", icon: "中", sort_order: 131 },
  { name: "事业单位招聘网", url: "https://www.shiyebian.net", description: "事业单位考试资讯", category: "考编考试", category2: "事业单位", icon: "事", sort_order: 132 },
  { name: "中国教育考试网", url: "https://ntce.neea.edu.cn", description: "教师资格证报名与查询", category: "考编考试", category2: "教师考试", icon: "教", sort_order: 140 },
  { name: "教师招聘网", url: "https://www.jiaoshi.com.cn", description: "教师招聘考试信息", category: "考编考试", category2: "教师考试", icon: "师", sort_order: 142 },
  { name: "中国研究生招生信息网", url: "https://yz.chsi.com.cn", description: "考研报名与调剂", category: "考编考试", category2: "研究生升学", icon: "研", sort_order: 150 },
  { name: "中国学位与研究生教育信息网", url: "https://www.chinadegrees.cn", description: "学位与研究生信息", category: "考编考试", category2: "研究生升学", icon: "学", sort_order: 151 },
  { name: "考研帮", url: "https://www.kaoyan.com", description: "考研资讯与备考", category: "考编考试", category2: "研究生升学", icon: "帮", sort_order: 152 },
  { name: "司法部国家司法考试中心", url: "https://www.moj.gov.cn", description: "法考报名与政策", category: "考编考试", category2: "职业资格", icon: "法", sort_order: 161 },
  { name: "中国注册会计师协会", url: "https://www.cicpa.org.cn", description: "注会考试报名与查询", category: "考编考试", category2: "职业资格", icon: "注", sort_order: 162 },
  { name: "中国卫生人才网", url: "https://www.21wecan.com", description: "医师/护士资格考试", category: "考编考试", category2: "职业资格", icon: "卫", sort_order: 163 },
  { name: "交管12123", url: "https://122.gov.cn", description: "驾照考试与违章查询", category: "考编考试", category2: "职业资格", icon: "车", sort_order: 164 },
  { name: "国家普通话水平测试", url: "https://bm.cltt.org", description: "普通话水平测试报名", category: "考编考试", category2: "职业资格", icon: "普", sort_order: 165 },
];
