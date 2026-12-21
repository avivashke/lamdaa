// ---------------------------------------------------------------------
// Lamdaa — automatic WhatsApp practice reminders after 3 days inactive.
// Pure logic (no I/O): eligibility, dedupe/cooldown, message building.
// Storage + sending happen in server/app.js.
// ---------------------------------------------------------------------

function normalizePhone(raw) {
  let digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('9720') && digits.length >= 12 && digits.length <= 13) digits = '972' + digits.slice(4);
  if (digits.startsWith('0')) digits = '972' + digits.slice(1);
  if (digits.length === 9 && digits.startsWith('5')) digits = '972' + digits;
  return digits.length >= 10 ? digits : '';
}

export const PRACTICE_INACTIVITY_DAYS = 3;
export const PRACTICE_REMINDER_COOLDOWN_DAYS = 7;
export const PRACTICE_REMINDER_DAYTIME_START = 10; // Israel hour (inclusive)
export const PRACTICE_REMINDER_DAYTIME_END = 19;   // Israel hour (exclusive)
export const PRACTICE_REMINDER_MAX_RETRIES = 2;
export const PRACTICE_REMINDER_STATE_KEY = 'practice-reminders';

const STOP_KEYWORDS = [
  'stop', 'unsubscribe', 'opt out', 'optout', 'remove me', 'no more',
  'הסר', 'להסר', 'להפסיק', 'הפסק', 'אל תשלחו', 'לא רוצה', 'הסרה', 'ביטול', 'stop.'
];

export function isStopKeyword(text) {
  const t = String(text || '').toLowerCase().trim();
  if (!t) return false;
  return STOP_KEYWORDS.some((k) => t === k || t.includes(k));
}

function israelHour(ms) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms));
  const h = parts.find((p) => p.type === 'hour')?.value;
  return Number(h) || 0;
}

export function isDaytimeIsrael(ms) {
  const h = israelHour(ms);
  return h >= PRACTICE_REMINDER_DAYTIME_START && h < PRACTICE_REMINDER_DAYTIME_END;
}

export function maskPhone(phone) {
  const p = normalizePhone(phone);
  if (!p) return '';
  if (p.length <= 4) return '****';
  return `${p.slice(0, 3)}****${p.slice(-2)}`;
}

// Content pools by CEFR level.
const CONTENT = {
  A1: {
    questions: [
      'How do you say "good morning" in English?',
      'What is your favourite colour in English?',
      'Can you name three animals in English?',
    ],
    exercises: [
      'Write one sentence about your day using "I like".',
      'Say out loud: "My name is ___ and I am from ___."',
      'Translate to English: "אני אוהב/ת ללמוד אנגלית".',
    ],
    words: [
      { en: 'brave', he: 'אמיץ', translit: 'breiv', example: 'You are brave when you speak English!' },
      { en: 'curious', he: 'סקרן', translit: 'kyoor-yus', example: 'A curious student asks many questions.' },
      { en: 'practice', he: 'תרגול', translit: 'prak-tis', example: 'Practice a little every day.' },
    ],
    facts: [
      'English is spoken by over 1.5 billion people worldwide.',
      'The word "hello" became popular because of the telephone.',
      'English has words from more than 100 different languages.',
    ],
  },
  A2: {
    questions: [
      'What did you do yesterday? Answer in one English sentence.',
      'Name two hobbies you enjoy, in English.',
      'How would you order food in English at a restaurant?',
    ],
    exercises: [
      'Write 2-3 sentences about your weekend using past tense.',
      'Describe your room in English using 5 adjectives.',
      'Translate: "אתמול הלכתי לפארק עם חבר".',
    ],
    words: [
      { en: 'challenge', he: 'אתגר', translit: 'chal-inj', example: 'Learning English is a fun challenge.' },
      { en: 'improve', he: 'לשפר', translit: 'im-proov', example: 'You improve with every practice.' },
      { en: 'confident', he: 'בטוח בעצמו', translit: 'kon-fi-dent', example: 'Be confident when you speak.' },
    ],
    facts: [
      'The shortest complete sentence in English is "I am."',
      'English is the official language of the sky (aviation).',
      'There are about 170,000 words currently in use in English.',
    ],
  },
  B1: {
    questions: [
      'What is one thing you would like to improve in your English this week?',
      'Describe your favourite movie in 2-3 English sentences.',
      'What advice would you give to a friend who is nervous about speaking English?',
    ],
    exercises: [
      'Write a short paragraph (4-5 sentences) about a place you visited.',
      'Use "although" in a sentence about something difficult.',
      'Translate: "למרות הקושי, המשכתי לתרגל כל יום".',
    ],
    words: [
      { en: 'persevere', he: 'להתמד', translit: 'per-suh-veer', example: 'Persevere and you will succeed.' },
      { en: 'opportunity', he: 'הזדמנות', translit: 'op-er-too-ni-tee', example: 'Every conversation is an opportunity.' },
      { en: 'remarkable', he: '�remarkable', translit: 'ri-mar-ku-bul', example: 'Your progress is remarkable.' },
    ],
    facts: [
      'English spelling was standardised only in the 18th century.',
      'The most common letter in English is "e".',
      'Shakespeare invented over 1,700 words still used today.',
    ],
  },
  B2: {
    questions: [
      'What is a topic you could talk about for 2 minutes in English?',
      'How does learning English help you in real life?',
      'What is one English idiom you know and what does it mean?',
    ],
    exercises: [
      'Write 5 sentences comparing two things you know well.',
      'Explain a simple idea as if teaching a younger student.',
      'Translate and improve: "אני לומד אנגלית כי זה עוזר לי בעתיד".',
    ],
    words: [
      { en: 'fluent', he: 'fluent', translit: 'floo-ent', example: 'You are becoming more fluent every day.' },
      { en: 'nuance', he: 'ניואנס', translit: 'noo-ahns', example: 'Notice the nuance in native speech.' },
      { en: 'resilient', he: 'устойчивый', translit: 'ri-zil-yent', example: 'Be resilient when you make mistakes.' },
    ],
    facts: [
      'English has no official academy to govern it.',
      'The word "set" has the most meanings in English (over 400).',
      'English is a Germanic language with heavy French and Latin influence.',
    ],
  },
};

