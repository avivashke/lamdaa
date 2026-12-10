#!/usr/bin/env node
// Adds a parent's WhatsApp number to the daily report of one or more learners.
// The numbers live in the app settings (not in the code), so this script writes
// them through the teacher dashboard API.
//
// Usage:
//   ADMIN_USERNAME=... ADMIN_PASSWORD=... node scripts/set-parent-phone.mjs 0544295515 אודי --students HADAR,MAAYAN
//   ... --base http://localhost:3000   (default: https://lamdaa.org)
//   ... --dry-run                      (show the change, write nothing)
//   ... --freq daily                   (change the report frequency; default: keep it)
//
// The number is added to the first free parent slot of each learner. Existing
// numbers and the report frequency stay as they are; a number that is already
// saved on a learner is skipped.

const args = process.argv.slice(2);
const valueOf = (flag) => {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : '';
};
const phone = String(args[0] || '').trim();
const parentName = String(args[1] || '').trim();
const students = String(valueOf('--students') || 'HADAR,MAAYAN')
  .split(',')
  .map((key) => key.trim())
  .filter(Boolean);
const base = String(valueOf('--base') || process.env.LAMDA_BASE || 'https://lamdaa.org').replace(/\/+$/, '');
const dryRun = args.includes('--dry-run');
const username = String(process.env.ADMIN_USERNAME || '').trim();
const password = String(process.env.ADMIN_PASSWORD || '');

const digits = phone.replace(/\D+/g, '');
if (digits.length < 9 || digits.length > 15) {
  console.error('שימוש: node scripts/set-parent-phone.mjs 0544295515 שם_ההורה --students HADAR,MAAYAN');
  process.exit(1);
}
if (!username || !password) {
  console.error('חסרים ADMIN_USERNAME ו-ADMIN_PASSWORD (סיסמת לוח המורה).');
  process.exit(1);
}

async function api(path, options = {}) {
  const response = await fetch(`${base}/api${path}`, options);
  const text = await response.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = null; }
  if (!response.ok) {
    throw new Error(`${options.method || 'GET'} ${path} → ${response.status}: ${(body && (body.error || body.message)) || text.slice(0, 200)}`);
  }
  return body;
}

const login = await api('/auth/admin/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
});
const auth = { 'Content-Type': 'application/json', Authorization: `Bearer ${login.token}` };

const current = await api('/admin/whatsapp-reports', { headers: auth });
const byKey = new Map((current.students || []).map((student) => [student.key, student]));
const update = {};

for (const key of students) {
  const student = byKey.get(key);
  if (!student) {
    console.warn(`⚠️  לא נמצא תלמיד/ה עם המפתח ${key} — דולג/ה`);
    continue;
  }
  const phones = Array.isArray(student.parentPhones) ? [...student.parentPhones] : ['', '', ''];
  const names = Array.isArray(student.parentNames) ? [...student.parentNames] : ['', '', ''];
  while (phones.length < 3) phones.push('');
  while (names.length < 3) names.push('');
  const already = phones.some((saved) => saved && saved.replace(/\D+/g, '').slice(-9) === digits.slice(-9));
  if (already) {
    console.log(`• ${student.displayName || student.username}: המספר כבר רשום — לא שונה`);
    continue;
  }
  const slot = phones.findIndex((saved) => !saved);
  if (slot < 0) {
    console.warn(`⚠️  ${student.displayName || student.username}: כל שלושת משבצות ההורים תפוסות (${phones.join(', ')}) — דולג/ה`);
    continue;
  }
  phones[slot] = digits;
  names[slot] = parentName || names[slot] || '';
  const freq = String(valueOf('--freq') || student.reportFrequency || 'weekly');
  update[key] = { parentPhones: phones, parentNames: names, reportFrequency: freq };
  console.log(`• ${student.displayName || student.username}: הורה ${slot + 1} → ${digits} ${parentName ? `(${parentName})` : ''} · תדירות ${update[key].reportFrequency} · דוח הבא ${student.reportDue ? 'ממתין' : 'לפי המועד'}`);
}

if (!Object.keys(update).length) {
  console.log('לא היה מה לעדכן.');
  process.exit(0);
}
if (dryRun) {
  console.log('--- dry run, לא נשמר כלום ---');
  console.log(JSON.stringify(update, null, 2));
  process.exit(0);
}

await api('/admin/whatsapp-reports', { method: 'PUT', headers: auth, body: JSON.stringify({ students: update }) });
const after = await api('/admin/whatsapp-reports', { headers: auth });
for (const key of Object.keys(update)) {
  const student = (after.students || []).find((item) => item.key === key);
  console.log(`✅ ${student?.displayName || key}: ${(student?.parentPhones || []).filter(Boolean).join(', ')}`);
}
