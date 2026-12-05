/* ==========================================================================
   Problem-Solving Templates (T1–T8), Workflows, Source Traceability &
   24-Card Conceptual True/False Encyclopedia (035039 — Up to DFT)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.workflows = [
    {
      id: "T1", topicId: "periodic", module: "signals",
      title: "אותות מחזוריים, תדר בסיס (GCD) ופעימות",
      source: "SP_Class1_Intro.pdf (שקפים 16–22) · tutorial1_sol.pdf",
      cues: R`סכום סינוסים/קוסינוסים, "האם מחזורי?", $f_0, T_0$, פעימות, פאזה, משרעת מאוחדת`,
      anchors: "תרגול 1 תרגילים 1–2 · הרצאה 2 שקף 3",
      steps: [
        R`<strong>התעלמו מקבוע DC:</strong> איבר קבוע $C$ לא משנה את המחזוריות (תורם רק $c_0=C$).`,
        R`<strong>חלצו תדירויות בהרץ $f_i$:</strong> מתוך $\cos(2\pi f_i t)$ קראו $f_i$; מתוך $\cos(\omega_i t)$ חלקו ב-$2\pi$.`,
        R`<strong>בדיקת רציונליות מדויקת:</strong> אם קיים יחס $f_i/f_j$ אי-רציונלי (כגון $\sqrt{2}$ או $\pi$) $\implies$ האות <strong>אינו מחזורי</strong>!`,
        R`<strong>אריתמטיקה רציונלית מדויקת (GCD):</strong> הציגו כל תדר כשבר מצומצם $p_i/q_i$, מצאו מכנה משותף $D=\mathrm{lcm}(q_i)$, המונים $n_i = p_i(D/q_i)$, וקבלו $f_0 = \mathrm{GCD}(n_i)/D$, $T_0 = 1/f_0$.`,
        R`<strong>פעימות בין $f_1 < f_2$:</strong> $f_c = \frac{f_1+f_2}{2}$, $f_m = \frac{f_2-f_1}{2}$, <strong>קצב שיאי המעטפת $= 2f_m = f_2 - f_1$</strong>.`,
        R`<strong>שני איברים באותו תדר עם פאזה:</strong> פרקו בעזרת $\sin(\alpha+\beta)$ לצורה $A\cos+B\sin$; התדר נשאר $f$, והמשרעת היא $R=\sqrt{A^2+B^2}$.`
      ],
      template: R`
        <div class="tpl-step"><strong>שלב 1 — שברים מדויקים:</strong> $f_i = \frac{p_i}{q_i} = \frac{n_i}{D}$ \; ($D = \mathrm{lcm}(q_i)$)</div>
        <div class="tpl-step"><strong>שלב 2 — תדר בסיס ומחזור:</strong> $$f_0 = \frac{\mathrm{GCD}(n_1,\dots,n_m)}{D}, \qquad T_0 = \frac{1}{f_0}$$</div>
        <div class="tpl-step"><strong>שלב 3 — פעימות / פאזורים:</strong> $$\cos\omega_1 t + \cos\omega_2 t = 2\cos(\omega_c t)\cos(\omega_m t), \quad f_{\mathrm{beat}} = 2f_m = |f_2 - f_1|$$ $$A\cos(\omega t) + B\sin(\omega t) = \sqrt{A^2+B^2}\cos(\omega t - \varphi)$$</div>`,
      miniExample: R`$\frac{1}{3}\,\mathrm{Hz}$ ו-$\frac{1}{2}\,\mathrm{Hz}$: מכנה משותף $D=6$, מונים $2, 3$, $\mathrm{GCD}(2,3)=1 \implies f_0=\frac{1}{6}\,\mathrm{Hz},\; T_0=6\,\mathrm{s}$.`,
      sanityCheck: R`בדקו שכל $f_i/f_0 \in \mathbb{N}$ ושלכל ההרמוניות יחד אין מחלק משותף גדול מ-1!`
    },
    {
      id: "T2", topicId: "fs", module: "fs",
      title: "טורי פורייה, סימטריה, מקדמים ופרסוול",
      source: "SP_Class2_FourierSeriesUD.pdf (שקפים 10, 19–30) · tutorial1_sol.pdf",
      cues: R`אות מחזורי מפוצל ($0\le t < T/2$), "חשב $a_n/b_n/c_k$", "אילו הרמוניות מתאפסות?", פרסוול`,
      anchors: "מועד א' Q1 · מועד ב' Q1 · Prep Q1–Q2",
      steps: [
        R`<strong>שרטטו מחזור אחד</strong> והמשיכו אותו שמאלה אל $[-T/2, T/2]$!`,
        R`<strong>בדקו 3 סימטריות לפני כל אינטגרל:</strong> ממוצע ($a_0=0$?), זוגי ($b_n=0$) או אי-זוגי ($a_0=a_n=0$ — מלכודת מועד ב' Q1!), ואנטי-סימטריית חצי-מחזור $x(t+T/2)=-x(t)$ (כל הזוגיות $0$!).`,
        R`<strong>הגדירו במפורש:</strong> $f_0 = 1/T$, $\omega_0 = 2\pi/T$.`,
        R`<strong>חשבו אינטגרל</strong> (נצלו סימטריה להכפלה ב-2 על $[0,T/2]$). ל-$t\sin, t\cos, t e^{\gamma t}$ העתיקו ישירות מתבניות האינטגרציה בחלקים.`,
        R`<strong>פשטו את $(-1)^n$:</strong> הפרידו מפורשות בין $n$ אי-זוגי ל-$n$ זוגי.`,
        R`<strong>הספק ממוצע (פרסוול) ואנרגיה במחזור:</strong> $P=\frac{1}{T}\int_T |x(t)|^2\,dt = \sum_{k=-\infty}^{\infty}|c_k|^2$, \; $E_T = T\cdot P$.`
      ],
      template: R`
        <div class="tpl-step"><strong>שלב 1 — סימטריה:</strong> בדקו $x(-t)=\pm x(t)$ ו-$x(t+T/2)=-x(t)$</div>
        <div class="tpl-step"><strong>שלב 2 — נוסחאות מקדמים ($\omega_0=2\pi/T$):</strong> $$a_n=\frac{2}{T}\int_T x(t)\cos(n\omega_0 t)\,dt,\quad b_n=\frac{2}{T}\int_T x(t)\sin(n\omega_0 t)\,dt,\quad c_k=\frac{a_k-jb_k}{2}$$</div>
        <div class="tpl-step"><strong>שלב 3 — גל מרובע אי-זוגי $\pm A$ על $[0,T/2), [T/2,T)$:</strong> $$a_n = 0\;\forall n,\qquad b_n = \frac{2A}{\pi n}(1-(-1)^n) = \begin{cases}\frac{4A}{\pi n}, & n\text{ אי-זוגי}\\ 0, & n\text{ זוגי}\end{cases}$$</div>
        <div class="tpl-step"><strong>שלב 4 — פרסוול:</strong> $$P = \frac{1}{T}\int_T |x(t)|^2\,dt = c_0^2 + \frac{1}{2}\sum_{n=1}^{\infty}(a_n^2+b_n^2) = \sum_{k=-\infty}^{\infty}|c_k|^2$$</div>`,
      miniExample: R`מועד ב' Q1 ($T=4, \pm 2$): אות אי-זוגי $\implies a_n=0\;\forall n$; רק הרמוניות אי-זוגיות (בסינוס $b_n=\frac{8}{n\pi}$) אינן מתאפסות.`,
      sanityCheck: R`לגל מרובע $\pm A$: $P=A^2$, וההספק בהרמוניה הראשונה הוא $\frac{1}{2}b_1^2 = \frac{8}{\pi^2}A^2 \approx 0.81 A^2 < P$.`
    },
    {
      id: "T3", topicId: "ft", module: "ft",
      title: "התמרת פורייה, הזזות ו-X(0) (מול x(0)!)",
      source: "SP_Class3_FT2.pdf (שקפים 2–15, 22–32) · SP_Class4_PropLinear.pdf (שקפים 2–5)",
      cues: R`$e^{-at}u(t)$, $\delta(t-t_0)$, "חשב $X(f)$", "חשב $X(0)$", הזזה בזמן, שינוי סקלה`,
      anchors: "מועד א' Q2 · מועד ב' Q2",
      steps: [
        R`<strong>פרקו את $x(t)$ לסכום איברים אלמנטריים</strong> (ליניאריות).`,
        R`<strong>הפעילו את טבלת הזוגות בתחום $f$ (הרץ!):</strong> $e^{-at}u(t)\leftrightarrow\frac{1}{a+j2\pi f}$ (תנאי $a>0$), $\delta(t-t_0)\leftrightarrow e^{-j2\pi f t_0}$.`,
        R`<strong>בדקו את סימן ההזזה:</strong> $t - t_0 \implies e^{-j2\pi f t_0}$; \; $t + t_0 \implies e^{+j2\pi f t_0}$.`,
        R`<strong>הצבה ב-$f=0$:</strong> זכרו: <strong>$X(0)$ הוא שטח האות כולו</strong> $\int_{-\infty}^{\infty} x(t)\,dt$ — אל תבלבלו עם $x(0)$ (ערך האות ברגע $t=0$)!`,
        R`<strong>אמתו $X(0)$ באמצעות אינטגרל בזמן.</strong>`
      ],
      template: R`
        <div class="tpl-step"><strong>שלב 1 — כתיבת האות:</strong> $$x(t) = A e^{-at}u(t) + B e^{-bt}u(t) + C\delta(t-t_0) \quad (a,b>0)$$</div>
        <div class="tpl-step"><strong>שלב 2 — הפעלת זוגות (תחום $f$ בהרץ):</strong> $$X(f) = \frac{A}{a+j2\pi f} + \frac{B}{b+j2\pi f} + C e^{-j2\pi f t_0}$$</div>
        <div class="tpl-step"><strong>שלב 3 — הערכה ב-$f=0$ ואימות שטח:</strong> $$X(0) = \frac{A}{a} + \frac{B}{b} + C \;\stackrel{?}{=}\; \int_{-\infty}^{\infty} x(t)\,dt$$</div>`,
      miniExample: R`$e^{-4t}u(t)-e^{-6t}u(t)+5\delta(t-2) \implies X(f)=\frac{1}{4+j2\pi f}-\frac{1}{6+j2\pi f}+5e^{-j4\pi f} \implies X(0)=\frac{1}{4}-\frac{1}{6}+5=\frac{61}{12}$.`,
      sanityCheck: R`לאות ממשי $X(0)$ תמיד ממשי טהור! בדקו גם ש-$|X(-f)|=|X(f)|$ (סימטריה צמודה $X(-f)=X^*(f)$).`
    },
    {
      id: "T4", topicId: "lti", module: "ft",
      title: "מערכות LTI, קונבולוציה ומסרק הלמים",
      source: "SP_Class1_Intro.pdf (שקפים 29–33) · SP_Class4_PropLinear.pdf (שקפים 6–15) · tut2_sol (2).pdf",
      cues: R`קונבולוציה $y=x*h$, תגובת תדירות $H(f)$, מלבן $u(t)-u(t-B)$, רכבת פולסים, מסרק הלמים`,
      anchors: "Prep Q3–Q4 · תרגול 2 תרגיל 1",
      steps: [
        R`<strong>זהו את הפעולה בזמן:</strong> קונבולוציה בזמן $(x*h)(t) \iff$ כפל בתדר $X(f)H(f)$; כפל בזמן $x(t)w(t) \iff$ קונבולוציה בתדר $(X*W)(f)$ (<strong>ללא $\frac{1}{2\pi}$</strong> בתחום $f$!).`,
        R`<strong>מלבן ממורכז מול מלבן מוזז (פאזה!):</strong> ממורכז $|t|\le B/2 \leftrightarrow AB\mathrm{sinc}(fB)$; מוזז סביב $t_c$ (כמו $[0,B]$, $t_c=B/2$) מקבל פאזה ליניארית $e^{-j2\pi f t_c}$: $\frac{1-e^{-j2\pi f B}}{j2\pi f} = B\mathrm{sinc}(fB)e^{-j\pi f B}$.`,
        R`<strong>רכבת פולסים מחזורית ($A,B,T$, מרכז ב-$t_c$):</strong> $c_k = \frac{AB}{T}\mathrm{sinc}(k B/T)\,e^{-j2\pi k t_c / T}$. אפסי המעטפת ב-$f=\pm m/B$ תלויים רק ב-$B$; מרווח וגובה הקווים ב-$T$.`,
        R`<strong>מסרק הלמים טהור $\sum\delta(t-nT_s)$:</strong> בתדר מרווח $1/T_s$ וגם גובה $1/T_s$.`
      ],
      template: R`
        <div class="tpl-step"><strong>מערכת LTI:</strong> $$y(t)=(x*h)(t) \Longleftrightarrow Y(f)=X(f)\cdot H(f), \qquad Y(0)=X(0)\cdot H(0)$$</div>
        <div class="tpl-step"><strong>רכבת פולסים מחזורית (גובה $A$, רוחב $B$, מרכז $t_c$, מחזור $T$):</strong> $$c_k = \frac{AB}{T}\mathrm{sinc}\!\left(k\frac{B}{T}\right)e^{-j2\pi k t_c/T}, \qquad f_{\mathrm{zero}}=\pm\frac{m}{B}\;(m\ne 0)$$</div>
        <div class="tpl-step"><strong>מסרק הלמים:</strong> $$\sum_{n=-\infty}^{\infty}\delta(t-nT_s) \Longleftrightarrow \frac{1}{T_s}\sum_{k=-\infty}^{\infty}\delta\!\left(f-\frac{k}{T_s}\right)$$</div>`,
      miniExample: R`$x(t)=u(t)-u(t-1),\; h(t)=e^{-2t}u(t) \implies X(f)=\frac{1-e^{-j2\pi f}}{j2\pi f},\; H(f)=\frac{1}{2+j2\pi f},\; Y(f)=X(f)H(f),\; Y(0)=1\cdot\frac{1}{2}=0.5$.`,
      sanityCheck: R`אם מגדילים $T$ של רכבת פולסים: $c_0$ ומרווח הקווים קטנים, אבל $f_{\mathrm{zero}}=1/B$ בהרץ <strong>אינו זז</strong>!`
    },
    {
      id: "T4b", topicId: "windowing", module: "ft",
      title: "חלונות, עיוותי sinc, רזולוציה וזליגה ב-dB",
      source: "SP_Class4_PropLinear.pdf (שקפים 17–28) · tut2_sol (2).pdf (תרגיל 2)",
      cues: R`כפל בחלון $w(t)\cos(2\pi f_0 t)$, רוחב פיק מרכזי $2/T$, הפרדת שני תדרים, רכיב חלש ב-dB, Hanning, Hamming`,
      anchors: "תרגול 2 תרגיל 2 · הרצאה 4 שקפים 17–28",
      steps: [
        R`<strong>הבחנה קריטית בין 3 גדלים:</strong> (1) מרווח בינים בסיסי $\Delta f = 1/T$; (2) <strong>רוחב פיק מרכזי מאפס לאפס</strong>: $2/T$ (מלבני) או $4/T$ (Hanning/Hamming); (3) <strong>הפרדת שני תדרים</strong> תלויה גם ביחס האמפליטודות (dB)!`,
        R`<strong>הפרדת שווי-אמפליטודה (חלון מלבני):</strong> דורשים $\frac{2}{T} \le |f_2 - f_1| \implies T_{\min} = \frac{2}{|f_2 - f_1|}$.`,
        R`<strong>זיהוי בליעת רכיב חלש:</strong> המירו לדציבל $A_{\mathrm{dB}} = 20\log_{10}(A_{\mathrm{weak}}/A_{\mathrm{strong}})$.`,
        R`<strong>השוו לפיק הצדי של המלבן בנקודה $f_2$:</strong> $|\mathrm{sinc}((f_2-f_1)T)|$ בדציבל (ראשון $-13.3\,\mathrm{dB}$). אם הרכיב החלש מתחת לפיק הצדי $\implies$ נבלע! עוברים ל-Hanning ($-31.5\,\mathrm{dB}$) או Hamming ($-42\,\mathrm{dB}$).`
      ],
      template: R`
        <div class="tpl-step"><strong>התמרת קוסינוס חתוך ($|t|\le T/2$):</strong> $$X_T(f)=\frac{AT}{2}\Big[\mathrm{sinc}((f-f_0)T)+\mathrm{sinc}((f+f_0)T)\Big]$$</div>
        <div class="tpl-step"><strong>אפסים ראשונים ורוחב פיק (מלבני):</strong> $f_0\pm\frac{1}{T}$, \quad רוחב מאפס לאפס $= \frac{2}{T}$</div>
        <div class="tpl-step"><strong>רכיב חלש ב-dB מול זליגה:</strong> $$A_{\mathrm{dB}} = 20\log_{10}\!\left(\frac{A_{\mathrm{weak}}}{A_{\mathrm{strong}}}\right), \qquad W_{\mathrm{rect,dB}}(\Delta f) = 20\log_{10}|\mathrm{sinc}(\Delta f\cdot T)|$$</div>`,
      miniExample: R`$\cos(2\pi\cdot 5t) + 0.02\cos(2\pi\cdot 7.25t)$ עם $T=2\,\mathrm{s}$: הרכיב החלש ב-$-34\,\mathrm{dB}$, הפיק הצדי של מלבן ב-$7.25\,\mathrm{Hz}$ הוא $|\mathrm{sinc}(4.5)| \approx -23\,\mathrm{dB} \implies$ נבלע! Hanning/Hamming חושף אותו.`,
      sanityCheck: R`חלון לא-מלבני (Hanning/Hamming) = <strong>פחות זליגה</strong> (פיקים צדיים נמוכים בהרבה) במחיר <strong>פיק מרכזי רחב פי 2</strong> ($4/T$).`
    },
    {
      id: "T5", topicId: "sampling", module: "sampling",
      title: "דגימה, פירוק טריגונומטרי וקיפול ספקטרלי עם פאזה וסימן",
      source: "SP_Class5_SamplingEx.pdf (שקפים 3–24) · Bohan_Moed_A/B Q3",
      cues: R`$\cos(\cdot)\cos(\cdot)$, $\sin(\cdot)\cos^2(\cdot)$, קצב דגימה $f_s$, תדירויות קיפול, התנגשות, ביטול`,
      anchors: "מועד א' Q3 · מועד ב' Q3 · Prep Q5–Q7",
      steps: [
        R`<strong>פרקו כל חזקה ומכפלה לסכום סינוסים/קוסינוסים טהורים</strong> ($\cos^2\theta=\frac{1+\cos 2\theta}{2}$, ואז מכפלה-לסכום). אל תשכחו לחלק ב-$2\pi$ אם נתון $\sin(300\pi t)$!`,
        R`<strong>חשבו את תדר נייקוויסט:</strong> $f_{\mathrm{N}} = f_s/2$. תנאי אי-התחזות (לפס בסיס): $f_s > 2f_{\max}$ (אי-שוויון חזק!).`,
        R`<strong>קיפול עם סימן ופאזה לכל רכיב $A\cos(2\pi f t + \phi)$:</strong> חשבו $r = f \bmod f_s \in [0, f_s)$:
          <ul><li>אם $r \le f_s/2$: $f_{\mathrm{alias}} = r$, הפאזה <strong>נשמרת</strong> ($\phi' = +\phi$). לסינוס נשאר $+A\sin$.</li>
          <li>אם $r > f_s/2$: $f_{\mathrm{alias}} = f_s - r$, הפאזה <strong>מתהפכת</strong> ($\phi' = -\phi$). <strong>לקוסינוס נשאר $+A\cos$, אבל לסינוס הסימן מתהפך ל-$-A\sin$!</strong></li></ul>`,
        R`<strong>התנגשות / ביטול (סכום אלגברי!):</strong> אם שני רכיבים מתקפלים לאותו תדר $f_{\mathrm{alias}}$, מחברים את המשרעות <strong>עם הסימן/הפאזה</strong>! (למשל במועד ב' Q3 ב-$3200\,\mathrm{Hz}$: $+0.50\sin(1200) - 0.25\sin(1200) = \mathbf{+0.25\sin(1200)}$!).`,
        R`<strong>מקרי קצה ($f_{\mathrm{alias}} = 0$ או $f_s/2$):</strong> כל רכיב $\sin$ בפאזה $0$ מתאפס זהותית ($\sin(0)=\sin(\pi n)=0$), וכל רכיב $\cos$ נותן $A$ (ב-DC) או $(-1)^n A$ (בנייקוויסט).`
      ],
      template: R`
        <div class="tpl-step"><strong>שלב 1 — פירוק טריגונומטרי:</strong> המירו כל $\cos^2, \sin\cos, \cos\cos$ לסכום $\sum A_i \cos(2\pi f_i t + \phi_i)$</div>
        <div class="tpl-step"><strong>שלב 2 — קיפול עם סימן ($r = f_i \bmod f_s$):</strong> $$f_{\mathrm{alias}}=\begin{cases} r, & r\le f_s/2\;(\phi'=+\phi) \\ f_s-r, & r>f_s/2\;(\phi'=-\phi,\;\sin\text{ הופך סימן!})\end{cases}$$</div>
        <div class="tpl-step"><strong>שלב 3 — חיבור אלגברי/פאזורי בהתנגשות + מקורות אפשריים:</strong> $$f_{\mathrm{possible}} = |m f_s \pm p| \quad (m=0,1,2,\dots)$$</div>`,
      miniExample: R`מועד ב' Q3 ב-$f_s=3200\,\mathrm{Hz}$: $0.25\sin(400)+0.50\sin(1200)+0.25\sin(2000)$. הרכיב $2000\,\mathrm{Hz}$ באזור מתהפך ($2000>1600$) ולכן הופך ל-$\mathbf{-0.25\sin(1200)}$ $\implies$ הסכום הוא $0.25\sin(400) + \mathbf{0.25\sin(1200)}$!`,
      sanityCheck: R`בדקו: (1) $0\le f_{\mathrm{alias}}\le f_s/2$; (2) בדקו הצבה של $n=1$ באות המקורי מול האות המקופל — הם חייבים לתת בדיוק את אותו מספר!`
    },
    {
      id: "T6", topicId: "antialiasing", module: "sampling",
      title: "מסנני Anti-Aliasing, הורדת קצב וחפיפת פסי רעש",
      source: "SP_Class5_SamplingEx.pdf (שקפים 25–33) · Prep Q6–Q7",
      cues: R`מסנן Anti-Aliasing, $f_c$, $B\;\mathrm{dB/oct}$, $A\;\mathrm{dB}$, $f_{\mathrm{stop}}$, הורדת קצב (Downsampling), פס רעש`,
      anchors: "הרצאה 5 שקפים 28–33 · Prep Q6–Q7",
      steps: [
        R`<strong>חלצו נתוני מסנן ודוגם:</strong> תדר קיטוע $f_c$ ($-3\,\mathrm{dB}$), קצב הנחתה $B\;[\mathrm{dB/octave}]$, תחום דינמי $A\;[\mathrm{dB}]$.`,
        R`<strong>חשבו מספר אוקטבות ו-$f_{\mathrm{stop}}$:</strong> $n_{\mathrm{oct}} = A/B$, \; $f_{\mathrm{stop}} = f_c\cdot 2^{A/B} \approx f_c\cdot 10^{0.3A/B}$.`,
        R`<strong>קבעו קצב דגימה $f_s$:</strong>
          <ul><li><strong>קונסרבטיבי</strong> (אפס התחזות בכל הספקטרום): $f_s > 2f_{\mathrm{stop}}$.</li>
          <li><strong>הגנת פס העניין $[0, f_c]$</strong> (ללא התחזות לתוך $[0, f_c]$): $f_s > f_{\mathrm{stop}} + f_c$.</li></ul>`,
        R`<strong>הורדת קצב פי $M$ ללא סינון מקדים:</strong> $f_{s2} = f_{s1}/M$, מקפלים אל $[0, f_{s2}/2]$.`,
        R`<strong>קיפול פס רעש $[f_a, f_b]$:</strong> פצלו בכל כפולה של $f_s/2$ שבתוך הפס, קפלו קצוות של כל תת-קטע וחתכו עם פסי האות.`
      ],
      template: R`
        <div class="tpl-step"><strong>שלב 1 — תדר חסימה אפקטיבי:</strong> $$n_{\mathrm{oct}}=\frac{A}{B},\qquad f_{\mathrm{stop}} = f_c\cdot 2^{A/B}$$</div>
        <div class="tpl-step"><strong>שלב 2 — דרישת קצב דגימה:</strong> $$\text{הגנת פס העניין }[0,f_c]:\; f_s > f_{\mathrm{stop}} + f_c, \qquad \text{קונסרבטיבי}:\; f_s > 2f_{\mathrm{stop}}$$</div>`,
      miniExample: R`$f_c=100\,\mathrm{Hz},\; B=60\,\mathrm{dB/oct},\; A=90\,\mathrm{dB} \implies n_{\mathrm{oct}}=1.5,\; f_{\mathrm{stop}}=100\cdot 2^{1.5}\approx 282.84\,\mathrm{Hz} \implies f_s > 382.84\,\mathrm{Hz}$ (פס עניין) או $565.69\,\mathrm{Hz}$ (קונסרבטיבי).`,
      sanityCheck: R`תמיד מתקיים $f_s > 2f_c$ בגדול! אם יצא לכם $f_s \approx 2f_c$, שכחתם את תחום המעבר של המסנן.`
    },
    {
      id: "T7", topicId: "dft", module: "dft",
      title: "DFT / IDFT, בינים, פרסוול, נירמול וריפוד באפסים",
      source: "SP_Class6_DFT.pdf (שקפים 7–31) · tut3.pdf (מלא)",
      cues: R`$N$ דגימות, $L$ ריפוד, $X[k]$, IDFT, פרסוול, בינים, $k_{\mathrm{mirror}}$, $f_s=2f$, זוגי מול אי-זוגי`,
      anchors: "הרצאה 6 (מלא) · תרגול 3 (מלא)",
      steps: [
        R`<strong>בדקו איזו מוסכמת נירמול בשאלה!</strong>
          <ul><li><strong>הרצאה 6 (סטנדרטי):</strong> $X[k]=\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$ (שיא קוסינוס יחידה: $N/2$, פרסוול: $\sum|x|^2 = \frac{1}{N}\sum|X|^2$).</li>
          <li><strong>תרגול 3 (מנורמל):</strong> $C[k]=\frac{1}{N}\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$ (שיא קוסינוס יחידה: $1/2$, פרסוול: $\frac{1}{N}\sum|x|^2 = \sum|C|^2$).</li>
          <li><strong>בריפוד באפסים ל-$L$:</strong> חלוקה ב-$N$ משמרת את גובה הפיק ($A/2$); חלוקה ב-$L$ מקטינה אותו פי $N/L$!</li></ul>`,
        R`<strong>הבדילו בין 4 גדלים שונים:</strong> משך הקלטה $T=N/f_s$; מרווח בינים מקורי $\Delta f_{\mathrm{orig}}=f_s/N = 1/T$; מרווח רשת מרופדת $\Delta f_{\mathrm{pad}}=f_s/L$; מיקום תיאורטי $k_{\mathrm{th}} = f L / f_s$ (יכול להיות שבר!) מול <strong>בינים ממשיים</strong> $k \in \{0,1,\dots,L-1\}$ (תמיד שלמים!).`,
        R`<strong>ציר המראה (זוגי מול אי-זוגי!):</strong> תמיד $k_{\mathrm{mirror}} = (L - k)\bmod L$ (לאות ממשי!). עבור $L$ זוגי קיים בין נייקוויסט ב-$k=L/2$; עבור $L$ אי-זוגי אין בין בדיוק על $f_s/2$, והצד החיובי הוא $k=0,\dots,\lfloor L/2\rfloor$.`,
        R`<strong>הוכחת זהות דגימות ל-$f_s-f$:</strong> $\cos(2\pi(f_s-f)\frac{n}{f_s})=\cos(2\pi n - 2\pi f\frac{n}{f_s})=\cos(2\pi f\frac{n}{f_s})$.`,
        R`<strong>מה משנה מה?</strong> ריפוד ($L>N$) $\Rightarrow$ רק מצופף רשת (אינטרפולציה), לא מבטל זליגה ולא פותר התחזות; הקלטה ארוכה ($T\uparrow$) $\Rightarrow$ מקטינה $1/T$ (משפרת רזולוציה!), לא משנה $f_{\mathrm{N}}$; דגימה מהירה ($f_s\uparrow$ עד $f_s>2f_{\max}$) $\Rightarrow$ מעלה $f_{\mathrm{N}}$ ופותרת התחזות!`
      ],
      template: R`
        <div class="tpl-step"><strong>פרמטרים:</strong> $$T=\frac{N}{f_s},\quad \Delta f_{\mathrm{orig}}=\frac{1}{T}=\frac{f_s}{N},\quad \Delta f_{\mathrm{pad}}=\frac{f_s}{L},\quad k_{\mathrm{th}}=\frac{f L}{f_s},\quad k_{\mathrm{mirror}}=(L-k)\bmod L$$</div>
        <div class="tpl-step"><strong>DFT / IDFT / פרסוול (הרצאה 6 — סטנדרטי):</strong> $$X[k]=\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn},\qquad x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]e^{+j\frac{2\pi}{N}kn},\qquad \sum_{n=0}^{N-1}|x[n]|^2=\frac{1}{N}\sum_{k=0}^{N-1}|X[k]|^2$$</div>
        <div class="tpl-step"><strong>DFT / IDFT / פרסוול (תרגול 3 — מנורמל $1/N$):</strong> $$C[k]=\frac{1}{N}\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn},\qquad x[n]=\sum_{k=0}^{N-1}C[k]e^{+j\frac{2\pi}{N}kn},\qquad \frac{1}{N}\sum_{n=0}^{N-1}|x[n]|^2=\sum_{k=0}^{N-1}|C[k]|^2$$</div>`,
      miniExample: R`עבור $x=[1,2,3,4]$ ($N=4$): $X_{\mathrm{std}}=[10,\; -2+2j,\; -2,\; -2-2j]$. אנרגיה בזמן $=1+4+9+16=30$; אנרגיה בתדר $=\frac{1}{4}(100+8+4+8)=30$ ✓!`,
      sanityCheck: R`בדקו תמיד: (1) $X[0] = \sum x[n]$ (סטנדרטי) או ממוצע (מנורמל); (2) לאות ממשי $X[L-k]=X^*[k]$; (3) פרסוול בזמן = פרסוול בתדר!`
    }
  ];

  /* Expanded 24-Card Conceptual True/False Encyclopedia (Section 10 of Audit Plan) */
  SP.concepts = [
    { id: "c01", topic: "dft", ok: false, claim: R`ריפוד באפסים (Zero-Padding) משפר את הרזולוציה האמיתית בתדר.`,
      why: R`שקר! ריפוד באפסים רק מקטין את מרווח הבינים בתצוגה ($\Delta f_{\mathrm{pad}}=f_s/L$) באמצעות אינטרפולציה, מבלי להאריך את משך ההקלטה המקורי $T$ ומבלי להצר את הפיק המרכזי.`, source: "SP_Class6_DFT.pdf · שקפים 19–24" },
    { id: "c02", topic: "dft", ok: true, claim: R`הארכת משך ההקלטה $T$ (באותו סוג חלון) משפרת את כושר ההבחנה בתדר.`,
      why: R`אמת! הקלטה ארוכה יותר מצרה את רוחב הפיק המרכזי של החלון ($2/T$ במלבני, $4/T$ ב-Hanning/Hamming) ומקטינה את $\Delta f = 1/T$.`, source: "SP_Class4_PropLinear.pdf · כלל זהב 1" },
    { id: "c03", topic: "dft", ok: false, claim: R`הארכת משך ההקלטה $T$ (באותו $f_s$) פותרת התחזות (Aliasing).`,
      why: R`שקר! תדר נייקוויסט $f_{\mathrm{N}}=f_s/2$ תלוי רק ב-$f_s$. הקלטה ארוכה יותר לא משנה את $f_{\mathrm{N}}$ ולא מבטלת התחזות.`, source: "tut3.pdf · סעיף 1.4" },
    { id: "c04", topic: "dft", ok: false, claim: R`ריפוד באפסים מבטל זליגת תדרים (Spectral Leakage) של תדר שאינו על הרשת (כמו $15.3\,\mathrm{Hz}$).`,
      why: R`שקר! הזליגה נובעת מהחיתוך הלא-שלם על $N$ דגימות המקוריות. ריפוד באפסים רק דוגם את מעטפת הזליגה בצפיפות גבוהה יותר.`, source: "SP_Class6_DFT.pdf · שקפים 19–24" },
    { id: "c05", topic: "dft", ok: false, claim: R`גודל ה-DFT ($|X[k]|$) הוא תמיד סימטרי סביב אמצע הטווח.`,
      why: R`שקר! סימטריה צמודה $|X[L-k]|=|X[k]|$ מובטחת <strong>רק עבור אות ממשי בזמן</strong> $x[n]\in\mathbb{R}$. עבור אות מרוכב הספקטרום אינו חייב להיות סימטרי!`, source: "SP_Class6_DFT.pdf · שקף 15" },
    { id: "c06", topic: "dft", ok: false, claim: R`ה-DFT הוא בדיד בתדר בגלל שהאות המקורי בזמן הוא בדיד.`,
      why: R`שקר — הפוך! דגימה (בדידות) בזמן גורמת ל<strong>מחזוריות בתדר</strong>; מקטע סופי (מחזוריות מרומזת בזמן) הוא שגורם ל<strong>בדידות בתדר</strong>!`, source: "SP_Class6_DFT.pdf · שקף 8" },
    { id: "c07", topic: "dft", ok: false, claim: R`לכל DFT באורך $L$ קיים בין בדיוק על תדר נייקוויסט $f_s/2$.`,
      why: R`שקר! רק עבור $L$ <strong>זוגי</strong> קיים בין $k=L/2$ על $f_s/2$. עבור $L$ אי-זוגי אין בין ב-$f_s/2$ (הצד החיובי נגמר ב-$k=\lfloor L/2\rfloor$).`, source: "SP_Class6_DFT.pdf" },
    { id: "c08", topic: "sampling", ok: false, claim: R`כל גל סינוסואידלי בתדר נייקוויסט ($f=f_s/2$) נעלם בדגימה.`,
      why: R`שקר! $\sin(2\pi\frac{f_s}{2}t_n)=\sin(\pi n)=0$ אכן מתאפס לכל $n$, אבל $\cos(\pi n)=(-1)^n$ אינו נעלם (וב-DFT שני הפיקים מתמזגים לפיק בגובה $A$)!`, source: "tut3.pdf · סעיף 1.5.3" },
    { id: "c09", topic: "sampling", ok: true, claim: R`קיפול ספקטרלי יכול להתרחש גם כאשר $f_s > f_{\max}$.`,
      why: R`אמת! התנאי למניעת התחזות בפס בסיס הוא $f_s > 2f_{\max}$ (כלומר $f_{\max} < f_s/2$). אם $f_s/2 < f_{\max} < f_s$ מתרחש קיפול למרות ש-$f_s > f_{\max}$!`, source: "Bohan_Moed_A.pdf · Q3(d)" },
    { id: "c10", topic: "sampling", ok: true, claim: R`שני אותות אנלוגיים שונים לחלוטין יכולים לייצר בדיוק את אותה סדרת דגימות.`,
      why: R`אמת! כל תדרים מהצורה $|m f_s \pm p|$ (למשל $15\,\mathrm{Hz}$ ו-$85\,\mathrm{Hz}$ ב-$f_s=100\,\mathrm{Hz}$) מייצרים בדיוק אותם $x[n]$.`, source: "Bohan_Moed_A.pdf · Q3(d), tut3.pdf" },
    { id: "c11", topic: "sampling", ok: true, claim: R`קיפול ספקטרלי גורם לאיבוד מידע בלתי הפיך לאחר הדגימה.`,
      why: R`אמת! ברגע שהדגימות נאספו, אף אלגוריתם מתמטי או מסנן דיגיטלי לא יכול להפריד בין תדר אמיתי לתדר שהתקפל אליו.`, source: "Bohan_moed_B.pdf · Q3(d)" },
    { id: "c12", topic: "sampling", ok: false, claim: R`מסנן Anti-Aliasing חוסם תדרים מעל $f_s$ (או מותקן אחרי הדגימה).`,
      why: R`שקר כפול! מסנן Anti-Aliasing הוא מסנן מעביר-נמוכים (LPF) <strong>אנלוגי לפני הדגימה</strong> שנועד לחסום תדרים מעל <strong>$f_s/2$</strong> (ולא $f_s$).`, source: "SP_Class5_SamplingEx.pdf · שקפים 24–28" },
    { id: "c13", topic: "sampling", ok: false, claim: R`אם האות מחזורי בזמן, קיפול ספקטרלי אינו יכול להתרחש.`,
      why: R`שקר! קוסינוס טהור הוא מחזורי בזמן ובהחלט עובר קיפול בכל פעם ש-$f > f_s/2$.`, source: "Bohan_moed_B.pdf · Q3(d)" },
    { id: "c14", topic: "sampling", ok: true, claim: R`כאשר סינוס מתקפל מאזור $(f_s/2, f_s)$ הוא הופך סימן ועשוי לבטל רכיב קיים!`,
      why: R`אמת! $\sin(2\pi(f_s-f)t_n) = -\sin(2\pi f t_n)$. לכן במועד ב' Q3 ב-$f_s=3200\,\mathrm{Hz}$, הרכיב $+0.25\sin(2\pi\cdot 2000t)$ מתקפל ל-$-0.25\sin(2\pi\cdot 1200t)$ ומפחית את $+0.50\sin$ ל-$+0.25\sin$!`, source: "Bohan_moed_B.pdf · Q3(c)" },
    { id: "c15", topic: "antialiasing", ok: false, claim: R`במערכת מדידה עם מסנן Anti-Aliasing בעל תדר קיטוע $f_c$ ($-3\,\mathrm{dB}$), מספיק לבחור $f_s = 2f_c$.`,
      why: R`שקר! ב-$f_c$ המסנן עדיין מעביר $70.7\%$ מהאמפליטודה. חייבים לבחור $f_s$ לפי $f_{\mathrm{stop}} = f_c\cdot 2^{A/B}$: $f_s > f_{\mathrm{stop}}+f_c$ (הגנת $[0,f_c]$) או $f_s > 2f_{\mathrm{stop}}$ (קונסרבטיבי).`, source: "SP_Class5_SamplingEx.pdf · שקפים 28–31" },
    { id: "c16", topic: "fs", ok: true, claim: R`לאות מחזורי אי-זוגי ($x(-t)=-x(t)$) יש מקדמי קוסינוס $a_n = 0$ לכל $n \ge 0$.`,
      why: R`אמת! מכפלת אות אי-זוגי בקוסינוס זוגי היא אי-זוגית, ולכן האינטגרל על מחזור סימטרי הוא $0$ (מלכודת מועד ב' Q1!).`, source: "SP_Class2_FourierSeriesUD.pdf · שקף 19" },
    { id: "c17", topic: "fs", ok: false, claim: R`תופעת גיבס (חריגת ~9% ליד קפיצה) נעלמת ככל שמוסיפים עוד הרמוניות לטור פורייה.`,
      why: R`שקר! ככל ש-$N\to\infty$, החריגה מתכווצת לרוחב צר יותר סביב הקפיצה, אך <strong>גובהה נשאר ~9%</strong> מגובה הקפיצה ואינו שואף לאפס!`, source: "SP_Class2_FourierSeriesUD.pdf · שקף 18" },
    { id: "c18", topic: "ft", ok: false, claim: R`$X(0)$ שווה לערך האות בזמן $t=0$, כלומר $x(0)$.`,
      why: R`שקר קריטי! הבחינו בין <strong>$x(0)$</strong> (ערך האות בזמן $t=0$) לבין <strong>$X(0) = \int_{-\infty}^{\infty} x(t)\,dt$</strong> (השטח הכולל / רכיב DC בהתמרת פורייה)!`, source: "SP_Class3_FT2.pdf · שקף 8" },
    { id: "c19", topic: "ft", ok: false, claim: R`בתחום $f$ (הרץ), התמרת פורייה של מכפלה בזמן כוללת פקטור $\frac{1}{2\pi}$: $\frac{1}{2\pi}(X*W)(f)$.`,
      why: R`שקר בתחום $f$! הפקטור $\frac{1}{2\pi}$ שייך למוסכמת $\omega$ בלבד. בתחום $f$ (מוסכמת הקורס) מתקיים $x(t)w(t) \leftrightarrow (X*W)(f)$ ללא $\frac{1}{2\pi}$ (תיקון טעות Bohan_Sol Q4).`, source: "SP_Class4_PropLinear.pdf · שקף 7, tut2_sol" },
    { id: "c20", topic: "ft", ok: false, claim: R`התמרת פורייה של קוסינוס היא סינוס.`,
      why: R`שקר! $\mathcal{F}\{\cos(2\pi f_0 t)\} = \frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$. סינוס וקוסינוס נבדלים בתדר רק בפאזה ($\mp 90^\circ$).`, source: "SP_Class3_FT2.pdf · שקף 30" },
    { id: "c21", topic: "lti", ok: true, claim: R`מערכת LTI אינה יוצרת תדרים חדשים שלא היו בכניסה.`,
      why: R`אמת! $Y(f)=X(f)H(f)$: בכל תדר $f$ שבו $X(f)=0$, גם $Y(f)=0$. המערכת רק משנה אמפליטודה ופאזה.`, source: "SP_Class1_Intro.pdf · עיקרון זהב 3" },
    { id: "c22", topic: "windowing", ok: true, claim: R`חלון Hanning או Hamming משפר זיהוי רכיב חלש ליד רכיב חזק במחיר פיק מרכזי רחב פי 2.`,
      why: R`אמת! הפיקים הצדיים יורדים מ-$-13\,\mathrm{dB}$ (מלבני) ל-$-31.5\,\mathrm{dB}$ (Hanning) או $-42\,\mathrm{dB}$ (Hamming), והפיק המרכזי מתרחב מ-$2/T$ ל-$4/T$.`, source: "SP_Class4_PropLinear.pdf · שקפים 24–27" },
    { id: "c23", topic: "lti", ok: false, claim: R`הארכת זמן המחזור $T$ של רכבת פולסים מלבניים מזיזה את תדרי האפס של מעטפת ה-$\mathrm{sinc}$.`,
      why: R`שקר! תדרי האפס בהרץ ($f=\pm m/B$) נקבעים <strong>אך ורק מרוחב הפולס $B$</strong>. הגדלת $T$ רק מצופפת את המסרק ומקטינה את הגובה (ומגדילה את מספר הקו $k$ של האפס).`, source: "tut2_sol (2).pdf · סעיף 1.3–1.4" },
    { id: "c24", topic: "periodic", ok: false, claim: R`קצב הפעימות בין שני תדרים $f_1, f_2$ שווה ל-$f_m = \frac{|f_2-f_1|}{2}$.`,
      why: R`שקר! $f_m$ הוא תדר קוסינוס המעטפת, אך יש שני שיאים ($+1$ ו-$-1$) בכל מחזור $\implies$ קצב שיאי המעטפת הוא $2f_m = |f_2 - f_1|$.`, source: "tutorial1_sol.pdf · שקף 5" }
  ];

  // Backward compatibility alias for existing code
  SP.mcqMatrix = SP.concepts.slice(0, 12).map((c) => ({ claim: c.claim, ok: c.ok, why: c.why }));
})();
