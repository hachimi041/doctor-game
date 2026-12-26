/* =========================================================
 * 「疯狂急诊室」40张极简卡池、班次波次、突发事件、流派肉鸽与锦旗数据 (v1.1.0)
 * 约束：娱乐简化机制，仅供参考，不构成正式医疗建议。
 * ========================================================= */
(function () {
  const CARDS = [
    /* ---------- 原有 16 张核心卡 ---------- */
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

    /* ---------- 新增 12 张急诊 / 用药 / 法规 / 红线卡 ---------- */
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
      id: "dka",
      tag: "酮症酸中毒",
      sub: "pH 7.1 糖28",
      kind: "急诊",
      opts: [
        { label: "补液+胰岛", tier: "best" },
        { label: "查电解质", tier: "ok", note: "快补液，盯紧血钾！" },
        { label: "大量静推糖", tier: "bad", roast: "高糖还推糖：直接飙！" },
        { label: "猛推碳酸氢", tier: "bad", roast: "盲目纠酸诱发低钾！" }
      ]
    },
    {
      id: "asthma_ex",
      tag: "哮喘重发作",
      sub: "三凹征发绀",
      kind: "急诊",
      opts: [
        { label: "雾化支扩药", tier: "best" },
        { label: "吸氧建通道", tier: "ok", note: "先通气，支扩要跟上！" },
        { label: "给吗啡镇静", tier: "bad", roast: "抑制呼吸：当场窒息！" },
        { label: "只拍胸片等", tier: "bad", roast: "憋成静音肺就晚了！" }
      ]
    },
    {
      id: "pe",
      tag: "术后突发憋",
      sub: "D二聚体飙升",
      kind: "急诊",
      opts: [
        { label: "启动CTPA", tier: "best" },
        { label: "抗凝评估", tier: "ok", note: "还要尽快明确诊断！" },
        { label: "下床多走动", tier: "bad", roast: "栓子再脱落：要命！" },
        { label: "按胃痛处理", tier: "bad", roast: "漏诊肺栓塞：大雷！" }
      ]
    },
    {
      id: "gi_bleed",
      tag: "大量呕血",
      sub: "HR 128 BP 78",
      kind: "急诊",
      opts: [
        { label: "双通路补液", tier: "best" },
        { label: "禁食查血型", tier: "ok", note: "快建通路稳住血压！" },
        { label: "口服止痛药", tier: "bad", roast: "NSAIDs越吃越穿孔！" },
        { label: "先做胃肠镜", tier: "bad", roast: "休克未稳做镜：危！" }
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
    {
      id: "warfarin",
      tag: "华法林过量",
      sub: "INR 6.8 出血",
      kind: "用药",
      opts: [
        { label: "停药+维K", tier: "best" },
        { label: "急复查凝血", tier: "ok", note: "快停药并拮抗止血！" },
        { label: "加量防血栓", tier: "bad", roast: "INR近7加量：飙血！" },
        { label: "直接去拔牙", tier: "bad", roast: "凝血崩溃拔牙：危！" }
      ]
    },
    {
      id: "opioid_od",
      tag: "阿片过量",
      sub: "呼吸 5次/分",
      kind: "用药",
      opts: [
        { label: "纳洛酮解救", tier: "best" },
        { label: "气道支持", tier: "ok", note: "稳，快上特异拮抗剂！" },
        { label: "再推安定", tier: "bad", roast: "呼吸抑制叠满：危！" },
        { label: "让其睡会儿", tier: "bad", roast: "睡过去就醒不来了！" }
      ]
    },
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
      id: "antibiotic",
      tag: "普通感冒",
      sub: "家属索输液",
      kind: "红线",
      opts: [
        { label: "解释拒输液", tier: "best" },
        { label: "对症多喝水", tier: "ok", note: "讲清病毒不用抗菌药！" },
        { label: "上广谱头孢", tier: "bad", roast: "滥用抗菌药：扣绩效！" },
        { label: "开昂贵中成", tier: "bad", roast: "无指征开药被抽查！" }
      ]
    },

    /* ---------- 新增 12 张医院生态 / 规培名场面卡 ---------- */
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
      id: "tea_time",
      tag: "连轴第12时",
      sub: "眼神已发直",
      kind: "生态",
      opts: [
        { label: "喝水换个班", tier: "best" },
        { label: "冰美式续命", tier: "ok", note: "提神后记得双人核对！" },
        { label: "硬扛不复核", tier: "bad", roast: "疲劳发错药：大雷！" },
        { label: "连灌三罐饮", tier: "bad", roast: "心率飙150手直抖！" }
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
