// ---------------------------------------------------------------------------
// Lamdaa — weekly lesson booking for parents & students.
// Pure logic (no I/O): slots, fixed priority slots & family priority windows,
// multiple lessons per student, atomic-style booking operations on a plain
// JSON state object. The Express layer persists the state in storage with
// compare-and-set, so two people can never take one slot.
// ---------------------------------------------------------------------------
import crypto from 'crypto';

export const LESSON_BOOKING_KEY = 'lesson-booking';
export const DEFAULT_PUBLIC_BASE = 'https://lamdaa.org';

export const DAY_NAMES_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];

// Approved by Aviv: Sun–Thu 16:30–19:00, Friday 09:00–15:30. Standard lesson: 60 minutes.
export const DEFAULT_HOURS = Object.freeze({
  '0': { start: '16:30', end: '19:00' },
  '1': { start: '16:30', end: '19:00' },
  '2': { start: '16:30', end: '19:00' },
  '3': { start: '16:30', end: '19:00' },
  '4': { start: '16:30', end: '19:00' },
  '5': { start: '09:00', end: '15:30' },
  '6': null,
});

// Approved fixed weekly slots for one student (60-minute lesson).
export const DEFAULT_HOLDS = Object.freeze([
  { id: 'hold-MILA-3-1630', studentKey: 'MILA', weekday: 3, start: '16:30', end: '17:30' },
  { id: 'hold-MIA_SHIRAN-4-1630', studentKey: 'MIA_SHIRAN', weekday: 4, start: '16:30', end: '17:30' },
]);

// Approved family priority windows (reserved for the family's students first).
//   נורית (הדר ומעיין): שני 17:00–19:00 — שני שיעורים
//   חופית (בארי, שקד וגפן): שישי 10:00–13:00
export const DEFAULT_PRIORITY_BLOCKS = Object.freeze([
  { id: 'block-norit-monday', label: 'נורית', studentKeys: ['HADAR', 'MAAYAN'], weekday: 1, start: '17:00', end: '19:00' },
  { id: 'block-chofit-friday', label: 'חופית', studentKeys: ['BARRY', 'GEFEN', 'SHAKED'], weekday: 5, start: '10:00', end: '13:00' },
]);

export function createEmptyState() {
  return {
    updated: null,
    rev: 0,
    status: 'draft', // draft | open
    config: {
      lessonMinutes: 60, // approved: 60 minutes
      slotStepMinutes: 30, // candidate starts every 30 minutes inside the daily window
      priorityWindowHours: null, // default recommended 48h; current week configured to 48h (Aviv decision 2026-12-21); new weeks still require explicit setting
      changeCutoffHours: 24, // proposed rule: change/cancel until 24h before lesson
      dailyReportHour: 8, // daily “who has not confirmed yet” report, from this hour (Israel time)
      hours: { ...DEFAULT_HOURS },
      dates: [],
      openedAt: null,
      priorityUntil: null,
      weekLabel: '',
    },
    holds: JSON.parse(JSON.stringify(DEFAULT_HOLDS)),
    priorityBlocks: JSON.parse(JSON.stringify(DEFAULT_PRIORITY_BLOCKS)),
    bookings: {},
    invites: {},
    responses: [],
    decisions: [],
    notifications: [],
    calendarEvents: {},
    dailyReports: [],
    reminderBatches: [],
    log: [],
    archive: [],
  };
}

/* ----------------------------- time helpers ------------------------------ */

const IL_TZ = 'Asia/Jerusalem';
const ilFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: IL_TZ,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

export function ilParts(ms) {
  const p = {};
  for (const part of ilFormatter.formatToParts(new Date(ms))) p[part.type] = part.value;
  return { year: +p.year, month: +p.month, day: +p.day, hour: +p.hour, minute: +p.minute };
}

export function israelDateStr(ms) {
  const p = ilParts(ms);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}

export function israelMinutes(ms) {
  const p = ilParts(ms);
  return p.hour * 60 + p.minute;
}

/** Convert an Israel local date+time to UTC epoch ms (handles DST). */
export function ilLocalToUtcMs(dateStr, timeStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const [hh, mm] = String(timeStr).split(':').map(Number);
  let guess = Date.UTC(y, m - 1, d, hh, mm);
  for (let i = 0; i < 3; i += 1) {
    const p = ilParts(guess);
    const localAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
    const diff = localAsUtc - guess;
    if (!diff) break;
    guess -= diff;
  }
  return guess;
}

export function israelTimeLabel(ms) {
  const p = ilParts(ms);
  return `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
}

export function israelDateLabel(ms) {
  const p = ilParts(ms);
  return `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')}`;
}

export function weekdayOfDate(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDaysStr(dateStr, days) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

export function isValidDateStr(s) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !Number.isNaN(Date.parse(`${s}T12:00:00Z`));
}

export function isHHMM(s) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
}

export function toMin(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + m;
}

