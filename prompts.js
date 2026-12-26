/* =========================================================
 * 记忆卡 — BYO-AI 防幻觉制卡 Prompt & 容错 JSON 导入校验器 (V1.1)
 * 安全守则：
 * 1. 所有导入/备份文本均视为不可信纯文本，限制大小、数量与字段长度
 * 2. 剔除控制字符，绝不执行或透传未转义 HTML（渲染层仍须调用 escapeHtml()）
 * ========================================================= */
(function () {
  const LIMITS = {
    maxRawBytes: 250 * 1024, // 250 KB
    maxCardsPerImport: 100,
    maxCustomDecks: 30,
    maxTitleLen: 40,
    maxDescLen: 140,
    maxTagLen: 24,
    maxFrontLen: 400,
    maxBackLen: 800,
    maxPitfallsLen: 500,
    maxChecklistItems: 8,
    maxChecklistItemLen: 180,
    maxRefLen: 180
  };

  const AI_PROMPTS = [
    {
      id: "drug",
      emoji: "",
      title: "用药避坑卡",
      desc: "输入教材或说明书段落，生成禁忌、易错点与核查清单",
      text: `你是一位严谨的医学教育助教。请【仅依据我下面提供的资料】或公认经典教材/现行药品说明书，将重点提炼为「用药避坑记忆卡」。

【防幻觉硬性规则】
1. 严禁编造具体剂量、停药天数、指南年份、页码或未在资料中确认的结论。
2. 不确定或资料未提及的细节，请明确写「需核验」，宁缺毋滥。
3. 禁止使用任何 HTML 标签（如 <b>、<br>、<img> 等），只输出纯文本。
4. 只输出一个合法 JSON 对象（可用 \`\`\`json 包裹），不要输出多余开场白或总结，总卡数控制在 5–15 张。

【JSON 格式要求】
{
  "title": "卡包标题（不超过20字）",
  "category": "drug",
  "description": "一句话说明本卡包范围",
  "cards": [
    {
      "tag": "知识点短标签（不超过10字）",
      "front": "正面问题（临床场景或高频考点提问）",
      "back": "背面核心答案（清晰准确，不超200字）",
      "pitfalls": "最容易踩的坑或禁忌红线",
      "checklist": ["核查步骤1", "核查步骤2", "核查步骤3"],
      "ref": "参考出处（资料未提供则写：需核验）"
    }
  ]
}

【以下是我提供的学习资料】
（在这里粘贴你的教材段落、课件重点或笔记）`
    },
    {
      id: "skill",
      emoji: "",
      title: "临床技能考核卡",
      desc: "输入 OSCE 操作规范或评分表，生成步骤与扣分点",
      text: `你是一位严谨的 OSCE 临床技能带教老师。请【仅依据我下面提供的操作规范或评分表】，提炼为适合考前速记的「临床技能考核记忆卡」。

【防幻觉硬性规则】
1. 严格忠于我提供的资料，严禁自行杜撰评分分值、数值参数或步骤顺序。
2. 资料未写明的参数或标准，请直接写「需核验」。
3. 禁止使用任何 HTML 标签，只输出纯文本。
4. 只输出一个合法 JSON 对象（可用 \`\`\`json 包裹），不要输出多余解释，建议生成 5–15 张。

【JSON 格式要求】
{
  "title": "技能考核卡包标题（不超过20字）",
  "category": "skill",
  "description": "一句话说明适用站点或范围",
  "cards": [
    {
      "tag": "技能站点短标签",
      "front": "正面考题（关键参数/定位/操作原则）",
      "back": "核心标准答案",
      "pitfalls": "考场高频扣分点或危险动作",
      "checklist": ["关键动作1", "关键动作2", "关键动作3"],
      "ref": "参考出处（资料未提供则写：需核验）"
    }
  ]
}

【以下是我提供的操作规范 / 笔记】
（在这里粘贴你的技能考核表、讲义或复习笔记）`
    },
    {
      id: "general",
      emoji: "",
      title: "通用笔记记忆卡",
      desc: "输入课堂笔记、错题或指南摘要，整理为一题一考点",
      text: `你是一位严谨的医学生复习搭子。请【仅依据我下面提供的学习笔记】，整理为适合主动回忆（Active Recall）的医学记忆卡。

【防幻觉硬性规则】
1. 一题一考点，答案简洁可验证；严禁编造资料外的数据、文献或结论。
2. 遇到资料表述模糊处，标注「需核验」。
3. 禁止使用任何 HTML 标签，只输出纯文本。
4. 只输出一个合法 JSON 对象（可用 \`\`\`json 包裹），不要添加其他说明文字，卡数 5–20 张。

【JSON 格式要求】
{
  "title": "卡包标题（不超过20字）",
  "category": "general",
  "description": "一句话说明来源或章节",
  "cards": [
    {
      "tag": "章节/主题标签",
      "front": "正面提问（触发主动回忆）",
      "back": "背面答案（精炼准确）",
      "pitfalls": "易混点/鉴别点（没有可留空字符串）",
      "checklist": ["记忆要点1", "记忆要点2"],
      "ref": "来源备注（如：第X章笔记 / 需核验）"
    }
  ]
}

【以下是我提供的笔记】
（在这里粘贴你的课堂笔记、错题或摘要）`
    }
  ];

  function sanitizeText(val, maxLen) {
    if (val === null || val === undefined) return "";
    let s = String(val);
    // Strip BOM and unsafe ASCII control chars while keeping \n and \t
    s = s.replace(/^\uFEFF/, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
    s = s.trim();
    if (s.length > maxLen) s = s.slice(0, maxLen) + "…";
    return s;
  }

  function safeCategory(cat) {
    const c = String(cat || "").toLowerCase().trim();
    if (c === "drug" || c === "medication" || c === "用药" || c === "用药避坑") return "drug";
    if (c === "skill" || c === "osce" || c === "临床技能" || c === "技能") return "skill";
    return "general";
  }

  function categoryEmoji(cat) {
    if (cat === "drug") return "💊";
    if (cat === "skill") return "🩺";
    return "🗂️";
  }

  function genId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  /**
   * 容错提取并解析 AI 输出中的 JSON（兼容 ```json 包裹、前后废话、尾部多余逗号）
   */
  function extractJsonCandidate(rawText) {
    let text = String(rawText || "").replace(/^\uFEFF/, "").trim();
    if (!text) return { error: "内容为空，请先粘贴 AI 生成的 JSON 或上传备份文件。" };

    // 1. Prefer fenced markdown code block ```json ... ``` or ``` ... ```
    const fenceMatch = text.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);
    if (fenceMatch && fenceMatch[1] && fenceMatch[1].trim()) {
      text = fenceMatch[1].trim();
    }

    // 2. Try direct parse first
    const tryParse = (candidate) => {
      try {
        return { value: JSON.parse(candidate) };
      } catch {
        // Gentle repair: remove trailing commas before } or ]
        const repaired = candidate.replace(/,\s*([}\]])/g, "$1");
        try {
          return { value: JSON.parse(repaired), repaired: true };
        } catch (err2) {
          return { err: err2 };
        }
      }
    };

    let attempt = tryParse(text);
    if ("value" in attempt) return attempt;

    // 3. Fallback: locate outermost {...} or [...]
    const firstObj = text.indexOf("{");
    const lastObj = text.lastIndexOf("}");
    const firstArr = text.indexOf("[");
    const lastArr = text.lastIndexOf("]");

    let candidates = [];
    if (firstObj !== -1 && lastObj > firstObj) candidates.push(text.slice(firstObj, lastObj + 1));
    if (firstArr !== -1 && lastArr > firstArr) candidates.push(text.slice(firstArr, lastArr + 1));

    // Prefer whichever starts earlier
    candidates.sort((a, b) => text.indexOf(a) - text.indexOf(b));
    for (const cand of candidates) {
      attempt = tryParse(cand);
      if ("value" in attempt) return { value: attempt.value, repaired: true };
    }

    // Check likely truncated AI output
    if ((firstObj !== -1 && lastObj < firstObj) || (firstArr !== -1 && lastArr < firstArr)) {
      return { error: "JSON 似乎被 AI 截断了（缺少结尾的 } 或 ]）。请让 AI「从刚才断开处继续」或减少单次生成张数。" };
    }

    return { error: "未能识别合法的 JSON 结构。请确认复制完整了 AI 输出的 JSON 内容（含 { 和 }）。" };
  }

  function normalizeCard(raw, idx) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const front = sanitizeText(raw.front ?? raw.question ?? raw.q ?? raw.title, LIMITS.maxFrontLen);
    const back = sanitizeText(raw.back ?? raw.answer ?? raw.a ?? raw.content, LIMITS.maxBackLen);
    if (!front || !back) return null;

    let checklist = [];
    const rawList = raw.checklist ?? raw.steps ?? raw.points ?? [];
    if (Array.isArray(rawList)) {
      checklist = rawList
        .map(item => sanitizeText(item, LIMITS.maxChecklistItemLen))
        .filter(Boolean)
        .slice(0, LIMITS.maxChecklistItems);
    } else if (typeof rawList === "string" && rawList.trim()) {
      checklist = rawList
        .split(/\r?\n|；|;/)
        .map(s => sanitizeText(s.replace(/^[•\-*\d.、\s]+/, ""), LIMITS.maxChecklistItemLen))
        .filter(Boolean)
        .slice(0, LIMITS.maxChecklistItems);
    }

    return {
      id: sanitizeText(raw.id, 48) || genId(`c${idx + 1}`),
      tag: sanitizeText(raw.tag ?? raw.topic ?? raw.label, LIMITS.maxTagLen),
      front,
      back,
      pitfalls: sanitizeText(raw.pitfalls ?? raw.trap ?? raw.warning ?? raw.note, LIMITS.maxPitfallsLen),
      checklist,
      ref: sanitizeText(raw.ref ?? raw.reference ?? raw.source ?? raw.basis, LIMITS.maxRefLen) || "用户导入 · 需核验"
    };
  }

  function normalizeSingleDeck(rawObj, fallbackTitle, fallbackCat) {
    let rawCards = null;
    let title = fallbackTitle || "";
    let desc = "";
    let category = fallbackCat || "general";
    let hasHtmlWarning = false;

    if (Array.isArray(rawObj)) {
      rawCards = rawObj;
    } else if (rawObj && typeof rawObj === "object") {
      if (Array.isArray(rawObj.cards)) rawCards = rawObj.cards;
      else if (Array.isArray(rawObj.items)) rawCards = rawObj.items;
      else if (Array.isArray(rawObj.flashcards)) rawCards = rawObj.flashcards;

      title = fallbackTitle || sanitizeText(rawObj.title ?? rawObj.name, LIMITS.maxTitleLen);
      desc = sanitizeText(rawObj.description ?? rawObj.desc ?? rawObj.summary, LIMITS.maxDescLen);
      category = fallbackCat ? safeCategory(fallbackCat) : safeCategory(rawObj.category ?? rawObj.type);
    }

    if (!Array.isArray(rawCards)) {
      return { error: "未找到 cards 数组。请确保 JSON 包含 \"cards\": [ { \"front\": ..., \"back\": ... } ]。" };
    }

    const totalRaw = rawCards.length;
    const warnings = [];
    if (totalRaw > LIMITS.maxCardsPerImport) {
      warnings.push(`单次导入上限 ${LIMITS.maxCardsPerImport} 张，已自动截取前 ${LIMITS.maxCardsPerImport} 张。`);
    }

    const sliced = rawCards.slice(0, LIMITS.maxCardsPerImport);
    const cards = [];
    let skipped = 0;
    const htmlTagRe = /<[a-z!/][^>]*>/i;

    sliced.forEach((rc, i) => {
      const nc = normalizeCard(rc, i);
      if (!nc) {
        skipped++;
        return;
      }
      if (
        htmlTagRe.test(nc.front) ||
        htmlTagRe.test(nc.back) ||
        htmlTagRe.test(nc.pitfalls) ||
        htmlTagRe.test(nc.tag)
      ) {
        hasHtmlWarning = true;
      }
      cards.push(nc);
    });

    if (!cards.length) {
      return { error: "没有解析出有效卡片（每张卡片至少需要非空的 front/question 和 back/answer）。" };
    }
    if (skipped > 0) {
      warnings.push(`已跳过 ${skipped} 张字段不完整的卡片。`);
    }
    if (hasHtmlWarning) {
      warnings.push("检测到文本中包含类似 HTML 的尖括号标签，系统会按纯文本安全转义显示，不会执行任何代码。");
    }

    const finalCat = safeCategory(category);
    const finalTitle = sanitizeText(title, LIMITS.maxTitleLen) || (finalCat === "drug" ? "导入用药卡包" : finalCat === "skill" ? "导入技能卡包" : "我的导入卡包");

    return {
      deck: {
        id: genId("custom"),
        title: finalTitle,
        emoji: categoryEmoji(finalCat),
        category: finalCat,
        description: desc || `自导入 · 共 ${cards.length} 张记忆卡`,
        source: "imported",
        verifiedNote: "用户自导入 · 未经医学核验，请务必对照权威教材与最新指南复核。",
        createdAt: new Date().toISOString().slice(0, 10),
        cards
      },
      warnings
    };
  }

  /**
   * 入口：解析用户粘贴的 AI 输出或单个/备份 JSON
   * 返回 { ok: true, decks: [...], warnings: [...], repaired: boolean }
   *   或 { ok: false, error: "..." }
   */
  function parseAndValidateImport(rawText, options = {}) {
    const byteLen = new TextEncoder().encode(String(rawText || "")).length;
    if (byteLen > LIMITS.maxRawBytes) {
      return { ok: false, error: `导入文本过大（${Math.ceil(byteLen / 1024)} KB），单次上限为 ${LIMITS.maxRawBytes / 1024} KB。` };
    }

    const extracted = extractJsonCandidate(rawText);
    if (extracted.error) return { ok: false, error: extracted.error };

    const val = extracted.value;
    const warnings = [];
    if (extracted.repaired) {
      warnings.push("已自动容错修复 JSON 格式（例如剥离 Markdown 代码块、多余说明或末尾逗号）。");
    }

    // Support full backup envelope: { app: "doctor-game-cards", version: 1, decks: [...], srs: {...} }
    if (val && typeof val === "object" && !Array.isArray(val) && Array.isArray(val.decks)) {
      if (!val.decks.length) return { ok: false, error: "备份文件中的 decks 为空。" };
      const outDecks = [];
      val.decks.slice(0, LIMITS.maxCustomDecks).forEach((d, idx) => {
        const res = normalizeSingleDeck(d, "", "");
        if (res.deck) {
          outDecks.push(res.deck);
          res.warnings.forEach(w => warnings.push(`[${res.deck.title}] ${w}`));
        } else {
          warnings.push(`第 ${idx + 1} 个卡包解析失败，已跳过。`);
        }
      });
      if (!outDecks.length) return { ok: false, error: "备份文件中没有可恢复的有效卡包。" };
      const srsData = (val.srs && typeof val.srs === "object" && !Array.isArray(val.srs)) ? val.srs : null;
      return { ok: true, decks: outDecks, srs: srsData, warnings, repaired: Boolean(extracted.repaired), isBackup: true };
    }

    // Single deck or bare cards array
    const single = normalizeSingleDeck(val, options.title || "", options.category || "");
    if (single.error) return { ok: false, error: single.error };
    warnings.push(...single.warnings);
    return { ok: true, decks: [single.deck], warnings, repaired: Boolean(extracted.repaired), isBackup: false };
  }

  const SHARE_PREFIX = "#share=";
  const SHARE_GZ_PREFIX = "#sharez=";
  const MAX_SHARE_HASH_LEN = 8000;

  function bytesToBase64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(str) {
    const clean = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
    if (!/^[A-Za-z0-9+/]*$/.test(clean)) throw new Error("invalid base64");
    const pad = clean.length % 4 ? "=".repeat(4 - (clean.length % 4)) : "";
    const bin = atob(clean + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deflateBytes(bytes) {
    const cs = new CompressionStream("deflate-raw");
    const writer = cs.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function inflateBytes(bytes) {
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function encodeShareLink(deck, baseUrl) {
    if (!deck || !Array.isArray(deck.cards) || !deck.cards.length) {
      return { ok: false, error: "该卡包暂无卡片可分享。" };
    }
    const compact = {
      v: 1,
      t: sanitizeText(deck.title, LIMITS.maxTitleLen),
      c: safeCategory(deck.category),
      d: sanitizeText(deck.description, LIMITS.maxDescLen),
      k: deck.cards.map(card => [
        sanitizeText(card.tag, LIMITS.maxTagLen),
        sanitizeText(card.front, LIMITS.maxFrontLen),
        sanitizeText(card.back, LIMITS.maxBackLen),
        sanitizeText(card.pitfalls, LIMITS.maxPitfallsLen),
        Array.isArray(card.checklist) ? card.checklist.slice(0, LIMITS.maxChecklistItems).map(s => sanitizeText(s, LIMITS.maxChecklistItemLen)) : [],
        sanitizeText(card.ref, LIMITS.maxRefLen)
      ])
    };
    const rawBytes = new TextEncoder().encode(JSON.stringify(compact));
    let prefix = SHARE_PREFIX;
    let encoded = "";
    if (typeof CompressionStream === "function") {
      try {
        const gz = await deflateBytes(rawBytes);
        if (gz.length < rawBytes.length) {
          prefix = SHARE_GZ_PREFIX;
          encoded = bytesToBase64Url(gz);
        }
      } catch {}
    }
    if (!encoded) encoded = bytesToBase64Url(rawBytes);

    if (encoded.length > MAX_SHARE_HASH_LEN) {
      return {
        ok: false,
        tooLarge: true,
        error: "该卡包内容较多，超出分享链接长度上限。请改用底部「导出备份」将 JSON 文件发给同学，对方点「导入 → 选择文件」即可导入。"
      };
    }
    const originPath = baseUrl || `${location.origin}${location.pathname}`;
    return { ok: true, url: `${originPath}${prefix}${encoded}`, length: encoded.length, compressed: prefix === SHARE_GZ_PREFIX };
  }

  async function decodeShareHash(hashStr) {
    const h = String(hashStr || "");
    const isGz = h.startsWith(SHARE_GZ_PREFIX);
    if (!isGz && !h.startsWith(SHARE_PREFIX)) return null;
    const raw = h.slice(isGz ? SHARE_GZ_PREFIX.length : SHARE_PREFIX.length).trim();
    if (!raw) return { ok: false, error: "分享链接内容为空。" };
    if (raw.length > MAX_SHARE_HASH_LEN + 200) {
      return { ok: false, error: "分享链接过长，已拒绝解析。" };
    }
    try {
      let bytes = base64UrlToBytes(raw);
      if (isGz) {
        if (typeof DecompressionStream !== "function") {
          return { ok: false, error: "当前浏览器暂不支持解压此分享链接，请改用 JSON 文件导入或升级浏览器。" };
        }
        bytes = await inflateBytes(bytes);
        if (bytes.length > LIMITS.maxRawBytes) {
          return { ok: false, error: "分享数据解压后超过安全上限，已拒绝解析。" };
        }
      }
      const jsonStr = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      const parsedObj = JSON.parse(jsonStr);
      let normalizedPayload = parsedObj;
      if (parsedObj && parsedObj.v === 1 && Array.isArray(parsedObj.k)) {
        normalizedPayload = {
          title: parsedObj.t,
          category: parsedObj.c,
          description: parsedObj.d,
          cards: parsedObj.k.map(row => Array.isArray(row) ? {
            tag: row[0] || "",
            front: row[1] || "",
            back: row[2] || "",
            pitfalls: row[3] || "",
            checklist: Array.isArray(row[4]) ? row[4] : [],
            ref: row[5] || ""
          } : null)
        };
      }
      const res = parseAndValidateImport(JSON.stringify(normalizedPayload));
      if (!res.ok) return res;
      res.decks.forEach(d => {
        d.source = "imported";
        d.verifiedNote = "来自好友分享链接 · 未经医学核验，请务必对照权威教材与最新指南复核。";
      });
      res.isShare = true;
      return res;
    } catch {
      return { ok: false, error: "分享链接已损坏或格式无效，请让分享者重新复制。" };
    }
  }

  window.CARD_STUDIO_TOOLS = {
    LIMITS,
    AI_PROMPTS,
    SHARE_PREFIX,
    SHARE_GZ_PREFIX,
    MAX_SHARE_HASH_LEN,
    parseAndValidateImport,
    encodeShareLink,
    decodeShareHash,
    safeCategory,
    categoryEmoji
  };
})();
