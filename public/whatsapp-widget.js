/* =====================================================================
   Lamdaa — Floating In-Page WhatsApp Chat Widget to Aviv
   100% local in-app chat drawer (NEVER redirects to external wa.me).
   Sends messages directly to Aviv's WhatsApp via POST /api/contact/whatsapp-message
   (Green API / Webhook / local WhatsApp bot bridge + Admin inbox backup).
   ===================================================================== */
(function () {
  const HISTORY_KEY = 'lamda_aviv_wa_chat_v1';
  const SENDER_KEY = 'lamda_aviv_wa_sender_v1';
  const MAX_HISTORY = 30;

  const WA_SVG = '<svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.76 12.76 0 0 0 6.13 1.56c7.06 0 12.8-5.74 12.8-12.8S23.07 3.2 16.01 3.2zm0 23.42c-1.91 0-3.79-.51-5.43-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.6 10.6 0 0 1-1.63-5.64c0-5.87 4.78-10.64 10.65-10.64 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.12 7.52c0 5.87-4.78 10.62-10.64 10.62zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg>';

  let isOpen = false;
  let sending = false;
  const activePollers = new Map();

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isSpanishUi() {
    try {
      const user = window.apiSync?.user?.();
      if (user?.uiLanguage === 'es') return true;
      return document.documentElement.lang === 'es';
    } catch {
      return false;
    }
  }

  function currentStudent() {
    try {
      return window.apiSync?.user?.() || null;
    } catch {
      return null;
    }
  }

  function copy() {
    if (isSpanishUi()) {
      return {
        fabLabel: 'WhatsApp a Aviv',
        fabAria: 'Abrir chat de WhatsApp con Aviv dentro de la app',
        title: 'Aviv · Lamdaa',
        subtitle: 'Envío directo a WhatsApp sin salir de la app',
        welcome: '¡Hola! 👋 Soy Aviv. Escríbeme aquí cualquier duda sobre la app, tus ejercicios o clases — tu mensaje me llega directo a WhatsApp sin tener que salir de la app.',
        namePlaceholder: 'Tu nombre',
        phonePlaceholder: 'Teléfono para responderte (opcional)',
        msgPlaceholder: 'Escribe un mensaje para Aviv…',
        sendAria: 'Enviar mensaje a WhatsApp de Aviv',
        closeAria: 'Cerrar chat',
        sendingAs: 'Enviando como:',
        addPhone: '+ teléfono',
        chips: ['Pregunta sobre un ejercicio', 'Coordinar una clase', 'Ayuda técnica', 'Consulta de padres'],
        sending: 'Enviando…',
        queued: '✓ Enviado a Aviv',
        delivered: '✓✓ Entregado al WhatsApp de Aviv',
        failed: 'Error al enviar — inténtalo de nuevo',
        autoReplyDelivered: '¡Gracias! 🙌 Tu mensaje llegó directamente al WhatsApp de Aviv. Te responderé muy pronto.',
        autoReplyQueued: '¡Gracias! 🙌 Recibí tu mensaje y ya va camino al WhatsApp de Aviv. Te responderé muy pronto.',
      };
    }
    return {
      fabLabel: 'וואטסאפ לאביב',
      fabAria: 'פתיחת צ׳אט וואטסאפ ישיר עם אביב בתוך האפליקציה',
      title: 'אביב · Lamdaa',
      subtitle: 'שליחה ישירה לוואטסאפ של אביב בלי לצאת מהאפליקציה',
      welcome: 'היי! 👋 אני אביב. אפשר לכתוב לי כאן ישירות כל שאלה על האפליקציה, תרגילים, שיעורים או בקשה מיוחדת — ההודעה מגיעה אליי ישר לוואטסאפ, בלי צורך לצאת החוצה!',
      namePlaceholder: 'השם שלך',
      phonePlaceholder: 'טלפון לחזרה (אופציונלי)',
      msgPlaceholder: 'כתבו הודעה לאביב…',
      sendAria: 'שליחת הודעה לוואטסאפ של אביב',
      closeAria: 'סגירת הצ׳אט',
      sendingAs: 'שולח/ת בתור:',
      addPhone: '+ טלפון לחזרה',
      chips: ['שאלה על תרגיל', 'תיאום שיעור', 'עזרה טכנית', 'שאלה מהורה'],
      sending: 'שולח…',
      queued: '✓ נשלח לאביב',
      delivered: '✓✓ נמסר לוואטסאפ של אביב',
      failed: 'השליחה נכשלה — נסו שוב',
      autoReplyDelivered: 'תודה! 🙌 ההודעה שלך נמסרה ישירות לוואטסאפ של אביב. אחזור אליך בהקדם!',
      autoReplyQueued: 'תודה! 🙌 ההודעה שלך התקבלה ונשלחת ישירות לוואטסאפ של אביב. אחזור אליך בהקדם!',
    };
  }

  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.slice(-MAX_HISTORY) : [];
    } catch {
      return [];
    }
  }

  function saveHistory(items) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(-MAX_HISTORY)));
    } catch {}
  }

  function loadSenderMeta() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SENDER_KEY) || '{}');
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveSenderMeta(meta) {
    try {
      localStorage.setItem(SENDER_KEY, JSON.stringify(meta));
    } catch {}
  }

  function formatTime(iso) {
    try {
      const d = iso ? new Date(iso) : new Date();
      return d.toLocaleTimeString(isSpanishUi() ? 'es-ES' : 'he-IL', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  function shouldHideWidget() {
    const hash = String(window.location.hash || '');
    return hash.startsWith('#/admin');
  }

  function ensureRoot() {
    let root = document.getElementById('aviv-wa-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'aviv-wa-root';
      root.className = 'aviv-wa-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function renderMessages() {
    const listEl = document.getElementById('aviv-wa-messages');
    if (!listEl) return;
    const t = copy();
    const items = loadHistory();
    const parts = [
      `<div class="aviv-wa-msg bot">
        <div class="aviv-wa-bubble">${esc(t.welcome)}</div>
        <div class="aviv-wa-meta">אביב</div>
      </div>`,
    ];
    for (const item of items) {
      const isMe = item.role === 'me';
      let tickHtml = '';
      if (isMe) {
        if (item.status === 'delivered') {
          tickHtml = `<span class="aviv-wa-tick delivered" title="${esc(t.delivered)}">✓✓</span>`;
        } else if (item.status === 'sending') {
          tickHtml = `<span class="aviv-wa-tick">⏳</span>`;
        } else if (item.status === 'failed') {
          tickHtml = `<span class="aviv-wa-tick failed">!</span>`;
        } else {
          tickHtml = `<span class="aviv-wa-tick" title="${esc(t.queued)}">✓</span>`;
        }
      }
      parts.push(`<div class="aviv-wa-msg ${isMe ? 'me' : 'bot'}" data-msg-id="${esc(item.id || '')}">
        <div class="aviv-wa-bubble">${esc(item.text || '')}</div>
        <div class="aviv-wa-meta">${esc(formatTime(item.ts))} ${tickHtml}${isMe && item.status === 'delivered' ? ` <span class="aviv-wa-status-lbl">${esc(t.delivered)}</span>` : isMe && item.status === 'queued' ? ` <span class="aviv-wa-status-lbl">${esc(t.queued)}</span>` : ''}</div>
      </div>`);
    }
    listEl.innerHTML = parts.join('');
    listEl.scrollTop = listEl.scrollHeight;
  }

  function pollDeliveryStatus(serverId) {
    if (!serverId || activePollers.has(serverId)) return;
    let attempts = 0;
    const timer = setInterval(async () => {
      attempts += 1;
      if (attempts > 12) {
        clearInterval(timer);
        activePollers.delete(serverId);
        return;
      }
      try {
        const res = await fetch(`/api/contact/whatsapp-message/${encodeURIComponent(serverId)}`, {
          cache: 'no-store',
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data?.status === 'delivered') {
          clearInterval(timer);
          activePollers.delete(serverId);
          const history = loadHistory();
          const target = history.find((m) => m.serverId === serverId);
          if (target) {
            target.status = 'delivered';
            saveHistory(history);
            renderMessages();
          }
        }
      } catch {}
    }, 3000);
    activePollers.set(serverId, timer);
  }

  async function sendMessage(textOverride) {
    if (sending) return;
    const inputEl = document.getElementById('aviv-wa-input');
    const nameEl = document.getElementById('aviv-wa-name');
    const phoneEl = document.getElementById('aviv-wa-phone');
    const errEl = document.getElementById('aviv-wa-err');
    const sendBtn = document.getElementById('aviv-wa-send');
    const t = copy();

    const message = String(textOverride !== undefined ? textOverride : (inputEl?.value || '')).trim();
    if (!message) {
      inputEl?.focus();
      return;
    }

    const user = currentStudent();
    const savedMeta = loadSenderMeta();
    const senderName = String(nameEl?.value || user?.username || savedMeta.name || '').trim();
    const senderPhone = String(phoneEl?.value || savedMeta.phone || '').trim();
    saveSenderMeta({ name: senderName, phone: senderPhone });

    if (errEl) {
      errEl.textContent = '';
      errEl.hidden = true;
    }

    const localId = `loc-${Date.now()}`;
    const history = loadHistory();
    history.push({
      id: localId,
      role: 'me',
      text: message,
      status: 'sending',
      ts: new Date().toISOString(),
    });
    saveHistory(history);
    if (inputEl && textOverride === undefined) inputEl.value = '';
    renderMessages();

    sending = true;
    if (sendBtn) sendBtn.disabled = true;

    try {
      const headers = { 'Content-Type': 'application/json' };
      const token = window.apiSync?.token?.();
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch('/api/contact/whatsapp-message', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: senderName,
          phone: senderPhone,
          message,
          page: String(window.location.hash || '#/home').slice(0, 120),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }

      const updated = loadHistory();
      const meMsg = updated.find((m) => m.id === localId);
      if (meMsg) {
        meMsg.status = data.status === 'delivered' ? 'delivered' : 'queued';
        meMsg.serverId = data.id;
      }
      updated.push({
        id: `ack-${Date.now()}`,
        role: 'bot',
        text: data.status === 'delivered' ? t.autoReplyDelivered : t.autoReplyQueued,
        ts: new Date().toISOString(),
      });
      saveHistory(updated);
      renderMessages();

      if (data.status !== 'delivered' && data.id) {
        pollDeliveryStatus(data.id);
      }
    } catch (err) {
      const updated = loadHistory();
      const meMsg = updated.find((m) => m.id === localId);
      if (meMsg) meMsg.status = 'failed';
      saveHistory(updated);
      renderMessages();
      if (errEl) {
        errEl.textContent = err?.message || t.failed;
        errEl.hidden = false;
      }
    } finally {
      sending = false;
      if (sendBtn) sendBtn.disabled = false;
      inputEl?.focus();
    }
  }

  function renderWidget() {
    const root = ensureRoot();
    if (shouldHideWidget()) {
      root.hidden = true;
      return;
    }
    root.hidden = false;
    const t = copy();
    const user = currentStudent();
    const savedMeta = loadSenderMeta();
    const dir = isSpanishUi() ? 'ltr' : 'rtl';
    root.setAttribute('dir', dir);

    root.innerHTML = `
      <div id="aviv-wa-panel" class="aviv-wa-panel ${isOpen ? 'open' : ''}" role="dialog" aria-modal="false" aria-label="${esc(t.title)}" ${isOpen ? '' : 'hidden'}>
        <header class="aviv-wa-header">
          <div class="aviv-wa-avatar" aria-hidden="true">א<span class="aviv-wa-online"></span></div>
          <div class="aviv-wa-head-info">
            <div class="aviv-wa-title">${esc(t.title)}</div>
            <div class="aviv-wa-sub">${esc(t.subtitle)}</div>
          </div>
          <button type="button" class="aviv-wa-close" id="aviv-wa-close" aria-label="${esc(t.closeAria)}">✕</button>
        </header>
        <div id="aviv-wa-messages" class="aviv-wa-messages" aria-live="polite"></div>
        <div class="aviv-wa-chips" role="group" aria-label="הודעות מהירות">
          ${t.chips.map((c) => `<button type="button" class="aviv-wa-chip" data-wa-chip="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
        <div class="aviv-wa-sender">
          ${user
            ? `<div class="aviv-wa-user-pill">👤 ${esc(t.sendingAs)} <b>${esc(user.username || user.displayName || '')}</b></div>
               <input id="aviv-wa-phone" class="aviv-wa-mini-input" type="tel" dir="ltr" value="${esc(savedMeta.phone || '')}" placeholder="${esc(t.phonePlaceholder)}" maxlength="32" aria-label="${esc(t.phonePlaceholder)}">`
            : `<input id="aviv-wa-name" class="aviv-wa-mini-input" type="text" value="${esc(savedMeta.name || '')}" placeholder="${esc(t.namePlaceholder)}" maxlength="60" aria-label="${esc(t.namePlaceholder)}">
               <input id="aviv-wa-phone" class="aviv-wa-mini-input" type="tel" dir="ltr" value="${esc(savedMeta.phone || '')}" placeholder="${esc(t.phonePlaceholder)}" maxlength="32" aria-label="${esc(t.phonePlaceholder)}">`}
        </div>
        <div id="aviv-wa-err" class="aviv-wa-err" role="alert" hidden></div>
        <form id="aviv-wa-form" class="aviv-wa-composer" novalidate>
          <textarea id="aviv-wa-input" class="aviv-wa-input" rows="1" maxlength="1500" placeholder="${esc(t.msgPlaceholder)}" aria-label="${esc(t.msgPlaceholder)}"></textarea>
          <button type="submit" id="aviv-wa-send" class="aviv-wa-send" aria-label="${esc(t.sendAria)}" title="${esc(t.sendAria)}">➤</button>
        </form>
      </div>
      <button type="button" id="aviv-wa-fab" class="aviv-wa-fab ${isOpen ? 'is-open' : ''}" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="aviv-wa-panel" aria-label="${esc(t.fabAria)}">
        <span class="aviv-wa-fab-icon">${WA_SVG}</span>
        <span class="aviv-wa-fab-label">${esc(t.fabLabel)}</span>
      </button>
    `;

    renderMessages();

    const fab = document.getElementById('aviv-wa-fab');
    const closeBtn = document.getElementById('aviv-wa-close');
    const form = document.getElementById('aviv-wa-form');
    const input = document.getElementById('aviv-wa-input');

    fab?.addEventListener('click', () => {
      isOpen = !isOpen;
      renderWidget();
      if (isOpen) {
        setTimeout(() => document.getElementById('aviv-wa-input')?.focus(), 40);
      }
    });

    closeBtn?.addEventListener('click', () => {
      isOpen = false;
      renderWidget();
    });

    root.querySelectorAll('[data-wa-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const text = chip.getAttribute('data-wa-chip') || '';
        if (input) {
          input.value = text;
          input.focus();
        }
      });
    });

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMessage();
    });
  }

  function init() {
    renderWidget();
    window.addEventListener('hashchange', () => {
      const root = document.getElementById('aviv-wa-root');
      if (root) root.hidden = shouldHideWidget();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        isOpen = false;
        renderWidget();
      }
    });
    if (window.apiSync?.on) {
      window.apiSync.on((evt) => {
        if (evt === 'session') renderWidget();
      });
    }
    window.AvivWhatsAppWidget = {
      open() {
        isOpen = true;
        renderWidget();
        setTimeout(() => document.getElementById('aviv-wa-input')?.focus(), 40);
      },
      close() {
        isOpen = false;
        renderWidget();
      },
      refresh: renderWidget,
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
