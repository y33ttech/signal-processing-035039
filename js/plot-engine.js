/* ==========================================================================
   Shared Engineering SVG Plotting Engine (100% Offline, Printable, Driven by SP.math)
   All graphs compute directly from SP.math (js/math-core.js) so figures and
   formulas stay mathematically synchronized with zero contradiction.
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const M = () => SP.math;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmt(v, d = 2) {
    if (!Number.isFinite(v)) return "—";
    if (Math.abs(v) < 1e-10) return "0";
    return Number(v.toFixed(d)).toString();
  }

  /* ---- Core SVG Coordinate System Builder ---- */
  function makeSvg(opts) {
    const W = opts.width || 620;
    const H = opts.height || 235;
    const pad = Object.assign({ l: 54, r: 22, t: 30, b: 38 }, opts.pad || {});
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const [xmin, xmax] = opts.xlim;
    const [ymin, ymax] = opts.ylim;
    const sx = (x) => pad.l + ((x - xmin) / (xmax - xmin || 1)) * pw;
    const sy = (y) => pad.t + ph - ((y - ymin) / (ymax - ymin || 1)) * ph;

    const defs = `
      <defs>
        <marker id="sp-arr-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b42318"/>
        </marker>
        <marker id="sp-arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
      </defs>`;

    const grid = [];
    // X ticks
    const xticks = opts.xticks || niceTicks(xmin, xmax, 6);
    for (const xt of xticks) {
      const gx = sx(xt);
      if (gx < pad.l - 1 || gx > W - pad.r + 1) continue;
      grid.push(`<line x1="${gx.toFixed(1)}" y1="${pad.t}" x2="${gx.toFixed(1)}" y2="${(pad.t + ph).toFixed(1)}" class="svg-grid"/>`);
      const lbl = opts.xTickFmt ? opts.xTickFmt(xt) : fmt(xt, 2);
      grid.push(`<text x="${gx.toFixed(1)}" y="${(pad.t + ph + 15).toFixed(1)}" text-anchor="middle" class="svg-tick">${esc(lbl)}</text>`);
    }
    // Y ticks
    const yticks = opts.yticks || niceTicks(ymin, ymax, 5);
    for (const yt of yticks) {
      const gy = sy(yt);
      if (gy < pad.t - 1 || gy > pad.t + ph + 1) continue;
      grid.push(`<line x1="${pad.l}" y1="${gy.toFixed(1)}" x2="${(pad.l + pw).toFixed(1)}" y2="${gy.toFixed(1)}" class="svg-grid"/>`);
      const lbl = opts.yTickFmt ? opts.yTickFmt(yt) : fmt(yt, 2);
      grid.push(`<text x="${(pad.l - 7).toFixed(1)}" y="${(gy + 3.5).toFixed(1)}" text-anchor="end" class="svg-tick">${esc(lbl)}</text>`);
    }

    // Zero axes
    const axes = [];
    if (ymin <= 0 && ymax >= 0) {
      const y0 = sy(0);
      axes.push(`<line x1="${pad.l}" y1="${y0.toFixed(1)}" x2="${(pad.l + pw).toFixed(1)}" y2="${y0.toFixed(1)}" class="svg-axis"/>`);
    } else {
      axes.push(`<line x1="${pad.l}" y1="${(pad.t + ph).toFixed(1)}" x2="${(pad.l + pw).toFixed(1)}" y2="${(pad.t + ph).toFixed(1)}" class="svg-axis"/>`);
    }
    if (xmin <= 0 && xmax >= 0) {
      const x0 = sx(0);
      axes.push(`<line x1="${x0.toFixed(1)}" y1="${pad.t}" x2="${x0.toFixed(1)}" y2="${(pad.t + ph).toFixed(1)}" class="svg-axis"/>`);
    } else {
      axes.push(`<line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${(pad.t + ph).toFixed(1)}" class="svg-axis"/>`);
    }

    const titleSvg = opts.title ? `<text x="${(W / 2).toFixed(1)}" y="17" text-anchor="middle" class="svg-title">${esc(opts.title)}</text>` : "";
    const xlabSvg = opts.xlabel ? `<text x="${(pad.l + pw / 2).toFixed(1)}" y="${(H - 5).toFixed(1)}" text-anchor="middle" class="svg-label">${esc(opts.xlabel)}</text>` : "";
    const ylabSvg = opts.ylabel ? `<text x="14" y="${(pad.t + ph / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 14 ${(pad.t + ph / 2).toFixed(1)})" class="svg-label">${esc(opts.ylabel)}</text>` : "";

    return {
      W, H, pad, pw, ph, sx, sy,
      render(layersHtml) {
        return `<svg viewBox="0 0 ${W} ${H}" class="sp-svg" role="img" aria-label="${esc(opts.title || "Engineering plot")}">
          ${defs}
          <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" class="svg-plot-bg"/>
          ${grid.join("")}
          ${axes.join("")}
          ${layersHtml}
          <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="none" class="svg-frame"/>
          ${titleSvg}${xlabSvg}${ylabSvg}
        </svg>`;
      }
    };
  }

  function niceTicks(lo, hi, count) {
    const span = hi - lo;
    if (span <= 0) return [lo];
    const rough = span / Math.max(2, count);
    const pow = Math.pow(10, Math.floor(Math.log10(rough)));
    const frac = rough / pow;
    const step = (frac <= 1.2 ? 1 : frac <= 2.5 ? 2 : frac <= 5.5 ? 5 : 10) * pow;
    const start = Math.ceil(lo / step - 1e-9) * step;
    const out = [];
    for (let v = start; v <= hi + step * 1e-6; v += step) {
      out.push(Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(10)));
      if (out.length > 25) break;
    }
    return out;
  }

  function polyline(pts, sx, sy, cls, style = "") {
    if (!pts.length) return "";
    const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");
    return `<path d="${d}" fill="none" class="${cls}" ${style ? `style="${style}"` : ""}/>`;
  }

  function stemSvg(x, y, sx, sy, color, label = "", labelDy = null) {
    const px = sx(x), py = sy(y), py0 = sy(0);
    const dy = labelDy !== null ? labelDy : (y >= 0 ? -7 : 13);
    return `
      <line x1="${px.toFixed(1)}" y1="${py0.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${color}" stroke-width="2.4"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${color}" stroke="#fff" stroke-width="1"/>
      ${label ? `<text x="${px.toFixed(1)}" y="${(py + dy).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="${color}">${esc(label)}</text>` : ""}`;
  }

  function impulseArrow(x, weight, sx, sy, label, color = "#b42318") {
    const px = sx(x), py0 = sy(0), py = sy(weight);
    const yTip = weight >= 0 ? py + 2 : py - 2;
    const dy = weight >= 0 ? -8 : 14;
    return `
      <line x1="${px.toFixed(1)}" y1="${py0.toFixed(1)}" x2="${px.toFixed(1)}" y2="${yTip.toFixed(1)}" stroke="${color}" stroke-width="2.6" marker-end="url(#${color === "#1d4ed8" ? "sp-arr-blue" : "sp-arr-red"})"/>
      <text x="${px.toFixed(1)}" y="${(py + dy).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="${color}">${esc(label)}</text>`;
  }

  function nyquistLine(fN, xmax, sx, pad, ph, label) {
    const px = sx(fN);
    const shadeW = Math.max(0, sx(xmax) - px);
    return `
      ${shadeW > 0 ? `<rect x="${px.toFixed(1)}" y="${pad.t}" width="${shadeW.toFixed(1)}" height="${ph}" fill="rgba(180,35,24,0.08)"/>` : ""}
      <line x1="${px.toFixed(1)}" y1="${pad.t}" x2="${px.toFixed(1)}" y2="${(pad.t + ph).toFixed(1)}" stroke="#b42318" stroke-width="1.8" stroke-dasharray="5,4"/>
      <text x="${(px - 4).toFixed(1)}" y="${(pad.t + 13).toFixed(1)}" text-anchor="end" class="svg-callout" fill="#b42318">${esc(label || `f_N = ${fmt(fN, 1)} Hz`)}</text>`;
  }

  /* ---- Enlarge / Zoom Modal Wrapper ---- */
  function openZoomModal(title, htmlContent) {
    let modal = document.getElementById("sp-zoom-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sp-zoom-modal";
      modal.className = "sp-zoom-modal";
      modal.innerHTML = `<div class="sp-zoom-dialog"><div class="sp-zoom-head"><strong id="sp-zoom-title"></strong><button type="button" class="btn sm" id="sp-zoom-close">סגור (Esc)</button></div><div id="sp-zoom-body"></div></div>`;
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
      modal.querySelector("#sp-zoom-close").addEventListener("click", () => modal.classList.remove("open"));
      window.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.remove("open"); });
    }
    modal.querySelector("#sp-zoom-title").textContent = title || "תצוגה מוגדלת";
    modal.querySelector("#sp-zoom-body").innerHTML = htmlContent;
    modal.classList.add("open");
  }

  function wrapFigure(title, svgHtml, caption = "", extraControls = "") {
    return `
      <div class="sp-fig">
        <div class="sp-fig-head">
          <span class="sp-fig-title">${title}</span>
          <div class="sp-fig-actions">
            ${extraControls}
            <button type="button" class="btn sm sp-zoom-btn" title="הגדל גרף">הגדל</button>
          </div>
        </div>
        <div class="sp-fig-canvas">${svgHtml}</div>
        ${caption ? `<div class="sp-fig-cap">${caption}</div>` : ""}
      </div>`;
  }

  function wireZoomButtons(root) {
    root.querySelectorAll(".sp-zoom-btn").forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", () => {
        const fig = btn.closest(".sp-fig");
        const title = fig.querySelector(".sp-fig-title")?.textContent || "גרף";
        const svg = fig.querySelector(".sp-fig-canvas")?.innerHTML || "";
        const cap = fig.querySelector(".sp-fig-cap")?.innerHTML || "";
        openZoomModal(title, svg + (cap ? `<div class="sp-fig-cap" style="margin-top:8px">${cap}</div>` : ""));
      });
    });
  }

  /* ==========================================================================
     1. FOURIER SERIES WAVEFORM + HARMONICS + INTERACTIVE RECONSTRUCTION
     ========================================================================== */
  function evalPeriodicPiecewise(kind, T, A, t) {
    // Wrap t into [0, T)
    let u = ((t % T) + T) % T;
    if (kind === "sq-odd") return u < T / 2 ? A : -A;
    if (kind === "sq-even") return (u < T / 4 || u >= (3 * T) / 4) ? A : -A;
    if (kind === "ramp-odd") {
      // (-T/2, T/2): A * t_centered
      const tc = u < T / 2 ? u : u - T;
      return A * tc;
    }
    if (kind === "prep-q1") {
      // T=4: t on (-2,0), 2-t on (0,2)
      const tc = u < T / 2 ? u : u - T;
      return tc < 0 ? tc : (2 - tc);
    }
    return 0;
  }

  function computeFSExactCoeffs(kind, T, A, maxN) {
    const out = [];
    for (let n = 1; n <= maxN; n++) {
      let an = 0, bn = 0;
      if (kind === "sq-odd") {
        an = 0;
        bn = n % 2 === 1 ? (4 * A) / (n * Math.PI) : 0;
      } else if (kind === "sq-even") {
        bn = 0;
        an = n % 2 === 1 ? ((4 * A) / (n * Math.PI)) * (n % 4 === 1 ? 1 : -1) : 0;
      } else if (kind === "ramp-odd") {
        // x(t)=A*t on (-T/2, T/2) -> b_n = -A*T*(-1)^n / (n*pi)
        an = 0;
        bn = (-A * T * (n % 2 === 1 ? -1 : 1)) / (n * Math.PI);
      } else if (kind === "prep-q1") {
        // C_n = (2 / (pi^2 n^2)) * (2 - j n pi) for odd n, 0 for even n
        // Since c_n = (a_n - j b_n)/2 -> a_n = 2 Re(C_n), b_n = -2 Im(C_n)
        if (n % 2 === 1) {
          const re = 4 / (Math.PI * Math.PI * n * n);
          const im = -2 / (Math.PI * n);
          an = 2 * re;
          bn = -2 * im;
        }
      }
      const mag = Math.hypot(an, bn) / 2;
      out.push({ n, an, bn, ckRe: an / 2, ckIm: -bn / 2, ckMag: mag });
    }
    return out;
  }

  function renderFourierSeriesWidget(container, cfg) {
    const initM = cfg.defaultHarmonics || 3;
    const sliderMax = cfg.sliderMax || 15;
    // Generate enough raw harmonics so even odd-only waveforms (1,3,5,...) have >= sliderMax nonzero harmonics!
    const maxN = Math.max(cfg.maxHarmonics || 40, sliderMax * 2 + 2);
    const allCoeffs = computeFSExactCoeffs(cfg.kind, cfg.T, cfg.A, maxN);
    const allNonzero = allCoeffs.filter((c) => Math.abs(c.an) > 1e-9 || Math.abs(c.bn) > 1e-9);
    const effectiveMaxM = Math.min(sliderMax, allNonzero.length);
    const omega0 = (2 * Math.PI) / cfg.T;
    const ymax = cfg.ymax || (cfg.kind === "ramp-odd" ? cfg.A * (cfg.T / 2) * 1.3 : cfg.A * 1.4);

    // Build Waveform SVG with highlighted discontinuities
    function buildWaveformSvg(showApproxM) {
      const tmin = cfg.tmin !== undefined ? cfg.tmin : -cfg.T;
      const tmax = cfg.tmax !== undefined ? cfg.tmax : cfg.T;
      const g = makeSvg({
        xlim: [tmin, tmax], ylim: [-ymax, ymax],
        xlabel: "t [s]", ylabel: "x(t)",
        title: showApproxM ? `שחזור טור פורייה (${showApproxM} הרמוניות לא-אפסיות) מול x(t)` : (cfg.waveTitle || `האות המקורי x(t) (T = ${cfg.T} s)`),
        height: 220
      });
      let layers = "";
      // Plot exact signal segment-by-segment avoiding vertical connecting lines at jumps
      const Npts = 500;
      let seg = [];
      const jumps = [];
      let prevVal = null, prevT = null;
      for (let i = 0; i <= Npts; i++) {
        const t = tmin + (i / Npts) * (tmax - tmin);
        const y = evalPeriodicPiecewise(cfg.kind, cfg.T, cfg.A, t);
        if (prevVal !== null && Math.abs(y - prevVal) > ymax * 0.45) {
          layers += polyline(seg, g.sx, g.sy, showApproxM ? "svg-line-muted" : "svg-line-primary");
          jumps.push({ t: (prevT + t) / 2, y1: prevVal, y2: y });
          seg = [[t, y]];
        } else {
          seg.push([t, y]);
        }
        prevVal = y; prevT = t;
      }
      layers += polyline(seg, g.sx, g.sy, showApproxM ? "svg-line-muted" : "svg-line-primary");
      // Highlight discontinuities with dashed vertical jump + open/closed circles
      for (const j of jumps) {
        const jx = g.sx(j.t);
        layers += `<line x1="${jx.toFixed(1)}" y1="${g.sy(j.y1).toFixed(1)}" x2="${jx.toFixed(1)}" y2="${g.sy(j.y2).toFixed(1)}" stroke="#b42318" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.65"/>`;
        if (!showApproxM) {
          layers += `<circle cx="${jx.toFixed(1)}" cy="${g.sy(j.y1).toFixed(1)}" r="3.2" fill="#fff" stroke="#1d4ed8" stroke-width="1.6"/>`;
          layers += `<circle cx="${jx.toFixed(1)}" cy="${g.sy(j.y2).toFixed(1)}" r="3.2" fill="#1d4ed8"/>`;
        }
      }

      if (showApproxM) {
        const nonzero = allNonzero.slice(0, showApproxM);
        const approxPts = [];
        let peakVal = 0;
        for (let i = 0; i <= 420; i++) {
          const t = tmin + (i / 420) * (tmax - tmin);
          let val = 0;
          for (const c of nonzero) val += c.an * Math.cos(c.n * omega0 * t) + c.bn * Math.sin(c.n * omega0 * t);
          if (Math.abs(val) > peakVal) peakVal = Math.abs(val);
          approxPts.push([t, val]);
        }
        layers += polyline(approxPts, g.sx, g.sy, "svg-line-accent");
        const maxHarmIdx = nonzero.length ? nonzero[nonzero.length - 1].n : 0;
        if (cfg.kind === "sq-odd" || cfg.kind === "sq-even") {
          const overshootPct = ((peakVal - cfg.A) / (2 * cfg.A)) * 100;
          layers += `<text x="${(g.pad.l + 8).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="#b42318">${nonzero.length} הרמוניות לא-אפסיות (עד n=${maxHarmIdx}) · Gibbs ≈ ${fmt(peakVal, 2)} (${fmt(overshootPct, 1)}%)</text>`;
        } else {
          layers += `<text x="${(g.pad.l + 8).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="#b42318">${nonzero.length} הרמוניות לא-אפסיות (עד n=${maxHarmIdx})</text>`;
        }
      } else if (cfg.symmetryLabel) {
        layers += `<text x="${(g.pad.l + 8).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="#0f766e">${esc(cfg.symmetryLabel)}</text>`;
      }
      return g.render(layers);
    }

    // Build Harmonic Spectrum Stem Plot
    function buildSpectrumSvg() {
      const showN = Math.min(10, allCoeffs.length);
      const subset = allCoeffs.slice(0, showN);
      const mode = cfg.spectrumMode || "bn"; // "bn", "an-zero-bn", "ck"
      const vals = subset.map((c) => mode === "ck" ? c.ckMag : mode === "an-zero-bn" ? c.bn : c.bn);
      const maxAbs = Math.max(1, ...vals.map(Math.abs)) * 1.25;
      const ymin = mode === "ck" ? 0 : Math.min(0, ...vals) < -1e-6 ? -maxAbs : -maxAbs * 0.12;
      const g = makeSvg({
        xlim: [0, showN + 0.8], ylim: [ymin, maxAbs],
        xticks: subset.map((c) => c.n),
        xlabel: "מספר הרמוניה n",
        ylabel: mode === "ck" ? "|Cₙ|" : (mode === "an-zero-bn" ? "aₙ (ירוק=0) · bₙ (כחול)" : "bₙ (סינוס)"),
        title: cfg.specTitle || (mode === "ck" ? "ספקטרום מקדמים מרוכבים |Cₙ|" : "ספקטרום הרמוניות טור פורייה"),
        height: 215
      });
      let layers = "";
      for (const c of subset) {
        if (mode === "ck") {
          layers += stemSvg(c.n, c.ckMag, g.sx, g.sy, c.ckMag > 1e-6 ? "#1d4ed8" : "#94a3b8", c.ckMag > 1e-6 ? fmt(c.ckMag, 2) : "0");
        } else if (mode === "an-zero-bn") {
          // Show a_n = 0 explicitly as green dots on zero line, and b_n as dashed/blue stems
          layers += stemSvg(c.n, c.bn, g.sx, g.sy, Math.abs(c.bn) > 1e-6 ? "#1d4ed8" : "#94a3b8", Math.abs(c.bn) > 1e-6 ? `b${c.n}=${fmt(c.bn, 2)}` : "");
          layers += `<circle cx="${g.sx(c.n).toFixed(1)}" cy="${g.sy(0).toFixed(1)}" r="4.2" fill="#0f766e" stroke="#fff" stroke-width="1"/>`;
        } else {
          layers += stemSvg(c.n, c.bn, g.sx, g.sy, Math.abs(c.bn) > 1e-6 ? "#1d4ed8" : "#94a3b8", Math.abs(c.bn) > 1e-6 ? fmt(c.bn, 2) : "0");
        }
      }
      if (mode === "an-zero-bn") {
        layers += `<text x="${(g.pad.l + g.pw - 6).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" text-anchor="end" class="svg-callout" fill="#0f766e">כל aₙ = 0 (נקודות ירוקות על הציר!) — רק bₙ אי-זוגיים ≠ 0</text>`;
      }
      return g.render(layers);
    }

    const uid = "fs-" + Math.random().toString(36).slice(2, 8);
    container.innerHTML = `
      <div class="sp-fig-grid">
        ${wrapFigure(cfg.waveTitle || "1. האות המקורי וסימטריה", buildWaveformSvg(0), cfg.waveCaption || "")}
        ${wrapFigure(cfg.specTitle || "2. ספקטרום ההרמוניות", buildSpectrumSvg(), cfg.specCaption || "")}
      </div>
      <div class="sp-fig" style="margin-top:10px">
        <div class="sp-fig-head">
          <span class="sp-fig-title">3. שחזור טור פורייה אינטראקטיבי ותופעת גיבס</span>
          <div class="sp-fig-actions">
            <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px">
              <span>הרמוניות לא-אפסיות: <strong id="${uid}-mval">${initM}</strong></span>
              <input type="range" id="${uid}-slider" min="1" max="${effectiveMaxM}" value="${initM}" style="width:120px">
            </label>
            <button type="button" class="btn sm" id="${uid}-reset">איפוס לשאלה</button>
            <button type="button" class="btn sm sp-zoom-btn">הגדל</button>
          </div>
        </div>
        <div class="sp-fig-canvas" id="${uid}-recon">${buildWaveformSvg(initM)}</div>
        <div class="sp-fig-cap">הזיזו את המחוון כדי לראות כיצד הוספת הרמוניות מתכנסת לאות המקורי בעוד חריגת גיבס (~9%) ליד אי-הרציפות אינה נעלמת.</div>
      </div>`;

    const sl = container.querySelector(`#${uid}-slider`);
    const mv = container.querySelector(`#${uid}-mval`);
    const rc = container.querySelector(`#${uid}-recon`);
    const update = () => {
      const m = parseInt(sl.value, 10);
      mv.textContent = String(m);
      rc.innerHTML = buildWaveformSvg(m);
    };
    sl.addEventListener("input", update);
    container.querySelector(`#${uid}-reset`).addEventListener("click", () => { sl.value = String(initM); update(); });
    wireZoomButtons(container);
  }

  /* ==========================================================================
     2. FOURIER TRANSFORM: TIME COMPONENTS + IMPULSE ARROW + COMPLEX SPECTRUM
     ========================================================================== */
  function renderFTWidget(container, cfg) {
    const math = M();
    const uid = "ft-" + Math.random().toString(36).slice(2, 8);
    let viewMode = "mag";
    let zoomed = false;

    function buildTimeSvg() {
      const tmin = -0.3, tmax = cfg.tmax || 3.0;
      const maxImp = Math.max(1, ...cfg.terms.filter((x) => x.type === "delta").map((x) => Math.abs(x.A)));
      const maxExp = Math.max(1, ...cfg.terms.filter((x) => x.type === "exp").map((x) => Math.abs(x.A)));
      const ymax = Math.max(maxImp, maxExp) * 1.2;
      const ymin = Math.min(-0.4, -maxExp * 0.55);
      const g = makeSvg({
        xlim: [tmin, tmax], ylim: [ymin, ymax],
        xlabel: "t [s]", ylabel: "x(t) / משקל הלם",
        title: "ייצוג בתחום הזמן (רכיבים אקספוננציאליים + חץ הלם דיראק)",
        height: 225
      });
      let layers = "";
      const expTerms = cfg.terms.filter((t) => t.type === "exp");
      const colors = ["#0f766e", "#d97706", "#7c3aed"];
      // Individual exponentials (dashed)
      expTerms.forEach((trm, idx) => {
        const pts = [];
        for (let i = 0; i <= 260; i++) {
          const t = tmin + (i / 260) * (tmax - tmin);
          const y = t >= trm.t0 ? trm.A * Math.exp(-trm.a * (t - trm.t0)) : 0;
          pts.push([t, y]);
        }
        layers += polyline(pts, g.sx, g.sy, "", `stroke:${colors[idx % colors.length]};stroke-width:1.6;stroke-dasharray:4,3;opacity:0.85`);
      });
      // Combined smooth part (solid blue)
      const sumPts = [];
      for (let i = 0; i <= 300; i++) {
        const t = tmin + (i / 300) * (tmax - tmin);
        let y = 0;
        for (const trm of expTerms) if (t >= trm.t0) y += trm.A * Math.exp(-trm.a * (t - trm.t0));
        sumPts.push([t, y]);
      }
      layers += polyline(sumPts, g.sx, g.sy, "svg-line-primary");
      // Dirac impulse arrows (weight ≠ finite height!)
      for (const trm of cfg.terms.filter((x) => x.type === "delta")) {
        layers += impulseArrow(trm.t0, trm.A, g.sx, g.sy, `${trm.A}δ(t−${trm.t0})`);
      }
      layers += `<text x="${(g.pad.l + g.pw - 6).toFixed(1)}" y="${(g.pad.t + 15).toFixed(1)}" text-anchor="end" class="svg-callout" fill="#1d4ed8">כחול מלא = סכום האקספוננטים · חץ אדום = משקל ההלם (לא גובה סופי!)</text>`;
      return g.render(layers);
    }

    function buildFreqSvg() {
      const fmax = cfg.fmax || 3.0;
      const Npts = 360;
      const pts = [];
      let ymin = Infinity, ymax = -Infinity;
      for (let i = 0; i <= Npts; i++) {
        const f = -fmax + (i / Npts) * (2 * fmax);
        const r = math.evalFT(cfg.terms, f);
        const y = viewMode === "mag" ? r.mag : viewMode === "phase" ? r.phaseDeg : viewMode === "re" ? r.re : r.im;
        pts.push([f, y]);
        if (y < ymin) ymin = y;
        if (y > ymax) ymax = y;
      }
      if (viewMode === "mag" && !zoomed) { ymin = 0; ymax = Math.max(ymax * 1.12, 1); }
      else if (viewMode === "mag" && zoomed) {
        const padY = Math.max(0.15, (ymax - ymin) * 0.2);
        ymin = Math.max(0, ymin - padY); ymax = ymax + padY;
      } else if (viewMode === "phase") { ymin = -195; ymax = 195; }
      else { const m = Math.max(Math.abs(ymin), Math.abs(ymax), 1) * 1.15; ymin = -m; ymax = m; }

      const labels = {
        mag: ["|X(f)|", zoomed ? "עוצמת התמרת פורייה |X(f)| (זום על התנודות הקטנות)" : "עוצמת התמרת פורייה |X(f)|"],
        phase: ["∠X(f) [°]", "פאזת התמרת פורייה ∠X(f) — פאזה לינארית מההלם המושהה"],
        re: ["Re{X(f)}", "חלק ממשי Re{X(f)}"],
        im: ["Im{X(f)}", "חלק מדומה Im{X(f)}"]
      };
      const g = makeSvg({
        xlim: [-fmax, fmax], ylim: [ymin, ymax],
        xlabel: "תדר f [Hz]", ylabel: labels[viewMode][0],
        title: labels[viewMode][1], height: 225
      });
      let layers = polyline(pts, g.sx, g.sy, viewMode === "phase" ? "svg-line-accent" : "svg-line-primary");
      // Highlight X(0) DC value!
      const dc = math.evalFT(cfg.terms, 0);
      if (viewMode === "mag" || viewMode === "re") {
        const val = viewMode === "mag" ? dc.mag : dc.re;
        layers += `<circle cx="${g.sx(0).toFixed(1)}" cy="${g.sy(val).toFixed(1)}" r="4.5" fill="#b42318" stroke="#fff" stroke-width="1.2"/>`;
        layers += `<text x="${(g.sx(0) + 8).toFixed(1)}" y="${(g.sy(val) - 7).toFixed(1)}" class="svg-callout" fill="#b42318">X(0) = ${fmt(dc.dc, 3)}</text>`;
      }
      return g.render(layers);
    }

    container.innerHTML = `
      <div class="sp-fig-grid">
        ${wrapFigure("1. ייצוג בזמן: אקספוננטים + הלם דיראק", buildTimeSvg(), "חץ ההלם מציין את משקלו (שטח אינטגרלי), לא ערך סופי בזמן.")}
        <div class="sp-fig">
          <div class="sp-fig-head">
            <span class="sp-fig-title">2. ספקטרום התמרת פורייה X(f)</span>
            <div class="sp-fig-actions">
              <button type="button" class="btn sm primary" data-ftv="mag">|X(f)|</button>
              <button type="button" class="btn sm" data-ftv="phase">פאזה °</button>
              <button type="button" class="btn sm" data-ftv="re">Re</button>
              <button type="button" class="btn sm" data-ftv="im">Im</button>
              <button type="button" class="btn sm" id="${uid}-zoom">זום עוצמה</button>
              <button type="button" class="btn sm sp-zoom-btn">הגדל</button>
            </div>
          </div>
          <div class="sp-fig-canvas" id="${uid}-fplot">${buildFreqSvg()}</div>
          <div class="sp-fig-cap">ההלם המושהה תורם רכיב בעוצמה קבועה ופאזה מסתובבת $e^{-j2\pi f t_0}$ — לחצו על "זום עוצמה" או "פאזה" לראות זאת בבירור.</div>
        </div>
      </div>`;

    const fp = container.querySelector(`#${uid}-fplot`);
    const zBtn = container.querySelector(`#${uid}-zoom`);
    const redraw = () => {
      fp.innerHTML = buildFreqSvg();
      zBtn.classList.toggle("primary", zoomed);
      zBtn.style.display = viewMode === "mag" ? "" : "none";
    };
    container.querySelectorAll("[data-ftv]").forEach((b) => {
      b.addEventListener("click", () => {
        viewMode = b.dataset.ftv;
        container.querySelectorAll("[data-ftv]").forEach((x) => x.classList.toggle("primary", x === b));
        redraw();
      });
    });
    zBtn.addEventListener("click", () => { zoomed = !zoomed; redraw(); });
    wireZoomButtons(container);
  }

  /* ==========================================================================
     3. PHASE-AWARE SIGNED ALIASING INTERACTIVE SOLUTION (Moed A Q3, Moed B Q3, Prep Q5)
     ========================================================================== */
  function renderAliasingWidget(container, cfg) {
    const math = M();
    const uid = "alw-" + Math.random().toString(36).slice(2, 8);
    const defaultFs = cfg.samplingRates[0];
    let curFs = defaultFs;
    let specView = "signed"; // "signed" | "one-sided" | "two-sided"

    function buildContent(fs) {
      const res = math.analyzeAliasing(cfg.components, fs);
      const maxOrigF = Math.max(fs * 0.65, ...cfg.components.map((c) => c.f)) * 1.12;
      const maxAmp = Math.max(0.5, ...cfg.components.map((c) => Math.abs(c.amp)), ...(res.ok ? res.combined.map((c) => Math.abs(c.amp)) : [0.5])) * 1.32;
      const isSigned = specView === "signed" && cfg.signedAxis !== false;
      const ymin = isSigned ? -maxAmp : -maxAmp * 0.1;

      // Step 1: Original positive-frequency components + Nyquist boundary
      const g1 = makeSvg({
        xlim: [0, maxOrigF], ylim: [ymin, maxAmp],
        xlabel: "תדר f [Hz]", ylabel: cfg.ylabel || "מקדם רכיב (עם סימן)",
        title: `שלב 1 — רכיבי התדר המקוריים מול גבול נייקוויסט (f_s = ${fs} Hz)`,
        height: 205
      });
      let l1 = nyquistLine(fs / 2, maxOrigF, g1.sx, g1.pad, g1.ph, `f_N = ${fmt(fs / 2, 1)} Hz`);
      for (const c of cfg.components) {
        const aliased = c.f > fs / 2 + 1e-9;
        const col = aliased ? "#b42318" : "#1d4ed8";
        l1 += stemSvg(c.f, c.amp, g1.sx, g1.sy, col, `${c.amp >= 0 ? "+" : ""}${fmt(c.amp, 2)} (${c.f}Hz)`);
      }
      const svg1 = g1.render(l1);

      // Step 2: Exact folding table from SP.math
      const rows = res.folded.map((r) => {
        const effAmp = Math.hypot(r.cosCoef, r.sinCoef);
        const vanished = effAmp < 1e-9;
        const signedCoeff = vanished ? "0 (נעלם!)" :
          (r.wave === "sin" ? `${r.sinCoef >= 0 ? "+" : ""}${fmt(r.sinCoef, 3)} sin` : `${r.cosCoef >= 0 ? "+" : ""}${fmt(r.cosCoef, 3)} cos`);
        const status = vanished ? `<span class="tag bad">sin(πk·n)=0 — נעלם!</span>`
          : r.inverted && r.wave === "sin" ? `<span class="tag bad">התקפל + היפוך סימן!</span>`
          : r.aliased ? `<span class="tag arch">התקפל (סימן נשמר)</span>`
          : `<span class="tag ok">תקין (מתחת ל-f_N)</span>`;
        return `<tr><td class="ltr">${fmt(r.f, 1)} Hz</td><td class="ltr"><strong>${fmt(r.fAlias, 1)} Hz</strong></td><td class="ltr">${signedCoeff}</td><td>${status}</td></tr>`;
      }).join("");

      // Step 3: Final sampled spectrum in selected representation (signed | one-sided | two-sided)
      let svg3 = "", cap3 = "";
      if (specView === "two-sided") {
        const fHalf = fs / 2 * 1.12;
        const ymax2 = Math.max(0.3, ...res.combined.map((c) => c.amp * (c.atDC ? 1 : 0.5))) * 1.35;
        const g3 = makeSvg({
          xlim: [-fHalf, fHalf], ylim: [0, ymax2],
          xlabel: "תדר f [Hz] (ספקטרום דו-צדדי [-f_N, +f_N])",
          ylabel: "משקל הלם |X| (A/2)",
          title: `שלב 3 — ספקטרום דו-צדדי (משקלי הלמי פורייה A/2 ב-±f)`,
          height: 205
        });
        let l3 = `<line x1="${g3.sx(fs / 2).toFixed(1)}" y1="${g3.pad.t}" x2="${g3.sx(fs / 2).toFixed(1)}" y2="${(g3.pad.t + g3.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3"/>`;
        l3 += `<line x1="${g3.sx(-fs / 2).toFixed(1)}" y1="${g3.pad.t}" x2="${g3.sx(-fs / 2).toFixed(1)}" y2="${(g3.pad.t + g3.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3"/>`;
        for (const c of res.combined) {
          if (c.cancelled) continue;
          const w = c.atDC ? c.amp : c.amp / 2;
          l3 += impulseArrow(c.fAlias, w, g3.sx, g3.sy, `${fmt(w, 3)}`, "#1d4ed8");
          if (!c.atDC) l3 += impulseArrow(-c.fAlias, w, g3.sx, g3.sy, `${fmt(w, 3)}`, "#1d4ed8");
        }
        svg3 = g3.render(l3);
        cap3 = "ספקטרום פורייה דו-צדדי: כל סינוס/קוסינוס באמפליטודה A מתפצל לשני הלמים במשקל A/2 ב-±f (למשל A=0.25 ⟹ משקל 0.125 בכל צד!).";
      } else if (specView === "one-sided") {
        const g3 = makeSvg({
          xlim: [0, fs / 2 * 1.12], ylim: [0, maxAmp],
          xlabel: "תדר מדוגם [Hz] בתחום הבסיס [0, f_s/2]",
          ylabel: "אמפליטודה חד-צדדית |A|",
          title: `שלב 3 — ספקטרום אמפליטודה חד-צדדי (אי-שלילי |A|)`,
          height: 205
        });
        let l3 = nyquistLine(fs / 2, fs / 2 * 1.12, g3.sx, g3.pad, g3.ph, `f_N = ${fmt(fs / 2, 1)} Hz`);
        for (const c of res.combined) {
          const col = c.cancelled ? "#94a3b8" : c.collision ? "#0f766e" : "#1d4ed8";
          const lbl = c.cancelled ? `0 (${fmt(c.fAlias, 0)}Hz)` : `${fmt(c.amp, 3)} (${fmt(c.fAlias, 0)}Hz)`;
          l3 += stemSvg(c.fAlias, c.cancelled ? 0 : c.amp, g3.sx, g3.sy, col, lbl);
        }
        svg3 = g3.render(l3);
        cap3 = "ספקטרום אמפליטודה חד-צדדי אי-שלילי (|A| ≥ 0) — מציג גודל לאחר התנגשות, ללא סימן הפאזה.";
      } else {
        const g3 = makeSvg({
          xlim: [0, fs / 2 * 1.12], ylim: [ymin, maxAmp],
          xlabel: "תדר מדוגם [Hz] בתחום הבסיס [0, f_s/2]",
          ylabel: cfg.ylabel || "מקדם סופי (עם סימן)",
          title: `שלב 3 — מקדמים מכוונים (±) לאחר חיבור אלגברי של התנגשויות`,
          height: 205
        });
        let l3 = nyquistLine(fs / 2, fs / 2 * 1.12, g3.sx, g3.pad, g3.ph, `f_N = ${fmt(fs / 2, 1)} Hz`);
        for (const c of res.combined) {
          const isSinDom = Math.abs(c.sinCoef) >= Math.abs(c.cosCoef);
          const signedVal = isSinDom ? c.sinCoef : c.cosCoef;
          const col = c.cancelled ? "#94a3b8" : c.collision ? "#0f766e" : "#1d4ed8";
          const lbl = c.cancelled ? `0 (${fmt(c.fAlias, 0)}Hz נעלם)` : `${signedVal >= 0 ? "+" : ""}${fmt(signedVal, 3)} (${fmt(c.fAlias, 0)}Hz)`;
          l3 += stemSvg(c.fAlias, c.cancelled ? 0 : signedVal, g3.sx, g3.sy, col, lbl);
        }
        svg3 = g3.render(l3);
        cap3 = "מקדמים מכוונים (±) של רכיבי תדר חיובי — שומר על סימן היפוך הפאזה!";
      }

      const notes = [];
      if (res.hasCollision) notes.push(`<span class="tag arch">התנגשות תדרים זוהתה! רכיבים חוברו אלגברית כולל סימן ופאזה.</span>`);
      if (res.hasCancellation) notes.push(`<span class="tag bad">שים לב: רכיב סינוס בכפולת f_s/2 מתאפס זהותית (sin(πkn)=0) ונעלם מהאות הדגום!</span>`);

      return `
        <div class="sp-fig-grid">
          ${wrapFigure("שלב 1: לפני דגימה (גבול נייקוויסט)", svg1, "מקדמים מכוונים של רכיבי תדר חיובי לפני הדגימה.")}
          ${wrapFigure("שלב 3: לאחר דגימה וקיפול", svg3, (notes.join(" ") ? notes.join(" ") + "<br>" : "") + cap3)}
        </div>
        <div class="table-wrap" style="margin-top:8px"><table class="sp-table">
          <thead><tr><th>תדר מקורי</th><th>תדר לאחר קיפול</th><th>מקדם לאחר קיפול</th><th>סטטוס</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>`;
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>קצב דגימה $f_s$:</strong></span>
        ${cfg.samplingRates.map((r, i) => `<button type="button" class="btn sm ${i === 0 ? "primary" : ""}" data-fs="${r}">f_s = ${r} Hz</button>`).join("")}
        <label style="display:inline-flex;align-items:center;gap:4px;font-size:0.84rem"><span>מותאם:</span>
          <input type="number" id="${uid}-fs" value="${defaultFs}" step="50" style="width:76px;padding:4px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--paper);color:var(--text)">
        </label>
        <span style="margin-right:6px"><strong>ייצוג ספקטרום:</strong></span>
        <button type="button" class="btn sm primary" data-sv="signed">מקדמים מכוונים (±)</button>
        <button type="button" class="btn sm" data-sv="one-sided">חד-צדדי |A|</button>
        <button type="button" class="btn sm" data-sv="two-sided">דו-צדדי (A/2)</button>
        <button type="button" class="btn sm" id="${uid}-reset">איפוס</button>
      </div>
      <div id="${uid}-body">${buildContent(defaultFs)}</div>`;

    const body = container.querySelector(`#${uid}-body`);
    const inp = container.querySelector(`#${uid}-fs`);
    const redraw = () => {
      inp.value = String(curFs);
      container.querySelectorAll("[data-fs]").forEach((b) => b.classList.toggle("primary", Number(b.dataset.fs) === curFs));
      container.querySelectorAll("[data-sv]").forEach((b) => b.classList.toggle("primary", b.dataset.sv === specView));
      body.innerHTML = buildContent(curFs);
      wireZoomButtons(body);
    };
    container.querySelectorAll("[data-fs]").forEach((b) => b.addEventListener("click", () => { curFs = Number(b.dataset.fs); redraw(); }));
    container.querySelectorAll("[data-sv]").forEach((b) => b.addEventListener("click", () => { specView = b.dataset.sv; redraw(); }));
    inp.addEventListener("input", () => { const v = Number(inp.value); if (v > 0) { curFs = v; redraw(); } });
    container.querySelector(`#${uid}-reset`).addEventListener("click", () => { curFs = defaultFs; specView = "signed"; redraw(); });
    wireZoomButtons(container);
  }

  /* ==========================================================================
     4. INTERACTIVE CONVOLUTION (Prep Q3: x=u(t)-u(t-1), h=e^{-2t}u(t), y=x*h)
     ========================================================================== */
  function renderConvolutionWidget(container, cfg) {
    const a = cfg.a || 2;
    const B = cfg.B || 1;
    const initT = cfg.defaultT !== undefined ? cfg.defaultT : 0.7;
    const uid = "cv-" + Math.random().toString(36).slice(2, 8);

    function yExact(t) {
      if (t < 0) return 0;
      if (t < B) return (1 - Math.exp(-a * t)) / a;
      return ((1 - Math.exp(-a * B)) / a) * Math.exp(-a * (t - B));
    }

    function buildStaticInputPair() {
      // x(t)
      const gx = makeSvg({ xlim: [-0.5, 3.0], ylim: [-0.15, 1.3], xlabel: "t [s]", ylabel: "x(t)", title: `אות הכניסה x(t) = u(t) − u(t−${B})`, height: 185 });
      const lx = polyline([[-0.5, 0], [0, 0], [0, 1], [B, 1], [B, 0], [3.0, 0]], gx.sx, gx.sy, "svg-line-primary");
      // h(t)
      const gh = makeSvg({ xlim: [-0.5, 3.0], ylim: [-0.15, 1.3], xlabel: "t [s]", ylabel: "h(t)", title: `תגובת ההלם h(t) = e^(−${a}t)u(t)`, height: 185 });
      const hpts = [[-0.5, 0], [0, 0]];
      for (let i = 0; i <= 140; i++) { const t = (i / 140) * 3.0; hpts.push([t, Math.exp(-a * t)]); }
      const lh = polyline(hpts, gh.sx, gh.sy, "svg-line-teal");
      return `
        <div class="sp-fig-grid">
          ${wrapFigure("1. אות כניסה x(t)", gx.render(lx), "מלבן ברוחב 1 שניה ובגובה 1.")}
          ${wrapFigure("2. תגובת הלם h(t)", gh.render(lh), "דעיכה אקספוננציאלית סיבתית (t ≥ 0).")}
        </div>`;
    }

    function buildDynamicOverlapAndOutput(tCur) {
      // Panel A: x(tau) and flipped-shifted h(t - tau) with shaded overlap!
      const go = makeSvg({
        xlim: [-0.6, 3.2], ylim: [-0.15, 1.3],
        xlabel: "משתנה האינטגרציה τ [s]", ylabel: "גובה",
        title: `חפיפת קונבולוציה ברגע t = ${fmt(tCur, 2)} s:  x(τ) · h(t−τ)`,
        height: 205
      });
      let lo = polyline([[-0.6, 0], [0, 0], [0, 1], [B, 1], [B, 0], [3.2, 0]], go.sx, go.sy, "svg-line-primary");
      // h(t - tau) is nonzero for tau <= tCur
      const hshift = [];
      for (let i = 0; i <= 160; i++) {
        const tau = -0.6 + (i / 160) * 3.8;
        if (tau <= tCur) hshift.push([tau, Math.exp(-a * (tCur - tau))]);
      }
      if (hshift.length) {
        hshift.push([tCur, 0], [3.2, 0]);
        lo += polyline(hshift, go.sx, go.sy, "svg-line-teal");
      }
      // Shaded overlap region: tau in [0, min(B, tCur)]
      const hiOv = Math.min(B, tCur);
      if (hiOv > 0) {
        const ovPts = [[0, 0]];
        for (let i = 0; i <= 60; i++) {
          const tau = (i / 60) * hiOv;
          ovPts.push([tau, Math.exp(-a * (tCur - tau))]);
        }
        ovPts.push([hiOv, 0]);
        const d = ovPts.map((p, i) => `${i === 0 ? "M" : "L"}${go.sx(p[0]).toFixed(1)},${go.sy(p[1]).toFixed(1)}`).join(" ") + " Z";
        lo += `<path d="${d}" fill="rgba(180,35,24,0.22)" stroke="#b42318" stroke-width="1.2"/>`;
      }
      lo += `<text x="${(go.pad.l + go.pw - 6).toFixed(1)}" y="${(go.pad.t + 16).toFixed(1)}" text-anchor="end" class="svg-callout" fill="#b42318">שטח אדום = y(${fmt(tCur, 2)}) = ${fmt(yExact(tCur), 3)}</text>`;

      // Panel B: Output y(t) with moving red dot at tCur
      const yPeak = yExact(B);
      const gy = makeSvg({
        xlim: [-0.5, 3.2], ylim: [-0.08, yPeak * 1.35],
        xlabel: "t [s]", ylabel: "y(t) = (x * h)(t)",
        title: `אות המוצא y(t) — שיא ב-t = ${B} s (גובה ${fmt(yPeak, 3)})`,
        height: 205
      });
      const ypts = [];
      for (let i = 0; i <= 260; i++) {
        const t = -0.5 + (i / 260) * 3.7;
        ypts.push([t, yExact(t)]);
      }
      let ly = polyline(ypts, gy.sx, gy.sy, "svg-line-accent");
      ly += `<line x1="${gy.sx(B).toFixed(1)}" y1="${gy.pad.t}" x2="${gy.sx(B).toFixed(1)}" y2="${(gy.pad.t + gy.ph).toFixed(1)}" stroke="#94a3b8" stroke-dasharray="4,3"/>`;
      const yc = yExact(tCur);
      ly += `<circle cx="${gy.sx(tCur).toFixed(1)}" cy="${gy.sy(yc).toFixed(1)}" r="5" fill="#b42318" stroke="#fff" stroke-width="1.5"/>`;
      ly += `<text x="${(gy.sx(tCur) + 8).toFixed(1)}" y="${(gy.sy(yc) - 8).toFixed(1)}" class="svg-callout" fill="#b42318">(${fmt(tCur, 2)}, ${fmt(yc, 3)})</text>`;

      return `
        <div class="sp-fig-grid">
          ${wrapFigure("3. חפיפה נעה x(τ)·h(t−τ)", go.render(lo), "השטח האדום הוא האינטגרל y(t) ברגע הנבחר.")}
          ${wrapFigure("4. גרף המוצא y(t) (פתרון מפוצל מלא)", gy.render(ly), "אפס ב-t<0, עלייה אקספוננציאלית ב-[0,1], ודעיכה אקספוננציאלית ב-t≥1.")}
        </div>`;
    }

    container.innerHTML = `
      ${buildStaticInputPair()}
      <div class="sp-interactive-bar" style="margin-top:10px">
        <label style="display:flex;align-items:center;gap:8px;font-size:0.88rem">
          <span><strong>הזזת זמן t:</strong> <span id="${uid}-tval" class="ltr">${fmt(initT, 2)} s</span></span>
          <input type="range" id="${uid}-sl" min="-0.3" max="3.0" step="0.05" value="${initT}" style="width:180px">
        </label>
        <button type="button" class="btn sm" data-ct="-0.1">t < 0 (אפס)</button>
        <button type="button" class="btn sm" data-ct="0.5">t = 0.5 (עלייה)</button>
        <button type="button" class="btn sm" data-ct="1.0">t = 1.0 (שיא)</button>
        <button type="button" class="btn sm" data-ct="1.8">t = 1.8 (דעיכה)</button>
        <button type="button" class="btn sm" id="${uid}-reset">איפוס</button>
      </div>
      <div id="${uid}-dyn">${buildDynamicOverlapAndOutput(initT)}</div>`;

    const sl = container.querySelector(`#${uid}-sl`);
    const tv = container.querySelector(`#${uid}-tval`);
    const dyn = container.querySelector(`#${uid}-dyn`);
    const update = (v) => {
      sl.value = String(v);
      tv.textContent = `${fmt(v, 2)} s`;
      dyn.innerHTML = buildDynamicOverlapAndOutput(v);
      wireZoomButtons(dyn);
    };
    sl.addEventListener("input", () => update(Number(sl.value)));
    container.querySelectorAll("[data-ct]").forEach((b) => b.addEventListener("click", () => update(Number(b.dataset.ct))));
    container.querySelector(`#${uid}-reset`).addEventListener("click", () => update(initT));
    wireZoomButtons(container);
  }

  /* ==========================================================================
     5. WINDOWED COSINE FT (Prep Q4: p(t)=u(t)-u(t-2), v(t)=cos(4t), s=p*v)
     ========================================================================== */
  function renderWindowedCosineWidget(container) {
    const f0 = 2 / Math.PI; // ~0.6366 Hz
    const B = 2;
    const sinc = (u) => Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u);

    const g1 = makeSvg({ xlim: [-0.5, 2.8], ylim: [-1.25, 1.35], xlabel: "t [s]", ylabel: "גובה", title: "1. חלון מלבני p(t) (כחול) וקוסינוס cos(4t) (אפור)", height: 190 });
    const cpts = [];
    for (let i = 0; i <= 260; i++) { const t = -0.5 + (i / 260) * 3.3; cpts.push([t, Math.cos(4 * t)]); }
    let l1 = polyline(cpts, g1.sx, g1.sy, "svg-line-muted");
    l1 += polyline([[-0.5, 0], [0, 0], [0, 1], [B, 1], [B, 0], [2.8, 0]], g1.sx, g1.sy, "svg-line-primary");

    const g2 = makeSvg({ xlim: [-0.5, 2.8], ylim: [-1.25, 1.35], xlabel: "t [s]", ylabel: "s(t)", title: "2. האות המוכפל s(t) = p(t)·cos(4t) (לא-אפס רק ב-[0,2])", height: 190 });
    const spts = [[-0.5, 0], [0, 0]];
    for (let i = 0; i <= 220; i++) { const t = (i / 220) * B; spts.push([t, Math.cos(4 * t)]); }
    spts.push([B, 0], [2.8, 0]);
    const l2 = polyline(spts, g2.sx, g2.sy, "svg-line-accent");

    const g3 = makeSvg({ xlim: [-2.5, 2.5], ylim: [0, 1.3], xlabel: "תדר f [Hz]", ylabel: "|S(f)|", title: "3. ספקטרום |S(f)| = |P * V| — שני פיקי sinc מוזזים ל-±2/π ≈ ±0.64 Hz (ללא 1/2π!)", height: 210 });
    const fpts = [];
    for (let i = 0; i <= 360; i++) {
      const f = -2.5 + (i / 360) * 5.0;
      // P(f) = 2 sinc(2f) e^{-j 2 pi f}
      const pPlusRe = 2 * sinc(2 * (f - f0)) * Math.cos(-2 * Math.PI * (f - f0));
      const pPlusIm = 2 * sinc(2 * (f - f0)) * Math.sin(-2 * Math.PI * (f - f0));
      const pMinRe = 2 * sinc(2 * (f + f0)) * Math.cos(-2 * Math.PI * (f + f0));
      const pMinIm = 2 * sinc(2 * (f + f0)) * Math.sin(-2 * Math.PI * (f + f0));
      fpts.push([f, 0.5 * Math.hypot(pPlusRe + pMinRe, pPlusIm + pMinIm)]);
    }
    let l3 = polyline(fpts, g3.sx, g3.sy, "svg-line-primary");
    l3 += `<line x1="${g3.sx(f0).toFixed(1)}" y1="${g3.pad.t}" x2="${g3.sx(f0).toFixed(1)}" y2="${(g3.pad.t + g3.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3"/>`;
    l3 += `<line x1="${g3.sx(-f0).toFixed(1)}" y1="${g3.pad.t}" x2="${g3.sx(-f0).toFixed(1)}" y2="${(g3.pad.t + g3.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3"/>`;
    l3 += `<text x="${g3.sx(f0).toFixed(1)}" y="${(g3.pad.t + 14).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">+2/π ≈ +0.64 Hz</text>`;
    l3 += `<text x="${g3.sx(-f0).toFixed(1)}" y="${(g3.pad.t + 14).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">−2/π ≈ −0.64 Hz</text>`;

    container.innerHTML = `
      <div class="sp-fig-grid">
        ${wrapFigure("זמן: חלון + קוסינוס", g1.render(l1))}
        ${wrapFigure("זמן: תוצר המכפלה s(t)", g2.render(l2))}
      </div>
      <div style="margin-top:10px">
        ${wrapFigure("תדר: קונבולוציה של sinc עם שני הלמים ב-±2/π Hz", g3.render(l3), "בתחום f (הרץ): כפל בזמן ⇔ קונבולוציה טהורה בתדר S(f)=(P*V)(f) ללא פקטור 1/(2π).")}
      </div>`;
    wireZoomButtons(container);
  }

  /* ==========================================================================
     6. DECIMATION STAGES (Prep Q6 — separate from Q7!)
     ========================================================================== */
  function renderDecimationWidget(container) {
    // x(t) = cos(1000 pi t) + cos(2400 pi t) => 500 Hz, 1200 Hz
    // Stage 1: Original (500, 1200 Hz)
    const g1 = makeSvg({ xlim: [0, 1350], ylim: [0, 1.35], xlabel: "f [Hz]", ylabel: "אמפליטודה", title: "שלב 1 — האות האנלוגי המקורי (500 Hz ו-1200 Hz)", height: 185 });
    let l1 = stemSvg(500, 1, g1.sx, g1.sy, "#1d4ed8", "500 Hz");
    l1 += stemSvg(1200, 1, g1.sx, g1.sy, "#b42318", "1200 Hz");

    // Stage 2: Sampled at fs1 = 1200 Hz (fN1 = 600 Hz) -> 500 Hz stays 500, 1200 folds to 0 Hz (DC)
    const g2 = makeSvg({ xlim: [0, 700], ylim: [0, 1.35], xlabel: "f [Hz]", ylabel: "אמפליטודה", title: "שלב 2 — דגימה ב-f_s1 = 1200 Hz (f_N = 600 Hz): 1200→0 Hz", height: 185 });
    let l2 = nyquistLine(600, 700, g2.sx, g2.pad, g2.ph, "f_N1 = 600 Hz");
    l2 += stemSvg(0, 1, g2.sx, g2.sy, "#0f766e", "0 Hz (DC ← 1200)");
    l2 += stemSvg(500, 1, g2.sx, g2.sy, "#1d4ed8", "500 Hz");

    // Stage 3: Decimated by M=2 -> fs2 = 600 Hz (fN2 = 300 Hz) -> 0 stays 0, 500 folds to 600-500 = 100 Hz
    const g3 = makeSvg({ xlim: [0, 360], ylim: [0, 1.35], xlabel: "f [Hz]", ylabel: "אמפליטודה", title: "שלב 3 — הורדת קצב פי 2 (f_s2 = 600 Hz, f_N = 300 Hz): 500→100 Hz!", height: 185 });
    let l3 = nyquistLine(300, 360, g3.sx, g3.pad, g3.ph, "f_N2 = 300 Hz");
    l3 += stemSvg(0, 1, g3.sx, g3.sy, "#0f766e", "0 Hz (DC)");
    l3 += stemSvg(100, 1, g3.sx, g3.sy, "#b42318", "100 Hz (← 500)");

    container.innerHTML = `
      <div class="sp-fig-grid-3">
        ${wrapFigure("1. אות אנלוגי", g1.render(l1))}
        ${wrapFigure("2. לאחר f_s1 = 1200 Hz", g2.render(l2))}
        ${wrapFigure("3. לאחר Decimation פי 2", g3.render(l3), "ללא מסנן LPF לפני הורדת הקצב: 500 Hz מתקפל ל-100 Hz!")}
      </div>`;
    wireZoomButtons(container);
  }

  /* ==========================================================================
     7. NOISE-BAND FOLDING DIAGRAM (Prep Q7 — interactive band-occupancy diagram)
     ========================================================================== */
  function foldInterval(lo, hi, fs) {
    // Split interval at every multiple of fs/2, fold endpoints linearly
    const fN = fs / 2;
    const cuts = [lo];
    const kStart = Math.floor(lo / fN) + 1;
    const kEnd = Math.ceil(hi / fN) - 1;
    for (let k = kStart; k <= kEnd; k++) cuts.push(k * fN);
    cuts.push(hi);
    const foldPt = (f) => {
      const r = ((f % fs) + fs) % fs;
      return r <= fN ? r : fs - r;
    };
    const segs = [];
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = foldPt(cuts[i] + 1e-9);
      const b = foldPt(cuts[i + 1] - 1e-9);
      segs.push([Math.min(a, b), Math.max(a, b)]);
    }
    // Merge overlapping intervals
    segs.sort((x, y) => x[0] - y[0]);
    const merged = [];
    for (const s of segs) {
      if (!merged.length || s[0] > merged[merged.length - 1][1] + 1e-6) merged.push([s[0], s[1]]);
      else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], s[1]);
    }
    return merged;
  }

  function intersectIntervals(listA, listB) {
    const out = [];
    for (const a of listA) for (const b of listB) {
      const lo = Math.max(a[0], b[0]), hi = Math.min(a[1], b[1]);
      if (hi - lo > 1e-6) out.push([lo, hi]);
    }
    return out;
  }

  function renderBandFoldingWidget(container, cfg) {
    const uid = "bf-" + Math.random().toString(36).slice(2, 8);
    const defaultFs = cfg.fs || 500;

    function build(fs) {
      const fN = fs / 2;
      const maxF = Math.max(650, fs * 1.15);

      // Panel A: Before sampling
      const g1 = makeSvg({ xlim: [0, maxF], ylim: [0, 1.4], yticks: [], xlabel: "תדר אנלוגי f [Hz]", ylabel: "תחום תפוס", title: `לפני דגימה — פסי אות (כחול) ופס רעש (כתום) מול כפולות f_N = ${fmt(fN, 0)} Hz`, height: 185 });
      let l1 = "";
      for (let m = 1; m * fN < maxF; m++) {
        const xm = g1.sx(m * fN);
        l1 += `<line x1="${xm.toFixed(1)}" y1="${g1.pad.t}" x2="${xm.toFixed(1)}" y2="${(g1.pad.t + g1.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3" opacity="0.75"/>`;
        l1 += `<text x="${xm.toFixed(1)}" y="${(g1.pad.t + 13).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">${m === 1 ? "f_N" : `${m}f_N`}=${fmt(m * fN, 0)}</text>`;
      }
      for (const b of cfg.signalBands) {
        const x1 = g1.sx(b[0]), x2 = g1.sx(b[1]);
        l1 += `<rect x="${x1.toFixed(1)}" y="${g1.sy(0.92).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(g1.sy(0.15) - g1.sy(0.92)).toFixed(1)}" fill="rgba(29,78,216,0.22)" stroke="#1d4ed8" stroke-width="2" rx="3"/>`;
        l1 += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="${g1.sy(0.55).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#1d4ed8">אות [${b[0]},${b[1]}]</text>`;
      }
      for (const b of cfg.noiseBands) {
        const x1 = g1.sx(b[0]), x2 = g1.sx(b[1]);
        l1 += `<rect x="${x1.toFixed(1)}" y="${g1.sy(0.92).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(g1.sy(0.15) - g1.sy(0.92)).toFixed(1)}" fill="rgba(217,119,6,0.26)" stroke="#b45309" stroke-width="2" rx="3"/>`;
        l1 += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="${g1.sy(0.55).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b45309">רעש [${b[0]},${b[1]}]</text>`;
      }

      // Fold all bands into [0, fN]
      const foldedSig = cfg.signalBands.flatMap((b) => foldInterval(b[0], b[1], fs));
      const foldedNoise = cfg.noiseBands.flatMap((b) => foldInterval(b[0], b[1], fs));
      const overlaps = intersectIntervals(foldedSig, foldedNoise);
      const totalOverlap = overlaps.reduce((s, o) => s + (o[1] - o[0]), 0);

      // Panel B: Baseband [0, fN]
      const g2 = makeSvg({ xlim: [0, fN * 1.05], ylim: [0, 1.5], yticks: [], xlabel: `תדר בתחום הבסיס [0, ${fmt(fN, 0)} Hz]`, ylabel: "תחום תפוס", title: `לאחר דגימה ב-f_s = ${fs} Hz — רוחב חפיפה כולל: ${fmt(totalOverlap, 1)} Hz`, height: 195 });
      let l2 = nyquistLine(fN, fN * 1.05, g2.sx, g2.pad, g2.ph, `f_N=${fmt(fN, 0)}`);
      for (const b of foldedSig) {
        const x1 = g2.sx(b[0]), x2 = g2.sx(b[1]);
        l2 += `<rect x="${x1.toFixed(1)}" y="${g2.sy(1.18).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(g2.sy(0.65) - g2.sy(1.18)).toFixed(1)}" fill="rgba(29,78,216,0.22)" stroke="#1d4ed8" stroke-width="2" rx="3"/>`;
        l2 += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="${g2.sy(0.92).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#1d4ed8">אות [${fmt(b[0], 0)},${fmt(b[1], 0)}]</text>`;
      }
      for (const b of foldedNoise) {
        const x1 = g2.sx(b[0]), x2 = g2.sx(b[1]);
        l2 += `<rect x="${x1.toFixed(1)}" y="${g2.sy(0.60).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(g2.sy(0.10) - g2.sy(0.60)).toFixed(1)}" fill="rgba(217,119,6,0.26)" stroke="#b45309" stroke-width="2" rx="3"/>`;
        l2 += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="${g2.sy(0.35).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b45309">רעש מקופל [${fmt(b[0], 0)},${fmt(b[1], 0)}]</text>`;
      }
      for (const o of overlaps) {
        const x1 = g2.sx(o[0]), x2 = g2.sx(o[1]);
        l2 += `<rect x="${x1.toFixed(1)}" y="${g2.sy(1.22).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(g2.sy(0.08) - g2.sy(1.22)).toFixed(1)}" fill="rgba(180,35,24,0.28)" stroke="#b42318" stroke-width="2.2" stroke-dasharray="4,2"/>`;
        l2 += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="${g2.sy(1.32).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">חפיפה [${fmt(o[0], 0)},${fmt(o[1], 0)}] (${fmt(o[1] - o[0], 0)} Hz!)</text>`;
      }

      return `
        <div class="sp-fig-grid">
          ${wrapFigure("1. לפני דגימה (מפת פסי תדר)", g1.render(l1), "דיאגרמת תפוסת פסי תדר (Band Occupancy) — לא טענה לספקטרום שטוח.")}
          ${wrapFigure("2. לאחר דגימה בתחום הבסיס [0, f_N]", g2.render(l2), totalOverlap > 0 ? `אזורי חפיפה: ${overlaps.map((o) => `[${fmt(o[0], 0)}, ${fmt(o[1], 0)}]`).join(" , ")} — סה"כ ${fmt(totalOverlap, 1)} Hz.` : "אין חפיפה בין האות לרעש בקצב דגימה זה!")}
        </div>`;
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>קצב דגימה $f_s$:</strong></span>
        <button type="button" class="btn sm primary" data-bfs="500">f_s = 500 Hz (שאלה מקורית)</button>
        <button type="button" class="btn sm" data-bfs="600">f_s = 600 Hz</button>
        <button type="button" class="btn sm" data-bfs="800">f_s = 800 Hz</button>
        <input type="number" id="${uid}-fs" value="${defaultFs}" step="25" style="width:78px;padding:4px 6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--paper);color:var(--text)">
        <button type="button" class="btn sm" id="${uid}-reset">איפוס</button>
      </div>
      <div id="${uid}-body">${build(defaultFs)}</div>`;

    const body = container.querySelector(`#${uid}-body`);
    const inp = container.querySelector(`#${uid}-fs`);
    const setFs = (v) => {
      if (!(v >= 100)) return;
      inp.value = String(v);
      container.querySelectorAll("[data-bfs]").forEach((b) => b.classList.toggle("primary", Number(b.dataset.bfs) === v));
      body.innerHTML = build(v);
      wireZoomButtons(body);
    };
    container.querySelectorAll("[data-bfs]").forEach((b) => b.addEventListener("click", () => setFs(Number(b.dataset.bfs))));
    inp.addEventListener("input", () => setFs(Number(inp.value)));
    container.querySelector(`#${uid}-reset`).addEventListener("click", () => setFs(defaultFs));
    wireZoomButtons(container);
  }

  /* ==========================================================================
     8. DFT REAL STEM PLOT (Live via SP.math.analyzeSinusoidDFT)
     ========================================================================== */
  function buildDFTSingleSvg(opts) {
    const math = M();
    const r = math.analyzeSinusoidDFT({
      fs: opts.fs, N: opts.N, L: opts.L,
      fIn: opts.fIn !== undefined ? opts.fIn : opts.f,
      amp: opts.amp !== undefined ? opts.amp : (opts.A || 1),
      wave: opts.wave || "cos",
      phaseDeg: opts.phaseDeg || 0,
      normMode: opts.normMode || "norm-N"
    });
    if (!r.ok) return `<div class="verifier-err">${esc(r.error)}</div>`;
    const mags = r.X.map((b) => b.mag);
    const ymax = Math.max(0.1, ...mags) * 1.25;
    const g = makeSvg({
      xlim: [-1, r.L], ylim: [0, ymax],
      xlabel: `אינדקס בין k (L = ${r.L}, Δf_pad = ${fmt(r.dfPad, 2)} Hz)`,
      ylabel: opts.normMode === "standard" ? "|X[k]| (סטנדרטי)" : opts.normMode === "norm-L" ? "|X[k]| / L" : "|X[k]| / N (תרגול 3)",
      title: opts.title || `DFT ממשי: ${opts.A || 1}·${opts.wave || "cos"}(2π·${opts.f}t) · fs=${opts.fs}Hz · N=${opts.N}, L=${opts.L}`,
      height: opts.height || 205
    });
    let layers = "";
    // Nyquist line at L/2
    const kNyq = r.L / 2;
    layers += `<line x1="${g.sx(kNyq).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(kNyq).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#b42318" stroke-dasharray="4,3" opacity="0.7"/>`;
    layers += `<text x="${g.sx(kNyq).toFixed(1)}" y="${(g.pad.t + 12).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">f_N (k=${fmt(kNyq, 1)})</text>`;

    // Draw stems (thin stems for all bins with mag > 0.008 * ymax, highlight peaks!)
    const thresh = ymax * 0.008;
    for (const b of r.X) {
      if (b.mag < thresh) continue;
      const isPeak = b.k === r.peakK || b.k === r.mirrorK;
      const px = g.sx(b.k), py = g.sy(b.mag), py0 = g.sy(0);
      const col = isPeak ? (b.k === r.peakK ? "#1d4ed8" : "#0f766e") : "#64748b";
      layers += `<line x1="${px.toFixed(1)}" y1="${py0.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${col}" stroke-width="${isPeak ? 2.4 : 1.1}"/>`;
      if (isPeak || r.L <= 32) {
        layers += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isPeak ? 4 : 2.5}" fill="${col}"/>`;
      }
      if (isPeak && !r.allZero) {
        layers += `<text x="${px.toFixed(1)}" y="${(py - 7).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="${col}">k=${b.k} (${fmt(b.mag, 2)})</text>`;
      }
    }
    if (r.allZero) {
      layers += `<text x="${(g.pad.l + g.pw / 2).toFixed(1)}" y="${(g.pad.t + g.ph / 2).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">כל הדגימות אפס (sin(πn)=0) ⟹ |X[k]| ≡ 0!</text>`;
    }
    return g.render(layers);
  }

  function renderDFTTutorialWidget(container, cfg) {
    const math = M();
    const uid = "dftw-" + Math.random().toString(36).slice(2, 8);
    const initL = cfg.N || 100;
    const initNorm = cfg.normMode || "norm-N";

    function build(L, normMode) {
      const r = math.analyzeSinusoidDFT({ fIn: cfg.f, fs: cfg.fs, N: cfg.N, L, amp: cfg.A || 1, wave: cfg.wave || "cos", normMode });
      const svg = buildDFTSingleSvg({ f: cfg.f, fs: cfg.fs, N: cfg.N, L, A: cfg.A || 1, wave: cfg.wave || "cos", normMode, height: 225 });
      const normText = normMode === "norm-N" ? "נירמול תרגול 3 (חלוקה ב-N המקורי — משמר אמפליטודה A/2)" : normMode === "standard" ? "מוסכמת הרצאה 6 הסטנדרטית (שיא N·A/2)" : "חלוקה ב-L (מקטין שיא פי N/L בריפוד!)";
      return `
        <div class="stat-grid" style="margin-bottom:10px">
          <div class="stat-card"><span class="stat-lbl">מרווח בינים (f_s/L)</span><strong class="ltr">${fmt(r.dfPad, 2)} Hz</strong></div>
          <div class="stat-card"><span class="stat-lbl">מרווח מקורי (1/T)</span><strong class="ltr">${fmt(r.dfOrig, 2)} Hz</strong></div>
          <div class="stat-card"><span class="stat-lbl">שיא חיובי</span><strong class="ltr">k = ${r.peakK}</strong></div>
          <div class="stat-card"><span class="stat-lbl">בן-זוג מראה</span><strong class="ltr">k = ${r.mirrorK}</strong></div>
        </div>
        ${wrapFigure(`DFT Stem Plot — ${normText}`, svg, `N = ${cfg.N}, L = ${L}, f = ${cfg.f} Hz, f_s = ${cfg.fs} Hz. ריפוד באפסים מצופף את הרשת מ-${fmt(r.dfOrig, 2)} Hz ל-${fmt(r.dfPad, 2)} Hz אך לא משנה את מרווח הבינים המקורי 1/T או רוחב האונה הראשית 2/T.`)}
        ${cfg.showTask3Demo ? buildTask3IdenticalSamplesBox() : ""}`;
    }

    function buildTask3IdenticalSamplesBox() {
      // Visual proof of Tutorial 3 Task 3: cos(2pi*15t) and cos(2pi*85t) hit IDENTICAL samples at t = n/100!
      const gt = makeSvg({ xlim: [0, 0.1], ylim: [-2.25, 2.25], xlabel: "t [s] (10 הדגימות הראשונות, f_s = 100 Hz)", ylabel: "x(t)", title: "משימה 3 — שני תדרים אנלוגיים (15 Hz כחול, 85 Hz ירוק) פוגעים בדיוק באותן דגימות!", height: 205 });
      const p15 = [], p85 = [], pSum = [];
      for (let i = 0; i <= 320; i++) {
        const t = (i / 320) * 0.1;
        const y1 = Math.cos(2 * Math.PI * 15 * t);
        const y2 = Math.cos(2 * Math.PI * 85 * t);
        p15.push([t, y1]);
        p85.push([t, y2]);
        pSum.push([t, y1 + y2]);
      }
      let lt = polyline(p85, gt.sx, gt.sy, "", "stroke:#0f766e;stroke-width:1.4;stroke-dasharray:4,3;opacity:0.85");
      lt += polyline(p15, gt.sx, gt.sy, "svg-line-primary");
      lt += polyline(pSum, gt.sx, gt.sy, "svg-line-accent");
      for (let n = 0; n <= 10; n++) {
        const t = n / 100;
        const y = Math.cos(2 * Math.PI * 15 * t);
        lt += `<circle cx="${gt.sx(t).toFixed(1)}" cy="${gt.sy(y).toFixed(1)}" r="4.2" fill="#1d4ed8" stroke="#fff" stroke-width="1.2"/>`;
        lt += `<circle cx="${gt.sx(t).toFixed(1)}" cy="${gt.sy(2 * y).toFixed(1)}" r="4.2" fill="#b42318" stroke="#fff" stroke-width="1.2"/>`;
      }
      const dftSumSvg = buildDFTSingleSvg({ f: 15, fs: 100, N: 100, L: 100, A: 2, wave: "cos", normMode: "norm-N", title: "DFT מנורמל של הסכום cos(15)+cos(85) = 2cos(2π·0.15n): פיק בגובה 1.0!", height: 205 });
      return `
        <div class="sp-fig-grid" style="margin-top:10px">
          ${wrapFigure("משימה 3 (זמן): 15 Hz (כחול), 85 Hz (ירוק מקווקו) והסכום (אדום)", gt.render(lt), "בכל נקודת דגימה t=n/100 שני הגלים שווים זהותית! לכן הסכום שווה ל-2cos(2π·0.15n).")}
          ${wrapFigure("משימה 3 (DFT): זהה לחלוטין לקוסינוס יחיד באמפליטודה 2!", dftSumSvg, "ה-DFT אינו יכול להבחין בין cos(15)+cos(85) לבין 2cos(15) — איבוד מידע בלתי הפיך!")}
        </div>`;
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>אורך DFT (ריפוד באפסים):</strong></span>
        <button type="button" class="btn sm primary" data-dl="${cfg.N}">N = ${cfg.N} (ללא ריפוד)</button>
        <button type="button" class="btn sm" data-dl="${cfg.N * 2}">L = ${cfg.N * 2} (×2)</button>
        <button type="button" class="btn sm" data-dl="${cfg.N * 4}">L = ${cfg.N * 4} (×4)</button>
        <select id="${uid}-norm" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--paper);color:var(--text)">
          <option value="norm-N" ${initNorm === "norm-N" ? "selected" : ""}>תרגול 3 (1/N)</option>
          <option value="standard" ${initNorm === "standard" ? "selected" : ""}>הרצאה 6 (סטנדרטי)</option>
          <option value="norm-L">חלוקה ב-L</option>
        </select>
        <button type="button" class="btn sm" id="${uid}-reset">איפוס</button>
      </div>
      <div id="${uid}-body">${build(initL, initNorm)}</div>`;

    let curL = initL, curNorm = initNorm;
    const body = container.querySelector(`#${uid}-body`);
    const sel = container.querySelector(`#${uid}-norm`);
    const refresh = () => {
      container.querySelectorAll("[data-dl]").forEach((b) => b.classList.toggle("primary", Number(b.dataset.dl) === curL));
      sel.value = curNorm;
      body.innerHTML = build(curL, curNorm);
      wireZoomButtons(body);
    };
    container.querySelectorAll("[data-dl]").forEach((b) => b.addEventListener("click", () => { curL = Number(b.dataset.dl); refresh(); }));
    sel.addEventListener("change", () => { curNorm = sel.value; refresh(); });
    container.querySelector(`#${uid}-reset`).addEventListener("click", () => { curL = initL; curNorm = initNorm; refresh(); });
    wireZoomButtons(container);
  }

  /* ==========================================================================
     9. DFT 7 SIDE-BY-SIDE VISUAL COMPARISONS (Required in Section 8!)
     ========================================================================== */
  function renderDFTComparisonGallery(container) {
    const math = M();
    // Pair 7: Sequence [1,2,3,4] vs IDFT reconstruction
    const seq = [{ re: 1, im: 0 }, { re: 2, im: 0 }, { re: 3, im: 0 }, { re: 4, im: 0 }];
    const dftRes = math.dftSequence(seq, "standard");
    const X = dftRes.X;
    const xRec = math.idftSequence(X, "standard").x;
    const gSeq = makeSvg({ xlim: [-0.5, 3.5], ylim: [0, 4.8], xticks: [0, 1, 2, 3], xlabel: "n", ylabel: "x[n]", title: "סדרה מקורית [1,2,3,4] מול שחזור IDFT (דיוק מוחלט)", height: 185 });
    let lSeq = "";
    seq.forEach((v, i) => {
      lSeq += stemSvg(i, v.re, gSeq.sx, gSeq.sy, "#1d4ed8", fmt(v.re, 0));
      lSeq += `<circle cx="${gSeq.sx(i).toFixed(1)}" cy="${gSeq.sy(xRec[i].re).toFixed(1)}" r="7" fill="none" stroke="#0f766e" stroke-width="2"/>`;
    });
    const gSpec = makeSvg({ xlim: [-0.5, 3.5], ylim: [0, 11.5], xticks: [0, 1, 2, 3], xlabel: "k", ylabel: "|X[k]|", title: "DFT סטנדרטי של [1,2,3,4]: E_time = 30 = (1/4)·120", height: 185 });
    let lSpec = "";
    X.forEach((v, k) => { const m = Math.hypot(v.re, v.im); lSpec += stemSvg(k, m, gSpec.sx, gSpec.sy, "#b42318", fmt(m, 2)); });

    const pairs = [
      {
        title: "1. ריפוד באפסים (L=400) מול הקלטה ארוכה פי 2 (2T, N=200)",
        left: buildDFTSingleSvg({ f: 15.3, fs: 100, N: 100, L: 400, wave: "cos", normMode: "norm-N", title: "ריפוד N=100→L=400 (הרשת חלקה, הזליגה נשארת!)", height: 185 }),
        right: buildDFTSingleSvg({ f: 15.3, fs: 100, N: 200, L: 200, wave: "cos", normMode: "norm-N", title: "הקלטה כפולה T=2s, N=200 (פיק צר פי 2 — רזולוציה אמיתית!)", height: 185 })
      },
      {
        title: "2. מספר שלם של מחזורים (15 Hz) מול מחוץ לרשת (15.3 Hz — זליגה!)",
        left: buildDFTSingleSvg({ f: 15, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "15 Hz (על הרשת): אפס זליגה, פיקים נקיים ב-k=15,85", height: 185 }),
        right: buildDFTSingleSvg({ f: 15.3, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "15.3 Hz (מחוץ לרשת): זליגה ספקטרלית לבינים שכנים", height: 185 })
      },
      {
        title: "3. מתחת לנייקוויסט (15 Hz) מול מעל נייקוויסט (85 Hz ב-f_s=100 Hz — קיפול!)",
        left: buildDFTSingleSvg({ f: 15, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "15 Hz @ f_s=100: תדר אמיתי k=15,85", height: 185 }),
        right: buildDFTSingleSvg({ f: 85, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "85 Hz @ f_s=100: מתחזה בדיוק ל-15 Hz (k=15,85)!", height: 185 })
      },
      {
        title: "4. דגימה מהירה יותר: f_s=100 Hz מול f_s=200 Hz (לאות 85 Hz, T=1s)",
        left: buildDFTSingleSvg({ f: 85, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "f_s=100 Hz (f_N=50): 85 Hz מתקפל ל-k=15!", height: 185 }),
        right: buildDFTSingleSvg({ f: 85, fs: 200, N: 200, L: 200, wave: "cos", normMode: "norm-N", title: "f_s=200 Hz (f_N=100): 85 Hz מזוהה נכון ב-k=85,115!", height: 185 })
      },
      {
        title: "5. סינוס מול קוסינוס בדיוק על נייקוויסט (f = f_s/2 = 50 Hz)",
        left: buildDFTSingleSvg({ f: 50, fs: 100, N: 100, L: 100, wave: "sin", normMode: "norm-N", title: "sin(2π·50t) @ f_s=100: sin(πn)=0 — DFT אפס זהותית!", height: 185 }),
        right: buildDFTSingleSvg({ f: 50, fs: 100, N: 100, L: 100, wave: "cos", normMode: "norm-N", title: "cos(2π·50t) @ f_s=100: (-1)^n — פיק ממוזג בגובה 1 ב-k=50!", height: 185 })
      },
      {
        title: "6. מוסכמת הרצאה 6 (סטנדרטי) מול תרגול 3 (מנורמל 1/N) עבור 2·cos(2π·15t)",
        left: buildDFTSingleSvg({ f: 15, fs: 100, N: 100, L: 100, A: 2, wave: "cos", normMode: "standard", title: "הרצאה 6 (סטנדרטי): שיא = N·A/2 = 100", height: 185 }),
        right: buildDFTSingleSvg({ f: 15, fs: 100, N: 100, L: 100, A: 2, wave: "cos", normMode: "norm-N", title: "תרגול 3 (1/N): שיא = A/2 = 1.0", height: 185 })
      },
      {
        title: "7. סדרה בדידה [1,2,3,4], התמרת DFT ושחזור IDFT + פרסוול",
        left: gSeq.render(lSeq),
        right: gSpec.render(lSpec)
      }
    ];

    container.innerHTML = pairs.map((p) => `
      <div class="card soft" style="margin-bottom:10px;padding:12px">
        <div style="font-weight:800;margin-bottom:8px;color:var(--accent)">${p.title}</div>
        <div class="sp-fig-grid">
          ${wrapFigure("א'", p.left)}
          ${wrapFigure("ב'", p.right)}
        </div>
      </div>`).join("");
    wireZoomButtons(container);
  }

  /* ==========================================================================
     10. ANTI-ALIASING BODE ATTENUATION PLOT & WINDOWING COMPARISON PLOT
     ========================================================================== */
  function renderAntiAliasingPlot(container, cfg) {
    const fc = cfg.fc || 100, B = cfg.B || 60, A = cfg.A || 90;
    const r = M().computeAntiAliasing(fc, B, A);
    const fMax = r.fsConservative * 1.15;
    const g = makeSvg({
      xlim: [0, fMax], ylim: [-A - 18, 12],
      xlabel: "תדר f [Hz]", ylabel: "הנחתת מסנן [dB]",
      title: `עקומת מסנן Anti-Aliasing (f_c=${fc}Hz, B=${B} dB/oct, A=${A} dB)`,
      height: 230
    });
    // Green protected passband [0, fc]
    let layers = `<rect x="${g.sx(0).toFixed(1)}" y="${g.pad.t}" width="${(g.sx(fc) - g.sx(0)).toFixed(1)}" height="${g.ph}" fill="rgba(15,118,110,0.13)"/>`;
    // Dynamic range noise floor -A dB
    layers += `<line x1="${g.pad.l}" y1="${g.sy(-A).toFixed(1)}" x2="${(g.pad.l + g.pw).toFixed(1)}" y2="${g.sy(-A).toFixed(1)}" stroke="#b42318" stroke-dasharray="5,4"/>`;
    layers += `<text x="${(g.pad.l + g.pw - 5).toFixed(1)}" y="${(g.sy(-A) - 5).toFixed(1)}" text-anchor="end" class="svg-callout" fill="#b42318">רצפת תחום דינמי −${A} dB</text>`;
    // Filter curve: 0 dB up to fc, then -B * log2(f/fc)
    const pts = [[0, 0], [fc, 0]];
    for (let i = 1; i <= 140; i++) {
      const f = fc + (i / 140) * (fMax - fc);
      const db = Math.max(-A - 15, -B * Math.log2(f / fc));
      pts.push([f, db]);
    }
    layers += polyline(pts, g.sx, g.sy, "svg-line-primary");
    // Mark f_stop and f_s > f_stop + fc
    layers += `<circle cx="${g.sx(r.fStop).toFixed(1)}" cy="${g.sy(-A).toFixed(1)}" r="4.5" fill="#b42318"/>`;
    layers += `<text x="${g.sx(r.fStop).toFixed(1)}" y="${(g.sy(-A) + 15).toFixed(1)}" text-anchor="middle" class="svg-callout" fill="#b42318">f_stop=${fmt(r.fStop, 1)}Hz</text>`;
    layers += `<line x1="${g.sx(r.fsPassband).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(r.fsPassband).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#0f766e" stroke-width="2" stroke-dasharray="4,3"/>`;
    layers += `<text x="${(g.sx(r.fsPassband) + 4).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="#0f766e">f_s &gt; f_stop+f_c = ${fmt(r.fsPassband, 1)}Hz</text>`;

    container.innerHTML = wrapFigure("עקומת הנחתת מסנן Anti-Aliasing והגנת פס העניין [0, f_c]", g.render(layers), `פס העניין הירוק [0, ${fc} Hz] מוגן מפני התחזות מעל −${A} dB כאשר f_s > ${fmt(r.fsPassband, 1)} Hz (וקונסרבטיבי ללא שום התחזות: f_s > ${fmt(r.fsConservative, 1)} Hz).`);
    wireZoomButtons(container);
  }

  function renderWindowComparisonPlot(container) {
    // Time-domain windows + Frequency-domain dB magnitude
    const gt = makeSvg({ xlim: [0, 1], ylim: [-0.05, 1.15], xlabel: "t / T", ylabel: "w(t)", title: "חלונות בזמן: מלבני (כחול), Hanning (ירוק), Hamming (אדום)", height: 200 });
    const rPts = [[0, 1], [1, 1]], hnPts = [], hmPts = [];
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      hnPts.push([u, 0.5 * (1 - Math.cos(2 * Math.PI * u))]);
      hmPts.push([u, 0.54 - 0.46 * Math.cos(2 * Math.PI * u)]);
    }
    let lt = polyline(rPts, gt.sx, gt.sy, "svg-line-primary");
    lt += polyline(hnPts, gt.sx, gt.sy, "svg-line-teal");
    lt += polyline(hmPts, gt.sx, gt.sy, "svg-line-accent");

    // Frequency response via zero-padded DFT of N=64 window padded to L=1024
    const math = M();
    const N = 64, L = 1024;
    function winDbCurve(fn) {
      const arr = [];
      for (let n = 0; n < L; n++) arr.push({ re: n < N ? fn(n / (N - 1)) : 0, im: 0 });
      const X = math.dftSequence(arr, "standard").X;
      const dc = Math.hypot(X[0].re, X[0].im) || 1;
      const pts = [];
      // Plot normalized frequency f*T from 0 to 6 (bin k corresponds to k*(N/L) cycles per T)
      for (let k = 0; k <= 96; k++) {
        const fT = (k * N) / L;
        const db = 20 * Math.log10(Math.max(1e-4, Math.hypot(X[k].re, X[k].im) / dc));
        pts.push([fT, Math.max(-65, db)]);
      }
      return pts;
    }
    const gf = makeSvg({ xlim: [0, 6], ylim: [-65, 5], xlabel: "תדר מנורמל f·T (כפולות של 1/T)", ylabel: "עוצמה [dB]", title: "ספקטרום חלונות בדציבלים: רוחב פיק מול זליגת אונות צד", height: 200 });
    let lf = polyline(winDbCurve(() => 1), gf.sx, gf.sy, "svg-line-primary");
    lf += polyline(winDbCurve((u) => 0.5 * (1 - Math.cos(2 * Math.PI * u))), gf.sx, gf.sy, "svg-line-teal");
    lf += polyline(winDbCurve((u) => 0.54 - 0.46 * Math.cos(2 * Math.PI * u)), gf.sx, gf.sy, "svg-line-accent");
    lf += `<text x="${gf.sx(1.5).toFixed(1)}" y="${(gf.sy(-13.3) - 6).toFixed(1)}" class="svg-callout" fill="#1d4ed8">מלבני −13.3dB</text>`;
    lf += `<text x="${gf.sx(2.5).toFixed(1)}" y="${(gf.sy(-31.5) - 6).toFixed(1)}" class="svg-callout" fill="#0f766e">Hanning −31.5dB</text>`;
    lf += `<text x="${gf.sx(3.6).toFixed(1)}" y="${(gf.sy(-42) - 6).toFixed(1)}" class="svg-callout" fill="#b42318">Hamming −42dB</text>`;

    container.innerHTML = `
      <div class="sp-fig-grid">
        ${wrapFigure("1. פונקציות החלון בתחום הזמן", gt.render(lt))}
        ${wrapFigure("2. תגובת התדר בדציבלים (dB)", gf.render(lf), "מלבני: צר (2/T) אבל זליגה −13.3 dB. Hanning/Hamming: רחב פי 2 (4/T) אבל מנחית אונות צד ל-−31.5 / −42 dB.")}
      </div>`;
    wireZoomButtons(container);
  }

  /* ==========================================================================
     11. MOED A (DEC 2026) & MOED B PREDICTED VISUAL PLOT PRIMITIVES
     ========================================================================== */
  // 11a. Two-sided Fourier Series |c_k| Magnitude Spectrum (Moed A 2026 Q1 + Moed B twists)
  function renderFSMagnitudeStemWidget(container, cfg) {
    const uid = "fsm-" + Math.random().toString(36).slice(2, 8);
    const kmax = cfg.kmax || 5;
    const T = cfg.T || 1;
    const stems = cfg.stems || [{ k: -3, mag: 0.5 }, { k: 3, mag: 0.5 }];
    const yLimMax = cfg.ymax || Math.max(0.8, ...stems.map((s) => s.mag)) * 1.45;

    const xticks = [];
    for (let k = -kmax; k <= kmax; k++) xticks.push(k);
    const g = makeSvg({
      xlim: [-kmax - 0.5, kmax + 0.5], ylim: [0, yLimMax],
      xticks, xlabel: "אינדקס הרמוניה k", ylabel: "|c_k|",
      title: cfg.title || `ספקטרום אמפליטודה דו-צדדי |c_k| (T = ${T} s, f_0 = ${fmt(1 / T, 2)} Hz)`,
      height: 205
    });
    let layers = "";
    for (const s of stems) {
      const col = s.k === 0 ? "#0f766e" : "#1d4ed8";
      const lbl = s.k === 0 ? `DC=${fmt(s.mag, 2)}` : `${fmt(s.mag, 2)}`;
      layers += stemSvg(s.k, s.mag, g.sx, g.sy, col, lbl);
    }

    if (!cfg.interactive) {
      container.innerHTML = wrapFigure(cfg.title || "ספקטרום דו-צדדי |c_k|", g.render(layers), cfg.caption || "");
      wireZoomButtons(container);
      return;
    }

    // Interactive phase-ambiguity companion time plot (cos vs sin vs shifted cos -> IDENTICAL |c_k|!)
    const posStem = stems.find((s) => s.k > 0) || { k: 3, mag: 0.5 };
    const dcStem = stems.find((s) => s.k === 0);
    const dcVal = dcStem ? dcStem.mag : 0;
    const A = 2 * posStem.mag;
    const fTone = posStem.k / T;

    function buildTimeSvg(mode) {
      const gt = makeSvg({
        xlim: [0, T], ylim: [dcVal - A * 1.35, dcVal + A * 1.35],
        xlabel: `t [s] (מחזור אחד T = ${T} s)`, ylabel: "x(t)",
        title: mode === "cos"
          ? `${dcVal ? fmt(dcVal, 1) + " + " : ""}${fmt(A, 1)}·cos(2π·${fmt(fTone, 2)}t) — נותן בדיוק את אותו |c_k|!`
          : mode === "sin"
          ? `${dcVal ? fmt(dcVal, 1) + " + " : ""}${fmt(A, 1)}·sin(2π·${fmt(fTone, 2)}t) — נותן בדיוק את אותו |c_k|!`
          : `${dcVal ? fmt(dcVal, 1) + " + " : ""}${fmt(A, 1)}·cos(2π·${fmt(fTone, 2)}t + 45°) — פאזה שונה, אותו |c_k|!`,
        height: 205
      });
      const pts = [];
      for (let i = 0; i <= 260; i++) {
        const t = (i / 260) * T;
        const ph = mode === "cos" ? 0 : mode === "sin" ? -Math.PI / 2 : Math.PI / 4;
        pts.push([t, dcVal + A * Math.cos(2 * Math.PI * fTone * t + ph)]);
      }
      return gt.render(polyline(pts, gt.sx, gt.sy, mode === "sin" ? "svg-line-accent" : "svg-line-primary"));
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>הדגמת אובדן פאזה ב-|c_k| (כל השלושה מפיקים גרף |c_k| זהה!):</strong></span>
        <button type="button" class="btn sm primary" data-fm="cos">Cos (φ=0°)</button>
        <button type="button" class="btn sm" data-fm="sin">Sin (φ=−90°)</button>
        <button type="button" class="btn sm" data-fm="shift">Cos + 45°</button>
      </div>
      <div class="sp-fig-grid">
        ${wrapFigure("1. ספקטרום הגודל |c_k| (מהנתון בבוחן)", g.render(layers), cfg.caption || `גובה קו ${fmt(posStem.mag, 2)} ב-k=±${posStem.k} ⟹ אמפליטודה A = 2·${fmt(posStem.mag, 2)} = ${fmt(A, 2)}, תדר f = ${posStem.k}/${T} = ${fmt(fTone, 2)} Hz.`)}
        <div class="sp-fig">
          <div class="sp-fig-head"><span class="sp-fig-title">2. אות בזמן (פאזה לא נראית ב-|c_k|!)</span><button type="button" class="btn sm sp-zoom-btn">הגדל</button></div>
          <div class="sp-fig-canvas" id="${uid}-tplot">${buildTimeSvg("cos")}</div>
          <div class="sp-fig-cap">שנו בין Cos ל-Sin: גרף הזמן זז בפאזה, אך |c_k| נשאר זהה לחלוטין!</div>
        </div>
      </div>`;
    const tp = container.querySelector(`#${uid}-tplot`);
    container.querySelectorAll("[data-fm]").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("[data-fm]").forEach((x) => x.classList.toggle("primary", x === b));
        tp.innerHTML = buildTimeSvg(b.dataset.fm);
      });
    });
    wireZoomButtons(container);
  }

  // 11b. Centered Rectangle X(f) = A*B*sinc(f*B) with Interactive Width Scaling (Moed A 2026 Q2 + Moed B)
  function renderRectSincFTWidget(container, cfg) {
    const uid = "rsf-" + Math.random().toString(36).slice(2, 8);
    const baseB = cfg.B || 1;
    const baseA = cfg.A || 2;
    const fmax = cfg.fmax || 3;
    const sinc = (u) => Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u);

    function buildSvg(multB, multA = 1) {
      const B = baseB * multB;
      const A = baseA * multA;
      const X0 = A * B;
      const z1 = 1 / B;
      const ymax = Math.max(X0 * 1.25, baseA * baseB * 2.2);
      const ymin = -Math.max(X0 * 0.32, baseA * baseB * 0.55);
      const g = makeSvg({
        xlim: [-fmax, fmax], ylim: [ymin, ymax],
        xlabel: "f [Hz]", ylabel: "X(f)",
        title: `X(f) = A·B·sinc(fB)  |  B=${fmt(B, 2)} s, A=${fmt(A, 2)}  ⟹  X(0)=${fmt(X0, 2)}, אפס ראשון ±${fmt(z1, 2)} Hz`,
        height: 215
      });
      const pts = [];
      for (let i = 0; i <= 360; i++) {
        const f = -fmax + (i / 360) * (2 * fmax);
        pts.push([f, X0 * sinc(f * B)]);
      }
      let layers = polyline(pts, g.sx, g.sy, "svg-line-primary");
      // First zeros red dashed lines
      if (z1 <= fmax) {
        layers += `<line x1="${g.sx(z1).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(z1).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#b42318" stroke-width="1.5" stroke-dasharray="4,3"/>`;
        layers += `<line x1="${g.sx(-z1).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(-z1).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#b42318" stroke-width="1.5" stroke-dasharray="4,3"/>`;
        layers += `<text x="${(g.sx(z1) + 4).toFixed(1)}" y="${(g.pad.t + 15).toFixed(1)}" class="svg-callout" fill="#b42318">+1/B=${fmt(z1, 2)}Hz</text>`;
      }
      // Green dot at X(0)
      layers += `<circle cx="${g.sx(0).toFixed(1)}" cy="${g.sy(X0).toFixed(1)}" r="5" fill="#0f766e" stroke="#fff" stroke-width="1.4"/>`;
      layers += `<text x="${(g.sx(0) + 9).toFixed(1)}" y="${(g.sy(X0) - 5).toFixed(1)}" class="svg-callout" fill="#0f766e">X(0) = ${fmt(X0, 2)}</text>`;
      return g.render(layers);
    }

    if (!cfg.interactive) {
      container.innerHTML = wrapFigure(cfg.title || "התמרת פורייה של מלבן ממורכז X(f)", buildSvg(1, 1), cfg.caption || "");
      wireZoomButtons(container);
      return;
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>ניסוי שינוי רוחב המלבן (דואליות זמן ⇔ תדר):</strong></span>
        <button type="button" class="btn sm primary" data-rs="1|1">מקורי (B=${baseB}s, A=${baseA})</button>
        <button type="button" class="btn sm" data-rs="2|1">הכפלת רוחב (2B → X(0) מוכפל, אפס חצוי!)</button>
        <button type="button" class="btn sm" data-rs="0.5|1">חציית רוחב (0.5B → sinc רחב פי 2!)</button>
        <button type="button" class="btn sm" data-rs="2|0.5">שטח קבוע (2B, 0.5A → X(0) קבוע, אנרגיה מתרכזת!)</button>
      </div>
      <div id="${uid}-box">${wrapFigure("התמרת פורייה X(f) = A·B·sinc(fB)", buildSvg(1, 1), "שימו לב: מיקום האפסים ±1/B תלוי רק ברוחב B! גובה השיא X(0)=A·B הוא השטח בזמן.")}</div>`;
    const box = container.querySelector(`#${uid}-box`);
    container.querySelectorAll("[data-rs]").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("[data-rs]").forEach((x) => x.classList.toggle("primary", x === b));
        const [mb, ma] = b.dataset.rs.split("|").map(Number);
        box.innerHTML = wrapFigure("התמרת פורייה X(f) = A·B·sinc(fB)", buildSvg(mb, ma), `B=${fmt(baseB * mb, 2)} s, A=${fmt(baseA * ma, 2)} ⟹ X(0)=${fmt(baseA * ma * baseB * mb, 2)}, אפס ראשון ב-±${fmt(1 / (baseB * mb), 2)} Hz.`);
        wireZoomButtons(box);
      });
    });
    wireZoomButtons(container);
  }

  // 11c. Resolution Main-Lobe Separation Plot (Moed A 2026 Q3 + Moed B Hanning 4/T twist!)
  function renderResolutionLobeWidget(container, cfg) {
    const uid = "res-" + Math.random().toString(36).slice(2, 8);
    const f1 = cfg.f1 || 10;
    const f2 = cfg.f2 || 10.5;
    const initT = cfg.T || 1;
    const initWin = cfg.win || "rect"; // "rect" (2/T) or "hanning" (4/T)
    const df = Math.abs(f2 - f1);
    const sinc = (u) => Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u);
    const hanningMag = (u) => {
      // Normalized Hanning FT magnitude: sinc(u) / (1 - u^2), peak=1 at u=0, first zero at u=±2!
      if (Math.abs(Math.abs(u) - 1) < 1e-6) return 0.5;
      return Math.abs(sinc(u) / (1 - u * u));
    };

    function buildSvg(T, win) {
      const mult = win === "hanning" ? 4 : 2;
      const halfWidth = (mult / 2) / T; // 1/T for rect, 2/T for hanning
      const nullToNull = mult / T;
      const span = Math.max(3, df * 5);
      const g = makeSvg({
        xlim: [f1 - span, f1 + span], ylim: [0, 0.72],
        xlabel: "f [Hz]", ylabel: "|X(f)|",
        title: `חלון ${win === "hanning" ? "Hanning (4/T)" : "מלבני (2/T)"} באורך T=${fmt(T, 2)} s  |  רוחב אונה = ${fmt(nullToNull, 2)} Hz מול Δf = ${fmt(df, 2)} Hz`,
        height: 215
      });
      const pts = [];
      for (let i = 0; i <= 360; i++) {
        const f = (f1 - span) + (i / 360) * (2 * span);
        const u = (f - f1) * T;
        const m = win === "hanning" ? 0.5 * hanningMag(u) : 0.5 * Math.abs(sinc(u));
        pts.push([f, m]);
      }
      let layers = polyline(pts, g.sx, g.sy, "svg-line-primary");
      // First zeros of main lobe (red dashed)
      const zL = f1 - halfWidth, zR = f1 + halfWidth;
      if (zL >= f1 - span) layers += `<line x1="${g.sx(zL).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(zL).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#b42318" stroke-width="1.4" stroke-dasharray="3,3"/>`;
      if (zR <= f1 + span) layers += `<line x1="${g.sx(zR).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(zR).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#b42318" stroke-width="1.4" stroke-dasharray="3,3"/>`;
      // Second tone f2 (orange dashed)
      layers += `<line x1="${g.sx(f2).toFixed(1)}" y1="${g.pad.t}" x2="${g.sx(f2).toFixed(1)}" y2="${(g.pad.t + g.ph).toFixed(1)}" stroke="#d97706" stroke-width="2" stroke-dasharray="6,3"/>`;
      layers += `<text x="${(g.sx(f2) + 4).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="#b45309">f₂ = ${fmt(f2, 2)} Hz</text>`;

      const tCrit = mult / df;
      const status = T > tCrit + 1e-6
        ? { cls: "#0f766e", txt: `מופרדים! (${mult}/T = ${fmt(nullToNull, 2)} < Δf = ${fmt(df, 2)} Hz, כי T > ${fmt(tCrit, 2)} s)` }
        : Math.abs(T - tCrit) < 1e-6
        ? { cls: "#b45309", txt: `גבולי — האונות נוגעות בדיוק (T = ${fmt(tCrit, 2)} s)! עדיין נדרש T > ${fmt(tCrit, 2)} s!` }
        : { cls: "#b42318", txt: `ממוזגים בתוך האונה! (רוחב ${fmt(nullToNull, 2)} Hz ≥ Δf = ${fmt(df, 2)} Hz — צריך T > ${fmt(tCrit, 2)} s)` };
      layers += `<text x="${(g.pad.l + 6).toFixed(1)}" y="${(g.pad.t + 16).toFixed(1)}" class="svg-callout" fill="${status.cls}">${esc(status.txt)}</text>`;
      return g.render(layers);
    }

    if (!cfg.interactive) {
      container.innerHTML = wrapFigure(cfg.title || `אונה ראשית |X(f)| ב-f₁=${f1} Hz מול f₂=${f2} Hz`, buildSvg(initT, initWin), cfg.caption || "");
      wireZoomButtons(container);
      return;
    }

    const tCritRect = 2 / df;
    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>אורך רשומה T:</strong></span>
        <button type="button" class="btn sm primary" data-rt="1">T = 1 s (מקורי)</button>
        <button type="button" class="btn sm" data-rt="${fmt(1 / df, 1)}">T = ${fmt(1 / df, 1)} s (מלכודת 1/T!)</button>
        <button type="button" class="btn sm" data-rt="${fmt(tCritRect, 1)}">T = ${fmt(tCritRect, 1)} s (אונות נוגעות!)</button>
        <button type="button" class="btn sm" data-rt="${fmt(tCritRect + 1, 1)}">T = ${fmt(tCritRect + 1, 1)} s (מופרד!)</button>
        <select id="${uid}-win" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--paper);color:var(--text)">
          <option value="rect" ${initWin === "rect" ? "selected" : ""}>חלון מלבני (רוחב 2/T)</option>
          <option value="hanning" ${initWin === "hanning" ? "selected" : ""}>חלון Hanning (רוחב 4/T! — טוויסט מועד ב')</option>
        </select>
      </div>
      <div id="${uid}-box">${wrapFigure("רזולוציה והפרדת שני תדרים קרובים", buildSvg(initT, initWin), `כלל המפתח מהבוחן: הפרדה מלאה של שתי אונות דורשת 2/T < Δf (כלומר T > ${fmt(tCritRect, 2)} s במלבני, ו-T > ${fmt(4 / df, 2)} s ב-Hanning!).`)}</div>`;

    let curT = initT, curW = initWin;
    const box = container.querySelector(`#${uid}-box`);
    const sel = container.querySelector(`#${uid}-win`);
    const refresh = () => {
      container.querySelectorAll("[data-rt]").forEach((b) => b.classList.toggle("primary", Math.abs(Number(b.dataset.rt) - curT) < 1e-6));
      box.innerHTML = wrapFigure("רזולוציה והפרדת שני תדרים קרובים", buildSvg(curT, curW), `T = ${fmt(curT, 2)} s, חלון ${curW === "hanning" ? "Hanning (4/T)" : "מלבני (2/T)"}.`);
      wireZoomButtons(box);
    };
    container.querySelectorAll("[data-rt]").forEach((b) => b.addEventListener("click", () => { curT = Number(b.dataset.rt); refresh(); }));
    sel.addEventListener("change", () => { curW = sel.value; refresh(); });
    wireZoomButtons(container);
  }

  // 11d. Time-Domain Sampling & Alias Curves (Moed A 2026 Q5 + Moed B Sine Sign-Flip Twist!)
  function renderSamplingTimeAliasWidget(container, cfg) {
    const uid = "sta-" + Math.random().toString(36).slice(2, 8);
    const fs = cfg.fs || 100;
    const p = cfg.fBase || 30;
    const initWave = cfg.wave || "cos";
    const tEnd = cfg.tEnd || 0.1;
    const candidates = cfg.candidates || [p, fs - p, fs + p, p + 10];

    function evalWave(freq, t, wave) {
      return wave === "sin" ? Math.sin(2 * Math.PI * freq * t) : Math.cos(2 * Math.PI * freq * t);
    }

    function buildSvg(compareF, wave) {
      const g = makeSvg({
        xlim: [0, tEnd], ylim: [-1.4, 1.55],
        xlabel: `t [s] (דגימות בקצב f_s = ${fs} Hz)`, ylabel: "x(t)",
        title: `${wave === "sin" ? "סינוס" : "קוסינוס"} ${p} Hz (כחול) מול ${compareF} Hz (אדום מקווקו) על דגימות f_s = ${fs} Hz`,
        height: 215
      });
      const basePts = [], cmpPts = [];
      for (let i = 0; i <= 320; i++) {
        const t = (i / 320) * tEnd;
        basePts.push([t, evalWave(p, t, wave)]);
        cmpPts.push([t, evalWave(compareF, t, wave)]);
      }
      let layers = "";
      if (compareF !== p) {
        layers += polyline(cmpPts, g.sx, g.sy, "", "stroke:#b42318;stroke-width:1.6;stroke-dasharray:5,3;opacity:0.85");
      }
      layers += polyline(basePts, g.sx, g.sy, "svg-line-primary");

      // Sample points & check exact match!
      let maxErr = 0, mismatchN = -1;
      const nCount = Math.round(tEnd * fs);
      for (let n = 0; n <= nCount; n++) {
        const t = n / fs;
        const yB = evalWave(p, t, wave);
        const yC = evalWave(compareF, t, wave);
        const err = Math.abs(yB - yC);
        if (err > maxErr) { maxErr = err; mismatchN = n; }
        layers += `<circle cx="${g.sx(t).toFixed(1)}" cy="${g.sy(yB).toFixed(1)}" r="4.2" fill="#0f766e" stroke="#fff" stroke-width="1.2"/>`;
        if (err > 1e-4) {
          layers += `<circle cx="${g.sx(t).toFixed(1)}" cy="${g.sy(yC).toFixed(1)}" r="3.8" fill="none" stroke="#b42318" stroke-width="1.8"/>`;
        }
      }
      const matchMsg = maxErr < 1e-4
        ? `זהה בכל הדגימות! ${compareF} Hz יכול לייצר את אותם ערכים!`
        : `לא תואם! (הבדל ב-n=${mismatchN}: ${fmt(evalWave(p, mismatchN / fs, wave), 2)} מול ${fmt(evalWave(compareF, mismatchN / fs, wave), 2)}) — אינו יכול להיות האות!`;
      layers += `<text x="${(g.pad.l + 6).toFixed(1)}" y="${(g.pad.t + 15).toFixed(1)}" class="svg-callout" fill="${maxErr < 1e-4 ? "#0f766e" : "#b42318"}">${esc(matchMsg)}</text>`;
      return g.render(layers);
    }

    if (!cfg.interactive) {
      container.innerHTML = wrapFigure(cfg.title || `דגימות בקצב ${fs} Hz על ${initWave}(2π·${p}t)`, buildSvg(p, initWave), cfg.caption || "");
      wireZoomButtons(container);
      return;
    }

    container.innerHTML = `
      <div class="sp-interactive-bar">
        <span><strong>השוו תדר מועמד:</strong></span>
        ${candidates.map((cf, i) => `<button type="button" class="btn sm ${i === 0 ? "primary" : ""}" data-cf="${cf}">${cf} Hz</button>`).join("")}
        <select id="${uid}-wv" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--paper);color:var(--text)">
          <option value="cos" ${initWave === "cos" ? "selected" : ""}>Cosine (מועד א': 70 וגם 130 תואמים!)</option>
          <option value="sin" ${initWave === "sin" ? "selected" : ""}>Sine (טוויסט מועד ב'!: 70 הופך סימן ולא תואם!)</option>
        </select>
      </div>
      <div id="${uid}-box">${wrapFigure(`השוואת תדרים מועמדים על דגימות f_s = ${fs} Hz`, buildSvg(candidates[0], initWave), "נקודות ירוקות = דגימות האות. עיגול אדום ריק = סתירה בין התדר המועמד לבין הדגימות!")}</div>`;

    let curF = candidates[0], curW = initWave;
    const box = container.querySelector(`#${uid}-box`);
    const sel = container.querySelector(`#${uid}-wv`);
    const refresh = () => {
      container.querySelectorAll("[data-cf]").forEach((b) => b.classList.toggle("primary", Number(b.dataset.cf) === curF));
      box.innerHTML = wrapFigure(`השוואת ${curF} Hz (${curW}) מול ${p} Hz`, buildSvg(curF, curW), curW === "sin" && curF === fs - p ? "שימו לב למלכודת מועד ב'! עבור סינוס, f_s - p הופך סימן (−sin) ולכן אינו מתאים לאותן דגימות!" : "בדקו האם העקומה האדומה עוברת דרך כל הנקודות הירוקות.");
      wireZoomButtons(box);
    };
    container.querySelectorAll("[data-cf]").forEach((b) => b.addEventListener("click", () => { curF = Number(b.dataset.cf); refresh(); }));
    sel.addEventListener("change", () => { curW = sel.value; refresh(); });
    wireZoomButtons(container);
  }

  /* ---- Generic Dispatcher for Structured Solution Figures & Practice Question Figures ---- */
  function mountFigure(container, spec) {
    if (!container || !spec) return;
    if (spec.type === "fourier-series") return renderFourierSeriesWidget(container, spec);
    if (spec.type === "ft-time-freq") return renderFTWidget(container, spec);
    if (spec.type === "aliasing-signed") return renderAliasingWidget(container, spec);
    if (spec.type === "convolution") return renderConvolutionWidget(container, spec);
    if (spec.type === "windowed-cosine") return renderWindowedCosineWidget(container, spec);
    if (spec.type === "decimation") return renderDecimationWidget(container, spec);
    if (spec.type === "band-folding") return renderBandFoldingWidget(container, spec);
    if (spec.type === "dft-tutorial") return renderDFTTutorialWidget(container, spec);
    if (spec.type === "dft-comparisons") return renderDFTComparisonGallery(container, spec);
    if (spec.type === "anti-aliasing") return renderAntiAliasingPlot(container, spec);
    if (spec.type === "windowing-compare") return renderWindowComparisonPlot(container, spec);
    if (spec.type === "fs-magnitude-stem") return renderFSMagnitudeStemWidget(container, spec);
    if (spec.type === "rect-sinc-ft") return renderRectSincFTWidget(container, spec);
    if (spec.type === "resolution-lobe") return renderResolutionLobeWidget(container, spec);
    if (spec.type === "sampling-time-alias") return renderSamplingTimeAliasWidget(container, spec);
    if (spec.type === "dft-static") {
      container.innerHTML = wrapFigure(spec.title || "תרשים DFT", buildDFTSingleSvg(spec), spec.caption || "");
      wireZoomButtons(container);
    }
  }

  SP.plot = {
    mountFigure,
    buildDFTSingleSvg,
    renderFourierSeriesWidget,
    renderFTWidget,
    renderAliasingWidget,
    renderConvolutionWidget,
    renderWindowedCosineWidget,
    renderDecimationWidget,
    renderBandFoldingWidget,
    renderDFTTutorialWidget,
    renderDFTComparisonGallery,
    renderAntiAliasingPlot,
    renderWindowComparisonPlot,
    openZoomModal,
    wireZoomButtons,
    _testHelpers: { computeFSExactCoeffs, evalPeriodicPiecewise, foldInterval, intersectIntervals }
  };
})();
