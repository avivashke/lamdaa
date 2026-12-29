// ---------------------------------------------------------------------
// Lamdaa — Full article extraction helpers for the News reader.
// Fetches a source URL and returns a sanitized HTML body with inline images
// and emphasis preserved. No external deps.
// ---------------------------------------------------------------------
import * as NewsFeed from './news-feed.js';


export function sanitizeArticleHtml(html) {
  const src = String(html || '');
  if (!src) return '';
  let out = src
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, ' ')
    .replace(/<form[\s\S]*?<\/form>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  out = out.replace(/<(\/?)(h1|h2|h3|h4|h5|h6|p|br|strong|b|em|i|u|ul|ol|li|figure|figcaption|blockquote|img)(\b[^>]*)>/gi, (m, slash, tag, attrs) => {
    const t = String(tag).toLowerCase();
    if (t === 'br') return '<br>';
    if (t === 'img') {
      const srcm = String(attrs||'').match(/\bsrc\s*=\s*["']([^"']+)["']/i);
      const altm = String(attrs||'').match(/\balt\s*=\s*["']([^"']*)["']/i);
      let u = srcm ? srcm[1].trim() : '';
      if (!u || /^data:/i.test(u)) return '';
      if (u.startsWith('//')) u = 'https:' + u;
      if (!/^https?:\/\//i.test(u)) return '';
      const alt = (altm ? altm[1] : '').replace(/[<>"']/g, '').slice(0, 160);
      return `<img src="${u.replace(/"/g,'&quot;')}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer">`;
    }
    const keep = ['h1','h2','h3','h4','h5','h6','p','strong','b','em','i','u','ul','ol','li','figure','figcaption','blockquote'];
    if (keep.includes(t)) return `<${slash}${t === 'h1' ? 'h2' : t}>`;
    return '';
  });
  out = out.replace(/<(?!\/?(?:h2|h3|h4|h5|h6|p|br|strong|b|em|i|u|ul|ol|li|figure|figcaption|blockquote|img)\b)[^>]*>/gi, ' ');
  out = out.replace(/<p>\s*<\/p>/gi, '')
    .replace(/<(h2|h3|h4|h5|h6|figure|figcaption|blockquote|li|ul|ol)>\s*<\/\1>/gi, '')
    .replace(/(\s*<br>\s*){3,}/gi, '<br><br>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return out.slice(0, 120000);
}

function decodeHtmlEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&#8217;/gi, "'")
    .replace(/&lsquo;|&#8216;/gi, "'")
    .replace(/&rdquo;|&#8221;/gi, '"')
    .replace(/&ldquo;|&#8220;/gi, '"')
    .replace(/&ndash;|&#8211;/gi, '–')
    .replace(/&mdash;|&#8212;/gi, '—')
    .replace(/&#(\d+);/g, (_, n) => { const c = Number(n); return c > 0 && c < 0x10ffff ? String.fromCodePoint(c) : ''; })
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => { const c = parseInt(n, 16); return c > 0 && c < 0x10ffff ? String.fromCodePoint(c) : ''; });
}
function cleanText(s) {
  const base = NewsFeed.cleanNewsTextForDisplay ? NewsFeed.cleanNewsTextForDisplay(s) : String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  return decodeHtmlEntities(base).replace(/\s+/g, ' ').trim();
}

export function extractArticleFromHtml(html, pageUrl) {
  const raw = String(html || '');
  if (!raw) return { title: '', bodyHtml: '', textBlocks: [], images: [] };
  const titleM = raw.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
    || raw.match(/<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']+)["']/i)
    || raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    || raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  let title = cleanText(titleM ? titleM[1] : '').slice(0, 300);
  title = title.replace(/\s+(Illustration|Photo|Photograph|Image|Credit|Picture|Crédit|Photographie|Dessin|Figure)\b[^.]*$/i,'').replace(/\s*[|–—-]\s*(Getty Images?|Reuters|AP|AFP|Shutterstock|Courtesy of|Photo by|Illustration by|Photographie par)[^.]*$/i,'').replace(/\s*\((?:Photo|Illustration|Credit|Crédit)[^)]*\)\s*$/i,'').trim();
  if (title.length > 160) { const cut=title.slice(0,160); const m=cut.match(/^(.*?[.!?](?:\s|$))/); title = (m && m[1].trim().length>40) ? m[1].trim() : (cut.slice(0,cut.lastIndexOf(' ') > 60 ? cut.lastIndexOf(' ') : 160).trim() + '…'); }
  let block = '';
  // Pick the article container with the most paragraph text (Haaretz has multiple <article> teasers).
  const articleMatches = [...raw.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)];
  let best = null; let bestScore = 0;
  for (const am of articleMatches) {
    const inner = am[1] || '';
    const pCount = (inner.match(/<p\b/gi) || []).length;
    const textLen = inner.replace(/<[^>]+>/g, ' ').trim().length;
    const score = textLen + pCount * 200;
    if (score > bestScore) { bestScore = score; best = inner; }
  }
  if (best && bestScore > 400) block = best;
  // Haaretz.com fix (29 Dec 2026): the page carries dozens of teaser
  // <article> elements that still beat the >400 gate while the real body
  // lives in a <main> element -- and there can be several <main> elements
  // (e.g. a print-format one first). Score EVERY <main> as a candidate the
  // same way as <article> and let the largest container win.
  for (const mm of raw.matchAll(/<main\b[^>]*>([\s\S]*?)<\/main>/gi)) {
    const inner = mm[1] || '';
    const pCount = (inner.match(/<p\b/gi) || []).length;
    const textLen = inner.replace(/<[^>]+>/g, ' ').trim().length;
    const score = textLen + pCount * 200;
    if (score > bestScore) { bestScore = score; block = inner; }
  }
  if (!block) { const mainM = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i); if (mainM && mainM[1].length > 400) block = mainM[1]; }
  if (!block) block = raw;
  block = block
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<header\b[\s\S]*?<\/header>/gi, ' ')
    .replace(/<form\b[\s\S]*?<\/form>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');
  const pieces = [];
  const re = /<(h2|h3|p|figure|ul|ol|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(block))) {
    const tag = m[1].toLowerCase();
    const inner = m[2] || '';
    if (tag === 'figure') {
      const img = inner.match(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/i);
      const cap = inner.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i);
      if (img) {
        let u = img[1].trim(); if (u.startsWith('//')) u = 'https:' + u;
        if (/^https?:\/\//i.test(u)) {
          const capText = cleanText(cap ? cap[1] : '').slice(0, 240);
          pieces.push(`<figure><img src="${u.replace(/"/g,'&quot;')}" alt="${capText.replace(/"/g,'&quot;')}" loading="lazy" referrerpolicy="no-referrer">${capText?`<figcaption>${capText.replace(/</g,'&lt;')}</figcaption>`:''}</figure>`);
        }
      }
      continue;
    }
    if (tag === 'ul' || tag === 'ol') {
      const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x => cleanText(x[1])).filter(Boolean).slice(0, 30);
      if (items.length) pieces.push(`<${tag}>${items.map(it => `<li>${it.replace(/</g,'&lt;')}</li>`).join('')}</${tag}>`);
      continue;
    }
    let text = inner
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `**${cleanText(t)}**`)
      .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `*${cleanText(t)}*`)
      .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, (_, t) => cleanText(t))
      .replace(/<[^>]+>/g, ' ');
    text = decodeHtmlEntities(text).replace(/\s+/g, ' ').trim();
    if (!text) continue;
    if (/^(share|subscribe|sign up|advertisement|read more|cookie|newsletter|related|comments?)\b/i.test(text)) continue;
    // Haaretz subscriber-only feature promos (not article body)
    if (text.indexOf('מנויים בלבד') >= 0) continue;
    if (/premium only|subscribers? only/i.test(text)) continue;
    if (text.length < 25 && tag === 'p') continue;
    const safe = decodeHtmlEntities(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    pieces.push(`<${tag === 'blockquote' ? 'blockquote' : tag}>${safe}</${tag === 'blockquote' ? 'blockquote' : tag}>`);
  }
  if (!pieces.length) {
    const pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
    while ((m = pRe.exec(block))) {
      const t = cleanText(m[1]);
      if (t.length > 30) pieces.push(`<p>${t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p>`);
    }
  }
  const bodyHtml = sanitizeArticleHtml(pieces.join('\n'));
  const textBlocks = pieces.map((p) => cleanText(p)).filter(Boolean).slice(0, 120);
  const images = [...bodyHtml.matchAll(/<img\b[^>]*src="([^"]+)"/gi)].map(m => m[1]).slice(0, 12);
  return { title, bodyHtml, textBlocks, images, sourceUrl: String(pageUrl||'') };
}

