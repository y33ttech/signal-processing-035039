// Comprehensive Mathematical Regression Test Suite (Section 13 of Audit Plan)
// Usage: node platform/tools/test-math-core.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = { window: {} };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "js/math-core.js"), "utf8"), ctx, { filename: "js/math-core.js" });

const M = ctx.window.SP.math;
let passed = 0, failed = 0;

function assert(name, cond, detail = "") {
  if (cond) { passed++; console.log(`  PASS: ${name}`); }
  else { failed++; console.error(`  FAIL: ${name} ${detail ? "-> " + detail : ""}`); }
}
const near = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;

console.log("=== Running Signal Processing Math Core Regression Suite ===");

// 1. GCD of 1.5 and 2.5 Hz -> 0.5 Hz
{
  const r = M.computeFundamental(["1.5", "2.5"]);
  assert("GCD(1.5, 2.5) = 0.5 Hz", r.ok && r.periodic && near(r.f0, 0.5) && r.f0Frac === "1/2");
}

// 2. GCD of 0.0001 and 0.0002 Hz -> 0.0001 Hz (breaks old 3-decimal precision!)
{
  const r = M.computeFundamental(["0.0001", "0.0002"]);
  assert("GCD(0.0001, 0.0002) = 0.0001 Hz", r.ok && r.periodic && near(r.f0, 0.0001, 1e-10) && r.f0Frac === "1/10000");
}

// 3. GCD of exact fractions 1/3 and 1/2 -> 1/6 Hz
{
  const r = M.computeFundamental(["1/3", "1/2"]);
  assert("GCD(1/3, 1/2) = 1/6 Hz (exact)", r.ok && r.periodic && r.f0Frac === "1/6" && r.T0Frac === "6");
}

// 4. Exact irrational frequency ratio -> Not periodic
{
  const r1 = M.computeFundamental(["2", "sqrt(2)"]);
  const r2 = M.computeFundamental(["1.5", "pi"]);
  assert("Irrational ratio (2, sqrt(2)) -> Not periodic", r1.ok && r1.periodic === false);
  assert("Irrational ratio (1.5, pi) -> Not periodic", r2.ok && r2.periodic === false);
}

// 5. 15.3 Hz, fs=100, N=100 -> fractional theoretical location 15.3, integer actual peak k=15, leakage=true
{
  const r = M.analyzeSinusoidDFT({ fs: 100, N: 100, L: 100, fIn: 15.3, wave: "cos", normMode: "norm-N" });
  assert("15.3 Hz @ fs=100, N=100: theoreticalBin=15.3, peakK=15 (integer), leakage=true",
    r.ok && near(r.theoreticalBin, 15.3, 1e-6) && r.peakK === 15 && Number.isInteger(r.peakK) && r.hasLeakage === true);
}

// 6. x[n] = [1, 2, 3, 4] -> X = [10, -2+2j, -2, -2-2j]
{
  const r = M.dftSequence([1, 2, 3, 4], "standard");
  const want = [[10, 0], [-2, 2], [-2, 0], [-2, -2]];
  const match = r.ok && r.X.every((x, i) => near(x.re, want[i][0], 1e-9) && near(x.im, want[i][1], 1e-9));
  assert("DFT([1,2,3,4]) = [10, -2+2j, -2, -2-2j]", match);

  // 7. IDFT of the above -> original [1, 2, 3, 4]
  const inv = M.idftSequence(r.X, "standard");
  const back = inv.ok && inv.x.every((v, i) => near(v.re, i + 1, 1e-9) && near(v.im, 0, 1e-9));
  assert("IDFT(DFT([1,2,3,4])) = [1, 2, 3, 4]", back);

  // 8. Parseval of [1, 2, 3, 4] -> Energy = 30
  assert("Parseval([1,2,3,4]): E_time = E_freq = 30", near(r.energyTime, 30, 1e-9) && near(r.energyFreq, 30, 1e-9));
}

// 9. Sine at fs/2, zero phase -> all zero samples
{
  const r = M.analyzeSinusoidDFT({ fs: 170, N: 170, L: 170, fIn: 85, wave: "sin", phaseDeg: 0 });
  assert("sin at fs/2 (85 Hz @ 170 Hz) -> all zero samples & allZero DFT",
    r.ok && r.samples.every((v) => Math.abs(v) < 1e-12) && r.allZero === true);
}

