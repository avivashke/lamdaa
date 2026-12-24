(function () {
  'use strict';

  const app = document.getElementById('app');
  const loginCard = document.getElementById('loginCard');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const toastEl = document.getElementById('toast');

  let token = localStorage.getItem('auth_token') || '';
  let user = null;
  try { user = JSON.parse(localStorage.getItem('auth_user') || 'null'); } catch { user = null; }
  let feed = null;
  let activeLang = '';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  async function api(path, options) {
    const opts = options || {};
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(path, { ...opts, headers });
    let body = null;
    try { body = await res.json(); } catch {}
    if (!res.ok) throw new Error((body && body.error) || `HTTP ${res.status}`);
    return body;
  }

  async function login(username, password) {
    const res = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    token = res.token;
    user = res.user;
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    return res;
  }

  function logout() {
    token = ''; user = null;
    localStorage.removeItem('auth_token'); localStorage.removeItem('auth_user');
    feed = null;
    renderLogin();
  }

  async function loadFeed() {
    app.innerHTML = '<div class="nk-spinner">טוען כתבות…</div>';
    try {
      feed = await api(`/api/news/feed${activeLang ? '?lang=' + encodeURIComponent(activeLang) : ''}`);
      renderFeed();
    } catch (e) {
      app.innerHTML = `<div class="nk-card"><p class="nk-error">${esc(e.message)}</p><button class="nk-btn" onclick="location.reload()">רענון</button></div>`;
    }
  }

  function renderLogin() {
    loginCard.style.display = '';
    app.style.display = 'none';
    loginError.textContent = '';
  }

  function renderFeed() {
    loginCard.style.display = 'none';
    app.style.display = '';
    if (!feed) { app.innerHTML = ''; return; }
    if (feed.locked) {
      app.innerHTML = `<div class="nk-card nk-locked"><div style="font-size:2.6rem">📰</div><h2>מודול החדשות בהרצה</h2><p class="nk-meta">${esc(feed.message || '')}</p></div>`;
      return;
    }
    const langs = feed.languages || [];
    const langTabs = langs.map((l) => `<button class="nk-tab ${activeLang === l.id || (!activeLang && l.available) ? 'active' : ''}" data-lang="${esc(l.id)}" ${l.available ? '' : 'disabled'}>${esc(l.label)}${l.available ? '' : ' (אין)'}</button>`).join('');
    const topics = (feed.topics || []).map((t) => `<label><input type="checkbox" name="topic" value="${esc(t.id)}" ${(feed.prefs?.topics || []).includes(t.id) ? 'checked' : ''} /> ${esc(t.emoji)} ${esc(t.label)}</label>`).join('');
    const articlesHtml = (feed.articles || []).map(renderArticle).join('');
    const notifBadge = feed.unread ? `<span class="nk-unread">${feed.unread}</span>` : '';
    const notifsHtml = (feed.notifications || []).length ? `
      <div class="nk-card">
        <h3 style="margin:0 0 8px">התראות ${notifBadge}</h3>
        ${(feed.notifications || []).map((n) => `<div class="nk-notif ${n.readAt ? 'read' : 'unread'}" data-notif="${esc(n.id)}" data-article="${esc(n.articleId)}">
          <div class="nk-notif-title">${esc(n.title)}</div>
          <div class="nk-notif-body">${esc(n.body)}</div>
          <div class="nk-meta">${esc(n.createdAt || '')}${n.readAt ? ' · נקראה' : ''}</div>
        </div>`).join('')}
      </div>` : '';
    app.innerHTML = `
      <div class="nk-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <h2 style="margin:0">שלום ${esc(feed.displayName || user?.username || '')} ${notifBadge}</h2>
          <button class="nk-btn ghost" id="logoutBtn" type="button">יציאה</button>
        </div>
        <div class="nk-meta"> topics & prefs</div>
        <div class="nk-prefs" id="prefsBox">${topics}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="nk-btn" id="savePrefsBtn" type="button">שמירת העדפות</button>
          <button class="nk-btn ghost" id="testNotifBtn" type="button">התראת טסט</button>
        </div>
      </div>
      ${notifsHtml}
      <div class="nk-tabs">${langTabs}</div>
      <div id="articlesBox">${articlesHtml || '<div class="nk-card">אין כתבות.</div>'}</div>
    `;
    // events
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.querySelectorAll('.nk-tab[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        activeLang = b.getAttribute('data-lang');
        loadFeed();
      });
    });
    document.getElementById('savePrefsBtn').addEventListener('click', savePrefs);
    const tn = document.getElementById('testNotifBtn');
    if (tn) tn.addEventListener('click', sendTestNotif);
    document.querySelectorAll('[data-markread]').forEach((b) => {
      b.addEventListener('click', () => markRead(b.getAttribute('data-markread'), b));
    });
    document.querySelectorAll('[data-notif]').forEach((n) => {
      n.addEventListener('click', async () => {
        const id = n.getAttribute('data-notif');
        const articleId = n.getAttribute('data-article');
        try { await api('/api/news/notifications/read', { method: 'POST', body: JSON.stringify({ id }) }); } catch {}
        const art = document.getElementById('art-' + articleId);
        if (art) art.scrollIntoView({ behavior: 'smooth', block: 'start' });
        await loadFeed();
      });
    });
    document.querySelectorAll('[data-tts]').forEach((b) => {
      b.addEventListener('click', () => speak(b.getAttribute('data-tts'), b.getAttribute('data-lang'), b.getAttribute('data-article')));
    });
    document.querySelectorAll('[data-checkex]').forEach((b) => {
      b.addEventListener('click', () => checkExercise(b.getAttribute('data-checkex')));
    });
  }

  function renderArticle(a) {
    const langs = Object.keys(a.variants || {});
    const chosenLang = activeLang && a.variants[activeLang] ? activeLang : (langs[0] || '');
    const v = a.variants[chosenLang] || {};
    const dir = v.dir || (chosenLang === 'ar_spoken_he' || chosenLang === 'he' ? 'rtl' : 'ltr');
    const isLtr = dir === 'ltr';
    const bodyHtml = (v.body || []).map((p) => `<p dir="${dir}">${esc(p)}</p>`).join('');
    const glossaryHtml = (v.glossary && v.glossary.length) ? `
      <div class="nk-glossary"><b>ביאור מילים:</b>
        <table><thead><tr><th>  </th><th>עברית</th></tr></thead><tbody>
        ${(v.glossary || []).map((g) => `<tr><td>${esc(g.term)}</td><td>${esc(g.he)}</td></tr>`).join('')}
        </tbody></table>
      </div>` : '';
    const sourcesHtml = (a.sources || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name || s.url)}</a>`).join(' · ');
    const whyShown = (a.matchedInterests && a.matchedInterests.length) ? `<div class="nk-meta" style="margin-top:4px">למה הוצג: ${esc((a.matchedInterests||[]).join(', '))}${a.sourceId ? ' · מקור: ' + esc(a.sourceId) : ''}${a.paywall ? ' · ' + esc(a.paywall) : ''}</div>` : (a.sourceId ? `<div class="nk-meta" style="margin-top:4px">מקור: ${esc(a.sourceId)}${a.paywall ? ' · ' + esc(a.paywall) : ''}</div>` : '');
    const readMark = a.readAt ? '✓ נקראה' : '';
    const ex = v.exercise || null;
    let exerciseHtml = '';
    if (ex) {
      const opts = Array.isArray(ex.options) && ex.options.length ? ex.options.map((o, i) => `<label class="nk-ex-opt"><input type="radio" name="ex-${esc(a.id)}" value="${esc(o)}" /> ${esc(o)}</label>`).join('') : '';
      const inputHtml = opts ? `<div class="nk-ex-opts">${opts}</div>` : `<input class="nk-ex-input" type="text" placeholder="Answer" data-exinput="${esc(a.id)}" />`;
      exerciseHtml = `
        <div class="nk-exercise" data-exercise="${esc(a.id)}" data-answer="${esc(ex.answer || '')}" data-explanation="${esc(ex.explanation || '')}">
          <b>תרגול:</b> ${esc(ex.questionHe || ex.question || '')}
          ${ex.question && ex.questionHe ? `<div class="nk-meta" dir="ltr">${esc(ex.question)}</div>` : ''}
          ${inputHtml}
          <button class="nk-btn ghost" type="button" data-checkex="${esc(a.id)}">בדיקה</button>
          <div class="nk-ex-result" data-exresult="${esc(a.id)}"></div>
        </div>`;
    }
    const imgHtml = a.image ? `<div class="nk-card-img"><img src="${esc(a.image)}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'" /></div>` : '';
    return `
      <article class="nk-card nk-article nk-card-rich" id="art-${esc(a.id)}" dir="rtl">
        ${imgHtml}
        <div class="nk-card-body">
          <div class="nk-meta">${esc(a.emoji)} ${esc(a.topicLabel)} · ${esc(v.level || '')} · ${readMark}</div>
          <h3 class="nk-headline" dir="${dir}">${esc(v.title || a.heTitle)}</h3>
          ${a.heSummary ? `<p class="nk-summary" dir="rtl">${esc(a.heSummary)}</p>` : ''}
          <div class="nk-body" dir="${dir}">${bodyHtml}</div>
          ${glossaryHtml}
          ${exerciseHtml}
          <div class="nk-sources"><span class="nk-source-label">מקורות:</span> ${sourcesHtml}</div>
          ${whyShown}
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="nk-btn ghost" data-tts="${esc((v.body || []).join(' '))}" data-lang="${esc(v.audioLang || 'fr')}" data-article="${esc(a.id)}">🔊 השמעה</button>
            ${a.readAt ? '' : `<button class="nk-btn" data-markread="${esc(a.id)}">סמן כנקראה</button>`}
          </div>
        </div>
      </article>`;
  }

  function checkExercise(articleId) {
    const box = document.querySelector(`[data-exercise="${articleId}"]`);
    if (!box) return;
    const answer = (box.getAttribute('data-answer') || '').trim().toLowerCase();
    const explanation = box.getAttribute('data-explanation') || '';
    let userAnswer = '';
    const radio = box.querySelector(`input[name="ex-${articleId}"]:checked`);
    if (radio) userAnswer = radio.value.trim().toLowerCase();
    else { const inp = box.querySelector(`[data-exinput="${articleId}"]`); if (inp) userAnswer = inp.value.trim().toLowerCase(); }
    const resEl = box.querySelector(`[data-exresult="${articleId}"]`);
    if (!resEl) return;
    const ok = userAnswer && userAnswer === answer;
    resEl.textContent = (ok ? '✓ נכון! ' : '✗ לא נכון. ') + (explanation ? explanation : (ok ? '' : `התשובה הנכונה: ${answer}`));
    resEl.style.color = ok ? '#0f766e' : '#b91c1c';
  }

  async function markRead(articleId, btn) {
    try {
      await api('/api/news/read', { method: 'POST', body: JSON.stringify({ articleId }) });
      showToast('סומן כנקרא');
      await loadFeed();
    } catch (e) { showToast(e.message); }
  }

  async function savePrefs() {
    const topics = Array.from(document.querySelectorAll('input[name="topic"]:checked')).map((i) => i.value);
    try {
      await api('/api/news/prefs', { method: 'POST', body: JSON.stringify({ topics, enabled: true }) });
      showToast('העדפות נשמרו');
      await loadFeed();
    } catch (e) { showToast(e.message); }
  }

  async function sendTestNotif() {
    try {
      await api('/api/news/test-notification', { method: 'POST', body: JSON.stringify({}) });
      showToast('התראת טסט נשלחה');
    } catch (e) { showToast(e.message); }
  }

  // Cache key: article + chunk index/text + lang. Prevents repeat /api/tts calls.
  const ttsCache = new Map();
  window.__ttsFetchCount = 0;
  window.__ttsCacheHits = 0;

  async function ttsAudioUrl(text, lang, articleId) {
    const chunk = String(text || '');
    const key = `${articleId || ''}::${lang || ''}::${chunk}`;
    if (ttsCache.has(key)) {
      window.__ttsCacheHits += 1;
      return ttsCache.get(key);
    }
    window.__ttsFetchCount += 1;
    const res = await fetch(`/api/tts?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(chunk)}`);
    if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    ttsCache.set(key, url);
    return url;
  }

  function speak(text, lang, articleId) {
    if (!text) return;
    const chunks = String(text).match(/.{1,180}/g) || [];
    let i = 0;
    const synthFallback = (message) => {
      try {
        const synth = window.speechSynthesis;
        if (!synth) { showToast(message || 'לא ניתן להשמיע כרגע'); return; }
        synth.cancel();
        chunks.forEach((c) => { const u = new SpeechSynthesisUtterance(c); u.lang = lang; synth.speak(u); });
      } catch { showToast(message || 'לא ניתן להשמיע כרגע'); }
    };
    const next = async () => {
      if (i >= chunks.length) return;
      try {
        const url = await ttsAudioUrl(chunks[i], lang, articleId);
        const audio = new Audio(url);
        audio.onended = () => { i += 1; next(); };
        audio.onerror = () => synthFallback('לא ניתן להשמיע כרגע');
        await audio.play();
      } catch {
        synthFallback('לא ניתן להשמיע כרגע');
      }
    };
    next();
  }

  // login form
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.textContent = '';
    try {
      await login(document.getElementById('loginUser').value.trim(), document.getElementById('loginPass').value);
      await loadFeed();
    } catch (err) {
      loginError.textContent = err.message;
    }
  });

  // boot
  if (token) {
    loadFeed().catch(() => renderLogin());
  } else {
    renderLogin();
  }
})();
