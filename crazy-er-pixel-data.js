/* =========================================================
 * 「疯狂急诊室 · 像素回合制肉鸽」原创数据层 (v2.9.2)
 * - 94 张 3 选 1 卡片（tier 1: 30 / tier 2: 40 / tier 3: 24，每卡 1 best / 1 ok / 1 bad）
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
      note: "无脉室颤首选尽早非同步电除颤，同时高质量按压。",
      opts: [
        { label: "尽快电除颤", tier: "best", roast: "开机放电稳如老狗！" },
        { label: "先持续胸外按压等除颤仪", tier: "ok", roast: "对，但除颤越早越好" },
        { label: "静推一支氯化钾", tier: "bad", roast: "室颤补钾直接送走！" }
      ]
    },
    {
      id: "px_anaph",
      kind: "急诊红线",
      tier: 2,
      tag: "过敏性休克",
      sub: "血压 60/40、喉头喘鸣",
      patientStyle: "iv",
      note: "一线抢救药是肌注肾上腺素，补液与抗组胺不能替代。",
      opts: [
        { label: "肌注肾上腺素", tier: "best", roast: "肌注救命第一针！" },
        { label: "先快速补液", tier: "ok", roast: "要补，先打肾上腺素" },
        { label: "口服扑尔敏", tier: "bad", roast: "休克吃抗组胺太慢！" }
      ]
    },
    {
      id: "px_hyperk",
      kind: "急诊红线",
      tier: 2,
      tag: "高钾 6.9",
      sub: "QRS 波变宽",
      patientStyle: "urgent",
      note: "心电图异常时先静推钙剂稳定心肌膜，再促钾内移或排钾。",
      opts: [
        { label: "先推钙剂稳心肌膜", tier: "best", roast: "先稳心肌膜不心慌！" },
        { label: "葡萄糖配胰岛素", tier: "ok", roast: "降钾好，先上钙护心" },
        { label: "先加瓶氯化钾慢慢滴", tier: "bad", roast: "高钾补钾当场停跳！" }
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
        { label: "先复测生命体征与血氧", tier: "ok", roast: "稳，但糖得快推上" },
        { label: "掰开嘴强灌甜糖水", tier: "bad", roast: "昏迷灌水极易呛窒！" }
      ]
    },
    {
      id: "px_tpneumo",
      kind: "急诊红线",
      tier: 2,
      tag: "张力性气胸",
      sub: "气管偏移、极度憋气",
      patientStyle: "urgent",
      opts: [
        { label: "立即穿刺排气减压", tier: "best", roast: "一声嘶气瞬间救命！" },
        { label: "高流量吸氧先顶着", tier: "ok", roast: "缺减压还憋得慌啊" },
        { label: "先推去做增强CT看清楚", tier: "bad", roast: "气胸排队CT就晚了！" }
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
        { label: "急查头颅CT", tier: "best", roast: "先排出血才能溶栓！" },
        { label: "急测指血糖", tier: "ok", roast: "不错，别耽误查CT" },
        { label: "盲推溶栓药", tier: "bad", roast: "脑出血溶栓直接炸！" }
      ]
    },
    {
      id: "px_ahf",
      kind: "急诊红线",
      tier: 2,
      tag: "急性左心衰",
      sub: "粉红泡沫痰 BP165/95",
      patientStyle: "iv",
      note: "高血压型急性左心衰可扩管利尿减负荷，低血压患者禁用扩管。",
      opts: [
        { label: "利尿配合扩血管", tier: "best", roast: "前负荷一卸呼吸顺！" },
        { label: "先扶端坐吸氧", tier: "ok", roast: "体位对，再减轻负荷" },
        { label: "放平床头快速大量补液", tier: "bad", roast: "心衰平躺灌水炸肺！" }
      ]
    },
    {
      id: "px_boss_sepsis",
      kind: "急诊红线",
      tier: 3,
      tag: "危重感染休克",
      sub: "高热、BP 68/38",
      patientStyle: "boss",
      opts: [
        { label: "快速补液并上广谱抗菌", tier: "best", roast: "黄金一小时拿下Boss！" },
        { label: "先留血培养再评估用药", tier: "ok", roast: "快采别拖延抗菌药" },
        { label: "先贴退热贴观察体温", tier: "bad", roast: "贴纸退热休克崩盘！" }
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
        { label: "停药吸氧稳住循环", tier: "best", roast: "断药吸氧防低血压！" },
        { label: "急查电解质", tier: "ok", roast: "先停头孢再看化验" },
        { label: "再喝两口白酒压压惊", tier: "bad", roast: "双硫仑还喝直接倒！" }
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
        { label: "果断更换其他抗菌药", tier: "best", roast: "标红过敏史并换药！" },
        { label: "先标红过敏史", tier: "ok", roast: "记得还要换药治疗" },
        { label: "把剂量减半慢慢滴试试", tier: "bad", roast: "过敏哪能减半试探！" }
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
        { label: "暂停二甲双胍", tier: "best", roast: "防乳酸酸中毒真稳！" },
        { label: "先复核一下近期肾功能", tier: "ok", roast: "确认完记得先停药" },
        { label: "怕血糖高再加点量", tier: "bad", roast: "肾差打碘再加倍危！" }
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
        { label: "停药并用维 K 拮抗", tier: "best", roast: "迅速拮抗止血稳住！" },
        { label: "急复查凝血功能", tier: "ok", roast: "别只查，先停药救场" },
        { label: "按原计划先去拔掉智齿", tier: "bad", roast: "凝血崩盘拔牙飙血！" }
      ]
    },
    {
      id: "px_opioid",
      kind: "用药避坑",
      tier: 2,
      tag: "阿片过量",
      sub: "呼吸 5 次/分",
      patientStyle: "urgent",
      note: "基础气道与辅助通气至关重要，同时予纳洛酮精准拮抗。",
      opts: [
        { label: "通气并推纳洛酮", tier: "best", roast: "拮抗配合通气呼吸回！" },
        { label: "开放气道、球囊辅助通气", tier: "ok", roast: "基础通气稳，再上拮抗" },
        { label: "再给点镇静药", tier: "bad", roast: "抑制叠满当场停呼吸" }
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
        { label: "叫停医嘱并电话复核", tier: "best", roast: "拦住十倍剂量事故！" },
        { label: "先暂缓执行留言等回复", tier: "ok", roast: "急药别等，尽快电话" },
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
      patientStyle: "recorder",
      opts: [
        { label: "当场拒收并留痕登记", tier: "best", roast: "退不掉 24h 内上交！" },
        { label: "笑着推辞说不用", tier: "ok", roast: "硬塞时要登记上交" },
        { label: "先揣兜里等下台私下退还", tier: "bad", roast: "私存红包喜提喝茶！" }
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
        { label: "规范沟通并同步留痕", tier: "best", roast: "说清风险同步入病历" },
        { label: "保持冷静慢慢解释病情", tier: "ok", roast: "说完别忘写沟通记录" },
        { label: "直接上手夺手机", tier: "bad", roast: "抢手机秒上同城热搜" }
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
        { label: "尊重本人拒查并签字", tier: "best", roast: "尊重自主且完整留痕" },
        { label: "耐着性子再反复科普", tier: "ok", roast: "坚持拒查一定要签字" },
        { label: "绕过本人直接让儿子代签", tier: "bad", roast: "绕过清醒本人属越权" }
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
        { label: "连是否在院都不能确认", tier: "best", roast: "连住没住院都要保密" },
        { label: "让他直接找本人问", tier: "ok", roast: "别顺嘴说人挺平安" },
        { label: "随手拍张化验单发过去", tier: "bad", roast: "发单据实锤侵犯隐私" }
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
        { label: "封存原稿绝不改字", tier: "best", roast: "规范补记绝不动原稿" },
        { label: "先报医务科走流程", tier: "ok", roast: "先封存原件最稳妥" },
        { label: "偷偷把记录时间往前改一点", tier: "bad", roast: "伪造病历直接担全责" }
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
        { label: "签字留痕并寻求替代方案", tier: "best", roast: "尊意同时尽全力护命" },
        { label: "再劝一遍讲清风险", tier: "ok", roast: "一定写清本人拒签" },
        { label: "趁他睡着偷偷输点血", tier: "bad", roast: "违背清醒拒权惹官司" }
      ]
    },
    {
      id: "px_teen",
      kind: "伦理法规",
      tier: 2,
      tag: "17岁查早孕",
      sub: "父门外催问结果",
      patientStyle: "normal",
      note: "兼顾未成年人隐私保护、监护权沟通，若涉性侵风险需依法履行强制报告义务。",
      opts: [
        { label: "保护隐私并评估监护与报告", tier: "best", roast: "兼顾隐私与强制报告边界" },
        { label: "先单独问清有无侵害风险", tier: "ok", roast: "别当走廊喊出结果" },
        { label: "推开门朝走廊喊出来", tier: "bad", roast: "未成年隐私也被泄光" }
      ]
    },
    {
      id: "px_nosign",
      kind: "伦理法规",
      tier: 3,
      tag: "濒危无家属",
      sub: "心跳呼吸骤停、联系不上亲属",
      patientStyle: "boss",
      opts: [
        { label: "报院领导审批立即抢救", tier: "best", roast: "生命优先！报批抢救" },
        { label: "同步联系警方与保卫", tier: "ok", roast: "报警同时先报院领导" },
        { label: "等家属到场签字再按", tier: "bad", roast: "干等四分钟错过救命" }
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
        { label: "先判断急诊轻重缓急", tier: "best", roast: "急症先冲，轻症交代" },
        { label: "喊同事帮忙顶一下", tier: "ok", roast: "记得交代清患者情况" },
        { label: "静音关机把饭吃完再说", tier: "bad", roast: "全院广播疯狂找你！" }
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
        { label: "闭嘴轻敲电子木鱼", tier: "best", roast: "保住玄学！120 绕道" },
        { label: "默默低头补会儿病历", tier: "ok", roast: "低调发育才是王道" },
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
        { label: "拿检查结果一条条解释", tier: "best", roast: "数据说话家属秒安心" },
        { label: "先共情安抚情绪", tier: "ok", roast: "安抚完还要讲清依据" },
        { label: "回一句那你行你来看啊", tier: "bad", roast: "一句怼出三页投诉单" }
      ]
    },
    {
      id: "px_vip",
      kind: "医院生态",
      tier: 1,
      tag: "熟人想插队",
      sub: "后排三十双眸",
      patientStyle: "normal",
      opts: [
        { label: "按分诊规则正常排队", tier: "best", roast: "危重优先，公平最稳" },
        { label: "请主任出面协调沟通", tier: "ok", roast: "别私下放行破规矩" },
        { label: "悄悄放他插队先看", tier: "bad", roast: "后排举机直播上热搜" }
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
        { label: "直接换台机器打并报修", tier: "best", roast: "不跟老古董斗气最快" },
        { label: "轻轻拍两下侧板", tier: "ok", roast: "别太用力小心拍散架" },
        { label: "上脚飞踹两下出出气", tier: "bad", roast: "踢坏公物赔掉半月薪" }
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
        { label: "接诊稳住再交班", tier: "best", roast: "科里最靠谱的队友！" },
        { label: "先电话摇上级一起来评估", tier: "ok", roast: "同步接手稳住生命征" },
        { label: "装没看见甩给接班兄弟", tier: "bad", roast: "接班兄弟当场绝交！" }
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
        { label: "复述确认并马上去处置", tier: "best", roast: "回读记录+立刻抢救！" },
        { label: "先请护士再核对一遍", tier: "ok", roast: "务必本人回读别漏接" },
        { label: "嗯嗯两声继续补觉", tier: "bad", roast: "漏接危急值直接严惩" }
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
        { label: "嚼服双抗启动胸痛通道", tier: "best", roast: "阿司匹林启动绿色通道！" },
        { label: "先含硝酸甘油观察", tier: "ok", roast: "要排查右室梗死与低血压" },
        { label: "当胃炎先开达喜回家", tier: "bad", roast: "急性心梗漏诊要命啊！" }
      ]
    },
    {
      id: "px_pe",
      kind: "急诊红线",
      tier: 2,
      tag: "术后突憋气",
      sub: "D-二聚体飙高",
      patientStyle: "urgent",
      note: "术后突发呼吸困难伴高 D-二聚体需优先排查肺栓塞（CTPA）。",
      opts: [
        { label: "急查CTPA", tier: "best", roast: "精准排查肺栓塞救大命！" },
        { label: "吸氧查血气", tier: "ok", roast: "氧合稳住别漏掉抗凝排查" },
        { label: "先挂头孢液", tier: "bad", roast: "肺栓塞当肺炎太危险！" }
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
        { label: "移至通风处高流量吸氧", tier: "best", roast: "先脱离环境并准备高压氧！" },
        { label: "先开窗并呼叫急救车", tier: "ok", roast: "记得自身防护别一起晕倒" },
        { label: "低流量吸氧观察", tier: "bad", roast: "一氧化碳中毒需高流量氧！" }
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
        { label: "侧卧防误吸并准备止抽药", tier: "best", roast: "保持侧卧并尽快推药止抽！" },
        { label: "解开衣领保持通气", tier: "ok", roast: "尽快给药止抽护脑" },
        { label: "撬开牙关往嘴里塞毛巾", tier: "bad", roast: "撬断牙齿呛入气道更惨！" }
      ]
    },
    {
      id: "px_dka",
      kind: "急诊红线",
      tier: 2,
      tag: "烂苹果味呼吸",
      sub: "血糖 26，pH 7.1",
      patientStyle: "iv",
      note: "DKA 首要补液并核查血钾，血钾≥3.3mmol/L 才启动小剂量胰岛素。",
      opts: [
        { label: "补液并按钾用小剂量胰岛素", tier: "best", roast: "盯紧血钾同步稳纠酮症！" },
        { label: "先快速补液并急查血钾", tier: "ok", roast: "稳妥！低钾先补再上胰岛" },
        { label: "直接静脉推注碳酸氢钠", tier: "bad", roast: "轻中度纠酸过猛反伤脑！" }
      ]
    },
    {
      id: "px_burn",
      kind: "急诊红线",
      tier: 1,
      tag: "刚被沸水烫伤",
      sub: "前臂大片红肿发烫",
      patientStyle: "normal",
      note: "遵循冲脱泡盖送：流动凉水冲 15–20 分钟，忌冰敷与早期涂药膏/牙膏。",
      opts: [
        { label: "流动冷水冲洗20分钟", tier: "best", roast: "冲脱泡盖送五步满分！" },
        { label: "脱离热源后温凉水轻淋", tier: "ok", roast: "对！再冲满时间别涂药膏" },
        { label: "抹牙膏或酱油先盖住", tier: "bad", roast: "土偏方加重感染难清创！" }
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
        { label: "避开 NSAIDs 保护胃黏膜", tier: "best", roast: "防上消化道大出血满分！" },
        { label: "加胃药再谨慎评估", tier: "ok", roast: "优先换对乙酰或外用药" },
        { label: "常规直接上布洛芬", tier: "bad", roast: "溃疡碰强NSAIDs当场穿孔！" }
      ]
    },
    {
      id: "px_dig",
      kind: "用药避坑",
      tier: 2,
      tag: "黄绿视伴恶心",
      sub: "近期长期服用地高辛",
      patientStyle: "iv",
      note: "黄绿视伴恶心高度怀疑洋地黄中毒，需立即停药并复查心电图、血钾及血药浓度。",
      opts: [
        { label: "停药并查血钾与血药浓度", tier: "best", roast: "精准抓出洋地黄中毒！" },
        { label: "先停药并尽快查心电图", tier: "ok", roast: "同步急查血钾与血药浓度" },
        { label: "加量强心稳住当前心率", tier: "bad", roast: "中毒再加量直接室颤！" }
      ]
    },
    {
      id: "px_kiv",
      kind: "用药避坑",
      tier: 2,
      tag: "护士催加快补钾",
      sub: "患者喊静脉剧痛",
      patientStyle: "iv",
      opts: [
        { label: "严控浓度慢速静脉滴注", tier: "best", roast: "宁慢勿快防高钾停跳！" },
        { label: "评估轻症改口服补钾", tier: "ok", roast: "轻度首选口服更安全" },
        { label: "直接静推氯化钾溶液", tier: "bad", roast: "静推氯化钾绝对红线！" }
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
      tag: "肌痛、深茶色尿",
      sub: "近期新启动他汀类药物",
      patientStyle: "normal",
      note: "新服他汀后肌痛伴茶色尿警惕横纹肌溶解，须立刻停药并急查 CK 与肾功能。",
      opts: [
        { label: "停药急查肌酸激酶", tier: "best", roast: "横纹肌溶解及时刹车！" },
        { label: "先停药并尽快急诊化验复查", tier: "ok", roast: "很稳，记得同时多水化" },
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
        { label: "耐心科普拒滥用抗菌药", tier: "best", roast: "守住抗菌药管理底线！" },
        { label: "嘱咐随访再评估", tier: "ok", roast: "交代红旗指征并坚持原则" },
        { label: "图省事顺手开支头孢挂上", tier: "bad", roast: "无指征乱用属违规处方！" }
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
        { label: "找私密空间分步沟通", tier: "best", roast: "人文关怀与知情兼顾！" },
        { label: "先私下问问患者和家属意愿", tier: "ok", roast: "尊重本人意愿避免隐瞒" },
        { label: "诊室门口当众说", tier: "bad", roast: "当众打击隐私全毁！" }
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
        { label: "先看患者再查机器", tier: "best", roast: "床旁评估防电极脱落漏诊！" },
        { label: "先按静音再赶紧过去摸脉", tier: "ok", roast: "必须立刻触诊颈动脉看人" },
        { label: "嫌太吵直接拔掉电源", tier: "bad", roast: "拔电源万一真停跳完了！" }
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
        { label: "弹起核实赶去床旁", tier: "best", roast: "白衣战神的肌肉记忆！" },
        { label: "先拿电话确认一下生命体征", tier: "ok", roast: "急症信号务必立刻起身" },
        { label: "蒙头假装睡着等白班来接", tier: "bad", roast: "夜班失联科里全网通缉！" }
      ]
    },
    /* ---------- V2.7 新增 tier: 1（12 张，合计 30 张） ---------- */
    {
      id: "px_nosebleed",
      kind: "急诊红线",
      tier: 1,
      tag: "流鼻血仰天望",
      sub: "血顺咽喉往下呛",
      patientStyle: "normal",
      opts: [
        { label: "低头前倾捏住鼻翼", tier: "best", roast: "捏紧软骨10分钟最稳！" },
        { label: "先拿干净纸团塞鼻孔轻压", tier: "ok", roast: "不如直接前倾捏翼靠谱" },
        { label: "仰起头把双手举高", tier: "bad", roast: "仰头容易呛血误吸啊！" }
      ]
    },
    {
      id: "px_sprain",
      kind: "急诊红线",
      tier: 1,
      tag: "刚崴脚肿馒头",
      sub: "脚踝发热青紫",
      patientStyle: "normal",
      opts: [
        { label: "先制动冷敷并抬高", tier: "best", roast: "急性期PRICE原则满分！" },
        { label: "先去拍片排查有没有骨折", tier: "ok", roast: "拍片前也得先冰敷制动" },
        { label: "趁热揉开擦点药酒", tier: "bad", roast: "越揉越肿出血翻倍！" }
      ]
    },
    {
      id: "px_choke_heim",
      kind: "急诊红线",
      tier: 1,
      tag: "卡肉憋得发紫",
      sub: "双手掐颈说不出",
      patientStyle: "urgent",
      opts: [
        { label: "立即海姆立克冲击", tier: "best", roast: "腹部冲击一举喷出异物！" },
        { label: "先拍背并鼓励用力咳出来", tier: "ok", roast: "完全梗阻咳不出需冲击" },
        { label: "赶紧猛灌一大杯水", tier: "bad", roast: "灌水把气道堵得更死！" }
      ]
    },
    {
      id: "px_insect",
      kind: "医院生态",
      tier: 1,
      tag: "飞虫钻进耳道",
      sub: "鼓膜完整，虫乱撞",
      patientStyle: "normal",
      note: "必须先确认鼓膜完整且无穿孔史，才可滴植物油/照光引出，切忌盲目掏挖。",
      opts: [
        { label: "确认完整再滴油", tier: "best", roast: "先稳虫再就医取出鼓膜安！" },
        { label: "安抚后转耳科", tier: "ok", roast: "注意别让患者自己乱掏" },
        { label: "拿挖耳勺猛捅", tier: "bad", roast: "越捅越深当场戳破鼓膜！" }
      ]
    },
    {
      id: "px_tooth_knock",
      kind: "急诊红线",
      tier: 1,
      tag: "娃撞掉恒牙",
      sub: "牙根完整沾点灰",
      patientStyle: "normal",
      opts: [
        { label: "捏牙冠泡牛奶急诊再植", tier: "best", roast: "捏牙冠泡牛奶保住恒牙！" },
        { label: "湿纱布包好赶紧送医", tier: "ok", roast: "生理盐水或牛奶更保活" },
        { label: "刷干净牙根再拿纸巾晾干", tier: "bad", roast: "刷死牙周膜彻底种不回！" }
      ]
    },
    {
      id: "px_sunscreen_rash",
      kind: "用药避坑",
      tier: 1,
      tag: "涂药晒出水泡",
      sub: "酮洛芬光敏反应",
      patientStyle: "normal",
      opts: [
        { label: "停药避光并冷敷", tier: "best", roast: "识破外用药光敏皮炎！" },
        { label: "擦点炉甘石洗剂再观察", tier: "ok", roast: "先停掉光敏药再处理" },
        { label: "多厚涂两层再去晒太阳", tier: "bad", roast: "光敏叠加水泡直接炸裂！" }
      ]
    },
    {
      id: "px_iron_tea",
      kind: "用药避坑",
      tier: 1,
      tag: "补铁总没效果",
      sub: "天天浓茶送铁片",
      patientStyle: "normal",
      opts: [
        { label: "和浓茶错开并配维C", tier: "best", roast: "鞣酸挡铁，维C促吸收！" },
        { label: "先复查血常规看看指标", tier: "ok", roast: "别忘问饮食服药习惯" },
        { label: "铁片剂量翻倍继续泡茶喝", tier: "bad", roast: "伤胃又依然吸收不了！" }
      ]
    },
    {
      id: "px_milk_med",
      kind: "用药避坑",
      tier: 1,
      tag: "甲减越补越困",
      sub: "牛奶钙片送优甲乐",
      patientStyle: "normal",
      opts: [
        { label: "空腹温水隔1h", tier: "best", roast: "避开钙铁奶吸收才达标！" },
        { label: "改随早餐吞服", tier: "ok", roast: "食物会明显降低药效" },
        { label: "加量拿牛奶送", tier: "bad", roast: "越吃越乱甲状腺炸锅！" }
      ]
    },
    {
      id: "px_printer_ink",
      kind: "医院生态",
      tier: 1,
      tag: "记录笔没墨水",
      sub: "抢救刚需开医嘱",
      patientStyle: "normal",
      opts: [
        { label: "顺手借笔先记下关键医嘱", tier: "best", roast: "抢救记录绝不耽误一秒！" },
        { label: "手机先拍留档", tier: "ok", roast: "及时补录纸质正规病历" },
        { label: "停下抢救先翻遍抽屉找笔", tier: "bad", roast: "抢救现场找笔真要命！" }
      ]
    },
    {
      id: "px_shift_coffee",
      kind: "医院生态",
      tier: 1,
      tag: "夜班连灌三杯",
      sub: "手抖心慌还发困",
      patientStyle: "normal",
      opts: [
        { label: "赶紧补水控量稳心率", tier: "best", roast: "医生也是人，别硬扛！" },
        { label: "换温水歇十分钟", tier: "ok", roast: "注意心悸别超量咖啡因" },
        { label: "再连灌两罐红牛硬顶到下班", tier: "bad", roast: "心率飙到150先躺急诊！" }
      ]
    },
    {
      id: "px_wrong_bed",
      kind: "医院生态",
      tier: 1,
      tag: "串床位输液",
      sub: "3床临时躺5床",
      patientStyle: "iv",
      opts: [
        { label: "重新双核对姓名与腕带", tier: "best", roast: "查对制度铁律防张冠李戴！" },
        { label: "喊责任护士过来确认", tier: "ok", roast: "务必本人双核对再操作" },
        { label: "凭床号印象直接就扎", tier: "bad", roast: "输错药当场重大差错！" }
      ]
    },
    {
      id: "px_mask_nose",
      kind: "医院生态",
      tier: 1,
      tag: "露鼻狂咳嗽",
      sub: "诊室人满坐一排",
      patientStyle: "normal",
      opts: [
        { label: "递个新口罩教他盖严鼻口", tier: "best", roast: "温柔提醒护己也护他人！" },
        { label: "默默往后退半步", tier: "ok", roast: "不如帮患者盖好口鼻" },
        { label: "摘下口罩对着一起咳", tier: "bad", roast: "互相飞沫交流太离谱！" }
      ]
    },
    /* ---------- V2.7 新增 tier: 2（12 张，合计 40 张） ---------- */
    {
      id: "px_gi_bleed",
      kind: "急诊红线",
      tier: 2,
      tag: "呕血伴低血压",
      sub: "BP 85/55、柏油黑便出冷汗",
      patientStyle: "iv",
      opts: [
        { label: "开通双静脉通路补液备血", tier: "best", roast: "先稳循环再谈内镜止血！" },
        { label: "急查血常规并交叉配血", tier: "ok", roast: "同步开通两条大静脉" },
        { label: "直接推去做急诊胃镜", tier: "bad", roast: "休克未稳做镜当场倒！" }
      ]
    },
    {
      id: "px_asthma_silent",
      kind: "急诊红线",
      tier: 2,
      tag: "哮喘突现“沉默肺”",
      sub: "哮鸣音突然消失却发绀",
      patientStyle: "urgent",
      opts: [
        { label: "准备插管、抢救通气", tier: "best", roast: "没喘声不是好了是堵死！" },
        { label: "高频雾化加用激素", tier: "ok", roast: "极重危象需即备气道" },
        { label: "以为好转准其离院", tier: "bad", roast: "把沉默肺当好转要命！" }
      ]
    },
    {
      id: "px_ectopic",
      kind: "急诊红线",
      tier: 2,
      tag: "停经腹痛伴晕厥",
      sub: "面色苍白、BP 80/50",
      patientStyle: "urgent",
      note: "育龄期停经伴休克高度怀疑异位妊娠破裂，严禁单纯止痛观察，应抗休克并急查超声配血。",
      opts: [
        { label: "急查超声、配血抗休克", tier: "best", roast: "抓出宫外孕破裂大出血！" },
        { label: "急查床旁超声与配血", tier: "ok", roast: "动作稳！同步快速抗休克" },
        { label: "先按急性胃炎输液", tier: "bad", roast: "漏诊异位妊娠直接危命！" }
      ]
    },
    {
      id: "px_test_torsion",
      kind: "急诊红线",
      tier: 2,
      tag: "少年单侧蛋剧痛",
      sub: "突发起病伴恶心",
      patientStyle: "urgent",
      opts: [
        { label: "彩超抢6小时", tier: "best", roast: "睾丸扭转黄金保蛋窗口！" },
        { label: "冷敷先留观", tier: "ok", roast: "别拖，必须急查血流" },
        { label: "先输三天消炎", tier: "bad", roast: "坏死切除悔恨终生啊！" }
      ]
    },
    {
      id: "px_epiglot",
      kind: "急诊红线",
      tier: 2,
      tag: "咽痛流涎伴喉鸣",
      sub: "高度警惕急性会厌炎",
      patientStyle: "urgent",
      opts: [
        { label: "保护气道，严禁用压舌板", tier: "best", roast: "刺激痉挛瞬间窒息封喉！" },
        { label: "吸氧并静滴大剂量激素", tier: "ok", roast: "同步备好气管切开包" },
        { label: "拿压舌板压住看清咽喉", tier: "bad", roast: "诱发喉痉挛当场没气！" }
      ]
    },
    {
      id: "px_glaucoma",
      kind: "急诊红线",
      tier: 2,
      tag: "眼胀头痛伴剧吐",
      sub: "角膜雾状混浊、瞳孔散大",
      patientStyle: "normal",
      opts: [
        { label: "急诊降眼压、缩瞳会诊", tier: "best", roast: "急闭青光眼别当偏头痛！" },
        { label: "先止吐并查头颅 CT", tier: "ok", roast: "摸眼压硬如石头快转眼" },
        { label: "滴阿托品散瞳再检查", tier: "bad", roast: "散瞳封死房角直接失明！" }
      ]
    },
    {
      id: "px_snake",
      kind: "急诊红线",
      tier: 2,
      tag: "郊游被毒蛇咬",
      sub: "小腿红肿两牙印",
      patientStyle: "urgent",
      opts: [
        { label: "制动送医打抗毒血清", tier: "best", roast: "少动慢流赶快打血清！" },
        { label: "先冲洗伤口并摘掉手环", tier: "ok", roast: "记清蛇貌别乱切乱捆" },
        { label: "近心端死捆扎", tier: "bad", roast: "过紧捆扎易致肢体坏死" }
      ]
    },
    {
      id: "px_fluoroq",
      kind: "用药避坑",
      tier: 2,
      tag: "跑友跟腱隐痛",
      sub: "求开左氧氟沙星",
      patientStyle: "normal",
      opts: [
        { label: "换其他抗菌药保护肌腱", tier: "best", roast: "喹诺酮伤肌腱黑框警告！" },
        { label: "嘱他先停跑观察几天", tier: "ok", roast: "能不用喹诺酮尽量换" },
        { label: "照常开沙星", tier: "bad", roast: "黑框警告易诱发跟腱断！" }
      ]
    },
    {
      id: "px_acei_k",
      kind: "用药避坑",
      tier: 2,
      tag: "普利类联用螺内酯",
      sub: "一天少尿、双腿发软无力",
      patientStyle: "iv",
      note: "双重保钾联用伴少尿肌无力高度警惕高钾血症，须停药并急查肾功与血钾。",
      opts: [
        { label: "停药急查血钾与肾功能", tier: "best", roast: "拦住双重保钾高钾风暴！" },
        { label: "先停药并做心电监护", tier: "ok", roast: "同步急查肾功与血钾" },
        { label: "叮嘱多喝水明日复查", tier: "bad", roast: "少尿肌无力拖不得高钾！" }
      ]
    },
    {
      id: "px_nitro_ed",
      kind: "用药避坑",
      tier: 2,
      tag: "服西地那非胸闷",
      sub: "24小时内刚吃过",
      patientStyle: "urgent",
      opts: [
        { label: "禁用硝酸甘油先评估", tier: "best", roast: "联用导致致命顽固低血压！" },
        { label: "吸氧同时急查心电图", tier: "ok", roast: "务必先问清PDE5抑制剂" },
        { label: "舌下先连含三片硝酸甘油", tier: "bad", roast: "血压瞬间跌穿救都难救！" }
      ]
    },
    {
      id: "px_blood_reaction",
      kind: "用药避坑",
      tier: 2,
      tag: "输血中寒战高热",
      sub: "腰背剧痛、尿色明显变深",
      patientStyle: "iv",
      note: "疑似急性溶血性输血反应必须第一时间停输、换通路并保留血袋核查。",
      opts: [
        { label: "停输换管、留血袋核查", tier: "best", roast: "急停换管护肾查溶血！" },
        { label: "立即停输测生命体征", tier: "ok", roast: "对了！别忘了保血袋复核" },
        { label: "先加激素继续慢输完", tier: "bad", roast: "急性溶血继续输极高危！" }
      ]
    },
    {
      id: "px_consent_lang",
      kind: "伦理法规",
      tier: 2,
      tag: "语言不通拟手术",
      sub: "只懂外语瞪大眼",
      patientStyle: "recorder",
      opts: [
        { label: "安排专业翻译确保真正知情", tier: "best", roast: "真正理解才是有效同意！" },
        { label: "画简图慢慢比划", tier: "ok", roast: "重大手术必须专业翻译" },
        { label: "直接抓着手按个红手印", tier: "bad", roast: "无效知情法律大雷区！" }
      ]
    },
    /* ---------- V2.7 新增 tier: 3（22 张，合计 24 张） ---------- */
    {
      id: "px_rv_mi",
      kind: "急诊红线",
      tier: 3,
      tag: "下壁心梗伴低血压",
      sub: "颈静脉怒张、双肺听诊尚清",
      patientStyle: "boss",
      opts: [
        { label: "禁用硝酸甘油、适量补液", tier: "best", roast: "右室梗死靠前负荷撑压！" },
        { label: "急查右胸 V4R 导联", tier: "ok", roast: "确诊后坚决避开硝酸酯" },
        { label: "含硝酸甘油扩管降压", tier: "bad", roast: "右室梗死用甘油秒休克！" }
      ]
    },
    {
      id: "px_aortic_dis",
      kind: "急诊红线",
      tier: 3,
      tag: "撕裂样背痛伴压差",
      sub: "左臂 180、右臂 138",
      patientStyle: "boss",
      opts: [
        { label: "控心率降压并急查 CTA", tier: "best", roast: "先β阻滞降剪切防撕爆！" },
        { label: "严密监护先镇痛稳住", tier: "ok", roast: "绝对别急着给抗凝溶栓" },
        { label: "当心梗启动静脉溶栓", tier: "bad", roast: "主动脉夹层溶栓当场亡！" }
      ]
    },
    {
      id: "px_tamponade",
      kind: "急诊红线",
      tier: 3,
      tag: "Beck 三联征伴休克",
      sub: "心音遥远、颈静脉怒张",
      patientStyle: "boss",
      opts: [
        { label: "急诊心包穿刺减压", tier: "best", roast: "抽出一管血血压秒回弹！" },
        { label: "先适量扩容并急召心外", tier: "ok", roast: "过渡期间别用降压利尿" },
        { label: "猛推利尿剂想卸前负荷", tier: "bad", roast: "压塞心室充不起直接停！" }
      ]
    },
    {
      id: "px_copd_o2",
      kind: "急诊红线",
      tier: 3,
      tag: "慢阻肺嗜睡发绀",
      sub: "SpO2 84% PCO2高",
      patientStyle: "iv",
      opts: [
        { label: "控氧88%-92%", tier: "best", roast: "稳住氧合又防CO2潴留！" },
        { label: "急血气评无创机", tier: "ok", roast: "同步严控吸入氧浓度" },
        { label: "高流量纯氧猛灌", tier: "bad", roast: "高氧抑呼吸直接CO2昏迷" }
      ]
    },
    {
      id: "px_tbi_hern",
      kind: "急诊红线",
      tier: 3,
      tag: "脑外伤后瞳孔不等",
      sub: "左侧瞳孔散大、对光消失",
      patientStyle: "boss",
      opts: [
        { label: "保气道、脱水降颅压急会诊", tier: "best", roast: "小脑幕切迹疝分秒抢命！" },
        { label: "床头抬高并复查头颅 CT", tier: "ok", roast: "马上启动降颅压与神外" },
        { label: "腰穿测脑脊液压力", tier: "bad", roast: "高压腰穿直接诱发脑疝！" }
      ]
    },
    {
      id: "px_tca_od",
      kind: "急诊红线",
      tier: 3,
      tag: "三环抗抑郁过量",
      sub: "QRS宽达140ms",
      patientStyle: "urgent",
      opts: [
        { label: "静推碳酸氢碱化", tier: "best", roast: "窄QRS护心稳钠通道神招！" },
        { label: "监护并评活性炭", tier: "ok", roast: "QRS增宽首选碳酸氢钠" },
        { label: "常规推胺碘酮", tier: "bad", roast: "叠延长QT引发致命室速！" }
      ]
    },
    {
      id: "px_met_hb",
      kind: "急诊红线",
      tier: 3,
      tag: "酱油色血、口唇发紫",
      sub: "误服工业亚硝酸盐",
      patientStyle: "urgent",
      opts: [
        { label: "给氧并予亚甲蓝解毒", tier: "best", roast: "高铁血红蛋白精准解毒！" },
        { label: "急查血气分析判高铁比例", tier: "ok", roast: "吸氧难升饱和度快备蓝" },
        { label: "当普通贫血先输血", tier: "bad", roast: "耽误解毒缺氧继续加重！" }
      ]
    },
    {
      id: "px_organophos",
      kind: "急诊红线",
      tier: 3,
      tag: "有机磷针尖瞳孔",
      sub: "蒜味大汗满嘴沫",
      patientStyle: "urgent",
      note: "先脱衣去污并保证气道通畅，联合阿托品与解磷定达阿托品化。",
      opts: [
        { label: "阿托品联用解磷定", tier: "best", roast: "去污护气道双药联攻！" },
        { label: "吸痰保通气并先建静脉通路", tier: "ok", roast: "气道支持稳，快上特效药" },
        { label: "单用镇静药压抽搐", tier: "bad", roast: "呼吸肌麻痹雪上加霜！" }
      ]
    },
    {
      id: "px_malignant_h",
      kind: "急诊红线",
      tier: 3,
      tag: "全麻中体温骤升 42℃",
      sub: "咬肌强直、呼气末 CO2 飙升",
      patientStyle: "boss",
      opts: [
        { label: "停触发药并上丹曲林", tier: "best", roast: "恶性高热唯一特效神药！" },
        { label: "冰水降温并高通气", tier: "ok", roast: "必须即刻停药并上特效" },
        { label: "先打退烧针等麻药醒", tier: "bad", roast: "恶性高热死亡率极高啊！" }
      ]
    },
    {
      id: "px_thyroid_st",
      kind: "急诊红线",
      tier: 3,
      tag: "甲亢危象、HR 160",
      sub: "高热谵妄、伴剧烈呕吐腹泻",
      patientStyle: "urgent",
      note: "必须先用硫脲类（首选 PTU）阻断合成，间隔约 1 小时后再给碘剂，并配合 β 阻滞/激素。",
      opts: [
        { label: "先用 PTU，隔 1h 再给碘剂", tier: "best", roast: "严格先抑制合成再上碘剂！" },
        { label: "先降温补液稳住生命体征", tier: "ok", roast: "基础稳住，别忘PTU优先" },
        { label: "单用阿司匹林退高烧", tier: "bad", roast: "置换游离激素火上浇油！" }
      ]
    },
    {
      id: "px_neurolept",
      kind: "急诊红线",
      tier: 3,
      tag: "铅管强直高热",
      sub: "抗精神药刚加量",
      patientStyle: "urgent",
      opts: [
        { label: "停药补液防肌溶", tier: "best", roast: "抓出NMS防肾衰是核心！" },
        { label: "查CK电解质降温", tier: "ok", roast: "第一时间必须停用罪药" },
        { label: "再加倍压住躁狂", tier: "bad", roast: "恶性综合征直接推危重！" }
      ]
    },
    {
      id: "px_hyponat_corr",
      kind: "用药避坑",
      tier: 3,
      tag: "慢性低钠仅 108",
      sub: "嗜睡伴阵发抽搐",
      patientStyle: "iv",
      opts: [
        { label: "限速补钠防渗透脱髓鞘", tier: "best", roast: "24h不超6-8防脑桥崩！" },
        { label: "小量高渗盐并频复查", tier: "ok", roast: "严控速率每2h盯血钠" },
        { label: "快速补回血钠至 140", tier: "bad", roast: "渗透脱髓鞘永久瘫痪！" }
      ]
    },
    {
      id: "px_dka_k_low",
      kind: "用药避坑",
      tier: 3,
      tag: "DKA 初查血钾 2.8",
      sub: "血糖 28，重度酸中毒",
      patientStyle: "iv",
      opts: [
        { label: "先补钾达标再用胰岛素", tier: "best", roast: "低钾推胰岛素直接停跳！" },
        { label: "补液同时盯紧心电图", tier: "ok", roast: "钾≥3.3才启动胰岛素" },
        { label: "立刻大剂量静推胰岛素", tier: "bad", roast: "钾骤降诱发致命室颤！" }
      ]
    },
    {
      id: "px_serotonin",
      kind: "用药避坑",
      tier: 3,
      tag: "阵挛高热瞳孔大",
      sub: "SSRI联用曲马多",
      patientStyle: "urgent",
      opts: [
        { label: "停药镇静控体温", tier: "best", roast: "认出5-羟色胺综合征！" },
        { label: "补液监护并急查肌酸激酶", tier: "ok", roast: "苯二氮卓镇静优于退烧" },
        { label: "再加一支哌替啶止痛", tier: "bad", roast: "血清素叠爆直接抽不停！" }
      ]
    },
    {
      id: "px_beta_cccb",
      kind: "用药避坑",
      tier: 3,
      tag: "β 阻滞剂过量",
      sub: "HR 32、BP 60/30",
      patientStyle: "urgent",
      note: "严重 β 阻滞剂过量可予胰高血糖素及高剂量胰岛素/葡萄糖疗法，并备起搏。",
      opts: [
        { label: "胰高糖素或高剂量胰岛素", tier: "best", roast: "绕过β受体精准强心救命！" },
        { label: "补液并备好临时起搏", tier: "ok", roast: "尽快配合胰高糖素与胰岛素" },
        { label: "只挂普通补液观望心率", tier: "bad", roast: "错过关键解毒心率掉穿！" }
      ]
    },
    {
      id: "px_warfarin_vitk",
      kind: "用药避坑",
      tier: 3,
      tag: "华法林相关脑出血",
      sub: "INR 7.2，突发偏瘫昏迷",
      patientStyle: "boss",
      opts: [
        { label: "急用 4F-PCC 配维 K 逆转", tier: "best", roast: "即刻逆转凝血救命防扩！" },
        { label: "先停药并急请神外会诊", tier: "ok", roast: "PCC比单等维K快数小时" },
        { label: "口服维 K 等明早再复查", tier: "bad", roast: "干等12小时血肿爆满颅！" }
      ]
    },
    {
      id: "px_anaph_biphasic",
      kind: "急诊红线",
      tier: 3,
      tag: "顽固性过敏性休克",
      sub: "首针 10 分钟后仍低血压",
      patientStyle: "urgent",
      opts: [
        { label: "重复肾上腺素并考虑静滴", tier: "best", roast: "二针+小剂量静滴稳血压！" },
        { label: "保气道同时继续加量补液", tier: "ok", roast: "别忘继续肾上腺素核心" },
        { label: "改口服激素回家", tier: "bad", roast: "双相发作半夜致命啊！" }
      ]
    },
    {
      id: "px_sepsis_lac",
      kind: "急诊红线",
      tier: 3,
      tag: "血压尚可但乳酸 5.2",
      sub: "高龄高热、意识淡漠",
      patientStyle: "boss",
      opts: [
        { label: "按隐匿性休克立即抢救", tier: "best", roast: "别被假正常血压骗了！" },
        { label: "复测乳酸并先留取血培养", tier: "ok", roast: "尽快上广谱抗感染液体" },
        { label: "血压正常就让回家休息", tier: "bad", roast: "隐匿脓毒症夜里骤崩！" }
      ]
    },
    {
      id: "px_mass_casualty",
      kind: "医院生态",
      tier: 3,
      tag: "6 名伤员同时涌入",
      sub: "大声呼痛的反而多是轻伤",
      patientStyle: "urgent",
      opts: [
        { label: "检伤分类，先救沉默危重", tier: "best", roast: "检伤分类救命效率最大！" },
        { label: "呼叫主任与兄弟科支援", tier: "ok", roast: "喊得响说明气道还通畅" },
        { label: "谁喊得最凶先处理谁", tier: "bad", roast: "漏掉不吭声休克伤员！" }
      ]
    },
    {
      id: "px_dementia_dnr",
      kind: "伦理法规",
      tier: 3,
      tag: "心跳骤停、家属争执",
      sub: "生前预嘱文书存在争议",
      patientStyle: "recorder",
      opts: [
        { label: "核查文书期间先持续抢救", tier: "best", roast: "无确切有效拒抢先抢救！" },
        { label: "同步沟通留痕并上报医院", tier: "ok", roast: "先别因争吵停下手上按压" },
        { label: "听门外嗓门最大的家属", tier: "bad", roast: "随意决策涉严重法律险！" }
      ]
    },
    {
      id: "px_needle_stick",
      kind: "医院生态",
      tier: 3,
      tag: "拔针刺伤，疑暴露 HIV",
      sub: "手套破裂渗出鲜血",
      patientStyle: "iv",
      opts: [
        { label: "轻挤冲洗上报、评估 PEP", tier: "best", roast: "黄金2小时阻断越早越稳！" },
        { label: "急查双方传染病四项", tier: "ok", roast: "先近心向远心轻挤冲洗" },
        { label: "贴创可贴继续熬到下班", tier: "bad", roast: "错过最佳阻断后悔莫及！" }
      ]
    },
    {
      id: "px_subdural_old",
      kind: "急诊红线",
      tier: 3,
      tag: "老人日渐淡漠、走路偏歪",
      sub: "一月前曾轻微磕碰到头",
      patientStyle: "boss",
      opts: [
        { label: "急查头 CT 排硬膜下血肿", tier: "best", roast: "慢性硬膜下血肿经典陷阱！" },
        { label: "查血糖血钠排查代谢原因", tier: "ok", roast: "有外伤史务必扫头CT" },
        { label: "当老年痴呆让其回家多睡", tier: "bad", roast: "颅压渐增延误钻孔引流！" }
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
      desc: "1档基础题 · 失误无加伤 · 次优不扣心态 · 赏金 ¥14"
    },
    2: {
      star: 2,
      label: "★2 进阶",
      short: "★2",
      tierPool: "mix",
      missExtraDmg: 4,
      okDmg: 0,
      rewardCoins: 24,
      desc: "混合临床题 · 失误额外 -4 · 次优不扣心态 · 赏金 ¥24"
    },
    3: {
      star: 3,
      label: "★3 高危",
      short: "★3",
      tierPool: 3,
      missExtraDmg: 8,
      okDmg: 6,
      rewardCoins: 38,
      desc: "3档高危题 · 失误额外 -8 · 次优 -6 心态 · 赏金 ¥38"
    }
  };

  const NODE_TYPES = {
    clinic: { id: "clinic", name: "接诊", short: "接诊", desc: "治好 1 位患者至康复 100", icon: "clinic", badge: "常规" },
    emergency: { id: "emergency", name: "急诊抢救", short: "急诊", desc: "硬核临床题 · 赏金 +20 金币", icon: "urgent", badge: "硬核" },
    challenge13: { id: "challenge13", name: "星级挑战", short: "星挑", desc: "自选 ★1 / ★2 / ★3 风险与赏金", icon: "star", badge: "自选" },
    challenge23: { id: "challenge23", name: "星级挑战", short: "星挑", desc: "自选 ★1 / ★2 / ★3 风险与赏金", icon: "star", badge: "自选" },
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

  /* 阶梯定价策略树：6 / 10 / 15 / 20 / 26 / 35（定价与增益同步递增，每局即刻可感） */
  const SKILL_TREE = [
    { id: "sk_gold", name: "启动资金", cost: 6, icon: "coin", desc: "开局初始金币 +20" },
    { id: "sk_hp", name: "心理韧性", cost: 10, icon: "heart", desc: "心态上限永久 +20" },
    { id: "sk_reroll", name: "星光刷新", cost: 15, icon: "zap", desc: "每局能力强化免费刷新 +1 次" },
    { id: "sk_coffee", name: "随身冰美式", cost: 20, icon: "coffee", desc: "开局主动槽自带 1 杯冰美式" },
    { id: "sk_hint", name: "星眸锦囊", cost: 26, icon: "star", desc: "每局提示 +1 次且开局金币 +10" },
    { id: "sk_stars", name: "王牌值班证", cost: 35, icon: "shield", desc: "每局首次心态归零自动保底回 25 心态 +1 层护盾" }
  ];

  const BOSSES = [
    {
      id: "boss_sepsis",
      name: "复合急诊重症王",
      sub: "深夜抢救厅 · 连续康复至满分出院",
      sprite: "sepsis",
      accent: "#c93b2b",
      bgTop: "#28181b",
      bgBot: "#3d2226",
      focusKinds: ["急诊红线", "用药避坑"],
      focusWeight: 0.72
    },
    {
      id: "boss_media",
      name: "热搜投诉大风暴",
      sub: "舆情夜审厅 · 稳住心态拆解危机",
      sprite: "media",
      accent: "#6c76d9",
      bgTop: "#1a1f36",
      bgBot: "#2b2f52",
      focusKinds: ["伦理法规", "医院生态"],
      focusWeight: 0.72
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
    short: "回复 +20 心态",
    icon: "star_latte"
  };

  const HAKIMI_LINES = [
    "联合值班的哈基米递来星屑拿铁！",
    "慢慢选，按节奏来~",
    "护士打针好准，康复条一路变绿！",
    "小卖部偶尔会刷出限定特饮哦！",
    "心态偏低啦，快去喝杯冰美式歇歇！"
  ];
  const HAKIMI_MOOD_LINES = {
    idle: ["慢慢看，稳住节奏~", "点下方星标可问我锦囊！", "小卖部偶尔有限定特饮~"],
    cheer: ["连击太稳啦！继续冲！", "康复条蹭蹭往上涨！", "主任都在旁边夸你呢！"],
    lowHp: ["心态有点低，先稳住！", "快用冰美式或找茶水间！", "别慌，我帮你看着呢！"],
    shop: ["惊喜！哈基米悄悄塞给你一杯星屑拿铁！"],
    hint: ["推荐星标已经点亮啦！", "星眸锁定最优方案！"]
  };

  /* 14 个统一 UI 成就（活人感版：长短句/塑料英文/纯字符颜文字，无彩色系统 Emoji） */
  const ACHIEVEMENTS = [
    { id: "ach_director", legacy: "director_happy", icon: "boss", stars: 2, rar: "perfect", name: "主任：要不这科给你管？", desc: "通关且 0 错误（允许次优 ≤ 1）" },
    { id: "ach_carry", legacy: "vice_director", icon: "star", stars: 1, rar: "good", name: "这把算我 carry", desc: "通关且错误 ≤ 2 次" },
    { id: "ach_alive", legacy: "barely_off", icon: "drop", stars: 1, rar: "normal", name: "活着打卡就算赢 (；´д｀)", desc: "通关且错误 ≥ 3 次，桌裂了但人没事" },
    { id: "ach_read", legacy: "buck_passer", icon: "skip", stars: 2, rar: "easter", name: "已读，已转交总住院", desc: "用「甩锅总住院」丝滑收尾 Boss" },
    { id: "ach_hakimi", legacy: "best_partner", icon: "star_latte", stars: 2, rar: "partner", name: "哈基米，我的超人 (=^･ω･^=)", desc: "商店接过星屑拿铁并顺利通关" },
    { id: "ach_welcome", legacy: "license_revoked", icon: "shield", stars: 1, rar: "fail", name: "Welcome back, 规培生", desc: "首次心态归零，重开也是轮转的一环" },
    { id: "ach_flag", icon: "urgent", stars: 1, rar: "easter", name: "是谁立的 Flag？原来是我", desc: "在病房空一排时手贱点“大喊今晚闲”" },
    { id: "ach_coffee", icon: "coffee", stars: 1, rar: "normal", name: "血管里流的是美式不是血", desc: "单局炫完 ≥ 2 杯冰美式" },
    { id: "ach_combo10", icon: "zap", stars: 2, rar: "perfect", name: "Stop! Stop! 患者要好了", desc: "单局最高连击 ≥ 10" },
    { id: "ach_clutch", icon: "heart", stars: 2, rar: "perfect", name: "就差一口气，真没开挂", desc: "剩余心态 ≤ 15 极限锁血战胜 Boss" },
    { id: "ach_star3", icon: "clinic", stars: 2, rar: "good", name: "我就爱捡最难的接", desc: "单局完成 ≥ 2 次 ★3 高危挑战" },
    { id: "ach_act2", icon: "boss", stars: 3, rar: "perfect", name: "加班加出感情来了属于是", desc: "主动打通第 2 大层（2-8）" },
    { id: "ach_syn", icon: "coin", stars: 1, rar: "good", name: "懂不懂什么叫“羁绊”啊", desc: "单局任意流派凑满 2 件激活羁绊" },
    { id: "ach_law3", icon: "rec", stars: 2, rar: "easter", name: "录音笔对准我我也没在怕", desc: "单局连续稳拿 ≥ 3 道「伦理法规」题" },
    { id: "ach_fav5", icon: "star", stars: 1, rar: "good", name: "这题真能救命，先马了", desc: "累计收藏满 5 道题目" }
  ];

  const LEGACY_ENDING_MAP = {
    director_happy: "ach_director",
    vice_director: "ach_carry",
    barely_off: "ach_alive",
    buck_passer: "ach_read",
    best_partner: "ach_hakimi",
    license_revoked: "ach_welcome"
  };

  /* 保留 ENDINGS 兼容旧引用 */
  const ENDINGS = ACHIEVEMENTS.filter(a => a.legacy).map(a => ({
    id: a.legacy,
    glyph: "★",
    short: a.name.slice(0, 6),
    name: a.name,
    badge: "成就",
    rar: a.rar,
    note: a.desc,
    hint: a.desc
  }));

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
    ACHIEVEMENTS,
    LEGACY_ENDING_MAP,
    ENDINGS,
    REHAB,
    TOTAL_LAYERS: 8,
    ACT2_BOSS_BONUS: 60,
    ACT2_MISS_BONUS: 5,
    ACT2_CLEAR_STARS: 6,
    EMERG_GOLDEN_MS: 8000,
    EMERG_GOLDEN_COINS: 6,
    REFRESH_COST: 10,
    AUG_REFRESH_COST: 15
  };
})();
