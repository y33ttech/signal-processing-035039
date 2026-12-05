# Automated Airplane-Mode (file:// + offline=True) Browser Verification Suite
# Usage: python platform/tools/test-offline-browser.py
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
    print("=== Running Offline Airplane-Mode Browser Verification (file:// + offline=True) ===")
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
        page.wait_for_timeout(300)
        check("035039" in page.title(), "START-HERE.html loads via file:// offline")
        hrefs = page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))")
        missing_files = [h for h in hrefs if not h.startswith("#") and not (ROOT / h).exists()]
        check(len(missing_files) == 0, "All links in START-HERE.html resolve to real files on disk", str(missing_files))

        # 2. exam.html (Standalone Exam Room)
        page.goto(file_url("exam.html"), wait_until="load")
        page.wait_for_timeout(500)
        check(page.locator(".topic-tile").count() == 9, f"exam.html renders 9 problem-solving topic tiles (got {page.locator('.topic-tile').count()})")
        check(page.locator("#er-search").is_visible(), "exam.html global search input (#er-search) is visible")

        # Test Live Search queries in real browser DOM
        for q, expect_sub in [("parseval dft", "פרסוול"), ("x(0)", "X(0)"), ("מועד ב 3", "מועד ב")]:
            page.fill("#er-search", q)
            page.wait_for_timeout(150)
            res_text = page.locator("#er-body").inner_text()
            check(expect_sub in res_text, f"Live search '{q}' returns expected result containing '{expect_sub}'", res_text[:120])
        page.fill("#er-search", "")
        page.wait_for_timeout(120)

        # Open DFT workspace & verify KaTeX rendered + normalization panel
        page.click(".topic-tile[data-topic='dft']")
        page.wait_for_timeout(350)
        katex_cnt = page.locator(".katex").count()
        body_txt = page.locator("#er-body").inner_text()
        check(katex_cnt >= 15, f"DFT workspace renders local KaTeX formulas ({katex_cnt} elements)")
        check("הרצאה 6" in body_txt and "תרגול 3" in body_txt, "DFT workspace displays permanent Lecture 6 vs Tutorial 3 normalization panel")

        # Open Concepts Encyclopedia & verify 24 cards
        page.click("#er-shelf button[data-topic='concepts']")
        page.wait_for_timeout(250)
        concept_cnt = page.locator("#er-body .sp-box").count()
        check(concept_cnt == 24, f"Concepts Encyclopedia renders all 24 True/False cards (got {concept_cnt})")

        # Open Past Quizzes & Prep Graphical Solutions & verify all 16 cards + SVGs + interactive controls
        page.click("#er-shelf button[data-topic='past-exams']")
        page.wait_for_timeout(500)
        sol_cards = page.locator("#er-body article.sol-card").count()
        svg_cnt = page.locator("#er-body svg.sp-svg").count()
        check(sol_cards == 16, f"Past Quizzes & Prep renders all 16 7-part graphical solutions (got {sol_cards})")
        check(svg_cnt >= 35, f"Graphical solutions render local engineering SVG figures ({svg_cnt} SVGs)")

        # Verify Prep Q5 vanishing sine & separated Q6/Q7 cards exist
        past_txt = page.locator("#er-body").inner_text()
        check("0.6" in past_txt and "נעלם" in past_txt, "Prep Q5 explicitly documents vanishing 400 Hz sine (0.6 sin(2pi n)=0)")
        check(page.locator("[data-sol-id='prep-q6']").count() == 1 and page.locator("[data-sol-id='prep-q7']").count() == 1, "Prep Q6 and Prep Q7 are cleanly separated into distinct solution cards")

        # Test interactive DFT zero-padding L=400 inside tut3-dft graphical solution -> k=60, k=340
        page.locator("[data-sol-id='tut3-dft'] button[data-dl='400']").click()
        page.wait_for_timeout(200)
        tut_txt = page.locator("[data-sol-id='tut3-dft']").inner_text()
        check("k = 60" in tut_txt and "k = 340" in tut_txt, "Interactive DFT Tutorial zero-padding L=400 updates peaks to k=60 & mirror k=340")

        # Test Quick Answer vs Full Graphical Derivation mode toggle
        page.click("button[data-pm='quick']")
        page.wait_for_timeout(250)
        check(page.locator("#er-body svg.sp-svg").count() == 0 and page.locator("button[data-expand-sol]").count() == 16, "Quick Answer mode collapses graphs for 5-second exam lookup")
        page.locator("button[data-expand-sol='prep-q3']").click()
        page.wait_for_timeout(250)
        check(page.locator("[data-sol-id='prep-q3'] svg.sp-svg").count() == 4, "Expanding Prep Q3 reveals all 4 convolution SVGs (x, h, moving overlap, y)")

        # Open Searchable Visual Graph Atlas & test live filtering
        page.click("#er-shelf button[data-topic='graph-atlas']")
        page.wait_for_timeout(450)
        check(page.locator("#atlas-list .atlas-item").count() == 16, "Visual Graph Atlas renders all 16 diagram cards")
        page.fill("#atlas-filter", "קונבולוציה")
        page.wait_for_timeout(150)
        vis_atlas = page.locator("#atlas-list .atlas-item:visible").count()
        check(vis_atlas >= 1 and vis_atlas < 16, f"Graph Atlas live filter narrows to matching diagrams (visible={vis_atlas})")

        # Open Calculators workspace & test real computations + invalid input rejection
        page.click(".topic-tile[data-topic='calculators']")
        page.wait_for_timeout(350)

        # 2a. Sinusoid DFT: 15.3 Hz @ fs=100, N=100, L=100 -> theoretical 15.30, peak k=15
        page.fill("#ds-f", "15.3")
        page.fill("#ds-fs", "100")
        page.fill("#ds-n", "100")
        page.fill("#ds-l", "100")
        page.wait_for_timeout(150)
        dft_out = page.locator("#ds-out").inner_text()
        check("15.3" in dft_out and "k = 15" in dft_out, "Sinusoid DFT computes off-grid 15.3 Hz -> theoretical 15.3, peak k=15", dft_out[:220])

        # 2b. Sinusoid DFT rejects invalid non-integer N=100.5 explicitly
        page.fill("#ds-n", "100.5")
        page.wait_for_timeout(150)
        dft_err = page.locator("#ds-out").inner_text()
        check(page.locator("#ds-out .verifier-err").count() == 1, "Sinusoid DFT rejects non-integer N=100.5 with visible error box", dft_err[:120])
        page.fill("#ds-n", "100")

        # 2c. Sequence DFT/IDFT/Parseval: default [1,2,3,4] -> X[0]=10, E=30
        seq_out = page.locator("#dq-out").inner_text()
        check("30" in seq_out and "10" in seq_out, "Sequence DFT/IDFT/Parseval computes [1,2,3,4] -> X[0]=10, E=30", seq_out[:140])

        # 2d. Phase-Aware Signed Aliasing: Moed B Q3 @ 3200 Hz preset -> +0.25 sin(1200)
        page.click("button[data-al-preset='moedb-3200']")
        page.wait_for_timeout(150)
        alias_out = page.locator("#al-out").inner_text()
        check("0.25" in alias_out and "1200" in alias_out and ("התנגשות" in alias_out or "סימן" in alias_out), "Phase-Aware Aliasing reproduces Moed B Q3 @ 3200 Hz -> +0.25 @ 1200 Hz", alias_out[:160])

        # 2e. Exact Rational GCD: 1/3, 1/2 -> 1/6 Hz, T0=6 s
        page.fill("#gc-in", "1/3, 1/2")
        page.wait_for_timeout(150)
        gcd_out = page.locator("#gc-out").inner_text()
        check("1/6" in gcd_out and "6" in gcd_out, "Exact Rational GCD computes GCD(1/3, 1/2) = 1/6 Hz, T0=6 s", gcd_out[:140])

        # 2f. Anti-Aliasing: default fc=100, B=60, A=90 -> f_stop=282.8427, f_s>382.8427
        aa_out = page.locator("#aa-out").inner_text()
        check("282.84" in aa_out and "382.84" in aa_out, "Anti-Aliasing computes f_stop=282.8427 Hz, f_s>382.8427 Hz", aa_out[:140])

        # 3. Main Platform index.html + Unseen Symbolic Mock Exam flow
        page.goto(file_url("index.html"), wait_until="load")
        page.wait_for_timeout(450)
        check(page.locator("#app").inner_text().strip() != "", "index.html renders main dashboard offline")
        page.evaluate("window.location.hash = '#exam/mock/unseen-mock-1'")
        page.wait_for_timeout(450)
        mock_txt = page.locator("#app").inner_text()
        check("בוחן מדמה מלא #1" in mock_txt and page.locator("#mk-timer").is_visible(), "Unseen Symbolic Mock Exam #1 loads offline with wall-clock timer")
        check(page.locator(".katex").count() >= 10, f"Mock Exam #1 renders local KaTeX ({page.locator('.katex').count()} elements)")
        check("פתרון מלא צעד-אחר-שלב" not in mock_txt, "Mock exam solutions are delayed/hidden until finish is clicked")
        page.click("#mk-finish")
        page.wait_for_timeout(300)
        graded_txt = page.locator("#app").inner_text()
        check("פתרון מלא צעד-אחר-שלב" in graded_txt and page.locator(".mk-chk").count() >= 6, "Finishing mock exam reveals delayed solutions + interactive partial-credit rubric")

        # 4. Global Offline Integrity Checks
        check(len(ext_requests) == 0, "ZERO external HTTP/HTTPS network requests attempted", str(ext_requests))
        check(len(console_errors) == 0, "ZERO browser console errors", str(console_errors))
        check(len(page_errors) == 0, "ZERO uncaught JS page errors", str(page_errors))

        # 5. Verify all 6 compiled PDFs exist and are non-empty
        pdfs = [
            "pdfs/00_emergency_sheet.pdf",
            "pdfs/01_definitions_and_formulas.pdf",
            "pdfs/02_working_flows.pdf",
            "pdfs/03_case_studies.pdf",
            "pdfs/04_solved_bank.pdf",
            "pdfs/05_master_exam_book.pdf",
        ]
        missing_pdfs = [x for x in pdfs if not (ROOT / x).exists() or (ROOT / x).stat().st_size < 10000]
        check(len(missing_pdfs) == 0, "All 6 compiled PDFs exist in platform/pdfs/ and are >10 KB", str(missing_pdfs))

        browser.close()

    if failures:
        print(f"\nOFFLINE BROWSER SUITE FAILED ({len(failures)} failure(s))!")
        sys.exit(1)
    print("\nALL OFFLINE AIRPLANE-MODE BROWSER TESTS PASSED!")

if __name__ == "__main__":
    main()
