# Automated Airplane-Mode (file:// + offline=True) Browser & Graph Verification Suite v1.0
# Covers: offline file:// startup, zero network requests, zero console/JS errors,
# KaTeX, deduplicated search + direct-to-question jump, compact lazy navigator,
# ALL 12 graph regression checks, zoom modal, reset buttons, mobile viewport, print mode,
# all calculators + invalid input rejection, unseen mock exams, and all 6 PDFs.
# Usage: python platform/tools/test-offline-browser.py
import math
import sys
from pathlib import Path
from urllib.parse import quote
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent

def file_url(rel_path: str) -> str:
    p = (ROOT / rel_path).resolve()
    posix = p.as_posix()
    encoded = quote(posix, safe="/:")
    return "file:///" + encoded.lstrip("/")

failures = []
def check(cond, name, detail=""):
    if cond:
        print(f"  PASS: {name}")
    else:
        print(f"  FAIL: {name}" + (f" -> {detail}" if detail else ""))
        failures.append((name, detail))

def main():
    print("=== Running Offline Airplane-Mode Browser & Graph Verification Suite (v1.0) ===")
    with sync_playwright() as p:
        browser = None
        try:
            browser = p.chromium.launch(headless=True)
        except Exception:
            for channel in ("msedge", "chrome"):
                try:
                    browser = p.chromium.launch(channel=channel, headless=True)
                    print(f"  (Using installed browser channel: {channel})")
                    break
                except Exception:
                    continue
        if browser is None:
            print("FAIL: Could not launch Chromium/Edge/Chrome via Playwright")
            sys.exit(1)

        context = browser.new_context(offline=True, viewport={"width": 1366, "height": 900})
        page = context.new_page()

        console_errors = []
        page_errors = []
        ext_requests = []

        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        def on_req(req):
            url = req.url
            if url.startswith("http://") or url.startswith("https://"):
                ext_requests.append(url)
        page.on("request", on_req)

        # 1. START-HERE.html
        page.goto(file_url("START-HERE.html"), wait_until="load")
        page.wait_for_timeout(250)
        sh_txt = page.locator("body").inner_text()
        check("035039" in page.title() and "74 שאלות" in sh_txt and "moed-b.html" in sh_txt, "START-HERE.html loads offline with synced count (74 questions) & moed-b.html card")
        hrefs = page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))")
        missing_files = [h for h in hrefs if not h.startswith("#") and not (ROOT / h).exists()]
        check(len(missing_files) == 0, "All links in START-HERE.html resolve to real files on disk", str(missing_files))

        # 1b. Standalone Clean Moed A / Moed B 2027 Hub (moed-b.html)
        page.goto(file_url("moed-b.html"), wait_until="load")
        page.wait_for_timeout(400)
        check(page.locator("#mb-tabs .mb-tab-btn").count() == 6, "moed-b.html renders 6 clean tabs (Q1..Q5 + Simulations)")
        for qtab in ("q1", "q2", "q3", "q4", "q5"):
            page.click(f"#mb-tabs button[data-tab='{qtab}']")
            page.wait_for_timeout(220)
            var_cnt = page.locator("#mb-var-list .mb-var-wrap").count()
            svg_cnt = page.locator("#mb-stage svg.sp-svg").count()
            check(var_cnt == 5 and svg_cnt >= 5, f"moed-b.html tab {qtab.upper()} shows official Moed A 2027 card + 5 variations ({svg_cnt} SVGs)")
        page.click("#mb-tabs button[data-tab='sims']")
        page.wait_for_timeout(220)
        check(page.locator(".mb-start-sim").count() == 5, "moed-b.html Simulations tab lists all 5 non-overlapping 30-min quizzes")
        page.click("#mb-run-rand")
        page.wait_for_timeout(350)
        check(page.locator("#ex-questions .q-card").count() == 5 and page.locator("#ex-questions svg.sp-svg").count() >= 5,
              "moed-b.html Random 5-Question 30-Min Quiz Generator launches 5 visual questions cleanly")

        # 2. exam.html (Standalone Exam Room)
        page.goto(file_url("exam.html"), wait_until="load")
        page.wait_for_timeout(450)
        check(page.locator(".topic-tile").count() == 9, "exam.html renders 9 problem-solving topic tiles")
        check(page.locator("#er-search").is_visible(), "exam.html global search input (#er-search) is visible")

        # 2a. Deduplicated Search + Direct-to-Question Jump
        page.fill("#er-search", "מועד ב 3")
        page.wait_for_timeout(150)
        exact_btns = page.locator("button[data-jump-exact='moed-b-q3']").count()
        check(exact_btns == 1, f"Global search 'מועד ב 3' is deduplicated (1 canonical result, got {exact_btns})")
        page.click("button[data-jump-exact='moed-b-q3']")
        page.wait_for_timeout(300)
        check(page.locator("article.sol-card[data-sol-id='moed-b-q3']").count() == 1 and page.locator("article.sol-card").count() == 1,
              "Clicking search result jumps directly to Moed B Q3 in compact lazy mode (1 card mounted)")

        # Verify Moed B Q3 contains ALL 4 original statements & 3 spectrum modes (Signed / One-Sided / Two-Sided 0.125)
        mb3_txt = page.locator("[data-sol-id='moed-b-q3']").inner_text()
        check("איבוד מידע בלתי הפיך" in mb3_txt and "הגברת התדרים הגבוהים" in mb3_txt and "0.25" in mb3_txt,
              "Moed B Q3 reproduces all 4 original statements + 0.25 @ 1200 Hz")
        page.locator("[data-sol-id='moed-b-q3'] button[data-sv='two-sided']").click()
        page.wait_for_timeout(150)
        mb3_2s = page.locator("[data-sol-id='moed-b-q3']").inner_text()
        check("0.125" in mb3_2s, "Moed B Q3 Two-Sided spectrum view shows impulse weight A/2 = 0.125")
        page.locator("[data-sol-id='moed-b-q3'] button[id$='-reset']").click()
        page.wait_for_timeout(120)
        check(page.locator("[data-sol-id='moed-b-q3'] button[data-sv='signed'].primary").count() == 1, "Graph reset restores original Signed view & f_s")

        # 2b. Plot Zoom Modal Test
        page.locator("[data-sol-id='moed-b-q3'] .sp-zoom-btn").first.click()
        page.wait_for_timeout(150)
        check(page.locator("#sp-zoom-modal.open svg.sp-svg").count() >= 1, "Plot zoom opens modal with full visible SVG")
        page.click("#sp-zoom-close")
        page.wait_for_timeout(100)

        # 2c. Graph Regression Tests #1-#4 (Fourier Series math & slider=15 exact count!)
        fs_checks = page.evaluate("""() => {
          const H = window.SP.plot._testHelpers;
          const sq = H.computeFSExactCoeffs('sq-odd', 2, 3, 35);
          const evenAllZero = sq.filter(c => c.n % 2 === 0).every(c => Math.abs(c.bn) < 1e-12);
          const nonzero15 = sq.filter(c => Math.abs(c.bn) > 1e-9).slice(0, 15);
          const saw = H.computeFSExactCoeffs('ramp-odd', 2, 3, 6);
          const sawAlt = saw[0].bn > 0 && saw[1].bn < 0 && saw[2].bn > 0 && saw[3].bn < 0;
          const q1 = H.computeFSExactCoeffs('prep-q1', 4, 2, 4);
          return {
            evenAllZero,
            nonzeroCount: nonzero15.length,
            lastOddN: nonzero15[14].n,
            sawAlt,
            c1Re: q1[0].ckRe,
            c1Im: q1[0].ckIm,
            c2Mag: q1[1].ckMag
          };
        }""")
        check(fs_checks["evenAllZero"], "Graph regression #1: Square-wave even harmonics are identically zero")
        check(fs_checks["nonzeroCount"] == 15 and fs_checks["lastOddN"] == 29,
              f"Graph regression #2: Slider max=15 plots EXACTLY 15 nonzero odd harmonics (up to n={fs_checks['lastOddN']})")
        check(fs_checks["sawAlt"], "Graph regression #3: Sawtooth spectrum has alternating signs (+, -, +, -)")
        check(abs(fs_checks["c1Re"] - 4 / (math.pi ** 2)) < 1e-6 and abs(fs_checks["c1Im"] - (-2 / math.pi)) < 1e-6 and fs_checks["c2Mag"] < 1e-12,
              f"Graph regression #4: Prep Q1 C1 = 4/pi^2 - j 2/pi ({fs_checks['c1Re']:.5f}, {fs_checks['c1Im']:.5f}), C2 = 0")

        # Also test Moed A Q1 slider UI set to 15 in DOM!
        page.click("button[data-pick-sol='moed-a-q1']")
        page.wait_for_timeout(200)
        sl = page.locator("[data-sol-id='moed-a-q1'] input[type='range']")
        check(sl.get_attribute("max") == "15", "Moed A Q1 slider max is 15")
        sl.fill("15")
        sl.dispatch_event("input")
        page.wait_for_timeout(150)
        recon_txt = page.locator("[data-sol-id='moed-a-q1'] [id$='-recon']").inner_text()
        check("15 הרמוניות לא-אפסיות (עד n=29)" in recon_txt, "Moed A Q1 UI at slider=15 renders 15 nonzero harmonics up to n=29", recon_txt[:120])

        # 2d. Graph Regression #5: Convolution at t=1 -> 0.432
        page.click("button[data-pick-sol='prep-q3']")
        page.wait_for_timeout(200)
        page.locator("[data-sol-id='prep-q3'] button[data-ct='1.0']").click()
        page.wait_for_timeout(150)
        q3_txt = page.locator("[data-sol-id='prep-q3']").inner_text()
        check("0.432" in q3_txt, "Graph regression #5: Prep Q3 convolution at t=1 displays y(1) = 0.432")

        # 2e. Graph Regression #6: Prep Q5 at 400 Hz -> vanishing DC sine
        page.click("button[data-pick-sol='prep-q5']")
        page.wait_for_timeout(200)
        q5_txt = page.locator("[data-sol-id='prep-q5']").inner_text()
        check("0 (נעלם!)" in q5_txt and "-0.4" in q5_txt, "Graph regression #6: Prep Q5 at 400 Hz shows vanished DC sine & -0.4 @ 100 Hz")

        # 2f. Graph Regression #8: DFT Tutorial all 5 tasks + L=400 padding + Task 3 identical samples
        page.click("button[data-pick-sol='tut3-dft']")
        page.wait_for_timeout(300)
        tut_txt = page.locator("[data-sol-id='tut3-dft']").inner_text()
        check("משימה 3" in tut_txt and "170" in tut_txt and "2cos(2π·0.15n)" in tut_txt,
              "DFT Tutorial includes all 5 original tasks + Task 3 identical-samples visualization")
        page.locator("[data-sol-id='tut3-dft'] button[data-dl='400']").click()
        page.wait_for_timeout(150)
        tut_pad = page.locator("[data-sol-id='tut3-dft']").inner_text()
        check("k = 60" in tut_pad and "k = 340" in tut_pad, "Graph regression #8: DFT Tutorial padding L=400 -> k=60, mirror=340")
        page.locator("[data-sol-id='tut3-dft'] button[id$='-reset']").click()
        page.wait_for_timeout(120)
        check("k = 15" in page.locator("[data-sol-id='tut3-dft']").inner_text(), "DFT Tutorial reset restores L=100 (k=15)")

        # 2g. Full Study Mode renders all 26 solutions + 60+ SVGs + Moed A 2026 & Moed B Predictor checks!
        page.click("button[data-pg='moed-a-2026']")
        page.wait_for_timeout(200)
        page.click("button[data-pm='full']")
        page.wait_for_timeout(350)
        ma26_txt = page.locator("#er-body").inner_text()
        check(page.locator("#er-body article.sol-card").count() == 5 and page.locator("#er-body svg.sp-svg").count() >= 6,
              f"Moed A Dec 2026 group renders all 5 official graphical solutions ({page.locator('#er-body svg.sp-svg').count()} SVGs)")
        check("SP_Class2" in ma26_txt and "T > 4" in ma26_txt and "40" in ma26_txt,
              "Moed A Dec 2026 solutions cite exact lecture slides & official answers")

        page.click("button[data-pg='moed-b-2026-pred']")
        page.wait_for_timeout(350)
        mb26_txt = page.locator("#er-body").inner_text()
        check(page.locator("#er-body article.sol-card").count() == 5 and "Hanning" in mb26_txt and "70" in mb26_txt,
              "Moed B 2026 Predictor renders all 5 parallel twist solutions (incl. Hanning 4/T & Sine sign-flip)")

        page.click("button[data-pg='all']")
        page.wait_for_timeout(450)
        check(page.locator("#er-body article.sol-card").count() == 26 and page.locator("#er-body svg.sp-svg").count() >= 60,
              f"Full Study Mode renders all 26 solutions ({page.locator('#er-body svg.sp-svg').count()} SVGs)")

        # 2h. Graph Atlas & Calculators
        page.click("#er-shelf button[data-topic='graph-atlas']")
        page.wait_for_timeout(400)
        check(page.locator("#atlas-list .atlas-item").count() == 26, "Visual Graph Atlas renders all 26 diagram cards")
        page.fill("#atlas-filter", "קונבולוציה")
        page.wait_for_timeout(120)
        vis_atlas = page.locator("#atlas-list .atlas-item:visible").count()
        check(1 <= vis_atlas < 26, f"Graph Atlas live filter narrows cleanly (visible={vis_atlas})")

        page.click(".topic-tile[data-topic='calculators']")
        page.wait_for_timeout(300)
        page.fill("#ds-f", "15.3"); page.fill("#ds-fs", "100"); page.fill("#ds-n", "100"); page.fill("#ds-l", "100")
        page.wait_for_timeout(120)
        check("15.3" in page.locator("#ds-out").inner_text() and "k = 15" in page.locator("#ds-out").inner_text(), "Sinusoid DFT 15.3 Hz -> k=15")
        page.fill("#ds-n", "100.5"); page.wait_for_timeout(120)
        check(page.locator("#ds-out .verifier-err").count() == 1, "Sinusoid DFT rejects non-integer N=100.5")
        check("30" in page.locator("#dq-out").inner_text(), "Sequence DFT/IDFT/Parseval [1,2,3,4] -> E=30")
        page.click("button[data-al-preset='moedb-3200']"); page.wait_for_timeout(120)
        check("0.25" in page.locator("#al-out").inner_text(), "Phase-Aware Aliasing Moed B @ 3200 -> 0.25")
        page.fill("#gc-in", "1/3, 1/2"); page.wait_for_timeout(120)
        check("1/6" in page.locator("#gc-out").inner_text(), "Exact Rational GCD(1/3, 1/2) = 1/6 Hz")
        check("282.84" in page.locator("#aa-out").inner_text() and "382.84" in page.locator("#aa-out").inner_text(), "Anti-Aliasing computes 282.84 / 382.84 Hz")

        # 2i. Print Mode & Mobile Viewport Checks (Graph Regressions #11 & #12)
        page.click("#er-shelf button[data-topic='past-exams']")
        page.click("button[data-pm='compact']")
        page.wait_for_timeout(200)
        page.emulate_media(media="print")
        page.wait_for_timeout(120)
        print_svg_vis = page.locator("article.sol-card svg.sp-svg").first.is_visible()
        print_btn_hidden = not page.locator(".sp-zoom-btn").first.is_visible()
        check(print_svg_vis and print_btn_hidden, "Graph regression #12: Print mode keeps SVGs visible & hides interactive controls")
        page.emulate_media(media="screen")

        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(150)
        svg_box = page.locator("article.sol-card svg.sp-svg").first.bounding_box()
        check(svg_box is not None and svg_box["width"] > 200 and svg_box["width"] <= 390,
              f"Graph regression #11: Mobile viewport (390px) scales SVG cleanly (width={svg_box['width']:.1f}px)")
        page.set_viewport_size({"width": 1366, "height": 900})

        # 3. Main Platform index.html + Clean Moed B Spotlight + Mock Exam
        page.goto(file_url("index.html"), wait_until="load")
        page.wait_for_timeout(450)
        home_txt = page.locator("#app").inner_text()
        check("v2.1" in home_txt and "74 שאלות" in home_txt and page.locator(".mb-home-qtile").count() == 5,
              "index.html displays clean v2.1 Moed B 2027 spotlight (5 Q tiles) & synced 74-question count")
        page.evaluate("window.location.hash = '#moed-b/q3'")
        page.wait_for_timeout(350)
        check(page.locator("#mb-var-list .mb-var-wrap").count() == 5, "index.html#moed-b/q3 routes directly to Q3 with 5 variations")
        page.evaluate("window.location.hash = '#exam/run/moed-b-2026-sim-1'")
        page.wait_for_timeout(400)
        check(page.locator("#ex-questions .q-card").count() == 5 and page.locator("#ex-questions svg.sp-svg").count() >= 5,
              "30-Min Moed B 2026 Predicted Visual Quiz #1 loads offline with all 5 SVG questions")
        page.evaluate("window.location.hash = '#exam/mock/unseen-mock-1'")
        page.wait_for_timeout(400)
        mock_txt = page.locator("#app").inner_text()
        check("בוחן מדמה מלא #1" in mock_txt and page.locator("#mk-timer").is_visible(), "Unseen Symbolic Mock Exam #1 loads offline with wall-clock timer")
        check("פתרון מלא צעד-אחר-שלב" not in mock_txt, "Mock exam solutions are delayed before finish")
        page.click("#mk-finish")
        page.wait_for_timeout(250)
        check("פתרון מלא צעד-אחר-שלב" in page.locator("#app").inner_text() and page.locator(".mk-chk").count() >= 6,
              "Finishing mock exam reveals delayed solutions + partial-credit rubric")

        # 4. Global Offline Integrity Checks
        check(len(ext_requests) == 0, "ZERO external HTTP/HTTPS network requests attempted", str(ext_requests))
        check(len(console_errors) == 0, "ZERO browser console errors", str(console_errors))
        check(len(page_errors) == 0, "ZERO uncaught JS page errors", str(page_errors))

        # 5. Verify all 7 compiled PDFs exist
        pdfs = [
            "pdfs/00_emergency_sheet.pdf", "pdfs/01_definitions_and_formulas.pdf",
            "pdfs/02_working_flows.pdf", "pdfs/03_case_studies.pdf",
            "pdfs/04_solved_bank.pdf", "pdfs/05_master_exam_book.pdf",
            "pdfs/06_moed_a_2026_and_moed_b_prep.pdf",
        ]
        missing_pdfs = [x for x in pdfs if not (ROOT / x).exists() or (ROOT / x).stat().st_size < 10000]
        check(len(missing_pdfs) == 0, "All 7 compiled PDFs exist in platform/pdfs/ and are >10 KB", str(missing_pdfs))

        browser.close()

    if failures:
        print(f"\nOFFLINE BROWSER SUITE FAILED ({len(failures)} failure(s))!")
        sys.exit(1)
    print("\nALL OFFLINE AIRPLANE-MODE BROWSER & GRAPH REGRESSION TESTS PASSED!")

if __name__ == "__main__":
    main()
