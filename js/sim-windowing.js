/* ==========================================================================
   Sim 3: Windowing (Rect / Hanning / Hamming) & dB Weak-Tone Masking (Tut 2)
   ========================================================================== */
window.SP = window.SP || {};
SP.sims = SP.sims || {};

(function () {
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function winWeight(type, u) {
    // u in [0, 1]
    if (type === "hanning") return 0.5 * (1 - Math.cos(2 * Math.PI * u));
    if (type === "hamming") return 0.54 - 0.46 * Math.cos(2 * Math.PI * u);
    return 1.0;
  }

  SP.sims.windowing = function mountWindowing(el, opts = {}) {
    const state = Object.assign({ f1: 5.0, f2: 7.25, a2: 0.02, T: 2.0, win: "rect", db: true }, opts.init || {});
    const locked = new Set(opts.lock || []);

    el.innerHTML = `
      <canvas class="sim-canvas" width="640" height="330"></canvas>
      <div class="sim-readout"></div>
      <div class="sim-controls">
        <div class="ctrl-row">
          <label><span>סוג חלון</span></label>
          <select data-k="win" ${locked.has("win") ? "disabled" : ""}>
            <option value="rect" ${state.win === "rect" ? "selected" : ""}>מלבני (Rect — 2/T, -13 dB)</option>
            <option value="hanning" ${state.win === "hanning" ? "selected" : ""}>האנינג (Hanning — 4/T, -31.5 dB)</option>
            <option value="hamming" ${state.win === "hamming" ? "selected" : ""}>האמינג (Hamming — 4/T, -42 dB)</option>
          </select>
        </div>
        <div class="ctrl-row">
          <label><span>אורך חלון (T)</span><span class="ltr" data-val="T"></span></label>
          <input type="range" data-k="T" min="0.5" max="4.0" step="0.5" value="${state.T}" ${locked.has("T") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>תדר רכיב שני (f2)</span><span class="ltr" data-val="f2"></span></label>
          <input type="range" data-k="f2" min="5.2" max="9.0" step="0.05" value="${state.f2}" ${locked.has("f2") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>עוצמת רכיב שני (A2)</span><span class="ltr" data-val="a2"></span></label>
          <input type="range" data-k="a2" min="0.01" max="1.0" step="0.01" value="${state.a2}" ${locked.has("a2") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>סקלה</span></label>
          <select data-k="db" ${locked.has("db") ? "disabled" : ""}>
            <option value="true" ${state.db ? "selected" : ""}>דציבל (dB)</option>
            <option value="false" ${!state.db ? "selected" : ""}>ליניארית</option>
          </select>
        </div>
      </div>`;

    const canvas = el.querySelector("canvas");
    const readout = el.querySelector(".sim-readout");

    function compute() {
      const lobeWidth = (state.win === "rect" ? 2 : 4) / state.T;
      const a2Db = 20 * Math.log10(Math.max(state.a2, 1e-6));
      const dfTones = Math.abs(state.f2 - state.f1);
      const resolvedEqual = lobeWidth <= dfTones + 1e-6;
      return { ...state, lobeWidth, a2Db, dfTones, resolvedEqual };
    }

    function draw() {
      const ctx = setupCanvas(canvas, 640, 330);
      const W = 640, H = 330;
      const cBg = css("--paper"), cGrid = css("--grid"), cAxis = css("--grid-strong"),
            cA = css("--sigA"), cRed = css("--nyquist"), cEnv = css("--env"), cText = css("--text-dim");
      ctx.fillStyle = cBg; ctx.fillRect(0, 0, W, H);

      const x0 = 50, x1 = W - 18, yTop = 26, yBot = 292;
      const fMin = 2.0, fMax = 10.5;
      const Npts = 220;
      const Ntime = 256;
      // Precompute windowed signal samples on [-T/2, T/2]
      const dt = state.T / Ntime;
      const sig = new Float64Array(Ntime);
      let wSum = 0;
      for (let n = 0; n < Ntime; n++) {
        const u = n / (Ntime - 1);
        const t = (u - 0.5) * state.T;
        const w = winWeight(state.win, u);
        wSum += w;
        sig[n] = w * (Math.cos(2 * Math.PI * state.f1 * t) + state.a2 * Math.cos(2 * Math.PI * state.f2 * t));
      }

      // Compute DTFT magnitude on [fMin, fMax]
      const mags = new Float64Array(Npts + 1);
      let peak = 1e-9;
      for (let i = 0; i <= Npts; i++) {
        const f = fMin + (i / Npts) * (fMax - fMin);
        let re = 0, im = 0;
        for (let n = 0; n < Ntime; n++) {
          const t = (n / (Ntime - 1) - 0.5) * state.T;
          const ang = 2 * Math.PI * f * t;
          re += sig[n] * Math.cos(ang);
          im -= sig[n] * Math.sin(ang);
        }
        mags[i] = Math.hypot(re, im) / (wSum * 0.5);
        if (mags[i] > peak) peak = mags[i];
      }

      // Grid
      ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
      for (let f = 2; f <= 10; f++) {
        const px = x0 + ((f - fMin) / (fMax - fMin)) * (x1 - x0);
        ctx.beginPath(); ctx.moveTo(px, yTop); ctx.lineTo(px, yBot); ctx.stroke();
        ctx.fillStyle = cText; ctx.font = "11px Consolas, monospace";
        ctx.fillText(f + "Hz", px - 10, yBot + 16);
      }
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, yBot); ctx.lineTo(x1, yBot); ctx.moveTo(x0, yTop); ctx.lineTo(x0, yBot); ctx.stroke();

      // Mark f1 and f2
      const xF2 = x0 + ((state.f2 - fMin) / (fMax - fMin)) * (x1 - x0);
      ctx.strokeStyle = cRed; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(xF2, yTop); ctx.lineTo(xF2, yBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = cRed; ctx.font = "bold 11px Consolas, monospace";
      ctx.fillText(`f2=${state.f2.toFixed(2)}Hz`, Math.min(xF2 + 4, W - 95), yTop + 14);

      // Draw spectrum
      ctx.strokeStyle = cA; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let i = 0; i <= Npts; i++) {
        const px = x0 + (i / Npts) * (x1 - x0);
        let norm;
        if (state.db) {
          const dbVal = 20 * Math.log10(Math.max(mags[i] / peak, 1e-4));
          norm = (Math.max(-70, dbVal) + 70) / 70;
        } else {
          norm = Math.min(mags[i] / peak, 1);
        }
        const py = yBot - norm * (yBot - yTop);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Y-axis labels
      ctx.fillStyle = cText; ctx.font = "11px Consolas, monospace";
      if (state.db) {
        for (const d of [0, -20, -40, -60]) {
          const py = yBot - ((d + 70) / 70) * (yBot - yTop);
          ctx.fillText(d + "dB", 4, py + 4);
        }
      } else {
        ctx.fillText("1.0", 14, yTop + 6);
        ctx.fillText("0.5", 14, (yTop + yBot) / 2 + 4);
        ctx.fillText("0.0", 14, yBot + 4);
      }
      ctx.fillStyle = cEnv; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText(`Window: ${state.win.toUpperCase()} | T=${state.T.toFixed(1)}s | Main lobe = ${(state.win === "rect" ? 2 : 4) / state.T} Hz`, x0, 16);

      const st = compute();
      el.querySelector('[data-val="T"]').textContent = state.T.toFixed(1) + " s";
      el.querySelector('[data-val="f2"]').textContent = state.f2.toFixed(2) + " Hz";
      el.querySelector('[data-val="a2"]').textContent = `${state.a2.toFixed(2)} (${st.a2Db.toFixed(1)} dB)`;
      readout.innerHTML = `
        <span class="readout-chip">רוחב פיק מרכזי <span class="ltr">${st.lobeWidth.toFixed(2)} Hz</span></span>
        <span class="readout-chip">מרווח תדרים <span class="ltr">Δf = ${st.dfTones.toFixed(2)} Hz</span></span>
        <span class="readout-chip">עוצמת רכיב חלש <span class="ltr">${st.a2Db.toFixed(1)} dB</span></span>`;
      if (opts.onChange) opts.onChange(st);
    }

    el.querySelectorAll("input, select").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (inp.dataset.k === "db") state.db = inp.value === "true";
        else if (inp.tagName === "SELECT") state[inp.dataset.k] = inp.value;
        else state[inp.dataset.k] = parseFloat(inp.value);
        draw();
      });
    });

    draw();
    return {
      getState: compute,
      setState(next) {
        Object.assign(state, next);
        el.querySelectorAll("input, select").forEach((i) => {
          if (state[i.dataset.k] !== undefined) i.value = String(state[i.dataset.k]);
        });
        draw();
      },
      redraw: draw
    };
  };
})();
