/* ==========================================================================
   Dedicated Airplane-Mode Exam Room (#exam-room)
   100% Local / Offline Open-Book Workstation:
     - Instant full-text Hebrew & formula search across all reference material
     - Quick-jump sidebar: Flows (T1-T8), Definitions & Tables, 6 Case Studies,
       Full Solved Quizzes, 4 Offline Sanity-Check Verifiers, Local XeLaTeX PDFs
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  function gcdInt(a, b) {
    a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  }

  function foldFreq(f, fs) {
    const r = ((f % fs) + fs) % fs;
    return r <= fs / 2 ? r : fs - r;
  }

  function possibleSources(p, fs, count = 6) {
    const set = new Set();
    for (let m = 0; m <= 6; m++) {
      const a = Math.abs(m * fs - p), b = Math.abs(m * fs + p);
      if (a >= 0) set.add(Math.round(a * 1000) / 1000);
      if (b >= 0) set.add(Math.round(b * 1000) / 1000);
    }
    return Array.from(set).sort((x, y) => x - y).slice(0, count);
  }

  function renderFlowsHtml() {
    return `
      <div class="card" style="margin-bottom:16px">
        <h2>זיהוי מהיר — איזה אלגוריתם לבחור?</h2>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>קוד</th><th>סימני זיהוי בשאלה</th><th>אלגוריתם</th><th>מקור</th></tr></thead>
          <tbody>${SP.workflows.map((w) => `
            <tr>
              <td><span class="tag arch">${w.id}</span></td>
              <td>${w.cues}</td>
              <td><strong>${w.title}</strong></td>
              <td>${w.anchors}</td>
            </tr>`).join("")}
          </tbody>
        </table></div>
      </div>
      ${SP.workflows.map((w) => `
        <div class="card" style="margin-bottom:14px" id="wf-${w.id}">
          <div class="card-header">
            <h3 style="margin:0"><span class="tag arch">${w.id}</span> ${w.title}</h3>
            <span class="tag">${w.anchors}</span>
          </div>
          <div class="sp-box flow">
            <div class="sp-box-title">שלבי הפתרון</div>
            <ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          </div>
          <div class="sp-box example"><div class="sp-box-title">דוגמה מהירה</div>${w.miniExample}</div>
          <div class="sp-box check"><div class="sp-box-title">בדיקת שפיות ב-5 שניות</div>${w.sanityCheck}</div>
        </div>`).join("")}
      <div class="card">
        <h3><span class="tag arch">T8</span> מטריצת אימות לטענות רב-ברירה</h3>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>טענה טיפוסית בבוחן</th><th>נכון?</th><th>נימוק</th></tr></thead>
          <tbody>${SP.mcqMatrix.map((m) => `
            <tr>
              <td>${m.claim}</td>
              <td><span class="tag ${m.ok ? "ok" : "bad"}">${m.ok ? "נכון" : "לא נכון"}</span></td>
              <td>${m.why}</td>
            </tr>`).join("")}
          </tbody>
        </table></div>
      </div>`;
  }

  function renderDefsHtml() {
    const rt = SP.referenceTables;
    return `
      <div class="sp-box formula">
        <div class="sp-box-title">ארבעת עקרונות הזהב בעיבוד אותות (הרצאה 1)</div>
        <ul>${rt.goldenRules.map((r) => `<li>${r}</li>`).join("")}</ul>
      </div>
      <div class="card" style="margin-bottom:14px">
        <h3>זהויות טריגונומטריות קריטיות (שאלה 3 בבחנים!)</h3>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>שם הזהות</th><th>נוסחה</th></tr></thead>
          <tbody>${rt.trigIdentities.map((t) => `<tr><td><strong>${t.label}</strong></td><td>$$${t.tex}$$</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="card" style="margin-bottom:14px">
        <h3>תבניות אינטגרלים מוכנות להעתקה (טורי פורייה והתמרת פורייה)</h3>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>שימוש</th><th>אינטגרל סגור</th></tr></thead>
          <tbody>${rt.integrals.map((t) => `<tr><td><strong>${t.label}</strong></td><td>$$${t.tex}$$</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="card" style="margin-bottom:14px">
        <h3>טבלת זוגות התמרת פורייה (תחום $f$ בהרץ — ללא $\\frac{1}{2\\pi}$!)</h3>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>אות בזמן $x(t)$</th><th>התמרת פורייה $X(f)$</th><th>הערה</th></tr></thead>
          <tbody>${rt.ftPairs.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="card" style="margin-bottom:14px">
        <h3>מטריצת DFT: ריפוד באפסים מול הקלטה ארוכה מול קצב דגימה</h3>
        <div class="table-wrap"><table class="sp-table">
          <thead><tr><th>פעולה</th><th>מספר נקודות</th><th>מרווח בינים (Grid)</th><th>רזולוציה אמיתית</th><th>נייקוויסט $f_{\\mathrm{N}}$</th></tr></thead>
          <tbody>
            <tr><td><strong>ריפוד באפסים</strong> ($N\\to L$, אותו $T, f_s$)</td><td>גדל ל-$L$</td><td>קטן ל-$f_s/L$ (חלק יותר)</td><td><strong>לא משתנה!</strong> ($1/T$)</td><td><strong>לא משתנה!</strong> ($f_s/2$)</td></tr>
            <tr><td><strong>הקלטה ארוכה</strong> ($T\\to 2T$, אותו $f_s$)</td><td>גדל פי 2 ($2N$)</td><td>קטן פי 2 ($\\Delta f/2$)</td><td><strong>משתפרת פי 2!</strong> ($1/2T$)</td><td><strong>לא משתנה!</strong> ($f_s/2$)</td></tr>
            <tr><td><strong>דגימה מהירה</strong> ($f_s\\to 2f_s$, אותו $T$)</td><td>גדל פי 2 ($2N$)</td><td><strong>לא משתנה!</strong> ($1/T$)</td><td><strong>לא משתנה!</strong> ($1/T$)</td><td><strong>גדל פי 2!</strong> (פותר התחזות!)</td></tr>
          </tbody>
        </table></div>
      </div>
      ${SP.modules.map((m) => `
        <div class="card" style="margin-bottom:14px">
          <h3>מודול ${m.num}: ${m.title} <span class="tag">${m.source}</span></h3>
          ${m.definitions.map((d) => `<div class="sp-box def"><div class="sp-box-title">${d.title}</div>${d.html}</div>`).join("")}
        </div>`).join("")}
      <div class="sp-box trap">
        <div class="sp-box-title">12 מלכודות הבוחן הקלאסיות — בדקו לפני הגשה!</div>
        <ol>${rt.topTraps.map((t) => `<li>${t}</li>`).join("")}</ol>
      </div>`;
  }

  function renderCasesHtml() {
    return SP.caseStudies.map((cs) => `
      <div class="card" style="margin-bottom:14px">
        <div class="card-header">
          <h3 style="margin:0"><span class="tag arch">${cs.arch}</span> ${cs.title}</h3>
          <span class="tag">${cs.source}</span>
        </div>
        <div class="sp-box case"><div class="sp-box-title">תקציר המקרה</div>${cs.summary}</div>
        <div>${cs.body}</div>
      </div>`).join("");
  }

  function renderSolvedHtml() {
    return SP.solvedExams.map((ex) => `
      <details class="sp-acc" open>
        <summary><span>${ex.title}</span><span class="tag blue">${ex.tag}</span></summary>
        ${ex.items.map((it) => `
          <div class="sp-box example">
            <div style="margin-bottom:6px">${it.q}</div>
            <div style="border-top:1px solid var(--border);padding-top:6px"><strong>פתרון:</strong> ${it.a}</div>
          </div>`).join("")}
      </details>`).join("");
  }

  function renderPdfsHtml() {
    const pdfs = [
      { file: "05_master_exam_book.pdf", title: "המדריך המלא המאוחד לבוחן (45 עמ', 55 סימניות)", desc: "כל 4 החלקים בקובץ PDF אחד עם תוכן עניינים וסימניות לחיצות בעברית.", primary: true },
      { file: "01_definitions_and_formulas.pdf", title: "חלק 1: הגדרות מלאות, נוסחאות ו-12 מלכודות (12 עמ')", desc: "כל הטבלאות, זהויות טריגונומטריות, אינטגרלים מוכנים ומוסכמות הקורס." },
      { file: "02_working_flows.pdf", title: "חלק 2: אלגוריתמי פתרון T1–T8 (10 עמ')", desc: "מדריך זיהוי מהיר + אלגוריתם שלב-אחר-שלב לכל סוג שאלה." },
      { file: "03_case_studies.pdf", title: "חלק 3: 6 מקרי בוחן מעמיקים עם גרפים (9 עמ')", desc: "פעימות, רכבת פולסים, בליעת תקלה ב-dB, Anti-Aliasing, DFT וקיפול פסי רעש." },
      { file: "04_solved_bank.pdf", title: "חלק 4: מאגר פתרונות מלא + 2 בחנים לדוגמה (14 עמ')", desc: "מועד א', מועד ב', Prep Q1–Q7, שאלות חזרה מהרצאות 2–6 ו-2 בחנים 2026 כולל DFT." }
    ];
    return `
      <div class="card">
        <h2>${SP.icon.pdf(20)} ערכת ה-XeLaTeX PDF המקומית (בטוח למצב טיסה)</h2>
        <p style="color:var(--text-dim)">כל הקבצים שמורים מקומית בתיקייה <code class="ltr">pdfs/</code> וניתנים לפתיחה ישירה מכל דפדפן או קורא PDF — גם באתר וגם במצב טיסה ללא אינטרנט.</p>
        <div class="grid-2">
          ${pdfs.map((p) => `
            <div class="card soft">
              <h3 style="margin-bottom:6px">${p.title}</h3>
              <p style="font-size:0.9rem;color:var(--text-dim)">${p.desc}</p>
              <a class="btn ${p.primary ? "primary" : ""} sm" href="pdfs/${p.file}" target="_blank" rel="noopener">${SP.icon.pdf(15)} פתח PDF</a>
            </div>`).join("")}
        </div>
      </div>`;
  }

  function renderVerifiersHtml() {
    return `
      <div class="sp-box check" style="margin-top:0">
        <div class="sp-box-title">4 מחשבוני בדיקת שפיות אופליין (פועלים 100% מקומית בדפדפן — ללא אינטרנט!)</div>
        הזינו את נתוני השאלה כדי לאמת חישובי קיפול ספקטרלי, בינים של DFT, תדר בסיס (GCD) ומסנן Anti-Aliasing.
      </div>

      <!-- Verifier 1: Aliasing & Folding -->
      <div class="card verifier-card" id="v-alias">
        <h3>1. מאמת קיפול ספקטרלי (Aliasing) ותדרים אפשריים <span class="tag arch">T5/T6</span></h3>
        <div class="verifier-grid">
          <div class="ctrl-row"><label><span>תדירויות אנלוגיות [Hz] (מופרד בפסיק)</span></label><input type="text" id="va-freqs" value="1400, 2400" class="ltr"></div>
          <div class="ctrl-row"><label><span>קצב דגימה f_s [Hz]</span></label><input type="number" id="va-fs" value="3000" step="10"></div>
        </div>
        <div class="verifier-out" id="va-out"></div>
      </div>

      <!-- Verifier 2: DFT Bin, Mirror & Zero-Padding -->
      <div class="card verifier-card" id="v-dft">
        <h3>2. מאמת בינים של DFT, ציר מראה וריפוד באפסים <span class="tag arch">T7</span></h3>
        <div class="verifier-grid">
          <div class="ctrl-row"><label><span>קצב דגימה f_s [Hz]</span></label><input type="number" id="vd-fs" value="100" step="10"></div>
          <div class="ctrl-row"><label><span>מספר דגימות מקורי N</span></label><input type="number" id="vd-n" value="100" step="10"></div>
          <div class="ctrl-row"><label><span>אורך אחרי ריפוד L (או =N)</span></label><input type="number" id="vd-l" value="400" step="10"></div>
          <div class="ctrl-row"><label><span>תדר אות אנלוגי f [Hz]</span></label><input type="number" id="vd-f" value="85" step="1"></div>
        </div>
        <div class="verifier-out" id="vd-out"></div>
      </div>

      <!-- Verifier 3: GCD Periodicity & Beats -->
      <div class="card verifier-card" id="v-gcd">
        <h3>3. מאמת תדר בסיס (GCD) ופעימות <span class="tag arch">T1</span></h3>
        <div class="verifier-grid">
          <div class="ctrl-row"><label><span>תדרים [Hz] (מופרד בפסיק)</span></label><input type="text" id="vg-freqs" value="1.5, 2.5, 4" class="ltr"></div>
        </div>
        <div class="verifier-out" id="vg-out"></div>
      </div>

      <!-- Verifier 4: Anti-Aliasing Filter -->
      <div class="card verifier-card" id="v-aa">
        <h3>4. מאמת תכן מסנן Anti-Aliasing <span class="tag arch">T6</span></h3>
        <div class="verifier-grid">
          <div class="ctrl-row"><label><span>תדר קיטוע f_c [Hz]</span></label><input type="number" id="vaa-fc" value="100"></div>
          <div class="ctrl-row"><label><span>קצב הנחתה B [dB/oct]</span></label><input type="number" id="vaa-b" value="60"></div>
          <div class="ctrl-row"><label><span>תחום דינמי A [dB]</span></label><input type="number" id="vaa-a" value="90"></div>
        </div>
        <div class="verifier-out" id="vaa-out"></div>
      </div>`;
  }

  function wireVerifiers(root) {
    // 1. Aliasing
    function runAlias() {
      const fs = parseFloat(root.querySelector("#va-fs").value);
      const raw = root.querySelector("#va-freqs").value.split(/[,;\s]+/).map(Number).filter((x) => !Number.isNaN(x) && x >= 0);
      const out = root.querySelector("#va-out");
      if (!(fs > 0) || !raw.length) { out.innerHTML = "הזינו קצב דגימה חיובי ותדרים תקינים."; return; }
      const fN = fs / 2;
      const seen = {};
      const rows = raw.map((f) => {
        const alias = foldFreq(f, fs);
        const r = ((f % fs) + fs) % fs;
        const isAl = f > fN;
        const isEq = Math.abs(f - fN) < 1e-9;
        seen[alias] = (seen[alias] || 0) + 1;
        const srcs = possibleSources(alias, fs, 5).join(", ");
        return `<tr>
          <td class="ltr"><strong>${f} Hz</strong></td>
          <td><span class="tag ${isAl ? "bad" : isEq ? "gold" : "ok"}">${isAl ? "מתקפל!" : isEq ? "בדיוק על נייקוויסט!" : "תקין"}</span></td>
          <td class="ltr">r=${r.toFixed(2)} → <strong>${alias.toFixed(2)} Hz</strong></td>
          <td class="ltr" style="font-size:0.86rem">${srcs} Hz</td>
        </tr>`;
      }).join("");
      const collisions = Object.entries(seen).filter(([, c]) => c > 1).map(([f]) => `${f} Hz`);
      out.innerHTML = `
        <div style="margin-bottom:8px"><strong>תדר נייקוויסט:</strong> <span class="ltr">f<sub>N</sub> = ${fN} Hz</span> ${collisions.length ? `<span class="tag bad">התנגשות ספקטרלית ב: ${collisions.join(", ")}</span>` : `<span class="tag ok">אין חפיפה בין הרכיבים</span>`}</div>
        <div class="table-wrap"><table class="sp-table"><thead><tr><th>תדר מקורי</th><th>סטטוס</th><th>תדר נצפה (קיפול)</th><th>תדרים אפשריים |m·f<sub>s</sub> ± p|</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    root.querySelector("#va-freqs").addEventListener("input", runAlias);
    root.querySelector("#va-fs").addEventListener("input", runAlias);
    runAlias();

    // 2. DFT
    function runDft() {
      const fs = parseFloat(root.querySelector("#vd-fs").value);
      const N = parseFloat(root.querySelector("#vd-n").value);
      const L = Math.max(N, parseFloat(root.querySelector("#vd-l").value) || N);
      const f = parseFloat(root.querySelector("#vd-f").value);
      const out = root.querySelector("#vd-out");
      if (!(fs > 0 && N > 0 && f >= 0)) { out.innerHTML = "הזינו ערכים חיוביים."; return; }
      const T = N / fs, df = 1 / T, dfPad = fs / L, fN = fs / 2;
      const fObs = foldFreq(f, fs);
      const kNoPad = fObs / df, kPad = fObs / dfPad;
      const kMirrNoPad = (N - kNoPad) % N, kMirrPad = (L - kPad) % L;
      const cycles = f * T;
      const intCycles = Math.abs(cycles - Math.round(cycles)) < 1e-6;
      out.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
          <span class="readout-chip">משך הקלטה <span class="ltr">T = ${T.toFixed(4)} s</span></span>
          <span class="readout-chip">רזולוציה אמיתית <span class="ltr">Δf = ${df.toFixed(4)} Hz</span></span>
          <span class="readout-chip">מרווח מרופד <span class="ltr">Δf<sub>pad</sub> = ${dfPad.toFixed(4)} Hz</span></span>
          <span class="readout-chip">נייקוויסט <span class="ltr">f<sub>N</sub> = ${fN} Hz (k<sub>N</sub>=${L / 2})</span></span>
        </div>
        <ul style="margin:6px 0">
          <li><strong>תדר נצפה:</strong> <span class="ltr">${fObs} Hz</span> ${f > fN ? `<span class="tag bad">עבר קיפול מ-${f} Hz!</span>` : Math.abs(f - fN) < 1e-9 ? `<span class="tag gold">בדיוק f_s=2f (סינוס → 0, קוסינוס → פיק 1)!</span>` : `<span class="tag ok">ללא קיפול</span>`}</li>
          <li><strong>ללא ריפוד (N=${N}):</strong> פיק ב-<span class="ltr">k = ${kNoPad.toFixed(2)}</span>, בן זוג מראה ב-<span class="ltr">k<sub>mirror</sub> = ${kMirrNoPad.toFixed(2)}</span>.</li>
          <li><strong>עם ריפוד (L=${L}):</strong> פיק ב-<span class="ltr">k = ${kPad.toFixed(2)}</span>, בן זוג מראה ב-<span class="ltr">k<sub>mirror</sub> = ${kMirrPad.toFixed(2)}</span> (רזולוציה אמיתית נשארה <span class="ltr">${df.toFixed(3)} Hz</span>!).</li>
          <li><strong>מחזורים בחלון:</strong> <span class="ltr">f·T = ${cycles.toFixed(3)}</span> — ${intCycles ? `<span class="tag ok">מספר שלם (פיק נקי ללא זליגה)</span>` : `<span class="tag gold">לא שלם (זליגת תדרים לבינים שכנים)</span>`}</li>
        </ul>`;
    }
    ["#vd-fs", "#vd-n", "#vd-l", "#vd-f"].forEach((s) => root.querySelector(s).addEventListener("input", runDft));
    runDft();

    // 3. GCD & Beats
    function runGcd() {
      const raw = root.querySelector("#vg-freqs").value.split(/[,;\s]+/).map(Number).filter((x) => !Number.isNaN(x) && x > 0);
      const out = root.querySelector("#vg-out");
      if (!raw.length) { out.innerHTML = "הזינו תדרים חיוביים."; return; }
      const D = 1000;
      const ints = raw.map((x) => Math.round(x * D));
      const g = ints.reduce((a, b) => gcdInt(a, b));
      const f0 = g / D, T0 = 1 / f0;
      const beatsHtml = raw.length >= 2
        ? `<div><strong>פעימות בין ${raw[0]} Hz ל-${raw[1]} Hz:</strong> נושא <span class="ltr">f<sub>c</sub>=${((raw[0] + raw[1]) / 2).toFixed(3)} Hz</span> | מעטפת <span class="ltr">f<sub>m</sub>=${(Math.abs(raw[1] - raw[0]) / 2).toFixed(3)} Hz</span> | <strong>קצב שיאי מעטפת (פעימה): <span class="ltr">2f<sub>m</sub> = ${Math.abs(raw[1] - raw[0]).toFixed(3)} Hz</span></strong></div>`
        : "";
      out.innerHTML = `
        <div><strong>תדר בסיס:</strong> <span class="ltr">f<sub>0</sub> = ${f0.toFixed(4)} Hz</span> &nbsp;|&nbsp; <strong>זמן מחזור:</strong> <span class="ltr">T<sub>0</sub> = ${T0.toFixed(4)} s</span></div>
        <div style="font-size:0.9rem;color:var(--text-dim);margin:4px 0">בדיקת הרמוניות שלמות (f<sub>i</sub> / f<sub>0</sub>): <span class="ltr">${raw.map((f) => Math.round(f / f0)).join(", ")}</span></div>
        ${beatsHtml}`;
    }
    root.querySelector("#vg-freqs").addEventListener("input", runGcd);
    runGcd();

    // 4. Anti-Aliasing
    function runAA() {
      const fc = parseFloat(root.querySelector("#vaa-fc").value);
      const B = parseFloat(root.querySelector("#vaa-b").value);
      const A = parseFloat(root.querySelector("#vaa-a").value);
      const out = root.querySelector("#vaa-out");
      if (!(fc > 0 && B > 0 && A > 0)) { out.innerHTML = "הזינו ערכים חיוביים."; return; }
      const ratio = Math.pow(2, A / B);
      const fstop = fc * ratio;
      out.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <span class="readout-chip"><span class="ltr">f<sub>stop</sub> = ${fstop.toFixed(2)} Hz</span> (${ratio.toFixed(3)}×f<sub>c</sub>)</span>
          <span class="readout-chip" style="border-color:var(--sigA)">קונסרבטיבי: <span class="ltr">f<sub>s</sub> &gt; 2f<sub>stop</sub> = ${(2 * fstop).toFixed(2)} Hz</span></span>
          <span class="readout-chip" style="border-color:var(--ok)">ללא התחזות עד f<sub>c</sub>: <span class="ltr">f<sub>s</sub> &gt; f<sub>stop</sub>+f<sub>c</sub> = ${(fstop + fc).toFixed(2)} Hz</span></span>
        </div>`;
    }
    ["#vaa-fc", "#vaa-b", "#vaa-a"].forEach((s) => root.querySelector(s).addEventListener("input", runAA));
    runAA();
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const hits = [];
    SP.workflows.forEach((w) => {
      const blob = (w.id + " " + w.title + " " + w.cues + " " + w.steps.join(" ") + " " + w.miniExample).toLowerCase();
      if (blob.includes(q)) hits.push({ kind: `אלגוריתם ${w.id}`, title: w.title, html: `<ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol><div class="sp-box check" style="margin-bottom:0">${w.sanityCheck}</div>` });
    });
    SP.caseStudies.forEach((c) => {
      const blob = (c.title + " " + c.summary + " " + c.body).toLowerCase();
      if (blob.includes(q)) hits.push({ kind: "מקרה בוחן", title: c.title, html: c.body });
    });
    SP.solvedExams.forEach((ex) => {
      ex.items.forEach((it) => {
        if ((ex.title + " " + it.q + " " + it.a).toLowerCase().includes(q)) {
          hits.push({ kind: ex.title, title: it.q, html: `<strong>פתרון:</strong> ${it.a}` });
        }
      });
    });
    SP.referenceTables.topTraps.forEach((t, i) => {
      if (t.toLowerCase().includes(q)) hits.push({ kind: "מלכודת בוחן", title: `מלכודת #${i + 1}`, html: t });
    });
    if (!hits.length) return `<div class="card"><p>לא נמצאו תוצאות עבור "<strong>${query}</strong>". נסו מילים כמו: קיפול, sinc, ריפוד, נייקוויסט, מסרק, פרסוול, Anti-Aliasing, DFT.</p></div>`;
    return `<div class="tag ok" style="margin-bottom:10px">נמצאו ${hits.length} תוצאות מיידיות עבור "${query}"</div>` +
      hits.map((h) => `<div class="card" style="margin-bottom:12px"><div class="card-header"><strong>${h.title}</strong><span class="tag blue">${h.kind}</span></div><div>${h.html}</div></div>`).join("");
  }

  SP.renderExamRoom = function renderExamRoom(root, initialTab) {
    let tab = initialTab || "flows";
    const tabs = [
      { id: "flows",     label: "אלגוריתמי פתרון (T1–T8)", badge: "8" },
      { id: "defs",      label: "הגדרות, נוסחאות ומלכודות", badge: "הכל" },
      { id: "cases",     label: "6 מקרי בוחן מעמיקים", badge: "6" },
      { id: "solved",    label: "בחנים ושאלות פתורים", badge: "מלא" },
      { id: "verifiers", label: "מחשבוני בדיקה אופליין", badge: "4" },
      { id: "pdfs",      label: "חוברות XeLaTeX PDF", badge: "PDF" }
    ];

    root.innerHTML = `
      <div class="exam-room-banner">
        <div>
          <h1>${SP.icon.shield(20)} מצב בוחן — חדר חומר פתוח (בטוח למצב טיסה)</h1>
          <p>כל ההגדרות, הנוסחאות, אלגוריתמי הפתרון, מקרי הבוחן, פתרונות העבר ומחשבוני הבדיקה — 100% מקומי ללא אינטרנט.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <a href="pdfs/05_master_exam_book.pdf" target="_blank" class="btn marker sm">${SP.icon.pdf(15)} פתח חוברת PDF מאוחדת</a>
          <a href="#home" class="btn sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.25)">חזרה למצב למידה</a>
        </div>
      </div>
      <div class="exam-room-layout">
        <aside class="exam-sidebar">
          <input type="search" id="er-search" class="exam-search" placeholder="חיפוש מהיר (קיפול, sinc, DFT, מועד ב'…)">
          <div class="side-nav" id="er-nav">
            ${tabs.map((t) => `<button type="button" class="side-btn ${t.id === tab ? "active" : ""}" data-tab="${t.id}"><span>${t.label}</span><span class="tag">${t.badge}</span></button>`).join("")}
          </div>
          <div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--border);font-size:0.82rem;color:var(--text-dim)">
            <strong>קיצורי על:</strong><br>
            • $f_s > 2f_{\\max}$ (חזק!)<br>
            • $\\Delta f = 1/T = f_s/N$<br>
            • $k_{\\mathrm{mirror}} = N - k$<br>
            • $f_{\\mathrm{stop}} = f_c\\cdot 2^{A/B}$
          </div>
        </aside>
        <section id="er-content"></section>
      </div>`;

    const content = root.querySelector("#er-content");
    const searchEl = root.querySelector("#er-search");

    function renderTab() {
      root.querySelectorAll(".side-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
      if (tab === "flows") content.innerHTML = renderFlowsHtml();
      else if (tab === "defs") content.innerHTML = renderDefsHtml();
      else if (tab === "cases") content.innerHTML = renderCasesHtml();
      else if (tab === "solved") content.innerHTML = renderSolvedHtml();
      else if (tab === "verifiers") { content.innerHTML = renderVerifiersHtml(); wireVerifiers(content); }
      else if (tab === "pdfs") content.innerHTML = renderPdfsHtml();
      SP.renderMath(content);
    }

    root.querySelectorAll(".side-btn").forEach((b) => {
      b.addEventListener("click", () => {
        searchEl.value = "";
        tab = b.dataset.tab;
        renderTab();
      });
    });

    searchEl.addEventListener("input", () => {
      const q = searchEl.value.trim();
      if (!q) return renderTab();
      content.innerHTML = renderSearchResults(q);
      SP.renderMath(content);
    });

    SP.renderMath(root.querySelector(".exam-sidebar"));
    renderTab();
  };
})();
