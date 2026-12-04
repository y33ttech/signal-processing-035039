/* ==========================================================================
   Split-Screen Guided Lesson Workspace (predict -> sim -> text -> challenge -> question)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const letters = ["א", "ב", "ג", "ד"];

  SP.renderLessonView = function renderLessonView(root, lesson) {
    const mod = SP.modules.find((m) => m.id === lesson.module);
    let stepIdx = 0;
    const completedSteps = new Set();
    let activeSim = null;

    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <div>
          <a href="#module/${mod.id}" class="btn sm">${SP.icon.arrowR(15)} חזרה למודול ${mod.num}: ${mod.title}</a>
        </div>
        <div class="tag blue">שיעור מודרך — ${lesson.steps.length} שלבים</div>
      </div>
      <div class="card" style="margin-bottom:16px">
        <h1>${lesson.title}</h1>
        <p style="color:var(--text-dim);margin-bottom:8px">${lesson.tagline}</p>
        <div class="sp-box formula" style="margin:0"><div class="sp-box-title">הבעיה של השיעור</div>${lesson.hook}</div>
      </div>
      <div class="lesson-shell">
        <div class="card" id="lesson-col">
          <div class="lesson-stepper" id="lesson-stepper"></div>
          <div id="lesson-step-body"></div>
          <div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
            <button type="button" class="btn sm" id="btn-prev">${SP.icon.arrowR(15)} שלב קודם</button>
            <button type="button" class="btn primary sm" id="btn-next">שלב הבא ${SP.icon.arrowL(15)}</button>
          </div>
        </div>
        <div class="sim-stage">
          <div class="card-header" style="margin-bottom:8px">
            <h3 style="margin:0">${SP.icon.lab(17)} מעבדה אינטראקטיבית</h3>
            <span class="tag">שיחקו במחוון תוך כדי השיעור</span>
          </div>
          <div id="lesson-sim-mount"></div>
        </div>
      </div>`;

    const stepperEl = root.querySelector("#lesson-stepper");
    const bodyEl = root.querySelector("#lesson-step-body");
    const simMount = root.querySelector("#lesson-sim-mount");
    const btnPrev = root.querySelector("#btn-prev");
    const btnNext = root.querySelector("#btn-next");

    function mountSimForStep(s) {
      const simType = s.sim || mod.sim || "dft";
      const fn = SP.sims[simType];
      if (!fn) return;
      activeSim = fn(simMount, {
        init: s.init || {},
        lock: s.lock || [],
        onChange: (st) => {
          if (s.type === "challenge" && s.check && s.check(st)) {
            completedSteps.add(stepIdx);
            const banner = bodyEl.querySelector("#chal-status");
            if (banner) {
              banner.className = "feedback-box ok";
              banner.innerHTML = "<strong>בול! פתרתם את האתגר בסימולציה!</strong> המשיכו לשלב הבא.";
            }
            renderStepper();
          }
        }
      });
      SP.renderMath(simMount);
    }

    function renderStepper() {
      stepperEl.innerHTML = lesson.steps.map((_, i) =>
        `<button type="button" class="step-dot ${i === stepIdx ? "current" : completedSteps.has(i) ? "done" : ""}" data-s="${i}" title="שלב ${i + 1}"></button>`
      ).join("");
      stepperEl.querySelectorAll(".step-dot").forEach((d) => {
        d.addEventListener("click", () => { stepIdx = parseInt(d.dataset.s, 10); renderStep(); });
      });
    }

    function renderStep() {
      const s = lesson.steps[stepIdx];
      renderStepper();
      btnPrev.disabled = stepIdx === 0;
      const isLast = stepIdx === lesson.steps.length - 1;
      btnNext.innerHTML = isLast ? `${SP.icon.check(15)} סיום השיעור` : `שלב הבא ${SP.icon.arrowL(15)}`;

      bodyEl.innerHTML = "";
      if (s.type === "predict") {
        bodyEl.innerHTML = `
          <div class="tag gold" style="margin-bottom:8px">שלב ${stepIdx + 1}: נחשו לפני שרואים (לא נמדד בציון)</div>
          <h3>${s.prompt}</h3>
          <div class="q-options">${s.options.map((o, i) => `
            <button type="button" class="q-opt" data-p="${i}"><span class="q-letter">${letters[i]}</span><span>${o}</span></button>`).join("")}
          </div>
          <div id="pred-reveal"></div>`;
        bodyEl.querySelectorAll(".q-opt").forEach((b) => {
          b.addEventListener("click", () => {
            const idx = parseInt(b.dataset.p, 10);
            completedSteps.add(stepIdx);
            bodyEl.querySelectorAll(".q-opt").forEach((x, j) => {
              x.classList.remove("correct", "wrong");
              if (j === s.correctIndex) x.classList.add("correct");
              else if (j === idx) x.classList.add("wrong");
            });
            const rev = bodyEl.querySelector("#pred-reveal");
            rev.innerHTML = `<div class="feedback-box ok">${s.reveal}</div>`;
            SP.renderMath(rev);
            renderStepper();
          });
        });
        if (!activeSim) mountSimForStep(lesson.steps.find((x) => x.sim) || { sim: mod.sim });
      } else if (s.type === "sim") {
        completedSteps.add(stepIdx);
        bodyEl.innerHTML = `
          <div class="tag blue" style="margin-bottom:8px">שלב ${stepIdx + 1}: תצפית במעבדה</div>
          <p>${s.caption}</p>`;
        mountSimForStep(s);
      } else if (s.type === "text") {
        completedSteps.add(stepIdx);
        bodyEl.innerHTML = `
          <div class="tag" style="margin-bottom:8px">שלב ${stepIdx + 1}: למה זה קורה?</div>
          ${s.title ? `<h3>${s.title}</h3>` : ""}${s.html}`;
      } else if (s.type === "challenge") {
        bodyEl.innerHTML = `
          <div class="tag arch" style="margin-bottom:8px">שלב ${stepIdx + 1}: אתגר במעבדה</div>
          <div class="sp-box flow"><div class="sp-box-title">המשימה שלכם בסימולציה</div>${s.goal}</div>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button type="button" class="btn sm" id="chal-hint">רמז</button>
            <button type="button" class="btn sm" id="chal-solve">הדגם פתרון בסימולציה</button>
          </div>
          <div id="chal-status" class="feedback-box hint" style="margin-top:10px">הזיזו את המחוונים במעבדה משמאל כדי להשלים את האתגר.</div>`;
        mountSimForStep(s);
        bodyEl.querySelector("#chal-hint").addEventListener("click", () => {
          const st = bodyEl.querySelector("#chal-status");
          st.className = "feedback-box hint";
          st.innerHTML = `<strong>רמז:</strong> ${s.hint}`;
          SP.renderMath(st);
        });
        bodyEl.querySelector("#chal-solve").addEventListener("click", () => {
          if (activeSim && s.solution) activeSim.setState(s.solution);
        });
      } else if (s.type === "question") {
        const q = SP.questions.find((x) => x.id === s.id);
        bodyEl.innerHTML = `<div class="tag ok" style="margin-bottom:8px">שלב ${stepIdx + 1}: בדקו את עצמכם</div>`;
        if (q) {
          SP.renderQuestionCard(bodyEl, q, {
            onCorrect: () => { completedSteps.add(stepIdx); renderStepper(); }
          });
        }
      }

      if (isLast) {
        const take = document.createElement("div");
        take.className = "sp-box check";
        take.innerHTML = `<div class="sp-box-title">מה לקחת לבוחן מהשיעור הזה?</div>${lesson.takeaway}`;
        bodyEl.appendChild(take);
      }
      SP.renderMath(bodyEl);
    }

    btnPrev.addEventListener("click", () => { if (stepIdx > 0) { stepIdx--; renderStep(); } });
    btnNext.addEventListener("click", () => {
      if (stepIdx < lesson.steps.length - 1) {
        stepIdx++;
        renderStep();
      } else {
        SP.mastery.markLessonDone(lesson.id);
        const nextIdx = SP.lessons.findIndex((l) => l.id === lesson.id) + 1;
        if (nextIdx < SP.lessons.length) location.hash = `#lesson/${SP.lessons[nextIdx].id}`;
        else location.hash = `#module/${mod.id}`;
      }
    });

    SP.renderMath(root);
    renderStep();
    return { redraw: () => activeSim && activeSim.redraw() };
  };
})();
