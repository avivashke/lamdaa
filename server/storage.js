import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');
const NETLIFY_RUNTIME = process.env.NETLIFY === 'true'
  || Boolean(process.env.NETLIFY_SITE_ID)
  || Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME);

const SUPABASE_URL = process.env.SUPABASE_URL?.trim();
const SUPABASE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '').trim();
const SUPABASE_ENABLED = Boolean(SUPABASE_URL && SUPABASE_KEY);

const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
const CLOUDFLARE_KV_NAMESPACE_ID = process.env.CLOUDFLARE_KV_NAMESPACE_ID?.trim();
const CLOUDFLARE_API_TOKEN = (process.env.CLOUDFLARE_API_TOKEN || process.env.CLOUDFLARE_AUTH_TOKEN || '').trim();
const CLOUDFLARE_KV_REST_ENABLED = Boolean(CLOUDFLARE_ACCOUNT_ID && CLOUDFLARE_KV_NAMESPACE_ID && CLOUDFLARE_API_TOKEN);

let cloudflareKvStore = null;
let cloudflareD1 = null;

export function setCloudflareKvStore(store) {
  cloudflareKvStore = store;
}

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

async function cloudflareKvGet(key) {
  if (cloudflareKvStore) {
    try {
      const val = await cloudflareKvStore.get(key, 'json');
      return val !== null && val !== undefined ? val : null;
    } catch (e) {
      console.warn('[storage] Cloudflare KV binding get error:', e.message);
    }
  }
  if (CLOUDFLARE_KV_REST_ENABLED) {
    try {
      const url = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/storage/kv/namespaces/${CLOUDFLARE_KV_NAMESPACE_ID}/values/${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}` },
      });
      if (res.status === 404) return null;
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      console.warn('[storage] Cloudflare KV REST get error:', e.message);
    }
  }
  return null;
}

async function cloudflareKvSet(key, value) {
  if (cloudflareKvStore) {
    try {
      await cloudflareKvStore.put(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('[storage] Cloudflare KV binding put error:', e.message);
    }
  }
  if (CLOUDFLARE_KV_REST_ENABLED) {
    try {
      const url = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/storage/kv/namespaces/${CLOUDFLARE_KV_NAMESPACE_ID}/values/${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(value),
      });
      return res.ok;
    } catch (e) {
      console.warn('[storage] Cloudflare KV REST put error:', e.message);
    }
  }
  return false;
}

let blobStorePromise = null;

async function supabaseGet(key) {
  if (!SUPABASE_ENABLED) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/gefen_storage?key=eq.${encodeURIComponent(key)}&select=value`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return rows && rows.length > 0 ? rows[0].value : null;
  } catch {
    return null;
  }
}

async function supabaseSet(key, value) {
  if (!SUPABASE_ENABLED) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/gefen_storage`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
    });
    return res.ok;
  } catch {
    return false;
  }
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

let blobStoreFailed = false;
const memoryStore = new Map();

async function getBlobStore() {
  if (!NETLIFY_RUNTIME || blobStoreFailed) return null;
  if (!blobStorePromise) {
    const siteID = process.env.NETLIFY_SITE_ID?.trim();
    const token = (process.env.NETLIFY_BLOBS_TOKEN || process.env.NETLIFY_AUTH_TOKEN || '').trim();
    const options = siteID && token ? { siteID, token } : undefined;
    blobStorePromise = import('@netlify/blobs')
      .then(({ getStore }) => {
        try {
          return getStore('gefen-coach-data', options);
        } catch (e) {
          console.warn('[storage] Netlify Blobs getStore init error:', e.message);
          blobStoreFailed = true;
          return null;
        }
      })
      .catch((error) => {
        console.warn('[storage] Netlify Blobs unavailable:', error.message);
        blobStoreFailed = true;
        return null;
      });
  }
  try {
    return await blobStorePromise;
  } catch (err) {
    console.warn('[storage] Netlify Blobs promise rejected:', err.message);
    blobStoreFailed = true;
    return null;
  }
}

export function activeStorage() {
  if (cloudflareD1) return 'cloudflare-d1';
  if (cloudflareKvStore || CLOUDFLARE_KV_REST_ENABLED) return 'cloudflare-kv';
  if (SUPABASE_ENABLED) return 'supabase';
  if (NETLIFY_RUNTIME && !blobStoreFailed) return 'netlify-blobs';
  return 'local';
}

async function getRecord(file, key) {
  if (cloudflareD1) return d1Get(key);
  if (cloudflareKvStore || CLOUDFLARE_KV_REST_ENABLED) {
    try {
      const data = await cloudflareKvGet(key);
      if (data !== null && data !== undefined) return data;
    } catch (e) {
      console.warn('[storage] Cloudflare KV get failed:', e.message);
    }
  }
  if (SUPABASE_ENABLED) {
    try {
      const data = await supabaseGet(key);
      if (data !== null) return data;
    } catch (e) {
      console.warn('[storage] Supabase get failed:', e.message);
    }
  }
  try {
    const store = await getBlobStore();
    if (store) {
      const val = await store.get(key, { type: 'json', consistency: 'strong' });
      if (val !== undefined && val !== null) return val;
    }
  } catch (e) {
    console.warn('[storage] Blob store get failed:', e.message);
  }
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
  if (cloudflareKvStore || CLOUDFLARE_KV_REST_ENABLED) {
    try {
      await cloudflareKvSet(key, value);
    } catch (e) {
      console.warn('[storage] Cloudflare KV set failed:', e.message);
    }
  }
  if (SUPABASE_ENABLED) {
    try {
      await supabaseSet(key, value);
    } catch (e) {
      console.warn('[storage] Supabase set failed:', e.message);
    }
  }
  memoryStore.set(key, value);
  try {
    const store = await getBlobStore();
    if (store) {
      await store.setJSON(key, value);
      return;
    }
  } catch (e) {
    console.warn('[storage] Blob store set failed:', e.message);
  }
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

export function getProgressRecord(studentKey) {
  return getRecord(PROGRESS_FILE, `progress:${studentKey}`);
}

export async function compareAndSetProgressRecord(studentKey, record, expectedUpdated) {
  const key = `progress:${studentKey}`;
  if (cloudflareD1) return d1CompareAndSet(key, record, expectedUpdated);
  if (cloudflareKvStore || CLOUDFLARE_KV_REST_ENABLED) {
    try {
      const current = await cloudflareKvGet(key);
      if ((current?.updated ?? null) !== (expectedUpdated ?? null)) return false;
      await cloudflareKvSet(key, record);
      return true;
    } catch (e) {
      console.warn('[storage] Cloudflare KV compareAndSet failed:', e.message);
    }
  }
  if (SUPABASE_ENABLED) {
    try {
      const current = await supabaseGet(key);
      if ((current?.updated ?? null) !== (expectedUpdated ?? null)) return false;
      await supabaseSet(key, record);
      return true;
    } catch (e) {
      console.warn('[storage] Supabase compareAndSet failed:', e.message);
    }
  }
  try {
    const store = await getBlobStore();
    if (store) {
      const current = await store.getWithMetadata(key, { type: 'json', consistency: 'strong' });
      if ((current?.data?.updated ?? null) !== (expectedUpdated ?? null)) return false;
      const result = await store.setJSON(
        key,
        record,
        current?.etag ? { onlyIfMatch: current.etag } : { onlyIfNew: true },
      );
      return result.modified;
    }
  } catch (e) {
    console.warn('[storage] Blob store compareAndSet failed:', e.message);
  }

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
