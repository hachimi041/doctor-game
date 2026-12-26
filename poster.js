/* =========================================================
 * 「值班精神状态诊断书」通用 Canvas 分享卡片渲染器 (V2.0 Phase 1)
 * - 纯原生 Canvas + 本地 qr-code.png，零第三方重依赖
 * - 支持：单局翻车 / 单关结算 / 6/6 总结业
 * - 支持：「带二维码」与「无码纯享版」一键切换
 * ========================================================= */
(function () {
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

  function loadQrImage(src, useCors) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      if (useCors) im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
      setTimeout(reject, 2200);
    });
  }

  async function renderDiagnosisCanvas(data) {
    const withQr = data.withQr !== false;
    const c = document.createElement("canvas");
    c.width = 720;
    c.height = 1080;
    const ctx = c.getContext("2d");

    // Soft warm medical journal background
    const bg = ctx.createLinearGradient(0, 0, 720, 1080);
    bg.addColorStop(0, "#eef8f5");
    bg.addColorStop(0.55, "#f7f8f4");
    bg.addColorStop(1, "#fff3e4");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 1080);

    // Subtle paper dots
    ctx.fillStyle = "rgba(29, 43, 47, 0.045)";
    for (let x = 24; x < 720; x += 28) {
      for (let y = 24; y < 1080; y += 28) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Main journal sheet
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 44, 44, 632, 992, 34);
    ctx.fill();
    ctx.strokeStyle = "#d7e4df";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Top bar accent
    ctx.fillStyle = data.accentColor || "#169887";
    roundRect(ctx, 44, 44, 632, 16, 8);
    ctx.fill();

    // Subtitle badge
    ctx.fillStyle = "#f4f0e4";
    roundRect(ctx, 185, 88, 350, 42, 21);
    ctx.fill();
    ctx.fillStyle = "#7a5320";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("香草哈基米 × Gemini · 医院生存录", 360, 116);

    // Main document title
    ctx.fillStyle = "#1d2b2f";
    ctx.font = "bold 42px sans-serif";
    ctx.fillText(data.docTitle || "值班精神状态诊断书", 360, 194);
    ctx.fillStyle = "#6c7d84";
    ctx.font = "21px sans-serif";
    ctx.fillText(`《当医生的一天，你能忍住不发疯吗？》 · ${data.dateStr || ""}`, 360, 234);

    // Divider line
    ctx.strokeStyle = "#e4ebe8";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(86, 260);
    ctx.lineTo(634, 260);
    ctx.stroke();
    ctx.setLineDash([]);

    // Clinical Diagnosis Box
    ctx.fillStyle = "#fbfaf6";
    roundRect(ctx, 84, 286, 552, 152, 24);
    ctx.fill();
    ctx.strokeStyle = "#e6dcc2";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#8c5c20";
    ctx.font = "bold 19px sans-serif";
    ctx.fillText("临床诊断结论", 360, 326);

    ctx.fillStyle = "#1d2b2f";
    ctx.font = "bold 36px sans-serif";
    const verdictLines = wrapLines(ctx, data.verdict || "急性值班发疯前兆", 490, 2);
    if (verdictLines.length === 1) {
      ctx.fillText(verdictLines[0], 360, 386);
    } else {
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(verdictLines[0], 360, 372);
      ctx.fillText(verdictLines[1], 360, 412);
    }

    // Tilted Stamp Badge (ending!)
    const stampText = data.stamp || "【值班幸存者】";
    ctx.save();
    ctx.translate(360, 494);
    ctx.rotate(-0.045);
    ctx.font = "bold 26px sans-serif";
    const stampW = Math.min(500, Math.max(220, ctx.measureText(stampText).width + 54));
    const isRisk = data.tone === "risk";
    ctx.fillStyle = isRisk ? "#fdf0ee" : "#e7f6f2";
    roundRect(ctx, -stampW / 2, -28, stampW, 56, 12);
    ctx.fill();
    ctx.strokeStyle = isRisk ? "#d95243" : "#169887";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = isRisk ? "#a12c20" : "#0e5d52";
    ctx.fillText(stampText, 0, 9);
    ctx.restore();

    // 3 Metric Cards
    const metrics = data.metrics || [
      [`${data.hp ?? 100}`, "剩余理智"],
      [`${data.hits ?? 0}`, "累计挨锤"],
      [`${data.thirdVal ?? "—"}`, data.thirdLabel || "当前进度"]
    ];
    metrics.forEach((m, i) => {
      const x = 84 + i * 188;
      ctx.fillStyle = "#f4f8f6";
      roundRect(ctx, x, 548, 176, 114, 20);
      ctx.fill();
      ctx.fillStyle = i === 1 ? "#d95243" : "#169887";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText(String(m[0]), x + 88, 600);
      ctx.fillStyle = "#66787e";
      ctx.font = "19px sans-serif";
      ctx.fillText(String(m[1]), x + 88, 638);
    });

    // Doctor's Roast / Advice
    ctx.fillStyle = "#fff8eb";
    roundRect(ctx, 84, 686, 552, 124, 20);
    ctx.fill();
    ctx.strokeStyle = "#f0dfb9";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#8f5616";
    ctx.font = "bold 19px sans-serif";
    ctx.fillText("主治医师毒舌医嘱：", 110, 722);
    ctx.fillStyle = "#2c3c42";
    ctx.font = "22px sans-serif";
    const advLines = wrapLines(ctx, data.advice || "少生气多喝水，祝你今天准点下班。", 500, 2);
    advLines.forEach((ln, idx) => {
      ctx.fillText(ln, 110, 760 + idx * 32);
    });

    // Footer / Optional QR Code
    ctx.textAlign = "center";
    if (withQr) {
      const shareUrl = `${location.origin}${location.pathname}`;
      let qrImg = null;
      try {
        try {
          qrImg = await loadQrImage("qr-code.png", false);
        } catch {
          qrImg = await loadQrImage(`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=6&data=${encodeURIComponent(shareUrl)}`, true);
        }
      } catch {}

      if (qrImg) {
        ctx.fillStyle = "#fff";
        roundRect(ctx, 116, 838, 134, 134, 14);
        ctx.fill();
        ctx.strokeStyle = "#e0e8e5";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.drawImage(qrImg, 123, 845, 120, 120);

        ctx.textAlign = "left";
        ctx.fillStyle = "#1d2b2f";
        ctx.font = "bold 25px sans-serif";
        ctx.fillText("扫码测测你能撑几小时不发疯", 274, 886);
        ctx.fillStyle = "#169887";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("doctor-game.pages.dev", 274, 924);
        ctx.fillStyle = "#8a9aa0";
        ctx.font = "17px sans-serif";
        ctx.fillText("无广告 · 医学风味轻度搞笑游戏", 274, 956);
      } else {
        ctx.fillStyle = "#1d2b2f";
        ctx.font = "bold 24px sans-serif";
        ctx.fillText("测测你在医院生态里能撑几小时", 360, 898);
        ctx.fillStyle = "#169887";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("doctor-game.pages.dev", 360, 938);
      }
    } else {
      ctx.fillStyle = "#1d2b2f";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("纯享无码版 · 医院生态生存留念", 360, 888);
      ctx.fillStyle = "#169887";
      ctx.font = "bold 22px sans-serif";
      ctx.fillText("《当医生的一天，你能忍住不发疯吗？》", 360, 930);
      ctx.fillStyle = "#8a9aa0";
      ctx.font = "18px sans-serif";
      ctx.fillText(`当前职称：${data.rankName || "医学生"}`, 360, 968);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#a3b0b5";
    ctx.font = "15px sans-serif";
    ctx.fillText("仅作娱乐与情绪共鸣，不构成正式医疗诊断或法律意见", 360, 1012);

    return c.toDataURL("image/png");
  }

  function openPosterModal(options) {
    const { modalRoot, data, onToast, onOpenSubmit, escapeHtml } = options;
    const esc = escapeHtml || (s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])));
    let withQr = true;

    modalRoot.innerHTML = `
      <div class="modal-mask" id="modal-mask"><div class="modal-card">
        <div class="modal-head">
          <h3 class="modal-title">${esc(data.docTitle || "值班精神状态诊断书")}</h3>
          <button class="btn-icon" id="close-poster-modal" type="button">关闭</button>
        </div>
        <label class="poster-qr-toggle">
          <input type="checkbox" id="poster-qr-check" checked />
          <span>带二维码（取消勾选可导出无码纯享版）</span>
        </label>
        <div id="poster-modal-slot" style="text-align:center;min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;">
          <div style="font-size:13px;color:var(--muted);">诊断书绘制中…</div>
        </div>
        <div class="poster-ugc-row" style="margin-top:12px;">
          <button class="btn btn-amber btn-full" id="poster-go-submit" type="button" style="font-size:13px;min-height:40px;padding:9px 12px;">遇过更离谱的医院名场面？投稿变下期特别关</button>
        </div>
      </div></div>`;

    const draw = async () => {
      const slot = document.getElementById("poster-modal-slot");
      if (!slot) return;
      slot.innerHTML = `<div style="font-size:13px;color:var(--muted);padding:32px 0;">正在绘制诊断书…</div>`;
      try {
        const url = await renderDiagnosisCanvas({ ...data, withQr });
        const fileTag = withQr ? "带码版" : "无码纯享版";
        slot.innerHTML = `
          <img class="poster-preview" src="${url}" alt="值班精神状态诊断书" />
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;align-items:center;width:100%;">
            <a class="btn btn-primary btn-full" href="${url}" download="值班精神状态诊断书-${fileTag}.png" style="padding:10px 16px;min-height:40px;font-size:13.5px;">下载 PNG（${fileTag}）</a>
            <div style="font-size:11.5px;color:var(--muted);">手机端长按上方图片即可保存到相册</div>
          </div>`;
        if (onToast) onToast(`诊断书已生成（${fileTag}）`);
      } catch {
        slot.innerHTML = `<div class="studio-warn-bar danger">生成失败，请刷新页面后重试。</div>`;
      }
    };

    const close = () => { modalRoot.innerHTML = ""; };
    document.getElementById("close-poster-modal").onclick = close;
    document.getElementById("modal-mask").onclick = e => { if (e.target.id === "modal-mask") close(); };
    document.getElementById("poster-qr-check").onchange = e => {
      withQr = Boolean(e.target.checked);
      draw();
    };
    const subBtn = document.getElementById("poster-go-submit");
    if (subBtn) subBtn.onclick = () => {
      close();
      if (onOpenSubmit) onOpenSubmit();
    };

    draw();
  }

  window.POSTER_GENERATOR = {
    renderDiagnosisCanvas,
    openPosterModal
  };
})();
