/* ============================================================
   Lamda — Floating Conversational Avatar Bubble (v2)
   ============================================================ */
(function (global) {
  'use strict';
  const L = global.ConvBotLogic;
  if (!L) { console.warn('[conv-bot] logic missing'); return; }

  const STORAGE_KEY = 'lamda_conv_bot_session_v2';
  const MAX_STORED = 50;

  let root = null;
  let state = L.STATES.IDLE;
  let mode = 'chat';
  let turns = []; // {role, text, meta:{correction, good, translation, words}}
  let pageCtx = null;
  let suggestedSentences = [];
  let correctionData = null; // {heard, corrected, why, translit, pronunciation, target}
  let abortCtrl = null;
  let vibe = '';
  let callMode = false;
  let callMuted = false;
  let railOpen = false;
  let lastSuggestions = [];
  let collectedWords = [];
  let feedback = { score: 70, cefr: 'A1', newWords: [], practiceWords: [] };
  let readAloudTarget = null;
  let recognizer = null;
  let avatarName = 'Lamda';
  let avatarCfg = null;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function isPilotOk() {
    try {
      const user = global.apiSync?.user?.() || null;
      return L.shouldShowBubble(user, { hostname: location.hostname });
    } catch (e) { return false; }
  }

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.turns)) turns = parsed.turns.slice(-MAX_STORED);
      if (parsed && parsed.vibe) vibe = parsed.vibe;
    } catch (e) {}
  }
  function saveSession() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ turns: turns.slice(-MAX_STORED), vibe, savedAt: Date.now() })); } catch (e) {}
  }

  function getPageContext() {
    const main = document.getElementById('main');
    const titleEl = main ? main.querySelector('h1,h2,.page-title') : null;
    const title = titleEl ? titleEl.textContent.trim() : (document.title || '');
    const content = main ? L.stripHtml(main.innerHTML).slice(0, L.MAX_CONTEXT_CHARS + 200) : '';
    const selected = (global.getSelection && global.getSelection().toString()) || '';
    const route = location.hash || location.pathname;
    return L.assemblePageContext({ route, title, content, selected });
  }

  function getUserProfile() {
    try {
      const u = global.apiSync?.user?.() || {};
      const S = global.S || {};
      return {
        name: u.username || u.displayName || S.name || 'student',
        level: (S.settings && S.settings.level) || u.level || 'A1',
        learningLanguage: (global.CURRENT_LEARNER_PROFILE && global.CURRENT_LEARNER_PROFILE.learningLanguage) || 'English',
      };
    } catch (e) {
      return { name: 'student', level: 'A1', learningLanguage: 'English' };
    }
  }

  function avatarHTML(size) {
    try {
      if (global.LamdaAvatar) {
        const cfg = avatarCfg || null;
        if (cfg) return global.LamdaAvatar.teacherHTML(cfg, { size: size || 44 });
        return global.LamdaAvatar.teacherHTML(null, { size: size || 44 });
      }
    } catch (e) {}
    return '<div class="conv-avatar-fallback">🤖</div>';
  }

  function ensureRoot() {
    if (root) return root;
    root = document.createElement('div');
    root.id = 'conv-bot-root';
    root.className = 'conv-bot-root';
    document.body.appendChild(root);
    render();
    return root;
  }

  function setState(next) {
    state = next;
    updateUI();
  }

  const VIBES = [
    { key: 'fun', label: '🎉 Fun' },
    { key: 'curious', label: '🤔 Curious' },
    { key: 'challenge', label: '💪 Challenge me' },
    { key: 'story', label: '📖 Tell a story' },
    { key: 'help', label: '📄 Help with this page' },
  ];

  function render() {
    if (!root) return;
    const reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.innerHTML = `
      <button type="button" class="conv-fab" id="conv-fab" aria-label="Open conversation avatar" aria-expanded="false">
        <span class="conv-fab-avatar" id="conv-fab-avatar">${avatarHTML(34)}</span>
        <span class="conv-fab-dot" aria-hidden="true"></span>
        <span class="conv-fab-label">Talk</span>
      </button>
      <div class="conv-panel" id="conv-panel" hidden role="dialog" aria-label="Conversation with avatar">
        <div class="conv-header">
          <div class="conv-avatar-wrap">
            <div class="conv-avatar" id="conv-avatar">${avatarHTML(44)}</div>
            <span class="conv-online-dot" aria-hidden="true"></span>
          </div>
          <div class="conv-head-info">
            <div class="conv-title">${esc(avatarName)}</div>
            <div class="conv-sub" id="conv-state-label">Ready</div>
          </div>
          <button type="button" class="conv-call-btn" id="conv-call-open" aria-label="Start call" title="Call">📞</button>
          <button type="button" class="conv-picker-btn" id="conv-picker-open" aria-label="Pick avatar" title="Pick avatar">🎨</button>
          <button type="button" class="conv-close" id="conv-close" aria-label="Close">✕</button>
        </div>
        <div class="conv-vibes" id="conv-vibes"></div>
        <div class="conv-context" id="conv-context"></div>
        <div class="conv-body">
          <div class="conv-main">
            <div class="conv-messages" id="conv-messages" role="log" aria-live="polite"></div>
            <div class="conv-suggestions" id="conv-suggestions"></div>
            <div class="conv-sentences" id="conv-sentences"></div>
            <div class="conv-input-row">
              <button type="button" class="conv-mic" id="conv-mic" aria-label="Microphone">🎤</button>
              <input type="text" class="conv-input" id="conv-input" placeholder="Type or speak…" aria-label="Message" />
              <button type="button" class="conv-send" id="conv-send" aria-label="Send">➤</button>
              <button type="button" class="conv-stop" id="conv-stop" aria-label="Stop speech" hidden>⏹</button>
            </div>
            <div class="conv-error" id="conv-error" hidden></div>
          </div>
          <div class="conv-rail ${railOpen ? 'open' : ''}" id="conv-rail">
            <div class="conv-rail-head">
              <span>Corrections</span>
              <button type="button" class="conv-rail-toggle" id="conv-rail-toggle" aria-label="Toggle corrections">${railOpen ? '▾' : '▸'}</button>
            </div>
            <div class="conv-rail-body" id="conv-rail-body"></div>
          </div>
        </div>
        <div class="conv-feedback" id="conv-feedback"></div>
        <div class="conv-call-screen" id="conv-call-screen" hidden>
          <div class="conv-call-avatar" id="conv-call-avatar">${avatarHTML(140)}</div>
          <div class="conv-call-name">${esc(avatarName)}</div>
          <div class="conv-call-state" id="conv-call-state">Ready</div>
          <div class="conv-call-controls">
            <button type="button" class="conv-call-ctrl" id="conv-call-mute" aria-label="Mute">🔇</button>
            <button type="button" class="conv-call-ctrl end" id="conv-call-end" aria-label="End call">✕</button>
          </div>
        </div>
      </div>
    `;
    bindEvents();
    updateContextChip();
    renderVibes();
    renderMessages();
    renderSuggestions();
    renderSentences();
    renderRail();
    renderFeedback();
    updateUI();
    if (reduced) root.classList.add('conv-reduced');
  }

  function bindEvents() {
    const fab = document.getElementById('conv-fab');
    const panel = document.getElementById('conv-panel');
    const close = document.getElementById('conv-close');
    const mic = document.getElementById('conv-mic');
    const send = document.getElementById('conv-send');
    const input = document.getElementById('conv-input');
    const stop = document.getElementById('conv-stop');
    const railToggle = document.getElementById('conv-rail-toggle');
    const callOpen = document.getElementById('conv-call-open');
    const callEnd = document.getElementById('conv-call-end');
    const pickerOpen = document.getElementById('conv-picker-open');

    fab.addEventListener('click', () => {
      const hidden = panel.hasAttribute('hidden');
      if (hidden) openPanel(); else closePanel();
    });
    close.addEventListener('click', closePanel);
    mic.addEventListener('click', toggleMic);
    send.addEventListener('click', () => sendText());
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendText(); }
    });
    stop.addEventListener('click', interruptSpeech);
    if (railToggle) railToggle.addEventListener('click', () => { railOpen = !railOpen; render(); });
    if (callOpen) callOpen.addEventListener('click', openCallScreen);
    if (callEnd) callEnd.addEventListener('click', closeCallScreen);
    if (pickerOpen) pickerOpen.addEventListener('click', openAvatarPicker);
    const muteBtn = document.getElementById('conv-call-mute');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        callMuted = !callMuted;
        muteBtn.textContent = callMuted ? '🔇' : '🔊';
        muteBtn.classList.toggle('active', callMuted);
        if (callMuted) stopSpeech();
      });
    }

    document.addEventListener('selectionchange', () => {
      const sel = (global.getSelection && global.getSelection().toString()) || '';
      if (sel && pageCtx) {
        pageCtx.selected = sel.slice(0, 400);
        updateContextChip();
      }
    });
  }

  function openPanel() {
    const panel = document.getElementById('conv-panel');
    const fab = document.getElementById('conv-fab');
    panel.removeAttribute('hidden');
    fab.setAttribute('aria-expanded', 'true');
    pageCtx = getPageContext();
    updateContextChip();
    setTimeout(() => { const i = document.getElementById('conv-input'); if (i) i.focus(); }, 50);
  }
  function closePanel() {
    const panel = document.getElementById('conv-panel');
    const fab = document.getElementById('conv-fab');
    panel.setAttribute('hidden', '');
    fab.setAttribute('aria-expanded', 'false');
    closeCallScreen();
  }

  function updateContextChip() {
    if (!pageCtx) pageCtx = getPageContext();
    const el = document.getElementById('conv-context');
    if (!el) return;
    el.innerHTML = `<span class="conv-chip">${esc(pageCtx.chip)}</span>`;
  }

  function renderVibes() {
    const el = document.getElementById('conv-vibes');
    if (!el) return;
    el.innerHTML = VIBES.map((v) => `<button type="button" class="conv-vibe ${vibe === v.key ? 'active' : ''}" data-vibe="${v.key}">${v.label}</button>`).join('');
    el.querySelectorAll('.conv-vibe').forEach((b) => {
      b.addEventListener('click', () => {
        vibe = (vibe === b.getAttribute('data-vibe')) ? '' : b.getAttribute('data-vibe');
        renderVibes();
      });
    });
  }

  function renderMessages() {
    const el = document.getElementById('conv-messages');
    if (!el) return;
    const parts = [];
    if (!turns.length) {
      parts.push(`<div class="conv-msg bot"><div class="conv-bubble">Hi! I'm ${esc(avatarName)}. Ask me about this page or just chat. 😊</div><div class="conv-actions"><button type="button" class="conv-act" data-replay="Hi! I'm ${esc(avatarName)}. Ask me about this page or just chat.">🔊</button></div></div>`);
    }
    turns.forEach((t, idx) => {
      const cls = t.role === 'assistant' ? 'bot' : 'me';
      const indicator = (t.role === 'user')
        ? (t.meta && t.meta.correction ? '<span class="conv-indicator warn" title="Correction available">!</span>' : '<span class="conv-indicator ok" title="Good">✓</span>')
        : '';
      const replayBtn = `<button type="button" class="conv-act" data-replay="${esc(t.text)}">🔊</button>`;
      const translateBtn = `<button type="button" class="conv-act" data-translate="${idx}" title="Translate">🌐</button>`;
      const transHtml = `<div class="conv-translation" id="conv-trans-${idx}" hidden>${esc((t.meta && t.meta.translation) || '')}</div>`;
      parts.push(`<div class="conv-msg ${cls}">${indicator}<div class="conv-bubble">${esc(t.text)}</div><div class="conv-actions">${replayBtn}${translateBtn}</div>${transHtml}</div>`);
    });
    if (state === L.STATES.THINKING) {
      parts.push(`<div class="conv-msg bot"><div class="conv-bubble conv-typing"><span class="typing"><i></i><i></i><i></i></span></div></div>`);
    }
    el.innerHTML = parts.join('');
    el.scrollTop = el.scrollHeight;
    // bind actions
    el.querySelectorAll('[data-replay]').forEach((b) => {
      b.addEventListener('click', () => speakText(b.getAttribute('data-replay')));
    });
    el.querySelectorAll('[data-translate]').forEach((b) => {
      b.addEventListener('click', async () => {
        const idx = Number(b.getAttribute('data-translate'));
        const node = document.getElementById(`conv-trans-${idx}`);
        if (!node) return;
        if (node.dataset.loaded !== '1' && !node.textContent.trim()) {
          node.textContent = 'Translating…';
          node.hidden = false;
          try {
            const t = turns[idx];
            const txt = t ? t.text : '';
            const tr = await translateToHebrew(txt);
            if (t && t.meta) t.meta.translation = tr;
            node.textContent = tr;
            node.dataset.loaded = '1';
          } catch (e) {
            node.textContent = 'Translation unavailable.';
            node.dataset.loaded = '1';
          }
        } else {
          node.hidden = !node.hidden;
        }
      });
    });
  }

  function renderSuggestions() {
    const el = document.getElementById('conv-suggestions');
    if (!el) return;
    const sug = lastSuggestions.length ? lastSuggestions : [];
    if (!sug.length) { el.innerHTML = ''; return; }
    el.innerHTML = sug.map((s) => `
      <div class="conv-sug-wrap">
        <button type="button" class="conv-sug" data-sug="${esc(s)}">${esc(s)}</button>
        <button type="button" class="conv-sug-hear" data-hearsug="${esc(s)}" aria-label="Hear suggestion">🔊</button>
      </div>`).join('');
    el.querySelectorAll('.conv-sug').forEach((b) => {
      b.addEventListener('click', () => {
        const v = b.getAttribute('data-sug');
        const input = document.getElementById('conv-input');
        if (input) { input.value = v; input.focus(); }
        // keep mic & send visible (they already are)
      });
    });
    el.querySelectorAll('.conv-sug-hear').forEach((b) => {
      b.addEventListener('click', () => speakText(b.getAttribute('data-hearsug')));
    });
  }

  function renderSentences() {
    const el = document.getElementById('conv-sentences');
    if (!el) return;
    if (!suggestedSentences.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="conv-sentences-title">Practice sentences</div>` +
      suggestedSentences.map((s, idx) => `
        <div class="conv-sentence">
          <div class="conv-sentence-text">${esc(s.text)}</div>
          <div class="conv-sentence-meta">${esc(s.difficulty || '')} ${esc(s.level || '')}</div>
          <div class="conv-sentence-actions">
            <button type="button" class="conv-btn-xs" data-hear="${idx}">🔊 Hear</button>
            <button type="button" class="conv-btn-xs" data-sayit="${idx}">🎤 Say it</button>
          </div>
          ${readAloudTarget === s.text ? `<div class="conv-sayit-target">Say: "${esc(s.text)}"</div>` : ''}
        </div>`).join('');
    el.querySelectorAll('[data-hear]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.getAttribute('data-hear'));
        const s = suggestedSentences[idx];
        if (s) speakText(s.text);
      });
    });
    el.querySelectorAll('[data-sayit]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.getAttribute('data-sayit'));
        const s = suggestedSentences[idx];
        if (s) startReadAloud(s.text);
      });
    });
  }

  function renderRail() {
    const body = document.getElementById('conv-rail-body');
    if (!body) return;
    const corrections = turns.filter((t) => t.role === 'user' && t.meta && t.meta.correctionData).map((t) => t.meta.correctionData);
    // also include current correctionData
    const all = correctionData ? [correctionData, ...corrections] : corrections;
    // de-dupe by heard+target/corrected
    const seen = new Set();
    const uniq = all.filter((c) => { if (!c) return false; const k = (c.heard || '') + '|' + (c.target || c.corrected || ''); if (seen.has(k)) return false; seen.add(k); return true; });
    if (!uniq.length) {
      body.innerHTML = '<div class="conv-rail-empty">No corrections yet. Great job! 🌟</div>';
      return;
    }
    body.innerHTML = uniq.map((c) => {
      const rightText = c.target || c.corrected || '';
      const translit = c.translit || L.transliterateEnToHe(rightText);
      const diff = L.diffWords(c.heard || '', rightText);
      const diffHtml = diff.map((d) => {
        if (d.type === 'same') return `<span class="corr-same">${esc(d.text)}</span>`;
        if (d.type === 'add') return `<span class="corr-add">${esc(d.text)}</span>`;
        return `<span class="corr-del">${esc(d.text)}</span>`;
      }).join(' ');
      return `<div class="corr-card">
        <div class="corr-row"><span class="corr-wrong">${esc(c.heard)}</span></div>
        <div class="corr-row"><span class="corr-arrow">→</span> <span class="corr-right">${diffHtml || esc(rightText)}</span></div>
        ${c.why ? `<div class="corr-why">${esc(c.why)}</div>` : ''}
        <div class="corr-row small"><span class="corr-label">Hebrew:</span> <span dir="rtl">${esc(translit)}</span></div>
        ${c.pronunciation ? `<div class="corr-row small"><span class="corr-label">Say:</span> ${esc(c.pronunciation)}</div>` : ''}
        <div class="corr-actions">
          <button type="button" class="conv-btn-xs" data-rail-slow="${esc(c.corrected)}">🔊 slow</button>
          <button type="button" class="conv-btn-xs" data-rail-normal="${esc(c.corrected)}">🔊 normal</button>
        </div>
      </div>`;
    }).join('');
    body.querySelectorAll('[data-rail-slow]').forEach((b) => b.addEventListener('click', () => speakText(b.getAttribute('data-rail-slow'), 0.7)));
    body.querySelectorAll('[data-rail-normal]').forEach((b) => b.addEventListener('click', () => speakText(b.getAttribute('data-rail-normal'), 1.0)));
  }

  function renderFeedback() {
    const el = document.getElementById('conv-feedback');
    if (!el) return;
    const turnsCount = turns.filter((t) => t.role === 'user').length;
    const corrections = turns.filter((t) => t.role === 'user' && t.meta && t.meta.correction).length;
    feedback.score = Math.max(25, Math.min(100, 60 + turnsCount * 4 - corrections * 2));
    const profile = getUserProfile();
    feedback.cefr = profile.level || 'A1';
    feedback.newWords = collectedWords.slice(-8);
    feedback.practiceWords = collectedWords.filter((w) => true).slice(0, 6);
    el.innerHTML = `
      <details class="conv-feedback-details">
        <summary>📊 Feedback (score ${feedback.score}, level ${esc(feedback.cefr)})</summary>
        <div class="conv-feedback-body">
          <div><b>Score:</b> ${feedback.score}/100</div>
          <div><b>Estimated level:</b> ${esc(feedback.cefr)}</div>
          <div><b>New/useful words:</b> ${feedback.newWords.length ? feedback.newWords.map((w) => esc(w)).join(', ') : '—'}</div>
          <div><b>Words to practise:</b> ${feedback.practiceWords.length ? feedback.practiceWords.map((w) => esc(w)).join(', ') : '—'}</div>
          <div class="tiny muted">Keep going — every conversation helps! 🌟</div>
        </div>
      </details>`;
  }

  function renderCorrection() {
    // corrections now live in the rail; just re-render rail
    renderRail();
  }

  function updateUI() {
    const label = document.getElementById('conv-state-label');
    if (label) {
      const map = { idle: 'Ready', listening: 'Listening…', thinking: 'Thinking…', speaking: 'Speaking…', error: 'Error' };
      label.textContent = map[state] || state;
    }
    const callState = document.getElementById('conv-call-state');
    if (callState) {
      const map = { idle: 'Ready', listening: 'Listening…', thinking: 'Thinking…', speaking: 'Speaking…', error: 'Error' };
      callState.textContent = map[state] || state;
    }
    const mic = document.getElementById('conv-mic');
    if (mic) {
      mic.classList.toggle('active', state === L.STATES.LISTENING);
      mic.textContent = state === L.STATES.LISTENING ? '⏹' : '🎤';
    }
    const stop = document.getElementById('conv-stop');
    if (stop) stop.hidden = state !== L.STATES.SPEAKING;
    const fabAvatar = document.getElementById('conv-fab-avatar');
    if (fabAvatar) {
      fabAvatar.classList.toggle('is-speaking', state === L.STATES.SPEAKING);
      fabAvatar.classList.toggle('is-thinking', state === L.STATES.THINKING);
      fabAvatar.classList.toggle('is-listening', state === L.STATES.LISTENING);
    }
    const panelAvatar = document.getElementById('conv-avatar');
    if (panelAvatar && state !== L.STATES.SPEAKING) {
      try { global.LamdaAvatar && global.LamdaAvatar.stopLipSync(panelAvatar); } catch (e) {}
    }
    const callAvatar = document.getElementById('conv-call-avatar');
    if (callAvatar && state !== L.STATES.SPEAKING) {
      try { global.LamdaAvatar && global.LamdaAvatar.stopLipSync(callAvatar); } catch (e) {}
    }
    renderMessages();
  }

  function speakText(text, rate) {
    const t = String(text || '').trim();
    if (!t) return;
    if (callMuted && callMode) { setState(L.STATES.IDLE); return; }
    stopSpeech();
    setState(L.STATES.SPEAKING);
    const avatarEl = document.getElementById(callMode ? 'conv-call-avatar' : 'conv-avatar');
    let finish = () => { setState(L.STATES.IDLE); };
    try { if (typeof global.stopSpeaking === 'function') global.stopSpeaking(); } catch (e) {}
    try {
      if (typeof global.speak === 'function') {
        global.speak(t, rate || undefined, { onDone: finish });
        if (avatarEl && global.LamdaAvatar && global.LamdaAvatar.startLipSync) global.LamdaAvatar.startLipSync(avatarEl, t);
        setTimeout(() => {
          if (state === L.STATES.SPEAKING) { setState(L.STATES.IDLE); try { global.LamdaAvatar && global.LamdaAvatar.stopLipSync(avatarEl); } catch (e) {} }
        }, Math.max(4000, t.length * 160));
        return;
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'en-US';
        u.rate = rate || 1;
        u.onend = finish; u.onerror = finish;
        window.speechSynthesis.speak(u);
        if (avatarEl && global.LamdaAvatar && global.LamdaAvatar.startLipSync) global.LamdaAvatar.startLipSync(avatarEl, t);
        return;
      }
    } catch (e) {}
    finish();
  }

  function stopSpeech() {
    try { if (typeof global.stopSpeaking === 'function') global.stopSpeaking(); } catch (e) {}
    const avatarEl = document.getElementById(callMode ? 'conv-call-avatar' : 'conv-avatar');
    try { global.LamdaAvatar && global.LamdaAvatar.stopLipSync(avatarEl); } catch (e) {}
    if (state === L.STATES.SPEAKING) setState(L.STATES.IDLE);
  }
  function interruptSpeech() { stopSpeech(); }

  function toggleMic() {
    if (state === L.STATES.LISTENING) {
      if (recognizer) { try { recognizer.stop(); } catch (e) {} }
      recognizer = null;
      setState(L.STATES.IDLE);
      return;
    }
    stopSpeech();
    setState(L.STATES.LISTENING);
    try {
      if (typeof global.listenOnce === 'function') {
        recognizer = global.listenOnce('en-US', (alts) => {
          const heard = (alts && alts[0]) || '';
          const input = document.getElementById('conv-input');
          if (input && heard) input.value = heard;
          if (heard) {
            if (mode === 'readaloud' && readAloudTarget) {
              handleReadAloudResult(heard);
            } else {
              sendText(heard);
            }
          }
        }, (err) => {
          if (err && err !== 'no-speech') showError(microphoneError(err));
        }, () => {
          recognizer = null;
          if (state === L.STATES.LISTENING) setState(L.STATES.IDLE);
        }, (interim) => {
          const input = document.getElementById('conv-input');
          if (input && interim) input.value = interim;
        });
      } else {
        showError('Speech recognition not supported in this browser.');
        setState(L.STATES.IDLE);
      }
    } catch (e) {
      showError('Microphone error.');
      setState(L.STATES.IDLE);
    }
  }

  function microphoneError(code) {
    const map = { 'not-allowed': 'Microphone permission denied. You can type instead.', 'no-speech': 'No speech detected. Try again.', 'audio-capture': 'No microphone found.', 'network': 'Network error during recognition.' };
    return map[code] || 'Speech recognition error.';
  }

  function showError(msg) {
    setState(L.STATES.ERROR);
    const el = document.getElementById('conv-error');
    if (el) { el.hidden = false; el.textContent = msg; }
    setTimeout(() => { if (el) el.hidden = true; }, 4000);
  }

  const WEBLLM_MODEL = 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC';
  let webllmEngine = null;
  let webllmLoading = false;
  let webllmFailed = false;

  function hasWebGPU() {
    try { return !!navigator.gpu; } catch (e) { return false; }
  }

  async function ensureWebLLM() {
    if (webllmEngine) return webllmEngine;
    if (webllmFailed || !hasWebGPU()) return null;
    if (webllmLoading) {
      // wait briefly for in-flight load
      for (let i = 0; i < 60 && webllmLoading; i++) await new Promise((r) => setTimeout(r, 500));
      return webllmEngine;
    }
    webllmLoading = true;
    try {
      const mod = await import('https://esm.run/@mlc-ai/web-llm');
      const engine = await mod.CreateMLCEngine(WEBLLM_MODEL, {
        initProgressCallback: (p) => {
          try { console.log('[conv-bot] WebLLM load', Math.round((p.progress || 0) * 100) + '%'); } catch (e) {}
        },
      });
      webllmEngine = engine;
      return engine;
    } catch (e) {
      console.warn('[conv-bot] WebLLM unavailable', e);
      webllmFailed = true;
      return null;
    } finally {
      webllmLoading = false;
    }
  }

  async function tryWebLLM(messages) {
    const engine = await ensureWebLLM();
    if (!engine) return null;
    try {
      const out = await engine.chat.completions.create({
        messages,
        temperature: 0.7,
        max_tokens: 400,
      });
      const content = out?.choices?.[0]?.message?.content || '';
      if (!content) return null;
      return L.parseBotJson(content);
    } catch (e) {
      console.warn('[conv-bot] WebLLM completion failed', e);
      return null;
    }
  }

  async function callAI(messages) {
    const token = (global.apiSync && global.apiSync.token) ? global.apiSync.token() : '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({ messages, temperature: 0.7, max_tokens: 900 }),
      });
      if (!res.ok) throw new Error('AI HTTP ' + res.status);
      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content || '';
      const provider = data?._provider?.id || '';
      const isArabic = /arab/i.test(String(profile?.learningLanguage || ''));
      if (!content) throw new Error('server fallback');
      if (provider === 'fallback' && !isArabic) throw new Error('server fallback');
      return L.parseBotJson(content);
    } catch (e) {
      // Fallback to in-browser WebLLM tier when server pool is busy/exhausted.
      const parsed = await tryWebLLM(messages);
      if (parsed) return parsed;
      throw e;
    }
  }

  async function translateToHebrew(text) {
    const token = (global.apiSync && global.apiSync.token) ? global.apiSync.token() : '';
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        messages: [
          { role: 'system', content: 'Translate the user text to Hebrew. Return ONLY one valid JSON object: {"translation":"..."}. Keep it concise.' },
          { role: 'user', content: String(text || '').slice(0, 1000) },
        ],
        temperature: 0.2,
        max_tokens: 200,
      }),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || '';
    const a = content.indexOf('{'), b = content.lastIndexOf('}');
    if (a >= 0 && b > a) {
      try { const o = JSON.parse(content.slice(a, b + 1)); if (o && o.translation) return String(o.translation); } catch (e) {}
    }
    return content.trim() || String(text || '');
  }

  async function sendText(textOverride) {
    const input = document.getElementById('conv-input');
    const text = String(textOverride !== undefined ? textOverride : (input ? input.value : '')).trim();
    if (!text) { if (input) input.focus(); return; }
    if (input && textOverride === undefined) input.value = '';
    if (abortCtrl) { try { abortCtrl.abort(); } catch (e) {} }
    abortCtrl = new AbortController();

    turns.push({ role: 'user', text, meta: { correction: false, good: true, translation: '' } });
    saveSession();
    renderMessages();
    setState(L.STATES.THINKING);

    pageCtx = getPageContext();
    const profile = getUserProfile();
    let system = L.buildSystemPrompt(pageCtx, profile);
    if (vibe) system += `\n\nConversation vibe requested: ${vibe}. Steer tone and depth accordingly.`;
    const msgs = L.buildMessages(system, turns.slice(0, -1).map((t) => ({ role: t.role, text: t.text })), text);

    try {
      const parsed = await callAI(msgs);
      let reply = parsed.reply || 'Tell me more!';
      const isArabicConv = /arab/i.test(String(profile?.learningLanguage || ''));
      if (isArabicConv) {
        const valid = (r) => /[\u0600-\u06FF]/.test(r) && !/[A-Za-z]{4,}/.test(r) && !/We need to|The user|I should/i.test(r) && r.trim().split(/\s+/).length >= 3;
        if (!valid(reply)) {
          reply = 'أهلاً! كيفك اليوم؟ شو بتحب تتحدث عنه؟';
        }
      }
      const hasCorrection = parsed.corrections && parsed.corrections.length > 0;
      // mark last user turn
      const lastUser = turns[turns.length - 1];
      if (lastUser && lastUser.role === 'user') {
        lastUser.meta.correction = hasCorrection;
        lastUser.meta.good = !hasCorrection;
        if (hasCorrection) {
          lastUser.meta.correctionData = {
            heard: text,
            corrected: parsed.corrections[0].right || text,
            why: parsed.corrections[0].why || '',
            translit: parsed.corrections[0].translit || '',
            pronunciation: parsed.corrections[0].pronunciation || '',
          };
          correctionData = lastUser.meta.correctionData;
        }
      }
      turns.push({ role: 'assistant', text: reply, meta: { correction: false, good: true, translation: parsed.translation || '' } });
      lastSuggestions = parsed.suggestions || [];
      suggestedSentences = parsed.suggestedSentences || suggestedSentences;
      // collect words
      (parsed.words || []).forEach((w) => { if (w.en && !collectedWords.includes(w.en)) collectedWords.push(w.en); });
      saveSession();
      renderMessages();
      renderSuggestions();
      renderSentences();
      renderRail();
      renderFeedback();
      setState(L.STATES.SPEAKING);
      speakText(reply);
    } catch (e) {
      console.warn('[conv-bot] AI failed', e);
      const fallback = `That's interesting! Tell me more about ${pageCtx && pageCtx.title ? pageCtx.title : 'that'}.`;
      turns.push({ role: 'assistant', text: fallback, meta: { correction: false, good: true, translation: '' } });
      saveSession();
      renderMessages();
      setState(L.STATES.SPEAKING);
      speakText(fallback);
    }
  }

  function startReadAloud(sentence) {
    readAloudTarget = sentence;
    mode = 'readaloud';
    correctionData = null;
    renderSentences();
    renderRail();
    speakText(sentence, 1.0);
  }

  function handleReadAloudResult(heard) {
    mode = 'chat';
    const target = readAloudTarget || '';
    correctionData = { heard, corrected: target, why: '', translit: '', pronunciation: '', target };
    renderCorrection();
    const ctx = pageCtx || getPageContext();
    const profile = getUserProfile();
    let system = L.buildSystemPrompt(ctx, profile);
    system += '\n\nThe student read a sentence aloud. Target: "' + target + '". Transcribed: "' + heard + '". Provide correction if needed: corrected sentence, why (Hebrew), pronunciation (syllable/stress), translit (Hebrew transliteration). Return JSON with corrections array.';
    const msgs = L.buildMessages(system, turns.map((t) => ({ role: t.role, text: t.text })), `I said: ${heard}`);
    callAI(msgs).then((parsed) => {
      if (parsed && parsed.corrections && parsed.corrections.length) {
        const c = parsed.corrections[0];
        correctionData = {
          heard,
          corrected: c.right || target || heard,
          why: c.why || '',
          translit: c.translit || '',
          pronunciation: c.pronunciation || '',
          target,
        };
        // attach to last user turn if exists
        const lastUser = [...turns].reverse().find((t) => t.role === 'user');
        if (lastUser) {
          lastUser.meta.correction = true;
          lastUser.meta.good = false;
          lastUser.meta.correctionData = correctionData;
        }
        renderCorrection();
        renderMessages();
        renderRail();
        renderFeedback();
      }
    }).catch(() => {});
    readAloudTarget = null;
  }

  function openCallScreen() {
    callMode = true;
    const cs = document.getElementById('conv-call-screen');
    if (cs) cs.hidden = false;
    const pa = document.getElementById('conv-call-avatar');
    if (pa) {
      // keep avatar in sync
    }
  }
  function closeCallScreen() {
    callMode = false;
    const cs = document.getElementById('conv-call-screen');
    if (cs) cs.hidden = true;
  }

  function openAvatarPicker() {
    const variants = (global.LamdaAvatar && global.LamdaAvatar.TEACHER_VARIANTS) ? global.LamdaAvatar.TEACHER_VARIANTS : [];
    // simple picker: cycle through a few configs
    const list = [
      { skin: 'light', hair: 'bun', hairColor: 'brown', eyes: 'brown', shirt: 'teal', accessory: 'flower', bg: 'mint' },
      { skin: 'tan', hair: 'long', hairColor: 'black', eyes: 'brown', shirt: 'violet', accessory: 'star', bg: 'lavender' },
      { skin: 'porcelain', hair: 'bob', hairColor: 'blonde', eyes: 'blue', shirt: 'coral', accessory: 'glasses', bg: 'sunset' },
    ];
    // show a simple prompt-like selection via modal if openModal exists
    if (typeof global.openModal === 'function') {
      const html = `<button class="x" data-close>✕</button><h3>Pick your tutor</h3><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:10px">
        ${list.map((c, i) => `<button type="button" class="btn ghost" data-pick="${i}">${global.LamdaAvatar ? global.LamdaAvatar.teacherHTML(c, { size: 56 }) : '🤖'}</button>`).join('')}
      </div>`;
      global.openModal(html);
      setTimeout(() => {
        document.querySelectorAll('[data-pick]').forEach((b) => {
          b.addEventListener('click', () => {
            const i = Number(b.getAttribute('data-pick'));
            avatarCfg = list[i];
            try { global.closeModal && global.closeModal(); } catch (e) {}
            render();
          });
        });
      }, 50);
    } else {
      // cycle
      const idx = list.indexOf(avatarCfg);
      avatarCfg = list[(idx + 1) % list.length];
      render();
    }
  }

  function refreshContextOnNav() {
    setTimeout(() => {
      pageCtx = getPageContext();
      updateContextChip();
    }, 120);
  }

  function init() {
    if (!isPilotOk()) return;
    loadSession();
    pageCtx = getPageContext();
    ensureRoot();
    window.addEventListener('hashchange', refreshContextOnNav);
    const main = document.getElementById('main');
    if (main && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => refreshContextOnNav());
      mo.observe(main, { childList: true, subtree: false });
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { pageCtx = getPageContext(); updateContextChip(); }
    });
    // call screen controls
    setTimeout(() => {
      const mute = document.getElementById('conv-call-mute');
      const end = document.getElementById('conv-call-end');
      if (mute) mute.addEventListener('click', () => {
        callMuted = !callMuted;
        mute.textContent = callMuted ? '🔇' : '🔊';
        mute.classList.toggle('active', callMuted);
        if (callMuted) stopSpeech();
      });
      if (end) end.addEventListener('click', closeCallScreen);
    }, 100);
  }

  function tryInit() {
    if (global.apiSync) { init(); }
    else { setTimeout(tryInit, 300); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(tryInit, 500));
  } else {
    setTimeout(tryInit, 500);
  }

  global.ConvBot = { init, sendText, speakText, stopSpeech, openCallScreen, closeCallScreen };
})(typeof window !== 'undefined' ? window : globalThis);
