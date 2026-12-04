// Independent Course & Offline Safety Verifier for Signal Processing 035039
// Usage: node platform/tools/check-questions.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

let errors = 0;
const fail = (id, msg) => { errors++; console.error(`FAIL [${id}]: ${msg}`); };

// 1. Check zero external network URLs (100% Airplane-Mode safety)
const scanFiles = [
  "index.html",
  "styles/custom.css",
  ...fs.readdirSync(path.join(ROOT, "js")).map((f) => "js/" + f),
  ...fs.readdirSync(path.join(ROOT, "data")).map((f) => "data/" + f)
];
for (const f of scanFiles) {
  const txt = read(f);
  // Allow only xmlns='http://www.w3.org/2000/svg' in inline SVG favicon
  const urls = (txt.match(/https?:\/\/[^\s"'<>)]+/g) || []).filter((u) => !u.startsWith("http://www.w3.org/2000/svg"));
  if (urls.length) fail(f, `External network URL found (breaks Airplane Mode!): ${urls.join(", ")}`);
}

// 2. Check for accidental control chars in data files (e.g. broken \t / \f in LaTeX)
for (const f of fs.readdirSync(path.join(ROOT, "data")).map((x) => "data/" + x)) {
  const bad = (read(f).match(/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/g) || []).length;
  if (bad) fail(f, `${bad} stray control character(s) — check String.raw LaTeX escapes`);
}

// 3. Load all data & headless exam core in sandbox
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of [
  "data/curriculum.js",
  "data/workflows.js",
  "data/case-studies.js",
  "data/questions.js",
  "data/exam.js",
  "data/lessons.js",
  "js/exam-core.js"
]) {
  vm.runInContext(read(f), ctx, { filename: f });
}
const { modules, skills, workflows, caseStudies, questions, exams, lessons, examCore } = ctx.window.SP;

// 4. Independent math verification of EVERY numeric & multi-part question
const expected = {
  "sig-01": 3,
  "sig-02": 2,
  "sig-04": 10 - 6,
  "sig-05": Math.sqrt(Math.pow(1 + Math.sqrt(3) / 2, 2) + 0.25),
  "fs-01": 0,
  "fs-02": 12 / Math.PI,
  "fs-04": [0, 6 / Math.PI, 6],
  "fs-05": (8 / 3 + 8 / 3) / 4,
  "ft-01": 1 / 4 - 1 / 6 + 5,
  "ft-02": 3 / 2 - 2 / 5 + 4,
  "ft-04": [0.5, 0.2, 5],
  "ft-05": 2 / 0.8,
  "ft-06": 1 / 0.05,
  "samp-01": [1900 + 500, 3000 - 2400, 3200 - 2400],
  "samp-02": [1200 + 800, 2500 - 2000, 3200 - 2000],
  "samp-04": 400 - (700 % 400),
  "samp-06": 20,
  "samp-07": [100 * Math.pow(2, 90 / 60), 100 * (1 + Math.pow(2, 90 / 60))],
  "dft-01": 100 - 15,
  "dft-03": [15 / (100 / 400), 15 * 2, 50]
};

const skillIds = new Set(skills.map((s) => s.id));
const modIds = new Set(modules.map((m) => m.id));
const qIds = new Set();

for (const q of questions) {
  if (qIds.has(q.id)) fail(q.id, "Duplicate question id");
  qIds.add(q.id);
  if (!modIds.has(q.module)) fail(q.id, `Unknown module ${q.module}`);
  if (!skillIds.has(q.skill)) fail(q.id, `Unknown skill ${q.skill}`);

  if (q.type === "numeric") {
    if (!(q.id in expected)) fail(q.id, "Missing independent expected value");
    else if (Math.abs(q.correctAnswer - expected[q.id]) > 1e-6) fail(q.id, `Expected ${expected[q.id]}, got ${q.correctAnswer}`);
    for (const m of q.mistakes || []) {
      if (Math.abs(m.value - q.correctAnswer) <= q.tolerance) fail(q.id, `Mistake value ${m.value} collides with correct answer!`);
    }
    const g = examCore.gradeQuestion(q, String(q.correctAnswer));
    if (!g.ok) fail(q.id, "examCore failed to grade correct numeric answer");
  } else if (q.type === "multi") {
    if (!(q.id in expected)) fail(q.id, "Missing independent expected array");
    else {
      q.parts.forEach((p, idx) => {
        if (Math.abs(p.correctAnswer - expected[q.id][idx]) > 1e-6) fail(`${q.id}[${idx}]`, `Expected ${expected[q.id][idx]}, got ${p.correctAnswer}`);
        for (const m of p.mistakes || []) {
          if (Math.abs(m.value - p.correctAnswer) <= p.tolerance) fail(`${q.id}[${idx}]`, `Mistake value ${m.value} collides with correct answer!`);
        }
      });
    }
    const g = examCore.gradeQuestion(q, q.parts.map((p) => String(p.correctAnswer)));
    if (!g.ok) fail(q.id, "examCore failed to grade correct multi-part answer");
  } else if (q.type === "mcq") {
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) fail(q.id, "Invalid correctIndex");
  } else if (q.type === "multi-select") {
    if (!Array.isArray(q.correctIndices) || !q.correctIndices.length) fail(q.id, "Invalid correctIndices");
  }
}

// 5. Verify all exam blueprints reference real questions
for (const ex of exams) {
  for (const id of ex.questionIds) {
    if (!qIds.has(id)) fail(ex.id, `Missing questionId ${id}`);
  }
}

// 6. Verify every guided lesson challenge: init MUST fail, solution MUST pass!
function foldFreq(f, fs) { const r = ((f % fs) + fs) % fs; return r <= fs / 2 ? r : fs - r; }
function computeSimState(sim, st) {
  if (sim === "beats") {
    return { ...st, fc: (st.f1 + st.f2) / 2, fm: Math.abs(st.f2 - st.f1) / 2, fBeat: Math.abs(st.f2 - st.f1), isLeak: Math.abs(st.cycles - Math.round(st.cycles)) > 1e-6 };
  }
  if (sim === "fourier") {
    const A = st.A || 2;
    return { ...st, f0: 1 / st.T, firstZeroHz: 1 / st.B, c0: st.mode === "pulse" ? (A * st.B) / st.T : 0 };
  }
  if (sim === "windowing") {
    const lobeWidth = (st.win === "rect" ? 2 : 4) / st.T;
    const dfTones = Math.abs(st.f2 - st.f1);
    return { ...st, lobeWidth, dfTones, resolvedEqual: lobeWidth <= dfTones + 1e-6 };
  }
  if (sim === "dft") {
    const fN = st.fs / 2, fObs = foldFreq(st.fIn, st.fs), N = Math.round(st.fs * st.T), L = N * st.pad;
    const df = 1 / st.T, dfPad = st.fs / L, kPeak = Math.round(fObs / dfPad), kMirror = (L - kPeak) % L;
    return { ...st, fN, aliased: st.fIn > fN, exactNyquist: Math.abs(st.fIn - fN) < 1e-6, fObs, N, L, df, dfPad, kPeak, kMirror };
  }
  return st;
}

let challengeCount = 0;
for (const l of lessons) {
  if (!modIds.has(l.module)) fail(l.id, `Unknown module ${l.module}`);
  for (const s of l.steps) {
    if (s.type === "question" && !qIds.has(s.id)) fail(l.id, `References unknown question ${s.id}`);
    if (s.type === "challenge") {
      challengeCount++;
      const stInit = computeSimState(s.sim, s.init);
      const stSol = computeSimState(s.sim, s.solution);
      if (s.check(stInit)) fail(l.id, "Challenge init state already passes check()!");
      if (!s.check(stSol)) fail(l.id, "Challenge solution state fails check()!");
    }
  }
}

if (errors > 0) {
  console.error(`\nFAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log(`ALL CHECKS PASSED!`);
console.log(`- Zero external network URLs (100% Airplane Mode safe)`);
console.log(`- ${modules.length} modules, ${workflows.length} working flows, ${caseStudies.length} case studies`);
console.log(`- ${questions.length} questions verified independently (zero trap collisions)`);
console.log(`- ${lessons.length} guided lessons & ${challengeCount} simulation challenges verified (init fails, solution passes)`);
console.log(`- ${exams.length} timed exam blueprints verified`);