export function fromMin(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function normalizePhone(raw) {
  let digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('9720') && digits.length >= 12 && digits.length <= 13) digits = `972${digits.slice(4)}`;
  if (digits.startsWith('0')) digits = `972${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith('5')) digits = `972${digits}`;
  return digits.length >= 10 ? digits : '';
}

export function israelDayLabel(dateStr) {
  return `יום ${DAY_NAMES_HE[weekdayOfDate(dateStr)]}`;
}

export function shortDateLabel(dateStr) {
  const [, m, d] = String(dateStr).split('-');
  return `${d}/${m}`;
}

function formatDeadline(ms) {
  return `${israelDayLabel(israelDateStr(ms))}, ${israelDateLabel(ms)} בשעה ${israelTimeLabel(ms)}`;
}

/* ------------------------------- config ---------------------------------- */

export function validateHours(hours) {
  const out = {};
  for (let wd = 0; wd <= 6; wd += 1) {
    const entry = hours?.[String(wd)] ?? hours?.[wd];
    if (!entry) { out[String(wd)] = null; continue; }
    const start = String(entry.start || '');
    const end = String(entry.end || '');
    if (!isHHMM(start) || !isHHMM(end)) return { error: `שעות לא תקינות ביום ${DAY_NAMES_HE[wd]}` };
    if (toMin(start) >= toMin(end)) return { error: `שעת הסיום חייבת להיות אחרי ההתחלה ביום ${DAY_NAMES_HE[wd]}` };
    if (wd === 5 && toMin(end) > 15 * 60 + 30) return { error: 'ביום שישי חלון הזמנים מסתיים ב-15:30' };
    out[String(wd)] = { start, end };
  }
  return { hours: out };
}

export function validateConfigPatch(patch, currentConfig = {}) {
  const cfg = { ...currentConfig };
  if (patch.lessonMinutes !== undefined) {
    const v = Number(patch.lessonMinutes);
    if (!Number.isFinite(v) || v < 15 || v > 240) return { error: 'אורך שיעור חייב להיות בין 15 ל-240 דקות' };
    cfg.lessonMinutes = Math.round(v);
  }
  if (patch.slotStepMinutes !== undefined) {
    const v = Number(patch.slotStepMinutes);
    if (!Number.isFinite(v) || v < 15 || v > 120 || v % 5 !== 0) return { error: 'צעד ההתחלות חייב להיות בין 15 ל-120 דקות (כפול של 5)' };
    cfg.slotStepMinutes = Math.round(v);
  }
  if (patch.priorityWindowHours !== undefined) {
    if (patch.priorityWindowHours === null || patch.priorityWindowHours === '') cfg.priorityWindowHours = null;
    else {
      const v = Number(patch.priorityWindowHours);
      if (!Number.isFinite(v) || v < 1 || v > 24 * 14) return { error: 'חלון העדיפות חייב להיות בין שעה ל-14 ימים' };
      cfg.priorityWindowHours = Math.round(v);
    }
  }
  if (patch.changeCutoffHours !== undefined) {
    const v = Number(patch.changeCutoffHours);
    if (!Number.isFinite(v) || v < 0 || v > 336) return { error: 'זמן השינוי/ביטול חייב להיות בין 0 ל-336 שעות' };
    cfg.changeCutoffHours = Math.round(v);
  }
  if (patch.hours !== undefined) {
    const res = validateHours(patch.hours);
    if (res.error) return { error: res.error };
    cfg.hours = res.hours;
  }
  if (patch.dates !== undefined) {
    if (!Array.isArray(patch.dates)) return { error: 'רשימת התאריכים לא תקינה' };
    const dates = [...new Set(patch.dates.map((d) => String(d).trim()))].sort();
    for (const d of dates) {
      if (!isValidDateStr(d)) return { error: `תאריך לא תקין: ${d}` };
      const wd = String(weekdayOfDate(d));
      if (!cfg.hours?.[wd]) return { error: `אין שעות פעילות ביום ${DAY_NAMES_HE[Number(wd)]} (${d})` };
    }
    cfg.dates = dates;
  }
  if (patch.dailyReportHour !== undefined) {
    const v = Number(patch.dailyReportHour);
    if (!Number.isFinite(v) || v < 0 || v > 23) return { error: 'שעת הדוח היומי חייבת להיות בין 0 ל-23' };
    cfg.dailyReportHour = Math.round(v);
  }
  if (patch.weekLabel !== undefined) cfg.weekLabel = String(patch.weekLabel || '').trim().slice(0, 60);
  if (patch.openedAt !== undefined) cfg.openedAt = patch.openedAt ? new Date(patch.openedAt).toISOString() : null;
  if (patch.priorityUntil !== undefined) cfg.priorityUntil = patch.priorityUntil ? new Date(patch.priorityUntil).toISOString() : null;
  return { config: cfg };
}

function ensureGridAlignment(start, dayHours, config, what) {
  const step = Math.max(5, Number(config.slotStepMinutes) || 30);
  if ((toMin(start) - toMin(dayHours.start)) % step !== 0) {
    return `השעה ${start} ${what} לא מתיישרת עם צעד ההתחלות (${step} דקות מ-${dayHours.start}). שנה את צעד ההתחלות`;
  }
  return '';
}

export function validateHolds(holds, config) {
  if (!Array.isArray(holds)) return { error: 'רשימת השעות הקבועות לא תקינה' };
  const lessonMinutes = Number(config.lessonMinutes);
  if (!lessonMinutes) return { error: 'קודם צריך להגדיר אורך שיעור' };
  const clean = [];
  for (const raw of holds) {
    if (!raw || typeof raw !== 'object') continue;
    const studentKey = String(raw.studentKey || '').trim().toUpperCase();
    const weekday = Number(raw.weekday);
    const start = String(raw.start || '');
    const end = String(raw.end || '');
    if (!studentKey) return { error: 'שעה קבועה בלי תלמיד' };
    if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) return { error: 'יום לא תקין בשעה קבועה' };
    if (!isHHMM(start) || !isHHMM(end)) return { error: 'שעה לא תקינה בשעה קבועה' };
    if (toMin(end) - toMin(start) !== lessonMinutes) {
      return { error: `השעה הקבועה של ${studentKey} חייבת להיות באורך השיעור (${lessonMinutes} דקות)` };
    }
    const dayHours = config.hours?.[String(weekday)];
    if (!dayHours) return { error: `אין שעות פעילות ביום ${DAY_NAMES_HE[weekday]}` };
    if (toMin(start) < toMin(dayHours.start) || toMin(end) > toMin(dayHours.end)) {
      return { error: `השעה הקבועה של ${studentKey} מחוץ לשעות הפעילות ביום ${DAY_NAMES_HE[weekday]}` };
    }
    const align = ensureGridAlignment(start, dayHours, config, 'בשעה קבועה');
    if (align) return { error: align };
    clean.push({
      id: String(raw.id || `hold-${studentKey}-${weekday}-${start.replace(':', '')}`),
      studentKey,
      weekday,
      start,
      end,
    });
  }
  const seen = new Set();
  for (const h of clean) {
    const key = `${h.weekday}|${h.start}`;
    if (seen.has(key)) return { error: `יש כבר שעה קבועה ביום ${DAY_NAMES_HE[h.weekday]} בשעה ${h.start}` };
    seen.add(key);
  }
  return { holds: clean };
}

export function validatePriorityBlocks(blocks, config) {
  if (!Array.isArray(blocks)) return { error: 'רשימת חלונות העדיפות לא תקינה' };
  const lessonMinutes = Number(config.lessonMinutes) || 60;
  const clean = [];
  for (const raw of blocks) {
    if (!raw || typeof raw !== 'object') continue;
    const label = String(raw.label || '').trim().slice(0, 40);
    const studentKeys = [...new Set((Array.isArray(raw.studentKeys) ? raw.studentKeys : []).map((k) => String(k || '').trim().toUpperCase()).filter(Boolean))];
    const weekday = Number(raw.weekday);
    const start = String(raw.start || '');
    const end = String(raw.end || '');
    if (!label) return { error: 'חלון עדיפות בלי שם (למשל שם ההורה)' };
    if (!studentKeys.length) return { error: `לחלון העדיפות של ${label} חסר תלמיד` };
    if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) return { error: 'יום לא תקין בחלון עדיפות' };
    if (!isHHMM(start) || !isHHMM(end)) return { error: 'שעה לא תקינה בחלון עדיפות' };
    if (toMin(end) - toMin(start) < lessonMinutes) return { error: `חלון העדיפות של ${label} חייב להכיל לפחות שיעור אחד (${lessonMinutes} דקות)` };
    const dayHours = config.hours?.[String(weekday)];
    if (!dayHours) return { error: `אין שעות פעילות ביום ${DAY_NAMES_HE[weekday]}` };
    if (toMin(start) < toMin(dayHours.start) || toMin(end) > toMin(dayHours.end)) {
      return { error: `חלון העדיפות של ${label} מחוץ לשעות הפעילות ביום ${DAY_NAMES_HE[weekday]}` };
    }
    const align = ensureGridAlignment(start, dayHours, config, `בחלון העדיפות של ${label}`);
    if (align) return { error: align };
    clean.push({
      id: String(raw.id || `block-${studentKeys.join('-').toLowerCase()}-${weekday}-${start.replace(':', '')}`),
      label, studentKeys, weekday, start, end,
    });
  }
  return { priorityBlocks: clean };
}

/* -------------------------------- slots ---------------------------------- */

export function buildSlots(config) {
  const slots = [];
  const lessonMinutes = Number(config?.lessonMinutes);
  if (!lessonMinutes) return slots;
  for (const date of config.dates || []) {
    const weekday = weekdayOfDate(date);
    const hours = config.hours?.[String(weekday)];
    if (!hours) continue;
    const startMin = toMin(hours.start);
    const endMin = toMin(hours.end);
    const step = Math.max(5, Number(config.slotStepMinutes) || 30);
    for (let t = startMin; t + lessonMinutes <= endMin; t += step) {
      const start = fromMin(t);
      const end = fromMin(t + lessonMinutes);
      slots.push({
        key: `${date}|${start}`,
        date,
        weekday,
        start,
        end,
        startMs: ilLocalToUtcMs(date, start),
      });
    }
  }
  return slots;
}

export function findSlot(config, date, start) {
  return buildSlots(config).find((s) => s.date === date && s.start === start) || null;
}

export function priorityActive(state, nowMs) {
  if (state.status !== 'open') return false;
  const until = Date.parse(state.config?.priorityUntil || '');
  return Number.isFinite(until) && nowMs < until;
}

function overlaps(res, slot) {
  return res.weekday === slot.weekday && toMin(slot.start) < toMin(res.end) && toMin(res.start) < toMin(slot.end);
}

export function bookingsOfStudent(state, studentKey) {
  return Object.values(state.bookings || {})
    .filter((b) => b.studentKey === studentKey)
    .sort((a, b) => a.startMs - b.startMs);
}

export function bookingOfStudent(state, studentKey) {
  return bookingsOfStudent(state, studentKey)[0] || null;
}

/** A student keeps a claim on their fixed slot/window only while they have no lesson booked yet. */
function hasClaim(state, studentKey) {
  return bookingsOfStudent(state, studentKey).length === 0;
}

/**
 * Active priority reservations covering a slot:
 *  - individual fixed holds (type 'hold')
 *  - family priority windows (type 'block')
 * Returns [{ type, id, label, studentKey?, studentKeys, start, end }]
 */
export function reservationsForSlot(state, slot) {
  const out = [];
  for (const h of state.holds || []) {
    if (overlaps(h, slot)) out.push({ type: 'hold', id: h.id, studentKey: h.studentKey, studentKeys: [h.studentKey], start: h.start, end: h.end });
  }
  for (const blk of state.priorityBlocks || []) {
    if (overlaps(blk, slot)) out.push({ type: 'block', id: blk.id, label: blk.label || '', studentKeys: blk.studentKeys || [], start: blk.start, end: blk.end });
  }
  return out;
}

/** Students for whom this slot is currently reserved (priority window active, no booking yet). */
export function activeHoldersForSlot(state, slot, nowMs) {
  if (!priorityActive(state, nowMs)) return [];
  const holders = new Set();
  for (const res of reservationsForSlot(state, slot)) {
    for (const key of res.studentKeys) if (hasClaim(state, key)) holders.add(key);
  }
  return [...holders];
}

/**
 * Slot state: past | free | held | booked
 * held = reserved for at least one of `holders` while the priority window is active.
 */
export function slotInfo(state, slot, nowMs) {
  if (slot.startMs <= nowMs) return { status: 'past' };
  const exact = state.bookings?.[slot.key];
  if (exact) return { status: 'booked', studentKey: exact.studentKey, booking: exact };
  // A lesson that overlaps this slot blocks it too (lessons can start every 30 min).
  for (const b of Object.values(state.bookings || {})) {
    if (b.date !== slot.date) continue;
    if (toMin(b.start) < toMin(slot.end) && toMin(slot.start) < toMin(b.end)) {
      return { status: 'booked', studentKey: b.studentKey, booking: b, overlapping: true };
    }
  }
  const holders = activeHoldersForSlot(state, slot, nowMs);
  if (holders.length) return { status: 'held', holders, studentKey: holders[0] };
  return { status: 'free' };
}

/** True when the slot is reserved for this student (their fixed slot or family window). */
export function slotReservedForStudent(state, slot, studentKey, nowMs) {
  if (!priorityActive(state, nowMs)) return false;
  if (!hasClaim(state, studentKey)) return false;
  return reservationsForSlot(state, slot).some((res) => res.studentKeys.includes(studentKey));
}

/* ------------------------------- invites --------------------------------- */

export function hashCode(code, token) {
  return crypto.createHash('sha256').update(`${String(code || '').trim()}:${String(token || '')}`).digest('hex');
}

export function inviteRequiresCode(invite) {
  return Boolean(invite && invite.accessCodeHash);
}

export function inviteCodeMatches(invite, code) {
  if (!inviteRequiresCode(invite)) return true;
  if (code === undefined || code === null || String(code).trim() === '') return false;
  return hashCode(code, invite.token) === invite.accessCodeHash;
}

export function normalizeAccessCode(code) {
  const c = String(code || '').trim();
  if (!c) return '';
  return /^[A-Za-z0-9]{4,12}$/.test(c) ? c : null;
}

export function makeInvite(state, input) {
  const studentKey = String(input?.studentKey || '').trim().toUpperCase();
  const recipientName = String(input?.recipientName || '').trim().slice(0, 40);
  const role = input?.role === 'student' ? 'student' : 'parent';
  const phone = normalizePhone(input?.phone);
  const tone = input?.tone === 'reconnect' ? 'reconnect' : 'standard';
  if (!studentKey) return { ok: false, status: 400, error: 'חסר תלמיד' };
  if (!recipientName) return { ok: false, status: 400, error: 'חסר שם נמען' };
  // Aviv's decision: personal link only, no password. The long random token in the link IS the security.
  // 24 random bytes ≈ 192 bits → unguessable personal link.
  let token;
  do { token = crypto.randomBytes(24).toString('base64url'); } while (state.invites?.[token]);
  const invite = { token, studentKey, recipientName, role, phone, tone, createdAt: new Date().toISOString() };
  return { ok: true, invite };
}

const NOTICE_LABELS = Object.freeze({
  keep: 'לשמור על השעה הקבועה',
  change: 'לשנות לשעה אחרת',
  extra: 'שיעור נוסף',
  choose: 'בחירת שעה פנויה',
  cancel: 'ביטול שיעור',
});

function pushNotification(state, entry, nowMs = Date.now()) {
  const n = { id: `n-${nowMs}-${crypto.randomBytes(3).toString('hex')}`, createdAt: new Date(nowMs).toISOString(), deliveredAt: null, deliveryAttempts: 0, ...entry };
  state.notifications = Array.isArray(state.notifications) ? state.notifications : [];
  state.notifications.push(n);
  if (state.notifications.length > 300) state.notifications = state.notifications.slice(-300);
  return n;
}

/** Tidy WhatsApp update for Aviv about one booking / change / cancellation. */
export function buildBookingNoticeText({ action, invite, booking, previous, intent, nowMs = Date.now() }) {
  const student = booking?.studentName || previous?.studentName || studentDisplayName(invite?.studentKey || previous?.studentKey);
  const roleTxt = (invite?.role || previous?.role) === 'student' ? 'תלמיד/ה' : 'הורה';
  const who = `${invite?.recipientName || previous?.recipientName || 'לא ידוע'} (${roleTxt})`;
  const slotOf = (b) => `${israelDayLabel(b.date)} ${shortDateLabel(b.date)} · ${b.start}–${b.end}`;
  const intentKey = intent || (action === 'confirm-hold' ? 'keep' : action === 'cancel-booking' ? 'cancel' : (booking?.kind === 'fixed' ? 'keep' : 'choose'));
  const lines = [];
  if (action === 'cancel-booking') {
    lines.push('❌ *ביטול שיעור – Lamdaa*');
    lines.push(`👤 מי: ${who} → ${student}`);
    lines.push(`🗓️ השיעור שבוטל: ${slotOf(previous || booking)}`);
    lines.push('🏷️ מה: ביטול שיעור · השעה חזרה ללוח');
  } else {
    const nature = action === 'confirm-hold' ? 'קביעה חדשה' : (booking?.kind === 'fixed' ? 'קביעה חדשה (בתוך השעה השמורה)' : 'קביעה חדשה');
    lines.push(action === 'confirm-hold' ? '✅ *אישור שעה קבועה – Lamdaa*' : '🔔 *עדכון קביעת שיעור – Lamdaa*');
    lines.push(`👤 מי: ${who} → ${student}`);
    lines.push(`🗓️ ${slotOf(booking)}`);
    lines.push(`🏷️ מה: ${nature} · ${NOTICE_LABELS[intentKey] || NOTICE_LABELS.choose}`);
  }
  lines.push(`🕒 ${fmtWhenIL(new Date(nowMs).toISOString())}`);
  lines.push('📅 היומן של אביב מתעדכן אוטומטית');
  return lines.join('\n');
}

function queueBookingNotice(state, { action, invite, booking, previous, intent, nowMs }) {
  if (!invite) return null;
  const text = buildBookingNoticeText({ action, invite, booking, previous, intent, nowMs });
  logEvent(state, 'aviv-notification', { at: new Date(nowMs).toISOString(), actor: 'system', studentKey: invite.studentKey, recipientName: invite.recipientName, action, text });
  return pushNotification(state, {
    type: action, text, inviteToken: invite.token, recipientName: invite.recipientName, role: invite.role,
    studentKey: invite.studentKey, studentName: booking?.studentName || previous?.studentName || studentDisplayName(invite.studentKey),
    intent: intent || '', date: booking?.date || previous?.date || '', start: booking?.start || previous?.start || '', end: booking?.end || previous?.end || '',
  }, nowMs);
}

/* ------------------------------- messages -------------------------------- */

const STUDENT_NAMES = Object.freeze({
  GEFEN: 'גפן', BARRY: 'בארי', SHAKED: 'שקד', MAAYAN: 'מעיין', HADAR: 'הדר',
  MIA: 'מיה', YULI: 'יולי', MILA: 'מילא', MIA_SHIRAN: 'מיה ש.', AVIV: 'אביב',
});

export function studentDisplayName(studentKey) {
  return STUDENT_NAMES[studentKey] || studentKey;
}

function joinHebrew(items) {
  const list = items.filter(Boolean);
  if (!list.length) return '';
  if (list.length === 1) return list[0];
  return `${list.slice(0, -1).join(', ')} ו${list[list.length - 1]}`;
}

/** The student's own fixed hold (individual slot) if one exists for this week. */
function holdSummaryForStudent(state, studentKey) {
  const hold = (state.holds || []).find((h) => h.studentKey === studentKey);
  if (!hold) return null;
  const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === hold.weekday);
  if (!date) return null;
  return { kind: 'hold', id: hold.id, label: '', studentKeys: [studentKey], weekday: hold.weekday, start: hold.start, end: hold.end, date };
}

/** The family priority window that contains this student (e.g. נורית / חופית). */
function blockSummaryForStudent(state, studentKey) {
  const blk = (state.priorityBlocks || []).find((b) => (b.studentKeys || []).includes(studentKey));
  if (!blk) return null;
  const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === blk.weekday);
  if (!date) return null;
  return { kind: 'block', id: blk.id, label: blk.label || '', studentKeys: blk.studentKeys || [], weekday: blk.weekday, start: blk.start, end: blk.end, date };
}

/** Fixed reservation for the invite's student: individual hold first, otherwise family window. */
function fixedReservationForStudent(state, studentKey) {
  return holdSummaryForStudent(state, studentKey) || blockSummaryForStudent(state, studentKey);
}

function fixedStillReservedByStudent(state, studentKey, res, nowMs) {
  if (!priorityActive(state, nowMs)) return false;
  if (!hasClaim(state, studentKey)) return false;
  const slot = (buildSlots(state.config)).find((s) => s.weekday === res.weekday && s.start === res.start);
  if (!slot) return false;
  // If the exact slot is already booked by this student, it's confirmed (not "held").
  const exact = state.bookings?.[`${res.date}|${res.start}`];
  if (exact && exact.studentKey === studentKey) return false;
  return true;
}

function freeSlotsSummary(state, nowMs, token) {
  const view = buildInviteView(state, token, nowMs);
  if (!view.ok) return '';
  const byDate = new Map();
  for (const s of view.slots) {
    if (s.state !== 'free') continue;
    if (!byDate.has(s.date)) byDate.set(s.date, []);
    byDate.get(s.date).push(s.start);
  }
  if (!byDate.size) return '';
  return [...byDate.entries()]
    .map(([date, times]) => `• ${israelDayLabel(date)} ${shortDateLabel(date)}: ${times.join(', ')}`)
    .join('\n');
}

export const REVIEW_REQUEST_LINE = 'ואם נהניתם מהשיעורים עד עכשיו, אשמח מאוד לדירוג ולתגובה קצרה בפרופיל שלי בלימוד נעים — זה עוזר לי המון: https://www.limudnaim.co.il/%D7%9E%D7%95%D7%A8%D7%94-%D7%A4%D7%A8%D7%98%D7%99/aviv-ashkenazi תודה רבה!';

function reviewAskLines(invite) {
  // Aviv asked to add the review request to active parents' booking messages.
  return invite?.role === 'student' ? [] : ['', REVIEW_REQUEST_LINE];
}

export function buildInviteMessage(state, invite, { linkBase = DEFAULT_PUBLIC_BASE, nowMs = Date.now() } = {}) {
  const link = `${String(linkBase).replace(/\/+$/, '')}/booking.html?t=${encodeURIComponent(invite.token)}`;
  const student = studentDisplayName(invite.studentKey);
  const name = invite.recipientName;

  if (invite.tone === 'reconnect') {
    const list = freeSlotsSummary(state, nowMs, invite.token);
    return [
      `💛 *Lamdaa · זמן חדש לשיעור של ${student}*`,
      '',
      `היי ${name},`,
      `שמתי לב שלא הצלחנו לקיים שיעור עם ${student} בתקופה האחרונה, כי השעות לא הסתדרו. חשוב לי שנמצא זמן שמתאים לכם.`,
      '',
      list ? `הנה השעות הפנויות שלי השבוע:\n${list}` : 'הנה השעות הפנויות שלי השבוע:',
      '',
      'אפשר לבחור שעה שמתאימה לכם כאן:',
      `👉 ${link}`,
      `השעה נשמרת ל${student} מיד.`,
      '',
      'ואם שום דבר לא מתאים, פשוט כתבו לי כאן ואנסה להתאים.',
      '',
      `לימוד נעים ל${student}! 🌿`,
      'Lamdaa',
      ...reviewAskLines(invite),
    ].join('\n');
  }

  const res = fixedReservationForStudent(state, invite.studentKey);
  const deadlineMs = Date.parse(state.config?.priorityUntil || '');
  const deadlineLabel = Number.isFinite(deadlineMs) ? formatDeadline(deadlineMs) : '';
  const activeFixed = Boolean(res) && fixedStillReservedByStudent(state, invite.studentKey, res, nowMs);

  if (activeFixed) {
    const isBlock = res.kind === 'block';
    const isSingle = !isBlock || res.studentKeys.length === 1;
    const kidNames = res.studentKeys.map((k) => studentDisplayName(k));
    const lessonsInWindow = Math.max(1, Math.round((toMin(res.end) - toMin(res.start)) / (Number(state.config?.lessonMinutes) || 60)));
    const dayTime = `${israelDayLabel(res.date)} ${res.start}–${res.end}`;
    const kidsLine = isSingle ? '' : `👧 ${joinHebrew(kidNames)}`;
    const slotLine = `🗓️ ${kidsLine ? `${kidsLine} · ` : ''}${israelDayLabel(res.date)}, ${shortDateLabel(res.date)} · ${res.start}–${res.end}${lessonsInWindow > 1 ? ` (${lessonsInWindow} שיעורים רצופים)` : ''}`;
    const lines = [
      '✨ *Lamdaa · קביעת השיעור לשבוע הקרוב* ✨',
      '',
      `היי ${name}, לימוד נעים! 🌿`,
      `📚 השיעור של ${student}`,
      '',
      `יש לכם כבר שעה קבועה: ${dayTime}.`,
      'היא שמורה לכם. הקישור הזה הוא רק אם תרצו לשנות שעה השבוע או להוסיף שיעור.',
      `👉 ${link}`,
      slotLine,
      deadlineLabel ? `🔒 השעה הקבועה שמורה לכם עד ${deadlineLabel}` : '',
      '',
      '*מה מתאים לכם השבוע?*',
      '1️⃣ *להשאיר כמו שהוא* — השעה הקבועה נשארת שלכם, פשוט אשרו בקישור:',
      `👉 ${link}`,
      '2️⃣ *לשנות השבוע* — בחירת שעה אחרת מתוך השעות הפנויות בלוח:',
      `👉 ${link}`,
      '3️⃣ *להוסיף שיעור* — קביעת שיעור נוסף מעבר לשעה הקבועה, באותו קישור:',
      `👉 ${link}`,
      '',
      'מה חשוב לדעת: השעות הקבועות של משפחות אחרות שמורות להן ואינן מוצעות בלוח. ברגע ששעה נבחרת, היא נסגרת מיד לכולן.',
      deadlineLabel ? `אם לא נאשר את השעה הקבועה עד ${deadlineLabel}, היא תיפתח גם למשפחות אחרות — בלי לחץ, רק שנדע 🙂` : '',
      '',
      'נתראה בשיעור! 🌟',
      'Lamdaa',
      ...reviewAskLines(invite),
    ];
    return lines.filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== '')).join('\n');
  }

  // No active fixed reservation → invite to pick a free slot.
  return [
    '✨ *Lamdaa · קביעת השיעור לשבוע הקרוב* ✨',
    '',
    `היי ${name}, לימוד נעים! 🌿`,
    '',
    `מתי נוח לכם לקבוע את השיעור של ${student} השבוע?`,
    'נכנסים ללוח, בוחרים יום ושעה פנויים — והשעה נשמרת לכם מיד:',
    `👉 ${link}`,
    '',
    'רוצות לקבוע יותר משיעור אחד? פשוט בוחרות שוב אחרי שהשעה הראשונה נשמרה.',
    'מה חשוב לדעת: הלוח מתעדכן בזמן אמת, שעה שנתפסת נסגרת מיד לכולן, והשעות הקבועות של משפחות אחרות אינן מוצעות.',
    '',
    'נתראה בשיעור! 🌟',
    'Lamdaa',
    ...reviewAskLines(invite),
  ].join('\n');
}

export function buildConfirmationMessage(state, invite, booking) {
  const student = studentDisplayName(invite.studentKey);
  const cutoffHours = Number(state.config?.changeCutoffHours);
  const changeUntil = Number.isFinite(cutoffHours) && cutoffHours > 0
    ? `עד ${formatDeadline(booking.startMs - cutoffHours * 3600 * 1000)}`
    : 'עד תחילת השיעור';
  return [
    `✅ *נקבע!* השיעור של ${student} נשמר ל${israelDayLabel(booking.date)}, ${shortDateLabel(booking.date)} בשעה ${booking.start}–${booking.end}.`,
    '',
    booking.kind === 'fixed'
      ? 'השעה הקבועה שלכם נשמרה. 🎉'
      : 'השעה ננעלה עכשיו רק לכם. 🎉',
    '',
    `רוצים שעה נוספת או שינוי? נכנסים שוב לאותו קישור. ביטול אפשרי ${changeUntil}.`,
    'נתראה בשיעור! 🌟',
    'Lamdaa',
  ].join('\n');
}

export function buildSummaryMessage(state, { nowMs = Date.now(), adminLink = '' } = {}) {
  const invites = Object.values(state.invites || {});
  const bookingEntries = Object.values(state.bookings || {}).sort((a, b) => a.startMs - b.startMs);
  const lines = [];
  const label = state.config?.weekLabel || (state.config?.dates?.length ? `${shortDateLabel(state.config.dates[0])}–${shortDateLabel(state.config.dates[state.config.dates.length - 1])}` : '');
  lines.push(`📋 *סיכום קביעת שיעורים – ${label || 'השבוע'}*`);
  lines.push(`עודכן: ${israelDayLabel(israelDateStr(nowMs))} ${israelDateLabel(nowMs)} ${israelTimeLabel(nowMs)}`);
  lines.push('');
  const bookedStudents = new Set(bookingEntries.map((b) => b.studentKey));
  const students = [...new Set([...invites.map((i) => i.studentKey), ...bookingEntries.map((b) => b.studentKey)])];

  lines.push(`✅ *נקבעו (${bookedStudents.size} תלמידים, ${bookingEntries.length} שיעורים)*`);
  if (!bookingEntries.length) lines.push('• עדיין אין בחירות');
  for (const b of bookingEntries) {
    const who = invites.find((i) => i.studentKey === b.studentKey) || null;
    const kind = b.kind === 'fixed' ? 'שעה קבועה' : 'שעה שנבחרה מהלוח';
    lines.push(`• *${studentDisplayName(b.studentKey)}* — ${b.recipientName || who?.recipientName || ''} · ${israelDayLabel(b.date)} ${shortDateLabel(b.date)} ${b.start}–${b.end} (${kind})`);
  }
  lines.push('');
  const pendingStudents = students.filter((k) => !bookedStudents.has(k));
  lines.push(`⏳ *טרם בחרו (${pendingStudents.length})*`);
  if (!pendingStudents.length) lines.push('• כולם בחרו 🎉');
  for (const key of pendingStudents) {
    const list = invites.filter((i) => i.studentKey === key);
    const names = list.length ? list.map((i) => `${i.recipientName}${i.phone ? '' : ' (אין מספר)'}`).join(', ') : 'אין נמען';
    lines.push(`• *${studentDisplayName(key)}* — ${names}`);
  }
  if (adminLink) {
    lines.push('');
    lines.push(`לוח הבקרה: ${adminLink}`);
  }
  return lines.join('\n');
}

/* --------------------------- invite view/output -------------------------- */

export function buildInviteView(state, token, nowMs = Date.now()) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הקישור אינו תקין או שפג תוקפו' };
  const studentKey = invite.studentKey;
  const slots = buildSlots(state.config);
  const cutoffMs = (Number(state.config?.changeCutoffHours) || 0) * 3600 * 1000;
  const priorityUntilMs = Date.parse(state.config?.priorityUntil || '');
  const active = priorityActive(state, nowMs);
  const myRawBookings = bookingsOfStudent(state, studentKey);

  const outSlots = slots.map((slot) => {
    const info = slotInfo(state, slot, nowMs);
    let viewState = 'free';
    if (info.status === 'past') viewState = 'past';
    else if (info.status === 'booked') viewState = info.studentKey === studentKey && info.booking?.key === slot.key ? 'mine' : 'taken';
    else if (info.status === 'held') {
      if (!info.holders.includes(studentKey)) viewState = 'held';
      else if (slotReservedForStudent(state, slot, studentKey, nowMs)) {
        const res = reservationsForSlot(state, slot).find((r) => r.studentKeys.includes(studentKey) && hasClaim(state, studentKey));
        let allowed = false;
        if (res) {
          allowed = res.type === 'hold'
            ? res.start === slot.start
            : (toMin(slot.start) >= toMin(res.start) && toMin(slot.end) <= toMin(res.end));
        }
        viewState = allowed ? 'mine-fixed' : 'mine-overlap';
      } else viewState = 'held';
    }
    return { date: slot.date, weekday: slot.weekday, start: slot.start, end: slot.end, state: viewState, key: slot.key };
  });

  const myBookings = myRawBookings.map((b) => ({
    key: b.key, date: b.date, weekday: b.weekday, start: b.start, end: b.end,
    kind: b.kind, startMs: b.startMs, createdAt: b.createdAt,
  }));

  let fixed = null;
  const hold = (state.holds || []).find((h) => h.studentKey === studentKey);
  if (hold && active) {
    const holdSlot = slots.find((s) => s.weekday === hold.weekday && s.start === hold.start);
    if (holdSlot) {
      const bookedExact = state.bookings?.[holdSlot.key];
      const confirmed = bookedExact && bookedExact.studentKey === studentKey;
      const stillClaimable = activeHoldersForSlot(state, holdSlot, nowMs).includes(studentKey);
      if (confirmed || stillClaimable) {
        fixed = {
          kind: 'hold',
          date: holdSlot.date, weekday: hold.weekday, start: holdSlot.start, end: holdSlot.end,
          held: !confirmed, confirmed: Boolean(confirmed),
        };
      }
    }
  }

  let fixedTime = null;
  {
    const holdDef = (state.holds || []).find((h) => h.studentKey === studentKey) || null;
    const blockDef = holdDef ? null : ((state.priorityBlocks || []).find((b) => (b.studentKeys || []).includes(studentKey)) || null);
    if (holdDef) {
      const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === holdDef.weekday) || null;
      fixedTime = {
        kind: 'hold', date, weekday: holdDef.weekday, start: holdDef.start, end: holdDef.end, label: '', studentKeys: [studentKey],
        kept: myBookings.some((b) => b.kind === 'fixed' && b.start === holdDef.start),
      };
    } else if (blockDef) {
      const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === blockDef.weekday) || null;
      fixedTime = {
        kind: 'block', date, weekday: blockDef.weekday, start: blockDef.start, end: blockDef.end, label: blockDef.label || '', studentKeys: blockDef.studentKeys || [],
        kept: myBookings.some((b) => b.kind === 'fixed'),
      };
    }
  }

  let priorityWindow = null;
  const blk = (state.priorityBlocks || []).find((b) => (b.studentKeys || []).includes(studentKey));
  if (blk && active && hasClaim(state, studentKey)) {
    const blockDate = (state.config.dates || []).find((d) => weekdayOfDate(d) === blk.weekday);
    if (blockDate) {
      priorityWindow = {
        label: blk.label || '', date: blockDate, weekday: blk.weekday, start: blk.start, end: blk.end,
        studentKeys: blk.studentKeys || [],
      };
    }
  }

  return {
    ok: true,
    status: state.status,
    invite: {
      token: invite.token, recipientName: invite.recipientName, role: invite.role,
      tone: invite.tone, studentKey, studentName: studentDisplayName(studentKey),
    },
    config: {
      lessonMinutes: state.config.lessonMinutes,
      weekLabel: state.config.weekLabel || '',
      dates: state.config.dates || [],
      changeCutoffHours: Number(state.config.changeCutoffHours) || 0,
    },
    priority: {
      active,
      until: state.config.priorityUntil || null,
      untilMs: Number.isFinite(priorityUntilMs) ? priorityUntilMs : null,
    },
    fixed,
    fixedTime,
    priorityWindow,
    myBookings,
    myBooking: myBookings[0] || null,
    slots: outSlots,
    nowMs,
  };
}

/* ------------------------------ operations ------------------------------- */

function logEvent(state, type, details) {
  const at = details?.at || new Date().toISOString();
  state.log = Array.isArray(state.log) ? state.log : [];
  state.log.push({ at, type, ...details });
  if (state.log.length > 2000) state.log = state.log.slice(-2000);
}

function clone(state) {
  return JSON.parse(JSON.stringify(state));
}

function bookingRecord(slot, invite, kind, nowMs) {
  return {
    key: slot.key,
    date: slot.date,
    weekday: slot.weekday,
    start: slot.start,
    end: slot.end,
    startMs: slot.startMs,
    studentKey: invite.studentKey,
    studentName: studentDisplayName(invite.studentKey),
    recipientName: invite.recipientName,
    recipientRole: invite.role,
    recipientPhone: invite.phone || '',
    kind,
    createdAt: new Date(nowMs).toISOString(),
  };
}

function actorOf(invite, req) {
  return {
    token: invite.token,
    recipientName: invite.recipientName,
    role: invite.role,
    studentKey: invite.studentKey,
    ip: req?.ip || req?.headers?.['cf-connecting-ip'] || '',
  };
}

/** Confirm the student's individual fixed slot (works even if they already booked another lesson). */
export function confirmHold(state, token, nowMs = Date.now(), req) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הקישור אינו תקין או שפג תוקפו' };
  if (state.status !== 'open') return { ok: false, status: 409, error: 'ההזמנות לשבוע הזה עדיין לא נפתחו' };
  const studentKey = invite.studentKey;
  const hold = (state.holds || []).find((h) => h.studentKey === studentKey);
  if (!hold) return { ok: false, status: 409, code: 'no-hold', error: 'אין שעה קבועה בודדת לתלמיד הזה. אפשר לבחור שעה מהלוח.' };
  const slot = buildSlots(state.config).find((s) => s.weekday === hold.weekday && s.start === hold.start);
  if (!slot) return { ok: false, status: 409, error: 'השעה הקבועה אינה נמצאת בלוח השבוע' };
  if (slot.startMs <= nowMs) return { ok: false, status: 409, error: 'השעה הקבועה כבר עברה' };

  const existingExact = state.bookings?.[slot.key];
  if (existingExact && existingExact.studentKey === studentKey) {
    return { ok: true, unchanged: true, state, booking: existingExact };
  }
  const info = slotInfo(state, slot, nowMs);
  if (info.status === 'booked') {
    return { ok: false, status: 409, code: 'slot-taken', error: 'השעה הזאת כבר תפוסה' };
  }
  if (info.status === 'held' && !info.holders.includes(studentKey)) {
    return { ok: false, status: 409, code: 'slot-held', error: 'השעה הזאת שמורה כרגע למשפחה אחרת בחלון העדיפות' };
  }
  if (info.status === 'free' && !priorityActive(state, nowMs)) {
    return { ok: false, status: 409, code: 'hold-expired', error: 'חלון העדיפות לשעה הקבועה הסתיים. אפשר לבחור שעה פנויה מהלוח.' };
  }
  const next = clone(state);
  const booking = bookingRecord(slot, invite, 'fixed', nowMs);
  next.bookings[slot.key] = booking;
  logEvent(next, 'confirm-hold', { at: booking.createdAt, actor: actorOf(invite, req), studentKey, date: slot.date, start: slot.start, end: slot.end, kind: 'fixed' });
  if (!req?.skipResponse) {
    pushResponse(next, {
      channel: req?.source === 'aviv-decision' ? 'admin' : 'page', intent: 'keep', action: 'confirm-hold', status: 'applied', at: booking.createdAt,
      inviteToken: invite.token, recipientName: invite.recipientName, role: invite.role, studentKey, studentName: studentDisplayName(studentKey),
      phone: invite.phone || '', date: slot.date, start: slot.start, end: slot.end, text: '', note: 'אישור השעה הקבועה', decisionId: req?.decisionId || '',
    }, nowMs);
  }
  if (!req?.skipNotice) queueBookingNotice(next, { action: 'confirm-hold', invite, booking, previous: null, intent: 'keep', nowMs });
  return { ok: true, state: next, booking };
}

/** Book any available slot (fixed slot, family window slot, or a free slot; also as an extra lesson). */
export function bookSlot(state, token, { date, start } = {}, nowMs = Date.now(), req) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הקישור אינו תקין או שפג תוקפו' };
  if (state.status !== 'open') return { ok: false, status: 409, error: 'ההזמנות לשבוע הזה עדיין לא נפתחו' };
  const slot = findSlot(state.config, String(date || ''), String(start || ''));
  if (!slot) return { ok: false, status: 404, error: 'השעה לא קיימת בלוח' };
  if (slot.startMs <= nowMs) return { ok: false, status: 409, error: 'השעה הזאת כבר עברה' };

  const studentKey = invite.studentKey;
  const existingExact = state.bookings?.[slot.key];
  if (existingExact && existingExact.studentKey === studentKey) {
    return { ok: true, unchanged: true, state, booking: existingExact };
  }

  const info = slotInfo(state, slot, nowMs);
  if (info.status === 'booked') {
    return { ok: false, status: 409, code: 'slot-taken', error: 'השעה הזאת כבר נתפסה. בחרו שעה פנויה אחרת.' };
  }
  if (info.status === 'held' && !info.holders.includes(studentKey)) {
    const until = Date.parse(state.config?.priorityUntil || '');
    const untilLabel = Number.isFinite(until) ? ` (עד ${formatDeadline(until)})` : '';
    return { ok: false, status: 409, code: 'slot-held', error: `השעה הזאת שמורה כרגע למשפחה אחרת בחלון העדיפות${untilLabel}. אפשר לבחור שעה פנויה אחרת.` };
  }

  const next = clone(state);
  const reserved = info.status === 'held' && info.holders.includes(studentKey);
  let kind = 'chosen';
  if (reserved) {
    // Individual fixed slot → 'fixed'; family window slot → 'fixed' as well (kept for the family).
    kind = 'fixed';
  }
  const booking = bookingRecord(slot, invite, kind, nowMs);
  next.bookings[slot.key] = booking;
  logEvent(next, 'book-slot', { at: booking.createdAt, actor: actorOf(invite, req), studentKey, date: slot.date, start: slot.start, end: slot.end, kind });
  const priorBookings = bookingsOfStudent(state, studentKey).length;
  const hadFixed = Boolean(fixedReservationForStudent(state, studentKey));
  const intent = reserved ? 'keep' : (priorBookings > 0 ? 'extra' : (hadFixed ? 'change' : 'choose'));
  if (!req?.skipResponse) {
    pushResponse(next, {
      channel: req?.source === 'aviv-decision' ? 'admin' : 'page', intent, action: 'book-slot', status: 'applied', at: booking.createdAt,
      inviteToken: invite.token, recipientName: invite.recipientName, role: invite.role, studentKey, studentName: studentDisplayName(studentKey),
      phone: invite.phone || '', date: slot.date, start: slot.start, end: slot.end, text: '',
      note: reserved ? (priorBookings > 0 ? 'שיעור נוסף בתוך השעה השמורה' : 'שבץ שעה בתוך החלון השמור') : (intent === 'extra' ? 'שיעור נוסף' : (intent === 'change' ? 'בחר שעה אחרת מהשעה הקבועה' : 'בחר שעה פנויה')),
      decisionId: req?.decisionId || '',
    }, nowMs);
  }
  if (!req?.skipNotice) queueBookingNotice(next, { action: 'book-slot', invite, booking, intent, nowMs });
  return { ok: true, state: next, booking };
}

/** Cancel one specific booking of the student (by date+start, or the earliest when omitted). */
export function cancelBooking(state, token, { date, start } = {}, nowMs = Date.now(), req) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הקישור אינו תקין או שפג תוקפו' };
  const mine = bookingsOfStudent(state, invite.studentKey);
  if (!mine.length) return { ok: false, status: 404, error: 'אין לכם שיעור קבוע השבוע' };
  const existing = date && start ? mine.find((b) => b.date === date && b.start === start) : mine[0];
  if (!existing) return { ok: false, status: 404, error: 'השיעור המבוקש לא נמצא' };
  const cutoffMs = (Number(state.config?.changeCutoffHours) || 0) * 3600 * 1000;
  if (existing.startMs - nowMs < cutoffMs) {
    return { ok: false, status: 403, code: 'change-cutoff', error: `אי אפשר לבטל שיעור פחות מ-${Number(state.config.changeCutoffHours) || 0} שעות לפני תחילתו. אפשר לפנות לאביב.` };
  }
  const next = clone(state);
  delete next.bookings[existing.key];
  logEvent(next, 'cancel-booking', { at: new Date(nowMs).toISOString(), actor: actorOf(invite, req), studentKey: invite.studentKey, date: existing.date, start: existing.start, end: existing.end, previousKind: existing.kind });
  pushResponse(next, {
    channel: 'page', intent: 'cancel', action: 'cancel-booking', status: 'applied', at: new Date(nowMs).toISOString(),
    inviteToken: invite.token, recipientName: invite.recipientName, role: invite.role, studentKey: invite.studentKey, studentName: studentDisplayName(invite.studentKey),
    phone: invite.phone || '', date: existing.date, start: existing.start, end: existing.end, text: '', note: 'בוטל על ידי ההורה/תלמיד',
  }, nowMs);
  if (!req?.skipNotice) queueBookingNotice(next, { action: 'cancel-booking', invite, booking: null, previous: existing, intent: 'cancel', nowMs });
  return { ok: true, state: next };
}

/* ---------------------------- admin operations --------------------------- */

export function adminCancelBooking(state, studentKey, { date, start } = {}, nowMs = Date.now(), actor = 'admin') {
  const mine = bookingsOfStudent(state, studentKey);
  if (!mine.length) return { ok: false, status: 404, error: 'לתלמיד אין שיעור השבוע' };
  const existing = date && start ? mine.find((b) => b.date === date && b.start === start) : mine[0];
  if (!existing) return { ok: false, status: 404, error: 'השיעור המבוקש לא נמצא' };
  const next = clone(state);
  delete next.bookings[existing.key];
  logEvent(next, 'admin-cancel-booking', { at: new Date(nowMs).toISOString(), actor, studentKey, date: existing.date, start: existing.start, end: existing.end, previousKind: existing.kind });
  return { ok: true, state: next };
}

export function openWeek(state, { dates, openedAt, priorityUntil, weekLabel } = {}, nowMs = Date.now()) {
  const next = clone(state);
  if (!next.config.lessonMinutes) return { ok: false, status: 400, error: 'קודם יש להגדיר אורך שיעור' };
  if (!Array.isArray(dates) || !dates.length) return { ok: false, status: 400, error: 'יש לבחור לפחות תאריך אחד' };
  const check = validateConfigPatch({ dates, weekLabel }, next.config);
  if (check.error) return { ok: false, status: 400, error: check.error };
  next.config = check.config;
  const startIso = openedAt ? new Date(openedAt).toISOString() : new Date(nowMs).toISOString();
  if (!Number(next.config.priorityWindowHours)) {
    return { ok: false, status: 400, error: 'קודם יש להגדיר את משך חלון העדיפות (24/48/72 שעות) — טרם אושר' };
  }
  const untilIso = priorityUntil
    ? new Date(priorityUntil).toISOString()
    : new Date(Date.parse(startIso) + Number(next.config.priorityWindowHours) * 3600 * 1000).toISOString();
  next.config.openedAt = startIso;
  next.config.priorityUntil = untilIso;
  next.status = 'open';
  logEvent(next, 'open-week', { at: startIso, dates: next.config.dates, priorityUntil: untilIso, actor: 'admin' });
  return { ok: true, state: next };
}

export function startNewWeek(state, { dates, openedAt, priorityUntil, weekLabel } = {}, nowMs = Date.now()) {
  const next = clone(state);
  if ((next.config.dates || []).length || Object.keys(next.bookings || {}).length) {
    next.archive = Array.isArray(next.archive) ? next.archive : [];
    next.archive.push({
      weekLabel: next.config.weekLabel || '',
      dates: next.config.dates || [],
      openedAt: next.config.openedAt || null,
      priorityUntil: next.config.priorityUntil || null,
      bookings: next.bookings || {},
      invites: next.invites || {},
      archivedAt: new Date(nowMs).toISOString(),
    });
    if (next.archive.length > 30) next.archive = next.archive.slice(-30);
  }
  next.bookings = {};
  next.invites = {};
  next.responses = [];
  next.decisions = [];
  next.calendarEvents = {};
  next.dailyReports = [];
  next.reminderBatches = [];
  next.config.dates = [];
  next.config.openedAt = null;
  next.config.priorityUntil = null;
  next.config.weekLabel = '';
  next.status = 'draft';
  if (dates && Array.isArray(dates) && dates.length) return openWeek(next, { dates, openedAt, priorityUntil, weekLabel: weekLabel || next.config.weekLabel }, nowMs);
  return { ok: true, state: next };
}

/** Admin can add a booking on behalf of a student (e.g. phone/WhatsApp choice). */
export function adminBook(state, studentKeyInput, { date, start, recipientName, recipientRole } = {}, nowMs = Date.now()) {
  const studentKey = String(studentKeyInput || '').trim().toUpperCase();
  const next = clone(state);
  const slot = findSlot(next.config, String(date || ''), String(start || ''));
  if (!slot) return { ok: false, status: 404, error: 'השעה לא קיימת בלוח' };
  if (slot.startMs <= nowMs) return { ok: false, status: 409, error: 'השעה הזאת כבר עברה' };
  const existingExact = next.bookings?.[slot.key];
  if (existingExact && existingExact.studentKey === studentKey) return { ok: true, unchanged: true, state, booking: existingExact };
  const info = slotInfo(next, slot, nowMs);
  if (info.status === 'booked') return { ok: false, status: 409, code: 'slot-taken', error: 'השעה הזאת כבר תפוסה' };
  if (info.status === 'held' && !info.holders.includes(studentKey)) return { ok: false, status: 409, code: 'slot-held', error: 'השעה הזאת שמורה כרגע למשפחה אחרת' };
  const reserved = info.status === 'held' && info.holders.includes(studentKey);
  const kind = reserved ? 'fixed' : 'chosen';
  const fakeInvite = { studentKey, recipientName: recipientName || studentDisplayName(studentKey), role: recipientRole === 'student' ? 'student' : 'parent', phone: '' };
  const booking = bookingRecord(slot, fakeInvite, kind, nowMs);
  next.bookings[slot.key] = booking;
  logEvent(next, 'admin-book', { at: booking.createdAt, actor: 'admin', studentKey, date: slot.date, start: slot.start, end: slot.end, kind });
  return { ok: true, state: next, booking };
}

/* ------------------------ replies & decisions ---------------------------- */

function pushResponse(state, entry, nowMs = Date.now()) {
  const resp = {
    id: `r-${nowMs}-${crypto.randomBytes(3).toString('hex')}`,
    createdAt: new Date(nowMs).toISOString(),
    ...entry,
  };
  state.responses = Array.isArray(state.responses) ? state.responses : [];
  state.responses.push(resp);
  if (state.responses.length > 500) state.responses = state.responses.slice(-500);
  return resp;
}

const REPLY_INTENT_LABELS = Object.freeze({
  keep: 'לשמור על השעה הקבועה',
  change: 'לשנות לשעה אחרת',
  extra: 'לקבוע שיעור נוסף',
  cancel: 'לבטל את השיעור',
  choose: 'בחירת שעה פנויה',
  other: 'תשובה כללית (לא זוהתה אוטומטית)',
});

export function replyIntentLabel(intent) {
  return REPLY_INTENT_LABELS[intent] || REPLY_INTENT_LABELS.other;
}

/** Heuristic intent detection for a free-text WhatsApp reply (Hebrew). */
export function parseReplyIntent(text) {
  const t = String(text || '').trim();
  if (!t) return 'other';
  if (/שיעור נוסף|עוד שיעור|שעה נוספת|עוד שעה|עוד פגישה|בנוסף|גם עוד/i.test(t)) return 'extra';
  if (/לבטל|ביטול|תבטל|לא נגיע|לא מגיע|לא נוכל|לא השבוע|לא אפשר|לא מתאים השבוע|לא נצליח/i.test(t)) return 'cancel';
  if (/לשנות|תשנה|שנה את|שינוי|אחרת|אחר|להחליף|החלפה|להזיז|תזיז|מחליף|מחליפה/i.test(t)) return 'change';
  if (/לשמור|שמור|שומר|שומרת|מאשר|מאשרת|מאשרים|מאשרות|מאושר|נשאר|נשארת|בסדר|סבבה|מסכים|מסכימה|אשר|confirm|\bok\b|אוקיי|בטח|(^|\s)כן(\s|$|[.!])/i.test(t)) return 'keep';
  return 'other';
}

function addPendingDecision(stateIn, invite, respFields, conflict, nowMs) {
  const next = clone(stateIn);
  const decId = `dec-${nowMs}-${crypto.randomBytes(3).toString('hex')}`;
  const decision = {
    id: decId,
    inviteToken: invite.token,
    recipientName: invite.recipientName,
    role: invite.role,
    phone: respFields.phone || invite.phone || '',
    studentKey: invite.studentKey,
    studentName: studentDisplayName(invite.studentKey),
    intent: respFields.intent,
    action: respFields.action || respFields.intent,
    text: respFields.text,
    channel: respFields.channel,
    at: respFields.at,
    createdAt: new Date(nowMs).toISOString(),
    status: 'pending',
    conflict: conflict || null,
    note: respFields.note || (conflict && conflict.detail) || '',
  };
  next.decisions = Array.isArray(next.decisions) ? next.decisions : [];
  next.decisions.push(decision);
  if (next.decisions.length > 100) next.decisions = next.decisions.slice(-100);
  const resp = pushResponse(next, { ...respFields, decisionId: decId }, nowMs);
  return { state: next, response: resp, decision };
}

function hasFixedReservation(state, studentKey) {
  return Boolean(fixedReservationForStudent(state, studentKey));
}

/** Apply one reply (WhatsApp / manual / etc.) to one invite. */
function applyReplyToInvite(stateIn, invite, meta) {
  const { nowMs, atIso, text, intent, channel, messageId, phone, actor } = meta;
  const base = {
    channel, intent, text, at: atIso,
    inviteToken: invite.token, recipientName: invite.recipientName, role: invite.role,
    studentKey: invite.studentKey, studentName: studentDisplayName(invite.studentKey),
    phone: phone || invite.phone || '', messageId: messageId || '',
  };
  if (intent === 'keep') {
    const r = confirmHold(stateIn, invite.token, nowMs, { ...(actor || {}), source: channel, skipResponse: true });
    if (r.ok) {
      const b = r.booking || bookingsOfStudent(r.state, invite.studentKey).find((x) => x.kind === 'fixed');
      const next = clone(r.state);
      const resp = pushResponse(next, {
        ...base, status: 'applied', action: 'confirm-hold', date: b?.date || '', start: b?.start || '', end: b?.end || '',
        note: r.unchanged ? 'השעה הקבועה כבר הייתה מאושרת' : 'אושר אוטומטית מהתשובה',
      }, nowMs);
      return { state: next, response: resp };
    }
    const conflictType = r.code || (hasFixedReservation(stateIn, invite.studentKey) ? 'not-available' : 'no-fixed-slot');
    const detail = r.code === 'no-hold' || !hasFixedReservation(stateIn, invite.studentKey)
      ? 'לתלמיד/ה אין שעה קבועה בודדת – אביב יבחר שעה פנויה'
      : `לא ניתן לאשר את השעה הקבועה (${r.error || 'לא זמינה'}) – נדרש סידור ידני`;
    return addPendingDecision(stateIn, invite, { ...base, status: 'pending-approval', action: 'confirm-hold', note: detail }, { type: conflictType, detail }, nowMs);
  }
  if (intent === 'cancel') {
    const mine = bookingsOfStudent(stateIn, invite.studentKey);
    const detail = mine.length
      ? `ביקשו לבטל: ${mine.map((b) => `${israelDayLabel(b.date)} ${shortDateLabel(b.date)} ${b.start}–${b.end}`).join(', ')}`
      : 'ביקשו לבטל (אין כרגע שיעור קבוע לתלמיד/ה)';
    return addPendingDecision(stateIn, invite, { ...base, status: 'pending-approval', action: 'cancel', note: detail }, { type: 'cancel-request', detail: 'בקשת ביטול – נדרש אישור אביב' }, nowMs);
  }
  if (intent === 'change' || intent === 'extra') {
    const mine = bookingsOfStudent(stateIn, invite.studentKey);
    const detail = intent === 'change'
      ? (mine.length ? `ביקשו לשנות את השעה (${mine.map((b) => `${israelDayLabel(b.date)} ${shortDateLabel(b.date)} ${b.start}–${b.end}`).join(', ')}) – נדרש לבחור שעה חדשה` : 'ביקשו שעה אחרת – נדרש לבחור שעה פנויה')
      : (mine.length ? 'ביקשו שיעור נוסף – נדרש לבחור שעה פנויה' : 'ביקשו לקבוע שיעור – נדרש לבחור שעה פנויה');
    return addPendingDecision(stateIn, invite, { ...base, status: 'pending-approval', action: intent, note: detail }, { type: 'needs-placement', detail }, nowMs);
  }
  return addPendingDecision(stateIn, invite, { ...base, status: 'needs-review', action: 'review', note: 'התשובה לא זוהתה אוטומטית – אביב קורא ומחליט' }, { type: 'unrecognized', detail: 'התשובה לא זוהתה אוטומטית – אביב קורא ומחליט' }, nowMs);
}

/** Inbound WhatsApp reply forwarded by a connector (matches the invite by phone). */
export function ingestWhatsAppReply(state, { from, text, at, messageId, channel = 'whatsapp' } = {}, nowMs = Date.now(), req) {
  const phone = normalizePhone(from);
  const t = String(text || '').trim();
  if (!phone) return { ok: false, status: 400, error: 'חסר מספר שולח' };
  if (!t) return { ok: false, status: 400, error: 'חסרה הודעת תשובה' };
  const invites = Object.values(state.invites || {}).filter((inv) => normalizePhone(inv.phone) === phone);
  if (!invites.length) return { ok: false, status: 404, code: 'no-invite', error: 'לא נמצא נמען משויך למספר הזה', phone };
  if (messageId && (state.responses || []).some((r) => r.messageId === messageId)) {
    return { ok: true, duplicate: true, state, results: [] };
  }
  let cur = clone(state);
  const atIso = at && Number.isFinite(Date.parse(at)) ? new Date(at).toISOString() : new Date(nowMs).toISOString();
  const intent = parseReplyIntent(t);
  const results = [];
  for (const invite of invites) {
    const out = applyReplyToInvite(cur, invite, { text: t, intent, atIso, channel, messageId: messageId || '', phone, nowMs, actor: req || { source: channel } });
    cur = out.state;
    results.push(out.response);
  }
  logEvent(cur, channel === 'whatsapp-manual' ? 'manual-reply-recorded' : 'whatsapp-reply', {
    at: new Date(nowMs).toISOString(), actor: channel === 'whatsapp-manual' ? 'admin' : `${channel}:${phone}`, phone, intent, count: results.length, text: t.slice(0, 160),
  });
  return { ok: true, state: cur, results };
}

/** Aviv records a WhatsApp reply he received, when the inbox is not connected to the system. */
export function recordManualReply(state, { token, intent, text } = {}, nowMs = Date.now()) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הנמען לא נמצא' };
  const cleanIntent = ['keep', 'change', 'extra', 'cancel', 'other'].includes(intent) ? intent : parseReplyIntent(text);
  const cleanText = String(text || '').trim().slice(0, 500) || `(נרשם ידנית: ${replyIntentLabel(cleanIntent)})`;
  const out = applyReplyToInvite(clone(state), invite, { text: cleanText, intent: cleanIntent, atIso: new Date(nowMs).toISOString(), channel: 'whatsapp-manual', messageId: '', phone: invite.phone || '', nowMs, actor: { source: 'manual' } });
  logEvent(out.state, 'manual-reply-recorded', { at: new Date(nowMs).toISOString(), actor: 'admin', studentKey: invite.studentKey, recipientName: invite.recipientName, intent: cleanIntent, text: cleanText.slice(0, 160) });
  return { ok: true, state: out.state, response: out.response, decision: out.decision || null };
}

/** Aviv approves or dismisses a pending reply decision; approval updates the schedule. */
export function resolveDecision(state, decisionId, { action = 'approve', date, start, note = '' } = {}, nowMs = Date.now(), actor = 'אביב') {
  const dec = (state.decisions || []).find((d) => d.id === String(decisionId || ''));
  if (!dec) return { ok: false, status: 404, error: 'ההחלטה לא נמצאה' };
  if (dec.status !== 'pending') return { ok: false, status: 409, error: 'ההחלטה כבר טופלה' };
  if (action !== 'approve' && action !== 'apply' && action !== 'dismiss') return { ok: false, status: 400, error: 'פעולה לא מוכרת' };
  const invite = state.invites?.[dec.inviteToken] || null;
  const studentKey = dec.studentKey;
  const nowIso = new Date(nowMs).toISOString();
  let cur = clone(state);
  const finish = (status, applied = null) => {
    const next = clone(cur);
    const d = (next.decisions || []).find((x) => x.id === dec.id);
    d.status = status;
    d.resolvedAt = nowIso;
    d.resolvedBy = actor;
    d.resolutionNote = String(note || '').slice(0, 300);
    d.applied = applied;
    next.responses = (next.responses || []).map((r) => (r.decisionId === dec.id
      ? { ...r, status, resolvedAt: nowIso, resolvedBy: actor, date: applied?.date || r.date || '', start: applied?.start || r.start || '', end: applied?.end || r.end || '' }
      : r));
    logEvent(next, status === 'applied' ? 'decision-approved' : 'decision-dismissed', {
      at: nowIso, actor, studentKey, recipientName: dec.recipientName, decisionId: dec.id, intent: dec.intent,
      date: applied?.date || null, start: applied?.start || null, note: d.resolutionNote,
    });
    return { ok: true, state: next, decision: d, applied };
  };
  if (action === 'dismiss') return finish('dismissed', null);
  if (!invite) return { ok: false, status: 404, error: 'הנמען של ההחלטה לא נמצא בשבוע הנוכחי' };
  const hasSlot = Boolean(date && start);
  const cancelMine = (exceptDate = '', exceptStart = '') => {
    const mine = bookingsOfStudent(cur, studentKey).filter((b) => !(b.date === exceptDate && b.start === exceptStart));
    let count = 0;
    for (const b of mine) {
      const r = adminCancelBooking(cur, studentKey, { date: b.date, start: b.start }, nowMs, actor);
      if (r.ok) { cur = r.state; count += 1; }
    }
    return count;
  };
  const bookAt = () => {
    const r = bookSlot(cur, invite.token, { date, start }, nowMs, { source: 'aviv-decision', decisionId: dec.id, skipResponse: true, skipNotice: true });
    if (!r.ok) return r;
    cur = r.state;
    return { ok: true, booking: r.booking };
  };
  if (dec.intent === 'cancel') {
    const cancelled = cancelMine();
    return finish('applied', { action: 'cancel', cancelled });
  }
  if (dec.intent === 'keep') {
    const r = confirmHold(cur, invite.token, nowMs, { source: 'aviv-decision', decisionId: dec.id, skipResponse: true, skipNotice: true });
    if (r.ok) {
      cur = r.state;
      const b = r.booking || bookingsOfStudent(cur, studentKey).find((x) => x.kind === 'fixed');
      return finish('applied', { action: 'confirm-hold', date: b?.date || '', start: b?.start || '', end: b?.end || '' });
    }
    if (!hasSlot) {
      return { ok: false, status: 409, code: r.code || 'unavailable', error: `${r.error || 'לא ניתן לאשר את השעה הקבועה'} — בחרו שעה פנויה ידנית` };
    }
    const bk = bookAt();
    if (!bk.ok) return bk;
    return finish('applied', { action: 'book-slot', date, start, end: bk.booking.end });
  }
  if (!hasSlot) return { ok: false, status: 400, error: 'צריך לבחור שעה פנויה (יום ושעה) כדי לאשר ולשבץ' };
  if (dec.intent === 'change') cancelMine(date, start);
  const bk = bookAt();
  if (!bk.ok) return bk;
  return finish('applied', { action: dec.intent === 'change' ? 'change' : 'add', date, start, end: bk.booking.end });
}

/** Live replies report for the admin dashboard. */
export function buildRepliesReport(state, nowMs = Date.now()) {
  const responses = Array.isArray(state.responses) ? state.responses : [];
  const decisions = Array.isArray(state.decisions) ? state.decisions : [];
  const pendingDecisions = decisions.filter((d) => d.status === 'pending');
  const invites = Object.values(state.invites || {});
  const entries = invites.map((inv) => {
    const mine = bookingsOfStudent(state, inv.studentKey);
    const fixed = reservationForStudentText(state, inv.studentKey);
    const mineResponses = responses.filter((r) => r.inviteToken === inv.token);
    const last = mineResponses[mineResponses.length - 1] || null;
    const pendingDec = pendingDecisions.filter((d) => d.inviteToken === inv.token).slice(-1)[0] || null;
    const pageResp = mineResponses.filter((r) => (r.channel === 'page' || r.channel === 'admin') && r.status === 'applied').slice(-1)[0] || null;
    const appliedAny = mineResponses.filter((r) => r.status === 'applied').slice(-1)[0] || null;
    let status = 'not-answered';
    let intent = '';
    let channel = '';
    let at = '';
    let detail = '';
    let pendingDecisionId = null;
    if (mine.length) {
      status = 'answered';
      const waApplied = appliedAny && (appliedAny.channel === 'whatsapp' || appliedAny.channel === 'whatsapp-manual') ? appliedAny : null;
      channel = waApplied ? waApplied.channel : (pageResp ? pageResp.channel : 'page');
      if (mine.length > 1) intent = 'extra';
      else if (mine.some((b) => b.kind === 'fixed')) intent = 'keep';
      else intent = fixed.kind !== 'none' ? 'change' : 'choose';
      if (waApplied && ['extra', 'change', 'cancel', 'keep'].includes(waApplied.intent) && !(waApplied.intent === 'keep' && !mine.some((b) => b.kind === 'fixed'))) intent = waApplied.intent;
      at = pageResp?.at || mine.map((b) => b.createdAt).sort().slice(-1)[0] || '';
      detail = mine.slice().sort((a, b) => a.startMs - b.startMs).map((b) => `${israelDayLabel(b.date)} ${shortDateLabel(b.date)} ${b.start}–${b.end}`).join(' + ');
      if (pendingDec && Date.parse(pendingDec.at || pendingDec.createdAt || '') >= Date.parse(at || 0)) {
        status = 'awaiting-aviv';
        intent = pendingDec.intent;
        channel = pendingDec.channel;
        at = pendingDec.at || pendingDec.createdAt;
        pendingDecisionId = pendingDec.id;
        detail = `${detail} · בקשה חדשה: ${replyIntentLabel(pendingDec.intent)}`;
      }
    } else if (pendingDec) {
      status = 'awaiting-aviv';
      intent = pendingDec.intent;
      channel = pendingDec.channel;
      at = pendingDec.at || pendingDec.createdAt;
      pendingDecisionId = pendingDec.id;
      detail = pendingDec.conflict?.detail || pendingDec.note || '';
    } else if (last) {
      status = last.status === 'applied' ? 'answered' : (last.status === 'dismissed' ? 'dismissed' : 'awaiting-aviv');
      intent = last.intent;
      channel = last.channel;
      at = last.at;
      detail = last.note || last.text || '';
    }
    return {
      token: inv.token, recipientName: inv.recipientName, role: inv.role, phone: inv.phone || '', tone: inv.tone || 'standard',
      studentKey: inv.studentKey, studentName: studentDisplayName(inv.studentKey), fixed,
      status, intent, intentLabel: intent ? replyIntentLabel(intent) : '', channel, at, detail, pendingDecisionId,
      replies: mineResponses.slice(-5).map((r) => ({ id: r.id, at: r.at, channel: r.channel, intent: r.intent, status: r.status, text: r.text || '', date: r.date || '', start: r.start || '', end: r.end || '' })),
    };
  });
  const counts = {
    total: entries.length,
    answered: entries.filter((e) => e.status === 'answered').length,
    awaiting: entries.filter((e) => e.status === 'awaiting-aviv').length,
    notAnswered: entries.filter((e) => e.status === 'not-answered').length,
    dismissed: entries.filter((e) => e.status === 'dismissed').length,
    whatsappReplies: responses.filter((r) => r.channel === 'whatsapp' || r.channel === 'whatsapp-manual').length,
    pendingDecisions: pendingDecisions.length,
  };
  const report = {
    generatedAt: new Date(nowMs).toISOString(), date: israelDateStr(nowMs), weekLabel: state.config?.weekLabel || '',
    whatsappInbox: {
      available: false,
      note: 'תשובות בוואטסאפ האישי של אביב אינן נגישות למערכת: השולח המחובר יודע רק לשלוח לצ\'אט של אביב ואין לו ממשק קריאת הודעות נכנסות. החלופות: בחירות בדף הקישור האישי (נקלטות אוטומטית), רישום תשובה מוואטסאפ ידנית בלוח הבקרה, או חיבור webhook רשמי/בוט ייעודי בעתיד.',
    },
    counts, entries, pendingDecisions, decisions: decisions.slice(-20).reverse(),
    responses: responses.slice(-50).reverse().map((r) => ({ id: r.id, at: r.at, channel: r.channel, recipientName: r.recipientName, studentName: r.studentName, intent: r.intent, status: r.status, text: r.text || '', date: r.date || '', start: r.start || '', end: r.end || '' })),
  };
  report.digest = buildRepliesDigest(report, nowMs);
  return report;
}

/** WhatsApp summary for Aviv: who answered, what they chose, who has not answered. */
export function buildRepliesDigest(report, nowMs = Date.now()) {
  const c = report.counts;
  const lines = ['📥 *תשובות הורים ותלמידים – סיכום חי*'];
  lines.push(`🗓️ ${israelDayLabel(report.date)} ${shortDateLabel(report.date)} · ${israelTimeLabel(nowMs)}${report.weekLabel ? ` · ${report.weekLabel}` : ''}`);
  lines.push('');
  lines.push(`📊 ענו: ${c.answered} מתוך ${c.total} · ממתינים להחלטת אביב: ${c.awaiting} · טרם ענו: ${c.notAnswered}`);
  const answered = report.entries.filter((e) => e.status === 'answered');
  lines.push('');
  lines.push(`✅ *ענו (${answered.length})*`);
  if (!answered.length) lines.push('• עדיין אין תשובות');
  for (const e of answered) {
    const via = e.channel === 'whatsapp' ? 'בוואטסאפ' : e.channel === 'whatsapp-manual' ? 'וואטסאפ (נרשם ידנית)' : e.channel === 'admin' ? 'הוזן ידנית' : 'דרך הדף';
    lines.push(`• *${e.recipientName} → ${e.studentName}* · ${e.intentLabel} (${via})${e.at ? ` · ${fmtWhenIL(e.at)}` : ''}${e.detail ? ` · ${e.detail}` : ''}`);
  }
  lines.push('');
  lines.push(`⚠️ *ממתין להחלטת אביב (${report.pendingDecisions.length})*`);
  if (!report.pendingDecisions.length) lines.push('• אין');
  for (const d of report.pendingDecisions) {
    const what = d.intent === 'other' ? 'תשובה כללית' : replyIntentLabel(d.intent);
    lines.push(`• *${d.recipientName} → ${d.studentName}* · ${what} · ${fmtWhenIL(d.at || d.createdAt)}${d.text ? ` · "${d.text.slice(0, 120)}"` : ''}`);
    lines.push(`  ↳ ${d.conflict?.detail || d.note || 'נדרש סידור ידני'}`);
  }
  const silent = report.entries.filter((e) => e.status === 'not-answered');
  lines.push('');
  lines.push(`⏳ *טרם ענו (${silent.length})*`);
  if (!silent.length) lines.push('• כולם ענו 🎉');
  for (const e of silent) lines.push(`• ${e.recipientName} → ${e.studentName}${e.phone ? '' : ' (אין מספר)'}`);
  lines.push('');
  lines.push('📝 החלטות אביב (אישור/דחייה) מתבצעות בלוח הבקרה והלו״ז מתעדכן בהתאם.');
  return lines.join('\n');
}

/** Feed for Muse: responses since a timestamp + pending/resolved decisions. */
export function buildRepliesFeed(state, { since = '' } = {}, nowMs = Date.now()) {
  const sinceMs = Date.parse(since || '');
  const report = buildRepliesReport(state, nowMs);
  const all = Array.isArray(state.responses) ? state.responses : [];
  const responses = (Number.isFinite(sinceMs) ? all.filter((r) => Date.parse(r.at || r.createdAt || '') > sinceMs) : all).map((r) => ({
    id: r.id, at: r.at, channel: r.channel, inviteToken: r.inviteToken, recipientName: r.recipientName, studentKey: r.studentKey, studentName: r.studentName, role: r.role,
    intent: r.intent, intentLabel: replyIntentLabel(r.intent), status: r.status, text: r.text || '', date: r.date || '', start: r.start || '', end: r.end || '', decisionId: r.decisionId || '', note: r.note || '',
  }));
  return {
    ok: true, generatedAt: new Date(nowMs).toISOString(), date: israelDateStr(nowMs), weekLabel: state.config?.weekLabel || '',
    counts: report.counts, responses, pendingDecisions: report.pendingDecisions, decisions: report.decisions,
    entries: report.entries.map((e) => ({ token: e.token, recipientName: e.recipientName, studentName: e.studentName, status: e.status, intent: e.intent, intentLabel: e.intentLabel, channel: e.channel, at: e.at, detail: e.detail })),
    digest: report.digest, whatsappInbox: report.whatsappInbox,
  };
}

/* ------------------- engagement, daily report & reminders ------------------ */

function fmtWhenIL(iso) {
  const ms = Date.parse(iso || '');
  if (!Number.isFinite(ms)) return '';
  const p = ilParts(ms);
  return `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')} ${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
}

