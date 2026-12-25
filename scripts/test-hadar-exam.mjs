import assert from 'node:assert/strict';
import fs from 'node:fs';
const dataSrc = fs.readFileSync('public/hadar-exam-prep.js','utf8');
const g = {}; global.window = g; eval(dataSrc);
const D = g.HADAR_EXAM_PREP;
const REQUIRED_WORDS = ['challenge','compare','dangerous','depend on','equator','especially','eventually','experienced','field','hardly','in spite of','notice','predict','realize','reporter','serious','shortage','strange','certainly','worried'];
let pass=0;
function test(name,fn){ try{ fn(); pass++; console.log('PASS  '+name);}catch(e){ console.error('FAIL  '+name+': '+e.message); process.exitCode=1;} }
test('data loaded',()=>{ assert.ok(D); });
test('required words present (original 20 + photo words)',()=>{ assert.ok(D.words.length>=36, 'expected >=36 words, got '+D.words.length); const ens=D.words.map(w=>w.en); for(const w of REQUIRED_WORDS) assert.ok(ens.includes(w), 'missing '+w); for(const w of ['big','small','hot','cold','friend','school','birthday','hobbies']) assert.ok(ens.includes(w), 'missing photo word '+w); });
test('each word has he/pos/ex',()=>{ for(const w of D.words){ assert.ok(w.he); assert.ok(w.pos); assert.ok(w.posHe); assert.ok(w.ex); } });
test('mock has >=20',()=>{ const m=D.sections.find(s=>s.id==='mock'); assert.ok(m.exercises.length>=20); });
test('non-mock exercises >=80',()=>{ const nonMock=D.sections.filter(s=>s.id!=='mock').reduce((a,s)=>a+s.exercises.length,0); assert.ok(nonMock>=80, 'got '+nonMock); });
test('every exercise has t/q/ans',()=>{ for(const s of D.sections) for(const e of s.exercises){ assert.ok(e.t); assert.ok(e.q); const a=Array.isArray(e.ans)?e.ans:[e.ans]; assert.ok(a.length); } });
test('exam date 28 Dec 2026',()=>{ assert.equal(D.examDate,'2026-12-28'); });
test('student key HADAR',()=>{ assert.equal(D.studentKey,'HADAR'); });
// wiring checks
const app = fs.readFileSync('public/app.js','utf8');
test('route registered',()=>{ assert.ok(app.includes("root==='hadar-exam'") && app.includes('pageHadarExamPrep')); });
test('home card gated to Hadar',()=>{ assert.ok(app.includes('isHadarStudent()?renderHadarExamHomeCard()')); });
test('index.html loads data file',()=>{ const idx=fs.readFileSync('public/index.html','utf8'); assert.ok(idx.includes('hadar-exam-prep.js')); });
console.log('Total passed:', pass);
