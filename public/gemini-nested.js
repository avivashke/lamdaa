/* ============================================================
   Lamda — Nested Direct-to-Gemini Conversational Coach
   Embeddable inside EVERY module (Units, Learn, Reading, Cards, Review, Home, Chat)
   Supports:
   1. Direct browser-to-Gemini API call (generativelanguage.googleapis.com)
      when a user/teacher Gemini API key is provided
   2. Server/Cloudflare /api/ai/gemini-chat (direct Gemini via GEMINI_API_KEY secret
      with automatic failover to Cloudflare AI proxy)
   3. Language-aware offline fallback (including Urban Palestinian Spoken Arabic)
   ============================================================ */
(function (global) {
  'use strict';

  const KEY_STORAGE = 'lamda_gemini_api_key_v1';
  const MODEL_STORAGE = 'lamda_gemini_model_v1';
  const DEFAULT_MODEL = 'gemini-2.5-flash';
  const SESSIONS = new Map(); // moduleId -> { open, busy, showKeyBox, messages: [{role, text, he, provider}] }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getStoredKey() {
    try { return (localStorage.getItem(KEY_STORAGE) || '').trim(); } catch (_) { return ''; }
  }
  function setStoredKey(k) {
    try {
      const clean = String(k || '').trim();
      if (clean) localStorage.setItem(KEY_STORAGE, clean);
      else localStorage.removeItem(KEY_STORAGE);
    } catch (_) {}
  }
  function getStoredModel() {
    try { return (localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL).trim() || DEFAULT_MODEL; } catch (_) { return DEFAULT_MODEL; }
  }
  function setStoredModel(m) {
    try { localStorage.setItem(MODEL_STORAGE, String(m || DEFAULT_MODEL).trim()); } catch (_) {}
  }

  function getSession(moduleId) {
    const id = String(moduleId || 'global');
    if (!SESSIONS.has(id)) {
      SESSIONS.set(id, { open: false, busy: false, showKeyBox: false, messages: [], ctx: null });
    }
    return SESSIONS.get(id);
  }

  /* ---- Nested Direct Google Gemini API Function ---- */
  async function callGeminiNative(messages, options = {}) {
    const apiKey = String(options.apiKey || getStoredKey() || '').trim();
    const preferredModel = String(options.model || getStoredModel() || DEFAULT_MODEL).trim();

    // Layer 1: Direct browser-to-Gemini REST call if user supplied a Gemini API key
    if (apiKey) {
      const models = [...new Set([preferredModel, 'gemini-2.5-flash', 'gemini-2.0-flash'])];
      const systemParts = [];
      const contents = [];
      for (const m of messages) {
        if (!m || typeof m.content !== 'string') continue;
        if (m.role === 'system') systemParts.push({ text: m.content });
        else contents.push({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] });
      }
      if (!contents.length) contents.push({ role: 'user', parts: [{ text: 'Hello' }] });
      const body = {
        contents,
        generationConfig: {
          temperature: Number.isFinite(options.temperature) ? options.temperature : 0.75,
          maxOutputTokens: Number.isFinite(options.max_tokens) ? options.max_tokens : 700,
        },
      };
      if (systemParts.length) body.system_instruction = { parts: systemParts };

      let lastErr = null;
      for (const model of models) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });
          if (!res.ok) {
            const errTxt = await res.text().catch(() => '');
            lastErr = new Error(`Gemini HTTP ${res.status}: ${errTxt.slice(0, 120)}`);
            continue;
          }
          const data = await res.json();
          const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p?.text || '').join('').trim();
          if (text) {
            return { text, provider: `Gemini ישיר (${model})`, direct: true };
          }
        } catch (err) {
          lastErr = err;
        }
      }
      if (lastErr) console.warn('[LamdaGemini] Direct key failed, falling back:', lastErr.message);
    }

    // Layer 2: Backend /api/ai/gemini-chat (uses Cloudflare GEMINI_API_KEY secret or AI failover)
    if (global.apiSync?.geminiChat && global.apiSync?.user?.()) {
      try {
        const data = await global.apiSync.geminiChat(messages, {
          model: preferredModel,
          temperature: Number.isFinite(options.temperature) ? options.temperature : 0.75,
          max_tokens: Number.isFinite(options.max_tokens) ? options.max_tokens : 700,
        });
        const text = String(data?.choices?.[0]?.message?.content || '').trim();
        if (text) {
          const pname = data?._provider?.name || 'Gemini בענן';
          const pmodel = data?._provider?.model ? ` (${data._provider.model})` : '';
          return { text, provider: `${pname}${pmodel}`, direct: data?._provider?.id === 'gemini-direct' };
        }
      } catch (err) {
        console.warn('[LamdaGemini] Server /api/ai/gemini-chat failed:', err.message);
      }
    }

    return null;
  }

  function buildNestedSystemPrompt(ctx) {
    const lang = ctx.learningLanguage || 'English';
    const level = ctx.level || 'A1';
    const moduleTitle = ctx.title || 'למידת שפה';
    const wordsList = (ctx.words || []).slice(0, 10).join(', ');
    const passageSnippet = ctx.passage ? `\nCurrent reading passage context:\n"${String(ctx.passage).slice(0, 600)}"` : '';
    const rulesSnippet = (ctx.rules || []).length ? `\nGrammar focus in this module: ${ctx.rules.slice(0, 4).join('; ')}.` : '';

    if (lang === 'Palestinian Arabic') {
      return `You are Gemini, a warm, encouraging conversational tutor nested inside the Lamda learning app, specializing strictly in **Urban Palestinian Spoken Arabic (لهجة فلسطينية مدنية — Jerusalem/Jaffa/Haifa/Nazareth)**.
Current module: ${moduleTitle} (CEFR ${level}).
${wordsList ? `Module vocabulary to weave in naturally: ${wordsList}.` : ''}${rulesSnippet}${passageSnippet}

RULES:
1. Speak ONLY authentic Urban Palestinian Spoken Arabic (بدّي، قدّيش، هلّأ، شو، وين، كتير، منيح، زاكي، مش، ما فيش، بـ present, رح future). NEVER use Fusha/MSA.
2. Always format your reply clearly so a Hebrew-speaking learner can read and pronounce it:
   - First line: natural Urban Palestinian Arabic in Arabic script (1–3 crisp sentences + 1 engaging follow-up question).
   - Second line: "תעתיק: <Hebrew transliteration with urban ق→א pronunciation>"
   - Third line: "עברית: <natural Hebrew translation + brief gentle tip if needed>"
3. Accept user input in Arabic, Hebrew, Hebrew transliteration, or English.`;
    }

    return `You are Gemini, a friendly, educational conversational language coach nested directly inside the Lamda learning app.
Target learning language: ${lang} (CEFR ${level}). Native/explanation language: Hebrew.
Current module: ${moduleTitle}.
${wordsList ? `Module vocabulary to practice naturally: ${wordsList}.` : ''}${rulesSnippet}${passageSnippet}

RULES:
1. Have a natural, free-flowing, encouraging conversation in ${lang} suited to CEFR ${level}.
2. Keep replies concise (2–3 natural sentences in ${lang} + 1 engaging question).
3. Below your ${lang} reply, add a short line starting with "עברית:" giving a brief Hebrew translation and, if the learner made a mistake, a gentle 1-line tip.
4. If the learner asks a question in Hebrew about the module, grammar, or reading passage, answer clearly in Hebrew with helpful ${lang} examples, then invite them to try a sentence in ${lang}.`;
  }

  function localNestedFallback(userText, ctx) {
    const lang = ctx.learningLanguage || 'English';
    if (lang === 'Palestinian Arabic' && global.LAMDA_LANG_MODULES?.localPalestinianArabicReply) {
      const sc = global.LAMDA_LANG_MODULES.PALESTINIAN_ARABIC_SCENARIOS?.[4] || { steps: [], words: [] };
      const r = global.LAMDA_LANG_MODULES.localPalestinianArabicReply(userText, sc, 0);
      return {
        text: `${r.reply}\n${r.translation}`,
        provider: 'ג׳מיני (מצב מקומי — מדוברת עירונית)',
      };
    }
    if (lang === 'Spanish') {
      return {
        text: `¡Qué bien! Estoy practicando español contigo sobre "${ctx.title || 'este tema'}". ¿Puedes escribir una frase corta en español usando una palabra de esta unidad?\nעברית: איזה יופי! בוא נתרגל ספרדית יחד על הנושא הזה. נסה לכתוב משפט קצר בספרדית (לחיבור לג׳מיני מלא, התחבר לחשבון או הזן מפתח Gemini 🔑).`,
        provider: 'ג׳מיני (מצב מקומי)',
      };
    }
    if (lang === 'French') {
      return {
        text: `Super ! On pratique le français ensemble sur "${ctx.title || 'ce module'}". Essaie d'écrire une petite phrase en français !\nעברית: מעולה! בוא נתרגל צרפתית יחד על המודול הזה. נסה לכתוב משפט קצר בצרפתית (לחיבור לג׳מיני מלא, התחבר לחשבון או הזן מפתח Gemini 🔑).`,
        provider: 'ג׳מיני (מצב מקומי)',
      };
    }
    const sampleWord = (ctx.words && ctx.words[0]) ? ` using "${ctx.words[0]}"` : '';
    return {
      text: `Awesome! Let's chat freely in English about "${ctx.title || 'this lesson'}". Try writing a short sentence${sampleWord} and I'll help you improve it!\nעברית: מעולה! בוא נשוחח בחופשיות באנגלית על השיעור הזה. נסה לכתוב משפט קצר (לחיבור ישיר לג׳מיני, התחבר לחשבון או הזן מפתח Gemini 🔑).`,
      provider: 'ג׳מיני (מצב מקומי)',
    };
  }

  function quickPromptsForContext(ctx) {
    const lang = ctx.learningLanguage || 'English';
    if (lang === 'Palestinian Arabic') {
      return [
        'مرحبا! خلّينا نحكي شوي عن الدرس',
        'كيف بقول "כמה זה עולה?" במדוברת עירונית?',
        'בוא נתרגל שיחה קצרה בבית קפה ביפו'
      ];
    }
    if (lang === 'Spanish') {
      return [
        '¡Hola! Practiquemos una conversación corta',
        'תן לי דוגמה למשפט עם מילות היחידה',
        'בדוק אם המשפט שלי בספרדית נכון'
      ];
    }
    if (lang === 'French') {
      return [
        'Bonjour ! On peut discuter un peu ?',
        'הסבר לי בפשטות את כלל הדקדוק של היחידה',
        'בוא נתרגל שיחה קצרה בצרפתית'
      ];
    }
    if (ctx.passage) {
      return [
        'Let’s discuss this reading passage together!',
        'הסבר לי מילה קשה מתוך קטע הקריאה',
        'שאל אותי שאלה פתוחה באנגלית על הקטע'
      ];
    }
    return [
      'Hi Gemini! Let’s practice a free conversation about this unit',
      'תרגל איתי שיחה עם מילות המפתח של היחידה',
      'הסבר לי את הכלל של היחידה עם דוגמה פשוטה'
    ];
  }

  function extractSpeakableLine(text) {
    const lines = String(text || '').split('\n').map(l => l.trim()).filter(Boolean);
    const nonHe = lines.find(l => !l.startsWith('עברית:') && !l.startsWith('תעתיק:'));
    return nonHe || lines[0] || '';
  }

  function renderNestedWidget(ctx) {
    if (!ctx || !ctx.moduleId) return '';
    const session = getSession(ctx.moduleId);
    session.ctx = ctx;
    const hasKey = Boolean(getStoredKey());
    const lang = ctx.learningLanguage || 'English';
    const isAr = lang === 'Palestinian Arabic';
    const statusLabel = hasKey
      ? `Gemini ישיר (${getStoredModel()})`
      : (global.apiSync?.user?.() ? 'Gemini שיחתי מחובר' : 'Gemini שיחתי');
    const prompts = quickPromptsForContext(ctx);

    return `<section class="gemini-nested-card ${session.open ? 'is-open' : ''}" data-gemini-module="${esc(ctx.moduleId)}" aria-label="שיחה חופשית עם ג׳מיני">
      <div class="gemini-nested-head">
        <button type="button" class="gemini-nested-toggle" data-gemini-act="toggle" data-gemini-id="${esc(ctx.moduleId)}" aria-expanded="${session.open}">
          <span class="gemini-spark" aria-hidden="true">✦</span>
          <span class="gemini-nested-title">
            <b>שיחה חופשית עם ג׳מיני (Gemini)</b>
            <small>${esc(ctx.subtitle || `מתרגלים חופשי על ${ctx.title || 'המודול הנוכחי'}`)}</small>
          </span>
          <span class="tag lime">${esc(statusLabel)}</span>
          <span class="gemini-chev" aria-hidden="true">${session.open ? '▲' : '▼'}</span>
        </button>
      </div>
      ${session.open ? `<div class="gemini-nested-body">
        <div class="gemini-nested-bar">
          <span class="tiny muted">${isAr ? '🗣️ מדוברת פלסטינית עירונית · אפשר לכתוב בערבית, עברית או תעתיק' : `💬 שיחה חופשית ב-${esc(lang)} ישירות מתוך המודול`}</span>
          <div class="row" style="gap:6px">
            <button type="button" class="btn xs ghost" data-gemini-act="toggle-key" data-gemini-id="${esc(ctx.moduleId)}" title="חיבור מפתח API ישיר מ-Google Gemini">🔑 ${hasKey ? 'מפתח מחובר ✓' : 'מפתח Gemini'}</button>
            ${session.messages.length ? `<button type="button" class="btn xs ghost" data-gemini-act="clear" data-gemini-id="${esc(ctx.moduleId)}">🗑️ נקה</button>` : ''}
          </div>
        </div>

        ${session.showKeyBox ? `<div class="gemini-key-box">
          <div class="tiny muted" style="margin-bottom:6px">רוצה חיבור ישיר מהדפדפן ל-Google Gemini API? הדבק כאן מפתח מ-Google AI Studio (נשמר רק במכשיר שלך). ללא מפתח, המערכת תשתמש אוטומטית בשרת האפליקציה.</div>
          <div class="row" style="gap:6px">
            <input type="password" class="txt" data-gemini-key-input="${esc(ctx.moduleId)}" value="${esc(getStoredKey())}" placeholder="AIzaSy..." autocomplete="off" style="flex:1;min-width:160px">
            <button type="button" class="btn xs primary" data-gemini-act="save-key" data-gemini-id="${esc(ctx.moduleId)}">שמור</button>
            ${hasKey ? `<button type="button" class="btn xs danger" data-gemini-act="clear-key" data-gemini-id="${esc(ctx.moduleId)}">הסר</button>` : ''}
          </div>
        </div>` : ''}

        <div class="gemini-nested-msgs" data-gemini-msgs="${esc(ctx.moduleId)}" aria-live="polite">
          ${session.messages.length === 0 ? `<div class="gemini-empty">
            <div class="small"><b>✦ היי! אני ג׳מיני, המאמן השיחתי שלך למודול הזה.</b></div>
            <div class="tiny muted" style="margin-top:3px">בחר התחלה מהירה או כתוב כל משפט שבא לך — אני עונה, מתקן בעדינות ועוזר לך לדבר בטבעיות.</div>
            <div class="gemini-chips">
              ${prompts.map(p => `<button type="button" class="chip" data-gemini-act="quick" data-gemini-id="${esc(ctx.moduleId)}" data-prompt="${esc(p)}">${esc(p)}</button>`).join('')}
            </div>
          </div>` : session.messages.map(m => {
            const speakLine = m.role === 'assistant' ? extractSpeakableLine(m.text) : '';
            return `<div class="gemini-msg ${m.role === 'user' ? 'me' : 'bot'}">
              <div class="gemini-msg-txt">${esc(m.text).replace(/\n/g, '<br>')}</div>
              ${m.role === 'assistant' ? `<div class="gemini-msg-foot">
                <span class="tiny muted">✦ ${esc(m.provider || 'Gemini')}</span>
                ${speakLine ? `<button type="button" class="btn xs ghost" data-say="${esc(speakLine)}" aria-label="השמע תשובה">🔊 השמע</button>` : ''}
              </div>` : ''}
            </div>`;
          }).join('')}
          ${session.busy ? `<div class="gemini-msg bot"><div class="gemini-msg-txt muted">✦ ג׳מיני חושב…</div></div>` : ''}
        </div>

        <form class="gemini-nested-form" data-gemini-form="${esc(ctx.moduleId)}">
          <input type="text" class="txt" data-gemini-input="${esc(ctx.moduleId)}" placeholder="${isAr ? 'כתוב בערבית, בתעתיק עברי או בעברית…' : 'כתוב הודעה לשיחה חופשית עם ג׳מיני…'}" autocomplete="off" ${session.busy ? 'disabled' : ''} aria-label="הודעה לג׳מיני">
          <button type="submit" class="btn sm primary" ${session.busy ? 'disabled' : ''}>שלח ✦</button>
        </form>
      </div>` : ''}
    </section>`;
  }

  function refreshWidget(moduleId) {
    const el = document.querySelector(`[data-gemini-module="${CSS.escape(moduleId)}"]`);
    const session = getSession(moduleId);
    if (!el || !session.ctx) return;
    el.outerHTML = renderNestedWidget(session.ctx);
    const box = document.querySelector(`[data-gemini-msgs="${CSS.escape(moduleId)}"]`);
    if (box) box.scrollTop = box.scrollHeight;
  }

  async function sendMessage(moduleId, text) {
    const session = getSession(moduleId);
    const clean = String(text || '').trim();
    if (!clean || session.busy || !session.ctx) return;
    session.open = true;
    session.messages.push({ role: 'user', text: clean });
    session.busy = true;
    refreshWidget(moduleId);

    const sys = buildNestedSystemPrompt(session.ctx);
    const apiMessages = [
      { role: 'system', content: sys },
      ...session.messages.slice(-14).map(m => ({ role: m.role, content: m.text })),
    ];

    try {
      let res = await callGeminiNative(apiMessages, { temperature: 0.75, max_tokens: 700 });
      if (!res) res = localNestedFallback(clean, session.ctx);
      session.messages.push({ role: 'assistant', text: res.text, provider: res.provider });
    } catch (err) {
      const fb = localNestedFallback(clean, session.ctx);
      session.messages.push({ role: 'assistant', text: fb.text, provider: fb.provider });
    } finally {
      session.busy = false;
      refreshWidget(moduleId);
      const inp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
      if (inp) inp.focus();
    }
  }

  // Event delegation for all nested Gemini widgets across the entire app
  if (typeof document !== 'undefined') {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gemini-act]');
      if (!btn) return;
      const act = btn.dataset.geminiAct;
      const id = btn.dataset.geminiId;
      if (!id) return;
      const session = getSession(id);

      if (act === 'toggle') {
        session.open = !session.open;
        refreshWidget(id);
        if (session.open) {
          setTimeout(() => {
            const inp = document.querySelector(`[data-gemini-input="${CSS.escape(id)}"]`);
            if (inp) inp.focus();
          }, 40);
        }
      } else if (act === 'toggle-key') {
        session.showKeyBox = !session.showKeyBox;
        refreshWidget(id);
      } else if (act === 'save-key') {
        const inp = document.querySelector(`[data-gemini-key-input="${CSS.escape(id)}"]`);
        setStoredKey(inp ? inp.value : '');
        session.showKeyBox = false;
        refreshWidget(id);
        if (typeof global.toast === 'function') global.toast('🔑 מפתח Gemini נשמר במכשיר ✓');
      } else if (act === 'clear-key') {
        setStoredKey('');
        session.showKeyBox = false;
        refreshWidget(id);
        if (typeof global.toast === 'function') global.toast('🔑 מפתח Gemini הוסר');
      } else if (act === 'clear') {
        session.messages = [];
        refreshWidget(id);
      } else if (act === 'quick') {
        sendMessage(id, btn.dataset.prompt || '');
      }
    });

    document.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-gemini-form]');
      if (!form) return;
      e.preventDefault();
      const id = form.dataset.geminiForm;
      const inp = form.querySelector(`[data-gemini-input="${CSS.escape(id)}"]`);
      const val = inp ? inp.value : '';
      if (inp) inp.value = '';
      sendMessage(id, val);
    });
  }

  global.LamdaGemini = {
    chat: callGeminiNative,
    renderNestedWidget,
    sendMessage,
    getStoredKey,
    setStoredKey,
    getStoredModel,
    setStoredModel,
  };
})(typeof window !== 'undefined' ? window : globalThis);
