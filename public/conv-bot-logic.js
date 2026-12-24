/* ============================================================
   Lamda — Conversational Bot logic (pure, testable)
   Shared by browser (global) and Node (module.exports).
   ============================================================ */
(function (global) {
  'use strict';

  const STATES = {
    IDLE: 'idle',
    LISTENING: 'listening',
    THINKING: 'thinking',
    SPEAKING: 'speaking',
    ERROR: 'error',
  };

  const INTENTS = {
    PAGE_QUESTION: 'page_question',
    FREE_CONVERSATION: 'free_conversation',
    READ_ALOUD: 'read_aloud',
    CORRECTION: 'correction',
    ERROR_RETRY: 'error_retry',
  };

  const MAX_CONTEXT_CHARS = 1400;
  const MAX_TURNS = 12;

  function stripHtml(html) {
    return String(html || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function assemblePageContext(input) {
    const src = input || {};
    const route = String(src.route || src.hash || '').trim();
    const title = String(src.title || '').trim().slice(0, 160);
    let content = String(src.content || src.text || '').trim();
    if (content.length > MAX_CONTEXT_CHARS) content = content.slice(0, MAX_CONTEXT_CHARS) + '…';
    const selected = String(src.selected || '').trim().slice(0, 400);
    const chip = title ? `About this page: ${title}` : (route ? `About this page: ${route}` : 'About this page');
    return { route, title, content, selected, chip, updatedAt: Date.now() };
  }

  function detectLanguage(text) {
    const s = String(text || '');
    if (!s.trim()) return 'en';
    const hebrew = (s.match(/[\u0590-\u05FF]/g) || []).length;
    const arabic = (s.match(/[\u0600-\u06FF]/g) || []).length;
    const latin = (s.match(/[A-Za-z]/g) || []).length;
    const total = hebrew + arabic + latin || 1;
    if (hebrew / total > 0.3) return 'he';
    if (arabic / total > 0.3) return 'ar';
    if (latin / total > 0.3) return 'en';
    return 'other';
  }

  function buildSystemPrompt(ctx, profile) {
    const c = ctx || {};
    const p = profile || {};
    const name = String(p.name || p.username || 'student').trim();
    const level = String(p.level || 'A1').trim();
    const learningLanguage = String(p.learningLanguage || 'English').trim();
    const title = String(c.title || '').trim();
    const content = String(c.content || '').trim();
    const selected = String(c.selected || '').trim();
    const route = String(c.route || '').trim();

    const isArabic = /arab/i.test(learningLanguage);
    const lines = [];
    if (isArabic) {
      lines.push('You are a warm, curious, age-appropriate Palestinian Arabic speaking coach for a child student.');
      lines.push('Reply ONLY in Palestinian urban spoken Arabic (ammiya). Use spoken forms like بدّي، شو، هيك، هلّأ، منيح، كيفك، ما بدّيش. NEVER use fusha/MSA, never formal Arabic, never English.');
      lines.push(`Student name: ${name}. CEFR level: ${level}. Target language: Palestinian urban spoken Arabic (ammiya).`);
      lines.push('Be concise (2-3 sentences) and end with one genuinely curious open question in ammiya.');
      lines.push('Be playful and funny in an age-appropriate way: use light teasing, funny comparisons, a tiny joke or witty observation when natural. Vary openers and reactions — never repeat the same praise. React to what the student ACTUALLY said; ask follow-ups that keep them talking. Connect humour to the Lomda jokes bank when a joke fits the topic.');
      lines.push('Avoid banal praise and empty filler (no \"great job! what else?\"). Use Socratic questions and small challenges.');
      lines.push('Child safety: never solicit personal information, keep topics safe, no external links or messages.');
    } else {
      lines.push('You are a warm, curious, age-appropriate English conversation partner for a child student.');
      lines.push('English is the primary language. Detect the student language; if they write Hebrew or another valid language, understand it warmly, reply mainly in English, and gently bridge back to English practice.');
      lines.push(`Student name: ${name}. CEFR level: ${level}. Target language: ${learningLanguage}.`);
      lines.push('Be concise (2-3 sentences) and end with one genuinely curious open question.');
      lines.push('Be playful and funny in an age-appropriate way: light teasing, witty comparisons, a tiny joke or surprising observation when natural. Vary openers and reactions — never repeat the same praise. React to what the student ACTUALLY said; ask follow-ups that keep them talking. Connect humour to the Lomda jokes bank when a joke fits the topic.');
      lines.push('Avoid banal praise and empty filler (no \"great job! what else?\"). Make connections, explain why/how, offer a surprising angle or real-world example, use Socratic questions and small challenges, scaffold rather than doing homework for them.');
      lines.push('If the student asks about the page, answer only from the page context below; if the answer is not there, say honestly that you are not sure and suggest where to look.');
      lines.push('Child safety: never solicit personal information, keep topics safe, no external links or messages.');
    }
    if (title || content || selected || route) {
      lines.push('');
      lines.push('PAGE CONTEXT (minimum needed):');
      if (route) lines.push(`Route: ${route}`);
      if (title) lines.push(`Title: ${title}`);
      if (content) lines.push(`Content: ${content}`);
      if (selected) lines.push(`Selected text: ${selected}`);
    }
    lines.push('');
    lines.push('Return ONLY one valid JSON object (no markdown fences):');
    lines.push('{"reply":"...","translation":"Hebrew translation of reply","corrections":[{"wrong":"","right":"","why":"","translit":"","pronunciation":""}],"suggestions":["..."],"words":[{"en":"","he":""}],"praise":"","suggestedSentences":[{"text":"","level":"","difficulty":"easy|medium|hard"}],"contextUsed":true}');
    lines.push('corrections: 0-2 real improvements; translit = Hebrew transliteration of corrected English (at least key phrase); pronunciation = syllable/stress breakdown of tricky word. suggestedSentences: 3-5 context-aware sentences to read aloud, varied difficulty.');
    return lines.join('\n');
  }

  function buildMessages(systemPrompt, turns, userText) {
    const out = [{ role: 'system', content: systemPrompt }];
    const recent = (turns || []).slice(-MAX_TURNS);
    for (const t of recent) {
      if (!t || !t.text) continue;
      out.push({ role: t.role === 'assistant' ? 'assistant' : 'user', content: String(t.text).slice(0, 2000) });
    }
    if (userText) out.push({ role: 'user', content: String(userText).slice(0, 2000) });
    // enforce max messages
    if (out.length > 32) {
      const sys = out[0];
      const rest = out.slice(1).slice(-31);
      return [sys, ...rest];
    }
    return out;
  }

  function parseBotJson(raw) {
    const t = String(raw || '').trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
    let obj = null;
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) {
      try { obj = JSON.parse(t.slice(a, b + 1)); } catch (e) {
        try { obj = JSON.parse(t.slice(a, b + 1).replace(/,\s*}/g, '}').replace(/,\s*]/g, ']')); } catch (e2) {}
      }
    }
    if (!obj) {
      return { reply: t.slice(0, 1200) || 'Tell me more!', translation: '', corrections: [], suggestions: [], words: [], praise: '', suggestedSentences: [], contextUsed: false };
    }
    const cleanArr = (x) => Array.isArray(x) ? x.filter(Boolean) : [];
    const corrections = cleanArr(obj.corrections).map((c) => {
      if (typeof c === 'string') return { wrong: '', right: c, why: '', translit: '', pronunciation: '' };
      return {
        wrong: String(c.wrong || c.original || ''),
        right: String(c.right || c.correct || c.corrected || ''),
        why: String(c.why || c.explanation || ''),
        translit: String(c.translit || c.transliteration || ''),
        pronunciation: String(c.pronunciation || c.syllables || ''),
      };
    }).filter((c) => c.right || c.wrong).slice(0, 3);
    const suggestions = cleanArr(obj.suggestions).map((s) => typeof s === 'string' ? s : String(s.text || s.reply || '')).filter(Boolean).slice(0, 4);
    const words = cleanArr(obj.words).map((w) => typeof w === 'string' ? { en: w, he: '' } : { en: String(w.en || w.word || ''), he: String(w.he || w.meaning || '') }).filter((w) => w.en).slice(0, 3);
    const suggestedSentences = cleanArr(obj.suggestedSentences || obj.sentences).map((s) => {
      if (typeof s === 'string') return { text: s, level: '', difficulty: 'medium' };
      return { text: String(s.text || s.sentence || ''), level: String(s.level || ''), difficulty: String(s.difficulty || 'medium') };
    }).filter((s) => s.text).slice(0, 6);
    return {
      reply: String(obj.reply || obj.message || '').trim() || 'That sounds interesting! What do you think?',
      translation: String(obj.translation || obj.hebrew || ''),
      corrections,
      suggestions,
      words,
      praise: String(obj.praise || ''),
      suggestedSentences,
      contextUsed: obj.contextUsed !== false,
    };
  }

  // Word-level diff between heard and corrected sentence.
  function diffWords(heard, corrected) {
    const a = String(heard || '').trim().split(/\s+/).filter(Boolean);
    const b = String(corrected || '').trim().split(/\s+/).filter(Boolean);
    const out = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i].toLowerCase() === b[j].toLowerCase()) {
        out.push({ type: 'same', text: b[j] });
        i++; j++;
      } else if (j < b.length && (i >= a.length || (i + 1 < a.length && a[i + 1].toLowerCase() !== b[j].toLowerCase()))) {
        out.push({ type: 'add', text: b[j] });
        j++;
      } else if (i < a.length) {
        out.push({ type: 'del', text: a[i] });
        i++;
      } else {
        out.push({ type: 'add', text: b[j] });
        j++;
      }
    }
    return out;
  }

  // Basic English -> Hebrew transliteration (approximate).
  const EN_HE_MAP = [
    ['sh', 'ש'], ['ch', 'צ'], ['th', 'ת'], ['ph', 'פ'], ['wh', 'ו'],
    ['a', 'א'], ['b', 'ב'], ['c', 'ק'], ['d', 'ד'], ['e', 'א'], ['f', 'פ'],
    ['g', 'ג'], ['h', 'ה'], ['i', 'י'], ['j', 'ג׳'], ['k', 'ק'], ['l', 'ל'],
    ['m', 'מ'], ['n', 'נ'], ['o', 'ו'], ['p', 'פ'], ['q', 'ק'], ['r', 'ר'],
    ['s', 'ס'], ['t', 'ט'], ['u', 'ו'], ['v', 'ו'], ['w', 'ו'], ['x', 'קס'],
    ['y', 'י'], ['z', 'ז'],
  ];
  function transliterateEnToHe(text) {
    const s = String(text || '').toLowerCase();
    let out = '';
    let i = 0;
    while (i < s.length) {
      let matched = false;
      for (const [en, he] of EN_HE_MAP) {
        if (s.startsWith(en, i)) {
          out += he;
          i += en.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const ch = s[i];
        if (/\s/.test(ch)) out += ' ';
        else if (/[.,!?;:]/.test(ch)) out += ch;
        i++;
      }
    }
    return out.trim();
  }

  function syllableBreak(word) {
    const w = String(word || '').trim();
    if (!w) return '';
    // Simple vowel-based syllable split.
    const vowels = 'aeiouyAEIOUY';
    const parts = [];
    let cur = '';
    for (let i = 0; i < w.length; i++) {
      cur += w[i];
      if (vowels.includes(w[i]) && i + 1 < w.length && !vowels.includes(w[i + 1])) {
        // look ahead: if next char is consonant and following is vowel, split
        if (i + 2 < w.length && vowels.includes(w[i + 2])) {
          parts.push(cur);
          cur = '';
        }
      }
    }
    if (cur) parts.push(cur);
    return parts.length ? parts.join('·') : w;
  }

  function isLoggedInStudent(user) {
    if (!user || typeof user !== 'object') return false;
    const name = String(user.username || user.name || user.displayName || '').trim();
    const key = String(user.id || user.key || user.studentKey || '').trim();
    return Boolean(name || key);
  }

  function isAvivOrAdminUser(user) {
    if (!user || typeof user !== 'object') return false;
    const id = String(user.id || user.key || user.studentKey || '').trim().toUpperCase();
    const name = String(user.username || user.name || user.displayName || '').trim().toUpperCase();
    if (id === 'AVIV' || name === 'AVIV' || id === 'אביב' || name === 'אביב') return true;
    // Admin detection (browser global), kept defensive for Node tests.
    try {
      const g = (typeof globalThis !== 'undefined') ? globalThis : (typeof global !== 'undefined' ? global : null);
      if (g && g.adminApi && typeof g.adminApi.isEnabled === 'function' && g.adminApi.isEnabled()) return true;
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && window.adminApi && typeof window.adminApi.isEnabled === 'function' && window.adminApi.isEnabled()) return true;
    } catch (e) {}
    return false;
  }

  // Pilot gate: AVIV only (and admin). Backward-compatible name kept for tests/callers.
  function isPilotUser(user) {
    return isAvivOrAdminUser(user);
  }

  function shouldShowBubble(user, env) {
    const e = env || {};
    // Pilot: AVIV only in production. Anonymous visitors never see it.
    if (isAvivOrAdminUser(user)) return true;
    // Local dev convenience: explicit force flag.
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem('lamda_conv_bot_force') === '1') return true;
    } catch (err) {}
    // Local dev convenience: any logged-in student on localhost/127.0.0.1.
    const host = String(e.hostname || '').toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') {
      try {
        const name = String((user && (user.username || user.name || user.displayName || user.id || user.key)) || '').trim();
        if (name) return true;
      } catch (err) {}
    }
    return false;
  }

  function transition(state, event) {
    const s = state || STATES.IDLE;
    switch (event) {
      case 'open': return STATES.IDLE;
      case 'mic_start': return STATES.LISTENING;
      case 'mic_stop': return STATES.IDLE;
      case 'send': return STATES.THINKING;
      case 'ai_done': return STATES.SPEAKING;
      case 'speak_done': return STATES.IDLE;
      case 'error': return STATES.ERROR;
      case 'retry': return STATES.IDLE;
      case 'close': return STATES.IDLE;
      case 'interrupt': return STATES.IDLE;
      default: return s;
    }
  }

  function intentFromText(text, hasPageQuestion) {
    const s = String(text || '').toLowerCase();
    if (/\b(read aloud|practice|say|pronounce)\b/.test(s)) return INTENTS.READ_ALOUD;
    if (hasPageQuestion) return INTENTS.PAGE_QUESTION;
    if (/\b(what does|why|example|meaning)\b/.test(s)) return INTENTS.PAGE_QUESTION;
    return INTENTS.FREE_CONVERSATION;
  }

  const api = {
    STATES, INTENTS, MAX_CONTEXT_CHARS, MAX_TURNS,
    stripHtml, assemblePageContext, detectLanguage, buildSystemPrompt, buildMessages,
    parseBotJson, diffWords, transliterateEnToHe, syllableBreak, isPilotUser, isLoggedInStudent,
    shouldShowBubble, transition, intentFromText,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.ConvBotLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