/** Human description of the student's fixed slot / family window (for reports). */
export function reservationForStudentText(state, studentKey) {
  const hold = (state.holds || []).find((h) => h.studentKey === studentKey);
  if (hold) {
    const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === hold.weekday) || null;
    return { kind: 'hold', weekday: hold.weekday, start: hold.start, end: hold.end, label: '', date, text: `יום ${DAY_NAMES_HE[hold.weekday]} · ${hold.start}–${hold.end}` };
  }
  const blk = (state.priorityBlocks || []).find((b) => (b.studentKeys || []).includes(studentKey));
  if (blk) {
    const date = (state.config.dates || []).find((d) => weekdayOfDate(d) === blk.weekday) || null;
    return {
      kind: 'block', weekday: blk.weekday, start: blk.start, end: blk.end, label: blk.label || '', date,
      text: `יום ${DAY_NAMES_HE[blk.weekday]} · ${blk.start}–${blk.end}${blk.label ? ` (חלון המשפחה – ${blk.label})` : ''}`,
    };
  }
  return { kind: 'none', text: 'אין שעה קבועה' };
}

/** Record that a recipient opened their personal link (throttled to one save per 5 min). */
export function recordInviteView(state, token, nowMs = Date.now(), req) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הקישור אינו תקין או שפג תוקפו', state };
  const lastMs = Date.parse(invite.lastViewedAt || '');
  if (invite.firstViewedAt && Number.isFinite(lastMs) && nowMs - lastMs < 5 * 60 * 1000) {
    return { ok: true, unchanged: true, state };
  }
  const next = clone(state);
  const inv = next.invites[invite.token];
  const nowIso = new Date(nowMs).toISOString();
  inv.viewCount = (Number(inv.viewCount) || 0) + 1;
  inv.lastViewedAt = nowIso;
  if (!inv.firstViewedAt) {
    inv.firstViewedAt = nowIso;
    logEvent(next, 'invite-opened', { at: nowIso, actor: actorOf(inv, req), studentKey: inv.studentKey, recipientName: inv.recipientName });
  }
  return { ok: true, state: next, firstView: !invite.firstViewedAt };
}

