/* =========================================================
 * 休闲解压模块 — 轻量减压小工具集 (V1.2.0)
 * 注：奶蛙（naiwa-*.jpg）素材来自网络公开传播二创，仅作非盈利趣味互动展示；与 ZipZipPipe 表情包一致，如有版权疑问请联系删除。
 * ========================================================= */
(function () {
  const RELAX_KEY = "doctor_game_relax_v1";
  const BUBBLE_COUNT = 30;
  const NAIWA_IMGS = {
    idle: "naiwa-idle.jpg",
    laugh: "naiwa-laugh.jpg",
    sit: "naiwa-sit.jpg"
  };

  // Preload Naiwa poses once so switching is instant with zero flash
  window._naiwaPreload = [];
  Object.values(NAIWA_IMGS).forEach(src => {
    const im = new Image();
    im.onload = () => { if (im.decode) im.decode().catch(() => {}); };
    im.src = src;
    window._naiwaPreload.push(im);
  });

  const FISH_WORDS = {
    merit: ["功德 +1", "心态 +1", "平安 +1"],
    sanity: ["理智 +1", "情绪稳住 +1", "不生气 +1"],
    luck: ["执医稳过 +1", "少收急诊 +1", "顺利下班 +1"]
  };

  const NAIWA_LINES = {
    belly: ["哈哈哈哈，肚皮痒痒", "笑得停不下来了", "笑一笑，松一口气", "今天也要开心呀"],
    hands: ["爪爪举高高", "击个掌，辛苦啦", "歇两分钟再背吧"],
    feet: ["蹬蹬小脚丫", "久坐记得起来走两步", "哒哒哒～"],
    head: ["托腮陪你发会儿呆", "摸摸头，今天已经很棒了", "眨眨眼，看看远处"]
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
    tab: "fish", // fish | bubble | naiwa
    bubbles: Array(BUBBLE_COUNT).fill(false),
    naiwaLine: "点点奶蛙的肚子、手、脚或头试试",
    naiwaPose: "idle",
    stats: loadStats()
  };

  function renderWoodfishSvg() {
    return `
      <svg class="fish-svg" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="电子木鱼">
        <ellipse cx="108" cy="144" rx="70" ry="12" fill="#e1e8e5"/>
        <g id="fish-body" class="fish-body">
          <path d="M40 98 C38 56, 72 34, 118 36 C158 38, 180 62, 180 96 C180 128, 152 142, 108 142 C66 142, 42 126, 40 98 Z" fill="#c9935f" stroke="#5b3d22" stroke-width="3"/>
          <path d="M56 76 C70 50, 102 44, 134 49" fill="none" stroke="#e4b98c" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
          <path d="M44 102 L126 102" fill="none" stroke="#5b3d22" stroke-width="7" stroke-linecap="round"/>
          <circle cx="128" cy="102" r="9.5" fill="#5b3d22"/>
          <circle cx="156" cy="84" r="5" fill="#8b5e34"/>
        </g>
        <g id="fish-mallet" class="fish-mallet">
          <line x1="120" y1="30" x2="196" y2="10" stroke="#7a512a" stroke-width="6" stroke-linecap="round"/>
          <circle cx="118" cy="31" r="10.5" fill="#e6c49a" stroke="#5b3d22" stroke-width="2.5"/>
        </g>
      </svg>`;
  }

  function escapeHtmlLocal(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function renderView(container, ctx) {
    const { isSoundOn, onBack, onClickSound } = ctx;
    const stats = rState.stats;

    const header = `
      <div class="hub-header">
        <div>
          <h2 class="hub-title">休闲解压</h2>
          <p class="hub-sub">学累了歇 2 分钟，数据仅存本机</p>
        </div>
        <button class="btn-icon" id="relax-back-menu" type="button">‹ 功能</button>
      </div>`;

    const tabs = `
      <div class="studio-tabs">
        <button class="studio-tab ${rState.tab === "fish" ? "active" : ""}" data-rtab="fish" type="button">电子木鱼</button>
        <button class="studio-tab ${rState.tab === "bubble" ? "active" : ""}" data-rtab="bubble" type="button">捏泡泡纸</button>
        <button class="studio-tab ${rState.tab === "naiwa" ? "active" : ""}" data-rtab="naiwa" type="button">奶蛙</button>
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
          <span style="font-size:12px;color:var(--muted);">静音开关与全局同步</span>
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
      const imgSrc = NAIWA_IMGS[rState.naiwaPose] || NAIWA_IMGS.idle;
      body = `
        <div class="relax-stage">
          <div class="naiwa-bubble" id="naiwa-line">${escapeHtmlLocal(rState.naiwaLine)}</div>
          <div class="naiwa-stage" id="naiwa-stage">
            <img class="naiwa-img" id="naiwa-img" src="${imgSrc}" alt="奶蛙" />
            <button class="naiwa-hot head" data-npart="head" type="button" aria-label="摸摸奶蛙的头"></button>
            <button class="naiwa-hot hands" data-npart="hands" type="button" aria-label="戳戳奶蛙的手"></button>
            <button class="naiwa-hot belly" data-npart="belly" type="button" aria-label="揉揉奶蛙的肚子"></button>
            <button class="naiwa-hot feet" data-npart="feet" type="button" aria-label="点点奶蛙的脚"></button>
          </div>
          <div class="naiwa-quick-row">
            <button class="relax-chip naiwa-qbtn" data-npart="head" type="button">摸头</button>
            <button class="relax-chip naiwa-qbtn" data-npart="belly" type="button">揉肚子</button>
            <button class="relax-chip naiwa-qbtn" data-npart="hands" type="button">戳爪爪</button>
            <button class="relax-chip naiwa-qbtn" data-npart="feet" type="button">点小脚</button>
          </div>
          <div class="relax-stat-line">
            <span>今日互动 <strong id="naiwa-today">${stats.frogToday}</strong></span>
            <span>累计 <strong id="naiwa-total">${stats.frogTotal}</strong></span>
          </div>
        </div>`;
    }

    const footnote = `<p style="font-size:11.5px;color:var(--muted);margin:14px 0 0;line-height:1.5;">电子木鱼与捏泡泡纸为原创简化工具；奶蛙（naiwa-*.jpg）素材为网络公开传播二创，仅作非盈利趣味互动展示，不代表商业授权，如有版权疑问请通过页脚联系删除。</p>`;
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

    if (rState.tab === "fish") bindFishEvents(container, isSoundOn, onClickSound, ctx.onFishTap);
    else if (rState.tab === "bubble") bindBubbleEvents(container, ctx);
    else bindNaiwaEvents(container, isSoundOn);
  }

  function bindFishEvents(container, isSoundOn, onClickSound, onFishTap) {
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
      if (typeof onFishTap === "function") onFishTap(rState.stats.fishToday, rState.stats.fishTotal);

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

  function bindNaiwaEvents(container, isSoundOn) {
    const stageEl = document.getElementById("naiwa-stage");
    const imgEl = document.getElementById("naiwa-img");
    const lineEl = document.getElementById("naiwa-line");
    const todayEl = document.getElementById("naiwa-today");
    const totalEl = document.getElementById("naiwa-total");
    let resetTimer = null;

    const trigger = (part) => {
      rState.stats.frogToday++;
      rState.stats.frogTotal++;
      saveStats(rState.stats);
      todayEl.textContent = rState.stats.frogToday;
      totalEl.textContent = rState.stats.frogTotal;

      const config = {
        belly: { pose: "laugh", sound: "laugh", anim: "anim-belly", resetMs: 1300 },
        head: { pose: "sit", sound: "pat", anim: "anim-head", resetMs: 1500 },
        hands: { pose: "sit", sound: "wave", anim: "anim-hands", resetMs: 1200 },
        feet: { pose: "idle", sound: "kick", anim: "anim-feet", resetMs: 700 }
      }[part] || { pose: "idle", sound: "pat", anim: "anim-head", resetMs: 1000 };

      rState.naiwaPose = config.pose;
      rState.naiwaLine = pick(NAIWA_LINES[part] || NAIWA_LINES.belly);

      if (imgEl) imgEl.src = NAIWA_IMGS[config.pose];
      if (lineEl) lineEl.textContent = rState.naiwaLine;
      playRelaxSound(config.sound, isSoundOn());

      if (stageEl) {
        stageEl.classList.remove("anim-belly", "anim-hands", "anim-feet", "anim-head");
        void stageEl.offsetWidth;
        stageEl.classList.add(config.anim);
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        const curImg = document.getElementById("naiwa-img");
        if (curImg) {
          rState.naiwaPose = "idle";
          curImg.src = NAIWA_IMGS.idle;
        }
      }, config.resetMs);
    };

    container.querySelectorAll("[data-npart]").forEach(btn => {
      btn.onclick = () => trigger(btn.dataset.npart);
    });
  }

  window.RELAX_MODULE = {
    renderView,
    setTab(tab) {
      if (["fish", "bubble", "naiwa"].includes(tab)) rState.tab = tab;
    }
  };
})();
