/* =========================================================
 * 《疯狂急诊室》720×1080「锦旗战报分享图」纯原生 Canvas 渲染器 (v1.0.0)
 * - 独立隔离运行，不依赖也不修改主站 index.html / poster.js
 * - 底框优先使用 assets/er/er-flag-frame.webp，加载失败自动纯 Canvas 兜底
 * - 支持「带二维码 / 无码纯享版」一键切换（复用本地 qr-code.png）
 * ========================================================= */
(function () {
  const FRAME_SRC = "assets/er/er-flag-frame.webp?v=1.0.0";
  const QR_SRC = "qr-code.png";

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const str = String(text || "").trim();
    if (!str) return [];
    const lines = [];
    let cur = "";
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const next = cur + ch;
      if (ctx.measureText(next).width > maxWidth && cur.length > 0) {
        lines.push(cur);
        cur = ch;
        if (lines.length >= maxLines - 1) {
          let tail = str.slice(i);
          while (tail.length > 1 && ctx.measureText(tail + "…").width > maxWidth) {
            tail = tail.slice(0, -1);
          }
          lines.push(tail.length < str.slice(i).length ? tail + "…" : tail);
          return lines;
        }
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function loadImg(src) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
      setTimeout(reject, 2200);
    });
  }

  function drawFallbackFrame(ctx) {
    const W = 720, H = 1080;
    ctx.fillStyle = "#f1efe8";
    ctx.fillRect(0, 0, W, H);

    // Top cord + rod
    ctx.strokeStyle = "#18211f";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(140, 82);
    ctx.lineTo(360, 26);
    ctx.lineTo(580, 82);
    ctx.stroke();

    ctx.fillStyle = "#b86a1f";
    roundRect(ctx, 38, 76, W - 76, 22, 8);
    ctx.fill();
    ctx.stroke();

    // Red silk pennant body
    ctx.fillStyle = "#c93b2b";
    ctx.beginPath();
    ctx.moveTo(44, 98);
    ctx.lineTo(W - 44, 98);
    ctx.lineTo(W - 44, 956);
    ctx.lineTo(W / 2, 1004);
    ctx.lineTo(44, 956);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#18211f";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Inner amber rule
    ctx.strokeStyle = "#f2c14e";
    ctx.lineWidth = 5;
    ctx.strokeRect(70, 124, W - 140, 806);

    // Empty archival cream panel
    ctx.fillStyle = "#f1efe8";
    ctx.fillRect(90, 144, W - 180, 766);
    ctx.strokeStyle = "#18211f";
    ctx.lineWidth = 4;
    ctx.strokeRect(90, 144, W - 180, 766);
  }

  function pickVerdict(score, saved, maxCombo) {
    if (maxCombo >= 10 || score >= 1500) return { title: "急诊镇科神手", roast: "室颤见你都自己开机除颤" };
    if (maxCombo >= 6 || score >= 900) return { title: "主任附体主力", roast: "手比脑快，稳到医务科绕道" };
    if (saved >= 8) return { title: "夜班扛把子", roast: "冰美式注入，准点吃饭在望" };
    if (saved >= 4) return { title: "稳重规培新人", roast: "踩坑不多，离下班又近一步" };
    return { title: "刚进诊室小白", roast: "先别慌，摸两下木鱼再来一局" };
  }

  async function renderPosterCanvas(data) {
    const withQr = data.withQr !== false;
    const c = document.createElement("canvas");
    c.width = 720;
    c.height = 1080;
    const ctx = c.getContext("2d");

    // 1. Base Pennant Frame (WebP with pure-Canvas fallback)
    let frameImg = null;
    try { frameImg = await loadImg(FRAME_SRC); } catch {}
    if (frameImg) {
      ctx.drawImage(frameImg, 0, 0, 720, 1080);
    } else {
      drawFallbackFrame(ctx);
    }

    const cx = 360;
    const verdict = pickVerdict(Number(data.score) || 0, Number(data.saved) || 0, Number(data.maxCombo) || 0);

    // 2. Top Subtitle Pill
    ctx.fillStyle = "#e5efec";
    roundRect(ctx, cx - 150, 190, 300, 36, 6);
    ctx.fill();
    ctx.strokeStyle = "#0f4c43";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#0f4c43";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("疯狂急诊室 · 锦旗战报", cx, 215);

    ctx.fillStyle = "#5a6663";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(`${data.dateStr || ""} · ${data.modeLabel || "3 分钟速通"}`, cx, 254);

    // Dashed divider
    ctx.strokeStyle = "#c8cfc9";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(138, 276);
    ctx.lineTo(582, 276);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Banner Title (Huge crimson silkscreen stamp!)
    ctx.fillStyle = "#c93b2b";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(data.isNew ? "★ 新解锁锦旗 ★" : "本局获得锦旗", cx, 314);

    const bTitle = String(data.bannerTitle || "妙手回春");
    ctx.fillStyle = "#c93b2b";
    ctx.font = bTitle.length > 5 ? "900 44px sans-serif" : "900 54px sans-serif";
    ctx.fillText(bTitle, cx, 376);

    // Small tilted rarity stamp
    ctx.save();
    ctx.translate(cx + 150, 318);
    ctx.rotate(0.08);
    const rarTxt = String(data.bannerRarity || "普通");
    ctx.fillStyle = "#fbece8";
    roundRect(ctx, -38, -14, 76, 28, 4);
    ctx.fill();
    ctx.strokeStyle = "#c93b2b";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#c93b2b";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText(rarTxt, 0, 6);
    ctx.restore();

    ctx.fillStyle = "#18211f";
    ctx.font = "bold 19px sans-serif";
    const descLines = wrapLines(ctx, data.bannerDesc || verdict.roast, 420, 1);
    ctx.fillText(descLines[0] || "", cx, 416);

    // Divider
    ctx.strokeStyle = "#c8cfc9";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(138, 444);
    ctx.lineTo(582, 444);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Giant Score
    ctx.fillStyle = "#5a6663";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText("本局急诊得分", cx, 480);

    ctx.fillStyle = "#0f4c43";
    ctx.font = "900 78px sans-serif";
    ctx.fillText(String(data.score ?? 0), cx, 554);

    // 5. Three Metric Boxes
    const metrics = [
      [String(data.saved ?? 0), "接诊人数"],
      [`×${data.maxCombo ?? 0}`, "最高连击"],
      [`Lv.${data.level ?? 1}`, "科室声望"]
    ];
    metrics.forEach((m, i) => {
      const mx = 135 + i * 154;
      ctx.fillStyle = "#fbfaf4";
      roundRect(ctx, mx, 582, 142, 86, 8);
      ctx.fill();
      ctx.strokeStyle = "#18211f";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = i === 1 ? "#c93b2b" : "#18211f";
      ctx.font = "900 32px sans-serif";
      ctx.fillText(m[0], mx + 71, 628);
      ctx.fillStyle = "#5a6663";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(m[1], mx + 71, 654);
    });

    // 6. Verdict Pill Strip
    ctx.fillStyle = "#fdf3d4";
    roundRect(ctx, 135, 686, 450, 68, 8);
    ctx.fill();
    ctx.strokeStyle = "#b86a1f";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#7d4510";
    ctx.font = "900 20px sans-serif";
    ctx.fillText(`评定：${verdict.title}`, cx, 715);
    ctx.fillStyle = "#18211f";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(verdict.roast, cx, 741);

    // 7. Footer (Optional QR Code)
    if (withQr) {
      let qrImg = null;
      try { qrImg = await loadImg(QR_SRC); } catch {}
      if (qrImg) {
        ctx.fillStyle = "#fff";
        roundRect(ctx, 150, 772, 92, 92, 8);
        ctx.fill();
        ctx.strokeStyle = "#18211f";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.drawImage(qrImg, 156, 778, 80, 80);

        ctx.textAlign = "left";
        ctx.fillStyle = "#18211f";
        ctx.font = "900 21px sans-serif";
        ctx.fillText("扫码 3 分钟爽一局急诊", 258, 804);
        ctx.fillStyle = "#0f4c43";
        ctx.font = "bold 19px sans-serif";
        ctx.fillText("doctor-game.pages.dev", 258, 832);
        ctx.fillStyle = "#6c7874";
        ctx.font = "15px sans-serif";
        ctx.fillText("无广告 · 公益医学风味小游戏", 258, 856);
      } else {
        ctx.textAlign = "center";
        ctx.fillStyle = "#18211f";
        ctx.font = "900 22px sans-serif";
        ctx.fillText("doctor-game.pages.dev", cx, 818);
        ctx.fillStyle = "#6c7874";
        ctx.font = "16px sans-serif";
        ctx.fillText("无广告 · 公益医学风味小游戏", cx, 846);
      }
    } else {
      ctx.textAlign = "center";
      ctx.fillStyle = "#18211f";
      ctx.font = "900 21px sans-serif";
      ctx.fillText("纯享无码版 · 急诊值班纪念", cx, 808);
      ctx.fillStyle = "#0f4c43";
      ctx.font = "bold 19px sans-serif";
      ctx.fillText("《疯狂急诊室》", cx, 838);
      ctx.fillStyle = "#6c7874";
      ctx.font = "15px sans-serif";
      ctx.fillText("公益免费 · 无广告", cx, 862);
    }

    // Disclaimer at bottom of cream panel
    ctx.textAlign = "center";
    ctx.fillStyle = "#7b8480";
    ctx.font = "13px sans-serif";
    ctx.fillText("娱乐简化机制，仅供参考，不构成正式医疗建议", cx, 892);

    return c.toDataURL("image/png");
  }

  function openModal(options) {
    const { modalRoot, data, onToast } = options;
    let withQr = true;

    modalRoot.innerHTML = `
      <div class="er-mask" id="er-poster-mask"><div class="er-modal" style="max-width:420px;max-height:92vh;overflow-y:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
          <h3 style="margin:0;font-size:17px;text-align:left;">锦旗战报分享图</h3>
          <button class="er-chip-btn" id="er-poster-close" type="button">关闭</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--ink);background:var(--bg);border:1.5px solid var(--ink);border-radius:8px;padding:7px 10px;margin-bottom:10px;cursor:pointer;">
          <input type="checkbox" id="er-poster-qr" checked style="width:16px;height:16px;accent-color:#0f4c43;cursor:pointer;" />
          <span>带二维码（取消勾选可导出无码纯享版）</span>
        </label>
        <div id="er-poster-slot" style="text-align:center;min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;">
          <div style="font-size:13px;color:var(--muted);">战报绘制中…</div>
        </div>
      </div></div>`;

    const draw = async () => {
      const slot = document.getElementById("er-poster-slot");
      if (!slot) return;
      slot.innerHTML = `<div style="font-size:13px;color:var(--muted);padding:30px 0;">正在绘制锦旗战报…</div>`;
      try {
        const url = await renderPosterCanvas({ ...data, withQr });
        const tag = withQr ? "带码版" : "无码纯享版";
        slot.innerHTML = `
          <img src="${url}" alt="锦旗战报分享图" style="width:100%;max-width:300px;border-radius:8px;border:2px solid #18211f;box-shadow:0 4px 0 rgba(24,33,31,0.18);display:block;margin:0 auto 10px;" />
          <a class="er-btn-primary" href="${url}" download="疯狂急诊室-锦旗战报-${esc(tag)}.png" style="display:block;text-decoration:none;text-align:center;margin:0 0 6px;padding:11px;font-size:14.5px;">下载 PNG（${esc(tag)}）</a>
          <div style="font-size:11.5px;color:var(--muted);">手机端长按上方图片即可保存到相册</div>`;
        if (onToast) onToast(`战报已生成（${tag}）`);
      } catch {
        slot.innerHTML = `<div style="font-size:13px;color:var(--red);padding:20px 0;">生成失败，请重试。</div>`;
      }
    };

    const close = () => { modalRoot.innerHTML = ""; };
    document.getElementById("er-poster-close").onclick = close;
    document.getElementById("er-poster-mask").onclick = e => { if (e.target.id === "er-poster-mask") close(); };
    document.getElementById("er-poster-qr").onchange = e => {
      withQr = Boolean(e.target.checked);
      draw();
    };

    draw();
  }

  window.ER_POSTER = { renderPosterCanvas, openModal };
})();
