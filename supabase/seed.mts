// 生活向分类种子数据（v2）
// 分类结构参考主流导航站：按「吃喝玩乐、衣食住行、办事学习」等高频生活场景划分，
// 每类控制在 8-10 个常用入口，保持首页分类墙聚焦、不分散。
// 运行：node scripts/import-seed.mjs（按 url 去重，可重复执行）

export type SeedLink = {
  name: string;
  url: string;
  description: string;
  category: string;
  icon: string;
  sort_order: number;
};

/** 分类顺序即首页分类墙的顺序 */
export const CATEGORIES: string[] = [
  "购物电商",
  "美食外卖",
  "出行旅游",
  "医疗健康",
  "学习教育",
  "影音娱乐",
  "生活服务",
  "办公学习",
  "求职招聘",
];

export const seedLinks: SeedLink[] = [
  // ---------- 购物电商 ----------
  { name: "淘宝", url: "https://www.taobao.com", description: "综合购物平台", category: "购物电商", icon: "淘", sort_order: 1 },
  { name: "京东", url: "https://www.jd.com", description: "正品自营与物流", category: "购物电商", icon: "京", sort_order: 2 },
  { name: "拼多多", url: "https://www.pinduoduo.com", description: "低价拼团购物", category: "购物电商", icon: "拼", sort_order: 3 },
  { name: "天猫", url: "https://www.tmall.com", description: "品牌旗舰商城", category: "购物电商", icon: "猫", sort_order: 4 },
  { name: "什么值得买", url: "https://www.smzdm.com", description: "优惠爆料与好物推荐", category: "购物电商", icon: "值", sort_order: 5 },
  { name: "小红书", url: "https://www.xiaohongshu.com", description: "种草笔记与生活灵感", category: "购物电商", icon: "书", sort_order: 6 },
  { name: "闲鱼", url: "https://www.goofish.com", description: "二手闲置交易", category: "购物电商", icon: "鱼", sort_order: 7 },
  { name: "唯品会", url: "https://www.vip.com", description: "品牌特卖折扣", category: "购物电商", icon: "唯", sort_order: 8 },
  { name: "苏宁易购", url: "https://www.suning.com", description: "家电数码自营", category: "购物电商", icon: "苏", sort_order: 9 },

  // ---------- 美食外卖 ----------
  { name: "美团", url: "https://www.meituan.com", description: "外卖、团购与生活服务", category: "美食外卖", icon: "美", sort_order: 11 },
  { name: "饿了么", url: "https://www.ele.me", description: "外卖点餐配送", category: "美食外卖", icon: "饿", sort_order: 12 },
  { name: "大众点评", url: "https://www.dianping.com", description: "餐厅团购与评价", category: "美食外卖", icon: "评", sort_order: 13 },
  { name: "下厨房", url: "https://www.xiachufang.com", description: "菜谱与做法大全", category: "美食外卖", icon: "厨", sort_order: 14 },
  { name: "美食杰", url: "https://www.meishij.net", description: "家常菜谱与攻略", category: "美食外卖", icon: "食", sort_order: 15 },
  { name: "豆果美食", url: "https://www.douguo.com", description: "菜谱社区", category: "美食外卖", icon: "豆", sort_order: 16 },
  { name: "叮咚买菜", url: "https://www.100.me", description: "生鲜买菜到家", category: "美食外卖", icon: "叮", sort_order: 17 },
  { name: "盒马", url: "https://www.freshippo.com", description: "生鲜超市与即时配送", category: "美食外卖", icon: "盒", sort_order: 18 },
  { name: "肯德基", url: "https://www.kfc.com.cn", description: "快餐点餐与优惠", category: "美食外卖", icon: "K", sort_order: 19 },

  // ---------- 出行旅游 ----------
  { name: "高德地图", url: "https://www.amap.com", description: "地图导航、查路线", category: "出行旅游", icon: "◆", sort_order: 21 },
  { name: "12306", url: "https://www.12306.cn", description: "中国铁路官方购票", category: "出行旅游", icon: "✈", sort_order: 22 },
  { name: "携程", url: "https://www.ctrip.com", description: "机票酒店与旅游预订", category: "出行旅游", icon: "携", sort_order: 23 },
  { name: "飞猪", url: "https://www.fliggy.com", description: "阿里旅行预订", category: "出行旅游", icon: "猪", sort_order: 24 },
  { name: "去哪儿", url: "https://www.qunar.com", description: "机票比价与搜索", category: "出行旅游", icon: "哪", sort_order: 25 },
  { name: "马蜂窝", url: "https://www.mafengwo.cn", description: "旅游攻略与游记", category: "出行旅游", icon: "蜂", sort_order: 26 },
  { name: "滴滴出行", url: "https://www.didiglobal.com", description: "网约车叫车", category: "出行旅游", icon: "滴", sort_order: 27 },
  { name: "哈啰", url: "https://www.hellobike.com", description: "共享单车与出行", category: "出行旅游", icon: "哈", sort_order: 28 },
  { name: "中国天气网", url: "http://www.weather.com.cn", description: "天气预报与生活指数", category: "出行旅游", icon: "☀", sort_order: 29 },

  // ---------- 医疗健康 ----------
  { name: "丁香医生", url: "https://www.dxy.com", description: "健康科普与疾病查询", category: "医疗健康", icon: "丁", sort_order: 31 },
  { name: "好大夫在线", url: "https://www.haodf.com", description: "在线问诊与预约挂号", category: "医疗健康", icon: "医", sort_order: 32 },
  { name: "春雨医生", url: "https://www.chunyuyisheng.com", description: "在线问诊咨询", category: "医疗健康", icon: "春", sort_order: 33 },
  { name: "国家医保服务平台", url: "https://fuwu.nhsa.gov.cn", description: "医保查询与异地就医", category: "医疗健康", icon: "保", sort_order: 34 },
  { name: "薄荷健康", url: "https://www.boohee.com", description: "食物热量与减脂记录", category: "医疗健康", icon: "轻", sort_order: 35 },
  { name: "京东健康", url: "https://health.jd.com", description: "在线购药与问诊", category: "医疗健康", icon: "药", sort_order: 36 },
  { name: "微医", url: "https://www.guahao.com", description: "预约挂号平台", category: "医疗健康", icon: "微", sort_order: 37 },
  { name: "平安健康", url: "https://www.pingan.com", description: "家庭医生与健康管理", category: "医疗健康", icon: "安", sort_order: 38 },

  // ---------- 学习教育 ----------
  { name: "哔哩哔哩", url: "https://www.bilibili.com", description: "视频学习与知识区", category: "学习教育", icon: "哔", sort_order: 41 },
  { name: "中国大学MOOC", url: "https://www.icourse163.org", description: "高校免费公开课", category: "学习教育", icon: "课", sort_order: 42 },
  { name: "网易公开课", url: "https://open.163.com", description: "国内外名校课程", category: "学习教育", icon: "开", sort_order: 43 },
  { name: "多邻国", url: "https://www.duolingo.com", description: "免费语言学习", category: "学习教育", icon: "多", sort_order: 44 },
  { name: "知乎", url: "https://www.zhihu.com", description: "问答与专业知识社区", category: "学习教育", icon: "知", sort_order: 45 },
  { name: "豆丁网", url: "https://www.docin.com", description: "文档资料分享", category: "学习教育", icon: "文", sort_order: 46 },
  { name: "百度文库", url: "https://wenku.baidu.com", description: "文档搜索与下载", category: "学习教育", icon: "库", sort_order: 47 },
  { name: "慕课网", url: "https://www.imooc.com", description: "IT 技能在线课", category: "学习教育", icon: "慕", sort_order: 48 },
  { name: "CSDN", url: "https://www.csdn.net", description: "开发者技术博客", category: "学习教育", icon: "C", sort_order: 49 },

  // ---------- 影音娱乐 ----------
  { name: "爱奇艺", url: "https://www.iqiyi.com", description: "视频平台", category: "影音娱乐", icon: "爱", sort_order: 51 },
  { name: "腾讯视频", url: "https://v.qq.com", description: "影视综艺", category: "影音娱乐", icon: "腾", sort_order: 52 },
  { name: "优酷", url: "https://www.youku.com", description: "视频平台", category: "影音娱乐", icon: "优", sort_order: 53 },
  { name: "芒果TV", url: "https://www.mgtv.com", description: "综艺与影视", category: "影音娱乐", icon: "芒", sort_order: 54 },
  { name: "网易云音乐", url: "https://music.163.com", description: "音乐与歌单", category: "影音娱乐", icon: "云", sort_order: 55 },
  { name: "QQ 音乐", url: "https://y.qq.com", description: "音乐平台", category: "影音娱乐", icon: "♫", sort_order: 56 },
  { name: "豆瓣", url: "https://www.douban.com", description: "电影书籍评分与小组", category: "影音娱乐", icon: "豆", sort_order: 57 },
  { name: "喜马拉雅", url: "https://www.ximalaya.com", description: "听书与播客", category: "影音娱乐", icon: "马", sort_order: 58 },
  { name: "虎牙直播", url: "https://www.huya.com", description: "游戏直播", category: "影音娱乐", icon: "虎", sort_order: 59 },

  // ---------- 生活服务 ----------
  { name: "支付宝", url: "https://www.alipay.com", description: "支付与生活缴费", category: "生活服务", icon: "支", sort_order: 61 },
  { name: "微信", url: "https://weixin.qq.com", description: "即时通讯与小程序", category: "生活服务", icon: "微", sort_order: 62 },
  { name: "58同城", url: "https://www.58.com", description: "租房、招聘、二手", category: "生活服务", icon: "58", sort_order: 63 },
  { name: "赶集网", url: "https://www.ganji.com", description: "分类信息与本地服务", category: "生活服务", icon: "赶", sort_order: 64 },
  { name: "贝壳找房", url: "https://www.ke.com", description: "找房与房产信息", category: "生活服务", icon: "贝", sort_order: 65 },
  { name: "链家", url: "https://www.lianjia.com", description: "二手房与租房", category: "生活服务", icon: "链", sort_order: 66 },
  { name: "顺丰速运", url: "https://www.sf-express.com", description: "快递下单与运单查询", category: "生活服务", icon: "⇧", sort_order: 67 },
  { name: "国家电网", url: "https://www.95598.cn", description: "电费缴纳与用电服务", category: "生活服务", icon: "⚡", sort_order: 68 },
  { name: "百度网盘", url: "https://pan.baidu.com", description: "大容量网盘", category: "生活服务", icon: "◫", sort_order: 69 },
  { name: "夸克", url: "https://quark.cn", description: "搜索、网盘、AI 助手", category: "生活服务", icon: "夸", sort_order: 70 },

  // ---------- 办公学习 ----------
  { name: "飞书", url: "https://www.feishu.cn", description: "协作办公与文档", category: "办公学习", icon: "飞", sort_order: 73 },
  { name: "钉钉", url: "https://www.dingtalk.com", description: "企业协同办公", category: "办公学习", icon: "钉", sort_order: 74 },
  { name: "腾讯文档", url: "https://docs.qq.com", description: "在线文档与表格", category: "办公学习", icon: "文", sort_order: 75 },
  { name: "石墨文档", url: "https://shimo.im", description: "在线协作文档", category: "办公学习", icon: "石", sort_order: 76 },
  { name: "Notion", url: "https://www.notion.so", description: "笔记与知识库", category: "办公学习", icon: "N", sort_order: 77 },
  { name: "WPS", url: "https://www.wps.cn", description: "办公文档套件", category: "办公学习", icon: "W", sort_order: 78 },
  { name: "文心一言", url: "https://yiyan.baidu.com", description: "百度大模型助手", category: "办公学习", icon: "文", sort_order: 79 },
  { name: "豆包", url: "https://www.doubao.com", description: "字节 AI 助手", category: "办公学习", icon: "包", sort_order: 80 },
  { name: "Kimi", url: "https://kimi.moonshot.cn", description: "长文本 AI 助手", category: "办公学习", icon: "K", sort_order: 81 },
  { name: "DeepSeek", url: "https://www.deepseek.com", description: "深度求索大模型", category: "办公学习", icon: "深", sort_order: 82 },

  // ---------- 求职招聘 ----------
  { name: "BOSS直聘", url: "https://www.zhipin.com", description: "直接与老板谈", category: "求职招聘", icon: "B", sort_order: 85 },
  { name: "智联招聘", url: "https://www.zhaopin.com", description: "综合招聘平台", category: "求职招聘", icon: "智", sort_order: 86 },
  { name: "前程无忧", url: "https://www.51job.com", description: "招聘与求职", category: "求职招聘", icon: "51", sort_order: 87 },
  { name: "拉勾招聘", url: "https://www.lagou.com", description: "互联网技术招聘", category: "求职招聘", icon: "拉", sort_order: 88 },
  { name: "脉脉", url: "https://maimai.cn", description: "职场社交与内推", category: "求职招聘", icon: "脉", sort_order: 89 },
  { name: "猎聘", url: "https://www.liepin.com", description: "中高端人才招聘", category: "求职招聘", icon: "猎", sort_order: 90 },
  { name: "国家大学生就业服务平台", url: "https://www.ncss.cn", description: "高校毕业生就业服务", category: "求职招聘", icon: "毕", sort_order: 91 },
  { name: "中国研究生招生信息网", url: "https://yz.chsi.com.cn", description: "考研报名与调剂", category: "求职招聘", icon: "研", sort_order: 92 },
];

// 本版说明：原先的 18 个分类收缩为 9 个高频生活场景。
// 首次执行前先清空旧 links（见 supabase/reset-links.sql），再执行 scripts/import-seed.mjs。
