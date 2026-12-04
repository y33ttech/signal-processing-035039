/* ==========================================================================
   Step-by-Step Exam Working Flows (Archetypes T1–T8) + MCQ Verification Matrix
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.workflows = [
    {
      id: "T1", module: "signals",
      title: "תדר בסיס (GCD), פעימות ופאזורים",
      cues: R`סכום סינוסים/קוסינוסים, "האם מחזורי?", $f_0, T_0$, פעימות, פאזה, משרעת מאוחדת`,
      anchors: "תרגול 1 תרגילים 1–2",
      steps: [
        R`<strong>התעלמו מקבוע DC:</strong> איבר קבוע $C$ לא משנה את המחזוריות (רק תורם $c_0=C$).`,
        R`<strong>חלצו תדירויות בהרץ $f_i$:</strong> מתוך $\cos(2\pi f_i t)$ קראו $f_i$; מתוך $\cos(\omega_i t)$ חלקו ב-$2\pi$.`,
        R`<strong>בדיקת רציונליות:</strong> אם קיים יחס $f_i/f_j$ אי-רציונלי (כגון $\sqrt{2}$ או $\pi$) $\implies$ האות <strong>אינו מחזורי</strong>!`,
        R`<strong>שיטת GCD:</strong> הציגו $f_i = n_i / D$ במכנה משותף $D$, וקבלו $f_0 = \mathrm{GCD}(n_1,\dots)/D$ ו-$T_0 = 1/f_0$.`,
        R`<strong>פעימות בין $f_1 < f_2$:</strong> $f_c = \frac{f_1+f_2}{2}$, $f_m = \frac{f_2-f_1}{2}$, <strong>קצב שיאי המעטפת $= 2f_m = f_2 - f_1$</strong>.`,
        R`<strong>שני איברים באותו תדר עם פאזה:</strong> פרקו בעזרת $\sin(\alpha+\beta)$ לצורה $A\cos+B\sin$; התדר נשאר $f$, המשרעת היא $\sqrt{A^2+B^2}$.`
      ],
      miniExample: R`$4+\cos(2\pi\cdot 1.5t)+\sin(2\pi\cdot 2.5t) \implies f_1=\frac{3}{2},\; f_2=\frac{5}{2} \implies f_0=\frac{\mathrm{GCD}(3,5)}{2}=0.5\,\mathrm{Hz},\; T_0=2\,\mathrm{s}$, וקצב הפעימות $2.5-1.5=1\,\mathrm{Hz}$.`,
      sanityCheck: R`בדקו שכל $f_i / f_0$ הוא מספר שלם, ושלשלישיית השלמים אין מחלק משותף גדול מ-1!`
    },
    {
      id: "T2", module: "fs",
      title: "מקדמי טור פורייה, סימטריה ופרסוול",
      cues: R`אות מחזורי מפוצל ($0\le t < T/2$), "חשב $a_n/b_n/c_k$", "אילו הרמוניות מתאפסות?", פרסוול`,
      anchors: "מועד א' Q1, מועד ב' Q1, Prep Q1–Q2",
      steps: [
        R`<strong>שרטטו מחזור אחד</strong> והמשיכו אותו שמאלה אל $[-T/2, T/2]$.`,
        R`<strong>בדקו 3 סימטריות לפני אינטגרל:</strong> ממוצע ($a_0=0$?), זוגיות ($b_n=0$?) או אי-זוגיות ($a_0=a_n=0$ — כמו מועד ב' Q1!), ואנטי-סימטריית חצי-מחזור $x(t+T/2)=-x(t)$ (כל הזוגיות $0$!).`,
        R`<strong>כתבו במפורש:</strong> $f_0 = 1/T$, $\omega_0 = 2\pi/T$.`,
        R`<strong>בצעו את האינטגרל</strong> (אם סימטרי, כפלו ב-2 על $[0,T/2]$). לפונקציות ליניאריות השתמשו בתבניות האינטגרציה בחלקים.`,
        R`<strong>פשטו את $(-1)^n$:</strong> הפרידו במפורש בין $n$ אי-זוגי ($1-(-1)^n=2$) ל-$n$ זוגי ($1-(-1)^n=0$).`,
        R`<strong>פרסוול / אנרגיה:</strong> חשבו בזמן! $P=\frac{1}{T}\int_T |x(t)|^2\,dt$, $E_T = T\cdot P$.`
      ],
      miniExample: R`גל מרובע $\pm A$ אי-זוגי: $a_n=0$ לכל $n$; $b_n = \frac{4A}{\pi n}$ לאי-זוגיים ו-$0$ לזוגיים.`,
      sanityCheck: R`לגל מרובע $\pm A$: $P=A^2$, וההספק בהרמוניה הראשונה הוא $\frac{1}{2}b_1^2 = \frac{8}{\pi^2}A^2 \approx 0.81 A^2 < P$.`
    },
    {
      id: "T3", module: "ft",
      title: "התמרת פורייה ליניארית, הזזה ו-X(0)",
      cues: R`$e^{-at}u(t)$, $\delta(t-t_0)$, "חשב $X(f)$", "חשב $X(0)$"`,
      anchors: "מועד א' Q2, מועד ב' Q2",
      steps: [
        R`<strong>פרקו לאיברים אלמנטריים</strong> לפי ליניאריות.`,
        R`<strong>התמירו כל איבר בתחום $f$ (הרץ):</strong> $A e^{-at}u(t)\to\frac{A}{a+j2\pi f}$, $B\delta(t-t_0)\to B e^{-j2\pi f t_0}$ (זהירות סימן: $t+t_0 \Rightarrow e^{+j2\pi f t_0}$!).`,
        R`<strong>עבור $X(0)$:</strong> הציבו $f=0$ — כל $j2\pi f$ נעלם וכל $e^0=1$, כך ש-$\frac{A}{a+j2\pi f}\to\frac{A}{a}$ ו-$B e^{-j2\pi f t_0}\to B$.`,
        R`<strong>אמתו עם השטח בזמן:</strong> $X(0) = \int_{-\infty}^{\infty} x(t)\,dt$.`
      ],
      miniExample: R`$3e^{-2t}u(t)-2e^{-5t}u(t)+4\delta(t-1) \implies X(f)=\frac{3}{2+j2\pi f}-\frac{2}{5+j2\pi f}+4e^{-j2\pi f} \implies X(0)=1.5-0.4+4=5.1$.`,
      sanityCheck: R`עבור אות ממשי, $X(0)$ חייב לצאת <strong>מספר ממשי טהור</strong> ושווה בדיוק לשטח $\int x(t)\,dt$!`
    },
    {
      id: "T4", module: "ft",
      title: "קונבולוציה, מסרק הלמים וחלונות sinc",
      cues: R`מלבן $u(t)-u(t-B)$, קונבולוציה $x*h$, רכבת פולסים, מסרק הלמים, כפל בחלון, רוחב פיק $\mathrm{sinc}$, דציבל dB`,
      anchors: "תרגול 2, Prep Q3–Q4",
      steps: [
        R`<strong>קונבולוציה בזמן $y=x*h$:</strong> מצאו $X(f)$ ו-$H(f)$ וכפלו $Y(f)=X(f)H(f)$ (אין $1/(2\pi)$!).`,
        R`<strong>רכבת פולסים ($A,B,T$):</strong> מרווח קווים $f_0=1/T$, גובה $c_k=\frac{AB}{T}\mathrm{sinc}(kB/T)$, אפסים בהרץ $f=\pm m/B$ (תלוי רק ב-$B$, לא ב-$T$!).`,
        R`<strong>מסרק הלמים $\sum\delta(t-nT_s)$:</strong> בתדר מרווח $1/T_s$ וגם גובה $1/T_s$.`,
        R`<strong>כפל בחלון מלבני $T$:</strong> $X(f)=\frac{T}{2}[\mathrm{sinc}((f-f_0)T)+\mathrm{sinc}((f+f_0)T)]$. רוחב פיק מרכזי $=2/T$, אפסים ב-$f_0\pm 1/T$.`,
        R`<strong>הפרדת שני תדרים (אמפליטודה דומה):</strong> דורשים $\frac{2}{T}\le |f_2-f_1| \implies T_{\min}=\frac{2}{|f_2-f_1|}$.`,
        R`<strong>רכיב חלש ליד חזק:</strong> חשבו $20\log_{10}(A_{\mathrm{weak}}/A_{\mathrm{strong}})$ והשוו לפיק הצדי של מלבן ($-13\,\mathrm{dB}$ ראשון, $|\mathrm{sinc}(\Delta f\cdot T)|$ בנקודה). אם נבלע $\implies$ עוברים ל-Hanning/Hamming.`
      ],
      miniExample: R`פולס $A=2, B=0.2\,\mathrm{s}, T=1\,\mathrm{s}$: $c_0=0.4$, אפס ראשון ב-$5\,\mathrm{Hz}$ ($k=5$). כשהופכים $T=2\,\mathrm{s}$: $c_0=0.2$, מרווח $0.5\,\mathrm{Hz}$, האפס נשאר ב-$5\,\mathrm{Hz}$ ($k=10$).`,
      sanityCheck: R`בדיקה מהירה: מלבן רחב יותר בזמן $\implies$ פיק $\mathrm{sinc}$ צר יותר וגבוה יותר בתדר!`
    },
    {
      id: "T5", module: "sampling",
      title: "פירוק טריגונומטרי וקיפול ספקטרלי (Aliasing)",
      cues: R`$\cos(\cdot)\cos(\cdot)$, $\sin(\cdot)\cos^2(\cdot)$, קצב דגימה $f_s$, "מהן תדירויות הקיפול?"`,
      anchors: "מועד א' Q3(a–c), מועד ב' Q3(a–c), Prep Q5",
      steps: [
        R`<strong>פרקו כל חזקה ומכפלה לסכום סינוסים/קוסינוסים טהורים</strong> (קודם $\cos^2\theta=\frac{1+\cos 2\theta}{2}$, ואז מכפלה-לסכום).`,
        R`<strong>רשמו את כל התדרים בהרץ $f_i$</strong> (אל תשכחו לחלק ב-$2\pi$ אם נתון $300\pi t$!).`,
        R`<strong>חשבו את תדר נייקוויסט:</strong> $f_{\mathrm{N}} = f_s / 2$.`,
        R`<strong>קפלו כל $f_i > f_{\mathrm{N}}$:</strong> מצאו שארית $r = f_i \bmod f_s \in [0, f_s)$. אם $r \le f_s/2$ אז $f_{\mathrm{alias}}=r$; אם $r > f_s/2$ אז $f_{\mathrm{alias}}=f_s-r$.`,
        R`<strong>בדקו התנגשות (חפיפה):</strong> האם שני תדרים שונים נפלו על אותו $f_{\mathrm{alias}}$?`
      ],
      miniExample: R`$\cos(2\pi\cdot 1900t)\cos(2\pi\cdot 500t) \to 1400, 2400\,\mathrm{Hz}$. ב-$f_s=3000$ ($f_{\mathrm{N}}=1500$): $1400$ נשאר, $2400\to |3000-2400|=600\,\mathrm{Hz}$.`,
      sanityCheck: R`וודאו תמיד: (1) $0 \le f_{\mathrm{alias}} \le f_s/2$; (2) או $f_i + f_{\mathrm{alias}}$ או $|f_i - f_{\mathrm{alias}}|$ הוא כפולה שלמה של $f_s$!`
    },
    {
      id: "T6", module: "sampling",
      title: "תדרים אפשריים, הורדת קצב, פסי רעש ו-Anti-Aliasing",
      cues: R`"אילו תדרים אפשריים?", הורדת קצב (Downsampling), פס רעש חופף, מסנן Anti-Aliasing ($f_c, B, A$)`,
      anchors: "Prep Q6–Q7, תרגול 3, הרצאה 5",
      steps: [
        R`<strong>מקורות אפשריים לפיק $p$:</strong> הציבו $m=0,1,2,\dots$ ב-$f_{\mathrm{possible}} = |m f_s \pm p|$ $\implies p,\; f_s-p,\; f_s+p,\; 2f_s-p,\dots$`,
        R`<strong>הורדת קצב פי $M$ ללא סינון:</strong> שלב 1 קפלו עם $f_{s1}$; שלב 2 קפלו עם $f_{s2} = f_{s1}/M$ אל $[0, f_{s2}/2]$.`,
        R`<strong>קיפול פס רעש $[f_a, f_b]$:</strong> פצלו את הפס בכל כפולה של $f_s/2$ שבתוכו, קפלו את קצות כל תת-קטע אל $[0, f_s/2]$, אחדו וחתכו עם פסי האות!`,
        R`<strong>תכן Anti-Aliasing:</strong> חשבו $f_{\mathrm{stop}} = f_c\cdot 2^{A/B}$. קונסרבטיבי: $f_s > 2f_{\mathrm{stop}}$; ללא התחזות עד $f_c$: $f_s > f_{\mathrm{stop}} + f_c$.`
      ],
      miniExample: R`רעש $[400,600]\,\mathrm{Hz}$ ב-$f_s=500\,\mathrm{Hz}$: מפצלים ב-$500$ $\implies [400,500]\to [0,100]$ ו-$[500,600]\to [0,100]$. חפיפה עם אות $[80,120]$ היא $[80,100]$ (רוחב $20\,\mathrm{Hz}$).`,
      sanityCheck: R`בפסי תדרים: לעולם אל תקפלו רק קצוות בלי לבדוק אם כפולה של $f_s/2$ יושבת בתוך הפס!`
    },
    {
      id: "T7", module: "dft",
      title: "פענוח גרף DFT, בינים, השתקפות וריפוד באפסים",
      cues: R`$N$ דגימות, גרף $|X[k]|$, בינים $k$, בן זוג $N-k$, ריפוד באפסים, הקלטה $2T$, $f_s=2f$`,
      anchors: "תרגול 3, הרצאה 6",
      steps: [
        R`<strong>משולש הפרמטרים:</strong> $T = N/f_s$, $\Delta f = 1/T = f_s/N$, נייקוויסט $f_{\mathrm{N}}=f_s/2 \leftrightarrow k_{\mathrm{N}}=N/2$.`,
        R`<strong>המרת בין $\leftrightarrow$ הרץ:</strong> $f_k = k\Delta f = k/T$ \; $\Longleftrightarrow$ \; $k = f_k\cdot T = f_k/\Delta f$.`,
        R`<strong>בן הזוג הסימטרי (מראה):</strong> $k_{\mathrm{mirror}} = N - k$ (התדר השלילי $-f_k$ מוסט ב-$f_s$).`,
        R`<strong>תבנית הוכחה אלגברית:</strong> $\cos(2\pi(f_s-f)\frac{n}{f_s})=\cos(2\pi n - 2\pi f\frac{n}{f_s})=\cos(2\pi f\frac{n}{f_s})$.`,
        R`<strong>בדיקת 3 השינויים:</strong> ריפוד ($N\to L$) $\Rightarrow k_{\mathrm{new}}=f/(f_s/L)$, רזולוציה ונייקוויסט ללא שינוי; הקלטה $2T \Rightarrow$ רזולוציה פי 2, נייקוויסט ללא שינוי; $2f_s \Rightarrow$ נייקוויסט פי 2 (פותר התחזות!), רזולוציה ללא שינוי.`
      ],
      miniExample: R`$N=100, f_s=100\,\mathrm{Hz}$, פיק ב-$k=15$: $f_{15}=15\,\mathrm{Hz}$, מראה ב-$k=85$. בריפוד ל-$L=400$: $k=60, 340$ (עדיין לא מכריע בין $15$ ל-$85\,\mathrm{Hz}$!).`,
      sanityCheck: R`וודאו תמיד שסכום שני בינים סימטריים שווה ל-$N$ (או ל-$L$ אחרי ריפוד): $k + k_{\mathrm{mirror}} = N$!`
    },
    {
      id: "T8", module: "dft",
      title: "מטריצת אימות מהירה לשאלות רב-ברירה",
      cues: R`"בחר את הטענות הנכונות", "איזה משפט אינו נכון?"`,
      anchors: "מועד א'/ב' Q3(d), שאלות חזרה מהרצאות 2–6",
      steps: [
        R`<strong>חפשו $f_s$ מול $f_s/2$:</strong> כל משפט שאומר "קיפול מעל $f_s$" או "מסנן Anti-Aliasing חוסם מעל $f_s$" הוא <strong>שקרי</strong>!`,
        R`<strong>חפשו אי-שוויון חזק:</strong> $f_s = 2f_{\max}$ לא מבטיח שחזור (סינוס נעלם!).`,
        R`<strong>חפשו ריפוד באפסים:</strong> הטענה הנכונה היחידה היא "תמונה חלקה יותר / יותר בינים בתצוגה". "מגדיל רזולוציה" או "מונע התחזות" = <strong>שקרי</strong>!`,
        R`<strong>חפשו דואליות DFT:</strong> דגימה בזמן $\Rightarrow$ מחזוריות בתדר; מקטע סופי (מחזוריות בזמן) $\Rightarrow$ בדידות בתדר.`,
        R`<strong>שימו לב לניסוח:</strong> האם שואלים "איזה משפט <strong>נכון</strong>", "בחר את <strong>כל</strong> הנכונים", או "איזה משפט <strong>אינו</strong> נכון"?`
      ],
      miniExample: R`מועד א' Q3(d): טענות 1 ו-4 נכונות (אותות שונים נראים זהים; קיפול מתרחש מעל $f_s/2$ גם כש-$f_s>f_{\max}$). טענות 2 ו-3 שגויות (הן כתבו $f_s$ במקום $f_s/2$!).`,
      sanityCheck: R`בדקו כל טענה בעזרת דוגמה נגדית אחת (כמו $85\,\mathrm{Hz}$ ב-$f_s=100\,\mathrm{Hz}$)!`
    }
  ];

  SP.mcqMatrix = [
    { claim: R`קיפול ספקטרלי יכול לגרום לשני אותות שונים להיראות זהים לאחר דגימה`, ok: true,  why: R`$15\,\mathrm{Hz}$ ו-$85\,\mathrm{Hz}$ ב-$f_s=100\,\mathrm{Hz}$ נותנים בדיוק אותם $x[n]$.` },
    { claim: R`קיפול ספקטרלי גורם לאיבוד מידע בלתי הפיך`, ok: true,  why: R`לאחר הדגימה אף אלגוריתם מתמטי אינו יכול להפריד בין $p$ ל-$f_s-p$.` },
    { claim: R`קיפול מתרחש מעל $f_s/2$, לכן גם אם $f_s > f_{\max}$ עלול להתרחש קיפול`, ok: true,  why: R`אם $f_s/2 < f_{\max} < f_s$ יש קיפול למרות ש-$f_s > f_{\max}$.` },
    { claim: R`כל עוד כל תדרי האות קטנים מ-$f_s$, לא יתרחש קיפול`, ok: false, why: R`נדרש קטן מ-<strong>$f_s/2$</strong>, לא מ-$f_s$!` },
    { claim: R`מסנן Anti-Aliasing חוסם תדרים מעל $f_s$ / מגביר תדרים גבוהים`, ok: false, why: R`הוא מסנן <strong>מעביר נמוכים</strong> שמונע תדרים מעל <strong>$f_s/2$</strong> לפני הדגימה.` },
    { claim: R`אם האות מחזורי בזמן, קיפול ספקטרלי אינו יכול להתרחש`, ok: false, why: R`אין קשר — כל קוסינוס מחזורי עם $f > f_s/2$ עובר קיפול.` },
    { claim: R`ה-DFT הוא בדיד בתדר בגלל שהאות המקורי בזמן בדיד`, ok: false, why: R`הפוך! בדידות בזמן $\Rightarrow$ מחזוריות בתדר; אורך סופי $\Rightarrow$ בדידות בתדר.` },
    { claim: R`ריפוד באפסים מגדיל את כושר ההבחנה (רזולוציה) בתדר או מונע התחזות`, ok: false, why: R`ריפוד באפסים רק צופף את רשת התצוגה (אינטרפולציה). רזולוציה נקבעת רק מ-$1/T$.` },
    { claim: R`התמרת פורייה של קוסינוס היא סינוס`, ok: false, why: R`היא זוג הלמים $\frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$. סינוס וקוסינוס נבדלים בתדר רק בפאזה.` }
  ];
})();
