#!/usr/bin/env node
// בוט שליחה מקומי לדוחות Lamdaa.
// מתחבר לוואטסאפ האישי שלך בסריקת QR אחת (כמו "מכשירים מקושרים"),
// וכל כמה דקות שולח את הדוחות שהגיע זמנם לפי התדירות שהוגדרה בדשבורד.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const AUTH_DIR = path.join(HERE, '.auth');
const QR_PATH = path.join(HERE, 'qr.png');
const LOG_PATH = path.join(HERE, 'bot.log');
const SENT_LOG = path.join(HERE, 'sent.log');
const PAIR_PHONE_FILE = path.join(HERE, 'pair-phone.txt');
const STATUS_PATH = path.join(HERE, 'bot-status.json');
const PID_PATH = path.join(HERE, 'bot.pid');

function loadEnvFile() {
  const file = path.join(HERE, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnvFile();

const API_BASE = String(process.env.LAMDA_API_BASE || 'https://lamdaa.org').replace(/\/+$/, '');
const SECRET = String(process.env.WHATSAPP_AUTOSEND_SECRET || process.env.LAMDA_AUTOSEND_SECRET || '');
const POLL_MINUTES = Number(process.env.LAMDA_POLL_MINUTES) || 5;
const SEND_DELAY_MS = Number(process.env.LAMDA_SEND_DELAY_MS) || 2500;
const REPORT_TIMEZONE = 'Asia/Jerusalem';
const REPORT_SEND_HOUR = 18;

function getIsraelClock(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: REPORT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const map = {};
  for (const part of parts) {
    if (part.type !== 'literal') map[part.type] = part.value;
  }
  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    hour: Number(map.hour) % 24,
    minute: Number(map.minute),
  };
}

function log(...parts) {
  const line = `[${new Date().toLocaleString('he-IL')}] ${parts.join(' ')}`;
  console.log(line);
  try { fs.appendFileSync(LOG_PATH, `${line}\n`); } catch {}
}

if (SECRET.length < 16) {
  console.error('חסר LAMDA_AUTOSEND_SECRET בקובץ sender/.env — אי אפשר לשלוח דוחות.');
  process.exit(1);
}

const baileys = await import('@whiskeysockets/baileys');
const makeWASocket = baileys.default?.default ?? baileys.default ?? baileys.makeWASocket;
const useMultiFileAuthState = baileys.useMultiFileAuthState ?? baileys.default?.useMultiFileAuthState;
const DisconnectReason = baileys.DisconnectReason ?? baileys.default?.DisconnectReason;
const fetchLatestBaileysVersion = baileys.fetchLatestBaileysVersion ?? baileys.default?.fetchLatestBaileysVersion;
const Browsers = baileys.Browsers ?? baileys.default?.Browsers;

// גרסת וואטסאפ ווב עדכנית — גרסה ישנה גורמת לניתוק 405 מיד אחרי הסריקה.
let WA_VERSION;
try {
  const latest = await fetchLatestBaileysVersion();
  if (latest?.version) {
    WA_VERSION = latest.version;
    console.log(`גרסת וואטסאפ ווב: ${WA_VERSION.join('.')}`);
  }
} catch (error) {
  console.log(`לא הצלחתי לבדוק גרסת וואטסאפ ווב (${error.message}) — ממשיך עם ברירת המחדל.`);
}
const qrcodeTerminal = (await import('qrcode-terminal')).default;
const QRCode = (await import('qrcode')).default;

if (typeof makeWASocket !== 'function') {
  console.error('לא נמצאה הפונקציה makeWASocket בחבילת Baileys — נסה להריץ npm install מחדש בתיקיית sender.');
  process.exit(1);
}

// מדכא לוגים טכניים של הספרייה; רק הודעות הבוט שלנו מודפסות.
const silentLogger = {
  level: 'silent',
  child() { return this; },
  trace() {}, debug() {}, info() {}, warn() {}, error() {}, fatal() {},
};

let sock = null;
let isOpen = false;
let syncing = false;
let pairRequestedFor = '';
let handledPairRequestId = '';
let handledCancelAt = '';
let lastPairAttemptAt = 0;
let pairAttempts = 0;
let lastExact18TriggerDate = '';
const handledManualSends = new Set();

// מספר טלפון לחיבור לפי קוד התאמה (כמו "קישור עם מספר טלפון" בוואטסאפ).
function normalizePairPhone(raw) {
  let digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('9720') && digits.length >= 12 && digits.length <= 13) digits = `972${digits.slice(4)}`;
  if (digits.startsWith('0')) digits = `972${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith('5')) digits = `972${digits}`;
  return digits.length >= 10 ? digits : '';
}

let activePairPhone = normalizePairPhone(process.env.LAMDA_PAIR_PHONE || '');

function readPairPhoneFile() {
  try {
    if (!fs.existsSync(PAIR_PHONE_FILE)) return '';
    const value = normalizePairPhone(fs.readFileSync(PAIR_PHONE_FILE, 'utf8'));
    fs.rmSync(PAIR_PHONE_FILE, { force: true });
    return value;
  } catch {
    return '';
  }
}

function writeStatus(patch) {
  const state = {
    status: isOpen ? 'connected' : 'waiting',
    phone: '',
    pairCode: '',
    updatedAt: new Date().toISOString(),
    ...patch,
  };
  try { fs.writeFileSync(STATUS_PATH, `${JSON.stringify(state, null, 2)}\n`); } catch {}
  return state;
}

// מבקש מוואטסאפ קוד התאמה בן 8 תווים עבור המספר, ומעלה אותו ללוח האדמין.
async function requestPairingCode() {
  const phone = activePairPhone;
  if (!phone || !sock || isOpen) return;
  if (pairRequestedFor === phone) return;
  // לא מציפים את וואטסאפ בבקשות קוד — ניסיון אחד לדקה, ועד 3 ניסיונות למספר.
  if (Date.now() - lastPairAttemptAt < 45_000) return;
  if (pairAttempts >= 3) {
    activePairPhone = '';
    log('⚠️ לא הצלחתי לקבל קוד התאמה למספר הזה — חוזר לברקוד. בדוק שהמספר תקין ונסה שוב מהלוח.');
    return;
  }
  lastPairAttemptAt = Date.now();
  pairAttempts += 1;
  pairRequestedFor = phone;
  try {
    const code = await sock.requestPairingCode(phone);
    const pretty = String(code || '').trim();
    if (!pretty) throw new Error('וואטסאפ לא החזיר קוד');
    pairAttempts = 0;
    log(`🔢 קוד התאמה למספר ${phone}: ${pretty} — הזן אותו בוואטסאפ: הגדרות → מכשירים מקושרים → קישור עם מספר טלפון.`);
    writeStatus({ status: 'pairing', phone, pairCode: pretty });
    await reportBotStatus({ status: 'pairing', phone, pairCode: pretty });
  } catch (error) {
    pairRequestedFor = '';
    log(`⚠️ בקשת קוד התאמה נכשלה (${error.message}) — מנסה שוב בסבב הבא.`);
  }
}

// הלוח ביקש "נתק וחבר מחדש" — מנתקים את החיבור הקיים ומייצרים ברקוד חדש לסריקה.
let handledReconnectId = '';
async function forceReconnect(request) {
  log('🔄 התקבלה בקשה מהלוח לנתק ולחבר מחדש את הוואטסאפ — מייצר ברקוד חדש…');
  try { await reportBotStatus({ status: 'loggedout' }); } catch {}
  try { writeStatus({ status: 'loggedout' }); } catch {}
  try { if (sock) await sock.logout(); } catch {}
  try { sock?.ev?.removeAllListeners?.('connection.update'); } catch {}
  try { if (sock?.ws) sock.ws.close(); } catch {}
  sock = null;
  isOpen = false;
  try { fs.rmSync(AUTH_DIR, { recursive: true, force: true }); } catch {}
  try { fs.existsSync(QR_PATH) && fs.unlinkSync(QR_PATH); } catch {}
  activePairPhone = '';
  pairRequestedFor = '';
  pairAttempts = 0;
  handledPairRequestId = '';
  handledCancelAt = '';
  log('🧹 החיבור הקודם נמחק — מתחבר מחדש ומעלה ברקוד חדש ללוח האדמין.');
  setTimeout(() => connect().catch((error) => log('שגיאה בהתחברות מחדש:', error.message)), 1500);
}

// בודק אם הלוח ביקש חיבור לפי מספר, וגם קובץ מקומי (sender/pair-phone.txt).
async function pollPairRequest() {
  const fromFile = readPairPhoneFile();
  if (fromFile) {
    activePairPhone = fromFile;
    pairRequestedFor = '';
    pairAttempts = 0;
    log(`📥 התקבל מספר לחיבור מקומי: ${fromFile}`);
  }
  try {
    const res = await apiGet('/api/automation/bot-command');
    const cancelAt = res.json?.pairCancelAt || '';
    if (cancelAt && cancelAt !== handledCancelAt) {
      handledCancelAt = cancelAt;
      if (activePairPhone) {
        activePairPhone = '';
        pairRequestedFor = '';
        pairAttempts = 0;
        log('✋ בוטל החיבור לפי מספר טלפון — חזרתי לברקוד.');
      }
    }
    const request = res.json?.pairRequest;
    if (request?.phone && request.id && request.id !== handledPairRequestId) {
      handledPairRequestId = request.id;
      const phone = normalizePairPhone(request.phone);
      if (phone) {
        activePairPhone = phone;
        pairRequestedFor = '';
        pairAttempts = 0;
        log(`📥 הלוח ביקש לחבר את המספר ${phone} בקוד התאמה.`);
      }
    }
    const reconnect = res.json?.reconnectRequest;
    if (reconnect?.id && reconnect.id !== handledReconnectId) {
      handledReconnectId = reconnect.id;
      await forceReconnect(reconnect);
    }
    const manual = res.json?.manualSend;
    if (manual?.id) await processManualSend(manual);
    const contactQueue = res.json?.contactQueue;
    if (Array.isArray(contactQueue) && contactQueue.length) {
      await processContactQueue(contactQueue);
    }
  } catch {}
  if (activePairPhone && !isOpen) await requestPairingCode();
}

const AUTHORIZED = { 'Content-Type': 'application/json', Authorization: `Bearer ${SECRET}` };

async function apiGet(pathname) {
  const response = await fetch(`${API_BASE}${pathname}`, {
    headers: AUTHORIZED,
    signal: AbortSignal.timeout(20000),
  });
  const text = await response.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { ok: response.ok, status: response.status, json, text };
}

async function apiPost(pathname, body = {}) {
  const response = await fetch(`${API_BASE}${pathname}`, {
    method: 'POST',
    headers: AUTHORIZED,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(25000),
  });
  const text = await response.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { ok: response.ok, status: response.status, json, text };
}

// מדווח לשרת את מצב החיבור (ברקוד / מחובר / מנותק) כדי שיוצג בלוח האדמין.
async function reportBotStatus(body) {
  try {
    const res = await apiPost('/api/automation/bot-status', body);
    if (!res.ok) log(`⚠️ עדכון מצב הבוט בלוח האדמין נכשל (HTTP ${res.status}).`);
    return res;
  } catch (error) {
    log(`⚠️ עדכון מצב הבוט בלוח האדמין נכשל: ${error.message}`);
    return { ok: false };
  }
}

function normalizePhone(raw) {
  let digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('9720') && digits.length >= 12 && digits.length <= 13) digits = `972${digits.slice(4)}`;
  if (digits.startsWith('0') && digits.length >= 9 && digits.length <= 10) return `972${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith('5')) return `972${digits}`;
  return digits;
}

