import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

let cloudflareD1 = null;

export function setCloudflareD1(db) {
  cloudflareD1 = db;
  d1SchemaReady = null;
}

let d1SchemaReady = null;

async function d1Ready() {
  if (!cloudflareD1) return false;
  if (!d1SchemaReady) {
    d1SchemaReady = cloudflareD1
      .prepare('CREATE TABLE IF NOT EXISTS gefen_storage (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated TEXT, updated_at TEXT NOT NULL)')
      .run()
      .then(() => true)
      .catch((e) => {
        console.warn('[storage] D1 schema init failed:', e.message);
        d1SchemaReady = null;
        return false;
      });
  }
  return d1SchemaReady;
}

async function d1Get(key) {
  if (!(await d1Ready())) return null;
  try {
    const row = await cloudflareD1.prepare('SELECT value FROM gefen_storage WHERE key = ?').bind(key).first();
    if (!row || typeof row.value !== 'string') return null;
    return JSON.parse(row.value);
  } catch (e) {
    console.warn('[storage] D1 get failed:', e.message);
    return null;
  }
}

async function d1Set(key, value) {
  if (!(await d1Ready())) return false;
  try {
    await cloudflareD1
      .prepare(
        `INSERT INTO gefen_storage (key, value, updated, updated_at) VALUES (?, ?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated = excluded.updated, updated_at = excluded.updated_at`,
      )
      .bind(key, JSON.stringify(value), recordUpdated(value), new Date().toISOString())
      .run();
    return true;
  } catch (e) {
    console.warn('[storage] D1 set failed:', e.message);
    return false;
  }
}

async function d1CompareAndSet(key, record, expectedUpdated) {
  if (!(await d1Ready())) return false;
  try {
    const result = await cloudflareD1
      .prepare(
        `INSERT INTO gefen_storage (key, value, updated, updated_at) VALUES (?, ?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated = excluded.updated, updated_at = excluded.updated_at
         WHERE gefen_storage.updated IS ?`,
      )
      .bind(key, JSON.stringify(record), recordUpdated(record), new Date().toISOString(), expectedUpdated ?? null)
      .run();
    return Number(result?.meta?.changes ?? 0) > 0;
  } catch (e) {
    console.warn('[storage] D1 compareAndSet failed:', e.message);
    return false;
  }
}

function recordUpdated(value) {
  if (!value || typeof value !== 'object') return null;
  const updated = value.updated;
  return updated === undefined || updated === null ? null : String(updated);
}

function readLocalFile(file) {
  if (!fs.existsSync(file)) return {};
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`Local data file has an invalid shape: ${file}`);
  }
  return parsed;
}

function writeLocalFile(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
  fs.chmodSync(tmp, 0o600);
  fs.renameSync(tmp, file);
}

const memoryStore = new Map();

export function activeStorage() {
  if (cloudflareD1) return 'cloudflare-d1';
  return 'local';
}

async function getRecord(file, key) {
  if (cloudflareD1) return d1Get(key);
  if (memoryStore.has(key)) return memoryStore.get(key);
  try {
    return readLocalFile(file)[key] ?? null;
  } catch {
    return null;
  }
}

async function setRecord(file, key, value) {
  if (cloudflareD1) {
    const ok = await d1Set(key, value);
    if (!ok) {
      throw Object.assign(new Error('שמירה למסד הנתונים (Cloudflare D1) נכשלה'), { status: 503 });
    }
    return;
  }
  memoryStore.set(key, value);
  try {
    const records = readLocalFile(file);
    records[key] = value;
    writeLocalFile(file, records);
  } catch (e) {
    console.warn('[storage] Local write failed:', e.message);
  }
}

export function getStudentCredentials(studentKey) {
  return getRecord(USERS_FILE, `auth:${studentKey}`);
}

export function setStudentCredentials(studentKey, creds) {
  return setRecord(USERS_FILE, `auth:${studentKey}`, creds);
}

