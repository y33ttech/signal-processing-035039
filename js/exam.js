/* ==========================================================================
   Mock Exam Engine:
     1. 3 Unseen Full-Length Symbolic Mock Exams (#exam/mock/:id) with:
        - Wall-clock accurate timer (persisted across refresh!)
        - Delayed solutions + Manual Partial-Credit Marking Rubric
        - Direct link to open Exam Room in a new tab (same as real exam!)
     2. Quick Auto-Graded Timed Drills (#exam/run/:id)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const letters = ["א", "ב", "ג", "ד", "ה"];
  let timerId = null;

  SP.stopExamTimer = function () {
    if (timerId) { clearInterval(timerId); timerId = null; }
  };

  SP.renderExamHub = function renderExamHub(root) {
    SP.stopExamTimer();
    const hist = SP.mastery.getState().examHistory || [];
    root.innerHTML = `
      <div class="card" style="margin-bottom:18px">
        <h1>${SP.icon.clock(22)} בחנים מדמים על זמן (לפני הבוחן)</h1>
        <p style="color:var(--text-dim);margin:0">
          שני מסלולים: <strong>3 בחנים מדמים מלאים משאלות חדשות</strong> (פיתוח מלא על דף + טיימר מדויק + מחוון ניקוד חלקי עצמי) ו-<strong>תרגולי בזק אוטומטיים</strong>.
        </p>
      </div>

      <h2 style="margin-bottom:10px">3 בחנים מדמים מלאים (שאלות חדשות + מחוון ניקוד חלקי)</h2>
      <div class="grid-3" style="margin-bottom:24px">
        ${(SP.mockExams || []).map((mx) => `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:4px solid var(--sigA)">
            <div>
              <div class="card-header">
                <span class="tag arch">${mx.minutes} דקות</span>
                <span class="tag ok">${mx.totalPoints} נק'</span>
              </div>
              <h3>${mx.title}</h3>
              <p style="color:var(--text-dim);font-size:0.9rem">${mx.subtitle}</p>
            </div>
            <div style="margin-top:10px">
              <a href="#exam/mock/${mx.id}" class="btn primary sm">${SP.icon.play(14)} התחל בוחן מדמה</a>
            </div>
          </div>`).join("")}
      </div>

      <h2 style="margin-bottom:10px">תרגולי חזרה מונחים על זמן (Guided Revision Drills — מבנק התרגול)</h2>
      <div class="grid-2">
        ${SP.exams.map((ex) => `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between">
            <div>
              <div class="card-header">
                <span class="tag blue">${ex.minutes} דקות</span>
                <span class="tag">${ex.questionIds.length} שאלות</span>
              </div>
              <h3>${ex.title}</h3>
              <p style="color:var(--text-dim);font-size:0.92rem">${ex.desc}</p>
            </div>
            <div style="margin-top:10px">
              <a href="#exam/run/${ex.id}" class="btn sm">${SP.icon.play(14)} התחל תרגול אוטומטי</a>
            </div>
          </div>`).join("")}
      </div>

      ${hist.length ? `
        <div class="card" style="margin-top:20px">
          <h3>היסטוריית בחנים</h3>
          <div class="table-wrap"><table class="sp-table">
            <thead><tr><th>בוחן</th><th>ציון</th><th>נקודות</th><th>תאריך</th></tr></thead>
            <tbody>${hist.map((h) => `
              <tr><td>${h.title}</td><td><span class="tag ${h.pct >= 80 ? "ok" : h.pct >= 60 ? "gold" : "bad"}">${h.pct}%</span></td>
              <td class="ltr">${h.earned} / ${h.max}</td><td>${new Date(h.ts).toLocaleString("he-IL")}</td></tr>`).join("")}
            </tbody>
          </table></div>
        </div>` : ""}`;
    SP.renderMath(root);
  };

  /* ---- Unseen Symbolic Mock Exam Runner (Wall-Clock Timer + Delayed Solutions + Manual Rubric) ---- */
  SP.renderMockExam = function renderMockExam(root, mockId) {
    SP.stopExamTimer();
    const mx = (SP.mockExams || []).find((m) => m.id === mockId);
    if (!mx) return SP.renderExamHub(root);

    const storeKey = `sp035039_mock_${mx.id}`;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(storeKey) || "null"); } catch (e) {}
    if (!saved || saved.finished) {
      saved = { endTime: Date.now() + mx.minutes * 60000, notes: {}, finished: false };
      try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch (e) {}
    }

    function persist() { try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch (e) {} }

    function renderActive() {
      root.innerHTML = `
        <div class="card" style="position:sticky;top:calc(var(--topbar-h) + 8px);z-index:20;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <h2 style="margin:0;font-size:1.12rem">${mx.title}</h2>
            <span style="font-size:0.85rem;color:var(--text-dim)">פתרו על דף או בתיבות הטיוטה — מותר להשתמש ב-<a href="exam.html" target="_blank">חדר הבוחן בחלון נפרד</a> בדיוק כמו בבוחן האמיתי!</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="tag arch" id="mk-timer" style="font-size:1rem;padding:6px 12px"></span>
            <button type="button" class="btn primary sm" id="mk-finish">סיום וגילוי פתרונות + מחוון</button>
            <button type="button" class="btn sm" id="mk-reset">אפס טיימר</button>
          </div>
        </div>
        ${mx.questions.map((q) => `
          <div class="card q-card">
            <div class="card-header">
              <strong>שאלה ${q.num}: ${q.title}</strong>
              <div style="display:flex;gap:6px"><span class="tag arch">${q.arch}</span><span class="tag blue">${q.points} נק'</span></div>
            </div>
            <div>${q.prompt}</div>
            <textarea class="exam-search" rows="3" data-note="${q.num}" placeholder="טיוטת תשובה / שלבים עיקריים (נשמר אוטומטית במכשיר)..." style="margin-top:10px;resize:vertical">${saved.notes[q.num] || ""}</textarea>
          </div>`).join("")}`;

      root.querySelectorAll("[data-note]").forEach((ta) => {
        ta.addEventListener("input", () => { saved.notes[ta.dataset.note] = ta.value; persist(); });
      });

      const timerEl = root.querySelector("#mk-timer");
      function tick() {
        const left = Math.max(0, Math.round((saved.endTime - Date.now()) / 1000));
        timerEl.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
        if (left === 0) finishAndGrade();
      }
      tick();
      timerId = setInterval(tick, 1000);

      root.querySelector("#mk-finish").addEventListener("click", finishAndGrade);
      root.querySelector("#mk-reset").addEventListener("click", () => {
        saved = { endTime: Date.now() + mx.minutes * 60000, notes: {}, finished: false };
        persist();
        renderActive();
      });
      SP.renderMath(root);
    }

    function finishAndGrade() {
      SP.stopExamTimer();
      saved.finished = true;
      persist();
      root.innerHTML = `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header">
            <h1 style="margin:0">בדיקה עצמית ומחוון: ${mx.title}</h1>
            <span class="tag ok" id="mk-score" style="font-size:1.2rem;padding:7px 14px">0 / ${mx.totalPoints}</span>
          </div>
          <p style="color:var(--text-dim);margin:4px 0 10px">סמנו כל סעיף במחוון שפתרתם נכון כדי לחשב ציון אמין ולשמור בהיסטוריה.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn primary sm" id="mk-save">שמור ציון בהיסטוריה</button>
            <a href="#exam" class="btn sm">חזרה לכל הבחנים</a>
          </div>
        </div>
        ${mx.questions.map((q) => `
          <div class="card q-card">
            <div class="card-header"><strong>שאלה ${q.num}: ${q.title}</strong><span class="tag blue">${q.points} נק'</span></div>
            <div style="margin-bottom:8px">${q.prompt}</div>
            ${saved.notes[q.num] ? `<div class="sp-box" style="background:var(--paper)"><strong>הטיוטה שלך:</strong><pre style="white-space:pre-wrap;margin:4px 0 0;font-family:inherit">${saved.notes[q.num]}</pre></div>` : ""}
            <div class="sp-box example"><div class="sp-box-title">פתרון מלא צעד-אחר-שלב</div>${q.solution}</div>
            <div class="sp-box check">
              <div class="sp-box-title">מחוון ניקוד חלקי (סמנו מה הצלחתם)</div>
              ${q.rubric.map((r, ri) => `
                <label style="display:flex;align-items:center;gap:8px;margin:5px 0;cursor:pointer">
                  <input type="checkbox" class="mk-chk" data-pts="${r.pts}" id="r-${q.num}-${ri}">
                  <span class="tag ok">${r.pts} נק'</span>
                  <span>${r.label}</span>
                </label>`).join("")}
            </div>
          </div>`).join("")}`;

      function recalc() {
        let sum = 0;
        root.querySelectorAll(".mk-chk:checked").forEach((c) => { sum += parseInt(c.dataset.pts, 10); });
        root.querySelector("#mk-score").textContent = `${sum} / ${mx.totalPoints} (${Math.round((sum / mx.totalPoints) * 100)}%)`;
        return sum;
      }
      root.querySelectorAll(".mk-chk").forEach((c) => c.addEventListener("change", recalc));
      root.querySelector("#mk-save").addEventListener("click", () => {
        const earned = recalc();
        SP.mastery.saveExamRun({ title: mx.title, earned, max: mx.totalPoints, pct: Math.round((earned / mx.totalPoints) * 100), ts: Date.now() });
        location.hash = "#exam";
      });
      SP.renderMath(root);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    renderActive();
  };

  /* ---- Quick Auto-Graded Drill Runner (Wall-Clock Accurate Timer) ---- */
  SP.renderExamRun = function renderExamRun(root, examIdOrObj, opts) {
    SP.stopExamTimer();
    const options = opts || {};
    const ex = typeof examIdOrObj === "string"
      ? SP.exams.find((e) => e.id === examIdOrObj)
      : examIdOrObj;
    if (!ex) return SP.renderExamHub(root);
    const qs = ex.questionIds.map((id) => SP.questions.find((q) => q.id === id)).filter(Boolean);
    const answers = {};
    const endTime = Date.now() + ex.minutes * 60000;

    root.innerHTML = `
      <div class="card" style="position:sticky;top:calc(var(--topbar-h) + 8px);z-index:20;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div>
          <h2 style="margin:0;font-size:1.15rem">${ex.title}</h2>
          <span style="font-size:0.86rem;color:var(--text-dim)">${qs.length} שאלות · ${ex.minutes} דקות — בדיוק כמו בבוחן האמיתי</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="tag arch" id="ex-timer" style="font-size:1rem;padding:6px 12px"></span>
          <button type="button" class="btn primary" id="ex-submit">הגשה ובדיקה</button>
          ${options.onCancel
            ? `<button type="button" class="btn sm" id="ex-cancel">חזרה</button>`
            : `<a href="#exam" class="btn sm">ביטול</a>`}
        </div>
      </div>
      <div id="ex-questions"></div>`;

    if (options.onCancel) {
      root.querySelector("#ex-cancel").addEventListener("click", () => {
        SP.stopExamTimer();
        options.onCancel();
      });
    }

    const timerEl = root.querySelector("#ex-timer");
    function tick() {
      const secsLeft = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      timerEl.textContent = `${String(Math.floor(secsLeft / 60)).padStart(2, "0")}:${String(secsLeft % 60).padStart(2, "0")}`;
      if (secsLeft === 0) submitExam();
    }
    tick();
    timerId = setInterval(tick, 1000);

    const qWrap = root.querySelector("#ex-questions");
    qs.forEach((q, idx) => {
      const box = document.createElement("div");
      box.className = "card q-card";
      let inputHtml = "";
      if (q.type === "mcq" || q.type === "multi-select") {
        inputHtml = `<div class="q-options">${q.options.map((o, i) => `
          <button type="button" class="q-opt" data-q="${q.id}" data-i="${i}">
            <span class="q-letter">${letters[i]}</span><span>${o}</span>
          </button>`).join("")}</div>`;
      } else if (q.type === "numeric") {
        inputHtml = `<div class="num-input-row">
          <input type="text" class="num-input" data-qnum="${q.id}" placeholder="תשובה מספרית / שבר">
          ${q.unit ? `<span class="tag ltr">${q.unit}</span>` : ""}
        </div>`;
      } else if (q.type === "multi") {
        answers[q.id] = q.parts.map(() => "");
        inputHtml = q.parts.map((p, pi) => `
          <div class="sp-box" style="background:var(--paper)">
            <div><strong>${p.prompt}</strong></div>
            <div class="num-input-row">
              <input type="text" class="num-input" data-qpart="${q.id}" data-pi="${pi}" placeholder="תשובה">
              ${p.unit ? `<span class="tag ltr">${p.unit}</span>` : ""}
            </div>
          </div>`).join("");
      }
      box.innerHTML = `
        <div class="card-header">
          <strong>שאלה ${idx + 1} מתוך ${qs.length}</strong>
          <span class="tag arch">${q.arch || ""}</span>
        </div>
        <div style="margin-bottom:8px">${q.prompt}</div>
        ${q.figure ? `<div class="q-fig-mount" style="margin:8px 0"></div>` : ""}
        ${inputHtml}`;
      qWrap.appendChild(box);
      if (q.figure && SP.plot) SP.plot.mountFigure(box.querySelector(".q-fig-mount"), q.figure);
    });

    qWrap.querySelectorAll(".q-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.q, i = parseInt(b.dataset.i, 10);
        const q = qs.find((x) => x.id === qid);
        if (q.type === "mcq") {
          answers[qid] = i;
          qWrap.querySelectorAll(`.q-opt[data-q="${qid}"]`).forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
        } else {
          const set = new Set(answers[qid] || []);
          if (set.has(i)) { set.delete(i); b.classList.remove("selected"); }
          else { set.add(i); b.classList.add("selected"); }
          answers[qid] = Array.from(set);
        }
      });
    });
    qWrap.querySelectorAll("[data-qnum]").forEach((inp) => {
      inp.addEventListener("input", () => { answers[inp.dataset.qnum] = inp.value; });
    });
    qWrap.querySelectorAll("[data-qpart]").forEach((inp) => {
      inp.addEventListener("input", () => { answers[inp.dataset.qpart][parseInt(inp.dataset.pi, 10)] = inp.value; });
    });

    function submitExam() {
      SP.stopExamTimer();
      const report = SP.examCore.gradeExam(ex, answers);
      if (SP.mastery) {
        SP.mastery.saveExamRun({ title: ex.title, pct: report.pct, earned: report.earned, max: report.max, ts: report.ts });
        report.details.forEach((d) => SP.mastery.recordAnswer(d.q, d.ok, false, false));
      }

      root.innerHTML = `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header">
            <h1 style="margin:0">תוצאות: ${report.title}</h1>
            <span class="tag ${report.pct >= 80 ? "ok" : report.pct >= 60 ? "gold" : "bad"}" style="font-size:1.25rem;padding:8px 16px">${report.pct}% (${report.earned}/${report.max})</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            ${options.onRetry
              ? `<button type="button" class="btn primary sm" id="ex-retry">${options.retryLabel || "בוחן חדש / נסה שוב"}</button>`
              : `<a href="#exam/run/${ex.id}" class="btn primary sm">נסה שוב</a>`}
            ${options.onCancel
              ? `<button type="button" class="btn sm" id="ex-back">${options.backLabel || "חזרה לסימולציות"}</button>`
              : `<a href="#exam" class="btn sm">חזרה לכל הבחנים</a>`}
            <a href="exam.html" target="_blank" class="btn marker sm">חדר בוחן (חומר פתוח)</a>
          </div>
        </div>
        ${report.details.map((d, idx) => `
          <div class="card q-card">
            <div class="card-header">
              <strong>שאלה ${idx + 1} (${d.q.id})</strong>
              <span class="tag ${d.ok ? "ok" : "bad"}">${d.ok ? "נכון ✓" : `שגוי (${d.earned}/${d.max})`}</span>
            </div>
            <div>${d.q.prompt}</div>
            ${d.q.figure ? `<div class="q-fig-res" data-idx="${idx}" style="margin:8px 0"></div>` : ""}
            <div class="sp-box ${d.ok ? "check" : "example"}">
              <div class="sp-box-title">פתרון מלא</div>
              <ol>${d.q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
          </div>`).join("")}`;
      if (SP.plot) {
        root.querySelectorAll(".q-fig-res").forEach((el) => {
          const d = report.details[parseInt(el.dataset.idx, 10)];
          if (d && d.q && d.q.figure) SP.plot.mountFigure(el, d.q.figure);
        });
      }
      if (options.onRetry) root.querySelector("#ex-retry").addEventListener("click", options.onRetry);
      if (options.onCancel) root.querySelector("#ex-back").addEventListener("click", options.onCancel);
      SP.renderMath(root);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    root.querySelector("#ex-submit").addEventListener("click", submitExam);
    SP.renderMath(root);
  };
})();