/** Admin marks an invite as sent (or clears the mark) after sending it manually from WhatsApp. */
export function markInviteSent(state, token, { sent = true, at = null } = {}, nowMs = Date.now()) {
  const invite = state.invites?.[String(token || '')];
  if (!invite) return { ok: false, status: 404, error: 'הנמען לא נמצא' };
  const next = clone(state);
  const inv = next.invites[invite.token];
  if (sent) {
    const when = at && Number.isFinite(Date.parse(at)) ? new Date(at) : new Date(nowMs);
    inv.sentAt = when.toISOString();
  } else {
    inv.sentAt = null;
  }
  logEvent(next, sent ? 'invite-marked-sent' : 'invite-marked-unsent', {
    at: new Date(nowMs).toISOString(), actor: 'admin', studentKey: inv.studentKey, recipientName: inv.recipientName,
  });
  return { ok: true, state: next };
}

/** Live list: who has not confirmed / booked yet (with message-sent time & link-open info). */
export function buildPendingReport(state, nowMs = Date.now(), { linkBase = DEFAULT_PUBLIC_BASE } = {}) {
  const base = String(linkBase).replace(/\/+$/, '');
  const invites = Object.values(state.invites || {});
  const entries = invites.map((inv) => {
    const mine = bookingsOfStudent(state, inv.studentKey);
    const fixed = reservationForStudentText(state, inv.studentKey);
    const sentAt = inv.sentAt || null;
    const firstViewedAt = inv.firstViewedAt || null;
    const lastViewedAt = inv.lastViewedAt || null;
    const viewCount = Number(inv.viewCount) || 0;
    const reminders = Array.isArray(inv.reminders) ? inv.reminders : [];
    let status = 'pending';
    if (mine.length) status = mine.some((b) => b.kind === 'fixed') ? 'confirmed' : 'booked-other';
    return {
      token: inv.token,
      recipientName: inv.recipientName,
      role: inv.role,
      phone: inv.phone || '',
      tone: inv.tone || 'standard',
      studentKey: inv.studentKey,
      studentName: studentDisplayName(inv.studentKey),
      fixed,
      status,
      sentAt,
      firstViewedAt,
      lastViewedAt,
      viewCount,
      linkOpened: Boolean(firstViewedAt || viewCount > 0),
      lastReminderAt: inv.lastReminderAt || reminders[reminders.length - 1]?.at || null,
      reminderCount: reminders.length,
      bookings: mine.map((b) => ({ date: b.date, start: b.start, end: b.end, kind: b.kind })),
      link: `${base}/booking.html?t=${encodeURIComponent(inv.token)}`,
    };
  });
  const pending = entries.filter((e) => e.status === 'pending');
  const done = entries.filter((e) => e.status !== 'pending');
  const counts = {
    total: entries.length,
    booked: done.length,
    pending: pending.length,
    opened: pending.filter((e) => e.sentAt && e.linkOpened).length,
    openedTotal: pending.filter((e) => e.linkOpened).length,
    notOpened: pending.filter((e) => e.sentAt && !e.linkOpened).length,
    notMarkedSent: pending.filter((e) => !e.sentAt).length,
    reminded: pending.filter((e) => e.lastReminderAt).length,
  };
  const report = {
    date: israelDateStr(nowMs),
    generatedAt: new Date(nowMs).toISOString(),
    weekLabel: state.config?.weekLabel || '',
    status: state.status,
    counts, pending, done, entries,
  };
  report.digest = buildDailyPendingDigest(state, report, nowMs);
  return report;
}

