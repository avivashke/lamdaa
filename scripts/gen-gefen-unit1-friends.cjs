const fs = require('fs');

let n = 0;
const id = (prefix) => prefix + (++n);
function mk(o) { return Object.assign({ id: id('u1') }, o); }
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// ===== Vocabulary: Unit 1 "Friends" (app) + common Unit 1 words + page-64 supplement =====
const WORDS = [
  // app Unit 1
  { en: 'friend', he: 'חבר / חברה', pos: 'noun', posHe: 'שם עצם', ex: 'She is my best friend.' },
  { en: 'dancer', he: 'רקדנית', pos: 'noun', posHe: 'שם עצם', ex: 'My sister is a dancer.' },
  { en: 'music', he: 'מוזיקה', pos: 'noun', posHe: 'שם עצם', ex: 'I love music.' },
  { en: 'studio', he: 'סטודיו', pos: 'noun', posHe: 'שם עצם', ex: 'The dance studio is big.' },
  { en: 'kind', he: 'נחמדה / אדיבה', pos: 'adjective', posHe: 'שם תואר', ex: 'My friend is kind.' },
  { en: 'funny', he: 'מצחיקה', pos: 'adjective', posHe: 'שם תואר', ex: 'Dana is funny.' },
  { en: 'together', he: 'ביחד', pos: 'adverb', posHe: 'תואר הפועל', ex: 'We are together.' },
  { en: 'teacher', he: 'מורה', pos: 'noun', posHe: 'שם עצם', ex: 'The teacher is nice.' },
  { en: 'party', he: 'מסיבה', pos: 'noun', posHe: 'שם עצם', ex: 'The party is on Friday.' },
  { en: 'new', he: 'חדשה', pos: 'adjective', posHe: 'שם תואר', ex: 'She is a new friend.' },
  // common Unit 1 Friends
  { en: 'hello', he: 'שלום', pos: 'interjection', posHe: ' interjection', ex: 'Hello! How are you?' },
  { en: 'hi', he: 'היי', pos: 'interjection', posHe: ' interjection', ex: 'Hi, Dana!' },
  { en: 'name', he: 'שם', pos: 'noun', posHe: 'שם עצם', ex: 'My name is Gefen.' },
  { en: 'from', he: 'מـ / מה', pos: 'preposition', posHe: 'מילת יחס', ex: 'I am from Israel.' },
  { en: 'country', he: 'מדינה', pos: 'noun', posHe: 'שם עצם', ex: 'What country are you from?' },
  { en: 'city', he: 'עיר', pos: 'noun', posHe: 'שם עצם', ex: 'I live in a big city.' },
  { en: 'school', he: 'בית ספר', pos: 'noun', posHe: 'שם עצם', ex: 'I go to school.' },
  { en: 'classroom', he: 'כיתה', pos: 'noun', posHe: 'שם עצם', ex: 'Our classroom is big.' },
  { en: 'student', he: 'תלמיד / תלמידה', pos: 'noun', posHe: 'שם עצם', ex: 'I am a student.' },
  { en: 'like', he: 'לאהוב / כמו', pos: 'verb', posHe: ' verb', ex: 'I like dancing.' },
  { en: 'play', he: 'לשחק', pos: 'verb', posHe: ' verb', ex: 'We play together.' },
  { en: 'happy', he: 'שמחה', pos: 'adjective', posHe: 'שם תואר', ex: 'I am happy today.' },
  { en: 'sad', he: 'עצובה', pos: 'adjective', posHe: 'שם תואר', ex: 'She is sad today.' },
  { en: 'nice', he: 'נחמדה', pos: 'adjective', posHe: 'שם תואר', ex: 'You are very nice.' },
  { en: 'good', he: 'טובה', pos: 'adjective', posHe: 'שם תואר', ex: 'She is a good friend.' },
  { en: 'big', he: 'גדולה', pos: 'adjective', posHe: 'שם תואר', ex: 'The studio is big.' },
  { en: 'small', he: 'קטנה', pos: 'adjective', posHe: 'שם תואר', ex: 'The room is small.' },
  { en: 'tall', he: 'גבוהה', pos: 'adjective', posHe: 'שם תואר', ex: 'She is tall.' },
  { en: 'short', he: 'נמוכה', pos: 'adjective', posHe: 'שם תואר', ex: 'He is short.' },
  { en: 'old', he: 'זקנה / ישנה', pos: 'adjective', posHe: 'שם תואר', ex: 'The teacher is old.' },
  { en: 'young', he: 'צעירה', pos: 'adjective', posHe: 'שם תואר', ex: 'She is young.' },
  { en: 'best', he: 'הטובה ביותר', pos: 'adjective', posHe: 'שם תואר', ex: 'Dana is my best friend.' },
  { en: 'best friend', he: 'חברה הכי טובה', pos: 'phrase', posHe: ' ביטוי', ex: 'She is my best friend.' },
  { en: 'family', he: 'משפחה', pos: 'noun', posHe: 'שם עצם', ex: 'I love my family.' },
  { en: 'mother', he: 'אמא', pos: 'noun', posHe: 'שם עצם', ex: 'My mother is kind.' },
  { en: 'father', he: 'אבא', pos: 'noun', posHe: 'שם עצם', ex: 'My father is funny.' },
  { en: 'sister', he: 'אחות', pos: 'noun', posHe: 'שם עצם', ex: 'I have a sister.' },
  { en: 'brother', he: 'אח', pos: 'noun', posHe: 'שם עצם', ex: 'My brother is tall.' },
  // page 64 supplement (common extra Unit 1 words)
  { en: 'hello, how are you?', he: 'שלום, מה שלומך?', pos: 'phrase', posHe: ' ביטוי', ex: 'Hello, how are you?' },
  { en: 'I am fine', he: 'אני בסדר', pos: 'phrase', posHe: ' ביטוי', ex: 'I am fine, thank you.' },
  { en: 'thank you', he: 'תודה', pos: 'phrase', posHe: ' ביטוי', ex: 'Thank you very much.' },
  { en: 'please', he: 'בבקשה', pos: 'adverb', posHe: ' adverb', ex: 'Please help me.' },
  { en: 'sorry', he: 'מצטערת', pos: 'adjective', posHe: 'שם תואר', ex: 'I am sorry.' },
  { en: 'yes', he: 'כן', pos: 'adverb', posHe: ' adverb', ex: 'Yes, I am.' },
  { en: 'no', he: 'לא', pos: 'adverb', posHe: ' adverb', ex: 'No, I am not.' },
  { en: 'at', he: 'בـ / על', pos: 'preposition', posHe: 'מילת יחס', ex: 'I am at school.' },
  { en: 'in', he: 'בـ', pos: 'preposition', posHe: 'מילת יחס', ex: 'She is in the studio.' },
  { en: 'on', he: 'על', pos: 'preposition', posHe: 'מילת יחס', ex: 'The party is on Friday.' },
  { en: 'with', he: 'עם', pos: 'preposition', posHe: 'מילת יחס', ex: 'I am with my friends.' },
  { en: 'and', he: 'ו', pos: 'conjunction', posHe: 'conjunction', ex: 'Dana and Gefen.' },
  { en: 'or', he: 'או', pos: 'conjunction', posHe: 'conjunction', ex: 'Tea or coffee?' },
  { en: 'but', he: 'אבל', pos: 'conjunction', posHe: 'conjunction', ex: 'She is kind but shy.' },
  { en: 'very', he: 'מאוד', pos: 'adverb', posHe: ' adverb', ex: 'She is very funny.' },
  { en: 'too', he: 'גם', pos: 'adverb', posHe: ' adverb', ex: 'Me too!' },
  { en: 'also', he: 'גם', pos: 'adverb', posHe: ' adverb', ex: 'She is also a dancer.' },
  { en: 'here', he: 'כאן', pos: 'adverb', posHe: ' adverb', ex: 'I am here.' },
  { en: 'there', he: 'שם', pos: 'adverb', posHe: ' adverb', ex: 'There is a party.' },
];

