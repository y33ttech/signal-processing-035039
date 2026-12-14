/* ==========================================================================
   3 Unseen Realistic Full-Length Symbolic Mock Exams (with Manual Partial-Credit Rubrics)
   + 4 Quick Auto-Graded Timed Drills
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  /* ---- 3 Unseen Realistic Full-Length Symbolic Mock Exams (No Reuse from Practice Bank!) ---- */
  SP.mockExams = [
    {
      id: "unseen-mock-1",
      title: "בוחן מדמה מלא #1 (שאלות חדשות שלא הופיעו בתרגול — כולל DFT)",
      subtitle: "4 שאלות מלאות בסגנון הטכניון: טור פורייה מפוצל, התמרת פורייה + הזזה, קיפול עם התנגשות וסימן, ו-DFT + ריפוד.",
      minutes: 50,
      totalPoints: 100,
      questions: [
        {
          num: 1, points: 25, arch: "T2", title: "טורי פורייה, סימטריה והספק",
          prompt: R`האות המחזורי $x(t)$ בעל מחזור $T = 6$ מוגדר על מחזור אחד על ידי:
            $$x(t) = \begin{cases} +5, & -1.5 < t < 1.5 \\ -5, & 1.5 < |t| < 3 \end{cases}$$
            <ol type="א">
              <li>קבעו האם האות זוגי, אי-זוגי או אף אחד מהם, והסיקו אילו מקדמים ($a_0, a_n, b_n$) מתאפסים מיד.</li>
              <li>חשבו את כל המקדמים הלא-מתאפסים בצורה סגורה, וציינו אילו הרמוניות שורדות.</li>
              <li>חשבו את ההספק הממוצע $P$ באמצעות שוויון פרסוול (או אינטגרציה בזמן).</li>
            </ol>`,
          rubric: [
            { pts: 6, label: "זיהוי זוגיות ($x(-t)=x(t)$) + ממוצע אפס ($a_0=0$) + כל $b_n=0$" },
            { pts: 12, label: "חישוב סגור נכון של $a_n = \\frac{20}{n\\pi}\\sin(n\\pi/2)$ וזיהוי שרק $n$ אי-זוגיים שורדים" },
            { pts: 7, label: "חישוב נכון של $P = 25$" }
          ],
          solution: R`
            <ol type="א">
              <li>האות <strong>זוגי</strong> ($x(-t)=x(t)$) $\implies$ כל $b_n = 0$. השטח החיובי ($5\cdot 3=15$) שווה לשלילי ($-5\cdot 3=-15$) $\implies a_0 = c_0 = 0$. בנוסף מתקיים $x(t+3)=-x(t)$ (אנטי-סימטריית חצי-מחזור) $\implies$ כל ההרמוניות הזוגיות מתאפסות!</li>
              <li>כאן $\omega_0 = \frac{2\pi}{6} = \frac{\pi}{3}$. מזוגיות:
                $$a_n = \frac{4}{6}\left[\int_0^{1.5} 5\cos\!\left(\frac{n\pi}{3}t\right)dt - \int_{1.5}^{3} 5\cos\!\left(\frac{n\pi}{3}t\right)dt\right] = \frac{10}{n\pi}\left[2\sin\!\left(\frac{n\pi}{2}\right) - \sin(n\pi)\right] = \mathbf{\frac{20}{n\pi}\sin\!\left(\frac{n\pi}{2}\right)}.$$
                עבור $n$ זוגי: $a_n = 0$. עבור $n$ אי-זוגי ($1,3,5,\dots$): $a_n = \frac{20(-1)^{(n-1)/2}}{n\pi}$ (כלומר $a_1=\frac{20}{\pi},\; a_3=-\frac{20}{3\pi},\; a_5=\frac{20}{5\pi},\dots$).</li>
              <li>הספק ממוצע: $P = \frac{1}{6}\int_{-3}^{3} (\pm 5)^2\,dt = \mathbf{25}$. (בדיקת שפיות: $\frac{1}{2}a_1^2 = \frac{200}{\pi^2}\approx 20.26 \approx 81\%\cdot 25$ ✓).</li>
            </ol>`
        },
        {
          num: 2, points: 25, arch: "T3+T4", title: "התמרת פורייה, הזזה, קונבולוציה ו-X(0)",
          prompt: R`נתון האות $x(t) = 2e^{-5(t-1)}u(t-1) - e^{-2t}u(t) + 6\delta(t+3)$, ומערכת LTI עם $h(t) = u(t) - u(t-2)$.
            <ol type="א">
              <li>חשבו את $X(f)$ (בתחום $f$ בהרץ) ואת $X(0)$.</li>
              <li>האם $X(0)$ שווה ל-$x(0^+)$? הסבירו במשפט אחד.</li>
              <li>חשבו את $H(f)$ ואת $Y(0)$ עבור המוצא $y(t) = (x * h)(t)$.</li>
            </ol>`,
          rubric: [
            { pts: 10, label: "התמרה מדויקת עם סימני ההזזה $e^{-j2\\pi f}$ ו-$e^{+j6\\pi f}$ + $X(0)=5.9$" },
            { pts: 5, label: "הבחנה נכונה בין $X(0)=\\int x(t)dt$ לבין $x(0^+)=-1$" },
            { pts: 10, label: "$H(f)=\\frac{1-e^{-j4\\pi f}}{j2\\pi f}$, $H(0)=2$, $Y(0)=X(0)H(0)=11.8$" }
          ],
          solution: R`
            <ol type="א">
              <li>$X(f) = \dfrac{2 e^{-j2\pi f}}{5 + j2\pi f} - \dfrac{1}{2 + j2\pi f} + 6 e^{+j6\pi f}$.
                בהצבת $f=0$: $X(0) = \frac{2}{5} - \frac{1}{2} + 6 = 0.4 - 0.5 + 6 = \mathbf{5.9}$.</li>
              <li><strong>לא!</strong> $x(0^+)=-1$ הוא ערך האות ברגע $t=0$, ואילו $X(0)=\int_{-\infty}^{\infty}x(t)\,dt = 5.9$ הוא השטח הכולל (רכיב DC).</li>
              <li>$H(f)=\frac{1-e^{-j4\pi f}}{j2\pi f} = 2\mathrm{sinc}(2f)e^{-j2\pi f} \implies H(0)=2$. ממשפט הקונבולוציה $Y(f)=X(f)H(f)$, ולכן $Y(0) = X(0)\cdot H(0) = 5.9\cdot 2 = \mathbf{11.8}$.</li>
            </ol>`
        },
        {
          num: 3, points: 25, arch: "T5", title: "פירוק טריגונומטרי וקיפול ספקטרלי עם היפוך סימן",
          prompt: R`נתון האות $x(t) = 2\sin(2\pi\cdot 900t)\cos(2\pi\cdot 300t)$ הנדגם בקצב $f_s = 1800\,\mathrm{Hz}$.
            <ol type="א">
              <li>פרקו לסכום סינוסים טהורים ומצאו את כל התדרים והמשרעות לפני הדגימה.</li>
              <li>מצאו את האות הדגום $x[n]$ לאחר קיפול ב-$f_s=1800\,\mathrm{Hz}$ — שימו לב להתנגשות ולסימנים!</li>
              <li>מה היה קורה אילו במקום $\sin\cdot\cos$ היינו דוגמים $y(t) = 2\cos(2\pi\cdot 900t)\cos(2\pi\cdot 300t)$ באותו $f_s=1800\,\mathrm{Hz}$?</li>
            </ol>`,
          rubric: [
            { pts: 8, label: "פירוק $\\sin(2\\pi\\cdot 1200t) + \\sin(2\\pi\\cdot 600t)$" },
            { pts: 10, label: "זיהוי $1200 \\to 600$ עם היפוך סימן ($-\\sin(600)$) וביטול מלא $x[n]\\equiv 0$!" },
            { pts: 7, label: "עבור $\\cos\\cdot\\cos$: אין היפוך סימן, ולכן התאבכות בונה ל-$2\\cos(2\\pi\\cdot 600 t_n)$!" }
          ],
          solution: R`
            <ol type="א">
              <li>$x(t) = \sin(2\pi\cdot 1200 t) + \sin(2\pi\cdot 600 t)$ (שני תדרים: $600\,\mathrm{Hz}$ ו-$1200\,\mathrm{Hz}$, כל אחד באמפליטודה $1$).</li>
              <li>ב-$f_s = 1800\,\mathrm{Hz}$ ($f_{\mathrm{N}}=900\,\mathrm{Hz}$): $600\,\mathrm{Hz}$ נשאר $+\sin(2\pi\cdot 600 t_n)$, ואילו $1200\,\mathrm{Hz} > 900\,\mathrm{Hz}$ מתקפל ל-$1800-1200=600\,\mathrm{Hz}$ <strong>עם היפוך סימן</strong> ($-\sin(2\pi\cdot 600 t_n)$)!
                לכן: $x[n] = \sin(2\pi\frac{600}{1800}n) - \sin(2\pi\frac{600}{1800}n) \equiv \mathbf{0}$ (ביטול מוחלט!).</li>
              <li>עבור $y(t) = \cos(2\pi\cdot 1200t)+\cos(2\pi\cdot 600t)$: הקוסינוס זוגי, לכן $\cos(2\pi\cdot 1200 t_n) = +\cos(2\pi\cdot 600 t_n)$ — שני הרכיבים מתחברים ל-$\mathbf{y[n] = 2\cos(2\pi\frac{600}{1800}n)}$!</li>
            </ol>`
        },
        {
          num: 4, points: 25, arch: "T7", title: "DFT, בינים, ריפוד, פרסוול ו-IDFT",
          prompt: R`<ol type="א">
              <li>חשבו ידנית את ה-DFT הסטנדרטי (הרצאה 6) של $x[n] = [2,\; 0,\; -2,\; 0]$ ($N=4$) ואמתו את שוויון פרסוול.</li>
              <li>דגמו $N=250$ דגימות של אות קוסינוס בקצב $f_s=500\,\mathrm{Hz}$ והתקבל פיק יחיד בצד החיובי בבין $k=40$ בגובה $2.5$ (בנירמול $1/N$). מהם $T$, $\Delta f$, התדר הנצפה $f_{40}$, בן הזוג הסימטרי $k_{\mathrm{mirror}}$, והאמפליטודה $A$?</li>
              <li>אם נרפד את הסדרה מסעיף (ב) באפסים ל-$L=1000$ ונשתמש בנירמול $1/N$: באיזה בין יופיע הפיק, מה גובהו, והאם שופרה היכולת להפריד בין $80\,\mathrm{Hz}$ ל-$81\,\mathrm{Hz}$?</li>
            </ol>`,
          rubric: [
            { pts: 9, label: "$X=[0, 4, 0, 4]$ ואימות פרסוול $E=8 = \\frac{1}{4}(16+16)$" },
            { pts: 9, label: "$T=0.5\\,\\mathrm{s}$, $\\Delta f=2\\,\\mathrm{Hz}$, $f_{40}=80\\,\\mathrm{Hz}$, $k_{\\mathrm{mirror}}=210$, $A=5$" },
            { pts: 7, label: "$k=160$ (מראה $840$), גובה נשאר $2.5$, לא שופרה רזולוציה ($1/T=2\\,\\mathrm{Hz} > 1\\,\\mathrm{Hz}$)" }
          ],
          solution: R`
            <ol type="א">
              <li>$X[k] = 2 + 0 - 2(-1)^k + 0 = 2(1 - (-1)^k) \implies \mathbf{X = [0,\; 4,\; 0,\; 4]}$. פרסוול: $E_{\text{time}} = 4 + 0 + 4 + 0 = 8$; $E_{\text{freq}} = \frac{1}{4}(0+16+0+16) = 8$ ✓!</li>
              <li>$T = \frac{250}{500} = \mathbf{0.5\,\mathrm{s}}$, \; $\Delta f = \frac{1}{0.5} = \mathbf{2\,\mathrm{Hz}}$, \; $f_{40} = 40\cdot 2 = \mathbf{80\,\mathrm{Hz}}$, \; $k_{\mathrm{mirror}} = 250 - 40 = \mathbf{210}$, \; $A/2 = 2.5 \implies \mathbf{A = 5}$.</li>
              <li>$\Delta f_{\mathrm{pad}} = \frac{500}{1000} = 0.5\,\mathrm{Hz} \implies k = \frac{80}{0.5} = \mathbf{160}$ (מראה $840$). בנירמול $1/N$ הגובה נשאר $\mathbf{2.5}$. <strong>לא</strong> שופרה ההפרדה בין $80$ ל-$81\,\mathrm{Hz}$ כי הרזולוציה האמיתית נשארה $\Delta f_{\mathrm{orig}} = 1/T = 2\,\mathrm{Hz}$ (ורוחב פיק מלבני $2/T = 4\,\mathrm{Hz}$)!</li>
            </ol>`
        }
      ]
    },
    {
      id: "unseen-mock-2",
      title: "בוחן מדמה מלא #2 (חלונות dB, Anti-Aliasing, פולסים ו-DFT אי-זוגי)",
      subtitle: "מתמקד בנושאים הנדסיים מהתרגולים ומהרצאות 4–6 שסביר מאוד שיופיעו השנה.",
      minutes: 50,
      totalPoints: 100,
      questions: [
        {
          num: 1, points: 25, arch: "T1+T4", title: "תדר בסיס מדויק (שברים) ורכבת פולסים",
          prompt: R`<ol type="א">
              <li>מצאו $f_0$ ו-$T_0$ המדויקים עבור $x(t) = 7 + \cos\!\left(2\pi\cdot\frac{2}{3}t\right) + \sin\!\left(2\pi\cdot\frac{5}{4}t\right)$. האם האות $x(t) + \cos(2\pi\sqrt{3}t)$ מחזורי?</li>
              <li>פולס מלבני ממורכז בגובה $A=5$ ורוחב $B=0.05\,\mathrm{s}$ חוזר כל $T=0.25\,\mathrm{s}$. חשבו $f_0$, $c_0$, $c_k$, והתדר החיובי הראשון שבו הספקטרום מתאפס. אם מאריכים $T$ ל-$1\,\mathrm{s}$, מה קורה ל-$c_0$, למרווח הקווים ולמיקום האפס בהרץ ובאינדקס $k$?</li>
            </ol>`,
          rubric: [
            { pts: 10, label: "$D=12$, מונים $8,15$, $\\mathrm{GCD}=1 \\Rightarrow f_0=1/12\\,\\mathrm{Hz}, T_0=12\\,\\mathrm{s}$; עם $\\sqrt{3}$ לא מחזורי" },
            { pts: 15, label: "$f_0=4\\,\\mathrm{Hz}, c_0=1, f_{\\mathrm{zero}}=20\\,\\mathrm{Hz}\\;(k=5)$; ב-$T=1$: $f_0=1\\,\\mathrm{Hz}, c_0=0.25$, אפס נשאר $20\\,\\mathrm{Hz}$ ועובר ל-$k=20$" }
          ],
          solution: R`
            <ol type="א">
              <li>קבוע $7$ לא משפיע ($c_0=7$). שברים במכנה משותף $D=12$: $\frac{8}{12}$ ו-$\frac{15}{12}$. $\mathrm{GCD}(8,15)=1 \implies \mathbf{f_0=\frac{1}{12}\,\mathrm{Hz},\; T_0=12\,\mathrm{s}}$. הוספת $\sqrt{3}$ יוצרת יחס אי-רציונלי $\implies$ <strong>אינו מחזורי</strong>.</li>
              <li>ב-$T=0.25\,\mathrm{s}$: $f_0 = 4\,\mathrm{Hz}$, $c_k = \frac{5\cdot 0.05}{0.25}\mathrm{sinc}(0.05\cdot 4k) = \mathbf{1\cdot\mathrm{sinc}(0.2k)}$, $c_0 = \mathbf{1}$, אפס ראשון ב-$1/0.05 = \mathbf{20\,\mathrm{Hz}}$ (קו $k=5$).
                ב-$T=1\,\mathrm{s}$ (פי 4): מרווח קטן פי 4 ל-$\mathbf{1\,\mathrm{Hz}}$, $c_0$ קטן פי 4 ל-$\mathbf{0.25}$, והאפס הראשון <strong>נשאר ב-$20\,\mathrm{Hz}$</strong> (אך עובר לקו $\mathbf{k=20}$).</li>
            </ol>`
        },
        {
          num: 2, points: 25, arch: "T4b", title: "חלונות, הפרדת תדרים וזליגה ב-dB",
          prompt: R`נמדד האות $x(t) = \cos(2\pi\cdot 10t) + 0.01\cos(2\pi\cdot 13.75t)$ דרך חלון מלבני באורך $T = 1\,\mathrm{s}$.
            <ol type="א">
              <li>מה רוחב הפיק המרכזי של החלון המלבני, והיכן יושבים האפסים הראשונים סביב $10\,\mathrm{Hz}$?</li>
              <li>כמה דציבל מתחת לרכיב החזק נמצא הרכיב החלש ($0.01$)?</li>
              <li>חשבו את גובה הפיק הצדי של החלון המלבני ב-$13.75\,\mathrm{Hz}$ בדציבל, והסבירו האם הרכיב החלש ייראה ואיזה חלון יפתור את הבעיה.</li>
            </ol>`,
          rubric: [
            { pts: 7, label: "רוחב $2/T = 2\\,\\mathrm{Hz}$, אפסים ראשונים ב-$9, 11\\,\\mathrm{Hz}$" },
            { pts: 6, label: "$20\\log_{10}(0.01) = -40\\,\\mathrm{dB}$" },
            { pts: 12, label: "$|\\mathrm{sinc}(3.75)| \\approx 0.060 \\Rightarrow -24.4\\,\\mathrm{dB} > -40\\,\\mathrm{dB}$ (נבלע!); מעבר ל-Hamming ($-42\\,\\mathrm{dB}$) או Hanning" }
          ],
          solution: R`
            <ol type="א">
              <li>רוחב פיק מרכזי $= \frac{2}{T} = \mathbf{2\,\mathrm{Hz}}$; אפסים ראשונים ב-$10\pm 1 = \mathbf{9\,\mathrm{Hz}, 11\,\mathrm{Hz}}$.</li>
              <li>$20\log_{10}(0.01) = \mathbf{-40\,\mathrm{dB}}$.</li>
              <li>במרחק $\Delta f = 3.75\,\mathrm{Hz}$ ($u = 3.75\cdot 1 = 3.75$): $|\mathrm{sinc}(3.75)| = \frac{|\sin(3.75\pi)|}{3.75\pi} = \frac{\sqrt{2}/2}{3.75\pi} \approx 0.0600 \implies 20\log_{10}(0.0600) \approx \mathbf{-24.4\,\mathrm{dB}}$. כיוון ש-$-24.4\,\mathrm{dB} > -40\,\mathrm{dB}$, הרכיב החלש <strong>נבלע לגמרי</strong>! חלון <strong>Hamming</strong> (פיק צדי $-42\,\mathrm{dB}$) או <strong>Hanning</strong> (דעיכה מהירה מאוד ב-$3.75/T$) יחשפו אותו מיד.</li>
            </ol>`
        },
        {
          num: 3, points: 25, arch: "T6", title: "תכן Anti-Aliasing וקיפול פס רעש",
          prompt: R`<ol type="א">
              <li>רוצים לדגום אות עד $f_c = 200\,\mathrm{Hz}$ באמצעות דוגם עם תחום דינמי $A = 80\,\mathrm{dB}$ ומסנן Anti-Aliasing בעל הנחתה $B = 40\,\mathrm{dB/octave}$. חשבו את $f_{\mathrm{stop}}$ ואת $f_s$ לפי שני הקריטריונים (הגנת $[0, f_c]$ וקונסרבטיבי).</li>
              <li>אות יושב בפס $[100, 160]\,\mathrm{Hz}$, רעש יושב בפס $[550, 680]\,\mathrm{Hz}$, ודוגמים ב-$f_s = 600\,\mathrm{Hz}$. לאן מתקפל פס הרעש ומה רוחב החפיפה (בהרץ) עם פס האות?</li>
            </ol>`,
          rubric: [
            { pts: 12, label: "$n_{\\mathrm{oct}}=2$, $f_{\\mathrm{stop}}=800\\,\\mathrm{Hz}$, פס עניין $>1000\\,\\mathrm{Hz}$, קונסרבטיבי $>1600\\,\\mathrm{Hz}$" },
            { pts: 13, label: "פיצול ב-$600$: $[550,600]\\to[0,50]$ ו-$[600,680]\\to[0,80]$ $\\Rightarrow$ איחוד $[0,80]\\,\\mathrm{Hz}$ $\\Rightarrow$ אפס חפיפה עם $[100,160]$!" }
          ],
          solution: R`
            <ol type="א">
              <li>$n_{\mathrm{oct}} = \frac{80}{40} = 2 \implies f_{\mathrm{stop}} = 200\cdot 2^2 = \mathbf{800\,\mathrm{Hz}}$.
                הגנת פס $[0,f_c]$: $f_s > 800 + 200 = \mathbf{1000\,\mathrm{Hz}}$; קונסרבטיבי: $f_s > 2\cdot 800 = \mathbf{1600\,\mathrm{Hz}}$.</li>
              <li>$f_{\mathrm{N}}=300\,\mathrm{Hz}$. מפצלים את $[550,680]$ בנקודת הקיפול $600\,\mathrm{Hz}$: $[550,600]\to [0,50]\,\mathrm{Hz}$ ו-$[600,680]\to [0,80]\,\mathrm{Hz}$. האיחוד הוא $\mathbf{[0, 80]\,\mathrm{Hz}}$. פס האות $[100,160]\,\mathrm{Hz}$ אינו מתקפל ואין לו <strong>שום חפיפה</strong> עם $[0,80]\,\mathrm{Hz}$ (רוחב חפיפה $\mathbf{0\,\mathrm{Hz}}$)!</li>
            </ol>`
        },
        {
          num: 4, points: 25, arch: "T7+T8", title: "DFT אורך אי-זוגי, תדר מחוץ לרשת ושאלות אמת/שקר",
          prompt: R`<ol type="א">
              <li>נדגמו $N = 101$ דגימות בקצב $f_s = 101\,\mathrm{Hz}$ של $\cos(2\pi\cdot 20.4 t)$. האם קיים בין בדיוק על תדר נייקוויסט? מהו המיקום התיאורטי $k_{\mathrm{th}}$ ומהו הבין השלם המקסימלי בצד החיובי ומי בן זוגו הסימטרי? האם יש זליגת תדרים?</li>
              <li>קבעו <strong>אמת או שקר</strong> ונמקו בקצרה:
                (1) גודל ה-DFT תמיד סימטרי לכל סדרה $x[n]$.
                (2) ריפוד באפסים מ-$101$ ל-$404$ יעלים את הזליגה של $20.4\,\mathrm{Hz}$.
                (3) $\cos(2\pi\cdot 50t)$ הנדגם ב-$f_s=100\,\mathrm{Hz}$ מתאפס לגמרי בדגימות.</li>
            </ol>`,
          rubric: [
            { pts: 13, label: "אין בין בנייקוויסט ($N$ אי-זוגי), $k_{\\mathrm{th}}=20.4$, שיא ב-$k=20$, מראה $101-20=81$, יש זליגה" },
            { pts: 12, label: "(1) שקר (רק לממשי), (2) שקר (רק אינטרפולציה), (3) שקר (זה $\\sin$, $\\cos$ נותן $(-1)^n$)" }
          ],
          solution: R`
            <ol type="א">
              <li>כיוון ש-$N=101$ <strong>אי-זוגי</strong>, אין בין בדיוק על $f_s/2 = 50.5\,\mathrm{Hz}$ (הצד החיובי $k=0,\dots,50$). $\Delta f=1\,\mathrm{Hz}$, $k_{\mathrm{th}} = 20.4$, השיא הממשי בבין השלם $\mathbf{k=20}$ ובן זוגו $\mathbf{k_{\mathrm{mirror}} = 101 - 20 = 81}$. כיוון ש-$20.4$ אינו שלם — קיימת <strong>זליגת תדרים</strong>!</li>
              <li>(1) <strong>שקר</strong> — סימטריה צמודה מובטחת רק לאות ממשי $x[n]\in\mathbb{R}$.
                (2) <strong>שקר</strong> — ריפוד באפסים רק דוגם את אותה מעטפת זליגה בצפיפות גבוהה יותר ואינו מבטל אותה.
                (3) <strong>שקר</strong> — $\cos(\pi n)=(-1)^n \ne 0$ (רק $\sin(\pi n)=0$ מתאפס!).</li>
            </ol>`
        }
      ]
    },
    {
      id: "unseen-mock-3",
      title: "בוחן מדמה מלא #3 (רמת קושי גבוהה — שילוב מלא של כל הכלים)",
      subtitle: "4 שאלות מאתגרות: שן-מסור אסימטרית, FT עם נגזרת/הזזה, הורדת קצב + פירוק טריגונומטרי, ו-DFT עם 2 תדרים + התחזות.",
      minutes: 50,
      totalPoints: 100,
      questions: [
        {
          num: 1, points: 25, arch: "T2", title: "טור פורייה מרוכב ופרסוול לאות אסימטרי",
          prompt: R`אות מחזורי בעל מחזור $T=2$ מוגדר על $[0,2)$ על ידי $x(t) = 4t$ עבור $0 \le t < 1$, ו-$x(t) = 0$ עבור $1 \le t < 2$.
            <ol type="א">
              <li>חשבו את הממוצע $c_0$ ואת ההספק הממוצע $P$.</li>
              <li>חשבו את $c_1$ (המקדם המרוכב הראשון).</li>
              <li>האם $b_n = 0$ או $a_n = 0$? נמקו.</li>
            </ol>`,
          rubric: [
            { pts: 8, label: "$c_0 = 1$, $P = 8/3$" },
            { pts: 12, label: "$c_1 = \\frac{2(-2 + j\\pi)}{\\pi^2}$ (או שווה ערך)" },
            { pts: 5, label: "אין זוגיות ואין אי-זוגיות (וגם $c_0=1\\ne 0$) $\\Rightarrow$ גם $a_n$ וגם $b_n$ קיימים" }
          ],
          solution: R`
            <ol type="א">
              <li>$c_0 = \frac{1}{2}\int_0^1 4t\,dt = \mathbf{1}$. \; $P = \frac{1}{2}\int_0^1 16t^2\,dt = \mathbf{\frac{8}{3}}$.</li>
              <li>עם $\gamma = -j\pi$ ($e^{\gamma}=-1, \gamma^2=-\pi^2$):
                $$c_1 = \frac{1}{2}\int_0^1 4t e^{-j\pi t}\,dt = 2\left[e^{\gamma t}\left(\frac{t}{\gamma}-\frac{1}{\gamma^2}\right)\right]_0^1 = 2\left[(-1)\left(\frac{1}{-j\pi}+\frac{1}{\pi^2}\right)-\frac{1}{\pi^2}\right] = 2\left(-\frac{j}{\pi}-\frac{2}{\pi^2}\right) = \mathbf{\frac{-4 - 2j\pi}{\pi^2}}.$$</li>
              <li>האות אינו זוגי ואינו אי-זוגי $\implies$ קיימים גם מקדמי קוסינוס $a_n$ וגם מקדמי סינוס $b_n$.</li>
            </ol>`
        },
        {
          num: 2, points: 25, arch: "T3", title: "התמרת פורייה, דואליות ושינוי סקלה",
          prompt: R`<ol type="א">
              <li>נתון $x(t) = 5e^{-3|t|} - 2\delta(t-4) + \delta(t+4)$. מצאו $X(f)$ ו-$X(0)$.</li>
              <li>מכפילים פי $3$ את קבוע הדעיכה ($e^{-9|t|}$ במקום $e^{-3|t|}$). מה קורה לזמן הדעיכה לחצי-ערך ולרוחב הסרט בתדר?</li>
            </ol>`,
          rubric: [
            { pts: 15, label: "$X(f)=\\frac{30}{9+(2\\pi f)^2} - 2e^{-j8\\pi f} + e^{+j8\\pi f}$, $X(0)=\\frac{10}{3}-1=\\frac{7}{3}$" },
            { pts: 10, label: "זמן הדעיכה קטן פי 3, רוחב הסרט בתדר גדל פי 3 (דואליות זמן–תדר)" }
          ],
          solution: R`
            <ol type="א">
              <li>מזוג $e^{-a|t|}\leftrightarrow\frac{2a}{a^2+(2\pi f)^2}$: $X(f) = \dfrac{30}{9+(2\pi f)^2} - 2e^{-j8\pi f} + e^{+j8\pi f}$.
                ב-$f=0$: $X(0) = \frac{30}{9} - 2 + 1 = \frac{10}{3} - 1 = \mathbf{\frac{7}{3}} \approx 2.333$.</li>
              <li>כיווץ בזמן פי $3$ $\implies$ זמן הדעיכה לחצי-ערך קטן פי $3$, ורוחב הסרט בתדר גדל פי $3$.</li>
            </ol>`
        },
        {
          num: 3, points: 25, arch: "T5+T6", title: "דגימה דו-שלבית (הורדת קצב) אחרי מכפלה טריגונומטרית",
          prompt: R`האות $x(t) = \cos(2\pi\cdot 700 t)\cos(2\pi\cdot 200 t)$ נדגם תחילה ב-$f_{s1} = 1600\,\mathrm{Hz}$ ולאחר מכן עובר הורדת קצב פי $2$ ללא מסנן.
            <ol type="א">
              <li>מהם התדרים האנלוגיים לפני הדגימה?</li>
              <li>מהם התדרים הנצפים אחרי דגימה ב-$f_{s1}=1600\,\mathrm{Hz}$?</li>
              <li>מהם התדרים הנצפים אחרי הורדת קצב פי $2$ (קצב אפקטיבי $f_{s2}=800\,\mathrm{Hz}$)?</li>
            </ol>`,
          rubric: [
            { pts: 7, label: "$500\\,\\mathrm{Hz}$ ו-$900\\,\\mathrm{Hz}$" },
            { pts: 9, label: "ב-$1600$ ($f_{\\mathrm{N}}=800$): $500$ נשאר, $900\\to 700\\,\\mathrm{Hz}$" },
            { pts: 9, label: "ב-$800$ ($f_{\\mathrm{N}}=400$): $500\\to 300\\,\\mathrm{Hz}$, $700\\to 100\\,\\mathrm{Hz}$" }
          ],
          solution: R`
            <ol type="א">
              <li>$x(t) = \frac{1}{2}\cos(2\pi\cdot 500t) + \frac{1}{2}\cos(2\pi\cdot 900t) \implies \mathbf{500,\; 900\,\mathrm{Hz}}$.</li>
              <li>ב-$f_{s1}=1600\,\mathrm{Hz}$ ($f_{\mathrm{N}}=800$): $500$ נשאר $\mathbf{500\,\mathrm{Hz}}$; $900$ מתקפל ל-$1600-900=\mathbf{700\,\mathrm{Hz}}$.</li>
              <li>אחרי הורדת קצב פי $2$ ($f_{s2}=800\,\mathrm{Hz},\; f_{\mathrm{N}}^{(2)}=400$): $500\to 800-500=\mathbf{300\,\mathrm{Hz}}$; $700\to 800-700=\mathbf{100\,\mathrm{Hz}}$.</li>
            </ol>`
        },
        {
          num: 4, points: 25, arch: "T7", title: "שני קוסינוסים ב-DFT אחד עם התחזות",
          prompt: R`דוגמים את $x(t) = 2\cos(2\pi\cdot 20t) + 4\cos(2\pi\cdot 100t)$ בקצב $f_s = 120\,\mathrm{Hz}$ במשך $T = 1\,\mathrm{s}$ ($N=120$).
            <ol type="א">
              <li>אילו בינים $k$ מופיעים בגרף ה-DFT המנורמל ($1/N$) ומה גובה כל פיק? (שימו לב לסופרפוזיציה!)</li>
              <li>מהו קצב הדגימה המינימלי $f_s$ (שלם) שיאפשר לראות את שני התדרים כפיקים נפרדים ללא התחזות?</li>
              <li>מה יקרה אם במקום להעלות $f_s$, נכפיל את משך ההקלטה ל-$T=2\,\mathrm{s}$ ($N=240$, אותו $f_s=120\,\mathrm{Hz}$)?</li>
            </ol>`,
          rubric: [
            { pts: 11, label: "$100\\,\\mathrm{Hz} \\to 20\\,\\mathrm{Hz}$ (קוסינוס לא הופך סימן!) $\\Rightarrow$ סה\"כ $6\\cos(2\\pi\\cdot 20 t_n)$ $\\Rightarrow$ רק $k=20, 100$ בגובה $3$!" },
            { pts: 7, label: "$f_s > 2\\cdot 100 = 200\\,\\mathrm{Hz}$ (למשל $201\\,\\mathrm{Hz}$)" },
            { pts: 7, label: "$k=40, 200$ עדיין בגובה $3$ — הארכת $T$ לא משנה $f_{\\mathrm{N}}=60\\,\\mathrm{Hz}$ ולא מפרידה התחזות!" }
          ],
          solution: R`
            <ol type="א">
              <li>$f_{\mathrm{N}}=60\,\mathrm{Hz}$. התדר $100\,\mathrm{Hz}$ מתקפל ל-$|120-100|=20\,\mathrm{Hz}$, וכיון שזה <strong>קוסינוס</strong> (זוגי!), $\cos(2\pi\cdot 100 t_n) = +\cos(2\pi\cdot 20 t_n)$. לכן $x[n] = \mathbf{6\cos(2\pi\cdot 20 t_n)}$!
                מופיעים רק שני פיקים ב-$\mathbf{k=20}$ ו-$\mathbf{k=100}$, כל אחד בגובה $A/2 = \mathbf{3}$ (בנירמול $1/N$; או $360$ בסטנדרטי).</li>
              <li>כדי ש-$100\,\mathrm{Hz} < f_s/2$ חייבים $f_s > 200\,\mathrm{Hz}$ (השלם המינימלי: $\mathbf{201\,\mathrm{Hz}}$).</li>
              <li>הארכת $T$ ל-$2\,\mathrm{s}$ באותו $f_s=120\,\mathrm{Hz}$ משאירה $f_{\mathrm{N}}=60\,\mathrm{Hz}$ ללא שינוי! שני התדרים עדיין מתלכדים ב-$20\,\mathrm{Hz}$ — הפיקים רק זזים ל-$k=40, 200$ (גובה $3$).</li>
            </ol>`
        }
      ]
    }
  ];

  /* ---- Guided Revision Timed Drills & 5 Realistic 30-Min Moed B 2027 Visual Quizzes (All 25 Variations!) ---- */
  SP.exams = [
    {
      id: "moed-b-2026-sim-1",
      title: "סימולציית מועד ב' 2027 — נוסח 1 (שינוי פרמטרים ישיר · 30 דק')",
      desc: "5 שאלות גרפיות במתכונת המדויקת של מועד א' 2027 (ללא מחשבון): קו DC + |c_k|, מלבן עם B=0.5s, רזולוציה Δf=1Hz, ריפוד ל-L=500 וקיפול f_s=80Hz.",
      minutes: 30,
      questionIds: ["moedb26-01", "moedb26-03", "moedb26-05", "moedb26-07", "moedb26-09"]
    },
    {
      id: "moed-b-2026-sim-2",
      title: "סימולציית מועד ב' 2027 — נוסח 2 (הטוויסטים הקלאסיים · 30 דק')",
      desc: "הטוויסטים החמים מתוך שקפי ההרצאות: פרסוול על |c_k|, הזזת מלבן בזמן, חלון Hanning (4/T), הכפלת f_s ב-T קבוע, ומלכודת הסינוס בדגימה!",
      minutes: 30,
      questionIds: ["moedb26-02", "moedb26-04", "moedb26-06", "moedb26-08", "moedb26-10"]
    },
    {
      id: "moed-b-2026-sim-3",
      title: "סימולציית מועד ב' 2027 — נוסח 3 (גבולות T≠1 ו-2T · 30 דק')",
      desc: "מלכודות מחזור וגבול: |c_k| עם T=0.5s, מלבן בשטח קבוע AB, בדיוק T=4s (גבול נגיעה!), הכפלת משך ההקלטה 2T ב-DFT, וזיהוי תדר שכן מתאים לדגימות.",
      minutes: 30,
      questionIds: ["moedb26-11", "moedb26-14", "moedb26-17", "moedb26-20", "moedb26-23"]
    },
    {
      id: "moed-b-2026-sim-4",
      title: "סימולציית מועד ב' 2027 — נוסח 4 (פאזה, זליגה ונייקוויסט · 30 דק')",
      desc: "ספקטרום פאזה ∠c_k (קוסינוס מול סינוס), מלבן רחב B=4s, רכיב חלש -25dB (בחירת חלון), זליגת DFT ב-5.5Hz ונקודת נייקוויסט (-1)^n.",
      minutes: 30,
      questionIds: ["moedb26-12", "moedb26-15", "moedb26-18", "moedb26-21", "moedb26-24"]
    },
    {
      id: "moed-b-2026-sim-5",
      title: "סימולציית מועד ב' 2027 — נוסח 5 (LPF, אקספוננט ונירמול · 30 דק')",
      desc: "גל ריבועי + מסנן LPF, דואליות e^{-λ|t|} משקף 14, רזולוציית Δf=2Hz, נירמול DFT סטנדרטי מול 1/N, וקיפול ב-f_s=120Hz.",
      minutes: 30,
      questionIds: ["moedb26-13", "moedb26-16", "moedb26-19", "moedb26-22", "moedb26-25"]
    },
    {
      id: "moed-a-sim",
      title: "תרגול חזרה מונחה: סעיפי מועד א' + DFT (מבנק התרגול)",
      desc: "תרגול חזרה על זמן עם בדיקה אוטומטית (משתמש בשאלות בנק התרגול; לבוחן חדש לגמרי בחרו בבוחן מדמה למעלה).",
      minutes: 35,
      questionIds: ["fs-02", "ft-01", "samp-01", "samp-03", "dft-01", "dft-08"]
    },
    {
      id: "moed-b-sim",
      title: "תרגול חזרה מונחה: מועד ב' + היפוך סימן + DFT (מבנק התרגול)",
      desc: "תרגול חזרה אוטומטי כולל מלכודת a_n=0, היפוך סימן בקיפול, ונייקוויסט.",
      minutes: 35,
      questionIds: ["fs-01", "ft-02", "samp-02", "samp-08", "dft-02", "dft-06"]
    },
    {
      id: "dft-mastery-drill",
      title: "תרגול חזרה מונחה: שליטה מלאה ב-DFT (14 שאלות)",
      desc: "כיסוי מלא של כל וריאציות ה-DFT: חישוב ידני, IDFT, פרסוול, אורך אי-זוגי, זליגה, נירמול וריפוד.",
      minutes: 30,
      questionIds: ["dft-01", "dft-02", "dft-03", "dft-04", "dft-05", "dft-06", "dft-07", "dft-08", "dft-09", "dft-10", "dft-11", "dft-12", "dft-13", "dft-14"]
    },
    {
      id: "blitz-traps",
      title: "תרגול חזרה מונחה: בזק מלכודות וגרפים (15 דק')",
      desc: "שאלות ההבנה, קריאת הגרפים ורב-הברירה הכי מכשילות מכל ההרצאות והבחנים.",
      minutes: 15,
      questionIds: ["sig-03", "sig-06", "sig-07", "fs-03", "fs-06", "ft-03", "ft-07", "ft-08", "samp-03", "samp-05", "dft-04", "dft-05", "dft-06", "dft-14", "graph-01", "graph-02"]
    }
  ];
})();
