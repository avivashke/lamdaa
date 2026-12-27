// Integration test: Google sign-in resolution + account linking (server/app.js).
// Google's tokeninfo endpoint is stubbed; storage is a throwaway local DATA_DIR.
// Run: node scripts/test-google-auth.mjs   (exit 0 = all cases pass)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'lomda-gtest-'));
process.env.AUTH_TOKEN_SECRET = 'test-secret-for-google-auth-0123456789abcdef';
process.env.ADMIN_SESSION_SECRET = 'test-admin-session-secret-0123456789abcdef';
process.env.NODE_ENV = 'test';
delete process.env.ADMIN_GOOGLE_EMAILS;
delete process.env.ADMIN_EMAIL;

const CLIENT_ID = '482534569015-nj05j9rs2sd65d852mskhd2igb2i2l4r.apps.googleusercontent.com';
const AVIV_EMAIL = 'avivashke95@gmail.com';
const TOKENS = {
  'tok-aviv': { aud: CLIENT_ID, email: AVIV_EMAIL, email_verified: 'true', sub: 'SUB_AVIV', name: 'Aviv', exp: '1999999999' },
  'tok-gefen': { aud: CLIENT_ID, email: 'gefen@example.com', email_verified: 'true', sub: 'SUB_GEFEN', name: 'Gefen', exp: '1999999999' },
  'tok-conflict': { aud: CLIENT_ID, email: AVIV_EMAIL, email_verified: 'true', sub: 'SUB_GEFEN', name: 'Mixed', exp: '1999999999' },
  'tok-stranger': { aud: CLIENT_ID, email: 'nobody@example.com', email_verified: 'true', sub: 'SUB_NOBODY', name: 'Nobody', exp: '1999999999' },
};
globalThis.fetch = async (url) => {
  const u = String(url);
  if (u.startsWith('https://oauth2.googleapis.com/tokeninfo')) {
    const data = TOKENS[new URL(u).searchParams.get('id_token')];
    if (!data) return { ok: false, status: 400, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => data };
  }
  throw new Error('unexpected fetch in test: ' + u);
};

const storage = await import('../server/storage.js');
const app = await import('../server/app.js');

function hashPw(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(String(password), salt, 64).toString('hex');
}
function mockRes() {
  return {
    statusCode: 200, body: null, headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
}
async function call(handler, { body = {}, headers = {} } = {}) {
  const res = mockRes();
  await handler({ body, headers, params: {} }, res);
  return res;
}

let failures = 0;
function check(name, cond, extra = '') {
  console.log((cond ? 'PASS' : 'FAIL') + '  ' + name + (extra ? '  -- ' + extra : ''));
  if (!cond) failures++;
}

// Seed: Aviv student account linked by EMAIL only (no sub yet) — the exact
// production state this fix creates; Gefen with a password and no Google link.
await storage.setStudentRecord('AVIV', { activated: true, authVersion: 1, passwordHash: hashPw('aviv-pass-123'), email: AVIV_EMAIL, googleEmail: AVIV_EMAIL });
await storage.setStudentRecord('GEFEN', { activated: true, authVersion: 1, passwordHash: hashPw('gefen-pass-123') });

// 1. Student Google sign-in by email match + sub self-heal.
let r = await call(app.handleGoogleAuth, { body: { credential: 'tok-aviv' } });
check('1a student sign-in by email returns 200', r.statusCode === 200 && !!r.body?.token, 'status=' + r.statusCode);
check('1b resolves to Aviv student', r.body?.user?.username === 'אביב', JSON.stringify(r.body?.user?.username));
let avivRec = await storage.getStudentRecord('AVIV');
check('1c sub self-healed onto the record', avivRec?.googleSub === 'SUB_AVIV', 'googleSub=' + avivRec?.googleSub);
check('1d password hash preserved', typeof avivRec?.passwordHash === 'string' && avivRec.passwordHash.length > 20);

// 2. Second sign-in resolves by sub.
r = await call(app.handleGoogleAuth, { body: { credential: 'tok-aviv' } });
check('2 sign-in by sub returns 200', r.statusCode === 200 && r.body?.user?.username === 'אביב', 'status=' + r.statusCode);

// 3. Gefen signs in with password, then links her Google account.
r = await call(app.handleLogin, { body: { username: 'גפן', password: 'gefen-pass-123' } });
check('3a Gefen password login works', r.statusCode === 200 && !!r.body?.token, 'status=' + r.statusCode);
const gefenAuth = { authorization: 'Bearer ' + (r.body?.token || '') };
r = await call(app.handleStudentLinkGoogle, { body: { credential: 'tok-gefen' }, headers: gefenAuth });
check('3b Gefen links her Google account', r.statusCode === 200 && r.body?.linked === true, 'status=' + r.statusCode + ' ' + JSON.stringify(r.body));

// 4. Link conflict: Gefen tries to link Aviv's Google account (sub taken).
r = await call(app.handleStudentLinkGoogle, { body: { credential: 'tok-aviv' }, headers: gefenAuth });
check('4 linking a taken Google sub is a 409 conflict', r.statusCode === 409, 'status=' + r.statusCode + ' ' + JSON.stringify(r.body?.error || ''));

// 5. Sign-in conflict: sub belongs to Gefen, email belongs to Aviv -> 409, no merge.
r = await call(app.handleGoogleAuth, { body: { credential: 'tok-conflict' } });
check('5 sub/email split across two students is a 409 conflict', r.statusCode === 409, 'status=' + r.statusCode);

// 6. Unified admin via the MAIN login: remove Aviv's student-side Google
// fields, keep only the admin link record (email only, sub empty).
avivRec = await storage.getStudentRecord('AVIV');
const { googleSub, googleEmail, email, ...avivRest } = avivRec;
await storage.setStudentRecord('AVIV', avivRest);
await storage.setAppSetting('admin-google-link', { googleEmail: AVIV_EMAIL, googleSub: '', linkedAt: '2026-12-23T21:10:07.893Z' });
r = await call(app.handleGoogleAuth, { body: { credential: 'tok-aviv' } });
check('6a main-login Google sign-in returns the merged admin session', r.statusCode === 200 && r.body?.user?.isAdmin === true, 'status=' + r.statusCode);
check('6b admin session carries the linked student', r.body?.user?.linkedStudentKey === 'AVIV' && r.body?.user?.student?.username === 'אביב', JSON.stringify(r.body?.user?.linkedStudentKey));
const link = await storage.getAppSetting('admin-google-link');
check('6c admin link record self-healed with the sub', link?.googleSub === 'SUB_AVIV', 'sub=' + link?.googleSub);

// 7. Admin login page endpoint also resolves the same identity.
r = await call(app.handleGoogleAuthAdmin, { body: { credential: 'tok-aviv' } });
check('7 admin endpoint returns the merged session', r.statusCode === 200 && r.body?.user?.isAdmin === true && r.body?.user?.linkedStudentKey === 'AVIV', 'status=' + r.statusCode);

// 8. Unknown Google identity -> 404; bogus credential -> 401.
r = await call(app.handleGoogleAuth, { body: { credential: 'tok-stranger' } });
check('8a unknown Google email is a 404', r.statusCode === 404, 'status=' + r.statusCode);
r = await call(app.handleGoogleAuth, { body: { credential: 'tok-bogus' } });
check('8b bogus credential is a 401', r.statusCode === 401, 'status=' + r.statusCode);

console.log(failures === 0 ? '\nALL TESTS PASSED' : '\n' + failures + ' FAILURES');
process.exit(failures === 0 ? 0 : 1);
