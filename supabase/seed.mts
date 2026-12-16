// 三级分类种子数据（v3）：技术为主，生活与考编（含职业资格）作补充
// 层级：一级 category1（技术 / 生活 / 考编） → 二级 category2 → 三级 category3
// 分类最多到三级。
// 运行：node scripts/reset-and-import.mjs（会先清空 links 再导入）

export type SeedLink = {
  name: string;
  url: string;
  description: string;
  category1: string;
  category2: string;
  category3: string;
  icon: string;
  sort_order: number;
};

/** 一级大类顺序（首页按此顺序展示） */
export const CATEGORY1_ORDER: string[] = ["技术", "生活", "考编"];

/** 二级分类的展示顺序（每个一级下） */
export const CATEGORY2_ORDER: Record<string, string[]> = {
  技术: ["前端开发", "后端开发", "人工智能", "运维部署", "设计创意", "技术学习"],
  生活: ["购物电商", "美食外卖", "出行旅游", "医疗健康", "影音娱乐", "生活服务"],
  考编: ["公务员", "事业单位", "教师考试", "考研升学", "职业资格"],
};

export const seedLinks: SeedLink[] = [
  // ===== 技术 · 前端开发 =====
  { name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Web 技术权威文档", category1: "技术", category2: "前端开发", category3: "文档手册", icon: "▤", sort_order: 1 },
  { name: "React", url: "https://react.dev", description: "React 官方文档", category1: "技术", category2: "前端开发", category3: "框架", icon: "⚛", sort_order: 2 },
  { name: "Vue", url: "https://cn.vuejs.org", description: "Vue 3 官方中文文档", category1: "技术", category2: "前端开发", category3: "框架", icon: "V", sort_order: 3 },
  { name: "Next.js", url: "https://nextjs.org", description: "React 全栈框架", category1: "技术", category2: "前端开发", category3: "框架", icon: "N", sort_order: 4 },
  { name: "TypeScript", url: "https://www.typescriptlang.org", description: "TS 官方文档与演练场", category1: "技术", category2: "前端开发", category3: "语言", icon: "TS", sort_order: 5 },
  { name: "Can I Use", url: "https://caniuse.com", description: "浏览器特性兼容性查询", category1: "技术", category2: "前端开发", category3: "兼容性", icon: "✓", sort_order: 6 },
  { name: "Vite", url: "https://vitejs.dev", description: "现代前端构建工具", category1: "技术", category2: "前端开发", category3: "构建工具", icon: "⚡", sort_order: 7 },
  { name: "Tailwind CSS", url: "https://tailwindcss.com", description: "原子化 CSS 框架", category1: "技术", category2: "前端开发", category3: "样式", icon: "~", sort_order: 8 },

  // ===== 技术 · 后端开发 =====
  { name: "GitHub", url: "https://github.com", description: "代码托管与协作", category1: "技术", category2: "后端开发", category3: "代码托管", icon: "⌘", sort_order: 10 },
  { name: "Stack Overflow", url: "https://stackoverflow.com", description: "编程问答社区", category1: "技术", category2: "后端开发", category3: "社区", icon: "S", sort_order: 11 },
  { name: "Supabase", url: "https://supabase.com", description: "开源后端即服务", category1: "技术", category2: "后端开发", category3: "BaaS", icon: "◈", sort_order: 12 },
  { name: "PostgreSQL", url: "https://www.postgresql.org", description: "开源关系型数据库", category1: "技术", category2: "后端开发", category3: "数据库", icon: "▣", sort_order: 13 },
  { name: "Redis", url: "https://redis.io", description: "内存键值数据库", category1: "技术", category2: "后端开发", category3: "数据库", icon: "◉", sort_order: 14 },
  { name: "Docker Hub", url: "https://hub.docker.com", description: "容器镜像仓库", category1: "技术", category2: "后端开发", category3: "容器", icon: "◫", sort_order: 15 },
  { name: "掘金", url: "https://juejin.cn", description: "开发者技术社区", category1: "技术", category2: "后端开发", category3: "社区", icon: "掘", sort_order: 16 },
  { name: "CSDN", url: "https://www.csdn.net", description: "开发者技术博客", category1: "技术", category2: "后端开发", category3: "社区", icon: "C", sort_order: 17 },

  // ===== 技术 · 人工智能 =====
  { name: "Hugging Face", url: "https://huggingface.co", description: "模型与数据集社区", category1: "技术", category2: "人工智能", category3: "模型社区", icon: "🤗", sort_order: 20 },
  { name: "OpenAI", url: "https://platform.openai.com", description: "OpenAI 开发者平台", category1: "技术", category2: "人工智能", category3: "平台", icon: "G", sort_order: 21 },
  { name: "DeepSeek", url: "https://www.deepseek.com", description: "深度求索大模型", category1: "技术", category2: "人工智能", category3: "大模型", icon: "深", sort_order: 22 },
  { name: "Kimi", url: "https://kimi.moonshot.cn", description: "长文本 AI 助手", category1: "技术", category2: "人工智能", category3: "助手", icon: "K", sort_order: 23 },
  { name: "豆包", url: "https://www.doubao.com", description: "字节 AI 助手", category1: "技术", category2: "人工智能", category3: "助手", icon: "包", sort_order: 24 },
  { name: "文心一言", url: "https://yiyan.baidu.com", description: "百度大模型助手", category1: "技术", category2: "人工智能", category3: "助手", icon: "文", sort_order: 25 },
  { name: "通义千问", url: "https://tongyi.aliyun.com", description: "阿里大模型助手", category1: "技术", category2: "人工智能", category3: "助手", icon: "通", sort_order: 26 },

  // ===== 技术 · 运维部署 =====
  { name: "Vercel", url: "https://vercel.com", description: "前端部署平台", category1: "技术", category2: "运维部署", category3: "托管平台", icon: "▲", sort_order: 30 },
  { name: "阿里云", url: "https://www.aliyun.com", description: "云服务器与域名", category1: "技术", category2: "运维部署", category3: "云服务", icon: "云", sort_order: 31 },
  { name: "腾讯云", url: "https://cloud.tencent.com", description: "云服务与 CDN", category1: "技术", category2: "运维部署", category3: "云服务", icon: "腾", sort_order: 32 },
  { name: "Cloudflare", url: "https://www.cloudflare.com", description: "DNS 与网站加速", category1: "技术", category2: "运维部署", category3: "网络加速", icon: "cf", sort_order: 33 },
  { name: "百度统计", url: "https://tongji.baidu.com", description: "网站流量分析", category1: "技术", category2: "运维部署", category3: "数据分析", icon: "统", sort_order: 34 },
  { name: "腾讯文档", url: "https://docs.qq.com", description: "在线文档与表格", category1: "技术", category2: "运维部署", category3: "协作", icon: "文", sort_order: 35 },

  // ===== 技术 · 设计创意 =====
  { name: "Figma", url: "https://www.figma.com", description: "在线协作设计工具", category1: "技术", category2: "设计创意", category3: "UI 设计", icon: "F", sort_order: 40 },
  { name: "Canva 可画", url: "https://www.canva.cn", description: "在线平面设计", category1: "技术", category2: "设计创意", category3: "平面设计", icon: "C", sort_order: 41 },
  { name: "站酷", url: "https://www.zcool.com.cn", description: "设计师作品与交流", category1: "技术", category2: "设计创意", category3: "社区", icon: "酷", sort_order: 42 },
  { name: "花瓣", url: "https://huaban.com", description: "灵感与设计素材采集", category1: "技术", category2: "设计创意", category3: "灵感", icon: "花", sort_order: 43 },
  { name: "iconfont", url: "https://www.iconfont.cn", description: "阿里图标库", category1: "技术", category2: "设计创意", category3: "图标", icon: "⚑", sort_order: 44 },
  { name: "Unsplash", url: "https://unsplash.com", description: "高质量免费图库", category1: "技术", category2: "设计创意", category3: "图库", icon: "U", sort_order: 45 },
  { name: "Pexels", url: "https://www.pexels.com", description: "免费可商用图片", category1: "技术", category2: "设计创意", category3: "图库", icon: "P", sort_order: 46 },

  // ===== 技术 · 技术学习 =====
  { name: "哔哩哔哩", url: "https://www.bilibili.com", description: "视频学习与知识区", category1: "技术", category2: "技术学习", category3: "视频", icon: "哔", sort_order: 50 },
  { name: "慕课网", url: "https://www.imooc.com", description: "IT 技能在线课", category1: "技术", category2: "技术学习", category3: "在线课程", icon: "慕", sort_order: 51 },
  { name: "LeetCode", url: "https://leetcode.cn", description: "算法刷题平台", category1: "技术", category2: "技术学习", category3: "刷题", icon: "L", sort_order: 52 },
  { name: "菜鸟教程", url: "https://www.runoob.com", description: "编程入门教程", category1: "技术", category2: "技术学习", category3: "教程", icon: "菜", sort_order: 53 },
  { name: "开源中国", url: "https://www.oschina.net", description: "开源技术社区", category1: "技术", category2: "技术学习", category3: "社区", icon: "开", sort_order: 54 },

  // ===== 生活 · 购物电商 =====
  { name: "淘宝", url: "https://www.taobao.com", description: "综合购物平台", category1: "生活", category2: "购物电商", category3: "综合平台", icon: "淘", sort_order: 60 },
  { name: "京东", url: "https://www.jd.com", description: "正品自营与物流", category1: "生活", category2: "购物电商", category3: "综合平台", icon: "京", sort_order: 61 },
  { name: "拼多多", url: "https://www.pinduoduo.com", description: "低价拼团购物", category1: "生活", category2: "购物电商", category3: "综合平台", icon: "拼", sort_order: 62 },
  { name: "什么值得买", url: "https://www.smzdm.com", description: "优惠爆料与好物推荐", category1: "生活", category2: "购物电商", category3: "优惠导购", icon: "值", sort_order: 63 },
  { name: "小红书", url: "https://www.xiaohongshu.com", description: "种草笔记与生活灵感", category1: "生活", category2: "购物电商", category3: "内容种草", icon: "书", sort_order: 64 },
  { name: "闲鱼", url: "https://www.goofish.com", description: "二手闲置交易", category1: "生活", category2: "购物电商", category3: "二手", icon: "鱼", sort_order: 65 },

  // ===== 生活 · 美食外卖 =====
  { name: "美团", url: "https://www.meituan.com", description: "外卖、团购与生活服务", category1: "生活", category2: "美食外卖", category3: "外卖团购", icon: "美", sort_order: 70 },
  { name: "饿了么", url: "https://www.ele.me", description: "外卖点餐配送", category1: "生活", category2: "美食外卖", category3: "外卖团购", icon: "饿", sort_order: 71 },
  { name: "大众点评", url: "https://www.dianping.com", description: "餐厅团购与评价", category1: "生活", category2: "美食外卖", category3: "外卖团购", icon: "评", sort_order: 72 },
  { name: "下厨房", url: "https://www.xiachufang.com", description: "菜谱与做法大全", category1: "生活", category2: "美食外卖", category3: "菜谱", icon: "厨", sort_order: 73 },
  { name: "叮咚买菜", url: "https://www.100.me", description: "生鲜买菜到家", category1: "生活", category2: "美食外卖", category3: "生鲜", icon: "叮", sort_order: 74 },

  // ===== 生活 · 出行旅游 =====
  { name: "高德地图", url: "https://www.amap.com", description: "地图导航、查路线", category1: "生活", category2: "出行旅游", category3: "地图导航", icon: "◆", sort_order: 80 },
  { name: "12306", url: "https://www.12306.cn", description: "中国铁路官方购票", category1: "生活", category2: "出行旅游", category3: "交通购票", icon: "✈", sort_order: 81 },
  { name: "携程", url: "https://www.ctrip.com", description: "机票酒店与旅游预订", category1: "生活", category2: "出行旅游", category3: "旅游订票", icon: "携", sort_order: 82 },
  { name: "滴滴出行", url: "https://www.didiglobal.com", description: "网约车叫车", category1: "生活", category2: "出行旅游", category3: "打车", icon: "滴", sort_order: 83 },
  { name: "马蜂窝", url: "https://www.mafengwo.cn", description: "旅游攻略与游记", category1: "生活", category2: "出行旅游", category3: "攻略", icon: "蜂", sort_order: 84 },

  // ===== 生活 · 医疗健康 =====
  { name: "丁香医生", url: "https://www.dxy.com", description: "健康科普与疾病查询", category1: "生活", category2: "医疗健康", category3: "健康科普", icon: "丁", sort_order: 90 },
  { name: "好大夫在线", url: "https://www.haodf.com", description: "在线问诊与预约挂号", category1: "生活", category2: "医疗健康", category3: "问诊挂号", icon: "医", sort_order: 91 },
  { name: "国家医保服务平台", url: "https://fuwu.nhsa.gov.cn", description: "医保查询与异地就医", category1: "生活", category2: "医疗健康", category3: "政务医保", icon: "保", sort_order: 92 },
  { name: "京东健康", url: "https://health.jd.com", description: "在线购药与问诊", category1: "生活", category2: "医疗健康", category3: "购药问诊", icon: "药", sort_order: 93 },
  { name: "薄荷健康", url: "https://www.boohee.com", description: "食物热量与减脂记录", category1: "生活", category2: "医疗健康", category3: "健身减肥", icon: "轻", sort_order: 94 },

  // ===== 生活 · 影音娱乐 =====
  { name: "爱奇艺", url: "https://www.iqiyi.com", description: "视频平台", category1: "生活", category2: "影音娱乐", category3: "长视频", icon: "爱", sort_order: 100 },
  { name: "腾讯视频", url: "https://v.qq.com", description: "影视综艺", category1: "生活", category2: "影音娱乐", category3: "长视频", icon: "腾", sort_order: 101 },
  { name: "芒果TV", url: "https://www.mgtv.com", description: "综艺与影视", category1: "生活", category2: "影音娱乐", category3: "长视频", icon: "芒", sort_order: 102 },
  { name: "网易云音乐", url: "https://music.163.com", description: "音乐与歌单", category1: "生活", category2: "影音娱乐", category3: "音乐", icon: "云", sort_order: 103 },
  { name: "豆瓣", url: "https://www.douban.com", description: "电影书籍评分与小组", category1: "生活", category2: "影音娱乐", category3: "评分社区", icon: "豆", sort_order: 104 },
  { name: "喜马拉雅", url: "https://www.ximalaya.com", description: "听书与播客", category1: "生活", category2: "影音娱乐", category3: "听书播客", icon: "马", sort_order: 105 },

  // ===== 生活 · 生活服务 =====
  { name: "支付宝", url: "https://www.alipay.com", description: "支付与生活缴费", category1: "生活", category2: "生活服务", category3: "支付", icon: "支", sort_order: 110 },
  { name: "微信", url: "https://weixin.qq.com", description: "即时通讯与小程序", category1: "生活", category2: "生活服务", category3: "通讯", icon: "微", sort_order: 111 },
  { name: "58同城", url: "https://www.58.com", description: "租房、招聘、二手", category1: "生活", category2: "生活服务", category3: "分类信息", icon: "58", sort_order: 112 },
  { name: "贝壳找房", url: "https://www.ke.com", description: "找房与房产信息", category1: "生活", category2: "生活服务", category3: "房产租房", icon: "贝", sort_order: 113 },
  { name: "顺丰速运", url: "https://www.sf-express.com", description: "快递下单与运单查询", category1: "生活", category2: "生活服务", category3: "快递", icon: "⇧", sort_order: 114 },
  { name: "国家电网", url: "https://www.95598.cn", description: "电费缴纳与用电服务", category1: "生活", category2: "生活服务", category3: "缴费", icon: "⚡", sort_order: 115 },

  // ===== 考编 · 公务员 =====
  { name: "国家公务员局", url: "http://www.scs.gov.cn", description: "国考权威发布与报名", category1: "考编", category2: "公务员", category3: "国考", icon: "国", sort_order: 120 },
  { name: "中国人事考试网", url: "https://www.cpta.com.cn", description: "人事考试报名与成绩", category1: "考编", category2: "公务员", category3: "人事考试", icon: "人", sort_order: 121 },
  { name: "华图教育", url: "https://www.huatu.com", description: "公务员考试培训与资讯", category1: "考编", category2: "公务员", category3: "备考培训", icon: "华", sort_order: 122 },
  { name: "粉笔", url: "https://www.fenbi.com", description: "公考刷题与课程", category1: "考编", category2: "公务员", category3: "刷题", icon: "粉", sort_order: 123 },

  // ===== 考编 · 事业单位 =====
  { name: "中国人事考试网", url: "https://www.cpta.com.cn", description: "事业单位招聘报名", category1: "考编", category2: "事业单位", category3: "招聘报名", icon: "事", sort_order: 130 },
  { name: "中公教育", url: "https://www.offcn.com", description: "公务员/事业单位培训", category1: "考编", category2: "事业单位", category3: "备考培训", icon: "中", sort_order: 131 },
  { name: "事业单位招聘网", url: "https://www.shiyebian.net", description: "事业单位考试资讯", category1: "考编", category2: "事业单位", category3: "资讯", icon: "事", sort_order: 132 },

  // ===== 考编 · 教师考试 =====
  { name: "中国教育考试网", url: "https://ntce.neea.edu.cn", description: "教师资格证报名与查询", category1: "考编", category2: "教师考试", category3: "资格证", icon: "教", sort_order: 140 },
  { name: "普通话水平测试在线报名", url: "https://bm.cltt.org", description: "普通话水平测试报名", category1: "考编", category2: "教师考试", category3: "资格证", icon: "普", sort_order: 141 },
  { name: "教师招聘网", url: "https://www.jiaoshi.com.cn", description: "教师招聘考试信息", category1: "考编", category2: "教师考试", category3: "招聘", icon: "师", sort_order: 142 },

  // ===== 考编 · 考研升学 =====
  { name: "中国研究生招生信息网", url: "https://yz.chsi.com.cn", description: "考研报名与调剂", category1: "考编", category2: "考研升学", category3: "考研", icon: "研", sort_order: 150 },
  { name: "中国学位与研究生教育信息网", url: "https://www.chinadegrees.cn", description: "学位与研究生信息", category1: "考编", category2: "考研升学", category3: "学位查询", icon: "学", sort_order: 151 },
  { name: "考研帮", url: "https://www.kaoyan.com", description: "考研资讯与备考", category1: "考编", category2: "考研升学", category3: "备考", icon: "帮", sort_order: 152 },

  // ===== 考编 · 职业资格 =====
  { name: "中国人事考试网", url: "https://www.cpta.com.cn", description: "各类职业资格考试报名", category1: "考编", category2: "职业资格", category3: "考试报名", icon: "资", sort_order: 160 },
  { name: "司法部国家司法考试中心", url: "https://www.moj.gov.cn", description: "法考报名与政策", category1: "考编", category2: "职业资格", category3: "法考", icon: "法", sort_order: 161 },
  { name: "中国注册会计师协会", url: "https://www.cicpa.org.cn", description: "注会考试报名与查询", category1: "考编", category2: "职业资格", category3: "注会", icon: "注", sort_order: 162 },
  { name: "中国卫生人才网", url: "https://www.21wecan.com", description: "医师/护士资格考试", category1: "考编", category2: "职业资格", category3: "医卫考试", icon: "卫", sort_order: 163 },
  { name: "交管12123", url: "https://122.gov.cn", description: "驾照考试与违章查询", category1: "考编", category2: "职业资格", category3: "驾考", icon: "车", sort_order: 164 },
  { name: "国家普通话水平测试", url: "https://bm.cltt.org", description: "普通话水平测试报名", category1: "考编", category2: "职业资格", category3: "普通话", icon: "普", sort_order: 165 },
];
