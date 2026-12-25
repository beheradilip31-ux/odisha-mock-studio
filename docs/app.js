'use strict';

(function () {
  const STORAGE_KEY = 'odisha_mock_studio_attempts_v1';

  const EXAM_STYLE = {
    opsc: { crestClass: 'crest-opsc', badge: 'OPSC', short: 'OPSC OCS' },
    aso: { crestClass: 'crest-aso', badge: 'ASO', short: 'OPSC ASO' },
    ossc_cgl: { crestClass: 'crest-cgl', badge: 'CGL', short: 'OSSC CGL' },
    ossc_other: { crestClass: 'crest-other', badge: 'OSSC', short: 'Other OSSC' },
    osssc: { crestClass: 'crest-osssc', badge: 'OSSSC', short: 'OSSSC Exams' }
  };

  const POPULAR_TILES = [
    // OPSC (OCS / OAS)
    { id: 'pop-opsc-full', examId: 'opsc', category: 'opsc', title: 'OPSC OCS Full Mock (100 Qs)', sub: '6 Full Mocks • 120 Mins • +2.00 / -0.66', crest: 'crest-opsc', badge: 'OPSC', showInAll: true, targetTab: 'series', typeFilter: 'full' },
    { id: 'pop-opsc-polity', examId: 'opsc', category: 'opsc', title: 'OPSC OAS Polity Mock Test', sub: '20 Qs Sectional • Blind CBT Mode', crest: 'crest-opsc', badge: 'OAS', showInAll: true, targetTab: 'series', focusSubject: 'Polity' },
    { id: 'pop-opsc-ca', examId: 'opsc', category: 'opsc', title: 'OPSC Current Affairs & Schemes', sub: '20 Qs Sectional • Subhadra, 16th FC & Odisha', crest: 'crest-opsc', badge: 'CA', showInAll: false, targetTab: 'series', focusSubject: 'Current Affairs & Schemes' },
    { id: 'pop-opsc-marathon', examId: 'opsc', category: 'opsc', title: 'OPSC GS Trio 60Q Marathon', sub: 'Polity + History + Geography Mega Drill', crest: 'crest-opsc', badge: 'MAR', showInAll: false, targetTab: 'series', typeFilter: 'marathon' },

    // OPSC ASO
    { id: 'pop-aso-full', examId: 'aso', category: 'aso', title: 'OPSC ASO Full Mock (100 Qs)', sub: '6 Full Mocks • 90 Mins • +1.00 / -0.25', crest: 'crest-aso', badge: 'ASO', showInAll: true, targetTab: 'series', typeFilter: 'full' },
    { id: 'pop-aso-odia', examId: 'aso', category: 'aso', title: 'OPSC ASO Odia & English Mocks', sub: '20 Qs Odia + 20 Qs English + 40Q Combo', crest: 'crest-aso', badge: 'ODI', showInAll: true, targetTab: 'series', focusSubject: 'Odia Language' },
    { id: 'pop-aso-quant', examId: 'aso', category: 'aso', title: 'OPSC ASO Reasoning & Maths Marathon', sub: '40 Qs Speed Combo + Dedicated Sectionals', crest: 'crest-aso', badge: 'MAT', showInAll: false, targetTab: 'series', typeFilter: 'marathon' },

    // OSSC CGL
    { id: 'pop-cgl-full', examId: 'ossc_cgl', category: 'ossc_cgl', title: 'OSSC CGL Full Mock (150 Qs)', sub: '6 Full Mocks • 150 Mins • +1.00 / -0.25', crest: 'crest-cgl', badge: 'CGL', showInAll: true, targetTab: 'series', typeFilter: 'full' },
    { id: 'pop-cgl-comp', examId: 'ossc_cgl', category: 'ossc_cgl', title: 'OSSC CGL Computer & Arithmetic', sub: '40 IT & 40 Maths Sectional Mocks', crest: 'crest-cgl', badge: 'CMP', showInAll: true, targetTab: 'series', focusSubject: 'Computer Awareness' },
    { id: 'pop-cgl-ca', examId: 'ossc_cgl', category: 'ossc_cgl', title: 'OSSC CGL Odisha GK & CA (50 Qs)', sub: '50 Qs Sectional + 90Q Quant-DI Marathon', crest: 'crest-cgl', badge: 'CA', showInAll: false, targetTab: 'series', focusSubject: 'Odisha GK & CA' },

    // Other OSSC Exams
    { id: 'pop-oth-chsl', examId: 'ossc_other', category: 'ossc_other', title: 'OSSC CHSL (10+2) Mock', sub: 'Cadre Set + Full Track 100 Qs', crest: 'crest-other', badge: 'CHSL', showInAll: true, targetTab: 'series', focusTag: 'CHSL' },
    { id: 'pop-oth-tsi', examId: 'ossc_other', category: 'ossc_other', title: 'OSSC Traffic SI Mock', sub: 'Road Safety + GS Cadre & Marathons', crest: 'crest-other', badge: 'TSI', showInAll: true, targetTab: 'series', focusTag: 'Traffic SI' },
    { id: 'pop-oth-jeo', examId: 'ossc_other', category: 'ossc_other', title: 'OSSC JEO, JE & Computer Mocks', sub: 'Separated Cadres + Computer & Odia 25Q', crest: 'crest-other', badge: 'JEO', showInAll: true, targetTab: 'series', focusTag: 'JEO' },

    // OSSSC Exams
    { id: 'pop-osssc-peo', examId: 'osssc', category: 'osssc', title: 'OSSSC PEO & Jr. Assistant', sub: '6 Full 100Q CRE Mocks • 90 Mins', crest: 'crest-osssc', badge: 'PEO', showInAll: true, targetTab: 'series', focusTag: 'PEO' },
    { id: 'pop-osssc-fg', examId: 'osssc', category: 'osssc', title: 'OSSSC Forest Guard & RI/ARI', sub: 'Cadre Mocks + 75Q Scoring Trio Marathon', crest: 'crest-osssc', badge: 'FG', showInAll: true, targetTab: 'series', focusTag: 'Forest' },
    { id: 'pop-osssc-full', examId: 'osssc', category: 'osssc', title: 'OSSSC All-Cadre Full Mocks', sub: '100 Qs (5 Subjects) • Marathons & Sectionals', crest: 'crest-osssc', badge: 'CRE', showInAll: false, targetTab: 'series', typeFilter: 'full' }
  ];

  const state = {
    exams: [],
    screen: 'home',
    popularCat: 'all',
    currentExamId: 'opsc',
    wsTab: 'series',
    wsTypeFilter: 'all',
    wsFocusTag: '',
    wsFocusSubject: '',
    homeSearch: '',
    testSearch: '',
    attempts: [],
    cbt: null,
    lastResult: null,
    resultTab: 'perf',
    resultSolFilter: 'all'
  };

  const dom = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setVisible(el, show) {
    if (!el) return;
    el.hidden = !show;
    el.classList.toggle('hidden', !show);
    el.classList.toggle('is-hidden', !show);
    el.style.display = show ? '' : 'none';
  }

  function formatHms(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function loadAttempts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state.attempts = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.attempts)) state.attempts = [];
    } catch (_) {
      state.attempts = [];
    }
    updateAttemptBadge();
  }

  function saveAttempt(attempt) {
    state.attempts.unshift(attempt);
    if (state.attempts.length > 30) state.attempts.length = 30;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.attempts));
    } catch (_) {
      // Ignore storage quota errors
    }
    updateAttemptBadge();
  }

  function updateAttemptBadge() {
    if (dom.attemptCountBadge) {
      dom.attemptCountBadge.textContent = String(state.attempts.length);
    }
  }

  function getExamById(id) {
    return state.exams.find((e) => e.id === id) || state.exams[0] || null;
  }

  function getMarkingScheme(exam) {
    const override = dom.markingOverride ? dom.markingOverride.value : 'default';
    if (override === '2_0.66' || override === 'opsc_2') {
      return { correct: 2, wrong: 0.66, unanswered: 0, label: '+2.00 / -0.66 (OPSC Pattern)' };
    }
    if (override === '1_0.25' || override === 'ssc_1') {
      return { correct: 1, wrong: 0.25, unanswered: 0, label: '+1.00 / -0.25 (OSSC / OSSSC Pattern)' };
    }
    if (override === '1_0.50') {
      return { correct: 1, wrong: 0.5, unanswered: 0, label: '+1.00 / -0.50 (Strict Negative)' };
    }
    if (override === '1_0' || override === 'none') {
      return { correct: 1, wrong: 0, unanswered: 0, label: '+1.00 / 0.00 (Practice Mode)' };
    }
    return exam && exam.marking
      ? exam.marking
      : { correct: 1, wrong: 0.25, unanswered: 0, label: '+1.00 / -0.25' };
  }

  function setScreen(screen) {
    if (state.screen === 'cbt' && screen !== 'cbt') {
      stopCbtTimer();
      closeMobilePalette();
    }
    state.screen = screen;

    const inCbt = screen === 'cbt';
    setVisible(dom.mainHeader, !inCbt);
    setVisible(dom.mainFooter, !inCbt);

    setVisible(dom.homeView, screen === 'home');
    setVisible(dom.examWorkspaceView, screen === 'workspace');
    setVisible(dom.cbtView, screen === 'cbt');
    setVisible(dom.resultView, screen === 'result');

    toggleMobileDrawer(false);
    updateNavActiveState();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function setActiveState(el, on) {
    if (!el) return;
    el.classList.toggle('is-active', Boolean(on));
    el.classList.toggle('active', Boolean(on));
  }

  function updateNavActiveState() {
    setActiveState(dom.navHomeBtn, state.screen === 'home');
    document.querySelectorAll('[data-jumpexam]').forEach((btn) => {
      const match = state.screen === 'workspace' && btn.dataset.jumpexam === state.currentExamId;
      setActiveState(btn, match);
    });
  }

  function toggleMobileDrawer(forceState) {
    if (!dom.mobileDrawer) return;
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !(dom.mobileDrawer.classList.contains('open') || dom.mobileDrawer.classList.contains('is-open'));
    dom.mobileDrawer.classList.toggle('open', isOpen);
    dom.mobileDrawer.classList.toggle('is-open', isOpen);
    setVisible(dom.mobileDrawer, isOpen);
    if (dom.mobileMenuBtn) {
      dom.mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  }

  function renderPopularExams() {
    if (!dom.popularExamGrid) return;
    const cat = state.popularCat || 'all';
    const qStr = (state.homeSearch || '').trim().toLowerCase();

    if (dom.popularCategoryTabs) {
      dom.popularCategoryTabs.querySelectorAll('[data-popcat]').forEach((btn) => {
        setActiveState(btn, btn.dataset.popcat === cat);
      });
    }

    const filtered = POPULAR_TILES.filter((t) => {
      if (qStr) {
        const hay = `${t.title} ${t.sub} ${t.badge} ${t.category}`.toLowerCase();
        return hay.includes(qStr);
      }
      return cat === 'all' ? t.showInAll : t.category === cat;
    });

    const cardsHtml = filtered.map((tile) => `
      <button type="button" class="tb-exam-tile" data-popid="${escapeHtml(tile.id)}">
        <span class="tb-crest ${escapeHtml(tile.crest)}" aria-hidden="true">${escapeHtml(tile.badge)}</span>
        <span class="tb-tile-text">
          <strong>${escapeHtml(tile.title)}</strong>
          <small>${escapeHtml(tile.sub)}</small>
        </span>
        <span class="tb-tile-arrow" aria-hidden="true">&#8250;</span>
      </button>
    `).join('');

    const totalQ = state.exams.reduce((s, e) => s + e.questions.length, 0);
    const exploreHtml = `
      <button type="button" class="tb-exam-tile tb-tile-explore" id="exploreAllTilesBtn">
        <span class="tb-tile-text">
          <strong>Explore All Mock Tests</strong>
          <small>${totalQ} Blind CBT Questions Across 5 Separated Tracks</small>
        </span>
        <span class="tb-tile-arrow" aria-hidden="true">&#8594;</span>
      </button>
    `;

    dom.popularExamGrid.innerHTML = (cardsHtml || `<div class="tb-qa-card"><p class="tb-qa-stem">No matching exam track found for "${escapeHtml(state.homeSearch)}".</p></div>`) + exploreHtml;

    dom.popularExamGrid.querySelectorAll('[data-popid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tile = POPULAR_TILES.find((t) => t.id === btn.dataset.popid);
        if (!tile) return;
        openExamWorkspace(tile.examId, {
          tab: 'series',
          typeFilter: tile.typeFilter || 'all',
          focusTag: tile.focusTag || '',
          focusSubject: tile.focusSubject || ''
        });
      });
    });

    const expBtn = $('exploreAllTilesBtn');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        openExamWorkspace(state.popularCat === 'all' ? 'opsc' : state.popularCat, { tab: 'series', typeFilter: 'all' });
      });
    }
  }

  function openExamWorkspace(examId, opts) {
    const options = opts || {};
    const exam = getExamById(examId);
    if (!exam) return;

    state.currentExamId = exam.id;
    state.wsTab = options.tab === 'explorer' ? 'explorer' : 'series';
    state.wsTypeFilter = options.typeFilter || 'all';
    state.wsFocusTag = options.focusTag || '';
    state.wsFocusSubject = options.focusSubject || '';
    state.testSearch = options.testSearch != null ? options.testSearch : '';
    if (dom.globalSearchInput && options.testSearch == null) {
      dom.globalSearchInput.value = '';
      state.homeSearch = '';
    }

    setScreen('workspace');
    renderWorkspace();
  }

  function buildInterleavedQuestions(qs) {
    // Deterministic interleaved spread across subjects so Full Mock 2 feels like a real mixed CBT paper
    const buckets = {};
    const order = [];
    qs.forEach((q) => {
      const k = q.subject || 'General';
      if (!buckets[k]) {
        buckets[k] = [];
        order.push(k);
      }
      buckets[k].push(q);
    });
    const out = [];
    let added = true;
    let pass = 0;
    while (added) {
      added = false;
      order.forEach((k) => {
        const list = buckets[k];
        const idx = list.length - 1 - pass;
        if (idx >= 0) {
          out.push(list[idx]);
          added = true;
        }
      });
      pass += 1;
    }
    return out;
  }

  function seededShuffle(arr, seed) {
    const out = arr.slice();
    let s = (seed | 0) || 1;
    for (let i = out.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildMockTestsForExam(exam) {
    const qs = exam.questions || [];
    const marking = getMarkingScheme(exam);
    const tests = [];
    const style = EXAM_STYLE[exam.id] || EXAM_STYLE.opsc;
    const fullDuration = exam.durationMinutes || (qs.length >= 150 ? 150 : 90);
    const fullCount = Math.min(qs.length, exam.officialFullCount || (exam.id === 'ossc_cgl' ? 150 : 100));
    const coreSlice = qs.slice(0, fullCount);
    const extraSlice = qs.slice(fullCount);

    // 1. Official Full-Length Mock Test 01 (Exact Blueprint Question Count & Timer)
    tests.push({
      id: `${exam.id}-full-official-1`,
      examId: exam.id,
      category: 'full',
      catTag: 'FULL MOCK',
      badgeLabel: `${style.short} Full Mock 1`,
      typeLabel: `OFFICIAL FULL MOCK TEST 1 • ${fullCount} Qs`,
      title: `${exam.shortLabel} Full-Length Mock Test 01 (${fullCount} Questions • ${fullDuration} Mins)`,
      durationMinutes: fullDuration,
      marking,
      syllabus: (exam.syllabusTags || []).join(' • '),
      questions: coreSlice.slice(),
      featured: !state.wsFocusTag && !state.wsFocusSubject
    });

    // 2. Full-Length Mock Test 02 (Fresh Unseen Pool First)
    if (qs.length >= 60) {
      const set2Qs = extraSlice.length >= fullCount
        ? extraSlice.slice(0, fullCount)
        : extraSlice.concat(buildInterleavedQuestions(coreSlice)).slice(0, fullCount);
      tests.push({
        id: `${exam.id}-full-official-2`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full Mock 2`,
        typeLabel: `OFFICIAL FULL MOCK TEST 2 • ${set2Qs.length} Qs`,
        title: `${exam.shortLabel} Full-Length Mock Test 02 — Fresh Set Paper (${set2Qs.length} Qs)`,
        durationMinutes: fullDuration,
        marking,
        syllabus: extraSlice.length >= fullCount
          ? `100% Independent Fresh Questions (${fullCount} Unseen Qs)`
          : `Includes ${extraSlice.length} Fresh Unseen Qs + Interleaved Blueprint Simulation`,
        questions: set2Qs,
        featured: false
      });
    }

    // 3. Full-Length Mock Test 03 (All-Bank Interleaved Simulation)
    if (qs.length >= 80) {
      const set3Qs = buildInterleavedQuestions(qs).slice(0, fullCount);
      tests.push({
        id: `${exam.id}-full-official-3`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full Mock 3`,
        typeLabel: `OFFICIAL FULL MOCK TEST 3 • ${set3Qs.length} Qs`,
        title: `${exam.shortLabel} Full-Length Mock Test 03 — Balanced Interleaved Paper (${set3Qs.length} Qs)`,
        durationMinutes: fullDuration,
        marking,
        syllabus: `Cross-Subject Round-Robin From ${qs.length}-Q Bank`,
        questions: set3Qs,
        featured: false
      });
    }

    // 4. Full-Length Mock Test 04 (Reverse-Interleaved Shift Paper)
    if (qs.length >= 80) {
      const set4Qs = buildInterleavedQuestions(qs.slice().reverse()).slice(0, fullCount);
      tests.push({
        id: `${exam.id}-full-official-4`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full Mock 4`,
        typeLabel: `OFFICIAL FULL MOCK TEST 4 • ${set4Qs.length} Qs`,
        title: `${exam.shortLabel} Full-Length Mock Test 04 — High-Yield Shift Pattern (${set4Qs.length} Qs)`,
        durationMinutes: fullDuration,
        marking,
        syllabus: `Alternate Shift Subject Sequence Across ${qs.length} Verified Qs`,
        questions: set4Qs,
        featured: false
      });
    }

    // 5. Full-Length Mock Test 05 (Seeded Mixed CBT Simulator)
    if (qs.length >= 80) {
      const set5Qs = seededShuffle(qs, 20261).slice(0, fullCount);
      tests.push({
        id: `${exam.id}-full-official-5`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full Mock 5`,
        typeLabel: `OFFICIAL FULL MOCK TEST 5 • ${set5Qs.length} Qs`,
        title: `${exam.shortLabel} Full-Length Mock Test 05 — Randomized Exam CBT (${set5Qs.length} Qs)`,
        durationMinutes: fullDuration,
        marking,
        syllabus: `Shuffled Exam-Day CBT Pattern Across Full ${qs.length}-Q Pool`,
        questions: set5Qs,
        featured: false
      });
    }

    // 6. Full-Length Mock Test 06 (Final Grand Ranker Revision)
    if (qs.length >= 80) {
      const set6Qs = seededShuffle(qs, 20269).slice(0, fullCount);
      tests.push({
        id: `${exam.id}-full-official-6`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full Mock 6`,
        typeLabel: `OFFICIAL FULL MOCK TEST 6 • ${set6Qs.length} Qs`,
        title: `${exam.shortLabel} Full-Length Mock Test 06 — Grand Final Ranker (${set6Qs.length} Qs)`,
        durationMinutes: fullDuration,
        marking,
        syllabus: `Final Selection Ranker Simulation • Full Negative Marking Rule`,
        questions: set6Qs,
        featured: false
      });
    }

    // 7. Cadre-specific separated tests when sub-cadres exist (Other OSSC / OSSSC)
    const cadreBuckets = {};
    qs.forEach((q) => {
      const rawTag = String(q.examTag || '');
      let cadre = '';
      if (exam.id === 'ossc_other') {
        if (/CHSL/i.test(rawTag)) cadre = 'OSSC CHSL (10+2)';
        else if (/Traffic/i.test(rawTag)) cadre = 'OSSC Traffic SI';
        else if (/JEO|Junior Enforcement/i.test(rawTag)) cadre = 'OSSC Junior Enforcement Officer';
        else if (/JE|CRE/i.test(rawTag)) cadre = 'OSSC JE & CRE Technical';
      } else if (exam.id === 'osssc') {
        if (/PEO|Junior Assistant/i.test(rawTag)) cadre = 'OSSSC PEO & Junior Assistant';
        else if (/RI|ARI|AMIN/i.test(rawTag)) cadre = 'OSSSC RI / ARI / AMIN';
        else if (/Forester/i.test(rawTag)) cadre = 'OSSSC Forester';
        else if (/Forest Guard/i.test(rawTag)) cadre = 'OSSSC Forest Guard';
      }
      if (cadre) {
        if (!cadreBuckets[cadre]) cadreBuckets[cadre] = [];
        cadreBuckets[cadre].push(q);
      }
    });

    Object.entries(cadreBuckets).forEach(([cadreName, cQs]) => {
      if (cQs.length >= 3) {
        const focused = Boolean(state.wsFocusTag) && cadreName.toLowerCase().includes(state.wsFocusTag.toLowerCase());
        tests.push({
          id: `${exam.id}-cadre-${cadreName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          examId: exam.id,
          category: 'cadre',
          catTag: 'CADRE SPECIAL',
          badgeLabel: cadreName,
          typeLabel: 'SEPARATED CADRE MOCK SET',
          title: `${cadreName} — Verified Cadre Paper (${cQs.length} Qs)`,
          durationMinutes: Math.max(15, cQs.length),
          marking,
          syllabus: Array.from(new Set(cQs.map((x) => x.subject))).join(' • '),
          questions: cQs.slice(),
          featured: focused
        });
      }
    });

    // 8. Expanded Marathon & Shift Archives
    if (qs.length >= 50) {
      tests.push({
        id: `${exam.id}-half-50`,
        examId: exam.id,
        category: 'marathon',
        catTag: 'MARATHON',
        badgeLabel: `${style.short} 50Q Set 1`,
        typeLabel: 'BALANCED MARATHON MOCK 1',
        title: `${exam.shortLabel} 50-Question Balanced Marathon Set 01`,
        durationMinutes: exam.id === 'opsc' ? 60 : 45,
        marking,
        syllabus: 'Cross-Sectional 50-Question Endurance Drill (Core Pool)',
        questions: buildInterleavedQuestions(coreSlice).slice(0, 50),
        featured: false
      });
    }

    if (qs.length >= 120) {
      const reserveMar = buildInterleavedQuestions(qs.slice(Math.max(0, qs.length - 85))).slice(0, 50);
      tests.push({
        id: `${exam.id}-half-50-2`,
        examId: exam.id,
        category: 'marathon',
        catTag: 'MARATHON',
        badgeLabel: `${style.short} 50Q Set 2`,
        typeLabel: 'BALANCED MARATHON MOCK 2',
        title: `${exam.shortLabel} 50-Question Balanced Marathon Set 02 (Fresh Pool)`,
        durationMinutes: exam.id === 'opsc' ? 60 : 45,
        marking,
        syllabus: 'Second-Wave 50Q Marathon Built From Expanded Question Pool',
        questions: reserveMar,
        featured: false
      });
    }

    const comboSpecs = {
      opsc: [
        {
          id: 'opsc-marathon-gs-trio',
          title: 'OPSC OCS GS Core Trio Marathon: Polity + History + Geography (95 Qs)',
          subjects: ['Polity', 'History & Culture', 'Geography'],
          mins: 110,
          syllabus: 'High-Weightage Static GS Paper-I Marathon'
        },
        {
          id: 'opsc-marathon-ca-econ',
          title: 'OPSC Current Affairs, Indian Economy & Environment Mega Marathon (70 Qs)',
          subjects: ['Current Affairs & Schemes', 'Indian Economy', 'Environment & Disaster'],
          mins: 80,
          syllabus: 'Dynamic Schemes + Economy + Ecology & Disaster Management'
        },
        {
          id: 'opsc-marathon-odisha-ca',
          title: 'OPSC Odisha Heritage, Science & Current Affairs Special Marathon (70 Qs)',
          subjects: ['Odisha Heritage', 'Science & Tech', 'Current Affairs & Schemes'],
          mins: 75,
          syllabus: 'Odisha Art/History + Science + Current Affairs'
        }
      ],
      aso: [
        {
          id: 'aso-marathon-quant-reas',
          title: 'OPSC ASO Quant + Reasoning Mega Speed Marathon (70 Qs)',
          subjects: ['Mathematics', 'Reasoning'],
          mins: 65,
          syllabus: 'Complete Quantitative & Analytical Reasoning Speed Drill'
        },
        {
          id: 'aso-marathon-lang',
          title: 'OPSC ASO Bilingual Language Marathon: Odia + English (60 Qs)',
          subjects: ['Odia Language', 'English'],
          mins: 55,
          syllabus: 'Odia Grammar/Sandhi/Samasa + English Secretariat Usage'
        },
        {
          id: 'aso-marathon-gs-odisha',
          title: 'OPSC ASO General Awareness + Odisha GK Marathon (70 Qs)',
          subjects: ['General Awareness', 'Odisha GK'],
          mins: 60,
          syllabus: 'National Polity/Science + Complete Odisha State GK'
        }
      ],
      ossc_cgl: [
        {
          id: 'cgl-marathon-quant-di-reas',
          title: 'OSSC CGL Quant + DI + Reasoning Mega Marathon (135 Qs)',
          subjects: ['Arithmetic', 'Data Interpretation', 'Reasoning'],
          mins: 130,
          syllabus: 'Complete Arithmetic, Caselet DI & Logical Reasoning Paper'
        },
        {
          id: 'cgl-marathon-comp-gk',
          title: 'OSSC CGL Computer + Odisha GK & Schemes Mega Marathon (115 Qs)',
          subjects: ['Computer Awareness', 'Odisha GK & CA'],
          mins: 95,
          syllabus: 'Computer Security/Shortcuts + Odisha Current Affairs Booster'
        },
        {
          id: 'cgl-marathon-speed-100',
          title: 'OSSC CGL Reasoning + Arithmetic Dual Booster Marathon (100 Qs)',
          subjects: ['Reasoning', 'Arithmetic'],
          mins: 90,
          syllabus: 'High-Speed 100-Question Quantitative & Logic Sprint'
        }
      ],
      ossc_other: [
        {
          id: 'oth-marathon-speed-it',
          title: 'Other OSSC Combined Reasoning, Maths & Computer Marathon (115 Qs)',
          subjects: ['SI & JE Reasoning', 'JEO Arithmetic', 'Computer & Odia Essentials'],
          mins: 100,
          syllabus: 'Reasoning + JEO Maths + Computer, MV Act & Odia Essentials'
        },
        {
          id: 'oth-marathon-gs-it',
          title: 'Other OSSC Complete GK, Road Safety & Essentials Marathon (95 Qs)',
          subjects: ['OSSC CHSL GK', 'Traffic SI GS', 'Computer & Odia Essentials'],
          mins: 85,
          syllabus: 'CHSL Static GK + Traffic SI Road Rules + Computer & Odia'
        }
      ],
      osssc: [
        {
          id: 'osssc-marathon-lang-it',
          title: 'OSSSC CRE Scoring Trio Marathon: Odia + English + Computer (105 Qs)',
          subjects: ['Odia Grammar', 'English', 'Computer Awareness'],
          mins: 90,
          syllabus: 'CRE High-Scoring Language & Computer Section Marathon'
        },
        {
          id: 'osssc-marathon-gk-math',
          title: 'OSSSC Revenue, Forest & Panchayat GS + Maths Marathon (70 Qs)',
          subjects: ['Odisha & India GK', 'Mathematics'],
          mins: 65,
          syllabus: 'Panchayati Raj, RoR/Land, Wildlife Sanctuaries & Arithmetic'
        },
        {
          id: 'osssc-marathon-gk-eng-it',
          title: 'OSSSC GK + English + Computer 105Q Super Revision Marathon',
          subjects: ['Odisha & India GK', 'English', 'Computer Awareness'],
          mins: 90,
          syllabus: 'Complete Non-Math Objective CRE Practice Marathon'
        }
      ]
    };

    (comboSpecs[exam.id] || []).forEach((spec) => {
      const mQs = buildInterleavedQuestions(qs.filter((q) => spec.subjects.includes(q.subject)));
      if (mQs.length >= 15) {
        tests.push({
          id: spec.id,
          examId: exam.id,
          category: 'marathon',
          catTag: 'MARATHON',
          badgeLabel: `${style.short} Marathon`,
          typeLabel: `COMBO MEGA MARATHON • ${mQs.length} Qs`,
          title: spec.title,
          durationMinutes: spec.mins,
          marking,
          syllabus: spec.syllabus,
          questions: mQs,
          featured: false
        });
      }
    });

    if (qs.length >= 30) {
      tests.push({
        id: `${exam.id}-pyq-30`,
        examId: exam.id,
        category: 'marathon',
        catTag: 'SHIFT PYQ',
        badgeLabel: `${style.short} PYQ 30`,
        typeLabel: 'VERIFIED PYQ SHIFT ARCHIVE 01',
        title: `${exam.shortLabel} 30-Question Solved Shift Archive 01`,
        durationMinutes: 30,
        marking,
        syllabus: 'High-Yield Exam Shift Mini-Marathon (Set 1)',
        questions: qs.slice(0, 30),
        featured: false
      });
    }

    if (qs.length >= 90) {
      tests.push({
        id: `${exam.id}-pyq-30-2`,
        examId: exam.id,
        category: 'marathon',
        catTag: 'SHIFT PYQ',
        badgeLabel: `${style.short} Shift 2`,
        typeLabel: 'VERIFIED PYQ SHIFT ARCHIVE 02',
        title: `${exam.shortLabel} 30-Question Solved Shift Archive 02 (Fresh)`,
        durationMinutes: 30,
        marking,
        syllabus: 'Fresh Curated 30-Question Speed Revision Shift',
        questions: qs.slice(qs.length - 30),
        featured: false
      });
    }

    // 9. Subject-wise Full Sectionals + Split Drill Sets A & B (>= 24 Qs)
    const subjBuckets = {};
    qs.forEach((q) => {
      const s = q.subject || 'General Studies';
      if (!subjBuckets[s]) subjBuckets[s] = [];
      subjBuckets[s].push(q);
    });

    Object.entries(subjBuckets).forEach(([subj, sQs]) => {
      if (sQs.length >= 4) {
        const focusedSubj = Boolean(state.wsFocusSubject) && subj.toLowerCase() === state.wsFocusSubject.toLowerCase();
        tests.push({
          id: `${exam.id}-subj-${subj.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          examId: exam.id,
          category: 'sectional',
          catTag: 'SECTIONAL',
          badgeLabel: `${style.short} • ${subj}`,
          typeLabel: 'SUBJECT SECTIONAL TEST',
          title: `${exam.shortLabel}: ${subj} (${sQs.length} Qs)`,
          durationMinutes: Math.max(12, sQs.length),
          marking,
          syllabus: `Complete subject sectional drill for ${exam.shortLabel}`,
          questions: sQs.slice(),
          featured: focusedSubj
        });

        if (sQs.length >= 24) {
          const mid = Math.ceil(sQs.length / 2);
          const slug = subj.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          tests.push({
            id: `${exam.id}-subj-${slug}-a`,
            examId: exam.id,
            category: 'sectional',
            catTag: 'SECTIONAL',
            badgeLabel: `${style.short} • ${subj} A`,
            typeLabel: 'SECTIONAL DRILL SET A',
            title: `${exam.shortLabel}: ${subj} — Drill Set A (${mid} Qs)`,
            durationMinutes: Math.max(12, mid),
            marking,
            syllabus: `${subj} Core Concept Practice Batch (Part 1 of 2)`,
            questions: sQs.slice(0, mid),
            featured: false
          });
          tests.push({
            id: `${exam.id}-subj-${slug}-b`,
            examId: exam.id,
            category: 'sectional',
            catTag: 'SECTIONAL',
            badgeLabel: `${style.short} • ${subj} B`,
            typeLabel: 'SECTIONAL DRILL SET B',
            title: `${exam.shortLabel}: ${subj} — Drill Set B (${sQs.length - mid} Qs)`,
            durationMinutes: Math.max(12, sQs.length - mid),
            marking,
            syllabus: `${subj} Fresh & Advanced Practice Batch (Part 2 of 2)`,
            questions: sQs.slice(mid),
            featured: false
          });
        }
      }
    });

    // 10. Expand Official Full-Length Mocks up to 20 sets per exam track
    const fnvHash = (str) => {
      let h = 2166136261;
      for (let i = 0; i < str.length; i += 1) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    };

    const targetFullCount = Math.min(qs.length, exam.officialFullCount || (exam.id === 'ossc_cgl' ? 150 : 100));
    const existingFullCount = tests.filter((t) => t.category === 'full').length;
    for (let fm = existingFullCount + 1; fm <= 20; fm += 1) {
      const fmNum = String(fm).padStart(2, '0');
      const fmQs = buildInterleavedQuestions(seededShuffle(qs, fnvHash(`${exam.id}:full-mock-${fm}`))).slice(0, targetFullCount);
      tests.push({
        id: `${exam.id}-full-official-${fm}`,
        examId: exam.id,
        category: 'full',
        catTag: 'FULL MOCK',
        badgeLabel: `${style.short} Full ${fmNum}`,
        typeLabel: `OFFICIAL FULL MOCK • SET ${fmNum} OF 20`,
        title: `${exam.shortLabel} Official Full-Length Mock Test ${fmNum} (${fmQs.length} Qs)`,
        durationMinutes: exam.durationMinutes || 120,
        marking,
        syllabus: `Complete Official Pattern Full Syllabus Paper Simulation — Set ${fmNum}`,
        questions: fmQs,
        featured: false
      });
    }

    // Reorder full mocks nicely right after cadre/featured or keep existing full mocks grouped 01..20
    const nonFullTests = tests.filter((t) => t.category !== 'full');
    const allFullTests = tests.filter((t) => t.category === 'full');

    // 11. Build Daily Drops (Daily Full Mock + Daily Speed Marathon + Daily Focus Sectional) from daily-drops.json + live IST fallback
    const getIstIsoDate = () => {
      try {
        return new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Kolkata',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).format(new Date());
      } catch (_) {
        const d = new Date(Date.now() + 19800000);
        return d.toISOString().slice(0, 10);
      }
    };

    const formatIstShort = (iso) => {
      try {
        const [yy, mm, dd] = iso.split('-').map(Number);
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'UTC',
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }).format(new Date(Date.UTC(yy, mm - 1, dd)));
      } catch (_) {
        return iso;
      }
    };

    const buildPrioritizedSet = (priorityIds, pool, count, seedStr, preferredSubject) => {
      const idSet = new Set(priorityIds || []);
      const front = qs.filter((q) => idSet.has(q.id));
      let rest = pool.filter((q) => !idSet.has(q.id));
      rest = buildInterleavedQuestions(seededShuffle(rest, fnvHash(seedStr)));
      let combined = [...front, ...rest];
      if (preferredSubject && combined.length < count) {
        const used = new Set(combined.map((q) => q.id));
        const extra = buildInterleavedQuestions(seededShuffle(qs.filter((q) => !used.has(q.id)), fnvHash(`${seedStr}:pad`)));
        combined = [...combined, ...extra];
      }
      return combined.slice(0, Math.min(count, qs.length));
    };

    const dailyTests = [];
    const dropsArr = (state.dailyDrops && Array.isArray(state.dailyDrops.drops) ? state.dailyDrops.drops : []).slice(0, 7);
    const todayIst = getIstIsoDate();
    const seenDates = new Set(dropsArr.map((d) => d.date));
    const anchorDate = dropsArr.length ? dropsArr[dropsArr.length - 1].date : todayIst;

    // Auto-roll forward fresh daily mocks (Daily Full + Daily Marathon + Daily Sectional) every new IST day >= launch date
    const makeRollingDateIso = (baseIso, deltaDays) => {
      const [yy, mm, dd] = baseIso.split('-').map(Number);
      const dt = new Date(Date.UTC(yy, mm - 1, dd + deltaDays));
      return dt.toISOString().slice(0, 10);
    };
    for (let offset = 0; offset < 5; offset += 1) {
      const dIso = makeRollingDateIso(todayIst, -offset);
      if (dIso < anchorDate || seenDates.has(dIso)) continue;
      seenDates.add(dIso);
      const subCounts = {};
      qs.forEach((q) => { subCounts[q.subject] = (subCounts[q.subject] || 0) + 1; });
      const richSubs = Object.keys(subCounts).filter((s) => subCounts[s] >= 15);
      const subPool = richSubs.length ? richSubs : Object.keys(subCounts);
      const [yy, mm, dd] = dIso.split('-').map(Number);
      const epochDay = Math.floor(Date.UTC(yy, mm - 1, dd) / 86400000);
      const focusSubject = subPool[epochDay % Math.max(1, subPool.length)] || 'General Studies';
      dropsArr.push({
        date: dIso,
        displayDate: formatIstShort(dIso),
        synthesized: true,
        tracks: {
          [exam.id]: {
            focusSubject,
            newQuestionIds: [],
            tests: [
              { idSuffix: `daily-full-${dIso}`, title: `${exam.shortLabel}: Daily Live Full Mock (${formatIstShort(dIso)})`, subType: 'Daily Full Mock', totalCount: targetFullCount, minutes: exam.durationMinutes || 120 },
              { idSuffix: `daily-marathon-${dIso}`, title: `${exam.shortLabel}: Daily Speed Marathon (${formatIstShort(dIso)})`, subType: 'Daily Speed Marathon', totalCount: 50, minutes: 45 },
              { idSuffix: `daily-sectional-${dIso}`, title: `${exam.shortLabel}: Daily Sectional — ${focusSubject} (${formatIstShort(dIso)})`, subType: 'Daily Focus Sectional', focusSubject, totalCount: 25, minutes: 25 }
            ]
          }
        }
      });
    }
    dropsArr.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const visibleDrops = dropsArr.slice(0, 5);

    visibleDrops.forEach((drop, dropIdx) => {
      const tr = drop.tracks && drop.tracks[exam.id];
      if (!tr || !Array.isArray(tr.tests)) return;
      const isToday = drop.date === todayIst || dropIdx === 0;
      const dateLabel = drop.displayDate || formatIstShort(drop.date);

      tr.tests.forEach((td, tIdx) => {
        const isSectional = Boolean(td.focusSubject);
        const subjectPool = isSectional
          ? qs.filter((q) => (q.subject || '').toLowerCase() === td.focusSubject.toLowerCase())
          : qs;
        const dQs = buildPrioritizedSet(
          tr.newQuestionIds,
          subjectPool.length ? subjectPool : qs,
          td.totalCount || 25,
          `${exam.id}:${drop.date}:${td.subType}:${tIdx}`,
          td.focusSubject
        );

        dailyTests.push({
          id: `${exam.id}-${td.idSuffix || `daily-${drop.date}-${tIdx}`}`,
          examId: exam.id,
          category: 'daily',
          catTag: isToday ? 'DAILY NEW' : `ARCHIVE ${dateLabel.slice(0, 6).toUpperCase()}`,
          badgeLabel: `${style.short} Daily`,
          typeLabel: `${(td.subType || 'DAILY MOCK').toUpperCase()} • ${dateLabel}`,
          title: td.title,
          durationMinutes: td.minutes || 30,
          marking,
          syllabus: isToday
            ? `Today's Fresh Daily Auto-Drop (${dateLabel}) — Includes Newly Added Verified Questions`
            : `Daily Drop Archive (${dateLabel}) — ${td.subType}`,
          questions: dQs,
          featured: isToday && tIdx === 0
        });
      });
    });

    return [...dailyTests, ...allFullTests, ...nonFullTests];
  }

  function renderWorkspace() {
    const exam = getExamById(state.currentExamId);
    if (!exam) return;

    const style = EXAM_STYLE[exam.id] || EXAM_STYLE.opsc;
    const marking = getMarkingScheme(exam);
    const tests = buildMockTestsForExam(exam);
    const examAttempts = state.attempts.filter((a) => a.examId === exam.id);
    const fullCount = Math.min(exam.questions.length, exam.officialFullCount || (exam.id === 'ossc_cgl' ? 150 : 100));

    if (dom.wsExamBreadcrumb) {
      dom.wsExamBreadcrumb.textContent = exam.shortLabel;
    }

    if (dom.wsQuickExamSwitch) {
      dom.wsQuickExamSwitch.innerHTML = state.exams.map((ex) => `
        <button type="button" class="tb-qpill ${ex.id === exam.id ? 'is-active active' : ''}" data-qex="${escapeHtml(ex.id)}">
          ${escapeHtml(ex.shortLabel)}
        </button>
      `).join('');

      dom.wsQuickExamSwitch.querySelectorAll('[data-qex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openExamWorkspace(btn.dataset.qex, { tab: state.wsTab, typeFilter: 'all' });
        });
      });
    }

    if (dom.wsExamEmblem) {
      dom.wsExamEmblem.className = `tb-crest ${style.crestClass}`;
      dom.wsExamEmblem.textContent = style.badge;
    }
    if (dom.wsCommissionName) dom.wsCommissionName.textContent = exam.commission || 'Odisha Exam';
    if (dom.wsExamTitle) dom.wsExamTitle.textContent = exam.title;
    if (dom.wsExamSub) dom.wsExamSub.textContent = exam.subTitle;

    if (dom.wsCadreTags) {
      const tags = (exam.subExams && exam.subExams.length ? exam.subExams : exam.syllabusTags || []);
      dom.wsCadreTags.innerHTML = tags.map((t) => `<span class="tb-cadre-chip">${escapeHtml(t)}</span>`).join('');
    }

    if (dom.wsQCount) dom.wsQCount.textContent = `${exam.questions.length} Qs`;
    if (dom.wsMarking) dom.wsMarking.textContent = marking.label;
    if (dom.wsTimer) dom.wsTimer.textContent = `${exam.durationMinutes} Mins`;

    if (dom.wsStartFullBtn) {
      const fullOfficialTest = tests.find((t) => t.id.includes('-full-official-1')) || tests[0];
      dom.wsStartFullBtn.textContent = `Start Full Mock (${fullCount} Qs)`;
      dom.wsStartFullBtn.onclick = () => startCbt(fullOfficialTest);
    }

    if (dom.mockCountTab) dom.mockCountTab.textContent = String(tests.length);
    if (dom.pyqCountTab) dom.pyqCountTab.textContent = String(examAttempts.length);

    setActiveState(dom.tabTestSeries, state.wsTab === 'series');
    setActiveState(dom.tabPyqExplorer, state.wsTab === 'explorer');

    setVisible(dom.seriesPanel, state.wsTab === 'series');
    setVisible(dom.explorerPanel, state.wsTab === 'explorer');

    renderSeriesList(exam, tests);
    renderUnlockedSolutionsList(exam, examAttempts, tests);
  }

  function renderTestRowCard(t, isHighlighted) {
    const catClass = `cat-${t.category || 'sectional'}`;
    return `
      <article class="tb-test-row ${isHighlighted ? 'is-highlighted' : ''}">
        <div class="tb-row-info">
          <div class="tb-row-badges">
            <span class="tb-free-badge">FREE</span>
            <span class="tb-cat-badge ${catClass}">${escapeHtml(t.catTag || 'MOCK')}</span>
            <span class="tb-row-type">${escapeHtml(t.typeLabel)}</span>
          </div>
          <h3 class="tb-row-title">${escapeHtml(t.title)}</h3>
          <div class="tb-row-specs">
            <span>${t.questions.length} Questions</span>
            <span>${t.durationMinutes} Mins</span>
            <span>${escapeHtml(t.marking.label)}</span>
          </div>
          <div class="tb-row-syllabus">${escapeHtml(t.syllabus)}</div>
        </div>
        <div class="tb-row-cta">
          <button type="button" class="tb-btn-cyan-sm" data-starttest="${escapeHtml(t.id)}">Start Now</button>
        </div>
      </article>
    `;
  }

  function renderSeriesList(exam, tests) {
    if (!dom.mockTestGrid) return;

    const counts = {
      all: tests.length,
      daily: tests.filter((t) => t.category === 'daily').length,
      full: tests.filter((t) => t.category === 'full').length,
      marathon: tests.filter((t) => t.category === 'marathon').length,
      cadre: tests.filter((t) => t.category === 'cadre').length,
      sectional: tests.filter((t) => t.category === 'sectional').length
    };

    const filterTabs = [
      { key: 'all', label: 'All Tests', count: counts.all },
      { key: 'daily', label: 'Daily New', count: counts.daily },
      { key: 'full', label: 'Full Mocks', count: counts.full },
      { key: 'marathon', label: 'Marathons & Shifts', count: counts.marathon },
      ...(counts.cadre > 0 ? [{ key: 'cadre', label: 'Cadre Wise', count: counts.cadre }] : []),
      { key: 'sectional', label: 'Sectional Tests', count: counts.sectional }
    ];

    if (!filterTabs.some((ft) => ft.key === state.wsTypeFilter)) {
      state.wsTypeFilter = 'all';
    }

    if (dom.wsTypeFilterBar) {
      dom.wsTypeFilterBar.innerHTML = filterTabs.map((ft) => `
        <button type="button" class="tb-cat-tab ${state.wsTypeFilter === ft.key ? 'is-active active' : ''}" data-wscat="${ft.key}">
          ${escapeHtml(ft.label)} <span>${ft.count}</span>
        </button>
      `).join('');

      dom.wsTypeFilterBar.querySelectorAll('[data-wscat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.wsTypeFilter = btn.dataset.wscat;
          renderSeriesList(exam, tests);
        });
      });
    }

    const searchQ = (state.testSearch || '').trim().toLowerCase();
    const searchedTests = searchQ
      ? tests.filter((t) => `${t.title} ${t.typeLabel} ${t.syllabus} ${t.catTag}`.toLowerCase().includes(searchQ))
      : tests;

    const visibleTests = state.wsTypeFilter === 'all'
      ? searchedTests
      : searchedTests.filter((t) => t.category === state.wsTypeFilter);

    if (!visibleTests.length) {
      dom.mockTestGrid.innerHTML = `<div class="tb-qa-card"><p class="tb-qa-stem">No mock tests match your current filter in ${escapeHtml(exam.shortLabel)}.</p></div>`;
      return;
    }

    const hasTargetFocus = Boolean(state.wsFocusTag || state.wsFocusSubject);

    if (state.wsTypeFilter !== 'all') {
      const groupNames = {
        daily: { title: "Daily Auto Mocks (Full, Marathon & Sectional)", sub: 'Fresh Full Mock, Speed Marathon & Subject Sectional updated daily (IST)' },
        full: { title: 'Official Full-Length Mock Tests (20 Sets)', sub: 'Exact exam blueprint timing & full syllabus papers 01 to 20' },
        marathon: { title: 'Marathon & Shift Special Tests', sub: 'Multi-subject combo marathons & balanced 30Q/50Q sets' },
        cadre: { title: 'Separated Cadre-Wise Mock Sets', sub: 'Dedicated post-specific mock papers' },
        sectional: { title: 'Subject-Wise Sectional Tests', sub: 'Single-subject timed practice modules' }
      };
      const meta = groupNames[state.wsTypeFilter] || { title: 'Mock Tests', sub: '' };
      dom.mockTestGrid.innerHTML = `
        <div class="tb-series-group">
          <div class="tb-series-group-head">
            <div class="tb-group-title-wrap">
              <h3 class="tb-group-title">${escapeHtml(meta.title)} (${visibleTests.length})</h3>
              <span class="tb-group-sub">${escapeHtml(meta.sub)}</span>
            </div>
            <button type="button" class="tb-group-filter-btn" data-resetcat="all">Show All Categories &rsaquo;</button>
          </div>
          ${visibleTests.map((t, idx) => renderTestRowCard(t, t.featured && idx === 0 && hasTargetFocus)).join('')}
        </div>
      `;
    } else {
      const groups = [];
      const consumedIds = new Set();

      if (hasTargetFocus) {
        const focusedTests = visibleTests.filter((t) => t.featured && t.category !== 'daily');
        if (focusedTests.length) {
          focusedTests.forEach((t) => consumedIds.add(t.id));
          groups.push({
            key: 'featured',
            title: `Recommended Match (${focusedTests.length})`,
            sub: `Focused for ${state.wsFocusSubject || state.wsFocusTag}`,
            items: focusedTests,
            showFilterLink: false
          });
        }
      }

      const defs = [
        { key: 'daily', title: "Today’s Daily Drops (Full, Marathon & Sectional)", sub: 'Fresh daily full mock, marathon & subject sectional added daily (IST)' },
        { key: 'full', title: 'Full-Length Official Mock Tests', sub: '20 Complete official paper simulation sets (01–20)' },
        { key: 'cadre', title: 'Cadre-Wise Separated Mocks', sub: 'Dedicated paper per notification post' },
        { key: 'marathon', title: 'Marathons & Shift Archives', sub: 'Multi-subject mega marathons & PYQ shift papers' },
        { key: 'sectional', title: 'Subject-Wise Sectional Tests', sub: 'Targeted single-subject drills' }
      ];

      defs.forEach((def) => {
        const items = visibleTests.filter((t) => t.category === def.key && !consumedIds.has(t.id));
        if (items.length) {
          groups.push({
            key: def.key,
            title: `${def.title} (${items.length})`,
            sub: def.sub,
            items,
            showFilterLink: true
          });
        }
      });

      dom.mockTestGrid.innerHTML = groups.map((g) => `
        <div class="tb-series-group">
          <div class="tb-series-group-head">
            <div class="tb-group-title-wrap">
              <h3 class="tb-group-title">${escapeHtml(g.title)}</h3>
              <span class="tb-group-sub">${escapeHtml(g.sub)}</span>
            </div>
            ${g.showFilterLink ? `<button type="button" class="tb-group-filter-btn" data-resetcat="${g.key}">Open Separate View &rsaquo;</button>` : ''}
          </div>
          ${g.items.map((t, idx) => renderTestRowCard(t, g.key === 'featured' && idx === 0)).join('')}
        </div>
      `).join('');
    }

    dom.mockTestGrid.querySelectorAll('[data-resetcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.wsTypeFilter = btn.dataset.resetcat;
        renderSeriesList(exam, tests);
      });
    });

    dom.mockTestGrid.querySelectorAll('[data-starttest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const testObj = tests.find((x) => x.id === btn.dataset.starttest);
        if (testObj) startCbt(testObj);
      });
    });
  }

  function renderUnlockedSolutionsList(exam, examAttempts, tests) {
    if (!dom.pyqExplorerList) return;

    if (!examAttempts.length) {
      const fullT = tests.find((t) => t.id.includes('-full-official-1')) || tests[0];
      dom.pyqExplorerList.innerHTML = `
        <article class="tb-qa-card">
          <div class="tb-qa-head">
            <span class="tb-qa-title">&#128274; Questions &amp; Solutions Locked Before Exam</span>
            <span class="tb-pill-cyan">${escapeHtml(exam.shortLabel)}</span>
          </div>
          <p class="tb-qa-stem">Questions cannot be previewed before appearing in a mock test. Complete and submit any mock test in this track to unlock detailed answer keys, explanations, and sectional accuracy analysis.</p>
          <div class="tb-qa-actions-row">
            <button type="button" class="tb-btn-cyan-sm" id="lockedStartMockBtn">Start Full Mock Now (${fullT.questions.length} Qs)</button>
          </div>
        </article>
      `;
      const btn = $('lockedStartMockBtn');
      if (btn) btn.addEventListener('click', () => startCbt(fullT));
      return;
    }

    dom.pyqExplorerList.innerHTML = examAttempts.map((att) => `
      <article class="tb-test-row">
        <div class="tb-row-info">
          <div class="tb-row-badges">
            <span class="tb-free-badge">UNLOCKED</span>
            <span class="tb-row-type">SUBMITTED ${escapeHtml(new Date(att.dateIso).toLocaleDateString())}</span>
          </div>
          <h3 class="tb-row-title">${escapeHtml(att.title)}</h3>
          <div class="tb-row-specs">
            <span>Score: ${att.score} / ${att.maxScore}</span>
            <span>Accuracy: ${att.accuracy}%</span>
            <span>Correct: ${att.correct} &bull; Wrong: ${att.wrong}</span>
          </div>
        </div>
        <div class="tb-row-cta">
          <button type="button" class="tb-btn-cyan-sm" data-unlockid="${escapeHtml(att.id)}">View Solutions &amp; Keys</button>
        </div>
      </article>
    `).join('');

    dom.pyqExplorerList.querySelectorAll('[data-unlockid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = state.attempts.find((a) => a.id === btn.dataset.unlockid);
        if (found) reconstructResultFromAttempt(found);
      });
    });
  }

  // =========================================================================
  // LIVE CBT SIMULATOR (ODISHA MOCK)
  // =========================================================================

  function groupQuestionsBySection(questions) {
    const order = [];
    const grouped = {};
    questions.forEach((q) => {
      const sec = q.subject || 'General Studies';
      if (!grouped[sec]) {
        grouped[sec] = [];
        order.push(sec);
      }
      grouped[sec].push(q);
    });
    const flat = [];
    const sections = [];
    order.forEach((secName) => {
      const startIdx = flat.length;
      grouped[secName].forEach((q) => {
        flat.push(Object.assign({}, q, { sectionName: secName, _flatIdx: flat.length }));
      });
      sections.push({
        name: secName,
        startIdx,
        endIdx: flat.length - 1,
        count: flat.length - startIdx
      });
    });
    return { flat, sections };
  }

  function updateCbtProgressBar() {
    const cbt = state.cbt;
    if (!cbt || !dom.cbtProgressFill) return;
    let done = 0;
    cbt.statuses.forEach((st, i) => {
      if (st === 'answered' || st === 'marked_answered' || cbt.answers[i] !== null) done += 1;
    });
    const pct = Math.max(2, Math.round((done / Math.max(1, cbt.questions.length)) * 100));
    dom.cbtProgressFill.style.width = `${pct}%`;
  }

  function setCbtPaused(paused) {
    if (!state.cbt) return;
    state.cbt.paused = Boolean(paused);
    if (dom.cbtPauseBtn) dom.cbtPauseBtn.textContent = state.cbt.paused ? 'Resume' : 'Pause';
    setVisible(dom.cbtPauseOverlay, state.cbt.paused);
  }

  function applyCbtFontScale() {
    if (!dom.cbtQuestionArea) return;
    const scale = state.fontScale || 100;
    dom.cbtQuestionArea.style.fontSize = `${(15.5 * scale / 100).toFixed(1)}px`;
  }

  function startCbt(testConfig) {
    if (!testConfig || !testConfig.questions || !testConfig.questions.length) return;
    stopCbtTimer();

    const { flat, sections } = groupQuestionsBySection(testConfig.questions);
    const n = flat.length;

    state.cbt = {
      testConfig,
      questions: flat,
      sections,
      answers: new Array(n).fill(null),
      statuses: new Array(n).fill('not_visited'),
      qTimeSpent: new Array(n).fill(0),
      currentIdx: 0,
      remainingSec: (testConfig.durationMinutes || 30) * 60,
      totalSec: (testConfig.durationMinutes || 30) * 60,
      paused: false,
      timerId: null
    };

    state.cbt.statuses[0] = 'not_answered';

    setScreen('cbt');
    setCbtPaused(false);
    applyCbtFontScale();
    renderCbtChrome();
    renderCbtQuestion();
    renderCbtPalette();
    updateCbtProgressBar();
    startCbtTimer();
  }

  function startCbtTimer() {
    stopCbtTimer();
    if (!state.cbt) return;

    state.cbt.timerId = setInterval(() => {
      if (!state.cbt || state.cbt.paused) return;
      state.cbt.remainingSec -= 1;
      state.cbt.qTimeSpent[state.cbt.currentIdx] += 1;

      if (dom.cbtTimerDisplay) {
        dom.cbtTimerDisplay.textContent = formatHms(state.cbt.remainingSec);
      }
      if (dom.cbtTimerBox) {
        dom.cbtTimerBox.classList.toggle('is-urgent', state.cbt.remainingSec <= 300);
      }
      if (dom.cbtPerQTimer) {
        dom.cbtPerQTimer.textContent = '⏱ ' + formatMmSs(state.cbt.qTimeSpent[state.cbt.currentIdx]);
      }

      if (state.cbt.remainingSec <= 0) {
        finalizeCbt(true);
      }
    }, 1000);
  }

  function stopCbtTimer() {
    if (state.cbt && state.cbt.timerId) {
      clearInterval(state.cbt.timerId);
      state.cbt.timerId = null;
    }
  }

  function renderCbtChrome() {
    const cbt = state.cbt;
    if (!cbt) return;

    if (dom.cbtExamBadge) dom.cbtExamBadge.textContent = cbt.testConfig.badgeLabel || 'ODISHA';
    if (dom.cbtTestTitle) dom.cbtTestTitle.textContent = cbt.testConfig.title;
    if (dom.cbtTimerDisplay) dom.cbtTimerDisplay.textContent = formatHms(cbt.remainingSec);
    if (dom.cbtPauseBtn) dom.cbtPauseBtn.textContent = cbt.paused ? 'Resume' : 'Pause';
    if (dom.paletteTrackLabel) dom.paletteTrackLabel.textContent = cbt.testConfig.badgeLabel || 'Candidate';
    if (dom.cbtQTotal) dom.cbtQTotal.textContent = String(cbt.questions.length);

    if (dom.cbtSectionsBar) {
      dom.cbtSectionsBar.innerHTML = cbt.sections.map((sec) => {
        const curSec = cbt.questions[cbt.currentIdx]?.sectionName;
        return `
          <button type="button" class="tb-sec-pill ${sec.name === curSec ? 'is-active active' : ''}" data-secstart="${sec.startIdx}">
            ${escapeHtml(sec.name)} (${sec.count})
          </button>
        `;
      }).join('');

      dom.cbtSectionsBar.querySelectorAll('[data-secstart]').forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToQuestion(Number(btn.dataset.secstart));
        });
      });
    }
  }

  function renderCbtQuestion() {
    const cbt = state.cbt;
    if (!cbt) return;

    const idx = cbt.currentIdx;
    const q = cbt.questions[idx];
    const m = cbt.testConfig.marking;
    const letters = ['A', 'B', 'C', 'D'];

    if (dom.cbtQNumber) dom.cbtQNumber.textContent = String(idx + 1);
    if (dom.cbtPerQTimer) dom.cbtPerQTimer.textContent = '⏱ ' + formatMmSs(cbt.qTimeSpent[idx]);
    if (dom.cbtQMarks) dom.cbtQMarks.textContent = `+${m.correct} / -${m.wrong}`;
    if (dom.cbtQSubject) dom.cbtQSubject.textContent = q.subject || 'General Studies';
    if (dom.cbtQPost) dom.cbtQPost.textContent = q.examTag || cbt.testConfig.badgeLabel;
    if (dom.cbtQuestionText) dom.cbtQuestionText.textContent = q.question;
    if (dom.paletteSectionName) dom.paletteSectionName.textContent = q.sectionName || 'Section';

    if (dom.cbtQuestionArea) {
      dom.cbtQuestionArea.classList.remove('is-q-animating');
      void dom.cbtQuestionArea.offsetWidth;
      dom.cbtQuestionArea.classList.add('is-q-animating');
      dom.cbtQuestionArea.scrollTop = 0;
    }

    if (dom.prevQuestionBtn) {
      dom.prevQuestionBtn.disabled = idx === 0;
    }

    if (dom.cbtOptionsContainer) {
      const picked = cbt.answers[idx];
      dom.cbtOptionsContainer.innerHTML = (q.options || []).map((opt, oi) => `
        <label class="tb-cbt-choice ${picked === oi ? 'is-selected selected' : ''}">
          <input type="radio" name="cbtOpt" value="${oi}" ${picked === oi ? 'checked' : ''} />
          <span class="tb-choice-letter">${letters[oi]}</span>
          <span class="tb-choice-text">${escapeHtml(opt)}</span>
        </label>
      `).join('');

      dom.cbtOptionsContainer.querySelectorAll('input[name="cbtOpt"]').forEach((input) => {
        input.addEventListener('change', () => {
          cbt.answers[idx] = Number(input.value);
          dom.cbtOptionsContainer.querySelectorAll('.tb-cbt-choice').forEach((lbl, i) => {
            const on = i === cbt.answers[idx];
            lbl.classList.toggle('is-selected', on);
            lbl.classList.toggle('selected', on);
          });
          updateCbtProgressBar();
        });
      });
    }

    if (dom.cbtSectionsBar) {
      const curSec = q.sectionName;
      dom.cbtSectionsBar.querySelectorAll('.tb-sec-pill').forEach((pill) => {
        const active = pill.textContent.trim().startsWith(`${curSec} (`);
        pill.classList.toggle('is-active', active);
        pill.classList.toggle('active', active);
      });
    }
    updateCbtProgressBar();
  }

  function renderCbtPalette() {
    const cbt = state.cbt;
    if (!cbt) return;

    const counts = {
      answered: 0,
      not_answered: 0,
      not_visited: 0,
      marked: 0,
      marked_answered: 0
    };
    cbt.statuses.forEach((st) => {
      if (counts[st] !== undefined) counts[st] += 1;
    });

    if (dom.cntAnswered) dom.cntAnswered.textContent = String(counts.answered);
    if (dom.cntNotAnswered) dom.cntNotAnswered.textContent = String(counts.not_answered);
    if (dom.cntNotVisited) dom.cntNotVisited.textContent = String(counts.not_visited);
    if (dom.cntMarked) dom.cntMarked.textContent = String(counts.marked);
    if (dom.cntMarkedAnswered) dom.cntMarkedAnswered.textContent = String(counts.marked_answered);

    const shapeMap = {
      answered: 'shp-ans',
      not_answered: 'shp-nans',
      not_visited: 'shp-nvis',
      marked: 'shp-mark',
      marked_answered: 'shp-mkans'
    };

    if (dom.cbtPaletteGrid) {
      dom.cbtPaletteGrid.innerHTML = cbt.questions.map((_, i) => {
        const st = cbt.statuses[i] || 'not_visited';
        const cur = i === cbt.currentIdx ? 'is-current' : '';
        return `<button type="button" class="tb-pal-tile ${shapeMap[st]} ${cur}" data-palidx="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
      }).join('');

      dom.cbtPaletteGrid.querySelectorAll('[data-palidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToQuestion(Number(btn.dataset.palidx));
          closeMobilePalette();
        });
      });

      const curTile = dom.cbtPaletteGrid.querySelector('.is-current');
      if (curTile && typeof curTile.scrollIntoView === 'function') {
        curTile.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
    updateCbtProgressBar();
  }

  function jumpToQuestion(nextIdx) {
    const cbt = state.cbt;
    if (!cbt || nextIdx < 0 || nextIdx >= cbt.questions.length) return;

    // Preserve/update status of leaving question cleanly
    const cur = cbt.currentIdx;
    if (cbt.statuses[cur] === 'not_visited') {
      cbt.statuses[cur] = cbt.answers[cur] !== null ? 'answered' : 'not_answered';
    } else if (cbt.statuses[cur] === 'not_answered' && cbt.answers[cur] !== null) {
      cbt.statuses[cur] = 'answered';
    }

    cbt.currentIdx = nextIdx;
    if (cbt.statuses[nextIdx] === 'not_visited') {
      cbt.statuses[nextIdx] = 'not_answered';
    }

    renderCbtQuestion();
    renderCbtPalette();
  }

  function cbtSaveAndNext() {
    const cbt = state.cbt;
    if (!cbt) return;
    const idx = cbt.currentIdx;
    cbt.statuses[idx] = cbt.answers[idx] !== null ? 'answered' : 'not_answered';

    const nextIdx = (idx + 1) % cbt.questions.length;
    cbt.currentIdx = nextIdx;
    if (cbt.statuses[nextIdx] === 'not_visited') {
      cbt.statuses[nextIdx] = 'not_answered';
    }
    renderCbtQuestion();
    renderCbtPalette();
  }

  function cbtMarkReviewNext() {
    const cbt = state.cbt;
    if (!cbt) return;
    const idx = cbt.currentIdx;
    cbt.statuses[idx] = cbt.answers[idx] !== null ? 'marked_answered' : 'marked';

    const nextIdx = (idx + 1) % cbt.questions.length;
    cbt.currentIdx = nextIdx;
    if (cbt.statuses[nextIdx] === 'not_visited') {
      cbt.statuses[nextIdx] = 'not_answered';
    }
    renderCbtQuestion();
    renderCbtPalette();
  }

  function cbtClearResponse() {
    const cbt = state.cbt;
    if (!cbt) return;
    const idx = cbt.currentIdx;
    cbt.answers[idx] = null;
    cbt.statuses[idx] = 'not_answered';
    renderCbtQuestion();
    renderCbtPalette();
  }

  function cbtPrevQuestion() {
    const cbt = state.cbt;
    if (!cbt || cbt.currentIdx <= 0) return;
    jumpToQuestion(cbt.currentIdx - 1);
  }

  function openMobilePalette() {
    if (!dom.cbtSidebar) return;
    dom.cbtSidebar.classList.add('open', 'is-open', 'drawer-open');
  }

  function closeMobilePalette() {
    if (!dom.cbtSidebar) return;
    dom.cbtSidebar.classList.remove('open', 'is-open', 'drawer-open');
  }

  function openModal(title, bodyHtml, footHtml) {
    if (!dom.modalBackdrop) return;
    if (dom.modalTitle) dom.modalTitle.textContent = title;
    if (dom.modalBody) dom.modalBody.innerHTML = bodyHtml;
    if (dom.modalFoot) dom.modalFoot.innerHTML = footHtml || '';
    setVisible(dom.modalBackdrop, true);
  }

  function closeModal() {
    if (!dom.modalBackdrop) return;
    setVisible(dom.modalBackdrop, false);
  }

  function openInstructionsModal() {
    const cbt = state.cbt;
    const m = cbt ? cbt.testConfig.marking : { correct: 1, wrong: 0.25, label: '+1.00 / -0.25' };
    openModal(
      'Odisha Mock CBT Test Instructions',
      `
        <div class="tb-modal-stack">
          <p><strong>1. Marking Scheme:</strong> <strong>+${m.correct}</strong> for every correct response, <strong>-${m.wrong}</strong> negative penalty for wrong response, and <strong>0</strong> for unattempted questions.</p>
          <p><strong>2. Question Palette Status Legend:</strong></p>
          <ul class="tb-modal-legend">
            <li><span class="tb-pal-tile shp-nvis">1</span> You have not visited the question yet.</li>
            <li><span class="tb-pal-tile shp-nans">2</span> You have not answered the question.</li>
            <li><span class="tb-pal-tile shp-ans">3</span> You have answered the question (counted for evaluation).</li>
            <li><span class="tb-pal-tile shp-mark">4</span> Marked for review (not answered yet).</li>
            <li><span class="tb-pal-tile shp-mkans">5</span> Answered and marked for review (counted for evaluation).</li>
          </ul>
          <p><strong>3. Navigation:</strong> Click <strong>Save &amp; Next</strong> to confirm an answer, or click any Question number in the ice-blue Question Palette to jump directly.</p>
        </div>
      `,
      `<button type="button" class="tb-btn-cyan-sm" id="modalCloseAckBtn">Back to Test</button>`
    );
    const ack = $('modalCloseAckBtn');
    if (ack) ack.addEventListener('click', closeModal);
  }

  function openQuestionPaperModal() {
    const cbt = state.cbt;
    if (!cbt) return;
    const rows = cbt.questions.map((q, i) => `
      <div class="tb-qp-row">
        <div class="tb-qp-meta"><strong>Q.${i + 1}</strong> &bull; ${escapeHtml(q.sectionName)} &bull; ${escapeHtml(q.examTag)}</div>
        <p>${escapeHtml(q.question)}</p>
        <button type="button" class="tb-btn-outline-sm" data-qpjump="${i}">Jump to Q.${i + 1}</button>
      </div>
    `).join('');

    openModal(
      `Complete Question Paper (${cbt.questions.length} Qs)`,
      `<div class="tb-qp-list">${rows}</div>`,
      `<button type="button" class="tb-btn-outline-sm" id="qpCloseBtn">Close</button>`
    );

    if (dom.modalBody) {
      dom.modalBody.querySelectorAll('[data-qpjump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToQuestion(Number(btn.dataset.qpjump));
          closeModal();
        });
      });
    }
    const cls = $('qpCloseBtn');
    if (cls) cls.addEventListener('click', closeModal);
  }

  function promptSubmitModal() {
    const cbt = state.cbt;
    if (!cbt) return;
    const counts = { ans: 0, nans: 0, mark: 0, mkans: 0, nvis: 0 };
    cbt.statuses.forEach((s, i) => {
      if (s === 'answered' || (cbt.answers[i] !== null && s !== 'marked_answered')) counts.ans += 1;
      else if (s === 'marked_answered') counts.mkans += 1;
      else if (s === 'marked') counts.mark += 1;
      else if (s === 'not_visited') counts.nvis += 1;
      else counts.nans += 1;
    });

    openModal(
      'Submit Mock Test?',
      `
        <div class="tb-submit-summary">
          <div class="tb-sum-row"><span>Total Questions</span><strong>${cbt.questions.length}</strong></div>
          <div class="tb-sum-row"><span>Answered</span><strong class="text-green">${counts.ans + counts.mkans}</strong></div>
          <div class="tb-sum-row"><span>Marked for Review (Unanswered)</span><strong class="text-purple">${counts.mark}</strong></div>
          <div class="tb-sum-row"><span>Not Answered / Not Visited</span><strong>${counts.nans + counts.nvis}</strong></div>
          <div class="tb-sum-row"><span>Time Remaining</span><strong>${formatHms(cbt.remainingSec)}</strong></div>
        </div>
      `,
      `
        <button type="button" class="tb-btn-outline-sm" id="cancelSubmitBtn">Resume Test</button>
        <button type="button" class="tb-btn-green-sm" id="confirmSubmitBtn">Confirm &amp; Submit</button>
      `
    );

    const cancel = $('cancelSubmitBtn');
    if (cancel) cancel.addEventListener('click', closeModal);
    const confirm = $('confirmSubmitBtn');
    if (confirm) {
      confirm.addEventListener('click', () => {
        closeModal();
        finalizeCbt(false);
      });
    }
  }

  function finalizeCbt(autoSubmitted) {
    const cbt = state.cbt;
    if (!cbt) return;
    stopCbtTimer();

    const m = cbt.testConfig.marking;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let score = 0;
    const maxScore = Number((cbt.questions.length * m.correct).toFixed(2));
    const secStats = {};

    const items = cbt.questions.map((q, i) => {
      const chosen = cbt.answers[i];
      const status = cbt.statuses[i];
      let outcome = 'unattempted';
      let delta = 0;

      if (chosen !== null && chosen !== undefined) {
        if (chosen === q.answerIndex) {
          outcome = 'correct';
          correct += 1;
          delta = m.correct;
        } else {
          outcome = 'wrong';
          wrong += 1;
          delta = -m.wrong;
        }
      } else {
        skipped += 1;
      }
      score += delta;

      const sName = q.sectionName || q.subject || 'General';
      if (!secStats[sName]) {
        secStats[sName] = { name: sName, total: 0, attempted: 0, correct: 0, wrong: 0, score: 0, maxScore: 0 };
      }
      secStats[sName].total += 1;
      secStats[sName].maxScore += m.correct;
      if (outcome !== 'unattempted') secStats[sName].attempted += 1;
      if (outcome === 'correct') secStats[sName].correct += 1;
      if (outcome === 'wrong') secStats[sName].wrong += 1;
      secStats[sName].score += delta;

      return {
        index: i,
        question: q,
        chosen,
        status,
        outcome,
        delta,
        timeSpentSec: cbt.qTimeSpent[i] || 0
      };
    });

    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    const timeTakenSec = Math.max(1, cbt.totalSec - cbt.remainingSec);

    const result = {
      id: `att-${Date.now()}`,
      testConfig: {
        id: cbt.testConfig.id,
        examId: cbt.testConfig.examId,
        badgeLabel: cbt.testConfig.badgeLabel,
        title: cbt.testConfig.title,
        durationMinutes: cbt.testConfig.durationMinutes,
        marking: m,
        questions: cbt.testConfig.questions
      },
      autoSubmitted,
      score: Number(score.toFixed(2)),
      maxScore,
      total: cbt.questions.length,
      attempted,
      correct,
      wrong,
      skipped,
      accuracy,
      timeTakenSec,
      dateIso: new Date().toISOString(),
      sections: Object.values(secStats),
      items
    };

    state.lastResult = result;
    state.resultTab = 'perf';
    state.resultSolFilter = 'all';

    saveAttempt({
      id: result.id,
      examId: cbt.testConfig.examId,
      badgeLabel: cbt.testConfig.badgeLabel,
      title: cbt.testConfig.title,
      score: result.score,
      maxScore: result.maxScore,
      accuracy: result.accuracy,
      correct: result.correct,
      wrong: result.wrong,
      skipped: result.skipped,
      timeTakenSec: result.timeTakenSec,
      dateIso: result.dateIso,
      answers: cbt.answers.slice(),
      statuses: cbt.statuses.slice(),
      qTimeSpent: cbt.qTimeSpent.slice(),
      testQuestions: cbt.questions,
      marking: m,
      durationMinutes: cbt.testConfig.durationMinutes
    });

    state.cbt = null;
    setScreen('result');
    renderResultView();
  }

  function renderResultView() {
    const res = state.lastResult;
    if (!res) return;

    if (dom.resExamBadge) dom.resExamBadge.textContent = res.testConfig.badgeLabel || 'ODISHA';
    if (dom.resTestTitle) dom.resTestTitle.textContent = res.testConfig.title;

    setActiveState(dom.resTabPerf, state.resultTab === 'perf');
    setActiveState(dom.resTabSol, state.resultTab === 'sol');

    setVisible(dom.resPerfPanel, state.resultTab === 'perf');
    setVisible(dom.resSolPanel, state.resultTab === 'sol');

    const pct = res.maxScore > 0 ? Math.max(0, Math.round((res.score / res.maxScore) * 100)) : 0;
    const estPercentile = (res.attempted === 0 || res.score <= 0)
      ? '0.0'
      : Math.min(99.9, Math.max(12.0, Number((22 + pct * 0.72 + res.accuracy * 0.06).toFixed(1)))).toFixed(1);

    if (dom.resScoreCards) {
      dom.resScoreCards.innerHTML = `
        <div class="tb-ana-tile tone-cyan">
          <span>Your Score</span>
          <strong>${res.score} / ${res.maxScore}</strong>
          <small>${pct}% Score &bull; ~${estPercentile}%ile Est.</small>
        </div>
        <div class="tb-ana-tile tone-green">
          <span>Accuracy</span>
          <strong>${res.accuracy}%</strong>
          <small>${res.correct} Correct &bull; ${res.wrong} Wrong</small>
        </div>
        <div class="tb-ana-tile tone-amber">
          <span>Attempted</span>
          <strong>${res.attempted} / ${res.total}</strong>
          <small>${res.skipped} Unattempted Questions</small>
        </div>
        <div class="tb-ana-tile tone-purple">
          <span>Time Spent</span>
          <strong>${formatHms(res.timeTakenSec)}</strong>
          <small>${res.autoSubmitted ? 'Auto-submitted on timer end' : 'Submitted by candidate'}</small>
        </div>
      `;
    }

    if (dom.resSectionTbody) {
      dom.resSectionTbody.innerHTML = res.sections.map((s) => {
        const sAcc = s.attempted ? Math.round((s.correct / s.attempted) * 100) : 0;
        const barColor = sAcc >= 75 ? '#16b364' : sAcc >= 45 ? '#0bc2ea' : '#e11d48';
        return `
          <tr>
            <td><strong>${escapeHtml(s.name)}</strong></td>
            <td><strong>${Number(s.score.toFixed(2))}</strong> / ${Number(s.maxScore.toFixed(2))}</td>
            <td>${s.attempted} / ${s.total}</td>
            <td class="text-green">${s.correct}</td>
            <td class="text-red">${s.wrong}</td>
            <td>
              <div class="tb-acc-bar-wrap">
                <div class="tb-acc-track">
                  <div class="tb-acc-fill" style="width:${sAcc}%;background:${barColor}"></div>
                </div>
                <span>${sAcc}%</span>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    if (dom.resSolFilters) {
      dom.resSolFilters.querySelectorAll('[data-solfilter]').forEach((btn) => {
        setActiveState(btn, btn.dataset.solfilter === state.resultSolFilter);
      });
    }

    if (dom.resSolutionsList) {
      const f = state.resultSolFilter;
      const items = res.items.filter((it) => {
        if (f === 'correct') return it.outcome === 'correct';
        if (f === 'wrong') return it.outcome === 'wrong';
        if (f === 'skipped' || f === 'unanswered') return it.outcome === 'unattempted';
        if (f === 'marked') return it.status === 'marked' || it.status === 'marked_answered';
        return true;
      });

      const letters = ['A', 'B', 'C', 'D'];
      if (!items.length) {
        dom.resSolutionsList.innerHTML = `<div class="tb-qa-card"><p class="tb-qa-stem">No questions match this filter.</p></div>`;
      } else {
        dom.resSolutionsList.innerHTML = items.map((it) => {
          const q = it.question;
          const badgeCls = it.outcome === 'correct' ? 'tb-pill-green' : it.outcome === 'wrong' ? 'tb-pill-red' : 'tb-pill-gray';
          const statusLabel = it.outcome === 'correct'
            ? `Correct (+${it.delta})`
            : it.outcome === 'wrong'
              ? `Wrong (${it.delta})`
              : 'Skipped (0)';

          return `
            <article class="tb-qa-card">
              <div class="tb-qa-head">
                <span class="tb-qa-title">Q.${it.index + 1}</span>
                <div class="tb-qa-badges">
                  <span class="${badgeCls}">${escapeHtml(statusLabel)}</span>
                  <span class="tb-pill-cyan">${escapeHtml(q.subject)}</span>
                  <span class="tb-pill-gray">Time: ${formatMmSs(it.timeSpentSec)}</span>
                </div>
              </div>
              <p class="tb-qa-stem">${escapeHtml(q.question)}</p>
              <div class="tb-qa-options">
                ${(q.options || []).map((opt, oi) => {
                  let cls = 'tb-opt-btn';
                  if (oi === q.answerIndex) cls += ' is-correct';
                  else if (it.chosen === oi) cls += ' is-wrong';
                  return `<div class="${cls}"><strong>(${letters[oi]})</strong> ${escapeHtml(opt)}${it.chosen === oi ? ' <em>(Your Answer)</em>' : ''}</div>`;
                }).join('')}
              </div>
              <div class="tb-qa-solution">
                <div class="tb-qa-sol-banner">Answer (Detailed Solution Below)</div>
                <div class="tb-qa-sol-ans"><strong>Correct Option (${letters[q.answerIndex]}):</strong> ${escapeHtml(q.options[q.answerIndex])}</div>
                <p class="tb-qa-sol-key">${escapeHtml(q.explanation)}</p>
                ${q.sourceUrl ? `<a class="tb-qa-sol-link" href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer">Official PYQ Source &#8599;</a>` : ''}
              </div>
            </article>
          `;
        }).join('');
      }
    }
  }

  function openHistoryModal() {
    if (!state.attempts.length) {
      openModal(
        'Saved Test Attempts',
        `<p>No completed tests yet. Start any Odisha Mock test to see your detailed scorecard and post-submit question analytics here.</p>`,
        `<button type="button" class="tb-btn-cyan-sm" id="histStartBtn">Browse Exams</button>`
      );
      const b = $('histStartBtn');
      if (b) b.addEventListener('click', () => { closeModal(); openExamWorkspace(state.currentExamId, { tab: 'series' }); });
      return;
    }

    const rows = state.attempts.map((a, idx) => `
      <div class="tb-hist-row">
        <div>
          <strong>${escapeHtml(a.title)}</strong>
          <div class="tb-hist-meta">${escapeHtml(a.badgeLabel)} &bull; Score: <strong>${a.score}/${a.maxScore}</strong> &bull; Accuracy: ${a.accuracy}% &bull; ${new Date(a.dateIso).toLocaleDateString()}</div>
        </div>
        <button type="button" class="tb-btn-outline-sm" data-openhist="${idx}">Analysis</button>
      </div>
    `).join('');

    openModal(
      `Your Attempt History (${state.attempts.length})`,
      `<div class="tb-hist-list">${rows}</div>`,
      `<button type="button" class="tb-btn-outline-sm" id="clearHistBtn">Clear History</button>`
    );

    if (dom.modalBody) {
      dom.modalBody.querySelectorAll('[data-openhist]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const att = state.attempts[Number(btn.dataset.openhist)];
          if (!att) return;
          closeModal();
          reconstructResultFromAttempt(att);
        });
      });
    }

    const clr = $('clearHistBtn');
    if (clr) {
      clr.addEventListener('click', () => {
        state.attempts = [];
        try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
        updateAttemptBadge();
        closeModal();
      });
    }
  }

  function reconstructResultFromAttempt(att) {
    const m = att.marking || { correct: 1, wrong: 0.25, unanswered: 0, label: '+1.00 / -0.25' };
    const secStats = {};
    const items = (att.testQuestions || []).map((q, i) => {
      const chosen = att.answers ? att.answers[i] : null;
      const status = att.statuses ? att.statuses[i] : 'not_visited';
      let outcome = 'unattempted';
      let delta = 0;
      if (chosen !== null && chosen !== undefined) {
        if (chosen === q.answerIndex) { outcome = 'correct'; delta = m.correct; }
        else { outcome = 'wrong'; delta = -m.wrong; }
      }
      const sName = q.sectionName || q.subject || 'General';
      if (!secStats[sName]) secStats[sName] = { name: sName, total: 0, attempted: 0, correct: 0, wrong: 0, score: 0, maxScore: 0 };
      secStats[sName].total += 1;
      secStats[sName].maxScore += m.correct;
      if (outcome !== 'unattempted') secStats[sName].attempted += 1;
      if (outcome === 'correct') secStats[sName].correct += 1;
      if (outcome === 'wrong') secStats[sName].wrong += 1;
      secStats[sName].score += delta;
      return { index: i, question: q, chosen, status, outcome, delta, timeSpentSec: att.qTimeSpent ? att.qTimeSpent[i] || 0 : 0 };
    });

    state.lastResult = {
      id: att.id,
      testConfig: {
        id: att.id,
        examId: att.examId,
        badgeLabel: att.badgeLabel,
        title: att.title,
        durationMinutes: att.durationMinutes || 30,
        marking: m,
        questions: att.testQuestions || []
      },
      autoSubmitted: false,
      score: att.score,
      maxScore: att.maxScore,
      total: items.length,
      attempted: att.correct + att.wrong,
      correct: att.correct,
      wrong: att.wrong,
      skipped: att.skipped,
      accuracy: att.accuracy,
      timeTakenSec: att.timeTakenSec,
      dateIso: att.dateIso,
      sections: Object.values(secStats),
      items
    };
    state.resultTab = 'perf';
    state.resultSolFilter = 'all';
    setScreen('result');
    renderResultView();
  }

  function cacheDom() {
    const ids = [
      'mainHeader', 'mainFooter', 'mobileMenuBtn', 'brandHomeBtn', 'navHomeBtn',
      'globalSearchInput', 'historyBtn', 'attemptCountBadge', 'mobileDrawer', 'mobHomeBtn',
      'homeView', 'examWorkspaceView', 'cbtView', 'resultView',
      'heroGetStartedBtn', 'heroDirectOdishaBtn', 'heroAllSolvedBtn', 'exploreSeriesBottomBtn',
      'popularExamsSection', 'popularCategoryTabs', 'popularExamGrid',
      'wsBackHomeBtn', 'wsExamBreadcrumb', 'wsQuickExamSwitch', 'wsExamEmblem',
      'wsCommissionName', 'wsExamTitle', 'wsExamSub', 'wsCadreTags', 'wsQCount',
      'wsMarking', 'wsTimer', 'markingOverride', 'wsStartFullBtn',
      'tabTestSeries', 'mockCountTab', 'tabPyqExplorer', 'pyqCountTab',
      'seriesPanel', 'wsTypeFilterBar', 'mockTestGrid', 'explorerPanel', 'explorerSubjectPills',
      'explorerCountLabel', 'revealAllSolBtn', 'pyqExplorerList',
      'cbtExitBtn', 'cbtExamBadge', 'cbtTestTitle', 'cbtTimerBox', 'cbtTimerDisplay',
      'cbtFontDecBtn', 'cbtFontIncBtn', 'cbtProgressFill', 'cbtPauseOverlay', 'cbtResumeBtn',
      'cbtPauseBtn', 'mobilePaletteBtn', 'cbtSectionsBar', 'cbtQNumber', 'cbtQTotal',
      'cbtPerQTimer', 'cbtQMarks', 'cbtQSubject', 'cbtQPost', 'cbtQuestionArea',
      'cbtQuestionText', 'cbtOptionsContainer', 'markReviewBtn', 'clearResponseBtn',
      'prevQuestionBtn', 'saveNextBtn', 'cbtSidebar', 'paletteTrackLabel', 'closePaletteBtn',
      'cntAnswered', 'cntMarked', 'cntNotVisited', 'cntMarkedAnswered', 'cntNotAnswered',
      'paletteSectionName', 'cbtPaletteGrid', 'viewPaperBtn', 'instructionsBtn', 'submitTestBtn',
      'resExamBadge', 'resTestTitle', 'resTabPerf', 'resTabSol', 'resRetakeBtn', 'resBackHubBtn',
      'resPerfPanel', 'resSolPanel', 'resScoreCards', 'resSectionTbody', 'resSolFilters', 'resSolutionsList',
      'modalBackdrop', 'modalTitle', 'modalBody', 'modalFoot', 'modalCloseBtn'
    ];
    ids.forEach((id) => {
      dom[id] = $(id);
    });
  }

  function bindEvents() {
    if (dom.mobileMenuBtn) dom.mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer());
    if (dom.brandHomeBtn) dom.brandHomeBtn.addEventListener('click', () => setScreen('home'));
    if (dom.navHomeBtn) dom.navHomeBtn.addEventListener('click', () => setScreen('home'));
    if (dom.mobHomeBtn) dom.mobHomeBtn.addEventListener('click', () => setScreen('home'));

    document.querySelectorAll('[data-jumpexam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openExamWorkspace(btn.dataset.jumpexam, { tab: 'series' });
      });
    });

    if (dom.popularCategoryTabs) {
      dom.popularCategoryTabs.querySelectorAll('[data-popcat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.popularCat = btn.dataset.popcat;
          renderPopularExams();
        });
      });
    }

    if (dom.heroGetStartedBtn) {
      dom.heroGetStartedBtn.addEventListener('click', () => {
        if (dom.popularExamsSection) {
          dom.popularExamsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          openExamWorkspace('opsc', { tab: 'series' });
        }
      });
    }

    if (dom.heroDirectOdishaBtn) {
      dom.heroDirectOdishaBtn.addEventListener('click', () => {
        openExamWorkspace('opsc', { tab: 'series' });
      });
    }

    if (dom.heroAllSolvedBtn) {
      dom.heroAllSolvedBtn.addEventListener('click', openHistoryModal);
    }

    if (dom.exploreSeriesBottomBtn) {
      dom.exploreSeriesBottomBtn.addEventListener('click', () => {
        openExamWorkspace(state.currentExamId || 'opsc', { tab: 'series' });
      });
    }

    if (dom.globalSearchInput) {
      let searchTimer = null;
      const runSearch = () => {
        const val = dom.globalSearchInput.value.trim();
        if (state.screen === 'home') {
          state.homeSearch = val;
          renderPopularExams();
        } else if (state.screen === 'workspace') {
          state.testSearch = val;
          state.wsTab = 'series';
          renderWorkspace();
        }
      };

      dom.globalSearchInput.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(runSearch, 200);
      });
      dom.globalSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(searchTimer);
          runSearch();
        }
      });
    }

    if (dom.historyBtn) dom.historyBtn.addEventListener('click', openHistoryModal);
    if (dom.wsBackHomeBtn) dom.wsBackHomeBtn.addEventListener('click', () => setScreen('home'));

    if (dom.markingOverride) {
      dom.markingOverride.addEventListener('change', () => {
        renderWorkspace();
      });
    }

    if (dom.tabTestSeries) {
      dom.tabTestSeries.addEventListener('click', () => {
        state.wsTab = 'series';
        renderWorkspace();
      });
    }
    if (dom.tabPyqExplorer) {
      dom.tabPyqExplorer.addEventListener('click', () => {
        state.wsTab = 'explorer';
        renderWorkspace();
      });
    }

    // CBT bindings
    if (dom.cbtExitBtn) {
      dom.cbtExitBtn.addEventListener('click', () => {
        openModal(
          'Exit Live Test?',
          `<p>Leaving now will end your current CBT attempt without saving a scorecard. You can resume or exit back to the Test Series feed.</p>`,
          `
            <button type="button" class="tb-btn-outline-sm" id="stayInCbtBtn">Keep Solving</button>
            <button type="button" class="tb-btn-cyan-sm" id="confirmExitCbtBtn">Exit Test</button>
          `
        );
        const stay = $('stayInCbtBtn');
        if (stay) stay.addEventListener('click', closeModal);
        const ex = $('confirmExitCbtBtn');
        if (ex) {
          ex.addEventListener('click', () => {
            closeModal();
            state.cbt = null;
            openExamWorkspace(state.currentExamId, { tab: 'series' });
          });
        }
      });
    }

    if (dom.cbtPauseBtn) {
      dom.cbtPauseBtn.addEventListener('click', () => {
        if (!state.cbt) return;
        setCbtPaused(!state.cbt.paused);
      });
    }
    if (dom.cbtResumeBtn) {
      dom.cbtResumeBtn.addEventListener('click', () => setCbtPaused(false));
    }

    if (dom.cbtFontDecBtn) {
      dom.cbtFontDecBtn.addEventListener('click', () => {
        state.fontScale = Math.max(85, (state.fontScale || 100) - 10);
        applyCbtFontScale();
      });
    }
    if (dom.cbtFontIncBtn) {
      dom.cbtFontIncBtn.addEventListener('click', () => {
        state.fontScale = Math.min(130, (state.fontScale || 100) + 10);
        applyCbtFontScale();
      });
    }

    if (dom.saveNextBtn) dom.saveNextBtn.addEventListener('click', cbtSaveAndNext);
    if (dom.markReviewBtn) dom.markReviewBtn.addEventListener('click', cbtMarkReviewNext);
    if (dom.clearResponseBtn) dom.clearResponseBtn.addEventListener('click', cbtClearResponse);
    if (dom.prevQuestionBtn) dom.prevQuestionBtn.addEventListener('click', cbtPrevQuestion);

    if (dom.mobilePaletteBtn) dom.mobilePaletteBtn.addEventListener('click', openMobilePalette);
    if (dom.closePaletteBtn) dom.closePaletteBtn.addEventListener('click', closeMobilePalette);

    if (dom.viewPaperBtn) dom.viewPaperBtn.addEventListener('click', openQuestionPaperModal);
    if (dom.instructionsBtn) dom.instructionsBtn.addEventListener('click', openInstructionsModal);
    if (dom.submitTestBtn) dom.submitTestBtn.addEventListener('click', promptSubmitModal);

    // Result bindings
    if (dom.resTabPerf) {
      dom.resTabPerf.addEventListener('click', () => {
        state.resultTab = 'perf';
        renderResultView();
      });
    }
    if (dom.resTabSol) {
      dom.resTabSol.addEventListener('click', () => {
        state.resultTab = 'sol';
        renderResultView();
      });
    }
    if (dom.resSolFilters) {
      dom.resSolFilters.querySelectorAll('[data-solfilter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.resultSolFilter = btn.dataset.solfilter;
          renderResultView();
        });
      });
    }
    if (dom.resRetakeBtn) {
      dom.resRetakeBtn.addEventListener('click', () => {
        if (state.lastResult && state.lastResult.testConfig) {
          startCbt(state.lastResult.testConfig);
        }
      });
    }
    if (dom.resBackHubBtn) {
      dom.resBackHubBtn.addEventListener('click', () => {
        const eid = state.lastResult?.testConfig?.examId || state.currentExamId || 'opsc';
        openExamWorkspace(eid, { tab: 'series' });
      });
    }

    // Modal close
    if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener('click', closeModal);
    if (dom.modalBackdrop) {
      dom.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === dom.modalBackdrop) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeMobilePalette();
        return;
      }

      if (state.screen !== 'cbt' || !state.cbt || state.cbt.paused) return;
      const modalOpen = dom.modalBackdrop && !dom.modalBackdrop.classList.contains('hidden');
      if (modalOpen) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' && e.target.type !== 'radio') return;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key >= '1' && e.key <= '4') {
        const optIdx = Number(e.key) - 1;
        const idx = state.cbt.currentIdx;
        const opts = state.cbt.questions[idx]?.options || [];
        if (optIdx < opts.length && dom.cbtOptionsContainer) {
          e.preventDefault();
          state.cbt.answers[idx] = optIdx;
          const radios = dom.cbtOptionsContainer.querySelectorAll('input[name="cbtOpt"]');
          if (radios[optIdx]) radios[optIdx].checked = true;
          dom.cbtOptionsContainer.querySelectorAll('.tb-cbt-choice').forEach((lbl, i) => {
            const on = i === optIdx;
            lbl.classList.toggle('is-selected', on);
            lbl.classList.toggle('selected', on);
          });
          updateCbtProgressBar();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        cbtSaveAndNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        cbtPrevQuestion();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        cbtMarkReviewNext();
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        cbtClearResponse();
      }
    });
  }

  async function init() {
    cacheDom();
    loadAttempts();
    bindEvents();

    const isStaticHost = /github\.io$|vercel\.app$|netlify\.app$|pages\.dev$/i.test(window.location.hostname);

    async function fetchJsonWithFallback(apiUrl, staticUrl) {
      const primary = isStaticHost ? staticUrl : apiUrl;
      let resp = await fetch(primary);
      const ct = (resp.headers.get('content-type') || '').toLowerCase();
      if ((!resp.ok || !ct.includes('json')) && primary !== staticUrl) {
        resp = await fetch(staticUrl);
      }
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return resp.json();
    }

    try {
      const [bankRes, dropsRes] = await Promise.allSettled([
        fetchJsonWithFallback('/api/exams', './data/pyq-bank.json'),
        fetchJsonWithFallback('/api/daily-drops', './data/daily-drops.json')
      ]);

      if (bankRes.status === 'fulfilled' && bankRes.value) {
        state.exams = Array.isArray(bankRes.value.exams) ? bankRes.value.exams : [];
      } else {
        throw (bankRes.reason || new Error('Failed to load exams'));
      }

      if (dropsRes.status === 'fulfilled' && dropsRes.value && Array.isArray(dropsRes.value.drops)) {
        state.dailyDrops = dropsRes.value;
      } else {
        state.dailyDrops = { drops: [] };
      }

      // Dynamically reflect expanded 20 Full Mocks + Daily Drops across home cards
      if (Array.isArray(POPULAR_TILES)) {
        POPULAR_TILES.forEach((tile) => {
          if (typeof tile.sub === 'string') {
            tile.sub = tile.sub
              .replace(/\b6\s+Full\s+Mocks?\b/gi, '20 Full Mocks + Daily')
              .replace(/\b30\+\s+Tests\b/gi, '45+ Tests');
          }
          if (typeof tile.badge === 'string') {
            tile.badge = tile.badge.replace(/\b6\s+Full\b/gi, '20 Full');
          }
        });
      }
    } catch (err) {
      console.error('Failed to load exams API:', err);
      state.exams = [];
      state.dailyDrops = { drops: [] };
    }

    renderPopularExams();
    setScreen('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
