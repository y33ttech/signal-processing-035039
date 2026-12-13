/* ==========================================================================
   Redesigned Problem-Solving Exam Room (#exam-room & standalone exam.html)
   - Instant Ctrl+K search across 128+ indexed records (concise formula first!)
   - 8 Self-Contained Topic Workspaces (formula + template + algorithm +
     embedded calculator + comparable solved exam questions + traps + slide source)
   - Dedicated Engineering Calculator Toolbox (8 verified tools showing full work)
   - Past Quizzes Shelf (Moed A, Moed B, Prep Q1-Q7), 24-Card Conceptual
     True/False Encyclopedia, and Local XeLaTeX PDF Library
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const M = () => SP.math;

  const TOPICS = [
    { id: "periodic",     title: "אותות מחזוריים",      sub: "GCD · f₀ · T₀ · Beats", wfId: "T1",  modId: "signals",  calc: "gcd" },
    { id: "fs",           title: "טורי פורייה",         sub: "aₙ · bₙ · cₖ · Parseval", wfId: "T2", modId: "fs",      calc: "fs" },
    { id: "ft",           title: "התמרת פורייה",        sub: "X(f) · X(0) · Shifts",  wfId: "T3",  modId: "ft",       calc: "ft" },
    { id: "lti",          title: "מערכות וקונבולוציה",   sub: "LTI · H(f) · Comb",     wfId: "T4",  modId: "ft",       calc: "complex" },
    { id: "windowing",    title: "חלונות וזליגה",        sub: "sinc · dB · Hanning",   wfId: "T4b", modId: "ft",       calc: "win" },
    { id: "sampling",     title: "דגימה וקיפול",        sub: "Aliasing · Signed Phase", wfId: "T5", modId: "sampling", calc: "alias" },
    { id: "antialiasing", title: "מסננים ו-Decimation", sub: "Anti-Aliasing · dB/oct", wfId: "T6", modId: "sampling", calc: "aa" },
    { id: "dft",          title: "DFT / IDFT",          sub: "Bins · Padding · Parseval", wfId: "T7", modId: "dft",   calc: "dft", hot: true },
    { id: "calculators",  title: "ארגז מחשבונים",       sub: "8 Engineering Tools",   wfId: null,  modId: null,       calc: "all" }
  ];

  /* ======================= CALCULATOR RENDERERS & WIRING ======================= */
  function calcHtml(which) {
    const blocks = {
      dft: `
        <div class="card verifier-card" data-calc="dft-sin">
          <div class="card-header">
            <h3 style="margin:0">מחשבון DFT ממשי לאות סינוסואידלי (בודק זליגה, נירמול, זוגי/אי-זוגי)</h3>
            <span class="tag arch">P0</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>קצב דגימה f_s [Hz]</span></label><input type="number" id="ds-fs" value="100" step="1"></div>
            <div class="ctrl-row"><label><span>מספר דגימות שלם N</span></label><input type="number" id="ds-n" value="100" step="1"></div>
            <div class="ctrl-row"><label><span>אורך DFT אחרי ריפוד L (≥N)</span></label><input type="number" id="ds-l" value="100" step="1"></div>
            <div class="ctrl-row"><label><span>תדר אות f [Hz]</span></label><input type="number" id="ds-f" value="15.3" step="0.1"></div>
            <div class="ctrl-row"><label><span>אמפליטודה A</span></label><input type="number" id="ds-a" value="1" step="0.5"></div>
            <div class="ctrl-row"><label><span>פאזה [°]</span></label><input type="number" id="ds-ph" value="0" step="15"></div>
            <div class="ctrl-row"><label><span>סוג גל</span></label>
              <select id="ds-w"><option value="cos">Cosine</option><option value="sin">Sine</option></select>
            </div>
            <div class="ctrl-row"><label><span>מוסכמת נירמול</span></label>
              <select id="ds-norm">
                <option value="norm-N">תרגול 3 — חלוקה ב-N (משמר אמפליטודה A/2)</option>
                <option value="standard">הרצאה 6 — סטנדרטי (שיא N·A/2)</option>
                <option value="norm-L">חלוקה ב-L (קטן פי N/L בריפוד!)</option>
              </select>
            </div>
          </div>
          <div id="ds-out"></div>
        </div>
        <div class="card verifier-card" data-calc="dft-seq">
          <div class="card-header">
            <h3 style="margin:0">מחשבון DFT / IDFT / פרסוול מלא לסדרה כללית (ממשית או מרוכבת)</h3>
            <span class="tag arch">P0</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row" style="grid-column:span 2"><label><span>סדרה x[n] או X[k] (מופרד בפסיק, למשל 1, 2, 3, 4 או 10, -2+2j, -2, -2-2j)</span></label>
              <input type="text" id="dq-seq" value="1, 2, 3, 4" class="ltr">
            </div>
            <div class="ctrl-row"><label><span>כיוון</span></label>
              <select id="dq-dir"><option value="dft">DFT: x[n] → X[k]</option><option value="idft">IDFT: X[k] → x[n]</option></select>
            </div>
            <div class="ctrl-row"><label><span>מוסכמה</span></label>
              <select id="dq-norm"><option value="standard">הרצאה 6 (סטנדרטי)</option><option value="norm-N">תרגול 3 (1/N)</option></select>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <button type="button" class="btn sm" data-dq-preset="1, 2, 3, 4|dft|standard">דוגמה: [1,2,3,4]</button>
            <button type="button" class="btn sm" data-dq-preset="10, -2+2j, -2, -2-2j|idft|standard">IDFT חזרה ל-[1,2,3,4]</button>
            <button type="button" class="btn sm" data-dq-preset="2, 0, -2, 0|dft|standard">דוגמה: [2,0,-2,0]</button>
          </div>
          <div id="dq-out"></div>
        </div>`,

      alias: `
        <div class="card verifier-card" data-calc="alias">
          <div class="card-header">
            <h3 style="margin:0">מחשבון קיפול ספקטרלי עם פאזה, היפוך סימן וחיבור אלגברי</h3>
            <span class="tag arch">P0</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>קצב דגימה f_s [Hz]</span></label><input type="number" id="al-fs" value="3200" step="100"></div>
            <div class="ctrl-row" style="grid-column:span 2"><label><span>רכיבים (שורה לכל רכיב: אמפליטודה, סוג cos/sin, תדר Hz, פאזה°)</span></label>
              <textarea id="al-lines" rows="4" class="ltr" style="padding:8px;border-radius:8px;border:1.5px solid var(--border-strong);background:var(--paper);color:var(--text);font-family:var(--mono)">0.25, sin, 400, 0
0.50, sin, 1200, 0
0.25, sin, 2000, 0</textarea>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <button type="button" class="btn sm" data-al-preset="moedb-3200">מועד ב' Q3 (f_s=3200 — התנגשות עם היפוך סימן!)</button>
            <button type="button" class="btn sm" data-al-preset="moedb-2500">מועד ב' Q3 (f_s=2500)</button>
            <button type="button" class="btn sm" data-al-preset="moeda-3000">מועד א' Q3 (f_s=3000)</button>
            <button type="button" class="btn sm" data-al-preset="cancel">ביטול מוחלט (sin 1200 + sin 2000 @ 3200)</button>
          </div>
          <div id="al-out"></div>
        </div>`,

      gcd: `
        <div class="card verifier-card" data-calc="gcd">
          <div class="card-header">
            <h3 style="margin:0">מחשבון תדר בסיס (אריתמטיקה רציונלית מדויקת) ופעימות</h3>
            <span class="tag arch">P0</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row" style="grid-column:span 2"><label><span>תדרים [Hz] — תומך בשברים (1/3, 1/2), עשרוניים מדויקים (0.0001) ואי-רציונליים (pi, sqrt(2))</span></label>
              <input type="text" id="gc-in" value="1/3, 1/2" class="ltr">
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <button type="button" class="btn sm" data-gc-preset="1/3, 1/2">1/3, 1/2</button>
            <button type="button" class="btn sm" data-gc-preset="1.5, 2.5, 4">תרגול 1: 1.5, 2.5, 4</button>
            <button type="button" class="btn sm" data-gc-preset="6, 10">פעימות: 6, 10</button>
            <button type="button" class="btn sm" data-gc-preset="2, sqrt(2)">אי-רציונלי: 2, sqrt(2)</button>
          </div>
          <div id="gc-out"></div>
        </div>`,

      aa: `
        <div class="card verifier-card" data-calc="aa">
          <div class="card-header">
            <h3 style="margin:0">מחשבון תכן מסנן Anti-Aliasing (עם דרך פתרון מלאה)</h3>
            <span class="tag arch">P0</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>תדר קיטוע f_c (-3dB) [Hz]</span></label><input type="number" id="aa-fc" value="100"></div>
            <div class="ctrl-row"><label><span>קצב הנחתה B [dB/oct]</span></label><input type="number" id="aa-b" value="60"></div>
            <div class="ctrl-row"><label><span>תחום דינמי של הדוגם A [dB]</span></label><input type="number" id="aa-a" value="90"></div>
          </div>
          <div id="aa-out"></div>
        </div>`,

      fs: `
        <div class="card verifier-card" data-calc="fs">
          <div class="card-header">
            <h3 style="margin:0">מחשבון טור פורייה ופרסוול לאותות מפוצלים</h3>
            <span class="tag blue">P1</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>צורת האות</span></label>
              <select id="fs-kind">
                <option value="sq-odd">גל מרובע אי-זוגי ±A (מועד א'/ב' Q1)</option>
                <option value="sq-even">גל מרובע זוגי ±A</option>
                <option value="ramp-odd">שן מסור אי-זוגית A·t על (-T/2, T/2) (Prep Q2)</option>
                <option value="pulse-50">פולס זוגי 0/A (50%)</option>
              </select>
            </div>
            <div class="ctrl-row"><label><span>זמן מחזור T [s]</span></label><input type="number" id="fs-t" value="2" step="0.5"></div>
            <div class="ctrl-row"><label><span>אמפליטודה / שיפוע A</span></label><input type="number" id="fs-a" value="3" step="0.5"></div>
          </div>
          <div id="fs-out"></div>
        </div>`,

      ft: `
        <div class="card verifier-card" data-calc="ft">
          <div class="card-header">
            <h3 style="margin:0">מחשבון התמרת פורייה X(f) ו-X(0) (אקספוננטים + הלמים)</h3>
            <span class="tag blue">P1</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row" style="grid-column:span 2"><label><span>איברים (שורה לכל איבר: exp, A, a, t0 או delta, B, t0)</span></label>
              <textarea id="ft-lines" rows="3" class="ltr" style="padding:8px;border-radius:8px;border:1.5px solid var(--border-strong);background:var(--paper);color:var(--text);font-family:var(--mono)">exp, 1, 4, 0
exp, -1, 6, 0
delta, 5, 2</textarea>
            </div>
            <div class="ctrl-row"><label><span>הצבה בתדר f [Hz]</span></label><input type="number" id="ft-f" value="0" step="0.5"></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <button type="button" class="btn sm" data-ft-preset="moeda">מועד א' Q2</button>
            <button type="button" class="btn sm" data-ft-preset="moedb">מועד ב' Q2</button>
          </div>
          <div id="ft-out"></div>
        </div>`,

      win: `
        <div class="card verifier-card" data-calc="win">
          <div class="card-header">
            <h3 style="margin:0">מחשבון חלונות, רוחב פיק מרכזי וזליגה ב-dB</h3>
            <span class="tag blue">P1</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>סוג חלון</span></label>
              <select id="wn-type"><option value="rect">מלבני (Rect)</option><option value="hanning">Hanning</option><option value="hamming">Hamming</option></select>
            </div>
            <div class="ctrl-row"><label><span>אורך חלון T [s]</span></label><input type="number" id="wn-t" value="2" step="0.5"></div>
            <div class="ctrl-row"><label><span>תדר חזק f1 [Hz]</span></label><input type="number" id="wn-f1" value="5" step="0.25"></div>
            <div class="ctrl-row"><label><span>תדר שני f2 [Hz]</span></label><input type="number" id="wn-f2" value="7.25" step="0.25"></div>
            <div class="ctrl-row"><label><span>יחס אמפליטודות A2/A1</span></label><input type="number" id="wn-a2" value="0.02" step="0.01"></div>
          </div>
          <div id="wn-out"></div>
        </div>`,

      complex: `
        <div class="card verifier-card" data-calc="complex">
          <div class="card-header">
            <h3 style="margin:0">מחשבון מספרים מרוכבים (קרטזי ↔ פולארי, חיבור וכפל)</h3>
            <span class="tag blue">P1</span>
          </div>
          <div class="verifier-grid">
            <div class="ctrl-row"><label><span>z₁ (למשל -2+2j)</span></label><input type="text" id="cx-z1" value="-2+2j" class="ltr"></div>
            <div class="ctrl-row"><label><span>z₂ (למשל 3-4j)</span></label><input type="text" id="cx-z2" value="3-4j" class="ltr"></div>
          </div>
          <div id="cx-out"></div>
        </div>`
    };
    if (which === "all") return blocks.dft + blocks.alias + blocks.gcd + blocks.aa + blocks.fs + blocks.ft + blocks.win + blocks.complex;
    return blocks[which] || "";
  }

  function wireCalculators(root) {
    const math = M();
    if (!math) return;

    // 1. Sinusoid DFT
    if (root.querySelector('[data-calc="dft-sin"]')) {
      const run = () => {
        const fs = Number(root.querySelector("#ds-fs").value);
        const N = Number(root.querySelector("#ds-n").value);
        const L = Number(root.querySelector("#ds-l").value);
        const fIn = Number(root.querySelector("#ds-f").value);
        const amp = Number(root.querySelector("#ds-a").value);
        const phaseDeg = Number(root.querySelector("#ds-ph").value);
        const wave = root.querySelector("#ds-w").value;
        const normMode = root.querySelector("#ds-norm").value;
        const out = root.querySelector("#ds-out");
        const r = math.analyzeSinusoidDFT({ fs, N, L, fIn, wave, amp, phaseDeg, normMode });
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">שגיאת קלט: ${r.error}</div>`; return; }

        // Top 5 positive bins
        const topBins = r.X.slice(0, r.maxPosK + 1).slice().sort((a, b) => b.mag - a.mag).slice(0, 5);
        out.innerHTML = `
          <div class="verifier-out">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <span class="readout-chip">משך הקלטה <span class="ltr">T = ${math.fmtNum(r.T, 4)} s</span></span>
              <span class="readout-chip">מרווח מקורי <span class="ltr">f<sub>s</sub>/N = ${math.fmtNum(r.dfOrig, 4)} Hz</span></span>
              <span class="readout-chip">מרווח מרופד <span class="ltr">f<sub>s</sub>/L = ${math.fmtNum(r.dfPad, 4)} Hz</span></span>
              <span class="readout-chip">נייקוויסט <span class="ltr">f<sub>N</sub> = ${math.fmtNum(r.fN, 3)} Hz (${r.isEvenL ? `k=${r.L / 2}` : "L אי-זוגי — אין בין על f_N"})</span></span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <span class="readout-chip">תדר מקופל <span class="ltr">f<sub>obs</sub> = ${math.fmtNum(r.fObs, 3)} Hz</span> ${r.aliased ? `<span class="tag bad">קיפול!</span>` : `<span class="tag ok">ללא קיפול</span>`}</span>
              <span class="readout-chip">מיקום תיאורטי <span class="ltr">f·L/f<sub>s</sub> = ${math.fmtNum(r.theoreticalBin, 3)}</span></span>
              <span class="readout-chip" style="border-color:var(--sigA)">שיא ממשי (שלם!) <span class="ltr">${r.allZero ? "אפס זהותית (X[k]=0)" : `k = ${r.peakK} (|X|=${math.fmtNum(r.peakMag, 4)})`}</span></span>
              <span class="readout-chip">בן זוג מראה <span class="ltr">(L−k) mod L = ${r.mirrorK}</span></span>
            </div>
            ${r.allZero ? `<div class="sp-box trap" style="margin:6px 0">כל הדגימות התאפסו זהותית (למשל $\\sin$ בפאזה $0$ על $f_s/2$ או $f_s$)!</div>` : ""}
            ${r.hasLeakage ? `<div class="sp-box trap" style="margin:6px 0"><strong>זליגת תדרים פעילה (Off-grid):</strong> בחלון נכנסים <span class="ltr">${math.fmtNum(r.cyclesInWindow, 3)}</span> מחזורים (לא שלם!). ריפוד באפסים <strong>אינו מבטל</strong> את הזליגה!</div>` : ""}
            <div style="font-size:0.88rem;color:var(--text-dim);margin-top:6px">
              <strong>5 הבינים החזקים בחצי החיובי (0..${r.maxPosK}):</strong>
              <span class="ltr">${topBins.map((b) => `k=${b.k} (${math.fmtNum(b.k * r.dfPad, 2)}Hz): ${math.fmtNum(b.mag, 4)}`).join(" | ")}</span>
              <br><strong>פרסוול:</strong> אנרגיה בזמן = <span class="ltr">${math.fmtNum(r.energyTime, 4)}</span> · אנרגיה בתדר = <span class="ltr">${math.fmtNum(r.energyFreq, 4)}</span>
            </div>
          </div>`;
        SP.renderMath(out);
      };
      ["#ds-fs", "#ds-n", "#ds-l", "#ds-f", "#ds-a", "#ds-ph", "#ds-w", "#ds-norm"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      run();
    }

    // 2. General Complex Sequence DFT / IDFT / Parseval
    if (root.querySelector('[data-calc="dft-seq"]')) {
      const run = () => {
        const raw = root.querySelector("#dq-seq").value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
        const dir = root.querySelector("#dq-dir").value;
        const norm = root.querySelector("#dq-norm").value;
        const out = root.querySelector("#dq-out");
        const parsed = [];
        for (const tok of raw) {
          const p = math.parseComplexToken(tok);
          if (!p.ok) { out.innerHTML = `<div class="verifier-err">${p.error}</div>`; return; }
          parsed.push(p);
        }
        if (dir === "dft") {
          const r = math.dftSequence(parsed, norm);
          if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
          out.innerHTML = `
            <div class="verifier-out">
              <div style="margin-bottom:6px"><strong>N = ${r.N}</strong> · <strong>פרסוול:</strong> $\\sum|x[n]|^2 = ${math.fmtNum(r.energyTime, 4)}$ , $\\frac{1}{N}\\sum|X_{\\mathrm{std}}[k]|^2 = ${math.fmtNum(r.energyFreq, 4)}$ ✓</div>
              <div class="table-wrap"><table class="sp-table">
                <thead><tr><th>k</th><th>${norm === "standard" ? "X[k]" : "C[k] (1/N)"}</th><th>גודל |·|</th><th>פאזה [°]</th></tr></thead>
                <tbody>${r.X.map((v) => `<tr><td class="ltr">${v.k}</td><td class="ltr"><strong>${math.fmtComplex(v.re, v.im, 4)}</strong></td><td class="ltr">${math.fmtNum(v.mag, 4)}</td><td class="ltr">${math.fmtNum((v.phase * 180) / Math.PI, 1)}°</td></tr>`).join("")}</tbody>
              </table></div>
            </div>`;
        } else {
          const r = math.idftSequence(parsed, norm);
          if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
          out.innerHTML = `
            <div class="verifier-out">
              <div><strong>שחזור IDFT (N=${r.N}):</strong></div>
              <div class="ltr" style="font-size:1rem;font-weight:700;margin-top:4px">x[n] = [ ${r.x.map((v) => math.fmtComplex(v.re, v.im, 4)).join(", ")} ]</div>
            </div>`;
        }
        SP.renderMath(out);
      };
      ["#dq-seq", "#dq-dir", "#dq-norm"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      root.querySelectorAll("[data-dq-preset]").forEach((b) => {
        b.addEventListener("click", () => {
          const [seq, dir, norm] = b.dataset.dqPreset.split("|");
          root.querySelector("#dq-seq").value = seq;
          root.querySelector("#dq-dir").value = dir;
          root.querySelector("#dq-norm").value = norm;
          run();
        });
      });
      run();
    }

    // 3. Phase-Aware Signed Aliasing
    if (root.querySelector('[data-calc="alias"]')) {
      const run = () => {
        const fs = Number(root.querySelector("#al-fs").value);
        const lines = root.querySelector("#al-lines").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const out = root.querySelector("#al-out");
        const comps = [];
        for (const line of lines) {
          const parts = line.split(/[,;]+/).map((s) => s.trim());
          if (parts.length < 3) { out.innerHTML = `<div class="verifier-err">פורמט שורה לא תקין: "${line}" (נדרש: אמפליטודה, cos/sin, תדר, [פאזה])</div>`; return; }
          const a = math.parseStrictNumber(parts[0]);
          const w = parts[1].toLowerCase();
          const f = math.parseStrictNumber(parts[2]);
          const ph = parts[3] !== undefined && parts[3] !== "" ? math.parseStrictNumber(parts[3]) : { ok: true, value: 0 };
          if (!a.ok || !f.ok || !ph.ok || (w !== "cos" && w !== "sin")) {
            out.innerHTML = `<div class="verifier-err">שגיאה בשורה "${line}" — בדקו אמפליטודה, cos/sin, תדר ופאזה.</div>`;
            return;
          }
          comps.push({ amp: a.value, wave: w, f: f.value, phaseDeg: ph.value });
        }
        const r = math.analyzeAliasing(comps, fs);
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }

        const exprTerms = r.combined.filter((g) => !g.cancelled).map((g) => {
          if (g.atDC) return `${math.fmtNum(g.cosCoef, 4)}`;
          if (g.atNyq) return `${math.fmtNum(g.cosCoef, 4)}(-1)^n`;
          const parts = [];
          if (Math.abs(g.cosCoef) > 1e-9) parts.push(`${math.fmtNum(g.cosCoef, 4)}\\cos\\!\\left(2\\pi\\frac{${math.fmtNum(g.fAlias, 2)}}{${fs}}n\\right)`);
          if (Math.abs(g.sinCoef) > 1e-9) parts.push(`${math.fmtNum(g.sinCoef, 4)}\\sin\\!\\left(2\\pi\\frac{${math.fmtNum(g.fAlias, 2)}}{${fs}}n\\right)`);
          return parts.join(" + ").replace(/\+ -/g, "- ");
        });
        const finalTex = exprTerms.length ? `x[n] = ${exprTerms.join(" + ").replace(/\+ -/g, "- ")}` : `x[n] \\equiv 0 \\;\\text{(ביטול מלא!)}`;

        out.innerHTML = `
          <div class="verifier-out">
            <div style="margin-bottom:8px">
              <strong>נייקוויסט:</strong> <span class="ltr">f<sub>N</sub> = ${r.fN} Hz</span>
              ${r.hasCollision ? `<span class="tag bad">זוהתה התנגשות ספקטרלית — הרכיבים חוברו אלגברית עם סימן ופאזה!</span>` : `<span class="tag ok">אין התנגשות בין רכיבים</span>`}
              ${r.hasCancellation ? `<span class="tag gold">זוהה ביטול מוחלט (0) של רכיב!</span>` : ""}
            </div>
            <div class="table-wrap"><table class="sp-table">
              <thead><tr><th>רכיב מקורי</th><th>סטטוס</th><th>תדר מקופל</th><th>מקדם cos</th><th>מקדם sin (עם סימן!)</th><th>מקורות אפשריים</th></tr></thead>
              <tbody>${r.folded.map((x) => `
                <tr>
                  <td class="ltr">${math.fmtNum(x.amp, 3)} ${x.wave}(2π·${x.f}t${x.phaseDeg ? ` + ${x.phaseDeg}°` : ""})</td>
                  <td><span class="tag ${x.aliased ? "bad" : x.atNyq ? "gold" : "ok"}">${x.aliased ? (x.inverted ? "קיפול מתהפך!" : "קיפול") : x.atNyq ? "נייקוויסט" : "תקין"}</span></td>
                  <td class="ltr"><strong>${math.fmtNum(x.fAlias, 2)} Hz</strong></td>
                  <td class="ltr">${math.fmtNum(x.cosCoef, 4)}</td>
                  <td class="ltr" style="${x.sinCoef < 0 ? "color:var(--bad);font-weight:800" : ""}">${math.fmtNum(x.sinCoef, 4)}</td>
                  <td class="ltr" style="font-size:0.82rem">${math.possibleSources(x.fAlias, fs, 4).join(", ")}</td>
                </tr>`).join("")}
              </tbody>
            </table></div>
            <div class="calc-work"><strong>האות הדגום הסופי (לאחר חיבור סימנים ופאזות):</strong>$$${finalTex}$$</div>
          </div>`;
        SP.renderMath(out);
      };
      root.querySelector("#al-fs").addEventListener("input", run);
      root.querySelector("#al-lines").addEventListener("input", run);
      root.querySelectorAll("[data-al-preset]").forEach((b) => {
        b.addEventListener("click", () => {
          const p = b.dataset.alPreset;
          if (p === "moedb-3200") { root.querySelector("#al-fs").value = 3200; root.querySelector("#al-lines").value = "0.25, sin, 400, 0\n0.50, sin, 1200, 0\n0.25, sin, 2000, 0"; }
          if (p === "moedb-2500") { root.querySelector("#al-fs").value = 2500; root.querySelector("#al-lines").value = "0.25, sin, 400, 0\n0.50, sin, 1200, 0\n0.25, sin, 2000, 0"; }
          if (p === "moeda-3000") { root.querySelector("#al-fs").value = 3000; root.querySelector("#al-lines").value = "0.5, cos, 1400, 0\n0.5, cos, 2400, 0"; }
          if (p === "cancel") { root.querySelector("#al-fs").value = 3200; root.querySelector("#al-lines").value = "1, sin, 1200, 0\n1, sin, 2000, 0"; }
          run();
        });
      });
      run();
    }

    // 4. Exact Rational GCD & Beats
    if (root.querySelector('[data-calc="gcd"]')) {
      const run = () => {
        const toks = root.querySelector("#gc-in").value.split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
        const out = root.querySelector("#gc-out");
        const r = math.computeFundamental(toks);
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
        if (!r.periodic) {
          out.innerHTML = `<div class="verifier-out"><span class="tag bad">האות אינו מחזורי!</span> <p style="margin:6px 0 0">${r.reason}</p></div>`;
          return;
        }
        out.innerHTML = `
          <div class="verifier-out">
            ${r.D ? `<div><strong>מכנה משותף מדויק:</strong> $D = ${r.D}$, מונים $[${r.numerators.join(",\\; ")}]$, $\\mathrm{GCD} = ${r.gcdNum}$</div>` : ""}
            <div class="calc-work">
              $$f_0 = ${r.f0Frac || r.f0Str}\\;\\mathrm{Hz} \\approx ${math.fmtNum(r.f0, 6)}\\;\\mathrm{Hz}, \\qquad T_0 = ${r.T0Frac || r.T0Str}\\;\\mathrm{s} \\approx ${math.fmtNum(r.T0, 6)}\\;\\mathrm{s}$$
              <div><strong>אינדקסי הרמוניות ($f_i / f_0$):</strong> <span class="ltr">${r.harmonics.join(", ")}</span></div>
              ${r.beats ? `<div style="margin-top:6px"><strong>פעימות (שני התדרים הראשונים):</strong> נושא $f_c=${math.fmtNum(r.beats.fc, 4)}\\,\\mathrm{Hz}$ · מעטפת $f_m=${math.fmtNum(r.beats.fm, 4)}\\,\\mathrm{Hz}$ · <strong>קצב שיאי מעטפת (פעימה): $2f_m = ${math.fmtNum(r.beats.fBeat, 4)}\\,\\mathrm{Hz}$</strong></div>` : ""}
            </div>
          </div>`;
        SP.renderMath(out);
      };
      root.querySelector("#gc-in").addEventListener("input", run);
      root.querySelectorAll("[data-gc-preset]").forEach((b) => {
        b.addEventListener("click", () => { root.querySelector("#gc-in").value = b.dataset.gcPreset; run(); });
      });
      run();
    }

    // 5. Anti-Aliasing with Full Step-by-Step LaTeX Working
    if (root.querySelector('[data-calc="aa"]')) {
      const run = () => {
        const fc = Number(root.querySelector("#aa-fc").value);
        const B = Number(root.querySelector("#aa-b").value);
        const A = Number(root.querySelector("#aa-a").value);
        const out = root.querySelector("#aa-out");
        const r = math.computeAntiAliasing(fc, B, A);
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
        out.innerHTML = `
          <div class="verifier-out">
            <div><strong>נתונים:</strong> $f_c = ${fc}\\,\\mathrm{Hz},\\quad B = ${B}\\,\\mathrm{dB/oct},\\quad A = ${A}\\,\\mathrm{dB}$</div>
            <div class="calc-work">
              $$\\begin{aligned}
                n_{\\mathrm{oct}} &= \\frac{A}{B} = \\frac{${A}}{${B}} = ${math.fmtNum(r.nOct, 4)} \\\\
                f_{\\mathrm{stop}} &= f_c \\cdot 2^{n_{\\mathrm{oct}}} = ${fc} \\cdot 2^{${math.fmtNum(r.nOct, 4)}} = \\mathbf{${math.fmtNum(r.fStop, 4)}\\;\\mathrm{Hz}}
              \\end{aligned}$$
              <div><strong>הגנת פס העניין $[0, f_c]$:</strong> $$f_s > f_{\\mathrm{stop}} + f_c = \\boxed{${math.fmtNum(r.fsPassband, 4)}\\;\\mathrm{Hz}}$$</div>
              <div><strong>קריטריון קונסרבטיבי (אפס התחזות בכלל):</strong> $$f_s > 2f_{\\mathrm{stop}} = \\boxed{${math.fmtNum(r.fsConservative, 4)}\\;\\mathrm{Hz}}$$</div>
            </div>
          </div>`;
        SP.renderMath(out);
      };
      ["#aa-fc", "#aa-b", "#aa-a"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      run();
    }

    // 6. Fourier Series Piecewise Evaluator
    if (root.querySelector('[data-calc="fs"]')) {
      const run = () => {
        const kind = root.querySelector("#fs-kind").value;
        const T = Number(root.querySelector("#fs-t").value);
        const A = Number(root.querySelector("#fs-a").value);
        const out = root.querySelector("#fs-out");
        const r = math.evalFourierSeries(kind, T, A, 5);
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
        out.innerHTML = `
          <div class="verifier-out">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <span class="readout-chip"><span class="ltr">f<sub>0</sub>=${math.fmtNum(r.f0, 4)} Hz</span></span>
              <span class="readout-chip"><span class="ltr">c<sub>0</sub> = a<sub>0</sub>/2 = ${math.fmtNum(r.c0, 4)}</span></span>
              <span class="readout-chip">הספק ממוצע <span class="ltr">P = ${math.fmtNum(r.powerAvg, 4)}</span></span>
              <span class="readout-chip">אנרגיה במחזור <span class="ltr">E<sub>T</sub> = ${math.fmtNum(r.energyPeriod, 4)}</span></span>
            </div>
            <div class="table-wrap"><table class="sp-table">
              <thead><tr><th>n</th><th>aₙ (קוסינוס)</th><th>bₙ (סינוס)</th><th>cₙ = (aₙ−jbₙ)/2</th><th>|cₙ|</th></tr></thead>
              <tbody>${r.coeffs.map((c) => `<tr><td class="ltr">${c.n}</td><td class="ltr">${math.fmtNum(c.an, 4)}</td><td class="ltr">${math.fmtNum(c.bn, 4)}</td><td class="ltr">${math.fmtComplex(c.ckRe, c.ckIm, 4)}</td><td class="ltr">${math.fmtNum(c.mag, 4)}</td></tr>`).join("")}</tbody>
            </table></div>
          </div>`;
      };
      ["#fs-kind", "#fs-t", "#fs-a"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      run();
    }

    // 7. FT Evaluator
    if (root.querySelector('[data-calc="ft"]')) {
      const run = () => {
        const fEval = Number(root.querySelector("#ft-f").value);
        const lines = root.querySelector("#ft-lines").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const out = root.querySelector("#ft-out");
        const terms = [];
        for (const l of lines) {
          const p = l.split(/[,;]+/).map((s) => s.trim());
          const t = p[0].toLowerCase();
          if (t === "exp" && p.length >= 3) {
            const A = Number(p[1]), a = Number(p[2]), t0 = p[3] ? Number(p[3]) : 0;
            terms.push({ type: "exp", A, a, t0 });
          } else if (t === "delta" && p.length >= 3) {
            terms.push({ type: "delta", A: Number(p[1]), t0: Number(p[2]) });
          } else { out.innerHTML = `<div class="verifier-err">שורה לא תקינה: "${l}" (השתמשו ב-exp, A, a, t0 או delta, B, t0)</div>`; return; }
        }
        const r = math.evalFT(terms, fEval);
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
        out.innerHTML = `
          <div class="verifier-out">
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <span class="readout-chip" style="border-color:var(--ok)"><strong>X(0) = <span class="ltr">${math.fmtNum(r.dc, 5)}</span></strong></span>
              <span class="readout-chip">X(${fEval}) = <span class="ltr">${math.fmtComplex(r.re, r.im, 4)}</span></span>
              <span class="readout-chip">|X(${fEval})| = <span class="ltr">${math.fmtNum(r.mag, 4)}</span></span>
              <span class="readout-chip">∠X = <span class="ltr">${math.fmtNum(r.phaseDeg, 1)}°</span></span>
            </div>
          </div>`;
      };
      ["#ft-lines", "#ft-f"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      root.querySelectorAll("[data-ft-preset]").forEach((b) => {
        b.addEventListener("click", () => {
          root.querySelector("#ft-lines").value = b.dataset.ftPreset === "moeda" ? "exp, 1, 4, 0\nexp, -1, 6, 0\ndelta, 5, 2" : "exp, 3, 2, 0\nexp, -2, 5, 0\ndelta, 4, 1";
          root.querySelector("#ft-f").value = 0;
          run();
        });
      });
      run();
    }

    // 8. Windowing & dB
    if (root.querySelector('[data-calc="win"]')) {
      const run = () => {
        const r = math.computeWindowing(
          root.querySelector("#wn-type").value,
          Number(root.querySelector("#wn-t").value),
          Number(root.querySelector("#wn-f1").value),
          Number(root.querySelector("#wn-f2").value),
          Number(root.querySelector("#wn-a2").value)
        );
        const out = root.querySelector("#wn-out");
        if (!r.ok) { out.innerHTML = `<div class="verifier-err">${r.error}</div>`; return; }
        out.innerHTML = `
          <div class="verifier-out">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <span class="readout-chip">מרווח בינים <span class="ltr">1/T=${math.fmtNum(r.dfBin, 3)} Hz</span></span>
              <span class="readout-chip">רוחב פיק מרכזי <span class="ltr">${r.mult}/T=${math.fmtNum(r.mainLobeHz, 3)} Hz</span></span>
              <span class="readout-chip">פיק צדי ראשון <span class="ltr">${r.sidelobeDb} dB</span></span>
              <span class="readout-chip">עוצמת רכיב שני <span class="ltr">${math.fmtNum(r.a2Db, 1)} dB</span></span>
            </div>
            <div>מרווח בין התדרים: <span class="ltr">Δf = ${math.fmtNum(r.dfTones, 3)} Hz</span> · $T_{\\min}$ להפרדת שווי-אמפליטודה (מלבני $2/\\Delta f$): <strong><span class="ltr">${math.fmtNum(r.tMinRect, 3)} s</span></strong></div>
            <div style="margin-top:4px">${r.inMainLobe ? `<span class="tag bad">הרכיב השני בתוך הפיק המרכזי — לא ניתן להפריד!</span>` : r.maskedByRect ? `<span class="tag bad">נבלע בזליגת המלבן! (רמת sinc בנקודה: ${math.fmtNum(r.rectLevelAtF2Db, 1)} dB &gt; ${math.fmtNum(r.a2Db, 1)} dB) — עברו ל-Hanning/Hamming!</span>` : `<span class="tag ok">מחוץ לפיק המרכזי (ובחלון זה נראה בבירור)</span>`}</div>
          </div>`;
        SP.renderMath(out);
      };
      ["#wn-type", "#wn-t", "#wn-f1", "#wn-f2", "#wn-a2"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      run();
    }

    // 9. Complex Arithmetic
    if (root.querySelector('[data-calc="complex"]')) {
      const run = () => {
        const z1 = math.parseComplexToken(root.querySelector("#cx-z1").value);
        const z2 = math.parseComplexToken(root.querySelector("#cx-z2").value);
        const out = root.querySelector("#cx-out");
        if (!z1.ok || !z2.ok) { out.innerHTML = `<div class="verifier-err">${z1.ok ? z2.error : z1.error}</div>`; return; }
        const p1 = math.complexPolar(z1.re, z1.im), p2 = math.complexPolar(z2.re, z2.im);
        const sum = { re: z1.re + z2.re, im: z1.im + z2.im };
        const prod = { re: z1.re * z2.re - z1.im * z2.im, im: z1.re * z2.im + z1.im * z2.re };
        out.innerHTML = `
          <div class="verifier-out ltr" style="text-align:left">
            <div><strong>z₁</strong> = ${math.fmtComplex(p1.re, p1.im)} = ${math.fmtNum(p1.mag, 4)} ∠ ${math.fmtNum(p1.deg, 2)}° (${math.fmtNum(p1.rad, 4)} rad)</div>
            <div><strong>z₂</strong> = ${math.fmtComplex(p2.re, p2.im)} = ${math.fmtNum(p2.mag, 4)} ∠ ${math.fmtNum(p2.deg, 2)}° (${math.fmtNum(p2.rad, 4)} rad)</div>
            <div style="margin-top:6px"><strong>z₁ + z₂</strong> = ${math.fmtComplex(sum.re, sum.im)} &nbsp;|&nbsp; <strong>z₁ · z₂</strong> = ${math.fmtComplex(prod.re, prod.im)} (|·|=${math.fmtNum(p1.mag * p2.mag, 4)})</div>
          </div>`;
      };
      ["#cx-z1", "#cx-z2"].forEach((s) => root.querySelector(s).addEventListener("input", run));
      run();
    }
  }

  /* ======================= 7-PART GRAPHICAL SOLUTION CARD ======================= */
  function renderGraphicalCard(item, mode) {
    const isQuick = mode === "quick";
    const isCompactSingle = mode === "compact-single";
    if (isCompactSingle) {
      return `
        <article class="sol-card" data-sol-id="${item.id}" data-group="${item.group}">
          <div class="card-header" style="margin-bottom:8px">
            <div>
              <h3 style="margin:0 0 4px">${item.title}</h3>
              <span class="src-badge">${item.source}</span>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="tag arch">${item.arch}</span>
              <span class="tag ${item.priority === "P0" ? "bad" : "blue"}">${item.priority}</span>
            </div>
          </div>

          <div class="sp-box check" style="margin:0 0 10px">
            <div class="sp-box-title">תשובה מהירה לשליפה בבוחן</div>
            ${item.quickAnswer}
          </div>

          <div class="sol-inner-tabs" data-sol-tabs="${item.id}">
            <button type="button" class="btn sm primary" data-stab="all">הכל (פתרון + גרפים)</button>
            <button type="button" class="btn sm" data-stab="orig">השאלה המקורית</button>
            <button type="button" class="btn sm" data-stab="deriv">פתרון מלא</button>
            <button type="button" class="btn sm" data-stab="graphs">גרפים וחקירה</button>
            <button type="button" class="btn sm" data-stab="traps">טעויות נפוצות</button>
          </div>

          <div data-spanel="orig">
            <div class="sol-section-label">1. השאלה המקורית</div>
            <div class="sp-box def" style="margin-top:0">${item.question}</div>
          </div>

          <div data-spanel="deriv">
            <div class="sol-section-label">2. דרך הפתרון (זיהוי סימטריה ואסטרטגיה)</div>
            <div class="sp-box flow" style="margin-top:0">${item.strategy}</div>
            <div class="sol-section-label">3. פתרון מלא צעד-אחר-שלב</div>
            <div class="sp-box example" style="margin-top:0">${item.derivation}</div>
          </div>

          <div data-spanel="graphs">
            <div class="sol-section-label">4. המחשה גרפית, גרף הפתרון וחקירה אינטראקטיבית</div>
            <div class="sp-fig-mount" data-fig-for="${item.id}"></div>
            ${item.extraFigure ? `
              <div class="sol-section-label">5. השוואות גרפיות צד-לצד (חובה ל-DFT!)</div>
              <div class="sp-fig-mount" data-extra-fig-for="${item.id}"></div>
            ` : ""}
          </div>

          <div data-spanel="traps">
            <div class="sol-section-label">טעויות נפוצות ומלכודות בוחן</div>
            <div class="sp-box trap" style="margin-top:0">${item.mistakes}</div>
          </div>
        </article>`;
    }

    return `
      <article class="sol-card" data-sol-id="${item.id}" data-group="${item.group}">
        <div class="card-header" style="margin-bottom:8px">
          <div>
            <h3 style="margin:0 0 4px">${item.title}</h3>
            <span class="src-badge">${item.source}</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <span class="tag arch">${item.arch}</span>
            <span class="tag ${item.priority === "P0" ? "bad" : "blue"}">${item.priority}</span>
          </div>
        </div>

        <div class="sol-section-label">1. השאלה המקורית</div>
        <div class="sp-box def" style="margin-top:0">${item.question}</div>

        ${isQuick ? `
          <div class="sol-section-label">תשובה מהירה (שליפה בבוחן)</div>
          <div class="sp-box check" style="margin-top:0">${item.quickAnswer}</div>
          <div style="margin-top:6px">
            <button type="button" class="btn sm primary" data-expand-sol="${item.id}">הצג פתרון מלא + גרפים אינטראקטיביים</button>
          </div>
        ` : `
          <div class="sol-section-label">2. דרך הפתרון (זיהוי סימטריה ואסטרטגיה)</div>
          <div class="sp-box flow" style="margin-top:0">${item.strategy}</div>

          <div class="sol-section-label">3. פתרון מלא צעד-אחר-שלב</div>
          <div class="sp-box example" style="margin-top:0">${item.derivation}</div>

          <div class="sol-section-label">4. המחשה גרפית, גרף הפתרון וחקירה אינטראקטיבית</div>
          <div class="sp-fig-mount" data-fig-for="${item.id}"></div>

          ${item.extraFigure ? `
            <div class="sol-section-label">5. השוואות גרפיות צד-לצד (חובה ל-DFT!)</div>
            <div class="sp-fig-mount" data-extra-fig-for="${item.id}"></div>
          ` : ""}

          <div class="sol-section-label">טעויות נפוצות ומלכודות בוחן</div>
          <div class="sp-box trap" style="margin-top:0">${item.mistakes}</div>
        `}
      </article>`;
  }

  function mountAllFigures(root) {
    if (!SP.plot || !SP.graphicalSolutions) return;
    const byId = Object.fromEntries(SP.graphicalSolutions.map((x) => [x.id, x]));
    root.querySelectorAll("[data-fig-for]").forEach((el) => {
      if (el.dataset.mounted) return;
      const item = byId[el.dataset.figFor];
      if (item && item.figure) { el.dataset.mounted = "1"; SP.plot.mountFigure(el, item.figure); }
    });
    root.querySelectorAll("[data-extra-fig-for]").forEach((el) => {
      if (el.dataset.mounted) return;
      const item = byId[el.dataset.extraFigFor];
      if (item && item.extraFigure) { el.dataset.mounted = "1"; SP.plot.mountFigure(el, item.extraFigure); }
    });
  }

  /* ======================= SELF-CONTAINED TOPIC WORKSPACE ======================= */
  let pastMode = "compact"; // "compact" (Exam Room default: single active card + lazy graphs) | "full" (Study all) | "quick" (Quick list)
  let pastGroup = "all";
  let activeSolId = "moed-a-2026-q1";

  function renderTopicWorkspace(topicId) {
    if (topicId === "calculators") {
      return `<h2>${SP.icon.calc(20)} ארגז מחשבונים הנדסיים (עם דרך פתרון מלאה)</h2>` + calcHtml("all");
    }
    if (topicId === "past-exams") {
      const list = SP.graphicalSolutions || [];
      const filtered = pastGroup === "all" ? list : list.filter((x) => x.group === pastGroup);
      if (!filtered.some((x) => x.id === activeSolId) && filtered.length) activeSolId = filtered[0].id;
      const activeItem = filtered.find((x) => x.id === activeSolId) || filtered[0];

      return `
        <div class="card" style="margin-bottom:12px">
          <h2 style="margin-bottom:6px">מועד א' 2026 (פתרון מלא) + תחזית מועד ב' + בחני עבר והכנה (${list.length} פתרונות גרפיים)</h2>
          <p style="color:var(--text-dim);margin:0"><strong>מצב ניווט מהיר (ברירת מחדל לבוחן):</strong> בחרו שאלה אחת — רק הגרפים שלה נטענים (Lazy Rendering), כולל הפניות מדויקות לשקפי ההרצאות וטוויסטים צפויים למועד ב'.</p>
        </div>
        <div class="sol-mode-bar">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm ${pastGroup === "all" ? "primary" : ""}" data-pg="all">הכל (${list.length})</button>
            <button type="button" class="btn sm ${pastGroup === "moed-a-2026" ? "primary" : "marker"}" data-pg="moed-a-2026">מועד א' דצמ' 2026 (Q1–Q5)</button>
            <button type="button" class="btn sm ${pastGroup === "moed-b-2026-pred" ? "primary" : ""}" data-pg="moed-b-2026-pred">תחזית מועד ב' 2026 (Q1–Q5)</button>
            <button type="button" class="btn sm ${pastGroup === "moed-a" ? "primary" : ""}" data-pg="moed-a">מועד א' 2025 (Q1–Q3)</button>
            <button type="button" class="btn sm ${pastGroup === "moed-b" ? "primary" : ""}" data-pg="moed-b">מועד ב' ינו' 2026 (Q1–Q3)</button>
            <button type="button" class="btn sm ${pastGroup === "prep" ? "primary" : ""}" data-pg="prep">שאלות הכנה (Q1–Q7)</button>
            <button type="button" class="btn sm ${pastGroup === "dft-tut" ? "primary" : ""}" data-pg="dft-tut">תרגול DFT · AA · חלונות</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm ${pastMode === "compact" ? "primary" : ""}" data-pm="compact">ניווט מהיר (שאלה אחת)</button>
            <button type="button" class="btn sm ${pastMode === "full" ? "primary" : ""}" data-pm="full">הצג הכל (מצב לימוד)</button>
            <button type="button" class="btn sm ${pastMode === "quick" ? "primary" : ""}" data-pm="quick">תשובות מהירות</button>
          </div>
        </div>
        <div class="sol-nav-grid" id="past-sol-nav">
          ${filtered.map((it) => `
            <button type="button" class="sol-nav-pill ${pastMode === "compact" && it.id === activeSolId ? "active" : ""}" data-pick-sol="${it.id}">
              <span class="pill-top">${it.shortLabel || it.id}</span>
              <span class="pill-sub">${it.shortTopic || it.arch}</span>
            </button>`).join("")}
        </div>
        <div id="past-sol-list">
          ${pastMode === "compact" && activeItem
            ? renderGraphicalCard(activeItem, "compact-single")
            : filtered.map((it) => renderGraphicalCard(it, pastMode)).join("")}
        </div>`;
    }
    if (topicId === "graph-atlas") {
      const list = SP.graphicalSolutions || [];
      return `
        <div class="card" style="margin-bottom:12px">
          <h2 style="margin-bottom:6px">אטלס גרפים ונוסחאות אינטראקטיבי (${list.length} תרשימים הנדסיים)</h2>
          <p style="color:var(--text-dim);margin:0 0 10px">כל הגרפים מבוססי SVG מקומי (חד, ניתן להגדלה ולהדפסה, 100% אופליין). סננו לפי נושא או מילת מפתח:</p>
          <input type="search" id="atlas-filter" class="er-search-input" style="padding:9px 14px;font-size:0.95rem" placeholder="סננו אטלס (למשל: קונבולוציה, מועד ב, רעש, DFT, שן מסור, גיבס, נייקוויסט)...">
        </div>
        <div id="atlas-list">
          ${list.map((it) => `
            <div class="sol-card atlas-item" data-atlas-text="${(it.title + " " + it.source + " " + it.arch + " " + it.topicId).toLowerCase()}">
              <div class="card-header" style="margin-bottom:8px">
                <div><strong>${it.title}</strong> <span class="src-badge">${it.source}</span></div>
                <button type="button" class="btn sm" data-jump-sol="${it.id}">לפתרון המלא</button>
              </div>
              <div class="sp-box check" style="margin:0 0 8px;padding:8px 11px;font-size:0.9rem">${it.quickAnswer}</div>
              <div class="sp-fig-mount" data-fig-for="${it.id}"></div>
            </div>`).join("")}
        </div>`;
    }
    if (topicId === "concepts") {
      return `
        <div class="card" style="margin-bottom:14px">
          <h2>אנציקלופדיית אמת / שקר ושאלות הבנה (${SP.concepts.length} טענות מהקורס)</h2>
          <p style="color:var(--text-dim);margin:0">כל משפט כולל תשובה חד-משמעית, נימוק מתמטי/דוגמה נגדית ומקור בשקפי הקורס.</p>
        </div>
        ${SP.concepts.map((c) => `
          <div class="sp-box ${c.ok ? "check" : "trap"}">
            <div class="card-header" style="margin-bottom:4px">
              <strong>${c.claim}</strong>
              <span class="tag ${c.ok ? "ok" : "bad"}">${c.ok ? "אמת (True)" : "שקר (False)"}</span>
            </div>
            <div>${c.why}</div>
            <div style="margin-top:5px"><span class="src-badge">Source: ${c.source}</span></div>
          </div>`).join("")}`;
    }
    if (topicId === "pdfs") {
      const pdfs = [
        { file: "06_moed_a_2026_and_moed_b_prep.pdf", title: "חדש! מועד א' דצמ' 2026 פתור + תחזית מועד ב' וטוויסטים", desc: "פתרון מלא עם הפניות לשקפים + 5 שאלות מקבילות למועד ב' וגרפים וקטוריים.", primary: true },
        { file: "00_emergency_sheet.pdf", title: "דף חירום מהיר (2 עמ') — נוסחאות ומלכודות", desc: "הדף הכי מהיר לשליפה תוך 5 שניות במהלך הבוחן.", primary: true },
        { file: "05_master_exam_book.pdf", title: "החוברת המאוחדת המלאה (45+ עמ', 55 סימניות)", desc: "כל ההגדרות, אלגוריתמים, מקרי הבוחן והפתרונות בקובץ PDF אחד.", primary: true },
        { file: "01_definitions_and_formulas.pdf", title: "חלק 1: הגדרות מלאות, נוסחאות ו-12 מלכודות", desc: "טבלאות FS/FT/DFT, זהויות ואינטגרלים מוכנים." },
        { file: "02_working_flows.pdf", title: "חלק 2: אלגוריתמי פתרון (T1–T8)", desc: "זיהוי מהיר + אלגוריתמים + מטריצת רב-ברירה." },
        { file: "03_case_studies.pdf", title: "חלק 3: 6 מקרי בוחן מעמיקים עם גרפים", desc: "פעימות, פולסים, בליעה ב-dB, Anti-Aliasing, DFT." },
        { file: "04_solved_bank.pdf", title: "חלק 4: מאגר פתרונות מלא + בחנים לדוגמה", desc: "מועד א', מועד ב', Prep Q1–Q7 ושאלות חזרה." }
      ];
      return `
        <div class="card">
          <h2>${SP.icon.pdf(20)} חוברות PDF להדפסה וגיבוי במצב טיסה</h2>
          <p style="color:var(--text-dim)">כל הקבצים זמינים מקומית בתיקייה <code class="ltr">pdfs/</code> ונפתחים גם ללא JavaScript.</p>
          <div class="grid-2">${pdfs.map((p) => `
            <div class="card soft">
              <h3 style="margin-bottom:5px">${p.title}</h3>
              <p style="font-size:0.88rem;color:var(--text-dim)">${p.desc}</p>
              <a class="btn ${p.primary ? "primary" : ""} sm" href="pdfs/${p.file}" target="_blank" rel="noopener">${SP.icon.pdf(14)} פתח PDF</a>
            </div>`).join("")}
          </div>
        </div>`;
    }

    const topic = TOPICS.find((t) => t.id === topicId) || TOPICS[7];
    const wf = SP.workflows.find((w) => w.id === topic.wfId);
    const mod = SP.modules.find((m) => m.id === topic.modId);
    const concepts = SP.concepts.filter((c) => c.topic === topic.id);
    const cases = SP.caseStudies.filter((cs) => cs.module === topic.modId);
    const rt = SP.referenceTables;

    /* Special permanent reference panels per topic */
    let topicExtras = "";
    if (topic.id === "dft") {
      topicExtras = `
        <div class="card" style="margin-bottom:14px;border-top:4px solid var(--sigA)">
          <h3>מוסכמות ה-DFT בקורס — השוואה קבועה (לעולם אל תנחשו נירמול!)</h3>
          <div class="grid-2">
            <div class="sp-box def" style="margin:0">
              <div class="sp-box-title">הרצאה 6 — DFT סטנדרטי (SP_Class6_DFT.pdf)</div>
              $$X[k]=\\sum_{n=0}^{N-1}x[n]e^{-j\\frac{2\\pi}{N}kn},\\quad x[n]=\\frac{1}{N}\\sum_{k=0}^{N-1}X[k]e^{j\\frac{2\\pi}{N}kn}$$
              $$\\sum_n|x[n]|^2 = \\frac{1}{N}\\sum_k|X[k]|^2,\\qquad \\text{שיא קוסינוס יחידה}=\\mathbf{\\frac{N}{2}}$$
            </div>
            <div class="sp-box case" style="margin:0">
              <div class="sp-box-title">תרגול 3 — DFT מנורמל 1/N (tut3.pdf)</div>
              $$C[k]=\\frac{1}{N}\\sum_{n=0}^{N-1}x[n]e^{-j\\frac{2\\pi}{N}kn},\\quad x[n]=\\sum_{k=0}^{N-1}C[k]e^{j\\frac{2\\pi}{N}kn}$$
              $$\\frac{1}{N}\\sum_n|x[n]|^2 = \\sum_k|C[k]|^2,\\qquad \\text{שיא קוסינוס יחידה}=\\mathbf{\\frac{1}{2}}$$
            </div>
          </div>
          <div class="table-wrap" style="margin-top:12px"><table class="sp-table">
            <thead><tr><th>פעולה</th><th>מספר בינים</th><th>מרווח רשת (Grid)</th><th>רזולוציה אמיתית ($1/T$)</th><th>נייקוויסט ($f_s/2$)</th></tr></thead>
            <tbody>
              <tr><td><strong>ריפוד באפסים ($N\\to L$)</strong></td><td>$L$</td><td>$f_s/L$ (חלק יותר)</td><td><strong>ללא שינוי</strong></td><td><strong>ללא שינוי</strong></td></tr>
              <tr><td><strong>הקלטה ארוכה ($T\\to 2T$)</strong></td><td>$2N$</td><td>$\\Delta f/2$</td><td><strong>משתפרת פי 2</strong></td><td><strong>ללא שינוי</strong></td></tr>
              <tr><td><strong>דגימה מהירה ($f_s\\to 2f_s$)</strong></td><td>$2N$</td><td><strong>ללא שינוי</strong> ($1/T$)</td><td><strong>ללא שינוי</strong></td><td><strong>גדל פי 2</strong> (פותר התחזות אם $f_s>2f_{\\max}$)</td></tr>
            </tbody>
          </table></div>
        </div>`;
    } else if (topic.id === "fs") {
      topicExtras = `
        <div class="card" style="margin-bottom:14px">
          <h3>אינטגרלים מוכנים להעתקה (טורי פורייה)</h3>
          <div class="table-wrap"><table class="sp-table">
            <tbody>${rt.integrals.map((t) => `<tr><td><strong>${t.label}</strong></td><td>$$${t.tex}$$</td></tr>`).join("")}</tbody>
          </table></div>
        </div>`;
    } else if (topic.id === "ft") {
      topicExtras = `
        <div class="card" style="margin-bottom:14px">
          <h3>טבלת זוגות התמרת פורייה (תחום $f$ בהרץ — ללא $\\frac{1}{2\\pi}$!)</h3>
          <div class="table-wrap"><table class="sp-table">
            <thead><tr><th>זמן $x(t)$</th><th>תדר $X(f)$</th><th>מקור / הערה</th></tr></thead>
            <tbody>${rt.ftPairs.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>`;
    } else if (topic.id === "sampling") {
      topicExtras = `
        <div class="card" style="margin-bottom:14px">
          <h3>זהויות טריגונומטריות חובה לפני דגימה (שאלה 3 בבחנים!)</h3>
          <div class="table-wrap"><table class="sp-table">
            <tbody>${rt.trigIdentities.map((t) => `<tr><td><strong>${t.label}</strong></td><td>$$${t.tex}$$</td></tr>`).join("")}</tbody>
          </table></div>
        </div>`;
    }

    return `
      <div class="card" style="margin-bottom:14px">
        <div class="card-header">
          <h2 style="margin:0"><span class="tag arch">${wf.id}</span> ${wf.title}</h2>
          <span class="src-badge">${wf.source}</span>
        </div>
        <div style="font-size:0.9rem;color:var(--text-dim)"><strong>איך מזהים שאלה כזו?</strong> ${wf.cues}</div>
      </div>

      <!-- 1. Reusable Solution Template -->
      <div class="sp-box formula">
        <div class="sp-box-title">תבנית פתרון מוכנה להעתקה בבוחן</div>
        ${wf.template}
      </div>

      <!-- 2. Topic-specific permanent tables (DFT norms / FT pairs / Trig / Integrals) -->
      ${topicExtras}

      <!-- 3. Embedded Calculator right inside the workspace! -->
      ${calcHtml(topic.calc)}

      <!-- 4. Step-by-step algorithm + Sanity Check -->
      <div class="sp-box flow">
        <div class="sp-box-title">אלגוריתם פתרון צעד-אחר-שלב</div>
        <ol>${wf.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </div>
      <div class="sp-box check"><div class="sp-box-title">בדיקת שפיות ב-5 שניות</div>${wf.sanityCheck}</div>

      <!-- 5. Comparable Graphical Solved Questions from Past Quizzes & Prep -->
      <div class="sp-box example"><div class="sp-box-title">דוגמה פתורה ממועדי עבר (${wf.anchors})</div>${wf.miniExample}</div>
      ${(SP.graphicalSolutions || []).filter((g) => g.topicId === topic.id).map((g) => renderGraphicalCard(g, "full")).join("")}
      ${cases.map((cs) => `
        <details class="sp-acc">
          <summary><span>מקרה בוחן: ${cs.title}</span><span class="tag">${cs.source}</span></summary>
          <p>${cs.summary}</p>${cs.body}
        </details>`).join("")}

      <!-- 6. True/False Traps for this topic -->
      ${concepts.length ? `
        <div class="card" style="margin-top:14px">
          <h3>טענות אמת/שקר ומלכודות נפוצות בנושא</h3>
          ${concepts.map((c) => `
            <div class="sp-box ${c.ok ? "check" : "trap"}" style="margin:8px 0">
              <div><span class="tag ${c.ok ? "ok" : "bad"}">${c.ok ? "אמת" : "שקר"}</span> <strong>${c.claim}</strong></div>
              <div style="font-size:0.92rem;margin-top:4px">${c.why} <span class="src-badge">${c.source}</span></div>
            </div>`).join("")}
        </div>` : ""}
      ${mod ? `<div style="margin-top:10px;text-align:left"><a href="#module/${mod.id}" class="btn sm">למעבדה ולתרגול במודול ${mod.num} ←</a></div>` : ""}`;
  }

  /* ======================= MAIN EXAM ROOM MOUNT ======================= */
  SP.renderExamRoom = function renderExamRoom(root, initialTopic) {
    let active = initialTopic || "dft";

    root.innerHTML = `
      <div class="exam-room-banner">
        <div>
          <h1>${SP.icon.shield(20)} חדר הבוחן | עיבוד אותות 035039</h1>
          <p>סביבת פתרון מרוכזת לפי סוג שאלה — תבניות, נוסחאות עם מקור, מחשבונים מדויקים, פתרונות עבר ואנציקלופדיית אמת/שקר.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <a href="pdfs/06_moed_a_2026_and_moed_b_prep.pdf" target="_blank" class="btn marker sm">${SP.icon.pdf(14)} מועד א' 2026 + מועד ב'</a>
          <a href="pdfs/00_emergency_sheet.pdf" target="_blank" class="btn sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.28)">${SP.icon.pdf(14)} דף חירום (2 עמ')</a>
          <a href="pdfs/05_master_exam_book.pdf" target="_blank" class="btn sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.28)">${SP.icon.pdf(14)} חוברת מלאה</a>
        </div>
      </div>

      <!-- Ctrl+K Comprehensive Local Search -->
      <div class="er-search-bar">
        <input type="search" id="er-search" class="er-search-input" placeholder="חיפוש נוסחה, מושג או שאלה (למשל: bn, אי זוגי, x(0), delta, ריפוד, nyquist, sin cos^2, מועד ב 3, parseval dft, -13db, dB/oct)...">
        <span class="er-kbd">Ctrl + K</span>
      </div>

      <!-- 9 Topic Workspace Tiles -->
      <div class="topic-grid" id="er-topics">
        ${TOPICS.map((t) => `
          <button type="button" class="topic-tile ${t.hot ? "highlight-dft" : ""} ${t.id === active ? "active" : ""}" data-topic="${t.id}">
            <span class="topic-title">${t.title}</span>
            <span class="topic-sub">${t.sub}</span>
          </button>`).join("")}
      </div>

      <!-- Past Quizzes & References Shelf -->
      <div class="exam-shelf" id="er-shelf">
        <strong style="align-self:center;font-size:0.88rem;color:var(--text-dim);margin-left:4px">שליפה מהירה:</strong>
        <button type="button" class="btn sm ${active === "past-exams" ? "primary" : ""}" data-topic="past-exams">בחנים ושאלות הכנה — פתרונות גרפיים (${(SP.graphicalSolutions || []).length})</button>
        <button type="button" class="btn sm ${active === "graph-atlas" ? "primary" : ""}" data-topic="graph-atlas">אטלס גרפים אינטראקטיבי</button>
        <button type="button" class="btn sm ${active === "concepts" ? "primary" : ""}" data-topic="concepts">אנציקלופדיית אמת/שקר (${SP.concepts.length})</button>
        <button type="button" class="btn sm ${active === "pdfs" ? "primary" : ""}" data-topic="pdfs">כל חוברות ה-PDF</button>
      </div>

      <section id="er-body"></section>`;

    const body = root.querySelector("#er-body");
    const searchEl = root.querySelector("#er-search");

    function showTopic(id, scrollSolId) {
      active = id;
      searchEl.value = "";
      root.querySelectorAll("[data-topic]").forEach((b) => {
        const isMe = b.dataset.topic === active;
        if (b.classList.contains("topic-tile")) b.classList.toggle("active", isMe);
        else b.classList.toggle("primary", isMe);
      });
      body.innerHTML = renderTopicWorkspace(active);
      wireCalculators(body);
      mountAllFigures(body);

      // Wire past-exams mode, group filters, compact navigator & inner tabs
      body.querySelectorAll("[data-pg]").forEach((b) => {
        b.addEventListener("click", () => { pastGroup = b.dataset.pg; showTopic("past-exams"); });
      });
      body.querySelectorAll("[data-pm]").forEach((b) => {
        b.addEventListener("click", () => { pastMode = b.dataset.pm; showTopic("past-exams"); });
      });
      body.querySelectorAll("[data-pick-sol]").forEach((b) => {
        b.addEventListener("click", () => {
          activeSolId = b.dataset.pickSol;
          if (pastMode !== "compact") pastMode = "compact";
          showTopic("past-exams", activeSolId);
        });
      });
      body.querySelectorAll("[data-sol-tabs]").forEach((bar) => {
        const art = bar.closest(".sol-card");
        bar.querySelectorAll("[data-stab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const tab = btn.dataset.stab;
            bar.querySelectorAll("[data-stab]").forEach((x) => x.classList.toggle("primary", x === btn));
            art.querySelectorAll("[data-spanel]").forEach((p) => {
              p.style.display = (tab === "all" || p.dataset.spanel === tab) ? "" : "none";
            });
            if (tab === "all" || tab === "graphs") mountAllFigures(art);
          });
        });
      });
      body.querySelectorAll("[data-expand-sol]").forEach((b) => {
        b.addEventListener("click", () => {
          const idToOpen = b.dataset.expandSol;
          const item = (SP.graphicalSolutions || []).find((x) => x.id === idToOpen);
          if (!item) return;
          const art = b.closest(".sol-card");
          art.outerHTML = renderGraphicalCard(item, "full");
          const fresh = body.querySelector(`[data-sol-id="${idToOpen}"]`);
          mountAllFigures(fresh);
          SP.renderMath(fresh);
        });
      });

      // Wire Graph Atlas filter & jump-to-solution buttons
      const af = body.querySelector("#atlas-filter");
      if (af) {
        af.addEventListener("input", () => {
          const q = af.value.trim().toLowerCase();
          body.querySelectorAll(".atlas-item").forEach((el) => {
            el.style.display = (!q || el.dataset.atlasText.includes(q) || el.innerText.toLowerCase().includes(q)) ? "" : "none";
          });
        });
      }
      body.querySelectorAll("[data-jump-sol]").forEach((b) => {
        b.addEventListener("click", () => {
          pastGroup = "all";
          pastMode = "compact";
          activeSolId = b.dataset.jumpSol;
          showTopic("past-exams", activeSolId);
        });
      });

      SP.renderMath(body);
      if (scrollSolId) {
        const target = body.querySelector(`[data-sol-id="${scrollSolId}"]`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function showSearch(q) {
      const hits = SP.search ? SP.search.search(q, 14) : [];
      if (!hits.length) {
        body.innerHTML = `<div class="card"><p>לא נמצאו תוצאות עבור "<strong>${q}</strong>". נסו: <code>bn</code>, <code>x(0)</code>, <code>ריפוד</code>, <code>nyquist</code>, <code>parseval dft</code>, <code>-13db</code>, <code>dB/oct</code>.</p></div>`;
        return;
      }
      body.innerHTML = `<div class="tag ok" style="margin-bottom:10px">נמצאו ${hits.length} תוצאות מאוחדות (מתוך ${SP.search.count()} פריטים — ללא כפילויות)</div>` +
        hits.map((h) => `
          <div class="card" style="margin-bottom:10px;padding:14px 16px">
            <div class="card-header" style="margin-bottom:6px">
              <strong>${h.title}</strong>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <span class="tag blue">${h.kind}</span>
                ${h.source ? `<span class="src-badge">${h.source}</span>` : ""}
                ${h.solId
                  ? `<button type="button" class="btn sm primary" data-jump-exact="${h.solId}">פתח שאלה ישירות</button>`
                  : `<button type="button" class="btn sm" data-jump="${h.topicId}">פתח נושא</button>`}
              </div>
            </div>
            <div style="font-size:0.98rem">${h.summary}</div>
            ${h.detail ? `<details class="sp-acc" style="margin:8px 0 0"><summary>הצג הסבר מורחב / דוגמה</summary>${h.detail}</details>` : ""}
          </div>`).join("");
      body.querySelectorAll("[data-jump]").forEach((b) => {
        b.addEventListener("click", () => showTopic(b.dataset.jump));
      });
      body.querySelectorAll("[data-jump-exact]").forEach((b) => {
        b.addEventListener("click", () => {
          pastGroup = "all";
          pastMode = "compact";
          activeSolId = b.dataset.jumpExact;
          showTopic("past-exams", activeSolId);
        });
      });
      SP.renderMath(body);
    }

    root.querySelectorAll("[data-topic]").forEach((b) => {
      b.addEventListener("click", () => showTopic(b.dataset.topic));
    });

    searchEl.addEventListener("input", () => {
      const q = searchEl.value.trim();
      if (!q) showTopic(active);
      else showSearch(q);
    });
    searchEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { searchEl.value = ""; showTopic(active); }
    });

    showTopic(active);
  };

  // Global Ctrl+K shortcut focuses Exam Room search instantly
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!location.hash.startsWith("#exam-room") && !document.body.classList.contains("standalone-exam")) {
        location.hash = "#exam-room";
        setTimeout(() => { const el = document.getElementById("er-search"); if (el) { el.focus(); el.select(); } }, 60);
      } else {
        const el = document.getElementById("er-search");
        if (el) { el.focus(); el.select(); }
      }
    }
  });
})();