/** WhatsApp digest for Aviv: who has not confirmed yet, when the message was sent, was the link opened. */
export function buildDailyPendingDigest(state, report, nowMs = Date.now()) {
  const c = report.counts;
  const lines = [];
  lines.push('🔔 *דוח יומי – מי עוד לא אישר את השעה*');
  lines.push(`🗓️ ${israelDayLabel(report.date)}, ${shortDateLabel(report.date)} · ${israelTimeLabel(nowMs)}${report.weekLabel ? ` · ${report.weekLabel}` : ''}`);
  lines.push('');
  lines.push(`📊 סה״כ נמענים: ${c.total} · אישרו/קבעו: ${c.booked} · טרם אישרו: ${c.pending}`);
  if (c.pending) {
    lines.push(`👀 מתוך הטרם: פתחו קישור ${c.openedTotal} · לא פתחו ${c.notOpened} · הודעה טרם סומנה כנשלחה ${c.notMarkedSent}${c.reminded ? ` · נשלחה תזכורת ${c.reminded}` : ''}`);
  }
  lines.push('');
  lines.push(`⏳ *טרם אישרו (${c.pending})*`);
  if (!c.pending) lines.push('• כולם אישרו 🎉');
  for (const e of report.pending) {
    const who = `${e.recipientName} (${e.role === 'student' ? 'תלמיד/ה' : 'הורה'}) → ${e.studentName}`;
    const fixedTxt = e.fixed?.kind === 'none' ? 'אין שעה קבועה' : e.fixed.text;
    const sentTxt = e.sentAt ? fmtWhenIL(e.sentAt) : 'טרם סומנה כנשלחה';
    let linkTxt;
    if (e.linkOpened) {
      const n = e.viewCount || 1;
      linkTxt = `נפתח ✅ (${n}${n === 1 ? ' פעם' : ' פעמים'}, אחרון ${fmtWhenIL(e.lastViewedAt || e.firstViewedAt)})`;
    } else {
      linkTxt = e.sentAt ? 'לא נפתח ❌' : 'טרם נשלחה';
    }
    const remTxt = e.lastReminderAt ? ` · תזכורת אחרונה: ${fmtWhenIL(e.lastReminderAt)}` : '';
    const phoneTxt = e.phone ? '' : ' · ⚠️ אין מספר';
    lines.push(`• *${who}* · שעה קבועה: ${fixedTxt} · הודעה נשלחה: ${sentTxt} · קישור: ${linkTxt}${remTxt}${phoneTxt}`);
  }
  if (report.done.length) {
    lines.push('');
    lines.push(`✅ *אישרו/קבעו (${report.done.length})*`);
    for (const e of report.done) {
      const kind = e.status === 'confirmed' ? 'שעה קבועה' : 'שעה אחרת';
      const list = e.bookings.map((b) => `${israelDayLabel(b.date)} ${shortDateLabel(b.date)} ${b.start}–${b.end}`).join(' + ');
      lines.push(`• ${e.recipientName} → ${e.studentName}: ${list} (${kind})`);
    }
  }
  lines.push('');
  lines.push('📝 תזכורת תישלח רק אחרי אישור שלך בלוח הבקרה.');
  return lines.join('\n');
}