const hePool = WORDS.map(w => w.he);
const enPool = WORDS.map(w => w.en);

// ===== Exercise builders =====
const toBeSubjects = [
  { s: 'I', v: 'am' }, { s: 'you', v: 'are' }, { s: 'he', v: 'is' },
  { s: 'she', v: 'is' }, { s: 'it', v: 'is' }, { s: 'we', v: 'are' },
  { s: 'they', v: 'are' }, { s: 'Dana', v: 'is' }, { s: 'Gefen', v: 'is' },
  { s: 'my friend', v: 'is' }, { s: 'my friends', v: 'are' },
];
const adjNouns = ['a dancer', 'a teacher', 'a student', 'kind', 'funny', 'happy', 'nice', 'tall', 'in the studio', 'at school', 'together'];

// 1. to be positive
const tobePos = [];
for (const sub of toBeSubjects) {
  for (const comp of adjNouns.slice(0, 6)) {
    tobePos.push(mk({ t: 'mcq', skill: 'grammar', q: `${sub.s} ___ ${comp}.`, opts: shuffle(['am', 'is', 'are']), ans: sub.v, why: `${sub.s} → ${sub.v}.`, hint: `${sub.s} → ${sub.v}.` }));
  }
}
// scr rebuild
for (const sub of toBeSubjects.slice(0, 6)) {
  const comp = adjNouns[Math.floor(Math.random() * adjNouns.length)];
  const sent = `${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)} ${sub.v} ${comp}.`;
  tobePos.push(mk({ t: 'scr', skill: 'grammar', q: 'בני את המשפט:', sentence: sent, ans: [sent], why: `${sub.s} → ${sub.v}.`, hint: `Starts with ${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)}.` }));
}