async function resolveWhatsAppJid(phone) {
  const fallbackJid = `${phone}@s.whatsapp.net`;
  if (!sock || typeof sock.onWhatsApp !== 'function') {
    return { jid: fallbackJid, exists: true };
  }
  try {
    const results = await sock.onWhatsApp(phone);
    const first = Array.isArray(results) ? results[0] : null;
    if (first?.exists && first?.jid) {
      return { jid: first.jid, exists: true };
    }
  } catch {}
  // גם אם onWhatsApp לא החזיר תשובה חד-משמעית (למשל מגבלת קצב או LID), מנסים לשלוח ישירות ל-JID.
  return { jid: fallbackJid, exists: true };
}

async function syncNow() {
  if (syncing || !isOpen || !sock) return;
  syncing = true;
  try {
    const due = await apiPost('/api/automation/due-reports');
    if (!due.ok) {
      log(`שגיאה בשליפת הדוחות (HTTP ${due.status}): ${String(due.json?.error || due.text).slice(0, 200)}`);
      return;
    }
    const reports = due.json?.reports || [];
    if (!reports.length) {
      log('אין דוחות שהגיע זמנם.');
      return;
    }
    const defaultReportDate = due.json?.reportDate || getIsraelClock().dateStr;
    log(`נמצאו ${reports.length} דוחות לשליחה (תאריך ${defaultReportDate}).`);
    for (const report of reports) {
      const deliveredPhones = [];
      const failedPhones = [];
      const phones = report.parentPhones || [];
      for (let index = 0; index < phones.length; index += 1) {
        const phone = normalizePhone(phones[index]);
        if (!phone) continue;
        const parentName = String((report.parentNames || [])[index] || '').trim();
        const text = `${parentName ? `היי ${parentName} 👋\n\n` : ''}${report.text}`;
        try {
          const resolved = await resolveWhatsAppJid(phone);
          if (!resolved.exists) {
            const msg = 'המספר לא רשום בוואטסאפ';
            failedPhones.push({ phone, error: msg, permanent: true });
            log(`  ✖ ${report.displayName} → ${phone}: ${msg}`);
            continue;
          }
          await sock.sendMessage(resolved.jid, { text });
          deliveredPhones.push(phone);
          log(`  ✔ ${report.displayName} → ${phone}${parentName ? ` (${parentName})` : ''}`);
          try { fs.appendFileSync(SENT_LOG, `${new Date().toISOString()}\t${report.key}\t${phone}\n`); } catch {}
        } catch (error) {
          failedPhones.push({ phone, error: error.message || 'שגיאת שליחה', permanent: false });
          log(`  ✖ ${report.displayName} → ${phone}: ${error.message}`);
        }
        await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
      }
      if (deliveredPhones.length > 0 || failedPhones.length > 0) {
        const ack = await apiPost('/api/automation/report-sent', {
          key: report.key,
          reportDate: report.reportDate || defaultReportDate,
          delivered: deliveredPhones.length,
          deliveredPhones,
          failedPhones,
        });
        if (ack.ok) {
          if (ack.json?.completedToday) {
            log(`  ✔ הדוח של ${report.displayName} נשלח לכל ההורים (${ack.json.sentCount}/${ack.json.totalParents}) וסומן כהושלם להיום`);
          } else {
            log(`  ⚠ הדוח של ${report.displayName} נשלח חלקית (${deliveredPhones.length}/${phones.length}) — ההורים שנותרו יישלחו בניסיון הבא`);
          }
        } else {
          log(`  ⚠ סימון "נשלח" נכשל (HTTP ${ack.status}) — הדוח יישלח שוב בסבב הבא`);
        }
      }
    }
    // --- תזכורות תרגול (3 ימים ללא תרגול) ---
    try {
      const duePr = await apiPost('/api/automation/due-practice-reminders');
      if (duePr.ok) {
        const reminders = duePr.json?.reminders || [];
        if (reminders.length) {
          log(`נמצאו ${reminders.length} תזכורות תרגול לשליחה.`);
          for (const r of reminders) {
            const phone = String(r.phone || '').replace(/\D/g, '');
            if (!phone) { log(`  ✖ ${r.username}: אין מספר`); continue; }
            try {
              const resolved = await resolveWhatsAppJid(phone);
              if (!resolved.exists) {
                log(`  ✖ ${r.username} → ${phone}: המספר לא רשום בוואטסאפ`);
                await apiPost('/api/automation/practice-reminder-sent', { key: r.key, phone, delivered: 0, lastActive: r.lastActive });
                continue;
              }
              await sock.sendMessage(resolved.jid, { text: r.message });
              log(`  ✔ תזכורת תרגול → ${r.username} → ${phone}`);
              await apiPost('/api/automation/practice-reminder-sent', { key: r.key, phone, delivered: 1, lastActive: r.lastActive, challenge: r.challenge || null });
            } catch (error) {
              log(`  ✖ ${r.username} → ${phone}: ${error.message}`);
              await apiPost('/api/automation/practice-reminder-sent', { key: r.key, phone, delivered: 0, lastActive: r.lastActive }).catch(() => {});
            }
            await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
          }
        }
      } else if (duePr.status && duePr.status !== 404) {
        log(`שגיאה בשליפת תזכורות תרגול (HTTP ${duePr.status}): ${String(duePr.json?.error || duePr.text).slice(0, 200)}`);
      }
    } catch (prErr) {
      log(`שגיאה בסבב תזכורות תרגול: ${prErr.message}`);
    }

  } catch (error) {
    log(`שגיאה בסבב השליחה: ${error.message}`);
  } finally {
    syncing = false;
  }
}

