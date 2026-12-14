/* ==========================================================================
   Practice Question Bank (035039 — Up to DFT, Archetypes T1–T8)
   Types:
     "mcq"          -> options[], correctIndex, optionNotes[]
     "multi-select" -> options[], correctIndices[], optionNotes[]
     "numeric"      -> correctAnswer, tolerance, unit, mistakes: [{value, msg}]
     "multi"        -> parts: [{prompt, unit, correctAnswer, tolerance, mistakes, hint}]
   All answers are verified independently by platform/tools/check-questions.js!
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.difficultyLabel = { 1: "בסיסי", 2: "בינוני", 3: "ברמת בוחן" };

  SP.questions = [
    /* ===================== MODULE 1: SIGNALS & BEATS (T1) ===================== */
    {
      id: "sig-01", module: "signals", skill: "sig-gcd", arch: "T1", difficulty: 1, type: "numeric",
      prompt: R`מהו תדר הבסיס $f_0$ (בהרץ) של האות $x(t) = \sin(2\pi\cdot 6t) + \cos(2\pi\cdot 9t) + \sin(2\pi\cdot 15t)$?`,
      correctAnswer: 3, tolerance: 0.01, unit: "Hz",
      mistakes: [
        { value: 6, msg: R`$6$ אינו מחלק את $9$ ואת $15$. צריך את המחלק המשותף הגדול ביותר $\mathrm{GCD}(6,9,15)$!` },
        { value: 1, msg: R`$1$ אכן מחלק את כולם, אבל תדר הבסיס הוא המחלק המשותף ה<strong>גדול ביותר</strong>: $\mathrm{GCD}(6,9,15)=3$.` }
      ],
      hint: R`חשבו $\mathrm{GCD}(6,9,15)$.`,
      solutionSteps: [
        R`התדרים הם שלמים: $6,\; 9,\; 15\,\mathrm{Hz}$ ($D=1$).`,
        R`$\mathrm{GCD}(6,9,15) = 3 \implies f_0 = 3\,\mathrm{Hz}$ (וזמן המחזור $T_0 = \frac{1}{3}\,\mathrm{s}$).`
      ]
    },
    {
      id: "sig-02", module: "signals", skill: "sig-gcd", arch: "T1", difficulty: 2, type: "numeric",
      prompt: R`מצאו את זמן המחזור הבסיסי $T_0$ (בשניות) של האות $x(t) = \cos(2\pi\cdot 1.5t) + \sin(2\pi\cdot 2.5t) + \cos(2\pi\cdot 4t)$.`,
      correctAnswer: 2, tolerance: 0.01, unit: "s",
      mistakes: [
        { value: 0.5, msg: R`$0.5\,\mathrm{Hz}$ הוא <strong>תדר הבסיס $f_0$</strong>! השאלה ביקשה את זמן המחזור $T_0 = 1/f_0$.` }
      ],
      hint: R`כתבו את התדרים כשברים במכנה משותף $D=2$: $\frac{3}{2},\; \frac{5}{2},\; \frac{8}{2}$.`,
      solutionSteps: [
        R`במכנה משותף $D=2$: המונים הם $3, 5, 8$.`,
        R`$\mathrm{GCD}(3,5,8)=1 \implies f_0 = \frac{1}{2}=0.5\,\mathrm{Hz} \implies T_0 = \frac{1}{0.5} = 2\,\mathrm{s}$.`
      ]
    },
    {
      id: "sig-03", module: "signals", skill: "sig-gcd", arch: "T1", difficulty: 1, type: "mcq",
      prompt: R`מחברים סינוס בתדר $1.5\,\mathrm{Hz}$ עם כל אחד מהאותות הבאים (שאלת חזרה הרצאה 2). מתי <strong>לא</strong> נוצר אות מחזורי?`,
      options: [R`קוסינוס בתדר $6\,\mathrm{Hz}$`, R`קוסינוס בתדר $3\,\mathrm{Hz}$`, R`סינוס בתדר $\pi\,\mathrm{Hz}$`, R`סינוס בתדר $1.55\,\mathrm{Hz}$`],
      correctIndex: 2,
      optionNotes: [
        R`$6/1.5 = 4$ — יחס רציונלי, מחזורי ($f_0=1.5\,\mathrm{Hz}$).`,
        R`$3/1.5 = 2$ — יחס רציונלי, מחזורי ($f_0=1.5\,\mathrm{Hz}$).`,
        "",
        R`$1.55/1.5 = 31/30$ — יחס רציונלי! מחזורי עם $f_0=0.05\,\mathrm{Hz}$ ($T_0=20\,\mathrm{s}$).`
      ],
      hint: R`אות הוא מחזורי רק אם יחס התדרים רציונלי.`,
      solutionSteps: [
        R`היחס $\pi / 1.5$ הוא <strong>אי-רציונלי</strong>, ולכן הסכום הוא כמעט-מחזורי ואינו מחזורי.`
      ]
    },
    {
      id: "sig-04", module: "signals", skill: "sig-beats", arch: "T1", difficulty: 2, type: "numeric",
      prompt: R`נתון האות $x(t) = \cos(2\pi\cdot 6t) + \sin(2\pi\cdot 10t) + \cos(2\pi\cdot 15t)$ (תרגול 1). מהו <strong>קצב שיאי המעטפת</strong> (תדר הפעימות בהרץ) בין הרכיבים של $6\,\mathrm{Hz}$ ו-$10\,\mathrm{Hz}$?`,
      correctAnswer: 4, tolerance: 0.01, unit: "Hz",
      mistakes: [
        { value: 2, msg: R`מלכודת קלאסית! $f_m = \frac{10-6}{2} = 2\,\mathrm{Hz}$ הוא תדר קוסינוס המעטפת, אך יש <strong>שני שיאים</strong> בכל מחזור מעטפת $\implies f_{\mathrm{beat}} = 2f_m = 4\,\mathrm{Hz}$!` },
        { value: 8, msg: R`$8\,\mathrm{Hz}$ הוא תדר הנושא $f_c = \frac{6+10}{2}$, לא קצב הפעימה.` }
      ],
      hint: R`קצב שיאי המעטפת הוא $2f_m = |f_2 - f_1|$ (ההפרש המלא, לא חציו!).`,
      solutionSteps: [
        R`$f_m = \frac{10-6}{2}=2\,\mathrm{Hz}$, וקצב שיאי המעטפת הוא $2f_m = 10 - 6 = 4\,\mathrm{Hz}$ (פעימה כל $0.25\,\mathrm{s}$).`
      ]
    },
    {
      id: "sig-05", module: "signals", skill: "sig-beats", arch: "T1", difficulty: 2, type: "numeric",
      prompt: R`מהי המשרעת הכוללת של האות $x(t) = \cos(2\pi\cdot 3t) + \sin(2\pi\cdot 3t + \frac{\pi}{3})$ (תרגול 1 תרגיל 2.7)? (דיוק של 2 ספרות אחרי הנקודה)`,
      correctAnswer: Math.sqrt(2 + Math.sqrt(3)), tolerance: 0.02, unit: "",
      mistakes: [
        { value: 2, msg: R`אי אפשר לחבר $1+1=2$ כי קיימת פאזה שונה בין קוסינוס לסינוס מוסט!` },
        { value: Math.SQRT2, msg: R`$\sqrt{1^2+1^2}=\sqrt{2}$ היה נכון עבור $\cos+\sin$ ללא הזזת $\pi/3$. צריך לפתוח $\sin(\alpha+\pi/3)$ קודם!` }
      ],
      hint: R`פתחו $\sin(2\pi\cdot 3t + \frac{\pi}{3}) = \frac{\sqrt{3}}{2}\cos(2\pi\cdot 3t) + \frac{1}{2}\sin(2\pi\cdot 3t)$, חברו מקדמים וחשבו $\sqrt{A^2+B^2}$.`,
      solutionSteps: [
        R`$x(t) = (1+\frac{\sqrt{3}}{2})\cos(2\pi\cdot 3t) + \frac{1}{2}\sin(2\pi\cdot 3t)$.`,
        R`$R = \sqrt{(1+\frac{\sqrt{3}}{2})^2 + (\frac{1}{2})^2} = \sqrt{2+\sqrt{3}} \approx 1.932$.`
      ]
    },
    {
      id: "sig-06", module: "signals", skill: "sig-beats", arch: "T1", difficulty: 2, type: "mcq",
      prompt: R`מפתחים טור פורייה של $\cos(2\pi\cdot 2.5t)$ על מקטע של <strong>1.1 מחזורים</strong> ($T'=0.44\,\mathrm{s}$) במקום מחזור שלם ($0.4\,\mathrm{s}$). מה מתרחש בספקטרום?`,
      options: [
        R`מופיעים רק שני פיקים נקיים ב-$\pm 2.5\,\mathrm{Hz}$ בגובה $0.5$`,
        R`התדר $2.5\,\mathrm{Hz}$ נופל בין כפולות של $f'=2.273\,\mathrm{Hz}$, נוצרת קפיצה בקצוות ו<strong>זליגת תדרים</strong> להרבה הרמוניות שכנות`,
        R`האות הופך לקבוע DC בלבד`,
        R`כל המקדמים הזוגיים נשארים אפס ורק $c_1$ גדל ב-10%`
      ],
      correctIndex: 1,
      optionNotes: [
        R`זה קורה רק כשחותכים על <strong>מספר שלם</strong> של מחזורים!`,
        "",
        R`ממש לא — האות עדיין מתנדנד.`,
        R`קפיצה מלאכותית בקצוות יוצרת הרמוניות רבות (זליגה), לא רק שינוי של 10% ב-$c_1$.`
      ],
      hint: R`טור פורייה משכפל את המקטע שגזרנו עד אינסוף. האם הקצוות מתחברים חלק ב-1.1 מחזורים?`,
      solutionSteps: [
        R`ב-$T'=0.44\,\mathrm{s}$ תדר הבסיס החדש הוא $f'=1/0.44\approx 2.273\,\mathrm{Hz}$, שאינו מחלק את $2.5\,\mathrm{Hz}$, ונוצרת אי-רציפות בשכפול $\implies$ זליגת תדרים.`
      ]
    },

    /* ===================== MODULE 2: FOURIER SERIES (T2) ===================== */
    {
      id: "fs-01", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "numeric",
      prompt: R`<strong>מלכודת מועד ב' שאלה 1:</strong> נתון גל מרובע במחזור $T=4$: $x(t)=+2$ ב-$0\le t<2$, ו-$x(t)=-2$ ב-$2\le t<4$. מהו ערך מקדם הפורייה <strong>הקוסינוסי</strong> $a_1$?`,
      correctAnswer: 0, tolerance: 0.001, unit: "",
      mistakes: [
        { value: 8 / Math.PI, msg: R`נפלת במלכודת מועד ב'! $\frac{8}{\pi}\approx 2.546$ הוא מקדם ה<strong>סינוס $b_1$</strong>! האות הזה אי-זוגי ולכן <strong>כל מקדמי הקוסינוס $a_n=0$</strong>!` }
      ],
      hint: R`בדקו זוגיות/אי-זוגיות של $x(t)$ סביב $t=0$!`,
      solutionSteps: [
        R`בהרחבה מחזורית ל-$[-2,0)$ מתקבל $x(t)=-2=-x(-t)$, כלומר $x(t)$ <strong>אי-זוגי</strong>.`,
        R`לכן $a_0=0$ ו-<strong>$a_n=0$ לכל $n\ge 1$</strong> (ובפרט $a_1=0$).`
      ]
    },
    {
      id: "fs-02", module: "fs", skill: "fs-calc", arch: "T2", difficulty: 2, type: "numeric",
      prompt: R`<strong>מועד א' שאלה 1:</strong> לגל המרובע $x(t)=+3$ ב-$0\le t<1$ ו-$-3$ ב-$1\le t<2$ ($T=2$), מהו הערך המספרי של מקדם הסינוס $b_1$? (דיוק של 2 ספרות אחרי הנקודה)`,
      correctAnswer: 12 / Math.PI, tolerance: 0.03, unit: "",
      mistakes: [
        { value: 6 / Math.PI, msg: R`שכחתם פקטור $2$ (חיברתם רק חצי מחזור בלי להכפיל ב-2)! עבור גל מרובע $\pm A$: $b_1 = \frac{4A}{\pi} = \frac{12}{\pi}$.` }
      ],
      hint: R`השתמשו בנוסחת גל מרובע אי-זוגי: $b_n = \frac{4A}{\pi n}$ לאי-זוגיים.`,
      solutionSteps: [
        R`$b_n = \frac{6}{n\pi}(1-(-1)^n) \implies b_1 = \frac{12}{\pi} \approx 3.82$.`
      ]
    },
    {
      id: "fs-03", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`שאלת חזרה (הרצאה 2): אות מחזורי ריבועי בתדר $3\,\mathrm{Hz}$ (בעל ממוצע אפס) עובר דרך מסנן מעביר-נמוכים אידיאלי שמנחית כל תדר מעל $10\,\mathrm{Hz}$. כמה רכיבים בעלי אמפליטודה שונה מאפס יופיעו ביציאה?`,
      options: [R`רכיב אחד ($3\,\mathrm{Hz}$)`, R`שני רכיבים ($3\,\mathrm{Hz}$ ו-$9\,\mathrm{Hz}$)`, R`שלושה רכיבים ($3, 6, 9\,\mathrm{Hz}$)`, R`אינסוף רכיבים`],
      correctIndex: 1,
      optionNotes: [
        R`שכחתם את ההרמוניה השלישית ב-$3\times 3 = 9\,\mathrm{Hz} < 10\,\mathrm{Hz}$!`,
        "",
        R`לגל ריבועי סימטרי יש רק <strong>הרמוניות אי-זוגיות</strong> — ההרמוניה השנייה ($6\,\mathrm{Hz}$) שווה לאפס!`,
        R`המסנן האידיאלי חותך כל תדר מעל $10\,\mathrm{Hz}$.`
      ],
      hint: R`אילו הרמוניות שונות מאפס בגל ריבועי ($f_0=3\,\mathrm{Hz}$)?`,
      solutionSteps: [
        R`ההרמוניות הלא-מתאפסות הן אי-זוגיות בלבד: $3,\; 9,\; 15,\; 21,\dots\,\mathrm{Hz}$.`,
        R`מתחת ל-$10\,\mathrm{Hz}$ שורדים בדיוק <strong>שני רכיבים</strong>: $3\,\mathrm{Hz}$ ו-$9\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "fs-04", module: "fs", skill: "fs-calc", arch: "T2", difficulty: 3, type: "multi",
      prompt: R`<strong>שאלת הכנה Q2:</strong> נתון האות המחזורי $x(t)=3t$ ב-$-1<t<1$ עם $x(t+2)=x(t)$.`,
      parts: [
        { prompt: R`(א) מהו ערך $a_2$?`, unit: "", correctAnswer: 0, tolerance: 0.001,
          mistakes: [{ value: 1, msg: R`$x(t)=3t$ היא פונקציה אי-זוגית $\implies$ כל $a_n=0$!` }],
          hint: R`בדקו האם $x(-t)=-x(t)$.` },
        { prompt: R`(ב) מהו ערך $b_1$? (דיוק 0.02)`, unit: "", correctAnswer: 6 / Math.PI, tolerance: 0.02,
          mistakes: [{ value: -6 / Math.PI, msg: R`שימו לב לסימן: $b_n = -\frac{6(-1)^n}{n\pi}$, ול-$n=1$ יוצא $-\frac{6(-1)}{\pi} = +\frac{6}{\pi}$!` }],
          hint: R`$b_n = -\frac{6(-1)^n}{n\pi}$.` },
        { prompt: R`(ג) מהי האנרגיה הכוללת במחזור אחד $E_T$?`, unit: "", correctAnswer: 6, tolerance: 0.02,
          mistakes: [{ value: 3, msg: R`$3$ הוא ההספק הממוצע $P = E_T / T$! כאן ביקשו את האנרגיה במחזור $E_T = \int_{-1}^{1} 9t^2\,dt = 6$.` }],
          hint: R`$E_T = \int_{-1}^{1} |3t|^2\,dt$.` }
      ],
      hint: R`נצלו אי-זוגיות ואינטגרציה בחלקים.`,
      solutionSteps: [
        R`אי-זוגי $\implies a_n=0$.`,
        R`$b_n = -\frac{6(-1)^n}{n\pi} \implies b_1 = \frac{6}{\pi}\approx 1.91$.`,
        R`$E_T = \int_{-1}^1 9t^2\,dt = 6$ (והספק ממוצע $P=6/2=3$).`
      ]
    },
    {
      id: "fs-05", module: "fs", skill: "fs-calc", arch: "T2", difficulty: 3, type: "numeric",
      prompt: R`<strong>שאלת הכנה Q1:</strong> עבור $T=4$, $x(t)=t$ ב-$(-2,0)$ ו-$2-t$ ב-$(0,2)$, מהו ההספק הממוצע $P$ (בעזרת פרסוול / אינטגרל בזמן)? (דיוק 0.02)`,
      correctAnswer: 4 / 3, tolerance: 0.02, unit: "",
      mistakes: [
        { value: 16 / 3, msg: R`$\frac{16}{3}$ היא האנרגיה במחזור $E_T$ — אל תשכחו לחלק ב-$T=4$ כדי לקבל הספק ממוצע!` }
      ],
      hint: R`חשבו $P = \frac{1}{4}\left[\int_{-2}^0 t^2\,dt + \int_0^2 (2-t)^2\,dt\right]$.`,
      solutionSteps: [
        R`כל אחד מהאינטגרלים שווה $\frac{8}{3}$, סה"כ $E_T = \frac{16}{3}$.`,
        R`חלוקה ב-$T=4$: $P = \frac{4}{3} \approx 1.333$.`
      ]
    },
    {
      id: "fs-06", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`איזה גל ריבועי מחזורי (ממוצע אפס) <strong>אינו</strong> מכיל אות סינוס בתדר $9\,\mathrm{Hz}$? (הרצאה 2 שקף 14)`,
      options: [R`זמן מחזור $T=3\,\mathrm{s}$`, R`זמן מחזור $T=1\,\mathrm{s}$`, R`זמן מחזור $T=0.5\,\mathrm{s}$`, R`זמן מחזור $T=\frac{1}{3}\,\mathrm{s}$`],
      correctIndex: 2,
      optionNotes: [
        R`$f_0=1/3\,\mathrm{Hz}$, הרמוניה 27 (אי-זוגית!) היא $27/3=9\,\mathrm{Hz}$.`,
        R`$f_0=1\,\mathrm{Hz}$, הרמוניה 9 (אי-זוגית!) היא $9\,\mathrm{Hz}$.`,
        "",
        R`$f_0=3\,\mathrm{Hz}$, הרמוניה 3 (אי-זוגית!) היא $9\,\mathrm{Hz}$.`
      ],
      hint: R`בדקו לאיזה $T$ המספר $n = 9\cdot T$ אינו מספר שלם אי-זוגי.`,
      solutionSteps: [
        R`עבור $T=0.5\,\mathrm{s}$ ($f_0=2\,\mathrm{Hz}$), ההרמוניות האי-זוגיות הן $2, 6, 10, 14,\dots\,\mathrm{Hz}$ — $9\,\mathrm{Hz}$ לא מופיע כלל!`
      ]
    },

    /* ===================== MODULE 3: FT, COMBS & WINDOWS (T3–T4) ===================== */
    {
      id: "ft-01", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "numeric",
      prompt: R`<strong>מועד א' שאלה 2(ב):</strong> נתון $x(t) = e^{-4t}u(t) - e^{-6t}u(t) + 5\delta(t-2)$. מהו הערך של $X(0)$? (דיוק 0.02)`,
      correctAnswer: 61 / 12, tolerance: 0.02, unit: "",
      mistakes: [
        { value: 1 / 12, msg: R`שכחתם את ההלם $5\delta(t-2)$! ב-$f=0$ מתקיים $5 e^{-j4\pi\cdot 0} = 5\cdot 1 = 5$.` }
      ],
      hint: R`הציבו $f=0$ ב-$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}$.`,
      solutionSteps: [
        R`$X(0) = \frac{1}{4} - \frac{1}{6} + 5 = \frac{61}{12} \approx 5.083$.`
      ]
    },
    {
      id: "ft-02", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "numeric",
      prompt: R`<strong>מועד ב' שאלה 2(ב):</strong> נתון $x(t) = 3e^{-2t}u(t) - 2e^{-5t}u(t) + 4\delta(t-1)$. מהו $X(0)$?`,
      correctAnswer: 5.1, tolerance: 0.01, unit: "",
      mistakes: [
        { value: 1.1, msg: R`שכחתם להוסיף $+4$ מ-$4\delta(t-1)$!` },
        { value: 5.9, msg: R`שימו לב למינוס לפני $2e^{-5t}u(t)$: $1.5 - 0.4 + 4 = 5.1$.` }
      ],
      hint: R`$X(0) = \frac{3}{2} - \frac{2}{5} + 4$.`,
      solutionSteps: [
        R`$X(0) = 1.5 - 0.4 + 4 = 5.1$.`
      ]
    },
    {
      id: "ft-03", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 1, type: "mcq",
      prompt: R`איזה משפט <strong>לא נכון</strong> לגבי התמרת פורייה? (הרצאה 3 שקף 30)`,
      options: [
        R`התמרת פורייה של אות קבוע היא פונקציית דלתא`,
        R`התמרת פורייה של מסרק הלמים היא מסרק הלמים`,
        R`התמרת פורייה של קוסינוס היא סינוס`,
        R`התמרת פורייה של סינוס וקוסינוס נבדלות רק בפאזה`
      ],
      correctIndex: 2,
      optionNotes: [
        R`נכון! $1 \leftrightarrow \delta(f)$.`,
        R`נכון! מסרק בזמן $\leftrightarrow$ מסרק בתדר.`,
        "",
        R`נכון! לשניהם שני הלמים בגודל $1/2$ ב-$\pm f_0$, רק בפאזה $\mp 90^\circ$.`
      ],
      hint: R`מהי התמרת פורייה של $\cos(2\pi f_0 t)$?`,
      solutionSteps: [
        R`התמרת פורייה של $\cos(2\pi f_0 t)$ היא זוג הלמים $\frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$, ולא סינוס!`
      ]
    },
    {
      id: "ft-04", module: "ft", skill: "ft-window", arch: "T4", difficulty: 2, type: "multi",
      prompt: R`<strong>תרגול 2 (רכבת פולסים):</strong> פולס מלבני ממורכז בגובה $2$ ורוחב $B=0.2\,\mathrm{s}$ חוזר כל $T=1\,\mathrm{s}$. כעת מאריכים את המחזור ל-$T=2\,\mathrm{s}$ (אותו $B=0.2\,\mathrm{s}$).`,
      parts: [
        { prompt: R`(א) מהו מרווח הקווים החדש בתדר $f_0$?`, unit: "Hz", correctAnswer: 0.5, tolerance: 0.01,
          mistakes: [{ value: 2, msg: R`$f_0 = 1/T = 1/2 = 0.5\,\mathrm{Hz}$, לא $2$!` }],
          hint: R`$f_0 = 1/T$.` },
        { prompt: R`(ב) מהו המקדם החדש $c_0$?`, unit: "", correctAnswer: 0.2, tolerance: 0.01,
          mistakes: [{ value: 0.4, msg: R`$0.4$ היה עבור $T=1\,\mathrm{s}$. כשהמחזור מוכפל ל-$T=2$, הממוצע $c_0 = AB/T$ קטן פי 2!` }],
          hint: R`$c_0 = \frac{AB}{T}$.` },
        { prompt: R`(ג) באיזה תדר חיובי ראשון (בהרץ) מעטפת ה-$\mathrm{sinc}$ מתאפסת?`, unit: "Hz", correctAnswer: 5, tolerance: 0.01,
          mistakes: [{ value: 2.5, msg: R`אפסי ה-$\mathrm{sinc}$ נקבעים <strong>רק מרוחב הפולס $B$</strong> ($1/B = 5\,\mathrm{Hz}$) ולא זזים כשמשנים $T$!` },
                     { value: 10, msg: R`$k=10$ הוא <strong>מספר הקו</strong>, אבל התדר בהרץ הוא $10 \times 0.5 = 5\,\mathrm{Hz}$!` }],
          hint: R`$f_{\mathrm{zero}} = 1/B$.` }
      ],
      hint: R`$B$ קובע את אפסי ה-$\mathrm{sinc}$, ו-$T$ קובע את מרווח הקווים והגובה.`,
      solutionSteps: [
        R`$f_0 = 1/2 = 0.5\,\mathrm{Hz}$, $c_0 = \frac{2\cdot 0.2}{2} = 0.2$, והאפס הראשון נשאר ב-$1/0.2 = 5\,\mathrm{Hz}$ (קו $k=10$).`
      ]
    },
    {
      id: "ft-05", module: "ft", skill: "ft-window", arch: "T4", difficulty: 2, type: "numeric",
      prompt: R`<strong>תרגול 2 (כפל בחלון):</strong> מוסיפים ל-$\cos(2\pi\cdot 5t)$ קוסינוס שני שווה-אמפליטודה בתדר $5.8\,\mathrm{Hz}$. מהו אורך החלון המלבני הקצר ביותר $T_{\min}$ (בשניות) שבו רוחב הפיק המרכזי של ה-$\mathrm{sinc}$ ($2/T$) שווה למרווח ביניהם?`,
      correctAnswer: 2.5, tolerance: 0.02, unit: "s",
      mistakes: [
        { value: 1.25, msg: R`חישבתם $1/0.8=1.25$! רוחב הפיק המרכזי מאפס לאפס הוא <strong>$2/T$</strong> (לא $1/T$), ולכן $T_{\min} = 2/0.8 = 2.5\,\mathrm{s}$!` }
      ],
      hint: R`פתרו $\frac{2}{T} = 5.8 - 5.0$.`,
      solutionSteps: [
        R`המרווח הוא $0.8\,\mathrm{Hz}$. מהתנאי $\frac{2}{T} = 0.8 \implies T_{\min} = \frac{2}{0.8} = 2.5\,\mathrm{s}$.`
      ]
    },
    {
      id: "ft-06", module: "ft", skill: "ft-window", arch: "T4", difficulty: 2, type: "numeric",
      prompt: R`נתון מסרק הלמים בזמן $\sum_{n=-\infty}^{\infty}\delta(t - 0.05 n)$ (תרגול 2 סעיף 1.5). מהו גובה כל הלם במסרק שמתקבל בתדר?`,
      correctAnswer: 20, tolerance: 0.01, unit: "",
      mistakes: [
        { value: 0.05, msg: R`בתדר המקדם הוא $1/T_s = 1/0.05 = 20$, לא $T_s$!` }
      ],
      hint: R`$\sum\delta(t-nT_s) \leftrightarrow \frac{1}{T_s}\sum\delta(f-k/T_s)$.`,
      solutionSteps: [
        R`אותו גודל $1/T_s = 1/0.05 = 20$ קובע גם את המרווח ($20\,\mathrm{Hz}$) וגם את הגובה ($20$).`
      ]
    },
    {
      id: "ft-07", module: "ft", skill: "ft-window", arch: "T4", difficulty: 2, type: "multi-select",
      prompt: R`שאלת חזרה (הרצאה 3 שקף 7): מגדילים את הרוחב $d$ של אות מלבני טרנזיינטי (באותו גובה $A$). אילו משפטים נכונים לגבי $X(f) = Ad\,\mathrm{sinc}(df)$? (בחרו את <strong>כל</strong> הנכונים)`,
      options: [
        R`האמפליטודה ב-$f=0$ גדלה`,
        R`הרוחב של הפיק המרכזי גדל`,
        R`הרוחב של הפיק המרכזי קטן`,
        R`התדר הראשון שבו האמפליטודה מתאפסת קטן`
      ],
      correctIndices: [0, 2, 3],
      optionNotes: [
        "",
        R`הפוך! רוחב הפיק המרכזי הוא $2/d$, ולכן כשהרוחב $d$ גדל הוא <strong>קטן</strong> (דואליות זמן–תדר!).`,
        "",
        ""
      ],
      hint: R`בדקו $X(0)=Ad$, רוחב פיק מרכזי $2/d$, ואפס ראשון $1/d$.`,
      solutionSteps: [
        R`כש-$d$ גדל: $X(0)=Ad$ גדל, ואילו $2/d$ ו-$1/d$ קטנים $\implies$ תשובות א', ג', ד'.`
      ]
    },

    /* ===================== MODULE 4: SAMPLING & ALIASING (T5–T6) ===================== */
    {
      id: "samp-01", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 2, type: "multi",
      prompt: R`<strong>מועד א' שאלה 3(א–ג):</strong> נתון $x(t) = \cos(2\pi\cdot 1900t)\cos(2\pi\cdot 500t)$.`,
      parts: [
        { prompt: R`(א) מהו התדר הגבוה יותר באות לפני הדגימה?`, unit: "Hz", correctAnswer: 2400, tolerance: 1,
          mistakes: [{ value: 1900, msg: R`חובה לפרק מכפלת קוסינוסים! $\cos(1900)\cos(500)$ נותן תדרים $1900-500=1400$ ו-$1900+500=2400\,\mathrm{Hz}$!` }],
          hint: R`$\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)]$.` },
        { prompt: R`(ב) ב-$f_s = 3000\,\mathrm{Hz}$, מהו תדר הקיפול של התדר המתקפל?`, unit: "Hz", correctAnswer: 600, tolerance: 1,
          mistakes: [{ value: 1400, msg: R`$1400 < 1500$ אינו מתקפל! רק $2400 > 1500$ מתקפל אל $|3000-2400|=600\,\mathrm{Hz}$.` }],
          hint: R`$f_{\mathrm{N}}=1500\,\mathrm{Hz}$, קפלו את $2400\,\mathrm{Hz}$.` },
        { prompt: R`(ג) ב-$f_s = 3200\,\mathrm{Hz}$, מהו תדר הקיפול החדש?`, unit: "Hz", correctAnswer: 800, tolerance: 1,
          mistakes: [{ value: 0, msg: R`$f_{\mathrm{N}}=1600\,\mathrm{Hz}$, לכן $2400 > 1600$ עדיין מתקפל אל $3200-2400=800\,\mathrm{Hz}$!` }],
          hint: R`חשבו $|3200 - 2400|$.` }
      ],
      hint: R`פרקו קודם מכפלה לסכום, ואז השוו כל תדר ל-$f_s/2$.`,
      solutionSteps: [
        R`תדרים לפני דגימה: $1400\,\mathrm{Hz}$ ו-$2400\,\mathrm{Hz}$.`,
        R`ב-$3000\,\mathrm{Hz}$: $2400 \to 600\,\mathrm{Hz}$. ב-$3200\,\mathrm{Hz}$: $2400 \to 800\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "samp-02", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 3, type: "multi",
      prompt: R`<strong>מועד ב' שאלה 3(א–ג):</strong> נתון $x(t) = \sin(2\pi\cdot 1200t)\cos^2(2\pi\cdot 400t)$.`,
      parts: [
        { prompt: R`(א) מהו התדר המקסימלי באות לפני הדגימה?`, unit: "Hz", correctAnswer: 2000, tolerance: 1,
          mistakes: [{ value: 1600, msg: R`שימו לב לריבוע! $\cos^2(400) = \frac{1+\cos(800)}{2}$, ולכן התדרים הם $1200$ ו-$1200\pm 800 \implies 400, 1200, 2000\,\mathrm{Hz}$!` }],
          hint: R`המירו קודם $\cos^2(2\pi\cdot 400t) = \frac{1+\cos(2\pi\cdot 800t)}{2}$.` },
        { prompt: R`(ב) ב-$f_s = 2500\,\mathrm{Hz}$, לאיזה תדר מתקפל הרכיב המתקפל?`, unit: "Hz", correctAnswer: 500, tolerance: 1,
          mistakes: [{ value: 1250, msg: R`$1250$ הוא תדר נייקוויסט. קפלו את $2000$: $|2500-2000|=500\,\mathrm{Hz}$.` }],
          hint: R`$|2500 - 2000|$.` },
        { prompt: R`(ג) ב-$f_s = 3200\,\mathrm{Hz}$, לאיזה תדר מתקפל $2000\,\mathrm{Hz}$?`, unit: "Hz", correctAnswer: 1200, tolerance: 1,
          mistakes: [{ value: 2000, msg: R`$f_{\mathrm{N}}=1600 < 2000$, לכן עדיין יש קיפול אל $3200-2000=1200\,\mathrm{Hz}$ (מתנגש ברכיב הקיים)!` }],
          hint: R`$|3200 - 2000|$.` }
      ],
      hint: R`השתמשו בהורדת חזקה ואז במכפלה לסכום.`,
      solutionSteps: [
        R`תדרים: $400,\; 1200,\; 2000\,\mathrm{Hz}$.`,
        R`ב-$2500\,\mathrm{Hz}$: $2000\to 500\,\mathrm{Hz}$. ב-$3200\,\mathrm{Hz}$: $2000\to 1200\,\mathrm{Hz}$ (התנגשות!).`
      ]
    },
    {
      id: "samp-03", module: "sampling", skill: "samp-fold", arch: "T8", difficulty: 2, type: "multi-select",
      prompt: R`<strong>מועד א' שאלה 3(ד):</strong> בחרו את <strong>כל</strong> הטענות הנכונות לגבי קיפול ספקטרלי (Aliasing):`,
      options: [
        R`קיפול ספקטרלי יכול לגרום לשני אותות שונים לחלוטין בתחום הזמן להיראות זהים לאחר דגימה.`,
        R`מסנן Anti-Aliasing נועד למנוע תדרים מעל $f_s$ מלהיכנס לדגימה ולכן מבטל קיפול.`,
        R`כל עוד כל תדרי האות קטנים מ-$f_s$, לא יתרחש קיפול ספקטרלי.`,
        R`קיפול ספקטרלי מתרחש כאשר תדרי האות גדולים מ-$f_s/2$, ולכן גם אם $f_s$ גדול מתדרי האות עדיין עלול להתרחש קיפול.`
      ],
      correctIndices: [0, 3],
      optionNotes: [
        "",
        R`טעות קלאסית! המסנן צריך לחסום מעל <strong>$f_s/2$</strong>, לא מעל $f_s$!`,
        R`טעות! נדרש קטן מ-<strong>$f_s/2$</strong>, לא מ-$f_s$.`,
        ""
      ],
      hint: R`שימו לב להבדל הקריטי בין $f_s$ לבין $f_s/2$!`,
      solutionSteps: [
        R`רק טענות 1 ו-4 נכונות. טענות 2 ו-3 החליפו בטעות את תדר נייקוויסט $f_s/2$ ב-$f_s$.`
      ]
    },
    {
      id: "samp-04", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 2, type: "numeric",
      prompt: R`<strong>שאלת הכנה Q5:</strong> באות $x(t)=\sin(300\pi t)+0.6\sin(800\pi t)+0.4\sin(1400\pi t)$ הנדגם ב-$f_s=400\,\mathrm{Hz}$, לאיזה תדר מתקפל האיבר השלישי $\sin(1400\pi t)$?`,
      correctAnswer: 100, tolerance: 0.5, unit: "Hz",
      mistakes: [
        { value: 200, msg: R`בדקתם $1400$ בלי לחלק ב-$2\pi$! התדר האנלוגי של $\sin(1400\pi t)$ הוא $f = \frac{1400\pi}{2\pi} = 700\,\mathrm{Hz}$!` }
      ],
      hint: R`ראשית חלקו ב-$2\pi$: $f_3 = 700\,\mathrm{Hz}$. כעת מצאו $r = 700 \bmod 400 = 300 > 200$.`,
      solutionSteps: [
        R`$f_3 = 700\,\mathrm{Hz}$. שארית מודולו $400$: $r = 300 > 200 \implies f_{\mathrm{alias}} = 400 - 300 = 100\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "samp-05", module: "sampling", skill: "samp-aa", arch: "T6", difficulty: 2, type: "multi-select",
      prompt: R`שאלת חזרה (הרצאה 5 שקף 22): דוגמים אות בקצב $f_s = 50\,\mathrm{Hz}$ וקיבלו פיק בתדר $18\,\mathrm{Hz}$. אילו תדרים אפשריים לאות המקורי? (בחרו את <strong>כל</strong> הנכונים)`,
      options: [R`$18\,\mathrm{Hz}$`, R`$32\,\mathrm{Hz}$`, R`$50\,\mathrm{Hz}$`, R`$68\,\mathrm{Hz}$`, R`$82\,\mathrm{Hz}$`],
      correctIndices: [0, 1, 3, 4],
      optionNotes: [
        "", "", R`$50\,\mathrm{Hz}$ הוא כפולה של $f_s$ ומתקפל ל-$0\,\mathrm{Hz}$, לא ל-$18\,\mathrm{Hz}$!`, "", ""
      ],
      hint: R`בדקו את הנוסחה $f_{\mathrm{possible}} = |50m \pm 18|$.`,
      solutionSteps: [
        R`$m=0 \Rightarrow 18$; $m=1 \Rightarrow 50-18=32,\; 50+18=68$; $m=2 \Rightarrow 100-18=82\,\mathrm{Hz}$. כולם מלבד $50\,\mathrm{Hz}$!`
      ]
    },
    {
      id: "samp-06", module: "sampling", skill: "samp-aa", arch: "T6", difficulty: 3, type: "numeric",
      prompt: R`<strong>שאלת הכנה Q7:</strong> פסי האות הם $80\text{--}120\,\mathrm{Hz}$ ו-$260\text{--}330\,\mathrm{Hz}$. פס רעש הוא $400\text{--}600\,\mathrm{Hz}$, וקצב הדגימה $f_s = 500\,\mathrm{Hz}$. מהו רוחב פס החפיפה (בהרץ) בין הרעש המקופל לאות הרצוי?`,
      correctAnswer: 20, tolerance: 0.5, unit: "Hz",
      mistakes: [
        { value: 0, msg: R`פיצלתם את $[400,600]$ בנקודת הקיפול $500$? $[400,500]\to [0,100]$ ו-$[500,600]\to [0,100]$, שחופף ל-$[80,120]$ ב-$[80,100]$!` }
      ],
      hint: R`פצלו את $[400,600]$ ב-$500\,\mathrm{Hz}$ וקפלו כל תת-קטע אל $[0,250]$.`,
      solutionSteps: [
        R`פס הרעש מתקפל כולו ל-$[0,100]\,\mathrm{Hz}$.`,
        R`חיתוך עם $[80,120]\,\mathrm{Hz}$ נותן $[80,100]\,\mathrm{Hz} \implies$ רוחב $20\,\mathrm{Hz}$ (פס האות השני מתקפל ל-$[170,240]$ ללא חפיפה).`
      ]
    },
    {
      id: "samp-07", module: "sampling", skill: "samp-aa", arch: "T6", difficulty: 3, type: "multi",
      prompt: R`<strong>תכן Anti-Aliasing (הרצאה 5):</strong> מסנן עם $f_c = 100\,\mathrm{Hz}$ וקצב הנחתה $B = 60\,\mathrm{dB/octave}$ מחובר לדוגם עם תחום דינמי $A = 90\,\mathrm{dB}$.`,
      parts: [
        { prompt: R`(א) מהו תדר החסימה $f_{\mathrm{stop}}$? (דיוק 1 Hz)`, unit: "Hz", correctAnswer: 100 * Math.pow(2, 1.5), tolerance: 1.5,
          mistakes: [{ value: 200, msg: R`$A/B = 90/60 = 1.5$, לכן $f_{\mathrm{stop}} = 100\cdot 2^{1.5} \approx 282.8\,\mathrm{Hz}$!` }],
          hint: R`$f_{\mathrm{stop}} = f_c\cdot 2^{A/B}$.` },
        { prompt: R`(ב) מהו קצב הדגימה המינימלי למניעת התחזות עד $f_c$ ($f_{\mathrm{stop}} + f_c$)? (דיוק 1 Hz)`, unit: "Hz", correctAnswer: 100 * (1 + Math.pow(2, 1.5)), tolerance: 1.5,
          mistakes: [{ value: 200 * Math.pow(2, 1.5), msg: R`זהו הקריטריון הקונסרבטיבי $2f_{\mathrm{stop}} \approx 565.7\,\mathrm{Hz}$! כאן ביקשו ללא התחזות עד $f_c$: $f_{\mathrm{stop}} + f_c$.` }],
          hint: R`$f_s > f_{\mathrm{stop}} + f_c$.` }
      ],
      hint: R`חשבו $2^{90/60} = 2^{1.5} = 2\sqrt{2} \approx 2.828$.`,
      solutionSteps: [
        R`$f_{\mathrm{stop}} = 100\cdot 2^{1.5} \approx 282.8\,\mathrm{Hz}$.`,
        R`ללא התחזות עד $f_c$: $f_s > 282.8 + 100 = 382.8\,\mathrm{Hz}$ (קונסרבטיבי: $565.7\,\mathrm{Hz}$).`
      ]
    },

    /* ===================== MODULE 5: DFT & ZERO-PADDING (T7–T8) ===================== */
    {
      id: "dft-01", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 1, type: "numeric",
      prompt: R`<strong>תרגול 3:</strong> נמדדו $N=100$ דגימות בקצב $f_s = 100\,\mathrm{Hz}$. מופיע פיק בבין $k = 15$. באיזה בין $k_{\mathrm{mirror}}$ מופיע בן הזוג הסימטרי שלו?`,
      correctAnswer: 85, tolerance: 0.1, unit: "",
      mistakes: [
        { value: 35, msg: R`המלכודת הקלאסית מתרגול 3! ציר המראה הוא $k_{\mathrm{N}}=50$. המרחק של $15$ שמאלה הוא $35$, ולכן ההשתקפות ימינה היא $50+35 = 85 = N-k$ (ולא $35$!).` }
      ],
      hint: R`$k_{\mathrm{mirror}} = N - k$.`,
      solutionSteps: [
        R`$k_{\mathrm{mirror}} = 100 - 15 = 85$ (תואם לתדר השלילי $-15\,\mathrm{Hz}$ המוסט ב-$100\,\mathrm{Hz}$).`
      ]
    },
    {
      id: "dft-02", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 1, type: "mcq",
      prompt: R`שאלת חזרה (הרצאה 6 שקף 30): דוגמים $N=100$ נקודות בחלון שמכיל בדיוק $5$ מחזורים של אות סינוס. באילו בינים $k$ יופיעו פיקים ב-DFT?`,
      options: [R`$k = 5$ ו-$k = 45$`, R`$k = 10$ ו-$k = 90$`, R`$k = 5$ ו-$k = 95$`, R`$k = 10$ ו-$k = 40$`],
      correctIndex: 2,
      optionNotes: [
        R`$45 = 50-5$ — שוכח לקפוץ לצד ימין של המראה ($N-k = 95$)!`,
        R`בחלון יש $5$ מחזורים, לא $10$.`,
        "",
        R`לא נכון — הפיק ב-$k=5$ והמראה ב-$100-5=95$.`
      ],
      hint: R`מספר המחזורים השלם בחלון הוא בדיוק אינדקס הבין $k$!`,
      solutionSteps: [
        R`$5$ מחזורים בחלון $\implies k=5$, ובן הזוג הסימטרי $k_{\mathrm{mirror}} = 100-5 = 95$.`
      ]
    },
    {
      id: "dft-03", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "multi",
      prompt: R`<strong>תרגול 3 (ריפוד באפסים מול הקלטה ארוכה):</strong> אותו אות ($15\,\mathrm{Hz}$, $f_s = 100\,\mathrm{Hz}$, במקור $N=100, T=1\,\mathrm{s}$).`,
      parts: [
        { prompt: R`(א) מרפדים באפסים מ-$100$ ל-$L=400$ דגימות. באיזה בין $k$ (החיובי) יושב כעת הפיק?`, unit: "", correctAnswer: 60, tolerance: 0.1,
          mistakes: [{ value: 15, msg: R`$\Delta f_{\mathrm{pad}} = 100/400 = 0.25\,\mathrm{Hz}$, ולכן $k = 15 / 0.25 = 60$!` }],
          hint: R`חשבו $\Delta f_{\mathrm{pad}} = f_s/L$ ואז $k = f/\Delta f_{\mathrm{pad}}$.` },
        { prompt: R`(ב) במקום ריפוד, מקליטים משך $T=2\,\mathrm{s}$ באותו $f_s=100\,\mathrm{Hz}$ ($N=200$). באיזה בין $k$ יושב הפיק?`, unit: "", correctAnswer: 30, tolerance: 0.1,
          mistakes: [{ value: 15, msg: R`$\Delta f = 1/2 = 0.5\,\mathrm{Hz}$, ולכן $k = f\cdot T = 15\cdot 2 = 30$!` }],
          hint: R`$k = f\cdot T$.` },
        { prompt: R`(ג) בהקלטה הארוכה ($T=2\,\mathrm{s}, f_s=100\,\mathrm{Hz}$), מהו תדר נייקוויסט $f_{\mathrm{N}}$ החדש?`, unit: "Hz", correctAnswer: 50, tolerance: 0.1,
          mistakes: [{ value: 100, msg: R`תדר נייקוויסט תלוי <strong>רק ב-$f_s$</strong>! הוא נשאר $50\,\mathrm{Hz}$ ולכן הקלטה ארוכה לא פותרת התחזות!` }],
          hint: R`האם $f_s$ השתנה?` }
      ],
      hint: R`זכרו את מטריצת 3×5: ריפוד משנה רק את הרשת; $T$ משנה רזולוציה; רק $f_s$ משנה את נייקוויסט!`,
      solutionSteps: [
        R`ריפוד ל-$400$: $\Delta f_{\mathrm{pad}}=0.25\,\mathrm{Hz} \implies k=60$ (מראה $340$).`,
        R`הקלטה $T=2\,\mathrm{s}$: $\Delta f=0.5\,\mathrm{Hz} \implies k=30$ (מראה $170$), ו-$f_{\mathrm{N}}$ נשאר $50\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "dft-04", module: "dft", skill: "dft-pad", arch: "T8", difficulty: 2, type: "mcq",
      prompt: R`שאלת חזרה (הרצאה 6 שקף 8): איזה משפט <strong>אינו נכון</strong> לגבי ה-DFT?`,
      options: [
        R`ה-DFT הוא מחזורי בתדר בגלל הדגימה בזמן`,
        R`ה-DFT כולל אותו מספר נקודות כמו מספר הדגימות בזמן`,
        R`ה-DFT הוא בדיד בתדר בגלל שהאות המקורי בזמן הוא בדיד`,
        R`מרווח הדגימה בתדר של ה-DFT (ללא ריפוד) נקבע מהרזולוציה בתדר ($1/T$)`
      ],
      correctIndex: 2,
      optionNotes: [
        R`נכון! דגימה בזמן $\iff$ מחזוריות בתדר.`,
        R`נכון! $N$ דגימות בזמן $\to N$ בינים בתדר.`,
        "",
        R`נכון! $\Delta f = 1/T$.`
      ],
      hint: R`זכרו את עיקרון הזהב ה-4: דואליות בדידות $\iff$ מחזוריות.`,
      solutionSteps: [
        R`משפט ג' שגוי: ה-DFT הוא <strong>בדיד בתדר</strong> בגלל אורך המקטע הסופי (מחזוריות מרומזת בזמן), בעוד בדידות בזמן גוררת <strong>מחזוריות בתדר</strong>!`
      ]
    },
    {
      id: "dft-05", module: "dft", skill: "dft-pad", arch: "T8", difficulty: 2, type: "mcq",
      prompt: R`שאלת חזרה (הרצאה 6 שקף 24): מה מאפשר ריפוד באפסים (\en{Zero-Padding})?`,
      options: [
        R`להתמודד עם התחזויות (Aliasing)`,
        R`להגדיל את כושר ההבחנה (הרזולוציה) בתדר`,
        R`לקבל התמרה חלקה יותר בתדר (אינטרפולציה של רשת הבינים)`,
        R`להגדיל את תחום התדרים (נייקוויסט) של ההתמרה`
      ],
      correctIndex: 2,
      optionNotes: [
        R`לא! התחזות נפתרת רק ע"י הגדלת $f_s$ או מסנן Anti-Aliasing לפני הדגימה.`,
        R`לא! כושר ההבחנה תלוי רק באורך ההקלטה האמיתי $T$.`,
        "",
        R`לא! תחום התדרים נקבע רק מ-$f_s$.`
      ],
      hint: R`הוספת אפסים בסוף ההקלטה אינה מוסיפה שום מידע חדש על האות.`,
      solutionSteps: [
        R`ריפוד באפסים רק צופף את רשת התדרים ומציג התמרה <strong>חלקה יותר</strong> (אינטרפולציה).`
      ]
    },
    {
      id: "dft-06", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`<strong>תרגול 3 סעיף 1.5.3:</strong> דוגמים את האות $x(t) = \sin(2\pi\cdot 85t)$ בקצב $f_s = 170\,\mathrm{Hz}$ בדיוק ($f_s = 2f$). מה מתקבל בדגימות וב-DFT?`,
      options: [
        R`כל הדגימות שוות ל-$0$, וה-DFT כולו אפס זהותית ($X[k]\equiv 0$)`,
        R`מתקבל פיק יחיד בגובה $1$ ב-$k=85$`,
        R`מתקבלים שני פיקים בגובה $0.5$ ב-$k=15$ ו-$k=85$`,
        R`מתקבל אות קבוע $x[n]=1$ ולכן פיק ב-$k=0$`
      ],
      correctIndex: 0,
      optionNotes: [
        "",
        R`זה קורה עבור <strong>קוסינוס</strong> $\cos(2\pi\cdot 85t)$, לא עבור סינוס!`,
        R`זה קורה ב-$f_s=100\,\mathrm{Hz}$, לא ב-$170\,\mathrm{Hz}$.`,
        R`ב-$t_n=n/170$ מקבלים $\sin(\pi n)=0$, לא $1$!`
      ],
      hint: R`הציבו $t_n = n/170$ בתוך $\sin(2\pi\cdot 85 t_n)$.`,
      solutionSteps: [
        R`$x[n] = \sin(2\pi\cdot 85 \cdot n/170) = \sin(\pi n) = 0$ לכל $n \implies X[k]\equiv 0$. זו ההוכחה למה חייב אי-שוויון <strong>חזק</strong> $f_s > 2f_{\max}$!`
      ]
    },
    {
      id: "dft-07", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`שאלת חזרה (הרצאה 6 שקף 12): מכפילים פי 2 את מספר הדגימות $N$ בתוך <strong>מקטע באורך קבוע $T$</strong> (כלומר $f_s \to 2f_s$). איזה משפט <strong>אינו</strong> נכון?`,
      options: [
        R`מספר הנקודות ביציאה מה-DFT גדל פי 2`,
        R`המרווח בין הדגימות בתדר ($\Delta f$) קטן פי 2`,
        R`התדר המקסימלי שלא יגרום להתחזויות ($f_{\mathrm{N}}$) גדל פי 2`,
        R`התדר המקסימלי שבו ה-DFT מחושב ($f_s$) גדל פי 2`
      ],
      correctIndex: 1,
      optionNotes: [
        R`נכון — $N \to 2N$.`,
        "",
        R`נכון — $f_{\mathrm{N}} = f_s/2$ גדל פי 2!`,
        R`נכון — תחום ה-DFT הוא $[0, f_s)$ שגדל פי 2.`
      ],
      hint: R`בדקו את הנוסחה $\Delta f = 1/T$: האם $T$ השתנה?`,
      solutionSteps: [
        R`כיוון ש-$T$ נשאר קבוע, $\Delta f = 1/T = \frac{2f_s}{2N}$ <strong>אינו משתנה כלל</strong>! לכן משפט ב' אינו נכון.`
      ]
    },
    /* ===================== EXPANDED DFT & PRECISION EXERCISES (P0/P1) ===================== */
    {
      id: "dft-08", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "multi",
      prompt: R`<strong>חישוב DFT ידני מלא + פרסוול (הרצאה 6):</strong> נתונה סדרה של $N=4$ דגימות $x[n] = [1,\; 2,\; 3,\; 4]$ (מוסכמת הרצאה 6 הסטנדרטית $X[k]=\sum_{n=0}^{3} x[n]e^{-j\frac{2\pi}{4}kn}$).`,
      parts: [
        { prompt: R`(א) מהו ערך $X[0]$ (רכיב DC)?`, unit: "", correctAnswer: 10, tolerance: 0.01,
          mistakes: [{ value: 2.5, msg: R`$2.5$ הוא הממוצע במוסכמה המנורמלת $1/N$! כאן ביקשו מוסכמה סטנדרטית (הרצאה 6): $X[0]=\sum x[n] = 1+2+3+4 = 10$.` }],
          hint: R`$X[0] = \sum_{n=0}^{3} x[n]$.` },
        { prompt: R`(ב) מהו ערך $X[2]$ (תדר נייקוויסט)?`, unit: "", correctAnswer: -2, tolerance: 0.01,
          mistakes: [{ value: 2, msg: R`$X[2] = 1 - 2 + 3 - 4 = -2$ (שימו לב לסימן!).` }],
          hint: R`עבור $k=2$: $e^{-j\pi n} = (-1)^n \implies X[2] = x[0]-x[1]+x[2]-x[3]$.` },
        { prompt: R`(ג) מהי האנרגיה הכוללת לפי שוויון פרסוול $E = \sum|x[n]|^2 = \frac{1}{N}\sum|X[k]|^2$?`, unit: "", correctAnswer: 30, tolerance: 0.01,
          mistakes: [{ value: 120, msg: R`$120 = \sum|X[k]|^2$ — אל תשכחו לחלק ב-$N=4$ במוסכמה הסטנדרטית!` }],
          hint: R`$1^2 + 2^2 + 3^2 + 4^2 = 30$.` }
      ],
      hint: R`השתמשו בשורשי היחידה $e^{-j\frac{\pi}{2}kn} = (-j)^{kn}$: $1, -j, -1, +j$.`,
      solutionSteps: [
        R`$X[0]=1+2+3+4=10$.`,
        R`$X[1]=1+2(-j)+3(-1)+4(j)=-2+2j$, \; $X[2]=1-2+3-4=-2$, \; $X[3]=X^*[1]=-2-2j$.`,
        R`פרסוול: $E = 1+4+9+16 = 30 = \frac{1}{4}(100+8+4+8)$ ✓.`
      ]
    },
    {
      id: "dft-09", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "numeric",
      prompt: R`<strong>חישוב IDFT (הרצאה 6):</strong> נתונה התמרת DFT סטנדרטית באורך $N=4$: $X[k] = [10,\; -2+2j,\; -2,\; -2-2j]$. מהו ערך הדגימה הראשונה $x[0]$?`,
      correctAnswer: 1, tolerance: 0.01, unit: "",
      mistakes: [
        { value: 4, msg: R`שכחתם לחלק ב-$N=4$ בנוסחת ה-IDFT הסטנדרטית: $x[0] = \frac{1}{4}\sum_{k=0}^{3} X[k] = \frac{4}{4} = 1$!` }
      ],
      hint: R`$x[0] = \frac{1}{N}\sum_{k=0}^{N-1} X[k]$ (החלקים המדומים מתבטלים!).`,
      solutionSteps: [
        R`סכום המקדמים: $10 + (-2+2j) + (-2) + (-2-2j) = 4$.`,
        R`חלוקה ב-$N=4$: $x[0] = \frac{4}{4} = 1$.`
      ]
    },
    {
      id: "dft-10", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "multi",
      prompt: R`<strong>תדר מחוץ לרשת (Off-grid Leakage):</strong> דוגמים $\cos(2\pi\cdot 15.3 t)$ בקצב $f_s=100\,\mathrm{Hz}$ למשך $N=100$ דגימות (ללא ריפוד, $L=100$).`,
      parts: [
        { prompt: R`(א) מהו המיקום התיאורטי $k_{\mathrm{th}} = f L / f_s$?`, unit: "", correctAnswer: 15.3, tolerance: 0.01,
          mistakes: [{ value: 15, msg: R`המיקום התיאורטי הוא $15.3$ (שבר!), ואילו הבין הממשי המקסימלי הוא $k=15$!` }],
          hint: R`$k_{\mathrm{th}} = 15.3 \cdot 100 / 100$.` },
        { prompt: R`(ב) באיזה בין שלם ממשי $k \in \{0,\dots,50\}$ מתקבל המקסימום בחצי החיובי?`, unit: "", correctAnswer: 15, tolerance: 0.01,
          mistakes: [{ value: 15.3, msg: R`אינדקס בין של DFT הוא תמיד <strong>מספר שלם</strong>! המקסימום מתקבל בבין הקרוב ביותר $k=15$ (ועם זליגה לבינים שכנים).` }],
          hint: R`הבין השלם הקרוב ביותר ל-$15.3$.` }
      ],
      hint: R`הבחינו בין מיקום התדר התיאורטי $fL/f_s$ לבין אינדקסים שלמים של בינים.`,
      solutionSteps: [
        R`$k_{\mathrm{th}} = 15.3$ אינו שלם $\implies$ מתרחשת זליגת תדרים (Spectral Leakage) והשיא בחצי החיובי מתקבל בבין השלם $k=15$.`
      ]
    },
    {
      id: "dft-11", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "numeric",
      prompt: R`<strong>אורך DFT אי-זוגי ($N=99$):</strong> דוגמים אות ממשי באורך אי-זוגי $N=99$ דגימות. מופיע פיק בבין $k=15$. באיזה בין $k_{\mathrm{mirror}}$ מופיע בן הזוג הצמוד שלו?`,
      correctAnswer: 84, tolerance: 0.01, unit: "",
      mistakes: [
        { value: 85, msg: R`הנוסחה הכללית היא $k_{\mathrm{mirror}} = (N - k)\bmod N = 99 - 15 = 84$ (לא $100-15$!).` }
      ],
      hint: R`השתמשו ב-$(N - k)\bmod N$ (גם עבור $N$ אי-זוגי!).`,
      solutionSteps: [
        R`$k_{\mathrm{mirror}} = (99 - 15)\bmod 99 = 84$. עבור $N=99$ אין בין בדיוק על נייקוויסט (הצד החיובי הוא $k=0,\dots,49$).`
      ]
    },
    {
      id: "dft-12", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "multi",
      prompt: R`<strong>נירמול גובה פיק ב-DFT:</strong> קוסינוס $x(t) = 6\cos(2\pi\cdot 10t)$ נדגם בקצב $f_s=100\,\mathrm{Hz}$ למשך $T=1\,\mathrm{s}$ ($N=100$, מספר שלם של מחזורים).`,
      parts: [
        { prompt: R`(א) מה גובה הפיק $|X[10]|$ במוסכמת <strong>הרצאה 6 הסטנדרטית</strong> ($\sum x[n]e^{-j\frac{2\pi}{N}kn}$)?`, unit: "", correctAnswer: 300, tolerance: 0.1,
          mistakes: [{ value: 3, msg: R`$3 = A/2$ הוא הגובה במוסכמה המנורמלת $1/N$ (תרגול 3)! במוסכמת הרצאה 6 הסטנדרטית הגובה הוא $N\cdot A/2 = 100\cdot 6/2 = 300$!` }],
          hint: R`בסטנדרטי: $\frac{N\cdot A}{2}$.` },
        { prompt: R`(ב) מה גובה הפיק $|C[10]|$ במוסכמת <strong>תרגול 3 המנורמלת</strong> ($\frac{1}{N}\sum$)?`, unit: "", correctAnswer: 3, tolerance: 0.01,
          mistakes: [{ value: 6, msg: R`קוסינוס מתחלק שווה בשווה לשני פיקים ($k=10$ ו-$k=90$), כל אחד בגובה $A/2 = 3$!` }],
          hint: R`במנורמל $1/N$: $\frac{A}{2}$.` }
      ],
      hint: R`הבדילו היטב בין סטנדרטי ($NA/2$) למנורמל ($A/2$).`,
      solutionSteps: [
        R`סטנדרטי (הרצאה 6): $NA/2 = 100\cdot 6/2 = 300$.`,
        R`מנורמל $1/N$ (תרגול 3): $A/2 = 6/2 = 3$.`
      ]
    },
    {
      id: "dft-13", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 3, type: "mcq",
      prompt: R`מרפדים סדרה של $N=100$ דגימות של $\cos(2\pi\cdot 15t)$ באפסים לאורך $L=400$. אם מנרמלים את ה-DFT בחלוקה ב-<strong>$L$</strong> (במקום ב-$N$), מה קורה לגובה הפיק?`,
      options: [
        R`נשאר $0.5$`,
        R`קטן פי $4$ ל-$0.125$ (כי נוספו רק אפסים לסכום, בעוד המכנה גדל פי $4$)`,
        R`גדל פי $4$ ל-$2.0$`,
        R`מתאפס לחלוטין`
      ],
      correctIndex: 1,
      optionNotes: [
        R`נשאר $0.5$ רק כשמנרמלים בחלוקה ב-<strong>$N$</strong> (שמשמרת אמפליטודה)!`,
        "",
        R`הוספת אפסים אינה מגדילה את הסכום $\sum x[n]e^{-j\dots}$!`,
        R`הסכום אינו מתאפס.`
      ],
      hint: R`האפסים שהוספנו אינם מוסיפים דבר לסכום $\sum_{n=0}^{N-1} x[n]e^{-j\dots}$ — רק המכנה $L$ גדל פי $4$!`,
      solutionSteps: [
        R`ב-DFT סטנדרטי הסכום שווה $N/2 = 50$ גם אחרי ריפוד. לכן בחלוקה ב-$N=100$ מקבלים $0.5$, ואילו בחלוקה ב-$L=400$ מקבלים $50/400 = 0.125$!`
      ]
    },
    {
      id: "dft-14", module: "dft", skill: "dft-bins", arch: "T8", difficulty: 2, type: "mcq",
      prompt: R`האם גודל ה-DFT $|X[k]|$ תמיד סימטרי ($|X[N-k]|=|X[k]|$) לכל סדרת דגימות $x[n]$?`,
      options: [
        R`כן, תמיד לכל סדרה`,
        R`לא — הסימטריה הצמודה מובטחת רק עבור סדרה <strong>ממשית</strong> בזמן ($x[n]\in\mathbb{R}$)`,
        R`רק כאשר $N$ הוא חזקה של $2$`,
        R`רק כאשר לא מבצעים ריפוד באפסים`
      ],
      correctIndex: 1,
      optionNotes: [
        R`עבור אות מרוכב כמו $x[n]=e^{j2\pi k_0 n/N}$ מופיע רק פיק יחיד ב-$k=k_0$ ואפס ב-$N-k_0$!`,
        "",
        R`סימטריה צמודה תלויה בממשיות האות, לא בחזקת 2.`,
        R`ריפוד של אות ממשי באפסים שומר על ממשיות האות ולכן גם על הסימטריה.`
      ],
      hint: R`חשבו על האות המרוכב $x[n] = e^{+j\frac{2\pi}{N}k_0 n}$: כמה פיקים יש ל-DFT שלו?`,
      solutionSteps: [
        R`רק לאות ממשי $x[n]\in\mathbb{R}$ מתקיים $X[N-k] = X^*[k] \implies |X[N-k]| = |X[k]|$.`
      ]
    },
    {
      id: "samp-08", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 3, type: "numeric",
      prompt: R`<strong>התנגשות עם היפוך סימן (מועד ב' Q3 ב-$f_s=3200\,\mathrm{Hz}$):</strong> האות $x(t) = 0.25\sin(2\pi\cdot 400t) + 0.50\sin(2\pi\cdot 1200t) + 0.25\sin(2\pi\cdot 2000t)$ נדגם ב-$f_s=3200\,\mathrm{Hz}$. מהי האמפליטודה הכוללת המתקבלת בתדר $1200\,\mathrm{Hz}$ לאחר הדגימה?`,
      correctAnswer: 0.25, tolerance: 0.005, unit: "",
      mistakes: [
        { value: 0.75, msg: R`שכחתם את היפוך הסימן של הסינוס בקיפול! ב-$f_s=3200$, $\sin(2\pi\cdot 2000t_n) = \sin(2\pi(3200-1200)t_n) = \mathbf{-\sin(2\pi\cdot 1200t_n)}$, לכן $+0.50 - 0.25 = \mathbf{0.25}$ (ולא $0.75$!).` }
      ],
      hint: R`בדקו מהו הסימן של $\sin(2\pi\cdot 2000\cdot n/3200) = \sin(2\pi n - 2\pi\cdot 1200 n/3200)$.`,
      solutionSteps: [
        R`$+0.25\sin(2\pi\cdot 2000 t_n) = -0.25\sin(2\pi\cdot 1200 t_n)$ (היפוך סימן כי סינוס פונקציה אי-זוגית!).`,
        R`חיבור אלגברי עם הרכיב הקיים: $(+0.50 - 0.25)\sin(2\pi\cdot 1200 t_n) = \mathbf{+0.25}\sin(2\pi\cdot 1200 t_n)$.`
      ]
    },
    {
      id: "sig-07", module: "signals", skill: "sig-gcd", arch: "T1", difficulty: 2, type: "numeric",
      prompt: R`<strong>GCD רציונלי מדויק:</strong> מהו זמן המחזור הבסיסי $T_0$ (בשניות) של סכום שני אותות בתדרים $f_1 = \frac{1}{3}\,\mathrm{Hz}$ ו-$f_2 = \frac{1}{2}\,\mathrm{Hz}$?`,
      correctAnswer: 6, tolerance: 0.01, unit: "s",
      mistakes: [
        { value: 1 / 6, msg: R`$\frac{1}{6}\,\mathrm{Hz}$ הוא <strong>תדר הבסיס $f_0$</strong> — השאלה ביקשה זמן מחזור $T_0 = 1/f_0 = 6\,\mathrm{s}$!` }
      ],
      hint: R`מכנה משותף $D=6$: $\frac{2}{6}$ ו-$\frac{3}{6}$.`,
      solutionSteps: [
        R`$f_1=\frac{2}{6},\; f_2=\frac{3}{6} \implies f_0 = \frac{\mathrm{GCD}(2,3)}{6} = \frac{1}{6}\,\mathrm{Hz} \implies T_0 = 6\,\mathrm{s}$.`
      ]
    },
    {
      id: "ft-08", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`מה ההבדל בין $x(0)$ לבין $X(0)$ עבור האות $x(t) = 3e^{-2t}u(t)$?`,
      options: [
        R`הם תמיד שווים ($3$)`,
        R`$x(0)$ הוא ערך האות בזמן $t=0$ (כאן $3$), בעוד $X(0) = \int_{-\infty}^{\infty} x(t)\,dt = 1.5$ (השטח הכולל / רכיב DC)`,
        R`$X(0)$ הוא תמיד $0$ לכל אות דועך`,
        R`$x(0)$ הוא השטח ו-$X(0)$ הוא הגובה בראשית`
      ],
      correctIndex: 1,
      optionNotes: [
        R`לא! כאן $x(0^+)=3$ ואילו $X(0)=\frac{3}{2}=1.5$.`,
        "",
        R`לא — $X(0) = \int_0^\infty 3e^{-2t}dt = 1.5 \ne 0$.`,
        R`הפוך! $X(0)$ הוא השטח הכולל בזמן.`
      ],
      hint: R`הציבו $f=0$ בנוסחת התמרת פורייה $X(f) = \int_{-\infty}^{\infty} x(t)e^{-j2\pi ft}\,dt$.`,
      solutionSteps: [
        R`$X(0) = \int_{-\infty}^{\infty} x(t)\,dt = \frac{3}{2} = 1.5$, בעוד $x(0^+)=3$.`
      ]
    },
    /* ===================== 6 NEW GRAPH INTERPRETATION & SKETCHING QUESTIONS ===================== */
    {
      id: "graph-01", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "numeric",
      prompt: R`<strong>קריאת גרף DFT (תרגול 3):</strong> בגרף שלפניכם מוצג DFT מנורמל ($1/N$) של קוסינוס $A\cos(2\pi f_0 t)$ שנדגם ב-$f_s=100\,\mathrm{Hz}$ למשך $N=100$ דגימות. לפי גובה הפיקים ב-$k=15, 85$ בגרף, מהי האמפליטודה $A$ של הקוסינוס המקורי?`,
      figure: { type: "dft-static", f: 15, fs: 100, N: 100, L: 100, A: 4, wave: "cos", normMode: "norm-N", title: "DFT מנורמל (1/N) של קוסינוס — קראו את גובה הפיקים!", height: 195 },
      correctAnswer: 4, tolerance: 0.05, unit: "",
      mistakes: [
        { value: 2, msg: R`גובה כל פיק בודד הוא $A/2 = 2$, ולכן האמפליטודה של הקוסינוס היא $A = 2\times 2 = \mathbf{4}$!` }
      ],
      hint: R`ב-DFT מנורמל $1/N$, קוסינוס $A\cos$ מתחלק לשני פיקים שווים בגובה $A/2$.`,
      solutionSteps: [
        R`מהגרף קוראים $|C[15]| = |C[85]| = 2$.`,
        R`מכיוון ש-$A/2 = 2 \implies A = \mathbf{4}$.`
      ]
    },
    {
      id: "graph-02", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`<strong>זיהוי זליגה מגרף DFT:</strong> הסתכלו בגרף ה-DFT הממשי שלמטה ($f_s=100\,\mathrm{Hz},\; N=100$). מדוע מופיעים "זנבות" סביב $k=15$ ו-$k=85$ במקום שני עמודים נקיים בלבד?`,
      figure: { type: "dft-static", f: 15.3, fs: 100, N: 100, L: 100, A: 1, wave: "cos", normMode: "norm-N", title: "גרף DFT עם זליגה ספקטרלית — זהו את הסיבה!", height: 195 },
      options: [
        R`כי תדר האות גבוה מתדר נייקוויסט ($f > f_s/2$)`,
        R`כי התדר אינו כפולה שלמה של $\Delta f = 1/T$ (מספר לא שלם של מחזורים בחלון ההקלטה $\implies$ זליגה ספקטרלית)`,
        R`כי שכחו לבצע ריפוד באפסים (Zero-Padding)`,
        R`כי האות מרוכב ולא ממשי`
      ],
      correctIndex: 1,
      optionNotes: [
        R`הפיק סביב $k=15$ הוא מתחת לנייקוויסט ($k=50$).`,
        "",
        R`ריפוד באפסים אינו מעלים זליגה ספקטרלית!`,
        R`הספקטרום סימטרי ($k=15$ ו-$k=85$), כלומר האות ממשי.`
      ],
      hint: R`בדקו האם התדר נופל על רשת הבינים $k\cdot f_s/N$ או בין שני בינים.`,
      solutionSteps: [
        R`כאן $f = 15.3\,\mathrm{Hz}$ נותן $k_{\mathrm{th}}=15.3$ (לא שלם!), ולכן נוצרת זליגה ספקטרלית לבינים שכנים.`
      ]
    },
    {
      id: "graph-03", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 3, type: "mcq",
      prompt: R`<strong>קריאת גרף קיפול עם סימן (Prep Q5):</strong> נתון האות $x(t)=\sin(300\pi t)+0.6\sin(800\pi t)+0.4\sin(1400\pi t)$ שנדגם ב-$f_s=400\,\mathrm{Hz}$. מה מראה גרף הספקטרום הדגום לגבי הרכיב $0.6\sin(800\pi t)$ ($400\,\mathrm{Hz}$)?`,
      figure: { type: "aliasing-signed", samplingRates: [400], ylabel: "מקדם סינוס מכוון (±)", components: [{ amp: 1.0, wave: "sin", f: 150, phaseDeg: 0 }, { amp: 0.6, wave: "sin", f: 400, phaseDeg: 0 }, { amp: 0.4, wave: "sin", f: 700, phaseDeg: 0 }] },
      options: [
        R`הוא מופיע כ-DC בגובה $+0.6$`,
        R`הוא נעלם לחלוטין (אמפליטודה $0$) כי $0.6\sin(2\pi n)=0$ לכל $n$ שלם!`,
        R`הוא מתנגש עם הרכיב של $150\,\mathrm{Hz}$`,
        R`הוא מתקפל ל-$200\,\mathrm{Hz}$ בסימן הפוך`
      ],
      correctIndex: 1,
      optionNotes: [
        R`זה היה קורה רק לקוסינוס ($\cos(2\pi n)=1$), לא לסינוס!`,
        "",
        R`אין התנגשות ב-$150\,\mathrm{Hz}$.`,
        R`$400 \bmod 400 = 0\,\mathrm{Hz}$, לא $200\,\mathrm{Hz}$.`
      ],
      hint: R`הציבו $t_n = n/400$ ב-$0.6\sin(800\pi t_n) = 0.6\sin(2\pi n)$.`,
      solutionSteps: [
        R`עבור סינוס ב-$f=f_s$: $0.6\sin(2\pi n) \equiv 0$, והרכיב נעלם לחלוטין!`
      ]
    },
    {
      id: "graph-04", module: "ft", skill: "ft-window", arch: "T4", difficulty: 2, type: "mcq",
      prompt: R`<strong>שרטוט וזיהוי צורת קונבולוציה (Prep Q3):</strong> עבור $x(t)=u(t)-u(t-1)$ ו-$h(t)=e^{-2t}u(t)$, באיזו נקודת זמן $t$ מתקבל המקסימום של $y(t)=(x*h)(t)$, והאם $y(t)$ רציפה?`,
      figure: { type: "convolution", a: 2, B: 1, defaultT: 1.0 },
      options: [
        R`שיא ב-$t=0$ עם קפיצה חדה (אי-רציפות)`,
        R`שיא ב-$t=1\,\mathrm{s}$ (גובה $\frac{1-e^{-2}}{2}\approx 0.432$), והפונקציה רציפה בכל $\mathbb{R}$`,
        R`שיא ב-$t=2\,\mathrm{s}$ ודעיכה לינארית`,
        R`המוצא קבוע לכל $t\ge 1$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`ב-$t=0$ מתקבל $y(0)=0$!`,
        "",
        R`אחרי $t=1$ המוצא דועך אקספוננציאלית $e^{-2(t-1)}$, לא לינארית.`,
        R`החפיפה נשארת באורך 1 אך הערך האקספוננציאלי דועך ל-0.`
      ],
      hint: R`הסתכלו בגרף המוצא $y(t)$: היכן מסתיימת העלייה ומתחילה הדעיכה?`,
      solutionSteps: [
        R`ב-$0\le t\le 1$ המוצא עולה ל-$y(1)=\frac{1-e^{-2}}{2}\approx 0.432$, ומ-$t\ge 1$ דועך אקספוננציאלית. קונבולוציה של פונקציות חסומות תמיד רציפה.`
      ]
    },
    {
      id: "graph-05", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`<strong>זיהוי סימטריה מספקטרום הרמוניות:</strong> הסתכלו בגרף הספקטרום של אות שן המסור (Prep Q2). מדוע מופיעות גם הרמוניות זוגיות ($b_2, b_4, b_6 \ne 0$) למרות שהאות אי-זוגי ($a_n=0$)?`,
      figure: { type: "fourier-series", kind: "ramp-odd", T: 2, A: 3, ymax: 4.0, defaultHarmonics: 4, spectrumMode: "bn", waveTitle: "שן מסור x(t)=3t", specTitle: "ספקטרום bₙ — גם זוגיים קיימים!" },
      options: [
        R`כי כל אות אי-זוגי מכיל תמיד רק הרמוניות זוגיות`,
        R`כי האות אי-זוגי ($a_n=0$), אך <strong>אין</strong> לו אנטי-סימטריית חצי-מחזור $x(t+T/2)=-x(t)$!`,
        R`כי טעינו ב-DC ($a_0 \ne 0$)`,
        R`כי חריגת גיבס יוצרת הרמוניות זוגיות`
      ],
      correctIndex: 1,
      optionNotes: [
        R`לא נכון — בגל מרובע אי-זוגי כל ההרמוניות הזוגיות הן $0$.`,
        "",
        R`הממוצע כאן הוא $0$ ($a_0=0$).`,
        R`גיבס היא תופעת התכנסות של הטור, לא יצירת הרמוניות חדשות.`
      ],
      hint: R`בדקו אם $x(t+1) = -x(t)$ עבור $x(t)=3t$ על $(-1,1)$.`,
      solutionSteps: [
        R`אי-זוגיות מאפסת את $a_n$, אך רק אנטי-סימטריית חצי-מחזור $x(t+T/2)=-x(t)$ מאפסת הרמוניות זוגיות.`
      ]
    },
    {
      id: "graph-06", module: "sampling", skill: "samp-fold", arch: "T6", difficulty: 2, type: "numeric",
      prompt: R`<strong>קריאת דיאגרמת חפיפת פסי תדר (Prep Q7):</strong> לפי דיאגרמת תפוסת הפסים שלמטה ($f_s=500\,\mathrm{Hz}$), מהו רוחב תחום החפיפה (בהרץ) בין פסי האות לבין פס הרעש המקופל?`,
      figure: { type: "band-folding", fs: 500, signalBands: [[80, 120], [260, 330]], noiseBands: [[400, 600]] },
      correctAnswer: 20, tolerance: 0.1, unit: "Hz",
      mistakes: [
        { value: 100, msg: R`$[0,100]\,\mathrm{Hz}$ הוא פס הרעש המקופל כולו — החפיפה עם פס האות $[80,120]$ היא רק $[80,100]$, כלומר $20\,\mathrm{Hz}$!` },
        { value: 40, msg: R`$40\,\mathrm{Hz}$ הוא רוחב פס האות $[80,120]$ כולו — רק $[80,100]$ חופף לרעש!` }
      ],
      hint: R`קראו את רוחב האזור האדום המקווקו בגרף השני: $[80, 100]\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`החפיפה בגרף השני היא $[80, 120] \cap [0, 100] = [80, 100]\,\mathrm{Hz} \implies$ רוחב $20\,\mathrm{Hz}$.`
      ]
    },
    /* ===================== 10 MOED B (2026) PREDICTED VISUAL MCQ QUESTIONS ===================== */
    {
      id: "moedb26-01", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מקבילה למועד א' 2026 ש' 1):</strong> הגרף הוא $|c_k|$ של אות שמחזורו $T = 2\,\mathrm{s}$. יש קווים רק ב-$k=0$ בגובה $2$, וב-$k=\pm 4$ בגובה $1.5$ כל אחד. איזו טענה נכונה?`,
      figure: { type: "fs-magnitude-stem", T: 2, kmax: 5, stems: [{ k: -4, mag: 1.5 }, { k: 0, mag: 2 }, { k: 4, mag: 1.5 }], title: "|c_k| עבור T = 2 s (k = 0, ±4)", interactive: false },
      options: [
        R`האות הוא בהכרח $4 + 3\cos(8\pi t)$`,
        R`קבוע ה-DC הוא $2$, האמפליטודה של הרכיב המחזורי היא $3$, תדרו $2\,\mathrm{Hz}$, והפאזה אינה ידועה`,
        R`קבוע ה-DC הוא $2$, האמפליטודה היא $1.5$, והתדר הוא $4\,\mathrm{Hz}$`,
        R`האות הוא בהכרח $2 + 3\cos(4\pi t)$ כי לסינוס אין קווים ב-$\pm 4$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`קו DC ב-$k=0$ אינו מוכפל ב-2 ($c_0=2$, לא $4$), והתדר הוא $4/2=2\,\mathrm{Hz}$ ($4\pi t$, לא $8\pi t$)!`,
        "",
        R`ב-$k\ne 0$ האמפליטודה היא $2|c_k|=3$, והתדר הוא $k/T = 4/2 = 2\,\mathrm{Hz}$ (לא $4\,\mathrm{Hz}$)!`,
        R`ספקטרום גודל $|c_k|$ מאבד פאזה — גם $2 + 3\sin(4\pi t)$ נותן בדיוק את אותו גרף!`
      ],
      hint: R`בדקו $f_0 = 1/T = 0.5\,\mathrm{Hz}$, $f = k f_0$, $A = 2|c_{\pm k}|$, וזכרו ש-$c_0$ אינו מוכפל ב-2.`,
      solutionSteps: [
        R`$f_0 = 1/2 = 0.5\,\mathrm{Hz} \implies f = 4\cdot 0.5 = 2\,\mathrm{Hz}$.`,
        R`DC: $c_0=2$ (קו יחיד ב-$k=0$); אמפליטודה: $A = 2\cdot 1.5 = 3$; פאזה לא נראית ב-$|c_k|$.`
      ]
    },
    {
      id: "moedb26-02", module: "fs", skill: "fs-calc", arch: "T2", difficulty: 2, type: "numeric",
      prompt: R`<strong>תחזית מועד ב' (טוויסט פרסוול על ש' 1 — SP_Class2 שקף 30):</strong> בגרף $|c_k|$ שלמעלה ($k=0$ בגובה $2$, ו-$k=\pm 4$ בגובה $1.5$ כל אחד), מהו ההספק הממוצע $P$ של האות לפי שוויון פרסוול $P = \sum_{k=-\infty}^{\infty}|c_k|^2$?`,
      figure: { type: "fs-magnitude-stem", T: 2, kmax: 5, stems: [{ k: -4, mag: 1.5 }, { k: 0, mag: 2 }, { k: 4, mag: 1.5 }], title: "חשבו הספק ממוצע P = Σ|c_k|² מהגרף", interactive: false },
      correctAnswer: 8.5, tolerance: 0.05, unit: "",
      mistakes: [
        { value: 6.25, msg: R`סכמתם רק קו אחד ($2^2 + 1.5^2 = 6.25$) — אל תשכחו לסכום גם $k=-4$ וגם $k=+4$: $4 + 2.25 + 2.25 = \mathbf{8.5}$!` },
        { value: 13, msg: R`ב-DC לא מחלקים ב-2, אבל ב-AC ההספק הוא $A^2/2 = 3^2/2 = 4.5$, לכן $4 + 4.5 = \mathbf{8.5}$ (ולא $4 + 9 = 13$!).` }
      ],
      hint: R`סכמו את ריבועי כל 3 העמודים בגרף: $|c_{-4}|^2 + |c_0|^2 + |c_{+4}|^2$.`,
      solutionSteps: [
        R`$P = |c_{-4}|^2 + |c_0|^2 + |c_{+4}|^2 = 1.5^2 + 2^2 + 1.5^2 = 2.25 + 4 + 2.25 = \mathbf{8.5}$.`
      ]
    },
    {
      id: "moedb26-03", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מקבילה למועד א' 2026 ש' 2):</strong> זה $X(f)$ של מלבן ממורכז: הנקודה הירוקה היא $X(0)=3$, והאפסים הראשונים ב-$f=\pm 2\,\mathrm{Hz}$. איזו טענה נכונה?`,
      figure: { type: "rect-sinc-ft", B: 0.5, A: 6, fmax: 5, title: "X(f) של מלבן ממורכז: X(0)=3, אפסים ראשונים ±2 Hz", interactive: false },
      options: [
        R`רוחב המלבן $2\,\mathrm{s}$ וגובהו $1.5$; חציית הרוחב מזיזה את האפס הראשון ל-$1\,\mathrm{Hz}$`,
        R`רוחב המלבן $0.5\,\mathrm{s}$ וגובהו $6$; חציית הרוחב ($B\to 0.25\,\mathrm{s}$) מזיזה את האפס הראשון ל-$4\,\mathrm{Hz}$ ומקטינה את $X(0)$ ל-$1.5$`,
        R`רוחב המלבן $0.5\,\mathrm{s}$ וגובהו $3$; חציית הרוחב אינה משנה את $X(0)$`,
        R`רוחב המלבן $0.5\,\mathrm{s}$ וגובהו $6$; מלבן צר יותר בזמן נותן $\mathrm{sinc}$ צר יותר בתדר`
      ],
      correctIndex: 1,
      optionNotes: [
        R`האפס הראשון הוא ב-$1/B = 2\,\mathrm{Hz} \implies B = 0.5\,\mathrm{s}$ (לא $2\,\mathrm{s}$!).`,
        "",
        R`$X(0)=AB=3 \implies A = 3/0.5 = 6$ (לא $3$), וחציית $B$ חוצה גם את $X(0)$!`,
        R`הפוך מדואליות! מלבן צר יותר בזמן נותן $\mathrm{sinc}$ <strong>רחב</strong> יותר בתדר.`
      ],
      hint: R`חלצו $B$ מהאפס הראשון $1/B = 2$, ואז $A = X(0)/B$.`,
      solutionSteps: [
        R`$1/B = 2 \implies B = 0.5\,\mathrm{s}$, \; $X(0)=AB=3 \implies A = 6$.`,
        R`חציית הרוחב ל-$0.25\,\mathrm{s}$: $X'(0) = 6\cdot 0.25 = 1.5$, אפס ראשון $1/0.25 = 4\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "moedb26-04", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (טוויסט הזזה ושטח קבוע על ש' 2 — SP_Class3 שקף 20 + SP_Class4 שקף 3):</strong> לוקחים את המלבן הממורכז ממועד א' ($B=1\,\mathrm{s},\; A=2$) ומזיזים אותו בזמן ב-$t_0 = 3\,\mathrm{s}$ (כך שהוא מרוכז סביב $t=3$). מה קורה ל-$|X(f)|$ ול-$X(0)$?`,
      figure: { type: "rect-sinc-ft", B: 1, A: 2, fmax: 3, title: "X(f) המקורי של המלבן לפני הזזה בזמן", interactive: false },
      options: [
        R`האפסים הראשונים זזים ל-$\pm 1/3\,\mathrm{Hz}$`,
        R`$|X(f)|$, מיקום האפסים ($\pm 1\,\mathrm{Hz}$) ו-$X(0)=2$ <strong>אינם משתנים כלל</strong> — מתווספת רק פאזה לינארית $e^{-j6\pi f}$`,
        R`$X(0)$ גדל פי $3$ ל-$6$`,
        R`כל הספקטרום זז ימינה ב-$3\,\mathrm{Hz}$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`הזזה בזמן אינה משנה רוחב ולכן אינה מזיזה אפסים.`,
        "",
        R`השטח תחת המלבן לא משתנה כשמזיזים אותו בזמן!`,
        R`הזזה בתדר נובעת מכפל באקספוננט בזמן (מודולציה), לא מהזזה בזמן!`
      ],
      hint: R`תכונת ההשהיה בזמן (הרצאה 4 שקף 3): $x(t-t_0) \leftrightarrow X(f)e^{-j2\pi f t_0}$ ו-$|e^{-j2\pi f t_0}| = 1$.`,
      solutionSteps: [
        R`$X_{\text{shifted}}(f) = X(f)e^{-j6\pi f} \implies |X_{\text{shifted}}(f)| = |X(f)|$ ו-$X_{\text{shifted}}(0) = X(0)e^0 = 2$.`
      ]
    },
    {
      id: "moedb26-05", module: "ft", skill: "ft-window", arch: "T4b", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מקבילה למועד א' 2026 ש' 3):</strong> קוסינוס של $10\,\mathrm{Hz}$ בחלון מלבני של שנייה ($T=1\,\mathrm{s}$). הקו הכתום הוא קוסינוס שני שווה-אמפליטודה ב-<strong>$10.25\,\mathrm{Hz}$</strong> ($\Delta f = 0.25\,\mathrm{Hz}$). קצב הדגימה גבוה. מה מפריד ביניהם (לפי קריטריון רוחב האונה $2/T < \Delta f$)?`,
      figure: { type: "resolution-lobe", f1: 10, f2: 10.25, T: 1, win: "rect", title: "10 Hz מול 10.25 Hz (Δf = 0.25 Hz) בחלון מלבני", interactive: false },
      options: [
        R`רשומה של $4$ שניות, כי $1/T = 0.25\,\mathrm{Hz}$`,
        R`רשומה ארוכה מ-$8$ שניות ($T > 8\,\mathrm{s}$), כי רוחב האונה הראשית הוא $2/T$ ודרוש $2/T < 0.25\,\mathrm{Hz}$`,
        R`ריפוד באפסים פי $8$ של הרשומה בת השנייה`,
        R`הכפלת קצב הדגימה פי $4$ בלי לשנות את אורך הרשומה`
      ],
      correctIndex: 1,
      optionNotes: [
        R`מלכודת $1/T$! ב-$T=4\,\mathrm{s}$ רוחב האונה עדיין $2/4 = 0.5\,\mathrm{Hz} > 0.25\,\mathrm{Hz}$!`,
        "",
        R`ריפוד באפסים אינו מצר את האונה הראשית.`,
        R`הגדלת $f_s$ ב-$T$ קבוע אינה משפרת רזולוציה.`
      ],
      hint: R`דרשו $2/T < \Delta f = 0.25\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`רוחב אונה ראשית במלבני: $2/T < 0.25 \implies T > \frac{2}{0.25} = \mathbf{8\,\mathrm{s}}$.`
      ]
    },
    {
      id: "moedb26-06", module: "ft", skill: "ft-window", arch: "T4b", difficulty: 3, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (טוויסט חלון Hanning 4/T על ש' 3 — SP_Class4 שקף 25):</strong> שני קוסינוסים שווי-אמפליטודה ב-$10\,\mathrm{Hz}$ וב-$10.5\,\mathrm{Hz}$ ($\Delta f = 0.5\,\mathrm{Hz}$) נמדדים דרך <strong>חלון Hanning</strong> (רוחב אונה ראשית $4/T$). איזה אורך רשומה $T$ מפריד בין שתי האונות הראשיות?`,
      figure: { type: "resolution-lobe", f1: 10, f2: 10.5, T: 1, win: "hanning", title: "חלון Hanning (רוחב 4/T) — 10 Hz מול 10.5 Hz", interactive: false },
      options: [
        R`$T > 2$ שניות`,
        R`$T > 4$ שניות (כמו בחלון מלבני)`,
        R`$T > 8$ שניות, כי בחלון Hanning רוחב האונה הראשית הוא $4/T$ ולכן דרוש $4/T < 0.5\,\mathrm{Hz}$`,
        R`חלון Hanning אינו משנה את רוחב האונה הראשית אלא רק את קצב הדגימה`
      ],
      correctIndex: 2,
      optionNotes: [
        R`גם במלבני $2\,\mathrm{s}$ לא מספיק, וב-Hanning רוחב האונה ב-$2\,\mathrm{s}$ הוא $2\,\mathrm{Hz}$!`,
        R`ב-$T=4\,\mathrm{s}$ רוחב האונה של Hanning הוא $4/4 = 1\,\mathrm{Hz} > 0.5\,\mathrm{Hz}$ (ממוזגים!).`,
        "",
        R`חלון Hanning מרחיב את האונה הראשית פי 2 ($4/T$) תמורת הנחתת אונות צד ל-$-31.5\,\mathrm{dB}$.`
      ],
      hint: R`ב-Hanning וב-Hamming רוחב האונה הראשית הוא $4/T$ (כפול מ-$2/T$ של המלבני!).`,
      solutionSteps: [
        R`תנאי הפרדה בחלון Hanning: $\frac{4}{T} < 0.5 \implies \mathbf{T > 8\,\mathrm{s}}$.`
      ]
    },
    {
      id: "moedb26-07", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מקבילה למועד א' 2026 ש' 4 עם T=2s):</strong> $N=200$ דגימות בקצב $f_s=100\,\mathrm{Hz}$ (חלון $T=2\,\mathrm{s}$). ב-DFT המנורמל ($1/N$) מופיעים שני פיקים ב-$k=14$ וב-$k=186$ בגובה $1.5$. איזו טענה נכונה?`,
      figure: { type: "dft-static", f: 7, fs: 100, N: 200, L: 200, A: 3, wave: "cos", normMode: "norm-N", title: "DFT מנורמל (1/N): N=200, fs=100 Hz (T=2 s), k=14 & k=186", height: 195 },
      options: [
        R`התדר הוא $14\,\mathrm{Hz}$, האמפליטודה $1.5$, ובן הזוג הוא $k = N/2 - 14 = 86$`,
        R`התדר הוא $7\,\mathrm{Hz}$ ($14$ מחזורים ב-$2\,\mathrm{s}$), האמפליטודה $3$, בן הזוג $200-14=186$, וריפוד ל-$L=800$ מעביר את הפיק ל-$k=56$ בלי לשפר הפרדה`,
        R`$k=186$ הוא קוסינוס שני בתדר $93\,\mathrm{Hz}$`,
        R`ריפוד ל-$800$ דגימות מצר את רוחב האונה הראשית פי $4$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`חלקו ב-$T=2\,\mathrm{s}$: $f_k = k/T = 14/2 = 7\,\mathrm{Hz}$; $A = 2\cdot 1.5 = 3$; מראה $N-k=186$!`,
        "",
        R`$k=186$ הוא המראה הצמוד של $-7\,\mathrm{Hz}$, לא אות שני.`,
        R`ריפוד באפסים אינו מצר את האונה הראשית.`
      ],
      hint: R`חשבו $T=N/f_s=2\,\mathrm{s}$, $\Delta f=0.5\,\mathrm{Hz}$, $f=14\cdot 0.5$, $A=2\cdot 1.5$.`,
      solutionSteps: [
        R`$T=2\,\mathrm{s} \implies f = 14/2 = 7\,\mathrm{Hz}$, $A=3$, מראה $186$, ריפוד $\times 4 \implies k = 14\cdot 4 = 56$.`
      ]
    },
    {
      id: "moedb26-08", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 3, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (טוויסט SP_Class6 שקף 12 על ש' 4):</strong> עבור אותו קוסינוס של $5\,\mathrm{Hz}$ בחלון של שנייה ($T=1\,\mathrm{s},\; f_s=100\,\mathrm{Hz},\; N=100,\; k=5, 95$), <strong>מכפילים את קצב הדגימה ל-$f_s = 200\,\mathrm{Hz}$ באותו משך הקלטה $T=1\,\mathrm{s}$</strong> ($N=200$). מה קורה לפיק החיובי, למרווח הבינים ולגבול נייקוויסט?`,
      figure: { type: "dft-static", f: 5, fs: 200, N: 200, L: 200, A: 1, wave: "cos", normMode: "norm-N", title: "אחרי הכפלת f_s ל-200 Hz ב-T=1 s קבוע (N=200)", height: 195 },
      options: [
        R`הפיק עובר ל-$k=10$ ומרווח הבינים קטן ל-$0.5\,\mathrm{Hz}$`,
        R`הפיק נשאר ב-$k=5$ (מראה עובר ל-$k=195$), מרווח הבינים נשאר $1\,\mathrm{Hz}$, הרזולוציה לא משתנה, ונייקוויסט גדל ל-$100\,\mathrm{Hz}$`,
        R`הרזולוציה משתפרת פי $2$ כי יש פי $2$ דגימות`,
        R`גובה הפיק המנורמל ($1/N$) גדל פי $2$ ל-$1$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`זה קורה רק כשמכפילים את <strong>משך ההקלטה $T$</strong>, לא כשמכפילים את $f_s$ ב-$T$ קבוע!`,
        "",
        R`רזולוציה נקבעת מ-$T$ בלבד (כלל זהב #1) — $T$ לא השתנה!`,
        R`בנירמול $1/N$ גובה הפיק נשאר $A/2 = 0.5$.`
      ],
      hint: R`בדקו: $\Delta f = 1/T = 1/1 = 1\,\mathrm{Hz}$, לכן $k = 5/1 = 5$, ומראה $200 - 5 = 195$!`,
      solutionSteps: [
        R`$T=1\,\mathrm{s}$ קבוע $\implies \Delta f = 1\,\mathrm{Hz}$ (ללא שינוי!), $k=5$ (ללא שינוי!), מראה $k=195$, ו-$f_N = 200/2 = 100\,\mathrm{Hz}$ (גדל פי 2!).`
      ]
    },
    {
      id: "moedb26-09", module: "sampling", skill: "samp-aa", arch: "T5", difficulty: 2, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מקבילה למועד א' 2026 ש' 5):</strong> דגימות בקצב $f_s = 80\,\mathrm{Hz}$ עוברות דרך קוסינוס של $15\,\mathrm{Hz}$. איזה תדר <strong>לא יכול</strong> להיות האות שלפני הדגימה?`,
      figure: { type: "sampling-time-alias", fs: 80, fBase: 15, wave: "cos", tEnd: 0.125, candidates: [15, 65, 95, 25], title: "דגימות ב-f_s = 80 Hz על cos(2π·15t)", interactive: false },
      options: [
        R`$15\,\mathrm{Hz}$`,
        R`$65\,\mathrm{Hz}$`,
        R`$95\,\mathrm{Hz}$`,
        R`$25\,\mathrm{Hz}$`
      ],
      correctIndex: 3,
      optionNotes: [
        R`$m=0$: $15\,\mathrm{Hz}$ הוא התדר עצמו.`,
        R`$80 - 15 = 65\,\mathrm{Hz}$ מפיק דגימות זהות לחלוטין לקוסינוס $15\,\mathrm{Hz}$!`,
        R`$80 + 15 = 95\,\mathrm{Hz}$ מפיק דגימות זהות לחלוטין לקוסינוס $15\,\mathrm{Hz}$!`,
        ""
      ],
      hint: R`בדקו את כל התדרים מהצורה $|80m \pm 15|$.`,
      solutionSteps: [
        R`$f_{\text{possible}} = |80m \pm 15| = 15, 65, 95, 145, 175\dots\,\mathrm{Hz}$. התדר $25\,\mathrm{Hz} < f_N=40\,\mathrm{Hz}$ אינו בקבוצה!`
      ]
    },
    {
      id: "moedb26-10", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 3, type: "mcq",
      prompt: R`<strong>תחזית מועד ב' (מלכודת הסינוס! טוויסט על ש' 5):</strong> דגימות בקצב $f_s = 100\,\mathrm{Hz}$ נלקחו מ<strong>סינוס טהור</strong> $\sin(2\pi\cdot 30\,t)$ (לא קוסינוס!). איזה מהאותות הבאים <strong>אינו</strong> מפיק את אותן דגימות בזמן $x[n]$ בדיוק?`,
      figure: { type: "sampling-time-alias", fs: 100, fBase: 30, wave: "sin", tEnd: 0.1, candidates: [30, 130, 230, 70], title: "דגימות ב-f_s = 100 Hz על sin(2π·30t) — זהירות סימן!", interactive: false },
      options: [
        R`$\sin(2\pi\cdot 30\,t)$`,
        R`$\sin(2\pi\cdot 130\,t)$`,
        R`$\sin(2\pi\cdot 230\,t)$`,
        R`$\sin(2\pi\cdot 70\,t)$`
      ],
      correctIndex: 3,
      optionNotes: [
        R`זהו האות עצמו.`,
        R`$\sin(2\pi(100+30)n/100) = \sin(2\pi n + 2\pi\cdot 30n/100) = +\sin(2\pi\cdot 30n/100)$ — זהה!`,
        R`$\sin(2\pi(200+30)n/100) = +\sin(2\pi\cdot 30n/100)$ — זהה!`,
        ""
      ],
      hint: R`בדקו את הסימן של $\sin(2\pi(100-30)\frac{n}{100}) = \sin(2\pi n - 2\pi\cdot 30\frac{n}{100})$!`,
      solutionSteps: [
        R`סינוס הוא פונקציה אי-זוגית: $\sin(2\pi\cdot 70\frac{n}{100}) = -\sin(2\pi\cdot 30\frac{n}{100})$ (סימן הפוך בכל דגימה!). רק $100m + 30 = 30, 130, 230\dots$ מפיקים את אותן דגימות בדיוק!`
      ]
    },
    /* ===================== 15 ADDITIONAL MOED B 2027 VARIATIONS (5 PER ARCHETYPE Q1–Q5!) ===================== */
    // --- Extra Q1 (Fourier Series |c_k|) Variations ---
    {
      id: "moedb26-11", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 1 (מחזור קצר T=0.5s):</strong> הגרף הוא $|c_k|$ של אות שמחזורו <strong>$T = 0.5\,\mathrm{s}$</strong>. יש קווים רק ב-$k=\pm 2$, וגובה כל אחד מהם $2$. איזו טענה נכונה?`,
      figure: { type: "fs-magnitude-stem", T: 0.5, kmax: 4, stems: [{ k: -2, mag: 2 }, { k: 2, mag: 2 }], title: "|c_k| עבור T = 0.5 s (k = ±2, גובה 2)", interactive: false },
      options: [
        R`התדר הוא $2\,\mathrm{Hz}$ והאמפליטודה $2$`,
        R`מרווח הקווים הוא $f_0 = 2\,\mathrm{Hz}$, תדר האות הוא $4\,\mathrm{Hz}$, האמפליטודה היא $4$, והפאזה לא ידועה (גם $4\sin(8\pi t)$ מתאים)`,
        R`האות הוא בהכרח $4\cos(4\pi t)$`,
        R`תדר האות הוא $1\,\mathrm{Hz}$ כי $2 \times 0.5 = 1$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`מרווח הקווים הוא $f_0 = 1/0.5 = 2\,\mathrm{Hz} \implies f = 2\cdot 2 = 4\,\mathrm{Hz}$, והאמפליטודה $A = 2\cdot 2 = 4$!`,
        "",
        R`גם התדר שגוי ($4\pi t$ זה $2\,\mathrm{Hz}$, צריך $8\pi t$) וגם הפאזה לא ידועה!`,
        R`תמיד מחלקים ב-$T$ ($f = k/T = 2/0.5 = 4\,\mathrm{Hz}$), לא מכפילים!`
      ],
      hint: R`חשבו $f_0 = 1/T = 1/0.5 = 2\,\mathrm{Hz}$, ואז $f = k f_0$ ו-$A = 2|c_{\pm k}|$.`,
      solutionSteps: [
        R`$f_0 = 1/0.5 = 2\,\mathrm{Hz} \implies f = 2\cdot 2 = 4\,\mathrm{Hz}$ ($\omega=8\pi$).`,
        R`גובה כל קו $2 = A/2 \implies A = 4$. $|c_k|$ אינו שומר פאזה, לכן גם $4\sin(8\pi t)$ נותן גרף זהה.`
      ]
    },
    {
      id: "moedb26-12", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 3, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 1 (הוספת מידע פאזה — SP_Class2 שקף 24):</strong> לאות שמחזורו $T=1\,\mathrm{s}$ יש קווים ב-$k=\pm 3$ בגובה $|c_{\pm 3}| = 1/2$, ובנוסף נתון בגרף הפאזה ש-$\angle c_{+3} = -90^\circ$ ו-$\angle c_{-3} = +90^\circ$. מהו האות?`,
      figure: { type: "fs-magnitude-stem", T: 1, kmax: 5, stems: [{ k: -3, mag: 0.5 }, { k: 3, mag: 0.5 }], title: "|c_k| = 1/2 ב-k=±3 + פאזה ∠c_{+3}=-90°, ∠c_{-3}=+90°", interactive: false },
      options: [
        R`$\cos(6\pi t)$`,
        R`$\sin(6\pi t)$ (כיוון ש-$c_{+3} = -j/2 = \frac{1}{2}e^{-j\pi/2}$ ו-$c_{-3} = +j/2 = \frac{1}{2}e^{+j\pi/2}$)`,
        R`$-\cos(6\pi t)$`,
        R`אי אפשר לדעת גם כשנתונה הפאזה`
      ],
      correctIndex: 1,
      optionNotes: [
        R`עבור $\cos(6\pi t)$ המקדמים ממשיים חיוביים ($c_{\pm 3} = +1/2$), כלומר הפאזה $0^\circ$!`,
        "",
        R`עבור $-\cos(6\pi t)$ הפאזה היא $180^\circ$ (לא $\pm 90^\circ$).`,
        R`כשיודעים גם גודל $|c_k|$ וגם פאזה $\angle c_k$, האות נקבע באופן יחיד!`
      ],
      hint: R`בדקו את נוסחת אוילר לסינוס: $\sin(6\pi t) = \frac{e^{j6\pi t}-e^{-j6\pi t}}{2j} = -\frac{j}{2}e^{j6\pi t} + \frac{j}{2}e^{-j6\pi t}$.`,
      solutionSteps: [
        R`$c_{+3} = \frac{1}{2}e^{-j90^\circ} = -\frac{j}{2}$ ו-$c_{-3} = +\frac{j}{2} \implies x(t) = \mathbf{\sin(6\pi t)}$.`
      ]
    },
    {
      id: "moedb26-13", module: "fs", skill: "fs-sym", arch: "T2", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 1 (גל מרובע ומסנן — SP_Class2 שקפים 14, 28):</strong> לגל מרובע אי-זוגי בתדר בסיסי $f_0 = 3\,\mathrm{Hz}$ יש קווים בהרמוניות האי-זוגיות בלבד ($k = \pm 1, \pm 3, \pm 5, \dots$). אם מעבירים אותו דרך מסנן נמוך-עובר אידיאלי עם קיטוע ב-$10\,\mathrm{Hz}$, אילו תדרים חיוביים יופיעו ביציאה?`,
      figure: { type: "fs-magnitude-stem", T: 0.333, kmax: 5, stems: [{ k: -5, mag: 0.25 }, { k: -3, mag: 0.42 }, { k: -1, mag: 1.27 }, { k: 1, mag: 1.27 }, { k: 3, mag: 0.42 }, { k: 5, mag: 0.25 }], title: "ספקטרום |c_k| של גל מרובע ב-f₀ = 3 Hz (רק k אי-זוגיים!)", interactive: false },
      options: [
        R`$3,\; 6,\; 9\,\mathrm{Hz}$ (שלושה רכיבים)`,
        R`$3\,\mathrm{Hz}$ ו-$9\,\mathrm{Hz}$ בלבד (שני רכיבים — ההרמוניה השנייה $6\,\mathrm{Hz}$ מתאפסת בגל מרובע!)`,
        R`$3\,\mathrm{Hz}$ בלבד`,
        R`$3,\; 9,\; 15\,\mathrm{Hz}$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`לגל מרובע אין הרמוניה זוגית ($k=2 \implies 6\,\mathrm{Hz}$ שווה $0$)!`,
        "",
        R`גם ההרמוניה השלישית $3\cdot 3 = 9\,\mathrm{Hz}$ קטנה מ-$10\,\mathrm{Hz}$ ועוברת!`,
        R`$15\,\mathrm{Hz} > 10\,\mathrm{Hz}$ נחסם ע"י המסנן.`
      ],
      hint: R`כתבו את ההרמוניות האי-זוגיות של $3\,\mathrm{Hz}$: $3, 9, 15, 21\dots$ וחתכו ב-$10\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`הרמוניות הגל המרובע: $f = (2m+1)\cdot 3 = 3, 9, 15, \dots\,\mathrm{Hz}$. מתחת ל-$10\,\mathrm{Hz}$ שורדים רק $3\,\mathrm{Hz}$ ו-$9\,\mathrm{Hz}$.`
      ]
    },

    // --- Extra Q2 (Fourier Transform Centered Rect / Scaling) Variations ---
    {
      id: "moedb26-14", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 2 (שטח קבוע ואנרגיה — SP_Class3 שקף 20):</strong> לוקחים את המלבן הממורכז ממועד א' ($B=1\,\mathrm{s},\; A=2 \implies X(0)=2$, אפס ראשון $\pm 1\,\mathrm{Hz}$), ומכפילים את רוחבו ל-$B'=2\,\mathrm{s}$ תוך חציית גובהו ל-$A'=1$ (כך שהשטח $AB=2$ נשמר). מה קורה ל-$X(f)$?`,
      figure: { type: "rect-sinc-ft", B: 2, A: 1, fmax: 3, title: "מלבן רחב פי 2 וגובה חצי (B=2 s, A=1): X(0)=2, אפסים ±0.5 Hz", interactive: false },
      options: [
        R`$X(0)$ גדל ל-$4$ והאפס הראשון זז ל-$2\,\mathrm{Hz}$`,
        R`$X(0)$ נשאר $2$, האפס הראשון זז ל-$\pm 0.5\,\mathrm{Hz}$ (ה-$\mathrm{sinc}$ נעשה צר יותר), וחלק גדול יותר מהאנרגיה מתרכז קרוב ל-$f=0$`,
        R`$X(0)$ קטן ל-$1$ והאפס הראשון נשאר ב-$\pm 1\,\mathrm{Hz}$`,
        R`$X(f)$ אינו משתנה כלל כי השטח $AB$ לא השתנה`
      ],
      correctIndex: 1,
      optionNotes: [
        R`$X(0) = A'B' = 1\cdot 2 = 2$ (נשאר $2$!), והאפס הראשון ב-$1/2 = 0.5\,\mathrm{Hz}$.`,
        "",
        R`מיקום האפס תלוי ב-$B'$ ($1/2 = 0.5\,\mathrm{Hz}$), לא נשאר ב-$1\,\mathrm{Hz}$!`,
        R`השטח קובע רק את $X(0)$, אך רוחב המלבן קובע את רוחב ה-$\mathrm{sinc}$!`
      ],
      hint: R`בדקו $X'(0) = A'B' = 1\cdot 2$ ואת האפס הראשון $1/B' = 1/2$.`,
      solutionSteps: [
        R`$X'(0) = 1\cdot 2 = 2$ (ללא שינוי), אפס ראשון $f_1' = 1/2 = 0.5\,\mathrm{Hz}$ (צר פי 2 $\implies$ ריכוז גבוה יותר של אנרגיה סביב $0$).`
      ]
    },
    {
      id: "moedb26-15", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 2 (מלבן רחב בזמן):</strong> בגרף $X(f)$ של מלבן ממורכז, $X(0) = 8$ והאפסים הראשונים נמצאים ב-$f = \pm 0.25\,\mathrm{Hz}$. איזו טענה נכונה?`,
      figure: { type: "rect-sinc-ft", B: 4, A: 2, fmax: 1.5, title: "X(f) של מלבן ממורכז: X(0)=8, אפסים ראשונים ±0.25 Hz", interactive: false },
      options: [
        R`רוחב המלבן $B = 0.25\,\mathrm{s}$ וגובהו $A = 32$`,
        R`רוחב המלבן $B = 4\,\mathrm{s}$ וגובהו $A = 2$; חציית הרוחב ($B\to 2\,\mathrm{s}$) מזיזה את האפס הראשון ל-$0.5\,\mathrm{Hz}$ ומקטינה את $X(0)$ ל-$4$`,
        R`רוחב המלבן $B = 4\,\mathrm{s}$ וגובהו $A = 2$; חציית הרוחב מזיזה את האפס הראשון ל-$0.125\,\mathrm{Hz}$`,
        R`רוחב המלבן $B = 2\,\mathrm{s}$ וגובהו $A = 4$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`$1/B = 0.25 \implies B = 1/0.25 = 4\,\mathrm{s}$ (לא $0.25\,\mathrm{s}$!).`,
        "",
        R`חציית הרוחב מרחיבה את ה-$\mathrm{sinc}$ (האפס מתרחק ל-$1/2 = 0.5\,\mathrm{Hz}$, לא מתקרב ל-$0.125\,\mathrm{Hz}$!).`,
        R`עבור $B=2\,\mathrm{s}$ האפס הראשון היה ב-$\pm 0.5\,\mathrm{Hz}$, לא ב-$\pm 0.25\,\mathrm{Hz}$.`
      ],
      hint: R`$1/B = 0.25\,\mathrm{Hz} \implies B = 4\,\mathrm{s}$, ואז $A = X(0)/B = 8/4$.`,
      solutionSteps: [
        R`$B = 1/0.25 = 4\,\mathrm{s}$, \; $A = 8/4 = 2$. חציית $B$ ל-$2\,\mathrm{s}$ נותנת $X'(0) = 2\cdot 2 = 4$ ואפס ראשון $1/2 = 0.5\,\mathrm{Hz}$.`
      ]
    },
    {
      id: "moedb26-16", module: "ft", skill: "ft-pairs", arch: "T3", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 2 (דואליות באקספוננט — SP_Class3 שקף 16):</strong> נתון זוג ההתמרה $x(t)=e^{-\lambda|t|} \leftrightarrow X(f)=\frac{2\lambda}{\lambda^2+(2\pi f)^2}$. אם <strong>מכפילים את $\lambda$ פי 2</strong>, מה קורה לזמן שבו האות יורד לחצי מערכו ולתדר שבו $X(f)$ יורד לחצי מערכו?`,
      figure: { type: "ft-time-freq", terms: [{ type: "exp", A: 1, a: 2, t0: 0 }], tmax: 2.5, fmax: 2.5 },
      options: [
        R`גם הזמן וגם התדר גדלים פי $2$`,
        R`זמן הדעיכה לחצי <strong>קטן פי 2</strong> (האות צר יותר בזמן), ותדר חצי-הגובה <strong>גדל פי 2</strong> (הספקטרום רחב יותר בתדר — דואליות!)`,
        R`זמן הדעיכה לחצי גדל פי $2$ והתדר קטן פי $2$`,
        R`שניהם נשארים ללא שינוי`
      ],
      correctIndex: 1,
      optionNotes: [
        R`דואליות זמן-תדר היא תמיד הופכית — אי אפשר ששניהם יגדלו יחד!`,
        "",
        R`$\lambda$ גדול יותר פירושו דעיכה <strong>מהירה יותר</strong> (זמן קצר יותר!).`,
        R`סקלת הזמן התכווצה פי 2 ולכן סקלת התדר מתרחבת פי 2.`
      ],
      hint: R`האות החדש הוא $x(2t)$ — לפי תכונת שינוי הסקלה (שקף 13), כיווץ בזמן פי 2 מרחיב את התדר פי 2!`,
      solutionSteps: [
        R`הכפלת $\lambda$ פי 2 מחליפה $t \to 2t$ (דעיכה מהירה פי 2 $\implies$ זמן חצי-ערך קטן פי 2), ובתדר $f_{\text{half}} = \lambda/(2\pi)$ גדל פי 2!`
      ]
    },

    // --- Extra Q3 (Resolution & Windows 2/T, 4/T, Weak vs Strong Tone) Variations ---
    {
      id: "moedb26-17", module: "ft", skill: "ft-window", arch: "T4b", difficulty: 3, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 3 (מלכודת הגבול T=4s! ממפתח מועד א'):</strong> מודדים שני קוסינוסים שווי-אמפליטודה ב-$10\,\mathrm{Hz}$ וב-$10.5\,\mathrm{Hz}$ בחלון מלבני באורך <strong>$T = 4\,\mathrm{s}$ בדיוק</strong>. מה רואים בגרף $|X(f)|$ לפי מפתח הקורס?`,
      figure: { type: "resolution-lobe", f1: 10, f2: 10.5, T: 4, win: "rect", title: "מקרה קצה T = 4 s (2/T = 0.5 Hz = Δf): האונות בדיוק נוגעות!", interactive: false },
      options: [
        R`רוחב האונה הראשית הוא $2/T = 0.5\,\mathrm{Hz}$ — האפס של $10\,\mathrm{Hz}$ ($10.25$) והאפס של $10.5\,\mathrm{Hz}$ ($10.25$) <strong>נוגעים בדיוק</strong> (גבולי — להפרדה מלאה של שתי אונות נדרש $T > 4\,\mathrm{s}$!)`,
        R`שתי האונות רחוקות מאוד זו מזו כי $1/T = 0.25\,\mathrm{Hz}$`,
        R`האונות חופפות לחלוטין כאילו $T=1\,\mathrm{s}$`,
        R`ריפוד באפסים של הרשומה בת $4$ השניות יצמצם את האונה ל-$0.1\,\mathrm{Hz}$`
      ],
      correctIndex: 0,
      optionNotes: [
        "",
        R`לפי מפתח מועד א' הרשמי: ב-$T=4\,\mathrm{s}$ האונות בדיוק נוגעות (רוחב $2/T = 0.5 = \Delta f$), ולכן להפרדה מלאה דרוש אי-שוויון חזק $T > 4\,\mathrm{s}$!`,
        R`ב-$T=4\,\mathrm{s}$ הרוחב כבר הצטמצם פי 4 ($2\,\mathrm{Hz} \to 0.5\,\mathrm{Hz}$).`,
        R`ריפוד באפסים אף פעם אינו מצר את האונה הראשית.`
      ],
      hint: R`חשבו היכן נופל האפס הימני של $10\,\mathrm{Hz}$ ($10 + 1/4$) והאפס השמאלי של $10.5\,\mathrm{Hz}$ ($10.5 - 1/4$).`,
      solutionSteps: [
        R`ב-$T=4\,\mathrm{s}$: $2/T = 0.5\,\mathrm{Hz} = \Delta f$, ולכן האונות בדיוק נוגעות ב-$10.25\,\mathrm{Hz}$. במפתח הקורס דורשים $2/T < \Delta f \iff T > 4\,\mathrm{s}$.`
      ]
    },
    {
      id: "moedb26-18", module: "ft", skill: "ft-window", arch: "T4b", difficulty: 3, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 3 (רכיב חלש ליד רכיב חזק — SP_Class4 שקף 27):</strong> אות מורכב מקוסינוס חזק ב-$10\,\mathrm{Hz}$ (אמפליטודה $1$) ורכיב תקלה חלש ב-$12.5\,\mathrm{Hz}$ (אמפליטודה $0.01$, כלומר $-40\,\mathrm{dB}$), בחלון מלבני של $T=1\,\mathrm{s}$. הרכיב החלש <strong>נבלע בזליגת האונות הצדיות ($-13.3\,\mathrm{dB}$)</strong> של המלבן! מהי הפעולה הנכונה לחשוף אותו?`,
      figure: { type: "windowing-compare" },
      options: [
        R`לרפד את הרשומה באפסים פי $8$`,
        R`להכפיל את קצב הדגימה $f_s$ פי $4$`,
        R`להחליף את החלון המלבני לחלון <strong>Hanning / Hamming</strong> (שמנחית אונות צד ל-$-31.5 / -42\,\mathrm{dB}$ וחושף את הרכיב החלש!)`,
        R`לקצר את הרשומה ל-$T=0.5\,\mathrm{s}$`
      ],
      correctIndex: 2,
      optionNotes: [
        R`ריפוד באפסים שומר על אותן אונות צד של $-13.3\,\mathrm{dB}$!`,
        R`העלאת $f_s$ אינה מורידה את אונות הצד של חלון מלבני.`,
        "",
        R`קיצור $T$ רק מרחיב את האונה הראשית ומחמיר את הבליעה!`
      ],
      hint: R`ראו <code>SP_Class4</code> שקפים 24–27: איך מנמיכים אונות צד מ-$-13.3\,\mathrm{dB}$ ל-$-42\,\mathrm{dB}$?`,
      solutionSteps: [
        R`הבעיה היא גובה אונות הצד ($-13.3\,\mathrm{dB} > -40\,\mathrm{dB}$), לא $f_s$ ולא צפיפות הרשת $\implies$ עוברים לחלון Hanning/Hamming (במיוחד Hamming שמנחית ל-$-42\,\mathrm{dB}$)!`
      ]
    },
    {
      id: "moedb26-19", module: "ft", skill: "ft-window", arch: "T4b", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 3 (מרווח גדול יותר Δf=2 Hz):</strong> מודדים שני קוסינוסים שווי-אמפליטודה ב-$10\,\mathrm{Hz}$ וב-$12\,\mathrm{Hz}$ ($\Delta f = 2\,\mathrm{Hz}$) בחלון מלבני באורך $T = 0.5\,\mathrm{s}$ (רוחב אונה $2/0.5 = 4\,\mathrm{Hz}$). איזה אורך רשומה $T$ מפריד בין שתי האונות הראשיות?`,
      figure: { type: "resolution-lobe", f1: 10, f2: 12, T: 0.5, win: "rect", title: "10 Hz מול 12 Hz (Δf = 2 Hz) בחלון מלבני T = 0.5 s", interactive: false },
      options: [
        R`רשומה של $0.5\,\mathrm{s}$ כבר מפרידה כי $1/T = 2\,\mathrm{Hz}$`,
        R`רשומה ארוכה משנייה אחת ($T > 1\,\mathrm{s}$), כי נדרש $2/T < 2\,\mathrm{Hz}$`,
        R`רשומה ארוכה מ-$4$ שניות ($T > 4\,\mathrm{s}$)`,
        R`ריפוד של הרשומה באפסים ל-$400$ נקודות`
      ],
      correctIndex: 1,
      optionNotes: [
        R`מלכודת $1/T$! ב-$T=0.5\,\mathrm{s}$ רוחב האונה הוא $2/0.5 = 4\,\mathrm{Hz} > 2\,\mathrm{Hz}$!`,
        "",
        R`$4\,\mathrm{s}$ היה עבור $\Delta f=0.5\,\mathrm{Hz}$; כאן $\Delta f = 2\,\mathrm{Hz} \implies T > 2/2 = 1\,\mathrm{s}$!`,
        R`ריפוד באפסים אינו מפריד תדרים.`
      ],
      hint: R`הציבו $\Delta f = 2\,\mathrm{Hz}$ בכלל $2/T < \Delta f$.`,
      solutionSteps: [
        R`$2/T < 2 \implies \mathbf{T > 1\,\mathrm{s}}$.`
      ]
    },

    // --- Extra Q4 (DFT Bins, Padding, Fixed-fs 2T, Leakage, Normalization) Variations ---
    {
      id: "moedb26-20", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 4 (הארכת הקלטה T→2T ב-f_s קבוע — SP_Class6 שקף 12):</strong> עבור קוסינוס $5\,\mathrm{Hz}$ שנדגם ב-$f_s = 100\,\mathrm{Hz}$, מאריכים את ההקלטה מ-$T=1\,\mathrm{s}$ ($N=100, k=5, 95$) ל-<strong>$T=2\,\mathrm{s}$ באותו קצב דגימה</strong> ($N=200$). מה קורה לפיקים, למרווח הבינים ולגבול נייקוויסט?`,
      figure: { type: "dft-static", f: 5, fs: 100, N: 200, L: 200, A: 1, wave: "cos", normMode: "norm-N", title: "אחרי הארכת הקלטה ל-T=2 s באותו f_s=100 Hz (N=200)", height: 195 },
      options: [
        R`הפיקים נשארים ב-$k=5, 95$ ונייקוויסט גדל ל-$100\,\mathrm{Hz}$`,
        R`הפיקים עוברים ל-$k=10$ ול-$k=190$ (עדיין $5\,\mathrm{Hz}$), מרווח הבינים קטן ל-$0.5\,\mathrm{Hz}$ (ההפרדה משתפרת פי 2!), ונייקוויסט נשאר $50\,\mathrm{Hz}$`,
        R`התדר הנצפה גדל ל-$10\,\mathrm{Hz}$`,
        R`גם ההפרדה וגם נייקוויסט גדלים פי $2$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`נייקוויסט $f_s/2 = 50\,\mathrm{Hz}$ תלוי רק ב-$f_s$, שלא השתנה!`,
        "",
        R`התדר הפיזיקלי הוא עדיין $5\,\mathrm{Hz}$ ($10\cdot 0.5 = 5\,\mathrm{Hz}$).`,
        R`נייקוויסט אינו גדל כש-$f_s$ קבוע!`
      ],
      hint: R`בדקו: $T=2\,\mathrm{s} \implies \Delta f = 0.5\,\mathrm{Hz}$, $k = 5/0.5 = 10$, מראה $200-10=190$, $f_N = 100/2 = 50\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`ב-$T=2\,\mathrm{s}, N=200$: $\Delta f = 0.5\,\mathrm{Hz}$, $k = 10$ ומראה $190$, ההפרדה ($2/T$) משתפרת פי 2, ו-$f_N = 50\,\mathrm{Hz}$ ללא שינוי.`
      ]
    },
    {
      id: "moedb26-21", module: "dft", skill: "dft-pad", arch: "T7", difficulty: 3, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 4 (תדר מחוץ לרשת — זליגה + ריפוד):</strong> קוסינוס בתדר <strong>$5.5\,\mathrm{Hz}$</strong> (מספר לא שלם של מחזורים!) נדגם ב-$f_s=100\,\mathrm{Hz}$ למשך $T=1\,\mathrm{s}$ ($N=100$). מה קורה לפני ואחרי ריפוד באפסים ל-$L=400$?`,
      figure: { type: "dft-static", f: 5.5, fs: 100, N: 100, L: 100, A: 1, wave: "cos", normMode: "norm-N", title: "5.5 Hz בחלון T=1 s (מחוץ לרשת!) — זליגה ספקטרלית", height: 195 },
      options: [
        R`לפני ריפוד יש שני פיקים נקיים בלבד ואפס בשאר הבינים`,
        R`מופיעה <strong>זליגה ספקטרלית</strong> לבינים שכנים ($k=5, 6$ וכו'); ריפוד ל-$L=400$ ממקם דגימת רשת ב-$k=22$ ($5.5\,\mathrm{Hz}$) ומחליק את עקומת ה-$\mathrm{sinc}$, אך <strong>אינו מעלים</strong> את הזליגה או משפר הפרדה`,
        R`ריפוד ל-$L=400$ מעלים לחלוטין את הזליגה והופך את הספקטרום לשני קווים נקיים בלבד`,
        R`התדר $5.5\,\mathrm{Hz}$ עובר קיפול כי הוא אינו שלם`
      ],
      correctIndex: 1,
      optionNotes: [
        R`אפס בשאר הבינים מתקבל רק כשנכנס מספר <strong>שלם</strong> של מחזורים בחלון!`,
        "",
        R`ריפוד באפסים רק מוסיף נקודות על אותה עקומת sinc — האונות הצדיות (הזליגה) נשארות!`,
        R`$5.5\,\mathrm{Hz} < 50\,\mathrm{Hz}$ — אין קיפול (Aliasing), יש זליגה (Leakage)!`
      ],
      hint: R`הבחינו בין זליגה (תדר לא שלם ביחס ל-$1/T$) לבין קיפול (תדר מעל $f_s/2$).`,
      solutionSteps: [
        R`$5.5$ מחזורים אינם שלמים $\implies$ זליגה ספקטרלית. ריפוד ל-$L=400$ ($\Delta f=0.25$) מציב בין ב-$k=5.5/0.25=22$, אך הזליגה ורוחב האונה אינם משתנים.`
      ]
    },
    {
      id: "moedb26-22", module: "dft", skill: "dft-bins", arch: "T7", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 4 (מוסכמת הרצאה 6 סטנדרטית מול תרגול 3):</strong> $N=100$ דגימות ב-$f_s=100\,\mathrm{Hz}$ של $2\cos(2\pi\cdot 5t)$. אם מחשבים DFT <strong>סטנדרטי (הרצאה 6 — ללא חלוקה ב-$N$)</strong> לעומת DFT <strong>מנורמל ($1/N$ — תרגול 3)</strong>, מהו גובה הפיק ב-$k=5$ בכל מוסכמה?`,
      figure: { type: "dft-static", f: 5, fs: 100, N: 100, L: 100, A: 2, wave: "cos", normMode: "standard", title: "DFT סטנדרטי (הרצאה 6, ללא 1/N) של 2·cos(2π·5t): שיא = N·A/2 = 100!", height: 195 },
      options: [
        R`בשתיהן גובה הפיק הוא $1$`,
        R`בסטנדרטי (הרצאה 6): $\frac{N\cdot A}{2} = \mathbf{100}$; במנורמל ($1/N$, תרגול 3): $\frac{A}{2} = \mathbf{1}$`,
        R`בסטנדרטי: $200$; במנורמל: $2$`,
        R`בסטנדרטי: $50$; במנורמל: $0.5$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`חלוקה ב-$N=100$ מקטינה את השיא פי $100$!`,
        "",
        R`קוסינוס מתחלק לשני פיקים ($k=5$ ו-$k=95$), לכן יש חלוקה ב-$2$ ($NA/2=100$, $A/2=1$)!`,
        R`$50$ ו-$0.5$ היו עבור אמפליטודה $A=1$, כאן האמפליטודה $A=2$!`
      ],
      hint: R`הציבו $N=100, A=2$ ב-$NA/2$ (סטנדרטי) וב-$A/2$ (מנורמל).`,
      solutionSteps: [
        R`סטנדרטי: $100\cdot 2/2 = 100$; מנורמל $1/N$: $2/2 = 1$.`
      ]
    },

    // --- Extra Q5 (Sampling Time-Domain Aliasing & Edge Cases) Variations ---
    {
      id: "moedb26-23", module: "sampling", skill: "samp-aa", arch: "T5", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 5 (הפיכת "לא יכול" ל-"כן יכול"! — SP_Class5 שקף 22):</strong> דגימות בקצב $f_s = 50\,\mathrm{Hz}$ עוברות דרך קוסינוס של $18\,\mathrm{Hz}$. איזה מהתדרים הבאים <strong>כן יכול</strong> להיות האות שלפני הדגימה?`,
      figure: { type: "sampling-time-alias", fs: 50, fBase: 18, wave: "cos", tEnd: 0.2, candidates: [18, 32, 20, 40], title: "דגימות ב-f_s = 50 Hz על cos(2π·18t)", interactive: false },
      options: [
        R`$20\,\mathrm{Hz}$`,
        R`$25\,\mathrm{Hz}$`,
        R`$32\,\mathrm{Hz}$ (כי $50 - 18 = 32$, ולכן $\cos(2\pi\cdot 32\frac{n}{50}) = \cos(2\pi\cdot 18\frac{n}{50})$!)`,
        R`$40\,\mathrm{Hz}$`
      ],
      correctIndex: 2,
      optionNotes: [
        R`$20\,\mathrm{Hz} < f_N = 25\,\mathrm{Hz}$ נשאר $20\,\mathrm{Hz} \ne 18\,\mathrm{Hz}$.`,
        R`$25\,\mathrm{Hz} = f_N$ נשאר $25\,\mathrm{Hz} \ne 18\,\mathrm{Hz}$.`,
        "",
        R`$40\,\mathrm{Hz}$ מתקפל אל $50 - 40 = 10\,\mathrm{Hz} \ne 18\,\mathrm{Hz}$.`
      ],
      hint: R`חשבו $f_{\text{possible}} = |50m \pm 18| = 18, 32, 68, 82\dots\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`עבור $m=1$: $|50 - 18| = \mathbf{32\,\mathrm{Hz}}$ מפיק דגימות זהות לחלוטין לקוסינוס $18\,\mathrm{Hz}$!`
      ]
    },
    {
      id: "moedb26-24", module: "sampling", skill: "samp-fold", arch: "T5", difficulty: 3, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 5 (מקרה קצה נייקוויסט f = f_s/2):</strong> דוגמים בקצב $f_s = 100\,\mathrm{Hz}$ ומקבלים סדרת דגימות מתחלפת $+1, -1, +1, -1, \dots$ (כלומר $x[n] = (-1)^n$). איזה מהאותות הבאים <strong>לא יכול</strong> לייצר דגימות אלה?`,
      figure: { type: "sampling-time-alias", fs: 100, fBase: 50, wave: "cos", tEnd: 0.1, candidates: [50, 150, 250, 100], title: "דגימות מתחלפות (-1)^n בקצב f_s = 100 Hz (נייקוויסט!)", interactive: false },
      options: [
        R`$\cos(2\pi\cdot 50\,t)$`,
        R`$\cos(2\pi\cdot 150\,t)$`,
        R`$\sin(2\pi\cdot 50\,t)$ (נותן $\sin(\pi n) \equiv 0$ בכל דגימה — נעלם לגמרי!)`,
        R`$\cos(2\pi\cdot 250\,t)$`
      ],
      correctIndex: 2,
      optionNotes: [
        R`$\cos(\pi n) = (-1)^n$ — תואם!`,
        R`$\cos(3\pi n) = (-1)^n$ — תואם!`,
        "",
        R`$\cos(5\pi n) = (-1)^n$ — תואם!`
      ],
      hint: R`הציבו $t_n = n/100$ בכל אחד מהאותות: $\cos(\pi n) = (-1)^n$ מול $\sin(\pi n) = 0$!`,
      solutionSteps: [
        R`$\cos((2m+1)\pi n) = (-1)^n$ לכל $50, 150, 250\,\mathrm{Hz}$, ואילו $\sin(2\pi\cdot 50\frac{n}{100}) = \sin(\pi n) \equiv \mathbf{0}$!`
      ]
    },
    {
      id: "moedb26-25", module: "sampling", skill: "samp-aa", arch: "T5", difficulty: 2, type: "mcq",
      prompt: R`<strong>וריאציית מועד ב' ל-ש' 5 (קצב דגימה f_s=120 Hz):</strong> דגימות בקצב $f_s = 120\,\mathrm{Hz}$ עוברות דרך קוסינוס של $20\,\mathrm{Hz}$. איזה תדר <strong>לא יכול</strong> להיות האות שלפני הדגימה?`,
      figure: { type: "sampling-time-alias", fs: 120, fBase: 20, wave: "cos", tEnd: 0.1, candidates: [20, 100, 140, 50], title: "דגימות ב-f_s = 120 Hz על cos(2π·20t)", interactive: false },
      options: [
        R`$20\,\mathrm{Hz}$`,
        R`$100\,\mathrm{Hz}$`,
        R`$140\,\mathrm{Hz}$`,
        R`$50\,\mathrm{Hz}$`
      ],
      correctIndex: 3,
      optionNotes: [
        R`$m=0$: $20\,\mathrm{Hz}$ תואם.`,
        R`$120 - 20 = 100\,\mathrm{Hz}$ תואם.`,
        R`$120 + 20 = 140\,\mathrm{Hz}$ תואם.`,
        ""
      ],
      hint: R`בדקו $|120m \pm 20| = 20, 100, 140, 220, 260\dots\,\mathrm{Hz}$.`,
      solutionSteps: [
        R`$50\,\mathrm{Hz} < f_N = 60\,\mathrm{Hz}$ אינו מתקפל ומפיק דגימות שונות מ-$20\,\mathrm{Hz}$ (בעוד $100, 140\,\mathrm{Hz}$ זהים!).`
      ]
    }
  ];
})();