export async function getStudentRecord(studentKey) {
  const [record, creds] = await Promise.all([
    getRecord(USERS_FILE, `student:${studentKey}`),
    getStudentCredentials(studentKey),
  ]);
  if (!record && !creds) return null;
  if (!record && creds?.passwordHash) {
    return {
      passwordHash: creds.passwordHash,
      activated: Boolean(creds.activated ?? true),
      authVersion: Number(creds.authVersion) || 1,
      passwordUpdatedAt: creds.passwordUpdatedAt || creds.updatedAt || null,
    };
  }
  if (record && !record.passwordHash && creds?.passwordHash) {
    return {
      ...record,
      passwordHash: creds.passwordHash,
      activated: Boolean(record.activated || creds.activated || true),
      authVersion: Math.max(Number(record.authVersion) || 0, Number(creds.authVersion) || 1),
      passwordUpdatedAt: record.passwordUpdatedAt || creds.passwordUpdatedAt || null,
    };
  }
  return record;
}

export async function setStudentRecord(studentKey, record) {
  const next = { ...(record || {}) };
  // Never accidentally drop an existing passwordHash during curriculum/profile updates
  if (!next.passwordHash) {
    const existingCreds = await getStudentCredentials(studentKey);
    if (existingCreds?.passwordHash) {
      next.passwordHash = existingCreds.passwordHash;
      next.activated = Boolean(next.activated || existingCreds.activated || true);
      next.authVersion = Math.max(Number(next.authVersion) || 0, Number(existingCreds.authVersion) || 1);
      if (!next.passwordUpdatedAt && existingCreds.passwordUpdatedAt) {
        next.passwordUpdatedAt = existingCreds.passwordUpdatedAt;
      }
    }
  }
  await setRecord(USERS_FILE, `student:${studentKey}`, next);
  // Mirror hashed credentials into the dedicated durable auth:<studentKey> vault
  if (next.passwordHash) {
    const nowIso = new Date().toISOString();
    await setStudentCredentials(studentKey, {
      passwordHash: next.passwordHash,
      activated: Boolean(next.activated ?? true),
      authVersion: Number(next.authVersion) || 1,
      passwordUpdatedAt: next.passwordUpdatedAt || nowIso,
      updatedAt: nowIso,
    });
  }
}

export function getAppSetting(settingKey) {
  return getRecord(SETTINGS_FILE, `setting:${settingKey}`);
}

export function setAppSetting(settingKey, value) {
  return setRecord(SETTINGS_FILE, `setting:${settingKey}`, value);
}

/**
 * Compare-and-set for an app setting. Returns true only when the stored
 * record still has `expectedUpdated` (null = record does not exist yet).
 * Used for atomic locking (lesson booking), so two concurrent writers can
 * never overwrite each other.
 */
export async function compareAndSetAppSetting(settingKey, value, expectedUpdated) {
  const key = `setting:${settingKey}`;
  if (cloudflareD1) return d1CompareAndSet(key, value, expectedUpdated);
  const current = await getRecord(SETTINGS_FILE, key);
  if ((current?.updated ?? null) !== (expectedUpdated ?? null)) return false;
  memoryStore.set(key, value);
  try {
    const records = readLocalFile(SETTINGS_FILE);
    records[key] = value;
    writeLocalFile(SETTINGS_FILE, records);
  } catch (e) {
    console.warn('[storage] Local write failed:', e.message);
    return false;
  }
  return true;
}

export function getProgressRecord(studentKey) {
  return getRecord(PROGRESS_FILE, `progress:${studentKey}`);
}

export async function compareAndSetProgressRecord(studentKey, record, expectedUpdated) {
  const key = `progress:${studentKey}`;
  if (cloudflareD1) return d1CompareAndSet(key, record, expectedUpdated);
  const currentMem = memoryStore.get(key);
  if (currentMem && (currentMem?.updated ?? null) !== (expectedUpdated ?? null)) return false;
  memoryStore.set(key, record);
  try {
    const records = readLocalFile(PROGRESS_FILE);
    if ((records[key]?.updated ?? null) !== (expectedUpdated ?? null)) return false;
    records[key] = record;
    writeLocalFile(PROGRESS_FILE, records);
  } catch {}
  return true;
}
// ---------------------------------------------------------------------
// Usage analytics (Lomda in-app). Raw events land in a dedicated D1 table
// (usage_events) when D1 is available, or a local JSON file otherwise.
// Per-user and per-day aggregates are cached in the settings store for fast
// admin reads.
// ---------------------------------------------------------------------
let usageTableReady = null;

