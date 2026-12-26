/* =========================================================
 * 「疯狂急诊室 · 像素回合制肉鸽」原创数据层 (v2.4.0)
 * - 统一「康复进度」治疗模型（普通 100 / Boss 200·240·260）+ 题池 tier 1/2 分级
 * - 3 难度 + 6 节点 + 14 银/金/彩能力卡 + 6 节点永久「哈基米策略树」
 * - 像素哈基米彩蛋道具、情境互动文案与 6 结局配置
 * - 约束：原创内容 · 角色参考：ZipZipPipe（非盈利像素二创纪念，侵权联系删除）
 * ========================================================= */
(function () {
  const CARDS = [
    /* ---------- 急诊红线（8 张） ---------- */
    {
      id: "px_vf",
      kind: "急诊红线",
      tier: 2,
      tag: "室颤无脉搏",
      sub: "监护仪一片杂波",
      patientStyle: "urgent",
      opts: [
        { label: "立刻电除颤", tier: "best", roast: "开机放电稳如老狗！" },
        { label: "先胸外按压", tier: "ok", roast: "对，但除颤越早越好" },
        { label: "静脉推补钾", tier: "bad", roast: "室颤补钾直接送走！" }
      ]
    },
    {
      id: "px_anaph",
      kind: "急诊红线",
      tier: 2,
      tag: "过敏性休克",
      sub: "BP60/40 喘鸣",
      patientStyle: "iv",
      opts: [
        { label: "肾上腺素", tier: "best", roast: "肌注救命第一针！" },
        { label: "快速补液", tier: "ok", roast: "要补，先打肾上腺素" },
        { label: "吃片扑尔敏", tier: "bad", roast: "休克吃抗组胺太慢！" }
      ]
    },
    {
      id: "px_hyperk",
      kind: "急诊红线",
      tier: 2,
      tag: "高钾 6.9",
      sub: "QRS 波变宽",
      patientStyle: "urgent",
      opts: [
        { label: "静脉钙剂", tier: "best", roast: "先稳心肌膜不心慌！" },
        { label: "糖+胰岛素", tier: "ok", roast: "降钾好，先上钙护心" },
        { label: "加瓶氯化钾", tier: "bad", roast: "高钾补钾当场停跳！" }
      ]
    },
    {
      id: "px_hypog",
      kind: "急诊红线",
      tier: 1,
      tag: "昏迷低血糖",
      sub: "血糖仅 1.8",
      patientStyle: "iv",
      isWarmup: true,
      opts: [
        { label: "静推高渗糖", tier: "best", roast: "秒醒！家属狂点赞！" },
        { label: "测生命体征", tier: "ok", roast: "稳，但糖得快推上" },
        { label: "强灌甜糖水", tier: "bad", roast: "昏迷灌水极易呛窒！" }
      ]
    },
    {
      id: "px_tpneumo",
      kind: "急诊红线",
      tier: 2,
      tag: "张力性气胸",
      sub: "气管偏极度憋",
      patientStyle: "urgent",
      opts: [
        { label: "穿刺快排气", tier: "best", roast: "一声嘶气瞬间救命！" },
        { label: "高流量吸氧", tier: "ok", roast: "缺减压还憋得慌啊" },
        { label: "推去拍增强", tier: "bad", roast: "气胸排队CT就晚了！" }
      ]
    },
    {
      id: "px_stroke",
      kind: "急诊红线",
      tier: 2,
      tag: "突发偏瘫",
      sub: "发病 1 小时",
      patientStyle: "urgent",
      opts: [
        { label: "急查头 CT", tier: "best", roast: "先排出血才能溶栓！" },
        { label: "急测指血糖", tier: "ok", roast: "不错，别耽误查CT" },
        { label: "盲推溶栓药", tier: "bad", roast: "脑出血溶栓直接炸！" }
      ]
    },
    {
      id: "px_ahf",
      kind: "急诊红线",
      tier: 2,
      tag: "急性左心衰",
      sub: "粉红泡沫痰",
      patientStyle: "iv",
      opts: [
        { label: "利尿+扩管", tier: "best", roast: "前负荷一卸呼吸顺！" },
        { label: "端坐吸氧气", tier: "ok", roast: "体位对，再减轻负荷" },
        { label: "放平猛灌液", tier: "bad", roast: "心衰平躺灌水炸肺！" }
      ]
    },
    {
      id: "px_boss_sepsis",
      kind: "急诊红线",
      tier: 2,
      tag: "危重感染休克",
      sub: "高热BP 68/38",
      patientStyle: "boss",
      opts: [
        { label: "补液+广谱", tier: "best", roast: "黄金一小时拿下Boss！" },
        { label: "先留血培养", tier: "ok", roast: "快采别拖延抗菌药" },
        { label: "退热贴观察", tier: "bad", roast: "贴纸退热休克崩盘！" }
      ]
    },

    /* ---------- 用药避坑（6 张） ---------- */
    {
      id: "px_ceph",
      kind: "用药避坑",
      tier: 1,
      tag: "头孢配白酒",
      sub: "面红心悸大汗",
      patientStyle: "normal",
      isWarmup: true,
      opts: [
        { label: "停药稳循环", tier: "best", roast: "断药吸氧防低血压！" },
        { label: "急查电解质", tier: "ok", roast: "先停头孢再看化验" },
        { label: "再喝两口顺", tier: "bad", roast: "双硫仑还喝直接倒！" }
      ]
    },
    {
      id: "px_pcn",
      kind: "用药避坑",
      tier: 1,
      tag: "皮试强阳性",
      sub: "前臂红肿硬结",
      patientStyle: "iv",
      opts: [
        { label: "更换抗菌药", tier: "best", roast: "标红过敏史并换药！" },
        { label: "标记过敏贴", tier: "ok", roast: "记得还要换药治疗" },
        { label: "减半剂量滴", tier: "bad", roast: "过敏哪能减半试探！" }
      ]
    },
    {
      id: "px_metf",
      kind: "用药避坑",
      tier: 2,
      tag: "增强CT前",
      sub: "eGFR 仅 28",
      patientStyle: "normal",
      opts: [
        { label: "停二甲双胍", tier: "best", roast: "防乳酸酸中毒真稳！" },
        { label: "复核肾功能", tier: "ok", roast: "确认完记得先停药" },
        { label: "加量保血糖", tier: "bad", roast: "肾差打碘再加倍危！" }
      ]
    },
    {
      id: "px_warf",
      kind: "用药避坑",
      tier: 2,
      tag: "华法林过量",
      sub: "INR 6.8 渗血",
      patientStyle: "iv",
      opts: [
        { label: "停药+维K", tier: "best", roast: "迅速拮抗止血稳住！" },
        { label: "急复查凝血", tier: "ok", roast: "别只查，先停药救场" },
        { label: "照常拔智齿", tier: "bad", roast: "凝血崩盘拔牙飙血！" }
      ]
    },
    {
      id: "px_opioid",
      kind: "用药避坑",
      tier: 2,
      tag: "阿片过量",
      sub: "呼吸 5 次/分",
      patientStyle: "urgent",
      opts: [
        { label: "推纳洛酮", tier: "best", roast: "精准拮抗呼吸回来！" },
        { label: "开放气道", tier: "ok", roast: "气道稳，快上解毒药" },
        { label: "再加点镇静", tier: "bad", roast: "抑制叠满当场停呼吸" }
      ]
    },
    {
      id: "px_dose10",
      kind: "用药避坑",
      tier: 2,
      tag: "十倍可疑医嘱",
      sub: "小数点疑似错",
      patientStyle: "normal",
      opts: [
        { label: "叫停双核对", tier: "best", roast: "拦住十倍剂量事故！" },
        { label: "暂缓并留言", tier: "ok", roast: "急药别等，立刻电话" },
        { label: "照单全推上", tier: "bad", roast: "盲目执行十倍大雷！" }
      ]
    },

    /* ---------- 伦理 / 法规 / 沟通（8 张） ---------- */
    {
      id: "px_redpack",
      kind: "伦理法规",
      tier: 1,
      tag: "术前塞红包",
      sub: "厚信封往兜塞",
      patientStyle: "boss",
      opts: [
        { label: "拒收并登记", tier: "best", roast: "退不掉 24h 内上交！" },
        { label: "笑着先推辞", tier: "ok", roast: "硬塞时要登记上交" },
        { label: "先收后私退", tier: "bad", roast: "私存红包喜提喝茶！" }
      ]
    },
    {
      id: "px_rec",
      kind: "伦理法规",
      tier: 2,
      tag: "举手机录音",
      sub: "REC 红灯狂闪",
      patientStyle: "recorder",
      opts: [
        { label: "规范并留痕", tier: "best", roast: "说清风险同步入病历" },
        { label: "冷静慢解释", tier: "ok", roast: "说完别忘写沟通记录" },
        { label: "上手夺手机", tier: "bad", roast: "抢手机秒上同城热搜" }
      ]
    },
    {
      id: "px_refuse",
      kind: "伦理法规",
      tier: 2,
      tag: "拒查心肌酶",
      sub: "老人意识清醒",
      patientStyle: "normal",
      opts: [
        { label: "本人拒签字", tier: "best", roast: "尊重自主且完整留痕" },
        { label: "反复再科普", tier: "ok", roast: "坚持拒查一定要签字" },
        { label: "儿子代签字", tier: "bad", roast: "绕过清醒本人属越权" }
      ]
    },
    {
      id: "px_priv",
      kind: "伦理法规",
      tier: 1,
      tag: "同事问病情",
      sub: "未获本人授权",
      patientStyle: "recorder",
      opts: [
        { label: "拒确认在院", tier: "best", roast: "连住没住院都要保密" },
        { label: "让其找本人", tier: "ok", roast: "别顺嘴说人挺平安" },
        { label: "拍张化验单", tier: "bad", roast: "发单据实锤侵犯隐私" }
      ]
    },
    {
      id: "px_alter",
      kind: "伦理法规",
      tier: 2,
      tag: "想改旧病历",
      sub: "家属要求删字",
      patientStyle: "recorder",
      opts: [
        { label: "封存保原始", tier: "best", roast: "规范补记绝不动原稿" },
        { label: "请示医务科", tier: "ok", roast: "先封存原件最稳妥" },
        { label: "悄悄改时间", tier: "bad", roast: "伪造病历直接担全责" }
      ]
    },
    {
      id: "px_blood",
      kind: "伦理法规",
      tier: 2,
      tag: "清醒拒输血",
      sub: "信仰坚拒输血",
      patientStyle: "iv",
      opts: [
        { label: "留痕求替代", tier: "best", roast: "尊意同时尽全力护命" },
        { label: "再劝讲风险", tier: "ok", roast: "一定写清本人拒签" },
        { label: "趁睡偷输血", tier: "bad", roast: "违背清醒拒权惹官司" }
      ]
    },
    {
      id: "px_teen",
      kind: "伦理法规",
      tier: 2,
      tag: "少女查早孕",
      sub: "父亲门外催问",
      patientStyle: "normal",
      opts: [
        { label: "护隐评监护", tier: "best", roast: "依法兼顾隐私与保护" },
        { label: "单独问风险", tier: "ok", roast: "别当走廊喊出结果" },
        { label: "出门喊早孕", tier: "bad", roast: "未成年隐私也被泄光" }
      ]
    },
    {
      id: "px_nosign",
      kind: "伦理法规",
      tier: 2,
      tag: "濒危无家属",
      sub: "心跳呼吸骤停",
      patientStyle: "boss",
      opts: [
        { label: "院批立即抢", tier: "best", roast: "生命优先！报批抢救" },
        { label: "同步联系警", tier: "ok", roast: "报警同时先报院领导" },
        { label: "等家属签字", tier: "bad", roast: "干等四分钟错过救命" }
      ]
    },

    /* ---------- 医院生态 / 奇葩梗（8 张） ---------- */
    {
      id: "px_meal",
      kind: "医院生态",
      tier: 1,
      tag: "刚拆外卖盒",
      sub: "急诊铃又炸响",
      patientStyle: "normal",
      opts: [
        { label: "先判轻重级", tier: "best", roast: "急症先冲，轻症交代" },
        { label: "喊同事顶会", tier: "ok", roast: "记得交代清患者情况" },
        { label: "关机吃完饭", tier: "bad", roast: "全院广播疯狂找你！" }
      ]
    },
    {
      id: "px_quiet",
      kind: "医院生态",
      tier: 1,
      tag: "病房空一排",
      sub: "嘴痒想夸闲",
      patientStyle: "normal",
      isWarmup: true,
      opts: [
        { label: "闭嘴敲木鱼", tier: "best", roast: "保住玄学！120 绕道" },
        { label: "默默补病历", tier: "ok", roast: "低调发育才是王道" },
        { label: "大喊今晚闲", tier: "bad", roast: "救护车队已收到召唤" }
      ]
    },
    {
      id: "px_baidu",
      kind: "医院生态",
      tier: 1,
      tag: "家属搜百度",
      sub: "“肯定绝症了”",
      patientStyle: "recorder",
      opts: [
        { label: "拿检查逐释", tier: "best", roast: "数据说话家属秒安心" },
        { label: "先共情安抚", tier: "ok", roast: "安抚完还要讲清依据" },
        { label: "你行你来看", tier: "bad", roast: "一句怼出三页投诉单" }
      ]
    },
    {
      id: "px_vip",
      kind: "医院生态",
      tier: 1,
      tag: "熟人想插队",
      sub: "后排三十双眸",
      patientStyle: "boss",
      opts: [
        { label: "按分诊排序", tier: "best", roast: "危重优先，公平最稳" },
        { label: "请主任协调", tier: "ok", roast: "别私下放行破规矩" },
        { label: "悄悄让插队", tier: "bad", roast: "后排举机直播上热搜" }
      ]
    },
    {
      id: "px_wx",
      kind: "医院生态",
      tier: 1,
      tag: "凌晨发疹图",
      sub: "亲戚微信催方",
      patientStyle: "normal",
      opts: [
        { label: "劝早挂专科", tier: "best", roast: "问清红旗症状保安全" },
        { label: "先问有没有憋", tier: "ok", roast: "别隔着屏幕瞎开药方" },
        { label: "隔屏开处方", tier: "bad", roast: "无面诊开药背大黑锅" }
      ]
    },
    {
      id: "px_jam",
      kind: "医院生态",
      tier: 1,
      tag: "打印机卡纸",
      sub: "出院单卡一半",
      patientStyle: "normal",
      opts: [
        { label: "换机并报修", tier: "best", roast: "不跟老古董斗气最快" },
        { label: "轻拍侧面板", tier: "ok", roast: "别太用力小心拍散架" },
        { label: "飞踹两脚解", tier: "bad", roast: "踢坏公物赔掉半月薪" }
      ]
    },
    {
      id: "px_hand",
      kind: "医院生态",
      tier: 2,
      tag: "交班前5分",
      sub: "新来胸闷患者",
      patientStyle: "urgent",
      opts: [
        { label: "接诊稳再交", tier: "best", roast: "科里最靠谱的队友！" },
        { label: "先电话上级", tier: "ok", roast: "同步接手稳住生命征" },
        { label: "甩锅下班哥", tier: "bad", roast: "接班兄弟当场绝交！" }
      ]
    },
    {
      id: "px_lab",
      kind: "医院生态",
      tier: 2,
      tag: "危急值来电",
      sub: "检验报 K+6.8",
      patientStyle: "urgent",
      opts: [
        { label: "复述快处置", tier: "best", roast: "回读记录+立刻抢救！" },
        { label: "请护士再核", tier: "ok", roast: "务必本人回读别漏接" },
        { label: "嗯嗯继续睡", tier: "bad", roast: "漏接危急值直接严惩" }
      ]
    }
  ];

  const DIFFICULTIES = [
    {
      id: "intern",
      name: "见习值班",
      missDmg: 15,
      okDmg: 0,
      coinMult: 1.0,
      bossTarget: 200,
      clearStars: 12,
      unlockAfter: null,
      tag: "默认开放",
      desc: "失误 -15 · 次优无伤 · Boss 康复 200"
    },
    {
      id: "resident",
      name: "住院值班",
      missDmg: 20,
      okDmg: 5,
      coinMult: 1.2,
      bossTarget: 240,
      clearStars: 20,
      unlockAfter: "intern",
      tag: "通关见习解锁",
      desc: "失误 -20 · 次优 -5 断连 · Boss 康复 240"
    },
    {
      id: "attending",
      name: "主治攻坚",
      missDmg: 25,
      okDmg: 5,
      coinMult: 1.4,
      bossTarget: 260,
      clearStars: 30,
      unlockAfter: "resident",
      tag: "通关住院解锁",
      desc: "失误 -25 · 次优 -5 断连 · Boss 康复 260"
    }
  ];

  const NODE_TYPES = {
    clinic: { id: "clinic", name: "接诊", short: "接诊", desc: "治好 1 位患者至康复 100", icon: "clinic", badge: "常规" },
    emergency: { id: "emergency", name: "急诊抢救", short: "急诊", desc: "硬核临床题 · 赏金 +20 金币", icon: "urgent", badge: "硬核" },
    augment: { id: "augment", name: "能力强化", short: "强化", desc: "银 / 金 / 彩 3 选 1（支持刷新）", icon: "zap", badge: "构筑" },
    shop: { id: "shop", name: "商店", short: "商店", desc: "买道具、刷新或回血补给", icon: "coin", badge: "补给" },
    lounge: { id: "lounge", name: "茶水间", short: "茶水", desc: "免费回血 +35 或升级能力卡", icon: "drop", badge: "休整" },
    boss: { id: "boss", name: "终点 Boss", short: "Boss", desc: "危重患者连续康复总长条", icon: "boss", badge: "决战" }
  };

  const AUGMENTS = [
    /* 银色（5 张） */
    { id: "aug_coffee_drip", tier: "silver", name: "冰美式续杯", icon: "coffee", desc: "每过 1 个节点回复 +6 心态（升级 +10）" },
    { id: "aug_budget", tier: "silver", name: "绩效补贴", icon: "coin", desc: "金币收入 +35%（升级 +60%）" },
    { id: "aug_tip", tier: "silver", name: "好口碑", icon: "heart", desc: "每次「最佳」额外 +8 金币（升级 +14）" },
    { id: "aug_tea", tier: "silver", name: "养生保温杯", icon: "drop", desc: "最大血量（心态上限）+20 并回血 +20（升级再 +15）" },
    { id: "aug_steady_hands", tier: "silver", name: "稳健手法", icon: "heart", desc: "「次优」额外 +10 康复且不扣心态（升级 +18）" },
    /* 金色（5 张） */
    { id: "aug_rapid_heal", tier: "gold", name: "高效抢救", icon: "zap", desc: "「最佳」治疗量 +20%（升级 +35%）" },
    { id: "aug_elim_ethics", tier: "gold", name: "清晰排除", icon: "eye", desc: "伦理/法规题自动划掉 1 个错误项（升级全题）" },
    { id: "aug_double_budget", tier: "gold", name: "双倍预算", icon: "coin", desc: "金币收入 +50%（升级 +85%）" },
    { id: "aug_calm_shield", tier: "gold", name: "冷静护盾", icon: "shield", desc: "立即获得 2 层免伤护盾（升级再 +2 层）" },
    { id: "aug_chief_hint", tier: "gold", name: "主任指点", icon: "star", desc: "每阶段第 1 题标出推荐星标（升级前 2 题）" },
    /* 彩色（4 张） */
    { id: "aug_first_strike", tier: "prism", name: "先发制人", icon: "zap", desc: "Boss 开局 +35 康复进度并获 1 层护盾（升级 +55/2层）" },
    { id: "aug_elim_all", tier: "prism", name: "慧眼排雷", icon: "eye", desc: "所有题目自动划掉 1 个错误项（升级再 +10 金币/题）" },
    { id: "aug_iron_mind", tier: "prism", name: "钢铁心态", icon: "shield", desc: "失误扣血减半并立刻回血 +25（升级减至 35%）" },
    { id: "aug_lucky_shop", tier: "prism", name: "特需津贴", icon: "chief", desc: "商店/茶水间额外回血 +15 且金币 +60%（升级 +25/+90%）" }
  ];

  const SKILL_TREE = [
    { id: "sk_gold", name: "启动资金", cost: 8, icon: "coin", desc: "开局初始金币 +20" },
    { id: "sk_hp", name: "心理韧性", cost: 10, icon: "heart", desc: "最大血量（心态上限）永久 +20" },
    { id: "sk_reroll", name: "星光刷新", cost: 12, icon: "zap", desc: "每局能力强化免费刷新 +1 次" },
    { id: "sk_coffee", name: "随身冰美式", cost: 14, icon: "coffee", desc: "开局主动槽自带 1 杯冰美式" },
    { id: "sk_hint", name: "星眸锦囊", cost: 16, icon: "star", desc: "每局「问哈基米」提示次数 +1" },
    { id: "sk_stars", name: "荣誉绩效", cost: 20, icon: "boss", desc: "通关结算星币 ✦ 奖励 +50%" }
  ];

  const BOSSES = [
    {
      id: "boss_sepsis",
      name: "复合急诊重症王",
      sub: "多重急症叠加 · 连续康复至满分出院"
    },
    {
      id: "boss_media",
      name: "热搜投诉大风暴",
      sub: "法理沟通连环关 · 稳住心态救治过关"
    }
  ];

  const SHOP_ITEMS = [
    /* 主动道具（最多持 2 个） */
    { id: "act_coffee", type: "active", name: "冰美式", price: 26, short: "回复 +30 心态值", icon: "coffee" },
    { id: "act_chief", type: "active", name: "主任代班", price: 40, short: "按「最佳」强力治疗 +60", icon: "chief" },
    { id: "act_skip", type: "active", name: "甩锅总住院", price: 24, short: "推进 +50 康复（Boss 有彩蛋）", icon: "skip" },
    { id: "act_rec", type: "active", name: "冷静录音笔", price: 28, short: "获得 1 层免伤护盾", icon: "rec" },
    /* 被动与即时补给 */
    { id: "pas_med", type: "passive", name: "急诊速效包", price: 22, short: "立刻回复 +25 心态值", icon: "drop" },
    { id: "pas_coin", type: "passive", name: "好评锦旗", price: 30, short: "每次「最佳」额外 +6 金币", icon: "coin" },
    { id: "pas_maxhp", type: "passive", name: "护腰靠垫", price: 28, short: "最大血量（心态上限）+15 并回血", icon: "shield" }
  ];

  const HAKIMI_LATTE = {
    id: "hakimi_latte",
    type: "easter",
    name: "星屑拿铁",
    price: 0,
    short: "免费 +20 心态 · 彩蛋",
    icon: "star_latte"
  };

  const HAKIMI_LINES = [
    "联合值班的哈基米递来星屑拿铁！",
    "慢慢选，没有催命倒计时~",
    "治得漂亮！康复条一路变绿啦！",
    "商店偶尔会刷出免费星屑拿铁哦！",
    "心态偏低啦，快去喝杯冰美式歇歇！"
  ];
  const HAKIMI_MOOD_LINES = {
    idle: ["慢慢看，不限时哦~", "点下方星标可问我锦囊！", "商店有概率偶遇星屑拿铁~"],
    cheer: ["连击太稳啦！继续冲！", "康复条蹭蹭往上涨！", "主任都在旁边夸你呢！"],
    lowHp: ["心态有点低，先稳住！", "快用冰美式或找茶水间！", "别慌，我帮你看着呢！"],
    shop: ["联合值班的哈基米递来星屑拿铁！"],
    hint: ["推荐星标已经点亮啦！", "星眸锁定最优方案！"]
  };

  const ENDINGS = [
    { id: "director_happy", glyph: "★", short: "主任医师", name: "主任医师·幸福人生", badge: "完美", rar: "perfect", note: "通关且 0 失误、未跳过 Boss，全科起立鼓掌！", hint: "通关且 0 失误、未跳过 Boss" },
    { id: "vice_director", glyph: "◆", short: "副主任", name: "副主任医师", badge: "优秀", rar: "good", note: "通关且失误 ≤ 2 次，稳住全场堪称科室脊梁。", hint: "通关且失误 ≤ 2 次" },
    { id: "buck_passer", glyph: "⇄", short: "甩锅大师", name: "甩锅艺术大师", badge: "彩蛋", rar: "easter", note: "对 Boss 使用甩锅道具并通关，职场太极宗师！", hint: "隐藏：对 Boss 用甩锅道具通关" },
    { id: "best_partner", glyph: "✦", short: "最佳搭档", name: "最佳搭档·联合值班", badge: "隐藏", rar: "partner", note: "遇到像素哈基米收下星屑拿铁并成功通关！", hint: "隐藏：商店领星屑拿铁并通关" },
    { id: "barely_off", glyph: "○", short: "打卡下班", name: "带伤打卡下班", badge: "普通", rar: "normal", note: "虽然桌裂了几道缝，但好歹活着打完下班卡！", hint: "通关但失误 ≥ 3 次" },
    { id: "license_revoked", glyph: "×", short: "重考规培", name: "执业证暂扣·重考规培", badge: "重开", rar: "fail", note: "心态归零，用星币点亮策略树再来挑战。", hint: "心态值归零阵亡" }
  ];

  const REHAB = {
    normalTarget: 100,
    bestRange: [44, 52],
    okRange: [20, 28],
    badDelta: -12
  };

  window.CRAZY_ER_PIXEL_DATA = {
    CARDS,
    DIFFICULTIES,
    NODE_TYPES,
    AUGMENTS,
    SKILL_TREE,
    BOSSES,
    SHOP_ITEMS,
    HAKIMI_LATTE,
    HAKIMI_LINES,
    HAKIMI_MOOD_LINES,
    ENDINGS,
    REHAB,
    TOTAL_LAYERS: 8,
    REFRESH_COST: 10,
    AUG_REFRESH_COST: 15
  };
})();
