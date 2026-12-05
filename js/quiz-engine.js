/* ==========================================================================
   Quiz & Question Card Engine (mcq, multi-select, numeric, multi)
   Misconception-specific trap feedback + hint ladder + step-by-step solutions
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const letters = ["א", "ב", "ג", "ד", "ה", "ו"];

  SP.renderMath = function renderMath(root) {
    if (!root || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  };

  function checkNumericValue(val, target, tol, mistakes) {
    if (Number.isNaN(val)) return { ok: false, msg: "אנא הזינו מספר תקין (אפשר גם שבר כמו 61/12)." };
    if (Math.abs(val - target) <= tol) return { ok: true, msg: "מדויק! תשובה נכונה." };
    if (mistakes) {
      for (const m of mistakes) {
        if (Math.abs(val - m.value) <= Math.max(tol * 2, 0.05)) {
          return { ok: false, msg: `<strong>מלכודת מוכרת:</strong> ${m.msg}` };
        }
      }
    }
    return { ok: false, msg: "לא בדיוק — בדקו את היחידות, הסימנים או היעזרו ברמז." };
  }

  function parseMathNum(str) {
    const clean = String(str || "").trim().replace(",", ".").replace(/π/g, "pi");
    if (!clean) return NaN;
    // Allow safe fractions / pi expressions like "61/12", "12/pi", "4/3"
    if (/^[0-9+\-*/().\spi]+$/i.test(clean)) {
      try {
        const expr = clean.replace(/pi/gi, String(Math.PI));
        return Function('"use strict"; return (' + expr + ");")();
      } catch (e) { return NaN; }
    }
    return parseFloat(clean);
  }

  SP.parseMathNum = parseMathNum;

  SP.renderQuestionCard = function renderQuestionCard(container, q, opts = {}) {
    let usedHint = false;
    let revealed = false;
    const selectedMulti = new Set();
    let selectedMcq = -1;

    const card = document.createElement("div");
    card.className = "card q-card";
    const diff = SP.difficultyLabel[q.difficulty] || "";

    let bodyHtml = "";
    if (q.type === "mcq" || q.type === "multi-select") {
      const hintMulti = q.type === "multi-select" ? `<div class="tag blue" style="margin-bottom:8px">בחרו את כל התשובות הנכונות ולחצו "בדיקה"</div>` : "";
      bodyHtml = hintMulti + `<div class="q-options">` +
        q.options.map((o, i) => `
          <button type="button" class="q-opt" data-idx="${i}">
            <span class="q-letter">${letters[i] || i + 1}</span>
            <span>${o}</span>
          </button>`).join("") + `</div>`;
    } else if (q.type === "numeric") {
      bodyHtml = `
        <div class="num-input-row">
          <input type="text" class="num-input" data-role="num" placeholder="למשל 5.1 או 61/12">
          ${q.unit ? `<span class="tag ltr">${q.unit}</span>` : ""}
          <button type="button" class="btn primary sm" data-role="check">בדיקה</button>
        </div>`;
    } else if (q.type === "multi") {
      bodyHtml = q.parts.map((p, idx) => `
        <div class="sp-box" style="margin:10px 0;background:var(--paper)">
          <div><strong>${p.prompt}</strong></div>
          <div class="num-input-row">
            <input type="text" class="num-input" data-part="${idx}" placeholder="תשובה מספרית / שבר">
            ${p.unit ? `<span class="tag ltr">${p.unit}</span>` : ""}
            <button type="button" class="btn primary sm" data-check-part="${idx}">בדוק סעיף</button>
            <button type="button" class="btn sm" data-hint-part="${idx}">רמז</button>
          </div>
          <div data-fb-part="${idx}"></div>
        </div>`).join("");
    }

    card.innerHTML = `
      <div class="card-header">
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          ${q.arch ? `<span class="tag arch">${q.arch}</span>` : ""}
          <span class="tag">${diff}</span>
          <span class="tag blue">${q.type === "multi-select" ? "רב-ברירה (מספר תשובות)" : q.type === "multi" ? "שאלה רב-סעיפית" : q.type === "numeric" ? "חישוב מספרי" : "שאלת הבנה"}</span>
        </div>
        <span class="mono" style="font-size:0.8rem;color:var(--text-faint)">${q.id}</span>
      </div>
      <div class="q-prompt" style="font-size:1.03rem;margin-bottom:8px">${q.prompt}</div>
      ${q.figure ? `<div class="q-fig-mount" style="margin:10px 0"></div>` : ""}
      ${bodyHtml}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
        ${q.type === "mcq" || q.type === "multi-select" ? `<button type="button" class="btn primary sm" data-role="check">בדיקת תשובה</button>` : ""}
        <button type="button" class="btn sm" data-role="hint">רמז</button>
        <button type="button" class="btn sm" data-role="sol">הצג פתרון מלא</button>
      </div>
      <div data-role="feedback"></div>`;

    container.appendChild(card);
    if (q.figure && SP.plot) {
      SP.plot.mountFigure(card.querySelector(".q-fig-mount"), q.figure);
    }
    const fb = card.querySelector('[data-role="feedback"]');

    function showFeedback(kind, html) {
      fb.innerHTML = `<div class="feedback-box ${kind}">${html}</div>`;
      SP.renderMath(fb);
    }

    if (q.type === "mcq" || q.type === "multi-select") {
      card.querySelectorAll(".q-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.idx, 10);
          if (q.type === "mcq") {
            selectedMcq = i;
            card.querySelectorAll(".q-opt").forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
          } else {
            if (selectedMulti.has(i)) { selectedMulti.delete(i); btn.classList.remove("selected"); }
            else { selectedMulti.add(i); btn.classList.add("selected"); }
          }
        });
      });
    }

    const checkBtn = card.querySelector('[data-role="check"]');
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        if (q.type === "mcq") {
          if (selectedMcq < 0) return showFeedback("hint", "בחרו אחת מהאפשרויות תחילה.");
          const ok = selectedMcq === q.correctIndex;
          card.querySelectorAll(".q-opt").forEach((b, idx) => {
            b.classList.remove("correct", "wrong");
            if (idx === selectedMcq) b.classList.add(ok ? "correct" : "wrong");
          });
          SP.mastery.recordAnswer(q, ok, usedHint, revealed);
          const note = !ok && q.optionNotes && q.optionNotes[selectedMcq] ? `<div style="margin-top:5px">${q.optionNotes[selectedMcq]}</div>` : "";
          showFeedback(ok ? "ok" : "bad", ok ? "<strong>כל הכבוד!</strong> תשובה נכונה." : `<strong>לא נכון.</strong>${note}`);
          if (ok && opts.onCorrect) opts.onCorrect();
        } else if (q.type === "multi-select") {
          if (selectedMulti.size === 0) return showFeedback("hint", "סמנו לפחות אפשרות אחת.");
          const picked = Array.from(selectedMulti).sort((a, b) => a - b);
          const want = q.correctIndices.slice().sort((a, b) => a - b);
          const ok = picked.length === want.length && picked.every((v, i) => v === want[i]);
          card.querySelectorAll(".q-opt").forEach((b, idx) => {
            b.classList.remove("correct", "wrong");
            if (selectedMulti.has(idx)) b.classList.add(want.includes(idx) ? "correct" : "wrong");
          });
          SP.mastery.recordAnswer(q, ok, usedHint, revealed);
          if (ok) {
            showFeedback("ok", "<strong>מצוין!</strong> זיהיתם את כל הטענות הנכונות בלי ליפול במלכודות.");
            if (opts.onCorrect) opts.onCorrect();
          } else {
            const notes = picked.filter((i) => !want.includes(i) && q.optionNotes && q.optionNotes[i])
              .map((i) => `<li><strong>${letters[i]}:</strong> ${q.optionNotes[i]}</li>`).join("");
            const missing = want.some((i) => !picked.includes(i)) ? "<div>חסרה לפחות תשובה נכונה אחת!</div>" : "";
            showFeedback("bad", `<strong>עדיין לא מדויק.</strong>${missing}${notes ? `<ul>${notes}</ul>` : ""}`);
          }
        } else if (q.type === "numeric") {
          const val = parseMathNum(card.querySelector('[data-role="num"]').value);
          const res = checkNumericValue(val, q.correctAnswer, q.tolerance, q.mistakes);
          SP.mastery.recordAnswer(q, res.ok, usedHint, revealed);
          showFeedback(res.ok ? "ok" : "bad", res.msg);
          if (res.ok && opts.onCorrect) opts.onCorrect();
        }
      });
    }

    if (q.type === "numeric") {
      card.querySelector('[data-role="num"]').addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkBtn.click();
      });
    }

    if (q.type === "multi") {
      const doneParts = new Set();
      q.parts.forEach((p, idx) => {
        const pBtn = card.querySelector(`[data-check-part="${idx}"]`);
        const pHint = card.querySelector(`[data-hint-part="${idx}"]`);
        const pFb = card.querySelector(`[data-fb-part="${idx}"]`);
        const pInp = card.querySelector(`[data-part="${idx}"]`);
        pBtn.addEventListener("click", () => {
          const val = parseMathNum(pInp.value);
          const res = checkNumericValue(val, p.correctAnswer, p.tolerance, p.mistakes);
          pFb.innerHTML = `<div class="feedback-box ${res.ok ? "ok" : "bad"}">${res.msg}</div>`;
          SP.renderMath(pFb);
          if (res.ok) {
            doneParts.add(idx);
            if (doneParts.size === q.parts.length) {
              SP.mastery.recordAnswer(q, true, usedHint, revealed);
              if (opts.onCorrect) opts.onCorrect();
            }
          } else {
            SP.mastery.recordAnswer(q, false, usedHint, revealed);
          }
        });
        pInp.addEventListener("keydown", (e) => { if (e.key === "Enter") pBtn.click(); });
        pHint.addEventListener("click", () => {
          usedHint = true;
          pFb.innerHTML = `<div class="feedback-box hint"><strong>רמז:</strong> ${p.hint}</div>`;
          SP.renderMath(pFb);
        });
      });
    }

    card.querySelector('[data-role="hint"]').addEventListener("click", () => {
      usedHint = true;
      showFeedback("hint", `<strong>רמז:</strong> ${q.hint}`);
    });

    card.querySelector('[data-role="sol"]').addEventListener("click", () => {
      revealed = true;
      SP.mastery.recordAnswer(q, false, usedHint, true);
      showFeedback("ok", `<strong>פתרון מלא צעד-אחר-שלב:</strong><ol>${q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol>`);
    });

    SP.renderMath(card);
    return card;
  };
})();
