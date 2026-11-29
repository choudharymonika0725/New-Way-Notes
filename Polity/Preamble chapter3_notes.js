(function () {
  const WIKI = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=720`;
  const imgTag = (f, alt, cls = 'nw-img') =>
    `<img class="${cls}" src="${WIKI(f)}" alt="${alt}" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false" />`;

  const S = [];
  function pg(num, pill, titleEn, titleHi, body) {
    return (
      `<section class="nw-page">` +
        `<header class="nw-head">` +
          `<div class="nw-meta">` +
            `<span class="nw-pill">${pill}</span>` +
            `<span class="nw-num">SLIDE ${String(num).padStart(2, '0')}</span>` +
          `</div>` +
          `<h2 class="nw-title">${titleEn} <span class="nw-hi">• ${titleHi}</span></h2>` +
          `<div class="nw-tricolor"><span></span><span></span><span></span></div>` +
        `</header>` +
        `<div class="nw-body">${body}</div>` +
      `</section>`
    );
  }

  // SLIDE 01: Full Preamble Text (English + Hindi) & Illuminator / Vikram Samvat
  S.push(pg(
    1,
    'PREAMBLE TEXT • संविधान की प्रस्तावना',
    'Complete Text of the Preamble (English & Hindi)',
    'मूल अंग्रेजी व हिंदी प्रस्तावना एवं अंगीकृत तिथि',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Constitution of India.jpg', 'Original English Preamble')}` +
          `<figcaption>Illuminated by <b>Beohar Rammanohar Sinha</b> (ब्योहर राममनोहर सिन्हा)</figcaption></figure>` +
        `<div class="nw-preamble-box">` +
          `<span class="nw-k green">WE, THE PEOPLE OF INDIA</span>, having solemnly resolved to constitute India into a ` +
          `<span class="nw-k rose">SOVEREIGN</span>, <span class="nw-k amber">SOCIALIST*</span>, <span class="nw-k cyan">SECULAR*</span>, ` +
          `<span class="nw-k purple">DEMOCRATIC</span>, <span class="nw-k green">REPUBLIC</span> and to secure to all its citizens:<br/>` +
          `<b>JUSTICE</b>, social, economic and political; ` +
          `<b>LIBERTY</b> of thought, expression, belief, faith and worship; ` +
          `<b>EQUALITY</b> of status and of opportunity; and to promote among them all ` +
          `<b>FRATERNITY</b> assuring the dignity of the individual and the unity and <span class="nw-k rose">integrity*</span> of the Nation;<br/>` +
          `IN OUR CONSTITUENT ASSEMBLY this <b>twenty-sixth day of November, 1949</b>, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.` +
        `</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Constitution of India, Hindi calligraphed preamble.jpg', 'Original Hindi Preamble')}` +
          `<figcaption>हिंदी मूल पृष्ठ • विक्रम संवत् 2006 (मार्गशीर्ष शुक्ला सप्तमी)</figcaption></figure>` +
        `<div class="nw-preamble-box">` +
          `<span class="nw-k cyan">हम, भारत के लोग</span>, भारत को एक <span class="nw-k rose">संपूर्ण प्रभुत्व सम्पन्न</span>, ` +
          `<span class="nw-k amber">समाजवादी*</span>, <span class="nw-k cyan">पंथनिरपेक्ष*</span>, <span class="nw-k purple">लोकतंत्रात्मक</span>, ` +
          `<span class="nw-k green">गणराज्य</span> बनाने के लिए, तथा उसके समस्त नागरिकों को:<br/>` +
          `<b>सामाजिक, आर्थिक और राजनैतिक न्याय</b>; <b>विचार, अभिव्यक्ति, विश्वास, धर्म और उपासना की स्वतंत्रता</b>; ` +
          `<b>प्रतिष्ठा और अवसर की समता</b> प्राप्त कराने के लिए; तथा व्यक्ति की गरिमा और राष्ट्र की एकता और <span class="nw-k rose">अखंडता*</span> सुनिश्चित करने वाली <b>बंधुता</b> बढ़ाने के लिए ` +
          `तारीख <b>26 नवम्बर, 1949 ई. (मिति मार्गशीर्ष शुक्ला सप्तमी, संवत् 2006 विक्रमी)</b> को इस संविधान को <b>अंगीकृत, अधिनियमित और आत्मार्पित</b> करते हैं।` +
        `</div>` +
        `<p class="nw-note">* Words marked <b>*</b> (<i>Socialist, Secular, Integrity</i>) were added later by the <b>42nd Amendment Act, 1976</b>.</p>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 02: Quick Revision Recap (Chapters 1 & 2 — 6 High-Yield MCQs)
  S.push(pg(
    2,
    'WARM-UP RECAP • अध्याय 1 व 2 का त्वरित रिवीजन',
    'Quick Revision: Chapters 1 & 2 Key PYQs',
    'पिछले दोनों अध्यायों के 6 महत्वपूर्ण अभ्यास प्रश्न',
    `<div class="nw-card nw-accent-green">` +
      `<div class="nw-flex-sm">` +
        `<div class="nw-thumb">${imgTag('Dr. Bhimrao Ambedkar.jpg', 'Dr. B.R. Ambedkar')}</div>` +
        `<div>` +
          `<div class="nw-tag">6 OPTIONAL REVISION QUESTIONS WITH SOLUTIONS</div>` +
          `<p>Quickly lock in foundational facts from Making &amp; Salient Features before mastering the Preamble.</p>` +
        `</div>` +
      `</div>` +
      `<div class="nw-grid-3 nw-mt-sm">` +
        `<div class="nw-mini"><b>Q1 (Ch 1): Drafting Committee Chairman?</b><br><span class="nw-ok">✓ Dr. Bhimrao Ambedkar</span> (7-member committee)</div>` +
        `<div class="nw-mini"><b>Q2 (Ch 1): Constitution Adopted On?</b><br><span class="nw-ok">✓ 26 November 1949</span> (Enforced: 26 Jan 1950)</div>` +
        `<div class="nw-mini"><b>Q3 (Ch 2): Original Schedules Count?</b><br><span class="nw-ok">✓ 8 Schedules</span> (Presently 12 Schedules)</div>` +
        `<div class="nw-mini"><b>Q4 (Ch 2): Which CAA Deleted Part VII?</b><br><span class="nw-ok">✓ 7th Amendment Act, 1956</span> (22 ➔ 25 Parts)</div>` +
        `<div class="nw-mini"><b>Q5 (Ch 2): Concurrent List Source?</b><br><span class="nw-ok">✓ Australia</span> (Both Union &amp; States legislate)</div>` +
        `<div class="nw-mini"><b>Q6 (Ch 2): Excluded from Schedule 6?</b><br><span class="nw-ok">✓ Manipur</span> (ATM Without Money: A-T-M-M)</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 03: Meaning of Preamble, "Made Last" Trap, Objective Resolution & USA vs Australia
  S.push(pg(
    3,
    'ORIGINS & SOURCES • प्रस्तावना का उद्भव व स्रोत',
    'Meaning, Objective Resolution & Borrowed Sources',
    'प्रस्तावना का अर्थ, उद्देश्य प्रस्ताव एवं विदेशी स्रोत',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">CORE FEATURES • मुख्य बिंदु</div>` +
        `<ul class="nw-list">` +
          `<li><b>Introductory Statement:</b> States reasons &amp; guiding values • <span>परिचयात्मक वक्तव्य</span></li>` +
          `<li><b>Philosophy of Constitution:</b> Reflects vision &amp; spirit • <span>संविधान का दर्शन</span></li>` +
          `<li><b>Summary / Essence:</b> Concise gist of Constitution • <span>संविधान का सारांश</span></li>` +
        `</ul>` +
        `<div class="nw-trap nw-mt-sm">` +
          `<strong>⚠ SSC Exam Trap:</strong> Although placed at the start, the Preamble was drafted <b>LAST — AFTER the entire Constitution was compiled!</b> (संपूर्ण संविधान संकलित होने के बाद बनाया गया।)` +
        `</div>` +
        `<div class="nw-box nw-mt-sm">` +
          `<div class="nw-tag">MOST CONFUSED SOURCE PAIR • स्रोत अंतर</div>` +
          `• <b>Concept / Idea of Preamble:</b> Borrowed from <b>USA</b> (अमेरिका)<br>` +
          `• <b>Language of Preamble:</b> Borrowed from <b>Australia</b> (ऑस्ट्रेलिया)` +
        `</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">DON’T FORGET • उद्देश्य प्रस्ताव (OBJECTIVE RESOLUTION)</div>` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Shri Jawaharlal Nehru.jpg', 'Pt. Jawaharlal Nehru')}` +
          `<figcaption>Moved by <b>Pt. Jawaharlal Nehru</b> before Constituent Assembly</figcaption></figure>` +
        `<div class="nw-stat-row"><span><b>Presented On</b> (प्रस्तुत तिथि)</span><span class="nw-big amber">13 Dec 1946</span></div>` +
        `<div class="nw-stat-row"><span><b>Adopted On</b> (अपनाया गया)</span><span class="nw-big green">22 Jan 1947</span></div>` +
        `<p class="nw-note">The Preamble is a <b>modified version of the Objective Resolution</b> (उद्देश्य प्रस्ताव का ही संशोधित रूप है).</p>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 04: Comments on Preamble, 284 Signers & Source of Power ("We, the People")
  S.push(pg(
    4,
    'SCHOLARS & POWER SOURCE • टिप्पणियाँ एवं शक्ति का स्रोत',
    'Famous Quotes on Preamble & “We, the People of India”',
    'प्रस्तावना पर टिप्पणियाँ व संविधान की शक्ति का स्रोत',
    `<div class="nw-grid-3">` +
      `<div class="nw-card nw-accent-cyan nw-center">` +
        `<div class="nw-mono-badge">NP</div>` +
        `<h4>N.A. Palkhivala</h4><p class="nw-quote">“ID Card of Constitution”</p><small>संविधान का पहचान पत्र</small>` +
      `</div>` +
      `<div class="nw-card nw-accent-amber nw-center">` +
        `<div class="nw-mono-badge">TB</div>` +
        `<h4>Pt. Thakur Das Bhargava</h4><p class="nw-quote">“Jewel Set”</p><small>संविधान का आभूषण समूह</small>` +
      `</div>` +
      `<div class="nw-card nw-accent-purple nw-center">` +
        `<div class="nw-avatar">${imgTag('K. M. Munshi.jpg', 'K.M. Munshi')}</div>` +
        `<h4>K.M. Munshi</h4><p class="nw-quote">“Political Horoscope”</p><small>संविधान की राजनीतिक कुंडली</small>` +
      `</div>` +
    `</div>` +
    `<div class="nw-card nw-accent-rose nw-mt">` +
      `<div class="nw-tag">♥ 24 JAN 1950 MEMORY HOOK: “LIKED BY NEHRU & 283 OTHERS” = 284 SIGNERS</div>` +
      `<p><b>284 Constituent Assembly Members</b> (including Jawaharlal Nehru) signed the Constitution on <b>24 January 1950</b>.</p>` +
    `</div>` +
    `<div class="nw-card nw-accent-green nw-mt">` +
      `<div class="nw-tag">SOURCE OF POWER OF CONSTITUTION • संविधान की शक्ति का स्रोत</div>` +
      `<p><b>“WE, THE PEOPLE OF INDIA” (हम, भारत के लोग):</b> Proves the Constitution is drawn up &amp; enacted <b>by the people through their representatives</b> — and <b>NOT</b> handed down to them by a king or any outside powers (न किसी राजा या बाहरी शक्ति द्वारा सौंपा गया है).</p>` +
    `</div>`
  ));

  // SLIDE 05: Nature Keywords 1 & 2 — Sovereign & Socialist (Marx vs Mixed Economy)
  S.push(pg(
    5,
    'NATURE KEYWORDS 01 & 02 • संप्रभु एवं समाजवादी',
    'Sovereign & Socialist (Marxism vs Mixed Economy)',
    'संप्रभुता व समाजवाद — मार्क्सवाद बनाम भारत की मिश्रित अर्थव्यवस्था',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">01. SOVEREIGN • संप्रभुता</div>` +
        `<ul class="nw-list">` +
          `<li>People hold the <b>supreme right</b> to take decisions on both <b>internal &amp; external matters</b>.</li>` +
          `<li><b>No external power</b> can dictate the Government of India (कोई बाहरी शक्ति भारत को निर्देशित नहीं कर सकती).</li>` +
        `</ul>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">02. SOCIALIST • समाजवादी (42nd CAA 1976)</div>` +
        `<ul class="nw-list">` +
          `<li>Wealth generated socially &amp; <b>shared equally</b>; Govt regulates land &amp; industry to reduce socio-economic inequalities.</li>` +
          `<li><b>India’s Model:</b> Rejected Russian <i>Radical Socialism</i> &amp; pure <i>Capitalism</i> — adopted <b>Nehruvian Democratic Socialism (Mixed Economy = Govt + Private Sector)</b> alongside Gandhian ideals.</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-rose">` +
        `<div class="nw-tag">IDEOLOGY CONTRAST • कार्ल मार्क्स व साम्यवाद</div>` +
        `<div class="nw-flex-sm">` +
          `<div class="nw-thumb">${imgTag('Karl Marx.jpg', 'Karl Marx')}</div>` +
          `<div>` +
            `<p><b>Karl Marx’s Communism (साम्यवाद):</b> Based on <i>Das Capital</i> &amp; <i>The Communist Manifesto</i> — advocates a <b>classless, stateless society</b> via revolution (collective ownership; Ex: Russia).</p>` +
          `</div>` +
        `</div>` +
        `<svg class="nw-svg-wide nw-mt-sm" viewBox="0 0 380 96" aria-hidden="true">` +
          `<rect x="6" y="18" width="110" height="58" rx="8" fill="#1e1b4b" stroke="#f43f5e" stroke-width="2"/><text x="61" y="42" fill="#fda4af" font-size="11" font-weight="800" text-anchor="middle">CAPITALISM</text><text x="61" y="60" fill="#cbd5e1" font-size="10" text-anchor="middle">Private Only</text>` +
          `<rect x="135" y="12" width="110" height="70" rx="8" fill="#064e3b" stroke="#10b981" stroke-width="2.5"/><text x="190" y="38" fill="#6ee7b7" font-size="11" font-weight="800" text-anchor="middle">INDIA: MIXED</text><text x="190" y="56" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Govt + Private</text><text x="190" y="72" fill="#e2e8f0" font-size="9" text-anchor="middle">Nehruvian Model</text>` +
          `<rect x="264" y="18" width="110" height="58" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/><text x="319" y="42" fill="#d8b4fe" font-size="11" font-weight="800" text-anchor="middle">COMMUNISM</text><text x="319" y="60" fill="#cbd5e1" font-size="10" text-anchor="middle">State / Classless</text>` +
        `</svg>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 06: Nature Keywords 3, 4 & 5 — Secular, Democratic & Republic (+ Balram Singh SC Case)
  S.push(pg(
    6,
    'NATURE KEYWORDS 03, 04 & 05 • धर्मनिरपेक्ष, लोकतांत्रिक व गणतंत्र',
    'Secular, Democratic & Republic + SC Ruling',
    'धर्मनिरपेक्षता (सकारात्मक), प्रत्यक्ष-अप्रत्यक्ष लोकतंत्र व गणतंत्र',
    `<div class="nw-grid-3">` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">03. SECULAR • धर्मनिरपेक्ष</div>` +
        `<p>No official state religion; full freedom to follow any or no faith; impartial treatment to all.</p>` +
        `<p><b>Positive Secularism (सकारात्मक):</b> State respects &amp; supports all religions equally.</p>` +
        `<div class="nw-box nw-mt-sm"><b>SC <i>Balram Singh v. UOI</i>:</b> Upheld both <i>Socialist</i> &amp; <i>Secular</i> — Indian Socialism does not restrict private enterprise.</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-purple">` +
        `<div class="nw-tag">04. DEMOCRATIC • लोकतांत्रिक</div>` +
        `<figure class="nw-fig nw-fig-xs">${imgTag('Bundeshaus Bern 2009.jpg', 'Swiss Federal Palace Bern')}<figcaption>Direct: Switzerland • Indirect: India</figcaption></figure>` +
        `<p>Govt <i>Of, By, For the People</i> based on constitutional rules.</p>` +
        `<ul class="nw-list">` +
          `<li><b>Direct Democracy (प्रत्यक्ष):</b> People directly vote on laws (<b>Switzerland</b>).</li>` +
          `<li><b>Indirect Democracy (अप्रत्यक्ष):</b> Elected representatives govern (<b>India</b>).</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">05. REPUBLIC • गणतंत्र</div>` +
        `<figure class="nw-fig nw-fig-xs">${imgTag('Rashtrapati Bhavan, New Delhi.JPG', 'Rashtrapati Bhavan')}<figcaption>Elected Head of State: President</figcaption></figure>` +
        `<p>Head of State (<b>President</b>) is <b>elected by people</b>, NOT hereditary (<i>“राजा का बेटा राजा नहीं बनेगा”</i>). Ultimate authority: <b>People of India</b>.</p>` +
        `<div class="nw-trap"><b>⚠ Did You Know?</b> <b>United Kingdom</b> is Democratic, <b>NOT a Republic</b> (hereditary Monarch)!</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 07: Objectives 1 & 2 — Justice (3 Types • Russia) & Liberty (5 Forms • France)
  S.push(pg(
    7,
    'OBJECTIVES 01 & 02 • संविधान के उद्देश्य',
    'Justice (3 Types) & Liberty (5 Forms)',
    'न्याय के 3 प्रकार व स्वतंत्रता के 5 रूप',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">01. JUSTICE • न्याय (BORROWED FROM RUSSIA)</div>` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Lady Justice Statue, High Court of Andhra Pradesh.jpg', 'Lady Justice Statue')}<figcaption>No discrimination on caste, religion, or gender</figcaption></figure>` +
        `<div class="nw-chips">` +
          `<span class="nw-pill-sm amber">1. Social Justice (सामाजिक)</span>` +
          `<span class="nw-pill-sm green">2. Economic Justice (आर्थिक)</span>` +
          `<span class="nw-pill-sm cyan">3. Political Justice (राजनीतिक)</span>` +
        `</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">02. LIBERTY • स्वतंत्रता (BORROWED FROM FRANCE)</div>` +
        `<p>No unreasonable restrictions on citizens in <b>what they think</b>, <b>how they express</b> thoughts, and <b>how they act</b> upon them.</p>` +
        `<div class="nw-tag nw-mt-sm">5 FORMS OF LIBERTY • स्वतंत्रता के 5 रूप:</div>` +
        `<ol class="nw-ol">` +
          `<li><b>Thought</b> • विचार की स्वतंत्रता</li>` +
          `<li><b>Expression</b> • अभिव्यक्ति की स्वतंत्रता</li>` +
          `<li><b>Belief</b> • विश्वास की स्वतंत्रता</li>` +
          `<li><b>Faith</b> • आस्था की स्वतंत्रता</li>` +
          `<li><b>Worship</b> • उपासना की स्वतंत्रता</li>` +
        `</ol>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 08: Objectives 3 & 4 — Equality (2 Types), Fraternity & France vs Russia Golden Rule
  S.push(pg(
    8,
    'OBJECTIVES 03 & 04 • समानता, बंधुत्व व क्रांति स्रोत',
    'Equality, Fraternity & Golden Source Rule',
    'समानता के 2 प्रकार, बंधुत्व एवं फ्रांस-रूस क्रांति स्रोत',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-purple">` +
        `<div class="nw-tag">03. EQUALITY • समानता (FROM FRANCE)</div>` +
        `<p>All are equal before law; traditional social inequalities must end; equal opportunities for all.</p>` +
        `<div class="nw-chips">` +
          `<span class="nw-pill-sm purple">1. Equality of Status (प्रतिष्ठा)</span>` +
          `<span class="nw-pill-sm cyan">2. Equality of Opportunity (अवसर)</span>` +
        `</div>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">04. FRATERNITY • बंधुत्व (भाईचारा — FROM FRANCE)</div>` +
        `<p>Behave as members of the <b>same family</b>; no citizen treated as inferior (<i>“Bhaichara on Top”</i>). Assures:</p>` +
        `<ul class="nw-list">` +
          `<li><b>Dignity of the Individual</b> (व्यक्ति की गरिमा)</li>` +
          `<li><b>Unity &amp; Integrity of the Nation</b> (राष्ट्र की एकता व अखंडता)</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">GOLDEN PYQ FORMULA • विदेशी स्रोत सार</div>` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Prise de la Bastille.jpg', 'French Revolution 1789')}<figcaption>French Revolution vs Russian Revolution Ideals</figcaption></figure>` +
        `<div class="nw-box">` +
          `<p>🇫🇷 <b>From France (फ्रांस से):</b> <b>Liberty, Equality, Fraternity &amp; Republic</b> (स्वतंत्रता, समानता, बंधुत्व व गणतंत्र)</p>` +
          `<p>🇷🇺 <b>From Russia (रूस से):</b> Ideals of <b>Social, Economic &amp; Political Justice</b> (न्याय के तीनों आदर्श)</p>` +
        `</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 09: Amendability Landmarks — Berubari (1960), Kesavananda Bharati (1973), LIC (1995)
  S.push(pg(
    9,
    'LANDMARK CASES • प्रमुख सर्वोच्च न्यायालय फैसले',
    'Is Preamble Part of Constitution & Amendable?',
    'बेरुबारी (1960), केशवानंद भारती (1973) व एलआईसी केस (1995)',
    `<div class="nw-grid-3">` +
      `<div class="nw-card nw-accent-rose">` +
        `<div class="nw-tag">1. BERUBARI UNION CASE (1960)</div>` +
        `<ul class="nw-list">` +
          `<li><b>NOT a part</b> of Constitution ➔ <b>cannot be amended</b>.</li>` +
          `<li>Merely a <b>key to understanding</b> the Constitution.</li>` +
          `<li>Not legally enforceable.</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">2. KESAVANANDA BHARATI (1973)</div>` +
        `<figure class="nw-fig nw-fig-xs">${imgTag('Keshavananda Bharati.JPG', 'Swami Kesavananda Bharati')}<figcaption><b>13-Judge Bench • 7–6 Majority</b></figcaption></figure>` +
        `<ul class="nw-list">` +
          `<li><b>Overruled Berubari!</b> Held Preamble <b>IS a part</b> of Constitution.</li>` +
          `<li><b>Can be amended</b> under <b>Article 368</b>, provided <b>Basic Structure</b> is NOT destroyed.</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">3. LIC OF INDIA CASE (1995)</div>` +
        `<figure class="nw-fig nw-fig-xs">${imgTag('Supreme Court of India 01.jpg', 'Supreme Court of India')}<figcaption>Reaffirmed Integral Part Status</figcaption></figure>` +
        `<p>Supreme Court once again <b>reaffirmed the Kesavananda Bharati ruling</b> that the Preamble is an integral part of the Constitution.</p>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 10: Enforceability, 42nd Amendment (1976) S-I-S Trick & Ch 3 Quiz Solutions
  S.push(pg(
    10,
    'ENFORCEABILITY & 42nd CAA • प्रवर्तनीयता एवं S-I-S ट्रिक',
    'Enforceability, 42nd Amendment (1976) & Quiz Answers',
    'न्यायालय में प्रवर्तनीयता, एकमात्र संशोधन व अभ्यास उत्तर',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-rose">` +
        `<div class="nw-tag">ENFORCEABILITY OF PREAMBLE • प्रवर्तनीयता</div>` +
        `<ul class="nw-list">` +
          `<li><b>NOT enforceable</b> in a Court of Law (न्यायालय में प्रवर्तनीय नहीं).</li>` +
          `<li><b>Neither</b> a source of power <b>nor</b> a restriction on the Legislature.</li>` +
          `<li>Acts as an <b>aid to legal interpretation</b> of unclear constitutional provisions.</li>` +
          `<li><b>SC Reaffirmation:</b> Dismissed PIL seeking mandatory morning school assembly recitation of Preamble (non-enforceable by writ).</li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">AMENDED ONLY ONCE • 42nd AMENDMENT ACT, 1976</div>` +
        `<p>Added <b>3 New Words</b> — Remember with <b>S-I-S (or I-S-S)</b> Trick:</p>` +
        `<div class="nw-chips">` +
          `<span class="nw-pill-sm rose">S — Socialist (समाजवादी)</span>` +
          `<span class="nw-pill-sm green">I — Integrity (अखंडता)</span>` +
          `<span class="nw-pill-sm cyan">S — Secular (धर्मनिरपेक्ष)</span>` +
        `</div>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">CHAPTER 3 QUIZ SOLUTIONS • कमेंट प्रश्नों के उत्तर</div>` +
        `<ul class="nw-list">` +
          `<li><b>Q1:</b> Language of Preamble borrowed from <b>Australia (Option B)</b>.</li>` +
          `<li><b>Q2:</b> Not a Republic: <b>United Kingdom (Option D)</b>.</li>` +
          `<li><b>Q3:</b> Amended <b>Only Once (1976)</b> — <b>Socialist, Integrity, Secular</b>.</li>` +
        `</ul>` +
      `</div>` +
    `</div>`
  ));

  const css = `
    <style>
      .nw-wrap{font-family:"Plus Jakarta Sans","Noto Sans Devanagari",system-ui,sans-serif;color:#f8fafc;background:#070c18;padding:16px;border-radius:16px;user-select:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;-webkit-touch-callout:none;}
      .nw-wrap *{box-sizing:border-box;}
      .nw-wrap img,.nw-wrap svg{pointer-events:none;-webkit-user-drag:none;}
      .nw-page{background:linear-gradient(160deg,#0c1425,#09101f);border:1px solid rgba(148,163,184,.2);border-radius:16px;padding:18px;margin-bottom:18px;box-shadow:0 12px 32px rgba(0,0,0,.4);}
      .nw-head{margin-bottom:14px;}
      .nw-meta{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;}
      .nw-pill{background:rgba(245,158,11,.16);border:1px solid rgba(245,158,11,.5);color:#fde68a;font-weight:800;font-size:12px;padding:4px 12px;border-radius:999px;letter-spacing:.3px;}
      .nw-num{font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:800;color:#7dd3fc;background:rgba(56,189,248,.12);border:1px solid rgba(56,189,248,.32);padding:3px 10px;border-radius:8px;}
      .nw-title{margin:0 0 8px;font-size:22px;font-weight:800;color:#f8fafc;line-height:1.25;}
      .nw-hi{color:#38bdf8;font-size:18px;font-weight:700;}
      .nw-tricolor{display:flex;width:180px;height:4px;border-radius:4px;overflow:hidden;}
      .nw-tricolor span:nth-child(1){flex:1;background:#f97316;}
      .nw-tricolor span:nth-child(2){flex:1;background:#f8fafc;}
      .nw-tricolor span:nth-child(3){flex:1;background:#10b981;}
      .nw-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:14px;}
      .nw-grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:12px;}
      .nw-card{background:#0f172a;border:1px solid rgba(148,163,184,.22);border-top:4px solid #f59e0b;border-radius:14px;padding:14px;opacity:1;}
      .nw-accent-amber{border-top-color:#f59e0b;}.nw-accent-cyan{border-top-color:#38bdf8;}.nw-accent-green{border-top-color:#10b981;}.nw-accent-rose{border-top-color:#f43f5e;}.nw-accent-purple{border-top-color:#a855f7;}
      .nw-tag{font-size:12px;font-weight:800;color:#fde68a;letter-spacing:.35px;margin-bottom:8px;text-transform:uppercase;}
      .nw-preamble-box{background:#091120;border:1px solid rgba(245,158,11,.28);border-radius:10px;padding:12px;font-size:13.5px;line-height:1.6;color:#e2e8f0;}
      .nw-k{font-weight:800;padding:1px 5px;border-radius:5px;}
      .nw-k.amber{background:rgba(245,158,11,.2);color:#fde68a;}.nw-k.cyan{background:rgba(56,189,248,.18);color:#7dd3fc;}.nw-k.green{background:rgba(16,185,129,.2);color:#6ee7b7;}.nw-k.rose{background:rgba(244,63,94,.2);color:#fda4af;}.nw-k.purple{background:rgba(168,85,247,.2);color:#d8b4fe;}
      .nw-stat-row{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#080e1c;border:1px solid rgba(148,163,184,.16);border-radius:10px;margin-bottom:8px;}
      .nw-big{font-family:"JetBrains Mono",monospace;font-size:19px;font-weight:800;}
      .nw-big.amber{color:#fbbf24;}.nw-big.green{color:#10b981;}
      .nw-trap{background:rgba(244,63,94,.12);border:1px solid rgba(244,63,94,.45);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.45;color:#ffe4e6;}
      .nw-box{background:#091120;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.5;}
      .nw-fig{margin:0 0 10px;background:#080e1c;border-radius:10px;overflow:hidden;border:1px solid rgba(148,163,184,.18);}
      .nw-img{width:100%;height:190px;object-fit:cover;display:block;}
      .nw-fig-sm .nw-img{height:145px;}.nw-fig-xs .nw-img{height:115px;}
      .nw-fig figcaption{padding:6px 10px;font-size:12px;font-weight:700;color:#fde68a;}
      .nw-list,.nw-ol{margin:6px 0;padding-left:18px;font-size:14px;line-height:1.55;color:#e2e8f0;}
      .nw-list span{color:#cbd5e1;}
      .nw-ok{color:#6ee7b7;font-weight:800;}
      .nw-mt{margin-top:14px;}.nw-mt-sm{margin-top:10px;}.nw-hr{border:0;border-top:1px solid rgba(148,163,184,.18);margin:10px 0;}
      .nw-flex-sm{display:flex;gap:12px;align-items:center;}
      .nw-thumb{width:92px;height:92px;flex:0 0 92px;border-radius:10px;overflow:hidden;border:1px solid rgba(148,163,184,.25);}
      .nw-thumb .nw-img{width:100%;height:100%;object-position:top;}
      .nw-svg-wide{width:100%;max-width:380px;height:auto;display:block;margin:4px auto;}
      .nw-center{text-align:center;}
      .nw-avatar{width:76px;height:76px;margin:0 auto 8px;border-radius:50%;overflow:hidden;border:2px solid #f59e0b;}
      .nw-avatar .nw-img{width:100%;height:100%;object-position:top;}
      .nw-mono-badge{width:76px;height:76px;margin:0 auto 8px;border-radius:50%;background:#1e293b;border:2px solid #38bdf8;display:flex;align-items:center;justify-content:center;font-family:"JetBrains Mono",monospace;font-size:24px;font-weight:800;color:#7dd3fc;}
      .nw-quote{margin:4px 0;font-weight:800;font-size:15px;color:#fde68a;}
      .nw-mini{background:#091120;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:10px;font-size:13px;line-height:1.45;}
      .nw-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:6px;}
      .nw-pill-sm{font-size:12px;font-weight:800;padding:5px 11px;border-radius:999px;background:#091120;border:1px solid #38bdf8;color:#f8fafc;}
      .nw-pill-sm.green{border-color:#10b981;color:#6ee7b7;}.nw-pill-sm.amber{border-color:#f59e0b;color:#fde68a;}.nw-pill-sm.cyan{border-color:#38bdf8;color:#7dd3fc;}.nw-pill-sm.purple{border-color:#a855f7;color:#d8b4fe;}.nw-pill-sm.rose{border-color:#f43f5e;color:#fda4af;}
      .nw-note{font-size:13px;color:#cbd5e1;margin:8px 0 0;}
      @media (max-width:640px){.nw-page{padding:12px;}.nw-title{font-size:18px;}.nw-hi{font-size:15px;}.nw-flex-sm{flex-direction:column;align-items:flex-start;}.nw-thumb{width:100%;height:140px;}}
    </style>
  `;

  const outHtml = css + `<div class="nw-wrap">${S.join('')}</div>`;
  window.__NW_NOTES = { accentColor: "#f59e0b", html: outHtml };
  window.__NW_NOTES_HTML = outHtml;
})();