// 2. to be negative
const tobeNeg = [];
for (const sub of toBeSubjects) {
  const comp = adjNouns[Math.floor(Math.random() * adjNouns.length)];
  const neg = sub.v === 'am' ? 'am not' : sub.v === 'is' ? "isn't" : "aren't";
  tobeNeg.push(mk({ t: 'mcq', skill: 'grammar', q: `${sub.s} ___ ${comp}.`, opts: shuffle([neg, sub.v, sub.v === 'is' ? 'are' : 'is']), ans: neg, why: `Negative of ${sub.v} is ${neg}.`, hint: neg }));
  // gap type
  tobeNeg.push(mk({ t: 'gap', skill: 'grammar', q: 'Complete with the missing word:', sentence: `${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)} ___ ${comp}.`, ans: [neg], opts: shuffle([neg, sub.v, sub.v === 'is' ? 'are' : 'is', 'not']), why: `Negative: ${neg}.`, hint: neg }));
}
// scr negatives
for (const sub of toBeSubjects.slice(0, 5)) {
  const comp = adjNouns[2];
  const neg = sub.v === 'am' ? 'am not' : sub.v === 'is' ? "isn't" : "aren't";
  const sent = `${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)} ${neg} ${comp}.`;
  tobeNeg.push(mk({ t: 'scr', skill: 'grammar', q: 'בני את המשפט השלילי:', sentence: sent, ans: [sent], why: `Negative: ${neg}.`, hint: `Starts with ${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)}.` }));
}

