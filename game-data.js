// ================================================================
// 《规培生存指南：医患沟通大冒险》关卡与文案配置文件
// 你可以通过同目录下的 editor.html 可视化修改本文件，然后导出覆盖上传到 GitHub！
// ================================================================

window.GAME_CONFIG = {
  title: "规培生存指南：医患沟通大冒险",
  creatorCredit: "联合制作：香草哈基米（B站） × 哈基米（Gemini）",
  contact: {
    bilibili: "B站搜索：香草哈基米（私信反馈 / 投稿新关卡）",
    email: "（可在 editor.html 后台填写你的反馈邮箱）",
    notice: "如发现内容不当、事实错误或涉及版权疑问，请第一时间通过以上方式联系，我们将尽快修改或删除。部分表情包图像来源于网络，如有侵权请联系删除。"
  },
  stages: [
    { id: 1, name: "门诊初体验", emoji: "🏥", shortDesc: "拒查老爸·熊孩子", rewardIcon: "🛡️", rewardTitle: "门诊防暴盾牌", perfectTitle: "黄金免锤盾", qIds: [1, 2] },
    { id: 2, name: "心理与取证", emoji: "🎙️", shortDesc: "百度博士·暗中录音", rewardIcon: "🎙️", rewardTitle: "冷静麦克风", perfectTitle: "法庭免疫话筒", qIds: [3, 4] },
    { id: 3, name: "伦理与红线", emoji: "⚖️", shortDesc: "隐瞒病情·深夜红包", rewardIcon: "🕊️", rewardTitle: "廉洁金钟罩", perfectTitle: "端水大师圣杯", qIds: [5, 6] },
    { id: 4, name: "生死一线间", emoji: "🚨", shortDesc: "ICU抢救·术中变更", rewardIcon: "👑", rewardTitle: "急诊定海神针", perfectTitle: "三甲镇院之宝", qIds: [7, 8] }
  ],
  questions: [
    {
      id: 1, stage: 1, dept: "心内科 / 急诊", title: "倔强老爸与“物理讲理”孝子",
      narrator: `周五 4:55。72 岁大爷<mark class="hl">胸闷 + 心电图 ST 段可疑改变</mark>（疑似心梗），但他坚持拒查，壮汉儿子在旁紧盯着你。`,
      dialogues: [
        { avatar: "👴", name: "倔强老爸", text: `查啥查！就是岔气了，抽血花冤枉钱，回家贴膏药！` },
        { avatar: "😤", name: "壮汉儿子", text: `别吓唬我爸！不过真出事你得负责哈！` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `一边防心梗，一边防挨揍…这题怎么选才稳？`, inner: true }
      ],
      choices: [
        { text: `拍桌子回应：“不查赶紧签字走人，别耽误后面患者！”`, correct: false, endBadge: "BAD END · 直接开除", endEmoji: "🦘", endTitle: "物理沟通现场翻车", endDesc: `孝子当场炸毛拎起叫号机，院办连夜给你发了黄袍转岗通知书。`, hpLoss: 30 },
        { text: `同时向父子通俗说明心梗风险；若仍坚持拒查，请其签署拒绝检查知情同意书并在病历详实记录。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🛡️", passTitle: "端水大师，滴水不漏！", passDesc: `大爷听完“抽管血买个放心”终于松口；就算仍拒绝，<mark class="hl-mint">充分告知 + 签字留痕</mark>也稳守底线。` },
        { text: `笑着放走：“老人家觉得没事就先回家休息吧”，病历只写“胸闷待查”。`, correct: false, endBadge: "BAD END · 法庭 VIP", endEmoji: "⚖️", endTitle: "少写一句话，赔掉半套房", endDesc: `凌晨大爷心梗抢救无效，家属凭 4 个字病历起诉：<mark class="hl-red">未尽到充分告知义务</mark>！`, hpLoss: 35 },
        { text: `私下联合儿子骗老人抽血，顺便把肌钙蛋白查了。`, correct: false, endBadge: "BAD END · 知情权双杀", endEmoji: "📢", endTitle: "老爸觉醒，全家反水", endDesc: `大爷看到化验单当场投诉你<mark class="hl-red">欺骗患者、隐瞒检查</mark>！`, hpLoss: 25 }
      ],
      card: {
        examPoint: "知情同意权 + 充分告知义务 + 拒绝医疗书面留痕",
        steps: [`通俗告知：讲清最危险的可能、不检查后果及必要性。`, `不欺骗：尊重完全民事行为能力患者的自主权。`, `书面留痕：坚持拒查必须签字并详记病历。`],
        script: `“大爷，这种胸闷最怕心脏血管堵住。抽血是帮您排除最危险的可能。若确实想先回家，我尊重您，但需要签字确认已知晓风险。”`,
        law: "《民法典》第 1219 条：未尽到说明义务造成损害的，医疗机构应当承担赔偿责任。"
      }
    },
    {
      id: 2, stage: 1, dept: "儿科门诊", title: "诊室永动机：熊孩子与玻璃心妈",
      narrator: `给 5 岁娃做听诊/咽拭子，他<mark class="hl">满屋狂奔差点撞翻酒精瓶</mark>，妈妈低头刷手机还一脸宠溺。`,
      dialogues: [
        { avatar: "👦", name: "小旋风", text: `打针的都是大坏蛋！你抓不到我！（狂拍键盘）` },
        { avatar: "👩", name: "玻璃心妈", text: `医生别介意哈，孩子嘛天性活泼，长大就好了～` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `骂了上热搜，不管撞翻东西还是我的锅…`, inner: true }
      ],
      choices: [
        { text: `大声训斥：“家长怎么管孩子的！再跑出去别看了！”`, correct: false, endBadge: "BAD END · 上热搜开除", endEmoji: "📱", endTitle: "《三甲恶医咆哮幼童》", endDesc: `妈妈秒开录像发网上，喜提同城热搜第 3 + 转岗送外卖体验卡。`, hpLoss: 30 },
        { text: `彻底不管，戴上耳机默念清心咒，等他自己跑累。`, correct: false, endBadge: "BAD END · 诊室报废", endEmoji: "💥", endTitle: "静音模式翻车", endDesc: `娃一头撞上金属垃圾桶盖，妈妈暴走：<mark class="hl-red">“怎么不提醒看着点！”</mark>`, hpLoss: 25 },
        { text: `一个滑铲按住肩膀，强行掰开嘴巴捅咽拭子。`, correct: false, endBadge: "BAD END · 哭声爆表", endEmoji: "🚨", endTitle: "柔术诊室翻车", endDesc: `挣扎划伤黏膜，妈妈当场报警喊你<mark class="hl-red">虐待小孩</mark>！`, hpLoss: 30 },
        { text: `蹲下用游戏化语言转移孩子注意力，同时礼貌请妈妈抱稳并提示桌角磕碰风险。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🌟", passTitle: "幼崽驯服大师！", passDesc: `娃好奇地凑来听“肚子里的恐龙声”，妈妈也顺理成章抱稳配合，30 秒搞定！` }
      ],
      card: {
        examPoint: "儿科沟通原则：非语言安抚 + 家长协作 + 安全管理",
        steps: [`稳住情绪：绝不当众指责家长或训斥孩子。`, `游戏化转移：蹲下平视，把检查变成有趣互动。`, `给家长分工：提示安全风险，转化成共同合作。`],
        script: `“宝贝，来听听肚子里的小飞机响不响？妈妈麻烦抱稳他坐腿上，桌角硬容易磕到，咱们半分钟搞定早点回家～”`,
        law: "医学人文：儿科为“双重患者”（患儿+家长），需兼顾儿童心理安全与家长被尊重感。"
      }
    },
    {
      id: 3, stage: 2, dept: "消化内科", title: "“百度博士”的灵魂拷问",
      narrator: `32 岁上班族熬夜吃火锅后上腹隐痛 3 天，甩出 <mark class="hl">18 张搜索截图</mark>，笃定自己得了绝症。`,
      dialogues: [
        { avatar: "🤓", name: "百度博士", text: `网上说我这高度符合晚期胃癌！你别哄我，我还能撑几个月？` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `上网查病，起步癌症，封顶绝症…`, inner: true }
      ],
      choices: [
        { text: `肯定他关注健康，规范询问报警症状（黑便、消瘦等），通俗解释大概率为常见胃病并按指征检查。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🧠", passTitle: "用科学打败玄学！", passDesc: `患者长舒一口气，默默删掉了收藏夹里的《临终遗言模板》。` },
        { text: `嗤笑回应：“你这么懂，你坐我这儿看病呗？”`, correct: false, endBadge: "BAD END · 12345 热线", endEmoji: "📝", endTitle: "喜提晨会点名", endDesc: `患者记下工号，三天后通报你<mark class="hl-red">缺乏人文关怀</mark>。`, hpLoss: 25 },
        { text: `顺着他的话说：“确实挺像的，先开套 PET-CT 压压惊。”`, correct: false, endBadge: "BAD END · 过度医疗", endEmoji: "💸", endTitle: "焦虑症治成破产症", endDesc: `花几千查完只是胃炎，患者反手投诉<mark class="hl-red">无指征过度检查</mark>。`, hpLoss: 30 },
        { text: `不问病史直接开药：“瞎查啥，你这就是胃炎，下一个！”`, correct: false, endBadge: "BAD END · 信任归零", endEmoji: "⚠️", endTitle: "自信过头易翻车", endDesc: `没排查报警症状也没解释，患者投诉你<mark class="hl-red">敷衍草率</mark>。`, hpLoss: 25 }
      ],
      card: {
        examPoint: "信息不对称沟通 + 避免过度检查与生硬否定",
        steps: [`先共情：不嘲讽患者查资料。`, `规范排查：重点询问黑便、消瘦、家族史等报警症状。`, `遵循指征：分层解释，不吓唬也不敷衍。`],
        script: `“您提前关注身体很不错。不过网上常把最吓人的放前面。您熬夜吃辣后起病，胃炎可能大得多；排查下报警信号再决定要不要胃镜。”`,
        law: "医学伦理有利与不伤害原则：避免漏诊，也避免过度医疗。"
      }
    },
    {
      id: 4, stage: 2, dept: "门诊诊室", title: "“医生，你再保证一遍呗？”（暗中录音）",
      narrator: `你瞥见患者口袋里的手机正在 <mark class="hl-red">● REC 录音</mark>，他却笑着不断用引导性问题套你话。`,
      dialogues: [
        { avatar: "🤫", name: "精明患者", text: `所以这药吃完肯定百分百好、绝对没副作用对吧？再说一遍呗～` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `好家伙，这是在采集音频素材呢！`, inner: true }
      ],
      choices: [
        { text: `暴跳抢手机：“偷录什么呢？给我删了！”`, correct: false, endBadge: "BAD END · 抢手机社死", endEmoji: "🔨", endTitle: "有理变理亏", endDesc: `这一抢直接升级为<mark class="hl-red">治安冲突 + 热搜头条</mark>！`, hpLoss: 35 },
        { text: `直接罢诊：“录音就不看了，请你出去！”`, correct: false, endBadge: "BAD END · 拒绝接诊", endEmoji: "🚫", endTitle: "暴躁发言被完整收录", endDesc: `你的怒吼已被对方存成无损音质。`, hpLoss: 30 },
        { text: `保持冷静专业，严谨说明药物疗效概率、常见副作用与复诊指征，并同步记录病历。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🎙️", passTitle: "他录得越多，你越稳！", passDesc: `你滴水不漏的专业表述不仅保护了自己，对方也默默关掉了录音。` },
        { text: `顺口敷衍：“对对对，肯定百分百没问题。”`, correct: false, endBadge: "BAD END · 音频铁证", endEmoji: "🎙️", endTitle: "一句话变成永久王牌", endDesc: `只要出现哪怕 1% 过敏反应，这段录音就是最强证据。`, hpLoss: 35 }
      ],
      card: {
        examPoint: "合规沟通：严谨表述 + 情绪稳定 + 不作绝对保证",
        steps: [`别抢别吼：争抢设备会瞬间让你失去主动权。`, `规范用词：用“大概率 / 可能 / 个体差异”代替绝对词。`, `病历同步：记录告知要点与复诊指征。`],
        script: `“这药对多数人效果不错，但体质不同没有百分百保证，也可能有胃部不适或皮疹。我写清楚注意事项，有异常随时复诊。”`,
        law: "职业防护要点：坦荡严谨的沟通本身就是最强的护身符。"
      }
    },
    {
      id: 5, stage: 3, dept: "肿瘤内科", title: "“医生，千万别告诉我爸真相！”",
      narrator: `65 岁退休教师确诊<mark class="hl">恶性肿瘤（仍有规范治疗机会）</mark>，女儿拦门要求隐瞒，患者在走廊主动询问。`,
      dialogues: [
        { avatar: "😭", name: "孝顺女儿", text: `求求你帮我瞒着！就说是普通良性结节吧！` },
        { avatar: "👴", name: "门外患者", text: `医生啊，有啥问题直接跟我说，我好安排后续治疗。` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `一边是家属的恐惧，一边是患者本人的权利…`, inner: true }
      ],
      choices: [
        { text: `答应女儿：“行，待会就骗他说是普通发炎！”`, correct: false, endBadge: "BAD END · 剥夺自主权", endEmoji: "📜", endTitle: "谎言越编越大", endDesc: `老人拒绝治疗耽误病情，后来看到病历投诉<mark class="hl-red">违反知情同意权</mark>。`, hpLoss: 30 },
        { text: `推开门直接喊：“大爷，您确诊恶性肿瘤了！”`, correct: false, endBadge: "BAD END · 零缓冲核弹", endEmoji: "💔", endTitle: "把坏消息当炮仗扔", endDesc: `老人当场发抖差点晕倒，女儿哭到崩溃。`, hpLoss: 35 },
        { text: `两头不管：“你们父女俩自己商量好再来找我吧。”`, correct: false, endBadge: "BAD END · 责任缺位", endEmoji: "🏃", endTitle: "甩锅火葬场", endDesc: `家属崩溃、患者猜疑，最佳治疗窗口被拖延。`, hpLoss: 25 },
        { text: `理解家属担忧并说明长期瞒不住且影响治疗；商定安静环境、分步温和告知并强调治疗希望。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🕊️", passTitle: "温柔而有力量！", passDesc: `女儿终于明白“陪伴比隐瞒更重要”，老人平稳开启规范治疗。` }
      ],
      card: {
        examPoint: "知情同意权 vs 保护性医疗边界（SPIKES 策略）",
        steps: [`保护性医疗 ≠ 永久撒谎：意识清醒且主动询问的患者优先保障知情权。`, `先安抚家属：说明隐瞒会影响签字与治疗配合。`, `SPIKES 分步告知：私密环境 → 评估意愿 → 循序告知 → 共情安抚 → 方案。`],
        script: `“我理解您想保护爸爸。但后期治疗都需要他配合签字，不如选个安静地方，把情况和治疗办法一起温和告诉他。”`,
        law: "《民法典》第 1219 条：不宜向患者说明时向近亲属说明；须平衡患者法定知情权。"
      }
    },
    {
      id: 6, stage: 3, dept: "普外科病房", title: "深夜塞过来的“神秘信封”",
      narrator: `明早大手术，晚上 9 点家属溜进办公室，往你白大褂兜里猛塞<mark class="hl">厚厚红信封</mark>。`,
      dialogues: [
        { avatar: "🤫", name: "紧张家属", text: `你不收我们今晚睡不着，怕明天手术不用心啊！` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `这信封烫手得像颗手雷…`, inner: true }
      ],
      choices: [
        { text: `想着“只收这一次应该没事”，顺手揣进兜里。`, correct: false, endBadge: "BAD END · 红线爆炸", endEmoji: "🚓", endTitle: "喜提行业“社死”", endDesc: `家属兜里正录着音！面临<mark class="hl-red">停职、吊销执照</mark>风险。`, hpLoss: 45 },
        { text: `坚决但温和地婉拒并打消顾虑；实在硬塞无法退回的，按规定上交纪检或冲抵住院费并留痕。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🏅", passTitle: "守住底线，安抚人心！", passDesc: `家属踏实收回信封，术后送来的是一面锦旗！` },
        { text: `把红包摔桌上大吼：“你侮辱谁呢！手术爱做不做！”`, correct: false, endBadge: "BAD END · 吓跑患者", endEmoji: "😱", endTitle: "好人没当好还丢信任", endDesc: `家属以为得罪主刀连夜转院，还投诉你态度恶劣。`, hpLoss: 25 },
        { text: `嘴上拒绝但暗示：“别给现金，改转微信或者购物卡吧。”`, correct: false, endBadge: "BAD END · 变相受贿", endEmoji: "⛓️", endTitle: "罪加一等", endDesc: `转账记录铁证如山，职业生涯光速通关。`, hpLoss: 45 }
      ],
      card: {
        examPoint: "《廉洁从业九项准则》——严禁收受红包",
        steps: [`绝对红线：现金、转账、购物卡、贵重礼品一律严禁。`, `消除焦虑：用专业承诺化解家属“怕不用心”的心理。`, `无法退回必留痕：24 小时内上交纪检或冲抵住院费。`],
        script: `“心意我领了，但这真是医院铁律。不管有没有红包，明天团队都会全力以赴！钱留着给病人买营养品吧。”`,
        law: "依据《九项准则》及《医师法》：违者面临暂停执业、吊销执照乃至法律追责。"
      }
    },
    {
      id: 7, stage: 4, dept: "ICU / 急诊抢救", title: "“你必须给我爸治好！”",
      narrator: `82 岁<mark class="hl">多器官功能衰竭</mark>，刚抢救完出门，满眼血丝的家属一把抓住你袖子逼要准话。`,
      dialogues: [
        { avatar: "😫", name: "崩溃家属", text: `积蓄都拿出来了！今晚是不是一定能治好？治不好我不答应！` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `医学不是神学，但这会儿话没说好真会炸…`, inner: true }
      ],
      choices: [
        { text: `拍胸脯保证：“放心吧！明天保证生龙活虎！”`, correct: false, endBadge: "BAD END · 承诺反噬", endEmoji: "💣", endTitle: "绝对化承诺埋雷", endDesc: `半夜病情恶化，家属怒吼：<mark class="hl-red">“你下午亲口保证能治好的！”</mark>`, hpLoss: 35 },
        { text: `冷漠甩手：“老成这样早晚的事，能活算运气。”`, correct: false, endBadge: "BAD END · 引爆绝望", endEmoji: "🧊", endTitle: "压垮骆驼的最后一句话", endDesc: `冰冷言辞把悲伤瞬间转化为愤怒，冲突一触即发。`, hpLoss: 35 },
        { text: `塞一沓病危通知：“自己看，出了事别找我。”`, correct: false, endBadge: "BAD END · 机械免责", endEmoji: "📄", endTitle: "甩纸式沟通翻车", endDesc: `没有共情和解释，家属只会认定你在推卸责任。`, hpLoss: 25 },
        { text: `先共情肯定家属付出，坦诚病情危重与医学不确定性，承诺全力救治减轻痛苦并共同决策。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "🏆", passTitle: "有时去治愈，常常去帮助，总是去安慰！", passDesc: `家属紧抓袖子的手慢慢松开：“谢谢大夫，我们配合你们……”` }
      ],
      card: {
        examPoint: "医疗不确定性 + 特鲁多铭言 + 共同决策",
        steps: [`禁绝对化承诺：永不说“包治好 / 100% 没事”。`, `先接情绪：把对立转化为一起面对病魔。`, `诚实 + 温暖：告知风险并表达全力以赴与人文关怀。`],
        script: `“我完全理解您的煎熬。老爷子病情很危重，医学上没办法打百分百保票。但只要有一线机会，我们一定全力以赴并尽量减少他的痛苦。”`,
        law: "医学人文核心：承认医学局限性，通过充分共情与规范告知化解危重冲突。"
      }
    },
    {
      id: 8, stage: 4, dept: "手术室门口", title: "术中突发新情况：临门一脚签不签？",
      narrator: `手术台上患者全麻中，探查发现<mark class="hl">更复杂的新病变</mark>，需临时变更术式（非立刻致命、可联系家属）。`,
      dialogues: [
        { avatar: "😟", name: "手术室外家属", text: `不是说小手术吗？怎么突然还要切别的？我不敢签！` },
        { avatar: "🧑‍⚕️", name: "内心 OS", text: `这决定关乎手术台，也关乎知情同意边界…`, inner: true }
      ],
      choices: [
        { text: `觉得“切了是为他好”，不沟通直接扩大切除。`, correct: false, endBadge: "BAD END · 擅自变更术式", endEmoji: "⚖️", endTitle: "好心办了大坏事", endDesc: `因<mark class="hl-red">未取得变更方案同意</mark>，家属起诉侵犯知情同意权！`, hpLoss: 40 },
        { text: `催促吓唬：“不签字现在就关肚子推出来！”`, correct: false, endBadge: "BAD END · 威胁式签字", endEmoji: "😤", endTitle: "高压催促引发崩溃", endDesc: `家属认为你在推卸责任，情绪彻底失控。`, hpLoss: 30 },
        { text: `迅速用通俗语言/画图说明新发现，对比两种方案利弊与风险，取得书面变更同意后再操作。`, correct: true, passBadge: "PASS · 闯关成功", passEmoji: "👑", passTitle: "手术室定海神针！", passDesc: `家属听完清晰的利弊对比，稳住情绪郑重签字，手术圆满完成！` },
        { text: `让实习生递张纸，不解释直接让家属按手印。`, correct: false, endBadge: "BAD END · 无效签字", endEmoji: "📄", endTitle: "签了但没告知 = 白签", endDesc: `法律看的是“是否充分说明”，不是只看有没有签名！`, hpLoss: 30 }
      ],
      card: {
        examPoint: "《民法典》第 1219/1220 条：术中变更方案的知情同意边界",
        steps: [`判断紧急程度：仅在“抢救生命垂危且无法取得意见”时可经批准立即实施。`, `能联系必须再告知：无即时生命危险的变更严禁擅自扩切。`, `方案对比 + 签字：给出利弊对比并取得书面同意。`],
        script: `“目前生命体征平稳，但发现了新情况。方案一一并处理免二次手术但风险稍高；方案二先结束本次手术恢复后再评估。咱们一起决定。”`,
        law: "《民法典》第 1220 条：紧急抢救不能取得意见时，经医疗机构负责人批准可立即实施。"
      }
    }
  ]
};