function decodeGoogleNewsUrl(url) {
  try {
    const u = new URL(String(url || ''));
    if (u.hostname !== 'news.google.com') return '';
    const m = u.pathname.match(/\/rss\/articles\/([A-Za-z0-9_-]+)/);
    if (!m) return '';
    let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const buf = Buffer.from(b64, 'base64');
    const text = buf.toString('latin1');
    const httpIdx = text.indexOf('http');
    if (httpIdx >= 0) {
      const rest = text.slice(httpIdx);
      const end = rest.search(/[^ -~]/);
      const candidate = (end > 0 ? rest.slice(0, end) : rest).trim();
      if (/^https?:\/\//.test(candidate) && !candidate.includes('news.google.com')) return candidate;
    }
    const utf8 = buf.toString('utf8');
    const m2 = utf8.match(/https?:\/\/[^\s"'<>\x00-\x1f]+/);
    if (m2 && !m2[0].includes('news.google.com')) return m2[0].replace(/[^ -~]+.*$/, '');
    return '';
  } catch (e) { return ''; }
}

async function resolveArticleUrl(target) {
  let u;
  try { u = new URL(target); } catch (e) { return target; }
  if (u.hostname === 'news.google.com') {
    const decoded = decodeGoogleNewsUrl(target);
    if (decoded) return decoded;
  }
  return target;
}

export async function fetchFullArticle(url) {
  const rawTarget = String(url || '').trim();
  if (!/^https?:\/\//i.test(rawTarget)) return null;
  const target = await resolveArticleUrl(rawTarget);
  let u;
  try { u = new URL(target); } catch (e) { return null; }
  if (!['http:', 'https:'].includes(u.protocol)) return null;
  const res = await fetch(u.toString(), {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    redirect: 'follow',
    // Hard timeout: a hanging publisher must not stall the article endpoint
    // (and with it the reader, which waits on this before rendering a body).
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error('article fetch HTTP ' + res.status);
  const finalUrl = String(res.url || u.toString());
  const ct = String(res.headers.get('content-type') || '').toLowerCase();
  if (ct && !ct.includes('text/html') && !ct.includes('xhtml')) throw new Error('article not html');
  let html = await res.text();

  let parsedUrl = u;
  if (new URL(finalUrl).hostname === 'news.google.com' || /news\.google\.com/.test(String(res.url || ''))) {
    const m = html.match(/<a[^>]+href="(https?:\/\/(?!news\.google\.com)[^"]+)"/i)
      || html.match(/data-n-au="(https?:\/\/(?!news\.google\.com)[^"]+)"/i)
      || html.match(/URL='?(https?:\/\/(?!news\.google\.com)[^'"\s>]+)/i);
    if (m) {
      try {
        const r2 = await fetch(m[1], {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' },
          redirect: 'follow',
          signal: AbortSignal.timeout(12000),
        });
        if (r2.ok) {
          const ct2 = String(r2.headers.get('content-type') || '').toLowerCase();
          if (!ct2 || ct2.includes('html')) { html = await r2.text(); parsedUrl = new URL(r2.url || m[1]); }
        }
      } catch (e) {}
    }
  }

  const extracted = extractArticleFromHtml(html, (parsedUrl || new URL(finalUrl)).toString());
  if (!extracted.bodyHtml || extracted.textBlocks.length === 0) return null;
  return extracted;
}