// 3. to be questions
const tobeQ = [];
for (const sub of toBeSubjects) {
  const comp = adjNouns[Math.floor(Math.random() * adjNouns.length)];
  const qv = sub.v.charAt(0).toUpperCase() + sub.v.slice(1);
  tobeQ.push(mk({ t: 'mcq', skill: 'grammar', q: `___ ${sub.s} ${comp}?`, opts: shuffle([qv, sub.v === 'is' ? 'Are' : 'Is', 'Do']), ans: qv, why: `Question: ${qv} + subject.`, hint: qv }));
}
for (const sub of toBeSubjects.slice(0, 6)) {
  const comp = adjNouns[1];
  const qv = sub.v.charAt(0).toUpperCase() + sub.v.slice(1);
  const sent = `${qv} ${sub.s} ${comp}?`;
  tobeQ.push(mk({ t: 'scr', skill: 'grammar', q: 'בני את השאלה:', sentence: sent, ans: [sent], why: `${qv} comes first.`, hint: `Starts with ${qv}.` }));
}
// Are you...? / Is she...? specific
const specificQs = [
  ['Are you a dancer?', 'Are', 'you', 'a dancer'],
  ['Is she your best friend?', 'Is', 'she', 'your best friend'],
  ['Are they in the studio?', 'Are', 'they', 'in the studio'],
  ['Is the party on Friday?', 'Is', 'the party', 'on Friday'],
  ['Are we together?', 'Are', 'we', 'together'],
];
for (const [sent, qv, sub, comp] of specificQs) {
  tobeQ.push(mk({ t: 'mcq', skill: 'grammar', q: `Choose the correct question: "${sub} ${comp}"`, opts: shuffle([sent, `${sub.charAt(0).toUpperCase() + sub.slice(1)} ${qv.toLowerCase()} ${comp}?`, `Do ${sub} ${comp}?`]), ans: sent, why: `${qv} + subject.`, hint: qv }));
  tobeQ.push(mk({ t: 'type', skill: 'grammar', q: `Translate to English: "האם ${sub === 'you' ? 'את' : sub === 'she' ? 'היא' : sub === 'they' ? 'הם' : sub === 'we' ? 'אנחנו' : 'זה'} ${comp === 'a dancer' ? 'רקדנית' : comp === 'your best friend' ? 'החברה הכי טובה שלך' : comp === 'in the studio' ? 'בסטודיו' : comp === 'on Friday' ? 'ביום שישי' : 'ביחד'}?"`, ans: [sent.replace('?', '')], why: sent, hint: qv }));
}

// 4. have / has
const haveSubjects = [
  { s: 'I', v: 'have' }, { s: 'you', v: 'have' }, { s: 'we', v: 'have' },
  { s: 'they', v: 'have' }, { s: 'she', v: 'has' }, { s: 'he', v: 'has' },
  { s: 'Dana', v: 'has' }, { s: 'my friend', v: 'has' }, { s: 'my friends', v: 'have' },
];
const haveObjs = ['a new dress', 'ballet shoes', 'a secret', 'a camera', 'a sister', 'a phone', 'a costume', 'a ticket', 'a picture'];
const haveHas = [];
for (const sub of haveSubjects) {
  for (const obj of haveObjs.slice(0, 5)) {
    haveHas.push(mk({ t: 'mcq', skill: 'grammar', q: `${sub.s} ___ ${obj}.`, opts: shuffle(['have', 'has', 'is']), ans: sub.v, why: `${sub.s} → ${sub.v}.`, hint: `${sub.s} → ${sub.v}.` }));
  }
}
// negatives have
for (const sub of haveSubjects) {
  const obj = haveObjs[Math.floor(Math.random() * haveObjs.length)];
  const neg = sub.v === 'have' ? "don't have" : "doesn't have";
  haveHas.push(mk({ t: 'mcq', skill: 'grammar', q: `${sub.s} ___ ${obj}.`, opts: shuffle([neg, sub.v, sub.v === 'have' ? 'doesn\'t have' : "don't have"]), ans: neg, why: `Negative: ${neg}.`, hint: neg }));
  haveHas.push(mk({ t: 'gap', skill: 'grammar', q: 'Complete with the missing word:', sentence: `${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)} ___ ${obj}.`, ans: [neg], opts: shuffle([neg, sub.v, 'not have', 'has not']), why: `Negative: ${neg}.`, hint: neg }));
}
// scr
for (const sub of haveSubjects.slice(0, 5)) {
  const obj = haveObjs[0];
  const sent = `${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)} ${sub.v} ${obj}.`;
  haveHas.push(mk({ t: 'scr', skill: 'grammar', q: 'בני את המשפט:', sentence: sent, ans: [sent], why: `${sub.s} → ${sub.v}.`, hint: `Starts with ${sub.s.charAt(0).toUpperCase() + sub.s.slice(1)}.` }));
}

