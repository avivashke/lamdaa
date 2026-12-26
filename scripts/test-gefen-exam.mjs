import assert from 'node:assert/strict';
import fs from 'node:fs';
const dataSrc = fs.readFileSync('public/gefen-exam-prep.js','utf8');
const g = {}; global.window = g; eval(dataSrc);
const D = g.GEFEN_EXAM_PREP;
let pass = 0;
function test(name, fn){ try{ fn(); pass++; console.log('PASS  '+name);}catch(e){ console.error('FAIL  '+name+': '+e.message); process.exitCode=1;} }

test('data loaded',()=>{ assert.ok(D); });
test('student key GEFEN',()=>{ assert.equal(D.studentKey,'GEFEN'); });
test('words >= 50',()=>{ assert.ok(D.words.length>=50, 'got '+D.words.length); });
test('each word has he/pos/posHe/ex',()=>{ for(const w of D.words){ assert.ok(w.he); assert.ok(w.pos); assert.ok(w.posHe); assert.ok(w.ex); } });
test('non-mock exercises >= 300',()=>{ const nm=D.sections.filter(s=>s.id!=='mock').reduce((a,s)=>a+s.exercises.length,0); assert.ok(nm>=300, 'got '+nm); });
test('mock has >= 30',()=>{ const m=D.sections.find(s=>s.id==='mock'); assert.ok(m.exercises.length>=30); });
test('every exercise has t/q/ans',()=>{ for(const s of D.sections) for(const e of s.exercises){ assert.ok(e.t); assert.ok(e.q); const a=Array.isArray(e.ans)?e.ans:[e.ans]; assert.ok(a.length); } });
test('sections include required formats',()=>{
  const ids=D.sections.map(s=>s.id);
  for(const r of ['tobe_pos','tobe_neg','tobe_q','have_has','there_is_are','match','wordbank','reading','picture','vocab','mock']) assert.ok(ids.includes(r), 'missing '+r);
});
test('recognition vocab exercises present',()=>{ const v=D.sections.find(s=>s.id==='vocab'); assert.ok(v.exercises.length>=100); });
// wiring
const app = fs.readFileSync('public/app.js','utf8');
test('route registered',()=>{ assert.ok(app.includes("root==='gefen-exam'") && app.includes('pageGefenExamPrep')); });
test('home card gated to Gefen',()=>{ assert.ok(app.includes('isGefenStudent()?renderGefenExamHomeCard()')); });
const idx = fs.readFileSync('public/index.html','utf8');
test('index.html loads data file',()=>{ assert.ok(idx.includes('gefen-exam-prep.js')); });
console.log('Total passed:', pass);