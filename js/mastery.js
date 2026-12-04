/* ==========================================================================
   Per-Skill Mastery & Lesson Progress Tracker (localStorage, 100% offline)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const KEY = "sp035039_state_v1";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { lessonsDone: {}, answered: {}, skills: {}, examHistory: [] };
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }

  let state = load();

  SP.mastery = {
    getState: () => state,

    markLessonDone(id) {
      state.lessonsDone[id] = true;
      save(state);
    },

    isLessonDone(id) {
      return !!state.lessonsDone[id];
    },

    lessonsDoneCount() {
      return Object.keys(state.lessonsDone).length;
    },

    recordAnswer(q, isCorrect, usedHint, revealed) {
      const prev = state.answered[q.id];
      const delta = revealed ? 0.05 : isCorrect ? (usedHint ? 0.75 : 1.0) : 0;
      if (!prev || delta > prev.score) {
        state.answered[q.id] = { ok: isCorrect, score: delta, ts: Date.now() };
      }
      if (q.skill) {
        const sk = state.skills[q.skill] || { hits: 0, total: 0 };
        sk.total += 1;
        sk.hits += delta;
        state.skills[q.skill] = sk;
      }
      save(state);
    },

    skillPct(skillId) {
      const sk = state.skills[skillId];
      if (!sk || sk.total === 0) return 0;
      return Math.round(Math.min(1, sk.hits / sk.total) * 100);
    },

    overallPct() {
      const totalQ = SP.questions.length;
      if (!totalQ) return 0;
      const sum = SP.questions.reduce((acc, q) => acc + ((state.answered[q.id] && state.answered[q.id].score) || 0), 0);
      return Math.round((sum / totalQ) * 100);
    },

    saveExamRun(run) {
      state.examHistory.unshift(run);
      if (state.examHistory.length > 15) state.examHistory.pop();
      save(state);
    },

    nextRecommendedLesson() {
      return SP.lessons.find((l) => !state.lessonsDone[l.id]) || SP.lessons[0];
    },

    weakestSkill() {
      let worst = null, minScore = 101;
      for (const s of SP.skills) {
        const sk = state.skills[s.id];
        if (sk && sk.total > 0) {
          const pct = this.skillPct(s.id);
          if (pct < minScore) { minScore = pct; worst = { ...s, pct }; }
        }
      }
      return worst;
    },

    resetAll() {
      state = { lessonsDone: {}, answered: {}, skills: {}, examHistory: [] };
      save(state);
    }
  };
})();