// 5. There is / There are
const thereItems = ['a party on Friday', 'two dancers in the studio', 'a new friend', 'ballet shoes', 'a secret', 'many students', 'a teacher', 'music', 'a costume', 'tickets'];
const thereIsAre = [];
for (const item of thereItems) {
  const plural = /\b(two|many|shoes|students|tickets)\b/.test(item);
  const verb = plural ? 'are' : 'is';
  thereIsAre.push(mk({ t: 'mcq', skill: 'grammar', q: `There ___ ${item}.`, opts: shuffle(['is', 'are', 'am']), ans: verb, why: `${item} → ${verb}.`, hint: verb }));
  thereIsAre.push(mk({ t: 'gap', skill: 'grammar', q: 'Complete with the missing word:', sentence: `There ___ ${item}.`, ans: [verb], opts: shuffle(['is', 'are', 'am', 'was']), why: `${item} → ${verb}.`, hint: verb }));
}
// negatives there
for (const item of thereItems.slice(0, 6)) {
  const plural = /\b(two|many|shoes|students|tickets)\b/.test(item);
  const neg = plural ? "aren't" : "isn't";
  thereIsAre.push(mk({ t: 'mcq', skill: 'grammar', q: `There ___ ${item}. (negative)`, opts: shuffle([neg, 'is', 'are']), ans: neg, why: `Negative: ${neg}.`, hint: neg }));
}
// questions
for (const item of thereItems.slice(0, 6)) {
  const plural = /\b(two|many|shoes|students|tickets)\b/.test(item);
  const qv = plural ? 'Are' : 'Is';
  thereIsAre.push(mk({ t: 'mcq', skill: 'grammar', q: `___ there ${item}?`, opts: shuffle([qv, qv === 'Is' ? 'Are' : 'Is', 'Do']), ans: qv, why: `Question: ${qv} there...`, hint: qv }));
  const sent = `${qv} there ${item}?`;
  thereIsAre.push(mk({ t: 'scr', skill: 'grammar', q: 'בני את השאלה:', sentence: sent, ans: [sent], why: `${qv} comes first.`, hint: `Starts with ${qv}.` }));
}

// 6. sentence matching (beginning to end)
const matchPairs = [
  ['She is', 'a dancer.'],
  ['Are you', 'my best friend?'],
  ['I have', 'a new dress.'],
  ['She has', 'ballet shoes.'],
  ['There is', 'a party on Friday.'],
  ['There are', 'two dancers in the studio.'],
  ['We are', 'together.'],
  ['My friend is', 'kind and funny.'],
  ['The teacher is', 'nice.'],
  ['Dana and I', 'have a secret.'],
  ['I am', 'a student.'],
  ['They are', 'in the classroom.'],
  ['There isn\'t', 'a phone today.'],
  ['She doesn\'t have', 'her costume.'],
  ['Is the studio', 'big?'],
];
const matchSec = [];
for (const [beg, end] of matchPairs) {
  const distractors = matchPairs.filter(p => p[0] !== beg).map(p => p[1]).slice(0, 3);
  matchSec.push(mk({ t: 'mcq', skill: 'grammar', q: `Match the beginning to the correct ending: "${beg} ___"`, opts: shuffle([end, ...distractors]), ans: end, why: `${beg} ${end}`, hint: end }));
}

