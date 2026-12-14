/* ==========================================================================
   Main App Shell, Router, Home Dashboard, Module Views & Free-Play Labs
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const THEME_KEY = "sp035039_theme";
  let currentRedraw = null;

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (currentRedraw) currentRedraw();
  }

  function initTheme() {
    let t = "light";
    try { t = localStorage.getItem(THEME_KEY) || "light"; } catch (e) {}
    document.documentElement.setAttribute("data-theme", t);
  }

  function renderTopbar(route) {
    const bar = document.getElementById("topbar");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const isActive = (r) => route.startsWith(r) ? "active" : "";
    bar.innerHTML = `
      <a href="#home" class="brand">
        <span class="brand-badge">SP</span>
        <span>עיבוד אותות 035039<span class="brand-sub">למידה לבוחן + חדר חומר פתוח (עד DFT)</span></span>
      </a>
      <nav class="topnav">
        <a href="#moed-b" class="nav-pill ${isActive("moed-b")}" style="${isActive("moed-b") ? "" : "border:1.5px solid var(--sigA);color:var(--sigA)"}">מועד א׳/ב׳ 2027</a>
        <a href="#home" class="nav-pill ${route === "home" ? "active" : ""}">ראשי</a>
        <a href="#practice" class="nav-pill ${isActive("practice")}">תרגול (${SP.questions.length})</a>
        <a href="#labs" class="nav-pill ${isActive("labs")}">מעבדות</a>
        <a href="#exam" class="nav-pill ${route === "exam" || route.startsWith("exam/") ? "active" : ""}">סימולציות</a>
        <a href="#exam-room" class="nav-pill exam-room-btn ${isActive("exam-room")}">${SP.icon.shield(15)} חדר בוחן</a>
      </nav>
      <div class="top-actions">
        <span class="offline-pill" title="פועל מקומית ללא אינטרנט">אופליין · מצב טיסה</span>
        <button type="button" class="icon-btn" id="theme-toggle" title="החלף ערכת צבעים">${isDark ? SP.icon.sun(17) : SP.icon.moon(17)}</button>
      </div>`;
    bar.querySelector("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      renderTopbar(route);
    });
  }

  function renderHome(root) {
    const doneL = SP.mastery.lessonsDoneCount();
    const totalL = SP.lessons.length;
    const pct = SP.mastery.overallPct();
    const nextL = SP.mastery.nextRecommendedLesson();

    root.innerHTML = `
      <!-- Clean Primary Focus: Moed A / Moed B 2027 Direct Access -->
      <section class="mb-home-spotlight">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <span class="tag ok">גרסה v2.1 · ממוקד למועד ב׳ 2027</span>
            <span class="tag blue">הטכניון · 035039 · עד כולל DFT</span>
          </div>
          <span class="tag arch">100% אופליין · מצב טיסה</span>
        </div>
        <h1 style="margin:6px 0 6px;font-size:1.65rem">הכנה נקייה ל<span class="highlight-mark">מועד ב׳ 2027</span> — מבוסס על 5 שאלות מועד א׳</h1>
        <p style="color:var(--text-dim);margin:0 0 12px;font-size:0.96rem">
          גישה ישירה לכל אחת מ-<strong>5 השאלות המדויקות של מועד א׳ 2027</strong> (עם פתרון מלא והפניות לשקפי ההרצאות) + <strong>25 וריאציות אינטראקטיביות</strong> (5 גרסאות לכל שאלה) + <strong>5 סימולציות 30 דק׳</strong> ומחולל אקראי.
        </p>

        <div class="mb-home-qgrid">
          <a href="#moed-b/q1" class="mb-home-qtile">
            <span class="qnum">שאלה 1 · טור פורייה</span>
            <strong>ספקטרום |cₖ| ופאזה</strong>
            <small>מקור + 5 וריאציות (DC, T≠1, פרסוול)</small>
          </a>
          <a href="#moed-b/q2" class="mb-home-qtile">
            <span class="qnum">שאלה 2 · התמרת פורייה</span>
            <strong>מלבן ממורכז ו-sinc</strong>
            <small>מקור + 5 וריאציות (דואליות, הזזה)</small>
          </a>
          <a href="#moed-b/q3" class="mb-home-qtile">
            <span class="qnum">שאלה 3 · חלונות</span>
            <strong>הפרדת תדרים ורזולוציה</strong>
            <small>מקור + 5 וריאציות (2/T, Hanning 4/T)</small>
          </a>
          <a href="#moed-b/q4" class="mb-home-qtile">
            <span class="qnum">שאלה 4 · DFT</span>
            <strong>בינים, ריפוד ו-2T מול 2fₛ</strong>
            <small>מקור + 5 וריאציות (ריפוד, זליגה)</small>
          </a>
          <a href="#moed-b/q5" class="mb-home-qtile">
            <span class="qnum">שאלה 5 · דגימה</span>
            <strong>קיפול (Aliasing) בזמן</strong>
            <small>מקור + 5 וריאציות (מלכודת סינוס!)</small>
          </a>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <a href="#moed-b/q1" class="btn primary">${SP.icon.play(15)} פתח מרכז מועד א׳/ב׳ 2027</a>
          <a href="#moed-b/sims" class="btn marker">${SP.icon.clock(15)} 5 סימולציות 30 דק׳ + בוחן אקראי</a>
          <a href="moed-b.html" class="btn">עמוד נקי נפרד (moed-b.html)</a>
          <a href="exam.html" class="btn">${SP.icon.shield(15)} חדר הבוחן (חומר פתוח)</a>
          <a href="pdfs/06_moed_a_2026_and_moed_b_prep.pdf" target="_blank" class="btn sm">${SP.icon.pdf(14)} PDF מועד א׳+ב׳</a>
        </div>
      </section>

      <!-- Clean Secondary Row: Quick Exam Tools & Progress -->
      <div class="grid-3" style="margin-bottom:18px">
        <div class="card">
          <div class="stat-lbl">התקדמות בתרגול</div>
          <div class="stat-num" style="margin:2px 0">${pct}% <span style="font-size:0.85rem;font-weight:600;color:var(--text-dim)">(${SP.questions.length} שאלות)</span></div>
          <div class="progress-bar"><span style="width:${pct}%"></span></div>
        </div>
        <div class="card">
          <div class="stat-lbl">חדר הבוחן (בזמן הבוחן · מצב טיסה)</div>
          <div style="font-weight:800;margin:4px 0 8px">חיפוש Ctrl+K · 8 מחשבונים · 26 פתרונות גרפיים</div>
          <a href="#exam-room" class="btn sm">פתח חדר בוחן ←</a>
        </div>
        <div class="card">
          <div class="stat-lbl">למידה עמוקה לפי הרצאות</div>
          <div style="font-weight:800;margin:4px 0 8px">${doneL}/${totalL} שיעורים · 4 מעבדות סימולציה</div>
          <a href="#lesson/${nextL.id}" class="btn sm">המשך שיעור ←</a>
        </div>
      </div>

      <!-- Tucked Away Neatly: Full Course Modules & Skill Map (Zero Clutter on Load) -->
      <details class="sp-acc" style="margin-bottom:12px">
        <summary>
          <span>חומר הקורס המלא — 5 מודולים, 10 שיעורים מודרכים ומעבדות (הרצאות 1–6)</span>
          <span class="tag">${SP.modules.length} מודולים</span>
        </summary>
        <div class="grid-auto" style="margin-top:12px">
          ${SP.modules.map((m) => {
            const mLessons = SP.lessons.filter((l) => l.module === m.id);
            const mDone = mLessons.filter((l) => SP.mastery.isLessonDone(l.id)).length;
            const mQs = SP.questions.filter((q) => q.module === m.id).length;
            return `
              <div class="card mod-card">
                <div>
                  <div class="card-header">
                    <span class="mod-num">${m.num}</span>
                    <div style="display:flex;gap:5px"><span class="tag arch">${m.arch}</span><span class="tag">${m.source}</span></div>
                  </div>
                  <h3>${m.title}</h3>
                  <p style="font-size:0.9rem;color:var(--text-dim)">${m.intro}</p>
                </div>
                <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span style="font-size:0.82rem;color:var(--text-dim)">${mDone}/${mLessons.length} שיעורים · ${mQs} שאלות</span>
                  <a href="#module/${m.id}" class="btn primary sm">פתח מודול</a>
                </div>
              </div>`;
          }).join("")}
        </div>
      </details>

      <details class="sp-acc">
        <summary>
          <span>מפת שליטה לפי מיומנויות הבוחן ואיפוס התקדמות</span>
          <span class="tag blue">${pct}% שליטה כללית</span>
        </summary>
        <div class="grid-2" style="margin-top:10px">
          ${SP.skills.map((s) => {
            const p = SP.mastery.skillPct(s.id);
            return `<div>
              <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:700">
                <span>${s.name}</span><span class="ltr">${p}%</span>
              </div>
              <div class="progress-bar"><span style="width:${p}%"></span></div>
            </div>`;
          }).join("")}
        </div>
        <div style="margin-top:12px">
          <button type="button" class="btn sm" id="reset-prog">איפוס התקדמות שמורה</button>
        </div>
      </details>`;

    root.querySelector("#reset-prog").addEventListener("click", () => {
      if (confirm("לאפס את כל ההתקדמות והציונים השמורים?")) { SP.mastery.resetAll(); renderHome(root); }
    });
    SP.renderMath(root);
  }

  function renderModule(root, modId) {
    const mod = SP.modules.find((m) => m.id === modId) || SP.modules[0];
    const mLessons = SP.lessons.filter((l) => l.module === mod.id);
    const mQuestions = SP.questions.filter((q) => q.module === mod.id);
    const mFlows = SP.workflows.filter((w) => w.module === mod.id);
    let tab = "lessons";
    let simInst = null;

    root.innerHTML = `
      <div style="margin-bottom:10px"><a href="#home" class="btn sm">${SP.icon.arrowR(15)} חזרה לדף הראשי</a></div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-header">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="mod-num">${mod.num}</span>
            <h1 style="margin:0">${mod.title}</h1>
          </div>
          <div style="display:flex;gap:6px"><span class="tag arch">${mod.arch}</span><span class="tag">${mod.source}</span></div>
        </div>
        <p style="color:var(--text-dim);margin-bottom:0">${mod.intro}</p>
      </div>
      <div class="tabs" id="mod-tabs">
        <button type="button" class="tab-btn active" data-t="lessons">שיעורים מודרכים (${mLessons.length})</button>
        <button type="button" class="tab-btn" data-t="notes">הגדרות, נוסחאות ומלכודות</button>
        <button type="button" class="tab-btn" data-t="flows">אלגוריתמי פתרון (${mFlows.length})</button>
        <button type="button" class="tab-btn" data-t="practice">תרגול (${mQuestions.length})</button>
        <button type="button" class="tab-btn" data-t="lab">מעבדה חופשית</button>
      </div>
      <div id="mod-body"></div>`;

    const body = root.querySelector("#mod-body");

    function showTab() {
      currentRedraw = null;
      root.querySelectorAll("#mod-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.t === tab));
      if (tab === "lessons") {
        body.innerHTML = `
          <div class="sp-box case"><div class="sp-box-title">התמונה בראש (אינטואיציה פיזיקלית)</div>${mod.intuition.picture}<p style="margin:0"><strong>נסו בעצמכם:</strong> ${mod.intuition.tryIt}</p></div>
          <div class="grid-2">${mLessons.map((l, i) => `
            <div class="card">
              <div class="card-header">
                <span class="tag ${SP.mastery.isLessonDone(l.id) ? "ok" : "blue"}">${SP.mastery.isLessonDone(l.id) ? "הושלם ✓" : `שיעור ${mod.num}.${i + 1}`}</span>
                <span class="tag">${l.steps.length} שלבים</span>
              </div>
              <h3>${l.title}</h3>
              <p style="font-size:0.92rem;color:var(--text-dim)">${l.tagline}</p>
              <a href="#lesson/${l.id}" class="btn primary sm">${SP.icon.play(14)} פתח שיעור מודרך</a>
            </div>`).join("")}</div>`;
      } else if (tab === "notes") {
        body.innerHTML = `
          ${mod.definitions.map((d) => `<div class="sp-box def"><div class="sp-box-title">${d.title}</div>${d.html}</div>`).join("")}
          <div class="sp-box formula"><div class="sp-box-title">נוסחאות מפתח</div><ul>${mod.formulas.map((f) => `<li><strong>${f.name}:</strong> $$${f.tex}$$</li>`).join("")}</ul></div>
          <div class="sp-box trap"><div class="sp-box-title">מלכודות בוחן במודול זה</div><ul>${mod.traps.map((t) => `<li>${t}</li>`).join("")}</ul></div>
          ${mod.worked.map((w) => `<div class="sp-box example"><div class="sp-box-title">דוגמה פתורה: ${w.title}</div><p>${w.q}</p><ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>`).join("")}`;
      } else if (tab === "flows") {
        body.innerHTML = mFlows.map((w) => `
          <div class="card" style="margin-bottom:14px">
            <div class="card-header"><h3 style="margin:0"><span class="tag arch">${w.id}</span> ${w.title}</h3><span class="tag">${w.anchors}</span></div>
            <div class="sp-box flow"><div class="sp-box-title">אלגוריתם פתרון</div><ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
            <div class="sp-box example"><div class="sp-box-title">דוגמה מהירה</div>${w.miniExample}</div>
            <div class="sp-box check"><div class="sp-box-title">בדיקת שפיות</div>${w.sanityCheck}</div>
          </div>`).join("");
      } else if (tab === "practice") {
        body.innerHTML = "";
        mQuestions.forEach((q) => SP.renderQuestionCard(body, q));
      } else if (tab === "lab") {
        body.innerHTML = `<div class="card"><div id="free-lab"></div></div>`;
        const mount = body.querySelector("#free-lab");
        simInst = SP.sims[mod.sim](mount, {});
        currentRedraw = () => simInst && simInst.redraw();
      }
      SP.renderMath(body);
    }

    root.querySelectorAll("#mod-tabs .tab-btn").forEach((b) => {
      b.addEventListener("click", () => { tab = b.dataset.t; showTab(); });
    });
    SP.renderMath(root);
    showTab();
  }

  function renderPractice(root, filterMod) {
    let mod = filterMod || "all";
    root.innerHTML = `
      <div class="card" style="margin-bottom:16px">
        <h1>${SP.icon.target(22)} בנק התרגול המלא (${SP.questions.length} שאלות בוחן ותרגול)</h1>
        <p style="color:var(--text-dim);margin-bottom:10px">כל שאלה כוללת זיהוי אוטומטי של מלכודות נפוצות, רמז ופתרון מלא צעד-אחר-שלב.</p>
        <div class="tabs" style="margin:0;border:0;padding:0" id="pr-filters">
          <button type="button" class="tab-btn ${mod === "all" ? "active" : ""}" data-m="all">הכל (${SP.questions.length})</button>
          ${SP.modules.map((m) => `<button type="button" class="tab-btn ${mod === m.id ? "active" : ""}" data-m="${m.id}">${m.num}. ${m.title.split(",")[0]}</button>`).join("")}
        </div>
      </div>
      <div id="pr-list"></div>`;

    const list = root.querySelector("#pr-list");
    function drawList() {
      root.querySelectorAll("#pr-filters .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.m === mod));
      list.innerHTML = "";
      const qs = mod === "all" ? SP.questions : SP.questions.filter((q) => q.module === mod);
      qs.forEach((q) => SP.renderQuestionCard(list, q));
    }
    root.querySelectorAll("#pr-filters .tab-btn").forEach((b) => {
      b.addEventListener("click", () => { mod = b.dataset.m; drawList(); });
    });
    drawList();
  }

  function renderLabs(root) {
    let cur = "dft";
    const labs = [
      { id: "dft",       name: "מעבדת דגימה, קיפול (Aliasing) ו-DFT" },
      { id: "windowing", name: "מעבדת חלונות (Rect/Hanning/Hamming) ו-dB" },
      { id: "fourier",   name: "מעבדת טורי פורייה, גיבס ורכבת פולסים" },
      { id: "beats",     name: "מעבדת פעימות וזליגת קיטום" }
    ];
    root.innerHTML = `
      <div class="card" style="margin-bottom:16px">
        <h1>${SP.icon.lab(22)} 4 המעבדות האינטראקטיביות (משחק חופשי)</h1>
        <div class="tabs" style="margin:8px 0 0;border:0;padding:0" id="lab-tabs">
          ${labs.map((l) => `<button type="button" class="tab-btn ${l.id === cur ? "active" : ""}" data-l="${l.id}">${l.name}</button>`).join("")}
        </div>
      </div>
      <div class="card"><div id="lab-mount"></div></div>`;

    const mount = root.querySelector("#lab-mount");
    function drawLab() {
      root.querySelectorAll("#lab-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.l === cur));
      const inst = SP.sims[cur](mount, {});
      currentRedraw = () => inst && inst.redraw();
      SP.renderMath(mount);
    }
    root.querySelectorAll("#lab-tabs .tab-btn").forEach((b) => {
      b.addEventListener("click", () => { cur = b.dataset.l; drawLab(); });
    });
    drawLab();
  }

  function route() {
    SP.stopExamTimer();
    currentRedraw = null;
    const raw = (location.hash || "#home").replace(/^#/, "");
    const parts = raw.split("/");
    const head = parts[0] || "home";
    const app = document.getElementById("app");
    app.className = head === "exam-room" || head === "lesson" ? "container wide" : "container";
    renderTopbar(raw);

    if (head === "moed-b") SP.renderMoedBHub(app, parts[1]);
    else if (head === "module" && parts[1]) renderModule(app, parts[1]);
    else if (head === "lesson" && parts[1]) {
      const l = SP.lessons.find((x) => x.id === parts[1]) || SP.lessons[0];
      const handle = SP.renderLessonView(app, l);
      currentRedraw = handle && handle.redraw;
    } else if (head === "practice") renderPractice(app, parts[1]);
    else if (head === "labs") renderLabs(app);
    else if (head === "exam" && parts[1] === "mock" && parts[2]) SP.renderMockExam(app, parts[2]);
    else if (head === "exam" && parts[1] === "run" && parts[2]) SP.renderExamRun(app, parts[2]);
    else if (head === "exam") SP.renderExamHub(app);
    else if (head === "exam-room") SP.renderExamRoom(app, parts[1]);
    else renderHome(app);

    window.scrollTo(0, 0);
  }

  window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("js-ready");
    initTheme();
    route();
    window.addEventListener("hashchange", route);
  });
})();