// 10. Cosine at fs/2, zero phase -> alternating +/-1, single peak = 1 in norm-N
{
  const r = M.analyzeSinusoidDFT({ fs: 170, N: 170, L: 170, fIn: 85, wave: "cos", phaseDeg: 0, normMode: "norm-N" });
  const alt = r.ok && r.samples.every((v, n) => near(v, n % 2 === 0 ? 1 : -1, 1e-10));
  assert("cos at fs/2 -> alternating +/-1 & merged peak 1.0 at k=85", alt && r.peakK === 85 && near(r.peakMag, 1.0, 1e-9));
}

// 11. Sine at fs, zero phase -> all zero samples
{
  const r = M.analyzeSinusoidDFT({ fs: 400, N: 400, L: 400, fIn: 400, wave: "sin", phaseDeg: 0 });
  assert("sin at fs (400 Hz @ 400 Hz) -> all zero samples",
    r.ok && r.samples.every((v) => Math.abs(v) < 1e-12) && r.allZero === true);
}

// 12. 2000 Hz sine sampled at 3200 Hz -> NEGATIVE 1200 Hz sine (-0.25) combining with +0.50 sin(1200) -> +0.25 sin(1200)!
{
  const r = M.analyzeAliasing([
    { amp: 0.25, f: 400, wave: "sin", phaseDeg: 0 },
    { amp: 0.50, f: 1200, wave: "sin", phaseDeg: 0 },
    { amp: 0.25, f: 2000, wave: "sin", phaseDeg: 0 }
  ], 3200);
  const f2000 = r.folded[2];
  const c1200 = r.combined.find((g) => near(g.fAlias, 1200, 1e-3));
  assert("Moed B Q3 @ 3200 Hz: 2000 Hz sine folds to -0.25 sin(1200) & sums with +0.50 -> +0.25 sin(1200)",
    r.ok && near(f2000.sinCoef, -0.25, 1e-9) && c1200 && c1200.collision && near(c1200.sinCoef, 0.25, 1e-9));
}

// 13. Zero-padding N=100, L=400 -> grid spacing reduced by 4, original spacing unchanged
{
  const r = M.analyzeSinusoidDFT({ fs: 100, N: 100, L: 400, fIn: 15, wave: "cos", normMode: "norm-N" });
  assert("Zero-padding N=100, L=400: dfOrig=1, dfPad=0.25, peakK=60, mirrorK=340, norm-N peak=0.5",
    r.ok && near(r.dfOrig, 1) && near(r.dfPad, 0.25) && r.peakK === 60 && r.mirrorK === 340 && near(r.peakMag, 0.5, 1e-6));
}

// 14. Odd DFT length L=99 handled without assuming even Nyquist
{
  const r = M.analyzeSinusoidDFT({ fs: 99, N: 99, L: 99, fIn: 15, wave: "cos", normMode: "norm-N" });
  assert("Odd DFT length N=L=99: isEvenL=false, maxPosK=49, peakK=15, mirrorK=84",
    r.ok && r.isEvenL === false && r.maxPosK === 49 && r.peakK === 15 && r.mirrorK === 84);
}

// 15. Non-integer sample count rejected
{
  const r = M.analyzeSinusoidDFT({ fs: 100, N: 100.5, L: 100, fIn: 15 });
  assert("Non-integer sample count N=100.5 rejected", r.ok === false);
}

// 16. Padded length smaller than N rejected
{
  const r = M.analyzeSinusoidDFT({ fs: 100, N: 100, L: 64, fIn: 15 });
  assert("Padded length L=64 < N=100 rejected", r.ok === false);
}

// 17. Invalid numeric string rejected
{
  const r1 = M.parseStrictNumber("12abc");
  const r2 = M.parseStrictNumber("");
  const r3 = M.computeFundamental(["1.5", "xyz"]);
  assert("Invalid numeric strings explicitly rejected", !r1.ok && !r2.ok && !r3.ok);
}

// 18. Exact cancellation in aliasing (sin(1200) + sin(2000) @ fs=3200 -> 0!)
{
  const r = M.analyzeAliasing([
    { amp: 1, f: 1200, wave: "sin", phaseDeg: 0 },
    { amp: 1, f: 2000, wave: "sin", phaseDeg: 0 }
  ], 3200);
  const c1200 = r.combined[0];
  assert("Exact aliasing cancellation: sin(1200) + sin(2000) @ 3200 Hz -> 0",
    r.ok && c1200.cancelled && near(c1200.amp, 0, 1e-9));
}

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