function checkExactDailyTrigger() {
  if (!isOpen || syncing) return;
  const il = getIsraelClock();
  if (il.hour === REPORT_SEND_HOUR && lastExact18TriggerDate !== il.dateStr) {
    lastExact18TriggerDate = il.dateStr;
    log(`⏰ הגיעה השעה ${REPORT_SEND_HOUR}:00 שעון ישראל — בודק ושולח דוחות יומיים לכל ההורים.`);
    syncNow();
  }
}

// שליחה ידנית של דוח בודד מהלוח — הבוט שולח אותה בעצמו, בלי לפתוח וואטסאפ.
async function processManualSend(request) {
  const id = String(request?.id || '');
  if (!id || !isOpen || !sock) return;
  if (handledManualSends.has(id)) return;
  const requestedAt = Date.parse(request.at || '') || 0;
  // בקשה מלפני יותר מ-10 דקות לא נשלחת יותר — שהבוט לא ישלח דוח ישן כשהוא מתחבר מחדש.
  if (requestedAt && Date.now() - requestedAt > 10 * 60 * 1000) {
    handledManualSends.add(id);
    return;
  }
  handledManualSends.add(id);
  const res = await apiPost('/api/automation/manual-report', { id });
  if (!res.ok) {
    log(`⚠️ שליחה ידנית נכשלה (HTTP ${res.status}): ${String(res.json?.error || res.text).slice(0, 160)}`);
    return;
  }
  const report = res.json || {};
  const phone = normalizePhone(report.phone || '');
  if (!phone) {
    log('⚠️ בקשת שליחה ידנית בלי מספר טלפון תקין.');
    return;
  }
  const parentName = String(report.parentName || '').trim();
  const text = `${parentName ? `היי ${parentName} 👋\n\n` : ''}${report.text || ''}`;
  try {
    const resolved = await resolveWhatsAppJid(phone);
    if (!resolved.exists) {
      throw new Error('המספר לא רשום בוואטסאפ');
    }
    await sock.sendMessage(resolved.jid, { text });
    log(`📤 דוח ידני נשלח: ${report.displayName || report.key} → ${phone}`);
    try { fs.appendFileSync(SENT_LOG, `${new Date().toISOString()}\t${report.key}\t${phone}\tmanual\n`); } catch {}
    await apiPost('/api/automation/report-sent', { key: report.key, delivered: 1, manualId: id });
  } catch (error) {
    log(`✖ שליחת הדוח הידני נכשלה: ${error.message}`);
    // משחררים את הבקשה כדי שלא תיתקע בלוח.
    await apiPost('/api/automation/report-sent', { key: report.key, delivered: 0, manualId: id });
  }
}

