/* =========================================================
 * 多结局图鉴与成就系统 (V2.0 Phase 1)
 * - 纯本地持久化，平滑扩展 doctor_game_profile_v7 的 endings / achievements 字段
 * - 所有文案经渲染层 escapeHtml() 转义，无任何外部依赖
 * ========================================================= */
(function () {
  const RARITY_LABEL = {
    common: "普通",
    rare: "稀有",
    legend: "传说"
  };

  const ENDINGS = [
    {
      id: "runaway_midnight",
      title: "连夜跑路",
      rarity: "common",
      emoji: "🏃",
      clue: "把理智值耗光，或在夜班地狱一命模式翻车一次。",
      roast: "班我不上了，这白大褂谁爱穿谁穿——不过明早八点记得按时签到。",
      diagnosis: "急性理智蒸发综合征",
      advice: "建议立即撤离诊室，补充一杯冰美式或热奶茶，明天满血再战。"
    },
    {
      id: "yellow_robe",
      title: "黄袍体验卡 VIP",
      rarity: "common",
      emoji: "🦘",
      clue: "在第 1 关第 1 题「倔强老爸拒查心肌酶」里踩一次雷。",
      roast: "恭喜喜提袋鼠黄袍体验卡一张，保温箱已经给你热好饭了。",
      diagnosis: "好心办坏事初期表现",
      advice: "医学人文很重要，但清醒患者本人签字拒查更重要——把笔递过去。"
    },
    {
      id: "first_daily",
      title: "今日免锤",
      rarity: "common",
      emoji: "📅",
      clue: "在功能菜单完成一次「今日值班一题」。",
      roast: "无论选对选错，今天也算在医院生态里体面摸过一次鱼了。",
      diagnosis: "轻度值班打卡成瘾",
      advice: "每天一题保持手感，少踩一个雷就能多睡十分钟。"
    },
    {
      id: "stage_clear_first",
      title: "平安下班",
      rarity: "common",
      emoji: "🌅",
      clue: "完整通关任意 1 个主线关卡。",
      roast: "成功在天黑前搞定本关所有名场面，已经击败了 80% 的规培生。",
      diagnosis: "临床求生初步稳定",
      advice: "乘胜追击继续下一关，别忘了去看看热评区的同僚哀嚎。"
    },
    {
      id: "medical_dept_tea",
      title: "喜提医务科喝茶",
      rarity: "rare",
      emoji: "🍵",
      clue: "在第 3 关红包、第 5 关网红神药或第 6 关可疑医嘱里踩雷。",
      roast: "医务科的茶水永远温热，只等一位‘先收后退’或‘签字免责’的有缘人。",
      diagnosis: "高危合规边界擦伤",
      advice: "红线面前别用善意硬扛：不收受、不迎合、可疑高危医嘱立刻叫停核对。"
    },
    {
      id: "retake_king",
      title: "补考满分王者",
      rarity: "rare",
      emoji: "🎓",
      clue: "通关全部 6 大关卡，且累计踩雷达到 5 次及以上。",
      roast: "谁说一次过才算本事？把坑全踩一遍还能毕业，这叫实战全科经验。",
      diagnosis: "顽强抗锤体质（已脱敏）",
      advice: "摔过的坑都是护身符，以后真遇到这种家属你甚至能笑着接话。"
    },
    {
      id: "night_survivor",
      title: "夜班钉子户",
      rarity: "rare",
      emoji: "🦉",
      clue: "在「夜班地狱」一命模式下连胜达到 5 题。",
      roast: "血管里流着美式和红牛，凌晨三点依然眼神清澈（大概是幻觉）。",
      diagnosis: "昼夜节律彻底失联",
      advice: "天亮赶紧关灯补觉，别刷手机看值班吐槽了（虽然挺下饭）。"
    },
    {
      id: "woodfish_savior",
      title: "功德木鱼救命",
      rarity: "rare",
      emoji: "🪵",
      clue: "在「歇 2 分钟 → 电子木鱼」里累计敲击达到 10 次。",
      roast: "功德 +10！你为少收急诊和准点下班做出的赛博祈祷已入队列。",
      diagnosis: "赛博禅修代偿期",
      advice: "木鱼能稳心态，顺手捏两颗泡泡纸或揉揉奶蛙效果更佳。"
    },
    {
      id: "on_time_legend",
      title: "准点下班的传说",
      rarity: "legend",
      emoji: "⏰",
      clue: "全部 6 大关卡均实现零失误满分通关。",
      roast: "走廊灯还没暗，你已经背上书包走出医院大门——建议写进规培史册。",
      diagnosis: "临床第六感严重超标",
      advice: "快把这张诊断书甩到群里，让室友感受一下什么叫优雅生存。"
    },
    {
      id: "clinic_saint",
      title: "三甲端水圣体",
      rarity: "legend",
      emoji: "👑",
      clue: "零踩雷通关全部 6 关，或在夜班地狱一口气连闯全部关卡。",
      roast: "法、理、情三碗水端得纹丝不动，主任看了都想连夜递上留院表。",
      diagnosis: "罕见人形避雷针免疫体",
      advice: "请保持这份冷静与温柔，但也记得对自己好一点，按时吃饭。"
    }
  ];

  function ensureProfileFields(profile) {
    const p = profile && typeof profile === "object" ? profile : {};
    p.stageRecords = p.stageRecords && typeof p.stageRecords === "object" ? p.stageRecords : {};
    p.qHistory = p.qHistory && typeof p.qHistory === "object" ? p.qHistory : {};
    p.endings = p.endings && typeof p.endings === "object" ? p.endings : {};
    p.achievements = p.achievements && typeof p.achievements === "object" ? p.achievements : {};
    p.xp = Number(p.xp) || 0;
    p.deaths = Number(p.deaths) || 0;
    p.nightBest = Number(p.nightBest) || 0;
    return p;
  }

  function getEnding(id) {
    return ENDINGS.find(e => e.id === id) || null;
  }

  function unlock(profile, id) {
    const p = ensureProfileFields(profile);
    const ending = getEnding(id);
    if (!ending) return { unlockedNow: false, ending: null, entry: null };
    const nowIso = new Date().toISOString();
    const existing = p.endings[id];
    if (existing && typeof existing === "object") {
      existing.count = (Number(existing.count) || 1) + 1;
      p.endings[id] = existing;
      if (!p.achievements[id]) p.achievements[id] = { firstAt: existing.firstAt || nowIso };
      return { unlockedNow: false, ending, entry: existing };
    }
    const entry = { count: 1, firstAt: nowIso };
    p.endings[id] = entry;
    p.achievements[id] = { firstAt: nowIso };
    return { unlockedNow: true, ending, entry };
  }

  function getStats(profile) {
    const p = ensureProfileFields(profile);
    const unlocked = ENDINGS.filter(e => Boolean(p.endings[e.id])).length;
    return { unlocked, total: ENDINGS.length };
  }

  function pickDiagnosis(opts) {
    const scene = opts.scene || "finale";
    const ending = opts.endingId ? getEnding(opts.endingId) : null;
    if (scene === "gameover") {
      if (opts.isHell) {
        return {
          docTitle: "值班精神状态诊断书",
          stamp: opts.streak >= 5 ? "【夜班钉子户】" : "【连夜跑路】",
          verdict: opts.streak >= 5 ? "重度熬夜抗压代偿期" : "急性夜班破防反应",
          advice: opts.streak >= 5
            ? `居然扛过了 ${opts.streak} 位急诊患者！建议赶紧补觉，咖啡机已经过热了。`
            : "夜班一命翻车实属常态，请补充碳水与睡眠，明天再来复仇。"
        };
      }
      if (ending) {
        return {
          docTitle: "值班精神状态诊断书",
          stamp: `【${ending.title}】`,
          verdict: ending.diagnosis,
          advice: ending.advice
        };
      }
      return {
        docTitle: "值班精神状态诊断书",
        stamp: "【连夜跑路】",
        verdict: "急性理智归零综合征",
        advice: "今日不宜硬刚奇葩场景，建议歇 2 分钟敲两下木鱼回回血。"
      };
    }

    if (scene === "reward") {
      return {
        docTitle: "单关值班状态评估单",
        stamp: opts.isPerfect ? "【本关免锤】" : "【带伤过关】",
        verdict: opts.isPerfect ? "科室稳如老狗体质" : "轻度擦伤后顺利自愈",
        advice: opts.isPerfect
          ? `「${opts.stageName || "本关"}」零失误收工，准许奖励自己多喝半杯奶茶。`
          : `「${opts.stageName || "本关"}」虽有惊险但安全下班，记下易踩坑点下次更稳。`
      };
    }

    // finale
    const perfects = Number(opts.perfects) || 0;
    const totalStages = Number(opts.totalStages) || 6;
    const deaths = Number(opts.deaths) || 0;
    if (perfects >= totalStages && deaths === 0) {
      return {
        docTitle: "规培结业精神状态诊断书",
        stamp: "【三甲端水圣体】",
        verdict: "罕见人形避雷针免疫体",
        advice: "法理情三碗水端得滴水不漏，主任看完连夜给你泡了杯枸杞茶。"
      };
    }
    if (perfects >= totalStages) {
      return {
        docTitle: "规培结业精神状态诊断书",
        stamp: "【准点下班的传说】",
        verdict: "临床第六感严重超标",
        advice: "6 关全部满分收工，请把这张诊断书发到群里接收同僚羡慕。"
      };
    }
    if (deaths >= 5) {
      return {
        docTitle: "规培结业精神状态诊断书",
        stamp: "【补考满分王者】",
        verdict: "顽强抗锤体质（已脱敏）",
        advice: "把坑全踩一遍依然毕业，说明你的心理韧性已经远超平均水平。"
      };
    }
    return {
      docTitle: "规培结业精神状态诊断书",
      stamp: "【稳重值班主力】",
      verdict: "医院生态生存合格证",
      advice: "既能护住患者也能护住自己，愿你以后少值夜班、准点吃饭。"
    };
  }

  window.ENDINGS_SYSTEM = {
    RARITY_LABEL,
    ENDINGS,
    ensureProfileFields,
    getEnding,
    unlock,
    getStats,
    pickDiagnosis
  };
})();
