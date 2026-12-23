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