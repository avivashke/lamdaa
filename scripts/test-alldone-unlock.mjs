import assert from 'node:assert/strict';

process.env.AUTH_TOKEN_SECRET = 'test-auth-token-secret-at-least-32-characters';
process.env.ADMIN_USERNAME = 'teacher';
process.env.ADMIN_PASSWORD = 'test-admin-password';
process.env.ADMIN_SESSION_SECRET = 'test-admin-session-secret-at-least-32-characters';
process.env.WHATSAPP_AUTOSEND_SECRET = 'test-autosend-secret-at-least-24-chars';
process.env.AI_PROXY_URL = 'https://ai.example/v1';
delete process.env.NETLIFY;

const { isLearnerReadyToAdvance } = await import('../server/app.js');

// Synthetic unit with 3 grammar exercises and 2 words (>=1 spelling/gap) => total > 0
const unit = {
  id: 'u1',
  grammar: [{}, {}, {}],
  words: [{ en: 'study', ex: 'I study every day.' }, { en: 'learn', ex: 'We learn fast.' }],
};
const account = {
  curriculum: { id: 'course-1', units: [unit] },
  moduleStage: 1,
};
const baseStudent = { key: 'TEST' };

// Case A: no progress -> not ready
let prog = {};
let pr = { courseId: 'course-1', data: { prog } };
assert.equal(isLearnerReadyToAdvance(baseStudent, account, pr), false, 'empty progress should not be ready');

// Case B: partial progress -> not ready
prog = { 'u1.g0': { done: true } };
pr = { courseId: 'course-1', data: { prog } };
assert.equal(isLearnerReadyToAdvance(baseStudent, account, pr), false, 'partial progress should not be ready');

// Case C: all exercises done -> ready
const total = (unit.grammar.length) + unit.words.length
  + unit.words.filter(w => String(w.en).replace(/[^a-z]/gi,'').length >= 5).slice(0,4).length
  + unit.words.filter(w => !String(w.en).includes(' ')).slice(0,3).length
  + (unit.words.length ? 2 : 0);
console.log('computed total exercises:', total);
const allProg = {};
for (let i = 0; i < total; i++) allProg[`u1.x${i}`] = { done: true };
// The function checks ids starting with 'u1.' so any id works; mark grammar slots
for (let i = 0; i < (unit.grammar?.length || 0); i++) allProg[`u1.g${i}`] = { done: true };
for (let i = 0; i < unit.words.length; i++) allProg[`u1.w${i}`] = { done: true };
pr = { courseId: 'course-1', data: { prog: allProg } };
// The function counts prog entries whose id starts with 'u1.' and item.done
// We need at least `total` done entries with u1. prefix
const doneCount = Object.keys(allProg).filter(k => k.startsWith('u1.')).length;
console.log('done entries with u1. prefix:', doneCount);
// Ensure enough done entries
while (Object.keys(allProg).filter(k => k.startsWith('u1.')).length < total) {
  const n = Object.keys(allProg).filter(k => k.startsWith('u1.')).length;
  allProg[`u1.extra${n}`] = { done: true };
}
pr = { courseId: 'course-1', data: { prog: allProg } };
assert.equal(isLearnerReadyToAdvance(baseStudent, account, pr), true, 'all exercises done should be ready');

// Case D: exam >= 75 also ready
pr = { courseId: 'course-1', data: { prog: {}, exam: { best: 75, last: { score: 75 } } } };
assert.equal(isLearnerReadyToAdvance(baseStudent, account, pr), true, 'exam 75 should be ready');

// Case E: wrong courseId -> not ready
pr = { courseId: 'other', data: { prog: allProg } };
assert.equal(isLearnerReadyToAdvance(baseStudent, account, pr), false, 'wrong courseId should not be ready');

console.log('ALL-DONE UNLOCK SIMULATION: PASS');
