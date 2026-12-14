/* ==========================================================================
   Clean, Zero-Clutter Moed A / Moed B 2027 Hub (SP.renderMoedBHub)
   - Organized strictly around the 5 exact question archetypes from
     Bohan_1 Moed A 2027.pdf (Q1..Q5) + 25 interactive visual variations
     (5 per question) + 5 ready-made 30-min simulations + Random 5-Q generator.
   - Works both standalone (moed-b.html) and inside index.html (#moed-b).
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const BUCKETS = [
    {
      id: "q1",
      num: 1,
      short: "שאלה 1 · טור פורייה |cₖ|",
      badge: "SP_Class2 · שקפים 19–30",
      subtitle: "קריאת ספקטרום הגודל |cₖ|, אובדן פאזה, קו DC, מחזור T≠1 ופרסוול",
      officialId: "moed-a-2026-q1",
      predId: "moed-b-2026-pred-q1",
      variationIds: ["moedb26-01", "moedb26-02", "moedb26-11", "moedb26-12", "moedb26-13"],
      variationTags: [
        "וריאציה 1: קו DC ב-k=0 + שינוי T=2s",
        "וריאציה 2: חישוב הספק ממוצע (פרסוול)",
        "וריאציה 3: מחזור קצר T=0.5s (מלכודת f=k/T)",
        "וריאציה 4: קריאת ספקטרום פאזה ∠cₖ (sin מול cos)",
        "וריאציה 5: גל ריבועי + מסנן LPF (הרמוניה ראשונה)"
      ]
    },
    {
      id: "q2",
      num: 2,
      short: "שאלה 2 · מלבן ו-sinc",
      badge: "SP_Class3 · שקפים 7–20",
      subtitle: "התמרת מלבן X(f)=AB·sinc(fB), דואליות רוחב–תדר, הזזה בזמן ואקספוננט",
      officialId: "moed-a-2026-q2",
      predId: "moed-b-2026-pred-q2",
      variationIds: ["moedb26-03", "moedb26-04", "moedb26-14", "moedb26-15", "moedb26-16"],
      variationTags: [
        "וריאציה 1: מלבן צר B=0.5s וקיצור רוחב פי 2",
        "וריאציה 2: הזזת מלבן בזמן (שינוי פאזה, גודל זהה!)",
        "וריאציה 3: שטח קבוע AB=const (הרחבת B + הורדת A)",
        "וריאציה 4: מלבן רחב B=4s (אפס ראשון ב-0.25Hz)",
        "וריאציה 5: דואליות באקספוננט דו-צדדי e^{-λ|t|}"
      ]
    },
    {
      id: "q3",
      num: 3,
      short: "שאלה 3 · רזולוציה וחלונות",
      badge: "SP_Class4 · שקפים 17–27",
      subtitle: "קריטריון הפרדת שני תדרים (2/T במלבני, 4/T ב-Hanning/Hamming) ורכיב חלש",
      officialId: "moed-a-2026-q3",
      predId: "moed-b-2026-pred-q3",
      variationIds: ["moedb26-05", "moedb26-06", "moedb26-17", "moedb26-18", "moedb26-19"],
      variationTags: [
        "וריאציה 1: הפרדת Δf=1Hz (מלכודת T=1s מול T>2s)",
        "וריאציה 2: חלון Hanning — רוחב 4/T (דורש T>8s!)",
        "וריאציה 3: בדיוק על הגבול T=4s (אונות נוגעות!)",
        "וריאציה 4: רכיב חלש -25dB (בליעה ב-Rect → Hanning)",
        "וריאציה 5: שני תדרים מרווחים Δf=2Hz ב-T=1s (נפרדים!)"
      ]
    },
    {
      id: "q4",
      num: 4,
      short: "שאלה 4 · DFT וריפוד",
      badge: "SP_Class6 · שקפים 8–30",
      subtitle: "בינים k ו-N-k, ריפוד באפסים מול הכפלת T או f_s, זליגה ונירמול",
      officialId: "moed-a-2026-q4",
      predId: "moed-b-2026-pred-q4",
      variationIds: ["moedb26-07", "moedb26-08", "moedb26-20", "moedb26-21", "moedb26-22"],
      variationTags: [
        "וריאציה 1: N=100, k=10,90 וריפוד פי 5 (L=500)",
        "וריאציה 2: הכפלת f_s ל-200Hz ב-T קבוע (אין שיפור רזולוציה!)",
        "וריאציה 3: הכפלת משך ההקלטה T→2T (הדרך היחידה לשפר הפרדה!)",
        "וריאציה 4: תדר 5.5Hz (לא שלם → זליגה שריפוד לא מעלים!)",
        "וריאציה 5: DFT סטנדרטי (גובה NA/2) מול מנורמל (A/2)"
      ]
    },
    {
      id: "q5",
      num: 5,
      short: "שאלה 5 · דגימה וקיפול",
      badge: "SP_Class5 · שקפים 16–22",
      subtitle: "התחזות (Aliasing) על ציר הזמן, |m·f_s ± f₀|, מלכודת הסינוס ונייקוויסט",
      officialId: "moed-a-2026-q5",
      predId: "moed-b-2026-pred-q5",
      variationIds: ["moedb26-09", "moedb26-10", "moedb26-23", "moedb26-24", "moedb26-25"],
      variationTags: [
        "וריאציה 1: f_s=80Hz, קוסינוס 20Hz — איזה תדר לא מתאים?",
        "וריאציה 2: מלכודת הסינוס! sin(70Hz) הופך סימן ולא מתאים",
        "וריאציה 3: שאלה הפוכה — איזה תדר כן מתאים לדגימות?",
        "וריאציה 4: מקרה קצה נייקוויסט f=f_s/2 (קוסינוס (-1)^n מול סינוס 0)",
        "וריאציה 5: f_s=120Hz, קוסינוס 30Hz (קבוצת |120m ± 30|)"
      ]
    }
  ];

  const SIM_IDS = [
    "moed-b-2026-sim-1",
    "moed-b-2026-sim-2",
    "moed-b-2026-sim-3",
    "moed-b-2026-sim-4",
    "moed-b-2026-sim-5"
  ];

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function renderOfficialCard(sol, pred) {
    if (!sol) return "";
    return `
      <section class="mb-official-card">
        <div class="mb-official-head">
          <div>
            <span class="tag blue">השאלה המקורית · מועד א׳ 2027</span>
            <span class="src-badge">${sol.source || ""}</span>
          </div>
          <span class="tag ok">מתוך Bohan_1 Moed A 2027.pdf</span>
        </div>
        <h2 style="margin:8px 0 10px;font-size:1.18rem">${sol.title}</h2>
        <div class="mb-official-q">${sol.question}</div>
        ${sol.figure ? `<div class="mb-official-fig" data-sol-fig="${sol.id}"></div>` : ""}

        <details class="sp-acc" open style="margin-top:12px">
          <summary><span>תשובה רשמית והסבר מהיר</span><span class="tag ok">מפתח מועד א׳</span></summary>
          <div class="sp-box check" style="margin:6px 0">${sol.quickAnswer}</div>
          <details class="sp-acc" style="margin-top:8px">
            <summary><span>פתרון מלא, נוסחאות משקפי ההרצאה ואיך משנים למועד ב׳</span><span class="tag arch">פיתוח מלא</span></summary>
            ${sol.strategy ? `<div class="sp-box def"><div class="sp-box-title">נוסחאות והפניות לשקפי ההרצאה</div>${sol.strategy}</div>` : ""}
            ${sol.derivation ? `<div class="sp-box example"><div class="sp-box-title">ניתוח מלא ופסילת מסיחים + שינויים צפויים למועד ב׳</div>${sol.derivation}</div>` : ""}
            ${sol.mistakes ? `<div class="sp-box trap"><div class="sp-box-title">מלכודות נפוצות</div>${sol.mistakes}</div>` : ""}
          </details>
        </details>

        ${pred ? `
          <details class="sp-acc" style="margin-top:8px">
            <summary><span>דוגמה פתורה בסגנון מועד ב׳: ${pred.title.replace(/^תחזית מועד ב' — /, "")}</span><span class="tag gold">דוגמה מודגמת</span></summary>
            <div style="margin-bottom:8px">${pred.question}</div>
            ${pred.figure ? `<div class="mb-pred-fig" data-pred-fig="${pred.id}"></div>` : ""}
            <div class="sp-box check" style="margin-top:8px">${pred.quickAnswer}</div>
            ${pred.derivation ? `<div class="sp-box example"><div class="sp-box-title">פיתוח</div>${pred.derivation}</div>` : ""}
          </details>` : ""}
      </section>`;
  }

  SP.renderMoedBHub = function renderMoedBHub(root, initialTab) {
    if (SP.stopExamTimer) SP.stopExamTimer();
    let activeTab = BUCKETS.some((b) => b.id === initialTab) || initialTab === "sims" ? initialTab : "q1";

    root.innerHTML = `
      <div class="mb-hub-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="tag ok">ממוקד 100% למועד ב׳ 2027</span>
            <span class="tag blue">5 שאלות מועד א׳ + 25 וריאציות + 5 סימולציות</span>
          </div>
          <h1 style="margin:0 0 4px;font-size:1.45rem">מרכז מועד א׳ / ב׳ 2027 — תרגול נקי וממוקד</h1>
          <p style="margin:0;color:var(--text-dim);font-size:0.94rem">
            בחרו שאלה ממועד א׳ (1–5) כדי לראות את השאלה המקורית, הפתרון עם שקפי ההרצאה ו-<strong>5 גרסאות דומות לתרגול</strong> — או הריצו סימולציית 30 דקות.
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn marker sm" id="mb-quick-rand">${SP.icon.play(14)} בוחן אקראי (5 שאלות · 30 דק׳)</button>
          <a href="pdfs/06_moed_a_2026_and_moed_b_prep.pdf" target="_blank" class="btn sm">${SP.icon.pdf(14)} PDF מועד א׳+ב׳</a>
          <a href="exam.html" target="_blank" class="btn sm">${SP.icon.shield(14)} חדר בוחן</a>
        </div>
      </div>

      <nav class="mb-tab-strip" id="mb-tabs" aria-label="שאלות מועד א׳ 2027">
        ${BUCKETS.map((b) => `
          <button type="button" class="mb-tab-btn" data-tab="${b.id}">
            <span class="mb-tab-num">${b.num}</span>
            <span class="mb-tab-text">
              <strong>${b.short.replace(/^שאלה \d+ · /, "")}</strong>
              <small>מקור + 5 וריאציות</small>
            </span>
          </button>`).join("")}
        <button type="button" class="mb-tab-btn mb-tab-sims" data-tab="sims">
          <span class="mb-tab-num">⏱</span>
          <span class="mb-tab-text">
            <strong>סימולציות 30 דק׳</strong>
            <small>5 בחנים + אקראי</small>
          </span>
        </button>
      </nav>

      <div id="mb-stage"></div>`;

    const stage = root.querySelector("#mb-stage");

    function launchRandomSim() {
      const ids = BUCKETS.map((b) => pickRandom(b.variationIds));
      const randExam = {
        id: "moed-b-random-" + Date.now(),
        title: "סימולציית מועד ב׳ 2027 אקראית (שאלה 1 מכל סוג · 30 דק׳)",
        minutes: 30,
        questionIds: ids
      };
      activeTab = "sims";
      syncTabButtons();
      SP.renderExamRun(stage, randExam, {
        onCancel: () => { activeTab = "sims"; renderStage(); },
        onRetry: () => launchRandomSim(),
        retryLabel: "הגרל בוחן אקראי חדש (5 שאלות)",
        backLabel: "חזרה לרשימת הסימולציות"
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function launchFixedSim(simId) {
      activeTab = "sims";
      syncTabButtons();
      SP.renderExamRun(stage, simId, {
        onCancel: () => { activeTab = "sims"; renderStage(); },
        onRetry: () => launchFixedSim(simId),
        retryLabel: "נסה סימולציה זו שוב",
        backLabel: "חזרה לרשימת הסימולציות"
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function syncTabButtons() {
      root.querySelectorAll("#mb-tabs .mb-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tab === activeTab);
      });
    }

    function renderStage() {
      if (SP.stopExamTimer) SP.stopExamTimer();
      syncTabButtons();

      if (activeTab === "sims") {
        const sims = SIM_IDS.map((id) => (SP.exams || []).find((e) => e.id === id)).filter(Boolean);
        stage.innerHTML = `
          <div class="card" style="border:2px solid var(--sigA);background:var(--blue-bg);margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
            <div style="max-width:600px">
              <span class="tag ok" style="margin-bottom:4px">3,125 צירופים אפשריים</span>
              <h2 style="margin:2px 0 4px">מחולל סימולציה אקראית למועד ב׳ (30 דקות · 5 שאלות)</h2>
              <p style="margin:0;color:var(--text-dim);font-size:0.93rem">מגריל אוטומטית שאלה אחת מכל אחד מ-5 הסוגים של מועד א׳ 2027 (טור פורייה, מלבן sinc, רזולוציה, DFT ודגימה) עם טיימר 30 דקות, גרפים ובדיקה מיידית.</p>
            </div>
            <button type="button" class="btn primary" id="mb-run-rand">${SP.icon.play(15)} התחל בוחן אקראי עכשיו</button>
          </div>

          <h2 style="margin:0 0 12px;font-size:1.15rem">5 סימולציות מוכנות (מכסות את כל 25 הווריאציות ללא חפיפה)</h2>
          <div class="grid-2">
            ${sims.map((s, idx) => `
              <div class="card" style="display:flex;flex-direction:column;justify-content:space-between">
                <div>
                  <div class="card-header">
                    <span class="tag blue">נוסח ${idx + 1} מתוך 5</span>
                    <span class="tag arch">${s.minutes} דקות · ${s.questionIds.length} שאלות</span>
                  </div>
                  <h3 style="margin:4px 0 6px">${s.title.replace(/^סימולציית מועד ב' 2027 — /, "")}</h3>
                  <p style="margin:0;color:var(--text-dim);font-size:0.9rem">${s.desc}</p>
                </div>
                <div style="margin-top:12px">
                  <button type="button" class="btn primary sm mb-start-sim" data-sim="${s.id}">${SP.icon.play(14)} התחל סימולציה</button>
                </div>
              </div>`).join("")}
          </div>`;

        stage.querySelector("#mb-run-rand").addEventListener("click", launchRandomSim);
        stage.querySelectorAll(".mb-start-sim").forEach((btn) => {
          btn.addEventListener("click", () => launchFixedSim(btn.dataset.sim));
        });
        SP.renderMath(stage);
        return;
      }

      const bucket = BUCKETS.find((b) => b.id === activeTab) || BUCKETS[0];
      const sol = (SP.graphicalSolutions || []).find((s) => s.id === bucket.officialId);
      const pred = (SP.graphicalSolutions || []).find((s) => s.id === bucket.predId);
      const vars = bucket.variationIds
        .map((id, i) => ({ q: (SP.questions || []).find((x) => x.id === id), label: bucket.variationTags[i] }))
        .filter((x) => x.q);

      stage.innerHTML = `
        <div class="mb-bucket-bar">
          <div>
            <strong style="font-size:1.05rem">${bucket.short}</strong>
            <span style="color:var(--text-dim);font-size:0.9rem;margin-right:8px">— ${bucket.subtitle}</span>
          </div>
          <span class="tag arch">${bucket.badge}</span>
        </div>

        ${renderOfficialCard(sol, pred)}

        <div class="mb-var-header">
          <h2 style="margin:0;font-size:1.18rem">5 וריאציות אינטראקטיביות למועד ב׳ — שאלה ${bucket.num}</h2>
          <span class="tag blue">ענו ובדקו מיד · כולל גרף, רמז ופתרון</span>
        </div>
        <div id="mb-var-list"></div>

        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:18px;flex-wrap:wrap">
          ${bucket.num > 1
            ? `<button type="button" class="btn sm mb-jump" data-jump="q${bucket.num - 1}">← לשאלה ${bucket.num - 1}</button>`
            : `<span></span>`}
          ${bucket.num < 5
            ? `<button type="button" class="btn primary sm mb-jump" data-jump="q${bucket.num + 1}">המשך לשאלה ${bucket.num + 1} →</button>`
            : `<button type="button" class="btn marker sm mb-jump" data-jump="sims">סיימתם את 5 השאלות! לסימולציות 30 דק׳ →</button>`}
        </div>`;

      // Mount official & predicted SVG figures
      if (sol && sol.figure && SP.plot) {
        const figEl = stage.querySelector(`[data-sol-fig="${sol.id}"]`);
        if (figEl) SP.plot.mountFigure(figEl, sol.figure);
      }
      if (pred && pred.figure && SP.plot) {
        const pEl = stage.querySelector(`[data-pred-fig="${pred.id}"]`);
        if (pEl) SP.plot.mountFigure(pEl, pred.figure);
      }

      // Mount all 5 interactive variation cards
      const varList = stage.querySelector("#mb-var-list");
      vars.forEach(({ q, label }) => {
        const wrap = document.createElement("div");
        wrap.className = "mb-var-wrap";
        const tag = document.createElement("div");
        tag.className = "mb-var-ribbon";
        tag.textContent = label;
        wrap.appendChild(tag);
        SP.renderQuestionCard(wrap, q);
        varList.appendChild(wrap);
      });

      stage.querySelectorAll(".mb-jump").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.jump;
          renderStage();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      SP.renderMath(stage);
    }

    root.querySelector("#mb-quick-rand").addEventListener("click", launchRandomSim);
    root.querySelectorAll("#mb-tabs .mb-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderStage();
      });
    });

    renderStage();
  };
})();