// 7. word-bank completion (gap with opts)
const wordbankSentences = [
  { s: 'She ___ a dancer.', ans: 'is', bank: ['is', 'are', 'am', 'have'] },
  { s: 'I ___ a new dress.', ans: 'have', bank: ['have', 'has', 'is', 'are'] },
  { s: 'There ___ a party on Friday.', ans: 'is', bank: ['is', 'are', 'am', 'was'] },
  { s: 'Dana ___ funny.', ans: 'is', bank: ['is', 'are', 'am', 'has'] },
  { s: 'We ___ together.', ans: 'are', bank: ['are', 'is', 'am', 'have'] },
  { s: 'She ___ not have a phone.', ans: "doesn't", bank: ["doesn't", "don't", 'is', 'are'] },
  { s: 'There ___ two dancers.', ans: 'are', bank: ['are', 'is', 'am', 'have'] },
  { s: 'My friend ___ kind.', ans: 'is', bank: ['is', 'are', 'has', 'have'] },
  { s: 'They ___ in the studio.', ans: 'are', bank: ['are', 'is', 'have', 'has'] },
  { s: 'I ___ not a dancer.', ans: 'am', bank: ['am', 'is', 'are', 'have'] },
  { s: 'She ___ ballet shoes.', ans: 'has', bank: ['has', 'have', 'is', 'are'] },
  { s: 'There ___ a teacher.', ans: 'is', bank: ['is', 'are', 'am', 'has'] },
  { s: 'We ___ a secret.', ans: 'have', bank: ['have', 'has', 'is', 'are'] },
  { s: 'The party ___ on Friday.', ans: 'is', bank: ['is', 'are', 'has', 'have'] },
  { s: 'My sister ___ a camera.', ans: 'has', bank: ['has', 'have', 'is', 'are'] },
];
const wordbank = wordbankSentences.map(wb => mk({ t: 'gap', skill: 'grammar', q: 'Complete with the correct word from the bank:', sentence: wb.s, ans: [wb.ans], opts: shuffle(wb.bank), why: `${wb.ans}.`, hint: wb.ans }));

// 8. reading comprehension unseen
const readingPassage = `Lily is a new friend in our dance studio. She is kind and very funny. "Are you a dancer?" she asks with a big smile. "Yes, I am! And Dana is my best friend," I say. The studio is big and bright, and the teacher is nice. We love music and we are happy together. On Friday, there is a fun party at the studio! There are two dancers and a teacher. We have a secret song ready.`;
const readingQs = [
  { q: 'How is Lily described?', opts: ['Kind and very funny', 'Tall and sad', 'Old and strict'], ans: 'Kind and very funny', why: 'She is kind and very funny.' },
  { q: 'What does Lily ask?', opts: ['"Are you a dancer?"', '"Do you like music?"', '"Where is the studio?"'], ans: '"Are you a dancer?"', why: 'She asks: "Are you a dancer?"' },
  { q: 'Who is the best friend?', opts: ['Dana', 'Lily', 'The teacher'], ans: 'Dana', why: 'Dana is my best friend.' },
  { q: 'When is the party?', opts: ['On Friday', 'On Monday', 'On Saturday'], ans: 'On Friday', why: 'On Friday, there is a fun party.' },
  { q: 'How many dancers are there?', opts: ['Two', 'One', 'Three'], ans: 'Two', why: 'There are two dancers.' },
  { q: 'Is there a teacher at the studio?', opts: ['Yes, there is', 'No, there isn\'t', 'Maybe'], ans: 'Yes, there is', why: 'There is a teacher.' },
  { q: 'Are they happy together?', opts: ['Yes, they are', 'No, they aren\'t', 'Not sure'], ans: 'Yes, they are', why: 'We are happy together.' },
  { q: 'What do they have ready?', opts: ['A secret song', 'A new dress', 'Ballet shoes'], ans: 'A secret song', why: 'We have a secret song ready.' },
];
const readingSec = readingQs.map(rq => mk({ t: 'readmcq', skill: 'reading', q: rq.q, opts: shuffle(rq.opts), ans: rq.ans, why: rq.why, hint: rq.ans, reading: { title: 'חברה חדשה בסטודיו (Unseen)', passage: readingPassage, vocabulary: [{ en: 'new', he: 'חדשה' }, { en: 'kind', he: 'אדיבה' }, { en: 'funny', he: 'מצחיקה' }, { en: 'dancer', he: 'רקדנית' }, { en: 'studio', he: 'סטודיו' }, { en: 'party', he: 'מסיבה' }] } }));

