/* ==========================================================================
   10 Guided Lessons (2 per module) — predict -> sim -> why -> challenge -> question
   Every challenge has an `init` (fails check) and `solution` (passes check),
   asserted automatically by platform/tools/check-questions.js!
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;
  const near = (a, b, tol = 0.05) => Math.abs(a - b) <= tol;

  SP.lessons = [
    /* ---------- MODULE 1: SIGNALS & BEATS ---------- */
    {
      id: "sig-L1", module: "signals", skills: ["sig-beats"],
      title: "למה קצב הפעימות הוא 2f_m ולא f_m?",
      tagline: "תדר נושא, תדר מעטפת והפרש התדרים המלא (תרגול 1)",
      hook: R`מחברים שני קוסינוסים בתדרים $6\,\mathrm{Hz}$ ו-$10\,\mathrm{Hz}$. המעטפת היא $\cos(2\pi\cdot 2t)$ — אז האם שומעים 2 פעימות בשנייה או 4 פעימות בשנייה?`,
      takeaway: R`בגל $\cos(2\pi f_m t)$ יש <strong>שני שיאי עוצמה</strong> בכל מחזור ($+1$ ו-$-1$). לכן קצב הפעימות הוא תמיד $2f_m = |f_2 - f_1|$.`,
      steps: [
        {
          type: "predict",
          prompt: R`כמה שיאי עוצמה (פעימות) מתרחשים בשנייה אחת עבור $\cos(2\pi\cdot 6t) + \cos(2\pi\cdot 10t)$?`,
          options: [R`$2$ פעימות בשנייה ($f_m$)`, R`$4$ פעימות בשנייה ($2f_m = |f_2-f_1|$)`, R`$8$ פעימות בשנייה ($f_c$)`, R`$16$ פעימות בשנייה`],
          correctIndex: 1,
          reveal: R`<strong>4 פעימות בשנייה!</strong> ספרו את שיאי המעטפת בגרף שמיד תראו: בכל חצי מחזור של $\cos(2\pi\cdot 2t)$ יש פעימה אחת.`
        },
        {
          type: "sim", sim: "beats", init: { f1: 6, f2: 10, cycles: 1.0 }, lock: ["cycles"],
          caption: R`הקו המקווקו הוא המעטפת $\pm\cos(2\pi\cdot 2t)$. ספרו כמה "בטנים" של עוצמה נכנסות בשנייה אחת: בדיוק <strong>4</strong>!`
        },
        {
          type: "challenge", sim: "beats",
          goal: R`כוונו את $f_2$ (כאשר $f_1=6\,\mathrm{Hz}$ נעול) כך שקצב הפעימות יהיה בדיוק $2f_m = 6\,\mathrm{Hz}$ (ו-$f_2 > f_1$).`,
          init: { f1: 6, f2: 8, cycles: 1.0 }, lock: ["f1", "cycles"],
          solution: { f1: 6, f2: 12, cycles: 1.0 },
          check: (s) => near(s.fBeat, 6, 0.05) && s.f2 > s.f1,
          hint: R`צריך $|f_2 - 6| = 6$ עם $f_2 > 6 \implies f_2 = 12\,\mathrm{Hz}$.`
        },
        { type: "question", id: "sig-04" }
      ]
    },
    {
      id: "sig-L2", module: "signals", skills: ["sig-gcd", "sig-beats"],
      title: "מה קורה כשקוטמים 1.1 מחזורים? (זליגת תדרים)",
      tagline: "תדר בסיס (GCD) ומחיר החיתוך הלא-שלם (תרגול 1)",
      hook: R`אם חותכים קוסינוס טהור ב-$1.1$ מחזורים במקום מחזור שלם — למה פתאום מופיעים בספקטרום עשרות תדרים שלא היו באות?`,
      takeaway: R`טור פורייה משכפל את המקטע שגזרנו עד אינסוף. חיתוך לא-שלם יוצר קפיצה חדה בקצוות ותדר בסיס חדש $f'=1/T'$ $\implies$ <strong>זליגת תדרים</strong>!`,
      steps: [
        {
          type: "sim", sim: "beats", init: { f1: 6, f2: 6, cycles: 1.0 }, lock: ["f1", "f2"],
          caption: R`ב-1.0 מחזורים שלמים, כל האנרגיה מרוכזת בקו נקי אחד ($k=1$). עכשיו גררו את מחוון הקיטום ל-1.3 או 1.5 מחזורים וראו איך האנרגיה זולגת לכל הבינים השכנים!`
        },
        {
          type: "challenge", sim: "beats",
          goal: R`הזיזו את מחוון הקיטום למספר שלם אחר של מחזורים ($2.0$ מחזורים) כדי להחזיר את הספקטרום לקו נקי ללא זליגה!`,
          init: { f1: 6, f2: 6, cycles: 1.4 }, lock: ["f1", "f2"],
          solution: { f1: 6, f2: 6, cycles: 2.0 },
          check: (s) => !s.isLeak && near(s.cycles, 2.0, 0.01),
          hint: R`גררו את "קיטום חלון" בדיוק ל-$2.0$.`
        },
        { type: "question", id: "sig-06" }
      ]
    },

    /* ---------- MODULE 2: FOURIER SERIES ---------- */
    {
      id: "fs-L1", module: "fs", skills: ["fs-sym"],
      title: "מלכודת מועד ב' — סימטריה לפני אינטגרל!",
      tagline: "מתי כל a_n=0 ומתי כל ההרמוניות הזוגיות נעלמות?",
      hook: R`במועד ב' שאלה 1 נתנו גל מרובע $+2$ ב-$[0,2)$ ו-$-2$ ב-$[2,4)$ וביקשו לחשב את $a_n$. סטודנטים רבים איבדו 15 דקות — כשהתשובה היא אפס זהותית!`,
      takeaway: R`בדיקת סימטריה ב-10 שניות ($x(-t)=\pm x(t)$ ו-$x(t+T/2)=-x(t)$) חוסכת אינטגרלים שלמים ומונעת טעויות קטלניות.`,
      steps: [
        {
          type: "predict",
          prompt: R`עבור גל מרובע אי-זוגי ($+A$ בחצי הראשון, $-A$ בחצי השני), אילו מקדמים שונים מאפס?`,
          options: [R`רק $a_n$ זוגיים`, R`רק $b_n$ אי-זוגיים ($n=1,3,5,\dots$)`, R`כל $a_n$ ו-$b_n$`, R`רק $a_n$ אי-זוגיים`],
          correctIndex: 1,
          reveal: R`<strong>רק $b_n$ אי-זוגיים!</strong> אי-זוגיות מאפסת את כל $a_n$, ואנטי-סימטריית חצי-מחזור מאפסת את כל ההרמוניות הזוגיות.`
        },
        {
          type: "sim", sim: "fourier", init: { mode: "sq-odd", N: 5, B: 0.2, T: 1.0 }, lock: ["mode", "B", "T"],
          caption: R`העלו את מספר ההרמוניות $N$ וראו שרק הקווים האי-זוגיים קיימים, ושליד הקפיצות נשארת חריגת גיבס (~9%) שלא נעלמת!`
        },
        {
          type: "challenge", sim: "fourier",
          goal: R`העלו את מספר ההרמוניות ל-$N \ge 15$ וצפו בחריגת גיבס ליד הקפיצות.`,
          init: { mode: "sq-odd", N: 3, B: 0.2, T: 1.0 }, lock: ["mode", "B", "T"],
          solution: { mode: "sq-odd", N: 15, B: 0.2, T: 1.0 },
          check: (s) => s.N >= 15,
          hint: R`גררו את מחוון $N$ ל-15 ומעלה.`
        },
        { type: "question", id: "fs-01" }
      ]
    },
    {
      id: "fs-L2", module: "fs", skills: ["fs-calc", "ft-window"],
      title: "רכבת פולסים: מה שולט באפסי ה-sinc ומה במרווח הקווים?",
      tagline: "תרגול 2 תרגיל 1 — הפרדת רוחב הפולס B מזמן המחזור T",
      hook: R`אם מאריכים את זמן המחזור $T$ מ-$1\,\mathrm{s}$ ל-$2\,\mathrm{s}$ בלי לשנות את הפולס עצמו ($B=0.2\,\mathrm{s}$), האם אפסי ה-$\mathrm{sinc}$ זזים?`,
      takeaway: R`<strong>רוחב הפולס $B$</strong> קובע את תדרי האפס בהרץ ($f=m/B$) — הם לא זזים כשמאריכים $T$! <strong>המחזור $T$</strong> קובע רק את צפיפות הקווים ($1/T$) ואת הגובה ($\propto 1/T$).`,
      steps: [
        {
          type: "sim", sim: "fourier", init: { mode: "pulse", N: 15, B: 0.2, T: 1.0 }, lock: ["mode", "N", "B"],
          caption: R`האפס הראשון של המעטפת המקווקוות יושב בדיוק ב-$\pm 5\,\mathrm{Hz}$ ($1/0.2$). עכשיו הגדילו את $T$ ל-$2.0\,\mathrm{s}$ וראו שהקווים מצטופפים ונמוכים פי 2, אבל האפס ב-$5\,\mathrm{Hz}$ לא זז מילימטר!`
        },
        {
          type: "challenge", sim: "fourier",
          goal: R`כוונו את $T$ כך שגובה הממוצע $c_0$ יירד בדיוק ל-$0.20$ (מבלי לשנות את רוחב הפולס $B=0.2\,\mathrm{s}$).`,
          init: { mode: "pulse", N: 15, B: 0.2, T: 1.0 }, lock: ["mode", "N", "B"],
          solution: { mode: "pulse", N: 15, B: 0.2, T: 2.0 },
          check: (s) => near(s.c0, 0.2, 0.01),
          hint: R`$c_0 = \frac{AB}{T} = \frac{2\cdot 0.2}{T} = 0.2 \implies T = 2.0\,\mathrm{s}$.`
        },
        { type: "question", id: "ft-04" }
      ]
    },

    /* ---------- MODULE 3: FT & WINDOWING ---------- */
    {
      id: "ft-L1", module: "ft", skills: ["ft-window"],
      title: "הפרדת שני תדרים קרובים (רוחב פיק מרכזי 2/T)",
      tagline: "תרגול 2 סעיף 2.3 — למה חלון של שנייה לא מפריד בין 5 ל-5.8 Hz?",
      hook: R`יש לכם שני תדרים שווי-עוצמה ב-$5.0\,\mathrm{Hz}$ ו-$5.8\,\mathrm{Hz}$. בחלון של שנייה אחת הם נראים כמו גבעה אחת — כמה זמן צריך להקליט כדי להפריד?`,
      takeaway: R`רוחב הפיק המרכזי של חלון מלבני הוא $\frac{2}{T}$. כדי להפריד בין תדרים במרחק $\Delta f$ נדרש $T_{\min} = \frac{2}{\Delta f}$.`,
      steps: [
        {
          type: "sim", sim: "windowing", init: { f1: 5.0, f2: 5.8, a2: 1.0, T: 1.0, win: "rect", db: false }, lock: ["win", "f2", "a2", "db"],
          caption: R`ב-$T=1\,\mathrm{s}$ רוחב הפיק הוא $2\,\mathrm{Hz} > 0.8\,\mathrm{Hz}$, לכן שני התדרים מתמזגים! האריכו את $T$ וראו אותם נפרדים.`
        },
        {
          type: "challenge", sim: "windowing",
          goal: R`הגדילו את אורך החלון $T$ (מלבני) עד שרוחב הפיק המרכזי $2/T$ יהיה קטן או שווה למרווח $0.8\,\mathrm{Hz}$!`,
          init: { f1: 5.0, f2: 5.8, a2: 1.0, T: 1.0, win: "rect", db: false }, lock: ["win", "f2", "a2", "db"],
          solution: { f1: 5.0, f2: 5.8, a2: 1.0, T: 2.5, win: "rect", db: false },
          check: (s) => s.resolvedEqual,
          hint: R`צריך $\frac{2}{T} \le 0.8 \implies T \ge 2.5\,\mathrm{s}$.`
        },
        { type: "question", id: "ft-05" }
      ]
    },
    {
      id: "ft-L2", module: "ft", skills: ["ft-window"],
      title: "להציל רכיב תקלה חלש שנבלע בפיקים הצדיים!",
      tagline: "תרגול 2 סעיף 2.4 + הרצאה 4 — מעבר ממלבני ל-Hanning/Hamming",
      hook: R`רכיב תקלה חלש ($0.02$, כ-$-34\,\mathrm{dB}$) יושב ב-$7.25\,\mathrm{Hz}$ ליד קוסינוס חזק ב-$5\,\mathrm{Hz}$. הוא רחוק מהפיק המרכזי — אז למה לא רואים אותו בחלון מלבני?`,
      takeaway: R`הפיקים הצדיים של החלון המלבני (כ-$-23\,\mathrm{dB}$ ב-$7.25\,\mathrm{Hz}$) בולעים את הרכיב החלש ($-34\,\mathrm{dB}$)! חלון <strong>Hanning</strong> או <strong>Hamming</strong> מנחית את הזליגה וחושף את התקלה מיד.`,
      steps: [
        {
          type: "sim", sim: "windowing", init: { f1: 5.0, f2: 7.25, a2: 0.02, T: 2.0, win: "rect", db: true }, lock: ["T", "f2", "a2", "db"],
          caption: R`הקו האדום המקווקו מסמן את $7.25\,\mathrm{Hz}$ — אבל בחלון מלבני הוא נבלע לגמרי תחת הפיקים הצדיים! החליפו את סוג החלון ל-Hanning או Hamming וראו את השיא צץ!`
        },
        {
          type: "challenge", sim: "windowing",
          goal: R`החליפו לחלון לא-מלבני (Hanning או Hamming) כדי לחשוף את שיא הרכיב החלש ב-$7.25\,\mathrm{Hz}$.`,
          init: { f1: 5.0, f2: 7.25, a2: 0.02, T: 2.0, win: "rect", db: true }, lock: ["T", "f2", "a2", "db"],
          solution: { f1: 5.0, f2: 7.25, a2: 0.02, T: 2.0, win: "hanning", db: true },
          check: (s) => s.win === "hanning" || s.win === "hamming",
          hint: R`בחרו "האנינג" או "האמינג" בתפריט סוג החלון.`
        },
        { type: "question", id: "ft-07" }
      ]
    },

    /* ---------- MODULE 4: SAMPLING & ALIASING ---------- */
    {
      id: "samp-L1", module: "sampling", skills: ["samp-fold"],
      title: "אשליית ההתחזות: איך 85 Hz מתחזה ל-15 Hz?",
      tagline: "תרגול 3 + הרצאה 5 — תדר נייקוויסט וקיפול ספקטרלי",
      hook: R`דוגמים קוסינוס של $85\,\mathrm{Hz}$ בקצב $100\,\mathrm{Hz}$. קצב הדגימה גדול מהתדר ($100 > 85$) — אז למה בכל זאת מופיע תדר מזויף של $15\,\mathrm{Hz}$?`,
      takeaway: R`סף ההתחזות הוא תדר נייקוויסט <strong>$f_s/2$</strong>, לא $f_s$! כדי לחשוף $85\,\mathrm{Hz}$ ללא התחזות חובה לדגום ב-$f_s > 170\,\mathrm{Hz}$.`,
      steps: [
        {
          type: "predict",
          prompt: R`קוסינוס בתדר $85\,\mathrm{Hz}$ נדגם ב-$f_s = 100\,\mathrm{Hz}$. באיזה תדר הוא יופיע לאחר הדגימה?`,
          options: [R`$85\,\mathrm{Hz}$ (כי $85 < 100$)`, R`$15\,\mathrm{Hz}$ ($|100 - 85|$)`, R`$35\,\mathrm{Hz}$ ($85 - 50$)`, R`$0\,\mathrm{Hz}$`],
          correctIndex: 1,
          reveal: R`<strong>$15\,\mathrm{Hz}$!</strong> נייקוויסט הוא $50\,\mathrm{Hz}$, ו-$85\,\mathrm{Hz}$ מתקפל אל $|100 - 85| = 15\,\mathrm{Hz}$.`
        },
        {
          type: "sim", sim: "dft", init: { fIn: 85, wave: "cos", fs: 100, T: 1.0, pad: 1 }, lock: ["fIn", "wave", "T", "pad"],
          caption: R`הגל הכחול הדק הוא $85\,\mathrm{Hz}$, הנקודות האדומות הן הדגימות, והגל הטורקיז הוא $15\,\mathrm{Hz}$ — עובר <strong>בדיוק</strong> דרך כל נקודת דגימה!`
        },
        {
          type: "challenge", sim: "dft",
          goal: R`העלו את קצב הדגימה $f_s$ עד ש-$85\,\mathrm{Hz}$ יידגם <strong>ללא התחזות</strong> ($f_{\mathrm{obs}} = 85\,\mathrm{Hz}$).`,
          init: { fIn: 85, wave: "cos", fs: 100, T: 1.0, pad: 1 }, lock: ["fIn", "wave", "T", "pad"],
          solution: { fIn: 85, wave: "cos", fs: 200, T: 1.0, pad: 1 },
          check: (s) => !s.aliased && !s.exactNyquist && near(s.fObs, 85, 0.5),
          hint: R`צריך $f_s > 2\cdot 85 = 170\,\mathrm{Hz}$, למשל $f_s = 180$ או $200\,\mathrm{Hz}$.`
        },
        { type: "question", id: "samp-03" }
      ]
    },
    {
      id: "samp-L2", module: "sampling", skills: ["samp-fold", "samp-aa"],
      title: "מה קורה בדיוק על נייקוויסט (f_s = 2f)? סינוס מול קוסינוס!",
      tagline: "תרגול 3 סעיף 1.5.3 — ההוכחה למה חייב אי-שוויון חזק",
      hook: R`דוגמים גל בתדר $60\,\mathrm{Hz}$ בדיוק בקצב $f_s = 120\,\mathrm{Hz}$. אם זה קוסינוס רואים פיק בגובה $1$, אבל אם זה סינוס — האות נעלם לגמרי!`,
      takeaway: R`ב-$f_s = 2f$ הדוגם פוגע בדיוק באפסים של $\sin(2\pi f t_n)=\sin(\pi n)=0$, ולכן $X[k]\equiv 0$. לכן תמיד דורשים אי-שוויון <strong>חזק</strong> $f_s > 2f_{\max}$!`,
      steps: [
        {
          type: "sim", sim: "dft", init: { fIn: 60, wave: "cos", fs: 120, T: 1.0, pad: 1 }, lock: ["fIn", "fs", "T", "pad"],
          caption: R`עבור $\cos(2\pi\cdot 60t)$ ב-$f_s=120\,\mathrm{Hz}$, הנקודות קופצות $+1, -1, +1, -1$ ומופיע פיק אחד בגובה $1$ ב-$k=60$. עכשיו החליפו את צורת הגל ל-$\sin$!`
        },
        {
          type: "challenge", sim: "dft",
          goal: R`החליפו את צורת הגל ל-$\sin$ ב-$f=60\,\mathrm{Hz},\; f_s=120\,\mathrm{Hz}$ כדי לראות את כל הדגימות וה-DFT מתאפסים!`,
          init: { fIn: 60, wave: "cos", fs: 120, T: 1.0, pad: 1 }, lock: ["fIn", "fs", "T", "pad"],
          solution: { fIn: 60, wave: "sin", fs: 120, T: 1.0, pad: 1 },
          check: (s) => s.wave === "sin" && s.exactNyquist,
          hint: R`בחרו sin(2π f t) בתפריט צורת הגל.`
        },
        { type: "question", id: "dft-06" }
      ]
    },

    /* ---------- MODULE 5: DFT & ZERO-PADDING ---------- */
    {
      id: "dft-L1", module: "dft", skills: ["dft-bins"],
      title: "ציר המראה ב-DFT: למה בן הזוג של k=15 הוא 85 ולא 35?",
      tagline: "תרגול 3 סעיף 1.1 + הרצאה 6 — מיפוי בינים וסימטריה צמודה",
      hook: R`עבור $N=100$ דגימות, הפיק החיובי הוא ב-$k=15$. המראה היא ב-$k_{\mathrm{N}}=50$. אינטואיטיבית הרבה סטודנטים עונים $50-15=35$ — אבל המראה משקפת לצד השני!`,
      takeaway: R`המרחק של $k$ מהמראה $N/2$ הוא $N/2 - k$, ולכן ההשתקפות בצד השני היא $N/2 + (N/2 - k) = \mathbf{N - k}$!`,
      steps: [
        {
          type: "sim", sim: "dft", init: { fIn: 15, wave: "cos", fs: 100, T: 1.0, pad: 1 }, lock: ["wave", "fs", "T", "pad"],
          caption: R`הקו האדום המקווקו הוא נייקוויסט ($k=50$). הפיק הכחול ב-$k=15$ משתקף בדיוק לפיק הטורקיז ב-$k=100-15=85$. הזיזו את $f_{\mathrm{in}}$ וראו שתמיד $k + k_{\mathrm{mirror}} = N$!`
        },
        {
          type: "challenge", sim: "dft",
          goal: R`כוונו את $f_{\mathrm{in}}$ כך שהפיקים יישבו בדיוק ב-$k=25$ וב-$k_{\mathrm{mirror}}=75$ (עבור $N=100, f_s=100\,\mathrm{Hz}$).`,
          init: { fIn: 15, wave: "cos", fs: 100, T: 1.0, pad: 1 }, lock: ["wave", "fs", "T", "pad"],
          solution: { fIn: 25, wave: "cos", fs: 100, T: 1.0, pad: 1 },
          check: (s) => s.kPeak === 25 && s.kMirror === 75,
          hint: R`כאשר $\Delta f = 1\,\mathrm{Hz}$, כדי לקבל $k=25$ צריך $f_{\mathrm{in}} = 25\,\mathrm{Hz}$.`
        },
        { type: "question", id: "dft-01" }
      ]
    },
    {
      id: "dft-L2", module: "dft", skills: ["dft-pad"],
      title: "ריפוד באפסים מול הקלטה ארוכה מול קצב דגימה",
      tagline: "תרגול 3 סעיף 1.4 + הרצאה 6 — השוואת 3 הכפתורים של ה-DFT",
      hook: R`יש לך התחזות של $85\,\mathrm{Hz}$ ב-$f_s=100\,\mathrm{Hz}$. האם ריפוד באפסים ל-$L=400$ או הקלטה ארוכה $T=2\,\mathrm{s}$ יצילו אותך?`,
      takeaway: R`<strong>ריפוד באפסים</strong> משנה רק את רשת התצוגה ($\Delta f_{\mathrm{pad}}=f_s/L$). <strong>הקלטה ארוכה $T$</strong> משפרת רזולוציה ($1/T$) אך לא נייקוויסט. רק <strong>הגדלת $f_s$</strong> פותרת התחזות!`,
      steps: [
        {
          type: "sim", sim: "dft", init: { fIn: 85, wave: "cos", fs: 100, T: 1.0, pad: 1 }, lock: ["fIn", "wave", "fs"],
          caption: R`נסו לשנות ריפוד ל-×4 ($L=400$) וגם $T$ ל-$2.0\,\mathrm{s}$ — שימו לב שתדר הנייקוויסט ($50\,\mathrm{Hz}$) והתדר הנצפה ($15\,\mathrm{Hz}$) <strong>לא משתנים בכלל</strong>!`
        },
        {
          type: "challenge", sim: "dft",
          goal: R`שפרו את <strong>הרזולוציה האמיתית</strong> ל-$1/T = 0.50\,\mathrm{Hz}$ (ללא ריפוד באפסים, כלומר $\text{pad}=1$).`,
          init: { fIn: 85, wave: "cos", fs: 100, T: 1.0, pad: 4 }, lock: ["fIn", "wave", "fs"],
          solution: { fIn: 85, wave: "cos", fs: 100, T: 2.0, pad: 1 },
          check: (s) => near(s.df, 0.5, 0.01) && s.pad === 1,
          hint: R`החזירו ריפוד ל-×1 והגדילו את משך ההקלטה $T$ ל-$2.0\,\mathrm{s}$!`
        },
        { type: "question", id: "dft-05" }
      ]
    }
  ];
})();
