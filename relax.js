/* =========================================================
 * 休闲解压模块 — 原创轻量减压工具集 (V1.1.3)
 * 包含：
 * 1. 电子木鱼（本地计数 + 合成敲击音效）
 * 2. 捏泡泡纸（30 颗触控泡泡 + 合成爆破音效）
 * 3. 值班小蛙（100% 原创简化小蛙互动 SVG，点击肚子/手/脚/头有独立动画与音效）
 * 注：均为原创图形与 Web Audio 合成音效，不复刻任何商业游戏或第三方受保护 IP。
 * ========================================================= */
(function () {
  const RELAX_KEY = "doctor_game_relax_v1";
  const BUBBLE_COUNT = 30;

  const FISH_WORDS = {
    merit: ["功德 +1", "心态 +1", "平安 +1"],
    sanity: ["理智 +1", "情绪稳住 +1", "不生气 +1"],
    luck: ["执医稳过 +1", "少值夜班 +1", "顺利下班 +1"]
  };

  const FROG_LINES = {
    belly: ["哈哈哈，好痒", "肚皮圆滚滚", "笑一笑，松一口气", "嘎哈哈，继续加油"],
    handL: ["左爪举高高", "击个掌，辛苦了", "挥挥手打个招呼"],
    handR: ["右爪举高高", "加油，今天很棒", "给你递杯温水"],
    footL: ["左脚蹬一蹬", "久坐记得活动腿", "哒哒哒"],
    footR: ["右脚翘一翘", "站起来伸个懒腰吧", "晃晃小脚"],
    head: ["摸摸头，歇两分钟", "眨眨眼，看看远处", "深吸气，慢慢呼气"]
  };

  function todayYmd() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadStats() {
    const today = todayYmd();
    try {
      const raw = JSON.parse(localStorage.getItem(RELAX_KEY) || "{}");
      const isToday = raw.date === today;
      return {
        date: today,
        fishToday: isToday ? (Number(raw.fishToday) || 0) : 0,
        fishTotal: Number(raw.fishTotal) || 0,
        fishMode: FISH_WORDS[raw.fishMode] ? raw.fishMode : "merit",
        bubbleTotal: Number(raw.bubbleTotal) || 0,
        frogToday: isToday ? (Number(raw.frogToday) || 0) : 0,
        frogTotal: Number(raw.frogTotal) || 0
      };
    } catch {
      return { date: today, fishToday: 0, fishTotal: 0, fishMode: "merit", bubbleTotal: 0, frogToday: 0, frogTotal: 0 };
    }
  }

  function saveStats(st) {
    try {
      st.date = todayYmd();
      localStorage.setItem(RELAX_KEY, JSON.stringify(st));
    } catch {}
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function playRelaxSound(kind, isSoundOn) {
    if (!isSoundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!window._relaxAudioCtx) window._relaxAudioCtx = new Ctx();
      const ctx = window._relaxAudioCtx;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const now = ctx.currentTime;

      if (kind === "fish") {
        // Warm hollow wooden knock
        const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
        o1.type = "sine";
        o1.frequency.setValueAtTime(520, now);
        o1.frequency.exponentialRampToValueAtTime(240, now + 0.085);
        o2.type = "triangle";
        o2.frequency.setValueAtTime(860, now);
        o2.frequency.exponentialRampToValueAtTime(340, now + 0.05);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.2, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        o1.connect(g); o2.connect(g); g.connect(ctx.destination);
        o1.start(now); o2.start(now); o1.stop(now + 0.15); o2.stop(now + 0.15);
      } else if (kind === "pop") {
        // Short soft bubble pop
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        const base = 360 + Math.random() * 160;
        o.frequency.setValueAtTime(base, now);
        o.frequency.exponentialRampToValueAtTime(base * 2.1, now + 0.045);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.07);
      } else if (kind === "laugh") {
        // Cute cheerful 3-note giggle chirp
        [520, 660, 740].forEach((f, i) => {
          const t = now + i * 0.075;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sine";
          o.frequency.setValueAtTime(f, t);
          o.frequency.exponentialRampToValueAtTime(f * 1.18, t + 0.055);
          g.gain.setValueAtTime(0.09, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.068);
          o.connect(g); g.connect(ctx.destination);
          o.start(t); o.stop(t + 0.075);
        });
      } else if (kind === "wave") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(480, now);
        o.frequency.exponentialRampToValueAtTime(760, now + 0.09);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.12);
      } else if (kind === "kick") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(300, now);
        o.frequency.exponentialRampToValueAtTime(460, now + 0.08);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.11);
      } else if (kind === "pat") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(390, now);
        o.frequency.exponentialRampToValueAtTime(520, now + 0.08);
        g.gain.setValueAtTime(0.07, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.13);
      }
    } catch {}
  }

  const rState = {
    tab: "fish", // fish | bubble | frog
    bubbles: Array(BUBBLE_COUNT).fill(false),
    frogLine: "点点小蛙的肚子、手或脚试试",
    frogMood: "idle",
    stats: loadStats()
  };

  function renderFrogSvg(isLaugh) {
    // 100% original rounded chubby yellow-green frog mascot
    const eyes = isLaugh
      ? `<path d="M84 82 Q92 73 100 82" fill="none" stroke="#2f3f36" stroke-width="3.6" stroke-linecap="round"/>
         <path d="M120 82 Q128 73 136 82" fill="none" stroke="#2f3f36" stroke-width="3.6" stroke-linecap="round"/>`
      : `<circle cx="92" cy="80" r="6" fill="#2f3f36"/><circle cx="90" cy="78" r="2" fill="#fff"/>
         <circle cx="128" cy="80" r="6" fill="#2f3f36"/><circle cx="126" cy="78" r="2" fill="#fff"/>`;
    const mouth = isLaugh
      ? `<path d="M90 100 Q110 124 130 100 Z" fill="#e57a6f" stroke="#2f3f36" stroke-width="3" stroke-linejoin="round"/>
         <path d="M98 110 Q110 116 122 110" fill="none" stroke="#f7b2a8" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M98 100 Q110 108 122 100" fill="none" stroke="#2f3f36" stroke-width="3.2" stroke-linecap="round"/>`;

    return `
      <svg id="frog-svg" class="frog-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="互动小蛙">
        <!-- Soft floor shadow -->
        <ellipse cx="110" cy="196" rx="58" ry="10" fill="#e1ebe7"/>

        <!-- Left & Right Feet (clickable) -->
        <g id="frog-foot-l" class="frog-part frog-foot-l" tabindex="0">
          <ellipse cx="82" cy="184" rx="22" ry="12" fill="#a5d694" stroke="#466842" stroke-width="2.6"/>
          <circle cx="67" cy="183" r="4" fill="#a5d694" stroke="#466842" stroke-width="2.2"/>
          <circle cx="77" cy="175" r="4" fill="#a5d694" stroke="#466842" stroke-width="2.2"/>
          <rect x="52" y="164" width="52" height="38" fill="transparent"/>
        </g>
        <g id="frog-foot-r" class="frog-part frog-foot-r" tabindex="0">
          <ellipse cx="138" cy="184" rx="22" ry="12" fill="#a5d694" stroke="#466842" stroke-width="2.6"/>
          <circle cx="153" cy="183" r="4" fill="#a5d694" stroke="#466842" stroke-width="2.2"/>
          <circle cx="143" cy="175" r="4" fill="#a5d694" stroke="#466842" stroke-width="2.2"/>
          <rect x="116" y="164" width="52" height="38" fill="transparent"/>
        </g>

        <!-- Body group (squeezes on laugh) -->
        <g id="frog-body-grp" class="frog-body-grp">
          <!-- Left & Right Arms/Paws (clickable) -->
          <g id="frog-hand-l" class="frog-part frog-hand-l" tabindex="0">
            <ellipse cx="52" cy="134" rx="18" ry="12" transform="rotate(28 52 134)" fill="#bce29e" stroke="#466842" stroke-width="2.6"/>
            <circle cx="38" cy="127" r="4.5" fill="#bce29e" stroke="#466842" stroke-width="2.2"/>
            <rect x="20" y="106" width="48" height="52" fill="transparent"/>
          </g>
          <g id="frog-hand-r" class="frog-part frog-hand-r" tabindex="0">
            <ellipse cx="168" cy="134" rx="18" ry="12" transform="rotate(-28 168 134)" fill="#bce29e" stroke="#466842" stroke-width="2.6"/>
            <circle cx="182" cy="127" r="4.5" fill="#bce29e" stroke="#466842" stroke-width="2.2"/>
            <rect x="152" y="106" width="48" height="52" fill="transparent"/>
          </g>

          <!-- Main round body -->
          <ellipse cx="110" cy="136" rx="58" ry="50" fill="#bce29e" stroke="#466842" stroke-width="2.8"/>

          <!-- Belly (clickable) -->
          <g id="frog-belly" class="frog-part" tabindex="0">
            <ellipse cx="110" cy="144" rx="40" ry="33" fill="#fff7d6" stroke="#d8cfa6" stroke-width="1.8"/>
            <ellipse cx="110" cy="144" rx="42" ry="35" fill="transparent"/>
          </g>

          <!-- Head (clickable) -->
          <g id="frog-head" class="frog-part" tabindex="0">
            <circle cx="88" cy="64" r="18" fill="#bce29e" stroke="#466842" stroke-width="2.8"/>
            <circle cx="132" cy="64" r="18" fill="#bce29e" stroke="#466842" stroke-width="2.8"/>
            <ellipse cx="110" cy="88" rx="48" ry="36" fill="#bce29e" stroke="#466842" stroke-width="2.8"/>
            <!-- cover inner seam -->
            <ellipse cx="110" cy="86" rx="45" ry="33" fill="#bce29e"/>
            <circle cx="88" cy="66" r="15.5" fill="#bce29e"/>
            <circle cx="132" cy="66" r="15.5" fill="#bce29e"/>
            <!-- cheeks -->
            <ellipse cx="76" cy="96" rx="8" ry="5" fill="#f7c2b9" opacity="0.8"/>
            <ellipse cx="144" cy="96" rx="8" ry="5" fill="#f7c2b9" opacity="0.8"/>
            <!-- eyes & mouth -->
            ${eyes}
            ${mouth}
          </g>
        </g>
      </svg>`;
  }

  function renderWoodfishSvg() {
    return `
      <svg class="fish-svg" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="电子木鱼">
        <ellipse cx="108" cy="144" rx="70" ry="12" fill="#e1e8e5"/>
        <!-- Wooden fish body -->
        <g id="fish-body" class="fish-body">
          <path d="M40 98 C38 56, 72 34, 118 36 C158 38, 180 62, 180 96 C180 128, 152 142, 108 142 C66 142, 42 126, 40 98 Z" fill="#c9935f" stroke="#5b3d22" stroke-width="3"/>
          <path d="M56 76 C70 50, 102 44, 134 49" fill="none" stroke="#e4b98c" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
          <path d="M44 102 L126 102" fill="none" stroke="#5b3d22" stroke-width="7" stroke-linecap="round"/>
          <circle cx="128" cy="102" r="9.5" fill="#5b3d22"/>
          <circle cx="156" cy="84" r="5" fill="#8b5e34"/>
        </g>
        <!-- Mallet -->
        <g id="fish-mallet" class="fish-mallet">
          <line x1="120" y1="30" x2="196" y2="10" stroke="#7a512a" stroke-width="6" stroke-linecap="round"/>
          <circle cx="118" cy="31" r="10.5" fill="#e6c49a" stroke="#5b3d22" stroke-width="2.5"/>
        </g>
      </svg>`;
  }

  function renderView(container, ctx) {
    const { isSoundOn, onBack, onClickSound } = ctx;
    const stats = rState.stats;

    const header = `
      <div class="hub-header">
        <div>
          <h2 class="hub-title">休闲解压</h2>
          <p class="hub-sub">学习间隙放松 2 分钟的小工具，数据仅存本机</p>
        </div>
        <button class="btn-icon" id="relax-back-menu" type="button">‹ 功能</button>
      </div>`;

    const tabs = `
      <div class="studio-tabs">
        <button class="studio-tab ${rState.tab === "fish" ? "active" : ""}" data-rtab="fish" type="button">电子木鱼</button>
        <button class="studio-tab ${rState.tab === "bubble" ? "active" : ""}" data-rtab="bubble" type="button">捏泡泡纸</button>
        <button class="studio-tab ${rState.tab === "frog" ? "active" : ""}" data-rtab="frog" type="button">值班小蛙</button>
      </div>`;

    let body = "";
    if (rState.tab === "fish") {
      const m = stats.fishMode;
      body = `
        <div class="relax-stage">
          <div class="relax-mode-row">
            <button class="relax-chip ${m === "merit" ? "active" : ""}" data-fmode="merit" type="button">功德</button>
            <button class="relax-chip ${m === "sanity" ? "active" : ""}" data-fmode="sanity" type="button">理智</button>
            <button class="relax-chip ${m === "luck" ? "active" : ""}" data-fmode="luck" type="button">好运</button>
          </div>
          <div class="fish-hit-area" id="fish-tap" role="button" tabindex="0" aria-label="敲一下木鱼">
            <div class="fish-float-layer" id="fish-float-layer"></div>
            ${renderWoodfishSvg()}
            <div class="relax-tap-hint">点击木鱼敲一下</div>
          </div>
          <div class="relax-stat-line">
            <span>今日 <strong id="fish-today">${stats.fishToday}</strong></span>
            <span>累计 <strong id="fish-total">${stats.fishTotal}</strong></span>
          </div>
        </div>
        <div class="mem-link-row">
          <span style="font-size:12px;color:var(--muted);">轻点即可发声，静音开关同步生效</span>
          <button class="mem-text-btn" id="fish-reset-today" type="button">清零今日</button>
        </div>`;
    } else if (rState.tab === "bubble") {
      const popped = rState.bubbles.filter(Boolean).length;
      const gridHtml = rState.bubbles.map((isPop, idx) =>
        `<button class="bubble-dot ${isPop ? "popped" : ""}" data-bidx="${idx}" type="button" aria-label="泡泡 ${idx + 1}" ${isPop ? "disabled" : ""}></button>`
      ).join("");
      body = `
        <div class="relax-stage">
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:12.5px;color:var(--muted);">
            <span>本张已捏 <strong id="bubble-progress">${popped}</strong> / ${BUBBLE_COUNT}</span>
            <span>累计 <strong id="bubble-total">${stats.bubbleTotal}</strong></span>
          </div>
          <div class="bubble-grid" id="bubble-grid">${gridHtml}</div>
          <button class="btn ${popped >= BUBBLE_COUNT ? "btn-primary" : "btn-secondary"} btn-full" id="bubble-refill" type="button" style="margin-top:14px;">再铺一张</button>
        </div>`;
    } else {
      body = `
        <div class="relax-stage">
          <div class="frog-bubble" id="frog-line">${escapeHtmlLocal(rState.frogLine)}</div>
          <div class="frog-wrap" id="frog-wrap">
            ${renderFrogSvg(rState.frogMood === "laugh")}
          </div>
          <div class="relax-tap-hint" style="margin-top:4px;">点肚子笑 · 点手举爪 · 点脚蹬腿 · 点头放松</div>
          <div class="relax-stat-line">
            <span>今日互动 <strong id="frog-today">${stats.frogToday}</strong></span>
            <span>累计 <strong id="frog-total">${stats.frogTotal}</strong></span>
          </div>
        </div>`;
    }

    const footnote = `<p style="font-size:11.5px;color:var(--muted);margin:14px 0 0;line-height:1.5;">本模块所有图形与音效均为原创简化实现，非任何商业游戏或第三方 IP 复刻。</p>`;
    container.innerHTML = `${header}${tabs}${body}${footnote}`;

    document.getElementById("relax-back-menu").onclick = () => {
      if (onClickSound) onClickSound();
      if (onBack) onBack();
    };
    container.querySelectorAll(".studio-tab").forEach(btn => {
      btn.onclick = () => {
        if (onClickSound) onClickSound();
        rState.tab = btn.dataset.rtab;
        renderView(container, ctx);
      };
    });

    if (rState.tab === "fish") bindFishEvents(container, isSoundOn, onClickSound);
    else if (rState.tab === "bubble") bindBubbleEvents(container, ctx);
    else bindFrogEvents(container, isSoundOn);
  }

  function escapeHtmlLocal(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function bindFishEvents(container, isSoundOn, onClickSound) {
    container.querySelectorAll(".relax-chip").forEach(btn => {
      btn.onclick = () => {
        if (onClickSound) onClickSound();
        rState.stats.fishMode = btn.dataset.fmode;
        saveStats(rState.stats);
        container.querySelectorAll(".relax-chip").forEach(b => b.classList.toggle("active", b.dataset.fmode === rState.stats.fishMode));
      };
    });

    const tapEl = document.getElementById("fish-tap");
    const bodyEl = document.getElementById("fish-body");
    const malletEl = document.getElementById("fish-mallet");
    const layer = document.getElementById("fish-float-layer");
    const todayEl = document.getElementById("fish-today");
    const totalEl = document.getElementById("fish-total");

    const hit = () => {
      rState.stats.fishToday++;
      rState.stats.fishTotal++;
      saveStats(rState.stats);
      todayEl.textContent = rState.stats.fishToday;
      totalEl.textContent = rState.stats.fishTotal;
      playRelaxSound("fish", isSoundOn());

      if (bodyEl) {
        bodyEl.classList.remove("knock");
        void bodyEl.offsetWidth;
        bodyEl.classList.add("knock");
      }
      if (malletEl) {
        malletEl.classList.remove("strike");
        void malletEl.offsetWidth;
        malletEl.classList.add("strike");
      }
      if (layer) {
        const span = document.createElement("span");
        span.className = "fish-float-txt";
        span.textContent = pick(FISH_WORDS[rState.stats.fishMode] || FISH_WORDS.merit);
        span.style.left = `${40 + Math.random() * 20}%`;
        layer.appendChild(span);
        setTimeout(() => span.remove(), 820);
      }
    };

    tapEl.onclick = hit;
    tapEl.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } };

    document.getElementById("fish-reset-today").onclick = () => {
      rState.stats.fishToday = 0;
      saveStats(rState.stats);
      todayEl.textContent = "0";
    };
  }

  function bindBubbleEvents(container, ctx) {
    const progEl = document.getElementById("bubble-progress");
    const totalEl = document.getElementById("bubble-total");
    const refillBtn = document.getElementById("bubble-refill");

    container.querySelectorAll(".bubble-dot").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.bidx);
        if (rState.bubbles[idx]) return;
        rState.bubbles[idx] = true;
        rState.stats.bubbleTotal++;
        saveStats(rState.stats);
        btn.classList.add("popped");
        btn.disabled = true;
        playRelaxSound("pop", ctx.isSoundOn());
        const popped = rState.bubbles.filter(Boolean).length;
        progEl.textContent = popped;
        totalEl.textContent = rState.stats.bubbleTotal;
        if (popped >= BUBBLE_COUNT) {
          refillBtn.className = "btn btn-primary btn-full";
        }
      };
    });

    refillBtn.onclick = () => {
      rState.bubbles = Array(BUBBLE_COUNT).fill(false);
      if (ctx.onClickSound) ctx.onClickSound();
      renderView(container, ctx);
    };
  }

  function bindFrogEvents(container, isSoundOn) {
    const wrap = document.getElementById("frog-wrap");
    const lineEl = document.getElementById("frog-line");
    const todayEl = document.getElementById("frog-today");
    const totalEl = document.getElementById("frog-total");
    let timer = null;

    const trigger = (part, soundKind, animClass, laughMode = false) => {
      rState.stats.frogToday++;
      rState.stats.frogTotal++;
      saveStats(rState.stats);
      todayEl.textContent = rState.stats.frogToday;
      totalEl.textContent = rState.stats.frogTotal;

      rState.frogLine = pick(FROG_LINES[part]);
      rState.frogMood = laughMode ? "laugh" : "idle";
      playRelaxSound(soundKind, isSoundOn());

      // Re-render SVG only when switching laugh/idle face so transitions stay crisp
      if (wrap) wrap.innerHTML = renderFrogSvg(laughMode);
      if (lineEl) lineEl.textContent = rState.frogLine;

      const svg = document.getElementById("frog-svg");
      if (svg) {
        svg.classList.remove("anim-belly", "anim-hand-l", "anim-hand-r", "anim-foot-l", "anim-foot-r", "anim-head");
        void svg.offsetWidth;
        svg.classList.add(animClass);
      }
      rebindParts();

      clearTimeout(timer);
      timer = setTimeout(() => {
        if (laughMode && document.getElementById("frog-wrap")) {
          rState.frogMood = "idle";
          const curWrap = document.getElementById("frog-wrap");
          if (curWrap) {
            curWrap.innerHTML = renderFrogSvg(false);
            rebindParts();
          }
        }
      }, 950);
    };

    function rebindParts() {
      const bind = (id, part, sound, anim, laugh) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.onclick = e => { e.stopPropagation(); trigger(part, sound, anim, laugh); };
      };
      bind("frog-belly", "belly", "laugh", "anim-belly", true);
      bind("frog-hand-l", "handL", "wave", "anim-hand-l", false);
      bind("frog-hand-r", "handR", "wave", "anim-hand-r", false);
      bind("frog-foot-l", "footL", "kick", "anim-foot-l", false);
      bind("frog-foot-r", "footR", "kick", "anim-foot-r", false);
      bind("frog-head", "head", "pat", "anim-head", false);
    }

    rebindParts();
  }

  window.RELAX_MODULE = {
    renderView,
    setTab(tab) {
      if (["fish", "bubble", "frog"].includes(tab)) rState.tab = tab;
    }
  };
})();