// second unseen passage
const readingPassage2 = `Today is Monday and I have ballet class! In my big bag, I have pink dance shoes, a shiny costume, and two tickets for my family. My sister has a camera to take a nice picture of us after the show. Dana has a blue dress, but she doesn't have her phone today. We have a fun secret song ready for the stage!`;
const readingQs2 = [
  { q: 'What day is it?', opts: ['Monday', 'Friday', 'Sunday'], ans: 'Monday', why: 'Today is Monday.' },
  { q: 'What color are the dance shoes?', opts: ['Pink', 'Blue', 'Red'], ans: 'Pink', why: 'Pink dance shoes.' },
  { q: 'Who has a camera?', opts: ['My sister', 'Dana', 'The teacher'], ans: 'My sister', why: 'My sister has a camera.' },
  { q: 'What doesn\'t Dana have today?', opts: ['Her phone', 'A dress', 'Shoes'], ans: 'Her phone', why: 'She doesn\'t have her phone today.' },
  { q: 'How many tickets are there?', opts: ['Two', 'One', 'Three'], ans: 'Two', why: 'Two tickets for my family.' },
  { q: 'What is ready for the stage?', opts: ['A fun secret song', 'A new costume', 'A picture'], ans: 'A fun secret song', why: 'We have a fun secret song ready.' },
  { q: 'Is there a costume?', opts: ['Yes, there is', 'No, there isn\'t', 'Maybe'], ans: 'Yes, there is', why: 'A shiny costume.' },
];
const readingSec2 = readingQs2.map(rq => mk({ t: 'readmcq', skill: 'reading', q: rq.q, opts: shuffle(rq.opts), ans: rq.ans, why: rq.why, hint: rq.ans, reading: { title: 'מוכנות למופע (Unseen)', passage: readingPassage2, vocabulary: [{ en: 'ballet', he: 'בלט' }, { en: 'costume', he: 'תלבושת' }, { en: 'ticket', he: 'כרטיס' }, { en: 'camera', he: 'מצלמה' }, { en: 'picture', he: 'תמונה' }, { en: 'dress', he: 'שמלה' }] } }));

// 9. picture-description sentence writing (scr/type) with emoji picture
const pictureItems = [
  { pic: '💃 she / dancer', sent: 'She is a dancer.' },
  { pic: '👧 kind friend', sent: 'She is a kind friend.' },
  { pic: '💃💃 two dancers', sent: 'There are two dancers.' },
  { pic: '🎉 party Friday', sent: 'There is a party on Friday.' },
  { pic: '👧👦 friends together', sent: 'We are together.' },
  { pic: '👗 new dress', sent: 'I have a new dress.' },
  { pic: '👟 dance shoes', sent: 'She has dance shoes.' },
  { pic: '📸 camera', sent: 'My sister has a camera.' },
  { pic: '🤫 secret', sent: 'We have a secret.' },
  { pic: '💃 studio big', sent: 'The studio is big.' },
  { pic: '👩 teacher nice', sent: 'The teacher is nice.' },
  { pic: '👧 happy', sent: 'She is happy.' },
];
const pictureSec = [];
for (const p of pictureItems) {
  pictureSec.push(mk({ t: 'scr', skill: 'writing', q: `כתוב משפט לפי התמונה: ${p.pic}`, sentence: p.sent, ans: [p.sent], why: p.sent, hint: p.sent.split(' ')[0] }));
  pictureSec.push(mk({ t: 'type', skill: 'writing', q: `כתוב משפט באנגלית לפי התיאור: ${p.pic}`, ans: [p.sent], why: p.sent, hint: p.sent.split(' ')[0] }));
}

// 10. vocabulary recognition (mcq)
const vocabSec = [];
for (const w of WORDS) {
  const others = hePool.filter(x => x !== w.he).sort(() => Math.random() - 0.5).slice(0, 3);
  vocabSec.push(mk({ t: 'mcq', skill: 'vocab', q: `What does "${w.en}" mean?`, opts: shuffle([w.he, ...others]), ans: w.he, why: `${w.en} = ${w.he}.`, hint: w.pos }));
}
// recognition reverse
for (const w of WORDS) {
  const others = enPool.filter(x => x !== w.en).sort(() => Math.random() - 0.5).slice(0, 3);
  vocabSec.push(mk({ t: 'mcq', skill: 'vocab', q: `How do you say "${w.he}" in English?`, opts: shuffle([w.en, ...others]), ans: w.en, why: `${w.he} = ${w.en}.`, hint: w.pos }));
}

