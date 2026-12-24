// End-to-end tests for the weekly lesson booking (server + storage + API).
// Runs a local server on a temp data dir; never touches production D1.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { ilLocalToUtcMs } from '../server/booking.js';

/* ---------- local mocks: WhatsApp notice receiver + Google Calendar API ---------- */
const notifyLog = [];
const gcalLog = [];
let gcalSeq = 0;
function readBody(request) {
  return new Promise((resolve) => {
    let raw = '';
    request.on('data', (c) => { raw += c; });
    request.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); } });
  });
}
const notifyServer = http.createServer(async (request, response) => {
  const body = await readBody(request);
  notifyLog.push({ at: new Date().toISOString(), text: body.text || '' });
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ ok: true }));
});
const gcalServer = http.createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  const body = await readBody(request);
  if (url.pathname === '/token') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ access_token: 'mock-access-token', expires_in: 3600, token_type: 'Bearer' }));
    return;
  }
  const m = url.pathname.match(/^\/calendar\/v3\/calendars\/([^/]+)\/events(?:\/([^/]+))?$/);
  if (!m) { response.writeHead(404); response.end('{}'); return; }
  const calendarId = decodeURIComponent(m[1]);
  const eventId = m[2] ? decodeURIComponent(m[2]) : '';
  const auth = String(request.headers.authorization || '');
  if (request.method === 'POST') {
    gcalSeq += 1;
    const id = `mock-evt-${gcalSeq}`;
    gcalLog.push({ op: 'create', calendarId, auth, eventId: id, body });
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ id, htmlLink: `https://calendar.google.com/calendar/event?eid=${id}`, ...body }));
    return;
  }
  if (request.method === 'PATCH') {
    gcalLog.push({ op: 'update', calendarId, auth, eventId, body });
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ id: eventId, htmlLink: `https://calendar.google.com/calendar/event?eid=${eventId}`, ...body }));
    return;
  }
  if (request.method === 'DELETE') {
    gcalLog.push({ op: 'delete', calendarId, auth, eventId });
    response.writeHead(204);
    response.end();
    return;
  }
  response.writeHead(405); response.end('{}');
});
await new Promise((resolve) => notifyServer.listen(0, '127.0.0.1', resolve));
await new Promise((resolve) => gcalServer.listen(0, '127.0.0.1', resolve));
const NOTIFY_URL = `http://127.0.0.1:${notifyServer.address().port}/send`;
const GCAL_BASE = `http://127.0.0.1:${gcalServer.address().port}`;

const PORT = 3987;
const BASE = `http://127.0.0.1:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'lamdaa-booking-test-'));
const ENV = {
  ...process.env,
  PORT: String(PORT),
  DATA_DIR,
  NODE_ENV: 'development',
  ADMIN_USERNAME: 'tester',
  ADMIN_PASSWORD: 'test-password-123',
  ADMIN_SESSION_SECRET: 'test-admin-session-secret-0123456789abcdef0123456789abcdef',
  AUTH_TOKEN_SECRET: 'test-auth-token-secret-0123456789abcdef0123456789abcdef',
  BOOKING_NOTIFY_URL: NOTIFY_URL,
  BOOKING_NOTICE_TEST: '1',
  GOOGLE_CALENDAR_API_BASE: `${GCAL_BASE}/calendar/v3`,
  GOOGLE_OAUTH_TOKEN_URL: `${GCAL_BASE}/token`,
  GOOGLE_CLIENT_ID: 'test-google-client-id',
  GOOGLE_CLIENT_SECRET: 'test-google-client-secret',
  GOOGLE_REFRESH_TOKEN: 'test-google-refresh-token',
  GOOGLE_CALENDAR_ID: 'avivashke95@gmail.com',
  BOOKING_CALENDAR_TEST: '1',
};
delete ENV.CLOUDFLARE_ACCOUNT_ID;

const results = [];
function pass(name) { results.push({ name, ok: true }); console.log(`  PASS  ${name}`); }

async function req(method, url, { token, body, headers } = {}) {
  const res = await fetch(`${BASE}${url}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(headers || {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data = {};
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}

function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}
function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
function todayIL() {
  const p = {};
  for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date())) p[x.type] = x.value;
  return `${p.year}-${p.month}-${p.day}`;
}
function dd(dateStr) { return `${dateStr.slice(8, 10)}/${dateStr.slice(5, 7)}`; }

const server = spawn(process.execPath, ['server/index.js'], { cwd: process.cwd(), env: ENV, stdio: ['ignore', 'pipe', 'pipe'] });
let serverLog = '';
server.stdout.on('data', (d) => { serverLog += d.toString(); });
server.stderr.on('data', (d) => { serverLog += d.toString(); });

async function waitHealth() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const r = await fetch(`${BASE}/api/health`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`server did not start\n${serverLog}`);
}
function cleanup() {
  try { server.kill(); } catch {}
  try { notifyServer.close(); } catch {}
  try { gcalServer.close(); } catch {}
  try { fs.rmSync(DATA_DIR, { recursive: true, force: true }); } catch {}
}

