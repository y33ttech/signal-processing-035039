/* ==========================================================================
   Curriculum, Skills, Full Definitions & Formula Compendium (035039 up to DFT)
   Use R`...` (String.raw) for all strings containing LaTeX math.
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.skills = [
    { id: "sig-gcd",    module: "signals",  name: "תדר בסיס ומחזוריות (GCD)" },
    { id: "sig-beats",  module: "signals",  name: "פעימות, פאזורים וזליגת קיטום" },
    { id: "fs-sym",     module: "fs",       name: "סימטריה והרמוניות בטור פורייה" },
    { id: "fs-calc",    module: "fs",       name: "חישוב מקדמי פורייה ופרסוול" },
    { id: "ft-pairs",   module: "ft",       name: "התמרת פורייה, הזזה ו-X(0)" },
    { id: "ft-window",  module: "ft",       name: "מסרק הלמים, קונבולוציה וחלונות sinc" },
    { id: "samp-fold",  module: "sampling", name: "פירוק טריגונומטרי וקיפול ספקטרלי" },
    { id: "samp-aa",    module: "sampling", name: "תדרים אפשריים, הורדת קצב ו-Anti-Aliasing" },
    { id: "dft-bins",   module: "dft",      name: "מיפוי בינים וציר המראה ב-DFT" },
    { id: "dft-pad",    module: "dft",      name: "ריפוד באפסים, רזולוציה ומקרה f_s=2f" }
  ];

  SP.modules = [
    {
      id: "signals", num: 1, sim: "beats", arch: "T1",
      title: "אותות מחזוריים, תדר בסיס ופעימות",
      source: "הרצאה 1 + תרגול 1",
      intro: R`איך קובעים אם סכום של גלים הוא מחזורי, מהו תדר הבסיס $f_0$ בשיטת ה-$\mathrm{GCD}$, למה קצב הפעימות הוא $2f_m$ ולא $f_m$, ומה קורה כשקוטמים $1.1$ מחזורים.`,
      intuition: {
        picture: R`<p>תדמיינו שני רצים על מסלול מעגלי בקצבים $f_1$ ו-$f_2$. הם ייפגשו שוב בדיוק בנקודת ההתחלה רק אם יחס הקצבים $f_1/f_2$ הוא <strong>רציונלי</strong>. הזמן עד הפגישה המשותפת הראשונה הוא $T_0$, ותדר הפגישות הוא $f_0 = 1/T_0$.</p>
          <p>כששני התדרים קרובים מאוד, הגלים מתאבכים לסירוגין בונה והורסת ויוצרים <strong>פעימות</strong>: גל מהיר בתדר הנושא $f_c=\frac{f_1+f_2}{2}$ העטוף במעטפת איטית בתדר $f_m=\frac{|f_2-f_1|}{2}$ — אבל האוזן והחיישן מרגישים <strong>שני שיאים</strong> בכל מחזור מעטפת, לכן קצב הפעימות הוא $2f_m = |f_2-f_1|$!</p>`,
        tryIt: R`במעבדת הפעימות, כוונו $f_1=6\,\mathrm{Hz}$ ו-$f_2=10\,\mathrm{Hz}$ וראו שיא מעטפת כל $0.25\,\mathrm{s}$ (קצב $4\,\mathrm{Hz}$), ואז שניו את אורך הקיטום ל-$1.1$ מחזורים כדי לראות זליגת תדרים.`
      },
      definitions: [
        { title: "סיווג אותות (הרצאה 1)", html: R`<ul>
          <li><strong>רציף</strong> $x(t)$ מול <strong>דגום</strong> $x[n]=x(n\Delta)$ כאשר $\Delta=1/f_s$.</li>
          <li><strong>דטרמיניסטי</strong>: מחזורי ($x(t+T_0)=x(t)$), כמעט-מחזורי (יחס תדרים אי-רציונלי, כמו $\sqrt{2}$ או $\pi$), או טרנזיינטי (דועך ל-0, אנרגיה סופית $E=\int|x(t)|^2dt<\infty$).</li>
          <li><strong>פונקציית הלם דיראק</strong> $\delta(t)$: שטח $1$, ותכונת הדגימה $\int g(t)\delta(t-t_0)\,dt = g(t_0)$.</li>
        </ul>` },
        { title: "תדר בסיס בשיטת GCD (תרגול 1)", html: R`<p>לסכום תדרים רציונליים $f_i = n_i / D$ (מכנה משותף $D$):</p>
          $$f_0 = \frac{\mathrm{GCD}(n_1,n_2,\dots)}{D}, \qquad T_0 = \frac{1}{f_0}$$
          <p>קבוע DC ($C + x(t)$) <strong>אינו משנה</strong> את המחזוריות — הוא רק תורם $c_0 = C$.</p>` },
        { title: "פעימות ופאזורים באותו תדר", html: R`<ul>
          <li>$\cos(\omega_1 t)+\cos(\omega_2 t)=2\cos(\omega_c t)\cos(\omega_m t)$ עם $f_c=\frac{f_1+f_2}{2}$, $f_m=\frac{|f_2-f_1|}{2}$.</li>
          <li><strong>קצב שיאי המעטפת (פעימות):</strong> $f_{\mathrm{beat}} = 2f_m = |f_2 - f_1|$.</li>
          <li><strong>חיבור באותו תדר:</strong> $A\cos(\omega t)+B\sin(\omega t)=R\cos(\omega t-\varphi)$ עם $R=\sqrt{A^2+B^2}$ — התדר אינו משתנה!</li>
        </ul>` }
      ],
      formulas: [
        { name: "תדר בסיס (GCD)", tex: R`f_0 = \frac{\mathrm{GCD}(n_1,\dots,n_m)}{D},\quad T_0 = \frac{1}{f_0}` },
        { name: "תדר נושא ומעטפת", tex: R`f_c = \frac{f_1+f_2}{2},\quad f_m = \frac{|f_2-f_1|}{2},\quad f_{\mathrm{beat}} = 2f_m = |f_2-f_1|` },
        { name: "משרעת מאוחדת באותו תדר", tex: R`R = \sqrt{A^2+B^2}` }
      ],
      traps: [
        R`קצב שיאי המעטפת הוא $2f_m = |f_2 - f_1|$ ולא $f_m$ (כי ל-$\cos$ יש שיא חיובי ושיא שלילי בכל מחזור).`,
        R`אם יחס שני תדרים אי-רציונלי (כמו $2$ ו-$\sqrt{2}$, או $1.5$ ו-$\pi$) — האות <strong>אינו מחזורי</strong>!`
      ],
      worked: [
        {
          title: "תדר בסיס ופעימות (תרגול 1 תרגיל 2.2 ו-2.6)",
          q: R`מצאו $f_0, T_0$ עבור $\cos(2\pi\cdot 1.5t)+\sin(2\pi\cdot 2.5t)+\cos(2\pi\cdot 4t)$, וקצב שיאי המעטפת בין $6\,\mathrm{Hz}$ ל-$10\,\mathrm{Hz}$.`,
          steps: [
            R`נהפוך לשברים במכנה משותף $D=2$: $f_1=\frac{3}{2},\; f_2=\frac{5}{2},\; f_3=\frac{8}{2}$.`,
            R`$\mathrm{GCD}(3,5,8)=1 \implies f_0 = \frac{1}{2}=0.5\,\mathrm{Hz}$, ולכן $T_0 = 2\,\mathrm{s}$.`,
            R`בין $6\,\mathrm{Hz}$ ל-$10\,\mathrm{Hz}$: קצב שיאי המעטפת הוא $2f_m = 10-6 = 4\,\mathrm{Hz}$ (פעימה כל $0.25\,\mathrm{s}$).`
          ]
        }
      ]
    },
    {
      id: "fs", num: 2, sim: "fourier", arch: "T2",
      title: "טורי פורייה, סימטריה ופרסוול",
      source: "הרצאה 2 + תרגול 1 + בוחן שאלה 1",
      intro: R`פירוק אות מחזורי לטור ממשי ($a_n,b_n$) וקומפלקסי ($c_k$), קיצורי סימטריה שמונעים מלכודות כמו מועד ב' שאלה 1, תופעת גיבס, וחישוב הספק ממוצע (פרסוול).`,
      intuition: {
        picture: R`<p>כל אות מחזורי הוא "תזמורת" של הרמוניות בתדרים $k f_0$ ($k=0,1,2,\dots$). לפני שמתחילים לחשב אינטגרלים, <strong>בודקים סימטריה</strong>: אם האות אי-זוגי ($x(-t)=-x(t)$) אין אף קוסינוס ($a_n=0$); אם הוא אנטי-סימטרי בחצי מחזור ($x(t+T/2)=-x(t)$) אין אף הרמוניה זוגית!</p>`,
        tryIt: R`במעבדת טורי פורייה, השוו בין גל מרובע אי-זוגי (רק $b_n$ אי-זוגיים) לזוגי (רק $a_n$), והעלו את מספר ההרמוניות כדי לראות את חריגת גיבס (~9%) שאינה נעלמת.`
      },
      definitions: [
        { title: "טור פורייה ממשי וקומפלקסי", html: R`$$x(t) = \frac{a_0}{2} + \sum_{n=1}^{\infty}\big[a_n\cos(2\pi n f_0 t)+b_n\sin(2\pi n f_0 t)\big] = \sum_{k=-\infty}^{\infty} c_k e^{j2\pi k f_0 t}$$
          <p>קשרי המרה: $c_0 = \frac{a_0}{2}$ (ממוצע), $c_k = \frac{a_k - j b_k}{2}$, $a_k = 2\mathrm{Re}(c_k)$, $b_k = -2\mathrm{Im}(c_k)$, $M_k = 2|c_k| = \sqrt{a_k^2+b_k^2}$.</p>` },
        { title: "קיצורי סימטריה (חובה לפני אינטגרל!)", html: R`<ul>
          <li><strong>זוגי</strong> $x(-t)=x(t) \implies$ כל $b_n = 0$.</li>
          <li><strong>אי-זוגי</strong> $x(-t)=-x(t) \implies$ כל $a_0 = a_n = 0$!</li>
          <li><strong>אנטי-סימטריית חצי-מחזור</strong> $x(t+T/2)=-x(t) \implies$ כל ההרמוניות הזוגיות ($n=2,4,\dots$) מתאפסות!</li>
        </ul>` },
        { title: "שוויון פרסוול (הספק ממוצע) ותופעת גיבס", html: R`$$P = \frac{1}{T}\int_T |x(t)|^2\,dt = \sum_{k=-\infty}^{\infty}|c_k|^2 = c_0^2 + \frac{1}{2}\sum_{n=1}^{\infty}(a_n^2+b_n^2)$$
          <p>אנרגיה במחזור אחד: $E_T = \int_T |x(t)|^2\,dt = T\cdot P$. תופעת גיבס: ~9% חריגת יתר ליד קפיצה שאינה נעלמת גם ב-$N\to\infty$.</p>` }
      ],
      formulas: [
        { name: "מקדמים ממשיים", tex: R`a_n = \frac{2}{T}\int_T x(t)\cos(n\omega_0 t)\,dt,\quad b_n = \frac{2}{T}\int_T x(t)\sin(n\omega_0 t)\,dt` },
        { name: "מקדמים מרוכבים", tex: R`c_k = \frac{1}{T}\int_T x(t)e^{-j2\pi k f_0 t}\,dt = \frac{a_k - j b_k}{2}` },
        { name: "גל מרובע אי-זוגי ±A", tex: R`b_n = \frac{2A}{\pi n}(1-(-1)^n) = \begin{cases} \frac{4A}{\pi n}, & n \text{ אי-זוגי} \\ 0, & n \text{ זוגי} \end{cases}` }
      ],
      traps: [
        R`<strong>מלכודת מועד ב' שאלה 1:</strong> לגל $+2$ ב-$[0,2)$ ו-$-2$ ב-$[2,4)$ יש סימטריה <strong>אי-זוגית</strong>, ולכן כל מקדמי הקוסינוס $a_n = 0$!`,
        R`אל תשכחו ש-$c_0 = a_0/2$ (ולא $a_0$!).`
      ],
      worked: [
        {
          title: "מועד א' שאלה 1 — גל מרובע ±3 במחזור T=2",
          q: R`$x(t)=+3$ ב-$0\le t<1$ ו-$-3$ ב-$1\le t<2$. מצאו $b_n$ וקבעו אילו הרמוניות אינן מתאפסות.`,
          steps: [
            R`$\omega_0 = \frac{2\pi}{2} = \pi$. האות אי-זוגי ובעל אנטי-סימטריית חצי-מחזור.`,
            R`$b_n = \frac{4}{2}\int_0^1 3\sin(n\pi t)\,dt = 6\left[-\frac{\cos(n\pi t)}{n\pi}\right]_0^1 = \frac{6}{n\pi}(1-(-1)^n)$.`,
            R`עבור $n$ אי-זוגי: $b_n = \frac{12}{n\pi}$; עבור $n$ זוגי: $b_n = 0$. רק ההרמוניות האי-זוגיות שורדות.`
          ]
        }
      ]
    },
    {
      id: "ft", num: 3, sim: "windowing", arch: "T3–T4",
      title: "התמרת פורייה, מסרק הלמים וחלונות sinc",
      source: "הרצאות 3–4 + תרגול 2 + בוחן שאלה 2",
      intro: R`התמרת פורייה בתחום $f$ (הרץ), בדיקת $X(0)$, קונבולוציה בזמן מול כפל בחלון, רכבת פולסים ומסרק הלמים, ושלושת עיוותי ה-$\mathrm{sinc}$ (כולל בליעת רכיב חלש ב-dB).`,
      intuition: {
        picture: R`<p>כאשר מקליטים אות אינסופי על חלון סופי $T$, מבצעים <strong>כפל בזמן</strong> בחלון מלבני $\iff$ <strong>קונבולוציה בתדר</strong> עם $\mathrm{sinc}$. במקום שני קווים דקים, כל קוסינוס נמרח לפיק ברוחב $2/T$ עם פיקים צדיים (\en{sidelobes}) שזולגים ועלולים לבלוע תקלה חלשה!</p>
          <p>וברכבת פולסים מחזורית: <strong>רוחב הפולס $B$</strong> קובע את האפסים של מעטפת ה-$\mathrm{sinc}$ ($f=m/B$), בעוד <strong>זמן המחזור $T$</strong> קובע את מרווח הקווים ($1/T$) ואת הגובה ($\propto 1/T$).</p>`,
        tryIt: R`במעבדת החלונות, הוסיפו רכיב חלש ($0.02$, כ-$-34\,\mathrm{dB}$) ב-$7.25\,\mathrm{Hz}$ ליד $5\,\mathrm{Hz}$ עם $T=2\,\mathrm{s}$, וראו איך הוא נבלע בחלון מלבני וצץ לחיים כשעוברים ל-Hanning או Hamming!`
      },
      definitions: [
        { title: "התמרת פורייה בתחום f ובדיקת X(0)", html: R`$$X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi f t}\,dt, \qquad X(0)=\int_{-\infty}^{\infty}x(t)\,dt$$
          <p><strong>זוגות חובה:</strong> $e^{-at}u(t)\leftrightarrow\frac{1}{a+j2\pi f}$, \; $\delta(t-t_0)\leftrightarrow e^{-j2\pi f t_0}$, \; מלבן ממורכז $(A,B)\leftrightarrow AB\,\mathrm{sinc}(fB)$, \; מלבן סיבתי $u(t)-u(t-B)\leftrightarrow\frac{1-e^{-j2\pi f B}}{j2\pi f}$.</p>` },
        { title: "מסרק הלמים ורכבת פולסים (תרגול 2)", html: R`$$\sum_{n=-\infty}^{\infty}\delta(t-nT_s) \Longleftrightarrow \frac{1}{T_s}\sum_{k=-\infty}^{\infty}\delta\!\left(f-\frac{k}{T_s}\right)$$
          <p>במסרק הלמים טהור אותו גודל ($1/T_s$) קובע <strong>גם את המרווח וגם את הגובה</strong> בתדר! לרכבת פולסים ($A,B,T$): $c_k = \frac{AB}{T}\mathrm{sinc}(k B/T)$ ואפסים ב-$f = \pm m/B$.</p>` },
        { title: "שלושת העיוותים של חלון מלבני (תרגול 2)", html: R`<ol>
          <li>שינוי גובה הפיק כתלות ב-$T$ (גובה $T/2$ במקום משקל הלם $1/2$).</li>
          <li>מריחת הפיק המרכזי לרוחב $2/T$ (אפסים ראשונים ב-$f_0 \pm 1/T$).</li>
          <li>זליגת אנרגיה לפיקים צדיים ($-13\,\mathrm{dB}$ בפיק הצדי הראשון), שעלולה לבלוע רכיב חלש.</li>
        </ol>
        <p><strong>חלונות חלופיים:</strong> Hanning ($4/T$, $-31.5\,\mathrm{dB}$) ו-Hamming ($4/T$, $-42\,\mathrm{dB}$) מורידים זליגה ע"ח הכפלת רוחב הפיק המרכזי.</p>` }
      ],
      formulas: [
        { name: "דועך + הלם מוזז", tex: R`A e^{-at}u(t) + B\delta(t-t_0) \Longleftrightarrow \frac{A}{a+j2\pi f} + B e^{-j2\pi f t_0}` },
        { name: "קונבולוציה ↔ כפל (תחום f!)", tex: R`(x*h)(t)\leftrightarrow X(f)H(f),\qquad x(t)w(t)\leftrightarrow (X*W)(f)` },
        { name: "חלון מלבני על קוסינוס", tex: R`X_T(f)=\frac{T}{2}\big[\mathrm{sinc}((f-f_0)T)+\mathrm{sinc}((f+f_0)T)\big]` }
      ],
      traps: [
        R`בתחום $f$ כפל בזמן הוא $(X*W)(f)$ <strong>ללא $\frac{1}{2\pi}$</strong>! (דף הפתרונות Bohan_Sol Q4 ערבב בטעות פקטור $\frac{1}{2\pi}$ ממוסכמת $\omega$).`,
        R`בהגדלת $T$ של רכבת פולסים: המרווח והגובה קטנים, אך <strong>מיקום אפסי ה-$\mathrm{sinc}$ בהרץ ($m/B$) אינו זז</strong>!`
      ],
      worked: [
        {
          title: "מועד א' שאלה 2 — התמרת פורייה ו-X(0)",
          q: R`$x(t)=e^{-4t}u(t)-e^{-6t}u(t)+5\delta(t-2)$. מצאו $X(f)$ ו-$X(0)$.`,
          steps: [
            R`$X(f) = \frac{1}{4+j2\pi f} - \frac{1}{6+j2\pi f} + 5e^{-j4\pi f}$.`,
            R`ב-$f=0$: $X(0) = \frac{1}{4} - \frac{1}{6} + 5 = 5 + \frac{1}{12} = \frac{61}{12} \approx 5.083$.`
          ]
        }
      ]
    },
    {
      id: "sampling", num: 4, sim: "dft", arch: "T5–T6",
      title: "דגימה, קיפול ספקטרלי (Aliasing) ו-Anti-Aliasing",
      source: "הרצאה 5 + תרגול 3 + בוחן שאלה 3",
      intro: R`משפט שאנון–נייקוויסט ($f_s > 2f_{\max}$), פירוק מכפלות וחזקות טריגונומטריות לפני דגימה, קיפול ספקטרלי (אקורדיון), הורדת קצב, חפיפת פסי רעש ותכן מסנן Anti-Aliasing.`,
      intuition: {
        picture: R`<p>דגימה בזמן במרווח $\Delta = 1/f_s$ משכפלת את הספקטרום כל $f_s$. אם תדר באות חורג מתדר נייקוויסט $f_{\mathrm{N}} = f_s/2$, ציר התדר "מתקפל על עצמו כאקורדיון" בכל כפולה של $f_s/2$ ותדרים גבוהים מתחזים לנמוכים — <strong>איבוד מידע בלתי הפיך</strong>!</p>`,
        tryIt: R`במעבדת הדגימה וה-DFT, כוונו $f_{\mathrm{in}}=85\,\mathrm{Hz}$ עם $f_s=100\,\mathrm{Hz}$ וראו שהנקודות האדומות יושבות בדיוק על קוסינוס של $15\,\mathrm{Hz}$!`
      },
      definitions: [
        { title: "שאנון–נייקוויסט וקיפול (Aliasing)", html: R`<ul>
          <li><strong>תנאי אי-התחזות (אי-שוויון חזק!):</strong> $f_s > 2f_{\max} \iff f_{\max} < f_{\mathrm{N}} = f_s/2$.</li>
          <li><strong>נוסחת הקיפול:</strong> חשבו $r = f \bmod f_s \in [0, f_s)$. אם $r \le f_s/2$ אז $f_{\mathrm{alias}}=r$, ואם $r > f_s/2$ אז $f_{\mathrm{alias}} = f_s - r$.</li>
          <li><strong>תדרים אפשריים למקור של פיק נצפה $p$:</strong> $f_{\mathrm{possible}} = |m f_s \pm p|$ ($m=0,1,2,\dots$).</li>
        </ul>` },
        { title: "זהויות טריגונומטריות חובה לפני דגימה (שאלה 3 בבחנים!)", html: R`$$\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)], \quad \sin\alpha\cos\beta = \frac{1}{2}[\sin(\alpha+\beta)+\sin(\alpha-\beta)]$$
          $$\cos^2\theta = \frac{1+\cos(2\theta)}{2}, \qquad \sin^2\theta = \frac{1-\cos(2\theta)}{2}$$` },
        { title: "תכן מסנן Anti-Aliasing (הרצאה 5 שקפים 28–31)", html: R`<p>בהינתן תדר קיטוע $f_c$ ($-3\,\mathrm{dB}$), קצב הנחתה $B\;[\mathrm{dB/oct}]$ ותחום דינמי של הדוגם $A\;[\mathrm{dB}]$:</p>
          $$f_{\mathrm{stop}} = f_c \cdot 2^{A/B} \approx f_c \cdot 10^{0.3A/B}$$
          <p><strong>קונסרבטיבי:</strong> $f_s > 2f_{\mathrm{stop}}$. \quad <strong>ללא התחזות עד $f_c$:</strong> $f_s > f_{\mathrm{stop}} + f_c$.</p>` }
      ],
      formulas: [
        { name: "ספקטרום דגום", tex: R`X_s(f) = f_s \sum_{m=-\infty}^{\infty} X(f - m f_s)` },
        { name: "תדר קיפול ומקורות אפשריים", tex: R`f_{\mathrm{alias}} = \min_{m\in\mathbb{Z}}|f - m f_s|,\qquad f_{\mathrm{possible}} = |m f_s \pm p|` },
        { name: "Anti-Aliasing f_stop", tex: R`f_{\mathrm{stop}} = f_c \cdot 2^{A/B},\quad f_s > 2f_{\mathrm{stop}} \text{ או } f_s > f_{\mathrm{stop}}+f_c` }
      ],
      traps: [
        R`קיפול מתרחש מעל <strong>$f_s/2$</strong> ולא מעל $f_s$! גם כש-$f_s > f_{\max}$ יכול להיות קיפול.`,
        R`מסנן Anti-Aliasing הוא מסנן <strong>מעביר נמוכים לפני הדגימה</strong> שמונע תדרים מעל $f_s/2$ (לא מעל $f_s$!).`,
        R`אל תשכחו לחלק ב-$2\pi$ כשנתון $\sin(300\pi t) \implies f = 150\,\mathrm{Hz}$!`
      ],
      worked: [
        {
          title: "מועד ב' שאלה 3 — sin(2π·1200t)·cos²(2π·400t)",
          q: R`פרקו לסכום סינוסים ומצאו אילו תדרים מתקפלים ב-$f_s=2500\,\mathrm{Hz}$ וב-$f_s=3200\,\mathrm{Hz}$.`,
          steps: [
            R`$\cos^2(2\pi\cdot 400t)=\frac{1+\cos(2\pi\cdot 800t)}{2} \implies x(t)=\frac{1}{2}\sin(2\pi\cdot 1200t)+\frac{1}{4}\sin(2\pi\cdot 2000t)+\frac{1}{4}\sin(2\pi\cdot 400t)$.`,
            R`התדרים לפני הדגימה: $400,\; 1200,\; 2000\,\mathrm{Hz}$.`,
            R`ב-$f_s=2500$ ($f_{\mathrm{N}}=1250$): רק $2000$ מתקפל $\to 2500-2000=500\,\mathrm{Hz}$.`,
            R`ב-$f_s=3200$ ($f_{\mathrm{N}}=1600$): רק $2000$ מתקפל $\to 3200-2000=1200\,\mathrm{Hz}$ (מתנגש ב-$1200\,\mathrm{Hz}$!).`
          ]
        }
      ]
    },
    {
      id: "dft", num: 5, sim: "dft", arch: "T7–T8",
      title: "התמרת פורייה דיסקרטית (DFT), בינים וריפוד באפסים",
      source: "הרצאה 6 + תרגול 3 (חדש לבוחן 2026!)",
      intro: R`מעבר מ-FT ל-DFT, מיפוי בינים $f_k = k\Delta f = k/T = k f_s/N$, ציר המראה בנייקוויסט ($k_{\mathrm{mirror}}=N-k$), ריפוד באפסים מול הקלטה ארוכה מול קצב דגימה, ומקרה הקצה $f_s=2f$.`,
      intuition: {
        picture: R`<p>ה-DFT מציג מחזור אחד של הספקטרום בתחום $[0, f_s)$ על פני $N$ בינים. תדר נייקוויסט $k_{\mathrm{N}} = N/2$ הוא <strong>ציר מראה</strong>: כל תדר שלילי $-f_k$ מופיע בהזזה של מחזור אחד קדימה ב-$f_s - f_k$, כלומר בבין $k_{\mathrm{mirror}} = N - k$.</p>
          <p><strong>האבחנה הקריטית:</strong> ריפוד באפסים רק מצייר יותר נקודות ביניים (אינטרפולציה) — הוא <strong>לא</strong> משפר רזולוציה אמיתית ($1/T$) ו<strong>לא</strong> פותר התחזות ($f_s/2$)!</p>`,
        tryIt: R`במעבדת ה-DFT, שימו $N=100,\; f_s=100\,\mathrm{Hz},\; f=85\,\mathrm{Hz}$ וראו פיקים ב-$k=15, 85$. נסו לרפד ל-$L=400$ (לא פותר!) ורק כשתעלו ל-$f_s=200\,\mathrm{Hz}$ הפיק יזוז ל-$k=85, 115$!`
      },
      definitions: [
        { title: "שתי מוסכמות ה-DFT בקורס", html: R`<ul>
          <li><strong>הרצאה 6 (סטנדרטי / MATLAB):</strong> $X[k]=\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$ (גובה פיק של $A\cos$: $NA/2$, פרסוול: $\sum|x[n]|^2=\frac{1}{N}\sum|X[k]|^2$).</li>
          <li><strong>תרגול 3 (מנורמל):</strong> $X_{\mathrm{norm}}[k]=\frac{1}{N}\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$ (גובה פיק של $A\cos$: $A/2$, זהה ל-$|c_k|$).</li>
        </ul>` },
        { title: "משולש הפרמטרים וציר המראה", html: R`$$T = \frac{N}{f_s}, \qquad \Delta f = \frac{1}{T} = \frac{f_s}{N}, \qquad f_k = k\cdot\Delta f = \frac{k}{T}, \qquad k_{\mathrm{mirror}} = N - k$$
          <p>מספר שלם של מחזורים בחלון ($m = f_0 T \in \mathbb{N}$) $\implies$ שני פיקים חדים בדיוק ב-$k=m$ וב-$k=N-m$.</p>` },
        { title: "ריפוד באפסים מול הקלטה ארוכה מול קצב דגימה", html: R`<ul>
          <li><strong>ריפוד באפסים ($N\to L$):</strong> $\Delta f_{\mathrm{pad}} = f_s/L$ (גרף חלק יותר), רזולוציה $1/T$ <strong>ללא שינוי</strong>, נייקוויסט $f_s/2$ <strong>ללא שינוי</strong>.</li>
          <li><strong>הקלטה ארוכה ($T\to 2T$, אותו $f_s$):</strong> רזולוציה משתפרת פי 2 ($1/2T$), נייקוויסט <strong>ללא שינוי</strong>.</li>
          <li><strong>דגימה מהירה ($f_s\to 2f_s$, אותו $T$):</strong> נייקוויסט גדל פי 2 (פותר התחזות!), רזולוציה $1/T$ <strong>ללא שינוי</strong>.</li>
          <li><strong>מקרה קצה $f_s=2f$:</strong> ל-$\sin$: כל הדגימות $0 \implies X[k]\equiv 0$! ל-$\cos$: שני פיקים של $1/2$ מתמזגים לפיק $1$ ב-$k=N/2$.</li>
        </ul>` }
      ],
      formulas: [
        { name: "קשר בין ↔ תדר", tex: R`f_k = k\Delta f = k\frac{f_s}{N} = \frac{k}{T},\qquad k_{\mathrm{mirror}} = N - k` },
        { name: "פרסוול ל-DFT (הרצאה 6)", tex: R`\sum_{n=0}^{N-1}|x[n]|^2 = \frac{1}{N}\sum_{k=0}^{N-1}|X[k]|^2` },
        { name: "ריפוד באפסים", tex: R`\Delta f_{\mathrm{pad}} = \frac{f_s}{L},\qquad \text{רזולוציה אמיתית} = \frac{1}{T}` }
      ],
      traps: [
        R`בן הזוג של $k=15$ ($N=100$) הוא $100-15=85$, <strong>לא</strong> $50-15=35$!`,
        R`ה-DFT הוא <strong>בדיד</strong> בתדר בגלל אורך המקטע הסופי (מחזוריות מרומזת בזמן), ו-<strong>מחזורי</strong> בתדר בגלל הדגימה בזמן — אל תהפכו!`
      ],
      worked: [
        {
          title: "תרגול 3 — פיקים ב-k=15, 85 (N=100, fs=100Hz)",
          q: R`איזה תדר זה, מה קורה בריפוד ל-$L=400$, ומה קורה בהקלטה של $T=2\,\mathrm{s}$?`,
          steps: [
            R`$T=1\,\mathrm{s},\; \Delta f=1\,\mathrm{Hz} \implies f_{15}=15\,\mathrm{Hz}$, ובן הזוג ב-$100-15=85$. גם $85, 115, 185\,\mathrm{Hz}$ נותנים אותו DFT.`,
            R`ריפוד ל-$L=400$: $\Delta f_{\mathrm{pad}}=0.25\,\mathrm{Hz}$, פיקים ב-$k=60, 340$. לא מכריע בין $15$ ל-$85\,\mathrm{Hz}$!`,
            R`הקלטה $T=2\,\mathrm{s}$ ($N=200$): $\Delta f=0.5\,\mathrm{Hz}$, פיקים ב-$k=30, 170$. נייקוויסט נשאר $50\,\mathrm{Hz}$ — עדיין לא מכריע!`
          ]
        }
      ]
    }
  ];

  /* Full Exam Formula & Reference Compendium (used in both Formula Sheet and #exam-room) */
  SP.referenceTables = {
    goldenRules: [
      R`<strong>1. משפט הדגימה (נייקוויסט):</strong> $f_s > 2f_{\max}$ (אי-שוויון חזק!), אחרת נוצרות התחזויות בלתי הפיכות.`,
      R`<strong>2. רזולוציה בתדר:</strong> נקבעת אך ורק מאורך המקטע בזמן ($\Delta f = 1/T$). ריפוד באפסים לא משפר אותה.`,
      R`<strong>3. מערכות LTI:</strong> קונבולוציה בזמן $y = x*h \Longleftrightarrow$ כפל בתדר $Y(f)=X(f)H(f)$ — לא נוצרים תדרים חדשים.`,
      R`<strong>4. דואליות זמן–תדר:</strong> כיווץ בזמן $\iff$ התרחבות בתדר; מחזוריות במישור אחד $\iff$ בדידות במישור השני.`
    ],
    trigIdentities: [
      { label: "מכפלת קוסינוסים", tex: R`\cos(\alpha)\cos(\beta) = \tfrac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)]` },
      { label: "סינוס כפול קוסינוס", tex: R`\sin(\alpha)\cos(\beta) = \tfrac{1}{2}[\sin(\alpha+\beta)+\sin(\alpha-\beta)]` },
      { label: "מכפלת סינוסים", tex: R`\sin(\alpha)\sin(\beta) = \tfrac{1}{2}[\cos(\alpha-\beta)-\cos(\alpha+\beta)]` },
      { label: "הורדת חזקה (מועד ב' Q3!)", tex: R`\cos^2(\theta)=\frac{1+\cos(2\theta)}{2},\quad \sin^2(\theta)=\frac{1-\cos(2\theta)}{2}` },
      { label: "פעימות (סכום למכפלה)", tex: R`\cos\alpha+\cos\beta = 2\cos\!\left(\tfrac{\alpha+\beta}{2}\right)\cos\!\left(\tfrac{\alpha-\beta}{2}\right)` },
      { label: "נוסחאות אוילר", tex: R`\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}{2},\quad \sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}` }
    ],
    integrals: [
      { label: "אינטגרל בסיסי", tex: R`\int\cos(\alpha t)\,dt=\frac{\sin(\alpha t)}{\alpha},\quad \int\sin(\alpha t)\,dt=-\frac{\cos(\alpha t)}{\alpha}` },
      { label: "חלקים עם t (שן מסור)", tex: R`\int t\sin(\alpha t)\,dt = -\frac{t\cos(\alpha t)}{\alpha}+\frac{\sin(\alpha t)}{\alpha^2}` },
      { label: "חלקים עם t וקוסינוס", tex: R`\int t\cos(\alpha t)\,dt = \frac{t\sin(\alpha t)}{\alpha}+\frac{\cos(\alpha t)}{\alpha^2}` },
      { label: "חלקים עם אקספוננט מרוכב", tex: R`\int t e^{\gamma t}\,dt = e^{\gamma t}\left(\frac{t}{\gamma}-\frac{1}{\gamma^2}\right)` },
      { label: "מלבן סיבתי [0,B]", tex: R`\int_0^B e^{-j2\pi f t}\,dt = \frac{1-e^{-j2\pi f B}}{j2\pi f} = B\,\mathrm{sinc}(fB)e^{-j\pi f B}` }
    ],
    ftPairs: [
      [R`$\delta(t)$`, R`$1$`, "אנרגיה אחידה לכל תדר"],
      [R`$\delta(t-t_0)$`, R`$e^{-j2\pi f t_0}$`, "מועד א'/ב' שאלה 2"],
      [R`$1$ (קבוע DC)`, R`$\delta(f)$`, "הלם בראשית"],
      [R`$\cos(2\pi f_0 t)$`, R`$\frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$`, "שני הלמים בגובה 1/2"],
      [R`$\sin(2\pi f_0 t)$`, R`$\frac{1}{2j}[\delta(f-f_0)-\delta(f+f_0)]$`, "פאזה ∓90°"],
      [R`$e^{-at}u(t)\;(a>0)$`, R`$\frac{1}{a+j2\pi f}$`, "הכוכב של מועד א'/ב' Q2 ו-Prep Q3"],
      [R`$e^{-a|t|}\;(a>0)$`, R`$\frac{2a}{a^2+(2\pi f)^2}$`, "הרצאה 3 שאלת חזרה"],
      [R`מלבן ממורכז $(A,B)$`, R`$AB\,\mathrm{sinc}(fB)$`, "תרגול 2 — פולס וחלון"],
      [R`$u(t)-u(t-B)$`, R`$\frac{1-e^{-j2\pi f B}}{j2\pi f}$`, "Prep Q3 ו-Q4"],
      [R`$u(t)$`, R`$\frac{1}{2}\delta(f)+\frac{1}{j2\pi f}$`, "הרצאה 3 שקף 32"],
      [R`$\sum \delta(t-nT_s)$`, R`$\frac{1}{T_s}\sum \delta(f-k/T_s)$`, "מסרק הלמים — תרגול 2 והרצאה 5"]
    ],
    topTraps: [
      R`<strong>מועד ב' Q1 ($a_n=0$):</strong> גל מרובע $+2$ ב-$[0,2)$ ו-$-2$ ב-$[2,4)$ הוא <strong>אי-זוגי</strong> — כל מקדמי הקוסינוס $a_n=0$!`,
      R`<strong>נייקוויסט חזק:</strong> $f_s = 2f_{\max}$ לא מספיק ($\sin$ נעלם לגמרי!). חייב $f_s > 2f_{\max}$.`,
      R`<strong>קיפול מתחיל ב-$f_s/2$, לא ב-$f_s$:</strong> גם כש-$f_s > f_{\max}$ עדיין יכול להתרחש קיפול.`,
      R`<strong>מסנן Anti-Aliasing:</strong> מעביר נמוכים (LPF) <strong>לפני</strong> הדגימה, חוסם מעל $f_s/2$ (לא $f_s$!).`,
      R`<strong>חלוקה ב-$2\pi$:</strong> ב-$\sin(300\pi t)$, התדר בהרץ הוא $150\,\mathrm{Hz}$, לא $300\,\mathrm{Hz}$.`,
      R`<strong>פירוק מכפלות/חזקות:</strong> ב-$\cos(2\pi\cdot 1900t)\cos(2\pi\cdot 500t)$ התדרים הם $1400, 2400\,\mathrm{Hz}$ (לא $1900, 500$!).`,
      R`<strong>קצב פעימות:</strong> $2f_m = |f_2-f_1|$, לא $f_m$.`,
      R`<strong>בן זוג ב-DFT:</strong> $k_{\mathrm{mirror}} = N-k$ (עבור $N=100, k=15 \Rightarrow 85$, לא $35$!).`,
      R`<strong>ריפוד באפסים (Zero-Padding):</strong> רק מצופף את הגרף — לא משפר רזולוציה ($1/T$) ולא פותר התחזות!`,
      R`<strong>הקלטה ארוכה ($T\to 2T$):</strong> משפרת רזולוציה, אבל לא משנה את $f_{\mathrm{N}}=f_s/2$ (לא פותרת התחזות!).`,
      R`<strong>בדידות מול מחזוריות ב-DFT:</strong> בדיד בתדר בגלל מקטע סופי (מחזוריות בזמן); מחזורי בתדר בגלל דגימה בזמן.`,
      R`<strong>טעות $1/(2\pi)$ ב-Bohan_Sol Q4:</strong> בתחום $f$ אין פקטור $1/(2\pi)$ בקונבולוציה בתדר ($x\cdot w \leftrightarrow X*W$).`
    ]
  };
})();
