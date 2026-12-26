/* =========================================================
 * 「疯狂急诊室 · 像素回合制肉鸽」原创数据层 (v2.6.0)
 * - 48 张 3 选 1 卡片（每卡 1 best / 1 ok / 1 bad，含 tier 1/2 分级）
 * - 3 大流派羁绊（抢救 / 法理 / 运营）+ 同稀有度能力卡（每卡专精 1 效果）
 * - 阶梯定价 6 节点策略树 + 固定星币经济 + 自愿第 2 大层加班 + 星级挑战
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
    },
    /* ---------- V2.5 新增 18 张新鲜卡（扩至 48 张） ---------- */
    {
      id: "px_mi",
      kind: "急诊红线",
      tier: 2,
      tag: "胸痛压榨感",
      sub: "ST段弓背抬高",
      patientStyle: "urgent",
      opts: [
        { label: "嚼服双抗呼救", tier: "best", roast: "阿司匹林启动绿色通道！" },
        { label: "先含硝酸甘油", tier: "ok", roast: "要排查右室梗死与低血压" },
        { label: "当胃炎开达喜", tier: "bad", roast: "急性心梗漏诊要命啊！" }
      ]
    },
    {
      id: "px_pe",
      kind: "急诊红线",
      tier: 2,
      tag: "术后突憋气",
      sub: "D-二聚体飙高",
      patientStyle: "urgent",
      opts: [
        { label: "急查CTPA评估", tier: "best", roast: "精准排查肺栓塞救大命！" },
        { label: "先吸氧查血气", tier: "ok", roast: "氧合稳住别漏掉抗凝排查" },
        { label: "拍拍背喝热水", tier: "bad", roast: "肺栓塞当岔气太危险！" }
      ]
    },
    {
      id: "px_co",
      kind: "急诊红线",
      tier: 2,
      tag: "冬季多人昏迷",
      sub: "碳炉封闭取暖",
      patientStyle: "iv",
      opts: [
        { label: "通风高流量吸氧", tier: "best", roast: "先脱离环境并准备高压氧！" },
        { label: "开窗叫急救车", tier: "ok", roast: "记得自身防护别一起晕倒" },
        { label: "泼冷水拍醒来", tier: "bad", roast: "一氧化碳中毒耽误抢救！" }
      ]
    },
    {
      id: "px_epi",
      kind: "急诊红线",
      tier: 2,
      tag: "抽搐持续5分",
      sub: "口吐白沫不醒",
      patientStyle: "urgent",
      opts: [
        { label: "侧卧防误吸推药", tier: "best", roast: "地西泮终止持续状态！" },
        { label: "解衣领保通气", tier: "ok", roast: "尽快给药止抽护脑" },
        { label: "塞筷子撬开牙", tier: "bad", roast: "撬断牙齿呛入气道更惨！" }
      ]
    },
    {
      id: "px_dka",
      kind: "急诊红线",
      tier: 2,
      tag: "烂苹果味呼吸",
      sub: "血糖26 pH 7.1",
      patientStyle: "iv",
      opts: [
        { label: "补液+小剂量胰岛", tier: "best", roast: "盯紧血钾同步稳纠酮症！" },
        { label: "先大推胰岛素", tier: "ok", roast: "得先补液并核查低钾风险" },
        { label: "直接静推碳酸氢", tier: "bad", roast: "轻中度纠酸过猛反伤脑！" }
      ]
    },
    {
      id: "px_burn",
      kind: "急诊红线",
      tier: 1,
      tag: "刚被沸水烫伤",
      sub: "前臂大片红肿",
      patientStyle: "normal",
      opts: [
        { label: "冷水冲20分钟", tier: "best", roast: "冲脱泡盖送五步满分！" },
        { label: "冰敷后涂药膏", tier: "ok", roast: "别用冰块冻伤，流动水最稳" },
        { label: "抹牙膏酱油", tier: "bad", roast: "土偏方加重感染难清创！" }
      ]
    },
    {
      id: "px_heat",
      kind: "急诊红线",
      tier: 1,
      tag: "暴晒晕倒发热",
      sub: "体温40.5无汗",
      patientStyle: "urgent",
      opts: [
        { label: "移阴凉物理降温", tier: "best", roast: "冰敷大血管防热射病！" },
        { label: "先扇风擦温水", tier: "ok", roast: "核心体温高要快速降下来" },
        { label: "灌退烧药捂汗", tier: "bad", roast: "中暑捂汗直接送进ICU！" }
      ]
    },
    {
      id: "px_nsaids",
      kind: "用药避坑",
      tier: 2,
      tag: "胃溃疡喊腿疼",
      sub: "求开强效止痛片",
      patientStyle: "normal",
      opts: [
        { label: "避开NSAIDs护胃", tier: "best", roast: "防上消化道大出血满分！" },
        { label: "加胃药再谨慎用", tier: "ok", roast: "优先换对乙酰或外用药" },
        { label: "直接上双倍布洛芬", tier: "bad", roast: "溃疡碰强NSAIDs当场穿孔！" }
      ]
    },
    {
      id: "px_dig",
      kind: "用药避坑",
      tier: 2,
      tag: "黄绿视恶心",
      sub: "长期服地高辛",
      patientStyle: "iv",
      opts: [
        { label: "停药查血药和钾", tier: "best", roast: "精准抓出洋地黄中毒！" },
        { label: "先开止吐药观察", tier: "ok", roast: "必须尽快停药复查心电图" },
        { label: "加量强心稳心率", tier: "bad", roast: "中毒再加量直接室颤！" }
      ]
    },
    {
      id: "px_kiv",
      kind: "用药避坑",
      tier: 2,
      tag: "护士催加钾速度",
      sub: "患者喊静脉剧痛",
      patientStyle: "iv",
      opts: [
        { label: "严控浓度慢滴注", tier: "best", roast: "宁慢勿快防高钾停跳！" },
        { label: "换成口服补钾", tier: "ok", roast: "轻度首选口服更安全" },
        { label: "直接静推一大支", tier: "bad", roast: "静推氯化钾绝对红线！" }
      ]
    },
    {
      id: "px_apap",
      kind: "用药避坑",
      tier: 1,
      tag: "混吃3种感冒药",
      sub: "均含乙酰氨基酚",
      patientStyle: "normal",
      opts: [
        { label: "停重复核总量", tier: "best", roast: "拦住肝损伤大坑真细心！" },
        { label: "查肝功能再交代", tier: "ok", roast: "先停叠加感冒药最紧要" },
        { label: "各吃双倍好得快", tier: "bad", roast: "叠满剂量直接急性肝损！" }
      ]
    },
    {
      id: "px_statin",
      kind: "用药避坑",
      tier: 1,
      tag: "肌痛深茶色尿",
      sub: "近期新上他汀",
      patientStyle: "normal",
      opts: [
        { label: "停药急查肌酸酶", tier: "best", roast: "横纹肌溶解及时刹车！" },
        { label: "多喝水先观察", tier: "ok", roast: "赶紧停药查CK保肾！" },
        { label: "加量巩固降血脂", tier: "bad", roast: "肌溶解加量肾衰警告！" }
      ]
    },
    {
      id: "px_insist",
      kind: "伦理法规",
      tier: 2,
      tag: "患者要输抗生素",
      sub: "明确病毒性感冒",
      patientStyle: "normal",
      opts: [
        { label: "科普解释拒滥用", tier: "best", roast: "守住抗菌药管理底线！" },
        { label: "嘱咐随访再评估", tier: "ok", roast: "交代红旗指征并坚持原则" },
        { label: "图省事开高级头孢", tier: "bad", roast: "无指征乱用属违规处方！" }
      ]
    },
    {
      id: "px_cert",
      kind: "伦理法规",
      tier: 2,
      tag: "熟人讨假病假条",
      sub: "未就诊想请一周",
      patientStyle: "recorder",
      opts: [
        { label: "婉拒坚守实证", tier: "best", roast: "严禁出具虚假医学证明！" },
        { label: "请其本人来面诊", tier: "ok", roast: "必须据实评估绝不代开" },
        { label: "随手盖章送一周", tier: "bad", roast: "假证明追责直接记大过！" }
      ]
    },
    {
      id: "px_disclose",
      kind: "伦理法规",
      tier: 2,
      tag: "告知坏消息方式",
      sub: "疑似恶性肿瘤",
      patientStyle: "normal",
      opts: [
        { label: "私密共情分步谈", tier: "best", roast: "人文关怀与知情兼顾！" },
        { label: "先问家属意见", tier: "ok", roast: "尊重本人意愿避免隐瞒" },
        { label: "走廊大喊没救了", tier: "bad", roast: "当众打击隐私全毁！" }
      ]
    },
    {
      id: "px_rep",
      kind: "医院生态",
      tier: 1,
      tag: "药代约私下吃饭",
      sub: "塞张购物卡小样",
      patientStyle: "recorder",
      opts: [
        { label: "严守九项准则拒", tier: "best", roast: "清白行医睡得最安稳！" },
        { label: "公事请走科会", tier: "ok", roast: "学术沟通必须阳光透明" },
        { label: "收下卡悄悄吃饭", tier: "bad", roast: "触碰底线直接喜提处分！" }
      ]
    },
    {
      id: "px_alarm",
      kind: "医院生态",
      tier: 1,
      tag: "监护仪狂叫不停",
      sub: "波形平直像掉线",
      patientStyle: "urgent",
      opts: [
        { label: "先看人再看机器", tier: "best", roast: "床旁评估防电极脱落漏诊！" },
        { label: "先按静音再检查", tier: "ok", roast: "必须立刻触诊颈动脉看人" },
        { label: "直接拔掉电源线", tier: "bad", roast: "拔电源万一真停跳完了！" }
      ]
    },
    {
      id: "px_nap",
      kind: "医院生态",
      tier: 1,
      tag: "刚躺值班床3分",
      sub: "对讲机响起呼救",
      patientStyle: "normal",
      opts: [
        { label: "弹起核实赶床旁", tier: "best", roast: "白衣战神的肌肉记忆！" },
        { label: "电话先问生命征", tier: "ok", roast: "急症信号务必立刻起身" },
        { label: "假装熟睡等下班", tier: "bad", roast: "夜班失联科里全网通缉！" }
      ]
    }
  ];

  const DIFFICULTIES = [
    {
      id: "intern",
      name: "见习值班",
      missDmg: 16,
      okDmg: 0,
      coinMult: 1.0,
      bossTarget: 220,
      clearStars: 4,
      failStars: 1,
      unlockAfter: null,
      tag: "默认开放",
      desc: "失误 -16 · 次优断连 · Boss 康复 220"
    },
    {
      id: "resident",
      name: "住院值班",
      missDmg: 22,
      okDmg: 6,
      coinMult: 1.2,
      bossTarget: 280,
      clearStars: 7,
      failStars: 1,
      unlockAfter: "intern",
      tag: "通关见习解锁",
      desc: "失误 -22 · 次优 -6 断连 · Boss 康复 280"
    },
    {
      id: "attending",
      name: "主治攻坚",
      missDmg: 26,
      okDmg: 6,
      coinMult: 1.4,
      bossTarget: 340,
      clearStars: 10,
      failStars: 1,
      unlockAfter: "resident",
      tag: "通关住院解锁",
      desc: "失误 -26 · 次优 -6 断连 · Boss 康复 340"
    }
  ];

  const STAR_TIERS = {
    1: {
      star: 1,
      label: "★1 常规",
      short: "★1",
      tierPool: 1,
      missExtraDmg: 0,
      okDmg: 0,
      rewardCoins: 14,
      desc: "基础题池 · 失误无加伤 · 次优不扣心态 · 赏金 ¥14"
    },
    2: {
      star: 2,
      label: "★2 进阶",
      short: "★2",
      tierPool: "mix",
      missExtraDmg: 4,
      okDmg: 0,
      rewardCoins: 24,
      desc: "混合硬核题 · 失误额外 -4 · 次优不扣心态 · 赏金 ¥24"
    },
    3: {
      star: 3,
      label: "★3 高危",
      short: "★3",
      tierPool: 2,
      missExtraDmg: 8,
      okDmg: 6,
      rewardCoins: 38,
      desc: "全硬核题 · 失误额外 -8 · 次优 -6 心态 · 赏金 ¥38"
    }
  };

  const NODE_TYPES = {
    clinic: { id: "clinic", name: "接诊", short: "接诊", desc: "治好 1 位患者至康复 100", icon: "clinic", badge: "常规" },
    emergency: { id: "emergency", name: "急诊抢救", short: "急诊", desc: "硬核临床题 · 赏金 +20 金币", icon: "urgent", badge: "硬核" },
    challenge13: { id: "challenge13", name: "星级挑战", short: "星挑", desc: "自选 ★1 / ★2 / ★3 风险与赏金", icon: "star", badge: "自选" },
    challenge23: { id: "challenge23", name: "星级挑战", short: "星挑", desc: "自选 ★2 / ★3 高阶挑战", icon: "star", badge: "高危" },
    augment: { id: "augment", name: "能力强化", short: "强化", desc: "同品阶 3 选 1 · 激活流派羁绊", icon: "zap", badge: "构筑" },
    shop: { id: "shop", name: "商店", short: "商店", desc: "买道具、刷新或回复心态补给", icon: "coin", badge: "补给" },
    lounge: { id: "lounge", name: "茶水休整", short: "休整", desc: "二选一：回复 +35 心态 或 强化 1 次", icon: "drop", badge: "休整" },
    boss: { id: "boss", name: "复合危重 Boss", short: "Boss", desc: "危重患者连续康复总长条", icon: "boss", badge: "决战" }
  };

  /* 3 大流派羁绊（凑满 2 张即激活） */
  const ARCHETYPES = {
    rescue: { id: "rescue", name: "抢救派", color: "#c93b2b", bonus: "2件：最佳治疗额外 +6 康复（仍受封顶限制）" },
    law: { id: "law", name: "法理派", color: "#23538c", bonus: "2件：进 Boss 额外获 1 层护盾且失误 -4" },
    ops: { id: "ops", name: "运营派", color: "#b86a1f", bonus: "2件：商店刷新减半且最佳 +5¥" }
  };

  /* 能力卡瘦身：每卡仅专精 1 个核心效果 + 归属 1 个流派（去超模防 2 题秒 Boss） */
  const AUGMENTS = [
    /* 银色（6 张） */
    { id: "aug_r_heal_s", tier: "silver", arch: "rescue", name: "急救加速", icon: "zap", desc: "最佳治疗 +6 康复（升级 +10）" },
    { id: "aug_r_drip_s", tier: "silver", arch: "rescue", name: "冰美式续杯", icon: "coffee", desc: "每过 1 层回复 +6 心态（升级 +10）" },
    { id: "aug_l_hp_s", tier: "silver", arch: "law", name: "养生保温杯", icon: "drop", desc: "心态上限 +20（升级再 +15）" },
    { id: "aug_l_shd_s", tier: "silver", arch: "law", name: "随身录音笔", icon: "shield", desc: "立即获得 1 层护盾（升级再 +1 层）" },
    { id: "aug_o_tip_s", tier: "silver", arch: "ops", name: "好口碑", icon: "heart", desc: "每次最佳额外 +6 金币（升级 +11）" },
    { id: "aug_o_bud_s", tier: "silver", arch: "ops", name: "绩效补贴", icon: "coin", desc: "金币收入 +25%（升级 +45%）" },
    /* 金色（6 张） */
    { id: "aug_r_crit_g", tier: "gold", arch: "rescue", name: "连击暴击", icon: "zap", desc: "连击 ≥2 时最佳治疗 +8（升级 +12）" },
    { id: "aug_r_nurse_g", tier: "gold", arch: "rescue", name: "强化针剂", icon: "heart", desc: "护士打针额外 +7 康复（升级 +12）" },
    { id: "aug_l_eth_g", tier: "gold", arch: "law", name: "清晰排除", icon: "eye", desc: "伦理/法规题划掉 1 错项（升级全题）" },
    { id: "aug_l_dmg_g", tier: "gold", arch: "law", name: "免责护甲", icon: "shield", desc: "失误损耗心态 -30%（升级 -45%）" },
    { id: "aug_o_reroll_g", tier: "gold", arch: "ops", name: "采购折扣", icon: "coin", desc: "商店刷新费减半（升级免费）" },
    { id: "aug_o_item_g", tier: "gold", arch: "ops", name: "道具增幅", icon: "chief", desc: "主动道具效果 +35%（升级 +60%）" },
    /* 彩色（6 张） */
    { id: "aug_r_first_p", tier: "prism", arch: "rescue", name: "先发制人", icon: "zap", desc: "Boss 开局 +20 康复进度（升级 +30）" },
    { id: "aug_r_surge_p", tier: "prism", arch: "rescue", name: "特级抢救", icon: "heart", desc: "最佳治疗 +11 康复（升级 +16）" },
    { id: "aug_l_all_p", tier: "prism", arch: "law", name: "慧眼排雷", icon: "eye", desc: "所有题目自动划掉 1 错项（升级并+1盾）" },
    { id: "aug_l_iron_p", tier: "prism", arch: "law", name: "钢铁心态", icon: "shield", desc: "立即获得 2 层免伤护盾（升级再 +2 层）" },
    { id: "aug_o_rich_p", tier: "prism", arch: "ops", name: "特需津贴", icon: "coin", desc: "金币收入 +50%（升级 +75%）" },
    { id: "aug_o_hint_p", tier: "prism", arch: "ops", name: "主任指点", icon: "star", desc: "每局限 1 次（升级 2 次）手动排除 1 错项（Boss 最后 30% 无效）" }
  ];

  /* 阶梯定价策略树：6 / 10 / 15 / 20 / 26 / 35（固定星币经济） */
  const SKILL_TREE = [
    { id: "sk_gold", name: "启动资金", cost: 6, icon: "coin", desc: "开局初始金币 +20" },
    { id: "sk_hp", name: "心理韧性", cost: 10, icon: "heart", desc: "心态上限永久 +20" },
    { id: "sk_reroll", name: "星光刷新", cost: 15, icon: "zap", desc: "每局能力强化免费刷新 +1 次" },
    { id: "sk_coffee", name: "随身冰美式", cost: 20, icon: "coffee", desc: "开局主动槽自带 1 杯冰美式" },
    { id: "sk_hint", name: "星眸锦囊", cost: 26, icon: "star", desc: "每局「问哈基米」提示次数 +1" },
    { id: "sk_stars", name: "荣誉绩效", cost: 35, icon: "boss", desc: "通关额外 +2 星币" }
  ];

  const BOSSES = [
    {
      id: "boss_sepsis",
      name: "复合急诊重症王",
      sub: "深夜抢救厅 · 连续康复至满分出院",
      sprite: "sepsis",
      accent: "#c93b2b",
      bgTop: "#28181b",
      bgBot: "#3d2226"
    },
    {
      id: "boss_media",
      name: "热搜投诉大风暴",
      sub: "舆情夜审厅 · 稳住心态拆解危机",
      sprite: "media",
      accent: "#6c76d9",
      bgTop: "#1a1f36",
      bgBot: "#2b2f52"
    }
  ];

  const SHOP_ITEMS = [
    /* 主动道具（最多持 2 个，已去剧透！） */
    { id: "act_coffee", type: "active", name: "冰美式", price: 26, short: "回复 +30 心态值", icon: "coffee" },
    { id: "act_chief", type: "active", name: "主任代班", price: 40, short: "强力治疗 +60 康复进度", icon: "chief" },
    { id: "act_skip", type: "active", name: "甩锅总住院", price: 24, short: "普通患者 +35 / Boss +25 康复进度", icon: "skip" },
    { id: "act_rec", type: "active", name: "冷静录音笔", price: 28, short: "获得 1 层免伤护盾", icon: "rec" },
    /* 被动与即时补给 */
    { id: "pas_med", type: "passive", name: "急诊速效包", price: 22, short: "立刻回复 +25 心态值", icon: "drop" },
    { id: "pas_coin", type: "passive", name: "好评锦旗", price: 30, short: "每次「最佳」额外 +6 金币", icon: "coin" },
    { id: "pas_maxhp", type: "passive", name: "护腰靠垫", price: 28, short: "心态上限 +15 并回复心态", icon: "shield" }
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
    "护士打针好准，康复条一路变绿！",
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
    { id: "director_happy", glyph: "★", short: "主任医师", name: "主任医师·幸福人生", badge: "完美", rar: "perfect", note: "通关且全程零失误（0 错误 · 0 次优），全科起立鼓掌！", hint: "通关且 0 错误 0 次优" },
    { id: "vice_director", glyph: "◆", short: "副主任", name: "副主任医师", badge: "优秀", rar: "good", note: "通关且错误 ≤ 2 次，稳住全场堪称科室脊梁。", hint: "通关且错误 ≤ 2 次" },
    { id: "buck_passer", glyph: "⇄", short: "甩锅大师", name: "甩锅艺术大师", badge: "彩蛋", rar: "easter", note: "用神秘职场技巧通关 Boss，太极宗师！", hint: "隐藏：神秘道具通关" },
    { id: "best_partner", glyph: "✦", short: "最佳搭档", name: "最佳搭档·联合值班", badge: "隐藏", rar: "partner", note: "遇到像素哈基米收下星屑拿铁并成功通关！", hint: "隐藏：商店遇拿铁通关" },
    { id: "barely_off", glyph: "○", short: "打卡下班", name: "带伤打卡下班", badge: "普通", rar: "normal", note: "虽然桌裂了几道缝，但好歹活着打完下班卡！", hint: "通关但错误 ≥ 3 次" },
    { id: "license_revoked", glyph: "×", short: "重考规培", name: "执业证暂扣·重考规培", badge: "重开", rar: "fail", note: "心态归零，用星币点亮策略树再来挑战。", hint: "心态值归零阵亡" }
  ];

  const REHAB = {
    normalTarget: 100,
    bestRange: [42, 50],
    okRange: [18, 26],
    badDelta: -18,
    bestCapNormal: 62,
    bestCapBoss: 58
  };

  window.CRAZY_ER_PIXEL_DATA = {
    CARDS,
    DIFFICULTIES,
    STAR_TIERS,
    NODE_TYPES,
    ARCHETYPES,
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
    ACT2_BOSS_BONUS: 60,
    ACT2_MISS_BONUS: 5,
    ACT2_CLEAR_STARS: 6,
    REFRESH_COST: 10,
    AUG_REFRESH_COST: 15
  };
})();
