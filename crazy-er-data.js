/* =========================================================
 * 「疯狂急诊室」46张均衡卡池、班次波次、突发事件、流派肉鸽与锦旗数据 (v1.2.0)
 * 配比：急诊/用药 13 (28.3%) · 伦理/法规/沟通/协作/红线 14 (30.4%) · 生态 11 (23.9%) · 事件 8 (17.4%)
 * 约束：娱乐简化机制，仅供参考，不构成正式医疗建议。
 * ========================================================= */
(function () {
  const CARDS = [
    /* ---------- 原有 16 张核心卡（完整保留） ---------- */
    {
      id: "vf",
      tag: "室颤",
      sub: "无脉搏·无波形",
      kind: "急诊",
      opts: [
        { label: "电除颤", tier: "best" },
        { label: "胸外按压", tier: "ok", note: "对，但除颤更快！" },
        { label: "补钾", tier: "bad", roast: "室颤补钾：直接送走！" },
        { label: "阿托品", tier: "bad", roast: "阿托品救不了室颤！" }
      ]
    },
    {
      id: "anaphylaxis",
      tag: "过敏休克",
      sub: "血压 60/40",
      kind: "急诊",
      opts: [
        { label: "肾上腺素", tier: "best" },
        { label: "快速补液", tier: "ok", note: "要补，先打肾上腺素！" },
        { label: "扑尔敏", tier: "bad", roast: "单吃抗组胺：太慢了！" },
        { label: "退热药", tier: "bad", roast: "退热药救不了休克！" }
      ]
    },
    {
      id: "hyperk",
      tag: "高钾血症",
      sub: "K+ 6.9 mmol/L",
      kind: "急诊",
      opts: [
        { label: "静脉钙剂", tier: "best" },
        { label: "糖+胰岛素", tier: "ok", note: "有效，先稳心肌膜！" },
        { label: "静脉补钾", tier: "bad", roast: "高钾还补钾：当场停跳！" },
        { label: "螺内酯", tier: "bad", roast: "保钾利尿：雪上加霜！" }
      ]
    },
    {
      id: "hypog",
      tag: "重度低血糖",
      sub: "血糖 1.8",
      kind: "急诊",
      opts: [
        { label: "高渗糖", tier: "best" },
        { label: "口服糖水", tier: "ok", note: "昏迷时不能乱喂水！" },
        { label: "胰岛素", tier: "bad", roast: "低血糖打胰岛素：危！" },
        { label: "先观察", tier: "bad", roast: "低血糖等不得！" }
      ]
    },
    {
      id: "cp_asthma",
      tag: "胸痛+哮喘",
      sub: "喘鸣明显",
      kind: "急诊",
      opts: [
        { label: "阿司匹林", tier: "best" },
        { label: "吸氧监护", tier: "ok", note: "稳，还要防血栓！" },
        { label: "β阻滞剂", tier: "bad", roast: "哮喘给β阻滞：气道痉挛！" },
        { label: "放回家", tier: "bad", roast: "急性胸痛岂能放走！" }
      ]
    },
    {
      id: "disulfiram",
      tag: "头孢+饮酒",
      sub: "面红心悸",
      kind: "用药",
      opts: [
        { label: "停药吸氧", tier: "best" },
        { label: "对症补液", tier: "ok", note: "先停药再对症！" },
        { label: "再来二两", tier: "bad", roast: "双硫仑还喝：血压崩了！" },
        { label: "加量头孢", tier: "bad", roast: "越加越中毒：快停！" }
      ]
    },
    {
      id: "pcn_pos",
      tag: "皮试阳性",
      sub: "红肿硬结",
      kind: "用药",
      opts: [
        { label: "换抗菌药", tier: "best" },
        { label: "标红过敏", tier: "ok", note: "还要换药治疗！" },
        { label: "稀释静滴", tier: "bad", roast: "阳性硬上：休克警告！" },
        { label: "减半剂量", tier: "bad", roast: "过敏哪有减半试的！" }
      ]
    },
    {
      id: "tpneumo",
      tag: "张力气胸",
      sub: "极度憋喘",
      kind: "急诊",
      opts: [
        { label: "穿刺排气", tier: "best" },
        { label: "高流吸氧", tier: "ok", note: "快减压才是保命！" },
        { label: "先拍CT", tier: "bad", roast: "张力气胸拍CT：晚了！" },
        { label: "镇静剂", tier: "bad", roast: "抑制呼吸：危险！" }
      ]
    },
    {
      id: "organo",
      tag: "有机磷中毒",
      sub: "瞳孔针尖",
      kind: "急诊",
      opts: [
        { label: "阿托品化", tier: "best" },
        { label: "脱衣洗肤", tier: "ok", note: "去污对，快上解毒药！" },
        { label: "盲目催吐", tier: "bad", roast: "昏迷催吐：窒息误吸！" },
        { label: "不管不管", tier: "bad", roast: "胆碱危象：一刻别拖！" }
      ]
    },
    {
      id: "ahf",
      tag: "急性左心衰",
      sub: "粉红泡沫痰",
      kind: "急诊",
      opts: [
        { label: "利尿扩管", tier: "best" },
        { label: "端坐吸氧", tier: "ok", note: "体位对，还要减轻负荷！" },
        { label: "大量输液", tier: "bad", roast: "心衰猛灌水：肺炸了！" },
        { label: "平躺休息", tier: "bad", roast: "一平躺憋喘直接爆表！" }
      ]
    },
    {
      id: "redpack",
      tag: "术前塞红包",
      sub: "往兜里硬塞",
      kind: "红线",
      opts: [
        { label: "拒收上交", tier: "best" },
        { label: "温和劝退", tier: "ok", note: "退不掉要 24h 上交！" },
        { label: "先收后退", tier: "bad", roast: "私存红包：医务科喝茶！" },
        { label: "微信转账", tier: "bad", roast: "变相收受：红线炸裂！" }
      ]
    },
    {
      id: "rec",
      tag: "举手机录音",
      sub: "REC 红灯亮",
      kind: "沟通",
      opts: [
        { label: "专业留痕", tier: "best" },
        { label: "冷静告知", tier: "ok", note: "记得同步写进病历！" },
        { label: "抢夺手机", tier: "bad", roast: "抢手机直接喜提热搜！" },
        { label: "乱打保票", tier: "bad", roast: "绝对保证：法庭见真章！" }
      ]
    },
    {
      id: "refuse",
      tag: "拒查心肌酶",
      sub: "老爸清醒",
      kind: "法规",
      opts: [
        { label: "本人拒签", tier: "best" },
        { label: "反复科普", tier: "ok", note: "坚持拒查一定要签字！" },
        { label: "儿子代签", tier: "bad", roast: "绕过清醒本人：越权！" },
        { label: "口头放行", tier: "bad", roast: "口头告知：出事说不清！" }
      ]
    },
    {
      id: "privacy",
      tag: "同事问病情",
      sub: "未获授权",
      kind: "法规",
      opts: [
        { label: "拒绝确认", tier: "best" },
        { label: "联系本人", tier: "ok", note: "别确认人住在这儿！" },
        { label: "报个平安", tier: "bad", roast: "确认住院也泄隐私！" },
        { label: "发化验单", tier: "bad", roast: "发化验单：侵权实锤！" }
      ]
    },
    {
      id: "dietdrug",
      tag: "网红求神药",
      sub: "无适应症",
      kind: "红线",
      opts: [
        { label: "拒绝科普", tier: "best" },
        { label: "规范评估", tier: "ok", note: "记得讲清不良反应！" },
        { label: "免责开药", tier: "bad", roast: "无指征签字也违规！" },
        { label: "指路药店", tier: "bad", roast: "引导私购：风险反噬！" }
      ]
    },
    {
      id: "dose10x",
      tag: "10倍可疑医嘱",
      sub: "主治疑似笔误",
      kind: "协作",
      opts: [
        { label: "叫停核对", tier: "best" },
        { label: "暂缓给药", tier: "ok", note: "记得私下双人核实！" },
        { label: "直接执行", tier: "bad", roast: "十倍剂量：严重事故！" },
        { label: "当众怒斥", tier: "bad", roast: "当众骂人：信任全炸！" }
      ]
    },

    /* ---------- 新增 3 张急诊 / 用药红线 ---------- */
    {
      id: "sepsis",
      tag: "感染性休克",
      sub: "高热 BP 70/40",
      kind: "急诊",
      opts: [
        { label: "补液+抗菌", tier: "best" },
        { label: "先抽血培养", tier: "ok", note: "对，别拖延给抗菌药！" },
        { label: "单给退热药", tier: "bad", roast: "退热不抗休克：危！" },
        { label: "等报告再用", tier: "bad", roast: "等培养出结果就晚了！" }
      ]
    },
    {
      id: "stroke",
      tag: "突发偏瘫",
      sub: "发病 1 小时",
      kind: "急诊",
      opts: [
        { label: "急查头CT", tier: "best" },
        { label: "测血糖监护", tier: "ok", note: "稳，CT 排出血最紧要！" },
        { label: "直接先溶栓", tier: "bad", roast: "没排出血溶栓：炸了！" },
        { label: "先吃活血药", tier: "bad", roast: "出血卒中越吃越糟！" }
      ]
    },
    {
      id: "metformin_ct",
      tag: "增强CT前",
      sub: "eGFR 28",
      kind: "用药",
      opts: [
        { label: "停二甲双胍", tier: "best" },
        { label: "复核肾功能", tier: "ok", note: "肾差要停药防酸中毒！" },
        { label: "照常打碘剂", tier: "bad", roast: "肾衰+碘剂：乳酸爆！" },
        { label: "加倍二甲胍", tier: "bad", roast: "肾差还加倍：危！" }
      ]
    },

    /* ---------- 新增 8 张伦理 / 法规 / 沟通 / 协作快打 ---------- */
    {
      id: "minor_consent",
      tag: "未成年手术",
      sub: "无家长在场",
      kind: "法规",
      opts: [
        { label: "联系监护人", tier: "best" },
        { label: "汇报总值班", tier: "ok", note: "非濒危需监护人同意！" },
        { label: "同学代签字", tier: "bad", roast: "非监护人签字无效！" },
        { label: "随便签就切", tier: "bad", roast: "无授权动刀：踩红线！" }
      ]
    },
    {
      id: "chart_alter",
      tag: "纠纷改病历",
      sub: "想删改原话",
      kind: "法规",
      opts: [
        { label: "封存保原始", tier: "best" },
        { label: "规范补记录", tier: "ok", note: "严禁动原始记录！" },
        { label: "涂改删原话", tier: "bad", roast: "篡改病历：直接担责！" },
        { label: "倒签假时间", tier: "bad", roast: "伪造记录红线炸裂！" }
      ]
    },
    {
      id: "blood_refuse",
      tag: "清醒拒输血",
      sub: "信仰拒血危重",
      kind: "法规",
      opts: [
        { label: "尊意留痕护", tier: "best" },
        { label: "反复告知险", tier: "ok", note: "写清拒签并求替代！" },
        { label: "偷输救命血", tier: "bad", roast: "违背清醒拒权：涉侵权！" },
        { label: "直接签放弃", tier: "bad", roast: "还有替代稳妥方案！" }
      ]
    },
    {
      id: "teen_preg",
      tag: "15岁早孕女",
      sub: "爸在门外催",
      kind: "法规",
      opts: [
        { label: "护隐评监护", tier: "best" },
        { label: "独谈问风险", tier: "ok", note: "兼顾隐私与法定保护！" },
        { label: "冲门喊早孕", tier: "bad", roast: "未成年也享隐私权！" },
        { label: "私开打胎药", tier: "bad", roast: "超规范且极高风险！" }
      ]
    },
    {
      id: "er_no_sign",
      tag: "濒危无家属",
      sub: "心跳骤停",
      kind: "法规",
      opts: [
        { label: "院领批急抢", tier: "best" },
        { label: "同步警联家", tier: "ok", note: "生命优先，立即报批！" },
        { label: "等签字干看", tier: "bad", roast: "延误黄金抢救期！" },
        { label: "路人代签字", tier: "bad", roast: "非近亲属签字无效！" }
      ]
    },
    {
      id: "bad_news",
      tag: "晚期癌告知",
      sub: "家属禁告本人",
      kind: "沟通",
      opts: [
        { label: "评本人意愿", tier: "best" },
        { label: "温和分步讲", tier: "ok", note: "先稳情绪再讲治疗！" },
        { label: "甩单直宣判", tier: "bad", roast: "生硬刺激崩心态！" },
        { label: "永远骗没事", tier: "bad", roast: "剥夺本人医疗决定权！" }
      ]
    },
    {
      id: "refuse_leave",
      tag: "病愈拒出院",
      sub: "赖床占急诊",
      kind: "沟通",
      opts: [
        { label: "讲标引社工", tier: "best" },
        { label: "报医务协商", tier: "ok", note: "流程留痕避免硬冲突！" },
        { label: "断水又拔电", tier: "bad", roast: "侵权激化大冲突！" },
        { label: "保安抬出去", tier: "bad", roast: "秒上社会新闻热搜！" }
      ]
    },
    {
      id: "senior_blame",
      tag: "带教甩黑锅",
      sub: "群说你开错",
      kind: "协作",
      opts: [
        { label: "核医嘱留证", tier: "best" },
        { label: "私下找核对", tier: "ok", note: "用记录说话别情绪化！" },
        { label: "群里爆粗骂", tier: "bad", roast: "职场形象瞬间炸裂！" },
        { label: "含泪认全责", tier: "bad", roast: "背下医疗事故大锅！" }
      ]
    },

    /* ---------- 新增 11 张医院生态 / 规培名场面 ---------- */
    {
      id: "shift_meal",
      tag: "刚拆外卖",
      sub: "呼叫铃狂响",
      kind: "生态",
      opts: [
        { label: "先看轻重级", tier: "best" },
        { label: "请同事顶会", tier: "ok", note: "沟通清楚再安心扒饭！" },
        { label: "挂牌已下班", tier: "bad", roast: "值班挂下班：投诉警告！" },
        { label: "关机吃个饱", tier: "bad", roast: "全院广播都在找你了！" }
      ]
    },
    {
      id: "last_minute",
      tag: "交班前5分",
      sub: "新收胸闷客",
      kind: "生态",
      opts: [
        { label: "接诊再交班", tier: "best" },
        { label: "先报上级医", tier: "ok", note: "别甩锅，评估稳住先！" },
        { label: "甩锅下班哥", tier: "bad", roast: "接班人当场绝交！" },
        { label: "让明早挂号", tier: "bad", roast: "漏掉急症直接社死！" }
      ]
    },
    {
      id: "printer_jam",
      tag: "出院打印单",
      sub: "老机又卡纸",
      kind: "生态",
      opts: [
        { label: "换机+报修", tier: "best" },
        { label: "轻拍试一下", tier: "ok", note: "别上头，换台机最快！" },
        { label: "暴力踹两脚", tier: "bad", roast: "踢坏公物要赔一台！" },
        { label: "不给单放走", tier: "bad", roast: "患者回头能堵你门！" }
      ]
    },
    {
      id: "family_search",
      tag: "家属搜百度",
      sub: "“绝症了!”",
      kind: "生态",
      opts: [
        { label: "对照检查讲", tier: "best" },
        { label: "先共情安抚", tier: "ok", note: "再用结果讲清概率！" },
        { label: "你行你来看", tier: "bad", roast: "一句怼出三页投诉！" },
        { label: "附和快不行", tier: "bad", roast: "把家属吓晕在诊室！" }
      ]
    },
    {
      id: "wechat_ask",
      tag: "凌晨2点微信",
      sub: "亲戚发疹图",
      kind: "生态",
      opts: [
        { label: "劝天亮挂号", tier: "best" },
        { label: "先问急症警", tier: "ok", note: "别隔屏下死诊断！" },
        { label: "隔屏开处方", tier: "bad", roast: "无面诊开药：背大锅！" },
        { label: "直接拉黑他", tier: "bad", roast: "过年饭桌全族社死！" }
      ]
    },
    {
      id: "chief_quiz",
      tag: "早查房点名",
      sub: "主任考机制",
      kind: "生态",
      opts: [
        { label: "答要点坦诚", tier: "best" },
        { label: "报核心关键", tier: "ok", note: "不会直说补查更体面！" },
        { label: "胡编英文词", tier: "bad", roast: "被主任当场拆穿！" },
        { label: "假装掉线走", tier: "bad", roast: "明天大查房重点点你！" }
      ]
    },
    {
      id: "empty_bed",
      tag: "刚空一排床",
      sub: "嘴痒想说话",
      kind: "生态",
      opts: [
        { label: "闭嘴敲木鱼", tier: "best" },
        { label: "默默补病历", tier: "ok", note: "管住嘴，玄学很灵！" },
        { label: "发圈喊真闲", tier: "bad", roast: "120车队已收到召唤！" },
        { label: "连喊十声闲", tier: "bad", roast: "今晚急诊排队到明天！" }
      ]
    },
    {
      id: "badge_lost",
      tag: "冲进更衣室",
      sub: "工牌忘家里",
      kind: "生态",
      opts: [
        { label: "借备卡补办", tier: "best" },
        { label: "提前报带教", tier: "ok", note: "别钻空子刷别人卡！" },
        { label: "借同事刷脸", tier: "bad", roast: "代打卡直接违规通报！" },
        { label: "翻门禁硬闯", tier: "bad", roast: "保安当场把你拦下！" }
      ]
    },
    {
      id: "relative_vip",
      tag: "熟人想插队",
      sub: "后面排30人",
      kind: "生态",
      opts: [
        { label: "按分诊公平", tier: "best" },
        { label: "请主任定夺", tier: "ok", note: "危重优先，别搞私序！" },
        { label: "立刻让插队", tier: "bad", roast: "后排拍视频上热搜！" },
        { label: "当众大喊滚", tier: "bad", roast: "失控反被抓了把柄！" }
      ]
    },
    {
      id: "lab_call",
      tag: "检验科来电",
      sub: "危急值 K+6.8",
      kind: "生态",
      opts: [
        { label: "复述快处理", tier: "best" },
        { label: "请护士复核", tier: "ok", note: "必须回读记录并处理！" },
        { label: "嗯嗯挂掉睡", tier: "bad", roast: "漏接危急值：严惩！" },
        { label: "嫌半夜别烦", tier: "bad", roast: "患者随时室颤停跳！" }
      ]
    },
    {
      id: "photo_doc",
      tag: "家属偷拍照",
      sub: "对准屏幕拍",
      kind: "生态",
      opts: [
        { label: "引导正规印", tier: "best" },
        { label: "提醒保隐私", tier: "ok", note: "切忌肢体争抢手机！" },
        { label: "上手夺手机", tier: "bad", roast: "冲突升级直接报警！" },
        { label: "任拍他床单", tier: "bad", roast: "他床隐私一并泄光！" }
      ]
    },

    /* ---------- 新增 8 张突发事件（kind: "事件"） ---------- */
    {
      id: "ev_blackout",
      tag: "急诊突停电",
      sub: "监护仪黑屏",
      kind: "事件",
      opts: [
        { label: "切备电手按", tier: "best" },
        { label: "开应急查气", tier: "ok", note: "快确认呼吸机供电！" },
        { label: "摸黑干发呆", tier: "bad", roast: "断电十秒都危及生命！" },
        { label: "先拍朋友圈", tier: "bad", roast: "救命关头别玩手机！" }
      ]
    },
    {
      id: "ev_drunk",
      tag: "酒醉男砸桌",
      sub: "挥拳逼插队",
      kind: "事件",
      opts: [
        { label: "拉铃撤患者", tier: "best" },
        { label: "退步报安保", tier: "ok", note: "保持距离避免受伤！" },
        { label: "拿架子对刚", tier: "bad", roast: "动手极易反吃大亏！" },
        { label: "凑近劝醒酒", tier: "bad", roast: "酒后失控容易挨拳！" }
      ]
    },
    {
      id: "ev_his_down",
      tag: "系统全崩溃",
      sub: "开不出医嘱",
      kind: "事件",
      opts: [
        { label: "启纸质应急", tier: "best" },
        { label: "报信息科查", tier: "ok", note: "危重先手写补录执行！" },
        { label: "停抢救等修", tier: "bad", roast: "人命岂能等重启！" },
        { label: "怒踹电脑机", tier: "bad", roast: "踢坏主机更没法修！" }
      ]
    },
    {
      id: "ev_needlestick",
      tag: "抽血针刺伤",
      sub: "手套破渗血",
      kind: "事件",
      opts: [
        { label: "挤冲消毒报", tier: "best" },
        { label: "立刻碘伏消", tier: "ok", note: "务必上报评估阻断！" },
        { label: "用嘴吸伤口", tier: "bad", roast: "口腔黏膜更易感染！" },
        { label: "贴贴继续干", tier: "bad", roast: "漏报错过阻断窗口！" }
      ]
    },
    {
      id: "ev_elevator",
      tag: "电梯卡半层",
      sub: "带着危重客",
      kind: "事件",
      opts: [
        { label: "按铃稳气道", tier: "best" },
        { label: "致电求支援", tier: "ok", note: "安抚患者盯紧氧饱！" },
        { label: "硬扒电梯门", tier: "bad", roast: "坠井风险瞬间拉满！" },
        { label: "狂按开关灯", tier: "bad", roast: "乱按反而更难救援！" }
      ]
    },
    {
      id: "ev_cart_empty",
      tag: "抢救车缺药",
      sub: "正喊备除颤",
      kind: "事件",
      opts: [
        { label: "调邻床补上", tier: "best" },
        { label: "呼护士速拿", tier: "ok", note: "事后务必核查交接！" },
        { label: "干坐等配送", tier: "bad", roast: "黄金四分钟直接耗光！" },
        { label: "随手换别药", tier: "bad", roast: "给错药直接雪上加霜！" }
      ]
    },
    {
      id: "ev_fire_alarm",
      tag: "深夜响火警",
      sub: "走廊有烟味",
      kind: "事件",
      opts: [
        { label: "核火情备转", tier: "best" },
        { label: "断非必电源", tier: "ok", note: "走消防通道严守预案！" },
        { label: "全坐电梯跑", tier: "bad", roast: "火警严禁乘电梯逃生！" },
        { label: "关门接着睡", tier: "bad", roast: "真起火错过撤离时机！" }
      ]
    },
    {
      id: "ev_family_faint",
      tag: "家属突晕厥",
      sub: "站旁软倒地",
      kind: "事件",
      opts: [
        { label: "平放评脉呼", tier: "best" },
        { label: "疏散留通气", tier: "ok", note: "警惕误吸与跌倒头伤！" },
        { label: "猛掐人中晃", tier: "bad", roast: "乱晃加重颈椎风险！" },
        { label: "强灌大口水", tier: "bad", roast: "昏迷灌水极易呛窒！" }
      ]
    }
  ];

  const WAVES = [
    { id: "morning", name: "早门诊", startRatio: 1.0, endRatio: 0.66, baseSec: 7.2, scoreMult: 1.0, banner: "早门诊开诊 · 倍率 ×1.0", color: "#0f4c43" },
    { id: "rush", name: "晚高峰", startRatio: 0.66, endRatio: 0.33, baseSec: 6.0, scoreMult: 1.2, banner: "晚高峰爆满 · 倍率 ×1.2", color: "#b86a1f" },
    { id: "night", name: "凌晨夜班", startRatio: 0.33, endRatio: 0.0, baseSec: 4.8, scoreMult: 1.5, banner: "凌晨夜班 · 倍率 ×1.5", color: "#c93b2b" }
  ];

  const EVENTS = [
    { id: "chief_round", name: "主任查房", badge: "主任查房", hint: "最优+40% · 错扣+5", bestBonus: 0.4, badExtraHp: 5, timeDelta: 0, bestFlat: 0, bestHeal: 0 },
    { id: "med_audit", name: "医务科抽查", badge: "医务科抽查", hint: "最优+25% · 错扣+10", bestBonus: 0.25, badExtraHp: 10, timeDelta: 0, bestFlat: 0, bestHeal: 0 },
    { id: "stat_consult", name: "急呼会诊", badge: "急呼会诊", hint: "限时-1s · 最优+25分", bestBonus: 0, badExtraHp: 0, timeDelta: -1.0, bestFlat: 25, bestHeal: 0 },
    { id: "coffee_drop", name: "咖啡补给", badge: "咖啡补给", hint: "最优理智额外+12", bestBonus: 0, badExtraHp: 0, timeDelta: 0, bestFlat: 0, bestHeal: 12 }
  ];

  const BUFFS = [
    { id: "overclock", name: "除颤超频", effect: "得分暴击 +35%", archetype: "狂暴抢救", kind: "score" },
    { id: "fever", name: "主任附体+", effect: "狂暴时长 +3 秒", archetype: "狂暴抢救", kind: "fever" },
    { id: "epi_pump", name: "肾上腺素泵", effect: "连击+40% · 限时-0.6s", archetype: "狂暴抢救", kind: "trade" },
    { id: "steady", name: "稳手光环", effect: "单题限时 +20%", archetype: "端水免责", kind: "time" },
    { id: "shield", name: "免死金牌", effect: "抵挡 1 次致命禁忌", archetype: "端水免责", kind: "shield" },
    { id: "recorder", name: "录音笔护体", effect: "错扣-6 · 法规分+30%", archetype: "端水免责", kind: "synergy" },
    { id: "coffee", name: "冰美式", effect: "上限+20 · 回血25", archetype: "续命冲分", kind: "heal" },
    { id: "x2flag", name: "双倍锦旗", effect: "结算声望 ×1.5", archetype: "续命冲分", kind: "rep" },
    { id: "green_lane", name: "绿通加速", effect: "得分+25% · 错多扣2s", archetype: "续命冲分", kind: "trade" }
  ];

  const BANNERS = [
    { id: "revive", title: "妙手回春", desc: "抢救连击利落干脆", rarity: "普通" },
    { id: "steady_hand", title: "急诊稳手王", desc: "危急关头手不抖", rarity: "普通" },
    { id: "defib_pro", title: "除颤小能手", desc: "看见室颤秒开机", rarity: "普通" },
    { id: "water_master", title: "端水大师", desc: "沟通伦理稳如泰山", rarity: "普通" },
    { id: "clean_shield", title: "廉洁金盾", desc: "红包面前寸步不让", rarity: "稀有" },
    { id: "night_owl", title: "夜班钉子户", desc: "熬最深的夜接最急的诊", rarity: "稀有" },
    { id: "no_tea", title: "医务科绕行", desc: "远离喝茶与投诉", rarity: "稀有" },
    { id: "iced_coffee", title: "冰美式续命", desc: "血管里淌着浓缩液", rarity: "普通" },
    { id: "chief_aura", title: "狂暴老主任", desc: "触发主任附体状态", rarity: "稀有" },
    { id: "death_card", title: "免死金牌", desc: "差点踩雷硬扛回来", rarity: "传说" },
    { id: "no_kangaroo", title: "袋鼠退散", desc: "把黄袍体验卡撕碎了", rarity: "传说" },
    { id: "fake_vip", title: "免费真香", desc: "首充6元彩蛋限定", rarity: "限定" }
  ];

  window.CRAZY_ER_DATA = {
    CARDS,
    WAVES,
    EVENTS,
    BUFFS,
    BANNERS,
    SUPPLY_MARKS_SEC: [60, 180, 300]
  };
})();
