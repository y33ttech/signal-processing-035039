/* ==========================================================================
   Structured Graphical Solutions Bank (16 Complete 7-Part Engineering Solutions)
   Covers 100% of: Moed A Q1-Q3, Moed B Q1-Q3, Prep Q1-Q7 (Q6 & Q7 separated!),
   DFT Tutorial (with 7 side-by-side comparisons), Anti-Aliasing, and Windowing.
   Every figure spec renders live via SP.plot (js/plot-engine.js) + SP.math.
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.graphicalSolutions = [
    /* ===================== MOED A (Dec 2025) ===================== */
    {
      id: "moed-a-q1",
      group: "moed-a",
      groupTitle: "בוחן מועד א' (דצמבר 2025)",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "מועד א' — שאלה 1: טור פורייה של גל מרובע (±3, T=2)",
      source: "Bohan_Moed_A.pdf, Question 1",
      question: R`נתון האות המחזורי $x(t)$ בעל מחזור $T=2\,\mathrm{s}$ המוגדר על מחזור אחד ע"י:
        $$x(t)=\begin{cases}+3, & 0\le t < 1 \\ -3, & 1\le t < 2\end{cases}$$
        <ol type="א">
          <li>חשבו את מקדמי הסינוס $b_n$ של טור פורייה.</li>
          <li>נמקו אילו הרמוניות אינן מתאפסות.</li>
        </ol>`,
      quickAnswer: R`$\omega_0=\pi$. האות אי-זוגי ($a_n=0$) ואנטי-סימטרי בחצי מחזור ($x(t+1)=-x(t)$). לכן:
        $$b_n = \begin{cases}\dfrac{12}{n\pi}, & n\text{ אי-זוגי} \\ 0, & n\text{ זוגי}\end{cases}$$
        רק ההרמוניות <strong>האי-זוגיות</strong> ($n=1,3,5,\dots$) שורדות ודועכות כמו $1/n$.`,
      strategy: R`<ul>
        <li><strong>שלב 1 — שרטוט וסימטריה:</strong> האות מחליף סימן בדיוק ב-$t=0$ וב-$t=1=T/2$ $\implies$ <strong>אי-זוגי</strong> ($x(-t)=-x(t) \Rightarrow a_0=a_n=0$) ובעל <strong>אנטי-סימטריית חצי-מחזור</strong> ($x(t+T/2)=-x(t) \Rightarrow$ כל ההרמוניות הזוגיות $0$!).</li>
        <li><strong>שלב 2 — ניצול הסימטריה באינטגרל:</strong> במקום אינטגרל על $[0,2]$, מכפילים פי 2 אינטגרל על $[0,1]$: $b_n = \frac{4}{T}\int_0^{T/2} x(t)\sin(n\omega_0 t)\,dt$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תדר זוויתי בסיסי:</strong> $T=2 \implies \omega_0 = \frac{2\pi}{T} = \pi\,\mathrm{rad/s}$.</li>
        <li><strong>פיצול האינטגרל על $[0,2]$:</strong>
          $$b_n = \frac{2}{2}\left[\int_0^1 3\sin(n\pi t)\,dt + \int_1^2 (-3)\sin(n\pi t)\,dt\right] = 2\int_0^1 3\sin(n\pi t)\,dt$$</li>
        <li><strong>ביצוע האינטגרציה והצבת גבולות:</strong>
          $$b_n = 6\left[-\frac{\cos(n\pi t)}{n\pi}\right]_0^1 = \frac{6}{n\pi}\left(1 - \cos(n\pi)\right) = \frac{6}{n\pi}\left(1 - (-1)^n\right)$$</li>
        <li><strong>סיווג זוגי / אי-זוגי:</strong>
          עבור $n$ זוגי: $1-(-1)^n = 0 \implies \mathbf{b_n=0}$.<br>
          עבור $n$ אי-זוגי: $1-(-1)^n = 2 \implies \mathbf{b_n = \frac{12}{n\pi}}$ ($b_1=\frac{12}{\pi}\approx 3.82,\; b_3=\frac{4}{\pi}\approx 1.27,\; b_5=\frac{12}{5\pi}\approx 0.76$).</li>
        <li><strong>בדיקת שפיות (פרסוול):</strong> ההספק הכולל הוא $P = 3^2 = 9$. ההרמוניה הראשונה לבדה תורמת $\frac{1}{2}b_1^2 = \frac{72}{\pi^2}\approx 7.30$ (~81% מההספק — בדיוק כמצופה מגל מרובע ✓).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>שכחת הפקטור $\frac{2}{T}$ לפני האינטגרל, או שימוש ב-$\frac{1}{T}$ של מקדמי $c_k$ במקום $\frac{2}{T}$ של $b_n$.</li>
        <li>החלפת סימן ב-$\int\sin(\alpha t)\,dt = -\frac{\cos(\alpha t)}{\alpha}$ (שוכחים את המינוס!).</li>
        <li>מחשבה שאי-זוגיות לבדה מאפסת הרמוניות זוגיות — לא נכון! (ראו שן מסור ב-Prep Q2 שבה כל $b_n\ne 0$ למרות שהאות אי-זוגי). מה שמאפס הרמוניות זוגיות הוא <strong>אנטי-סימטריית חצי מחזור</strong> $x(t+T/2)=-x(t)$.</li>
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
      topicId: "ft",
      arch: "T3",
      priority: "P1",
      title: "מועד א' — שאלה 2: התמרת פורייה של אקספוננטים והלם מושהה",
      source: "Bohan_Moed_A.pdf, Question 2",
      question: R`נתון האות:
        $$x(t) = e^{-4t}u(t) - e^{-6t}u(t) + 5\delta(t-2)$$
        <ol type="א">
          <li>חשבו את התמרת פורייה $X(f)$ (בתחום התדר $f$ בהרץ).</li>
          <li>חשבו את ערך ההתמרה באפס, $X(0)$.</li>
        </ol>`,
      quickAnswer: R`$$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}, \qquad X(0) = \frac{1}{4} - \frac{1}{6} + 5 = \mathbf{\frac{61}{12} \approx 5.083}.$$`,
      strategy: R`<ul>
        <li><strong>לינאריות:</strong> מתמירים כל אחד משלושת האיברים בנפרד באמצעות זוגות היסוד.</li>
        <li><strong>זוגות נדרשים:</strong> $e^{-at}u(t) \leftrightarrow \frac{1}{a+j2\pi f}$ (עבור $a>0$) ו-$\delta(t-t_0) \leftrightarrow e^{-j2\pi f t_0}$.</li>
        <li><strong>משמעות ההלם בגרף:</strong> ההלם $5\delta(t-2)$ אינו "קפיצה לגובה 5" בזמן אלא פולס ששטחו 5; בתדר הוא מוסיף רכיב בגודל קבוע $5$ שפאזתו מסתובבת בקצב $-4\pi f$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>התמרת האקספוננט הראשון:</strong> $\mathcal{F}\{e^{-4t}u(t)\} = \dfrac{1}{4 + j2\pi f}$.</li>
        <li><strong>התמרת האקספוננט השני:</strong> $\mathcal{F}\{-e^{-6t}u(t)\} = -\dfrac{1}{6 + j2\pi f}$.</li>
        <li><strong>התמרת ההלם המושהה ($t_0=2$):</strong> $\mathcal{F}\{5\delta(t-2)\} = 5\int_{-\infty}^{\infty}\delta(t-2)e^{-j2\pi ft}\,dt = 5e^{-j2\pi f\cdot 2} = \mathbf{5e^{-j4\pi f}}$.</li>
        <li><strong>סיכום לינארי:</strong>
          $$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}$$</li>
        <li><strong>חישוב $X(0)$ ובדיקה דרך השטח בזמן:</strong>
          $$X(0) = \frac{1}{4} - \frac{1}{6} + 5e^{0} = \frac{3-2}{12} + 5 = \mathbf{\frac{61}{12} \approx 5.0833}$$
          שימו לב: בזמן $x(0^+) = 1 - 1 = \mathbf{0} \ne X(0)$!</li>
      </ol>`,
      mistakes: R`<ul>
        <li><strong>בלבול בין $X(0)$ ל-$x(0)$:</strong> כאן $x(0^+)=0$, ואילו $X(0)=\int_{-\infty}^{\infty} x(t)\,dt = 5.083$ (השטח כולל משקל ההלם!).</li>
        <li>סימן שגוי במעריך ההזזה: השהיה ימינה $\delta(t-2)$ נותנת <strong>מינוס</strong> ($e^{-j4\pi f}$), לא פלוס.</li>
        <li>שימוש ב-$\omega$ במקום $2\pi f$ בחלק מהאיברים וערבוב מוסכמות.</li>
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
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "מועד א' — שאלה 3: פירוק טריגונומטרי וקיפול ספקטרלי (3000 / 3200 Hz)",
      source: "Bohan_Moed_A.pdf, Question 3",
      question: R`נתון האות:
        $$x(t) = \cos(2\pi\cdot 1900 t)\cos(2\pi\cdot 500 t)$$
        <ol type="א">
          <li>מצאו את רכיבי התדר האנלוגיים של האות.</li>
          <li>אם דוגמים ב-$f_s = 3000\,\mathrm{Hz}$, אילו תדרים מתקפלים ולאן?</li>
          <li>אם דוגמים ב-$f_s = 3200\,\mathrm{Hz}$, כמה תדרים מתקפלים ולאן?</li>
          <li>אילו מהטענות התיאורטיות (1–4) נכונות?</li>
        </ol>`,
      quickAnswer: R`(א) $1400,\; 2400\,\mathrm{Hz}$ (אמפליטודה $0.5$ כ"א). (ב) ב-$3000$ ($f_N=1500$): $2400 \to \mathbf{600\,\mathrm{Hz}}$. (ג) ב-$3200$ ($f_N=1600$): תדר 1 מתקפל: $2400 \to \mathbf{800\,\mathrm{Hz}}$. (ד) טענות נכונות: <strong>1 ו-4</strong>.`,
      strategy: R`<ul>
        <li><strong>שלב 1 — פירוק ממכפלה לסכום:</strong> זהות $\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)]$.</li>
        <li><strong>שלב 2 — השוואה ל-$f_N = f_s/2$ (לא $f_s$!):</strong> כל תדר $f > f_N$ מתקפל לפי $f_{\mathrm{alias}} = |f - m f_s| \in [0, f_N]$.</li>
        <li><strong>קוסינוס הוא זוגי:</strong> $\cos(2\pi(f_s-f)t_n) = +\cos(2\pi f t_n)$, ולכן סימן הקוסינוס נשמר בקיפול.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף א' — פירוק טריגונומטרי:</strong>
          $$x(t) = \frac{1}{2}\cos\bigl(2\pi(1900-500)t\bigr) + \frac{1}{2}\cos\bigl(2\pi(1900+500)t\bigr) = \mathbf{0.5\cos(2\pi\cdot 1400t) + 0.5\cos(2\pi\cdot 2400t)}$$
          רכיבי התדר הם $f_1=1400\,\mathrm{Hz}$ ו-$f_2=2400\,\mathrm{Hz}$ ($f_{\max}=2400\,\mathrm{Hz} \implies$ נדרש $f_s > 4800\,\mathrm{Hz}$ למניעת קיפול).</li>
        <li><strong>סעיף ב' — דגימה ב-$f_s = 3000\,\mathrm{Hz}$ ($f_N = 1500\,\mathrm{Hz}$):</strong>
          <ul>
            <li>$1400\,\mathrm{Hz} < 1500\,\mathrm{Hz}$ $\implies$ נשאר $1400\,\mathrm{Hz}$ ללא קיפול.</li>
            <li>$2400\,\mathrm{Hz} > 1500\,\mathrm{Hz}$ $\implies$ מתקפל אל $3000 - 2400 = \mathbf{600\,\mathrm{Hz}}$.</li>
          </ul></li>
        <li><strong>סעיף ג' — דגימה ב-$f_s = 3200\,\mathrm{Hz}$ ($f_N = 1600\,\mathrm{Hz}$):</strong>
          <ul>
            <li>$1400\,\mathrm{Hz} < 1600\,\mathrm{Hz}$ $\implies$ ללא קיפול.</li>
            <li>$2400\,\mathrm{Hz} > 1600\,\mathrm{Hz}$ $\implies$ <strong>תדר 1 בלבד מתקפל</strong> אל $3200 - 2400 = \mathbf{800\,\mathrm{Hz}}$.</li>
          </ul></li>
        <li><strong>סעיף ד' — בדיקת טענות:</strong> טענות 1 ו-4 נכונות; טענות 2 ו-3 שגויות מפני שהשוו ל-$f_s$ במקום ל-$f_s/2$!</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להאמין ש-$f_s=3000 > f_{\max}=2400$ מונע קיפול — חובה $f_s > 2f_{\max} = 4800\,\mathrm{Hz}$!</li>
        <li>לקרוא את $1900$ ו-$500$ כתדרי האות בלי לפתוח את מכפלת הקוסינוסים.</li>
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
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "מועד ב' — שאלה 1: מלכודת הסימטריה! גל מרובע אי-זוגי ושאלה על aₙ",
      source: "Bohan_moed_B.pdf, Question 1",
      question: R`נתון האות המחזורי $x(t)$ בעל מחזור $T=4\,\mathrm{s}$ המוגדר על מחזור אחד ע"י:
        $$x(t)=\begin{cases}+2, & 0\le t < 2 \\ -2, & 2\le t < 4\end{cases}$$
        <ol type="א">
          <li>חשבו את מקדמי הקוסינוס $a_n$ של טור פורייה.</li>
          <li>נמקו אילו הרמוניות בטור פורייה אינן מתאפסות.</li>
        </ol>`,
      quickAnswer: R`<strong>מלכודת סימטריה קלאסית!</strong> האות אי-זוגי ($x(-t)=-x(t)$) $\implies$ <strong>$a_0 = 0$ ו-$a_n = 0$ לכל $n \ge 1$!</strong> ההרמוניות הלא-מתאפסות הן <strong>האי-זוגיות בלבד</strong> (רכיבי סינוס בלבד: $b_n=\frac{8}{n\pi}$ לאי-זוגיים).`,
      strategy: R`<ul>
        <li><strong>תמיד לבדוק מה ביקשה השאלה ($a_n$ או $b_n$)!</strong> במועד א' ביקשו $b_n$; במועד ב' שינו ל-$a_n$ על גל אי-זוגי!</li>
        <li>בשרטוט על $[-4,4]$ רואים מיד $x(-t)=-x(t)$ (אי-זוגי) וגם $x(t+2)=-x(t)$ (אנטי-סימטריית חצי-מחזור).</li>
        <li>מראים הן מנימוק סימטריה והן באינטגרל מפורש ש-$a_n=0$ לכל $n$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תדר זוויתי בסיסי:</strong> $T=4 \implies \omega_0 = \frac{2\pi}{4} = \frac{\pi}{2}$.</li>
        <li><strong>חישוב ממוצע $a_0$:</strong> $a_0 = \frac{2}{4}\left[\int_0^2 2\,dt + \int_2^4 (-2)\,dt\right] = \frac{1}{2}(4 - 4) = \mathbf{0}$.</li>
        <li><strong>חישוב מפורש של $a_n$ (אימות נימוק האי-זוגיות):</strong>
          $$a_n = \frac{2}{4}\left[\int_0^2 2\cos\!\left(\frac{n\pi t}{2}\right)dt - \int_2^4 2\cos\!\left(\frac{n\pi t}{2}\right)dt\right] = \left[\frac{2\sin(n\pi t/2)}{n\pi}\right]_0^2 - \left[\frac{2\sin(n\pi t/2)}{n\pi}\right]_2^4$$
          $$a_n = \frac{2}{n\pi}\Bigl[(\sin(n\pi)-\sin 0) - (\sin(2n\pi)-\sin(n\pi))\Bigr] = \frac{2}{n\pi}(0 - 0) = \mathbf{0}\quad \forall n\ge 1.$$</li>
        <li><strong>אילו הרמוניות אינן מתאפסות?</strong> רק מקדמי הסינוס האי-זוגיים:
          $$b_n = \frac{4}{4}\int_0^2 2\sin\!\left(\frac{n\pi t}{2}\right)dt = \frac{4}{n\pi}(1-(-1)^n) = \begin{cases}\dfrac{8}{n\pi}, & n\text{ אי-זוגי} \\ 0, & n\text{ זוגי}\end{cases}$$</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשב אוטומטית $b_n = \frac{8}{n\pi}$ מתוך הרגל ממועד א' ולא לשים לב שהשאלה ביקשה $a_n$!</li>
        <li>לכתוב ש"אין הרמוניות בכלל כי $a_n=0$" — יש הרמוניות סינוס אי-זוגיות ($b_1, b_3, b_5,\dots$)!</li>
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
        specCaption: "שימו לב: מקדמי הקוסינוס aₙ שווים אפס זהותית לכל n; רק bₙ עבור n=1,3,5,... שונים מאפס."
      }
    },

    {
      id: "moed-b-q2",
      group: "moed-b",
      groupTitle: "בוחן מועד ב' (ינואר 2026)",
      topicId: "ft",
      arch: "T3",
      priority: "P1",
      title: "מועד ב' — שאלה 2: התמרת פורייה מרוכבת (3e⁻²ᵗu − 2e⁻⁵ᵗu + 4δ(t−1))",
      source: "Bohan_moed_B.pdf, Question 2",
      question: R`נתון האות:
        $$x(t) = 3e^{-2t}u(t) - 2e^{-5t}u(t) + 4\delta(t-1)$$
        <ol type="א">
          <li>חשבו את התמרת פורייה $X(f)$.</li>
          <li>חשבו את $X(0)$ והבדילו בינו לבין $x(0^+)$.</li>
        </ol>`,
      quickAnswer: R`$$X(f) = \frac{3}{2+j2\pi f} - \frac{2}{5+j2\pi f} + 4e^{-j2\pi f}, \qquad X(0) = \frac{3}{2} - \frac{2}{5} + 4 = \mathbf{5.1}\;\;(\text{ואילו } x(0^+)=3-2=1).$$`,
      strategy: R`<ul>
        <li>לינאריות + זוגות בסיס בתחום $f$: $Ae^{-at}u(t) \leftrightarrow \frac{A}{a+j2\pi f}$ ו-$B\delta(t-t_0) \leftrightarrow B e^{-j2\pi f t_0}$.</li>
        <li>בדיקת $X(0)$ משתי דרכים: הצבת $f=0$ ב-$X(f)$ וגם אינטגרציה של השטח בזמן $\int_0^\infty (3e^{-2t}-2e^{-5t})\,dt + 4$.</li>
      </ul>`,
      derivation: R`<ol>
        <li>$\mathcal{F}\{3e^{-2t}u(t)\} = \dfrac{3}{2 + j2\pi f}$.</li>
        <li>$\mathcal{F}\{-2e^{-5t}u(t)\} = -\dfrac{2}{5 + j2\pi f}$.</li>
        <li>$\mathcal{F}\{4\delta(t-1)\} = 4e^{-j2\pi f\cdot 1} = 4e^{-j2\pi f}$.</li>
        <li><strong>סיכום:</strong> $X(f) = \dfrac{3}{2+j2\pi f} - \dfrac{2}{5+j2\pi f} + 4e^{-j2\pi f}$.</li>
        <li><strong>הצבת $f=0$:</strong> $X(0) = \frac{3}{2} - \frac{2}{5} + 4 = 1.5 - 0.4 + 4 = \mathbf{5.1}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להחזיר $x(0^+)=3-2=1$ במקום $X(0)=5.1$!</li>
        <li>לשכוח את האמפליטודה $4$ או לשים פלוס במעריך של $\delta(t-1)$.</li>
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
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "מועד ב' — שאלה 3: קיפול עם היפוך סימן והתנגשות תדרים (2500 / 3200 Hz)",
      source: "Bohan_moed_B.pdf, Question 3",
      question: R`נתון האות:
        $$x(t) = \sin(2\pi\cdot 1200t)\cos^2(2\pi\cdot 400t)$$
        <ol type="א">
          <li>מצאו את כל רכיבי התדר האנלוגיים ומקדמיהם.</li>
          <li>דוגמים ב-$f_s = 2500\,\mathrm{Hz}$: מצאו את התדרים והאמפליטודות (כולל סימן!) לאחר הדגימה.</li>
          <li>דוגמים ב-$f_s = 3200\,\mathrm{Hz}$: האם יש התנגשות תדרים? כתבו את האות הדגום $x[n]$ המדויק!</li>
          <li>אילו טענות תיאורטיות (1–4) נכונות?</li>
        </ol>`,
      quickAnswer: R`(א) $0.25\sin(2\pi\cdot 400t)+0.50\sin(2\pi\cdot 1200t)+0.25\sin(2\pi\cdot 2000t)$. (ב) ב-$2500$: $2000 \to 500\,\mathrm{Hz}$ עם היפוך סימן ($-0.25\sin$). (ג) ב-$3200$: $2000 \to 1200\,\mathrm{Hz}$ עם היפוך סימן ($-0.25\sin$), מתנגש עם $+0.50\sin$: $0.50 - 0.25 = \mathbf{+0.25}$ $\implies x[n]=0.25\sin(2\pi\frac{400}{3200}n)+\mathbf{0.25}\sin(2\pi\frac{1200}{3200}n)$! (ד) טענה 1 בלבד.`,
      strategy: R`<ul>
        <li><strong>שלב 1 — פירוק טריגונומטרי בשני צעדים:</strong> קודם $\cos^2\theta = \frac{1+\cos 2\theta}{2}$, ואז $\sin\alpha\cos\beta = \frac{1}{2}[\sin(\alpha+\beta)+\sin(\alpha-\beta)]$.</li>
        <li><strong>שלב 2 — קיפול מודע-סימן לסינוס:</strong> כש-$f \in (f_s/2, f_s)$ מתקיים $\sin(2\pi f t_n) = \sin(2\pi f_s t_n - 2\pi(f_s-f)t_n) = \mathbf{-\sin(2\pi(f_s-f)t_n)}$!</li>
        <li><strong>שלב 3 — חיבור אלגברי בהתנגשות:</strong> לא מחברים עוצמות ($0.50+0.25=0.75$ זו טעות!), אלא מקדמים עם סימן: $+0.50 + (-0.25) = \mathbf{+0.25}$!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>סעיף א' — פירוק מלא:</strong>
          $$\cos^2(2\pi\cdot 400t) = \frac{1 + \cos(2\pi\cdot 800t)}{2}$$
          $$x(t) = \frac{1}{2}\sin(2\pi\cdot 1200t) + \frac{1}{2}\sin(2\pi\cdot 1200t)\cos(2\pi\cdot 800t)$$
          $$= \mathbf{0.25\sin(2\pi\cdot 400t) + 0.50\sin(2\pi\cdot 1200t) + 0.25\sin(2\pi\cdot 2000t)}$$</li>
        <li><strong>סעיף ב' — $f_s = 2500\,\mathrm{Hz}$ ($f_N = 1250\,\mathrm{Hz}$):</strong>
          $400$ ו-$1200$ מתחת ל-$1250$ (נשארים ללא שינוי). $2000 > 1250$ מתקפל אל $2500-2000=\mathbf{500\,\mathrm{Hz}}$ עם היפוך סימן: $-0.25\sin(2\pi\frac{500}{2500}n)$. אין התנגשות ($400, 500, 1200$ שונים).</li>
        <li><strong>סעיף ג' — $f_s = 3200\,\mathrm{Hz}$ ($f_N = 1600\,\mathrm{Hz}$):</strong>
          $2000\,\mathrm{Hz}$ נופל באזור ההופך $(1600, 3200)$ ומתקפל אל $3200-2000=\mathbf{1200\,\mathrm{Hz}}$ עם היפוך סימן:
          $$+0.25\sin\!\left(2\pi\frac{2000}{3200}n\right) = +0.25\sin\!\left(2\pi n - 2\pi\frac{1200}{3200}n\right) = \mathbf{-0.25\sin\!\left(2\pi\frac{1200}{3200}n\right)}$$
          חיבור אלגברי עם הרכיב הקיים ב-$1200\,\mathrm{Hz}$: $(+0.50 - 0.25) = \mathbf{+0.25}$, ולכן:
          $$x[n] = 0.25\sin\!\left(2\pi\frac{400}{3200}n\right) + \mathbf{0.25}\sin\!\left(2\pi\frac{1200}{3200}n\right).$$</li>
      </ol>`,
      mistakes: R`<ul>
        <li><strong>הטעות הנפוצה ביותר:</strong> לכתוב $0.50 + 0.25 = 0.75$ ב-$1200\,\mathrm{Hz}$ ולהתעלם מהיפוך הסימן של הסינוס בקיפול!</li>
        <li>להכפיל $400\times 2$ רק פעם אחת או לשכוח את המקדם $\frac{1}{2}$ מ-$\cos^2$.</li>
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

    /* ===================== PREP QUESTIONS Q1–Q7 (ALL SEPARATED!) ===================== */
    {
      id: "prep-q1",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "שאלת הכנה Q1: אות מפוצל במדרגות, מקדמים מרוכבים C₁, C₂ ופרסוול",
      source: "Questions_bohan.pdf, Question 1",
      question: R`נתון אות מחזורי בעל מחזור $T=4$ המוגדר על $(-2,2)$ ע"י:
        $$x(t)=\begin{cases}t, & -2 < t < 0 \\ 2-t, & 0 < t < 2\end{cases}$$
        <ol type="א">
          <li>כתבו את האות על מחזור אחד באמצעות פונקציות מדרגה $u(t)$.</li>
          <li>חשבו את המקדמים המרוכבים $C_1$ ו-$C_2$ של טור פורייה.</li>
          <li>חשבו את ההספק הממוצע $P$ של האות.</li>
        </ol>`,
      quickAnswer: R`$x(t)=t[u(t+2)-u(t)]+(2-t)[u(t)-u(t-2)]$. מאנטי-סימטריית חצי מחזור $x(t+2)=-x(t) \implies \mathbf{C_0=C_2=0}$. אינטגרציה בחלקים: $\mathbf{C_1 = \frac{2(2-j\pi)}{\pi^2}}$, $|C_1|\approx 0.755$. פרסוול: $P=\mathbf{\frac{4}{3}}$.`,
      strategy: R`<ul>
        <li><strong>זיהוי חצי-מחזור מהשרטוט:</strong> הזיזו את הענף $(-2,0)$ ימינה ב-$2$: $x(t-2)=t-2 = -(2-t) = -x(t)$! לכן <strong>כל $C_k$ זוגי ($C_0, C_2, C_4,\dots$) מתאפס מיד!</strong></li>
        <li><strong>אינטגרל מוכן:</strong> $\int t e^{\gamma t}\,dt = e^{\gamma t}\left(\frac{t}{\gamma}-\frac{1}{\gamma^2}\right)$ עם $\gamma = -j\frac{\pi}{2}$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>ייצוג במדרגות על $(-2,2)$:</strong>
          $$x(t) = t\bigl[u(t+2)-u(t)\bigr] + (2-t)\bigl[u(t)-u(t-2)\bigr]$$</li>
        <li><strong>$C_2 = 0$ (אנטי-סימטריית חצי-מחזור):</strong> כיוון ש-$x(t+2)=-x(t)$ ו-$\omega_0=\frac{\pi}{2}$:
          $$C_k = \frac{1}{4}\int_{-2}^0 x(t)e^{-jk\frac{\pi}{2}t}\,dt + \frac{1}{4}\int_0^2 x(t)e^{-jk\frac{\pi}{2}t}\,dt = \frac{1 - e^{-jk\pi}}{4}\int_0^2 (2-t)e^{-jk\frac{\pi}{2}t}\,dt$$
          עבור $k=2$: $1-e^{-j2\pi}=0 \implies \mathbf{C_2 = 0}$.</li>
        <li><strong>חישוב $C_1$ ($k=1 \implies 1-e^{-j\pi}=2$, $\gamma = -j\frac{\pi}{2}$):</strong>
          $$C_1 = \frac{2}{4}\int_0^2 (2-t)e^{-j\frac{\pi}{2}t}\,dt = \frac{1}{2}\left[\frac{2e^{\gamma t}}{\gamma} - e^{\gamma t}\!\left(\frac{t}{\gamma}-\frac{1}{\gamma^2}\right)\right]_0^2$$
          בהצבת $e^{2\gamma}=e^{-j\pi}=-1$, $\gamma=-j\frac{\pi}{2}$, $\gamma^2=-\frac{\pi^2}{4}$:
          $$C_1 = \frac{1}{2}\left[\frac{-2-2}{-j\pi/2} - \left(\frac{-2}{-j\pi/2}+\frac{1}{-\pi^2/4}\right) + \frac{1}{-\pi^2/4}\right] = \mathbf{\frac{4 - j2\pi}{\pi^2} = \frac{2(2-j\pi)}{\pi^2}}$$</li>
        <li><strong>הספק ממוצע (פרסוול בזמן):</strong>
          $$P = \frac{1}{4}\left[\int_{-2}^0 t^2\,dt + \int_0^2 (2-t)^2\,dt\right] = \frac{1}{4}\left(\frac{8}{3}+\frac{8}{3}\right) = \mathbf{\frac{4}{3} \approx 1.333}.$$</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לטעות ולחשוב שהאות אי-זוגי — הוא <strong>אינו</strong> אי-זוגי ($x(0^+)=+2$ בעוד $x(0^-)=0$!), אלא אנטי-סימטרי בחצי-מחזור! לכן ל-$C_1$ יש גם חלק ממשי וגם חלק מדומה.</li>
        <li>לשכוח את $1/T = 1/4$ בחישוב ההספק הממוצע ולהחזיר אנרגיה $E_T = 16/3$ במקום הספק $P = 4/3$.</li>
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
        waveCaption: "האות אינו אי-זוגי (אין סימטריה סביב הראשית), אך x(t+2) = -x(t)!",
        specCaption: "|C₁| ≈ 0.755, |C₂| = 0, |C₃| ≈ 0.217 — כל ההרמוניות הזוגיות מתאפסות."
      }
    },

    {
      id: "prep-q2",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      topicId: "fs",
      arch: "T2",
      priority: "P0",
      title: "שאלת הכנה Q2: שן מסור x(t)=3t על (-1,1) — אי-זוגיות בלי חצי-מחזור",
      source: "Questions_bohan.pdf, Question 2",
      question: R`נתון אות שן מסור מחזורי בעל מחזור $T=2$ המוגדר על $(-1,1)$ ע"י $x(t)=3t$.
        <ol type="א">
          <li>הראו שהאות אי-זוגי ומצאו אילו מקדמים מתאפסים.</li>
          <li>חשבו את $b_1$ ו-$b_3$ (וגם את הנוסחה הכללית ל-$b_n$).</li>
          <li>חשבו את האנרגיה של האות במחזור אחד $E_T$.</li>
        </ol>`,
      quickAnswer: R`אי-זוגי ($a_0=a_n=0$). $b_n = -\frac{6(-1)^n}{n\pi} \implies \mathbf{b_1=\frac{6}{\pi}\approx 1.91,\; b_2=-\frac{3}{\pi},\; b_3=\frac{2}{\pi}\approx 0.637}$ (שימו לב: הרמוניות זוגיות <strong>לא</strong> מתאפסות!). אנרגיה במחזור: $\mathbf{E_T = 6}$.`,
      strategy: R`<ul>
        <li>$x(-t) = 3(-t) = -x(t) \implies$ אי-זוגי $\implies a_0 = a_n = 0$.</li>
        <li>אבל $x(t+1) \ne -x(t)$ $\implies$ <strong>אין אנטי-סימטריית חצי-מחזור</strong>, ולכן גם הרמוניות זוגיות ($b_2, b_4,\dots$) שונות מאפס (בסימן מתחלף!).</li>
        <li>משתמשים באינטגרל המוכן $\int t\sin(\alpha t)\,dt = -\frac{t\cos\alpha t}{\alpha}+\frac{\sin\alpha t}{\alpha^2}$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תדר זוויתי:</strong> $T=2 \implies \omega_0=\pi$.</li>
        <li><strong>חישוב $b_n$ מניצול זוגיות האינטגרנד ($t\cdot\sin(n\pi t)$ זוגי!):</strong>
          $$b_n = \frac{2}{2}\int_{-1}^{1} 3t\sin(n\pi t)\,dt = 6\int_0^1 t\sin(n\pi t)\,dt = 6\left[-\frac{t\cos(n\pi t)}{n\pi}+\frac{\sin(n\pi t)}{(n\pi)^2}\right]_0^1$$
          $$b_n = -\frac{6\cos(n\pi)}{n\pi} = \mathbf{-\frac{6(-1)^n}{n\pi}} \implies b_1=\frac{6}{\pi},\; b_2=-\frac{3}{\pi},\; b_3=\frac{2}{\pi}.$$</li>
        <li><strong>אנרגיה במחזור אחד (לא הספק!):</strong>
          $$E_T = \int_{-1}^{1} |3t|^2\,dt = 9\left[\frac{t^3}{3}\right]_{-1}^{1} = 3(1 - (-1)) = \mathbf{6}.$$
          (ההספק הממוצע הוא $P = E_T / T = 6/2 = 3$).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להניח ש-$b_2=0$ כי האות אי-זוגי — הסתכלו בגרף הספקטרום: $b_2 = -3/\pi \approx -0.955 \ne 0$!</li>
        <li>להחזיר הספק ממוצע $P=3$ במקום אנרגיה במחזור $E_T=6$.</li>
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
      topicId: "lti",
      arch: "T4",
      priority: "P0",
      title: "שאלת הכנה Q3: קונבולוציה של מלבן ואקספוננט — גרף נע + נוסחה מפוצלת מלאה",
      source: "Questions_bohan.pdf, Question 3",
      question: R`נתון אות כניסה מלבני $x(t) = u(t) - u(t-1)$ ומערכת LTI בעלת תגובת הלם $h(t) = e^{-2t}u(t)$.
        <ol type="א">
          <li>תארו ושרטטו את צורת אות המוצא $y(t) = (x*h)(t)$ (כולל ביטוי מפוצל מלא).</li>
          <li>חשבו את $X(f)$, $H(f)$ ואת $Y(f)$ בתחום התדר.</li>
        </ol>`,
      quickAnswer: R`$$y(t)=\begin{cases}0, & t<0 \\ \dfrac{1-e^{-2t}}{2}, & 0\le t < 1 \\ \dfrac{1-e^{-2}}{2}e^{-2(t-1)}, & t\ge 1\end{cases}$$
        בתדר: $X(f)=\frac{1-e^{-j2\pi f}}{j2\pi f}$, $H(f)=\frac{1}{2+j2\pi f}$, $Y(f)=X(f)H(f)$ (שיא $y(1)\approx 0.432$).`,
      strategy: R`<ul>
        <li><strong>אינטגרל הקונבולוציה:</strong> $y(t) = \int_{-\infty}^{\infty} x(\tau)h(t-\tau)\,d\tau$. מכיוון ש-$x(\tau)=1$ רק על $[0,1]$ ו-$h(t-\tau)=e^{-2(t-\tau)}$ רק עבור $\tau \le t$, החפיפה היא $[0, \min(1,t)]$.</li>
        <li><strong>3 תחומים טבעיים:</strong> $t<0$ (אין חפיפה), $0\le t<1$ (המלבן נכנס — עלייה קעורה לשיא), $t\ge 1$ (המלבן עבר — דעיכה אקספוננציאלית טהורה $e^{-2t}$).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תחום 1 ($t < 0$):</strong> אין חפיפה בין $[0,1]$ ל-$(-\infty, t] \implies \mathbf{y(t)=0}$.</li>
        <li><strong>תחום 2 ($0 \le t < 1$):</strong> חפיפה על $[0, t]$:
          $$y(t) = \int_0^t 1\cdot e^{-2(t-\tau)}\,d\tau = e^{-2t}\left[\frac{e^{2\tau}}{2}\right]_0^t = \mathbf{\frac{1-e^{-2t}}{2}}$$
          בשיא $t=1$: $y(1) = \frac{1-e^{-2}}{2} \approx \mathbf{0.4323}$.</li>
        <li><strong>תחום 3 ($t \ge 1$):</strong> חפיפה מלאה על $[0, 1]$:
          $$y(t) = \int_0^1 e^{-2(t-\tau)}\,d\tau = e^{-2t}\frac{e^2-1}{2} = \mathbf{\frac{1-e^{-2}}{2}e^{-2(t-1)}}$$</li>
        <li><strong>תחום התדר (משפט הקונבולוציה):</strong>
          $$X(f) = \frac{1-e^{-j2\pi f}}{j2\pi f} = \mathrm{sinc}(f)e^{-j\pi f}, \qquad H(f) = \frac{1}{2+j2\pi f}, \qquad Y(f) = X(f)\cdot H(f)$$
          בדיקת שפיות ב-$f=0$: $\int_0^\infty y(t)\,dt = Y(0) = X(0)H(0) = 1\cdot \frac{1}{2} = 0.5$ ✓.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לשרטט קפיצה חדה ב-$y(t)$ ב-$t=0$ או $t=1$ — הקונבולוציה <strong>תמיד רציפה</strong> (אך השיפוע שלה נשבר ב-$t=0, 1$)!</li>
        <li>לשכוח את היפוך הסימן ב-$h(t-\tau)$ כשמציבים גבולות אינטגרציה.</li>
      </ul>`,
      figure: { type: "convolution", a: 2, B: 1, defaultT: 0.7 }
    },

    {
      id: "prep-q4",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      topicId: "windowing",
      arch: "T4b",
      priority: "P0",
      title: "שאלת הכנה Q4: חלון מלבני × קוסינוס — הזזת ספקטרום sinc (ללא 1/2π!)",
      source: "Questions_bohan.pdf, Question 4 (Bohan_Sol erratum fixed)",
      question: R`נתונים $p(t)=u(t)-u(t-2)$, $v(t)=\cos(4t)$, ו-$s(t)=p(t)\cdot v(t)$.
        <ol type="א">
          <li>היכן $s(t)$ שונה מאפס? שרטטו את $p(t), v(t), s(t)$.</li>
          <li>חשבו את $P(f), V(f)$ ואת $S(f)$ בתחום $f$ (הרץ).</li>
        </ol>`,
      quickAnswer: R`$s(t)$ שונה מאפס רק ב-$[0,2)$ ($f_0=\frac{4}{2\pi}=\frac{2}{\pi}\approx 0.637\,\mathrm{Hz}$). $P(f)=\frac{1-e^{-j4\pi f}}{j2\pi f} = 2\mathrm{sinc}(2f)e^{-j2\pi f}$, $V(f)=\frac{1}{2}[\delta(f-\frac{2}{\pi})+\delta(f+\frac{2}{\pi})]$, ו-<strong>$S(f)=(P*V)(f)=\frac{1}{2}[P(f-\frac{2}{\pi})+P(f+\frac{2}{\pi})]$</strong> (ללא $\frac{1}{2\pi}$!).`,
      strategy: R`<ul>
        <li><strong>תדר בהרץ:</strong> תמיד לחלק ב-$2\pi$: $\cos(4t) = \cos(2\pi\cdot \frac{2}{\pi}t) \implies f_0 = \frac{2}{\pi}\approx 0.637\,\mathrm{Hz}$.</li>
        <li><strong>משפט הכפל בתחום $f$:</strong> כפל בזמן $\iff$ קונבולוציה טהורה בתדר $S(f)=(P*V)(f)$ (<strong>ללא</strong> $\frac{1}{2\pi}$, שמופיע רק במוסכמת $\omega$ — זו היתה טעות דפוס ב-<code>Bohan_Sol.pdf</code>!).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>תומך בזמן:</strong> $p(t)=1$ על $[0,2)$ ו-$0$ אחרת $\implies s(t)$ הוא קוסינוס חתוך לחלון $[0,2)$.</li>
        <li><strong>התמרת החלון הסיבתי $p(t)$:</strong>
          $$P(f) = \int_0^2 e^{-j2\pi ft}\,dt = \frac{1-e^{-j4\pi f}}{j2\pi f} = 2\mathrm{sinc}(2f)e^{-j2\pi f}$$</li>
        <li><strong>התמרת הקוסינוס ($f_0=\frac{2}{\pi}$):</strong>
          $$V(f) = \frac{1}{2}\left[\delta\!\left(f-\frac{2}{\pi}\right)+\delta\!\left(f+\frac{2}{\pi}\right)\right]$$</li>
        <li><strong>קונבולוציה עם הלמים (הזזת הספקטרום):</strong>
          $$S(f) = (P*V)(f) = \mathbf{\frac{1}{2}\left[P\!\left(f-\frac{2}{\pi}\right) + P\!\left(f+\frac{2}{\pi}\right)\right]}$$</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לכתוב $f_0 = 4\,\mathrm{Hz}$ במקום לחלק ב-$2\pi$ ($f_0 = 2/\pi \approx 0.637\,\mathrm{Hz}$).</li>
        <li>להעתיק פקטור $\frac{1}{2\pi}$ מפתרון כתוב ב-$\omega$ לתוך נוסחה כתובה ב-$f$.</li>
      </ul>`,
      figure: { type: "windowed-cosine" }
    },

    {
      id: "prep-q5",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      topicId: "sampling",
      arch: "T5",
      priority: "P0",
      title: "שאלת הכנה Q5: קיפול + רכיב הסינוס הנעלם ב-400 Hz (0.6·sin(2πn) ≡ 0!)",
      source: "Questions_bohan.pdf, Question 5 (Fixed vanishing sine omission!)",
      question: R`דוגמים את האות:
        $$x(t) = \sin(300\pi t) + 0.6\sin(800\pi t) + 0.4\sin(1400\pi t)$$
        בקצב דגימה $f_s = 400\,\mathrm{Hz}$.
        <ol type="א">
          <li>מצאו את התדרים האנלוגיים (בהרץ) ואת תדר נייקוויסט.</li>
          <li>מצאו את התדרים המתקפלים ואת <strong>הביטוי המדויק של האות הדגום $x[n]$</strong>!</li>
        </ol>`,
      quickAnswer: R`תדרים אנלוגיים: $150, 400, 700\,\mathrm{Hz}$ ($f_N=200\,\mathrm{Hz}$).
        <strong>תיקון קריטי:</strong> הרכיב $400\,\mathrm{Hz}$ מתקפל ל-DC אך <strong>נעלם לחלוטין כי $0.6\sin(2\pi n)=0$!</strong> והרכיב $700\,\mathrm{Hz}$ מתקפל ל-$100\,\mathrm{Hz}$ <strong>עם היפוך סימן</strong>!
        $$x[n] = \sin\!\left(\frac{3\pi n}{4}\right) - 0.4\sin\!\left(\frac{\pi n}{2}\right)$$`,
      strategy: R`<ul>
        <li><strong>חלוקה ב-$2\pi$:</strong> $300\pi \to 150\,\mathrm{Hz}$, $800\pi \to 400\,\mathrm{Hz}$, $1400\pi \to 700\,\mathrm{Hz}$.</li>
        <li><strong>הצבה מפורשת $t_n = n/f_s = n/400$:</strong> זו הדרך היחידה שלא מפספסת את התאפסות הסינוס ב-$f=f_s$ ואת היפוך הסימן של $700\,\mathrm{Hz}$!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>רכיב 1 ($150\,\mathrm{Hz} < f_N=200\,\mathrm{Hz}$):</strong>
          $$\sin\!\left(300\pi \frac{n}{400}\right) = \mathbf{+\sin\!\left(\frac{3\pi n}{4}\right)}\quad (\text{נשאר } 150\,\mathrm{Hz})$$</li>
        <li><strong>רכיב 2 ($400\,\mathrm{Hz} = f_s$ — מתאפס זהותית!):</strong>
          $$0.6\sin\!\left(800\pi \frac{n}{400}\right) = 0.6\sin(2\pi n) = \mathbf{0}\quad \forall n\in\mathbb{Z}!$$
          הרכיב נעלם לחלוטין מהאות הדגום — אין לו זכר ב-$x[n]$ (בניגוד ל-$\cos(2\pi n)=1$ שהיה הופך ל-DC!).</li>
        <li><strong>רכיב 3 ($700\,\mathrm{Hz}$ — $700 \bmod 400 = 300 > 200 \implies$ קיפול + היפוך סימן!):</strong>
          $$0.4\sin\!\left(1400\pi \frac{n}{400}\right) = 0.4\sin\!\left(4\pi n - \frac{\pi n}{2}\right) = \mathbf{-0.4\sin\!\left(\frac{\pi n}{2}\right)}\quad (100\,\mathrm{Hz}\text{ הפוך סימן!})$$</li>
        <li><strong>האות הדגום הסופי:</strong>
          $$x[n] = \sin\!\left(\frac{3\pi n}{4}\right) - 0.4\sin\!\left(\frac{\pi n}{2}\right)$$
          (שני רכיבים בלבד: $150\,\mathrm{Hz}$ ו-$100\,\mathrm{Hz}$, ללא התנגשות ביניהם).</li>
      </ol>`,
      mistakes: R`<ul>
        <li><strong>ההשמטה הכי נפוצה:</strong> לומר ש-"$400\,\mathrm{Hz}$ מתקפל ל-DC באמפליטודה $0.6$" — <strong>שגוי!</strong> עבור סינוס, $0.6\sin(2\pi n)\equiv 0$ ולכן האמפליטודה ב-DC היא <strong>אפס</strong>!</li>
        <li>לשכוח את סימן המינוס של $-0.4\sin(\frac{\pi n}{2})$.</li>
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
      topicId: "antialiasing",
      arch: "T6",
      priority: "P0",
      title: "שאלת הכנה Q6 (כרטיס נפרד!): דגימה והורדת קצב (Decimation) ללא סינון",
      source: "Questions_bohan.pdf, Question 6",
      question: R`נתון האות $x(t) = \cos(1000\pi t) + \cos(2400\pi t)$.
        <ol type="א">
          <li>דוגמים את האות בקצב $f_{s1} = 1200\,\mathrm{Hz}$. אילו תדרים מופיעים באות הדגום?</li>
          <li>מבצעים הורדת קצב (Decimation) פי $M=2$ (שומרים כל דגימה שנייה) ללא מסנן Anti-Aliasing. אילו תדרים יופיעו כעת?</li>
        </ol>`,
      quickAnswer: R`אנלוגי: $500, 1200\,\mathrm{Hz}$. אחרי $f_{s1}=1200\,\mathrm{Hz}$ ($f_{N1}=600$): $\mathbf{500,\; 0\,\mathrm{Hz}}$ ($1200\to 0$ כ-DC כי $\cos(2\pi n)=1$). אחרי הורדת קצב פי 2 ($f_{s2}=600\,\mathrm{Hz},\; f_{N2}=300$): $0$ נשאר $0$, ו-$500 \to 600-500 = \mathbf{100\,\mathrm{Hz}}$!`,
      strategy: R`<ul>
        <li>הורדת קצב פי $M$ (שמירת כל דגימה $M$-ית) שקולה מתמטית לדגימה מחדש בקצב $f_{s2} = f_{s1}/M$!</li>
        <li>עוקבים אחר התדרים שלב-אחר-שלב מול גבול הנייקוויסט המשתנה ($600\,\mathrm{Hz} \to 300\,\mathrm{Hz}$).</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>חילוץ תדרים בהרץ:</strong> $f_1 = \frac{1000\pi}{2\pi} = 500\,\mathrm{Hz}$, \; $f_2 = \frac{2400\pi}{2\pi} = 1200\,\mathrm{Hz}$.</li>
        <li><strong>שלב 1 — דגימה ב-$f_{s1}=1200\,\mathrm{Hz}$ ($f_{N1}=600\,\mathrm{Hz}$):</strong>
          <ul>
            <li>$500\,\mathrm{Hz} < 600\,\mathrm{Hz} \implies$ נשאר $500\,\mathrm{Hz}$.</li>
            <li>$1200\,\mathrm{Hz} = f_{s1} \implies \cos(2\pi n) = +1 \implies$ מתקפל ל-<strong>$0\,\mathrm{Hz}$ (קבוע DC=+1)</strong>!</li>
          </ul></li>
        <li><strong>שלב 2 — הורדת קצב פי $M=2$ ($f_{s2}=600\,\mathrm{Hz},\; f_{N2}=300\,\mathrm{Hz}$):</strong>
          <ul>
            <li>$0\,\mathrm{Hz}$ נשאר $\mathbf{0\,\mathrm{Hz}}$.</li>
            <li>$500\,\mathrm{Hz} > 300\,\mathrm{Hz}$ מתקפל אל $600 - 500 = \mathbf{100\,\mathrm{Hz}}$!</li>
          </ul></li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשוב שהורדת קצב של אות שכבר נדגם לא יכולה ליצור קיפול חדש — היא כן, כי גבול נייקוויסט יורד בחצי!</li>
        <li>להגיד ש-$\cos(2\pi n)$ נעלם — זה נכון ל-$\sin$, לא ל-$\cos$ ($\cos(2\pi n)=1$ שורד כ-DC)!</li>
      </ul>`,
      figure: { type: "decimation" }
    },

    {
      id: "prep-q7",
      group: "prep",
      groupTitle: "שאלות ההכנה לבוחן (Questions_bohan.pdf Q1–Q7)",
      topicId: "sampling",
      arch: "T6",
      priority: "P0",
      title: "שאלת הכנה Q7 (כרטיס נפרד!): קיפול פס רעש [400,600] על פסי אות ב-500 Hz",
      source: "Questions_bohan.pdf, Question 7",
      question: R`אות שימושי מכיל שני פסי תדר: $[80, 120]\,\mathrm{Hz}$ ו-$[260, 330]\,\mathrm{Hz}$. בנוסף קיים פס רעש ב-$[400, 600]\,\mathrm{Hz}$. דוגמים בקצב $f_s = 500\,\mathrm{Hz}$.
        <ol type="א">
          <li>לאן מתקפל כל אחד מפסי האות ופס הרעש בתחום הבסיס $[0, 250]\,\mathrm{Hz}$?</li>
          <li>באיזה תחום תדרים יש חפיפה בין הרעש לאות, ומהו רוחב תחום החפיפה?</li>
        </ol>`,
      quickAnswer: R`ב-$f_s=500$ ($f_N=250$): אות 1 נשאר $[80,120]$, אות 2 מתקפל ל-$[170,240]$, ופס הרעש $[400,600]$ מתפצל ב-$500$ ומתקפל כולו ל-<strong>$[0,100]\,\mathrm{Hz}$</strong>. החפיפה: $[80,120]\cap[0,100] = \mathbf{[80,100]\,\mathrm{Hz}}$ — רוחב חפיפה $\mathbf{20\,\mathrm{Hz}}$!`,
      strategy: R`<ul>
        <li><strong>כלל הזהב לקיפול פס תדר:</strong> מפצלים את הקטע <strong>בכל כפולה של $f_s/2$</strong> ($250, 500, 750,\dots$), ומקפלים את הקצוות של כל תת-קטע בנפרד!</li>
        <li>מציירים דיאגרמת תפוסת פסים לפני ואחרי הדגימה — החפיפה קופצת לעין מיד.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>גבול נייקוויסט:</strong> $f_N = f_s/2 = 250\,\mathrm{Hz}$ (כפולות: $250, 500, 750\,\mathrm{Hz}$).</li>
        <li><strong>פס אות 1 ($[80, 120]\,\mathrm{Hz}$):</strong> כולו מתחת ל-$250 \implies$ נשאר $\mathbf{[80, 120]\,\mathrm{Hz}}$.</li>
        <li><strong>פס אות 2 ($[260, 330]\,\mathrm{Hz}$):</strong> כולו ב-$(250, 500) \implies$ מתקפל הפוך: $500-330=170$, $500-260=240 \implies \mathbf{[170, 240]\,\mathrm{Hz}}$.</li>
        <li><strong>פס הרעש ($[400, 600]\,\mathrm{Hz}$) — חוצה את $500\,\mathrm{Hz}$! מפצלים:</strong>
          <ul>
            <li>$[400, 500] \xrightarrow{500-f} [0, 100]\,\mathrm{Hz}$.</li>
            <li>$[500, 600] \xrightarrow{f-500} [0, 100]\,\mathrm{Hz}$.</li>
            <li>איחוד שני התתי-פסים: פס הרעש המקופל הוא $\mathbf{[0, 100]\,\mathrm{Hz}}$.</li>
          </ul></li>
        <li><strong>חישוב החפיפה:</strong>
          $$[80, 120] \cap [0, 100] = \mathbf{[80, 100]\,\mathrm{Hz}} \implies \Delta f_{\mathrm{overlap}} = 100 - 80 = \mathbf{20\,\mathrm{Hz}}.$$
          (פס אות 2 ב-$[170, 240]$ אינו חופף כלל לרעש!).</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לקפל רק את הקצוות $400 \to 100$ ו-$600 \to 100$ בלי לפצל ב-$500$ ולהסיק בטעות שהפס "נעלם לנקודה 100" — שגוי! חובה לפצל ב-$500\,\mathrm{Hz}$!</li>
      </ul>`,
      figure: {
        type: "band-folding",
        fs: 500,
        signalBands: [[80, 120], [260, 330]],
        noiseBands: [[400, 600]]
      }
    },

    /* ===================== DFT TUTORIAL + ANTI-ALIASING + WINDOWING ===================== */
    {
      id: "tut3-dft",
      group: "dft-tut",
      groupTitle: "תרגול 3 — DFT, ריפוד באפסים והשוואות גרפיות",
      topicId: "dft",
      arch: "T7",
      priority: "P0",
      title: "תרגול 3 (שאלה 1) — פיקים בבינים k=15, 85, ריפוד באפסים ו-7 השוואות",
      source: "tut3.pdf, Exercise 1 + SP_Class6_DFT.pdf",
      question: R`דוגמים קוסינוס $\cos(2\pi\cdot 15t)$ בקצב $f_s=100\,\mathrm{Hz}$ למשך $T=1\,\mathrm{s}$ ($N=100$ דגימות).
        <ol type="א">
          <li>הסבירו מדוע מופיעים שני פיקים בדידים ב-$k=15$ וב-$k=85$, ומה גובהם בכל אחת ממוסכמות הנירמול.</li>
          <li>מה קורה למיקום הבינים, למרווח הרשת ולרזולוציה האמיתית כאשר מרפדים באפסים ל-$L=200$ ול-$L=400$?</li>
          <li>אילו תדרים אנלוגיים מעל נייקוויסט היו מפיקים בדיוק את אותם פיקים ב-$k=15, 85$?</li>
        </ol>`,
      quickAnswer: R`$\Delta f_{\mathrm{orig}} = 1\,\mathrm{Hz}$, $f_N = 50\,\mathrm{Hz}$, פיקים ב-$k=15$ ומראה $k=100-15=85$. גובה הפיק: $0.5$ (מנורמל $1/N$, תרגול 3) או $50$ (סטנדרטי, הרצאה 6). בריפוד ל-$L=400$: $\Delta f_{\mathrm{pad}}=0.25\,\mathrm{Hz}$, פיקים ב-$k=60, 340$, <strong>הרזולוציה האמיתית נשארת $1/T=1\,\mathrm{Hz}$!</strong> מקורות אפשריים: $|m\cdot 100 \pm 15| = 15, 85, 115, 185\dots\,\mathrm{Hz}$.`,
      strategy: R`<ul>
        <li>ה-DFT הוא סדרה בדידה של בינים שלמים (Stem plot!) — לא עקומה רציפה!</li>
        <li>לאות ממשי $x[n]\in\mathbb{R}$ תמיד מתקיימת סימטריה צמודה $k_{\mathrm{mirror}} = (L - k)\bmod L$.</li>
        <li>ריפוד באפסים ($N\to L$) משנה רק את מרווח הרשת $f_s/L$ — אף פעם לא את הרזולוציה האמיתית $1/T$ ולא את תדר נייקוויסט $f_s/2$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>זמן הקלטה ומרווח בינים:</strong> $T = N/f_s = 100/100 = 1\,\mathrm{s} \implies \Delta f_{\mathrm{orig}} = f_s/N = 1\,\mathrm{Hz}$.</li>
        <li><strong>מיקום פיק ומראה:</strong> $k = f\cdot N/f_s = 15$, ובן זוגו הצמוד $k_{\mathrm{mirror}} = (100 - 15)\bmod 100 = \mathbf{85}$.</li>
        <li><strong>גובה הפיק לפי המוסכמה:</strong>
          <ul>
            <li>מוסכמת הרצאה 6 (סטנדרטי $\sum$): $|X[15]| = \frac{N\cdot A}{2} = \mathbf{50}$.</li>
            <li>מוסכמת תרגול 3 (מנורמל $1/N$): $|C[15]| = \frac{A}{2} = \mathbf{0.5}$ (נשמר גם אחרי ריפוד אם ממשיכים לחלק ב-$N$!).</li>
            <li>חלוקה ב-$L$ בריפוד ל-$L=400$: $|X[60]|/400 = 50/400 = \mathbf{0.125}$ (קטן פי 4!).</li>
          </ul></li>
        <li><strong>ריפוד ל-$L=200 / 400$:</strong> $\Delta f_{\mathrm{pad}} = 100/200 = 0.5\,\mathrm{Hz}$ ($k=30,170$) או $100/400 = 0.25\,\mathrm{Hz}$ ($k=60,340$).</li>
        <li><strong>תדרים אפשריים (Aliasing):</strong> $f = |m f_s \pm 15| \implies 15, 85, 115, 185, 215\,\mathrm{Hz}\dots$</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשוב שהפיק ב-$k=85$ הוא תדר אמיתי של $85\,\mathrm{Hz}$ — זהו המראה הצמוד של $-15\,\mathrm{Hz}$!</li>
        <li>להאמין שריפוד באפסים משפר רזולוציה או פותר זליגת תדרים (השוו בהשוואה #1 למטה!).</li>
      </ul>`,
      figure: { type: "dft-tutorial", f: 15, fs: 100, N: 100, A: 1, wave: "cos", normMode: "norm-N" },
      extraFigure: { type: "dft-comparisons" }
    },

    {
      id: "topic-antialiasing",
      group: "dft-tut",
      groupTitle: "תרגול 3 — DFT, Anti-Aliasing וחלונות",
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
        <li>המסנן האנלוגי חייב להיות <strong>לפני הדגימה</strong> כדי להנחית רכיבים מעל $f_c$ מתחת לרצפת $-A\,\mathrm{dB}$ לפני שיוכלו להתקפל פנימה.</li>
        <li>כדי שכל מה שמעל $f_{\mathrm{stop}}$ לא יתקפל לתוך $[0, f_c]$, דרוש $f_s - f_{\mathrm{stop}} > f_c \iff f_s > f_{\mathrm{stop}} + f_c$.</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>מספר אוקטבות להנחתה של $A\,\mathrm{dB}$:</strong> $n_{\mathrm{oct}} = \dfrac{A}{B} = \dfrac{90}{60} = 1.5$.</li>
        <li><strong>תדר עצירה (Stopband):</strong> $f_{\mathrm{stop}} = f_c\cdot 2^{n_{\mathrm{oct}}} = 100\cdot 2^{1.5} = 100\cdot 2\sqrt{2} \approx \mathbf{282.8427\,\mathrm{Hz}}$.</li>
        <li><strong>הגנת פס העניין $[0, 100\,\mathrm{Hz}]$:</strong> $f_s > f_{\mathrm{stop}} + f_c \approx \mathbf{382.8427\,\mathrm{Hz}}$ (תחום המעבר $[100, 282.8]$ מתקפל רק מעל $100\,\mathrm{Hz}$).</li>
        <li><strong>קריטריון קונסרבטיבי (אפס התחזות גם בפס המעבר):</strong> $f_s > 2f_{\mathrm{stop}} \approx \mathbf{565.6854\,\mathrm{Hz}}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>לחשב $f_{\mathrm{stop}} = f_c + A/B$ (חיבור במקום כפל בחזקת $2^{A/B}$!).</li>
        <li>לבלבל בין $f_s > f_{\mathrm{stop}}+f_c$ (הגנת פס העניין) לבין $f_s > 2f_{\mathrm{stop}}$ (קונסרבטיבי).</li>
      </ul>`,
      figure: { type: "anti-aliasing", fc: 100, B: 60, A: 90 }
    },

    {
      id: "topic-windowing",
      group: "dft-tut",
      groupTitle: "תרגול 3 — DFT, Anti-Aliasing וחלונות",
      topicId: "windowing",
      arch: "T4b",
      priority: "P1",
      title: "השוואת חלונות (Rectangular · Hanning · Hamming) — רוחב אונה מול אונות צד ב-dB",
      source: "SP_Class4_PropLinear.pdf + SP_Class6_DFT.pdf",
      question: R`השוו בין חלון מלבני, חלון Hanning וחלון Hamming בזמן ובתדר (בדציבלים), והסבירו מתי רכיב חלש נבלע בזליגת המלבן.`,
      quickAnswer: R`מלבני: רוחב פיק מרכזי $2/T$ (רזולוציה הטובה ביותר לשווי-אמפליטודה), אך אונת צד $-13.3\,\mathrm{dB}$. Hanning: רוחב $4/T$, אונת צד $-31.5\,\mathrm{dB}$. Hamming: רוחב $4/T$, אונת צד $-42\,\mathrm{dB}$.`,
      strategy: R`<ul>
        <li>החלון בזמן $w(t)$ מתרגם בתדר לקונבולוציה $X*W$, שמורחת כל דלתא לתוך צורת $|W(f)|$.</li>
        <li>טרייד-אוף הנדסי בסיסי: חלון מתעגל (Hanning/Hamming) מרחיב את הפיק המרכזי פי 2 ($4/T$), אך מנחית דרמטית את אונות הצד ומגלה רכיבים חלשים!</li>
      </ul>`,
      derivation: R`<ol>
        <li><strong>חלון מלבני:</strong> $w(t)=1$ על $[0,T] \implies |W(f)| = T|\mathrm{sinc}(fT)|$. אפסים ראשונים ב-$\pm 1/T \implies$ רוחב פיק מרכזי $2/T$. שיא צדי ראשון ב-$1.5/T$: $20\log_{10}(\frac{2}{3\pi}) \approx \mathbf{-13.3\,\mathrm{dB}}$.</li>
        <li><strong>חלון Hanning:</strong> $0.5(1-\cos(2\pi t/T))$ — יורד חלק ל-$0$ בקצוות $\implies$ רוחב $4/T$, שיא צדי $\mathbf{-31.5\,\mathrm{dB}}$, דעיכה מהירה $18\,\mathrm{dB/oct}$.</li>
        <li><strong>חלון Hamming:</strong> $0.54 - 0.46\cos(2\pi t/T)$ — רוחב $4/T$, שיא צדי ראשון נמוך ביותר $\mathbf{-42\,\mathrm{dB}}$.</li>
      </ol>`,
      mistakes: R`<ul>
        <li>להאמין שרזולוציה היא תמיד $1/T$ בלי להתחשב ברוחב האונה הראשית ($2/T$ או $4/T$) וביחס האמפליטודות (dB)!</li>
      </ul>`,
      figure: { type: "windowing-compare" }
    }
  ];
})();
