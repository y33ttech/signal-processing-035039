/* ==========================================================================
   Headless Exam Core (Grader + Diagnostics — also imported by check-questions.js)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  function parseNum(str) {
    if (SP.math && SP.math.parseStrictNumber) {
      const r = SP.math.parseStrictNumber(str);
      return r.ok ? r.value : NaN;
    }
    const clean = String(str || "").trim().replace(",", ".").replace(/π/g, "pi");
    if (!clean) return NaN;
    if (/^[0-9+\-*/().\spi]+$/i.test(clean)) {
      try { return Function('"use strict"; return (' + clean.replace(/pi/gi, String(Math.PI)) + ");")(); }
      catch (e) { return NaN; }
    }
    return parseFloat(clean);
  }

  SP.examCore = {
    parseNum,
    gradeQuestion(q, ans) {
      if (q.type === "mcq") {
        const ok = ans === q.correctIndex;
        return { earned: ok ? 1 : 0, max: 1, ok };
      }
      if (q.type === "multi-select") {
        const picked = Array.isArray(ans) ? ans.slice().sort((a, b) => a - b) : [];
        const want = q.correctIndices.slice().sort((a, b) => a - b);
        const ok = picked.length === want.length && picked.every((v, i) => v === want[i]);
        return { earned: ok ? 1 : 0, max: 1, ok };
      }
      if (q.type === "numeric") {
        const val = parseNum(ans);
        const ok = !Number.isNaN(val) && Math.abs(val - q.correctAnswer) <= q.tolerance;
        return { earned: ok ? 1 : 0, max: 1, ok };
      }
      if (q.type === "multi") {
        const arr = Array.isArray(ans) ? ans : [];
        let earned = 0;
        const partsOk = q.parts.map((p, idx) => {
          const val = parseNum(arr[idx]);
          const ok = !Number.isNaN(val) && Math.abs(val - p.correctAnswer) <= p.tolerance;
          if (ok) earned++;
          return ok;
        });
        return { earned, max: q.parts.length, ok: earned === q.parts.length, partsOk };
      }
      return { earned: 0, max: 1, ok: false };
    },

    gradeExam(examDef, answersMap) {
      let earned = 0, max = 0;
      const details = [];
      const skillHits = {};
      for (const qid of examDef.questionIds) {
        const q = SP.questions.find((x) => x.id === qid);
        if (!q) continue;
        const g = this.gradeQuestion(q, answersMap[qid]);
        earned += g.earned;
        max += g.max;
        details.push({ q, ...g, answer: answersMap[qid] });
        const sk = skillHits[q.skill] || { earned: 0, max: 0 };
        sk.earned += g.earned;
        sk.max += g.max;
        skillHits[q.skill] = sk;
      }
      return {
        examId: examDef.id,
        title: examDef.title,
        earned, max,
        pct: max ? Math.round((earned / max) * 100) : 0,
        details, skillHits,
        ts: Date.now()
      };
    }
  };
})();
