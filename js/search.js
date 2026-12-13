/* ==========================================================================
   Local Comprehensive Search Engine (100% Offline, Multi-Term, Typo-Tolerant)
   Indexes ALL course references:
     - 8 Topic Workspaces & Solution Templates
     - All Formulas, Trig Identities, Integral Templates, FT Pairs, 12 Traps
     - 24-Card Conceptual True/False Encyclopedia
     - 6 Deep Case Studies + All Solved Past Quizzes (Moed A, Moed B, Prep Q1-Q7)
     - All Practice Questions & All Engineering Calculators
   Returns concise answer/formula first + expandable details + direct jump link.
   ========================================================================== */
window.SP = window.SP || {};

(function () {
  const R = String.raw;

  const SYNONYMS = {
    "bn": ["b_n", "סינוס", "מקדמי פורייה", "fourier series", "אי זוגי"],
    "an": ["a_n", "קוסינוס", "מקדמי פורייה", "זוגי", "מועד ב 1"],
    "ck": ["c_k", "מרוכב", "קומפלקסי", "טור פורייה"],
    "fs": ["f_s", "קצב דגימה", "sampling", "נייקוויסט"],
    "fn": ["f_n", "נייקוויסט", "nyquist", "fs/2"],
    "df": ["Δf", "delta f", "רזולוציה", "מרווח בינים", "1/t"],
    "delta": ["הלם", "דיראק", "dirac", "δ", "sifting"],
    "sinc": ["חלון", "מלבן", "מריחה", "זליגה", "sidelobe", "-13db"],
    "ריפוד": ["zero-padding", "padding", "אפסים", "אינטרפולציה", "dft"],
    "nyquist": ["נייקוויסט", "שאנון", "קיפול", "aliasing", "fs/2", "f_s=2f"],
    "aliasing": ["קיפול", "התחזות", "אקורדיון", "דגימה", "nyquist"],
    "parseval": ["פרסוול", "אנרגיה", "הספק", "dft", "טור פורייה"],
    "אי-זוגי": ["אי זוגי", "odd", "an=0", "bn"],
    "זוגי": ["even", "bn=0", "an"],
    "db/oct": ["anti-aliasing", "f_stop", "מסנן", "אוקטבה", "הנחתה"],
    "-13db": ["חלון מלבני", "פיקים צדיים", "sidelobe", "windowing", "sinc"],
    "sin": ["cos^2", "טריגונומטריה", "פירוק", "מועד ב 3"]
  };

  function stripHtml(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function normText(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[׳'״"`]/g, "")
      .replace(/Δ/g, "delta ")
      .replace(/δ/g, "delta ")
      .replace(/π/g, "pi ")
      .replace(/[\u2013\u2014\-_]/g, " ")
      .replace(/[^\u0590-\u05ffa-z0-9/.^()+*\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(s) {
    return normText(s).split(" ").filter((t) => t.length > 0);
  }

  function editDist1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; }
      else {
        if (++diffs > 1) return false;
        if (a.length > b.length) i++;
        else if (b.length > a.length) j++;
        else { i++; j++; }
      }
    }
    return diffs + (a.length - i) + (b.length - j) <= 1;
  }

  let index = null;

  function buildIndex() {
    const docs = [];
    const add = (doc) => {
      const titleNorm = normText(doc.title);
      const kwNorm = normText((doc.keywords || []).join(" "));
      const bodyNorm = normText(stripHtml(doc.summary + " " + (doc.detail || "")));
      const tokens = new Set([...tokenize(titleNorm), ...tokenize(kwNorm), ...tokenize(bodyNorm)]);
      docs.push({ ...doc, _title: titleNorm, _kw: kwNorm, _body: bodyNorm, _tokens: Array.from(tokens) });
    };

    /* 1. High-priority curated exam-instant cards (disambiguations & hot lookups) */
    add({
      id: "hot-x0", kind: "הבחנה קריטית", topicId: "ft", source: "SP_Class3_FT2.pdf · שקף 8",
      title: "הבחנה: x(0) בזמן מול X(0) בהתמרת פורייה",
      keywords: ["x(0)", "X(0)", "dc", "שטח", "ערך התחלתי", "f=0", "t=0"],
      summary: R`<strong>$x(0)$</strong> = ערך האות בזמן $t=0$. \quad <strong>$X(0) = \int_{-\infty}^{\infty} x(t)\,dt$</strong> = השטח הכולל (רכיב DC) ב-$f=0$!`,
      detail: R`<p>לדוגמה ב-$x(t)=3e^{-2t}u(t)$: $x(0^+)=3$, בעוד $X(0)=\frac{3}{2}=1.5$. במועד א'/ב' שאלה 2 מבקשים את $X(0)$ — הציבו $f=0$ ב-$X(f)$ ואמתו עם האינטגרל בזמן.</p>`
    });
    add({
      id: "hot-bn", kind: "נוסחת מפתח", topicId: "fs", source: "SP_Class2_FourierSeriesUD.pdf · שקפים 10, 19",
      title: "מקדמי פורייה סינוסיים b_n (וקיצור אי-זוגי)",
      keywords: ["bn", "b_n", "סינוס", "מקדמי פורייה", "אי זוגי", "odd", "מועד א 1"],
      summary: R`$$b_n = \frac{2}{T}\int_T x(t)\sin(2\pi n f_0 t)\,dt = -2\mathrm{Im}(c_n)$$ לגל מרובע אי-זוגי $\pm A$: $b_n = \frac{4A}{\pi n}$ לאי-זוגיים ו-$0$ לזוגיים.`,
      detail: R`<p>לאות אי-זוגי ($x(-t)=-x(t)$): כל $a_0=a_n=0$ וניתן לחשב $b_n=\frac{4}{T}\int_0^{T/2}x(t)\sin(n\omega_0 t)\,dt$. לאות זוגי: כל $b_n=0$.</p>`
    });
    add({
      id: "hot-odd-sym", kind: "קיצור סימטריה", topicId: "fs", source: "SP_Class2_FourierSeriesUD.pdf · שקף 19 · מועד ב' Q1",
      title: "סימטריה אי-זוגית (Odd) ואנטי-סימטריית חצי-מחזור",
      keywords: ["אי זוגי", "אי-זוגי", "odd", "סימטריה", "an=0", "a_n=0", "מועד ב 1"],
      summary: R`<strong>אי-זוגי</strong> $x(-t)=-x(t) \implies$ <strong>כל $a_0=a_n=0$!</strong> (רק $b_n$). \; <strong>חצי-מחזור</strong> $x(t+T/2)=-x(t) \implies$ <strong>כל ההרמוניות הזוגיות אפס!</strong>`,
      detail: R`<p><strong>מלכודת מועד ב' שאלה 1:</strong> לגל $+2$ ב-$[0,2)$ ו-$-2$ ב-$[2,4)$ יש סימטריה אי-זוגית, ולכן כל מקדמי הקוסינוס $a_n = 0$!</p>`
    });
    add({
      id: "hot-delta", kind: "נוסחת מפתח", topicId: "ft", source: "SP_Class1_Intro.pdf · שקפים 24–27 · SP_Class3_FT2.pdf",
      title: "פונקציית הלם דיראק δ(t) והתמרת פורייה שלה",
      keywords: ["delta", "הלם", "דיראק", "dirac", "sifting", "דגימה", "הזזה"],
      summary: R`$$\delta(t)\leftrightarrow 1,\qquad \delta(t-t_0)\leftrightarrow e^{-j2\pi f t_0},\qquad \int g(t)\delta(t-t_0)\,dt = g(t_0)$$`,
      detail: R`<p>סימן ההזזה: $t - t_0 \implies e^{-j2\pi f t_0}$, ואילו $t + t_0 \implies e^{+j2\pi f t_0}$. ב-$f=0$: $B e^{-j2\pi\cdot 0\cdot t_0} = B$.</p>`
    });
    add({
      id: "hot-parseval-dft", kind: "נוסחת מפתח", topicId: "dft", source: "SP_Class6_DFT.pdf · שקף 17 · tut3.pdf",
      title: "שוויון פרסוול עבור DFT (שתי המוסכמות)",
      keywords: ["parseval", "dft", "פרסוול", "אנרגיה", "הספק", "1/N", "נירמול"],
      summary: R`<strong>הרצאה 6 (סטנדרטי):</strong> $\sum_{n=0}^{N-1}|x[n]|^2 = \frac{1}{N}\sum_{k=0}^{N-1}|X[k]|^2$. \; <strong>תרגול 3 ($1/N$):</strong> $\frac{1}{N}\sum|x[n]|^2 = \sum|C[k]|^2$.`,
      detail: R`<p>דוגמה: עבור $x=[1,2,3,4]$ ($N=4$): $X=[10, -2+2j, -2, -2-2j]$. אנרגיה בזמן $=1+4+9+16=30$; אנרגיה בתדר $=\frac{1}{4}(100+8+4+8)=30$ ✓.</p>`
    });
    add({
      id: "hot-rect-13db", kind: "חלונות וזליגה", topicId: "windowing", source: "SP_Class4_PropLinear.pdf · שקפים 20–27 · tut2_sol",
      title: "חלון מלבני — פיקים צדיים (-13 dB) והשוואת חלונות",
      keywords: ["-13db", "13db", "sidelobe", "פיקים צדיים", "חלון מלבני", "hanning", "hamming", "sinc", "זליגה"],
      summary: R`<strong>מלבני:</strong> רוחב $2/T$, פיק צדי ראשון <strong>$-13.3\,\mathrm{dB}$</strong>. \; <strong>Hanning:</strong> $4/T$, $-31.5\,\mathrm{dB}$. \; <strong>Hamming:</strong> $4/T$, $-42\,\mathrm{dB}$.`,
      detail: R`<p>כאשר רכיב תקלה חלש (למשל $0.02 \Rightarrow -34\,\mathrm{dB}$) נבלע תחת הפיקים הצדיים של החלון המלבני, מעבר ל-Hanning או Hamming מנחית את הזליגה וחושף אותו.</p>`
    });
    add({
      id: "hot-aa-dboct", kind: "מסנן Anti-Aliasing", topicId: "antialiasing", source: "SP_Class5_SamplingEx.pdf · שקפים 28–31",
      title: "חישוב מסנן Anti-Aliasing (dB/oct, f_stop, f_s)",
      keywords: ["db/oct", "dB/oct", "anti-aliasing", "f_stop", "fstop", "מסנן", "אוקטבה", "הנחתה", "fc"],
      summary: R`$$n_{\mathrm{oct}}=\frac{A}{B},\qquad f_{\mathrm{stop}}=f_c\cdot 2^{A/B},\qquad f_s > f_{\mathrm{stop}}+f_c \;\text{(פס עניין)}\;\text{ או }\; 2f_{\mathrm{stop}}\;\text{(קונסרבטיבי)}$$`,
      detail: R`<p>למשל $f_c=100\,\mathrm{Hz},\; B=60\,\mathrm{dB/oct},\; A=90\,\mathrm{dB} \implies f_{\mathrm{stop}}=282.84\,\mathrm{Hz} \implies f_s > 382.84\,\mathrm{Hz}$.</p>`
    });
    add({
      id: "hot-sincos2", kind: "שאלת בוחן + תבנית", topicId: "sampling", source: "Bohan_moed_B.pdf · שאלה 3",
      title: "פירוק sin·cos² וקיפול עם היפוך סימן (מועד ב' שאלה 3)",
      keywords: ["sin cos^2", "cos^2", "מועד ב 3", "מועד ב", "קיפול", "הורדת חזקה", "3200", "2500", "התנגשות"],
      summary: R`$\sin(2\pi\cdot 1200t)\cos^2(2\pi\cdot 400t) = \frac{1}{4}\sin(400) + \frac{1}{2}\sin(1200) + \frac{1}{4}\sin(2000)$. ב-$f_s=3200\,\mathrm{Hz}$: $2000\to -0.25\sin(1200) \implies$ סה"כ $+0.25\sin(1200)$!`,
      detail: R`<p>זהות: $\cos^2\theta=\frac{1+\cos 2\theta}{2}$, ואז $\sin\alpha\cos\beta=\frac{1}{2}[\sin(\alpha+\beta)+\sin(\alpha-\beta)]$. ב-$f_s=2500\,\mathrm{Hz}$: $2000\to 500\,\mathrm{Hz}$ ($-0.25\sin$). ב-$3200\,\mathrm{Hz}$: $2000$ מתקפל אל $1200\,\mathrm{Hz}$ עם היפוך סימן ומתחבר אלגברית!</p>`
    });
    add({
      id: "hot-nyquist", kind: "משפט הדגימה", topicId: "sampling", source: "SP_Class5_SamplingEx.pdf · שקפים 10, 23–24 · tut3.pdf סעיף 1.5.3",
      title: "משפט הדגימה (שאנון–נייקוויסט) ומקרי קצה f_s = 2f",
      keywords: ["nyquist", "נייקוויסט", "שאנון", "f_s=2f", "fs/2", "תדר נייקוויסט", "שוויון חזק"],
      summary: R`$$f_s > 2f_{\max} \iff f_{\max} < f_{\mathrm{N}} = \frac{f_s}{2}$$ (אי-שוויון <strong>חזק</strong>!). בדיוק על $f_s=2f$: $\sin(\pi n)=0$ נעלם לגמרי, ואילו $\cos(\pi n)=(-1)^n$ נשמר!`,
      detail: R`<p>מעל $f_s/2$ מתרחש קיפול ספקטרלי (Aliasing) בלתי הפיך אל $f_{\mathrm{alias}}=\min|f - m f_s|$ (עם היפוך סימן לסינוס באזור $(f_s/2, f_s)$). גם כש-$f_s > f_{\max}$ עדיין יש קיפול אם $f_{\max} > f_s/2$!</p>`
    });
    add({
      id: "hot-zeropad", kind: "אלגוריתם DFT", topicId: "dft", source: "SP_Class6_DFT.pdf · שקפים 19–24 · tut3.pdf סעיף 1.4",
      title: "ריפוד באפסים (Zero-Padding) — מה משתנה ומה לא?",
      keywords: ["ריפוד", "אפסים", "zero-padding", "padding", "רזולוציה", "אינטרפולציה", "L", "dft"],
      summary: R`מרווח בינים קטן ל-$\Delta f_{\mathrm{pad}} = f_s/L$ (גרף חלק יותר), אך <strong>הרזולוציה האמיתית ($1/T$), הזליגה ונייקוויסט ($f_s/2$) לא משתנים!</strong>`,
      detail: R`<p>בנירמול $1/N$ גובה הפיק נשמר ($A/2$); בנירמול $1/L$ גובה הפיק קטן פי $N/L$. כדי לשפר רזולוציה צריך להגדיל $T$; כדי למנוע התחזות צריך להגדיל $f_s$.</p>`
    });

    /* 2. All Workflows & Templates */
    (SP.workflows || []).forEach((w) => {
      add({
        id: `wf-${w.id}`, kind: `תבנית פתרון ${w.id}`, topicId: w.topicId, source: w.source,
        title: w.title,
        keywords: [w.id, w.cues, w.anchors],
        summary: w.miniExample,
        detail: `${w.template || ""}<ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol><div class="sp-box check" style="margin:6px 0 0">${w.sanityCheck}</div>`
      });
    });

    /* 3. All 24 Conceptual Encyclopedia Cards */
    (SP.concepts || []).forEach((c) => {
      add({
        id: `con-${c.id}`, kind: c.ok ? "אמת ✓" : "שקר ✗", topicId: c.topic, source: c.source,
        title: c.claim,
        keywords: [c.topic, c.ok ? "נכון אמת" : "לא נכון שקר"],
        summary: `<span class="tag ${c.ok ? "ok" : "bad"}">${c.ok ? "אמת (True)" : "שקר (False)"}</span> ${c.why}`,
        detail: ""
      });
    });

    /* 4. All Reference Tables (FT pairs, trig, integrals, traps) */
    const rt = SP.referenceTables || {};
    (rt.ftPairs || []).forEach((p, i) => {
      add({
        id: `ftpair-${i}`, kind: "זוג FT", topicId: "ft", source: "SP_Class3_FT2.pdf · טבלת התמרות",
        title: `התמרת פורייה: ${stripHtml(p[0])}`,
        keywords: ["התמרת פורייה", "ft", "זוג", p[2]],
        summary: `${p[0]} $\\Longleftrightarrow$ ${p[1]} — ${p[2]}`,
        detail: ""
      });
    });
    (rt.trigIdentities || []).forEach((t, i) => {
      add({
        id: `trig-${i}`, kind: "זהות טריגונומטרית", topicId: "sampling", source: "זהויות עזר לבוחן",
        title: t.label,
        keywords: ["טריגונומטריה", "זהות", "cos", "sin", "פירוק"],
        summary: `$$${t.tex}$$`,
        detail: ""
      });
    });
    (rt.integrals || []).forEach((t, i) => {
      add({
        id: `int-${i}`, kind: "אינטגרל מוכן", topicId: "fs", source: "תבניות אינטגרציה לטור והתמרת פורייה",
        title: t.label,
        keywords: ["אינטגרל", "חלקים", "טור פורייה", "integral"],
        summary: `$$${t.tex}$$`,
        detail: ""
      });
    });

    /* 5. All 6 Case Studies */
    (SP.caseStudies || []).forEach((cs) => {
      add({
        id: cs.id, kind: `מקרה בוחן (${cs.arch})`, topicId: cs.module === "signals" ? "periodic" : cs.module, source: cs.source,
        title: cs.title,
        keywords: [cs.arch, cs.source],
        summary: cs.summary,
        detail: cs.body
      });
    });

    /* 6. Canonical Deduplicated Solved Past Quizzes, Prep Q1-Q7 & DFT Tutorial (Direct Jump via solId!) */
    (SP.graphicalSolutions || []).forEach((g) => {
      const extraKw = [g.id, g.shortLabel || "", g.shortTopic || "", g.groupTitle, g.arch, "גרף", "פתרון גרפי", g.source, g.topicId];
      if (g.id.startsWith("moed-a-2026-q")) extraKw.push("מועד א 2026", "דצמבר 2026", `שאלה ${g.id.slice(-1)}`, `q${g.id.slice(-1)}`);
      if (g.id.startsWith("moed-b-2026-pred-q")) extraKw.push("מועד ב 2026", "תחזית מועד ב", "טוויסט", `שאלה ${g.id.slice(-1)}`);
      if (g.id === "moed-a-2026-q3") extraKw.push("10.5", "4 שניות", "2/t", "רזולוציה");
      if (g.id === "moed-a-2026-q4") extraKw.push("k=5", "95", "400", "20");
      if (g.id === "moed-a-2026-q5") extraKw.push("30", "70", "130", "40");
      if (g.id === "moed-b-2026-pred-q3") extraKw.push("hanning", "4/t", "8 שניות");
      if (g.id === "moed-b-2026-pred-q5") extraKw.push("סינוס 70", "היפוך סימן", "sin 30");
      if (g.id.startsWith("moed-a-q")) extraKw.push(`מועד א ${g.id.slice(-1)}`, `שאלה ${g.id.slice(-1)}`);
      if (g.id.startsWith("moed-b-q")) extraKw.push(`מועד ב ${g.id.slice(-1)}`, `שאלה ${g.id.slice(-1)}`);
      if (g.id === "moed-b-q3") extraKw.push("sin cos^2", "התנגשות", "היפוך סימן");
      if (g.id.startsWith("prep-q")) extraKw.push(`prep ${g.id.slice(-1)}`, `q${g.id.slice(-1)}`, `הכנה ${g.id.slice(-1)}`);
      if (g.id === "tut3-dft") extraKw.push("תרגול 3", "15", "85", "ריפוד", "נייקוויסט");
      add({
        id: `gs-${g.id}`,
        solId: g.id,
        kind: `פתרון גרפי (${g.arch})`,
        topicId: "past-exams",
        source: g.source,
        title: g.title,
        keywords: extraKw,
        summary: g.quickAnswer,
        detail: `${g.question}<hr>${g.derivation}`
      });
    });

    /* 6b. Unique Mock-2026 items not duplicated in graphicalSolutions */
    (SP.solvedExams || []).filter((ex) => ex.id === "sol-mock-2026").forEach((ex) => {
      ex.items.forEach((it, idx) => {
        add({
          id: `${ex.id}-${idx}`, kind: ex.title, topicId: "past-exams", source: ex.title,
          title: stripHtml(it.q).slice(0, 110),
          keywords: [ex.title, ex.tag],
          summary: it.a,
          detail: `<p><strong>השאלה:</strong> ${it.q}</p><p><strong>פתרון מלא:</strong> ${it.a}</p>`
        });
      });
    });

    /* 7. Practice Questions */
    (SP.questions || []).forEach((q) => {
      add({
        id: `pq-${q.id}`, kind: `שאלת תרגול (${q.arch || ""})`, topicId: q.module === "signals" ? "periodic" : q.module, source: `בנק תרגול · ${q.id}`,
        title: stripHtml(q.prompt).slice(0, 105),
        keywords: [q.id, q.arch || "", q.skill || ""],
        summary: (q.solutionSteps || []).join(" "),
        detail: `<p>${q.prompt}</p><ol>${(q.solutionSteps || []).map((s) => `<li>${s}</li>`).join("")}</ol>`
      });
    });

    index = docs;
    return index;
  }

  function expandQueryTokens(rawQuery) {
    const base = tokenize(rawQuery);
    const expanded = new Set(base);
    // Also check raw phrase match for special forms like "x(0)", "-13db", "db/oct", "sin cos^2"
    const lowerRaw = String(rawQuery || "").trim().toLowerCase();
    for (const [key, syns] of Object.entries(SYNONYMS)) {
      if (lowerRaw.includes(key) || base.includes(normText(key))) {
        syns.forEach((s) => tokenize(s).forEach((t) => expanded.add(t)));
      }
    }
    return { base, expanded: Array.from(expanded), lowerRaw };
  }

  function search(query, limit = 15) {
    if (!index) buildIndex();
    const q = String(query || "").trim();
    if (!q) return [];
    const { base, expanded, lowerRaw } = expandQueryTokens(q);
    const normQ = normText(q);

    const scored = [];
    for (const doc of index) {
      let score = 0;
      let matchedBase = 0;

      // Exact phrase boost (huge weight for "x(0)", "מועד ב 3", "sin cos^2", "-13db", "db/oct")
      if (doc._title.includes(normQ) || doc._kw.includes(normQ)) score += 35;
      if ((doc.keywords || []).some((k) => String(k).toLowerCase() === lowerRaw)) score += 60;
      if (doc.title.toLowerCase().includes(lowerRaw)) score += 30;
      if (doc._body.includes(normQ)) score += 14;

      // Multi-term matching on original query tokens
      for (const t of base) {
        let hit = false;
        if (doc._title.includes(t)) { score += 16; hit = true; }
        if (doc._kw.includes(t)) { score += 18; hit = true; }
        if (doc._body.includes(t)) { score += 6; hit = true; }
        // 1-char typo tolerance for tokens >= 4 chars
        if (!hit && t.length >= 4 && doc._tokens.some((dt) => editDist1(t, dt))) {
          score += 5; hit = true;
        }
        if (hit) matchedBase++;
      }

      // Bonus for matching ALL query words
      if (base.length > 1 && matchedBase === base.length) score += 22;

      // Mild boost from synonym expansion (only if at least 1 base or exact hit occurred, or synonym is strong)
      for (const s of expanded) {
        if (base.includes(s)) continue;
        if (doc._title.includes(s) || doc._kw.includes(s)) score += 4;
      }

      // Small tiebreaker preferring instant curated cards & templates over raw practice questions
      if (doc.id.startsWith("hot-")) score += 6;
      else if (doc.id.startsWith("wf-")) score += 3;

      if (score > 8) scored.push({ doc, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((x) => x.doc);
  }

  SP.search = {
    buildIndex,
    search,
    count: () => (index || buildIndex()).length
  };
})();