/** Store one snapshot of the daily report per Israel day, from config.dailyReportHour onward. */
export function ensureDailyReport(state, nowMs = Date.now(), { force = false } = {}) {
  const date = israelDateStr(nowMs);
  const p = ilParts(nowMs);
  const dueHour = Number.isFinite(Number(state.config?.dailyReportHour)) ? Number(state.config.dailyReportHour) : 8;
  const reports = Array.isArray(state.dailyReports) ? state.dailyReports : [];
  const existing = reports.find((r) => r.date === date) || null;
  if (existing && !force) return { ok: true, created: false, report: existing, state };
  if (!force && p.hour < dueHour) return { ok: true, created: false, notDue: true, dueHour, report: existing, state };
  if ((state.status !== 'open' || !Object.keys(state.invites || {}).length) && !force) {
    return { ok: true, created: false, skipped: 'no-open-invites', report: existing, state };
  }
  const live = buildPendingReport(state, nowMs);
  const snapshot = {
    date, generatedAt: live.generatedAt, weekLabel: live.weekLabel,
    counts: live.counts, pending: live.pending, done: live.done, digest: live.digest,
  };
  const next = clone(state);
  next.dailyReports = (Array.isArray(next.dailyReports) ? next.dailyReports : []).filter((r) => r.date !== date);
  next.dailyReports.push(snapshot);
  if (next.dailyReports.length > 30) next.dailyReports = next.dailyReports.slice(-30);
  logEvent(next, 'daily-report', { at: live.generatedAt, actor: 'system', date, pending: live.counts.pending, booked: live.counts.booked });
  return { ok: true, created: true, report: snapshot, state: next };
}

