// Dry-run or send practice reminders (3 days inactive). Uses the local Lamdaa server + sender auth model.
// Usage:
//   node scripts/send-practice-reminders.mjs --url http://127.0.0.1:3000 --secret <LAMDA_AUTOSEND_SECRET> --dry-run
//   node scripts/send-practice-reminders.mjs --url https://lamdaa.org --secret <secret> --test-aviv
//   node scripts/send-practice-reminders.mjs --url https://lamdaa.org --secret <secret> --send
// Env fallbacks: BOOKING_BASE_URL/LAMDA_API_BASE, LAMDA_AUTOSEND_SECRET
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const args = process.argv.slice(2);
function arg(name, fb = '') { const i = args.indexOf(`--${name}`); return i >= 0 && args[i + 1] ? args[i + 1] : fb; }
const BASE = String(arg('url', process.env.BOOKING_BASE_URL || process.env.LAMDA_API_BASE || 'https://lamdaa.org')).replace(/\/+$/, '');
const SECRET = String(arg('secret', process.env.LAMDA_AUTOSEND_SECRET || ''));
const DRY = args.includes('--dry-run');
const TEST_AVIV = args.includes('--test-aviv');
const DO_SEND = args.includes('--send');
const FORCE = args.includes('--force');

async function post(path) {
  const res = await fetch(`${BASE}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${SECRET}`, 'Content-Type': 'application/json' } });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

if (!SECRET) { console.error('Missing --secret / LAMDA_AUTOSEND_SECRET'); process.exit(1); }

const qs = new URLSearchParams();
if (DRY || !DO_SEND) qs.set('dryRun', '1');
if (TEST_AVIV) qs.set('testAviv', '1');
if (FORCE) qs.set('force', '1');
const { res, data } = await post(`/api/automation/due-practice-reminders?${qs.toString()}`);
if (!res.ok) { console.error('Error:', data); process.exit(1); }
console.log(JSON.stringify({ ok: true, dryRun: DRY || !DO_SEND, testAviv: TEST_AVIV, due: data.due, israelTime: data.israelTime, daytime: data.daytime, reminders: (data.reminders || []).map(r => ({ key: r.key, username: r.username, level: r.level, phone: r.phone ? (r.phone.slice(0,3)+'****'+r.phone.slice(-2)) : '', lastActive: r.lastActive, messagePreview: String(r.message||'').slice(0,180) })), skipped: (data.skipped || []).slice(0,30) }, null, 2));

if (TEST_AVIV && DO_SEND) {
  // Send the test message to Aviv through the local sender bot HTTP endpoint if running.
  const r = (data.reminders || [])[0];
  if (!r) { console.log('No test reminder produced.'); process.exit(0); }
  const sendPort = process.env.WA_SEND_PORT || '4488';
  const sendUrl = process.env.SENDER_URL || `http://127.0.0.1:${sendPort}/send`;
  console.log('Sending test to Aviv via sender:', sendUrl);
  const sr = await fetch(sendUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ to: r.phone, text: r.message }) }).catch(e => ({ ok:false, status:0, text: async()=>e.message }));
  const body = sr.text ? await sr.text() : '';
  console.log('Sender response:', sr.status, body.slice(0,300));
  if (!sr.ok) { console.error('Test send failed.'); process.exit(2); }
  console.log('Test sent to Aviv.');
}
