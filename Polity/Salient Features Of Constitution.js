(function () {
  const WIKI = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=720`;
  const imgTag = (f, alt) =>
    `<img class="nw-img" src="${WIKI(f)}" alt="${alt}" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false" />`;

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

  // SLIDE 01: Overview & Lengthiest Written Constitution + Stats + Part 7 Evolution
  S.push(pg(
    1,
    'FEATURE 01 • पहली प्रमुख विशेषता',
    'Lengthiest Written Constitution in the World',
    'विश्व का सबसे लंबा लिखित संविधान',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">ORIGINAL VS PRESENT • मूल बनाम वर्तमान</div>` +
        `<div class="nw-stat-row"><div><span class="nw-big amber">395 ➔ ~448</span><br><small>Articles (अनुच्छेद)</small></div><span class="nw-chip">Last No.: 395</span></div>` +
        `<div class="nw-stat-row"><div><span class="nw-big cyan">22 ➔ 25</span><br><small>Parts (भाग)</small></div><span class="nw-chip">Net +3 Parts</span></div>` +
        `<div class="nw-stat-row"><div><span class="nw-big green">8 ➔ 12</span><br><small>Schedules (अनुसूचियाँ)</small></div><span class="nw-chip">Net +4 Schedules</span></div>` +
        `<div class="nw-trap">` +
          `<strong>⚠ SSC Exam Trap:</strong> Counting sub-clauses, some books write <b>~470</b>, but the standard SSC answer is <b>448 Articles</b> (last numbered Article remains <b>395</b>).` +
        `</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<figure class="nw-fig">${imgTag('Constitution of India.jpg', 'Original Calligraphed Constitution of India')}` +
          `<figcaption>Original Calligraphed Constitution • भारत का मूल हस्तलिखित संविधान</figcaption></figure>` +
        `<div class="nw-box">` +
          `<div class="nw-tag">HOW 22 PARTS BECAME 25 • 22 से 25 भाग कैसे हुए?</div>` +
          `<p><b>Deleted:</b> <span class="nw-red">Part VII</span> removed by <b>7th Constitutional Amendment Act, 1956</b>.</p>` +
          `<p><b>Added (+4):</b> <b>Part IV-A</b> (Fundamental Duties • मौलिक कर्तव्य), <b>Part IX-A</b> (Municipalities • नगरपालिकाएँ), <b>Part IX-B</b> (Co-operative Societies • सहकारी समितियाँ), <b>Part XIV-A</b> (Tribunals • अधिकरण).</p>` +
        `</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 02: Written vs Unwritten & Constitutional Amendment Balance
  S.push(pg(
    2,
    'CORE CONCEPT • संविधान एवं संशोधन',
    'Written vs Unwritten Constitution & Amendment Balance',
    'लिखित बनाम अलिखित संविधान व संशोधन',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-green">` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Sansad Bhavan, New Delhi.jpg', 'Parliament of India')}<figcaption>Written Constitution: India • लिखित संविधान: भारत</figcaption></figure>` +
        `<ul class="nw-list">` +
          `<li><b>Compiled &amp; structured</b> in systematic form • <span>व्यवस्थित रूप में संकलित एवं संरचित</span></li>` +
          `<li><b>Formally constituted</b> by Constituent Assembly • <span>औपचारिक रूप से गठित</span></li>` +
          `<li><b>Not easy to Amend</b> (Special procedure) • <span class="nw-hi-hl">संशोधन करना आसान नहीं</span></li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Palace of Westminster, London.JPG', 'UK Parliament Westminster')}<figcaption>Unwritten Constitution: United Kingdom • अलिखित संविधान: यूके</figcaption></figure>` +
        `<ul class="nw-list">` +
          `<li><b>Not structured</b> in a single book • <span>किसी एक किताब में संरचित नहीं</span></li>` +
          `<li><b>Not formally constituted</b> at one time • <span>औपचारिक रूप से गठित नहीं</span></li>` +
          `<li><b>Easy to Amend</b> via ordinary Parliament law • <span>संशोधन करना आसान</span></li>` +
        `</ul>` +
      `</div>` +
    `</div>` +
    `<div class="nw-card nw-accent-amber nw-mt">` +
      `<div class="nw-flex-between">` +
        `<div>` +
          `<div class="nw-tag">WHAT IS AMENDMENT? • संविधान संशोधन क्या है?</div>` +
          `<p>Formal change (<b>Add • Remove • Alter</b> articles/clauses) to update the Constitution for modern times via a <b>stringent special procedure</b> — making India a <b>perfect blend of Rigidity &amp; Flexibility</b>.</p>` +
          `<p class="nw-note"><b>Practical Proof:</b> <b>106th Amendment Act</b> (Nari Shakti Vandan Adhiniyam) was notified into force, whereas the <b>131st Amendment Bill</b> failed in Lok Sabha for lack of special majority.</p>` +
        `</div>` +
        `<svg class="nw-svg" viewBox="0 0 210 120" aria-hidden="true">` +
          `<line x1="105" y1="22" x2="105" y2="102" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>` +
          `<line x1="65" y1="102" x2="145" y2="102" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>` +
          `<line x1="25" y1="34" x2="185" y2="34" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>` +
          `<rect x="10" y="54" width="56" height="26" rx="6" fill="#f43f5e"/><text x="38" y="71" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">RIGID</text>` +
          `<rect x="144" y="54" width="60" height="26" rx="6" fill="#10b981"/><text x="174" y="71" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">FLEXIBLE</text>` +
          `<text x="105" y="15" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">PERFECT BLEND</text>` +
        `</svg>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 03: Parliamentary Form & Federation with Strong Centre + Three-Tier Govt
  S.push(pg(
    3,
    'FEATURES 02 & 03 • संसदीय प्रणाली एवं संघवाद',
    'Parliamentary System & Federation with Strong Centre',
    'संसदीय शासन प्रणाली व मजबूत केंद्र वाला संघ',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">FEATURE 02 • संसदीय शासन प्रणाली (BORROWED FROM UK)</div>` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('Glimpses of the new Parliament Building, in New Delhi (2).jpg', 'New Parliament Building India')}<figcaption>Parliament of India • Westminster Model</figcaption></figure>` +
        `<p><b>Executive (कार्यपालिका)</b> is directly accountable to <b>Parliament / Legislature (विधायिका)</b> under <b>Article 75</b> (Collective responsibility to Lok Sabha).</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">FEATURE 03 • मजबूत केंद्र वाला संघ (BORROWED FROM CANADA)</div>` +
        `<svg class="nw-svg-wide" viewBox="0 0 380 128" aria-hidden="true">` +
          `<rect x="125" y="6" width="130" height="28" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="190" y="24" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">FEDERATION (संघ)</text>` +
          `<line x1="190" y1="34" x2="190" y2="50" stroke="#94a3b8" stroke-width="2"/>` +
          `<rect x="105" y="50" width="170" height="30" rx="7" fill="#451a03" stroke="#f59e0b" stroke-width="2"/><text x="190" y="69" fill="#fde68a" font-size="12" font-weight="800" text-anchor="middle">STRONG CENTRE (केंद्र)</text>` +
          `<line x1="190" y1="80" x2="55" y2="96" stroke="#10b981" stroke-width="2"/><line x1="190" y1="80" x2="145" y2="96" stroke="#10b981" stroke-width="2"/>` +
          `<line x1="190" y1="80" x2="235" y2="96" stroke="#10b981" stroke-width="2"/><line x1="190" y1="80" x2="325" y2="96" stroke="#10b981" stroke-width="2"/>` +
          `<rect x="20" y="96" width="70" height="24" rx="6" fill="#064e3b"/><text x="55" y="112" fill="#6ee7b7" font-size="10" font-weight="800" text-anchor="middle">STATE 1</text>` +
          `<rect x="110" y="96" width="70" height="24" rx="6" fill="#064e3b"/><text x="145" y="112" fill="#6ee7b7" font-size="10" font-weight="800" text-anchor="middle">STATE 2</text>` +
          `<rect x="200" y="96" width="70" height="24" rx="6" fill="#064e3b"/><text x="235" y="112" fill="#6ee7b7" font-size="10" font-weight="800" text-anchor="middle">STATE 3</text>` +
          `<rect x="290" y="96" width="70" height="24" rx="6" fill="#064e3b"/><text x="325" y="112" fill="#6ee7b7" font-size="10" font-weight="800" text-anchor="middle">STATE 4</text>` +
        `</svg>` +
        `<p><b>Three-Tier Government (त्रिस्तरीय सरकार):</b> <b>1.</b> Union / Centre (संघ) • <b>2.</b> States (राज्य) • <b>3.</b> Local Bodies (स्थानीय निकाय).</p>` +
        `<div class="nw-trap"><b>Core Rule:</b> States are <b>NOT merely agents</b> of the federal government — they derive their authority <b>from the Constitution itself!</b> (राज्य अपना अधिकार सीधे संविधान से प्राप्त करते हैं।)</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 04: Federal vs Unitary Features + All India Services & Governor Trap
  S.push(pg(
    4,
    'DUAL NATURE • संघीय बनाम एकात्मक',
    'Federal Features vs Unitary Features',
    'संविधान की संघीय और एकात्मक विशेषताएँ',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">FEDERAL FEATURES • संघीय विशेषताएँ</div>` +
        `<ol class="nw-ol">` +
          `<li><b>Written Constitution</b> • लिखित संविधान</li>` +
          `<li><b>Supremacy of the Constitution</b> • संविधान की सर्वोच्चता</li>` +
          `<li><b>Rigidity of Constitution</b> • संविधान की कठोरता</li>` +
          `<li><b>Independence of Judiciary</b> • न्यायपालिका की स्वतंत्रता</li>` +
          `<li><b>Bicameralism (LS + RS)</b> • द्विसदन (लोकसभा + राज्यसभा)</li>` +
          `<li><b>Dual Government</b> • दोहरी सरकार (केंद्र व राज्य)</li>` +
        `</ol>` +
      `</div>` +
      `<div class="nw-card nw-accent-rose">` +
        `<div class="nw-tag">UNITARY FEATURES • एकात्मक विशेषताएँ</div>` +
        `<ol class="nw-ol">` +
          `<li><b>Single Constitution + Flexibility</b> • एकल संविधान व लचीलापन</li>` +
          `<li><b>Single Citizenship</b> • एकल नागरिकता</li>` +
          `<li><b>Integrated Judiciary</b> • एकीकृत न्यायपालिका</li>` +
          `<li><b>All India Services</b> (IAS, IPS, IFoS) • अखिल भारतीय सेवाएँ</li>` +
          `<li><b>Emergency Provisions</b> • आपातकालीन प्रावधान</li>` +
          `<li><b>Appointment of Governors by Centre</b> <i>(Canada)</i> • राज्यपाल की नियुक्ति</li>` +
        `</ol>` +
      `</div>` +
    `</div>` +
    `<div class="nw-grid-2 nw-mt">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">⚠ SSC EXAM TRAP • अखिल भारतीय सेवाएँ</div>` +
        `<p>All India Services = <b>IAS, IPS &amp; IFoS (Indian Forest Service)</b>.<br><span class="nw-red">NOT Indian Foreign Service!</span> (Article 312 empowers Rajya Sabha to create new ones.)</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-flex-sm">` +
          `<div class="nw-thumb">${imgTag('Supreme Court of India 01.jpg', 'Supreme Court of India')}</div>` +
          `<div><div class="nw-tag">ARTICLE 200 • GOVERNOR DEBATE</div>` +
          `<p>Supreme Court’s <b>Tamil Nadu Governor</b> verdict &amp; <b>Presidential Reference</b> opinion keep Governor powers in exam headlines.</p></div>` +
        `</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 05: 4 Scholars' Comments + Feature 4 Separation of Powers
  S.push(pg(
    5,
    'SCHOLARS & FEATURE 04 • विद्वानों के मत व शक्तियों का पृथक्करण',
    'Comments on Federalism & Separation of Powers',
    'संघवाद पर टिप्पणियाँ एवं सरकार के तीन अंग',
    `<div class="nw-grid-4">` +
      `<div class="nw-card nw-accent-amber nw-center">` +
        `<div class="nw-avatar">${imgTag('ಸರ್ ಕೆನ್ನೆತ್ ಕ್ಲಿಂಟನ್ ವೀಯರ್.jpg', 'K.C. Wheare')}</div>` +
        `<h4>K.C. Wheare</h4><p class="nw-quote">“Quasi Federal”</p><small>अर्ध-संघीय</small>` +
      `</div>` +
      `<div class="nw-card nw-accent-green nw-center">` +
        `<div class="nw-mono-badge">GA</div>` +
        `<h4>Granville Seward Austin</h4><p class="nw-quote">“Cooperative Federalism”</p><small>सहकारी संघवाद</small>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan nw-center">` +
        `<div class="nw-mono-badge">MJ</div>` +
        `<h4>Morris Jones</h4><p class="nw-quote">“Bargaining Federalism”</p><small>सौदेबाजी संघवाद</small>` +
      `</div>` +
      `<div class="nw-card nw-accent-purple nw-center">` +
        `<div class="nw-avatar">${imgTag('Sir William Ivor Jennings (1903-1965).jpg', 'Ivor Jennings')}</div>` +
        `<h4>Ivor Jennings</h4><p class="nw-quote">“Federalism with Centralising Tendency”</p><small>केंद्रीकरण की प्रवृत्ति</small>` +
      `</div>` +
    `</div>` +
    `<div class="nw-card nw-accent-cyan nw-mt">` +
      `<div class="nw-tag">FEATURE 04: SEPARATION OF POWERS (DIVISION OF FUNCTIONS • शक्तियों का पृथक्करण)</div>` +
      `<div class="nw-grid-3 nw-mt-sm">` +
        `<div class="nw-mini"><b>1. Legislative • विधायिका</b><br>Makes &amp; changes laws (कानून निर्माण)</div>` +
        `<div class="nw-mini"><b>2. Executive • कार्यपालिका</b><br>Carries out &amp; enforces laws (कानूनों का पालन)</div>` +
        `<div class="nw-mini"><b>3. Judiciary • न्यायपालिका</b><br>Evaluates laws — <b>100% Independent</b> (Art. 50)</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 06: Schedules 1, 2 & 3 (+ P-C-S Trick & Oath vs Affirmation)
  S.push(pg(
    6,
    'SCHEDULES 1 TO 3 • अनुसूची 1, 2 एवं 3',
    'Territories, Emoluments & Oaths/Affirmations',
    'राज्य क्षेत्र, वेतन-भत्ते व शपथ-प्रतिज्ञान',
    `<div class="nw-grid-3">` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">SCHEDULE 1 • अनुसूची 1</div>` +
        `<figure class="nw-fig nw-fig-xs">${imgTag('Rashtrapati Bhavan, New Delhi.JPG', 'Rashtrapati Bhavan New Delhi')}</figure>` +
        `<p>Names of States &amp; UTs and their territorial jurisdiction.</p>` +
        `<div class="nw-stat-row"><span class="nw-big amber">28</span><span>States (राज्य)</span></div>` +
        `<div class="nw-stat-row"><span class="nw-big cyan">8</span><span>Union Territories (UT)</span></div>` +
      `</div>` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">SCHEDULE 2 • अनुसूची 2 (EMOLUMENTS)</div>` +
        `<p><b>Salaries &amp; Allowances (वेतन व भत्ते)</b> via <b>P-C-S</b> Trick:</p>` +
        `<ul class="nw-list">` +
          `<li><b>P:</b> President &amp; Governors</li>` +
          `<li><b>C:</b> CAG</li>` +
          `<li><b>S:</b> SC/HC Judges, Speaker/Dy.Speaker, Chairman/Dy.Chairman</li>` +
        `</ul>` +
        `<div class="nw-trap"><b>⚠ VP Trap:</b> Vice President draws salary as <b>Chairman of Rajya Sabha</b>, NOT as VP!</div>` +
      `</div>` +
      `<div class="nw-card nw-accent-purple">` +
        `<div class="nw-tag">SCHEDULE 3 • अनुसूची 3 (OATHS)</div>` +
        `<p><b>Union + State:</b> Ministers, MPs, MLAs, Judges, CAG.</p>` +
        `<div class="nw-trap"><b>Excluded:</b> President (Art. 60), VP (Art. 69), Governor (Art. 159) have separate Articles!</div>` +
        `<div class="nw-box"><b>Oath (शपथ):</b> Religious promise invoking a deity / holy text.<br><b>Affirmation (प्रतिज्ञान):</b> Secular, non-religious solemn promise to tell the truth.</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 07: Schedule 4, Schedule 5 & Schedule 6 (+ Ladakh Movement)
  S.push(pg(
    7,
    'SCHEDULES 4, 5 & 6 • अनुसूची 4, 5 एवं 6',
    'Rajya Sabha Seats & Tribal Area Administration',
    'राज्यसभा सीटें व जनजातीय क्षेत्रों का प्रशासन',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">SCHEDULE 4 • अनुसूची 4</div>` +
        `<figure class="nw-fig nw-fig-sm">${imgTag('New Rajya Sabha chamber in the New Parliament building.jpg', 'Rajya Sabha Chamber')}<figcaption>Allocation of Seats in Rajya Sabha • राज्यसभा में सीटों का आवंटन</figcaption></figure>` +
        `<p>Allots seats to States &amp; UTs (Delhi, Puducherry, J&amp;K) on population basis (<b>245 Present / 250 Max</b>).</p>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">SCHEDULE 5 • अनुसूची 5 (10 STATES)</div>` +
        `<p><b>Scheduled Areas &amp; STs of 10 States:</b> Andhra Pradesh, Chhattisgarh, Maharashtra, Jharkhand, Madhya Pradesh, Gujarat, Himachal Pradesh, Odisha, Rajasthan, Telangana.</p>` +
        `<p><b>President</b> notifies areas; <b>Tribal Advisory Council</b> only <b>advises</b>.</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">SCHEDULE 6 • अनुसूची 6 — TRICK: ATM WITHOUT MONEY</div>` +
        `<div class="nw-chips">` +
          `<span class="nw-pill-sm green">A — Assam</span>` +
          `<span class="nw-pill-sm cyan">T — Tripura</span>` +
          `<span class="nw-pill-sm amber">M — Meghalaya</span>` +
          `<span class="nw-pill-sm purple">M — Mizoram</span>` +
          `<span class="nw-pill-sm rose">✗ Manipur NOT Included!</span>` +
        `</div>` +
        `<p class="nw-mt-sm"><b>Autonomous District Council (ADC)</b> holds real <b>Legislative, Judicial, Taxation &amp; Land</b> powers!</p>` +
        `<div class="nw-flex-sm nw-mt-sm">` +
          `<div class="nw-thumb">${imgTag('Sonam Wangchuk.jpg', 'Sonam Wangchuk Ladakh')}</div>` +
          `<div><div class="nw-tag">CURRENT AFFAIRS • LADAKH DEMAND</div>` +
          `<p>Sonam Wangchuk &amp; Ladakh leaders seek <b>6th Schedule</b>, Statehood, PSC, job reservation &amp; glacier/environment protection.</p></div>` +
        `</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 08: Schedule 7 — Three Lists, Counts, Conflict Rule & Examples
  S.push(pg(
    8,
    'SCHEDULE 7 • अनुसूची 7 (संघीय प्रावधान)',
    'Division of Powers: Union, State & Concurrent Lists',
    'शक्तियों का बँटवारा: संघ, राज्य एवं समवर्ती सूची',
    `<div class="nw-grid-3">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">UNION LIST • संघ सूची (97 ➔ 100)</div>` +
        `<p class="nw-sub">Theme: National Security, Foreign Affairs, Expensive</p>` +
        `<p>Defence, Arms &amp; Ammunition, Atomic Energy, Citizenship, Airways, Interstate Trade &amp; Commerce, Banking, Foreign Affairs, Labour &amp; Mines, Census / Taxes.</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-cyan">` +
        `<div class="nw-tag">STATE LIST • राज्य सूची (66 ➔ 61)</div>` +
        `<p class="nw-sub">Theme: Local, Land, Police, Agri, Health</p>` +
        `<p>Public Order, Police, Local Government, Health, Pilgrimage, Liquor, Agriculture, Fisheries, Betting &amp; Gambling.</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">CONCURRENT LIST • समवर्ती (47 ➔ 52)</div>` +
        `<p class="nw-sub">Borrowed from Australia • दोनों कानून बना सकते हैं</p>` +
        `<p>Marriage &amp; Divorce, Insolvency &amp; Bankruptcy, Trade &amp; Labour Dispute, Electricity, Education, Weights &amp; Measures.</p>` +
      `</div>` +
    `</div>` +
    `<div class="nw-card nw-accent-rose nw-mt">` +
      `<div class="nw-tag">CONFLICT RESOLUTION RULE (ARTICLE 254) • विवाद होने पर नियम</div>` +
      `<p>On Concurrent List conflicts, <b>Centre’s law prevails</b> — <b>EXCEPT</b> if the State Bill was reserved for and received the <b>President’s Assent</b>, in which case State law prevails in that State!</p>` +
    `</div>`
  ));

  // SLIDE 09: Residuary List, 42nd Amendment Shift & 5 State-List Override Scenarios
  S.push(pg(
    9,
    'LIST EXCEPTIONS & 42nd CAA • अवशिष्ट शक्तियाँ व विशेष प्रावधान',
    'Residuary List, 42nd Amendment & 5 Override Scenarios',
    'अवशिष्ट सूची, 42वाँ संशोधन व 5 विशेष स्थितियाँ',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-rose">` +
        `<div class="nw-tag">RESIDUARY LIST (ART. 248 • FROM CANADA)</div>` +
        `<p>Subjects <b>not included</b> in Union, State or Concurrent Lists (e.g., <b>Cyber Law, AI, Space</b>) — <b>ONLY Parliament</b> can legislate!</p>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">42nd AMENDMENT ACT, 1976 (5 MOVED: STATE ➔ CONCURRENT)</div>` +
        `<ol class="nw-ol">` +
          `<li><b>Education</b> • शिक्षा</li>` +
          `<li><b>Forest</b> • वन</li>` +
          `<li><b>Weights &amp; Measures</b> • वजन और माप</li>` +
          `<li><b>Protection of Wild Animals &amp; Birds</b> • वन्यजीव संरक्षण</li>` +
          `<li><b>Administration of Justice</b> • न्याय प्रशासन</li>` +
        `</ol>` +
      `</div>` +
      `<div class="nw-card nw-accent-purple">` +
        `<div class="nw-tag">5 SCENARIOS PARLIAMENT LEGISLATES ON STATE LIST</div>` +
        `<ol class="nw-ol">` +
          `<li><b>National Emergency</b> in force (Art. 250) • राष्ट्रीय आपातकाल</li>` +
          `<li><b>President’s Rule</b> in a State (Art. 356) • राष्ट्रपति शासन</li>` +
          `<li><b>2 or more States</b> pass resolutions requesting Centre (Art. 252) • राज्यों का अनुरोध</li>` +
          `<li>To enforce an <b>International Treaty</b> (Art. 253) • अंतरराष्ट्रीय संधि</li>` +
          `<li><b>Rajya Sabha</b> passes resolution by <b>Special Majority</b> (Art. 249) • राज्यसभा विशेष बहुमत</li>` +
        `</ol>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 10: Schedule 8 Official Languages (14 -> 22) & 11 Classical Languages
  S.push(pg(
    10,
    'SCHEDULE 8 & CLASSICAL LANGUAGES • भाषाएँ',
    '22 Scheduled Languages & 11 Classical Languages',
    'अनुसूची 8 (22 भाषाएँ) एवं भारत की 11 शास्त्रीय भाषाएँ',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">SCHEDULE 8 • आधिकारिक भाषाएँ (14 ➔ 22)</div>` +
        `<ul class="nw-list">` +
          `<li><b>21st CAA, 1967 (+1):</b> Sindhi (सिंधी)</li>` +
          `<li><b>71st CAA, 1992 (+3):</b> Konkani, Manipuri, Nepali</li>` +
          `<li><b>92nd CAA, 2003 (+4):</b> Bodo, Dogri, Maithili, Santhali (Trick: <b>B-D-S-M</b>)</li>` +
          `<li><b>96th CAA, 2011:</b> Renamed <i>‘Oriya’</i> ➔ <b>‘Odia’</b></li>` +
        `</ul>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-tag">CLASSICAL LANGUAGES OF INDIA • कुल 11 शास्त्रीय भाषाएँ</div>` +
        `<p><b>Earlier 6:</b> Tamil, Sanskrit, Telugu, Kannada, Malayalam, Odia.</p>` +
        `<p><b>5 Newly Added (Oct 2024):</b> Marathi, Pali, Prakrit, Assamese, Bengali.<br><i>(Ministry of Education approved 5 new Centres of Excellence!)</i></p>` +
        `<div class="nw-trap"><b>⚠ Exam Trap:</b> <b>Pali &amp; Prakrit</b> are Classical Languages, <b>NOT</b> in the 8th Schedule’s 22 languages!</div>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 11: Schedules 9, 10, 11 & 12
  S.push(pg(
    11,
    'SCHEDULES 9 TO 12 • अनुसूची 9 से 12',
    'Land Reforms, Anti-Defection, Panchayats & Municipalities',
    'भूमि सुधार, दलबदल, पंचायती राज एवं नगरपालिकाएँ',
    `<div class="nw-grid-2">` +
      `<div class="nw-card nw-accent-amber">` +
        `<div class="nw-tag">SCHEDULE 9 • 1st CAA, 1951</div>` +
        `<p><b>Land Reforms &amp; Zamindari Abolition</b> (Art. 31B). <i>I.R. Coelho Case:</i> entries after 24 Apr 1973 subject to Judicial Review.</p>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">SCHEDULE 10 • 52nd CAA, 1985</div>` +
        `<p><b>Anti-Defection Law</b> — Disqualification of MPs &amp; MLAs on defection (<i>“Aaya Ram Gaya Ram”</i> check). SC directed <b>Telangana Assembly Speaker</b> for time-bound rulings on defection pleas.</p>` +
      `</div>` +
      `<div class="nw-card nw-accent-green">` +
        `<div class="nw-flex-sm">` +
          `<div class="nw-thumb">${imgTag('Panchayat Bhawan (1) (20816299763).jpg', 'Panchayat Bhawan India')}</div>` +
          `<div><div class="nw-tag">SCHEDULE 11 • 73rd CAA, 1992</div>` +
          `<p><b>Panchayati Raj (पंचायत):</b> <b>29 Functional Matters</b> (Part IX, Art. 243G).</p></div>` +
        `</div>` +
        `<hr class="nw-hr"/>` +
        `<div class="nw-tag">SCHEDULE 12 • 74th CAA, 1992</div>` +
        `<p><b>Municipalities (नगरपालिका):</b> <b>18 Functional Matters</b> (Part IX-A, Art. 243W).</p>` +
      `</div>` +
    `</div>`
  ));

  // SLIDE 12: TEARS OF OLD PM Master Trick + Viral Typo Warning + PYQ Quiz Solutions
  S.push(pg(
    12,
    'MASTER TRICK & QUIZ SOLUTIONS • महा-ट्रिक व अभ्यास उत्तर',
    'T E A R S   O F   O L D   P M  &  Quiz Answers',
    'सभी 12 अनुसूचियों की ट्रिक एवं प्रश्नों के उत्तर',
    `<div class="nw-tears">` +
      `<div><b>1. T</b><span>Territory</span></div><div><b>2. E</b><span>Emoluments</span></div><div><b>3. A</b><span>Affirmation/Oath</span></div><div><b>4. R</b><span>Rajya Sabha</span></div>` +
      `<div><b>5. S</b><span>Scheduled Areas</span></div><div><b>6. O</b><span>Other (ATMM*)</span></div><div><b>7. F</b><span>Federal Lists</span></div><div><b>8. O</b><span>Official Lang.</span></div>` +
      `<div><b>9. L</b><span>Land Reforms</span></div><div><b>10. D</b><span>Defection</span></div><div><b>11. P</b><span>Panchayat (29)</span></div><div><b>12. M</b><span>Municipality (18)</span></div>` +
    `</div>` +
    `<div class="nw-trap nw-mt">` +
      `<b>⚠ Viral Chart Typo Alert:</b> In Schedule 6 (<b>O</b>), the 2nd M is <b>Mizoram (NOT Manipur!)</b>; in Schedule 9 (<b>L</b>), it is <b>Land Reforms (NOT Salary!)</b>.` +
    `</div>` +
    `<div class="nw-card nw-accent-cyan nw-mt">` +
      `<div class="nw-tag">MASTERCLASS QUIZ SOLUTIONS • अभ्यास प्रश्नों के उत्तर</div>` +
      `<ul class="nw-list">` +
        `<li><b>Q1:</b> Federation with a Strong Centre was borrowed from <b>Canada (Option C)</b>.</li>` +
        `<li><b>Q2:</b> Allocation of Rajya Sabha seats is covered in <b>Schedule 4 (Option C)</b>.</li>` +
        `<li><b>Q3:</b> <b>5 Subjects</b> shifted by 42nd CAA 1976 — <i>Education, Forest, Weights &amp; Measures, Wild Animals &amp; Birds, Administration of Justice</i>.</li>` +
      `</ul>` +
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
      .nw-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;}
      .nw-grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;}
      .nw-grid-4{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;}
      .nw-card{background:#0f172a;border:1px solid rgba(148,163,184,.22);border-top:4px solid #f59e0b;border-radius:14px;padding:14px;opacity:1;}
      .nw-accent-amber{border-top-color:#f59e0b;}.nw-accent-cyan{border-top-color:#38bdf8;}.nw-accent-green{border-top-color:#10b981;}.nw-accent-rose{border-top-color:#f43f5e;}.nw-accent-purple{border-top-color:#a855f7;}
      .nw-tag{font-size:12px;font-weight:800;color:#fde68a;letter-spacing:.35px;margin-bottom:8px;text-transform:uppercase;}
      .nw-sub{font-size:13px;font-weight:700;color:#7dd3fc;margin:0 0 6px;}
      .nw-stat-row{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#080e1c;border:1px solid rgba(148,163,184,.16);border-radius:10px;margin-bottom:8px;}
      .nw-big{font-family:"JetBrains Mono",monospace;font-size:22px;font-weight:800;}
      .nw-big.amber{color:#fbbf24;}.nw-big.cyan{color:#38bdf8;}.nw-big.green{color:#10b981;}
      .nw-chip{font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(56,189,248,.14);color:#7dd3fc;border:1px solid rgba(56,189,248,.3);}
      .nw-trap{background:rgba(244,63,94,.12);border:1px solid rgba(244,63,94,.45);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.45;color:#ffe4e6;}
      .nw-box{background:#091120;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.5;}
      .nw-fig{margin:0 0 10px;background:#080e1c;border-radius:10px;overflow:hidden;border:1px solid rgba(148,163,184,.18);}
      .nw-img{width:100%;height:190px;object-fit:cover;display:block;}
      .nw-fig-sm .nw-img{height:145px;}.nw-fig-xs .nw-img{height:115px;}
      .nw-fig figcaption{padding:6px 10px;font-size:12px;font-weight:700;color:#fde68a;}
      .nw-list,.nw-ol{margin:6px 0;padding-left:18px;font-size:14px;line-height:1.55;color:#e2e8f0;}
      .nw-list span{color:#cbd5e1;}
      .nw-red{color:#fda4af;font-weight:800;}.nw-hi-hl{background:rgba(245,158,11,.22);padding:1px 6px;border-radius:5px;color:#fde68a;font-weight:800;}
      .nw-mt{margin-top:14px;}.nw-mt-sm{margin-top:10px;}.nw-hr{border:0;border-top:1px solid rgba(148,163,184,.18);margin:10px 0;}
      .nw-flex-between{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;}
      .nw-flex-sm{display:flex;gap:12px;align-items:center;}
      .nw-thumb{width:96px;height:96px;flex:0 0 96px;border-radius:10px;overflow:hidden;border:1px solid rgba(148,163,184,.25);}
      .nw-thumb .nw-img{width:100%;height:100%;}
      .nw-svg{width:200px;height:115px;flex:0 0 auto;}.nw-svg-wide{width:100%;max-width:380px;height:auto;display:block;margin:6px auto;}
      .nw-center{text-align:center;}
      .nw-avatar{width:76px;height:76px;margin:0 auto 8px;border-radius:50%;overflow:hidden;border:2px solid #f59e0b;}
      .nw-avatar .nw-img{width:100%;height:100%;object-position:top;}
      .nw-mono-badge{width:76px;height:76px;margin:0 auto 8px;border-radius:50%;background:#1e293b;border:2px solid #38bdf8;display:flex;align-items:center;justify-content:center;font-family:"JetBrains Mono",monospace;font-size:24px;font-weight:800;color:#7dd3fc;}
      .nw-quote{margin:4px 0;font-weight:800;font-size:15px;color:#fde68a;}
      .nw-mini{background:#091120;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:10px;font-size:13px;line-height:1.45;}
      .nw-chips{display:flex;flex-wrap:wrap;gap:6px;}
      .nw-pill-sm{font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;background:#091120;border:1px solid #38bdf8;color:#f8fafc;}
      .nw-pill-sm.green{border-color:#10b981;color:#6ee7b7;}.nw-pill-sm.amber{border-color:#f59e0b;color:#fde68a;}.nw-pill-sm.purple{border-color:#a855f7;color:#d8b4fe;}.nw-pill-sm.rose{border-color:#f43f5e;color:#fda4af;}
      .nw-tears{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;}
      .nw-tears div{background:#091120;border:1px solid rgba(245,158,11,.35);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;}
      .nw-tears b{color:#fbbf24;font-family:"JetBrains Mono",monospace;font-size:15px;}
      .nw-tears span{color:#e2e8f0;font-size:12px;font-weight:700;}
      .nw-note{font-size:13px;color:#cbd5e1;margin:6px 0 0;}
      @media (max-width:640px){.nw-page{padding:12px;}.nw-title{font-size:18px;}.nw-hi{font-size:15px;}.nw-flex-sm{flex-direction:column;align-items:flex-start;}.nw-thumb{width:100%;height:140px;}}
    </style>
  `;

  const outHtml = css + `<div class="nw-wrap">${S.join('')}</div>`;
  window.__NW_NOTES = { accentColor: "#f59e0b", html: outHtml };
  window.__NW_NOTES_HTML = outHtml;
})();
