#!/usr/bin/env node
/**
 * Daily Mock Drop & Question Bank Updater for Odisha Mock Studio.
 * - Resolves current date in IST (Asia/Kolkata) or via --date=YYYY-MM-DD.
 * - Appends unique daily MCQs (zero stem duplication) into data/pyq-bank.json.
 * - Publishes daily Full Mock, Daily Marathon, and Daily Focus Sectional drops in data/daily-drops.json.
 * - Updates sitemap.xml lastmod + daily changefreq and mirrors public/ & data/ into docs/ for GitHub Pages.
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const DOCS_DIR = path.join(ROOT_DIR, "docs");
const DOCS_DATA_DIR = path.join(DOCS_DIR, "data");

const BANK_PATH = path.join(DATA_DIR, "pyq-bank.json");
const DROPS_PATH = path.join(DATA_DIR, "daily-drops.json");
const SITEMAP_PUBLIC = path.join(PUBLIC_DIR, "sitemap.xml");
const SITEMAP_DOCS = path.join(DOCS_DIR, "sitemap.xml");

function getIstDateString(customDate) {
  if (customDate && /^\d{4}-\d{2}-\d{2}$/.test(customDate)) return customDate;
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  return fmt.format(now);
}

function formatDisplayDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(dt);
}

function normalizeStem(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\s\u00A0]+/g, " ")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .trim();
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Curated reserve bank across all 5 exam tracks for daily injections
// Subject labels intentionally align with existing exam question subject taxonomies
const DAILY_CURATED_RESERVE = {
  opsc: [
    ["OPSC OCS Daily Drop", "Odisha GK", "Which river originates near the Sihawa hills of Chhattisgarh and forms Odisha's largest river basin?", ["Brahmani", "Baitarani", "Mahanadi", "Rushikulya"], 2, "The Mahanadi originates near Sihawa in Dhamtari district (Chhattisgarh) and drains ~42% of Odisha."],
    ["OPSC OCS Daily Drop", "Polity", "Which Constitutional Amendment Act reduced the minimum voting age in India from 21 years to 18 years?", ["42nd Amendment (1976)", "44th Amendment (1978)", "61st Amendment (1988)", "73rd Amendment (1992)"], 2, "The 61st Constitutional Amendment Act (effective March 1989) amended Article 326 to lower voting age to 18."],
    ["OPSC OCS Daily Drop", "History", "Under whose leadership did the Prajamandal movement in Talcher demand responsible government in 1938-39?", ["Pabitra Mohan Pradhan", "Gopabandhu Das", "Madhusudan Das", "Surendra Sai"], 0, "Pabitra Mohan Pradhan led the Talcher Prajamandal agitation alongside Nabakrushna Choudhury and Malati Devi."],
    ["OPSC OCS Daily Drop", "Economy", "Which agency compiles and releases the Consumer Price Index for Industrial Workers (CPI-IW) in India?", ["Reserve Bank of India", "Labour Bureau (Ministry of Labour)", "NITI Aayog", "NSO (MoSPI)"], 1, "CPI-IW is compiled and released monthly by the Labour Bureau under the Ministry of Labour & Employment."],
    ["OPSC OCS Daily Drop", "Environment & Ecology", "Gahirmatha Marine Sanctuary in Kendrapara district is globally famous as the largest mass nesting rookery of:", ["Gharial", "Olive Ridley Sea Turtle", "Irrawaddy Dolphin", "Fishing Cat"], 1, "Over 500,000 Olive Ridley turtles visit Gahirmatha beach annually for mass nesting (arribada)."],
    ["OPSC OCS Daily Drop", "Geography", "Where do the Eastern Ghats and Western Ghats geographically converge in southern India?", ["Vindhya Hills", "Nilgiri Hills", "Satpura Range", "Maikal Hills"], 1, "The Nilgiri Hills form the tri-junction mountain knot uniting the Eastern and Western Ghats."],
    ["OPSC OCS Daily Drop", "Science & Tech", "Which Indian space mission successfully entered Martian orbit on its maiden attempt in September 2014?", ["Chandrayaan-1", "Mangalyaan (MOM)", "Aditya-L1", "Astrosat"], 1, "ISRO's Mars Orbiter Mission (Mangalyaan) entered Mars orbit on September 24, 2014."],
    ["OPSC OCS Daily Drop", "Odisha GK", "Gotipua dance, considered a classical precursor to Odissi, is traditionally performed by:", ["Young boys dressed in feminine attire", "Temple devadasis only", "Santhali harvest choirs", "Masked royal soldiers"], 0, "Gotipua ('single boy') is an ancient acrobatic devotional tradition preserved in Raghurajpur and Puri akhadas."],
    ["OPSC OCS Daily Drop", "Polity", "Under Article 80(3), how many members can the President nominate to the Rajya Sabha for literature, science, art and social service?", ["2", "10", "12", "14"], 2, "The President nominates 12 distinguished members to the Council of States (Rajya Sabha)."],
    ["OPSC OCS Daily Drop", "History", "The Ilbert Bill controversy of 1883–84 erupted during the tenure of which British Viceroy of India?", ["Lord Lytton", "Lord Ripon", "Lord Curzon", "Lord Dufferin"], 1, "Lord Ripon supported the Ilbert Bill seeking to allow Indian judges to try European British subjects."]
  ],
  aso: [
    ["OPSC ASO Daily Drop", "General Awareness", "Similipal Tiger Reserve and UNESCO Biosphere Reserve is located in which district of Odisha?", ["Keonjhar", "Mayurbhanj", "Kandhamal", "Sundargarh"], 1, "Similipal National Park & Tiger Reserve spans the Mayurbhanj plateau."],
    ["OPSC ASO Daily Drop", "English", "Select the correct passive voice form: 'The committee reviewed the proposal.'", ["The proposal was reviewed by the committee.", "The proposal is reviewed by the committee.", "The proposal had reviewed by the committee.", "The proposal has been review by the committee."], 0, "Simple past active ('reviewed') transforms to 'was reviewed' in passive voice."],
    ["OPSC ASO Daily Drop", "Odia Grammar", "'କଳହଂସ' ପଦଟି କେଉଁ ସମାସ ଅନ୍ତର୍ଗତ ଅଟେ?", ["ଦ୍ୱିଗୁ", "କର୍ମଧାରୟ", "ବହୁବ୍ରୀହି", "ଅବ୍ୟୟୀଭାବ"], 1, "ଉପମାନ ଓ ଉପମେୟ ସମ୍ବନ୍ଧ ଥିବାରୁ ଏହା କର୍ମଧାରୟ ସମାସ ଅଟେ।"],
    ["OPSC ASO Daily Drop", "Reasoning", "In a certain code, ODISHA is coded as PEJTIB. How is CUTTACK written in that code?", ["DVUUBDL", "DVUUBCL", "DUVVBDL", "EVUUBDL"], 0, "Each letter shifts +1 forward: C->D, U->V, T->U, T->U, A->B, C->D, K->L (DVUUBDL)."],
    ["OPSC ASO Daily Drop", "Mathematics", "A train 180 metres long crosses a standing pole in 9 seconds. What is its speed in km/h?", ["64 km/h", "72 km/h", "60 km/h", "80 km/h"], 1, "Speed = 180 / 9 = 20 m/s = 20 × 18/5 = 72 km/h."],
    ["OPSC ASO Daily Drop", "General Awareness", "Who authored the classic social-realist Odia novel 'Chha Mana Atha Guntha'?", ["Gopinath Mohanty", "Fakir Mohan Senapati", "Kalindi Charan Panigrahi", "Surendra Mohanty"], 1, "Vyasakabi Fakir Mohan Senapati wrote Chha Mana Atha Guntha (serialised 1897–1899)."],
    ["OPSC ASO Daily Drop", "English", "Choose the exact meaning of the idiom 'to burn the midnight oil':", ["To waste fuel unnecessarily", "To work or study late into the night", "To destroy old records", "To get angry quickly"], 1, "'Burn the midnight oil' means studying or working diligently late at night."],
    ["OPSC ASO Daily Drop", "Odia Grammar", "'ଶ୍ରାବଣ' ଶବ୍ଦର ସଠିକ୍ ସନ୍ଧି ବିଚ୍ଛେଦ କ’ଣ?", ["ଶ୍ର + ଅନ", "ଶ୍ରୌ + ଅନ", "ଶ୍ରୀ + ଅନ", "ଶ୍ରବ + ଅନ"], 1, "ଅୟାଦି ସ୍ୱର ସନ୍ଧି ଅନୁସାରେ 'ଶ୍ରୌ + ଅନ = ଶ୍ରାବଣ' (ଔ + ଅ = ଆବ୍)।"],
    ["OPSC ASO Daily Drop", "Mathematics", "If two numbers are in the ratio 4 : 5 and their HCF is 7, what is their LCM?", ["140", "120", "105", "175"], 0, "Numbers are 28 and 35; LCM = 4 × 5 × 7 = 140."],
    ["OPSC ASO Daily Drop", "Reasoning", "Pick the odd number pair out: (4, 64), (5, 125), (6, 216), (7, 349).", ["(4, 64)", "(5, 125)", "(6, 216)", "(7, 349)"], 3, "First three follow n : n^3; 7^3 is 343, whereas the pair lists 349."]
  ],
  ossc_cgl: [
    ["OSSC CGL Daily Drop", "Computer Awareness", "Which OSI model layer handles logical IP addressing and packet routing across internetworks?", ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"], 1, "The Network Layer (Layer 3) manages IPv4/IPv6 addressing and routing."],
    ["OSSC CGL Daily Drop", "Arithmetic", "Selling an item for ₹1,140 causes a 5% loss. At what price should it be sold to earn a 5% profit?", ["₹1,250", "₹1,260", "₹1,240", "₹1,280"], 1, "CP = 1140 / 0.95 = ₹1,200; desired SP = 1200 × 1.05 = ₹1,260."],
    ["OSSC CGL Daily Drop", "Reasoning", "Pointing to a girl's photo, Ravi says, 'She is the daughter of the only son of my paternal grandfather.' How is the girl related to Ravi?", ["Mother", "Aunt", "Sister", "Niece"], 2, "The only son of Ravi's paternal grandfather is Ravi's father; his daughter is Ravi's sister."],
    ["OSSC CGL Daily Drop", "Current Affairs", "Birsa Munda International Hockey Stadium, co-host of the FIH Men's Hockey World Cup, is situated in:", ["Cuttack", "Rourkela", "Bhubaneswar", "Sambalpur"], 1, "Birsa Munda International Hockey Stadium (one of India's largest seated hockey venues) is in Rourkela."],
    ["OSSC CGL Daily Drop", "Data Interpretation", "In a budget pie chart, Education receives 25% share. What central angle corresponds to Education?", ["60°", "75°", "90°", "108°"], 2, "25% of 360° = 0.25 × 360° = 90°."],
    ["OSSC CGL Daily Drop", "Computer Awareness", "Which MS Excel shortcut inserts the current static system date inside the selected cell?", ["Ctrl + ; (Semicolon)", "Ctrl + Shift + D", "Alt + Date", "F9"], 0, "Ctrl + ; inserts the current date; Ctrl + Shift + ; inserts current time."],
    ["OSSC CGL Daily Drop", "Arithmetic", "In how many years will ₹5,000 grow to ₹6,050 at 10% per annum compounded annually?", ["1.5 years", "2 years", "2.5 years", "3 years"], 1, "6050 / 5000 = 1.21 = (1.10)^2, so time = 2 years."],
    ["OSSC CGL Daily Drop", "General Awareness", "Which multipurpose river project in Odisha features the world's longest earthen dam structure?", ["Rengali Dam", "Hirakud Dam", "Upper Indravati Dam", "Mandira Dam"], 1, "Hirakud Dam across the Mahanadi near Sambalpur spans ~25.8 km including side dykes."],
    ["OSSC CGL Daily Drop", "Computer Awareness", "In computer systems, what does the acronym BIOS expand to?", ["Basic Input Output System", "Binary Internal Operating Setup", "Built-In Operating Software", "Boot Integrated Output Service"], 0, "BIOS stands for Basic Input Output System stored on motherboard firmware."],
    ["OSSC CGL Daily Drop", "Reasoning", "Complete the number series: 7, 15, 31, 63, 127, ?", ["245", "255", "251", "263"], 1, "Each step doubles the previous term and adds 1 (127 × 2 + 1 = 255)."]
  ],
  ossc_other: [
    ["OSSC WEO / Junior Asst Daily", "Odisha GK", "Paradeep Port, one of India's major eastern deep-draft seaports, lies in which coastal Odisha district?", ["Bhadrak", "Kendrapara", "Jagatsinghpur", "Ganjam"], 2, "Paradeep Port is situated in Jagatsinghpur district at the Mahanadi mouth."],
    ["OSSC Combined Technical Daily", "Mathematics", "Pipe A fills a cistern in 15 hours and Pipe B fills it in 20 hours. Working together, how long do they take?", ["8 4/7 hours", "9 1/7 hours", "7 1/2 hours", "10 hours"], 0, "Combined rate = 1/15 + 1/20 = 7/60 per hour; total time = 60/7 = 8 4/7 hours."],
    ["OSSC Junior Assistant Daily", "Computer Awareness", "Which application/network protocol dynamically assigns IPv4 addresses to hosts joining a LAN?", ["DNS", "DHCP", "SMTP", "FTP"], 1, "DHCP (Dynamic Host Configuration Protocol) leases IP addresses automatically to clients."],
    ["OSSC Combined Daily Drop", "English", "Identify the correctly spelt English word:", ["Accommodate", "Acomodate", "Accomodate", "Acommodate"], 0, "Accommodate uses double 'c' and double 'm' (a-c-c-o-m-m-o-d-a-t-e)."],
    ["OSSC Junior Steno Daily", "General Awareness", "Who served as Odisha's first Chief Minister/Premier leading into the post-independence era (1946–1950)?", ["Harekrushna Mahatab", "Biju Patnaik", "Nabakrushna Choudhury", "Rajendra Narayan Singh Deo"], 0, "Dr. Harekrushna Mahatab was elected Premier/CM in April 1946 until May 1950."],
    ["OSSC Traffic SI Daily", "Reasoning", "A walker moves 12 m North, turns right, and walks 5 m East. Find the straight-line distance from start.", ["17 m", "13 m", "15 m", "14 m"], 1, "Right triangle hypotenuse = sqrt(12^2 + 5^2) = sqrt(169) = 13 m."],
    ["OSSC WEO Daily Drop", "Mathematics", "Given A : B = 2 : 3 and B : C = 4 : 5, what is the combined ratio A : B : C?", ["8 : 12 : 15", "6 : 12 : 15", "8 : 10 : 15", "4 : 6 : 10"], 0, "Scaling B to 12 gives A:B = 8:12 and B:C = 12:15 => 8:12:15."],
    ["OSSC Amin / Clerk Daily", "Odia Grammar", "'ନୀଳୋତ୍ପଳ' ପଦଟିର ସଠିକ୍ ବିଗ୍ରହ ବାକ୍ୟ କ’ଣ?", ["ନୀଳ ଅଟେ ଯେ ଉତ୍ପଳ", "ନୀଳର ଉତ୍ପଳ", "ନୀଳ ଓ ଉତ୍ପଳ", "ନୀଳ ଠାରୁ ଉତ୍ପଳ"], 0, "'ନୀଳ ଅଟେ ଯେ ଉତ୍ପଳ = ନୀଳୋତ୍ପଳ' (କର୍ମଧାରୟ ସମାସ)।"]
  ],
  osssc: [
    ["OSSSC CRE (RI/ARI/Amin/SFS) Daily", "Odisha GK", "Chilika Lake, Asia's largest brackish-water lagoon, spans across Puri, Khordha and which third Odisha district?", ["Cuttack", "Ganjam", "Balasore", "Nayagarh"], 1, "Chilika Lake spreads across Puri, Khordha and Ganjam districts."],
    ["OSSSC PEO / JA Daily Drop", "Odia Grammar", "'ପରୋପକାର' ଶବ୍ଦର ସନ୍ଧି ବିଚ୍ଛେଦ କ’ଣ ହେବ?", ["ପର + ଉପକାର", "ପରଃ + ଉପକାର", "ପରୋ + ଉପକାର", "ପରା + ଉପକାର"], 0, "ଗୁଣ ସ୍ୱର ସନ୍ଧି ଅନୁସାରେ 'ପର + ଉପକାର = ପରୋପକାର' (ଅ + ଉ = ଓ)।"],
    ["OSSSC Forest Guard Daily", "Mathematics", "Calculate the simple interest earned on ₹4,800 for 2.5 years at 8% per annum.", ["₹920", "₹960", "₹880", "₹1,040"], 1, "SI = (4800 × 8 × 2.5) / 100 = ₹960."],
    ["OSSSC Livestock / FG Daily", "English", "Choose the right preposition: 'He has been residing in Berhampur ___ 2018.'", ["for", "since", "from", "by"], 1, "A definite starting point of time ('2018') in present perfect continuous uses 'since'."],
    ["OSSSC PEO / RI Daily Drop", "Computer Awareness", "Which keyboard shortcut reverses/undoes the immediately preceding edit in MS Word and Windows?", ["Ctrl + Y", "Ctrl + U", "Ctrl + Z", "Ctrl + R"], 2, "Ctrl + Z performs Undo, while Ctrl + Y performs Redo."],
    ["OSSSC Amin / ARI Daily Drop", "Odisha GK", "Which traditional three-day June festival in Odisha celebrates womanhood and Bhudevi (Mother Earth) ahead of monsoon sowing?", ["Dhanu Yatra", "Raja Parba", "Nuakhai", "Bali Yatra"], 1, "Raja Parba celebrates Mother Earth (Vasumati) across coastal & central Odisha every mid-June."],
    ["OSSSC SFS / FG Daily Drop", "Mathematics", "A square field has a total perimeter of 64 metres. What is its surface area in square metres?", ["196 sq m", "225 sq m", "256 sq m", "324 sq m"], 2, "Side = 64 / 4 = 16 m; Area = 16 × 16 = 256 sq m."],
    ["OSSSC CRE Daily Drop", "Odia Grammar", "'ମୟୂର' ଶବ୍ଦର ପ୍ରତିଶବ୍ଦ ନିମ୍ନଲିଖିତ ମଧ୍ୟରୁ କେଉଁଟି ଅଟେ?", ["କୋକିଳ", "ଶିଖୀ / କଳାପୀ", "କପୋତ", "ହଂସ"], 1, "'ଶିଖୀ', 'ବର୍ହୀ', 'କଳାପୀ', 'ନୀଳକଣ୍ଠ' ମୟୂରର ପ୍ରତିଶବ୍ଦ।"]
  ]
};

// Endless algorithmic Quant / Reasoning fallback if reserve is exhausted
function buildAlgorithmicQuestion(examId, dateStr, seqIdx) {
  const seed = hashSeed(`${examId}:${dateStr}:algo:${seqIdx}`);
  const dayReadable = formatDisplayDate(dateStr);
  const mode = seqIdx % 3;

  if (mode === 0) {
    const cp = 400 + ((seed % 18) * 50);
    const pct = [10, 12, 15, 20, 25][seed % 5];
    const sp = Math.round(cp * (1 + pct / 100));
    const opts = [sp, sp + 25, sp - 20, sp + 50].map((v) => `₹${v}`);
    const rotated = opts.map((_, i) => opts[(i + (seed % 4)) % 4]);
    return {
      examTag: `${dayReadable} Daily Drop`,
      subject: examId === "opsc" ? "Economy" : "Mathematics",
      question: `[Daily Drop ${dayReadable}] A merchant purchases stock for ₹${cp} and sells it at a ${pct}% profit margin. Find the selling price.`,
      options: rotated,
      answerIndex: rotated.indexOf(`₹${sp}`),
      explanation: `Selling Price = ₹${cp} × (1 + ${pct}/100) = ₹${sp}.`,
      sourceUrl: "https://beheradilip31-ux.github.io/odisha-mock-studio/"
    };
  }
  if (mode === 1) {
    const base = 120 + ((seed % 25) * 10);
    const inc = 10 + ((seed % 4) * 5);
    const res = Math.round((base * inc) / 100);
    const opts = [res, res + 6, res - 4, res + 12].map(String);
    const rot = opts.map((_, i) => opts[(i + (seed % 4)) % 4]);
    return {
      examTag: `${dayReadable} Daily Drill`,
      subject: examId === "opsc" ? "Geography" : "Reasoning",
      question: `[Daily Drill ${dayReadable}] If a candidate scores ${inc}% of maximum ${base} marks in a rapid drill, how many marks is that?`,
      options: rot,
      answerIndex: rot.indexOf(String(res)),
      explanation: `${inc}% of ${base} = (${inc} / 100) × ${base} = ${res}.`,
      sourceUrl: "https://beheradilip31-ux.github.io/odisha-mock-studio/"
    };
  }
  const a = 15 + (seed % 14);
  const b = 20 + ((seed >> 4) % 15);
  const c = 25 + ((seed >> 8) % 15);
  const avg = Math.round(((a + b + c) / 3) * 10) / 10;
  const sum = a + b + c;
  const opts = [sum, sum + 5, sum - 3, sum + 9].map(String);
  const rot = opts.map((_, i) => opts[(i + (seed % 4)) % 4]);
  return {
    examTag: `${dayReadable} Daily Numeracy`,
    subject: examId === "opsc" ? "Polity" : "Arithmetic",
    question: `[Daily Numeracy ${dayReadable}] Determine the combined score across three daily mock sections scoring ${a}, ${b}, and ${c}.`,
    options: rot,
    answerIndex: rot.indexOf(String(sum)),
    explanation: `Combined total = ${a} + ${b} + ${c} = ${sum} (mean ≈ ${avg}).`,
    sourceUrl: "https://beheradilip31-ux.github.io/odisha-mock-studio/"
  };
}

function getAllNormalizedStems(bank) {
  const seen = new Set();
  for (const exam of bank.exams || []) {
    for (const q of exam.questions || []) {
      seen.add(normalizeStem(q.question));
    }
  }
  return seen;
}

function buildDailySectionalSubject(exam, dayIndex) {
  const counts = new Map();
  for (const q of exam.questions || []) {
    const s = q.subject || "General Studies";
    counts.set(s, (counts.get(s) || 0) + 1);
  }
  // Pick subjects that have substantial question coverage so sectionals have rich items
  const richSubjects = [...counts.entries()]
    .filter(([, cnt]) => cnt >= 15)
    .map(([sub]) => sub);
  const pool = richSubjects.length ? richSubjects : [...counts.keys()];
  if (!pool.length) return "General Studies";
  return pool[dayIndex % pool.length];
}

function createDailyDropRecord(bank, isoDate) {
  const dateTag = `-daily-${isoDate.replace(/-/g, "")}-`;
  // If re-running for the same date with --force, strip that date's previous injected Qs first
  for (const exam of bank.exams) {
    exam.questions = exam.questions.filter((q) => !String(q.id || "").includes(dateTag));
  }

  const seenStems = getAllNormalizedStems(bank);
  const displayDate = formatDisplayDate(isoDate);
  const [y, m, d] = isoDate.split("-").map(Number);
  const epochDays = Math.floor(Date.UTC(y, m - 1, d) / 86400000);

  const newlyInjectedIdsByExam = {};
  const addedQuestions = [];

  for (const exam of bank.exams) {
    const reserve = DAILY_CURATED_RESERVE[exam.id] || [];
    const examAddedIds = [];
    let picked = 0;

    for (const tuple of reserve) {
      if (picked >= 2) break;
      const [examTagBase, subject, question, options, answerIndex, explanation] = tuple;
      const norm = normalizeStem(question);
      if (seenStems.has(norm)) continue;

      const nextNum = exam.questions.length + 1;
      const id = `${exam.id}-daily-${isoDate.replace(/-/g, "")}-${nextNum}`;
      const qObj = {
        id,
        examTag: `${examTagBase} (${displayDate})`,
        subject,
        question,
        options,
        answerIndex,
        explanation,
        sourceUrl: "https://beheradilip31-ux.github.io/odisha-mock-studio/"
      };
      exam.questions.push(qObj);
      seenStems.add(norm);
      examAddedIds.push(id);
      addedQuestions.push({ examId: exam.id, id, subject });
      picked += 1;
    }

    let fallbackSeq = 0;
    while (picked < 2 && fallbackSeq < 10) {
      const alg = buildAlgorithmicQuestion(exam.id, isoDate, fallbackSeq);
      fallbackSeq += 1;
      const norm = normalizeStem(alg.question);
      if (seenStems.has(norm)) continue;
      const nextNum = exam.questions.length + 1;
      const id = `${exam.id}-daily-${isoDate.replace(/-/g, "")}-${nextNum}`;
      const qObj = { id, ...alg };
      exam.questions.push(qObj);
      seenStems.add(norm);
      examAddedIds.push(id);
      addedQuestions.push({ examId: exam.id, id, subject: alg.subject });
      picked += 1;
    }

    newlyInjectedIdsByExam[exam.id] = examAddedIds;
  }

  const tracks = {};
  for (let i = 0; i < bank.exams.length; i += 1) {
    const exam = bank.exams[i];
    const focusSubject = buildDailySectionalSubject(exam, epochDays + i);
    const shortName = exam.shortLabel || exam.title || exam.id.toUpperCase();
    const fullCount = exam.officialFullCount || (exam.id === "ossc_cgl" ? 150 : 100);
    const fullMinutes = exam.durationMinutes || (exam.id === "aso" ? 90 : exam.id === "ossc_cgl" ? 150 : 120);

    tracks[exam.id] = {
      focusSubject,
      newQuestionIds: newlyInjectedIdsByExam[exam.id] || [],
      tests: [
        {
          idSuffix: `daily-full-${isoDate}`,
          title: `${shortName}: Daily Live Full Mock (${displayDate})`,
          subType: "Daily Full Mock",
          totalCount: fullCount,
          minutes: fullMinutes,
          marks: exam.id === "opsc" ? 200 : fullCount
        },
        {
          idSuffix: `daily-marathon-${isoDate}`,
          title: `${shortName}: Daily Speed Marathon (${displayDate})`,
          subType: "Daily Speed Marathon",
          totalCount: 50,
          minutes: 45,
          marks: 50
        },
        {
          idSuffix: `daily-sectional-${isoDate}`,
          title: `${shortName}: Daily Sectional — ${focusSubject} (${displayDate})`,
          subType: "Daily Focus Sectional",
          focusSubject,
          totalCount: 25,
          minutes: 25,
          marks: 25
        }
      ]
    };
  }

  return {
    date: isoDate,
    displayDate,
    publishedAtUtc: new Date().toISOString(),
    addedQuestionCount: addedQuestions.length,
    tracks
  };
}

function updateSitemapFile(filePath, isoDate) {
  if (!fs.existsSync(filePath)) return;
  let xml = fs.readFileSync(filePath, "utf8");
  xml = xml.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${isoDate}</lastmod>`);
  xml = xml.replace(/<changefreq>[^<]*<\/changefreq>/, "<changefreq>daily</changefreq>");
  fs.writeFileSync(filePath, xml, "utf8");
}

function copyIfExists(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function validateIntegrity(bank, dropsDoc) {
  if (!bank || !Array.isArray(bank.exams) || bank.exams.length !== 5) {
    throw new Error("Bank integrity failed: expected 5 exam tracks.");
  }
  const ids = new Set();
  const stems = new Set();
  let total = 0;

  for (const exam of bank.exams) {
    for (const q of exam.questions) {
      total += 1;
      if (!q.id || ids.has(q.id)) {
        throw new Error(`Duplicate or missing question ID: ${q.id}`);
      }
      ids.add(q.id);
      const norm = normalizeStem(q.question);
      if (!norm || stems.has(norm)) {
        throw new Error(`Duplicate or empty stem found: ${q.id}`);
      }
      stems.add(norm);
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Invalid options array on ${q.id}`);
      }
      if (typeof q.answerIndex !== "number" || q.answerIndex < 0 || q.answerIndex > 3) {
        throw new Error(`Invalid answerIndex on ${q.id}`);
      }
    }
  }

  if (!dropsDoc || !Array.isArray(dropsDoc.drops) || !dropsDoc.latestDate) {
    throw new Error("Daily drops document integrity failed.");
  }

  return total;
}

function main() {
  const args = process.argv.slice(2);
  const dateArg = args.find((a) => a.startsWith("--date="));
  const customDate = dateArg ? dateArg.split("=")[1] : null;
  const force = args.includes("--force");

  const isoDate = getIstDateString(customDate);
  const bank = JSON.parse(fs.readFileSync(BANK_PATH, "utf8"));

  let dropsDoc = {
    timezone: "Asia/Kolkata",
    schedule: "Daily 06:00 AM IST",
    latestDate: isoDate,
    drops: []
  };

  if (fs.existsSync(DROPS_PATH)) {
    try {
      dropsDoc = JSON.parse(fs.readFileSync(DROPS_PATH, "utf8"));
      if (!Array.isArray(dropsDoc.drops)) dropsDoc.drops = [];
    } catch {
      dropsDoc.drops = [];
    }
  }

  const existingIdx = dropsDoc.drops.findIndex((d) => d.date === isoDate);
  let dropRecord;

  if (existingIdx !== -1 && !force) {
    dropRecord = dropsDoc.drops[existingIdx];
    const totalCheck = validateIntegrity(bank, dropsDoc);
    console.log(`DAILY_DROP_EXISTS: ${isoDate} (${dropRecord.addedQuestionCount} Qs already published, bank=${totalCheck}). Syncing outputs...`);
  } else {
    dropRecord = createDailyDropRecord(bank, isoDate);
    if (existingIdx !== -1) {
      dropsDoc.drops[existingIdx] = dropRecord;
    } else {
      dropsDoc.drops.unshift(dropRecord);
    }
    dropsDoc.drops.sort((a, b) => b.date.localeCompare(a.date));
    dropsDoc.drops = dropsDoc.drops.slice(0, 60);
    dropsDoc.latestDate = dropsDoc.drops[0].date;

    const totalQuestions = validateIntegrity(bank, dropsDoc);
    if (!bank.meta) bank.meta = {};
    bank.meta.totalQuestions = totalQuestions;
    bank.meta.lastUpdated = isoDate;
    bank.totalQuestions = totalQuestions;
    bank.updatedAt = isoDate;
    bank.lastUpdated = isoDate;

    fs.writeFileSync(BANK_PATH, JSON.stringify(bank, null, 2), "utf8");
    fs.writeFileSync(DROPS_PATH, JSON.stringify(dropsDoc, null, 2), "utf8");
  }

  updateSitemapFile(SITEMAP_PUBLIC, isoDate);
  copyIfExists(SITEMAP_PUBLIC, SITEMAP_DOCS);
  copyIfExists(BANK_PATH, path.join(DOCS_DATA_DIR, "pyq-bank.json"));
  copyIfExists(DROPS_PATH, path.join(DOCS_DATA_DIR, "daily-drops.json"));
  copyIfExists(path.join(PUBLIC_DIR, "index.html"), path.join(DOCS_DIR, "index.html"));
  copyIfExists(path.join(PUBLIC_DIR, "app.js"), path.join(DOCS_DIR, "app.js"));
  copyIfExists(path.join(PUBLIC_DIR, "styles.css"), path.join(DOCS_DIR, "styles.css"));
  copyIfExists(path.join(PUBLIC_DIR, "robots.txt"), path.join(DOCS_DIR, "robots.txt"));

  const finalTotal = validateIntegrity(bank, dropsDoc);
  const summary = bank.exams.map((e) => `${e.id}:${e.questions.length}`).join(", ");
  console.log(`DAILY_DROP_READY ${isoDate}: total=${finalTotal} (${summary}) | drops=${dropsDoc.drops.length}`);
}

main();