const handledContactSends = new Set();
async function processContactQueue(queue) {
  if (!isOpen || !sock || !Array.isArray(queue) || !queue.length) return;
  const ownPhone = normalizePhone(String(sock.user?.id || '').split('@')[0].split(':')[0]);
  for (const item of queue) {
    const id = String(item?.id || '').trim();
    const text = String(item?.text || '').trim();
    if (!id || !text || handledContactSends.has(id)) continue;
    handledContactSends.add(id);
    const targetPhone = (item.to && item.to !== 'self') ? normalizePhone(item.to) : ownPhone;
    if (!targetPhone) {
      await apiPost('/api/automation/contact-sent', { id, delivered: false, error: 'לא נמצא מספר יעד לשליחה' });
      continue;
    }
    try {
      const resolved = await resolveWhatsAppJid(targetPhone);
      if (!resolved.exists) throw new Error('המספר לא רשום בוואטסאפ');
      await sock.sendMessage(resolved.jid, { text });
      log(`📩 הודעה ישירה נשלחה (${item.senderName || id}) → ${targetPhone}`);
      try { fs.appendFileSync(SENT_LOG, `${new Date().toISOString()}\tcontact:${id}\t${targetPhone}\n`); } catch {}
      await apiPost('/api/automation/contact-sent', { id, delivered: true });
    } catch (error) {
      log(`✖ שליחת הודעה ישירה נכשלה (${id} → ${targetPhone}): ${error.message}`);
      await apiPost('/api/automation/contact-sent', { id, delivered: false, error: error.message || 'שגיאת שליחה' });
    }
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }
}

