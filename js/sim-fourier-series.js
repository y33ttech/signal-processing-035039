/* ==========================================================================
   Sim 2: Fourier Series Synthesizer, Parity, Gibbs & Pulse Train sinc Envelope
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
  function sinc(u) { return Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u); }

  SP.sims.fourier = function mountFourier(el, opts = {}) {
    const state = Object.assign({ mode: "pulse", N: 9, B: 0.2, T: 1.0, A: 2 }, opts.init || {});
    const locked = new Set(opts.lock || []);

    el.innerHTML = `
      <canvas class="sim-canvas" width="640" height="340"></canvas>
      <div class="sim-readout"></div>
      <div class="sim-controls">
        <div class="ctrl-row">
          <label><span>סוג האות</span></label>
          <select data-k="mode" ${locked.has("mode") ? "disabled" : ""}>
            <option value="sq-odd" ${state.mode === "sq-odd" ? "selected" : ""}>גל מרובע אי-זוגי (מועד א'/ב')</option>
            <option value="sq-even" ${state.mode === "sq-even" ? "selected" : ""}>גל מרובע זוגי</option>
            <option value="saw" ${state.mode === "saw" ? "selected" : ""}>שן מסור אי-זוגית (Prep Q2)</option>
            <option value="pulse" ${state.mode === "pulse" ? "selected" : ""}>רכבת פולסים + מעטפת sinc (תרגול 2)</option>
          </select>
        </div>
        <div class="ctrl-row">
          <label><span>מספר הרמוניות (N)</span><span class="ltr" data-val="N"></span></label>
          <input type="range" data-k="N" min="1" max="25" step="1" value="${state.N}" ${locked.has("N") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>רוחב פולס (B)</span><span class="ltr" data-val="B"></span></label>
          <input type="range" data-k="B" min="0.1" max="0.5" step="0.05" value="${state.B}" ${locked.has("B") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>זמן מחזור (T)</span><span class="ltr" data-val="T"></span></label>
          <input type="range" data-k="T" min="0.5" max="2.5" step="0.5" value="${state.T}" ${locked.has("T") ? "disabled" : ""}>
        </div>
      </div>`;

    const canvas = el.querySelector("canvas");
    const readout = el.querySelector(".sim-readout");

    function compute() {
      const f0 = 1 / state.T;
      const firstZeroHz = 1 / state.B;
      const c0 = state.mode === "pulse" ? (state.A * state.B) / state.T : 0;
      const firstZeroK = firstZeroHz / f0;
      return { ...state, f0, firstZeroHz, c0, firstZeroK };
    }

    function coeff(k) {
      if (state.mode === "pulse") {
        return ((state.A * state.B) / state.T) * sinc((k * state.B) / state.T);
      }
      if (k === 0) return 0;
      const n = Math.abs(k);
      if (state.mode === "sq-odd") {
        // b_n = 4/(pi n) for odd n -> |c_k| = b_n/2
        return n % 2 === 1 ? (2 / (Math.PI * n)) : 0;
      }
      if (state.mode === "sq-even") {
        return n % 2 === 1 ? (2 / (Math.PI * n)) * Math.sin((n * Math.PI) / 2) : 0;
      }
      // sawtooth x(t)=t on (-1,1): b_n = -2(-1)^n/(pi n)
      return (1 / (Math.PI * n));
    }

    function draw() {
      const ctx = setupCanvas(canvas, 640, 340);
      const W = 640, H = 340;
      const cBg = css("--paper"), cGrid = css("--grid"), cAxis = css("--grid-strong"),
            cA = css("--sigA"), cB = css("--sigB"), cEnv = css("--env"), cText = css("--text-dim");
      ctx.fillStyle = cBg; ctx.fillRect(0, 0, W, H);

      const x0 = 46, x1 = W - 18;
      // Top panel: Time-domain synthesis (Gibbs or pulse train)
      const yTop = 22, yMid = 94, yBot = 166;
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, yMid); ctx.lineTo(x1, yMid); ctx.stroke();

      const tSpan = 2.0; // -1 to +1
      ctx.strokeStyle = cA; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const t = -1 + (i / 360) * tSpan;
        let y = 0;
        const w0 = (2 * Math.PI) / state.T;
        if (state.mode === "sq-odd") {
          for (let n = 1; n <= state.N; n += 2) y += (4 / (Math.PI * n)) * Math.sin(n * w0 * t);
        } else if (state.mode === "sq-even") {
          for (let n = 1; n <= state.N; n += 2) y += (4 / (Math.PI * n)) * Math.sin((n * Math.PI) / 2) * Math.cos(n * w0 * t);
        } else if (state.mode === "saw") {
          for (let n = 1; n <= state.N; n++) y += (-2 * Math.pow(-1, n) / (Math.PI * n)) * Math.sin(n * w0 * t);
        } else {
          y = (state.A * state.B) / state.T;
          for (let n = 1; n <= state.N; n++) y += 2 * coeff(n) * Math.cos(n * w0 * t);
          y = y / state.A * 1.4 - 0.5;
        }
        const px = x0 + (i / 360) * (x1 - x0);
        const py = yMid - Math.max(-1.35, Math.min(1.35, y)) * 52;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = cText; ctx.font = "12px Consolas, monospace";
      ctx.fillText(`Time-domain partial sum (N=${state.N} harmonics) — watch Gibbs overshoot!`, x0, 14);

      // Bottom panel: Two-sided spectrum |c_k| vs f [Hz]
      const sTop = 200, sBot = 312;
      const fMax = 10;
      ctx.strokeStyle = cGrid;
      for (let f = -fMax; f <= fMax; f += 2.5) {
        const px = x0 + ((f + fMax) / (2 * fMax)) * (x1 - x0);
        ctx.beginPath(); ctx.moveTo(px, sTop); ctx.lineTo(px, sBot); ctx.stroke();
      }
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, sBot); ctx.lineTo(x1, sBot); ctx.stroke();

      // Continuous sinc envelope for pulse train
      const maxAmp = state.mode === "pulse" ? Math.max(0.8, (state.A * state.B) / 0.5) : 0.7;
      if (state.mode === "pulse") {
        ctx.strokeStyle = cEnv; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 300; i++) {
          const f = -fMax + (i / 300) * 2 * fMax;
          const env = ((state.A * state.B) / state.T) * Math.abs(sinc(f * state.B));
          const px = x0 + (i / 300) * (x1 - x0);
          const py = sBot - Math.min(env / maxAmp, 1) * (sBot - sTop);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }

      const f0 = 1 / state.T;
      const kMax = Math.floor(fMax / f0);
      for (let k = -kMax; k <= kMax; k++) {
        const f = k * f0;
        const mag = Math.abs(coeff(k));
        const px = x0 + ((f + fMax) / (2 * fMax)) * (x1 - x0);
        const h = Math.min(mag / maxAmp, 1) * (sBot - sTop);
        ctx.strokeStyle = cB; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(px, sBot); ctx.lineTo(px, sBot - h); ctx.stroke();
        ctx.fillStyle = cB; ctx.beginPath(); ctx.arc(px, sBot - h, 3, 0, 2 * Math.PI); ctx.fill();
      }

      ctx.fillStyle = cText; ctx.font = "11px Consolas, monospace";
      for (let f = -10; f <= 10; f += 5) {
        const px = x0 + ((f + fMax) / (2 * fMax)) * (x1 - x0);
        ctx.fillText(f + "Hz", px - 12, sBot + 14);
      }
      ctx.fillText(
        state.mode === "pulse"
          ? `Two-sided |c_k| + sinc envelope (zeros at ±${(1 / state.B).toFixed(1)} Hz — independent of T!)`
          : `Two-sided |c_k| spectrum (f0 = ${f0.toFixed(2)} Hz)`,
        x0, sTop - 7
      );

      const st = compute();
      el.querySelector('[data-val="N"]').textContent = state.N;
      el.querySelector('[data-val="B"]').textContent = state.B.toFixed(2) + " s";
      el.querySelector('[data-val="T"]').textContent = state.T.toFixed(1) + " s";
      readout.innerHTML = state.mode === "pulse"
        ? `<span class="readout-chip">מרווח קווים <span class="ltr">f<sub>0</sub>=${st.f0.toFixed(2)} Hz</span></span>
           <span class="readout-chip">גובה DC <span class="ltr">c<sub>0</sub>=${st.c0.toFixed(2)}</span></span>
           <span class="readout-chip" style="border-color:var(--env)">אפס ראשון <span class="ltr">${st.firstZeroHz.toFixed(1)} Hz (k=${st.firstZeroK.toFixed(1)})</span></span>`
        : `<span class="readout-chip">${state.mode === "sq-odd" ? "אי-זוגי: כל a_n = 0, רק b_n אי-זוגיים!" : state.mode === "sq-even" ? "זוגי: כל b_n = 0!" : "אי-זוגי: רק b_n (גם זוגיים וגם אי-זוגיים)"}</span>
           <span class="readout-chip"><span class="ltr">f<sub>0</sub> = ${st.f0.toFixed(2)} Hz</span></span>`;
      if (opts.onChange) opts.onChange(st);
    }

    el.querySelectorAll("input, select").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.k] = inp.tagName === "SELECT" ? inp.value : parseFloat(inp.value);
        draw();
      });
    });

    draw();
    return {
      getState: compute,
      setState(next) {
        Object.assign(state, next);
        el.querySelectorAll("input, select").forEach((i) => { if (state[i.dataset.k] !== undefined) i.value = state[i.dataset.k]; });
        draw();
      },
      redraw: draw
    };
  };
})();
