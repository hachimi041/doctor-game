/* =========================================================
 * 「疯狂急诊室」MVP 极简卡池、肉鸽增益与锦旗数据 (v1.0.0)
 * 约束：娱乐简化机制，仅供参考，不构成正式医疗建议。
 * ========================================================= */
(function () {
  const CARDS = [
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
    }
  ];

  const BUFFS = [
    { id: "coffee", name: "冰美式", effect: "上限+20 · 回血25", kind: "heal" },
    { id: "overclock", name: "除颤超频", effect: "得分暴击 +35%", kind: "score" },
    { id: "steady", name: "稳手光环", effect: "单题时间 +20%", kind: "time" },
    { id: "x2flag", name: "双倍锦旗", effect: "结算声望 ×1.5", kind: "rep" },
    { id: "shield", name: "免死金牌", effect: "抵挡 1 次致命禁忌", kind: "shield" },
    { id: "fever", name: "主任附体+", effect: "狂暴时长 +3 秒", kind: "fever" }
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
    BUFFS,
    BANNERS,
    SUPPLY_MARKS_SEC: [60, 180, 300] // 累计游玩 1 / 3 / 5 分钟可领免费补给
  };
})();