async function connect() {
  fs.mkdirSync(AUTH_DIR, { recursive: true });
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
  sock = makeWASocket({
    auth: state,
    ...(WA_VERSION ? { version: WA_VERSION } : {}),
    logger: silentLogger,
    printQRInTerminal: false,
    // פלטפורמת macOS נדרשת — עם WEB וואטסאפ מחזיר 405 לפני יצירת ברקוד.
    browser: Browsers.macOS('Desktop'),
    syncFullHistory: false,
    markOnlineOnConnect: false,
  });

  pairRequestedFor = '';
  sock.ev.on('creds.update', saveCreds);

  // האזנה להודעות נכנסות — בדיקת תשובות למini challenge בתזכורות תרגול.
  sock.ev.on('messages.upsert', async (upsert) => {
    try {
      const msgs = upsert?.messages || [];
      for (const m of msgs) {
        if (!m?.message || m.key?.fromMe) continue;
        const jid = m.key?.remoteJid || '';
        if (!jid.endsWith('@s.whatsapp.net')) continue;
        const phone = normalizePhone(jid.split('@')[0].split(':')[0]);
        if (!phone) continue;
        const text = String(m.message?.conversation || m.message?.extendedTextMessage?.text || '').trim();
        if (!text) continue;
        const stopWords = ['stop','הסר','להפסיק','הפסק','אל תשלחו','לא רוצה','ביטול'];
        const isStop = stopWords.some((k) => text.toLowerCase().includes(k));
        if (isStop) {
          await apiPost('/api/automation/practice-reminder-opt-out', { phone });
          try { await sock.sendMessage(jid, { text: 'הוסרת מרשימת התזכורות. אפשר לחזור בכל עת.' }); } catch {}
          continue;
        }
        // only handle short numeric replies (1/2/3)
        if (!/^[1-3]$/.test(text)) continue;
        const res = await apiPost('/api/automation/practice-reminder-reply', { phone, reply: text });
        if (res.ok && res.json?.feedback) {
          try { await sock.sendMessage(jid, { text: res.json.feedback }); } catch {}
        }
      }
    } catch (e) { log('שגיאה בטיפול בהודעה נכנסת:', e.message); }
  });

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      qrcodeTerminal.generate(qr, { small: true });
      try {
        await QRCode.toFile(QR_PATH, qr, { width: 460, margin: 1 });
        log('📱 נוצר QR חדש — נשמר בקובץ sender/qr.png. סרוק אותו מהטלפון: וואטסאפ → הגדרות → מכשירים מקושרים → קישור מכשיר.');
        const dataUrl = await QRCode.toDataURL(qr, { width: 460, margin: 1 });
        const uploaded = await reportBotStatus({ status: 'qr', qrPng: dataUrl });
        if (uploaded.ok) log('🔗 הברקוד הועלה ללוח האדמין → דוחות וואטסאפ → חיבור הוואטסאפ לבוט.');
        writeStatus({ status: 'qr' });
      } catch (error) {
        log(`לא הצלחתי לשמור את ה-QR לתמונה (${error.message}) — סרוק את הקוד שמודפס למעלה.`);
      }
      // אם הוגדר מספר טלפון — מבקשים קוד התאמה במקום לסרוק.
      if (activePairPhone) await requestPairingCode();
    }
    if (connection === 'open') {
      isOpen = true;
      log(`✅ הוואטסאפ מחובר. הבוט פעיל וישלח דוחות יומיים בשעה ${REPORT_SEND_HOUR}:00 שעון ישראל (בדיקה כל ${POLL_MINUTES} דקות).`);
      try { fs.existsSync(QR_PATH) && fs.unlinkSync(QR_PATH); } catch {}
      const ownPhone = String(sock.user?.id || '').split('@')[0].split(':')[0];
      activePairPhone = '';
      pairRequestedFor = '';
      writeStatus({ status: 'connected', phone: ownPhone, pairCode: '' });
      await reportBotStatus({ status: 'connected', phone: ownPhone });
      await syncNow();
    }
    if (connection === 'close') {
      isOpen = false;
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const loggedOut = statusCode === DisconnectReason?.loggedOut || statusCode === 401;
      if (loggedOut) {
        log('❌ החיבור בוטל מהטלפון (המכשיר הוסר מהמכשירים המקושרים). מפעיל מחדש כדי להציג QR חדש…');
        await reportBotStatus({ status: 'loggedout' });
        try { fs.rmSync(AUTH_DIR, { recursive: true, force: true }); } catch {}
        setTimeout(() => connect().catch((error) => log('שגיאה בהתחברות:', error.message)), 3000);
      } else {
        log(`⚠️ החיבור נותק (${statusCode ?? 'ללא קוד'}) — מתחבר שוב בעוד 5 שניות…`);
        setTimeout(() => connect().catch((error) => log('שגיאה בהתחברות חוזרת:', error.message)), 5000);
      }
    }
  });
}

function removePidFile() {
  try {
    if (fs.existsSync(PID_PATH) && Number(fs.readFileSync(PID_PATH, 'utf8')) === process.pid) {
      fs.rmSync(PID_PATH, { force: true });
    }
  } catch {}
}

process.on('SIGINT', () => {
  log('הבוט נעצר.');
  removePidFile();
  process.exit(0);
});
process.on('SIGTERM', () => {
  log('הבוט נעצר.');
  removePidFile();
  process.exit(0);
});

try { fs.writeFileSync(PID_PATH, `${process.pid}\n`); } catch {}

log(`מתחבר… (שרת: ${API_BASE}, שעת שליחה יומית ${REPORT_SEND_HOUR}:00 שעון ישראל, בדיקה כל ${POLL_MINUTES} דקות${activePairPhone ? `, חיבור לפי מספר ${activePairPhone}` : ''})`);
writeStatus({ status: 'starting' });
await connect();
setInterval(syncNow, POLL_MINUTES * 60 * 1000);
setInterval(checkExactDailyTrigger, 30_000);
setInterval(() => { pollPairRequest().catch(() => {}); }, 5_000);
