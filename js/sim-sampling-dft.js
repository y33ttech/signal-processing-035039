/* ==========================================================================
   Sim 4: Sampling, Aliasing Folding & DFT Bin / Zero-Padding Lab (Tut 3 + Class 5-6)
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

  function foldFreq(f, fs) {
    return SP.math ? SP.math.foldSingleComponent({ amp: 1, f, wave: "cos", phaseDeg: 0 }, fs).fAlias : ((((f % fs) + fs) % fs) <= fs / 2 ? (((f % fs) + fs) % fs) : fs - (((f % fs) + fs) % fs));
  }

  SP.sims.dft = function mountDFT(el, opts = {}) {
    const state = Object.assign({ fIn: 85, wave: "cos", fs: 100, T: 1.0, pad: 1 }, opts.init || {});
    const locked = new Set(opts.lock || []);

    el.innerHTML = `
      <canvas class="sim-canvas" width="640" height="350"></canvas>
      <div class="sim-readout"></div>
      <div class="sim-controls">
        <div class="ctrl-row">
          <label><span>תדר אנלוגי ($f_{\\mathrm{in}}$)</span><span class="ltr" data-val="fIn"></span></label>
          <input type="range" data-k="fIn" min="5" max="140" step="5" value="${state.fIn}" ${locked.has("fIn") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>קצב דגימה ($f_s$)</span><span class="ltr" data-val="fs"></span></label>
          <input type="range" data-k="fs" min="50" max="240" step="10" value="${state.fs}" ${locked.has("fs") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>משך הקלטה ($T$)</span><span class="ltr" data-val="T"></span></label>
          <input type="range" data-k="T" min="0.5" max="2.0" step="0.5" value="${state.T}" ${locked.has("T") ? "disabled" : ""}>
        </div>
        <div class="ctrl-row">
          <label><span>ריפוד באפסים ($L/N$)</span><span class="ltr" data-val="pad"></span></label>
          <select data-k="pad" ${locked.has("pad") ? "disabled" : ""}>
            <option value="1" ${state.pad === 1 ? "selected" : ""}>ללא ריפוד (×1)</option>
            <option value="2" ${state.pad === 2 ? "selected" : ""}>ריפוד ×2</option>
            <option value="4" ${state.pad === 4 ? "selected" : ""}>ריפוד ×4</option>
          </select>
        </div>
        <div class="ctrl-row">
          <label><span>צורת גל</span></label>
          <select data-k="wave" ${locked.has("wave") ? "disabled" : ""}>
            <option value="cos" ${state.wave === "cos" ? "selected" : ""}>cos(2π f t)</option>
            <option value="sin" ${state.wave === "sin" ? "selected" : ""}>sin(2π f t)</option>
          </select>
        </div>
      </div>`;

    const canvas = el.querySelector("canvas");
    const readout = el.querySelector(".sim-readout");

    function compute() {
      const N = Math.round(state.fs * state.T);
      const L = N * state.pad;
      if (SP.math) {
        const a = SP.math.analyzeSinusoidDFT({ fs: state.fs, N, L, fIn: state.fIn, wave: state.wave, normMode: "norm-N" });
        if (a.ok) {
          return {
            ...state, fN: a.fN, aliased: a.aliased, exactNyquist: a.atNyquist,
            fObs: a.fObs, N: a.N, L: a.L, df: a.dfOrig, dfPad: a.dfPad,
            theoreticalBin: a.theoreticalBin, kPeak: a.peakK, kMirror: a.mirrorK,
            allZero: a.allZero, hasLeakage: a.hasLeakage
          };
        }
      }
      const fN = state.fs / 2;
      const aliased = state.fIn > fN;
      const exactNyquist = Math.abs(state.fIn - fN) < 1e-6;
      const fObs = foldFreq(state.fIn, state.fs);
      const df = 1 / state.T;
      const dfPad = state.fs / L;
      const kPeak = Math.round(fObs / dfPad);
      const kMirror = (L - kPeak) % L;
      return { ...state, fN, aliased, exactNyquist, fObs, N, L, df, dfPad, theoreticalBin: fObs / dfPad, kPeak, kMirror, allZero: false, hasLeakage: false };
    }

    function draw() {
      const ctx = setupCanvas(canvas, 640, 350);
      const W = 640, H = 350;
      const cBg = css("--paper"), cGrid = css("--grid"), cAxis = css("--grid-strong"),
            cA = css("--sigA"), cRed = css("--nyquist"), cAlias = css("--alias"), cText = css("--text-dim");
      ctx.fillStyle = cBg; ctx.fillRect(0, 0, W, H);
      const st = compute();

      const x0 = 46, x1 = W - 18;
      // Top panel: Continuous analog vs Samples vs Aliased reconstruction (zoom on first 0.12 s)
      const yMid = 84, tZoom = 0.12;
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, yMid); ctx.lineTo(x1, yMid); ctx.stroke();

      const fnWave = (f, t) => state.wave === "cos" ? Math.cos(2 * Math.PI * f * t) : Math.sin(2 * Math.PI * f * t);
      // True analog wave (faint blue)
      ctx.strokeStyle = cA; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i <= 320; i++) {
        const t = (i / 320) * tZoom;
        const px = x0 + (i / 320) * (x1 - x0);
        const py = yMid - fnWave(state.fIn, t) * 52;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.globalAlpha = 1;

      // Observed / Aliased reconstruction wave (teal)
      const sgnSin = (state.wave === "sin" && (Math.floor(state.fIn / (state.fs / 2)) % 2 === 1)) ? -1 : 1;
      ctx.strokeStyle = cAlias; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 320; i++) {
        const t = (i / 320) * tZoom;
        const val = (st.exactNyquist && state.wave === "sin") ? 0 : sgnSin * fnWave(st.fObs, t);
        const px = x0 + (i / 320) * (x1 - x0);
        const py = yMid - val * 52;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Sample dots x[n]
      const dt = 1 / state.fs;
      ctx.fillStyle = cRed;
      for (let n = 0; n * dt <= tZoom + 1e-9; n++) {
        const t = n * dt;
        const px = x0 + (t / tZoom) * (x1 - x0);
        const py = yMid - fnWave(state.fIn, t) * 52;
        ctx.beginPath(); ctx.arc(px, py, 4, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.fillStyle = cText; ctx.font = "12px Consolas, monospace";
      ctx.fillText(
        st.exactNyquist && state.wave === "sin"
          ? `EXACT NYQUIST (fs=2f): sin(πn) = 0 -> ALL SAMPLES ZERO!`
          : st.aliased
            ? `Blue=True ${state.fIn}Hz | Red=Samples (fs=${state.fs}Hz) | Teal=Aliased ${st.fObs}Hz`
            : `Blue/Teal=True ${state.fIn}Hz (No Aliasing, f < fN=${st.fN}Hz) | Red=Samples`,
        x0, 16
      );

      // Bottom panel: Normalized DFT |X[k]| = (1/N)|sum x[n] e^{-j2pi kn/L}|
      const sTop = 185, sBot = 320;
      ctx.strokeStyle = cGrid;
      for (let i = 0; i <= 4; i++) {
        const px = x0 + (i / 4) * (x1 - x0);
        ctx.beginPath(); ctx.moveTo(px, sTop); ctx.lineTo(px, sBot); ctx.stroke();
      }
      ctx.strokeStyle = cAxis;
      ctx.beginPath(); ctx.moveTo(x0, sBot); ctx.lineTo(x1, sBot); ctx.stroke();

      // Nyquist mirror line at k = L/2
      const xMid = x0 + 0.5 * (x1 - x0);
      ctx.strokeStyle = cRed; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xMid, sTop); ctx.lineTo(xMid, sBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = cRed; ctx.font = "bold 11px Consolas, monospace";
      ctx.fillText(`Nyquist k=${st.L / 2} (${st.fN}Hz)`, xMid + 5, sTop + 12);

      // Compute normalized DFT (cap loop work cleanly; L <= 960)
      const xArr = new Float64Array(st.N);
      for (let n = 0; n < st.N; n++) xArr[n] = fnWave(state.fIn, n / state.fs);

      const stepK = st.L > 260 ? 2 : 1;
      for (let k = 0; k < st.L; k += stepK) {
        let re = 0, im = 0;
        for (let n = 0; n < st.N; n++) {
          const ang = (2 * Math.PI * k * n) / st.L;
          re += xArr[n] * Math.cos(ang);
          im -= xArr[n] * Math.sin(ang);
        }
        const mag = Math.hypot(re, im) / st.N;
        if (mag < 0.015) continue;
        const px = x0 + (k / st.L) * (x1 - x0);
        const h = Math.min(mag / 1.05, 1) * (sBot - sTop);
        ctx.strokeStyle = k > st.L / 2 ? cAlias : cA;
        ctx.lineWidth = stepK === 1 && st.L <= 150 ? 2.5 : 1.8;
        ctx.beginPath(); ctx.moveTo(px, sBot); ctx.lineTo(px, sBot - h); ctx.stroke();
        if (mag > 0.35) {
          ctx.fillStyle = k > st.L / 2 ? cAlias : cA;
          ctx.beginPath(); ctx.arc(px, sBot - h, 3.5, 0, 2 * Math.PI); ctx.fill();
        }
      }
      ctx.fillStyle = cText; ctx.font = "11px Consolas, monospace";
      ctx.fillText("k=0", x0, sBot + 15);
      ctx.fillText(`k=${st.L / 2}`, xMid - 12, sBot + 15);
      ctx.fillText(`k=${st.L}`, x1 - 24, sBot + 15);
      ctx.fillText(`Normalized DFT |X[k]| (N=${st.N}, L=${st.L}, Δf_true=${st.df.toFixed(2)}Hz, Δf_grid=${st.dfPad.toFixed(2)}Hz)`, x0, sTop - 8);

      el.querySelector('[data-val="fIn"]').textContent = state.fIn + " Hz";
      el.querySelector('[data-val="fs"]').textContent = state.fs + " Hz";
      el.querySelector('[data-val="T"]').textContent = state.T.toFixed(1) + " s";
      el.querySelector('[data-val="pad"]').textContent = `L=${st.L}`;
      readout.innerHTML = `
        <span class="readout-chip">נייקוויסט <span class="ltr">f<sub>N</sub>=${st.fN} Hz</span></span>
        <span class="readout-chip" style="border-color:${st.aliased ? "var(--bad)" : "var(--ok)"}">נצפה <span class="ltr">f<sub>obs</sub>=${st.fObs} Hz</span> ${st.aliased ? "(קיפול!)" : "(תקין)"}</span>
        <span class="readout-chip">בינים <span class="ltr">k=${st.kPeak}, k<sub>mirror</sub>=${st.kMirror}</span></span>
        <span class="readout-chip">רזולוציה אמיתית <span class="ltr">1/T=${st.df.toFixed(2)} Hz</span></span>`;
      if (opts.onChange) opts.onChange(st);
    }

    el.querySelectorAll("input, select").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (inp.dataset.k === "wave") state.wave = inp.value;
        else state[inp.dataset.k] = parseFloat(inp.value);
        draw();
      });
    });

    draw();
    return {
      getState: compute,
      setState(next) {
        Object.assign(state, next);
        el.querySelectorAll("input, select").forEach((i) => { if (state[i.dataset.k] !== undefined) i.value = String(state[i.dataset.k]); });
        draw();
      },
      redraw: draw
    };
  };
})();
