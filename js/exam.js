/* ==========================================================================
   Pre-Exam Timed Quiz Simulator UI (#exam, #exam/run/:id)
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
        <h1>${SP.icon.clock(22)} סימולציית בוחן אמצע על זמן (לפני הבוחן)</h1>
        <p style="color:var(--text-dim);margin:0">בחרו בוחן אמיתי משנה שעברה או סימולציית 2026 מלאה כולל DFT. קבלו ציון מיידי, ניתוח לפי מיומנויות ופתרון מלא לכל שאלה.</p>
      </div>
      <div class="grid-2">
        ${SP.exams.map((ex) => `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between">
            <div>
              <div class="card-header">
                <span class="tag blue">${ex.minutes} דקות</span>
                <span class="tag">${ex.questionIds.length} שאלות</span>
              </div>
              <h3>${ex.title}</h3>
              <p style="color:var(--text-dim);font-size:0.94rem">${ex.desc}</p>
            </div>
            <div style="margin-top:10px">
              <a href="#exam/run/${ex.id}" class="btn primary">${SP.icon.play(15)} התחל סימולציה</a>
            </div>
          </div>`).join("")}
      </div>
      ${hist.length ? `
        <div class="card" style="margin-top:20px">
          <h3>היסטוריית סימולציות</h3>
          <div class="table-wrap"><table class="sp-table">
            <thead><tr><th>בוחן</th><th>ציון</th><th>נקודות</th><th>זמן</th></tr></thead>
            <tbody>${hist.map((h) => `
              <tr><td>${h.title}</td><td><span class="tag ${h.pct >= 80 ? "ok" : h.pct >= 60 ? "gold" : "bad"}">${h.pct}%</span></td>
              <td class="ltr">${h.earned} / ${h.max}</td><td>${new Date(h.ts).toLocaleString("he-IL")}</td></tr>`).join("")}
            </tbody>
          </table></div>
        </div>` : ""}`;
    SP.renderMath(root);
  };

  SP.renderExamRun = function renderExamRun(root, examId) {
    SP.stopExamTimer();
    const ex = SP.exams.find((e) => e.id === examId);
    if (!ex) return SP.renderExamHub(root);
    const qs = ex.questionIds.map((id) => SP.questions.find((q) => q.id === id)).filter(Boolean);
    const answers = {};
    let secsLeft = ex.minutes * 60;

    root.innerHTML = `
      <div class="card" style="position:sticky;top:calc(var(--topbar-h) + 8px);z-index:20;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div>
          <h2 style="margin:0;font-size:1.15rem">${ex.title}</h2>
          <span style="font-size:0.86rem;color:var(--text-dim)">${qs.length} שאלות — אפשר להיעזר בחדר הבוחן בחלון נפרד</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="tag arch" id="ex-timer" style="font-size:1rem;padding:6px 12px"></span>
          <button type="button" class="btn primary" id="ex-submit">הגשה ובדיקה</button>
          <a href="#exam" class="btn sm">ביטול</a>
        </div>
      </div>
      <div id="ex-questions"></div>`;

    const timerEl = root.querySelector("#ex-timer");
    const fmtTime = () => `${String(Math.floor(secsLeft / 60)).padStart(2, "0")}:${String(secsLeft % 60).padStart(2, "0")}`;
    timerEl.textContent = fmtTime();
    timerId = setInterval(() => {
      secsLeft = Math.max(0, secsLeft - 1);
      timerEl.textContent = fmtTime();
      if (secsLeft === 0) submitExam();
    }, 1000);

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
        ${inputHtml}`;
      qWrap.appendChild(box);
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
      SP.mastery.saveExamRun({ title: ex.title, pct: report.pct, earned: report.earned, max: report.max, ts: report.ts });
      report.details.forEach((d) => SP.mastery.recordAnswer(d.q, d.ok, false, false));

      root.innerHTML = `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header">
            <h1 style="margin:0">תוצאות: ${report.title}</h1>
            <span class="tag ${report.pct >= 80 ? "ok" : report.pct >= 60 ? "gold" : "bad"}" style="font-size:1.25rem;padding:8px 16px">${report.pct}% (${report.earned}/${report.max})</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <a href="#exam/run/${ex.id}" class="btn primary sm">נסה שוב</a>
            <a href="#exam" class="btn sm">חזרה לכל הבחנים</a>
            <a href="#exam-room" class="btn marker sm">פתח חדר בוחן (חומר פתוח)</a>
          </div>
        </div>
        ${report.details.map((d, idx) => `
          <div class="card q-card">
            <div class="card-header">
              <strong>שאלה ${idx + 1} (${d.q.id})</strong>
              <span class="tag ${d.ok ? "ok" : "bad"}">${d.ok ? "נכון" : `ציון חלקי: ${d.earned}/${d.max}`}</span>
            </div>
            <div>${d.q.prompt}</div>
            <div class="sp-box ${d.ok ? "check" : "example"}">
              <div class="sp-box-title">פתרון מלא</div>
              <ol>${d.q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
          </div>`).join("")}`;
      SP.renderMath(root);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    root.querySelector("#ex-submit").addEventListener("click", submitExam);
    SP.renderMath(root);
  };
})();