try {
  await waitHealth();
  console.log('Server up on', BASE, '· data:', DATA_DIR);

  /* ---------------------------- admin login ---------------------------- */
  const login = await req('POST', '/api/auth/admin/login', { body: { username: 'tester', password: 'test-password-123' } });
  assert.equal(login.status, 200);
  const admin = login.data.token;
  pass('admin login');

  assert.equal((await req('GET', '/api/admin/lesson-booking')).status, 401);
  pass('admin endpoints require auth');

  /* --------------------------- approved defaults ----------------------- */
  const init = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(init.status, 200);
  assert.equal(init.data.state.status, 'draft');
  assert.equal(init.data.state.config.lessonMinutes, 60);
  assert.equal(init.data.state.config.priorityWindowHours, null, 'priority window must stay open (not guessed)');
  assert.equal(init.data.state.config.changeCutoffHours, 24);
  assert.deepEqual(init.data.state.config.hours['0'], { start: '16:30', end: '19:00' });
  assert.deepEqual(init.data.state.config.hours['5'], { start: '09:00', end: '15:30' });
  assert.equal(init.data.state.hours, undefined);
  const holds0 = init.data.state.holds;
  assert.ok(holds0.some((h) => h.studentKey === 'MILA' && h.weekday === 3 && h.start === '16:30' && h.end === '17:30'));
  assert.ok(holds0.some((h) => h.studentKey === 'MIA_SHIRAN' && h.weekday === 4 && h.start === '16:30' && h.end === '17:30'));
  assert.equal(holds0.length, 2);
  const blocks0 = init.data.state.priorityBlocks;
  assert.ok(blocks0.some((b) => b.label === 'נורית' && b.weekday === 1 && b.start === '17:00' && b.end === '19:00' && b.studentKeys.includes('HADAR') && b.studentKeys.includes('MAAYAN')));
  assert.ok(blocks0.some((b) => b.label === 'חופית' && b.weekday === 5 && b.start === '10:00' && b.end === '13:00' && ['BARRY', 'GEFEN', 'SHAKED'].every((k) => b.studentKeys.includes(k))));
  assert.equal(blocks0.length, 2);
  pass('approved defaults: 60-min lesson, Sun–Thu 16:30–19:00, Fri 09:00–15:30, final holds (MILA Wed 16:30, MIA_SHIRAN Thu 16:30) & family windows (Norit Mon 17–19, Chofit Fri 10–13); priority window still open');

  /* ---------------------- Friday & validation rules -------------------- */
  const badFriday = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { hours: { 5: { start: '09:00', end: '16:00' } } } } });
  assert.equal(badFriday.status, 400);
  assert.match(badFriday.data.error, /15:30/);
  pass('Friday window cannot end after 15:30');

  const badLesson = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { lessonMinutes: null } } });
  assert.equal(badLesson.status, 400);
  pass('lesson length cannot be saved empty');

  /* ------------------ find next Sunday dates for tests ----------------- */
  const today = todayIL();
  let sunday = addDays(today, 1);
  while (weekdayOf(sunday) !== 0) sunday = addDays(sunday, 1);
  const dates = [0, 1, 2, 3, 4, 5].map((i) => addDays(sunday, i)); // Sun..Fri
  const mon = dates[1];
  const tue = dates[2];
  const wed = dates[3];
  const thu = dates[4];
  const fri = dates[5];

  /* ------------- open week is blocked until priority window ------------ */
  const cfg0 = await req('PUT', '/api/admin/lesson-booking/config', {
    token: admin,
    body: {
      config: { weekLabel: 'שבוע בדיקה', dates },
      holds: [
        { studentKey: 'MILA', weekday: 3, start: '17:00', end: '18:00' },
        { studentKey: 'MIA_SHIRAN', weekday: 4, start: '16:30', end: '17:30' },
        { studentKey: 'YULI', weekday: 5, start: '14:00', end: '15:00' },
      ],
      priorityBlocks: [
        { label: 'נורית', studentKeys: ['HADAR', 'MAAYAN'], weekday: 1, start: '17:00', end: '19:00' },
        { label: 'חופית', studentKeys: ['BARRY', 'GEFEN', 'SHAKED'], weekday: 5, start: '10:00', end: '13:00' },
      ],
    },
  });
  assert.equal(cfg0.status, 200, JSON.stringify(cfg0.data));
  const noWindow = await req('POST', '/api/admin/lesson-booking/open-week', { token: admin, body: { dates } });
  assert.equal(noWindow.status, 400);
  assert.match(noWindow.data.error, /חלון העדיפות/);
  pass('opening a week is blocked while the priority window duration is not set (24/48/72 pending)');

  const win = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { priorityWindowHours: 48 } } });
  assert.equal(win.status, 200, JSON.stringify(win.data));

  const slotsMon = cfg0.data.board.slots.filter((s) => s.date === mon).map((s) => s.start);
  assert.deepEqual(slotsMon, ['16:30', '17:00', '17:30', '18:00']);
  const friSlots = cfg0.data.board.slots.filter((s) => s.date === fri);
  assert.deepEqual(friSlots.map((s) => s.start), ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30']);
  assert.equal(friSlots.at(-1).end, '15:30');
  pass('slots: Sun–Thu 16:30–18:00 starts, Friday 09:00–14:30 starts, last lesson ends 15:30');

  /* --------------------------- open the week --------------------------- */
  const opened = await req('POST', '/api/admin/lesson-booking/open-week', {
    token: admin, body: { dates, weekLabel: 'שבוע בדיקה', openedAt: new Date().toISOString() },
  });
  assert.equal(opened.status, 200, JSON.stringify(opened.data));
  assert.equal(opened.data.state.status, 'open');
  pass('week opens once duration is configured');

  /* ---------------------------- recipients ------------------------------ */
  const mkInvite = async (invite) => {
    const r = await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'upsert', invite } });
    assert.equal(r.status, 200, JSON.stringify(r.data));
    return r.data.invite.token;
  };
  const norit = await mkInvite({ studentKey: 'MAAYAN', recipientName: 'נורית', role: 'parent', phone: '054-736-5335' });
  const hadar = await mkInvite({ studentKey: 'HADAR', recipientName: 'נורית', role: 'parent', phone: '054-736-5335' });
  const shiran = await mkInvite({ studentKey: 'MIA_SHIRAN', recipientName: 'שירן', role: 'parent', phone: '054-222-9091' });
  const shir = await mkInvite({ studentKey: 'MILA', recipientName: 'שיר', role: 'parent', phone: '054-818-7818' });
  const chofitG = await mkInvite({ studentKey: 'GEFEN', recipientName: 'חופית', role: 'parent', phone: '054-676-2225' });
  const chofitB = await mkInvite({ studentKey: 'BARRY', recipientName: 'חופית', role: 'parent', phone: '054-676-2225' });
  const chofitS = await mkInvite({ studentKey: 'SHAKED', recipientName: 'חופית', role: 'parent', phone: '054-676-2225' });
  const yuli = await mkInvite({ studentKey: 'YULI', recipientName: 'דנה', role: 'parent', phone: '050-000-0000' });
  const sela = await mkInvite({ studentKey: 'MIA', recipientName: 'סלע', role: 'parent', phone: '', tone: 'reconnect' });
  const outsider = await mkInvite({ studentKey: 'AVIV', recipientName: 'מיכל', role: 'parent', phone: '050-222-3333' });
  pass('recipients created (parents, multi-child families, reconnect for Sela)');

  /* ---------------------------- message wording ------------------------- */
  const adminView = await req('GET', '/api/admin/lesson-booking', { token: admin });
  const invByToken = Object.fromEntries(adminView.data.invites.map((i) => [i.token, i]));
  const CLARIFY_LINE = 'היא שמורה לכם. הקישור הזה הוא רק אם תרצו לשנות שעה השבוע או להוסיף שיעור.';
  const msgNorit = invByToken[norit].message;
  assert.ok(msgNorit.includes('יש לכם כבר שעה קבועה: יום שני 17:00–19:00.'));
  assert.ok(msgNorit.includes(CLARIFY_LINE));
  assert.ok(msgNorit.includes('נורית'));
  assert.ok(msgNorit.includes('יום שני') && msgNorit.includes(dd(mon)) && msgNorit.includes('17:00–19:00'));
  for (const label of ['להשאיר כמו שהוא', 'לשנות השבוע', 'להוסיף שיעור', 'בלי לחץ', 'ברגע ששעה נבחרת']) {
    assert.ok(msgNorit.includes(label), `Norit message missing: ${label}`);
  }
  assert.ok(msgNorit.includes(`/booking.html?t=${norit}`));
  const msgShir = invByToken[shir].message;
  assert.ok(msgShir.includes('יש לכם כבר שעה קבועה: יום רביעי 17:00–18:00.'));
  assert.ok(msgShir.includes(CLARIFY_LINE));
  assert.ok(msgShir.includes('מילא'));
  assert.ok(msgShir.includes('יום רביעי') && msgShir.includes('17:00–18:00'));
  assert.ok(msgShir.includes('להוסיף שיעור'));
  const msgShiran = invByToken[shiran].message;
  assert.ok(msgShiran.includes('יש לכם כבר שעה קבועה: יום חמישי 16:30–17:30.'));
  assert.ok(msgShiran.includes(CLARIFY_LINE));
  assert.ok(msgShiran.includes('מיה ש.'));
  assert.ok(msgShiran.includes('יום חמישי') && msgShiran.includes('16:30–17:30'));
  const msgChofit = invByToken[chofitG].message;
  assert.ok(msgChofit.includes('חופית') && msgChofit.includes('יום שישי') && msgChofit.includes('10:00–13:00'));
  assert.ok(msgChofit.includes('יש לכם כבר שעה קבועה: יום שישי 10:00–13:00.'));
  assert.ok(msgChofit.includes(CLARIFY_LINE));
  assert.ok(msgChofit.includes('להשאיר כמו שהוא') && msgChofit.includes('להוסיף שיעור'));
  const msgOutsider = invByToken[outsider].message;
  assert.ok(msgOutsider.includes('מתי נוח לכם לקבוע את השיעור של אביב'));
  assert.ok(!msgOutsider.includes('יש לכם כבר שעה קבועה'));
  const msgSela = invByToken[sela].message;
  assert.ok(msgSela.includes('לא הצלחנו לקיים שיעור') && msgSela.includes('ואנסה להתאים'));
  assert.ok(msgSela.includes('השעות הפנויות שלי השבוע'));
  pass('messages: fixed slots, family windows and Sela use the new wording (already-have-a-fixed-time line + keep as-is / change this week / add a lesson)');

  /* ---------------- coherence: nobody is offered others' slots ---------- */
  const vSela = await req('GET', `/api/booking/invite/${sela}`);
  assert.equal(vSela.data.slots.find((s) => s.date === mon && s.start === '17:00').state, 'held');
  assert.equal(vSela.data.slots.find((s) => s.date === thu && s.start === '16:30').state, 'held');
  assert.equal(vSela.data.slots.find((s) => s.date === wed && s.start === '17:00').state, 'held');
  assert.equal(vSela.data.slots.find((s) => s.date === fri && s.start === '10:00').state, 'held');
  assert.equal(vSela.data.slots.find((s) => s.date === fri && s.start === '12:00').state, 'held');
  // Sela's message lists only free slots: no Mon 17:00, no Wed 17:00, no Thu 16:30, no Fri 10:00–12:30.
  assert.ok(!msgSela.includes(`יום שני ${dd(mon)}`), 'Monday has only Norit’s reserved slots → not offered to Sela');
  const friLine = msgSela.split('\n').find((l) => l.includes(`יום שישי ${dd(fri)}`));
  assert.ok(friLine && !friLine.includes('10:00') && !friLine.includes('11:00') && !friLine.includes('11:30') && !friLine.includes('12:00'), friLine);
  const wedLine = msgSela.split('\n').find((l) => l.includes(`יום רביעי ${dd(wed)}`));
  assert.ok(wedLine && wedLine.endsWith(': 18:00'), wedLine);
  const thuLine = msgSela.split('\n').find((l) => l.includes(`יום חמישי ${dd(thu)}`));
  assert.ok(thuLine && !thuLine.includes('16:30'), thuLine);
  pass('reconnect message & board never offer other families’ fixed/priority slots');

  assert.equal(vSela.data.fixedTime, null);
  const vNorit = await req('GET', `/api/booking/invite/${norit}`);
  assert.equal(vNorit.data.fixed, null);
  assert.ok(vNorit.data.priorityWindow);
  assert.equal(vNorit.data.fixedTime.kind, 'block');
  assert.equal(vNorit.data.fixedTime.weekday, 1);
  assert.equal(vNorit.data.fixedTime.start, '17:00');
  assert.equal(vNorit.data.fixedTime.end, '19:00');
  assert.equal(vNorit.data.priorityWindow.start, '17:00');
  assert.equal(vNorit.data.priorityWindow.end, '19:00');
  assert.equal(vNorit.data.slots.find((s) => s.date === mon && s.start === '17:00').state, 'mine-fixed');
  assert.equal(vNorit.data.slots.find((s) => s.date === mon && s.start === '17:30').state, 'mine-fixed');
  assert.equal(vNorit.data.slots.find((s) => s.date === mon && s.start === '18:00').state, 'mine-fixed');
  assert.equal(vNorit.data.slots.find((s) => s.date === mon && s.start === '16:30').state, 'mine-overlap');
  const vChofit = await req('GET', `/api/booking/invite/${chofitG}`);
  assert.ok(vChofit.data.priorityWindow, 'Chofit gets her Friday window');
  assert.equal(vChofit.data.fixedTime.kind, 'block');
  assert.equal(vChofit.data.fixedTime.weekday, 5);
  assert.equal(vChofit.data.fixedTime.start, '10:00');
  assert.equal(vChofit.data.fixedTime.end, '13:00');
  assert.equal(vChofit.data.priorityWindow.start, '10:00');
  assert.equal(vChofit.data.priorityWindow.end, '13:00');
  assert.equal(vChofit.data.slots.find((s) => s.date === fri && s.start === '10:00').state, 'mine-fixed');
  assert.equal(vChofit.data.slots.find((s) => s.date === fri && s.start === '12:00').state, 'mine-fixed');
  assert.equal(vChofit.data.slots.find((s) => s.date === fri && s.start === '12:30').state, 'mine-overlap');
  assert.equal(vChofit.data.slots.find((s) => s.date === fri && s.start === '13:00').state, 'free');
  const vShir = await req('GET', `/api/booking/invite/${shir}`);
  assert.equal(vShir.data.fixed.start, '17:00');
  assert.equal(vShir.data.fixed.date, wed);
  assert.equal(vShir.data.fixedTime.kind, 'hold');
  assert.equal(vShir.data.fixedTime.weekday, 3);
  assert.equal(vShir.data.fixedTime.start, '17:00');
  assert.equal(vShir.data.fixedTime.end, '18:00');
  assert.equal(vShir.data.slots.find((s) => s.date === wed && s.start === '17:00').state, 'mine-fixed');
  const vShiran = await req('GET', `/api/booking/invite/${shiran}`);
  assert.equal(vShiran.data.fixed.start, '16:30');
  assert.equal(vShiran.data.fixed.date, thu);
  assert.equal(vShiran.data.fixedTime.kind, 'hold');
  assert.equal(vShiran.data.fixedTime.weekday, 4);
  assert.equal(vShiran.data.fixedTime.start, '16:30');
  assert.equal(vShiran.data.fixedTime.end, '17:30');
  pass('each family sees its own fixed slot/window as available to book; others see it held');

  /* ------------------- outsiders cannot take held slots ----------------- */
  for (const [date, start] of [[mon, '17:00'], [mon, '18:00'], [wed, '17:00'], [thu, '16:30'], [fri, '10:00'], [fri, '12:30'], [fri, '14:00']]) {
    const r = await req('POST', `/api/booking/invite/${sela}/book`, { body: { date, start } });
    assert.equal(r.status, 409, `${date} ${start} should be protected`);
    assert.equal(r.data.code, 'slot-held', `${date} ${start}`);
  }
  pass('other families are blocked from every fixed slot and priority window (409 slot-held)');

  /* ------------------- 1. Norit: two lessons Monday 17–19 ----------------- */
  const b1 = await req('POST', `/api/booking/invite/${norit}/book`, { body: { date: mon, start: '17:00' } });
  assert.equal(b1.status, 200, JSON.stringify(b1.data));
  assert.equal(b1.data.view.myBookings.length, 1);
  assert.equal(b1.data.view.myBookings[0].kind, 'fixed');
  assert.ok(b1.data.message.includes('השעה הקבועה שלכם נשמרה'));
  const b2 = await req('POST', `/api/booking/invite/${hadar}/book`, { body: { date: mon, start: '18:00' } });
  assert.equal(b2.status, 200, JSON.stringify(b2.data));
  assert.equal(b2.data.view.myBookings[0].kind, 'fixed');
  const vSelaAfterNorit = await req('GET', `/api/booking/invite/${sela}`);
  assert.equal(vSelaAfterNorit.data.slots.find((s) => s.date === mon && s.start === '17:00').state, 'taken');
  assert.equal(vSelaAfterNorit.data.slots.find((s) => s.date === mon && s.start === '17:30').state, 'taken');
  assert.equal(vSelaAfterNorit.data.slots.find((s) => s.date === mon && s.start === '18:00').state, 'taken');
  /* extra lesson beyond the fixed one */
  const extra = await req('POST', `/api/booking/invite/${norit}/book`, { body: { date: tue, start: '16:30' } });
  assert.equal(extra.status, 200, JSON.stringify(extra.data));
  assert.equal(extra.data.view.myBookings.length, 2);
  assert.equal(extra.data.view.myBookings[1].kind, 'chosen');
  pass('Norit books both Monday lessons (17:00 & 18:00) inside her window; slots close to all; extra lesson works');

  /* -------------- 2. Chofit: three Friday lessons 10:00–13:00 ------------ */
  const g1 = await req('POST', `/api/booking/invite/${chofitG}/book`, { body: { date: fri, start: '10:00' } });
  assert.equal(g1.status, 200, JSON.stringify(g1.data));
  assert.equal(g1.data.view.myBookings[0].kind, 'fixed');
  const vSelaMidChofit = await req('GET', `/api/booking/invite/${sela}`);
  assert.equal(vSelaMidChofit.data.slots.find((s) => s.date === fri && s.start === '12:00').state, 'held', 'Shaked still has a claim');
  const g2 = await req('POST', `/api/booking/invite/${chofitB}/book`, { body: { date: fri, start: '11:00' } });
  assert.equal(g2.status, 200, JSON.stringify(g2.data));
  const g3 = await req('POST', `/api/booking/invite/${chofitS}/book`, { body: { date: fri, start: '12:00' } });
  assert.equal(g3.status, 200, JSON.stringify(g3.data));
  const vSelaAfterChofit = await req('GET', `/api/booking/invite/${sela}`);
  for (const start of ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30']) {
    assert.equal(vSelaAfterChofit.data.slots.find((s) => s.date === fri && s.start === start).state, 'taken', start);
  }
  assert.equal(vSelaAfterChofit.data.slots.find((s) => s.date === fri && s.start === '13:00').state, 'free');
  pass('Chofit’s three Friday lessons fill 10:00–13:00; the family window stays protected until all children book');

  /* --------------------- 3. Individual holds & release ------------------ */
  const shiranConfirm = await req('POST', `/api/booking/invite/${shiran}/confirm`, { body: {} });
  assert.equal(shiranConfirm.status, 200, JSON.stringify(shiranConfirm.data));
  assert.equal(shiranConfirm.data.view.myBookings[0].kind, 'fixed');
  assert.equal(shiranConfirm.data.view.myBookings[0].date, thu);
  assert.equal(shiranConfirm.data.view.myBookings[0].start, '16:30');
  const shirMove = await req('POST', `/api/booking/invite/${shir}/book`, { body: { date: fri, start: '13:00' } });
  assert.equal(shirMove.status, 200, JSON.stringify(shirMove.data));
  assert.equal(shirMove.data.view.myBookings[0].kind, 'chosen');
  const vSelaAfterShir = await req('GET', `/api/booking/invite/${sela}`);
  assert.equal(vSelaAfterShir.data.slots.find((s) => s.date === wed && s.start === '17:00').state, 'free', 'MILA chose another slot → her fixed Wednesday slot opens');
  assert.equal(vSelaAfterShir.data.slots.find((s) => s.date === thu && s.start === '16:30').state, 'taken');
  const takeReleased = await req('POST', `/api/booking/invite/${sela}/book`, { body: { date: wed, start: '17:00' } });
  assert.equal(takeReleased.status, 200, JSON.stringify(takeReleased.data));
  assert.equal(takeReleased.data.view.myBookings[0].kind, 'chosen');
  pass('Shiran confirms her fixed Thursday slot; Shir picks another slot → her fixed Wednesday slot opens and is taken by another family');

  /* ------------------------ 4. double booking / race -------------------- */
  const dup = await req('POST', `/api/booking/invite/${outsider}/book`, { body: { date: fri, start: '10:00' } });
  assert.equal(dup.status, 409);
  assert.equal(dup.data.code, 'slot-taken');
  const raceSlot = { date: tue, start: '17:30' };
  const [r1, r2, r3] = await Promise.all([
    req('POST', `/api/booking/invite/${sela}/book`, { body: raceSlot }),
    req('POST', `/api/booking/invite/${outsider}/book`, { body: raceSlot }),
    req('POST', `/api/booking/invite/${shir}/book`, { body: raceSlot }),
  ]);
  const oks = [r1, r2, r3].filter((r) => r.status === 200);
  const conflicts = [r1, r2, r3].filter((r) => r.status === 409);
  assert.equal(oks.length, 1, JSON.stringify([r1, r2, r3].map((r) => r.status)));
  assert.equal(conflicts.length, 2);
  pass('duplicate booking rejected (409 slot-taken); race of 3 families on one slot → exactly 1 wins');

  /* ------------------------ 5. cancel & cutoff -------------------------- */
  const bigCutoff = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { changeCutoffHours: 300 } } });
  assert.equal(bigCutoff.status, 200);
  const blockedCancel = await req('POST', `/api/booking/invite/${shir}/cancel`, { body: { date: fri, start: '13:00' } });
  assert.equal(blockedCancel.status, 403);
  assert.equal(blockedCancel.data.code, 'change-cutoff');
  await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { changeCutoffHours: 24 } } });
  // Shir has two bookings now (Fri 13:00 and possibly the race slot); cancel the Friday one specifically.
  const cancelled = await req('POST', `/api/booking/invite/${shir}/cancel`, { body: { date: fri, start: '13:00' } });
  assert.equal(cancelled.status, 200, JSON.stringify(cancelled.data));
  assert.ok(!cancelled.data.view.myBookings.some((b) => b.date === fri && b.start === '13:00'));
  pass('cancel works before the cutoff, blocked inside it, and cancels only the requested lesson');

  /* ----------------------- 6. priority window expiry -------------------- */
  const expires = await req('POST', '/api/admin/lesson-booking/open-week', {
    token: admin,
    body: { dates, weekLabel: 'שבוע בדיקה', openedAt: new Date(Date.now() - 50 * 3600000).toISOString() },
  });
  assert.equal(expires.status, 200, JSON.stringify(expires.data));
  const vExpired = await req('GET', `/api/booking/invite/${yuli}`);
  assert.equal(vExpired.data.priority.active, false);
  assert.equal(vExpired.data.slots.find((s) => s.date === fri && s.start === '14:00').state, 'free');
  const lateConfirm = await req('POST', `/api/booking/invite/${yuli}/confirm`, { body: {} });
  assert.equal(lateConfirm.status, 409);
  assert.equal(lateConfirm.data.code, 'hold-expired');
  const lateBook = await req('POST', `/api/booking/invite/${sela}/book`, { body: { date: fri, start: '14:00' } });
  assert.equal(lateBook.status, 200, JSON.stringify(lateBook.data));
  assert.equal(lateBook.data.view.myBookings[0].kind, 'chosen');
  pass('expired priority window: fixed hold opens to others and confirm returns hold-expired');

  /* ------------------------- 7. summary & log --------------------------- */
  const finalView = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.ok(finalView.data.summary.includes('סיכום קביעת שיעורים'));
  assert.ok(finalView.data.summary.includes('טרם בחרו'));
  assert.ok(finalView.data.summary.includes('שירן'));
  assert.ok(finalView.data.summary.includes('בחירות') || finalView.data.summary.includes('שעה קבועה'));
  const log = finalView.data.state.log;
  for (const type of ['open-week', 'book-slot', 'confirm-hold', 'cancel-booking']) assert.ok(log.some((l) => l.type === type), type);
  const firstBook = log.find((l) => l.type === 'book-slot' && l.studentKey === 'MAAYAN');
  assert.equal(firstBook.actor.recipientName, 'נורית');
  assert.equal(firstBook.date, mon);
  assert.equal(firstBook.start, '17:00');
  assert.ok(firstBook.at);
  pass('every booking is logged (who, student, date/time, when) and summary lists booked + pending');

  /* ----------------------- 8. admin book & cancel ----------------------- */
  const adminBookRes = await req('POST', '/api/admin/lesson-booking/book', { token: admin, body: { studentKey: 'YULI', date: fri, start: '09:00' } });
  assert.equal(adminBookRes.status, 200, JSON.stringify(adminBookRes.data));
  const adminCancelRes = await req('POST', '/api/admin/lesson-booking/cancel-booking', { token: admin, body: { studentKey: 'YULI', date: fri, start: '09:00' } });
  assert.equal(adminCancelRes.status, 200);
  assert.ok(!adminCancelRes.data.board.slots.some((s) => s.date === fri && s.start === '09:00' && s.state === 'booked'));
  pass('admin can book and cancel a specific lesson manually');

  /* --------------------- 9. new week keeps fixed data ------------------- */
  const newWeek = await req('POST', '/api/admin/lesson-booking/new-week', { token: admin, body: { dates, weekLabel: 'שבוע הבא' } });
  assert.equal(newWeek.status, 200, JSON.stringify(newWeek.data));
  assert.equal(newWeek.data.state.status, 'open');
  assert.equal(Object.keys(newWeek.data.state.bookings).length, 0);
  assert.equal(newWeek.data.invites.length, 0);
  assert.equal(newWeek.data.state.holds.length, 3);
  assert.equal(newWeek.data.state.priorityBlocks.length, 2);
  assert.equal(newWeek.data.state.archiveCount, 1);
  pass('new week archives the previous week, resets bookings & recipients and keeps the fixed slots/windows');

  /* ------------- 10. daily “who has not confirmed” report --------------- */
  const dNorit = await mkInvite({ studentKey: 'MAAYAN', recipientName: 'נורית', role: 'parent', phone: '054-736-5335' });
  const dShir = await mkInvite({ studentKey: 'MILA', recipientName: 'שיר', role: 'parent', phone: '054-818-7818' });
  const dSela = await mkInvite({ studentKey: 'MIA', recipientName: 'סלע', role: 'parent', phone: '', tone: 'reconnect' });
  const dOutsider = await mkInvite({ studentKey: 'AVIV', recipientName: 'מיכל', role: 'parent', phone: '050-222-3333' });

  const hourNow = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', hourCycle: 'h23', hour: '2-digit' }).format(new Date()));
  const lateHour = hourNow === 23 ? 22 : 23;
  const setLate = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { dailyReportHour: lateHour } } });
  assert.equal(setLate.status, 200, JSON.stringify(setLate.data));
  const beforeDue = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(beforeDue.data.dailyReport.today, null, 'daily snapshot must wait for the configured hour');
  const pr0 = beforeDue.data.pendingReport;
  assert.equal(pr0.counts.total, 4);
  assert.equal(pr0.counts.pending, 4);
  assert.equal(pr0.counts.notMarkedSent, 4);
  assert.ok(pr0.digest.includes('דוח יומי – מי עוד לא אישר'));
  assert.ok(pr0.digest.includes('טרם אישרו (4)'));
  assert.ok(pr0.digest.includes('טרם סומנה כנשלחה'));
  const shirRow0 = pr0.pending.find((e) => e.token === dShir);
  assert.equal(shirRow0.studentName, 'מילא');
  assert.equal(shirRow0.fixed.kind, 'hold');
  assert.ok(shirRow0.fixed.text.includes('יום רביעי') && shirRow0.fixed.text.includes('17:00–18:00'));
  const noritRow0 = pr0.pending.find((e) => e.token === dNorit);
  assert.equal(noritRow0.fixed.kind, 'block');
  assert.ok(noritRow0.fixed.text.includes('יום שני') && noritRow0.fixed.text.includes('17:00–19:00'));
  const selaRow0 = pr0.pending.find((e) => e.token === dSela);
  assert.equal(selaRow0.fixed.kind, 'none');
  assert.ok(pr0.digest.includes('אין שעה קבועה'));
  pass('pending report lists every recipient: name, student, reserved fixed slot, sent time (not marked yet), link status; snapshot waits for the daily hour');

  // Mark sent + link-open tracking
  const markRes = await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'mark-sent', token: dNorit } });
  assert.equal(markRes.status, 200);
  assert.ok(markRes.data.invite.sentAt);
  await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'mark-sent', token: dShir } });
  const v1 = await req('GET', `/api/booking/invite/${dNorit}`);
  assert.equal(v1.status, 200);
  const afterView = await req('GET', '/api/admin/lesson-booking', { token: admin });
  const row1 = afterView.data.pendingReport.pending.find((e) => e.token === dNorit);
  assert.ok(row1.linkOpened);
  assert.equal(row1.viewCount, 1);
  assert.ok(row1.firstViewedAt && row1.lastViewedAt);
  assert.ok(afterView.data.pendingReport.digest.includes('נפתח ✅'));
  assert.ok(afterView.data.pendingReport.digest.includes('לא נפתח ❌'), 'marked-sent but not opened');
  assert.ok(afterView.data.state.log.some((l) => l.type === 'invite-opened' && l.studentKey === 'MAAYAN'));
  await req('GET', `/api/booking/invite/${dNorit}`);
  const afterView2 = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(afterView2.data.pendingReport.pending.find((e) => e.token === dNorit).viewCount, 1, 'repeated loads within 5 min are throttled');
  const unmark = await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'unmark-sent', token: dOutsider } });
  assert.equal(unmark.status, 200);
  assert.equal(unmark.data.invite.sentAt, null);
  await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'mark-sent', token: dOutsider } });
  pass('mark-sent / unmark-sent work; opening the personal link is tracked (first view, count, last view — throttled)');

  // Daily snapshot is created once the hour is due (hour 0 = always due)
  const hour0 = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { dailyReportHour: 0 } } });
  assert.equal(hour0.status, 200);
  const due1 = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.ok(due1.data.dailyReport.today, 'daily snapshot created after due hour');
  assert.equal(due1.data.dailyReport.history.length, 1);
  assert.ok(due1.data.dailyReport.today.digest.includes('דוח יומי'));
  const due2 = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(due2.data.dailyReport.history.length, 1, 'no duplicate snapshot on the same day');
  assert.ok(due2.data.state.log.some((l) => l.type === 'daily-report'));
  const refreshed = await req('POST', '/api/admin/lesson-booking/daily-report/refresh', { token: admin, body: {} });
  assert.equal(refreshed.status, 200);
  assert.equal(refreshed.data.dailyReport.history.length, 1);
  const badHour = await req('PUT', '/api/admin/lesson-booking/config', { token: admin, body: { config: { dailyReportHour: 24 } } });
  assert.equal(badHour.status, 400);
  pass('daily report snapshot is stored once per day after the configured hour; refresh updates it; invalid hour rejected');

  // Reminder needs Aviv's explicit approval
  const noApprove = await req('POST', '/api/admin/lesson-booking/reminders/approve', { token: admin, body: { tokens: [dShir], approve: false } });
  assert.equal(noApprove.status, 400);
  assert.equal(noApprove.data.code, 'approval-required');
  const noTokens = await req('POST', '/api/admin/lesson-booking/reminders/approve', { token: admin, body: { tokens: [], approve: true } });
  assert.equal(noTokens.status, 400);
  const checkNoBatches = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(checkNoBatches.data.reminderBatches.length, 0, 'nothing prepared or sent without approval');
  pass('reminders cannot be prepared or sent without explicit approval');

  // Norit confirms → leaves the pending list
  const noritBook = await req('POST', `/api/booking/invite/${dNorit}/book`, { body: { date: mon, start: '17:00' } });
  assert.equal(noritBook.status, 200, JSON.stringify(noritBook.data));
  const afterBook = await req('GET', '/api/admin/lesson-booking', { token: admin });
  assert.equal(afterBook.data.pendingReport.counts.pending, 3);
  assert.equal(afterBook.data.pendingReport.counts.booked, 1);
  assert.ok(!afterBook.data.pendingReport.pending.some((e) => e.token === dNorit));
  assert.ok(afterBook.data.pendingReport.digest.includes('אישרו/קבעו (1)'));
  assert.ok(afterBook.data.pendingReport.digest.includes('נורית → מעיין'));

  // Approve reminders for Norit (already booked → skipped), Shir & Sela
  const approved = await req('POST', '/api/admin/lesson-booking/reminders/approve', {
    token: admin, body: { tokens: [dNorit, dShir, dSela, dOutsider], approve: true, approvedBy: 'אביב' },
  });
  assert.equal(approved.status, 200, JSON.stringify(approved.data));
  const batch = approved.data.batch;
  assert.equal(batch.approvedBy, 'אביב');
  assert.ok(batch.items.some((i) => i.token === dShir));
  assert.ok(batch.items.some((i) => i.token === dSela));
  assert.ok(batch.items.some((i) => i.token === dOutsider));
  assert.ok(!batch.items.some((i) => i.token === dNorit), 'booked recipient is skipped');
  assert.ok(batch.skipped.some((s) => s.token === dNorit && s.reason === 'already-booked'));
  const remShir = batch.items.find((i) => i.token === dShir);
  assert.ok(remShir.message.includes('תזכורת'));
  assert.ok(remShir.message.includes('יש לכם כבר שעה קבועה: יום רביעי 17:00–18:00.'));
  assert.ok(remShir.message.includes(CLARIFY_LINE));
  assert.ok(remShir.message.includes('מילא'));
  assert.ok(remShir.message.includes('17:00–18:00'));
  assert.ok(remShir.message.includes(`/booking.html?t=${dShir}`));
  assert.ok(remShir.waLink.startsWith('https://wa.me/972548187818?text='));
  const remSela = batch.items.find((i) => i.token === dSela);
  assert.ok(remSela.message.includes('עוד לא נבחרה שעה'));
  assert.ok(remSela.waLink.startsWith('https://wa.me/?text='), 'no phone → generic WhatsApp link');
  assert.ok(approved.data.state.log.some((l) => l.type === 'reminders-approved' && l.actor === 'אביב'));
  assert.equal(approved.data.pendingReport.counts.reminded, 0, 'reminder not marked sent yet');
  pass('approved reminder batch: tailored reminder per pending recipient, wa.me link, booked recipients skipped, approval logged');

  // Mark the batch as sent → report shows last reminder
  const remSent = await req('POST', '/api/admin/lesson-booking/reminders/mark-sent', { token: admin, body: { batchId: batch.id } });
  assert.equal(remSent.status, 200, JSON.stringify(remSent.data));
  assert.equal(remSent.data.pendingReport.counts.reminded, 3);
  const shirAfterRem = remSent.data.pendingReport.pending.find((e) => e.token === dShir);
  assert.ok(shirAfterRem.lastReminderAt);
  assert.equal(shirAfterRem.reminderCount, 1);
  assert.ok(remSent.data.pendingReport.digest.includes('תזכורת אחרונה'));
  assert.ok(remSent.data.pendingReport.digest.includes('נשלחה תזכורת 3'));
  assert.equal(remSent.data.reminderBatches.find((b) => b.id === batch.id).items.find((i) => i.token === dShir).sentAt !== null, true);
  pass('marking the approved reminder as sent shows the reminder time in the report & digest');
  // Gap check (Monday dry-run): approveReminders includes no-phone recipients (generic wa.me link).
  // It also does not dedupe parent+student duplicates. Monday queue must pre-filter.
  assert.ok(batch.items.some((i) => i.token === dSela && !i.phone), 'gap: no-phone invite is included by approveReminders (must pre-filter for Monday)');
  assert.ok(batch.items.find((i) => i.token === dSela).waLink.startsWith('https://wa.me/?text='), 'gap: no-phone yields generic wa.me link');
  // Dedupe gap: same-student parent+student would both be included if both pending (no built-in dedupe).
  // Proven by dry-run script: .freebuff/dry-run-monday-reminders.mjs (local/mock only).
  pass('reminder gap documented: no-phone included and no parent+student dedupe; Monday queue pre-filters');

  /* ------------ 11. replies report, inbound WhatsApp & decisions ---------- */
  const rep0 = (await req('GET', '/api/admin/lesson-booking', { token: admin })).data.repliesReport;
  assert.ok(rep0);
  assert.equal(rep0.whatsappInbox.available, false);
  assert.ok(rep0.whatsappInbox.note.includes('אינן נגישות למערכת'));
  assert.equal(rep0.counts.total, 4);
  assert.equal(rep0.counts.answered, 1);
  assert.equal(rep0.counts.notAnswered, 3);
  assert.equal(rep0.counts.awaiting, 0);
  const eNorit = rep0.entries.find((e) => e.token === dNorit);
  assert.equal(eNorit.status, 'answered');
  assert.equal(eNorit.intent, 'keep');
  assert.equal(eNorit.channel, 'page');
  assert.ok(eNorit.at);
  assert.ok(eNorit.detail.includes('17:00–18:00'));
  assert.equal(rep0.entries.find((e) => e.token === dShir).status, 'not-answered');
  assert.ok(rep0.digest.includes('ענו (1)'));
  assert.ok(rep0.digest.includes('טרם ענו (3)'));
  assert.ok(rep0.digest.includes('נורית → מעיין'));
  pass('live replies report: who answered (choice, channel, time) and who has not; states clearly that personal WhatsApp replies are not accessible');

  // Inbound WhatsApp: unambiguous "keep" auto-confirms the fixed hold
  const inKeep = await req('POST', '/api/booking/inbound', { body: { from: '054-818-7818', text: 'מאשרת, נשארים על השעה!', messageId: 'wa-1' } });
  assert.equal(inKeep.status, 200, JSON.stringify(inKeep.data));
  assert.equal(inKeep.data.results.length, 1);
  assert.equal(inKeep.data.results[0].intent, 'keep');
  assert.equal(inKeep.data.results[0].status, 'applied');
  assert.equal(inKeep.data.results[0].intentLabel, 'לשמור על השעה הקבועה');
  const milaBookings = (await req('GET', '/api/admin/lesson-booking', { token: admin })).data.board.students.find((s) => s.studentKey === 'MILA').bookings;
  assert.equal(milaBookings.length, 1);
  assert.equal(milaBookings[0].kind, 'fixed');
  assert.equal(milaBookings[0].start, '17:00');
  const dupIn = await req('POST', '/api/booking/inbound', { body: { from: '0548187818', text: 'מאשרת', messageId: 'wa-1' } });
  assert.equal(dupIn.status, 200);
  assert.equal(dupIn.data.duplicate, true);
  pass('inbound WhatsApp "keep" auto-confirms the fixed slot; duplicate message id is ignored');

  // Inbound "extra lesson" → flagged as pending decision for Aviv
  const inExtra = await req('POST', '/api/booking/inbound', { body: { from: '050-222-3333', text: 'רוצה לקבוע שיעור נוסף השבוע', messageId: 'wa-2' } });
  assert.equal(inExtra.status, 200, JSON.stringify(inExtra.data));
  assert.equal(inExtra.data.results[0].intent, 'extra');
  assert.equal(inExtra.data.results[0].status, 'pending-approval');
  const extraDecisionId = inExtra.data.results[0].decisionId;
  assert.ok(extraDecisionId);
  const unknownPhone = await req('POST', '/api/booking/inbound', { body: { from: '050-999-9999', text: 'שלום' } });
  assert.equal(unknownPhone.status, 404);
  assert.equal(unknownPhone.data.code, 'no-invite');

  // Manual recording of a WhatsApp reply (Sela has no phone; reply came by call/WhatsApp)
  const manualRep = await req('POST', '/api/admin/lesson-booking/replies/manual', { token: admin, body: { token: dSela, intent: 'change', text: 'סלע התקשרה וביקשה להזיז את השיעור' } });
  assert.equal(manualRep.status, 200, JSON.stringify(manualRep.data));
  assert.equal(manualRep.data.response.channel, 'whatsapp-manual');
  assert.equal(manualRep.data.response.status, 'pending-approval');
  const changeDecisionId = manualRep.data.decision.id;
  assert.equal((await req('POST', '/api/admin/lesson-booking/replies/manual', { body: { token: dSela, intent: 'change' } })).status, 401);

  const rep1 = manualRep.data.repliesReport;
  assert.equal(rep1.counts.answered, 2, 'Norit (page) + Shir (WhatsApp)');
  assert.equal(rep1.counts.awaiting, 2);
  assert.equal(rep1.counts.notAnswered, 0);
  assert.equal(rep1.counts.pendingDecisions, 2);
  assert.equal(rep1.counts.whatsappReplies, 3, 'Shir (keep) + Michal (extra) + Sela (manual)');
  const eShir = rep1.entries.find((e) => e.token === dShir);
  assert.equal(eShir.status, 'answered');
  assert.equal(eShir.intent, 'keep');
  assert.equal(eShir.channel, 'whatsapp');
  assert.equal(eShir.detail.startsWith('יום רביעי'), true);
  const eSela = rep1.entries.find((e) => e.token === dSela);
  assert.equal(eSela.status, 'awaiting-aviv');
  assert.equal(eSela.intent, 'change');
  assert.equal(eSela.channel, 'whatsapp-manual');
  assert.equal(eSela.pendingDecisionId, changeDecisionId);
  assert.ok(rep1.digest.includes('ממתין להחלטת אביב (2)'));
  assert.ok(rep1.digest.includes('בוואטסאפ'));
  assert.ok(rep1.digest.includes('רוצה לקבוע שיעור נוסף השבוע'));
  assert.equal(rep1.pendingDecisions.length, 2);
  assert.ok(rep1.pendingDecisions.some((d) => d.conflict && d.conflict.type === 'needs-placement'));
  pass('WhatsApp replies are stored & classified; unclear/extra/change requests wait for Aviv approval; manual record works; live report + digest reflect it');

  // Aviv approves the extra lesson on a free slot → schedule updates automatically
  const decResolveNoAuth = await req('POST', `/api/admin/lesson-booking/decisions/${extraDecisionId}/resolve`, { body: { action: 'approve', date: tue, start: '16:30' } });
  assert.equal(decResolveNoAuth.status, 401);
  const resolveExtra = await req('POST', `/api/admin/lesson-booking/decisions/${extraDecisionId}/resolve`, { token: admin, body: { action: 'approve', date: tue, start: '16:30' } });
  assert.equal(resolveExtra.status, 200, JSON.stringify(resolveExtra.data));
  assert.equal(resolveExtra.data.decision.status, 'applied');
  assert.equal(resolveExtra.data.applied.action, 'add');
  const outsiderBookings = resolveExtra.data.board.students.find((s) => s.studentKey === 'AVIV').bookings;
  assert.equal(outsiderBookings.length, 1);
  assert.equal(outsiderBookings[0].date, tue);
  assert.equal(outsiderBookings[0].start, '16:30');
  const eOutAfter = resolveExtra.data.repliesReport.entries.find((e) => e.token === dOutsider);
  assert.equal(eOutAfter.status, 'answered');
  assert.equal(eOutAfter.intent, 'extra');
  assert.equal(eOutAfter.channel, 'whatsapp');
  assert.ok(resolveExtra.data.state.log.some((l) => l.type === 'decision-approved' && l.actor === 'אביב'));
  pass('Aviv approval of an "extra lesson" reply resolves the conflict and books the chosen slot on the live board');

  // Aviv dismisses the change request
  const dismiss = await req('POST', `/api/admin/lesson-booking/decisions/${changeDecisionId}/resolve`, { token: admin, body: { action: 'dismiss', note: 'דיברנו בטלפון' } });
  assert.equal(dismiss.status, 200, JSON.stringify(dismiss.data));
  assert.equal(dismiss.data.decision.status, 'dismissed');
  const eSelaAfter = dismiss.data.repliesReport.entries.find((e) => e.token === dSela);
  assert.equal(eSelaAfter.status, 'dismissed');
  assert.equal(dismiss.data.repliesReport.counts.pendingDecisions, 0);
  const again = await req('POST', `/api/admin/lesson-booking/decisions/${changeDecisionId}/resolve`, { token: admin, body: { action: 'approve' } });
  assert.equal(again.status, 409);
  pass('dismissing a decision closes it, removes it from pending and cannot be resolved twice');

  // Inbound cancel request → approved → booking removed from schedule
  const inCancel = await req('POST', '/api/booking/inbound', { body: { from: '0547365335', text: 'לא נוכל השבוע, אפשר לבטל בבקשה', messageId: 'wa-3' } });
  assert.equal(inCancel.status, 200, JSON.stringify(inCancel.data));
  const cancelResults = inCancel.data.results;
  assert.ok(cancelResults.length >= 1);
  assert.ok(cancelResults.every((r) => r.intent === 'cancel' && r.status === 'pending-approval'));
  const cancelDecId = cancelResults[0].decisionId;
  const resolveCancel = await req('POST', `/api/admin/lesson-booking/decisions/${cancelDecId}/resolve`, { token: admin, body: { action: 'approve' } });
  assert.equal(resolveCancel.status, 200, JSON.stringify(resolveCancel.data));
  assert.equal(resolveCancel.data.applied.action, 'cancel');
  assert.ok(resolveCancel.data.applied.cancelled >= 1);
  assert.ok(!resolveCancel.data.board.slots.some((s) => s.date === mon && s.start === '17:00' && s.state === 'booked'));
  pass('cancel request from WhatsApp waits for approval; approval removes the lesson and frees the slot');

  // Automation feed for periodic scanning (Muse)
  const feedAll = await req('GET', '/api/automation/booking-replies');
  assert.equal(feedAll.status, 200, JSON.stringify(feedAll.data));
  assert.ok(feedAll.data.responses.length >= 3);
  assert.ok(feedAll.data.responses.every((r) => r.intentLabel));
  assert.ok(Array.isArray(feedAll.data.pendingDecisions));
  assert.ok(feedAll.data.digest.includes('תשובות הורים ותלמידים'));
  const futureIso = new Date(Date.now() + 3600 * 1000).toISOString();
  const feedNone = await req('GET', `/api/automation/booking-replies?since=${encodeURIComponent(futureIso)}`);
  assert.equal(feedNone.data.responses.length, 0);
  pass('automation feed returns replies since a timestamp + pending decisions + digest for periodic scanning');

  /* -------- 12. Aviv WhatsApp notices + Google Calendar sync ------------- */
  const beforeCal = (await req('GET', '/api/admin/lesson-booking', { token: admin })).data;
  assert.equal(beforeCal.calendar.configured, true);
  assert.equal(beforeCal.calendar.calendarId, 'avivashke95@gmail.com');
  assert.equal(beforeCal.calendar.testMode, true);
  assert.ok(Array.isArray(beforeCal.calendar.setupSteps) && beforeCal.calendar.setupSteps.length >= 3);
  const milaEvent = beforeCal.calendar.events[`${wed}|17:00`];
  assert.ok(milaEvent && milaEvent.eventId, 'MILA fixed booking has a calendar event');
  const milaCreate = gcalLog.find((g) => g.op === 'create' && g.eventId === milaEvent.eventId);
  assert.ok(milaCreate, 'calendar create call was made');
  assert.equal(milaCreate.calendarId, 'avivashke95@gmail.com');
  assert.equal(milaCreate.auth, 'Bearer mock-access-token');
  assert.equal(milaCreate.body.summary, '[טסט] שיעור Lamdaa – מילא');
  assert.ok(milaCreate.body.description.includes('מזהה הזמנה'));
  assert.equal(milaCreate.body.start.dateTime, new Date(ilLocalToUtcMs(wed, '17:00')).toISOString());
  assert.equal(milaCreate.body.end.dateTime, new Date(ilLocalToUtcMs(wed, '18:00')).toISOString());
  assert.equal(milaCreate.body.start.timeZone, 'Asia/Jerusalem');
  assert.ok(gcalLog.some((g) => g.op === 'delete'), 'cancelled/changed lessons deleted their calendar events');
  pass('each booked lesson creates a marked [טסט] Google Calendar event on avivashke95@gmail.com with the student name & exact time; cancellations delete the event');

  const notifyBefore = notifyLog.length;
  const bookForNotice = await req('POST', `/api/booking/invite/${dNorit}/book`, { body: { date: mon, start: '17:00' } });
  assert.equal(bookForNotice.status, 200, JSON.stringify(bookForNotice.data));
  assert.equal(notifyLog.length, notifyBefore + 1, 'exactly one immediate WhatsApp notice per booking');
  const noticeBook = notifyLog[notifyLog.length - 1].text;
  assert.ok(noticeBook.startsWith('🧪 [טסט] '), 'test notice is clearly marked');
  assert.ok(noticeBook.includes('🔔 *עדכון קביעת שיעור – Lamdaa*'));
  assert.ok(noticeBook.includes('👤 מי: נורית (הורה) → מעיין'));
  assert.ok(noticeBook.includes(`יום שני ${dd(mon)} · 17:00–18:00`));
  assert.ok(noticeBook.includes('קביעה חדשה') && noticeBook.includes('לשמור על השעה הקבועה'));
  const afterBookCal = (await req('GET', '/api/admin/lesson-booking', { token: admin })).data;
  const noritEvent = afterBookCal.calendar.events[`${mon}|17:00`];
  assert.ok(noritEvent && noritEvent.studentName === 'מעיין' && noritEvent.test === true);
  assert.ok(gcalLog.some((g) => g.op === 'create' && g.eventId === noritEvent.eventId && g.body.summary === '[טסט] שיעור Lamdaa – מעיין'));
  assert.ok(afterBookCal.notifications[0].deliveredAt, 'notice marked as delivered');
  assert.equal(afterBookCal.pendingNotifications, 0);
  assert.equal(afterBookCal.notifications[0].type, 'book-slot');
  pass('booking sends Aviv a tidy WhatsApp notice immediately (who, student, day/time, keep/change/extra) and creates the calendar event for the student');

  const notifyBeforeCancel = notifyLog.length;
  const cancelForNotice = await req('POST', `/api/booking/invite/${dNorit}/cancel`, { body: { date: mon, start: '17:00' } });
  assert.equal(cancelForNotice.status, 200, JSON.stringify(cancelForNotice.data));
  assert.equal(notifyLog.length, notifyBeforeCancel + 1);
  const noticeCancel = notifyLog[notifyLog.length - 1].text;
  assert.ok(noticeCancel.includes('❌ *ביטול שיעור – Lamdaa*'));
  assert.ok(noticeCancel.includes('👤 מי: נורית (הורה) → מעיין'));
  assert.ok(noticeCancel.includes(`השיעור שבוטל: יום שני ${dd(mon)} · 17:00–18:00`));
  assert.ok(gcalLog.some((g) => g.op === 'delete' && g.eventId === noritEvent.eventId), 'calendar event deleted on cancel');
  const afterCancelCal = (await req('GET', '/api/admin/lesson-booking', { token: admin })).data;
  assert.equal(afterCancelCal.calendar.events[`${mon}|17:00`], undefined);
  pass('cancellation sends Aviv a tidy cancellation notice and deletes the Google Calendar event');

  const extraBefore = notifyLog.length;
  const bookExtra = await req('POST', `/api/booking/invite/${dOutsider}/book`, { body: { date: sunday, start: '16:30' } });
  assert.equal(bookExtra.status, 200, JSON.stringify(bookExtra.data));
  assert.equal(notifyLog.length, extraBefore + 1);
  const noticeExtra = notifyLog[notifyLog.length - 1].text;
  assert.ok(noticeExtra.includes('מיכל (הורה) → אביב'));
  assert.ok(noticeExtra.includes('שיעור נוסף'));
  pass('an extra lesson notice is labelled "שיעור נוסף"');

  /* ------------- 13. link security & optional access code ----------------- */
  assert.ok(dNorit.length >= 28 && dShir.length >= 28, 'tokens are long (192-bit)');
  assert.notEqual(dNorit, dShir);
  const invitesAdmin = beforeCal.invites;
  for (const inv of invitesAdmin) {
    assert.ok(!('accessCodeHash' in inv), 'access code hash is never exposed to the admin payload');
    assert.equal(inv.codeRequired, false);
  }
  const selaView = await req('GET', `/api/booking/invite/${dSela}`);
  assert.equal(selaView.status, 200);
  const rawSela = JSON.stringify(selaView.data);
  for (const foreign of ['נורית', 'שיר', 'מיכל', dNorit, dShir, '054-', '050-', 'מעיין', 'מילא']) {
    assert.ok(!rawSela.includes(foreign), `personal view must not expose another family: ${foreign}`);
  }
  assert.equal(selaView.data.invite.token, dSela);
  assert.equal(selaView.data.invite.studentName, 'מיה');
  pass('personal links use a long unguessable token; one family’s response exposes nothing about other families (no names, phones or tokens)');

  // Aviv's decision: personal link without any password/code — the long token is the security.
  const tryCode = await req('POST', '/api/admin/lesson-booking/invites', { token: admin, body: { action: 'upsert', token: dSela, accessCode: '4721' } });
  assert.equal(tryCode.status, 200);
  const selaInvAfter = tryCode.data.invites.find((i) => i.token === dSela);
  assert.equal(selaInvAfter.codeRequired, false, 'no password/code can be required');
  assert.ok(!('accessCodeHash' in selaInvAfter));
  const directView = await req('GET', `/api/booking/invite/${dSela}`);
  assert.equal(directView.status, 200, 'personal link opens directly without any password');
  assert.equal(directView.data.codeRequired, false);
  const directBook = await req('POST', `/api/booking/invite/${dSela}/book`, { body: { date: tue, start: '17:30' } });
  assert.equal(directBook.status, 200, JSON.stringify(directBook.data));
  const directCancel = await req('POST', `/api/booking/invite/${dSela}/cancel`, { body: { date: tue, start: '17:30' } });
  assert.equal(directCancel.status, 200);
  // Parents/students only see the personal link; the message never mentions a code or password.
  assert.ok(!/סיסמ|קוד גישה/.test(directView.data.message || ''));
  pass('link-only access: no password or code is required — open the personal link, choose a slot, done');

  /* ----------------------- 14. invalid invite token ---------------------- */
  assert.equal((await req('GET', '/api/booking/invite/not-a-real-token')).status, 404);
  pass('unknown invite token returns 404');

  console.log(`\n${results.length} checks passed.`);
} catch (err) {
  console.error('\nTEST FAILED:', err.message);
  console.error(err.stack);
  console.error('\n--- server log (tail) ---\n', serverLog.slice(-3000));
  cleanup();
  process.exit(1);
}
cleanup();
