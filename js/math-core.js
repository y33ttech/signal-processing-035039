/* ==========================================================================
   Shared Mathematical Core for Signal Processing 035039 (Single Source of Truth)
   Used by: Exam Room calculators, Canvas simulations, Exam grader, and Node tests.
   Guarantees:
     - Exact BigInt rational arithmetic for GCD / fundamental frequency
     - Real complex DFT / IDFT / Parseval (even & odd N, standard / 1/N / 1/L)
     - Phase-aware signed aliasing with complex phasor summation & cancellation
     - Explicit validation & clear Hebrew/English error messages on invalid inputs
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  /* ---------------- Helpers & Validation ---------------- */
  function bgcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) { const t = a % b; a = b; b = t; }
    return a;
  }
  function blcm(a, b) {
    if (a === 0n || b === 0n) return 0n;
    const g = bgcd(a, b);
    const r = (a / g) * b;
    return r < 0n ? -r : r;
  }

  function normRad(phi) {
    let p = ((phi + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (Math.abs(p + Math.PI) < 1e-12) p = Math.PI;
    if (Math.abs(p) < 1e-12) p = 0;
    return p;
  }

  function fmtNum(x, digits = 4) {
    if (!Number.isFinite(x)) return "NaN";
    const r = Math.abs(x) < 1e-10 ? 0 : x;
    return Number(r.toFixed(digits)).toString();
  }

  function fmtComplex(re, im, digits = 4) {
    const r = Math.abs(re) < 1e-9 ? 0 : re;
    const i = Math.abs(im) < 1e-9 ? 0 : im;
    if (i === 0) return fmtNum(r, digits);
    if (r === 0) return `${fmtNum(i, digits)}j`;
    const sign = i >= 0 ? " + " : " - ";
    return `${fmtNum(r, digits)}${sign}${fmtNum(Math.abs(i), digits)}j`;
  }

  /* Strict numeric / fraction / pi parser (rejects junk strings explicitly!) */
  function parseStrictNumber(raw) {
    if (typeof raw === "number") {
      if (!Number.isFinite(raw)) return { ok: false, error: "ערך אינו סופי" };
      return { ok: true, value: raw };
    }
    const s = String(raw == null ? "" : raw).trim().replace(/,/g, ".").replace(/π/g, "pi");
    if (!s) return { ok: false, error: "שדה ריק — יש להזין מספר." };
    // Reject anything outside digits, operators, parens, dot, e/E scientific, pi, sqrt
    const stripped = s.replace(/pi/gi, "").replace(/sqrt/gi, "");
    if (/[^0-9+\-*/().\seE]/.test(stripped)) {
      return { ok: false, error: `קלט לא תקין: "${raw}"` };
    }
    try {
      const expr = s
        .replace(/pi/gi, `(${Math.PI})`)
        .replace(/sqrt\s*\(/gi, "Math.sqrt(");
      const v = Function('"use strict"; return (' + expr + ");")();
      if (typeof v !== "number" || !Number.isFinite(v)) {
        return { ok: false, error: `ביטוי לא חוקי: "${raw}"` };
      }
      return { ok: true, value: v };
    } catch (e) {
      return { ok: false, error: `לא ניתן לפרש את הביטוי "${raw}"` };
    }
  }

  /* ---------------- 1. Exact Rational GCD & Periodicity ---------------- */
  function parseRationalToken(raw) {
    const s = String(raw == null ? "" : raw).trim().replace(/π/g, "pi");
    if (!s) return { ok: false, error: "קלט ריק" };
    // Explicitly detect irrational tokens: pi, sqrt(non-square), e
    if (/\bpi\b/i.test(s)) {
      const val = parseStrictNumber(s);
      return val.ok
        ? { ok: true, irrational: true, tag: "pi", raw: s, value: val.value }
        : { ok: false, error: `קלט לא תקין: "${s}"` };
    }
    const sqMatch = s.match(/^([+-]?\d*(?:\.\d+)?)?\s*\*?\s*sqrt\(\s*(\d+)\s*\)$/i);
    if (sqMatch) {
      const n = parseInt(sqMatch[2], 10);
      const r = Math.round(Math.sqrt(n));
      if (r * r !== n) {
        const coef = sqMatch[1] ? parseFloat(sqMatch[1]) : 1;
        return { ok: true, irrational: true, tag: `sqrt(${n})`, raw: s, value: coef * Math.sqrt(n) };
      }
    }
    if (/sqrt/i.test(s)) {
      const val = parseStrictNumber(s);
      if (!val.ok) return val;
      return { ok: true, irrational: true, tag: s, raw: s, value: val.value };
    }
    // Exact fraction a/b
    const fracMatch = s.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
    if (fracMatch) {
      const p = BigInt(fracMatch[1]);
      const q = BigInt(fracMatch[2]);
      if (q === 0n) return { ok: false, error: `חלוקה באפס ב-"${s}"` };
      if (p <= 0n) return { ok: false, error: `התדר חייב להיות חיובי: "${s}"` };
      const g = bgcd(p, q);
      return { ok: true, irrational: false, p: p / g, q: q / g, value: Number(p) / Number(q), raw: s };
    }
    // Exact terminating decimal (arbitrary precision via string digits!)
    const decMatch = s.match(/^\+?(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    if (decMatch) {
      const intPart = decMatch[1];
      const fracPart = decMatch[2] || "";
      const exp = decMatch[3] ? parseInt(decMatch[3], 10) : 0;
      let digits = BigInt(intPart + fracPart);
      if (digits <= 0n) return { ok: false, error: `התדר חייב להיות חיובי: "${s}"` };
      let pow10 = exp - fracPart.length;
      let p = digits, q = 1n;
      if (pow10 >= 0) p = digits * (10n ** BigInt(pow10));
      else q = 10n ** BigInt(-pow10);
      const g = bgcd(p, q);
      return { ok: true, irrational: false, p: p / g, q: q / g, value: Number(p) / Number(q), raw: s };
    }
    return { ok: false, error: `קלט לא מזוהה: "${s}" (השתמשו במספרים עשרוניים, שברים כמו 1/3, או pi / sqrt(2))` };
  }

  function computeFundamental(tokens) {
    if (!Array.isArray(tokens) || !tokens.length) {
      return { ok: false, error: "יש להזין לפחות תדר אחד." };
    }
    const parsed = [];
    for (const t of tokens) {
      const r = parseRationalToken(t);
      if (!r.ok) return r;
      parsed.push(r);
    }
    // Check irrational ratios: periodic iff all share the exact same irrational factor
    const irr = parsed.filter((x) => x.irrational);
    const rat = parsed.filter((x) => !x.irrational);
    if (irr.length > 0) {
      // If mixed rational + irrational OR two distinct irrational bases (e.g. sqrt(2) and pi)
      const tags = new Set(irr.map((x) => x.tag));
      if (rat.length > 0 || tags.size > 1) {
        const pairA = rat.length ? rat[0].raw : irr[0].raw;
        const pairB = rat.length ? irr[0].raw : irr.find((x) => x.tag !== irr[0].tag).raw;
        return {
          ok: true, periodic: false, parsed,
          reason: `יחס התדרים ${pairB} / ${pairA} הוא אי-רציונלי — לכן הסכום אינו מחזורי (כמעט-מחזורי).`
        };
      }
      // Single irrational tag only (e.g. single tone pi Hz)
      if (irr.length === 1) {
        return {
          ok: true, periodic: true, irrationalSingle: true, parsed,
          f0: irr[0].value, T0: 1 / irr[0].value,
          f0Str: irr[0].raw, T0Str: `1 / (${irr[0].raw})`,
          harmonics: [1]
        };
      }
    }

    // All rational: common denominator D = lcm(q_i), numerators n_i = p_i * (D / q_i)
    let D = 1n;
    for (const x of parsed) D = blcm(D, x.q);
    const numerators = parsed.map((x) => x.p * (D / x.q));
    let g = numerators[0];
    for (let i = 1; i < numerators.length; i++) g = bgcd(g, numerators[i]);

    const f0g = bgcd(g, D);
    const f0p = g / f0g, f0q = D / f0g;
    const T0p = f0q, T0q = f0p;
    const harmonics = numerators.map((n) => Number(n / g));

    const f0Val = Number(f0p) / Number(f0q);
    const T0Val = Number(T0p) / Number(T0q);
    const f0Frac = f0q === 1n ? `${f0p}` : `${f0p}/${f0q}`;
    const T0Frac = T0q === 1n ? `${T0p}` : `${T0p}/${T0q}`;

    // Beats between first two frequencies (if >= 2)
    let beats = null;
    if (parsed.length >= 2) {
      const f1 = parsed[0].value, f2 = parsed[1].value;
      beats = {
        f1, f2,
        fc: (f1 + f2) / 2,
        fm: Math.abs(f2 - f1) / 2,
        fBeat: Math.abs(f2 - f1),
        TBeat: Math.abs(f2 - f1) > 1e-12 ? 1 / Math.abs(f2 - f1) : Infinity
      };
    }

    return {
      ok: true, periodic: true, parsed,
      D: D.toString(),
      numerators: numerators.map((n) => n.toString()),
      gcdNum: g.toString(),
      f0: f0Val, T0: T0Val,
      f0Frac, T0Frac,
      harmonics, beats
    };
  }

  /* ---------------- 2. Complex Sequence DFT, IDFT & Parseval ---------------- */
  function parseComplexToken(raw) {
    const s = String(raw == null ? "" : raw).trim().replace(/\s+/g, "").replace(/i/gi, "j");
    if (!s) return { ok: false, error: "ערך ריק בסדרה" };
    // Pure real?
    if (!s.includes("j")) {
      const r = parseStrictNumber(s);
      return r.ok ? { ok: true, re: r.value, im: 0 } : r;
    }
    // Match a+bj, a-bj, bj, j, -j
    const m = s.match(/^([+-]?(?:\d+(?:\.\d+)?))?([+-]?(?:\d+(?:\.\d+)?)?)j$/);
    if (!m) return { ok: false, error: `מספר מרוכב לא תקין: "${raw}" (למשל 2-3j)` };
    let re = 0, imStr = "";
    if (m[1] && m[2]) {
      re = parseFloat(m[1]);
      imStr = m[2];
    } else if (m[1] && !m[2]) {
      // Purely imaginary like "3j" or "-2.5j"
      re = 0;
      imStr = m[1];
    } else {
      re = 0;
      imStr = m[2] || "";
    }
    let im;
    if (imStr === "" || imStr === "+") im = 1;
    else if (imStr === "-") im = -1;
    else im = parseFloat(imStr);
    if (!Number.isFinite(re) || !Number.isFinite(im)) return { ok: false, error: `מספר מרוכב לא תקין: "${raw}"` };
    return { ok: true, re, im };
  }

  function dftSequence(seq, normMode = "standard", Lpad = null) {
    if (!Array.isArray(seq) || seq.length === 0) {
      return { ok: false, error: "הסדרה ריקה — יש להזין לפחות דגימה אחת." };
    }
    const N = seq.length;
    const L = Lpad == null ? N : Lpad;
    if (!Number.isInteger(L) || L < N) {
      return { ok: false, error: `אורך ה-DFT (L=${L}) חייב להיות מספר שלם הגדול או שווה ל-N=${N}.` };
    }
    const x = seq.map((v) => typeof v === "number" ? { re: v, im: 0 } : { re: v.re || 0, im: v.im || 0 });
    // Time-domain energy (only N original samples; padded zeros add 0 energy)
    let energyTime = 0;
    for (let n = 0; n < N; n++) energyTime += x[n].re * x[n].re + x[n].im * x[n].im;

    const scale = normMode === "norm-N" ? 1 / N : normMode === "norm-L" ? 1 / L : 1;
    const X = [];
    let sumSqStandard = 0;
    for (let k = 0; k < L; k++) {
      let re = 0, im = 0;
      for (let n = 0; n < N; n++) {
        const ang = (-2 * Math.PI * k * n) / L;
        const c = Math.cos(ang), s = Math.sin(ang);
        re += x[n].re * c - x[n].im * s;
        im += x[n].re * s + x[n].im * c;
      }
      sumSqStandard += re * re + im * im;
      const sr = re * scale, si = im * scale;
      const mag = Math.hypot(sr, si);
      const phase = mag < 1e-10 ? 0 : Math.atan2(si, sr);
      X.push({ k, re: sr, im: si, mag, phase, rawRe: re, rawIm: im });
    }
    const energyFreq = sumSqStandard / L; // Parseval: sum |x|^2 = (1/L) sum |X_std|^2
    const powerTime = energyTime / N;
    return { ok: true, N, L, normMode, X, energyTime, energyFreq, powerTime };
  }

  function idftSequence(Xseq, normMode = "standard") {
    if (!Array.isArray(Xseq) || Xseq.length === 0) {
      return { ok: false, error: "סדרת X[k] ריקה." };
    }
    const N = Xseq.length;
    const X = Xseq.map((v) => typeof v === "number" ? { re: v, im: 0 } : { re: v.re || 0, im: v.im || 0 });
    const scale = normMode === "standard" ? 1 / N : 1;
    const x = [];
    for (let n = 0; n < N; n++) {
      let re = 0, im = 0;
      for (let k = 0; k < N; k++) {
        const ang = (2 * Math.PI * k * n) / N;
        const c = Math.cos(ang), s = Math.sin(ang);
        re += X[k].re * c - X[k].im * s;
        im += X[k].re * s + X[k].im * c;
      }
      x.push({ n, re: re * scale, im: im * scale });
    }
    return { ok: true, N, x };
  }

  /* ---------------- 3. Real Sinusoid DFT Analyzer (Handles Even/Odd L, Leakage, Norms) ---------------- */
  function analyzeSinusoidDFT({ fs, N, L, fIn, wave = "cos", amp = 1, phaseDeg = 0, normMode = "norm-N" }) {
    if (!Number.isFinite(fs) || fs <= 0) return { ok: false, error: "קצב הדגימה f_s חייב להיות חיובי." };
    if (!Number.isInteger(N) || N < 1) return { ok: false, error: `מספר הדגימות N חייב להיות מספר שלם חיובי (הוזן ${N}).` };
    if (!Number.isInteger(L) || L < N) return { ok: false, error: `אורך ה-DFT (L=${L}) חייב להיות שלם וגדול או שווה ל-N=${N}.` };
    if (!Number.isFinite(fIn) || fIn < 0) return { ok: false, error: "תדר האות חייב להיות אי-שלילי." };
    if (!Number.isFinite(amp)) return { ok: false, error: "אמפליטודה לא תקינה." };

    const phi = (phaseDeg * Math.PI) / 180;
    const T = N / fs;
    const dfOrig = fs / N;     // 1/T (original bin spacing)
    const dfPad = fs / L;      // padded grid spacing
    const fN = fs / 2;
    const isEvenL = L % 2 === 0;
    const maxPosK = Math.floor(L / 2);

    // Sample actual sequence x[n]
    const samples = [];
    for (let n = 0; n < N; n++) {
      const t = n / fs;
      const arg = 2 * Math.PI * fIn * t + phi;
      const val = wave === "sin" ? amp * Math.sin(arg) : amp * Math.cos(arg);
      samples.push(Math.abs(val) < 1e-13 ? 0 : val);
    }

    const res = dftSequence(samples, normMode, L);
    if (!res.ok) return res;

    // Signed folding analysis
    const fold = foldSingleComponent({ amp, f: fIn, wave, phaseDeg }, fs);
    const fObs = fold.fAlias;
    const theoreticalBin = (fObs * L) / fs;
    const cyclesInWindow = fIn * T;
    const onOrigGrid = Math.abs(cyclesInWindow - Math.round(cyclesInWindow)) < 1e-6;
    const onPadGrid = Math.abs(theoreticalBin - Math.round(theoreticalBin)) < 1e-6;

    // Actual positive-side maximum bin (0 .. floor(L/2))
    let peakK = 0, peakMag = -1;
    for (let k = 0; k <= maxPosK; k++) {
      if (res.X[k].mag > peakMag) { peakMag = res.X[k].mag; peakK = k; }
    }
    const allZero = peakMag < 1e-10;
    const mirrorK = (L - peakK) % L;
    const peakFreqHz = peakK * dfPad;

    return {
      ok: true,
      fs, N, L, T, dfOrig, dfPad, fN, isEvenL, maxPosK,
      fIn, wave, amp, phaseDeg, normMode,
      fObs,
      aliased: fIn > fN + 1e-12,
      atNyquist: Math.abs(fIn - fN) < 1e-12,
      atDC: Math.abs(fObs) < 1e-12,
      theoreticalBin,
      cyclesInWindow,
      onOrigGrid,
      onPadGrid,
      hasLeakage: !onOrigGrid && !allZero,
      allZero,
      peakK,
      mirrorK,
      peakMag,
      peakFreqHz,
      samples,
      X: res.X,
      energyTime: res.energyTime,
      energyFreq: res.energyFreq,
      powerTime: res.powerTime
    };
  }

  /* ---------------- 4. Phase-Aware Signed Aliasing Engine ---------------- */
  /**
   * Represents any sinusoid as A * cos(2*pi*f*t + phi):
   *   A * sin(2*pi*f*t + phi) = A * cos(2*pi*f*t + phi - pi/2)
   * Under sampling at fs:
   *   Let r = f mod fs in [0, fs).
   *   - If r <= fs/2: f_alias = r, phi_alias = phi  (non-inverting zone)
   *   - If r > fs/2:  f_alias = fs - r, phi_alias = -phi  (inverting zone: cos(2*pi*(fs-f_a)t + phi) = cos(2*pi*f_a*t - phi)!)
   * Check for pure sine (phi = -pi/2):
   *   - Non-inverting: phi' = -pi/2 -> +A sin(2*pi*f_a*t)
   *   - Inverting:     phi' = +pi/2 -> cos(2*pi*f_a*t + pi/2) = -A sin(2*pi*f_a*t)!! (SIGN FLIP!)
   * Check for f_alias = 0 (DC):
   *   A * cos(phi) (constant! So pure sine -> A*cos(-pi/2) = 0!)
   * Check for f_alias = fs/2 (Nyquist):
   *   A * cos(pi*n + phi) = (-1)^n * A * cos(phi) (pure sine -> 0! pure cosine -> (-1)^n * A!)
   */
  function foldSingleComponent(comp, fs) {
    const f = comp.f;
    const A = comp.amp;
    const basePhi = ((comp.phaseDeg || 0) * Math.PI) / 180 + (comp.wave === "sin" ? -Math.PI / 2 : 0);
    const r = ((f % fs) + fs) % fs;
    const fN = fs / 2;
    let fAlias, phiAlias, inverted;
    if (r <= fN + 1e-12) {
      fAlias = Math.abs(r - fN) < 1e-12 ? fN : r;
      phiAlias = normRad(basePhi);
      inverted = false;
    } else {
      fAlias = fs - r;
      phiAlias = normRad(-basePhi);
      inverted = true;
    }
    // Complex phasor Z = A * e^{j phiAlias} so Re{ Z * e^{j 2pi fAlias t} } = A cos(2pi fAlias t + phiAlias)
    // Wait: at DC (fAlias=0) and Nyquist (fAlias=fs/2), Im part vanishes identically in real samples!
    let re = A * Math.cos(phiAlias);
    let im = A * Math.sin(phiAlias);
    const atDC = Math.abs(fAlias) < 1e-9;
    const atNyq = Math.abs(fAlias - fN) < 1e-9;
    if (atDC || atNyq) {
      im = 0; // sin(0) = 0 and sin(pi*n) = 0 for every integer n!
    }
    // Effective signed cosine & sine coefficients:
    // Re{ (re + j im) e^{j w t} } = re * cos(w t) - im * sin(w t)
    const cosCoef = Math.abs(re) < 1e-10 ? 0 : re;
    const sinCoef = Math.abs(im) < 1e-10 ? 0 : -im;
    return {
      ...comp,
      fN, r, fAlias: Math.round(fAlias * 1e6) / 1e6,
      aliased: f > fN + 1e-12,
      inverted, atDC, atNyq,
      re: cosCoef, im: -sinCoef,
      cosCoef, sinCoef
    };
  }

  function analyzeAliasing(components, fs) {
    if (!Number.isFinite(fs) || fs <= 0) return { ok: false, error: "קצב הדגימה f_s חייב להיות חיובי." };
    if (!Array.isArray(components) || !components.length) return { ok: false, error: "יש להזין לפחות רכיב אחד." };

    const fN = fs / 2;
    const folded = [];
    for (const c of components) {
      if (!Number.isFinite(c.f) || c.f < 0 || !Number.isFinite(c.amp)) {
        return { ok: false, error: "אחד התדרים או האמפליטודות אינו מספר תקין." };
      }
      folded.push(foldSingleComponent(c, fs));
    }

    // Group by fAlias (tolerance 1e-5 Hz) and sum phasors algebraically!
    const groups = [];
    for (const item of folded) {
      let g = groups.find((x) => Math.abs(x.fAlias - item.fAlias) < 1e-5);
      if (!g) {
        g = { fAlias: item.fAlias, atDC: item.atDC, atNyq: item.atNyq, cosSum: 0, sinSum: 0, sources: [] };
        groups.push(g);
      }
      g.cosSum += item.cosCoef;
      g.sinSum += item.sinCoef;
      g.sources.push(item);
    }

    groups.sort((a, b) => a.fAlias - b.fAlias);
    const combined = groups.map((g) => {
      const c = Math.abs(g.cosSum) < 1e-10 ? 0 : g.cosSum;
      const s = Math.abs(g.sinSum) < 1e-10 ? 0 : g.sinSum;
      const amp = Math.hypot(c, s);
      const phiRad = amp < 1e-10 ? 0 : Math.atan2(-s, c); // c cos - (-s) sin = amp cos(w t + phi)
      const phiDeg = (phiRad * 180) / Math.PI;
      const collision = g.sources.length > 1;
      const cancelled = amp < 1e-9;
      return {
        fAlias: g.fAlias,
        atDC: g.atDC,
        atNyq: g.atNyq,
        cosCoef: c,
        sinCoef: s,
        amp,
        phiDeg,
        collision,
        cancelled,
        sources: g.sources
      };
    });

    return {
      ok: true, fs, fN,
      folded,
      combined,
      hasCollision: combined.some((g) => g.collision),
      hasCancellation: combined.some((g) => g.cancelled)
    };
  }

  function possibleSources(p, fs, count = 6) {
    const set = new Set();
    for (let m = 0; m <= 10; m++) {
      const a = Math.abs(m * fs - p), b = Math.abs(m * fs + p);
      if (a >= 0) set.add(Math.round(a * 1e6) / 1e6);
      if (b >= 0) set.add(Math.round(b * 1e6) / 1e6);
    }
    return Array.from(set).sort((x, y) => x - y).slice(0, count);
  }

  /* ---------------- 5. Anti-Aliasing Filter Design ---------------- */
  function computeAntiAliasing(fc, B, A) {
    if (!(fc > 0 && B > 0 && A > 0)) {
      return { ok: false, error: "כל הערכים (f_c, B, A) חייבים להיות חיוביים." };
    }
    const nOct = A / B;
    const ratio = Math.pow(2, nOct);
    const fStop = fc * ratio;
    return {
      ok: true, fc, B, A, nOct, ratio, fStop,
      fsConservative: 2 * fStop,
      fsPassband: fStop + fc
    };
  }

  /* ---------------- 6. Complex Arithmetic ---------------- */
  function complexPolar(re, im) {
    const mag = Math.hypot(re, im);
    const rad = Math.atan2(im, re);
    const deg = (rad * 180) / Math.PI;
    return { re, im, mag, rad, deg };
  }

  /* ---------------- 7. Windowing Parameters ---------------- */
  function computeWindowing(winType, T, f1, f2, a2) {
    if (!(T > 0)) return { ok: false, error: "אורך החלון T חייב להיות חיובי." };
    const specs = {
      rect:    { name: "מלבני (Rectangular)", mult: 2, sidelobeDb: -13.3 },
      hanning: { name: "האנינג (Hanning)",    mult: 4, sidelobeDb: -31.5 },
      hamming: { name: "האמינג (Hamming)",    mult: 4, sidelobeDb: -42.0 }
    };
    const sp = specs[winType] || specs.rect;
    const mainLobeHz = sp.mult / T;
    const dfBin = 1 / T;
    const dfTones = Math.abs(f2 - f1);
    const tMinRect = dfTones > 1e-9 ? 2 / dfTones : Infinity;
    const a2Db = a2 > 0 ? 20 * Math.log10(a2) : -Infinity;
    // Exact rectangular sinc level at dfTones:
    const u = dfTones * T;
    const rectSinc = Math.abs(u) < 1e-9 ? 1 : Math.abs(Math.sin(Math.PI * u) / (Math.PI * u));
    const rectLevelAtF2Db = rectSinc > 1e-9 ? 20 * Math.log10(rectSinc) : -Infinity;
    return {
      ok: true, ...sp, T, dfBin, mainLobeHz, dfTones, tMinRect, a2Db,
      inMainLobe: dfTones < mainLobeHz / 2,
      rectLevelAtF2Db,
      maskedByRect: winType === "rect" && a2Db < rectLevelAtF2Db
    };
  }

  /* ---------------- 8. Piecewise Fourier Series Numerical Evaluator ---------------- */
  function evalFourierSeries(kind, T, A, Kmax = 5) {
    if (!(T > 0) || !Number.isFinite(A)) return { ok: false, error: "T חייב להיות חיובי ו-A מספר תקין." };
    const M = 2000;
    const dt = T / M;
    const f0 = 1 / T;
    const samples = [];
    for (let i = 0; i < M; i++) {
      const t = (i + 0.5) * dt; // midpoint rule on [0, T)
      let x = 0;
      if (kind === "sq-odd") x = t < T / 2 ? A : -A;
      else if (kind === "sq-even") x = (t < T / 4 || t >= (3 * T) / 4) ? A : -A;
      else if (kind === "ramp-odd") {
        const ts = t < T / 2 ? t : t - T; // map to [-T/2, T/2)
        x = A * ts;
      } else if (kind === "pulse-50") x = (t < T / 4 || t >= (3 * T) / 4) ? A : 0;
      samples.push({ t, x });
    }
    let energyPeriod = 0, sumX = 0;
    for (const p of samples) { energyPeriod += p.x * p.x * dt; sumX += p.x * dt; }
    const powerAvg = energyPeriod / T;
    const c0 = sumX / T;
    const a0 = 2 * c0;
    const coeffs = [];
    for (let n = 1; n <= Kmax; n++) {
      let an = 0, bn = 0;
      for (const p of samples) {
        const ang = 2 * Math.PI * n * f0 * p.t;
        an += p.x * Math.cos(ang) * dt;
        bn += p.x * Math.sin(ang) * dt;
      }
      an = (2 / T) * an;
      bn = (2 / T) * bn;
      if (Math.abs(an) < 1e-8) an = 0;
      if (Math.abs(bn) < 1e-8) bn = 0;
      coeffs.push({ n, an, bn, ckRe: an / 2, ckIm: -bn / 2, mag: Math.hypot(an, bn) / 2 });
    }
    return { ok: true, kind, T, f0, A, a0, c0, energyPeriod, powerAvg, coeffs };
  }

  /* ---------------- 9. Standard Fourier Transform Numerical Evaluator ---------------- */
  function evalFT(terms, fEval) {
    if (!Number.isFinite(fEval)) return { ok: false, error: "תדר ההצבה f אינו תקין." };
    let re = 0, im = 0, dc = 0;
    for (const tm of terms) {
      if (tm.type === "exp") {
        // A * e^{-a(t-t0)} u(t-t0) <-> A * e^{-j 2pi f t0} / (a + j 2pi f)
        if (!(tm.a > 0)) return { ok: false, error: `קבוע הדעיכה a חייב להיות חיובי (הוזן ${tm.a}).` };
        const w = 2 * Math.PI * fEval;
        const denom = tm.a * tm.a + w * w;
        const baseRe = (tm.A * tm.a) / denom;
        const baseIm = (-tm.A * w) / denom;
        const ph = -2 * Math.PI * fEval * (tm.t0 || 0);
        const c = Math.cos(ph), s = Math.sin(ph);
        re += baseRe * c - baseIm * s;
        im += baseRe * s + baseIm * c;
        dc += tm.A / tm.a;
      } else if (tm.type === "delta") {
        // B * delta(t - t0) <-> B * e^{-j 2pi f t0}
        const ph = -2 * Math.PI * fEval * (tm.t0 || 0);
        re += tm.A * Math.cos(ph);
        im += tm.A * Math.sin(ph);
        dc += tm.A;
      }
    }
    return { ok: true, fEval, re, im, mag: Math.hypot(re, im), phaseDeg: (Math.atan2(im, re) * 180) / Math.PI, dc };
  }

  SP.math = {
    fmtNum,
    fmtComplex,
    parseStrictNumber,
    parseRationalToken,
    parseComplexToken,
    computeFundamental,
    dftSequence,
    idftSequence,
    analyzeSinusoidDFT,
    foldSingleComponent,
    analyzeAliasing,
    possibleSources,
    computeAntiAliasing,
    complexPolar,
    computeWindowing,
    evalFourierSeries,
    evalFT
  };
})();
