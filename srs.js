/* =========================================================
 * 记忆卡 — 纯前端艾宾浩斯间隔复习引擎 (SRS)
 * 间隔序列：[0, 1, 2, 4, 7, 15, 30] 天（stage 0 → 6）
 * - 答对（记住了）：stage + 1，按对应天数推迟下次复习
 * - 答错（没记住）：stage 重置为 0，今日/本轮立刻重看
 * 存储：localStorage ("doctor_game_srs_v1")
 * ========================================================= */
(function () {
  const SRS_KEY = "doctor_game_srs_v1";
  const INTERVALS = [0, 1, 2, 4, 7, 15, 30];

  function todayYmd(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysYmd(days, baseDate) {
    const d = baseDate ? new Date(baseDate.getTime()) : new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return todayYmd(d);
  }

  function isValidYmd(s) {
    return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
  }

  function sanitizeRecord(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const stageRaw = Number(raw.stage);
    const stage = Number.isFinite(stageRaw) ? Math.min(Math.max(0, Math.floor(stageRaw)), INTERVALS.length - 1) : 0;
    const lapsesRaw = Number(raw.lapses);
    const reviewsRaw = Number(raw.reviews);
    return {
      stage,
      dueDate: isValidYmd(raw.dueDate) ? raw.dueDate : todayYmd(),
      lapses: Number.isFinite(lapsesRaw) && lapsesRaw >= 0 ? Math.floor(lapsesRaw) : 0,
      reviews: Number.isFinite(reviewsRaw) && reviewsRaw >= 0 ? Math.floor(reviewsRaw) : 0,
      lastReviewed: isValidYmd(raw.lastReviewed) ? raw.lastReviewed : ""
    };
  }

  function loadAll() {
    try {
      const raw = localStorage.getItem(SRS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const out = {};
      Object.keys(parsed).slice(0, 3000).forEach(k => {
        const rec = sanitizeRecord(parsed[k]);
        if (rec) out[k] = rec;
      });
      return out;
    } catch {
      return {};
    }
  }

  function saveAll(map) {
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(map));
      return true;
    } catch {
      return false;
    }
  }

  function mergeAll(incoming) {
    if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return 0;
    const cur = loadAll();
    let count = 0;
    Object.keys(incoming).slice(0, 3000).forEach(k => {
      const rec = sanitizeRecord(incoming[k]);
      if (rec) {
        cur[k] = rec;
        count++;
      }
    });
    saveAll(cur);
    return count;
  }

  function getCardState(cardId, cache) {
    const map = cache || loadAll();
    return map[cardId] || null;
  }

  function isDue(cardId, cache) {
    const rec = getCardState(cardId, cache);
    if (!rec) return true;
    return rec.dueDate <= todayYmd();
  }

  function markKnown(cardId) {
    const map = loadAll();
    const prev = map[cardId] || { stage: -1, lapses: 0, reviews: 0 };
    const nextStage = prev.stage < 0
      ? 1 // 首次答对 → 1 天后复习
      : Math.min(prev.stage + 1, INTERVALS.length - 1);
    const days = INTERVALS[nextStage];
    const next = {
      stage: nextStage,
      dueDate: addDaysYmd(days),
      lapses: prev.lapses || 0,
      reviews: (prev.reviews || 0) + 1,
      lastReviewed: todayYmd()
    };
    map[cardId] = next;
    saveAll(map);
    return { record: next, days };
  }

  function markForgot(cardId) {
    const map = loadAll();
    const prev = map[cardId] || { lapses: 0, reviews: 0 };
    const next = {
      stage: 0,
      dueDate: todayYmd(),
      lapses: (prev.lapses || 0) + 1,
      reviews: (prev.reviews || 0) + 1,
      lastReviewed: todayYmd()
    };
    map[cardId] = next;
    saveAll(map);
    return { record: next, days: 0 };
  }

  function previewIntervals(cardId, cache) {
    const rec = getCardState(cardId, cache);
    const fuzzyStage = (!rec || rec.stage <= 0) ? 1 : Math.min(rec.stage, INTERVALS.length - 1);
    const fuzzyDays = Math.max(1, Math.round(INTERVALS[fuzzyStage] * 0.5));
    const knownStage = (!rec || rec.stage < 0) ? 1 : Math.min(rec.stage + 1, INTERVALS.length - 1);
    const knownDays = INTERVALS[knownStage];
    return {
      forgot: 0,
      fuzzy: fuzzyDays,
      known: knownDays,
      fuzzyStage,
      knownStage
    };
  }

  function markFuzzy(cardId) {
    const map = loadAll();
    const prev = map[cardId] || { lapses: 0, reviews: 0 };
    const hasPrev = Boolean(map[cardId]);
    const stage = (!hasPrev || prev.stage <= 0) ? 1 : Math.min(prev.stage, INTERVALS.length - 1);
    const days = Math.max(1, Math.round(INTERVALS[stage] * 0.5));
    const next = {
      stage,
      dueDate: addDaysYmd(days),
      lapses: prev.lapses || 0,
      reviews: (prev.reviews || 0) + 1,
      lastReviewed: todayYmd()
    };
    map[cardId] = next;
    saveAll(map);
    return { record: next, days };
  }

  function resetDeck(deck) {
    if (!deck || !Array.isArray(deck.cards)) return;
    const map = loadAll();
    deck.cards.forEach(c => { delete map[c.id]; });
    saveAll(map);
  }

  function daysBetweenToday(targetYmd) {
    if (!isValidYmd(targetYmd)) return 0;
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const [y, m, d] = targetYmd.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    return Math.round((target.getTime() - t.getTime()) / 86400000);
  }

  function getStatusLabel(cardId, cache) {
    const rec = getCardState(cardId, cache);
    if (!rec) return { text: "新卡", kind: "new" };
    const diff = daysBetweenToday(rec.dueDate);
    if (diff <= 0) return { text: rec.stage === 0 ? "需重记" : "今日待复习", kind: "due" };
    if (rec.stage >= 4) return { text: `已掌握 · ${diff}天后`, kind: "mastered" };
    return { text: `${diff}天后复习`, kind: "later" };
  }

  function getDeckStats(deck, cache) {
    const map = cache || loadAll();
    const cards = Array.isArray(deck?.cards) ? deck.cards : [];
    const today = todayYmd();
    let due = 0, mastered = 0, learning = 0, fresh = 0;
    cards.forEach(c => {
      const rec = map[c.id];
      if (!rec) {
        due++;
        fresh++;
        return;
      }
      if (rec.dueDate <= today) due++;
      if (rec.stage >= 4 && rec.dueDate > today) mastered++;
      else learning++;
    });
    return { total: cards.length, due, mastered, learning, fresh };
  }

  function buildDueQueue(deck) {
    const map = loadAll();
    const cards = Array.isArray(deck?.cards) ? deck.cards : [];
    const today = todayYmd();
    return cards.filter(c => {
      const rec = map[c.id];
      return !rec || rec.dueDate <= today;
    }).map(c => c.id);
  }

  window.SRS_ENGINE = {
    SRS_KEY,
    INTERVALS,
    loadAll,
    saveAll,
    mergeAll,
    getCardState,
    isDue,
    markKnown,
    markFuzzy,
    markForgot,
    previewIntervals,
    resetDeck,
    getStatusLabel,
    getDeckStats,
    buildDueQueue
  };
})();
