// server/site-chat-relay.js
// Two-way site-chat relay. Visitors leave messages on the site; Aviv replies from WhatsApp.
// The ASUS bridge polls for outbound messages and posts inbound replies.
// No external WhatsApp is opened automatically — only explicit click does that.

import { getAppSetting, setAppSetting } from './storage.js';

const KEY = 'site_chat_relay_v1';
const MAX_CONV = 200;
const MAX_MSG = 200;

function now() { return new Date().toISOString(); }
function uid(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }

async function load() {
  const s = await getAppSetting(KEY);
  if (s && typeof s === 'object' && Array.isArray(s.conversations)) return s;
  return { conversations: [] };
}
async function save(state) { await setAppSetting(KEY, state); return state; }

function trim(state) {
  if (state.conversations.length > MAX_CONV) state.conversations = state.conversations.slice(-MAX_CONV);
  for (const c of state.conversations) {
    if (Array.isArray(c.messages) && c.messages.length > MAX_MSG) c.messages = c.messages.slice(-MAX_MSG);
  }
  return state;
}

export async function getOrCreateConversation({ conversationId, visitorName, visitorContact, page }) {
  const state = await load();
  let conv = conversationId ? state.conversations.find((c) => c.id === conversationId) : null;
  if (!conv) {
    conv = {
      id: uid('sc'),
      createdAt: now(),
      updatedAt: now(),
      visitorName: String(visitorName || '').slice(0, 80),
      visitorContact: String(visitorContact || '').slice(0, 120),
      page: String(page || '').slice(0, 200),
      status: 'open', // open | closed
      relay: { channel: 'whatsapp', paired: false }, // bridge fills paired state
      messages: [],
    };
    state.conversations.push(conv);
    trim(state);
    await save(state);
  }
  return conv;
}

export async function appendMessage({ conversationId, from, text, meta }) {
  const state = await load();
  const conv = state.conversations.find((c) => c.id === conversationId);
  if (!conv) throw Object.assign(new Error('Conversation not found'), { status: 404 });
  const msg = {
    id: uid('m'),
    at: now(),
    from: from === 'aviv' ? 'aviv' : 'visitor', // visitor | aviv
    text: String(text || '').slice(0, 4000),
    meta: (meta && typeof meta === 'object') ? meta : {},
    deliveredToWhatsApp: false,
    deliveredToSite: from === 'aviv' ? false : true,
  };
  conv.messages.push(msg);
  conv.updatedAt = msg.at;
  trim(state);
  await save(state);
  return { conv, msg };
}

export async function listPendingForWhatsApp() {
  // Messages from visitor that were not yet forwarded to WhatsApp.
  const state = await load();
  const pending = [];
  for (const c of state.conversations) {
    for (const m of c.messages) {
      if (m.from === 'visitor' && !m.deliveredToWhatsApp) {
        pending.push({ conversationId: c.id, visitorName: c.visitorName, visitorContact: c.visitorContact, page: c.page, message: m });
      }
    }
  }
  return pending.slice(0, 50);
}

export async function markDeliveredToWhatsApp(messageIds) {
  const ids = new Set((messageIds || []).map(String));
  const state = await load();
  let n = 0;
  for (const c of state.conversations) {
    for (const m of c.messages) {
      if (ids.has(m.id) && !m.deliveredToWhatsApp) { m.deliveredToWhatsApp = true; n++; }
    }
  }
  if (n) await save(state);
  return { ok: true, updated: n };
}

export async function listMessagesForVisitor(conversationId, afterId) {
  const state = await load();
  const conv = state.conversations.find((c) => c.id === conversationId);
  if (!conv) return { conversation: null, messages: [] };
  let msgs = conv.messages || [];
  if (afterId) {
    const idx = msgs.findIndex((m) => m.id === afterId);
    msgs = idx >= 0 ? msgs.slice(idx + 1) : msgs;
  }
  // mark aviv messages as delivered to site when fetched
  let changed = false;
  for (const m of msgs) { if (m.from === 'aviv' && !m.deliveredToSite) { m.deliveredToSite = true; changed = true; } }
  if (changed) await save(state);
  return { conversation: { id: conv.id, status: conv.status, relay: conv.relay }, messages: msgs };
}

export async function listConversationsForAdmin() {
  const state = await load();
  return state.conversations.slice().reverse().map((c) => ({
    id: c.id, createdAt: c.createdAt, updatedAt: c.updatedAt, status: c.status,
    visitorName: c.visitorName, visitorContact: c.visitorContact, page: c.page,
    messageCount: (c.messages || []).length,
    lastMessage: (c.messages || []).slice(-1)[0] || null,
  }));
}
