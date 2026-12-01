#!/usr/bin/env node
// שרת קטן שמגיש רק את דף החיבור (ברקוד / קוד התאמה לפי מספר) — לא חושף שום קובץ אחר בתיקייה.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.LAMDA_QR_PORT) || 4455;
const HOST = '127.0.0.1';
const PAIR_PHONE_FILE = path.join(HERE, 'pair-phone.txt');
const STATUS_FILE = path.join(HERE, 'bot-status.json');

const FILES = {
  '/': { file: 'qr.html', type: 'text/html; charset=utf-8' },
  '/qr.html': { file: 'qr.html', type: 'text/html; charset=utf-8' },
  '/qr.png': { file: 'qr.png', type: 'image/png' },
};

function readStatus() {
  try {
    const raw = fs.readFileSync(STATUS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const qrExists = fs.existsSync(path.join(HERE, 'qr.png'));
    return {
      status: parsed.status || 'waiting',
      phone: parsed.phone || '',
      pairCode: parsed.pairCode || '',
      updatedAt: parsed.updatedAt || null,
      qrAvailable: qrExists,
    };
  } catch {
    return { status: 'waiting', phone: '', pairCode: '', updatedAt: null, qrAvailable: fs.existsSync(path.join(HERE, 'qr.png')) };
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${HOST}`).pathname;

  // חיבור לפי מספר טלפון: הדף שולח לכאן מספר, והבוט קורא את הקובץ.
  if (pathname === '/pair' && req.method === 'POST') {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; if (raw.length > 4096) req.destroy(); });
    req.on('end', () => {
      let phone = '';
      try { phone = String(JSON.parse(raw || '{}').phone || ''); } catch {}
      const digits = phone.replace(/\D+/g, '');
      if (digits.length < 9) {
        sendJson(res, 400, { ok: false, error: 'מספר טלפון לא תקין' });
        return;
      }
      try {
        fs.writeFileSync(PAIR_PHONE_FILE, `${digits}\n`);
        sendJson(res, 200, { ok: true });
      } catch (error) {
        sendJson(res, 500, { ok: false, error: error.message });
      }
    });
    return;
  }

  if (pathname === '/status.json') {
    sendJson(res, 200, readStatus());
    return;
  }

  const entry = FILES[pathname];
  if (!entry) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('not found');
    return;
  }
  const filePath = path.join(HERE, entry.file);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('הברקוד עוד לא נוצר — הבוט עדיין מתחבר. רענן בעוד כמה שניות.');
    return;
  }
  res.writeHead(200, {
    'Content-Type': entry.type,
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`דף החיבור: http://${HOST}:${PORT}/`);
});
