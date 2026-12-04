/* ==========================================================================
   Sim 1: Beats, Periodicity & Non-Integer Truncation Leakage (Tutorial 1)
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

  SP.sims.beats = function mountBeats(el, opts = {}) {
    const state = Object.assign({ f1: 6, f2: 10, cycles: 1.0, showEnv: true }, opts.init || {});
    const locked = new Set(opts.lock || []);

    el.innerHTML = `
      <canvas class="sim-canvas" width="640" height="330"></canvas>
      <div class="sim-readout"></div>
      <div class="sim-controls">
        <div class="ctrl-row">
          <label><span>תדר 1 ($f_1$)</span><span class="ltr" data-val="f1"></span></label>
          <input type="range" data-k="f1" min="2" max="15" step="0.5" value="${state.f1}" ${locked.has("f1") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>תדר 2 ($f_2$)</span><span class="ltr" data-val="f2"></span></label>
          <input type="range" data-k="f2" min="2" max="15" step="0.5" value="${state.f2}" ${locked.has("f2") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>קיטום חלון (מחזורי $f_1$)</span><span class="ltr" data-val="cycles"></span></label>
          <input type="range" data-k="cycles" min="1" max="3" step="0.1" value="${state.cycles}" ${locked.has("cycles") ? "disabled" : ""}>
        </div>
      </div>`;

    const canvas = el.querySelector("canvas");
    const readout = el.querySelector(".sim-readout");

    function compute() {
      const fc = (state.f1 + state.f2) / 2;
      const fm = Math.abs(state.f2 - state.f1) / 2;
      const fBeat = Math.abs(state.f2 - state.f1);
      const isLeak = Math.abs(state.cycles - Math.round(state.cycles)) > 1e-6;
      return { ...state, fc, fm, fBeat, isLeak };
    }

    function draw() {
      const ctx = setupCanvas(canvas, 640, 330);
      const W = 640, H = 330;
      const cBg = css("--paper"), cGrid = css("--grid"), cAxis = css("--grid-strong"),
            cA = css("--sigA"), cEnv = css("--sigB"), cText = css("--text-dim"), cAlias = css("--alias");
      ctx.fillStyle = cBg; ctx.fillRect(0, 0, W, H);

      // Top panel: Time-domain beats waveform
      const x0 = 46, x1 = W - 18, yTop = 20, yMid = 96, yBot = 172;
      const tMax = 1.0;
      ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const x = x0 + (i / 5) * (x1 - x0);
        ctx.beginPath(); ctx.moveTo(x, yTop); ctx.lineTo(x, yBot); ctx.stroke();
      }
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, yMid); ctx.lineTo(x1, yMid); ctx.stroke();

      // Sum wave cos(2pi f1 t) + cos(2pi f2 t)
      ctx.strokeStyle = cA; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 400; i++) {
        const t = (i / 400) * tMax;
        const y = 0.5 * (Math.cos(2 * Math.PI * state.f1 * t) + Math.cos(2 * Math.PI * state.f2 * t));
        const px = x0 + (i / 400) * (x1 - x0);
        const py = yMid - y * 64;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Dashed envelope +/- cos(2pi fm t)
      const fm = Math.abs(state.f2 - state.f1) / 2;
      if (state.showEnv && fm > 0) {
        ctx.strokeStyle = cEnv; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
        for (const sgn of [1, -1]) {
          ctx.beginPath();
          for (let i = 0; i <= 300; i++) {
            const t = (i / 300) * tMax;
            const env = sgn * Math.cos(2 * Math.PI * fm * t);
            const px = x0 + (i / 300) * (x1 - x0);
            const py = yMid - env * 64;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      ctx.fillStyle = cText; ctx.font = "12px Consolas, monospace";
      ctx.fillText("Time: 0.5[cos(2πf1 t) + cos(2πf2 t)] + Envelope (dashed)", x0, 14);

      // Bottom panel: Fourier series spectrum of truncated cos(2pi f1 t) on `cycles` periods
      const sTop = 205, sBot = 305;
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, sBot); ctx.lineTo(x1, sBot); ctx.stroke();
      const N = 128;
      const Tseg = state.cycles / state.f1;
      const samples = [];
      for (let n = 0; n < N; n++) {
        const t = (n / N) * Tseg;
        samples.push(Math.cos(2 * Math.PI * state.f1 * t));
      }
      const Kmax = 12;
      for (let k = 0; k <= Kmax; k++) {
        let re = 0, im = 0;
        for (let n = 0; n < N; n++) {
          const ang = (2 * Math.PI * k * n) / N;
          re += samples[n] * Math.cos(ang);
          im -= samples[n] * Math.sin(ang);
        }
        const mag = Math.hypot(re, im) / N;
        const px = x0 + (k / Kmax) * (x1 - x0);
        const h = Math.min(mag / 0.55, 1) * (sBot - sTop);
        ctx.strokeStyle = cAlias; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px, sBot); ctx.lineTo(px, sBot - h); ctx.stroke();
        ctx.fillStyle = cAlias; ctx.beginPath(); ctx.arc(px, sBot - h, 3.5, 0, 2 * Math.PI); ctx.fill();
        ctx.fillStyle = cText; ctx.font = "11px Consolas, monospace";
        ctx.fillText("k=" + k, px - 8, sBot + 14);
      }
      const isLeak = Math.abs(state.cycles - Math.round(state.cycles)) > 1e-6;
      ctx.fillStyle = isLeak ? css("--bad") : css("--ok");
      ctx.font = "bold 12px Segoe UI, Arial, sans-serif";
      ctx.fillText(
        isLeak ? "Truncation = " + state.cycles.toFixed(1) + " periods -> SPECTRAL LEAKAGE!" : "Truncation = " + state.cycles.toFixed(1) + " periods -> CLEAN LINE SPECTRUM",
        x0, sTop - 8
      );

      const st = compute();
      el.querySelector('[data-val="f1"]').textContent = state.f1 + " Hz";
      el.querySelector('[data-val="f2"]').textContent = state.f2 + " Hz";
      el.querySelector('[data-val="cycles"]').textContent = state.cycles.toFixed(1);
      readout.innerHTML = `
        <span class="readout-chip">נושא <span class="ltr">f<sub>c</sub> = ${st.fc.toFixed(2)} Hz</span></span>
        <span class="readout-chip">מעטפת <span class="ltr">f<sub>m</sub> = ${st.fm.toFixed(2)} Hz</span></span>
        <span class="readout-chip" style="border-color:var(--sigB)">קצב פעימות <span class="ltr">2f<sub>m</sub> = ${st.fBeat.toFixed(2)} Hz</span></span>
        <span class="readout-chip">${st.isLeak ? "זליגת תדרים פעילה!" : "מחזור שלם (נקי)"}</span>`;
      if (opts.onChange) opts.onChange(st);
    }

    el.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.k] = parseFloat(inp.value);
        draw();
      });
    });

    draw();
    return {
      getState: compute,
      setState(next) {
        Object.assign(state, next);
        el.querySelectorAll("input").forEach((i) => { if (state[i.dataset.k] !== undefined) i.value = state[i.dataset.k]; });
        draw();
      },
      redraw: draw
    };
  };
})();
