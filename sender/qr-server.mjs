#!/usr/bin/env node
// שרת קטן שמגיש רק את דף הברקוד ואת התמונה — לא חושף שום קובץ אחר בתיקייה.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.LAMDA_QR_PORT) || 4455;
const HOST = '127.0.0.1';

const FILES = {
  '/': { file: 'qr.html', type: 'text/html; charset=utf-8' },
  '/qr.html': { file: 'qr.html', type: 'text/html; charset=utf-8' },
  '/qr.png': { file: 'qr.png', type: 'image/png' },
};

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${HOST}`).pathname;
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
  console.log(`דף הברקוד: http://${HOST}:${PORT}/`);
});
