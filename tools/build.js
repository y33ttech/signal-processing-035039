// Writes a readable static copy of the course content into platform/index.html
// Usage: node platform/tools/build.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of [
  "data/curriculum.js",
  "data/workflows.js",
  "data/case-studies.js",
  "data/solution-graphs.js",
  "data/questions.js",
  "data/exam.js",
  "data/lessons.js"
]) {
  vm.runInContext(read(f), ctx, { filename: f });
}
const { modules, workflows, caseStudies, graphicalSolutions, questions, mockExams, lessons } = ctx.window.SP;

const parts = [
  `<h1>עיבוד אותות לדיאגנוסטיקה ותנודות (035039) — עותק סטטי v1.0</h1>`,
  `<p>קורס אינטראקטיבי + חדר בוחן חומר פתוח (עד כולל DFT): ${modules.length} מודולים, ${lessons.length} שיעורים מודרכים, ${workflows.length} אלגוריתמי פתרון, ${(graphicalSolutions || []).length} פתרונות גרפיים, ${(mockExams || []).length} בחנים מדמים ו-${questions.length} שאלות תרגול.</p>`
];

for (const m of modules) {
  parts.push(`<section><h2>מודול ${m.num}: ${m.title} (${m.source})</h2><p>${m.intro}</p>`);
  for (const d of m.definitions) parts.push(`<h3>${d.title}</h3>${d.html}`);
  parts.push(`</section>`);
}

const idxPath = path.join(ROOT, "index.html");
const html = read("index.html");
const START = "<!-- STATIC-CONTENT-START -->";
const END = "<!-- STATIC-CONTENT-END -->";
const i0 = html.indexOf(START);
const i1 = html.indexOf(END);
if (i0 < 0 || i1 < 0) throw new Error("Missing STATIC-CONTENT markers in index.html");

const updated = html.slice(0, i0 + START.length) + "\n    " + parts.join("\n    ") + "\n    " + html.slice(i1);
fs.writeFileSync(idxPath, updated, "utf8");

// Sync dynamic counts in START-HERE.html automatically so they can NEVER drift!
const shPath = path.join(ROOT, "START-HERE.html");
if (fs.existsSync(shPath)) {
  const sh = read("START-HERE.html");
  const csStart = "<!-- COUNT-SUMMARY -->", csEnd = "<!-- /COUNT-SUMMARY -->";
  const a0 = sh.indexOf(csStart), a1 = sh.indexOf(csEnd);
  if (a0 >= 0 && a1 > a0) {
    const summary = `${modules.length} מודולים, ${lessons.length} שיעורים מודרכים, 4 מעבדות Canvas אינטראקטיביות, ${questions.length} שאלות תרגול (כולל 6 שאלות גרפים), ${(graphicalSolutions || []).length} פתרונות גרפיים ו-${(mockExams || []).length} בחנים מדמים מלאים עם מחוון ניקוד.`;
    fs.writeFileSync(shPath, sh.slice(0, a0 + csStart.length) + summary + sh.slice(a1), "utf8");
  }
}
console.log(`build.js OK: synced static fallback & START-HERE.html (${modules.length} modules, ${lessons.length} lessons, ${questions.length} questions, ${(graphicalSolutions || []).length} graphical solutions).`);
