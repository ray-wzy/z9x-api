// 全行业 · 生活向分类种子数据
// 运行方式见文件末尾注释。
// 分类结构参考主流资源导航站：按「吃喝玩乐、衣食住行、办事学习」等生活场景划分，
// 同时覆盖技术、设计、创作等垂直行业，做到既有生活温度、也有职业纵深。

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
  "常用工具",
  "购物电商",
  "美食菜谱",
  "出行旅游",
  "医疗健康",
  "学习教育",
  "政务民生",
  "影音娱乐",
  "生活服务",
  "理财金融",
  "设计创意",
  "编程开发",
  "AI 人工智能",
  "效率办公",
  "求职招聘",
  "阅读资讯",
  "素材资源",
  "站长运营",
];

export const seedLinks: SeedLink[] = [
  // ---------- 常用工具 ----------
  { name: "百度", url: "https://www.baidu.com", description: "中文搜索入口", category: "常用工具", icon: "百", sort_order: 1 },
  { name: "115 生活", url: "https://115.com", description: "网盘存储与文件分享", category: "常用工具", icon: "☁", sort_order: 2 },
  { name: "夸克", url: "https://quark.cn", description: "搜索、网盘、AI 助手", category: "常用工具", icon: "夸", sort_order: 3 },
  { name: "百度网盘", url: "https://pan.baidu.com", description: "大容量网盘", category: "常用工具", icon: "◫", sort_order: 4 },
  { name: "高德地图", url: "https://www.amap.com", description: "地图导航、查路线", category: "常用工具", icon: "◆", sort_order: 5 },
  { name: "12306", url: "https://www.12306.cn", description: "中国铁路官方购票", category: "常用工具", icon: "✈", sort_order: 6 },
  { name: "顺丰速运", url: "https://www.sf-express.com", description: "快递下单与运单查询", category: "常用工具", icon: "⇧", sort_order: 7 },
  { name: "中国天气网", url: "http://www.weather.com.cn", description: "天气预报与生活指数", category: "常用工具", icon: "☀", sort_order: 8 },

  // ---------- 购物电商 ----------
  { name: "淘宝", url: "https://www.taobao.com", description: "综合购物平台", category: "购物电商", icon: "淘", sort_order: 10 },
  { name: "京东", url: "https://www.jd.com", description: "正品自营与物流", category: "购物电商", icon: "京", sort_order: 11 },
  { name: "拼多多", url: "https://www.pinduoduo.com", description: "低价拼团购物", category: "购物电商", icon: "拼", sort_order: 12 },
  { name: "天猫", url: "https://www.tmall.com", description: "品牌旗舰商城", category: "购物电商", icon: "猫", sort_order: 13 },
  { name: "什么值得买", url: "https://www.smzdm.com", description: "优惠爆料与好物推荐", category: "购物电商", icon: "值", sort_order: 14 },
  { name: "小红书", url: "https://www.xiaohongshu.com", description: "种草笔记与生活灵感", category: "购物电商", icon: "书", sort_order: 15 },
  { name: "闲鱼", url: "https://www.goofish.com", description: "二手闲置交易", category: "购物电商", icon: "鱼", sort_order: 16 },

  // ---------- 美食菜谱 ----------
  { name: "下厨房", url: "https://www.xiachufang.com", description: "菜谱与做法大全", category: "美食菜谱", icon: "厨", sort_order: 20 },
  { name: "美食杰", url: "https://www.meishij.net", description: "家常菜谱与攻略", category: "美食菜谱", icon: "食", sort_order: 21 },
  { name: "大众点评", url: "https://www.dianping.com", description: "餐厅团购与评价", category: "美食菜谱", icon: "评", sort_order: 22 },
  { name: "美团", url: "https://www.meituan.com", description: "外卖、团购与生活服务", category: "美食菜谱", icon: "美", sort_order: 23 },
  { name: "豆果美食", url: "https://www.douguo.com", description: "菜谱社区", category: "美食菜谱", icon: "豆", sort_order: 24 },

  // ---------- 出行旅游 ----------
  { name: "携程", url: "https://www.ctrip.com", description: "机票酒店与旅游预订", category: "出行旅游", icon: "携", sort_order: 30 },
  { name: "飞猪", url: "https://www.fliggy.com", description: "阿里旅行预订", category: "出行旅游", icon: "猪", sort_order: 31 },
  { name: "去哪儿", url: "https://www.qunar.com", description: "机票比价与搜索", category: "出行旅游", icon: "哪", sort_order: 32 },
  { name: "马蜂窝", url: "https://www.mafengwo.cn", description: "旅游攻略与游记", category: "出行旅游", icon: "蜂", sort_order: 33 },
  { name: "滴滴出行", url: "https://www.didiglobal.com", description: "网约车叫车", category: "出行旅游", icon: "滴", sort_order: 34 },
  { name: "哈啰", url: "https://www.hellobike.com", description: "共享单车与出行", category: "出行旅游", icon: "哈", sort_order: 35 },

  // ---------- 医疗健康 ----------
  { name: "丁香医生", url: "https://www.dxy.com", description: "健康科普与疾病查询", category: "医疗健康", icon: "丁", sort_order: 40 },
  { name: "好大夫在线", url: "https://www.haodf.com", description: "在线问诊与预约挂号", category: "医疗健康", icon: "医", sort_order: 41 },
  { name: "春雨医生", url: "https://www.chunyuyisheng.com", description: "在线问诊咨询", category: "医疗健康", icon: "春", sort_order: 42 },
  { name: "国家医保服务平台", url: "https://fuwu.nhsa.gov.cn", description: "医保查询与异地就医", category: "医疗健康", icon: "保", sort_order: 43 },
  { name: "薄荷健康", url: "https://www.boohee.com", description: "食物热量与减脂记录", category: "医疗健康", icon: "轻", sort_order: 44 },

  // ---------- 学习教育 ----------
  { name: "哔哩哔哩", url: "https://www.bilibili.com", description: "视频学习与知识区", category: "学习教育", icon: "哔", sort_order: 50 },
  { name: "中国大学MOOC", url: "https://www.icourse163.org", description: "高校免费公开课", category: "学习教育", icon: "课", sort_order: 51 },
  { name: "网易公开课", url: "https://open.163.com", description: "国内外名校课程", category: "学习教育", icon: "开", sort_order: 52 },
  { name: "多邻国", url: "https://www.duolingo.com", description: "免费语言学习", category: "学习教育", icon: "多", sort_order: 53 },
  { name: "知乎", url: "https://www.zhihu.com", description: "问答与专业知识社区", category: "学习教育", icon: "知", sort_order: 54 },
  { name: "豆丁网", url: "https://www.docin.com", description: "文档资料分享", category: "学习教育", icon: "文", sort_order: 55 },

  // ---------- 政务民生 ----------
  { name: "国家政务服务", url: "https://gjzwfw.www.gov.cn", description: "全国一体化在线政务", category: "政务民生", icon: "政", sort_order: 60 },
  { name: "国家税务总局", url: "https://www.chinatax.gov.cn", description: "个税申报与税务查询", category: "政务民生", icon: "税", sort_order: 61 },
  { name: "交管12123", url: "https://122.gov.cn", description: "驾驶证与违章查询", category: "政务民生", icon: "车", sort_order: 62 },
  { name: "国家社会保险公共服务平台", url: "https://si.12333.gov.cn", description: "社保查询与办理", category: "政务民生", icon: "保", sort_order: 63 },
  { name: "中国政府网", url: "https://www.gov.cn", description: "政策发布与政务公开", category: "政务民生", icon: "府", sort_order: 64 },

  // ---------- 影音娱乐 ----------
  { name: "爱奇艺", url: "https://www.iqiyi.com", description: "视频平台", category: "影音娱乐", icon: "爱", sort_order: 70 },
  { name: "腾讯视频", url: "https://v.qq.com", description: "影视综艺", category: "影音娱乐", icon: "腾", sort_order: 71 },
  { name: "优酷", url: "https://www.youku.com", description: "视频平台", category: "影音娱乐", icon: "优", sort_order: 72 },
  { name: "网易云音乐", url: "https://music.163.com", description: "音乐与歌单", category: "影音娱乐", icon: "云", sort_order: 73 },
  { name: "QQ 音乐", url: "https://y.qq.com", description: "音乐平台", category: "影音娱乐", icon: "♫", sort_order: 74 },
  { name: "豆瓣", url: "https://www.douban.com", description: "电影书籍评分与小组", category: "影音娱乐", icon: "豆", sort_order: 75 },

  // ---------- 生活服务 ----------
  { name: "58同城", url: "https://www.58.com", description: "租房、招聘、二手", category: "生活服务", icon: "58", sort_order: 80 },
  { name: "赶集网", url: "https://www.ganji.com", description: "分类信息与本地服务", category: "生活服务", icon: "赶", sort_order: 81 },
  { name: "链家", url: "https://www.lianjia.com", description: "二手房与租房", category: "生活服务", icon: "链", sort_order: 82 },
  { name: "贝壳找房", url: "https://www.ke.com", description: "找房与房产信息", category: "生活服务", icon: "贝", sort_order: 83 },
  { name: "支付宝", url: "https://www.alipay.com", description: "支付与生活缴费", category: "生活服务", icon: "支", sort_order: 84 },
  { name: "微信", url: "https://weixin.qq.com", description: "即时通讯与小程序", category: "生活服务", icon: "微", sort_order: 85 },
  { name: "国家电网", url: "https://www.95598.cn", description: "电费缴纳与用电服务", category: "生活服务", icon: "⚡", sort_order: 86 },

  // ---------- 理财金融 ----------
  { name: "支付宝理财", url: "https://www.alipay.com", description: "余额宝与基金", category: "理财金融", icon: "财", sort_order: 90 },
  { name: "东方财富", url: "https://www.eastmoney.com", description: "行情资讯与证券开户", category: "理财金融", icon: "东", sort_order: 91 },
  { name: "同花顺", url: "https://www.10jqka.com.cn", description: "股票行情与分析", category: "理财金融", icon: "同", sort_order: 92 },
  { name: "雪球", url: "https://xueqiu.com", description: "投资社区与组合", category: "理财金融", icon: "雪", sort_order: 93 },
  { name: "招商银行", url: "https://www.cmbchina.com", description: "网银与信用卡服务", category: "理财金融", icon: "招", sort_order: 94 },

  // ---------- 设计创意 ----------
  { name: "站酷", url: "https://www.zcool.com.cn", description: "设计师作品与交流", category: "设计创意", icon: "酷", sort_order: 100 },
  { name: "花瓣", url: "https://huaban.com", description: "灵感与设计素材采集", category: "设计创意", icon: "花", sort_order: 101 },
  { name: "Figma", url: "https://www.figma.com", description: "在线协作设计工具", category: "设计创意", icon: "F", sort_order: 102 },
  { name: "Canva 可画", url: "https://www.canva.cn", description: "在线平面设计", category: "设计创意", icon: "C", sort_order: 103 },
  { name: "iconfont", url: "https://www.iconfont.cn", description: "阿里图标库", category: "设计创意", icon: "⚑", sort_order: 104 },
  { name: "即时设计", url: "https://js.design", description: "国产在线 UI 设计", category: "设计创意", icon: "即", sort_order: 105 },

  // ---------- 编程开发 ----------
  { name: "GitHub", url: "https://github.com", description: "代码托管与协作", category: "编程开发", icon: "⌘", sort_order: 110 },
  { name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "Web 技术权威文档", category: "编程开发", icon: "▤", sort_order: 111 },
  { name: "Stack Overflow", url: "https://stackoverflow.com", description: "编程问答社区", category: "编程开发", icon: "S", sort_order: 112 },
  { name: "React", url: "https://react.dev", description: "前端框架官方文档", category: "编程开发", icon: "⚛", sort_order: 113 },
  { name: "Vercel", url: "https://vercel.com", description: "前端部署平台", category: "编程开发", icon: "▲", sort_order: 114 },
  { name: "Supabase", url: "https://supabase.com", description: "开源后端即服务", category: "编程开发", icon: "◈", sort_order: 115 },
  { name: "掘金", url: "https://juejin.cn", description: "开发者技术社区", category: "编程开发", icon: "掘", sort_order: 116 },

  // ---------- AI 人工智能 ----------
  { name: "豆包", url: "https://www.doubao.com", description: "字节 AI 助手", category: "AI 人工智能", icon: "包", sort_order: 120 },
  { name: "Kimi", url: "https://kimi.moonshot.cn", description: "长文本 AI 助手", category: "AI 人工智能", icon: "K", sort_order: 121 },
  { name: "文心一言", url: "https://yiyan.baidu.com", description: "百度大模型助手", category: "AI 人工智能", icon: "文", sort_order: 122 },
  { name: "通义千问", url: "https://tongyi.aliyun.com", description: "阿里大模型助手", category: "AI 人工智能", icon: "通", sort_order: 123 },
  { name: "DeepSeek", url: "https://www.deepseek.com", description: "深度求索大模型", category: "AI 人工智能", icon: "深", sort_order: 124 },
  { name: "ChatGPT", url: "https://chat.openai.com", description: "OpenAI 对话助手", category: "AI 人工智能", icon: "G", sort_order: 125 },

  // ---------- 效率办公 ----------
  { name: "飞书", url: "https://www.feishu.cn", description: "协作办公与文档", category: "效率办公", icon: "飞", sort_order: 130 },
  { name: "钉钉", url: "https://www.dingtalk.com", description: "企业协同办公", category: "效率办公", icon: "钉", sort_order: 131 },
  { name: "腾讯文档", url: "https://docs.qq.com", description: "在线文档与表格", category: "效率办公", icon: "文", sort_order: 132 },
  { name: "石墨文档", url: "https://shimo.im", description: "在线协作文档", category: "效率办公", icon: "石", sort_order: 133 },
  { name: "Notion", url: "https://www.notion.so", description: "笔记与知识库", category: "效率办公", icon: "N", sort_order: 134 },
  { name: "印象笔记", url: "https://www.yinxiang.com", description: "跨端笔记", category: "效率办公", icon: "记", sort_order: 135 },
  { name: "WPS", url: "https://www.wps.cn", description: "办公文档套件", category: "效率办公", icon: "W", sort_order: 136 },

  // ---------- 求职招聘 ----------
  { name: "BOSS直聘", url: "https://www.zhipin.com", description: "直接与老板谈", category: "求职招聘", icon: "B", sort_order: 140 },
  { name: "智联招聘", url: "https://www.zhaopin.com", description: "综合招聘平台", category: "求职招聘", icon: "智", sort_order: 141 },
  { name: "前程无忧", url: "https://www.51job.com", description: "招聘与求职", category: "求职招聘", icon: "51", sort_order: 142 },
  { name: "拉勾招聘", url: "https://www.lagou.com", description: "互联网技术招聘", category: "求职招聘", icon: "拉", sort_order: 143 },
  { name: "脉脉", url: "https://maimai.cn", description: "职场社交与内推", category: "求职招聘", icon: "脉", sort_order: 144 },

  // ---------- 阅读资讯 ----------
  { name: "今日头条", url: "https://www.toutiao.com", description: "资讯聚合", category: "阅读资讯", icon: "头", sort_order: 150 },
  { name: "澎湃新闻", url: "https://www.thepaper.cn", description: "时政与深度报道", category: "阅读资讯", icon: "澎", sort_order: 151 },
  { name: "虎嗅", url: "https://www.huxiu.com", description: "商业科技资讯", category: "阅读资讯", icon: "虎", sort_order: 152 },
  { name: "36氪", url: "https://36kr.com", description: "创业与科技媒体", category: "阅读资讯", icon: "36", sort_order: 153 },
  { name: "知乎日报", url: "https://daily.zhihu.com", description: "每日精选问答", category: "阅读资讯", icon: "日", sort_order: 154 },

  // ---------- 素材资源 ----------
  { name: "Pexels", url: "https://www.pexels.com", description: "免费可商用图片", category: "素材资源", icon: "P", sort_order: 160 },
  { name: "Unsplash", url: "https://unsplash.com", description: "高质量免费图库", category: "素材资源", icon: "U", sort_order: 161 },
  { name: "Pixabay", url: "https://pixabay.com", description: "免费图片与视频", category: "素材资源", icon: "Px", sort_order: 162 },
  { name: "千图网", url: "https://www.58pic.com", description: "设计模板与素材", category: "素材资源", icon: "千", sort_order: 163 },
  { name: "包图网", url: "https://ibaotu.com", description: "海报与视频模板", category: "素材资源", icon: "包", sort_order: 164 },
  { name: "档案网", url: "https://www.danganj.net", description: "字体与设计资源", category: "素材资源", icon: "档", sort_order: 165 },

  // ---------- 站长运营 ----------
  { name: "百度统计", url: "https://tongji.baidu.com", description: "网站流量分析", category: "站长运营", icon: "统", sort_order: 170 },
  { name: "阿里云", url: "https://www.aliyun.com", description: "云服务器与域名", category: "站长运营", icon: "云", sort_order: 171 },
  { name: "腾讯云", url: "https://cloud.tencent.com", description: "云服务与 CDN", category: "站长运营", icon: "腾", sort_order: 172 },
  { name: "Cloudflare", url: "https://www.cloudflare.com", description: "DNS 与网站加速", category: "站长运营", icon: "cf", sort_order: 173 },
  { name: "新榜", url: "https://www.newrank.cn", description: "新媒体数据与榜单", category: "站长运营", icon: "榜", sort_order: 174 },
];

// 用法：把本文件放在项目根目录下，执行
//   node --experimental-strip-types supabase/seed.mts
// 即可将上面全部链接 upsert 进 Supabase（按 url 去重）。