export function buildPracticeReminderMessage(student, nextLesson, opts = {}) {
  const name = (student?.displayName || student?.username || 'there').toString().slice(0, 40);
  const level = String(student?.level || 'A1').toUpperCase();
  const pool = CONTENT[level] || CONTENT.A1;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const q = pick(pool.questions);
  const ex = pick(pool.exercises);
  const w = pick(pool.words);
  const fact = pick(pool.facts);
  const hook = nextLesson ? `Your next lesson is ${nextLesson}. ` : '';
  const link = opts.link || 'https://lamdaa.org/';
  return [
    `Hi ${name}! 👋`,
    `It's been a few days since your last English practice. ${hook}Come back and keep your progress going!`,
    '',
    `Quick question: ${q}`,
    '',
    `Mini exercise: ${ex}`,
    '',
    `New word: ${w.en} — ${w.he} (${w.translit}). Example: "${w.example}"`,
    '',
    `Did you know? ${fact}`,
    '',
    `Practise now: ${link}`,
    '',
    'Reply STOP to opt out.',
  ].join('\n');
}

export function computeEligibility({ student, phone, lastActive, state, now, opts = {} }) {
  const s = (state?.students && state.students[student.key]) || {};
  const phoneNorm = normalizePhone(phone);
  if (s.optOut) return { eligible: false, reason: 'opted-out' };
  if (Array.isArray(state?.optOuts) && state.optOuts.includes(phoneNorm)) return { eligible: false, reason: 'opted-out' };
  if (!phoneNorm) return { eligible: false, reason: 'no-valid-phone' };
  if (!student?.activated && !lastActive) return { eligible: false, reason: 'not-activated' };

  const nowMs = Number(now) || Date.now();
  const lastMs = lastActive ? Date.parse(lastActive) : 0;
  const inactivityMs = PRACTICE_INACTIVITY_DAYS * 24 * 60 * 60 * 1000;
  if (lastMs && (nowMs - lastMs) < inactivityMs) return { eligible: false, reason: 'recently-practiced' };

  if (s.lastSentAt) {
    const sentMs = Date.parse(s.lastSentAt);
    if (sentMs && (nowMs - sentMs) < PRACTICE_REMINDER_COOLDOWN_DAYS * 24 * 60 * 60 * 1000) {
      return { eligible: false, reason: 'cooldown' };
    }
  }

  const episodeKey = lastActive || 'never';
  if (s.lastEpisode === episodeKey && s.lastResult === 'sent') {
    return { eligible: false, reason: 'already-reminded-this-episode' };
  }

  if (!opts.force && !isDaytimeIsrael(nowMs)) {
    return { eligible: false, reason: 'outside-daytime-hours' };
  }

  return { eligible: true, reason: 'eligible' };
}

export function collectDuePracticeReminders({ items, state, now, opts = {} }) {
  const due = [];
  const skipped = [];
  const st = state || { students: {}, optOuts: [] };
  for (const it of items || []) {
    const student = it.student;
    const res = computeEligibility({ student, phone: it.phone, lastActive: it.lastActive, state: st, now, opts });
    if (!res.eligible) {
      skipped.push({ key: student.key, username: student.username, reason: res.reason, phone: maskPhone(it.phone) });
      continue;
    }
    const msg = buildPracticeReminderMessage(student, it.nextLesson, opts);
    due.push({
      key: student.key,
      username: student.username,
      displayName: student.displayName || student.username,
      level: student.level || '',
      phone: normalizePhone(it.phone),
      message: msg,
      lastActive: it.lastActive || null,
    });
  }
  return { due, skipped };
}

export function applySent(state, key, lastActive, result = 'sent') {
  const st = state || { students: {}, optOuts: [] };
  const students = { ...(st.students || {}) };
  const prev = students[key] || {};
  students[key] = {
    ...prev,
    lastSentAt: new Date().toISOString(),
    lastEpisode: lastActive || 'never',
    lastResult: result,
    attempts: (prev.attempts || 0) + 1,
  };
  return { ...st, students };
}

export function applyOptOut(state, phone) {
  const st = state || { students: {}, optOuts: [] };
  const phoneNorm = normalizePhone(phone);
  const optOuts = Array.from(new Set([...(st.optOuts || []), phoneNorm])).filter(Boolean);
  // also mark any student whose phone matches
  const students = { ...(st.students || {}) };
  for (const k of Object.keys(students)) {
    // we don't have phone->key map here; caller can mark by key separately
  }
  return { ...st, optOuts };
}

export function markStudentOptOut(state, key) {
  const st = state || { students: {}, optOuts: [] };
  const students = { ...(st.students || {}) };
  students[key] = { ...(students[key] || {}), optOut: true, optOutAt: new Date().toISOString() };
  return { ...st, students };
}

export { STOP_KEYWORDS };
export { normalizePhone };
