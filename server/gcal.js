// ---------------------------------------------------------------------------
// Google Calendar sync for Lamdaa weekly lessons (Aviv's calendar).
// Creates / updates / deletes one event per booked lesson.
//
// Required server environment (Google Cloud OAuth 2.0 client for Aviv's calendar):
//   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN
//   GOOGLE_CALENDAR_ID (default: avivashke95@gmail.com)
// Optional:
//   GOOGLE_CALENDAR_API_BASE (override for tests / mock server)
//   GOOGLE_OAUTH_TOKEN_URL (override for tests)
//   GOOGLE_CALENDAR_ACCESS_TOKEN (short-lived token instead of refresh flow)
//   BOOKING_CALENDAR_TEST=1 → events are prefixed with "[טסט]" and colored, easy to delete.
// ---------------------------------------------------------------------------
import { ilLocalToUtcMs } from './booking.js';

const DEFAULT_CALENDAR_ID = 'avivashke95@gmail.com';

export function gcalCalendarId() {
  return String(process.env.GOOGLE_CALENDAR_ID || DEFAULT_CALENDAR_ID).trim();
}

export function gcalConfigured() {
  return Boolean(
    (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN)
    || process.env.GOOGLE_CALENDAR_ACCESS_TOKEN,
  );
}

export function gcalTestMode() {
  return String(process.env.BOOKING_CALENDAR_TEST || '') === '1';
}

function apiBase() {
  return String(process.env.GOOGLE_CALENDAR_API_BASE || 'https://www.googleapis.com/calendar/v3').replace(/\/+$/, '');
}

function tokenUrl() {
  return String(process.env.GOOGLE_OAUTH_TOKEN_URL || 'https://oauth2.googleapis.com/token');
}

let cachedToken = { value: '', expiresAt: 0 };

async function getAccessToken(force = false) {
  if (process.env.GOOGLE_CALENDAR_ACCESS_TOKEN) return process.env.GOOGLE_CALENDAR_ACCESS_TOKEN;
  if (!force && cachedToken.value && Date.now() < cachedToken.expiresAt - 60_000) return cachedToken.value;
  const res = await fetch(tokenUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || '',
      client_secret: process.env.GOOGLE_CLIENT_SECRET || '',
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN || '',
      grant_type: 'refresh_token',
    }),
    signal: AbortSignal.timeout(10000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(`Google OAuth נכשל (${res.status}): ${data.error_description || data.error || 'אין access_token'}`);
  }
  cachedToken = { value: data.access_token, expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.value;
}

function toIso(date, hhmm) {
  return new Date(ilLocalToUtcMs(date, hhmm)).toISOString();
}

/** Event payload for Google Calendar. Clearly marked as a test when BOOKING_CALENDAR_TEST=1. */
export function gcalEventBody(booking, { test = gcalTestMode() } = {}) {
  const kindTxt = booking.kind === 'fixed' ? 'שעה קבועה / חלון עדיפות' : 'שעה שנבחרה מהלוח';
  const roleTxt = booking.recipientRole === 'student' ? 'תלמיד/ה' : 'הורה';
  const summary = `${test ? '[טסט] ' : ''}שיעור Lamdaa – ${booking.studentName}`;
  const description = [
    `שיעור אנגלית אישי של ${booking.studentName} עם אביב (Lamdaa).`,
    `נקבע על ידי: ${booking.recipientName} (${roleTxt})`,
    `סוג: ${kindTxt}`,
    `מזהה הזמנה: ${booking.key}`,
    test ? '🧪 אירוע טסט שנוצר מבדיקת מערכת — אפשר למחוק.' : '',
  ].filter(Boolean).join('\n');
  return {
    summary,
    description,
    start: { dateTime: toIso(booking.date, booking.start), timeZone: 'Asia/Jerusalem' },
    end: { dateTime: toIso(booking.date, booking.end), timeZone: 'Asia/Jerusalem' },
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 30 }, { method: 'popup', minutes: 10 }] },
    extendedProperties: { private: { lamdaaBookingKey: booking.key, lamdaaStudentKey: booking.studentKey || '', lamdaaTest: test ? '1' : '0' } },
    ...(test ? { colorId: '5' } : {}),
  };
}

async function calRequest(method, path, body) {
  const token = await getAccessToken();
  const url = `${apiBase()}/calendars/${encodeURIComponent(gcalCalendarId())}${path}`;
  let res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (res.status === 401) {
    // token expired → refresh once and retry
    const fresh = await getAccessToken(true);
    res = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${fresh}`, 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
  }
  return res;
}

async function parse(res) {
  const text = await res.text();
  try { return text ? JSON.parse(text) : {}; } catch { return { raw: text.slice(0, 300) }; }
}

export async function gcalCreateEvent(booking, opts = {}) {
  if (!gcalConfigured()) return { ok: false, skipped: true, error: 'Google Calendar לא מחובר' };
  const res = await calRequest('POST', '/events', gcalEventBody(booking, opts));
  const data = await parse(res);
  if (!res.ok) return { ok: false, status: res.status, error: data.error?.message || `Google Calendar HTTP ${res.status}` };
  return { ok: true, eventId: data.id || '', htmlLink: data.htmlLink || '', body: gcalEventBody(booking, opts), test: opts.test ?? gcalTestMode() };
}

export async function gcalUpdateEvent(eventId, booking, opts = {}) {
  if (!gcalConfigured()) return { ok: false, skipped: true, error: 'Google Calendar לא מחובר' };
  if (!eventId) return gcalCreateEvent(booking, opts);
  const res = await calRequest('PATCH', `/events/${encodeURIComponent(eventId)}`, gcalEventBody(booking, opts));
  const data = await parse(res);
  if (res.status === 404 || res.status === 410) return gcalCreateEvent(booking, opts);
  if (!res.ok) return { ok: false, status: res.status, error: data.error?.message || `Google Calendar HTTP ${res.status}` };
  return { ok: true, eventId: data.id || eventId, htmlLink: data.htmlLink || '', body: gcalEventBody(booking, opts), test: opts.test ?? gcalTestMode() };
}

export async function gcalDeleteEvent(eventId) {
  if (!gcalConfigured()) return { ok: false, skipped: true, error: 'Google Calendar לא מחובר' };
  if (!eventId) return { ok: true };
  const res = await calRequest('DELETE', `/events/${encodeURIComponent(eventId)}`);
  if (res.status === 404 || res.status === 410 || res.status === 204 || res.ok) return { ok: true };
  const data = await parse(res);
  return { ok: false, status: res.status, error: data.error?.message || `Google Calendar HTTP ${res.status}` };
}
