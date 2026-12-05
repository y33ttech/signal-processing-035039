/* ==========================================================================
   6 Deep Diagnostic & Vibration Case Studies + Full Solved Past Quizzes Bank
   (Directly searchable inside #exam-room and linked from modules)
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  SP.caseStudies = [
    {
      id: "cs-1", arch: "T1", module: "signals",
      title: "מקרה בוחן 1: שתי מסות מצומדות, פעימות מלאות מול חלקיות וזליגת קיטום",
      source: "תרגול 1 (תרגיל 1 + תרגיל 2.5)",
      summary: R`מערכת של שתי מסות ($m_1=m,\; m_2=\mu m$) ושלושה קפיצים ($k,\; \kappa=k/10,\; k$) משוחררת ממנוחה מ-$x_1(0)=A,\; x_2(0)=0$.`,
      body: R`
        <ol>
          <li><strong>אופנים עצמיים ($\mu=1$):</strong> משוואות ניוטון נותנות $(1.1-\lambda)^2 - 0.01 = 0 \implies \lambda_1=1,\; \lambda_2=1.2$, ולכן $\omega_1=\omega_0=\sqrt{k/m}$ (אותה פאזה) ו-$\omega_2=\sqrt{1.2}\,\omega_0 \approx 1.0954\,\omega_0$ (פאזה הפוכה).</li>
          <li><strong>נשא כפול מעטפת:</strong> $x_1(t) = A\cos(\omega_c t)\cos(\omega_m t)$ ו-$x_2(t) = A\sin(\omega_c t)\sin(\omega_m t)$, עם $\omega_c \approx 1.0477\omega_0$ ו-$\omega_m \approx 0.0477\omega_0$.</li>
          <li><strong>קצב שיאי המעטפת:</strong> $2\omega_m = \omega_2 - \omega_1 \approx 0.0954\omega_0$ (ההפרש המלא!). מעבר אנרגיה מלא ראשון מתרחש ב-$\omega_m t = \pi/2 \implies \tau = \omega_0 t \approx 33\;\mathrm{rad}$ (חוזר ב-$\tau\approx 66$).</li>
          <li><strong>אסימטריה ($\mu=1.1$):</strong> משקלי האופנים הופכים $0.73$ ו-$0.27$ — המעטפת של מסה 1 יורדת רק עד $0.46A$ ולא ל-$0$ (<strong>פעימה חלקית</strong>!).</li>
          <li><strong>קיטום $1.1$ מחזורים ($T'=0.44\,\mathrm{s}$ ל-$\cos(2\pi\cdot 2.5t)$):</strong> נוצרת קפיצה בקצוות ותדר בסיס חדש $f'=2.273\,\mathrm{Hz}$ שאינו מכיל את $2.5\,\mathrm{Hz}$ $\implies$ <strong>זליגת תדרים</strong> לכל ההרמוניות השכנות!</li>
        </ol>`
    },
    {
      id: "cs-2", arch: "T4", module: "ft",
      title: "מקרה בוחן 2: רכבת פולסים מחזורית — הפרדה בין רוחב פולס B לזמן מחזור T",
      source: "תרגול 2 תרגיל 1",
      summary: R`פולס מלבני ממורכז בגובה $A=2$ ורוחב $B=0.2\,\mathrm{s}$ חוזר כל $T=1\,\mathrm{s}$, ואז מאריכים את המחזור ל-$T=2\,\mathrm{s}$.`,
      body: R`
        <ol>
          <li><strong>מרווח קווים ומקדמים ($T=1\,\mathrm{s}$):</strong> $f_0 = 1/T = 1\,\mathrm{Hz}$, $c_k = \frac{AB}{T}\mathrm{sinc}(kB/T) = 0.4\,\mathrm{sinc}(0.2k)$. מתקבל $c_0=0.4,\; c_1\approx 0.374,\; c_5=0$.</li>
          <li><strong>הסבר פיזיקלי לאפס ב-$5\,\mathrm{Hz}$:</strong> מחזור אחד של $5\,\mathrm{Hz}$ הוא בדיוק $0.2\,\mathrm{s} = B$, ולכן האינטגרל על הפולס מתבטל לאפס!</li>
          <li><strong>כשהמחזור גדל ל-$T=2\,\mathrm{s}$ (אותו $B=0.2\,\mathrm{s}$):</strong> מרווח הקווים מצטופף פי 2 ל-$0.5\,\mathrm{Hz}$, גובה המעטפת ו-$c_0$ יורדים פי 2 ($c_0=0.2$), <strong>והאפס הראשון נשאר בדיוק ב-$5\,\mathrm{Hz}$</strong> (אך עובר לקו $k=10$ במקום $k=5$).</li>
          <li><strong>מסרק הלמים טהור $\sum\delta(t-0.05n)$:</strong> בתדר מרווח $1/0.05 = 20\,\mathrm{Hz}$ וגם גובה כל הלם $= 20$.</li>
        </ol>`
    },
    {
      id: "cs-3", arch: "T4", module: "ft",
      title: "מקרה בוחן 3: הפרדת תדרים קרובים ובליעת רכיב תקלה חלש ב-dB",
      source: "תרגול 2 תרגיל 2 + הרצאה 4",
      summary: R`חלון מלבני על $\cos(2\pi\cdot 5t)$: הפרדה מול $5.8\,\mathrm{Hz}$, ובליעת רכיב חלש $0.02\cos(2\pi\cdot 7.25t)$ בחלון $T=2\,\mathrm{s}$.`,
      body: R`
        <ol>
          <li><strong>הפרדת שווי-אמפליטודה ($5$ ו-$5.8\,\mathrm{Hz}$):</strong> רוחב פיק מרכזי הוא $2/T$. עבור $T=1\,\mathrm{s}$ הרוחב $2\,\mathrm{Hz} > 0.8\,\mathrm{Hz}$ (לא מפריד). מינימום להפרדה: $2/T = 0.8 \implies T_{\min} = \mathbf{2.5\,\mathrm{s}}$.</li>
          <li><strong>רכיב חלש ($0.02$ ב-$7.25\,\mathrm{Hz}$, $T=2\,\mathrm{s}$):</strong> עוצמתו מתחת לחזק היא $20\log_{10}(0.02) \approx \mathbf{-34\,\mathrm{dB}}$.</li>
          <li><strong>מחוץ לפיק המרכזי אך נבלע!</strong> האפסים הראשונים של $5\,\mathrm{Hz}$ הם ב-$4.5, 5.5\,\mathrm{Hz}$, לכן $7.25\,\mathrm{Hz}$ יושב באזור הפיקים הצדיים. אבל שם גובה ה-$\mathrm{sinc}$ הוא $|\mathrm{sinc}(4.5)| = \frac{1}{4.5\pi} \approx 0.0707 \implies \mathbf{-23\,\mathrm{dB}}$ — גבוה ב-$11\,\mathrm{dB}$ מהרכיב החלש!</li>
          <li><strong>הפתרון:</strong> מעבר לחלון <strong>Hanning</strong> ($-31.5\,\mathrm{dB}$ וירידה מהירה) או <strong>Hamming</strong> ($-42\,\mathrm{dB}$) חושף מיד את הרכיב החלש!</li>
        </ol>`
    },
    {
      id: "cs-4", arch: "T6", module: "sampling",
      title: "מקרה בוחן 4: תכן מסנן Anti-Aliasing ובחירת קצב דגימה f_s",
      source: "הרצאה 5 שקפים 28–31",
      summary: R`בחירת $f_s$ עבור דוגם עם תחום דינמי $A=70\,\mathrm{dB}$ ומסנן עם $B=70$ או $90\,\mathrm{dB/octave}$.`,
      body: R`
        <p>למסנן מעשי מעל $f_c$ (תדר $-3\,\mathrm{dB}$) יש הנחתה $|H(f)|_{\mathrm{dB}} \approx -B\log_2(f/f_c)$, ולכן התדר שבו האות יורד לסף הרעש ($-A\,\mathrm{dB}$) הוא $f_{\mathrm{stop}} = f_c\cdot 2^{A/B}$:</p>
        <ul>
          <li><strong>דוגמה א' ($A=70,\; B=70\,\mathrm{dB/oct}$):</strong> $f_{\mathrm{stop}} = 2^1 f_c = 2f_c \implies$ קונסרבטיבי $f_s > 2f_{\mathrm{stop}} = \mathbf{4f_c}$, ללא התחזות עד $f_c$: $f_s > f_{\mathrm{stop}}+f_c = \mathbf{3f_c}$.</li>
          <li><strong>דוגמה ב' ($A=70,\; B=90\,\mathrm{dB/oct}$):</strong> $f_{\mathrm{stop}} = 2^{7/9} f_c \approx 1.715f_c \implies$ קונסרבטיבי $\mathbf{3.43f_c}$, ללא התחזות עד $f_c$: $\mathbf{2.72f_c}$.</li>
        </ul>
        <p><strong>למה $f_s=2f_c$ נכשל?</strong> ב-$f_c$ עדיין עוברים $70.7\%$ מהאמפליטודה ($-3\,\mathrm{dB}$), ולכן כל תחום המעבר $(f_c, f_{\mathrm{stop}})$ מתקפל אחורה אל פס המדידה!</p>`
    },
    {
      id: "cs-5", arch: "T7", module: "dft",
      title: "מקרה בוחן 5: שני תדרים, DFT אחד — אבחון התחזות, ריפוד ו-f_s=2f",
      source: "תרגול 3 המלא",
      summary: R`$N=100,\; f_s=100\,\mathrm{Hz}$ עם שני פיקים בגובה $1/2$ ב-$k=15$ וב-$k=85$: למה $15$ ו-$85\,\mathrm{Hz}$ בלתי ניתנים להבחנה ומה כן פותר?`,
      body: R`
        <ol>
          <li><strong>מיפוי ומראה:</strong> $T=1\,\mathrm{s},\; \Delta f=1\,\mathrm{Hz} \implies f_{15}=15\,\mathrm{Hz},\; f_{85}=85\,\mathrm{Hz}$. ציר המראה בנייקוויסט הוא $k_{\mathrm{N}}=50$, ולכן בן הזוג של $15$ הוא $100-15=85$ (ולא $35$!).</li>
          <li><strong>זהות דגימות ו-4 תדרים:</strong> $\cos(2\pi\cdot 85 n/100)=\cos(2\pi n - 2\pi\cdot 15 n/100)=\cos(2\pi\cdot 15 n/100)$. ארבעת התדרים החיוביים הנמוכים: $15, 85, 115, 185\,\mathrm{Hz}$. תנאי ייחודיות: $f_{\max} < 50\,\mathrm{Hz}$.</li>
          <li><strong>סכום $15+85\,\mathrm{Hz}$:</strong> מתאחד בנקודות הדגימה ל-$2\cos(2\pi\cdot 15 t_n)$ $\implies$ אותם בינים $k=15, 85$ בגובה $1$.</li>
          <li><strong>ניסיונות כושלים:</strong> ריפוד ל-$L=400$ מזיז ל-$k=60, 340$ (לא פותר!); הקלטה $T=2\,\mathrm{s}$ ($N=200$) מזיזה ל-$k=30, 170$ (נייקוויסט נשאר $50\,\mathrm{Hz}$ — לא פותר!).</li>
          <li><strong>הפתרון + קצה $f_s=170\,\mathrm{Hz}$:</strong> רק העלאת $f_s=200\,\mathrm{Hz}$ ($f_{\mathrm{N}}=100 > 85$) חושפת פיקים ב-$k=85, 115$! וב-$f_s=170\,\mathrm{Hz}$ בדיוק ($f_s=2f$): $\sin(2\pi\cdot 85 t_n)=\sin(\pi n)=0 \implies$ ה-DFT מתאפס לגמרי, בעוד ל-$\cos$ הפיקים מתמזגים לפיק יחיד בגובה $1$ ב-$k=85$.</li>
        </ol>`
    },
    {
      id: "cs-6", arch: "T6", module: "sampling",
      title: "מקרה בוחן 6: הורדת קצב ללא סינון וקיפול פס רעש על פס אות",
      source: "שאלות הכנה Q6 & Q7",
      summary: R`שני תרחישים מתקדמים: דגימה ואז decimation פי 2, וקיפול פס רעש $[400,600]\,\mathrm{Hz}$ ב-$f_s=500\,\mathrm{Hz}$.`,
      body: R`
        <ul>
          <li><strong>הורדת קצב (Q6):</strong> $x(t)=\cos(1000\pi t)+\cos(2400\pi t)$ $\implies$ תדרים אנלוגיים $500\,\mathrm{Hz}$ ו-$1200\,\mathrm{Hz}$.
            לאחר $f_{s1}=1200\,\mathrm{Hz}$ ($f_{\mathrm{N}}=600$): מתקבלים $500\,\mathrm{Hz}$ ו-$0\,\mathrm{Hz}$.
            לאחר הורדת קצב פי 2 ($f_{s2}=600\,\mathrm{Hz},\; f_{\mathrm{N}}=300$): $0$ נשאר $0$, ו-$500$ מתקפל ל-$600-500=\mathbf{100\,\mathrm{Hz}}$!</li>
          <li><strong>חפיפת פס רעש (Q7):</strong> ב-$f_s=500\,\mathrm{Hz}$ ($f_{\mathrm{N}}=250$), מפצלים את הרעש $[400,600]$ ב-$500$: שני התתי-קטעים $[400,500]$ ו-$[500,600]$ מתקפלים אל $\mathbf{[0,100]\,\mathrm{Hz}}$.
            פס אות 1 ($[80,120]$) חופף לרעש בתחום $[80,100]$ (רוחב חפיפה $\mathbf{20\,\mathrm{Hz}}$).
            פס אות 2 ($[260,330]$) מתקפל ל-$[170,240]\,\mathrm{Hz}$ ואינו חופף לרעש.</li>
        </ul>`
    }
  ];

  SP.solvedExams = [
    {
      id: "sol-moed-a", title: "בוחן מועד א' (דצמבר 2025) — פתרון מלא", tag: "בוחן אמיתי",
      items: [
        { q: R`<strong>שאלה 1 (טורי פורייה, T2):</strong> $x(t)=+3$ ב-$[0,1)$ ו-$-3$ ב-$[1,2)$, $T=2$. חשב $b_n$ ואילו הרמוניות לא מתאפסות.`,
          a: R`$\omega_0=\pi$. אות אי-זוגי ואנטי-סימטרי בחצי מחזור ($a_n=0$). $b_n = \frac{4}{2}\int_0^1 3\sin(n\pi t)\,dt = \frac{6}{n\pi}(1-(-1)^n) = \mathbf{\frac{12}{n\pi}}$ עבור $n$ אי-זוגי, ו-$0$ עבור $n$ זוגי. רק ההרמוניות <strong>האי-זוגיות</strong> אינן מתאפסות.` },
        { q: R`<strong>שאלה 2 (התמרת פורייה, T3):</strong> $x(t)=e^{-4t}u(t)-e^{-6t}u(t)+5\delta(t-2)$. חשב $X(f)$ ו-$X(0)$.`,
          a: R`$X(f)=\frac{1}{4+j2\pi f}-\frac{1}{6+j2\pi f}+5e^{-j4\pi f}$. \; $X(0)=\frac{1}{4}-\frac{1}{6}+5=\mathbf{\frac{61}{12}\approx 5.083}$.` },
        { q: R`<strong>שאלה 3 (קיפול ספקטרלי, T5+T8):</strong> $x(t)=\cos(2\pi\cdot 1900t)\cos(2\pi\cdot 500t)$ ב-$f_s=3000$ וב-$f_s=3200\,\mathrm{Hz}$ + טענות.`,
          a: R`(א) פירוק: $\frac{1}{2}\cos(2\pi\cdot 1400t)+\frac{1}{2}\cos(2\pi\cdot 2400t) \implies \mathbf{1400,\; 2400\,\mathrm{Hz}}$. (ב) ב-$3000$ ($f_{\mathrm{N}}=1500$): $2400\to \mathbf{600\,\mathrm{Hz}}$. (ג) ב-$3200$ ($f_{\mathrm{N}}=1600$): תדר 1 מתקפל: $2400\to \mathbf{800\,\mathrm{Hz}}$. (ד) טענות נכונות: <strong>1 ו-4</strong> (2 ו-3 שגויות כי כתבו $f_s$ במקום $f_s/2$).` }
      ]
    },
    {
      id: "sol-moed-b", title: "בוחן מועד ב' (ינואר 2026) — פתרון מלא", tag: "בוחן אמיתי",
      items: [
        { q: R`<strong>שאלה 1 (טורי פורייה, מלכודת T2!):</strong> $x(t)=+2$ ב-$[0,2)$ ו-$-2$ ב-$[2,4)$, $T=4$. חשב את מקדמי הקוסינוס $a_n$ ונמק אילו הרמוניות לא מתאפסות.`,
          a: R`<strong>מלכודת סימטריה!</strong> האות אי-זוגי ($x(-t)=-x(t)$) ולכן <strong>$a_0 = 0$ ו-$a_n = 0$ לכל $n$</strong> (באינטגרציה: $\frac{2}{n\pi}[\sin(n\pi)-\sin(2n\pi)+\sin(n\pi)]=0$). מאנטי-סימטריית חצי מחזור, רק <strong>ההרמוניות האי-זוגיות</strong> (רכיבי סינוס בלבד: $b_n=\frac{8}{n\pi}$) אינן מתאפסות.` },
        { q: R`<strong>שאלה 2 (התמרת פורייה, T3):</strong> $x(t)=3e^{-2t}u(t)-2e^{-5t}u(t)+4\delta(t-1)$.`,
          a: R`$X(f)=\frac{3}{2+j2\pi f}-\frac{2}{5+j2\pi f}+4e^{-j2\pi f}$. \; $X(0)=1.5-0.4+4=\mathbf{5.1}$.` },
        { q: R`<strong>שאלה 3 (קיפול ספקטרלי עם פאזה וסימן!, T5+T8):</strong> $x(t)=\sin(2\pi\cdot 1200t)\cos^2(2\pi\cdot 400t)$ ב-$f_s=2500$ וב-$f_s=3200\,\mathrm{Hz}$ + טענות.`,
          a: R`(א) $\frac{1}{4}\sin(2\pi\cdot 400t)+\frac{1}{2}\sin(2\pi\cdot 1200t)+\frac{1}{4}\sin(2\pi\cdot 2000t) \implies \mathbf{400,\; 1200,\; 2000\,\mathrm{Hz}}$. (ב) ב-$2500$ ($f_{\mathrm{N}}=1250$): $2000\to \mathbf{500\,\mathrm{Hz}}$ (עם היפוך סימן לסינוס: $-0.25\sin(2\pi\cdot 500t)$). (ג) ב-$3200$ ($f_{\mathrm{N}}=1600$): כן! $2000\to \mathbf{1200\,\mathrm{Hz}}$ <strong>עם היפוך סימן</strong> ($-0.25\sin$), שמתחבר אלגברית עם $+0.50\sin(2\pi\cdot 1200t)$ לתוצאה $x[n] = 0.25\sin(2\pi\frac{400}{3200}n) + \mathbf{0.25\sin(2\pi\frac{1200}{3200}n)}$! (ד) <strong>טענה 1 בלבד</strong>.` }
      ]
    },
    {
      id: "sol-prep", title: "שאלות ההכנה לבוחן (Questions_bohan Q1–Q7) — פתרון מורחב", tag: "דף הכנה",
      items: [
        { q: R`<strong>Q1 (T2):</strong> $T=4$, $x(t)=t$ ב-$(-2,0)$, $2-t$ ב-$(0,2)$. כתוב במדרגות, חשב $C_1, C_2$ והספק ממוצע.`,
          a: R`$x(t)=t[u(t+2)-u(t)]+(2-t)[u(t)-u(t-2)]$. אנטי-סימטריית חצי מחזור $x(t+2)=-x(t) \implies \mathbf{C_0=C_2=0}$ מיד! אינטגרציה בחלקים נותנת $\mathbf{C_1=\frac{2(2-j\pi)}{\pi^2}}$. פרסוול: $P=\frac{1}{4}(\frac{8}{3}+\frac{8}{3})=\mathbf{\frac{4}{3}}$.` },
        { q: R`<strong>Q2 (T2):</strong> $x(t)=3t$ ב-$(-1,1)$, $T=2$. אי-זוגיות, $b_1, b_3$, אנרגיה במחזור.`,
          a: R`$x(-t)=-x(t) \implies a_n=0$. \; $b_n=-\frac{6(-1)^n}{n\pi} \implies \mathbf{b_1=\frac{6}{\pi},\; b_3=\frac{2}{\pi}}$. אנרגיה: $E_T=\int_{-1}^{1}9t^2\,dt=\mathbf{6}$.` },
        { q: R`<strong>Q3 (T4):</strong> $x=u(t)-u(t-1),\; h=e^{-2t}u(t),\; y=x*h$.`,
          a: R`$y(t)$ אפס ב-$t<0$, עולה ב-$(0,1)$, דועך ב-$t>1$. $X(f)=\frac{1-e^{-j2\pi f}}{j2\pi f}$, $H(f)=\frac{1}{2+j2\pi f}$, $Y(f)=X(f)H(f)$.` },
        { q: R`<strong>Q4 (T4 + הערת 1/2π):</strong> $p=u(t)-u(t-2),\; v=\cos(4t),\; s=p\cdot v$.`,
          a: R`לא-אפס ב-$[0,2)$. $P(f)=\frac{1-e^{-j4\pi f}}{j2\pi f}$, $V(f)=\frac{1}{2}[\delta(f-\frac{2}{\pi})+\delta(f+\frac{2}{\pi})]$. בתחום $f$ הנכון: $S(f)=(P*V)(f)=\frac{1}{2}[P(f-\frac{2}{\pi})+P(f+\frac{2}{\pi})]$ (בדף הפתרונות באנגלית הופיע פקטור $\frac{1}{2\pi}$ ממוסכמת $\omega$).` },
        { q: R`<strong>Q5 (T5 — רכיב סינוס נעלם!):</strong> $\sin(300\pi t)+0.6\sin(800\pi t)+0.4\sin(1400\pi t)$ ב-$f_s=400\,\mathrm{Hz}$.`,
          a: R`תדרים אנלוגיים: $150, 400, 700\,\mathrm{Hz}$ ($f_{\mathrm{N}}=200$). <strong>תיקון קריטי:</strong> הרכיב $400\,\mathrm{Hz}$ מתאפס זהותית כי $0.6\sin(2\pi n)=0$ (נעלם לגמרי!), ו-$700\,\mathrm{Hz}$ מתקפל ל-$100\,\mathrm{Hz}$ עם היפוך סימן! לכן $x[n]=\sin(\frac{3\pi n}{4})-0.4\sin(\frac{\pi n}{2})$.` },
        { q: R`<strong>Q6 (T6 — כרטיס נפרד):</strong> $x(t)=\cos(1000\pi t)+\cos(2400\pi t)$ ב-$f_{s1}=1200\,\mathrm{Hz}$ ואז הורדת קצב פי 2.`,
          a: R`תדרים אנלוגיים: $500, 1200\,\mathrm{Hz}$. אחרי $f_{s1}=1200$: $500, 0\,\mathrm{Hz}$ (DC). אחרי הורדת קצב פי 2 ($f_{s2}=600, f_{\mathrm{N}}=300$): $\mathbf{0, 100\,\mathrm{Hz}}$ ($500\to 600-500=100$).` },
        { q: R`<strong>Q7 (T6 — כרטיס נפרד):</strong> פסי אות $[80,120], [260,330]$ ופס רעש $[400,600]$ ב-$f_s=500\,\mathrm{Hz}$.`,
          a: R`מפצלים את הרעש ב-$500$: $[400,600]\to\mathbf{[0,100]\,\mathrm{Hz}}$. אות 2 מתקפל ל-$[170,240]$. החפיפה: $[80,120]\cap[0,100]=\mathbf{[80,100]\,\mathrm{Hz}}$, רוחב חפיפה $\mathbf{20\,\mathrm{Hz}}$!` }
      ]
    },
    {
      id: "sol-mock-2026", title: "שני בחנים לדוגמה 2026 (כולל DFT, חלונות ו-Anti-Aliasing)", tag: "סימולציה 2026",
      items: [
        { q: R`<strong>בוחן 1 — DFT (T7):</strong> $N=200,\; f_s=400\,\mathrm{Hz}$, פיקים מנורמלים ב-$k=30, 170$ בגובה $1.5$.`,
          a: R`$T=0.5\,\mathrm{s},\; \Delta f=2\,\mathrm{Hz},\; f_{30}=\mathbf{60\,\mathrm{Hz}},\; A=\mathbf{3}$. מעל נייקוויסט ($200\,\mathrm{Hz}$): $340, 460, 740\,\mathrm{Hz}$. ריפוד ל-$L=800 \implies \Delta f_{\mathrm{pad}}=0.5\,\mathrm{Hz} \implies k=\mathbf{120, 680}$ (רזולוציה נשארת $2\,\mathrm{Hz}$!).` },
        { q: R`<strong>בוחן 2 — Anti-Aliasing (T6):</strong> $f_c=100\,\mathrm{Hz},\; B=60\,\mathrm{dB/oct},\; A=90\,\mathrm{dB}$.`,
          a: R`$f_{\mathrm{stop}}=100\cdot 2^{90/60}=100\cdot 2\sqrt{2}\approx \mathbf{282.8\,\mathrm{Hz}}$. קונסרבטיבי: $f_s > \mathbf{565.7\,\mathrm{Hz}}$; ללא התחזות עד $f_c$: $f_s > \mathbf{382.8\,\mathrm{Hz}}$.` },
        { q: R`<strong>בוחן 2 — מקרה קצה נייקוויסט (T7):</strong> $\sin(2\pi\cdot 60t)$ למשך $T=1\,\mathrm{s}$ בקצבים $120, 100, 200\,\mathrm{Hz}$.`,
          a: R`ב-$120\,\mathrm{Hz}$ ($f_s=2f$): $x[n]=\sin(\pi n)=0 \implies$ <strong>ה-DFT אפס זהותית!</strong> ב-$100\,\mathrm{Hz}$: קיפול ל-$40\,\mathrm{Hz}$ $\implies k=40, 60$. ב-$200\,\mathrm{Hz}$: ללא קיפול $\implies k=60, 140$.` }
      ]
    }
  ];
})();
