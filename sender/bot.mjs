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
const SECRET = String(process.env.LAMDA_AUTOSEND_SECRET || '');
const POLL_MINUTES = Number(process.env.LAMDA_POLL_MINUTES) || 15;
const SEND_DELAY_MS = Number(process.env.LAMDA_SEND_DELAY_MS) || 2500;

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

const AUTHORIZED = { 'Content-Type': 'application/json', Authorization: `Bearer ${SECRET}` };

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
  const digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  return digits.startsWith('0') ? `972${digits.slice(1)}` : digits;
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
    log(`נמצאו ${reports.length} דוחות לשליחה.`);
    for (const report of reports) {
      let delivered = 0;
      const phones = report.parentPhones || [];
      for (let index = 0; index < phones.length; index += 1) {
        const phone = normalizePhone(phones[index]);
        if (!phone) continue;
        const parentName = String((report.parentNames || [])[index] || '').trim();
        const text = `${parentName ? `היי ${parentName} 👋\n\n` : ''}${report.text}`;
        try {
          await sock.sendMessage(`${phone}@s.whatsapp.net`, { text });
          delivered += 1;
          log(`  ✔ ${report.displayName} → ${phone}`);
          try { fs.appendFileSync(SENT_LOG, `${new Date().toISOString()}\t${report.key}\t${phone}\n`); } catch {}
        } catch (error) {
          log(`  ✖ ${report.displayName} → ${phone}: ${error.message}`);
        }
        await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
      }
      if (delivered > 0) {
        const ack = await apiPost('/api/automation/report-sent', { key: report.key, delivered });
        if (ack.ok) log(`  ✔ הדוח של ${report.displayName} סומן כנשלח`);
        else log(`  ⚠ סימון "נשלח" נכשל (HTTP ${ack.status}) — הדוח יישלח שוב בסבב הבא`);
      }
    }
  } catch (error) {
    log(`שגיאה בסבב השליחה: ${error.message}`);
  } finally {
    syncing = false;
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

  sock.ev.on('creds.update', saveCreds);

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
      } catch (error) {
        log(`לא הצלחתי לשמור את ה-QR לתמונה (${error.message}) — סרוק את הקוד שמודפס למעלה.`);
      }
    }
    if (connection === 'open') {
      isOpen = true;
      log('✅ הוואטסאפ מחובר. הבוט פעיל וישלח דוחות כל ' + POLL_MINUTES + ' דקות.');
      try { fs.existsSync(QR_PATH) && fs.unlinkSync(QR_PATH); } catch {}
      const ownPhone = String(sock.user?.id || '').split('@')[0].split(':')[0];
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

process.on('SIGINT', () => {
  log('הבוט נעצר.');
  process.exit(0);
});

log(`מתחבר… (שרת: ${API_BASE}, בדיקה כל ${POLL_MINUTES} דקות)`);
await connect();
setInterval(syncNow, POLL_MINUTES * 60 * 1000);
