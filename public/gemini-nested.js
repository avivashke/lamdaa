/* ============================================================
   Lamda — Nested Streaming Conversational Gemini Chat
   Zero personal API key required!
   - Server silently injects a hidden, student- & module-aware pedagogical prompt
   - Streams tokens live via SSE (/api/ai/gemini-stream) directly into the nested chat bubble
   - Embedded across every module (Units, Learn, Reading, Cards, Review, Home, Chat)
   ============================================================ */
(function (global) {
  'use strict';

  const SESSIONS = new Map(); // moduleId -> { open, busy, messages: [{role, text, provider, streaming}], ctx }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getSession(moduleId) {
    const id = String(moduleId || 'global');
    if (!SESSIONS.has(id)) {
      SESSIONS.set(id, { open: false, busy: false, messages: [], ctx: null, autoSpeak: true });
    }
    return SESSIONS.get(id);
  }

  function inferPedagogicalGoal(ctx) {
    if (ctx.pedagogicalGoal) return ctx.pedagogicalGoal;
    const id = String(ctx.moduleId || '');
    if (id.startsWith('reading-')) {
      return 'Help the learner discuss the active reading passage in the target language, check comprehension naturally, explain difficult words from the text on demand, and encourage personal opinions.';
    }
    if (id.startsWith('unit-')) {
      return 'Help the learner actively use this unit’s vocabulary and grammar rules in a real, flowing conversation at their exact CEFR level, using gentle conversational recasting.';
    }
    if (id === 'cards' || id === 'review') {
      return 'Turn passive flashcard/review vocabulary into active spoken/written mastery by prompting the learner to use target words in natural everyday sentences.';
    }
    return 'Hold an engaging, level-matched free conversation that builds confidence, fluency, and natural phrasing in the target language.';
  }

  function inferModuleType(ctx) {
    if (ctx.moduleType) return ctx.moduleType;
    const id = String(ctx.moduleId || '');
    if (id.startsWith('reading-')) return 'reading_comprehension';
    if (id.startsWith('unit-')) return 'unit_lesson';
    if (id.startsWith('learn-')) return 'module_path';
    if (id === 'cards') return 'flashcards';
    if (id === 'review') return 'spaced_repetition';
    if (id === 'home') return 'home_practice';
    return 'free_chat';
  }

  function buildServerContext(ctx) {
    return {
      moduleId: String(ctx.moduleId || 'general'),
      moduleType: inferModuleType(ctx),
      title: String(ctx.title || 'שיחה חופשית'),
      learningLanguage: String(ctx.learningLanguage || 'English'),
      level: String(ctx.level || 'A1'),
      pedagogicalGoal: inferPedagogicalGoal(ctx),
      words: Array.isArray(ctx.words) ? ctx.words.slice(0, 12) : [],
      rules: Array.isArray(ctx.rules) ? ctx.rules.slice(0, 5) : [],
      passage: ctx.passage ? String(ctx.passage).slice(0, 900) : '',
    };
  }

  function localFallbackText(userText, ctx) {
    const lang = ctx.learningLanguage || 'English';
    if (lang === 'Palestinian Arabic' && global.LAMDA_LANG_MODULES?.localPalestinianArabicReply) {
      const sc = global.LAMDA_LANG_MODULES.PALESTINIAN_ARABIC_SCENARIOS?.[4] || { steps: [], words: [] };
      const r = global.LAMDA_LANG_MODULES.localPalestinianArabicReply(userText, sc, 0);
      return { text: `${r.reply}\n${r.translation}`, provider: 'Gemini (מצב מקומי — מדוברת עירונית)' };
    }
    if (lang === 'Spanish') {
      return {
        text: `¡Qué bien! Practiquemos español sobre "${ctx.title || 'este tema'}". ¿Puedes escribir una frase corta en español?\nעברית: מעולה! בוא נתרגל ספרדית יחד על הנושא הזה. נסה לכתוב משפט קצר בספרדית (להפעלת סטרימינג מלא בענן יש להתחבר לחשבון).`,
        provider: 'Gemini (מצב מקומי)',
      };
    }
    if (lang === 'French') {
      return {
        text: `Super ! On pratique le français ensemble sur "${ctx.title || 'ce module'}". Essaie d'écrire une petite phrase en français !\nעברית: מעולה! בוא נתרגל צרפתית יחד. נסה לכתוב משפט קצר בצרפתית (להפעלת סטרימינג מלא בענן יש להתחבר לחשבון).`,
        provider: 'Gemini (מצב מקומי)',
      };
    }
    if (lang === 'Russian') {
      return {
        text: `Отлично! Давай попрактикуем русский язык по теме "${ctx.title || 'этого урока'}". Попробуй написать короткое предложение по-русски!\nעברית: מעולה! בוא נתרגל רוסית יחד. נסה לכתוב משפט קצר ברוסית (להפעלת סטרימינג מלא בענן יש להתחבר לחשבון).`,
        provider: 'Gemini (מצב מקומי)',
      };
    }
    const sampleWord = (ctx.words && ctx.words[0]) ? ` using "${ctx.words[0]}"` : '';
    return {
      text: `Great! Let’s chat freely in English about "${ctx.title || 'this lesson'}". Try writing a sentence${sampleWord} and I’ll help you polish it!\nעברית: מעולה! בוא נשוחח בחופשיות באנגלית על השיעור הזה. נסה לכתוב משפט קצר (להפעלת סטרימינג מלא בענן יש להתחבר לחשבון).`,
      provider: 'Gemini (מצב מקומי)',
    };
  }

  function quickPromptsForContext(ctx) {
    const lang = ctx.learningLanguage || 'English';
    const isEs = (ctx.uiLanguage || '') === 'es';
    if (lang === 'Palestinian Arabic') {
      return [
        'يلا نحكي شوي بالعامية؟ اسألني سؤال 😂',
        'مرحبا! خلّينا نحكي شوي عن الدرس',
        'كيف بقول "כמה זה עולה?" במדוברת עירונית؟',
      ];
    }
    if (lang === 'Spanish') {
      return [
        '¡Hola! Practiquemos una conversación corta',
        'תן לי דוגמה למשפט עם מילות היחידה',
        'בדוק אם המשפט שלי בספרדית נכון',
      ];
    }
    if (lang === 'Hebrew') {
      return [
        'שלום! Practiquemos una conversación corta en hebreo',
        '¿Cómo digo "Quiero un café, por favor" en hebreo?',
        'Explícame en español el vocabulario de esta unidad',
      ];
    }
    if (lang === 'French') {
      return [
        'Bonjour ! On peut discuter un peu ?',
        'הסבר לי בפשטות את כלל הדקדוק של היחידה',
        'בוא נתרגל שיחה קצרה בצרפתית',
      ];
    }
    if (lang === 'Russian') {
      return [
        'Привет! Давай поговорим немного по-русски',
        'הסבר לי בפשטות את כלל הדקדוק של היחידה',
        'איך אומרים "אפשר קפה, בבקשה?" ברוסית?',
      ];
    }
    if (isEs) {
      return ctx.passage
        ? [
          '¡Hablemos de este texto en inglés!',
          'Explícame una palabra difícil del texto',
          'Hazme una pregunta abierta sobre el texto',
        ]
        : [
          '¡Hola Gemini! Practiquemos una conversación libre sobre esta unidad',
          'Practica conmigo una conversación con el vocabulario de la unidad',
          'Explícame la regla de la unidad con un ejemplo sencillo',
        ];
    }
    if (ctx.passage) {
      return [
        'Let’s discuss this reading passage together!',
        'הסבר לי מילה קשה מתוך קטע הקריאה',
        'שאל אותי שאלה פתוחה באנגלית על הקטע',
      ];
    }
    return [
      'Hi Gemini! Let’s practice a free conversation about this unit',
      'תרגל איתי שיחה עם מילות המפתח של היחידה',
      'הסבר לי את הכלל של היחידה עם דוגמה פשוטה',
    ];
  }

  function extractSpeakableLine(text) {
    const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);
    const nonHe = lines.find((l) => !l.startsWith('עברית:') && !l.startsWith('תעתיק:'));
    return nonHe || lines[0] || '';
  }

  function speechLocaleFor(lang) {
    if (lang === 'Palestinian Arabic') return 'ar-IL';
    if (lang === 'Hebrew') return 'he-IL';
    if (lang === 'Spanish') return 'es-ES';
    if (lang === 'French') return 'fr-FR';
    if (lang === 'Russian') return 'ru-RU';
    return 'en-US';
  }

  let SPEECH_SAFETY_TIMER = null;

  function stopNestedSpeaking(moduleId) {
    if (SPEECH_SAFETY_TIMER) { clearTimeout(SPEECH_SAFETY_TIMER); SPEECH_SAFETY_TIMER = null; }
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.gemini-nested-card.is-talking').forEach((card) => {
        card.classList.remove('is-talking');
        const live = card.querySelector('[data-gemini-live]');
        if (live) live.textContent = card.dataset.idleText || 'מוכן לשיחה';
      });
      document.querySelectorAll('.gemini-nested-card .lama-avatar').forEach((el) => {
        if (global.LamdaAvatar?.stopLipSync) global.LamdaAvatar.stopLipSync(el);
        else el.classList.remove('is-speaking', 'is-lip-sync');
      });
    }
    if (moduleId) {
      const s = getSession(moduleId);
      s._speakingText = null;
    } else {
      SESSIONS.forEach((s) => { s._speakingText = null; });
    }
  }

  function startNestedSpeaking(moduleId, text) {
    stopNestedSpeaking();
    const session = getSession(moduleId);
    session._speakingText = text;
    if (typeof document === 'undefined') return;
    const card = document.querySelector(`[data-gemini-module="${CSS.escape(moduleId)}"]`);
    if (!card) return;
    card.classList.add('is-talking');
    const live = card.querySelector('[data-gemini-live]');
    if (live) live.textContent = card.dataset.talkingText || 'מדבר עכשיו…';
    const face = card.querySelector('[data-gemini-face-avatar] .lama-avatar') || card.querySelector('.lama-avatar');
    if (face) {
      if (global.LamdaAvatar?.startLipSync) global.LamdaAvatar.startLipSync(face, text);
      else face.classList.add('is-speaking');
    }
    const safetyMs = Math.max(6000, String(text || '').length * 190);
    SPEECH_SAFETY_TIMER = setTimeout(() => { stopNestedSpeaking(moduleId); }, safetyMs);
  }

  function stopGeminiSpeech(moduleId) {
    try {
      if (typeof global.stopSpeaking === 'function') global.stopSpeaking();
      else if (global.speechSynthesis) global.speechSynthesis.cancel();
    } catch {}
    stopNestedSpeaking(moduleId);
  }

  function speakGeminiText(text, lang, moduleId) {
    if (!moduleId) moduleId = 'chat-direct-gemini';
    const clean = extractSpeakableLine(text);
    if (!clean) return;
    const locale = speechLocaleFor(lang);
    startNestedSpeaking(moduleId, clean);
    const finish = () => {
      const s = getSession(moduleId);
      if (s._speakingText === clean) stopNestedSpeaking(moduleId);
    };
    try {
      if (typeof global.speak === 'function') {
        global.speak(clean, undefined, { locale, onDone: finish });
        return;
      }
    } catch {}
    try {
      if (typeof global.speechSynthesis !== 'undefined') {
        global.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = locale;
        u.onend = finish;
        u.onerror = finish;
        global.speechSynthesis.speak(u);
      }
    } catch { finish(); }
  }

  let ACTIVE_REC = null;
  let ACTIVE_REC_ID = null;
  let SILENCE_TIMER = null;
  let GRACE_SEND_TIMER = null;
  const SILENCE_SEND_MS = 2800; // Wait 2.8s of silence after speech so slow speakers can pause & think
  const GRACE_AFTER_END_MS = 2200; // Extra grace window if browser stops mic early (e.g. iOS Safari)

  function clearMicTimers() {
    if (SILENCE_TIMER) { clearTimeout(SILENCE_TIMER); SILENCE_TIMER = null; }
    if (GRACE_SEND_TIMER) { clearTimeout(GRACE_SEND_TIMER); GRACE_SEND_TIMER = null; }
  }

  function stopMic(moduleId, sendImmediately = false) {
    clearMicTimers();
    const prevId = ACTIVE_REC_ID || moduleId;
    const recToStop = ACTIVE_REC;
    ACTIVE_REC = null;
    ACTIVE_REC_ID = null;
    if (recToStop) {
      recToStop._manualStop = sendImmediately;
      try { recToStop.stop(); } catch {}
    }
    if (prevId) {
      const s = getSession(prevId);
      s.recording = false;
      if (!sendImmediately) refreshWidget(prevId);
    }
  }

  function toggleMic(moduleId) {
    const session = getSession(moduleId);
    if (session.recording || ACTIVE_REC_ID === moduleId) {
      // User tapped stop manually -> stop & send right away if there is text
      stopMic(moduleId, true);
      return;
    }
    clearMicTimers();
    if (ACTIVE_REC) stopMic(ACTIVE_REC_ID, false);

    const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      if (typeof global.toast === 'function') global.toast('הדפדפן לא תומך בהקלטת מיקרופון — אפשר להקליד רגיל.');
      return;
    }

    const existingInp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
    const prefixText = existingInp ? existingInp.value.trim() : '';

    const lang = session.ctx?.learningLanguage || 'English';
    const rec = new SR();
    rec.lang = speechLocaleFor(lang);
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 1;
    rec._manualStop = false;
    rec._silenceTriggered = false;

    ACTIVE_REC = rec;
    ACTIVE_REC_ID = moduleId;
    session.recording = true;
    refreshWidget(moduleId);

    const freshInp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
    if (freshInp && prefixText) freshInp.value = prefixText;

    let finalTranscript = '';
    const resetSilenceTimer = () => {
      if (SILENCE_TIMER) clearTimeout(SILENCE_TIMER);
      SILENCE_TIMER = setTimeout(() => {
        if (ACTIVE_REC !== rec) return;
        rec._silenceTriggered = true;
        try { rec.stop(); } catch {}
      }, SILENCE_SEND_MS);
    };

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) finalTranscript += t + ' ';
        else interim += t;
      }
      const combined = [prefixText, (finalTranscript + interim).trim()].filter(Boolean).join(' ').trim();
      const inp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
      if (inp) inp.value = combined;
      if (combined) resetSilenceTimer();
    };
    rec.onerror = (event) => {
      const code = event?.error || '';
      if (code === 'not-allowed' && typeof global.toast === 'function') {
        global.toast('יש לאשר גישה למיקרופון בדפדפן כדי להקליט הודעה.');
      }
      if (code !== 'no-speech') stopMic(moduleId, false);
    };
    rec.onend = () => {
      if (SILENCE_TIMER) { clearTimeout(SILENCE_TIMER); SILENCE_TIMER = null; }
      const inp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
      const captured = [prefixText, finalTranscript.trim()].filter(Boolean).join(' ').trim();
      const textToSend = captured || (inp ? inp.value.trim() : '');
      if (ACTIVE_REC === rec) {
        ACTIVE_REC = null;
        ACTIVE_REC_ID = null;
      }
      session.recording = false;

      if (!textToSend || session.busy) {
        refreshWidget(moduleId);
        return;
      }

      const dispatchNow = () => {
        const curInp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
        const finalVal = (curInp ? curInp.value.trim() : '') || textToSend;
        if (curInp) curInp.value = '';
        if (finalVal && !session.busy) sendMessage(moduleId, finalVal);
      };

      if (rec._manualStop || rec._silenceTriggered) {
        dispatchNow();
      } else {
        // Browser stopped recognition early (common on mobile/Safari):
        // Keep text in input for a 2.2s grace window so the learner can tap 🎤 to keep adding words
        refreshWidget(moduleId);
        const keepInp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
        if (keepInp) keepInp.value = textToSend;
        GRACE_SEND_TIMER = setTimeout(() => {
          GRACE_SEND_TIMER = null;
          if (!session.recording && !session.busy) dispatchNow();
        }, GRACE_AFTER_END_MS);
      }
    };

    try {
      rec.start();
    } catch {
      stopMic(moduleId, false);
    }
  }

  function renderNestedWidget(ctx) {
    if (!ctx || !ctx.moduleId) return '';
    const session = getSession(ctx.moduleId);
    session.ctx = ctx;
    const lang = ctx.learningLanguage || 'English';
    const isAr = lang === 'Palestinian Arabic';
    const isEs = (ctx.uiLanguage || '') === 'es';
    const prompts = quickPromptsForContext(ctx);
    const recActive = !!session.recording;
    const autoSpeak = !!session.autoSpeak;
    const latestBot = [...session.messages].reverse().find((m) => m.role === 'assistant');
    const lastReadyBot = [...session.messages].reverse().find((m) => m.role === 'assistant' && !m.streaming && m.text);
    const captionText = latestBot ? latestBot.text : '';
    const idleStatus = isEs ? 'Listo para charlar' : 'מוכן לשיחה';
    const talkingStatus = isEs ? 'Hablando ahora…' : 'מדבר עכשיו…';

    return `<section class="gemini-nested-card ${session.open ? 'is-open' : ''}${session._speakingText ? ' is-talking' : ''}" data-gemini-module="${esc(ctx.moduleId)}" data-idle-text="${esc(idleStatus)}" data-talking-text="${esc(talkingStatus)}" aria-label="${isEs ? 'Charla libre con Gemini' : 'שיחה חופשית עם ג׳מיני'}">
      <div class="gemini-nested-head">
        <button type="button" class="gemini-nested-toggle" data-gemini-act="toggle" data-gemini-id="${esc(ctx.moduleId)}" aria-expanded="${session.open}">
          <span class="gemini-nested-avatar">${global.LamdaAvatar ? global.LamdaAvatar.teacherHTML(null, { size: 36 }) : '<span class="gemini-spark" aria-hidden="true">✦</span>'}</span>
          <span class="gemini-nested-title">
            <b>${isEs ? 'Charla libre con Gemini (Gemini Live Chat)' : 'שיחה חופשית עם ג׳מיני (Gemini Live Chat)'}</b>
            <small>${esc(ctx.subtitle || (isEs ? `Conversación adaptada a tu nivel y al tema: ${ctx.title || 'el módulo actual'}` : `שיחה מותאמת לרמה ולנושא: ${ctx.title || 'המודול הנוכחי'}`))}</small>
          </span>
          <span class="tag lime">${isEs ? '✦ Personalizado' : '✦ מותאם אישית'}</span>
          <span class="gemini-chev" aria-hidden="true">${session.open ? '▲' : '▼'}</span>
        </button>
      </div>
      ${session.open ? `<div class="gemini-nested-body">
        <div class="gemini-face-stage">
          <div class="gemini-face-avatar" data-gemini-face-avatar="${esc(ctx.moduleId)}">
            <span class="gemini-face-halo" aria-hidden="true"></span>
            ${global.LamdaAvatar ? global.LamdaAvatar.teacherHTML(null, { size: 132, circle: true, cls: 'gemini-face-svg', label: isEs ? 'Profesor Gemini' : 'המורה ג׳מיני' }) : '<span class="gemini-spark" aria-hidden="true">✦</span>'}
            <span class="gemini-face-ring" aria-hidden="true"></span>
          </div>
          <div class="gemini-face-status">
            <span class="gemini-face-live-dot" aria-hidden="true"></span>
            <span data-gemini-live="${esc(ctx.moduleId)}">${esc(idleStatus)}</span>
            <span class="gemini-face-tag">✦ ${isEs ? 'Gemini en vivo' : 'ג׳מיני מדבר'}</span>
          </div>
          <div class="gemini-face-caption" data-gemini-caption="${esc(ctx.moduleId)}" aria-live="polite">${captionText ? esc(captionText).replace(/\n/g, '<br>') : `<span class="muted">${isEs ? 'Escribe o pulsa una sugerencia para empezar a hablar con mi cara.' : 'כתוב הודעה או בחר הצעה — ואני אדבר איתך פנים מול פנים.'}</span>`}</div>
          <div class="gemini-face-actions" role="group" aria-label="${isEs ? 'Controles de la conversación' : 'פעולות השיחה'}">
            <button type="button" class="btn sm primary" data-gemini-act="speak-latest" data-gemini-id="${esc(ctx.moduleId)}" ${lastReadyBot ? '' : 'disabled'}>🔊 ${isEs ? 'Escuchar respuesta' : 'השמע את התשובה'}</button>
            <button type="button" class="btn sm ghost" data-gemini-act="stop-speak" data-gemini-id="${esc(ctx.moduleId)}">⏹ ${isEs ? 'Detener' : 'עצור'}</button>
            <button type="button" class="btn sm ${recActive ? 'danger' : 'ghost'}" data-gemini-act="mic" data-gemini-id="${esc(ctx.moduleId)}" ${session.busy ? 'disabled' : ''}>${recActive ? (isEs ? '⏹ Grabando…' : '⏹ מקליט…') : (isEs ? '🎤 Hablar' : '🎤 דבר אליי')}</button>
            <button type="button" class="btn sm ${autoSpeak ? 'primary' : 'ghost'}" data-gemini-act="autospeak" data-gemini-id="${esc(ctx.moduleId)}" aria-pressed="${autoSpeak}" title="${isEs ? 'Lectura automática de las respuestas de Gemini' : 'הקראה אוטומטית של תשובות ג׳מיני'}">${autoSpeak ? (isEs ? '🔊 Voz activa' : '🔊 קול פעיל') : (isEs ? '🔇 Voz apagada' : '🔇 קול כבוי')}</button>
            ${session.messages.length ? `<button type="button" class="btn sm ghost" data-gemini-act="clear" data-gemini-id="${esc(ctx.moduleId)}">${isEs ? '🗑️ Nueva conversación' : '🗑️ שיחה חדשה'}</button>` : ''}
          </div>
        </div>
        <div class="gemini-nested-bar">
          <span class="tiny muted">${isEs ? `✦ Conversación libre en ${esc(lang)} · adaptada a tu nivel ${esc(ctx.level || 'A1')} · puedes escribir o grabar` : isAr ? '🗣️ מדוברת פלסטינית עירונית · מותאם לרמתך · אפשר לכתוב או להקליט במיקרופון' : `✦ שיחה חופשית בסטרימינג ב-${esc(lang)} · מותאם לרמה ${esc(ctx.level || 'A1')} · אפשר לכתוב או להקליט`}</span>
        </div>

        <div class="gemini-nested-msgs" data-gemini-msgs="${esc(ctx.moduleId)}" aria-live="polite">
          ${session.messages.length === 0 ? `<div class="gemini-empty">
            <div class="small"><b>${isEs ? '✦ ¡Hola! Soy Gemini, listo para una conversación libre contigo sobre este módulo.' : '✦ היי! אני ג׳מיני, מוכן לשיחה חופשית איתך על המודול הזה.'}</b></div>
            <div class="tiny muted" style="margin-top:3px">${isEs ? 'Escribe un mensaje o pulsa 🎤 para hablar al micrófono — y podrás escuchar cada respuesta 🔊.' : 'כתוב הודעה או לחץ על 🎤 כדי לדבר למיקרופון — ותוכל לשמוע כל תשובה ברמקול 🔊.'}</div>
            <div class="gemini-chips">
              ${prompts.map((p) => `<button type="button" class="chip" data-gemini-act="quick" data-gemini-id="${esc(ctx.moduleId)}" data-prompt="${esc(p)}">${esc(p)}</button>`).join('')}
            </div>
          </div>` : session.messages.map((m, idx) => {
            const speakLine = (m.role === 'assistant' && !m.streaming) ? extractSpeakableLine(m.text) : '';
            return `<div class="gemini-msg ${m.role === 'user' ? 'me' : 'bot'}" data-gemini-msg-idx="${idx}">
              <div class="gemini-msg-txt">${esc(m.text).replace(/\n/g, '<br>')}${m.streaming ? '<span class="gemini-cursor" aria-hidden="true">▍</span>' : ''}</div>
              ${m.role === 'assistant' && !m.streaming ? `<div class="gemini-msg-foot">
                <span class="tiny muted">✦ ${esc(m.provider || 'Gemini')}</span>
                ${speakLine ? `<button type="button" class="btn xs ghost" data-gemini-act="speak" data-gemini-id="${esc(ctx.moduleId)}" data-msg-idx="${idx}" aria-label="השמע תשובה ברמקול">🔊 השמע</button>` : ''}
              </div>` : ''}
            </div>`;
          }).join('')}
        </div>

        <form class="gemini-nested-form" data-gemini-form="${esc(ctx.moduleId)}">
          <button type="button" class="btn sm ${recActive ? 'danger' : 'ghost'}" data-gemini-act="mic" data-gemini-id="${esc(ctx.moduleId)}" ${session.busy ? 'disabled' : ''} aria-label="${recActive ? 'עצור הקלטה' : 'הקלטת הודעה במיקרופון'}" title="${recActive ? 'עצור הקלטה ושלח' : 'הקלטת הודעה במיקרופון'}">${recActive ? '⏹ מקליט…' : '🎤'}</button>
          <input type="text" class="txt" data-gemini-input="${esc(ctx.moduleId)}" placeholder="${recActive ? (isEs ? 'Escuchando… habla ahora al micrófono' : 'מקשיב… דבר/י עכשיו למיקרופון') : isEs ? 'Escribe o graba un mensaje para tu charla libre con Gemini…' : isAr ? 'כתוב או הקלט בערבית, תעתיק או עברית…' : 'כתוב או הקלט הודעה לשיחה חופשית עם ג׳מיני…'}" autocomplete="off" ${session.busy ? 'disabled' : ''} aria-label="${isEs ? 'Mensaje para Gemini' : 'הודעה לג׳מיני'}">
          <button type="submit" class="btn sm primary" ${session.busy ? 'disabled' : ''}>${isEs ? 'Enviar ✦' : 'שלח ✦'}</button>
        </form>
      </div>` : ''}
    </section>`;
  }

  function refreshWidget(moduleId) {
    const el = document.querySelector(`[data-gemini-module="${CSS.escape(moduleId)}"]`);
    const session = getSession(moduleId);
    if (!el || !session.ctx) return;
    const wasTalking = el.classList.contains('is-talking');
    const talkingText = session._speakingText;
    el.outerHTML = renderNestedWidget(session.ctx);
    if (wasTalking && talkingText) startNestedSpeaking(moduleId, talkingText);
    const box = document.querySelector(`[data-gemini-msgs="${CSS.escape(moduleId)}"]`);
    if (box) box.scrollTop = box.scrollHeight;
  }

  function updateStreamingBubble(moduleId, msgIdx, text) {
    const container = document.querySelector(`[data-gemini-msgs="${CSS.escape(moduleId)}"]`);
    if (!container) return;
    const bubble = container.querySelector(`[data-gemini-msg-idx="${msgIdx}"] .gemini-msg-txt`);
    if (bubble) {
      bubble.innerHTML = `${esc(text).replace(/\n/g, '<br>')}<span class="gemini-cursor" aria-hidden="true">▍</span>`;
      container.scrollTop = container.scrollHeight;
    }
    const cap = document.querySelector(`[data-gemini-caption="${CSS.escape(moduleId)}"]`);
    if (cap) cap.innerHTML = text ? esc(text).replace(/\n/g, '<br>') : '<span class="gemini-cursor" aria-hidden="true">▍</span>';
  }

  async function progressiveLocalStream(text, onChunk) {
    const words = String(text || '').match(/\S+\s*/g) || [String(text || '')];
    let acc = '';
    for (let i = 0; i < words.length; i++) {
      acc += words[i];
      onChunk(words[i], acc);
      await new Promise((r) => setTimeout(r, 24));
    }
  }

  async function sendMessage(moduleId, text) {
    const session = getSession(moduleId);
    const clean = String(text || '').trim();
    if (!clean || session.busy || !session.ctx) return;

    try { if (typeof global.stopSpeaking === 'function') global.stopSpeaking(); } catch {}
    stopNestedSpeaking(moduleId);

    session.open = true;
    session.messages.push({ role: 'user', text: clean });
    const botMsg = { role: 'assistant', text: '', provider: 'Gemini', streaming: true };
    session.messages.push(botMsg);
    const botIdx = session.messages.length - 1;
    session.busy = true;
    refreshWidget(moduleId);

    const historyForServer = session.messages
      .slice(0, -1)
      .slice(-16)
      .map((m) => ({ role: m.role, content: m.text }));
    const serverContext = buildServerContext(session.ctx);

    try {
      if (global.apiSync?.geminiStream && global.apiSync?.user?.()) {
        const res = await global.apiSync.geminiStream(historyForServer, serverContext, (_delta, full) => {
          botMsg.text = full;
          updateStreamingBubble(moduleId, botIdx, full);
        });
        botMsg.text = res.text || botMsg.text;
        botMsg.provider = res.provider || 'Gemini';
      } else {
        const fb = localFallbackText(clean, session.ctx);
        botMsg.provider = fb.provider;
        await progressiveLocalStream(fb.text, (_d, full) => {
          botMsg.text = full;
          updateStreamingBubble(moduleId, botIdx, full);
        });
      }
    } catch (err) {
      console.warn('[LamdaGemini] Stream fallback:', err?.message);
      const fb = localFallbackText(clean, session.ctx);
      botMsg.provider = fb.provider;
      await progressiveLocalStream(fb.text, (_d, full) => {
        botMsg.text = full;
        updateStreamingBubble(moduleId, botIdx, full);
      });
    } finally {
      botMsg.streaming = false;
      session.busy = false;
      refreshWidget(moduleId);
      if (session.autoSpeak && botMsg.text) {
        speakGeminiText(botMsg.text, session.ctx?.learningLanguage || 'English', moduleId);
      }
      const inp = document.querySelector(`[data-gemini-input="${CSS.escape(moduleId)}"]`);
      if (inp) inp.focus();
    }
  }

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
        if (!session.open && session._speakingText) stopGeminiSpeech(id);
        refreshWidget(id);
        if (session.open) {
          setTimeout(() => {
            const inp = document.querySelector(`[data-gemini-input="${CSS.escape(id)}"]`);
            if (inp) inp.focus();
          }, 40);
        }
      } else if (act === 'clear') {
        stopGeminiSpeech(id);
        session.messages = [];
        refreshWidget(id);
      } else if (act === 'quick') {
        sendMessage(id, btn.dataset.prompt || '');
      } else if (act === 'mic') {
        toggleMic(id);
      } else if (act === 'autospeak') {
        session.autoSpeak = !session.autoSpeak;
        if (!session.autoSpeak && session._speakingText) stopGeminiSpeech(id);
        refreshWidget(id);
      } else if (act === 'speak') {
        const idx = Number(btn.dataset.msgIdx);
        const msg = Number.isFinite(idx) ? session.messages[idx] : null;
        if (msg?.text) speakGeminiText(msg.text, session.ctx?.learningLanguage || 'English', id);
      } else if (act === 'speak-latest') {
        const last = [...session.messages].reverse().find((m) => m.role === 'assistant' && !m.streaming && m.text);
        if (last?.text) speakGeminiText(last.text, session.ctx?.learningLanguage || 'English', id);
      } else if (act === 'stop-speak') {
        stopGeminiSpeech(id);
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
    renderNestedWidget,
    sendMessage,
  };
})(typeof window !== 'undefined' ? window : globalThis);
