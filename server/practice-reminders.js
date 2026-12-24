// ---------------------------------------------------------------------
// Lamdaa — automatic WhatsApp practice reminders after 3 days inactive.
// Pure logic (no I/O): eligibility, dedupe/cooldown, message building.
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
export const PRACTICE_REMINDER_DAYTIME_START = 10;
export const PRACTICE_REMINDER_DAYTIME_END = 19;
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
  return p.slice(0, 3) + '****' + p.slice(-2);
}

const CONTENT = {
  A1: { words: [{ en: 'brave', he: 'אמיץ', translit: 'breiv', example: 'You are brave when you speak English!' }], facts: ['English is spoken by over 1.5 billion people worldwide.'] },
  A2: { words: [{ en: 'challenge', he: 'אתגר', translit: 'chal-inj', example: 'Learning English is a fun challenge.' }], facts: ['The shortest complete sentence in English is "I am."'] },
  B1: { words: [{ en: 'persevere', he: 'להתמד', translit: 'per-suh-veer', example: 'Persevere and you will succeed.' }], facts: ['English spelling was standardised only in the 18th century.'] },
  B2: { words: [{ en: 'fluent', he: 'fluent', translit: 'floo-ent', example: 'You are becoming more fluent every day.' }], facts: ['English has no official academy to govern it.'] },
};

function levelKey(level) {
  const l = String(level || 'A1').toUpperCase();
  return CONTENT[l] ? l : 'A1';
}

export function buildPracticeChallenge(student, opts = {}) {
  const level = levelKey(student?.level);
  const bank = {
    A1: { q: 'Pick the right word: "Good ___" (morning greeting)', options: ['morning', 'table', 'run'], correct: 1, explain: '"Good morning" is how we greet in the morning.' },
    A2: { q: 'Pick the right past form: "Yesterday I ___ to the park."', options: ['go', 'went', 'going'], correct: 2, explain: '"Went" is the past form of "go".' },
    B1: { q: 'Choose the best word: "Although it was hard, I ___ to practice."', options: ['continued', 'continue', 'continuing'], correct: 1, explain: '"Continued" fits after "Although it was hard".' },
    B2: { q: 'Choose the best word: "Every mistake is an ___ to learn."', options: ['opportunity', 'opposite', 'operation'], correct: 1, explain: '"Opportunity" means a good chance to do something.' },
  };
  const b = bank[level] || bank.A1;
  return { level, question: b.q, options: b.options, correct: b.correct, explain: b.explain };
}

export function buildPracticeChallengeFeedback(reply, challenge, opts = {}) {
  const res = checkPracticeChallengeReply(reply, challenge);
  const link = opts.link || 'https://lamdaa.org/#/chat';
  if (!res.answered) {
    return { answered: false, text: 'Thanks for replying! To answer the mini challenge, reply with 1, 2, or 3.\nPractice now: ' + link };
  }
  const correctText = res.correctText || '';
  const explain = res.explain || '';
  if (res.ok) {
    return { answered: true, ok: true, text: 'Great job! ✅ ' + (explain || 'Correct.') + '\nKeep the streak going: ' + link };
  }
  return { answered: true, ok: false, text: 'Nice try! The correct answer is ' + res.correct + ') ' + correctText + '. ' + (explain || '') + '\nKeep practicing: ' + link };
}

export function checkPracticeChallengeReply(replyText, challenge) {
  const t = String(replyText || '').trim();
  const m = t.match(/[1-3]/);
  if (!m) return { answered: false };
  const num = Number(m[0]);
  const correct = Number(challenge?.correct || 1);
  const ok = num === correct;
  const correctText = (challenge?.options || [])[correct - 1] || '';
  return { answered: true, ok, num, correct, correctText, explain: challenge?.explain || '' };
}

export function buildPracticeReminderMessage(student, nextLesson, opts = {}) {
  const name = (student?.displayName || student?.username || 'there').toString().slice(0, 40);
  const level = levelKey(student?.level);
  const pool = CONTENT[level] || CONTENT.A1;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const w = pick(pool.words);
  const fact = pick(pool.facts);
  const hook = nextLesson ? 'Your next lesson is ' + nextLesson + '. ' : '';
  const link = opts.link || 'https://lamdaa.org/#/chat';
  const ch = opts.challenge || buildPracticeChallenge(student);
  const optionsText = ch.options.map((o, i) => (i + 1) + ') ' + o).join('\n');
  return [
    'Hi ' + name + '! I miss you in Lamdaa.',
    'It has been a few days since your last practice. ' + hook + 'A small challenge is waiting for you.',
    '',
    'Mini challenge (' + level + '): ' + ch.question,
    optionsText,
    'Reply with 1, 2, or 3.',
    '',
    'New word: ' + w.en + ' - ' + w.he + ' (' + w.translit + '). Example: "' + w.example + '"',
    '',
    'Did you know? ' + fact,
    '',
    'Practice now: ' + link,
    '',
    'Reply STOP to opt out.',
  ].join('\n');
}

export function computeEligibility({ student, phone, lastActive, state, now, opts }) {
  const st = state || { students: {}, optOuts: [] };
  const students = st.students || {};
  const s = students[student?.key] || {};
  const phoneNorm = normalizePhone(phone);
  const optOuts = (st.optOuts || []).map(normalizePhone).filter(Boolean);
  if (s.optOut || optOuts.includes(phoneNorm)) return { eligible: false, reason: 'opted-out' };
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
    const ch = buildPracticeChallenge(student);
    const msg = buildPracticeReminderMessage(student, it.nextLesson, { ...opts, challenge: ch });
    due.push({
      key: student.key,
      username: student.username,
      displayName: student.displayName || student.username,
      level: student.level || '',
      phone: normalizePhone(it.phone),
      message: msg,
      challenge: ch,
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