/** Reminder text for one pending invite (used only after Aviv approves it). */
export function buildReminderMessage(state, invite, { linkBase = DEFAULT_PUBLIC_BASE, nowMs = Date.now() } = {}) {
  const link = `${String(linkBase).replace(/\/+$/, '')}/booking.html?t=${encodeURIComponent(invite.token)}`;
  const student = studentDisplayName(invite.studentKey);
  const name = invite.recipientName;
  const lines = ['⏰ *Lamdaa · תזכורת קטנה לגבי השיעור של ' + student + '*', '', `היי ${name}, רק מזכירה בעדינות 🙂`, ''];
  const res = fixedReservationForStudent(state, invite.studentKey);
  const activeFixed = Boolean(res) && fixedStillReservedByStudent(state, invite.studentKey, res, nowMs);
  if (activeFixed) {
    const isBlock = res.kind === 'block';
    const isSingle = !isBlock || res.studentKeys.length === 1;
    const kidsLine = isSingle ? '' : `👧 ${joinHebrew(res.studentKeys.map((k) => studentDisplayName(k)))}`;
    const lessonsInWindow = Math.max(1, Math.round((toMin(res.end) - toMin(res.start)) / (Number(state.config?.lessonMinutes) || 60)));
    const slotLine = `🗓️ ${kidsLine ? `${kidsLine} · ` : ''}${israelDayLabel(res.date)}, ${shortDateLabel(res.date)} · ${res.start}–${res.end}${lessonsInWindow > 1 ? ` (${lessonsInWindow} שיעורים רצופים)` : ''}`;
    const deadlineMs = Date.parse(state.config?.priorityUntil || '');
    const deadlineLabel = Number.isFinite(deadlineMs) ? formatDeadline(deadlineMs) : '';
    lines.push(`📚 השיעור של ${student}`, '');
    lines.push(`יש לכם כבר שעה קבועה: ${israelDayLabel(res.date)} ${res.start}–${res.end}.`);
    lines.push('היא שמורה לכם. הקישור הזה הוא רק אם תרצו לשנות שעה השבוע או להוסיף שיעור.');
    lines.push(slotLine, deadlineLabel ? `🔒 השעה הקבועה שמורה לכם עד ${deadlineLabel}` : '', '');
    lines.push('עוד לא קיבלנו אישור — אפשר לאשר בקליק כאן:', `👉 ${link}`);
    lines.push('רוצות לשנות שעה או להוסיף שיעור? גם בקישור.', '');
  } else {
    lines.push(`עוד לא נבחרה שעה לשיעור של ${student} השבוע.`, 'אפשר לבחור שעה פנויה בקליק כאן:', `👉 ${link}`, '');
  }
  lines.push('אם משהו לא מסתדר — פשוט כתבו לי כאן ואעזור בשמחה.', '', 'תודה! 🌿', 'Lamdaa');
  return lines.filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== '')).join('\n');
}