// 11. mock exam mixed
const mockPool = [
  ...tobePos.slice(0, 6), ...tobeNeg.slice(0, 5), ...tobeQ.slice(0, 6),
  ...haveHas.slice(0, 6), ...thereIsAre.slice(0, 6), ...matchSec.slice(0, 5),
  ...wordbank.slice(0, 5), ...readingSec.slice(0, 4), ...vocabSec.slice(0, 8),
];
const mockSec = mockPool.map(e => mk({ t: e.t, skill: 'mixed', q: e.q, opts: e.opts, ans: e.ans, why: e.why, hint: e.hint, sentence: e.sentence, reading: e.reading, base: e.base }));

const sections = [
  { id: 'tobe_pos', titleHe: 'to be: משפטים חיוביים (am / is / are)', descHe: 'בניית משפטים חיוביים עם am, is, are', exercises: tobePos },
  { id: 'tobe_neg', titleHe: 'to be: שלילה (am not / is not / are not)', descHe: 'שלילה עם isn\'t, aren\'t, am not', exercises: tobeNeg },
  { id: 'tobe_q', titleHe: 'to be: שאלות (Are you…? / Is she…?)', descHe: 'abhängig am / is / are בשאלה', exercises: tobeQ },
  { id: 'have_has', titleHe: 'have / has (חיובי ושלילה)', descHe: 'have עם I/you/we/they, has עם he/she/it', exercises: haveHas },
  { id: 'there_is_are', titleHe: 'There is / There are', descHe: 'יש / ישנן', exercises: thereIsAre },
  { id: 'match', titleHe: 'התאמת משפטים (תחילה → סוף)', descHe: 'énomage beginning to end', exercises: matchSec },
  { id: 'wordbank', titleHe: 'השלמת משפטים עם בנק מילים', descHe: 'word-bank completion', exercises: wordbank },
  { id: 'reading', titleHe: 'הבנת הנקרא (Unseen)', descHe: 'קטע קריאה + שאלות', exercises: [...readingSec, ...readingSec2] },
  { id: 'picture', titleHe: 'כתיבת משפט לפי תמונה', descHe: 'picture-description sentence writing', exercises: pictureSec },
  { id: 'vocab', titleHe: 'אוצר מילים: זיהוי (Unit 1 + עמוד 64)', descHe: 'recognition-first: קראי את המילה וידעי את משמעותה', exercises: vocabSec },
  { id: 'mock', titleHe: 'מבחן דמה (Mock Exam)', descHe: 'exam format', exercises: mockSec, isMock: true },
];

const totalExercises = sections.filter(s => s.id !== 'mock').reduce((a, s) => a + s.exercises.length, 0);
const mockCount = mockSec.length;

const data = {
  studentKey: 'GEFEN',
  examDate: '2027-01-01',
  words: WORDS,
  sections,
  totalExercises,
  mockCount,
  studySummary: {
    titleHe: 'סיכום: Unit 1 "Friends" (כיתה ה׳) — הכנה למבחן',
    points: [
      'to be: positive, negative (am not / is not / are not), questions (Are you…? / Is she…?).',
      'have / has · There is / There are.',
      'התאמת משפטים (תחילה → סוף) · השלמה עם בנק מילים.',
      'הבנת הנקרא (Unseen) · כתיבת משפט לפי תמונה.',
      'אוצר מילים: Unit 1 + עמוד 64 — זיהוי (לא איות).',
      'მega star מילים מסומנות ★ חוזרות יותר.',
      'עבודה במקטעים של ~10 דקות. регулярная практика приостановлена до завершения.',
    ],
  },
};

const out = 'window.GEFEN_EXAM_PREP = ' + JSON.stringify(data) + ';';
fs.writeFileSync('public/gefen-exam-prep.js', out);
console.log('words', WORDS.length, 'total', totalExercises, 'mock', mockCount);
console.log('sections:', sections.map(s => s.id + ':' + s.exercises.length).join(', '));
// counts per format
const byId = Object.fromEntries(sections.map(s => [s.id, s.exercises.length]));
console.log(JSON.stringify(byId));