async function usageReady() {
  if (!cloudflareD1) return false;
  if (usageTableReady) return usageTableReady;
  usageTableReady = cloudflareD1
    .prepare(
      `CREATE TABLE IF NOT EXISTS usage_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ts TEXT NOT NULL,
        user_id TEXT NOT NULL,
        role TEXT NOT NULL,
        name TEXT,
        event TEXT NOT NULL,
        meta TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
    )
    .run()
    .then(() => true)
    .catch((e) => {
      console.warn('[storage] usage_events schema init failed:', e.message);
      usageTableReady = null;
      return false;
    });
  return usageTableReady;
}

const USAGE_EVENTS_FILE = path.join(DATA_DIR, 'usage_events.json');
const USAGE_AGG_FILE = path.join(DATA_DIR, 'usage_agg.json');

function readUsageEventsLocal() {
  try {
    if (!fs.existsSync(USAGE_EVENTS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(USAGE_EVENTS_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function writeUsageEventsLocal(list) {
  try {
    fs.mkdirSync(path.dirname(USAGE_EVENTS_FILE), { recursive: true, mode: 0o700 });
    fs.writeFileSync(USAGE_EVENTS_FILE, JSON.stringify(list), { mode: 0o600 });
  } catch (e) {
    console.warn('[storage] usage events local write failed:', e.message);
  }
}

export async function recordUsageEvent(record) {
  const rec = {
    ts: record.ts || new Date().toISOString(),
    userId: String(record.userId || ''),
    role: String(record.role || 'student'),
    name: record.name ? String(record.name) : null,
    event: String(record.event || ''),
    meta: record.meta && typeof record.meta === 'object' ? record.meta : null,
  };
  if (!rec.userId || !rec.event) return false;

  // Raw event store.
  if (cloudflareD1 && (await usageReady())) {
    try {
      await cloudflareD1
        .prepare('INSERT INTO usage_events (ts, user_id, role, name, event, meta) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(rec.ts, rec.userId, rec.role, rec.name, rec.event, rec.meta ? JSON.stringify(rec.meta) : null)
        .run();
    } catch (e) {
      console.warn('[storage] usage_events insert failed:', e.message);
    }
  } else {
    const list = readUsageEventsLocal();
    list.push({ ...rec, meta: rec.meta });
    // Cap to last 10000 events locally.
    if (list.length > 10000) list.splice(0, list.length - 10000);
    writeUsageEventsLocal(list);
  }

  // Cached aggregates.
  try {
    const users = (await getAppSetting('usage.users.v1')) || {};
    const aggKey = rec.userId + '::' + rec.role;
    if (!users[aggKey]) {
      users[aggKey] = {
        userId: rec.userId,
        name: rec.name || rec.userId,
        role: rec.role,
        sessions: 0,
        lessonsOpened: 0,
        lessonsCompleted: 0,
        exercises: 0,
        xp: 0,
        articlesRead: 0,
        chatCount: 0,
        botCount: 0,
        placementTests: 0,
        jokes: 0,
        translations: 0,
        firstSeen: rec.ts,
        lastActive: rec.ts,
      };
    }
    const u = users[aggKey];
    u.name = rec.name || u.name;
    u.role = rec.role || u.role;
    u.lastActive = rec.ts;
    switch (rec.event) {
      case 'session_start': u.sessions++; break;
      case 'lesson_opened': u.lessonsOpened++; break;
      case 'lesson_completed': u.lessonsCompleted++; break;
      case 'exercise_done': u.exercises++; u.xp += Number(rec.meta?.xp || 0); break;
      case 'xp_gained': u.xp += Number(rec.meta?.amount || 0); break;
      case 'article_read': u.articlesRead++; break;
      case 'chat_message': u.chatCount++; break;
      case 'bot_message': u.botCount++; break;
      case 'placement_test': u.placementTests++; break;
      case 'joke_viewed': u.jokes++; break;
      case 'translation_tap': u.translations++; break;
      default: break;
    }
    await setAppSetting('usage.users.v1', users);

    const day = rec.ts.slice(0, 10);
    const daily = (await getAppSetting('usage.daily.v1')) || {};
    if (!daily[day]) daily[day] = { date: day, activeUsers: [], sessions: 0, exercises: 0, xp: 0, articles: 0, chat: 0, bot: 0 };
    const d = daily[day];
    if (!d.activeUsers.includes(aggKey)) d.activeUsers.push(aggKey);
    if (rec.event === 'session_start') d.sessions++;
    if (rec.event === 'exercise_done') { d.exercises++; d.xp += Number(rec.meta?.xp || 0); }
    if (rec.event === 'xp_gained') d.xp += Number(rec.meta?.amount || 0);
    if (rec.event === 'article_read') d.articles++;
    if (rec.event === 'chat_message') d.chat++;
    if (rec.event === 'bot_message') d.bot++;
    // Cap daily to last 60 days.
    const keys = Object.keys(daily).sort();
    if (keys.length > 60) {
      for (const k of keys.slice(0, keys.length - 60)) delete daily[k];
    }
    await setAppSetting('usage.daily.v1', daily);
  } catch (e) {
    console.warn('[storage] usage aggregate update failed:', e.message);
  }
  return true;
}

export async function getUsageSummary() {
  const users = (await getAppSetting('usage.users.v1')) || {};
  const daily = (await getAppSetting('usage.daily.v1')) || {};
  const userList = Object.values(users).sort((a, b) => String(b.lastActive || '').localeCompare(String(a.lastActive || '')));
  const totals = userList.reduce(
    (t, u) => ({
      users: t.users + 1,
      sessions: t.sessions + (u.sessions || 0),
      lessonsOpened: t.lessonsOpened + (u.lessonsOpened || 0),
      lessonsCompleted: t.lessonsCompleted + (u.lessonsCompleted || 0),
      exercises: t.exercises + (u.exercises || 0),
      xp: t.xp + (u.xp || 0),
      articlesRead: t.articlesRead + (u.articlesRead || 0),
      chatCount: t.chatCount + (u.chatCount || 0),
      botCount: t.botCount + (u.botCount || 0),
    }),
    { users: 0, sessions: 0, lessonsOpened: 0, lessonsCompleted: 0, exercises: 0, xp: 0, articlesRead: 0, chatCount: 0, botCount: 0 },
  );
  const dailyList = Object.values(daily).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  // Weekly summary (last 7 days)
  const last7 = dailyList.slice(-7);
  const weekly = last7.reduce(
    (t, d) => ({
      activeUsers: t.activeUsers + (d.activeUsers?.length || 0),
      sessions: t.sessions + (d.sessions || 0),
      exercises: t.exercises + (d.exercises || 0),
      xp: t.xp + (d.xp || 0),
      articles: t.articles + (d.articles || 0),
      chat: t.chat + (d.chat || 0),
      bot: t.bot + (d.bot || 0),
    }),
    { activeUsers: 0, sessions: 0, exercises: 0, xp: 0, articles: 0, chat: 0, bot: 0 },
  );
  return { users: userList, totals, daily: dailyList, weekly, last7 };
}

// ---------------------------------------------------------------------
// Personal vocabulary sets (per-student, e.g. personal-vocab:AVIV).
// Stored under their own gefen_storage key so post-lesson harvests can
// append to the set without touching the student's record or progress.
// ---------------------------------------------------------------------
export function getPersonalVocab(studentKey) {
  return getRecord(SETTINGS_FILE, `personal-vocab:${studentKey}`);
}

export function setPersonalVocab(studentKey, value) {
  return setRecord(SETTINGS_FILE, `personal-vocab:${studentKey}`, value);
}
