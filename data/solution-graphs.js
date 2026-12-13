/* ==========================================================================
   Structured Graphical Solutions Bank (16 Canonical Complete Solutions)
   - Preserves EXACT original wording & all subquestions from Moed A, Moed B,
     Questions_bohan.pdf (Q1-Q7), and tutorial3_student.pdf (Tasks 1-5).
   - Separates Original Question (השאלה המקורית) from Expanded Learning
     Notes (הרחבה לתרגול).
   - Verified intermediate algebra (Prep Q1 C_k & C_1, Moed A Q1 substitution,
     Prep Q5 vanishing sine, Moed B Q3 signed collision).
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.graphicalSolutions = [
    /* ===================== MOED A (Dec 2026 — ACTUAL QUIZ!) ===================== */
    {
      id: "moed-a-2026-q1",
      group: "moed-a-2026",
      groupTitle: "בוחן מועד א' — דצמבר 2026 (הבוחן שהיה! · 30 דק' · 5 שאלות)",
      shortLabel: "מועד א' 2026 · ש' 1",
      shortTopic: "טור פורייה |cₖ|",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "מועד א' (דצמבר 2026) — שאלה 1: ספקטרום הגודל |cₖ| ואובדן פאזה",
      source: "Bohan_1 Moed A 2027.pdf Q1 · SP_Class2 Slides 19–25, 30",
      question: R`הגרף הוא $|c_k|$ של אות שמחזורו שנייה ($T=1\,\mathrm{s}$). יש קווים רק ב-$k=\pm 3$, וגובה כל אחד מהם $1/2$.<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>זה בהכרח $\cos(6\pi t)$. לסינוס אין קווים ב-$\pm 3$.</li>
          <li>האמפליטודה היא $1$, והפאזה לא ידועה. גם סינוס טהור נותן את הגרף הזה.</li>
          <li>האמפליטודה היא $1/2$, כי זה גובה הקו.</li>
          <li>התדר הוא $1$ הרץ, כי זה המרווח בין קווי הטור.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ב'.</strong> גובה כל קו דו-צדדי הוא $|c_{\pm 3}| = A/2 = 1/2 \implies \mathbf{A = 1}$. ספקטרום גודל $|c_k|$ <strong>זורק את הפאזה</strong>, ולכן גם $\sin(6\pi t)$ וגם $\cos(6\pi t + \varphi)$ נותנים את אותו גרף בדיוק! התדר הוא $f = k/T = \mathbf{3\,\mathrm{Hz}}$ (ולא $1\,\mathrm{Hz}$).`,
      strategy: R`<ul>
        <li><strong>מקורות בשקפי ההרצאה:</strong>
          <ul>
            <li><code>SP_Class2_FourierSeriesUD.pdf</code> <strong>שקפים 20, 22 (נוסחאות אוילר וטור מרוכב):</strong>
              $$\cos(2\pi f_0 k t) = \frac{e^{j2\pi f_0 k t} + e^{-j2\pi f_0 k t}}{2} \implies c_{\pm k} = \frac{1}{2}, \qquad \sin(2\pi f_0 k t) = \frac{e^{j2\pi f_0 k t} - e^{-j2\pi f_0 k t}}{2j} \implies c_{\pm k} = \mp\frac{j}{2}$$</li>
            <li><code>SP_Class2</code> <strong>שקפים 24–25 (אמפליטודה ופאזה דו-צדדית):</strong> $|c_k| = \frac{1}{2}\sqrt{a_k^2 + b_k^2} = \frac{A_k}{2}$ — גודל המודולוס תלוי רק באמפליטודה ואינו רגיש לפאזה!</li>
            <li><code>SP_Class2</code> <strong>שקף 30 (פרסוול):</strong> $P = \sum_{k=-\infty}^{\infty}|c_k|^2 = (1/2)^2 + (1/2)^2 = 1/2 = A^2/2$.</li>
          </ul></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>חישוב התדר:</strong> זמן המחזור שנבחר הוא $T=1\,\mathrm{s} \implies f_0 = 1/T = 1\,\mathrm{Hz}$ (זהו המרווח בין קווי הטור!). הקווים מופיעים ב-$k=\pm 3$, לכן התדר האמיתי של הטון הוא $f = 3\cdot f_0 = \mathbf{3\,\mathrm{Hz}}$ ($\omega = 6\pi$).</li>
        <li><strong>חישוב האמפליטודה:</strong> בייצוג דו-צדדי, גל סינוסואידלי $A\cos(6\pi t + \varphi)$ מתפצל לשני קווים ב-$k=\pm 3$ בגובה $|c_{\pm 3}| = A/2$. כאן $A/2 = 1/2 \implies \mathbf{A = 1}$.</li>
        <li><strong>למה הפאזה אינה ידועה?</strong> עבור $\sin(6\pi t) = \cos(6\pi t - \pi/2)$: $c_{+3} = -\frac{j}{2},\; c_{-3} = +\frac{j}{2}$, ולכן $|c_{+3}| = |c_{-3}| = \mathbf{1/2}$ — זהה לחלוטין לקוסינוס!</li>
        <li><strong>פסילת שאר התשובות:</strong>
          <ul>
            <li><strong>(א) שגויה:</strong> גם לסינוס יש קווים ב-$k=\pm 3$ בגובה $1/2$ (רק הפאזה שונה: $\mp 90^\circ$).</li>
            <li><strong>(ג) שגויה:</strong> $1/2$ הוא חצי מהאמפליטודה (בגלל הפיצול ל-$\pm k$).</li>
            <li><strong>(ד) שגויה:</strong> $1\,\mathrm{Hz}$ הוא $f_0=1/T$ (מרווח הקווים), לא תדר הטון ($3\,\mathrm{Hz}$).</li>
          </ul></li>
        <li><strong>איך זה יכול להשתנות במועד ב'?</strong>
          <ul>
            <li><strong>שינוי מחזור $T \ne 1\,\mathrm{s}$</strong> (למשל $T=2\,\mathrm{s}, k=\pm 4 \implies f = 4/2 = 2\,\mathrm{Hz}$, וגובה קו $1.5 \implies A = 3$!).</li>
            <li><strong>הוספת קו DC ב-$k=0$:</strong> קו ב-$k=0$ בגובה $c_0=2$ הוא ה-DC <em>כמות שהוא</em> ($+2$, <strong>לא</strong> מכפילים ב-2!).</li>
            <li><strong>בקשת הספק ממוצע לפי פרסוול (שקף 30):</strong> $P = c_0^2 + 2|c_k|^2$.</li>
            <li><strong>הצגת גרף פאזה $\angle c_k$ בנוסף ל-$|c_k|$:</strong> $0^\circ \implies \cos$, ואילו $-90^\circ$ ב-$+k$ ו-$+90^\circ$ ב-$-k \implies +\sin$.</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>להגיד שהאמפליטודה היא $1/2$ כי זה גובה העמוד (בספקטרום דו-צדדי האמפליטודה היא תמיד <strong>פי 2 מגובה כל קו</strong> עבור $k\ne 0$!).</li>
        <li>לשכוח שמחזור $T\ne 1$ משנה את תדר הטון ל-$f = k/T$ (לא $k$ בהרץ!).</li>
      </ul>`,
      figure: { type: "fs-magnitude-stem", T: 1, kmax: 5, stems: [{ k: -3, mag: 0.5 }, { k: 3, mag: 0.5 }], interactive: true }
    },

    {
      id: "moed-a-2026-q2",
      group: "moed-a-2026",
      groupTitle: "בוחן מועד א' — דצמבר 2026 (הבוחן שהיה! · 30 דק' · 5 שאלות)",
      shortLabel: "מועד א' 2026 · ש' 2",
      shortTopic: "התמרת מלבן sinc",
      topicId: "ft",
      arch: "T3",
      priority: "P0",
      title: "מועד א' (דצמבר 2026) — שאלה 2: מלבן ממורכז X(f)=AB·sinc(fB) ודואליות",
      source: "Bohan_1 Moed A 2027.pdf Q2 · SP_Class3 Slides 7, 11–13, 20",
      question: R`זה $X(f)$ של מלבן ממורכז. הנקודה הירוקה היא $X(0)=2$, והקווים המקווקווים האדומים הם האפסים הראשונים ב-$f=\pm 1\,\mathrm{Hz}$.<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>רוחב המלבן שנייה אחת וגובהו $2$. אם מכפילים את הרוחב, האפס הראשון זז ל-$0.5$ הרץ ו-$X(0)$ מוכפל.</li>
          <li>רוחב המלבן שנייה אחת וגובהו $2$. אם מכפילים את הרוחב, האפס הראשון זז ל-$2$ הרץ.</li>
          <li>רוחב המלבן $2$ שניות וגובהו $1$. האפס הראשון ב-$\pm 1$ הרץ שייך לגובה, לא לרוחב.</li>
          <li>רוחב המלבן $0.5$ שניות וגובהו $4$. מלבן רחב יותר בזמן נותן $\mathrm{sinc}$ רחב יותר בתדר.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: א'.</strong> האפס הראשון של $\mathrm{sinc}(fB)$ נמצא ב-$1/B = 1\,\mathrm{Hz} \implies \mathbf{B=1\,\mathrm{s}}$. השיא $X(0) = A\cdot B = 2 \implies \mathbf{A=2}$. הכפלת הרוחב ($B\to 2B$) מכפילה את השטח $X(0)\to 4$ ומקרבת את האפס הראשון ל-$1/(2B) = \mathbf{0.5\,\mathrm{Hz}}$ (רחב בזמן $\iff$ צר בתדר!).`,
      strategy: R`<ul>
        <li><strong>מקורות בשקפי ההרצאה:</strong>
          <ul>
            <li><code>SP_Class3_FT2.pdf</code> <strong>שקף 11 (דוגמה #1 — אות מלבני):</strong>
              $$X(f) = \int_{-B/2}^{B/2} A e^{-j2\pi f t}\,dt = A B\,\mathrm{sinc}(f B), \qquad X(0) = A B, \qquad f_{\text{zero},1} = \pm\frac{1}{B}$$</li>
            <li><code>SP_Class3</code> <strong>שקפים 7, 12–13 (שאלת חזרה ותכונת שינוי סקלה / Inverse Spreading):</strong>
              $$\mathcal{F}\{x(\alpha t)\} = \frac{1}{|\alpha|}X\!\left(\frac{f}{\alpha}\right)$$
              מלבן רחב יותר בזמן ($\alpha < 1$) $\implies$ $\mathrm{sinc}$ <strong>צר יותר</strong> בתדר וגבוה יותר ב-$f=0$!</li>
          </ul></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>חילוץ הרוחב $B$:</strong> האפסים של $\mathrm{sinc}(fB) = \frac{\sin(\pi f B)}{\pi f B}$ הם ב-$fB = \pm 1, \pm 2, \dots \implies$ האפס הראשון ב-$f_1 = 1/B$. מהגרף $f_1 = 1\,\mathrm{Hz} \implies \mathbf{B = 1\,\mathrm{s}}$.</li>
        <li><strong>חילוץ הגובה $A$:</strong> $X(0) = \int_{-\infty}^{\infty} x(t)\,dt = A\cdot B = 2 \implies A = 2/1 = \mathbf{2}$.</li>
        <li><strong>הכפלת הרוחב ($B' = 2B = 2\,\mathrm{s}$, אותו גובה $A=2$):</strong>
          $$X'(0) = A\cdot 2B = 4 \text{ (מוכפל!)}, \qquad f_1' = \frac{1}{2B} = \mathbf{0.5\,\mathrm{Hz}} \text{ (נקטן בחצי!)}.$$</li>
        <li><strong>פסילת שאר התשובות:</strong> (ב) הפכה את כיוון הדואליות ($2\,\mathrm{Hz}$ במקום $0.5\,\mathrm{Hz}$); (ג) החליפה בין $A$ ל-$B$ (מיקום האפס תלוי <em>רק</em> ב-$B$!); (ד) טענה שמלבן רחב נותן sinc רחב — הפוך מדואליות!</li>
        <li><strong>איך זה יכול להשתנות במועד ב'?</strong>
          <ul>
            <li><strong>חציית הרוחב ($B\to B/2$)</strong> או מספרים חדשים (למשל אפסים ב-$\pm 2\,\mathrm{Hz} \implies B=0.5\,\mathrm{s}$, ו-$X(0)=3 \implies A=6$!).</li>
            <li><strong>מלבן מוזז בזמן $x(t-t_0)$</strong> (<code>SP_Class4</code> שקפים 3–4): $|X(f)|$ אינו משתנה כלל — רק מתווספת פאזה לינארית $e^{-j2\pi f t_0}$!</li>
            <li><strong>שמירה על שטח/אנרגיה קבועה (<code>SP_Class3</code> שקף 20):</strong> מכפילים $B$ ומקטינים $A$ — ה-$\mathrm{sinc}$ נעשה צר יותר ולכן <em>יותר</em> אנרגיה מתרכזת סביב $f=0$.</li>
            <li><strong>פונקציה דועכת $e^{-\lambda|t|} \leftrightarrow \frac{2\lambda}{\lambda^2+(2\pi f)^2}$</strong> (<code>SP_Class3</code> שקפים 15–16): הכפלת $\lambda$ מקטינה זמן חצי-ערך פי 2 ומגדילה רוחב סרט פי 2!</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לטעות ולחשוב שהאפס הראשון תלוי בגובה $A$ או שהגדלת רוחב המלבן מרחיבה את ה-$\mathrm{sinc}$ בתדר.</li>
      </ul>`,
      figure: { type: "rect-sinc-ft", B: 1, A: 2, fmax: 3, interactive: true }
    },

    {
      id: "moed-a-2026-q3",
      group: "moed-a-2026",
      groupTitle: "בוחן מועד א' — דצמבר 2026 (הבוחן שהיה! · 30 דק' · 5 שאלות)",
      shortLabel: "מועד א' 2026 · ש' 3",
      shortTopic: "רזולוציה 2/T < Δf",
      topicId: "windowing",
      arch: "T4b",
      priority: "P0",
      title: "מועד א' (דצמבר 2026) — שאלה 3: הפרדת שני קוסינוסים (10 ו-10.5 Hz) — כלל 2/T < Δf!",
      source: "Bohan_1 Moed A 2027.pdf Q3 · SP_Class4 Slides 17–22, 24–27 · SP_Class6 Slides 18–24",
      question: R`קוסינוס של $10$ הרץ בחלון של שנייה ($T=1\,\mathrm{s}$). העקומה היא $|X(f)|$ (אפסים אדומים ב-$9\,\mathrm{Hz}$ וב-$11\,\mathrm{Hz}$). הקו המקווקו הכתום הוא קוסינוס שני, ב-$10.5$ הרץ, באותה אמפליטודה. קצב הדגימה גבוה, ושני התדרים כבר בתוך התחום.<br>
        <strong>מה מפריד ביניהם?</strong>
        <ol type="א">
          <li>להכפיל את קצב הדגימה, בלי להאריך את הרשומה.</li>
          <li>לרפד את הרשומה הזו באפסים.</li>
          <li>רשומה של שתי שניות, כי הרזולוציה היא $1/T$.</li>
          <li>רשומה ארוכה מ-$4$ שניות.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ד' ($T > 4\,\mathrm{s}$)!</strong> האפסים הם ב-$9$ ו-$11\,\mathrm{Hz}$, כלומר רוחב האונה הראשית מאפס-לאפס הוא $\mathbf{2/T = 2\,\mathrm{Hz}}$ (לא $1/T$!). להפרדת שני תדרים במרווח $\Delta f = 0.5\,\mathrm{Hz}$ דרוש $\mathbf{2/T < 0.5 \implies T > 4\,\mathrm{s}}$ (ב-$T=4\,\mathrm{s}$ בדיוק האונות רק נוגעות; ב-$T=2\,\mathrm{s}$ הרוחב עדיין $1\,\mathrm{Hz}$!).`,
      strategy: R`<ul>
        <li><strong>מקורות בשקפי ההרצאה (וגם מפתח הפתרון הרשמי של דצמבר 2026!):</strong>
          <ul>
            <li><code>SP_Class4_PropLinear.pdf</code> <strong>שקפים 18–22 (חלון מלבני וכלל זהב #1):</strong>
              $$W_{\text{rect}}(f) = T\,\mathrm{sinc}(fT) \implies \text{אפסים ראשונים ב-}\pm\frac{1}{T} \implies \textbf{רוחב אונה ראשית } \frac{2}{T}$$
              "הרזולוציה בתדר נקבעת <strong>רק</strong> מאורך הקטע בזמן $T$!"</li>
            <li><strong>קריטריון המרצה במפתח הבוחן:</strong> הפרדת שתי אונות שוות-אמפליטודה דורשת אי-שוויון <strong>חזק</strong>:
              $$\frac{2}{T} < \Delta f \iff \boxed{T > \frac{2}{\Delta f}}$$</li>
            <li><code>SP_Class6_DFT.pdf</code> <strong>שקפים 18–24:</strong> ריפוד באפסים והעלאת $f_s$ (ללא הארכת $T$) <strong>אינם</strong> מצרים את האונה!</li>
          </ul></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>קריאת רוחב האונה מהגרף:</strong> הפיק ב-$10\,\mathrm{Hz}$, האפסים ב-$9\,\mathrm{Hz}$ ו-$11\,\mathrm{Hz} \implies$ רוחב האונה הראשית (null-to-null) הוא $11 - 9 = 2\,\mathrm{Hz} = \mathbf{2/T}$.</li>
        <li><strong>חישוב משך ההקלטה הנדרש:</strong> המרווח בין שני התדרים הוא $\Delta f = 10.5 - 10 = \mathbf{0.5\,\mathrm{Hz}}$.
          $$\frac{2}{T} < 0.5 \implies \mathbf{T > 4\,\mathrm{s}}.$$</li>
        <li><strong>למה (ג) ("2 שניות כי הרזולוציה $1/T$") היא מלכודת קטלנית?</strong>
          <ul>
            <li>ב-$T=2\,\mathrm{s}$, רוחב האונה הראשית הוא $2/2 = 1\,\mathrm{Hz}$ — התדר $10.5\,\mathrm{Hz}$ נופל בדיוק על האפס של $10\,\mathrm{Hz}$ (שתי האונות חופפות עד השיא!).</li>
            <li>ב-$T=4\,\mathrm{s}$ בדיוק, האפס של $10\,\mathrm{Hz}$ ($10.25$) והאפס של $10.5\,\mathrm{Hz}$ ($10.25$) רק נוגעים — רק עבור <strong>$T > 4\,\mathrm{s}$</strong> מתקבלים שני פיקים מופרדים לחלוטין!</li>
          </ul></li>
        <li><strong>פסילת (א) ו-(ב):</strong> הכפלת $f_s$ בלי להאריך $T$ לא משנה את $2/T$; ריפוד באפסים רק דוגם את אותה עקומת sinc בצפיפות גבוהה יותר.</li>
        <li><strong>איך זה יכול להשתנות במועד ב'?</strong>
          <ul>
            <li><strong>שינוי המרווח $\Delta f$</strong> (למשל $10\,\mathrm{Hz}$ ו-$10.25\,\mathrm{Hz} \implies \Delta f=0.25 \implies T > 2/0.25 = \mathbf{8\,\mathrm{s}}$; או $10$ ו-$12\,\mathrm{Hz} \implies T > 1\,\mathrm{s}$).</li>
            <li><strong>מעבר לחלון Hanning / Hamming (<code>SP_Class4</code> שקפים 25–26):</strong> רוחב האונה הראשית כפול — <strong>$\mathbf{4/T}$</strong>! לכן להפרדת $\Delta f=0.5\,\mathrm{Hz}$ בחלון Hanning נדרש $4/T < 0.5 \implies \mathbf{T > 8\,\mathrm{s}}$!</li>
            <li><strong>רכיב חלש ליד רכיב חזק (הבדל 40–60 dB, <code>SP_Class4</code> שקף 27):</strong> האונה הצדית של חלון מלבני ($-13.3\,\mathrm{dB}$) בולעת את הרכיב החלש $\implies$ הפתרון הוא <strong>מעבר לחלון Hanning / Hamming</strong> (לא ריפוד ולא העלאת $f_s$)!</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>להתבלבל בין מרווח הבינים $1/T$ לבין רוחב האונה הראשית מאפס-לאפס $2/T$ (ולבחור ב-$T=2\,\mathrm{s}$ במקום $T > 4\,\mathrm{s}$!).</li>
        <li>להאמין שריפוד באפסים או הכפלת $f_s$ משפרים רזולוציה.</li>
      </ul>`,
      figure: { type: "resolution-lobe", f1: 10, f2: 10.5, T: 1, win: "rect", interactive: true }
    },

    {
      id: "moed-a-2026-q4",
      group: "moed-a-2026",
      groupTitle: "בוחן מועד א' — דצמבר 2026 (הבוחן שהיה! · 30 דק' · 5 שאלות)",
      shortLabel: "מועד א' 2026 · ש' 4",
      shortTopic: "DFT (k=5, 95) וריפוד",
      topicId: "dft",
      arch: "T7",
      priority: "P0",
      title: "מועד א' (דצמבר 2026) — שאלה 4: פיקים ב-k=5 ו-k=95, מראה וריפוד ל-400",
      source: "Bohan_1 Moed A 2027.pdf Q4 · SP_Class6 Slides 7–12, 18–24, 30 · tut3.pdf",
      question: R`$N = 100$ דגימות בקצב $f_s = 100$ הרץ, כלומר חלון של שנייה ($T=1\,\mathrm{s}$). $X[k]$ מחושב בחלוקה ב-$N$. שני הפיקים הירוקים בגובה $1/2$, ושאר הבינים אפס ($k=5$ ו-$k=95$).<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>יש קוסינוס של $5$ הרץ וקוסינוס נוסף של $45$ הרץ. בן הזוג של $k=5$ הוא $k = N/2 - 5$.</li>
          <li>נכנסים חמישה מחזורים שלמים. הפיקים ב-$k=5$ וב-$k = N-k = 95$, כל אחד בגובה $1/2$, והאמפליטודה היא $1$. ריפוד ל-$400$ דגימות מעביר את הפיק ל-$k=20$, עדיין בתדר $5$ הרץ, ולא משפר את ההפרדה.</li>
          <li>$k=95$ הוא קוסינוס שני, בתדר $95$ הרץ, שנכנס בנפרד מהקוסינוס של $5$ הרץ.</li>
          <li>גובה $1/2$ פירושו אמפליטודה $1/2$. ריפוד באפסים מצמצם את רוחב הפיק, כי יש יותר בינים.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ב'.</strong> $T=1\,\mathrm{s} \implies f_k = k\,\mathrm{Hz}$, נכנסים 5 מחזורים שלמים ($k=5$ ובן זוג מראה $N-k = 95$, לא $N/2-5=45$!). גובה $1/2 \implies A=1$. ריפוד ל-$L=400$: $\Delta f_{\text{pad}}=0.25\,\mathrm{Hz} \implies k_{\text{new}} = 5/0.25 = \mathbf{20}$ (עדיין $5\,\mathrm{Hz}$, וללא שיפור הפרדה!).`,
      strategy: R`<ul>
        <li><strong>מקורות בשקפי ההרצאה:</strong>
          <ul>
            <li><code>SP_Class6_DFT.pdf</code> <strong>שקף 30 (שאלת חזרה כמעט זהה מילה במילה!):</strong> "דוגמים 100 נקודות בחלון שמכיל 5 מחזורים של אות סינוס — באיזה $k$-ים יופיעו פיקים?" $\implies$ <strong>$5$ ו-$95$</strong>!</li>
            <li><code>SP_Class6</code> <strong>שקפים 19–24 (ריפוד באפסים):</strong> ריפוד ל-$L$ משנה את המרווח ל-$f_s/L$ (לכן $k \to k\cdot L/N$) אך משאיר את התדר בהרץ ואת רוחב האונה הראשית ללא שינוי!</li>
          </ul></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>זמן הקלטה ותדר:</strong> $T = N/f_s = 100/100 = 1\,\mathrm{s} \implies \Delta f = 1\,\mathrm{Hz}$, ולכן $k=5$ הוא $5\,\mathrm{Hz}$ (בדיוק 5 מחזורים שלמים בחלון של שנייה $\implies$ אפס זליגה!).</li>
        <li><strong>בן-זוג המראה:</strong> לאות ממשי $X[N-k] = X^*[k]$, ולכן בן הזוג של $k=5$ הוא $100 - 5 = \mathbf{95}$ (מייצג $-5\,\mathrm{Hz}$ — לא תדר נוסף של $95\,\mathrm{Hz}$ ולא $N/2-5=45$!).</li>
        <li><strong>אמפליטודה:</strong> בנירמול $1/N$, גובה כל פיק הוא $A/2 = 1/2 \implies \mathbf{A = 1}$.</li>
        <li><strong>ריפוד באפסים מ-$N=100$ ל-$L=400$:</strong> $\Delta f_{\text{pad}} = \frac{100}{400} = 0.25\,\mathrm{Hz} \implies k_{\text{new}} = \frac{5}{0.25} = \mathbf{20}$ (ובן הזוג $400-20=380$). התדר נשאר $5\,\mathrm{Hz}$ ורוחב האונה נשאר $2/T = 2\,\mathrm{Hz}$ (אין שיפור הפרדה!).</li>
        <li><strong>איך זה יכול להשתנות במועד ב'?</strong>
          <ul>
            <li><strong>חלון $T \ne 1\,\mathrm{s}$</strong> (למשל $N=200, f_s=100 \implies T=2\,\mathrm{s}, \Delta f=0.5\,\mathrm{Hz}$, אז $k=10$ הוא עדיין $5\,\mathrm{Hz}$ ובן הזוג $k=190$!).</li>
            <li><strong>הכפלת $N$ בהקלטה כפולה ($T\to 2T$) מול הכפלת $f_s$ ב-$T$ קבוע (<code>SP_Class6</code> שקף 12!):</strong> בהקלטה כפולה $k$ מוכפל וההפרדה משתפרת פי 2 אבל $f_N$ לא גדל; בהכפלת $f_s$ ב-$T$ קבוע $k$ ו-$\Delta f$ <em>לא משתנים</em> ורק $f_N$ מוכפל!</li>
            <li><strong>גובה פיק שונה מ-$1/2$</strong> (למשל $|X[k]|=1.5 \implies A=3$) או <strong>נירמול סטנדרטי ללא $1/N$</strong> ($|X[k]| = N\cdot A/2 = 50$)!</li>
            <li><strong>מספר לא שלם של מחזורים</strong> ($5.5\,\mathrm{Hz}$ ב-$T=1\,\mathrm{s}$) $\implies$ זליגה ספקטרלית שריפוד אינו מעלים!</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשב בן-זוג מראה כ-$N/2 - k = 45$ במקום $N - k = 95$.</li>
        <li>להאמין ש-$k=95$ הוא תדר שני של $95\,\mathrm{Hz}$, או שריפוד באפסים מצמצם את רוחב הפיק.</li>
      </ul>`,
      figure: { type: "dft-tutorial", f: 5, fs: 100, N: 100, A: 1, wave: "cos", normMode: "norm-N" }
    },

    {
      id: "moed-a-2026-q5",
      group: "moed-a-2026",
      groupTitle: "בוחן מועד א' — דצמבר 2026 (הבוחן שהיה! · 30 דק' · 5 שאלות)",
      shortLabel: "מועד א' 2026 · ש' 5",
      shortTopic: "דגימה 30/70/130 vs 40",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "מועד א' (דצמבר 2026) — שאלה 5: אילו תדרים מפיקים דגימות זהות לקוסינוס 30 Hz?",
      source: "Bohan_1 Moed A 2027.pdf Q5 · SP_Class5 Slides 16–22",
      question: R`דגימות בקצב $f_s = 100$ הרץ (נקודות ירוקות). העקומה הכחולה היא קוסינוס של $30$ הרץ שעובר דרכן.<br>
        <strong>איזה תדר לא יכול להיות האות שלפני הדגימה?</strong>
        <ol type="א">
          <li>$30$ הרץ.</li>
          <li>$70$ הרץ.</li>
          <li>$130$ הרץ.</li>
          <li>$40$ הרץ.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ד' ($40\,\mathrm{Hz}$)!</strong> התדרים שמפיקים דגימות זהות לקוסינוס $30\,\mathrm{Hz}$ בקצב $f_s=100\,\mathrm{Hz}$ הם $f = |100m \pm 30| = \mathbf{30,\; 70,\; 130,\; 170,\; 230\dots\,\mathrm{Hz}}$. התדר $40\,\mathrm{Hz} < f_N = 50\,\mathrm{Hz}$ נמצא מתחת לנייקוויסט, אינו מתקפל ומייצר דגימות שונות (ב-$n=5$: $\cos(3\pi)=-1$ מול $\cos(4\pi)=+1$)!`,
      strategy: R`<ul>
        <li><strong>מקורות בשקפי ההרצאה:</strong>
          <ul>
            <li><code>SP_Class5_SamplingEx.pdf</code> <strong>שקפים 16–18, 22 (מקורות אפשריים להתחזות ושאלת חזרה):</strong>
              $$f_{\text{possible}} = |m f_s \pm p|, \qquad m = 0, 1, 2, \dots$$</li>
            <li><strong>הוכחה ישירה (מהמפתח הרשמי):</strong>
              $$\cos\!\left(2\pi\cdot 70\frac{n}{100}\right) = \cos\!\left(2\pi n - 2\pi\cdot 30\frac{n}{100}\right) = \cos\!\left(2\pi\cdot 30\frac{n}{100}\right)$$
              $$\cos\!\left(2\pi\cdot 130\frac{n}{100}\right) = \cos\!\left(2\pi n + 2\pi\cdot 30\frac{n}{100}\right) = \cos\!\left(2\pi\cdot 30\frac{n}{100}\right)$$</li>
          </ul></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>רשימת המקורות האפשריים עבור $p=30\,\mathrm{Hz}, f_s=100\,\mathrm{Hz}$:</strong>
          <ul>
            <li>$m=0 \implies \mathbf{30\,\mathrm{Hz}}$ (אפשרות א' — יכול להיות!).</li>
            <li>$m=1 \implies 100-30 = \mathbf{70\,\mathrm{Hz}}$ (ב' — יכול!) וגם $100+30 = \mathbf{130\,\mathrm{Hz}}$ (ג' — יכול!).</li>
            <li>$m=2 \implies 170,\; 230\,\mathrm{Hz}\dots$</li>
          </ul></li>
        <li><strong>הוכחה ש-$40\,\mathrm{Hz}$ (ד') אינו יכול להיות האות:</strong> $40\,\mathrm{Hz} < f_N = 50\,\mathrm{Hz}$, ובהצבת $n=5$ ($t=0.05\,\mathrm{s}$):
          $$\cos(2\pi\cdot 30\cdot 0.05) = \cos(3\pi) = \mathbf{-1}, \qquad \cos(2\pi\cdot 40\cdot 0.05) = \cos(4\pi) = \mathbf{+1} \ne -1!$$</li>
        <li><strong>איך זה יכול להשתנות במועד ב'? (שימו לב למלכודת הסינוס!!)</strong>
          <ul>
            <li><strong>טוויסט #1 (מלכודת סינוס!):</strong> אם העקומה הכחולה היא <strong>$\sin(2\pi\cdot 30t)$</strong> (סינוס במקום קוסינוס!):
              $$\sin\!\left(2\pi\cdot 130\frac{n}{100}\right) = +\sin\!\left(2\pi\cdot 30\frac{n}{100}\right) \text{ (זהה!)}$$
              $$\sin\!\left(2\pi\cdot 70\frac{n}{100}\right) = \mathbf{-}\sin\!\left(2\pi\cdot 30\frac{n}{100}\right) \text{ (הפוך סימן — אינו זהה!!)}$$
              <strong>שנו בבורר הגרף למטה ל-"Sine" וראו את העיגולים האדומים על 70 Hz!</strong></li>
            <li><strong>טוויסט #2:</strong> להפוך את השאלה ל-"איזה תדר <strong>כן יכול</strong> לייצר את הדגימות?" עם $f_s=80\,\mathrm{Hz}$ או $f_s=50\,\mathrm{Hz}$ (כמו שקף 22: $f_s=50, p=18 \implies 18, 32, 68, 82\,\mathrm{Hz}$!).</li>
            <li><strong>טוויסט #3 (קצה נייקוויסט):</strong> דגימות מתחלפות $+1, -1, +1, -1$ ב-$f_s=100\,\mathrm{Hz}$ מתאימות ל-$50, 150, 250\,\mathrm{Hz}$ (קוסינוס), ואילו סינוס ב-$50\,\mathrm{Hz}$ נותן $0$ בכל דגימה!</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לא לשים לב למילה <strong>"לא יכול"</strong> ולבחור $70$ או $130\,\mathrm{Hz}$.</li>
        <li>במועד ב' — אם יש סינוס במקום קוסינוס, לשכוח ש-$f_s - p$ הופך סימן (רק $m f_s + p$ שומר על אותו סימן של סינוס!).</li>
      </ul>`,
      figure: { type: "sampling-time-alias", fs: 100, fBase: 30, wave: "cos", tEnd: 0.1, candidates: [30, 70, 130, 40], interactive: true }
    },

    /* ===================== MOED B 2026 PREDICTED PARALLEL QUESTIONS (5 FULL SOLUTIONS!) ===================== */
    {
      id: "moed-b-2026-pred-q1",
      group: "moed-b-2026-pred",
      groupTitle: "תחזית מועד ב' 2026 — 5 שאלות מקבילות עם שינויים צפויים (ופתרון מלא)",
      shortLabel: "תחזית ב' · ש' 1",
      shortTopic: "טור פורייה (T=2 + DC)",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "תחזית מועד ב' — שאלה 1: |cₖ| עם מחזור T=2s וקו DC (k=0, ±4)",
      source: "Moed B Predictor (based on Moed A 2026 Q1 · SP_Class2 Slides 22–25, 30)",
      question: R`הגרף מציג $|c_k|$ של אות מחזורי שמחזורו <strong>$T = 2$ שניות</strong>. יש קווים רק ב-$k=0$ בגובה $2$, וב-$k=\pm 4$ בגובה $1.5$ כל אחד.<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>האות הוא בהכרח $4 + 3\cos(8\pi t)$.</li>
          <li>קבוע ה-DC הוא $2$, האמפליטודה של הרכיב המחזורי היא $3$, תדרו $2$ הרץ, והפאזה אינה ידועה (גם $2 + 3\sin(4\pi t)$ מתאים).</li>
          <li>קבוע ה-DC הוא $2$, האמפליטודה היא $1.5$, והתדר הוא $4$ הרץ.</li>
          <li>ההספק הממוצע של האות הוא $2^2 + 1.5^2 = 6.25$.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ב'.</strong> $f_0 = 1/T = 0.5\,\mathrm{Hz} \implies f = 4\cdot 0.5 = \mathbf{2\,\mathrm{Hz}}$ ($4\pi t$). קבוע DC הוא $c_0 = \mathbf{2}$ (לא מכפילים ב-2!). אמפליטודת הגל: $A = 2|c_{\pm 4}| = \mathbf{3}$, הפאזה לא ידועה! (ופרסוול: $P = 2^2 + 2\cdot 1.5^2 = \mathbf{8.5}$, לא $6.25$!).`,
      strategy: R`<ul>
        <li>שלושה שינויים טיפוסיים של מועד ב' מעל מועד א' Q1: (1) $T=2\,\mathrm{s}$ (לא $1\,\mathrm{s}$!); (2) הוספת קו $k=0$ (DC לא מוכפל ב-2!); (3) מסיח פרסוול ששוכח לסכום גם $k=+4$ וגם $k=-4$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תדר הבסיס והטון:</strong> $T=2\,\mathrm{s} \implies f_0 = \frac{1}{2} = 0.5\,\mathrm{Hz}$. הקו ב-$k=\pm 4$ יושב בתדר $f = 4\cdot 0.5 = \mathbf{2\,\mathrm{Hz}}$ (כלומר $2\pi f t = 4\pi t$).</li>
        <li><strong>רכיב DC ואמפליטודה:</strong> ב-$k=0$ יש קו יחיד ולכן $\mathrm{DC} = c_0 = \mathbf{2}$ (אם $c_0$ היה שלילי, $|c_0|$ היה עדיין $2$). ב-$k=\pm 4$ יש שני קווים $\implies A = 2\cdot 1.5 = \mathbf{3}$.</li>
        <li><strong>פאזה ופרסוול:</strong> $|c_k|$ לא שומר פאזה, ולכן $2+3\cos(4\pi t)$ ו-$2+3\sin(4\pi t)$ נותנים גרף זהה. ההספק הממוצע הוא $P = |c_0|^2 + |c_{-4}|^2 + |c_{+4}|^2 = 4 + 2.25 + 2.25 = \mathbf{8.5}$ (ולכן ד' שגויה!).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להכפיל גם את $c_0$ ב-2 (רק $k\ne 0$ מתפצל לשני קווים!), או לקרוא $k=4$ כ-$4\,\mathrm{Hz}$ בלי לחלק ב-$T=2\,\mathrm{s}$.</li>
      </ul>`,
      figure: { type: "fs-magnitude-stem", T: 2, kmax: 5, stems: [{ k: -4, mag: 1.5 }, { k: 0, mag: 2 }, { k: 4, mag: 1.5 }], interactive: true }
    },

    {
      id: "moed-b-2026-pred-q2",
      group: "moed-b-2026-pred",
      groupTitle: "תחזית מועד ב' 2026 — 5 שאלות מקבילות עם שינויים צפויים (ופתרון מלא)",
      shortLabel: "תחזית ב' · ש' 2",
      shortTopic: "מלבן (חציית B / הזזה)",
      topicId: "ft",
      arch: "T3",
      priority: "P0",
      title: "תחזית מועד ב' — שאלה 2: מלבן עם אפסים ב-±2 Hz ו-X(0)=3 + חציית רוחב",
      source: "Moed B Predictor (based on Moed A 2026 Q2 · SP_Class3 Slides 7, 11–13 · SP_Class4 Slide 3)",
      question: R`הגרף מציג $X(f)$ של מלבן ממורכז: $X(0) = 3$, והאפסים הראשונים ב-$f = \pm 2\,\mathrm{Hz}$.<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>רוחב המלבן $B = 2\,\mathrm{s}$ וגובהו $A = 1.5$. אם חוצים את הרוחב, האפס הראשון זז ל-$1\,\mathrm{Hz}$.</li>
          <li>רוחב המלבן $B = 0.5\,\mathrm{s}$ וגובהו $A = 6$. אם חוצים את הרוחב ($B \to 0.25\,\mathrm{s}$), האפס הראשון זז ל-$4\,\mathrm{Hz}$ ו-$X(0)$ קטן ל-$1.5$.</li>
          <li>רוחב המלבן $B = 0.5\,\mathrm{s}$ וגובהו $A = 6$. אם מזיזים את המלבן בזמן ב-$t_0=1\,\mathrm{s}$, גובה $X(0)$ והאפסים משתנים.</li>
          <li>רוחב המלבן $B = 0.5\,\mathrm{s}$ וגובהו $A = 3$. האפס הראשון זז ל-$4\,\mathrm{Hz}$ רק אם מכפילים את הגובה.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ב'.</strong> אפס ראשון $1/B = 2\,\mathrm{Hz} \implies \mathbf{B=0.5\,\mathrm{s}}$; שטח $X(0) = AB = 3 \implies \mathbf{A = 3/0.5 = 6}$. חציית הרוחב ($B'=0.25\,\mathrm{s}$) מקטינה את השטח לחצי ($X'(0)=1.5$) ומרחיקה את האפס הראשון ל-$1/0.25 = \mathbf{4\,\mathrm{Hz}}$! (הזזה בזמן אינה משנה את $|X(f)|$ או $X(0)$!).`,
      strategy: R`<ul>
        <li>בדיוק אותו זוג $AB\,\mathrm{sinc}(fB)$ ממועד א' Q2, אך עם $B < 1$ (אפס ב-$2\,\mathrm{Hz}$) וחציית רוחב במקום הכפלה + מסיח הזזה בזמן (<code>SP_Class4</code> שקף 3).</li>
      </ul>`,
      derivation: R`<ol>
        <li>$f_{\text{zero},1} = \frac{1}{B} = 2\,\mathrm{Hz} \implies \mathbf{B = 0.5\,\mathrm{s}}$.</li>
        <li>$X(0) = A\cdot B = 3 \implies A = \frac{3}{0.5} = \mathbf{6}$.</li>
        <li>חציית הרוחב ($B' = 0.25\,\mathrm{s}$, אותו $A=6$): $X'(0) = 6\cdot 0.25 = \mathbf{1.5}$, והאפס הראשון ב-$\frac{1}{0.25} = \mathbf{4\,\mathrm{Hz}}$ (מלבן צר יותר בזמן $\implies$ sinc רחב יותר בתדר!).</li>
        <li>למה (ג) שגויה? הזזה בזמן $x(t-1) \leftrightarrow X(f)e^{-j2\pi f}$ משנה רק פאזה; $|X(f)|$, $X(0)$ ומיקום האפסים אינם משתנים!</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להציב $B=2$ במקום $B = 1/2 = 0.5\,\mathrm{s}$ כשרואים אפס ב-$\pm 2\,\mathrm{Hz}$.</li>
      </ul>`,
      figure: { type: "rect-sinc-ft", B: 0.5, A: 6, fmax: 5, interactive: true }
    },

    {
      id: "moed-b-2026-pred-q3",
      group: "moed-b-2026-pred",
      groupTitle: "תחזית מועד ב' 2026 — 5 שאלות מקבילות עם שינויים צפויים (ופתרון מלא)",
      shortLabel: "תחזית ב' · ש' 3",
      shortTopic: "רזולוציה (Hanning 4/T!)",
      topicId: "windowing",
      arch: "T4b",
      priority: "P0",
      title: "תחזית מועד ב' — שאלה 3: הפרדת 10 ו-10.5 Hz בחלון Hanning (רוחב 4/T!)",
      source: "Moed B Predictor (based on Moed A 2026 Q3 · SP_Class4 Slides 22–27)",
      question: R`מודדים שני קוסינוסים שווי-אמפליטודה בתדרים $10\,\mathrm{Hz}$ ו-$10.5\,\mathrm{Hz}$ באמצעות <strong>חלון Hanning</strong> (שרוחב האונה הראשית שלו מאפס-לאפס הוא $4/T$). קצב הדגימה גבוה.<br>
        <strong>איזה אורך רשומה $T$ מפריד בין שתי האונות הראשיות שלהם?</strong>
        <ol type="א">
          <li>$T > 2$ שניות, כי מרווח הבינים $1/T$ קטן מ-$0.5\,\mathrm{Hz}$.</li>
          <li>$T > 4$ שניות, בדיוק כמו בחלון מלבני.</li>
          <li>$T > 8$ שניות, כי בחלון Hanning רוחב האונה הראשית הוא $4/T$ ודרוש $4/T < 0.5\,\mathrm{Hz}$.</li>
          <li>מספיק $T = 1$ שנייה עם ריפוד באפסים פי $8$.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ג' ($T > 8\,\mathrm{s}$)!</strong> בחלון Hanning (וגם Hamming), רוחב האונה הראשית מאפס-לאפס הוא <strong>$4/T$</strong> (כפול ממלבני $2/T$!). לכן דרוש $4/T < \Delta f = 0.5 \implies \mathbf{T > 8\,\mathrm{s}}$! (זכרו: מתי כן עוברים ל-Hanning/Hamming? כשיש רכיב <em>חלש</em> שטובע בזליגת $-13.3\,\mathrm{dB}$ של המלבן!).`,
      strategy: R`<ul>
        <li>במועד א' נשאלתם על חלון מלבני ($2/T < \Delta f \implies T > 2/\Delta f$). במועד ב' השינוי הצפוי ביותר הוא או שינוי $\Delta f$ (למשל $0.25\,\mathrm{Hz} \implies T > 8\,\mathrm{s}$) או החלפה לחלון Hanning/Hamming ($4/T < \Delta f \implies T > 4/\Delta f$)!</li>
      </ul>`,
      derivation: R`<ol>
        <li>רוחב אונה ראשית של חלון Hanning (<code>SP_Class4</code> שקף 25): $W_{\text{main}} = \mathbf{4/T}$ (אפסים ראשונים ב-$\pm 2/T$, אונת צד $-31.5\,\mathrm{dB}$).</li>
        <li>תנאי הפרדה עבור $\Delta f = 10.5 - 10 = 0.5\,\mathrm{Hz}$:
          $$\frac{4}{T} < 0.5 \implies \mathbf{T > 8\,\mathrm{s}}.$$</li>
        <li>ב-$T=4\,\mathrm{s}$ רוחב האונה של Hanning עדיין $4/4 = 1\,\mathrm{Hz} > 0.5\,\mathrm{Hz}$ (ממוזגים!).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להשתמש ב-$2/T$ של חלון מלבני גם כשמצוין במפורש חלון Hanning או Hamming ($4/T$)!</li>
      </ul>`,
      figure: { type: "resolution-lobe", f1: 10, f2: 10.5, T: 1, win: "hanning", interactive: true }
    },

    {
      id: "moed-b-2026-pred-q4",
      group: "moed-b-2026-pred",
      groupTitle: "תחזית מועד ב' 2026 — 5 שאלות מקבילות עם שינויים צפויים (ופתרון מלא)",
      shortLabel: "תחזית ב' · ש' 4",
      shortTopic: "DFT (T=2s · k=14,186)",
      topicId: "dft",
      arch: "T7",
      priority: "P0",
      title: "תחזית מועד ב' — שאלה 4: DFT בחלון T=2s (N=200, fs=100 Hz, k=14 ו-186, גובה 1.5)",
      source: "Moed B Predictor (based on Moed A 2026 Q4 · SP_Class6 Slides 8, 12, 19–24, 30)",
      question: R`נמדדו $N = 200$ דגימות בקצב $f_s = 100\,\mathrm{Hz}$ (חלון של $T = 2\,\mathrm{s}$). ב-DFT המנורמל ($1/N$) מופיעים שני פיקים בלבד ב-$k=14$ וב-$k=186$, כל אחד בגובה $1.5$.<br>
        <strong>איזו טענה נכונה?</strong>
        <ol type="א">
          <li>התדר הוא $14$ הרץ, האמפליטודה $1.5$, ובן הזוג הוא $k = 186$.</li>
          <li>התדר הוא $7$ הרץ (מרווח בינים $0.5\,\mathrm{Hz}$), נכנסים $14$ מחזורים שלמים, האמפליטודה היא $3$, וריפוד ל-$L=800$ מעביר את הפיק ל-$k=56$ בלי לשנות את ההפרדה.</li>
          <li>אם במקום לרפד נכפיל את $f_s$ ל-$200\,\mathrm{Hz}$ באותו אורך $T=2\,\mathrm{s}$, הפיק יעבור ל-$k=28$ והרזולוציה תשתפר פי 2.</li>
          <li>$k=186$ הוא רכיב שני ב-$93$ הרץ שעבר קיפול.</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ב'.</strong> $T = 200/100 = 2\,\mathrm{s} \implies \Delta f = 1/2 = 0.5\,\mathrm{Hz} \implies f = 14\cdot 0.5 = \mathbf{7\,\mathrm{Hz}}$ ($14$ מחזורים שלמים ב-2 שניות!). מראה: $200-14=186$. גובה $1.5 = A/2 \implies \mathbf{A=3}$. ריפוד פי 4 ($200\to 800$): $k = 14\cdot 4 = \mathbf{56}$ (עדיין $7\,\mathrm{Hz}$, ללא שיפור הפרדה!).`,
      strategy: R`<ul>
        <li>שלושה שינויי מועד ב' קלאסיים על מועד א' Q4: (1) $T = 2\,\mathrm{s}$ כך ש-$f_k \ne k$ ($f_k = k/2$!); (2) גובה פיק $1.5 \implies A=3$; (3) מסיח הכפלת $f_s$ ב-$T$ קבוע (<code>SP_Class6</code> שקף 12: ב-$T$ קבוע $\Delta f$ ו-$k$ אינם משתנים!).</li>
      </ul>`,
      derivation: R`<ol>
        <li>$T = N/f_s = 200/100 = \mathbf{2\,\mathrm{s}} \implies \Delta f = f_s/N = 1/T = \mathbf{0.5\,\mathrm{Hz}}$.</li>
        <li>תדר הפיק: $f_{14} = 14 \cdot 0.5 = \mathbf{7\,\mathrm{Hz}}$ (מספר המחזורים בחלון: $f\cdot T = 7\cdot 2 = 14 = k$ ✓!). בן הזוג הצמוד: $N - k = 200 - 14 = \mathbf{186}$.</li>
        <li>אמפליטודה: $|C[14]| = A/2 = 1.5 \implies \mathbf{A = 3}$.</li>
        <li>ריפוד ל-$L=800$ ($\times 4$): $\Delta f_{\text{pad}} = 100/800 = 0.125\,\mathrm{Hz} \implies k_{\text{new}} = 7/0.125 = \mathbf{56}$ (מראה $744$).</li>
        <li>למה (ג) שגויה? הכפלת $f_s$ ל-$200\,\mathrm{Hz}$ ב-$T=2\,\mathrm{s}$ קבוע נותנת $N=400$, $\Delta f = 1/2 = 0.5\,\mathrm{Hz}$ (לא השתנה!) ו-$k = 7/0.5 = 14$ (נשאר $14$!) — רק $f_N$ גדל מ-$50$ ל-$100\,\mathrm{Hz}$!</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לקרוא $k=14$ כ-$14\,\mathrm{Hz}$ בלי להשתמש ב-$f_k = k/T = k f_s/N$!</li>
      </ul>`,
      figure: { type: "dft-tutorial", f: 7, fs: 100, N: 200, A: 3, wave: "cos", normMode: "norm-N" }
    },

    {
      id: "moed-b-2026-pred-q5",
      group: "moed-b-2026-pred",
      groupTitle: "תחזית מועד ב' 2026 — 5 שאלות מקבילות עם שינויים צפויים (ופתרון מלא)",
      shortLabel: "תחזית ב' · ש' 5",
      shortTopic: "מלכודת סינוס בדגימה!",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "תחזית מועד ב' — שאלה 5: מלכודת הסינוס! sin(2π·30t) ב-fs=100 Hz (70 Hz הופך סימן!)",
      source: "Moed B Predictor (Sine sign-flip twist on Moed A 2026 Q5 · SP_Class5 Slides 16–22)",
      question: R`דגימות בקצב $f_s = 100$ הרץ נלקחות מ<strong>סינוס טהור</strong> $x(t) = \sin(2\pi\cdot 30\,t)$ (שימו לב: <strong>sin</strong>, לא cos!).<br>
        <strong>איזה מהסינוסים הבאים <em>אינו</em> מפיק את אותן דגימות בדיוק?</strong>
        <ol type="א">
          <li>$\sin(2\pi\cdot 30\,t)$</li>
          <li>$\sin(2\pi\cdot 130\,t)$</li>
          <li>$\sin(2\pi\cdot 230\,t)$</li>
          <li>$\sin(2\pi\cdot 70\,t)$</li>
        </ol>`,
      quickAnswer: R`<strong>התשובה הנכונה: ד' ($\sin(2\pi\cdot 70t)$)!!</strong> זו מלכודת מועד ב' קלאסית: לקוסינוס $\cos(2\pi\cdot 70\frac{n}{100}) = +\cos(2\pi\cdot 30\frac{n}{100})$, אך ל<strong>סינוס אי-זוגי</strong> מתקיים $\sin(2\pi\cdot 70\frac{n}{100}) = \sin(2\pi n - 2\pi\cdot 30\frac{n}{100}) = \mathbf{-\sin(2\pi\cdot 30\frac{n}{100})}$ (סימן הפוך בכל דגימה!). רק $f = m f_s + p = 30, 130, 230\dots$ מפיקים את אותן דגימות בדיוק!`,
      strategy: R`<ul>
        <li>תמיד בדקו אם האות הנתון הוא $\cos$ (פונקציה זוגית: $m f_s \pm p$ שניהם זהים!) או $\sin$ (פונקציה אי-זוגית: $m f_s + p$ זהה, ואילו $m f_s - p$ נותן <strong>מינוס האות</strong>!).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>בדיקת $f = 130\,\mathrm{Hz}$ ($f_s + 30$) ו-$230\,\mathrm{Hz}$ ($2f_s + 30$):</strong>
          $$\sin\!\left(2\pi(100m + 30)\frac{n}{100}\right) = \sin\!\left(2\pi mn + 2\pi\cdot 30\frac{n}{100}\right) = \mathbf{+\sin\!\left(2\pi\cdot 30\frac{n}{100}\right)}\quad \checkmark$$</li>
        <li><strong>בדיקת $f = 70\,\mathrm{Hz}$ ($f_s - 30$):</strong>
          $$\sin\!\left(2\pi(100 - 30)\frac{n}{100}\right) = \sin\!\left(2\pi n - 2\pi\cdot 30\frac{n}{100}\right) = \mathbf{-\sin\!\left(2\pi\cdot 30\frac{n}{100}\right)}!$$
          למשל ב-$n=1$ ($t=0.01\,\mathrm{s}$): $\sin(0.6\pi) \approx \mathbf{+0.951}$, ואילו $\sin(1.4\pi) \approx \mathbf{-0.951}$ — סימן הפוך!</li>
        <li><strong>ומה עם ה-DFT (גודל $|X[k]|$)?</strong> ה-DFT במודולוס $|X[k]|$ של $\sin(2\pi\cdot 70t)$ עדיין ייתן פיקים בגובה $1/2$ ב-$k=30, 70$ (כי גודל מתעלם מהמינוס!), אך <strong>סדרת הדגימות בזמן $x[n]$ הפוכה בסימנה!</strong></li>
      </ol>`,
      mistakes: R`<ul>
        <li>להחיל עיוורת את הכלל $|m f_s \pm p|$ של קוסינוס על דגימות זמן של <strong>סינוס</strong> בלי לבדוק את היפוך הסימן ב-$m f_s - p$!</li>
      </ul>`,
      figure: { type: "sampling-time-alias", fs: 100, fBase: 30, wave: "sin", tEnd: 0.1, candidates: [30, 130, 230, 70], interactive: true }
    },

    /* ===================== MOED A (Dec 2025) ===================== */
    {
      id: "moed-a-q1",
      group: "moed-a",
      groupTitle: "בוחן מועד א' (דצמבר 2025)",
      shortLabel: "מועד א' · שאלה 1",
      shortTopic: "טורי פורייה",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "מועד א' — שאלה 1: טור פורייה של גל מרובע (±3, T=2)",
      source: "Bohan_Moed_A.pdf, Question 1",
      question: R`האות התקופתי $x(t)$ בעל מחזור $T=2$ מוגדר:
        $$x(t)=\begin{cases}+3, & 0\le t < 1, \\ -3, & 1\le t < 2.\end{cases}$$
        <ol type="א">
          <li>חשב את מקדמי פורייה הסינוסיים $b_n$.</li>
          <li>אילו הרמוניות אינן מתאפסות (אי-זוגיות/זוגיות)?</li>
        </ol>`,
      quickAnswer: R`$\omega_0=\pi$. האות אי-זוגי ($a_n=0$) ואנטי-סימטרי בחצי מחזור ($x(t+1)=-x(t)$). לכן:
        $$b_n = \begin{cases}\dfrac{12}{n\pi}, & n\text{ אי-זוגי} \\ 0, & n\text{ זוגי}\end{cases}$$
        רק ההרמוניות <strong>האי-זוגיות</strong> ($n=1,3,5,\dots$) אינן מתאפסות.`,
      strategy: R`<ul>
        <li><strong>שלב 1 — שרטוט והרחבה מחזורית:</strong> האות מוגדר על $[0,2)$; בהרחבה מחזורית ל-$[-1,0)$ מתקבל $x(t) = x(t+2) = -3 = -x(-t)$ $\implies$ <strong>פונקציה אי-זוגית</strong> ($a_0=a_n=0$).</li>
        <li><strong>שלב 2 — הצדקה מדויקת לפיצול האינטגרל:</strong> אין "מכפילים פי 2 אוטומטית" לכל אות! כאן ההצדקה היא או מהרחבה אי-זוגית על $[-1,1]$ (אינטגרנד $x(t)\sin(n\pi t)$ זוגי!), או מהצבת $u = t - 1$ באינטגרל השני שנותנת פקטור מפורש $(1 - (-1)^n)$!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תדר זוויתי בסיסי:</strong> $T=2 \implies \omega_0 = \frac{2\pi}{T} = \pi$.</li>
        <li><strong>פיצול האינטגרל והצבה מפורשת $u = t - 1$ בחצי השני (ללא דילוג על הסימן!):</strong>
          $$b_n = \frac{2}{2}\left[\int_0^1 3\sin(n\pi t)\,dt + \int_1^2 (-3)\sin(n\pi t)\,dt\right]$$
          בהצבת $u = t - 1$ באינטגרל השני, $\sin(n\pi(u+1)) = (-1)^n\sin(n\pi u)$, ולכן:
          $$b_n = \bigl(1 - (-1)^n\bigr)\int_0^1 3\sin(n\pi u)\,du = 3\bigl(1-(-1)^n\bigr)\left[-\frac{\cos(n\pi u)}{n\pi}\right]_0^1$$
          <em>(לחלופין, בהרחבה מחזורית אי-זוגית על $[-1,1]$: $x(t)\sin(n\pi t)$ זוגית, לכן $b_n = \frac{2}{2}\int_{-1}^1 x(t)\sin(n\pi t)\,dt = 2\int_0^1 3\sin(n\pi t)\,dt = \frac{6}{n\pi}(1-(-1)^n)$ — אותה תוצאה בדיוק!)</em></li>
        <li><strong>פישוט סופי:</strong>
          כיוון ש-$\bigl(1-(-1)^n\bigr)^2 = 2\bigl(1-(-1)^n\bigr)$:
          $$b_n = \frac{6}{n\pi}\bigl(1 - (-1)^n\bigr) = \begin{cases}\dfrac{12}{n\pi}, & n\text{ אי-זוגי } (1,3,5,\dots) \\[6pt] 0, & n\text{ זוגי } (2,4,6,\dots)\end{cases}$$</li>
        <li><strong>סעיף (ב):</strong> רק <strong>ההרמוניות האי-זוגיות</strong> אינן מתאפסות, כי עבור $n$ זוגי הגורם $1-(-1)^n = 0$ (אנטי-סימטריית חצי-מחזור $x(t+1)=-x(t)$).</li>
        <li><strong>הרחבה לתרגול — בדיקת שפיות (פרסוול):</strong> $P = 3^2 = 9$; ההרמוניה הראשונה לבדה נותנת $\frac{1}{2}b_1^2 = \frac{72}{\pi^2}\approx 7.30$ (~81% מההספק ✓).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להכפיל אינטגרל על $[0,T/2]$ פי 2 באופן עיוור עבור אות שאינו סימטרי (בכל מקרה כדאי להראות את ההצבה $u=t-T/2$ או את ההרחבה האי-זוגית על $[-T/2, T/2]$!).</li>
        <li>שכחת המינוס באינטגרל $\int\sin(\alpha t)\,dt = -\frac{\cos(\alpha t)}{\alpha}$ או שימוש ב-$1/T$ במקום $2/T$.</li>
      </ul>`,
      figure: {
        type: "fourier-series",
        kind: "sq-odd",
        T: 2, A: 3,
        defaultHarmonics: 3,
        spectrumMode: "bn",
        symmetryLabel: "אי-זוגי (aₙ=0) + חצי-מחזור (n זוגיים=0)",
        waveTitle: "1. האות המקורי x(t) = ±3 (T=2)",
        specTitle: "2. ספקטרום מקדמי הסינוס bₙ = 12/(nπ)",
        waveCaption: "נקודות אי-הרציפות ב-t=0,1,2 מסומנות בעיגול ריק/מלא — מקור תופעת גיבס.",
        specCaption: "כל ההרמוניות הזוגיות (n=2,4,6,8,10) שוות אפס; האי-זוגיות דועכות כ-1/n."
      }
    },

    {
      id: "moed-a-q2",
      group: "moed-a",
      groupTitle: "בוחן מועד א' (דצמבר 2025)",
      shortLabel: "מועד א' · שאלה 2",
      shortTopic: "התמרת פורייה",
      topicId: "ft",
      arch: "T3",
      priority: "P1",
      title: "מועד א' — שאלה 2: התמרת פורייה (e⁻⁴ᵗu − e⁻⁶ᵗu + 5δ(t−2))",
      source: "Bohan_Moed_A.pdf, Question 2",
      question: R`$$x(t) = e^{-4t}u(t) - e^{-6t}u(t) + 5\delta(t-2)$$
        <ol type="א">
          <li>חשב את $X(f)$.</li>
          <li>חשב את $X(f)$ עבור $f=0$.</li>
        </ol>`,
      quickAnswer: R`$$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}, \qquad X(0) = \frac{1}{4} - \frac{1}{6} + 5 = \mathbf{\frac{61}{12} \approx 5.083}.$$`,
      strategy: R`<ul>
        <li><strong>לינאריות:</strong> מתמירים כל אחד משלושת האיברים בנפרד בזוגות היסוד בתחום $f$ (הרץ).</li>
        <li><strong>זוגות:</strong> $e^{-at}u(t) \leftrightarrow \frac{1}{a+j2\pi f}$ ($a>0$) ו-$\delta(t-t_0) \leftrightarrow e^{-j2\pi f t_0}$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף (א) — חישוב $X(f)$:</strong>
          $$\mathcal{F}\{e^{-4t}u(t)\} = \frac{1}{4+j2\pi f}, \qquad \mathcal{F}\{-e^{-6t}u(t)\} = -\frac{1}{6+j2\pi f}, \qquad \mathcal{F}\{5\delta(t-2)\} = 5e^{-j2\pi f\cdot 2} = 5e^{-j4\pi f}$$
          $$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}.$$</li>
        <li><strong>סעיף (ב) — הצבת $f=0$:</strong>
          $$X(0) = \frac{1}{4} - \frac{1}{6} + 5e^0 = \frac{3-2}{12} + 5 = \mathbf{\frac{61}{12} \approx 5.0833}.$$</li>
        <li><strong>הרחבה לתרגול — בדיקת שטח בזמן:</strong> $X(0) = \int_{-\infty}^{\infty} x(t)\,dt = \frac{1}{4}-\frac{1}{6}+5 = \frac{61}{12}$, בעוד $x(0^+)=1-1=0 \ne X(0)$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li><strong>בלבול בין $X(0)$ ל-$x(0^+)$:</strong> כאן $x(0^+)=0$, בעוד $X(0)=\frac{61}{12}$!</li>
        <li>סימן שגוי במעריך ההשהיה ($e^{+j4\pi f}$ במקום $e^{-j4\pi f}$).</li>
      </ul>`,
      figure: {
        type: "ft-time-freq",
        terms: [
          { type: "exp", A: 1, a: 4, t0: 0 },
          { type: "exp", A: -1, a: 6, t0: 0 },
          { type: "delta", A: 5, t0: 2 }
        ],
        tmax: 3.0, fmax: 2.5
      }
    },

    {
      id: "moed-a-q3",
      group: "moed-a",
      groupTitle: "בוחן מועד א' (דצמבר 2025)",
      shortLabel: "מועד א' · שאלה 3",
      shortTopic: "דגימה וקיפול",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "מועד א' — שאלה 3: קיפול ספקטרלי (3000 / 3200 Hz) + כל 4 הטענות",
      source: "Bohan_Moed_A.pdf, Question 3",
      question: R`$$x(t) = \cos(2\pi\cdot 1900\,t)\cos(2\pi\cdot 500\,t)$$
        קצב דגימה: $f_s = 3000\,\mathrm{Hz}$.
        <ol type="א">
          <li>מצא את תדירויות האות לפני הדגימה.</li>
          <li>אילו תדירויות מתקפלות בקצב דגימה זה ומהן תדירויות הקיפול?</li>
        </ol>
        נניח כעת: $f_s = 3200\,\mathrm{Hz}$.
        <ol type="א" start="3">
          <li>כמה תדירויות עוברות קיפול עכשיו ומהן תדירויות הקיפול?</li>
          <li>בחר את הטענה הנכונה לגבי הקיפול הספקטרלי <em>(בנוסח האנגלי: בחר את כל הטענות הנכונות)</em>:
            <ol>
              <li>קיפול ספקטרלי יכול לגרום לשני אותות שונים לחלוטין בתחום הזמן להיראות זהים לאחר דגימה.</li>
              <li>המסנן הנמוך-עובר לפני הדגימה (Anti-aliasing) נועד למנוע תדרים מעל $f_s$ מלהיכנס לדגימה ולכן מבטל קיפול ספקטרלי.</li>
              <li>כל עוד כל תדרי האות קטנים מ-$f_s$, לא יתרחש קיפול ספקטרלי.</li>
              <li>קיפול ספקטרלי מתרחש כאשר תדרי האות גדולים מ-$f_s/2$, ולכן גם אם $f_s$ גדול מתדרי האות עדיין עלול להתרחש קיפול.</li>
            </ol>
          </li>
        </ol>`,
      quickAnswer: R`(א) $1400,\; 2400\,\mathrm{Hz}$. (ב) ב-$3000$ ($f_N=1500$): $2400 \to \mathbf{600\,\mathrm{Hz}}$. (ג) ב-$3200$ ($f_N=1600$): תדירות <strong>אחת</strong> מתקפלת: $2400 \to \mathbf{800\,\mathrm{Hz}}$. (ד) טענות <strong>1 ו-4 נכונות</strong> (טענות 2 ו-3 שגויות כי כתבו $f_s$ במקום $f_s/2$).`,
      strategy: R`<ul>
        <li><strong>שלב 1 — פירוק ממכפלה לסכום:</strong> $\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)]$.</li>
        <li><strong>שלב 2 — השוואה ל-$f_N = f_s/2$ (לעולם לא $f_s$!):</strong> כל תדר $f > f_N$ מתקפל אל $|f - m f_s| \in [0, f_N]$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף (א):</strong>
          $$x(t) = \frac{1}{2}\cos\bigl(2\pi(1900-500)t\bigr) + \frac{1}{2}\cos\bigl(2\pi(1900+500)t\bigr) = 0.5\cos(2\pi\cdot 1400t) + 0.5\cos(2\pi\cdot 2400t)$$
          לכן התדירויות לפני הדגימה הן: $\mathbf{1400\,\mathrm{Hz}}$ ו-$\mathbf{2400\,\mathrm{Hz}}$.</li>
        <li><strong>סעיף (ב) — $f_s = 3000\,\mathrm{Hz}$ ($f_N = 1500\,\mathrm{Hz}$):</strong>
          $1400 < 1500$ (לא מתקפלת); $2400 > 1500$ מתקפלת אל $|3000 - 2400| = \mathbf{600\,\mathrm{Hz}}$.</li>
        <li><strong>סעיף (ג) — $f_s = 3200\,\mathrm{Hz}$ ($f_N = 1600\,\mathrm{Hz}$):</strong>
          $1400 < 1600$ (לא מתקפלת); $2400 > 1600$ מתקפלת אל $|3200 - 2400| = \mathbf{800\,\mathrm{Hz}}$. סה"כ <strong>תדירות אחת</strong> עוברת קיפול.</li>
        <li><strong>סעיף (ד) — ניתוח כל 4 הטענות המקוריות:</strong>
          <div class="table-wrap" style="margin-top:6px"><table class="sp-table">
            <thead><tr><th>#</th><th>הטענה המקורית</th><th>אמת/שקר</th><th>נימוק מתמטי</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>קיפול ספקטרלי יכול לגרום לשני אותות שונים לחלוטין בתחום הזמן להיראות זהים לאחר דגימה.</td><td><span class="tag ok">נכון</span></td><td>למשל $\cos(2\pi\cdot 2400t)$ ו-$\cos(2\pi\cdot 600t)$ מפיקים דגימות זהות לחלוטין ב-$f_s=3000\,\mathrm{Hz}$.</td></tr>
              <tr><td>2</td><td>המסנן הנמוך-עובר לפני הדגימה (Anti-aliasing) נועד למנוע תדרים מעל $f_s$ מלהיכנס לדגימה ולכן מבטל קיפול ספקטרלי.</td><td><span class="tag bad">לא נכון</span></td><td>הגבול הקובע הוא $\mathbf{f_s/2}$ (לא $f_s$!), וגם מסנן מעשי רק מנחית ולא מבטל באופן מושלם.</td></tr>
              <tr><td>3</td><td>כל עוד כל תדרי האות קטנים מ-$f_s$, לא יתרחש קיפול ספקטרלי.</td><td><span class="tag bad">לא נכון</span></td><td>רכיב בין $f_s/2$ ל-$f_s$ (כמו $2400 < 3000$ כאן!) עדיין עובר קיפול! נדרש $f < f_s/2$.</td></tr>
              <tr><td>4</td><td>קיפול ספקטרלי מתרחש כאשר תדרי האות גדולים מ-$f_s/2$, ולכן גם אם $f_s$ גדול מתדרי האות עדיין עלול להתרחש קיפול.</td><td><span class="tag ok">נכון</span></td><td>תנאי אי-ההתחזות הוא $f_s > 2f_{\max}$, ולכן $f_{\max} < f_s < 2f_{\max}$ עדיין גורם לקיפול!</td></tr>
            </tbody>
          </table></div></li>
      </ol>`,
      mistakes: R`<ul>
        <li>להשוות את תדרי האות ל-$f_s$ במקום ל-$f_s/2$, או לקרוא את $1900, 500$ כתדרים לפני פתיחת המכפלה.</li>
      </ul>`,
      figure: {
        type: "aliasing-signed",
        samplingRates: [3000, 3200, 5000],
        ylabel: "מקדם קוסינוס",
        components: [
          { amp: 0.5, wave: "cos", f: 1400, phaseDeg: 0 },
          { amp: 0.5, wave: "cos", f: 2400, phaseDeg: 0 }
        ]
      }
    },

    /* ===================== MOED B (Jan 2026) ===================== */
    {
      id: "moed-b-q1",
      group: "moed-b",
      groupTitle: "בוחן מועד ב' (ינואר 2026)",
      shortLabel: "מועד ב' · שאלה 1",
      shortTopic: "סימטריה ומקדמים",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "מועד ב' — שאלה 1: מלכודת הסימטריה! גל מרובע אי-זוגי ושאלה על aₙ",
      source: "Bohan_moed_B.pdf, Question 1",
      question: R`האות המחזורי $x(t)$ בעל מחזור $T=4$ מוגדר:
        $$x(t)=\begin{cases}2, & 0\le t < 2, \\ -2, & 2\le t < 4.\end{cases}$$
        <ol type="א">
          <li>חשב את מקדמי פורייה הקוסינוסיים $a_n$.</li>
          <li>אילו הרמוניות אינן מתאפסות (זוגיות / אי-זוגיות)? נמק.</li>
        </ol>`,
      quickAnswer: R`<strong>מלכודת סימטריה!</strong> האות אי-זוגי ($x(-t)=-x(t)$) $\implies$ <strong>$a_0 = 0$ ו-$a_n = 0$ לכל $n \ge 1$!</strong> ההרמוניות שאינן מתאפסות הן <strong>האי-זוגיות בלבד</strong> (רכיבי סינוס בלבד: $b_n=\frac{8}{n\pi}$ לאי-זוגיים).`,
      strategy: R`<ul>
        <li>שימו לב שהשאלה ביקשה <strong>$a_n$</strong> (קוסינוס), לא $b_n$! בהרחבה מחזורית ל-$[-2,0)$ מתקבל $x(t)=-2=-x(-t)$ (אי-זוגי), וגם $x(t+2)=-x(t)$ (חצי-מחזור).</li>
        <li>מראים הן מסימטריה והן באינטגרל מפורש ש-$a_n=0$ לכל $n$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף (א) — חישוב $a_n$ ($\omega_0 = \frac{2\pi}{4} = \frac{\pi}{2}$):</strong>
          $$a_0 = \frac{2}{4}\left[\int_0^2 2\,dt - \int_2^4 2\,dt\right] = 0.$$
          $$a_n = \frac{2}{4}\left[\int_0^2 2\cos\!\left(\frac{n\pi t}{2}\right)dt - \int_2^4 2\cos\!\left(\frac{n\pi t}{2}\right)dt\right] = \frac{2}{n\pi}\Bigl[(\sin(n\pi)-0) - (\sin(2n\pi)-\sin(n\pi))\Bigr] = \mathbf{0}\quad \forall n\ge 1.$$</li>
        <li><strong>סעיף (ב) — אילו הרמוניות אינן מתאפסות? נמק:</strong>
          כיוון ש-$x(t+2)=-x(t)$ (אנטי-סימטריית חצי-מחזור) והאות אי-זוגי, כל $a_n=0$ ורק מקדמי הסינוס <strong>האי-זוגיים</strong> ($n=1,3,5,\dots$) שורדים: $b_n = \frac{4}{n\pi}(1-(-1)^n) = \frac{8}{n\pi}$ ל-$n$ אי-זוגי, ו-$0$ ל-$n$ זוגי.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשב $b_n=\frac{8}{n\pi}$ מתוך הרגל ממועד א' ולשכוח שהשאלה ביקשה $a_n$!</li>
      </ul>`,
      figure: {
        type: "fourier-series",
        kind: "sq-odd",
        T: 4, A: 2,
        defaultHarmonics: 3,
        spectrumMode: "an-zero-bn",
        symmetryLabel: "אי-זוגי ⟹ כל aₙ = 0! (ירוק על הציר)",
        waveTitle: "1. האות המקורי x(t) = ±2 (T=4)",
        specTitle: "2. כל aₙ = 0 (נקודות ירוקות) מול bₙ אי-זוגיים (כחול)",
        waveCaption: "הרחבה ל-[-4,4] מוכיחה מיידית ש-x(-t) = -x(t).",
        specCaption: "מקדמי הקוסינוס aₙ שווים אפס זהותית לכל n; רק bₙ האי-זוגיים שונים מאפס."
      }
    },

    {
      id: "moed-b-q2",
      group: "moed-b",
      groupTitle: "בוחן מועד ב' (ינואר 2026)",
      shortLabel: "מועד ב' · שאלה 2",
      shortTopic: "התמרת פורייה",
      topicId: "ft",
      arch: "T3",
      priority: "P1",
      title: "מועד ב' — שאלה 2: התמרת פורייה (3e⁻²ᵗu − 2e⁻⁵ᵗu + 4δ(t−1))",
      source: "Bohan_moed_B.pdf, Question 2",
      question: R`נתון האות:
        $$x(t) = 3e^{-2t}u(t) - 2e^{-5t}u(t) + 4\delta(t-1)$$
        <ol type="א">
          <li>מצא את התמרת פורייה $X(f)$.</li>
          <li>חשב את $X(f)$ עבור $f=0$.</li>
        </ol>`,
      quickAnswer: R`$$X(f) = \frac{3}{2+j2\pi f} - \frac{2}{5+j2\pi f} + 4e^{-j2\pi f}, \qquad X(0) = \frac{3}{2} - \frac{2}{5} + 4 = \mathbf{5.1}.$$`,
      strategy: R`<ul>
        <li>לינאריות + זוגות בסיס בתחום $f$: $Ae^{-at}u(t) \leftrightarrow \frac{A}{a+j2\pi f}$ ו-$B\delta(t-t_0) \leftrightarrow B e^{-j2\pi f t_0}$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף (א):</strong> $X(f) = \dfrac{3}{2+j2\pi f} - \dfrac{2}{5+j2\pi f} + 4e^{-j2\pi f}$.</li>
        <li><strong>סעיף (ב):</strong> $X(0) = \frac{3}{2} - \frac{2}{5} + 4e^0 = 1.5 - 0.4 + 4 = \mathbf{5.1} = \frac{51}{10}$.</li>
        <li><strong>הרחבה לתרגול:</strong> שימו לב ש-$x(0^+)=3-2=1 \ne X(0)=5.1$ ($X(0)$ הוא השטח הכולל כולל משקל ההלם).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להחזיר $x(0^+)=1$ במקום $X(0)=5.1$, או להשתמש בסימן פלוס במעריך של $\delta(t-1)$.</li>
      </ul>`,
      figure: {
        type: "ft-time-freq",
        terms: [
          { type: "exp", A: 3, a: 2, t0: 0 },
          { type: "exp", A: -2, a: 5, t0: 0 },
          { type: "delta", A: 4, t0: 1 }
        ],
        tmax: 2.5, fmax: 2.5
      }
    },

    {
      id: "moed-b-q3",
      group: "moed-b",
      groupTitle: "בוחן מועד ב' (ינואר 2026)",
      shortLabel: "מועד ב' · שאלה 3",
      shortTopic: "קיפול והתנגשות",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "מועד ב' — שאלה 3: קיפול עם היפוך סימן והתנגשות (2500 / 3200 Hz) + כל 4 הטענות",
      source: "Bohan_moed_B.pdf, Question 3",
      question: R`נתון האות:
        $$x(t) = \sin(2\pi\cdot 1200\,t)\cos^2(2\pi\cdot 400\,t)$$
        קצב הדגימה הוא: $f_s = 2500\,\mathrm{Hz}$.
        <ol type="א">
          <li>פתח את האות לצירוף סינוסים וקוסינוסים ומצא את כל תדירויות האות לפני הדגימה.</li>
          <li>אילו תדירויות עוברות קיפול בקצב דגימה זה, ומהן תדירויות הקיפול המתקבלות?</li>
        </ol>
        נניח כעת שקצב הדגימה משתנה ל-$f_s = 3200\,\mathrm{Hz}$.
        <ol type="א" start="3">
          <li>האם מתרחש קיפול ספקטרלי במקרה זה? אם כן – אילו תדירויות מתקפלות.</li>
          <li>בחר את הטענות הנכונות לגבי קיפול ספקטרלי:
            <ol>
              <li>קיפול ספקטרלי יכול לגרום לאיבוד מידע בלתי הפיך באות הנדגם.</li>
              <li>קיפול ספקטרלי מתרחש רק כאשר $f_s < f_{\max}$.</li>
              <li>מסנן Anti-aliasing מונע קיפול על ידי הגברת התדרים הגבוהים.</li>
              <li>אם האות מחזורי בזמן, קיפול ספקטרלי אינו יכול להתרחש.</li>
            </ol>
          </li>
        </ol>`,
      quickAnswer: R`(א) $0.25\sin(2\pi\cdot 400t)+0.50\sin(2\pi\cdot 1200t)+0.25\sin(2\pi\cdot 2000t) \implies 400, 1200, 2000\,\mathrm{Hz}$. (ב) ב-$2500$: $2000 \to \mathbf{500\,\mathrm{Hz}}$ ($-0.25\sin$). (ג) ב-$3200$: כן! $2000 \to \mathbf{1200\,\mathrm{Hz}}$ עם היפוך סימן ($0.50-0.25=\mathbf{+0.25\sin}$!). (ד) <strong>טענה 1 בלבד</strong>.`,
      strategy: R`<ul>
        <li><strong>שלב 1 — פירוק טריגונומטרי:</strong> $\cos^2\theta = \frac{1+\cos 2\theta}{2}$ ואז $\sin\alpha\cos\beta = \frac{1}{2}[\sin(\alpha+\beta)+\sin(\alpha-\beta)]$.</li>
        <li><strong>שלב 2 — קיפול עם סימן לסינוס:</strong> באזור $(f_s/2, f_s)$ מתקיים $\sin(2\pi f t_n) = -\sin(2\pi(f_s-f)t_n)$!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף (א) — פירוק מלא:</strong>
          $$x(t) = \sin(2\pi\cdot 1200t)\frac{1+\cos(2\pi\cdot 800t)}{2} = \mathbf{0.25\sin(2\pi\cdot 400t) + 0.50\sin(2\pi\cdot 1200t) + 0.25\sin(2\pi\cdot 2000t)}$$
          תדירויות לפני הדגימה: $\mathbf{400,\; 1200,\; 2000\,\mathrm{Hz}}$.</li>
        <li><strong>סעיף (ב) — $f_s = 2500\,\mathrm{Hz}$ ($f_N = 1250\,\mathrm{Hz}$):</strong>
          $400, 1200 < 1250$ לא מתקפלות; $2000 > 1250$ מתקפלת אל $|2500 - 2000| = \mathbf{500\,\mathrm{Hz}}$ (עם היפוך סימן: $-0.25\sin(2\pi\frac{500}{2500}n)$).</li>
        <li><strong>סעיף (ג) — $f_s = 3200\,\mathrm{Hz}$ ($f_N = 1600\,\mathrm{Hz}$):</strong>
          <strong>כן!</strong> $2000 > 1600$ מתקפלת אל $|3200 - 2000| = \mathbf{1200\,\mathrm{Hz}}$.<br>
          <strong>הרחבה לתרגול (חיבור אלגברי בהתנגשות):</strong> בגלל היפוך הסימן של הסינוס, $+0.25\sin(2\pi\cdot 2000t_n) = -0.25\sin(2\pi\cdot 1200t_n)$, ולכן $0.50 - 0.25 = \mathbf{+0.25}$:
          $$x[n] = 0.25\sin\!\left(2\pi\frac{400}{3200}n\right) + \mathbf{0.25}\sin\!\left(2\pi\frac{1200}{3200}n\right).$$</li>
        <li><strong>סעיף (ד) — ניתוח כל 4 הטענות המקוריות:</strong>
          <div class="table-wrap" style="margin-top:6px"><table class="sp-table">
            <thead><tr><th>#</th><th>הטענה המקורית</th><th>אמת/שקר</th><th>נימוק מתמטי</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>קיפול ספקטרלי יכול לגרום לאיבוד מידע בלתי הפיך באות הנדגם.</td><td><span class="tag ok">נכון</span></td><td>תדרים שונים מתערבבים על אותו תדר בבסיס (כמו $2000$ ו-$1200\,\mathrm{Hz}$ כאן) ואי אפשר להפרידם אחרי הדגימה.</td></tr>
              <tr><td>2</td><td>קיפול ספקטרלי מתרחש רק כאשר $f_s < f_{\max}$.</td><td><span class="tag bad">לא נכון</span></td><td>קיפול מתרחש כבר כאשר $f_s \le 2f_{\max}$ (למשל $f_s=3200 > f_{\max}=2000$ ועדיין יש קיפול!).</td></tr>
              <tr><td>3</td><td>מסנן Anti-aliasing מונע קיפול על ידי הגברת התדרים הגבוהים.</td><td><span class="tag bad">לא נכון</span></td><td>הפוך! מסנן Anti-Aliasing הוא מסנן נמוך-עובר (LPF) ש<strong>מנחית/חוסם</strong> תדרים גבוהים מעל $f_s/2$.</td></tr>
              <tr><td>4</td><td>אם האות מחזורי בזמן, קיפול ספקטרלי אינו יכול להתרחש.</td><td><span class="tag bad">לא נכון</span></td><td>גם סינוסים וגלים מחזוריים עוברים קיפול אם יש להם רכיב מעל $f_s/2$!</td></tr>
            </tbody>
          </table></div></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחבר עוצמות ($0.50+0.25=0.75$) במקום מקדמים מכוונים ($0.50-0.25=0.25$)!</li>
        <li>בלבול בין מקדם סינוס מכוון ($0.25$), ספקטרום חד-צדדי ($0.25$), ומשקל הלם דו-צדדי ב-FT ($0.125$) — עברו בין 3 תצוגות הספקטרום בגרף למטה!</li>
      </ul>`,
      figure: {
        type: "aliasing-signed",
        samplingRates: [3200, 2500, 4500],
        ylabel: "מקדם סינוס מכוון (±)",
        components: [
          { amp: 0.25, wave: "sin", f: 400, phaseDeg: 0 },
          { amp: 0.50, wave: "sin", f: 1200, phaseDeg: 0 },
          { amp: 0.25, wave: "sin", f: 2000, phaseDeg: 0 }
        ]
      }
    },

    /* ===================== PREP QUESTIONS Q1–Q7 ===================== */
    {
      id: "prep-q1",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q1",
      shortTopic: "מקדמים מרוכבים Cₖ",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "שאלת הכנה Q1: אות מפוצל, נוסחה כללית ל-Cₖ, חישוב C₁, C₂ ופרסוול",
      source: "Questions_bohan.pdf, Question 1",
      question: R`אות מחזורי בעל מחזור $T=4$ מוגדר על מחזור אחד (בהרחבה מחזורית במחזור 4):
        $$x(t)=\begin{cases}t, & -2 < t < 0 \\ 2-t, & 0 < t < 2\end{cases}$$
        <ol>
          <li>כתבו את $x(t)$ באמצעות פונקציות מדרגה $u(t)$.</li>
          <li>רשמו את מקדמי טור פורייה המרוכבים $C_k$ (נוסחה כללית!).</li>
          <li>חשבו את $C_1$ ואת $C_2$.</li>
          <li>באמצעות שוויון פרסוול, רשמו את הביטוי (וחשבו את הערך) להספק הממוצע של $x(t)$.</li>
        </ol>`,
      quickAnswer: R`$x(t)=t[u(t+2)-u(t)]+(2-t)[u(t)-u(t-2)]$.
        $$C_k = \begin{cases}\dfrac{4}{k^2\pi^2} - j\dfrac{2}{k\pi}, & k\text{ אי-זוגי} \\ 0, & k\text{ זוגי}\end{cases}$$
        $C_1 = \dfrac{4}{\pi^2} - j\dfrac{2}{\pi} = \dfrac{2(2-j\pi)}{\pi^2}$, \; $C_2 = 0$, \; $P = \sum_{k=-\infty}^{\infty}|C_k|^2 = \mathbf{\dfrac{4}{3}}$.`,
      strategy: R`<ul>
        <li><strong>אנטי-סימטריית חצי-מחזור:</strong> עבור $t\in(-2,0)$ מתקיים $x(t+2) = 2-(t+2) = -t = -x(t)$ $\implies$ כל $C_k$ זוגי ($C_0, C_2, C_4,\dots$) מתאפס מיד!</li>
        <li><strong>קדומה נקייה בלי טעויות סימן:</strong> עבור $(2-t)e^{\gamma t}$ בדקו בגזירה ישירה ש-$\frac{d}{dt}\!\left[e^{\gamma t}\left(\frac{2-t}{\gamma}+\frac{1}{\gamma^2}\right)\right] = (2-t)e^{\gamma t}$ ✓!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף 1 — מדרגות יחידה על $(-2,2)$:</strong>
          $$x(t) = t\bigl[u(t+2)-u(t)\bigr] + (2-t)\bigl[u(t)-u(t-2)\bigr]$$</li>
        <li><strong>סעיף 2 — נוסחה כללית ל-$C_k$ ($\omega_0 = \frac{2\pi}{4} = \frac{\pi}{2}$, נסמן $\gamma_k = -j k\frac{\pi}{2}$):</strong>
          מהצבת $u = t + 2$ באינטגרל על $(-2,0)$ ומהעובדה ש-$x(u-2) = -x(u)$:
          $$C_k = \frac{1}{4}\int_{-2}^2 x(t)e^{\gamma_k t}\,dt = \frac{1 - (-1)^k}{4}\int_0^2 (2-t)e^{\gamma_k t}\,dt$$
          <ul>
            <li>עבור $k$ <strong>זוגי</strong> (כולל $k=0$): $1-(-1)^k = 0 \implies \mathbf{C_k = 0}$.</li>
            <li>עבור $k$ <strong>אי-זוגי</strong>: $1-(-1)^k = 2$ ו-$e^{2\gamma_k} = e^{-jk\pi} = -1$. באמצעות הקדומה המדויקת:
              $$C_k = \frac{1}{2}\left[e^{\gamma_k t}\left(\frac{2-t}{\gamma_k} + \frac{1}{\gamma_k^2}\right)\right]_0^2 = \frac{1}{2}\left[\left(-\frac{1}{\gamma_k^2}\right) - \left(\frac{2}{\gamma_k} + \frac{1}{\gamma_k^2}\right)\right] = -\frac{1}{\gamma_k} - \frac{1}{\gamma_k^2}$$
              בהצבת $\gamma_k = -j\frac{k\pi}{2}$ (לכן $-\frac{1}{\gamma_k} = -j\frac{2}{k\pi}$ ו-$\gamma_k^2 = -\frac{k^2\pi^2}{4} \implies -\frac{1}{\gamma_k^2} = +\frac{4}{k^2\pi^2}$):
              $$\boxed{C_k = \begin{cases}\dfrac{4}{k^2\pi^2} - j\dfrac{2}{k\pi}, & k\text{ אי-זוגי} \\[8pt] 0, & k\text{ זוגי}\end{cases}}$$</li>
          </ul></li>
        <li><strong>סעיף 3 — חישוב $C_1$ ו-$C_2$:</strong>
          בהצבת $k=1$: $\mathbf{C_1 = \dfrac{4}{\pi^2} - j\dfrac{2}{\pi} = \dfrac{2(2-j\pi)}{\pi^2}}$ ($|C_1|\approx 0.755$).<br>
          בהצבת $k=2$: $\mathbf{C_2 = 0}$.</li>
        <li><strong>סעיף 4 — הספק ממוצע לפי פרסוול:</strong>
          $$P = \sum_{k=-\infty}^{\infty}|C_k|^2 = \frac{1}{4}\int_{-2}^2 |x(t)|^2\,dt = \frac{1}{4}\left[\int_{-2}^0 t^2\,dt + \int_0^2 (2-t)^2\,dt\right] = \frac{1}{4}\left(\frac{8}{3}+\frac{8}{3}\right) = \mathbf{\frac{4}{3}}.$$</li>
      </ol>`,
      mistakes: R`<ul>
        <li>טעות סימן בקדומה של $(2-t)e^{\gamma t}$ — תמיד בדקו בגזירה: $\left[e^{\gamma t}\left(\frac{2-t}{\gamma}+\frac{1}{\gamma^2}\right)\right]' = (2-t)e^{\gamma t}$!</li>
        <li>לטעות ולחשוב שהאות אי-זוגי (הוא אינו אי-זוגי, רק אנטי-סימטרי בחצי-מחזור).</li>
      </ul>`,
      figure: {
        type: "fourier-series",
        kind: "prep-q1",
        T: 4, A: 2, ymax: 2.8,
        defaultHarmonics: 4,
        spectrumMode: "ck",
        symmetryLabel: "אנטי-סימטריית חצי-מחזור ⟹ C₀=C₂=C₄=0!",
        waveTitle: "1. האות המפוצל x(t) (קפיצה ב-t=0)",
        specTitle: "2. גודל המקדמים המרוכבים |Cₙ|",
        waveCaption: "האות אינו אי-זוגי, אך x(t+2) = -x(t) ולכן כל C_k הזוגיים מתאפסים.",
        specCaption: "|C₁| ≈ 0.755, |C₂| = 0, |C₃| ≈ 0.217 — כל ההרמוניות הזוגיות אפס."
      }
    },

    {
      id: "prep-q2",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q2",
      shortTopic: "שן מסור x(t)=3t",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "שאלת הכנה Q2: שן מסור x(t)=3t על (-1,1) — אי-זוגיות בלי חצי-מחזור",
      source: "Questions_bohan.pdf, Question 2",
      question: R`נתון האות המחזורי $x(t)=3t$ עבור $-1 < t < 1$, עם $x(t+2)=x(t)$.
        <ol>
          <li>הראו ש-$x(t)$ היא פונקציה אי-זוגית.</li>
          <li>הסבירו מדוע רק מקדמי סינוס מופיעים בטור פורייה.</li>
          <li>חשבו את $b_1$ ואת $b_3$.</li>
          <li>רשמו ביטוי (וחשבו) לאנרגיה הכוללת במחזור אחד.</li>
        </ol>`,
      quickAnswer: R`$x(-t)=-x(t) \implies a_0=a_n=0$. $b_n = -\frac{6(-1)^n}{n\pi} \implies \mathbf{b_1=\frac{6}{\pi},\; b_3=\frac{2}{\pi}}$ (וגם $b_2=-\frac{3}{\pi}\ne 0$!). אנרגיה במחזור: $E_T = \int_{-1}^1 9t^2\,dt = \mathbf{6}$.`,
      strategy: R`<ul>
        <li>$x(-t) = -x(t) \implies$ אי-זוגית $\implies a_0=a_n=0$. אבל $x(t+1)\ne -x(t) \implies$ גם הרמוניות זוגיות שורדות בסימן מתחלף!</li>
      </ul>`,
      derivation: R`<ol>
        <li>$x(-t) = 3(-t) = -3t = -x(t)$ לכל $t\in(-1,1) \implies$ אי-זוגית.</li>
        <li>$x(t)\cos(n\pi t)$ היא מכפלת אי-זוגית בזוגית = אי-זוגית, ולכן האינטגרל על הקטע הסימטרי $[-1,1]$ מתאפס ($a_0=a_n=0$).</li>
        <li>$\omega_0=\pi$; מהאינטגרל המוכן $\int t\sin(\alpha t)\,dt = -\frac{t\cos\alpha t}{\alpha}+\frac{\sin\alpha t}{\alpha^2}$:
          $$b_n = \frac{4}{2}\int_0^1 3t\sin(n\pi t)\,dt = 6\left[-\frac{t\cos(n\pi t)}{n\pi}+\frac{\sin(n\pi t)}{(n\pi)^2}\right]_0^1 = -\frac{6(-1)^n}{n\pi} \implies \mathbf{b_1=\frac{6}{\pi},\; b_3=\frac{2}{\pi}}.$$</li>
        <li>אנרגיה במחזור אחד: $E_T = \int_{-1}^{1} |3t|^2\,dt = 9\left[\frac{t^3}{3}\right]_{-1}^{1} = \mathbf{6}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להניח ש-$b_2=0$ כי האות אי-זוגי — כאן $b_2=-3/\pi \ne 0$!</li>
        <li>להחזיר הספק $P=3$ במקום אנרגיה במחזור $E_T=6$.</li>
      </ul>`,
      figure: {
        type: "fourier-series",
        kind: "ramp-odd",
        T: 2, A: 3, ymax: 4.0,
        defaultHarmonics: 5,
        spectrumMode: "bn",
        symmetryLabel: "אי-זוגי (aₙ=0), אך גם n זוגיים קיימים (סימן מתחלף!)",
        waveTitle: "1. שן מסור x(t)=3t על (-1,1)",
        specTitle: "2. ספקטרום bₙ = −6(−1)ⁿ/(nπ) — סימן מתחלף!",
        waveCaption: "אי-רציפות של 6 יחידות ב-t = ±1, ±3.",
        specCaption: "שימו לב: בניגוד לגל מרובע, כאן גם ההרמוניות הזוגיות (n=2,4,6...) שונות מאפס ושליליות!"
      }
    },

    {
      id: "prep-q3",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q3",
      shortTopic: "קונבולוציה y=x*h",
      topicId: "lti",
      arch: "T4",
      priority: "P0",
      title: "שאלת הכנה Q3: קונבולוציה של מלבן ואקספוננט — גרף נע + נוסחה מפוצלת מלאה",
      source: "Questions_bohan.pdf, Question 3",
      question: R`$$x(t) = u(t) - u(t-1), \qquad h(t) = e^{-2t}u(t), \qquad y(t) = x * h.$$
        <ol>
          <li>תארו את הצורה הכללית של $y(t)$.</li>
          <li>רשמו את $X(f)$, התמרת פורייה של $x(t)$.</li>
          <li>רשמו את $H(f)$, התמרת פורייה של $h(t)$.</li>
          <li>השתמשו במשפט הקונבולוציה כדי לרשום $Y(f) = X(f)H(f)$.</li>
        </ol>`,
      quickAnswer: R`$$y(t)=\begin{cases}0, & t<0 \\ \dfrac{1-e^{-2t}}{2}, & 0\le t < 1 \\ \dfrac{1-e^{-2}}{2}e^{-2(t-1)}, & t\ge 1\end{cases}$$
        $X(f)=\frac{1-e^{-j2\pi f}}{j2\pi f}$, $H(f)=\frac{1}{2+j2\pi f}$, $Y(f)=X(f)H(f)$ (שיא $y(1)\approx 0.4323$).`,
      strategy: R`<ul>
        <li>חפיפת $x(\tau)$ על $[0,1]$ עם $h(t-\tau)$ על $(-\infty, t]$ מתרחשת בקטע $[0, \min(1,t)]$.</li>
        <li>3 תחומים: $t<0$ (אפס), $0\le t<1$ (עלייה לשיא), $t\ge 1$ (דעיכה אקספוננציאלית).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף 1 + הרחבה לתרגול (הביטוי המפוצל המדויק של $y(t)$):</strong>
          <ul>
            <li>$t < 0$: אין חפיפה $\implies y(t)=0$.</li>
            <li>$0 \le t < 1$: $y(t) = \int_0^t e^{-2(t-\tau)}\,d\tau = \mathbf{\frac{1-e^{-2t}}{2}}$, מגיע לשיא $y(1)=\frac{1-e^{-2}}{2}\approx \mathbf{0.432332}$.</li>
            <li>$t \ge 1$: $y(t) = \int_0^1 e^{-2(t-\tau)}\,d\tau = \mathbf{\frac{1-e^{-2}}{2}e^{-2(t-1)}}$.</li>
          </ul></li>
        <li><strong>סעיף 2:</strong> $X(f) = \int_0^1 e^{-j2\pi ft}\,dt = \dfrac{1-e^{-j2\pi f}}{j2\pi f} = \mathrm{sinc}(f)e^{-j\pi f}$.</li>
        <li><strong>סעיף 3:</strong> $H(f) = \int_0^\infty e^{-2t}e^{-j2\pi ft}\,dt = \dfrac{1}{2+j2\pi f}$.</li>
        <li><strong>סעיף 4:</strong> $Y(f) = X(f)H(f) = \dfrac{1-e^{-j2\pi f}}{j2\pi f(2+j2\pi f)}$ (בדיקה: $Y(0)=X(0)H(0)=1\cdot\frac{1}{2}=0.5$ ✓).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לשרטט קפיצה חדה ב-$y(t)$ ב-$t=0$ או $t=1$ — הקונבולוציה תמיד רציפה!</li>
      </ul>`,
      figure: { type: "convolution", a: 2, B: 1, defaultT: 0.7 }
    },

    {
      id: "prep-q4",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q4",
      shortTopic: "חלון × קוסינוס",
      topicId: "windowing",
      arch: "T4b",
      priority: "P0",
      title: "שאלת הכנה Q4: חלון מלבני × קוסינוס — הזזת ספקטרום sinc (והערת 1/2π)",
      source: "Questions_bohan.pdf, Question 4",
      question: R`$$p(t) = u(t) - u(t-2), \qquad v(t) = \cos(4t), \qquad s(t) = p(t)\,v(t).$$
        <ol>
          <li>ציינו את קטע הזמן שבו $s(t) = \cos(4t)$.</li>
          <li>רשמו את $P(f)$ ואת $V(f)$, התמרות פורייה של $p(t)$ ושל $v(t)$.</li>
          <li>רשמו את $S(f) = \frac{1}{2\pi}(P * V)(f)$ <em>(כפי שנוסח בדף המקורי; ראו הערת המוסכמה למטה!)</em>.</li>
        </ol>`,
      quickAnswer: R`קטע: $[0,2)$ ($f_0=\frac{2}{\pi}\approx 0.637\,\mathrm{Hz}$). $P(f)=\frac{1-e^{-j4\pi f}}{j2\pi f}=2\mathrm{sinc}(2f)e^{-j2\pi f}$, $V(f)=\frac{1}{2}[\delta(f-\frac{2}{\pi})+\delta(f+\frac{2}{\pi})]$. בתחום $f$ הנכון: $S(f)=(P*V)(f)=\frac{1}{2}[P(f-\frac{2}{\pi})+P(f+\frac{2}{\pi})]$ (ולפי נוסחת הסעיף הנתונה עם $\frac{1}{2\pi}$: $\frac{1}{4\pi}[P(f-\frac{2}{\pi})+P(f+\frac{2}{\pi})]$).`,
      strategy: R`<ul>
        <li>$\cos(4t) = \cos(2\pi\cdot\frac{2}{\pi}t) \implies f_0 = \frac{2}{\pi}\,\mathrm{Hz}$.</li>
        <li>בתחום $f$ (הרץ) אין פקטור $\frac{1}{2\pi}$ במשפט הכפל; דף השאלות המקורי כלל אותו ממוסכמת $\omega$, ולכן נציג את שתי התוצאות בבירור.</li>
      </ul>`,
      derivation: R`<ol>
        <li>$s(t)=\cos(4t)$ בקטע $\mathbf{0 \le t < 2}$ ואפס מחוצה לו.</li>
        <li>$P(f) = \int_0^2 e^{-j2\pi ft}\,dt = \dfrac{1-e^{-j4\pi f}}{j2\pi f} = 2\mathrm{sinc}(2f)e^{-j2\pi f}$, \; $V(f) = \dfrac{1}{2}\left[\delta\!\left(f-\frac{2}{\pi}\right)+\delta\!\left(f+\frac{2}{\pi}\right)\right]$.</li>
        <li><strong>קונבולוציה בתדר:</strong>
          <ul>
            <li><em>נכון מתמטית בתחום $f$ (הרצאה 4):</em> $S(f) = (P*V)(f) = \mathbf{\frac{1}{2}\left[P\!\left(f-\frac{2}{\pi}\right) + P\!\left(f+\frac{2}{\pi}\right)\right]}$.</li>
            <li><em>לפי הנוסחה הכתובה בסעיף 3 של הדף המקורי:</em> $\frac{1}{2\pi}(P*V)(f) = \frac{1}{4\pi}\left[P\!\left(f-\frac{2}{\pi}\right) + P\!\left(f+\frac{2}{\pi}\right)\right]$.</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לכתוב $f_0 = 4\,\mathrm{Hz}$ במקום לחלק ב-$2\pi$ ($f_0 = 2/\pi\,\mathrm{Hz}$).</li>
      </ul>`,
      figure: { type: "windowed-cosine" }
    },

    {
      id: "prep-q5",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q5",
      shortTopic: "סינוס נעלם ב-400 Hz",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "שאלת הכנה Q5: קיפול + רכיב הסינוס הנעלם ב-400 Hz (0.6·sin(2πn) ≡ 0!)",
      source: "Questions_bohan.pdf, Question 5",
      question: R`$$x(t) = \sin(300\pi t) + 0.6\sin(800\pi t) + 0.4\sin(1400\pi t), \qquad f_s = 400\,\mathrm{Hz}.$$
        <ol>
          <li>המירו כל תדירות זוויתית לתדירות בהרץ.</li>
          <li>חשבו את תדר נייקוויסט ובדקו אילו רכיבים חורגים ממנו.</li>
          <li>חשבו את תדרי הקיפול של כל רכיב החורג מנייקוויסט.</li>
          <li>קבעו האם קיימים רכיבים מקופלים שחופפים (מתמפים לאותו תדר).</li>
        </ol>`,
      quickAnswer: R`תדרים: $150, 400, 700\,\mathrm{Hz}$ ($f_N=200\,\mathrm{Hz}$). $400\to 0\,\mathrm{Hz}$ אך <strong>נעלם לחלוטין כי $0.6\sin(2\pi n)=0$!</strong> $700\to 100\,\mathrm{Hz}$ עם היפוך סימן ($-0.4\sin$). אין חפיפה: $x[n] = \sin(\frac{3\pi n}{4}) - 0.4\sin(\frac{\pi n}{2})$.`,
      strategy: R`<ul>
        <li>חלקו ב-$2\pi$: $300\pi\to 150$, $800\pi\to 400$, $1400\pi\to 700\,\mathrm{Hz}$.</li>
        <li>הציבו $t_n = n/400$ ישירות כדי לזהות הן את התאפסות הסינוס ($0.6\sin(2\pi n)=0$) והן את היפוך הסימן ($-0.4\sin(\frac{\pi n}{2})$).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף 1 (המרה להרץ):</strong> $f_1=150\,\mathrm{Hz},\; f_2=400\,\mathrm{Hz},\; f_3=700\,\mathrm{Hz}$.</li>
        <li><strong>סעיף 2 (נייקוויסט):</strong> $f_N = 400/2 = 200\,\mathrm{Hz}$. חורגים: $400\,\mathrm{Hz}$ ו-$700\,\mathrm{Hz}$.</li>
        <li><strong>סעיף 3 + הרחבה לתרגול (הצבה מפורשת $t_n = n/400$):</strong>
          <ul>
            <li>$150\,\mathrm{Hz}$: נשאר $+\sin\!\left(\frac{3\pi n}{4}\right)$.</li>
            <li>$400\,\mathrm{Hz}$: $400\bmod 400 = 0\,\mathrm{Hz}$, וכיון שזה סינוס: $0.6\sin(800\pi\frac{n}{400}) = 0.6\sin(2\pi n) = \mathbf{0}$ — <strong>נעלם לגמרי מהאות הדגום!</strong></li>
            <li>$700\,\mathrm{Hz}$: $700\bmod 400 = 300 > 200 \implies f_{\mathrm{alias}} = 400-300 = \mathbf{100\,\mathrm{Hz}}$ עם היפוך סימן: $0.4\sin(4\pi n - \frac{\pi n}{2}) = \mathbf{-0.4\sin(\frac{\pi n}{2})}$.</li>
          </ul>
          לכן: $x[n] = \sin\!\left(\frac{3\pi n}{4}\right) - 0.4\sin\!\left(\frac{\pi n}{2}\right)$.</li>
        <li><strong>סעיף 4 (חפיפה):</strong> אין חפיפה ($150\,\mathrm{Hz}$ ו-$100\,\mathrm{Hz}$ שונים, ו-$400\,\mathrm{Hz}$ נעלם).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לטעון שהרכיב ב-$400\,\mathrm{Hz}$ נשאר כ-DC באמפליטודה $0.6$ — עבור סינוס $0.6\sin(2\pi n)\equiv 0$!</li>
      </ul>`,
      figure: {
        type: "aliasing-signed",
        samplingRates: [400, 600, 1500],
        ylabel: "מקדם סינוס מכוון (±)",
        components: [
          { amp: 1.0, wave: "sin", f: 150, phaseDeg: 0 },
          { amp: 0.6, wave: "sin", f: 400, phaseDeg: 0 },
          { amp: 0.4, wave: "sin", f: 700, phaseDeg: 0 }
        ]
      }
    },

    {
      id: "prep-q6",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q6",
      shortTopic: "הורדת קצב (Decimation)",
      topicId: "antialiasing",
      arch: "T6",
      priority: "P0",
      title: "שאלת הכנה Q6: דגימה והורדת קצב (Decimation) ללא סינון",
      source: "Questions_bohan.pdf, Question 6",
      question: R`$$x(t) = \cos(1000\pi t) + \cos(2400\pi t).$$
        האות נדגם תחילה ב-$f_{s1} = 1200\,\mathrm{Hz}$, ולאחר מכן הסדרה הבדידה עוברת הורדת קצב (Downsampling) פי 2 (ללא סינון).
        <ol>
          <li>חשבו את התדרים האנלוגיים (בהרץ) של שני הרכיבים.</li>
          <li>מצאו את התדרים הבדידים (בהרץ) לאחר הדגימה ב-$f_{s1}$.</li>
          <li>מצאו את התדרים הבדידים לאחר הורדת הקצב פי 2.</li>
        </ol>`,
      quickAnswer: R`(1) $500, 1200\,\mathrm{Hz}$. (2) אחרי $f_{s1}=1200$: $\mathbf{500,\; 0\,\mathrm{Hz}}$ ($1200\to\mathrm{DC}$ כי $\cos(2\pi n)=1$). (3) אחרי הורדת קצב פי 2 ($f_{s2}=600, f_N=300$): $\mathbf{0,\; 100\,\mathrm{Hz}}$ ($500\to 600-500=100$).`,
      strategy: R`<ul>
        <li>הורדת קצב פי $M=2$ ללא סינון שקולה לדגימה ב-$f_{s2}=f_{s1}/2 = 600\,\mathrm{Hz}$ ($f_{N2}=300\,\mathrm{Hz}$).</li>
      </ul>`,
      derivation: R`<ol>
        <li>$f_1 = \frac{1000\pi}{2\pi}=500\,\mathrm{Hz}$, \; $f_2 = \frac{2400\pi}{2\pi}=1200\,\mathrm{Hz}$.</li>
        <li>ב-$f_{s1}=1200\,\mathrm{Hz}$ ($f_{N1}=600$): $500<600$ נשאר $500\,\mathrm{Hz}$; $1200=f_{s1} \implies \cos(2\pi n)=+1$ מתקפל ל-$\mathbf{0\,\mathrm{Hz}}$ (קבוע DC=+1).</li>
        <li>בהורדת קצב פי 2 ($f_{s2}=600\,\mathrm{Hz},\; f_{N2}=300\,\mathrm{Hz}$): $0$ נשאר $0\,\mathrm{Hz}$; $500 > 300$ מתקפל אל $600-500=\mathbf{100\,\mathrm{Hz}}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להאמין ש-$\cos(2\pi n)$ מתאפס כמו $\sin(2\pi n)$ — קוסינוס ב-$f_s$ שורד כ-DC=+1!</li>
      </ul>`,
      figure: { type: "decimation" }
    },

    {
      id: "prep-q7",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      shortLabel: "הכנה · Q7",
      shortTopic: "חפיפת פס רעש",
      topicId: "sampling",
      arch: "T6",
      priority: "P0",
      title: "שאלת הכנה Q7: קיפול פס רעש [400,600] על פסי אות ב-500 Hz",
      source: "Questions_bohan.pdf, Question 7",
      question: R`אות שימושי תופס את הפסים $80\text{–}120\,\mathrm{Hz}$ ו-$260\text{–}330\,\mathrm{Hz}$.
        רעש תופס את הפס $400\text{–}600\,\mathrm{Hz}$. קצב הדגימה הוא $f_s = 500\,\mathrm{Hz}$.
        <ol>
          <li>חשבו את תדר נייקוויסט.</li>
          <li>קבעו לאן מתקפל פס הרעש ($400\text{–}600\,\mathrm{Hz}$) לאחר הדגימה.</li>
          <li>זהו אילו מפסי האות השימושי חופפים עם הרעש המקופל (ומה רוחב החפיפה).</li>
        </ol>`,
      quickAnswer: R`(1) $f_N=250\,\mathrm{Hz}$. (2) מפצלים ב-$500$: $[400,600]\to\mathbf{[0,100]\,\mathrm{Hz}}$. (3) פס אות 1 ($[80,120]$) חופף לרעש בתחום $\mathbf{[80,100]\,\mathrm{Hz}}$ (רוחב $\mathbf{20\,\mathrm{Hz}}$); פס אות 2 מתקפל ל-$[170,240]$ ללא חפיפה.`,
      strategy: R`<ul>
        <li><strong>פיצול בכל כפולה של $f_s/2$:</strong> פס הרעש $[400,600]$ חוצה את $500\,\mathrm{Hz}$ — מפצלים ל-$[400,500]$ ו-$[500,600]$ ומקפלים כל חצי בנפרד!</li>
      </ul>`,
      derivation: R`<ol>
        <li>$f_N = 500/2 = \mathbf{250\,\mathrm{Hz}}$.</li>
        <li>פס הרעש: $[400,500] \xrightarrow{500-f} [0,100]\,\mathrm{Hz}$ וגם $[500,600] \xrightarrow{f-500} [0,100]\,\mathrm{Hz} \implies$ איחוד: $\mathbf{[0,100]\,\mathrm{Hz}}$.</li>
        <li>פסי האות: $[80,120]$ נשאר $[80,120]$; $[260,330] \xrightarrow{500-f} [170,240]\,\mathrm{Hz}$.<br>
          חפיפה: $[80,120]\cap[0,100] = \mathbf{[80,100]\,\mathrm{Hz}}$ (רוחב $\mathbf{20\,\mathrm{Hz}}$). פס $[170,240]$ נקי מרעש.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לקפל רק את הקצוות $400\to 100$ ו-$600\to 100$ בלי לפצל ב-$500\,\mathrm{Hz}$!</li>
      </ul>`,
      figure: {
        type: "band-folding",
        fs: 500,
        signalBands: [[80, 120], [260, 330]],
        noiseBands: [[400, 600]]
      }
    },

    /* ===================== DFT TUTORIAL (ALL 5 ORIGINAL TASKS!) ===================== */
    {
      id: "tut3-dft",
      group: "dft-tut",
      groupTitle: "תרגול 3 — כל 5 המשימות המקוריות (tutorial3_student.pdf)",
      shortLabel: "תרגול 3 · DFT (1–5)",
      shortTopic: "כל 5 משימות ה-DFT",
      topicId: "dft",
      arch: "T7",
      priority: "P0",
      title: "תרגול 3 (כל 5 המשימות המקוריות!): שני תדרים, DFT אחד (15 ו-85 Hz)",
      source: "tutorial3_student.pdf (Tasks 1–5) + tut3.pdf",
      question: R`נמדדו $N = 100$ דגימות בקצב $f_s = 100\,\mathrm{Hz}$ (חלון של $T=1\,\mathrm{s}$). ב-DFT המנורמל $X[k]=\frac{1}{N}\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$ מופיעים שני פיקים ב-$k=15$ וב-$k=85$, כל אחד בגובה $1/2$, ושאר הבינים אפס.
        <ol>
          <li>באיזה תדר, בהרץ, יושב כל פיק? למה בן הזוג של $k=15$ הוא $k=85$, ולא $k=35$?</li>
          <li>הוכיחו שברגעי הדגימה $t = n/100$ מתקיים $\cos(2\pi\cdot 85\,t) = \cos(2\pi\cdot 15\,t)$. אילו ארבעה תדרים חיוביים נותנים בדיוק את אותו DFT? איזה תנאי על רוחב הפס של האות האנלוגי היה משאיר את $15\,\mathrm{Hz}$ כאפשרות היחידה?</li>
          <li>האות האנלוגי היה סכום של שני הקוסינוסים ($15\,\mathrm{Hz}$ ו-$85\,\mathrm{Hz}$), כל אחד באמפליטודה $1$. מה גובה הפיקים, ובאיזה $k$ הם יושבים? למה אי אפשר להבדיל, מתוך ה-DFT, בין הסכום הזה לבין קוסינוס יחיד באמפליטודה $2$?</li>
          <li>שני ניסיונות לשפר את התמונה: בריפוד באפסים מ-$100$ דגימות ל-$400$, באיזה $k$ יושב הפיק, והאם הוכרע אם התדר היה $15$ או $85\,\mathrm{Hz}$? בהקלטה של שתי שניות באותו קצב ($N=200$), באיזה $k$ יושב הפיק, ומה קרה למרווח הבינים ולתדר שמעליו מתחילה התחזות?</li>
          <li>אותו קוסינוס אנלוגי, בתדר $85\,\mathrm{Hz}$ ובאמפליטודה $1$, נדגם במשך שנייה אחת. בקצב $100\,\mathrm{Hz}$, באיזה $k$ מופיעים הפיקים? בקצב $200\,\mathrm{Hz}$, באיזה $k$, ומה הגובה? למה רק אחד מהקצבים מראה את $85\,\mathrm{Hz}$ עצמו? ואם במקום קוסינוס נדגם סינוס של $85\,\mathrm{Hz}$ בקצב $170\,\mathrm{Hz}$ בדיוק, מה מתקבל בדגימות וב-DFT?</li>
        </ol>`,
      quickAnswer: R`(1) $f_{15}=15\,\mathrm{Hz},\; f_{85}=85\,\mathrm{Hz}$ (מייצג $-15\,\mathrm{Hz}$); מראה $(N-k)=100-15=85$ (לא $50-15=35$!).
        (2) $15, 85, 115, 185\,\mathrm{Hz}$; תנאי ייחודיות: $f_{\max} < f_s/2 = 50\,\mathrm{Hz}$.
        (3) $x[n] = 2\cos(2\pi\cdot 0.15n) \implies$ פיקים ב-$k=15, 85$ בגובה $\mathbf{1}$ (זהה לחלוטין לקוסינוס יחיד באמפליטודה $2$!).
        (4) ריפוד ל-$400$: $k=60, 340$ (לא מכריע $15$ מול $85$!). $T=2\,\mathrm{s}, N=200$: $k=30, 170$, מרווח בינים קטן ל-$0.5\,\mathrm{Hz}$, תדר נייקוויסט נשאר $50\,\mathrm{Hz}$.
        (5) ב-$100\,\mathrm{Hz}$: $k=15, 85$; ב-$200\,\mathrm{Hz}$: $k=85, 115$ בגובה $0.5$ (כי $85 < f_N=100$). סינוס $85\,\mathrm{Hz}$ ב-$170\,\mathrm{Hz}$: $x[n]=\sin(\pi n)\equiv 0 \implies$ <strong>DFT אפס זהותית!</strong>`,
      strategy: R`<ul>
        <li><strong>טבלת הבחנת מושגי רזולוציה (חובה לא לערבב!):</strong>
          <div class="table-wrap" style="margin-top:6px"><table class="sp-table">
            <thead><tr><th>גודל</th><th>חלון מלבני</th><th>הערה</th></tr></thead>
            <tbody>
              <tr><td>מרווח בינים מקורי (Original bin spacing)</td><td class="ltr">$1/T = f_s/N$</td><td>נקבע ע"י משך ההקלטה $T$</td></tr>
              <tr><td>מרחק לאפס הראשון של sinc</td><td class="ltr">$1/T$</td><td>חצי רוחב האונה הראשית</td></tr>
              <tr><td>רוחב אונה ראשית (Null-to-null main-lobe)</td><td class="ltr">$2/T$</td><td>קריטריון $T_{\min}=2/\Delta f$ לשווי-אמפליטודה</td></tr>
              <tr><td>מרווח בינים מרופד (Padded grid spacing)</td><td class="ltr">$f_s/L$</td><td>צפוף יותר, אך <strong>לא</strong> משפר הפרדה!</td></tr>
              <tr><td>יכולת הפרדת 2 תדרים</td><td>תלויה בחלון, באמפליטודות ובקריטריון</td><td>Hanning/Hamming: אונה $4/T$, זליגה $-31.5/-42\,\mathrm{dB}$</td></tr>
            </tbody>
          </table></div></li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>משימה 1 — תדרים ובן-זוג המראה:</strong>
          $\Delta f = f_s/N = 1\,\mathrm{Hz} \implies f_{15} = 15\,\mathrm{Hz},\; f_{85} = 85\,\mathrm{Hz}$ (שמייצג תדר שלילי $-15\,\mathrm{Hz}$ בגלל מחזוריות ה-DFT במחזור $N=100$). הסימטריה הצמודה לאות ממשי היא $X[N-k] = X^*[k]$, כלומר $100 - 15 = \mathbf{85}$ (סביב $N$ / נייקוויסט $50$: מרחק $35$ מכל צד של $50$, לא $k=35$!).</li>
        <li><strong>משימה 2 — הוכחה אלגברית ו-4 תדרים זהים:</strong>
          $$\cos\!\left(2\pi\cdot 85\frac{n}{100}\right) = \cos\!\left(2\pi n - 2\pi\cdot 15\frac{n}{100}\right) = \cos\!\left(-2\pi\cdot 15\frac{n}{100}\right) = \cos\!\left(2\pi\cdot 15\frac{n}{100}\right)\quad \forall n\in\mathbb{Z}\;\checkmark$$
          כל התדרים $f = |100m \pm 15|$ נותנים את אותו DFT — 4 הראשונים: $\mathbf{15,\; 85,\; 115,\; 185\,\mathrm{Hz}}$. כדי להשאיר את $15\,\mathrm{Hz}$ כאפשרות היחידה נדרש $f_{\max} < f_s/2 = \mathbf{50\,\mathrm{Hz}}$ (משפט הדגימה $f_s > 2f_{\max}$).</li>
        <li><strong>משימה 3 — סכום שני הקוסינוסים (איבוד מידע בלתי הפיך!):</strong>
          $$x[n] = \cos\!\left(2\pi\cdot 15\frac{n}{100}\right) + \cos\!\left(2\pi\cdot 85\frac{n}{100}\right) = \mathbf{2\cos\!\left(2\pi\cdot 0.15 n\right)}$$
          מתקבלים פיקים ב-$\mathbf{k=15}$ וב-$\mathbf{k=85}$ בגובה $A/2 = \mathbf{1}$ (בנירמול $1/N$). כיוון שסדרת הדגימות $x[n]$ זהה <em>דגימה-לדגימה</em> לסדרת הדגימות של $2\cos(2\pi\cdot 15t)$, אין שום אלגוריתם בעולם (DFT, ריפוד או כל עיבוד דיגיטלי) שיכול להבדיל ביניהם לאחר הדגימה!</li>
        <li><strong>משימה 4 — ריפוד ($L=400$) מול הקלטה כפולה ($T=2\,\mathrm{s}, N=200$):</strong>
          <ul>
            <li><strong>ריפוד ל-$L=400$:</strong> $\Delta f_{\mathrm{pad}} = 100/400 = 0.25\,\mathrm{Hz} \implies$ פיקים ב-$\mathbf{k=60}$ ו-$\mathbf{k=340}$. <strong>לא הוכרע</strong> אם התדר $15$ או $85\,\mathrm{Hz}$ (רק הוספנו אפסים לסדרה זהה!).</li>
            <li><strong>הקלטה $T=2\,\mathrm{s}$ ($N=200$, $f_s=100\,\mathrm{Hz}$):</strong> מרווח הבינים קטן פי 2 ל-$\mathbf{0.5\,\mathrm{Hz}} \implies$ פיקים ב-$\mathbf{k=30}$ ו-$\mathbf{k=170}$. גבול ההתחזות (נייקוויסט $f_s/2=50\,\mathrm{Hz}$) <strong>לא השתנה</strong> — עדיין לא הוכרע $15$ מול $85\,\mathrm{Hz}$!</li>
          </ul></li>
        <li><strong>משימה 5 — העלאת קצב הדגימה + מקרה קצה סינוס ב-170 Hz:</strong>
          <ul>
            <li>ב-$f_s=100\,\mathrm{Hz}$ ($N=100, f_N=50$): $85\,\mathrm{Hz}$ מתקפל ל-$15\,\mathrm{Hz} \implies$ פיקים ב-$\mathbf{k=15, 85}$ בגובה $0.5$.</li>
            <li>ב-$f_s=200\,\mathrm{Hz}$ ($N=200, f_N=100$): $85 < 100$ ללא קיפול! פיקים ב-$\mathbf{k=85}$ ו-$\mathbf{k=115}$ בגובה $\mathbf{0.5}$. רק קצב זה מקיים $f_s > 2\cdot 85 = 170\,\mathrm{Hz}$!</li>
            <li><strong>סינוס $85\,\mathrm{Hz}$ בקצב $f_s=170\,\mathrm{Hz}$ בדיוק ($f_s = 2f$):</strong> $x[n] = \sin(2\pi\cdot 85\frac{n}{170}) = \sin(\pi n) = \mathbf{0}$ לכל $n \implies$ כל הדגימות אפס ו-<strong>כל ה-DFT שווה אפס זהותית!</strong></li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשוב שבן הזוג של $k=15$ הוא $k=35$ ($50-15$) במקום $k=85$ ($100-15$).</li>
        <li>לחשוב שריפוד באפסים או הקלטה ארוכה יותר פותרים את ההתחזות בין $15$ ל-$85\,\mathrm{Hz}$ — רק הגדלת $f_s > 170\,\mathrm{Hz}$ פותרת!</li>
      </ul>`,
      figure: { type: "dft-tutorial", f: 15, fs: 100, N: 100, A: 1, wave: "cos", normMode: "norm-N", showTask3Demo: true },
      extraFigure: { type: "dft-comparisons" }
    },

    {
      id: "topic-antialiasing",
      group: "dft-tut",
      groupTitle: "תרגול 3 — DFT, Anti-Aliasing וחלונות",
      shortLabel: "מסנן Anti-Aliasing",
      shortTopic: "Bode · dB/oct",
      topicId: "antialiasing",
      arch: "T6",
      priority: "P1",
      title: "תכן מסנן Anti-Aliasing — עקומת הנחתה והגנת פס העניין [0, f_c]",
      source: "SP_Class5_SamplingEx.pdf, Anti-Aliasing Design",
      question: R`מתכננים מערכת דגימה עבור אות שפס העניין שלו $[0, f_c=100\,\mathrm{Hz}]$, באמצעות מסנן אנלוגי בעל שיפוע הנחתה $B=60\,\mathrm{dB/oct}$ ודוגם בעל תחום דינמי $A=90\,\mathrm{dB}$.
        <ol type="א">
          <li>באיזה תדר $f_{\mathrm{stop}}$ מגיע המסנן לרצפת התחום הדינמי $-90\,\mathrm{dB}$?</li>
          <li>מהו קצב הדגימה המינימלי להגנת פס העניין $[0, f_c]$ לעומת הקריטריון הקונסרבטיבי?</li>
        </ol>`,
      quickAnswer: R`$n_{\mathrm{oct}} = 90/60 = 1.5 \implies f_{\mathrm{stop}} = 100\cdot 2^{1.5} \approx \mathbf{282.84\,\mathrm{Hz}}$. הגנת פס העניין: $f_s > f_{\mathrm{stop}}+f_c = \mathbf{382.84\,\mathrm{Hz}}$. קונסרבטיבי: $f_s > 2f_{\mathrm{stop}} = \mathbf{565.69\,\mathrm{Hz}}$.`,
      strategy: R`<ul>
        <li>המסנן האנלוגי חייב לשבת <strong>לפני הדגימה</strong> ולהנחית רכיבים מתחת ל-$-A\,\mathrm{dB}$ מעל $f_{\mathrm{stop}}$.</li>
        <li>להגנת $[0, f_c]$ דרוש $f_s - f_{\mathrm{stop}} > f_c \iff f_s > f_{\mathrm{stop}} + f_c$.</li>
      </ul>`,
      derivation: R`<ol>
        <li>$n_{\mathrm{oct}} = \dfrac{A}{B} = \dfrac{90}{60} = 1.5$.</li>
        <li>$f_{\mathrm{stop}} = f_c\cdot 2^{n_{\mathrm{oct}}} = 100\cdot 2^{1.5} = 100\cdot 2\sqrt{2} \approx \mathbf{282.8427\,\mathrm{Hz}}$.</li>
        <li>הגנת פס העניין $[0, 100\,\mathrm{Hz}]$: $f_s > f_{\mathrm{stop}} + f_c \approx \mathbf{382.8427\,\mathrm{Hz}}$.</li>
        <li>קונסרבטיבי (אפס התחזות גם בפס המעבר): $f_s > 2f_{\mathrm{stop}} \approx \mathbf{565.6854\,\mathrm{Hz}}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשב $f_{\mathrm{stop}} = f_c + A/B$ במקום כפל ב-$2^{A/B}$!</li>
      </ul>`,
      figure: { type: "anti-aliasing", fc: 100, B: 60, A: 90 }
    },

    {
      id: "topic-windowing",
      group: "dft-tut",
      groupTitle: "תרגול 3 — DFT, Anti-Aliasing וחלונות",
      shortLabel: "השוואת חלונות",
      shortTopic: "sinc · dB",
      topicId: "windowing",
      arch: "T4b",
      priority: "P1",
      title: "השוואת חלונות (Rectangular · Hanning · Hamming) — רוחב אונה מול אונות צד ב-dB",
      source: "SP_Class4_PropLinear.pdf + SP_Class6_DFT.pdf",
      question: R`השוו בין חלון מלבני, חלון Hanning וחלון Hamming בזמן ובתדר (בדציבלים), והסבירו מתי רכיב חלש נבלע בזליגת המלבן.`,
      quickAnswer: R`מלבני: רוחב פיק מרכזי $2/T$, אונת צד $-13.3\,\mathrm{dB}$. Hanning: רוחב $4/T$, אונת צד $-31.5\,\mathrm{dB}$. Hamming: רוחב $4/T$, אונת צד $-42\,\mathrm{dB}$.`,
      strategy: R`<ul>
        <li>החלון בזמן $w(t)$ הופך בתדר לקונבולוציה $X*W$: חלון מתעגל מרחיב את הפיק המרכזי פי 2 ($4/T$) אך מנחית דרמטית את אונות הצד ומגלה רכיבים חלשים!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>מלבני:</strong> $|W(f)| = T|\mathrm{sinc}(fT)|$, אפסים ב-$\pm 1/T$, רוחב אונה ראשית $2/T$, אונת צד ראשונה $\mathbf{-13.3\,\mathrm{dB}}$.</li>
        <li><strong>Hanning:</strong> $0.5(1-\cos(2\pi t/T))$, רוחב אונה ראשית $4/T$, אונת צד $\mathbf{-31.5\,\mathrm{dB}}$.</li>
        <li><strong>Hamming:</strong> $0.54 - 0.46\cos(2\pi t/T)$, רוחב אונה ראשית $4/T$, אונת צד $\mathbf{-42\,\mathrm{dB}}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לערבב בין מרווח הבינים $1/T$, רוחב האונה הראשית ($2/T$ או $4/T$), וכושר הפרדה התלוי ביחס האמפליטודות ב-dB!</li>
      </ul>`,
      figure: { type: "windowing-compare" }
    }
  ];
})();