/** Prepare a reminder batch ONLY after Aviv's explicit approval. Nothing is sent by the server. */
export function approveReminders(state, { tokens = [], approve = false, approvedBy = 'אביב', linkBase = DEFAULT_PUBLIC_BASE } = {}, nowMs = Date.now()) {
  if (approve !== true) return { ok: false, status: 400, code: 'approval-required', error: 'שליחת תזכורת דורשת אישור מפורש של אביב' };
  const cleanTokens = [...new Set((Array.isArray(tokens) ? tokens : []).map((t) => String(t || '').trim()).filter(Boolean))];
  if (!cleanTokens.length) return { ok: false, status: 400, error: 'לא נבחרו נמענים לתזכורת' };
  const base = String(linkBase).replace(/\/+$/, '');
  const items = [];
  const skipped = [];
  for (const token of cleanTokens) {
    const inv = state.invites?.[token];
    if (!inv) { skipped.push({ token, reason: 'not-found' }); continue; }
    if (bookingsOfStudent(state, inv.studentKey).length) {
      skipped.push({ token, recipientName: inv.recipientName, studentName: studentDisplayName(inv.studentKey), reason: 'already-booked' });
      continue;
    }
    const message = buildReminderMessage(state, inv, { linkBase: base, nowMs });
    const phone = inv.phone || '';
    const waLink = phone
      ? `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;
    items.push({
      token, recipientName: inv.recipientName, role: inv.role, phone,
      studentKey: inv.studentKey, studentName: studentDisplayName(inv.studentKey), message, waLink, sentAt: null,
    });
  }
  if (!items.length) return { ok: false, status: 409, error: 'כל הנמענים שנבחרו כבר אישרו או קבעו שיעור' };
  const next = clone(state);
  const batch = {
    id: `rem-${nowMs}-${crypto.randomBytes(3).toString('hex')}`,
    at: new Date(nowMs).toISOString(),
    approvedBy: String(approvedBy || 'אביב').slice(0, 40),
    status: 'approved', items, skipped,
  };
  next.reminderBatches = Array.isArray(next.reminderBatches) ? next.reminderBatches : [];
  next.reminderBatches.push(batch);
  if (next.reminderBatches.length > 30) next.reminderBatches = next.reminderBatches.slice(-30);
  logEvent(next, 'reminders-approved', { at: batch.at, actor: batch.approvedBy, tokens: items.map((i) => i.token), count: items.length });
  return { ok: true, state: next, batch };
}

/** Mark approved reminders as actually sent from WhatsApp (manual action by Aviv). */
export function markReminderSent(state, { tokens = [], batchId = '' } = {}, nowMs = Date.now()) {
  const batch = batchId ? (state.reminderBatches || []).find((b) => b.id === batchId) : null;
  const source = Array.isArray(tokens) && tokens.length ? tokens : (batch ? batch.items.map((i) => i.token) : []);
  const cleanTokens = [...new Set(source.map((t) => String(t || '').trim()).filter(Boolean))];
  if (!cleanTokens.length) return { ok: false, status: 400, error: 'לא נבחרו נמענים' };
  const next = clone(state);
  const atIso = new Date(nowMs).toISOString();
  let count = 0;
  for (const token of cleanTokens) {
    const inv = next.invites?.[token];
    if (!inv) continue;
    inv.reminders = Array.isArray(inv.reminders) ? inv.reminders : [];
    inv.reminders.push({ at: atIso, batchId: batchId || '' });
    inv.lastReminderAt = atIso;
    if (batchId) {
      const b = (next.reminderBatches || []).find((x) => x.id === batchId);
      const item = b?.items?.find((i) => i.token === token);
      if (item) item.sentAt = atIso;
    }
    count += 1;
  }
  if (!count) return { ok: false, status: 404, error: 'הנמענים לא נמצאו' };
  logEvent(next, 'reminders-marked-sent', { at: atIso, actor: 'admin', tokens: cleanTokens, batchId: batchId || '' });
  return { ok: true, state: next, count };
}

export { formatDeadline, holdSummaryForStudent, blockSummaryForStudent };
