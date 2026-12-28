// Lamdaa — subscription full-body extractor (runs on the ASUS).
//
// Why: Haaretz/TheMarker full bodies are never extracted server-side;
// they enter Lamdaa only via POST /api/news/fullbody, from Aviv's own
// subscription. This script closes the loop after each twice-daily news
// refresh: it asks the app which Haaretz/TheMarker feed items (Hebrew +
// English editions) still lack a stored body, opens each in the ASUS
// server Chrome (the profile Aviv signs into Haaretz with), extracts the
// article from the rendered page, and posts the paragraphs back.
//
// The ingest secret is read in place from ~/.secrets and never logged.
// If the Chrome profile is not signed into Haaretz, pages come back
// paywalled and NOTHING is stored — the run log says so plainly.
import fs from 'node:fs';
import path from 'node:path';
import { extractArticleFromHtml } from '../server/article-extract.js';

const HOME = process.env.HOME;
const SECRET = fs.readFileSync(path.join(HOME, '.secrets', 'lamdaa-news-ingest-secret'), 'utf8').trim();
const API = 'https://lamdaa.org';
const LOG = path.join(HOME, 'lamdaa-extract', 'run.log');
const CDP = 'http://127.0.0.1:9222';
const MIN_CHARS = 1200;

function log(line) {
  const s = `[${new Date().toISOString()}] ${line}`;
  console.log(s);
  try { fs.appendFileSync(LOG, s + '\n'); } catch (e) {}
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function connectCdp() {
  const list = await (await fetch(CDP + '/json/list')).json();
  const target = list.find(t => t.type === 'page') || list[0];
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await new Promise(r => ws.onopen = r);
  return { ws, send };
}

async function openTab(url) {
  const t = await (await fetch(CDP + '/json/new?' + encodeURIComponent(url), { method: 'PUT' })).json();
  return t;
}
async function closeTab(id) { try { await fetch(CDP + '/json/close/' + id); } catch (e) {} }

async function extractViaTab(send, url) {
  await send('Page.navigate', { url });
  await sleep(8000);
  const res = await send('Runtime.evaluate', { expression: 'document.documentElement.outerHTML', returnByValue: true });
  const html = res && res.result && res.result.result && res.result.result.value;
  if (!html) return null;
  return extractArticleFromHtml(html, url);
}

(async () => {
  let missing = [];
  try {
    const r = await fetch(API + '/api/news/fullbody-missing', { headers: { 'x-news-ingest-secret': SECRET } });
    const j = await r.json();
    if (!j.ok) { log('missing-list failed: ' + JSON.stringify(j).slice(0, 160)); process.exit(1); }
    missing = j.missing || [];
  } catch (e) { log('missing-list error: ' + e.message); process.exit(1); }
  log(`run start: ${missing.length} items missing bodies`);
  if (!missing.length) { log('run done: nothing to extract'); return; }

  const { ws, send } = await connectCdp();
  await send('Page.enable'); await send('Runtime.enable');
  let stored = 0, paywalled = 0, failed = 0;
  for (const item of missing.slice(0, 60)) {
    const tab = await openTab('about:blank').catch(() => null);
    try {
      const a = await extractViaTab(send, item.url);
      const blocks = (a && a.textBlocks) || [];
      const chars = blocks.join(' ').length;
      const teaser = blocks.join(' ').includes('available to subscribers only') || /מנויים בלבד/.test(blocks.join(' '));
      if (!a || blocks.length < 4 || chars < MIN_CHARS || teaser) {
        paywalled++;
        log(`paywalled/empty (${chars} chars, ${blocks.length} blocks): ${item.url.slice(0, 90)}`);
      } else {
        const r = await fetch(API + '/api/news/fullbody', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-news-ingest-secret': SECRET },
          body: JSON.stringify({ url: item.url, feedUrl: item.feedUrl || item.url, title: a.title || item.title || '', body: blocks }),
        });
        const j = await r.json().catch(() => ({}));
        if (j.ok) { stored++; log(`stored ${j.paragraphs} paras (${chars} chars): ${item.url.slice(0, 90)}`); }
        else { failed++; log('store failed: ' + JSON.stringify(j).slice(0, 140) + ' ' + item.url.slice(0, 80)); }
      }
    } catch (e) {
      failed++;
      log('extract error: ' + e.message + ' ' + item.url.slice(0, 80));
    } finally {
      if (tab && tab.id) await closeTab(tab.id);
    }
    await sleep(2500);
  }
  try { ws.close(); } catch (e) {}
  log(`run done: stored=${stored} paywalled=${paywalled} failed=${failed} of ${missing.length} missing`);
})().catch(e => { log('fatal: ' + e.message); process.exit(1); });
