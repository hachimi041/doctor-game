/* =========================================================
 * 「疯狂急诊室 · 排队肉鸽版」原创像素数据层 (v1.1.0)
 * - 文案集中存放，便于后续按需扩展
 * - 30 张极简 3 选 1 卡片（确保 3 波 21 位患者零重复，含 Boss）
 * - 新增像素哈基米彩蛋道具、互动文案与 6 结局配置
 * - 约束：原创内容 · 角色参考：ZipZipPipe（非盈利像素二创纪念，侵权联系删除）
 * ========================================================= */
(function () {
  const CARDS = [
    /* ---------- 急诊红线（8 张） ---------- */
    {
      id: "px_vf",
      kind: "急诊红线",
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
      tag: "昏迷低血糖",
      sub: "血糖仅 1.8",
      patientStyle: "iv",
      opts: [
        { label: "静推高渗糖", tier: "best", roast: "秒醒！家属狂点赞！" },
        { label: "测生命体征", tier: "ok", roast: "稳，但糖得快推上" },
        { label: "强灌甜糖水", tier: "bad", roast: "昏迷灌水极易呛窒！" }
      ]
    },
    {
      id: "px_tpneumo",
      kind: "急诊红线",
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
      tag: "头孢配白酒",
      sub: "面红心悸大汗",
      patientStyle: "normal",
      opts: [
        { label: "停药稳循环", tier: "best", roast: "断药吸氧防低血压！" },
        { label: "急查电解质", tier: "ok", roast: "先停头孢再看化验" },
        { label: "再喝两口顺", tier: "bad", roast: "双硫仑还喝直接倒！" }
      ]
    },
    {
      id: "px_pcn",
      kind: "用药避坑",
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
      tag: "病房空一排",
      sub: "嘴痒想夸闲",
      patientStyle: "normal",
      opts: [
        { label: "闭嘴敲木鱼", tier: "best", roast: "保住玄学！120 绕道" },
        { label: "默默补病历", tier: "ok", roast: "低调发育才是王道" },
        { label: "大喊今晚闲", tier: "bad", roast: "救护车队已收到召唤" }
      ]
    },
    {
      id: "px_baidu",
      kind: "医院生态",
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

  const WAVES = [
    { id: 1, name: "早班门诊", count: 6, patienceSec: 7.5, scoreMult: 1.0, coinBase: 14, color: "#0f4c43" },
    { id: 2, name: "晚高峰爆满", count: 7, patienceSec: 6.4, scoreMult: 1.25, coinBase: 18, color: "#b86a1f" },
    { id: 3, name: "凌晨夜班", count: 8, patienceSec: 5.4, scoreMult: 1.6, coinBase: 22, color: "#c93b2b", hasBoss: true }
  ];

  const SHOP_ITEMS = [
    /* 主动道具（最多持 2 个） */
    { id: "act_coffee", type: "active", name: "冰美式", price: 28, short: "回血+30 重置耐心", icon: "coffee" },
    { id: "act_chief", type: "active", name: "主任代班", price: 42, short: "秒解当前 双倍绩效", icon: "chief" },
    { id: "act_skip", type: "active", name: "甩锅总住院", price: 24, short: "跳过此人 不断连击", icon: "skip" },
    { id: "act_rec", type: "active", name: "护身录音笔", price: 32, short: "本波免疫 1次拍桌", icon: "rec" },
    /* 被动流派卡（可叠加） */
    { id: "pas_defib", type: "passive", name: "急诊电击", price: 34, short: "连击得分 +25%", icon: "zap" },
    { id: "pas_law", type: "passive", name: "法理盾牌", price: 36, short: "拍桌-8 反击+10¥", icon: "shield" },
    { id: "pas_slow", type: "passive", name: "摸鱼拖延", price: 30, short: "耐心条放慢 20%", icon: "clock" },
    { id: "pas_coin", type: "passive", name: "绩效翻倍", price: 32, short: "每题额外 +5¥", icon: "coin" },
    { id: "pas_humid", type: "passive", name: "诊室加湿器", price: 26, short: "回血+25 上限+15", icon: "drop" }
  ];

  const TITLES = [
    { minScore: 2200, name: "三甲镇科像素王", note: "21 人连过不慌，主任连夜递表！" },
    { minScore: 1500, name: "急诊桌稳如山", note: "拍桌声稀少，绩效领到手软。" },
    { minScore: 900, name: "规培抗锤主力", note: "有惊无险熬过半宿，快喝水！" },
    { minScore: 0, name: "值班桌受害者", note: "桌子差点被拍裂，再来一把！" }
  ];

  const HAKIMI_LATTE = {
    id: "hakimi_latte",
    type: "easter",
    name: "四角星拿铁",
    price: 0,
    short: "免费理智+20 解锁彩蛋",
    icon: "star_latte"
  };

  const HAKIMI_LINES = [
    "联合值班的哈基米递来星屑拿铁！",
    "异色瞳已锁定：别慌，稳住节奏！",
    "连击冲呀，主任都在旁边偷学了。",
    "理智见底啦？快喝口星屑拿铁回血！"
  ];

  const ENDINGS = [
    { id: "director_happy", glyph: "★", short: "主任医师", name: "主任医师·幸福人生", badge: "完美", rar: "perfect", note: "0 拍桌硬核通关，未甩锅 Boss，全科起立鼓掌！", hint: "0 拍桌且未甩锅 Boss 通关" },
    { id: "vice_director", glyph: "◆", short: "副主任", name: "副主任医师", badge: "优秀", rar: "good", note: "通关且拍桌 ≤ 2 次，稳住全场堪称科室脊梁。", hint: "通关且拍桌 ≤ 2 次" },
    { id: "buck_passer", glyph: "⇄", short: "甩锅大师", name: "甩锅艺术大师", badge: "彩蛋", rar: "easter", note: "对最终 Boss 甩锅总住院通关，职场太极宗师！", hint: "隐藏：对 Boss 用甩锅总住院通关" },
    { id: "best_partner", glyph: "✦", short: "最佳搭档", name: "最佳搭档·联合值班", badge: "隐藏", rar: "partner", note: "偶遇哈基米收下四角星拿铁并成功通关！", hint: "隐藏：小卖部遇四角星拿铁并通关" },
    { id: "barely_off", glyph: "○", short: "打卡下班", name: "带伤打卡下班", badge: "普通", rar: "normal", note: "虽然桌裂了几道缝，但好歹活着打完下班卡！", hint: "通关但拍桌 ≥ 3 次" },
    { id: "license_revoked", glyph: "×", short: "证被吊销", name: "执业证吊销，从头再来", badge: "重开", rar: "fail", note: "理智蒸发，诊桌碎成木屑，速去喝杯冰美式再来。", hint: "理智归零阵亡" }
  ];

  window.CRAZY_ER_PIXEL_DATA = {
    CARDS,
    WAVES,
    SHOP_ITEMS,
    HAKIMI_LATTE,
    HAKIMI_LINES,
    ENDINGS,
    TITLES,
    REFRESH_COST: 10
  };
})();
