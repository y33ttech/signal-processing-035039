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
  "data/questions.js",
  "data/exam.js",
  "data/lessons.js"
]) {
  vm.runInContext(read(f), ctx, { filename: f });
}
const { modules, workflows, caseStudies, questions, lessons } = ctx.window.SP;

const parts = [
  `<h1>עיבוד אותות לדיאגנוסטיקה ותנודות (035039) — עותק סטטי</h1>`,
  `<p>קורס אינטראקטיבי + חדר בוחן חומר פתוח (עד כולל DFT): ${modules.length} מודולים, ${lessons.length} שיעורים מודרכים, ${workflows.length} אלגוריתמי פתרון, ${caseStudies.length} מקרי בוחן ו-${questions.length} שאלות תרגול.</p>`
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
console.log(`build.js OK: wrote static fallback (${modules.length} modules, ${lessons.length} lessons, ${questions.length} questions).`);
