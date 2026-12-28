// ---------------------------------------------------------------------
// Lamdaa — News/History feed ingest + storage helpers (pure-ish, I/O in app.js)
// ---------------------------------------------------------------------
export const NEWS_FEED_KEY = 'news.feed.v1';
export const NEWS_NOTIFY_KEY = 'news.notifications.v1';
export const NEWS_INTERESTS_KEY = 'news.interests.v1';
export const NEWS_SOURCES_KEY = 'news.sources.v1';
export const NEWS_FULLBODY_KEY = 'news.fullbody.v1';
export const NEWS_INGEST_SECRET_ENV = 'NEWS_INGEST_SECRET';

function decodeEntities(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}
function cleanNewsTitle(s) {
  let t = cleanNewsText(s);
  // strip caption/credit/byline tails
  t = t.replace(/\s+(Illustration|Photo|Photograph|Image|Credit|Picture|Crédit|Photographie|Dessin|Figure)\b[^.]*$/i, '').trim();
  t = t.replace(/\s*[|–—-]\s*(Getty Images?|Reuters|AP|AFP|Shutterstock|Courtesy of|Photo by|Illustration by|Photographie par)[^.]*$/i, '').trim();
  t = t.replace(/\s*((?:Photo|Illustration|Credit|Crédit)[^)]*)\s*$/i, '').trim();
  // strip trailing source/publisher suffixes like ' - Xinhua', ' - Psychology Today', '— Smithsonian Magazine'
  t = t.replace(/\s*[-–—|]\s*[A-Z][A-Za-z][A-Za-z .'-]{2,40}\s*$/, '').trim();
  t = t.replace(/\s+(Xinhua|Reuters|AP|AFP|Smithsonian Magazine|Psychology Today|Getty Images?)\s*$/i, '').trim();
  // cut overly long titles at a sentence boundary
  if (t.length > 160) {
    const cut = t.slice(0, 160);
    const m = cut.match(/^(.*?[.!?](?:\s|$))/);
    if (m && m[1].trim().length > 40) t = m[1].trim();
    else {
      const sp = cut.lastIndexOf(' ');
      t = (sp > 60 ? cut.slice(0, sp) : cut).trim() + '…';
    }
  }
  return t;
}
function cleanNewsText(s) {
  return decodeEntities(String(s || ''))
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/<[^>]*$/g, ' ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\b(arXiv:\s*\S+)/gi, '')
    .replace(/Announce Type:\s*\S+/gi, '')
    .replace(/\bAbstract:\s*/gi, '')
    .replace(/\b\d{4}\.\d{4,5}(v\d+)?\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function friendlyDate(raw) {
  const d = new Date(raw);
  if (!raw || isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
// Haaretz/TheMarker's CDN serves the size named in the URL query; RSS feeds
// carry a 108x81 thumbnail, which rendered blurry everywhere. Store a
// full-width rendition instead (clients also upgrade at render time so the
// already-stored feed is fixed without waiting for re-ingest).
export function upgradeNewsImage(u){
  const s = String(u || '');
  if (!s) return s;
  try {
    const x = new URL(s);
    if (/(^|\.)haarets\.co\.il$/i.test(x.hostname)) {
      x.searchParams.set('width', '1200');
      x.searchParams.delete('height');
      return x.toString();
    }
  } catch(e){}
  return s;
}

export function cleanNewsTextForDisplay(s){ return cleanNewsText(s); }
export function friendlyDateForDisplay(s){ return friendlyDate(s); }

export function normalizeItem(raw) {
  const r = raw || {};
  const title = cleanNewsTitle(String(r.title || '').trim()).slice(0, 300);
  const bodyRaw = Array.isArray(r.body) ? r.body.map((x) => cleanNewsText(String(x).trim())).filter(Boolean)
    : (r.body ? [cleanNewsText(String(r.body).trim())] : (r.summary ? [cleanNewsText(String(r.summary).trim())] : []));
  const body = bodyRaw.filter(Boolean);
  const summary = cleanNewsText(String(r.summary || (body[0] || ''))).trim().slice(0, 400);
  const source = {
    platform: String(r.platform || r.source?.platform || 'unknown').trim().slice(0, 40),
    group: String(r.group || r.source?.group || '').trim().slice(0, 120),
    author: String(r.author || r.source?.author || '').trim().slice(0, 80),
    url: String(r.url || r.link || r.source?.url || '').trim().slice(0, 500),
  };
  const sourceId = String(r.sourceId || r.source?.id || '').trim().slice(0, 60);
  const originalLang = String(r.originalLang || r.language || 'en').trim().slice(0, 20);
  const date = r.date ? new Date(r.date).toISOString() : new Date().toISOString();
  const media = Array.isArray(r.media) ? r.media.map((m) => upgradeNewsImage(String(m).trim())).filter(Boolean).slice(0, 10) : [];
  const image = upgradeNewsImage(String(r.image || r.imageUrl || (media.length ? media[0] : '')).trim()).slice(0, 500);
  const visibility = r.visibility === 'public' ? 'public' : 'private';
  const dedupeKey = String(r.dedupeKey || (title.toLowerCase() + '|' + source.url.toLowerCase())).trim();
  return {
    id: '', // assigned on store
    title,
    body,
    summary,
    source,
    sourceId,
    originalLang,
    date,
    media,
    image,
    visibility,
    dedupeKey,
    createdAt: new Date().toISOString(),
    translations: {},
    readBy: {},
    bookmarkedBy: [],
  };
}

export function articleSpokenText(item) {
  const a = item || {};
  const title = cleanNewsText(String(a.title || '')).trim();
  const body = Array.isArray(a.body)
    ? a.body.map((x) => cleanNewsText(String(x || ''))).filter(Boolean).join(' ').trim()
    : cleanNewsText(String(a.body || '')).trim();
  const summary = cleanNewsText(String(a.summary || '')).trim();
  const parts = [];
  if (body) parts.push(body);
  if (title && !body.includes(title)) parts.unshift(title);
  if (summary && summary !== body && !parts.join(' ').includes(summary)) parts.push(summary);
  return parts.join(' ').trim().slice(0, 4000);
}

export function dedupeKeyOf(item) {
  return item.dedupeKey || (String(item.title || '').toLowerCase() + '|' + String(item.source?.url || '').toLowerCase());
}

export function mergeSources(existing, incoming) {
  const sources = Array.isArray(existing.sources) ? existing.sources.slice() : [existing.source];
  const inc = incoming.source;
  if (!sources.some((s) => s && s.url === inc.url && s.group === inc.group)) {
    sources.push(inc);
  }
  return sources;
}

export function isAvivOrAdmin(caller) {
  return Boolean(caller && (caller.isAdmin || caller.id === 'AVIV' || caller.id === 'STU_AVIV'));
}

export function filterVisible(articles, caller) {
  // The feed endpoint only ever returns excerpt-level fields (title, summary,
  // image, source) — never an article body — so every signed-in learner may
  // read the edition's headlines + excerpts. Full bodies stay gated in
  // handleNewsArticle (stored full bodies and subscription sources are
  // Aviv/admin only). Anonymous callers are rejected before this runs; the
  // public-only branch below is just defence in depth.
  if (!caller) return (articles || []).filter((a) => a.visibility === 'public');
  return (articles || []).slice();
}

export const DEFAULT_INTERESTS = { topics: ['animals','biology','psychology','longevity','pop-science','archaeology','history'], keywords: [], languages: ['en','he','fr'], blockedSources: [], preferredSources: [] };
export const INTEREST_CATALOGUE = ['animals','nature','history','technology','science','biology','psychology','longevity','pop-science','archaeology'];
export const DEFAULT_SOURCES = [
  { id:'sciencedaily-animals', name:'ScienceDaily — Animals', platform:'science', url:'https://www.sciencedaily.com', feedUrl:'https://www.sciencedaily.com/rss/plants_animals/animals.xml', topics:['animals','biology'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Animals news.' },
  { id:'sciencedaily-biology', name:'ScienceDaily — Biology', platform:'science', url:'https://www.sciencedaily.com', feedUrl:'https://www.sciencedaily.com/rss/plants_animals/biology.xml', topics:['biology','animals'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Biology news.' },
  { id:'sciencedaily-mind', name:'ScienceDaily — Mind & Brain', platform:'science', url:'https://www.sciencedaily.com', feedUrl:'https://www.sciencedaily.com/rss/mind_brain.xml', topics:['psychology','behaviour'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Psychology & behaviour.' },
  { id:'sciencedaily-health', name:'ScienceDaily — Health & Medicine', platform:'science', url:'https://www.sciencedaily.com', feedUrl:'https://www.sciencedaily.com/rss/health_medicine.xml', topics:['longevity','biology'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Longevity & age-reversal.' },
  { id:'livescience', name:'Live Science', platform:'science', url:'https://www.livescience.com', feedUrl:'https://www.livescience.com/feeds/all', topics:['pop-science','animals','biology'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Pop science.' },
  { id:'smithsonian', name:'Smithsonian Magazine', platform:'history', url:'https://www.smithsonianmag.com', feedUrl:'https://www.smithsonianmag.com/rss/latest_articles/', topics:['history','archaeology','pop-science'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'History & archaeology.' },
  { id:'natgeo', name:'National Geographic', platform:'science', url:'https://www.nationalgeographic.com', feedUrl:'https://feeds.nationalgeographic.com/ng/News/News_Main', topics:['animals','biology','pop-science'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Pop science & animals.' },
  { id:'newscientist', name:'New Scientist', platform:'science', url:'https://www.newscientist.com', feedUrl:'https://www.newscientist.com/feed/home/', topics:['pop-science','biology','longevity'], language:'en', paywall:'subscription', fetchMode:'rss', status:'working', notes:'Pop science.' },
  { id:'bbc-science', name:'BBC Science', platform:'science', url:'https://www.bbc.com/news/science', feedUrl:'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', topics:['pop-science','biology'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'BBC science.' },
  { id:'physorg-life', name:'Phys.org — Biology', platform:'science', url:'https://phys.org', feedUrl:'https://phys.org/rss-feed/biology-news/', topics:['biology','animals'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Life science only.' },
  { id:'archaeology-mag', name:'Archaeology Magazine', platform:'history', url:'https://www.archaeology.org', feedUrl:'https://www.archaeology.org/rss', topics:['archaeology','history'], language:'en', paywall:'free', fetchMode:'rss', status:'working', notes:'Archaeology.' },
  { id:'haaretz-coil', name:'Haaretz (Hebrew)', platform:'press', url:'https://www.haaretz.co.il', feedUrl:'https://www.haaretz.co.il/srv/rss---feedly', topics:['politics','culture','israel'], language:'he', paywall:'subscription', fetchMode:'rss', status:'working', notes:'Public RSS (title+excerpt+link). Full text: non-premium may open in reader; premium articles need a Haaretz subscriber login (not bypassed). Use this for Hebrew headlines and accessible articles.' },
  { id:'haaretz-com', name:'Haaretz (English)', platform:'press', url:'https://www.haaretz.com', feedUrl:'https://www.haaretz.com/srv/haaretz-latest-headlines', topics:['politics','culture','israel'], language:'en', paywall:'subscription', fetchMode:'rss', status:'working', notes:'Public RSS (title+excerpt+link). Full text: non-premium may open in reader; premium articles need a Haaretz subscriber login (not bypassed).' },
  { id:'google-news-topics', name:'Google News (topics)', platform:'news', url:'https://news.google.com', feedUrl:'__GOOGLE_NEWS_TOPICS__', topics:['animals','biology','psychology','longevity','pop-science','archaeology','history','science'], language:'en', paywall:'mixed', fetchMode:'rss', status:'working', notes:'Google News RSS (Israel edition). Query is built from saved interests; rolling cache only.' },
  { id:'google-news-il-he', name:'Google News Israel (עברית)', platform:'news', url:'https://news.google.com', feedUrl:'https://news.google.com/rss?hl=iw&gl=IL&ceid=IL:he', topics:['israel','science','culture'], language:'he', paywall:'mixed', fetchMode:'rss', status:'working', notes:'Google News Israel edition (Hebrew), rolling cache only.' },
  { id:'haaretz-headlines', name:'Haaretz Headlines (Google News)', platform:'press', url:'https://www.haaretz.com', feedUrl:'https://news.google.com/rss/search?q=site:haaretz.com+when:7d&hl=en&gl=US&ceid=US:en', topics:['politics','culture'], language:'en', paywall:'subscription', fetchMode:'rss', status:'headlines-only', notes:'Headlines/links only via Google News (backup).' },
  { id:'themarker-headlines', name:'TheMarker Headlines (Google News)', platform:'press', url:'https://www.themarker.com', feedUrl:'https://news.google.com/rss/search?q=site:themarker.com+when:7d&hl=iw&gl=IL&ceid=IL:he', topics:['economy','markets','israel'], language:'he', paywall:'subscription', fetchMode:'rss', status:'headlines-only', notes:'No native RSS (verified 404s) — headlines via Google News, like haaretz-headlines. Full text only from Aviv\u2019s subscription via /api/news/fullbody, served to Aviv/admin only.' },
  { id:'x-twitter', name:'X (Twitter)', platform:'x', url:'https://x.com', feedUrl:'', topics:['animals','nature','history','technology','science'], language:'en', paywall:'free', fetchMode:'connected-api', status:'blocked-pending-connection', notes:'X free API cannot read timelines/search. Working via share-in/export-in path; one-time Aviv action: connect X read access (free tier) to enable automatic scan.' },
];

export function normalizeXItem(raw) {
  const r = raw || {};
  const handle = String(r.handle || r.author || r.user || '').replace(/^@/, '').trim();
  const text = String(r.text || r.title || r.body || '').trim();
  const linkedUrl = String(r.linkedUrl || r.articleUrl || r.url || r.link || '').trim();
  const threadId = String(r.threadId || r.conversationId || '').trim();
  const media = Array.isArray(r.media) ? r.media.map((m) => String(m).trim()).filter(Boolean).slice(0, 6) : [];
  const la = r.linkedArticle && typeof r.linkedArticle === 'object' ? r.linkedArticle : null;
  const title = la?.title ? String(la.title).trim().slice(0, 140) : (text.slice(0, 140) || (linkedUrl ? 'Linked article' : 'X post'));
  const body = la?.body ? (Array.isArray(la.body) ? la.body : [String(la.body)]) : [text];
  const summary = la?.summary ? String(la.summary).trim().slice(0, 280) : text.slice(0, 280);
  const sourceUrl = la?.url || linkedUrl || r.postUrl || '';
  const sourceGroup = la?.source ? String(la.source) : (handle ? '@' + handle : 'x');
  const norm = normalizeItem({
    title,
    body,
    summary,
    source: { platform: 'x', group: sourceGroup, author: handle, url: sourceUrl },
    originalLang: r.originalLang || r.language || (la?.language || 'en'),
    date: r.date || r.createdAt || la?.date,
    visibility: r.visibility || 'private',
    dedupeKey: r.dedupeKey || (threadId ? 'x-thread:' + threadId : ('x:' + (r.postUrl || linkedUrl || text.slice(0, 60)))),
    media,
  });
  norm.xMeta = { handle, threadId, linkedUrl, media, postUrl: r.postUrl || '' };
  if (threadId) norm.clusterKey = 'x-thread:' + threadId;
  return norm;
}
export function groupThread(items) {
  const groups = {};
  for (const it of items) {
    const tid = it.xMeta?.threadId || it.id;
    if (!groups[tid]) groups[tid] = [];
    groups[tid].push(it);
  }
  return Object.values(groups).map((g) => (g.length > 1 ? { ...g[0], body: g.map((x) => (x.body || []).join(' ')).filter(Boolean), summary: g.map((x) => (x.summary || '')).join(' ').slice(0, 400), threadCount: g.length } : g[0]));
}
export function isNoise(text) {
  const t = String(text || '').toLowerCase();
  if (t.length < 20) return true;
  const bait = ['like and retweet', 'follow for follow', 'giveaway', 'click here', 'subscribe now', 'dm me'];
  return bait.some((b) => t.includes(b));
}

export function matchInterests(item, interests, sourceMeta) {
  const i = interests || {};
  const topics = (i.topics || []).map((t) => String(t).toLowerCase());
  const keywords = (i.keywords || []).map((k) => String(k).toLowerCase());
  const text = (item.title + ' ' + (item.summary || '') + ' ' + (item.body || []).join(' ') + ' ' + (item.source?.group || '')).toLowerCase();
  const matched = [];
  let score = 0;
  for (const t of topics) {
    if (text.includes(t) || (sourceMeta?.topics || []).map(x=>String(x).toLowerCase()).includes(t)) { matched.push(t); score += 2; }
  }
  for (const k of keywords) { if (k && text.includes(k)) { matched.push(k); score += 3; } }
  // source preference (match by source id / group / platform)
  const srcKeys = [String(item.sourceId || '').toLowerCase(), String(item.source?.group || '').toLowerCase(), String(item.source?.platform || '').toLowerCase()].filter(Boolean);
  const preferred = (i.preferredSources || []).map((s) => String(s).toLowerCase());
  if (preferred.some((p) => srcKeys.some((k) => k === p || k.includes(p) || p.includes(k)))) { score += 2; matched.push('preferred-source'); }
  const blocked = (i.blockedSources || []).map((s) => String(s).toLowerCase());
  if (blocked.some((b) => srcKeys.some((k) => k === b || k.includes(b) || b.includes(k)))) score = -999;
  // favour substantive content (longer body / linked article)
  const bodyLen = (item.body || []).join(' ').length;
  if (bodyLen > 120) score += 1;
  if (item.xMeta?.linkedUrl) score += 2;
  return { score, matched: [...new Set(matched)] };
}
export function resolveSourceMeta(item, sources) {
  const list = Array.isArray(sources) ? sources : [];
  const id = String(item?.sourceId || '').toLowerCase();
  const group = String(item?.source?.group || '').toLowerCase();
  const platform = String(item?.source?.platform || '').toLowerCase();
  let found = null;
  if (id) found = list.find((s) => String(s.id || '').toLowerCase() === id);
  if (!found) {
    found = list.find((s) => {
      const sid = String(s.id || '').toLowerCase();
      const sname = String(s.name || '').toLowerCase();
      return sid && (group === sid || group.includes(sid) || sid.includes(group)) || (sname && (group === sname || group.includes(sname) || sname.includes(group)));
    });
  }
  if (!found && platform) {
    found = list.find((s) => String(s.platform || '').toLowerCase() === platform);
  }
  return found || null;
}

export function clusterKey(item) {
  return String(item.title || '').toLowerCase().replace(/[^a-z0-9֐-׿؀-ۿ]+/g, ' ').trim().split(/\s+/).slice(0, 6).join(' ');
}

// Block only clearly off-topic technical items. Keep this narrow so real science/history/animals items are not hidden.
const NERDY_RE = /\b(arxiv\b|preprint\b|machine learning\b|neural network\b|deep learning\b|quantum computing\b|semiconductor\b|computer science\b|software engineer|programming language|space\b|cosmos\b|satellite\b|telescope\b|astronomy\b|orbit(al)?\b|rocket\b|nasa\b|planetary\b|lunar\b)\b/i;
export function isNerdyItem(item) {
  const src = String(item?.sourceId || item?.source?.group || '').toLowerCase();
  if (src.startsWith('arxiv') || src.includes('nasa') || src.includes('space.com') || src.includes('astronomy')) return true;
  const text = String(item?.title || '') + ' ' + String(item?.summary || '') + ' ' + (Array.isArray(item?.body) ? item.body.join(' ') : '');
  return NERDY_RE.test(text);
}



export function buildGoogleNewsTopicUrls(interests) {
  const i = interests || {};
  const topics = Array.from(new Set([...(i.topics||[]), ...(i.keywords||[])].map((t)=>String(t||'').trim()).filter(Boolean))).slice(0, 8);
  const base = 'https://news.google.com/rss/search?q=';
  const tail = '&hl=en-IL&gl=IL&ceid=IL:en';
  if (!topics.length) {
    return [base + encodeURIComponent('science animals history') + tail];
  }
  return topics.map((t) => base + encodeURIComponent(t) + tail);
}


export function parseFeedXml(xml) {
  const blocks = [];
  const re = /<(item|entry)\b[\s\S]*?<\/(item|entry)>/gi;
  let m; while ((m = re.exec(String(xml || '')))) blocks.push(m[0]);
  function extractCdata(s){ const mm=String(s||'').match(/<!\[CDATA\[([\s\S]*?)\]\]>/); return mm?mm[1]:s; }
  function stripTags(s){ return String(extractCdata(s)||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&#x27;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(); }
  function cleanText(s){ return String(s||'').replace(/\barXiv:\s*\S+/gi,'').replace(/Announce Type:\s*\S+/gi,'').replace(/\bAbstract:\s*/gi,'').replace(/\b\d{4}\.\d{4,5}(v\d+)?\b/g,'').replace(/\s+/g,' ').trim(); }
  function pick(block, tag){ const bs = String.fromCharCode(92); const mm = block.match(new RegExp('<'+tag+'[^>]*>(['+bs+'s'+bs+'S]*?)</'+tag+'>','i')); if(!mm) return ''; const raw = mm[1] || ''; const cm = raw.match(new RegExp('<!'+bs+'[CDATA'+bs+'[(['+bs+'s'+bs+'S]*?)'+bs+']'+bs+']>')); return cm ? cm[1] : raw; }
  function pickAttr(block, tag, attr){ const mm = block.match(new RegExp('<'+tag+'[^>]*'+attr+'="([^"]+)"','i')); return mm ? mm[1] : ''; }
  function extractImage(block){
    let u = pickAttr(block,'enclosure','url'); if (u && /image|jpg|jpeg|png|gif|webp/i.test(u)) return u;
    u = pickAttr(block,'media:content','url') || pickAttr(block,'media:thumbnail','url'); if (u) return u;
    const desc = pick(block,'description') || pick(block,'content:encoded') || pick(block,'summary');
    const im = String(desc).match(/<img[^>]+src="([^"]+)"/i); if (im) return im[1];
    return '';
  }
  return blocks.slice(0, 30).map((b) => {
    const title = cleanText(stripTags(pick(b,'title')));
    const desc = stripTags(pick(b,'description') || pick(b,'summary') || pick(b,'content:encoded'));
    const summary = cleanText(desc).slice(0, 400);
    const linkM = b.match(/<link[^>]*href="([^"]+)"/i) || b.match(/<link[^>]*>([^<]+)<\/link>/i);
    const link = linkM ? String(linkM[1]).trim() : '';
    const date = stripTags(pick(b,'pubDate') || pick(b,'published') || pick(b,'updated') || pick(b,'dc:date'));
    const image = String(extractImage(b) || '').replace(/&amp;/g, '&').trim();
    return { title, summary, body: [cleanText(desc).slice(0, 800)], sourceUrl: link, date, image };
  }).filter((x) => x.title && x.sourceUrl);
}
