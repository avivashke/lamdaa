// Lamdaa — "to be" conversation lesson banks for Hadar & Maayan (2026-12-28).
// Generates public/hadar-convo-prep.js and public/maayan-convo-prep.js.
// Spiral/scaffolded sets: recognition -> completion -> negatives -> questions ->
// wh-questions -> past -> future -> Hebrew->English translation -> conversation.
// Deterministic (seeded). Run: node scripts/gen-convo-be.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

// ---------- seeded RNG ----------
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- banks ----------
// subject: en (sentence-initial), mid (mid-sentence), beP present, bePast, g gender key
// (m/f/mp/fp/self), kind person|thing, he (Hebrew subject), hePast/heFut (Hebrew be forms)
const PRON = [
  { id: 'I',    en: 'I',    mid: 'I',    beP: 'am',  bePast: 'was',  g: 'self', kind: 'person', he: 'אני',   hePast: 'הייתי', heFut: 'אהיה' },
  { id: 'youM', en: 'You',  mid: 'you',  beP: 'are', bePast: 'were', g: 'm',    kind: 'person', he: 'אתה',   hePast: 'היית',  heFut: 'תהיה' },
  { id: 'youF', en: 'You',  mid: 'you',  beP: 'are', bePast: 'were', g: 'f',    kind: 'person', he: 'את',    hePast: 'היית',  heFut: 'תהיי' },
  { id: 'he',   en: 'He',   mid: 'he',   beP: 'is',  bePast: 'was',  g: 'm',    kind: 'person', he: 'הוא',   hePast: 'היה',   heFut: 'יהיה' },
  { id: 'she',  en: 'She',  mid: 'she',  beP: 'is',  bePast: 'was',  g: 'f',    kind: 'person', he: 'היא',   hePast: 'הייתה', heFut: 'תהיה' },
  { id: 'it',   en: 'It',   mid: 'it',   beP: 'is',  bePast: 'was',  g: 'm',    kind: 'thing',  he: 'זה',    hePast: 'היה',   heFut: 'יהיה' },
  { id: 'we',   en: 'We',   mid: 'we',   beP: 'are', bePast: 'were', g: 'mp',   kind: 'person', he: 'אנחנו', hePast: 'היינו', heFut: 'נהיה' },
  { id: 'they', en: 'They', mid: 'they', beP: 'are', bePast: 'were', g: 'mp',   kind: 'person', he: 'הם',    hePast: 'היו',   heFut: 'יהיו' },
  { id: 'theyF',en: 'They', mid: 'they', beP: 'are', bePast: 'were', g: 'fp',   kind: 'person', he: 'הן',    hePast: 'היו',   heFut: 'יהיו' },
];
const NOUN_SUBJ_SG = [
  { en: 'My brother',  mid: 'my brother',  g: 'm', kind: 'person', he: 'אחי',       hePast: 'היה',   heFut: 'יהיה' },
  { en: 'My sister',   mid: 'my sister',   g: 'f', kind: 'person', he: 'אחותי',     hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'My father',   mid: 'my father',   g: 'm', kind: 'person', he: 'אבא שלי',   hePast: 'היה',   heFut: 'יהיה' },
  { en: 'My mother',   mid: 'my mother',   g: 'f', kind: 'person', he: 'אמא שלי',   hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'Dana',        mid: 'Dana',        g: 'f', kind: 'person', he: 'דנה',       hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'Tom',         mid: 'Tom',         g: 'm', kind: 'person', he: 'תום',       hePast: 'היה',   heFut: 'יהיה' },
  { en: 'Noa',         mid: 'Noa',         g: 'f', kind: 'person', he: 'נועה',      hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'Adam',        mid: 'Adam',        g: 'm', kind: 'person', he: 'אדם',       hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The teacher', mid: 'the teacher', g: 'f', kind: 'person', he: 'המורה',     hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'The doctor',  mid: 'the doctor',  g: 'm', kind: 'person', he: 'הרופא',     hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The baby',    mid: 'the baby',    g: 'm', kind: 'person', he: 'התינוק',    hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The dog',     mid: 'the dog',     g: 'm', kind: 'thing',  he: 'הכלב',      hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The cat',     mid: 'the cat',     g: 'f', kind: 'thing',  he: 'החתולה',    hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'The lesson',  mid: 'the lesson',  g: 'm', kind: 'thing',  he: 'השיעור',    hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The test',    mid: 'the test',    g: 'm', kind: 'thing',  he: 'המבחן',     hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The book',    mid: 'the book',    g: 'm', kind: 'thing',  he: 'הספר',      hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The film',    mid: 'the film',    g: 'm', kind: 'thing',  he: 'הסרט',      hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The game',    mid: 'the game',    g: 'm', kind: 'thing',  he: 'המשחק',     hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The story',   mid: 'the story',   g: 'm', kind: 'thing',  he: 'הסיפור',    hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The food',    mid: 'the food',    g: 'm', kind: 'thing',  he: 'האוכל',     hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The weather', mid: 'the weather', g: 'm', kind: 'thing',  he: 'מזג האוויר', hePast: 'היה',  heFut: 'יהיה' },
  { en: 'The sun',     mid: 'the sun',     g: 'f', kind: 'thing',  he: 'השמש',      hePast: 'הייתה', heFut: 'תהיה' },
  { en: 'The flower',  mid: 'the flower',  g: 'm', kind: 'thing',  he: 'הפרח',      hePast: 'היה',   heFut: 'יהיה' },
  { en: 'The house',   mid: 'the house',   g: 'm', kind: 'thing',  he: 'הבית',      hePast: 'היה',   heFut: 'יהיה' },
].map(s => ({ ...s, beP: 'is', bePast: 'was' }));
const NOUN_SUBJ_PL = [
  { en: 'The students', mid: 'the students', g: 'mp', kind: 'person', he: 'התלמידים',  hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'My friends',   mid: 'my friends',   g: 'mp', kind: 'person', he: 'החברים שלי', hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'The children', mid: 'the children', g: 'mp', kind: 'person', he: 'הילדים',     hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'The teachers', mid: 'the teachers', g: 'mp', kind: 'person', he: 'המורים',     hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'My sisters',   mid: 'my sisters',   g: 'fp', kind: 'person', he: 'האחיות שלי', hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'The books',    mid: 'the books',    g: 'mp', kind: 'thing',  he: 'הספרים',     hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'The flowers',  mid: 'the flowers',  g: 'mp', kind: 'thing',  he: 'הפרחים',     hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
  { en: 'The cats',     mid: 'the cats',     g: 'mp', kind: 'thing',  he: 'החתולים',    hePast: 'היו', heFut: 'יהיו', beP: 'are', bePast: 'were' },
];

// adjectives: he forms by gender key m/f/mp/fp ; kind person|thing|any
const ADJ = [
  { en: 'happy',    m: 'שמח',     f: 'שמחה',   mp: 'שמחים',   fp: 'שמחות',   kind: 'any' },
  { en: 'sad',      m: 'עצוב',    f: 'עצובה',  mp: 'עצובים',  fp: 'עצובות',  kind: 'person' },
  { en: 'tired',    m: 'עייף',    f: 'עייפה',  mp: 'עייפים',  fp: 'עייפות',  kind: 'person' },
  { en: 'hungry',   m: 'רעב',     f: 'רעבה',   mp: 'רעבים',   fp: 'רעבות',   kind: 'person' },
  { en: 'thirsty',  m: 'צמא',     f: 'צמאה',   mp: 'צמאים',   fp: 'צמאות',   kind: 'person' },
  { en: 'busy',     m: 'עסוק',    f: 'עסוקה',  mp: 'עסוקים',  fp: 'עסוקות',  kind: 'person' },
  { en: 'ready',    m: 'מוכן',    f: 'מוכנה',  mp: 'מוכנים',  fp: 'מוכנות',  kind: 'any' },
  { en: 'late',     m: 'מאחר',    f: 'מאחרת',  mp: 'מאחרים',  fp: 'מאחרות',  kind: 'person' },
  { en: 'sick',     m: 'חולה',    f: 'חולה',   mp: 'חולים',   fp: 'חולות',   kind: 'person' },
  { en: 'afraid',   m: 'מפחד',    f: 'מפחדת',  mp: 'מפחדים',  fp: 'מפחדות',  kind: 'person' },
  { en: 'angry',    m: 'כועס',    f: 'כועסת',  mp: 'כועסים',  fp: 'כועסות',  kind: 'person' },
  { en: 'excited',  m: 'נרגש',    f: 'נרגשת',  mp: 'נרגשים',  fp: 'נרגשות',  kind: 'person' },
  { en: 'proud',    m: 'גאה',     f: 'גאה',    mp: 'גאים',    fp: 'גאות',    kind: 'person' },
  { en: 'sure',     m: 'בטוח',    f: 'בטוחה',  mp: 'בטוחים',  fp: 'בטוחות',  kind: 'person' },
  { en: 'free',     m: 'פנוי',    f: 'פנויה',  mp: 'פנויים',  fp: 'פנויות',  kind: 'person' },
  { en: 'kind',     m: 'נחמד',    f: 'נחמדה',  mp: 'נחמדים',  fp: 'נחמדות',  kind: 'person' },
  { en: 'funny',    m: 'מצחיק',   f: 'מצחיקה', mp: 'מצחיקים', fp: 'מצחיקות', kind: 'any' },
  { en: 'tall',     m: 'גבוה',    f: 'גבוהה',  mp: 'גבוהים',  fp: 'גבוהות',  kind: 'any' },
  { en: 'young',    m: 'צעיר',    f: 'צעירה',  mp: 'צעירים',  fp: 'צעירות',  kind: 'person' },
  { en: 'old',      m: 'זקן',     f: 'זקנה',   mp: 'זקנים',   fp: 'זקנות',   kind: 'any' },
  { en: 'strong',   m: 'חזק',     f: 'חזקה',   mp: 'חזקים',   fp: 'חזקות',   kind: 'any' },
  { en: 'big',      m: 'גדול',    f: 'גדולה',  mp: 'גדולים',  fp: 'גדולות',  kind: 'any' },
  { en: 'small',    m: 'קטן',     f: 'קטנה',   mp: 'קטנים',   fp: 'קטנות',   kind: 'any' },
  { en: 'beautiful',m: 'יפה',     f: 'יפה',    mp: 'יפים',    fp: 'יפות',    kind: 'any' },
  { en: 'good',     m: 'טוב',     f: 'טובה',   mp: 'טובים',   fp: 'טובות',   kind: 'any' },
  { en: 'new',      m: 'חדש',     f: 'חדשה',   mp: 'חדשים',   fp: 'חדשות',   kind: 'thing' },
  { en: 'hot',      m: 'חם',      f: 'חמה',    mp: 'חמים',    fp: 'חמות',    kind: 'thing' },
  { en: 'cold',     m: 'קר',      f: 'קרה',    mp: 'קרים',    fp: 'קרות',    kind: 'thing' },
  { en: 'easy',     m: 'קל',      f: 'קלה',    mp: 'קלים',    fp: 'קלות',    kind: 'thing' },
  { en: 'hard',     m: 'קשה',     f: 'קשה',    mp: 'קשים',    fp: 'קשות',    kind: 'thing' },
  { en: 'clean',    m: 'נקי',     f: 'נקייה',  mp: 'נקיים',   fp: 'נקיות',   kind: 'thing' },
  { en: 'dirty',    m: 'מלוכלך',  f: 'מלוכלכת',mp: 'מלוכלכים',fp: 'מלוכלכות', kind: 'thing' },
  { en: 'fast',     m: 'מהיר',    f: 'מהירה',  mp: 'מהירים',  fp: 'מהירות',  kind: 'thing' },
  { en: 'sunny',    m: 'שמשי',    f: 'שמשית',  mp: 'שמשיים',  fp: 'שמשיות',  kind: 'thing', weather: true },
  { en: 'rainy',    m: 'גשום',    f: 'גשומה',  mp: 'גשומים',  fp: 'גשומות',  kind: 'thing', weather: true },
  { en: 'cloudy',   m: 'מעונן',   f: 'מעוננת', mp: 'מעוננים', fp: 'מעוננות', kind: 'thing', weather: true },
  // Hadar (grade 7) extras
  { en: 'careful',  m: 'זהיר',    f: 'זהירה',  mp: 'זהירים',  fp: 'זהירות',  kind: 'person', g7: true },
  { en: 'worried',  m: 'מודאג',   f: 'מודאגת', mp: 'מודאגים', fp: 'מודאגות', kind: 'person', g7: true },
  { en: 'serious',  m: 'רציני',   f: 'רצינית', mp: 'רציניים', fp: 'רציניות', kind: 'any',    g7: true },
  { en: 'dangerous',m: 'מסוכן',   f: 'מסוכנת', mp: 'מסוכנים', fp: 'מסוכנות', kind: 'thing',  g7: true },
  { en: 'difficult',m: 'קשה',    f: 'קשה',    mp: 'קשים',    fp: 'קשות',    kind: 'thing',  g7: true },
  { en: 'interesting', m: 'מעניין', f: 'מעניינת', mp: 'מעניינים', fp: 'מעניינות', kind: 'thing', g7: true },
  { en: 'strange',  m: 'מוזר',    f: 'מוזרה',  mp: 'מוזרים',  fp: 'מוזרות',  kind: 'thing',  g7: true },
  { en: 'experienced', m: 'מנוסה', f: 'מנוסה',  mp: 'מנוסים',  fp: 'מנוסות',  kind: 'person', g7: true },
  // Maayan (grade 5) colors — things/animals
  { en: 'black',    m: 'שחור',    f: 'שחורה',  mp: 'שחורים',  fp: 'שחורות',  kind: 'thing', g5: true },
  { en: 'white',    m: 'לבן',     f: 'לבנה',   mp: 'לבנים',   fp: 'לבנות',   kind: 'thing', g5: true },
  { en: 'red',      m: 'אדום',    f: 'אדומה',  mp: 'אדומים',  fp: 'אדומות',  kind: 'thing', g5: true },
  { en: 'blue',     m: 'כחול',    f: 'כחולה',  mp: 'כחולים',  fp: 'כחולות',  kind: 'thing', g5: true },
  { en: 'green',    m: 'ירוק',    f: 'ירוקה',  mp: 'ירוקים',  fp: 'ירוקות',  kind: 'thing', g5: true },
  { en: 'yellow',   m: 'צהוב',    f: 'צהובה',  mp: 'צהובים',  fp: 'צהובות',  kind: 'thing', g5: true },
  { en: 'brown',    m: 'חום',     f: 'חומה',   mp: 'חומים',   fp: 'חומות',   kind: 'thing', g5: true },
  { en: 'pink',     m: 'ורוד',    f: 'ורודה',  mp: 'ורודים',  fp: 'ורודות',  kind: 'thing', g5: true },
];
// noun complements (professions/roles): en singular with article, he m/f, plural en/he
const NOUN_COMP = [
  { en: 'a teacher',  m: 'מורה',     f: 'מורה',     plEn: 'teachers',  plHe: 'מורים' },
  { en: 'a doctor',   m: 'רופא',     f: 'רופאה',    plEn: 'doctors',   plHe: 'רופאים' },
  { en: 'a student',  m: 'תלמיד',    f: 'תלמידה',   plEn: 'students',  plHe: 'תלמידים' },
  { en: 'a singer',   m: 'זמר',      f: 'זמרת',     plEn: 'singers',   plHe: 'זמרים' },
  { en: 'a dancer',   m: 'רקדן',     f: 'רקדנית',   plEn: 'dancers',   plHe: 'רקדנים' },
  { en: 'a driver',   m: 'נהג',      f: 'נהגת',     plEn: 'drivers',   plHe: 'נהגים' },
  { en: 'a cook',     m: 'טבח',      f: 'טבחית',    plEn: 'cooks',     plHe: 'טבחים' },
  { en: 'a farmer',   m: 'חקלאי',    f: 'חקלאית',   plEn: 'farmers',   plHe: 'חקלאים' },
  { en: 'a player',   m: 'שחקן',     f: 'שחקנית',   plEn: 'players',   plHe: 'שחקנים' },
  { en: 'a swimmer',  m: 'שחיין',    f: 'שחיינית',  plEn: 'swimmers',  plHe: 'שחיינים' },
  { en: 'a guard',    m: 'שומר',     f: 'שומרת',    plEn: 'guards',    plHe: 'שומרים' },
  { en: 'a good friend', m: 'חבר טוב', f: 'חברה טובה', plEn: 'good friends', plHe: 'חברים טובים' },
  { en: 'a reporter', m: 'כתב',      f: 'כתבת',     plEn: 'reporters', plHe: 'כתבים', g7: true },
  { en: 'an artist',  m: 'אמן',      f: 'אמנית',    plEn: 'artists',   plHe: 'אמנים', g7: true },
  { en: 'a writer',   m: 'סופר',     f: 'סופרת',    plEn: 'writers',   plHe: 'סופרים', g7: true },
];
const PLACES = [
  { en: 'at home',       he: 'בבית' },
  { en: 'at school',     he: 'בבית הספר' },
  { en: 'in the park',   he: 'בפארק' },
  { en: 'in the garden', he: 'בגינה' },
  { en: 'in the classroom', he: 'בכיתה' },
  { en: 'in the kitchen', he: 'במטבח' },
  { en: 'in the library', he: 'בספרייה' },
  { en: 'at the beach',  he: 'בחוף הים' },
  { en: 'near the school', he: 'ליד בית הספר' },
  { en: 'near the park', he: 'ליד הפארק' },
  { en: 'here',          he: 'כאן' },
  { en: 'there',         he: 'שם' },
  { en: 'outside',       he: 'בחוץ' },
  { en: 'in the city',   he: 'בעיר' },
  { en: 'in Israel',     he: 'בישראל' },
  { en: 'in Tel Aviv',   he: 'בתל אביב' },
  { en: 'in bed',        he: 'במיטה' },
  { en: 'in the car',    he: 'במכונית' },
  { en: 'in the pool',   he: 'בבריכה' },
  { en: 'in the yard',   he: 'בחצר' },
  { en: 'at the zoo',    he: 'בגן החיות', g5: true },
  { en: 'near the river', he: 'ליד הנהר', g7: true },
  { en: 'at work',       he: 'בעבודה', g7: true },
  { en: 'in the village', he: 'בכפר', g7: true },
];
const TIME_PAST = [
  { en: 'yesterday', he: 'אתמול' },
  { en: 'last night', he: 'אתמול בערב' },
  { en: 'last week', he: 'בשבוע שעבר' },
  { en: 'two days ago', he: 'לפני יומיים', g7: true },
  { en: 'last year', he: 'בשנה שעברה', g7: true },
];
const TIME_FUT = [
  { en: 'tomorrow', he: 'מחר' },
  { en: 'tomorrow morning', he: 'מחר בבוקר' },
  { en: 'next week', he: 'בשבוע הבא' },
  { en: 'tonight', he: 'הערב' },
  { en: 'next year', he: 'בשנה הבאה', g7: true },
  { en: 'next month', he: 'בחודש הבא', g7: true },
];

// ---------- helpers ----------
function subjGender(subj, cfg) { return subj.g === 'self' ? cfg.selfG : subj.g; }
function heAdj(adj, g) { return g === 'f' ? adj.f : g === 'fp' ? adj.fp : g === 'mp' ? adj.mp : adj.m; }
function isPlural(subj) { return subj.g === 'mp' || subj.g === 'fp' || subj.id === 'we' || subj.id === 'they' || subj.id === 'theyF' || subj.id === 'youM' || subj.id === 'youF'; }

function contract(s) {
  return s
    .replace(/\bI am\b/, "I'm").replace(/\bYou are\b/, "You're").replace(/\bHe is\b/, "He's")
    .replace(/\bShe is\b/, "She's").replace(/\bIt is\b/, "It's").replace(/\bWe are\b/, "We're")
    .replace(/\bThey are\b/, "They're")
    .replace(/\bis not\b/, "isn't").replace(/\bare not\b/, "aren't")
    .replace(/\bwas not\b/, "wasn't").replace(/\bwere not\b/, "weren't")
    .replace(/\bwill not be\b/, "won't be");
}
function variants(sentence) {
  const c = contract(sentence);
  return c !== sentence ? [sentence, c] : [sentence];
}
function negFormP(subj) { return subj.beP === 'am' ? 'am not' : subj.beP === 'is' ? "isn't" : "aren't"; }
function negFormPast(subj) { return subj.bePast === 'was' ? "wasn't" : "weren't"; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// complement pools per student level
function banksFor(cfg) {
  const adj = ADJ.filter(a => (cfg.grade === 7 ? !a.g5 : !a.g7));
  const nouns = NOUN_COMP.filter(n => (cfg.grade === 7 ? !n.g5 : !n.g7));
  const places = PLACES.filter(p => (cfg.grade === 7 ? !p.g5 : !p.g7));
  const past = TIME_PAST.filter(t => (cfg.grade === 7 ? !t.g5 : !t.g7));
  const fut = TIME_FUT.filter(t => (cfg.grade === 7 ? !t.g5 : !t.g7));
  return { adj, nouns, places, past, fut, pron: PRON };
}
// Build a "frame": subject + complement(EN sentence part + HE part)
function makeFrame(rng, cfg, banks, opts = {}) {
  const subjects = [...banks.pron, ...NOUN_SUBJ_SG, ...NOUN_SUBJ_PL];
  const subj = subjects[Math.floor(rng() * subjects.length)];
  const g = subjGender(subj, cfg);
  let roll = rng();
  // plausibility guards: weather/sun take adjectives only; the baby takes no profession nouns
  if (subj.en === 'The weather' || subj.en === 'The sun') roll = 0.1;
  let compEn, compHe, compKind;
  if (roll < 0.45) {
    let pool = banks.adj.filter(a => (a.kind === 'any' || a.kind === subj.kind) && (!a.weather || subj.en === 'The weather' || subj.id === 'it'));
    if (subj.en === 'The weather') pool = pool.filter(a => a.weather || a.en === 'hot' || a.en === 'cold' || a.en === 'good');
    const a = pool[Math.floor(rng() * pool.length)];
    compEn = a.en; compHe = heAdj(a, g); compKind = 'adj';
  } else if (roll < 0.7 && subj.kind === 'person' && subj.en !== 'The baby') {
    const n = banks.nouns[Math.floor(rng() * banks.nouns.length)];
    if (subj.g === 'mp' || subj.g === 'fp') { compEn = n.plEn; compHe = n.plHe; }
    else { compEn = n.en; compHe = g === 'f' ? n.f : n.m; }
    compKind = 'noun';
  } else {
    const pool = banks.places.filter(p => !(p.en === 'at work' && subj.kind !== 'person'));
    const p = pool[Math.floor(rng() * pool.length)];
    compEn = p.en; compHe = p.he; compKind = 'place';
  }
  return { subj, g, compEn, compHe, compKind };
}
function sentNow(f, neg = false) { return `${f.subj.en} ${neg ? negFullP(f.subj) : f.subj.beP} ${f.compEn}.`; }
function negFullP(subj) { return subj.beP + ' not'; }
function sentNowHe(f, cfg, neg = false) {
  // present tense in Hebrew: no copula — subject + (לא) + complement
  return `${f.subj.he} ${neg ? 'לא ' : ''}${f.compHe}`;
}
function sentPast(f, t) { return `${f.subj.en} ${f.subj.bePast} ${f.compEn} ${t.en}.`; }
function sentPastHe(f, t) { return `${f.subj.he} ${f.subj.hePast} ${f.compHe} ${t.he}`; }
function sentPastNeg(f, t) { return `${f.subj.en} ${negFormPast(f.subj)} ${f.compEn} ${t.en}.`; }
function sentFut(f, t) { return `${f.subj.en} will be ${f.compEn} ${t.en}.`; }
function sentFutHe(f, t) { return `${f.subj.he} ${f.subj.heFut} ${f.compHe} ${t.he}`; }
function questNow(f) { return `${cap(f.subj.beP)} ${f.subj.mid} ${f.compEn}?`; }
function questPast(f, t) { return `${cap(f.subj.bePast)} ${f.subj.mid} ${f.compEn} ${t.en}?`; }
function questFut(f, t) { return `Will ${f.subj.mid} be ${f.compEn} ${t.en}?`; }
// In dialogue, the answer flips person: "Are you...?" -> "Yes, I am." / "Am I...?" -> "Yes, you are."
function answerSubj(subj) {
  if (subj.id === 'youM' || subj.id === 'youF') return { mid: 'I', beP: 'am', bePast: 'was' };
  if (subj.id === 'I') return { mid: 'you', beP: 'are', bePast: 'were' };
  return { mid: subj.mid === 'I' ? 'I' : subj.mid, beP: subj.beP, bePast: subj.bePast };
}
function shortAns(subj, yes) {
  const a = answerSubj(subj);
  if (yes) return `Yes, ${a.mid} ${a.beP}.`;
  if (a.beP === 'am') return `No, ${a.mid} am not.`;
  return `No, ${a.mid} ${a.beP === 'is' ? "isn't" : "aren't"}.`;
}
function shortAnsPast(subj, yes) {
  const a = answerSubj(subj);
  if (yes) return `Yes, ${a.mid} ${a.bePast}.`;
  return `No, ${a.mid} ${a.bePast === 'was' ? "wasn't" : "weren't"}.`;
}

// item collector with dedupe
function collector(prefix) {
  const seen = new Set(); const items = []; let n = 0;
  return {
    add(item) {
      const key = item.t + '|' + (item.q || '') + '|' + (item.sentence || '') + '|' + JSON.stringify(item.ans || item.opts || '');
      if (seen.has(key)) return false;
      seen.add(key); n += 1; item.id = prefix + n; items.push(item); return true;
    },
    items, count: () => items.length,
  };
}
function shuffle(rng, arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function fillTo(col, target, genFn, maxTries) {
  let tries = 0;
  while (col.count() < target && tries < maxTries) { tries++; genFn(); }
  return col.items;
}
const WHY_BE = { am: 'I → am.', is: 'he/she/it → is.', are: 'you/we/they → are.', was: 'I/he/she/it → was.', were: 'you/we/they → were.' };

// ---------- section builders ----------
function blankSent(f, tense) {
  if (tense === 'past') { const t = f.time; return `${f.subj.en} ___ ${f.compEn} ${t.en}.`; }
  return `${f.subj.en} ___ ${f.compEn}.`;
}
function buildChooseNow(rng, cfg, banks, target) {
  const col = collector(cfg.pfx + 'a');
  return fillTo(col, target, () => {
    const f = makeFrame(rng, cfg, banks);
    const today = rng() < 0.2 ? ' today' : '';
    col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn}${today}.`, opts: shuffle(rng, ['am', 'is', 'are']), ans: f.subj.beP, why: WHY_BE[f.subj.beP], hint: `${f.subj.en} → ${f.subj.beP}.` });
  }, target * 30);
}
function buildFillNow(rng, cfg, banks, gapT, contrT) {
  const col = collector(cfg.pfx + 'b');
  const items = fillTo(col, gapT, () => {
    const f = makeFrame(rng, cfg, banks);
    col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} עם am / is / are:`, sentence: `${f.subj.en} ___ ${f.compEn}.`, ans: [f.subj.beP], why: WHY_BE[f.subj.beP], hint: `${f.subj.en} → ${f.subj.beP}.` });
  }, gapT * 30);
  const col2 = collector(cfg.pfx + 'bb');
  const contr = fillTo(col2, contrT, () => {
    const f = makeFrame(rng, cfg, banks);
    if (f.subj.beP === 'am' && f.subj.id !== 'I') return;
    const full = `${f.subj.en} ${f.subj.beP}`;
    const short = contract(full);
    if (short === full) return;
    const tail = short.split(' ')[1];
    const wrong = shuffle(rng, ["'s", "'re", "'m"].filter(x => x !== tail)).slice(0, 2);
    col2.add({ t: 'mcq', skill: 'grammar', q: `${cfg.chooseVerb} את הצורה הקצרה: ${f.subj.en} ___ ${f.compEn}.`, opts: shuffle(rng, [tail, ...wrong]), ans: tail, why: `${full} = ${short}.`, hint: `${f.subj.en} + ${f.subj.beP} מתכווץ.` });
  }, contrT * 40);
  return [...items, ...contr];
}
function buildNegNow(rng, cfg, banks, mcqT, gapT) {
  const col = collector(cfg.pfx + 'c');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks);
    const ans = negFormP(f.subj);
    const others = ["isn't", "aren't", 'am not'].filter(x => x !== ans);
    col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn}. (שלילה)`, opts: shuffle(rng, [ans, ...others.slice(0, 2)]), ans, why: `${f.subj.en} → ${f.subj.beP} → שלילה: ${ans}.`, hint: `${f.subj.beP} + not.` });
  }, mcqT * 30);
  const col2 = collector(cfg.pfx + 'cc');
  const b = fillTo(col2, gapT, () => {
    const f = makeFrame(rng, cfg, banks);
    col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} בצורת השלילה (isn't / aren't / am not):`, sentence: `${f.subj.en} ___ ${f.compEn}.`, ans: [negFormP(f.subj), f.subj.beP + ' not'], why: `שלילה: ${f.subj.en} ${negFormP(f.subj)}.`, hint: `${f.subj.beP} + not.` });
  }, gapT * 30);
  return [...a, ...b];
}
function buildQuestionsNow(rng, cfg, banks, mcqT, scrT, shortT) {
  const col = collector(cfg.pfx + 'd');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks);
    const stmt = sentNow(f);
    const q = questNow(f);
    const wrong1 = stmt.replace('.', '?');
    const wrong2 = f.subj.beP === 'is' || f.subj.beP === 'are' ? `Does ${f.subj.mid} ${f.compEn}?` : `Do ${f.subj.mid} ${f.compEn}?`;
    col.add({ t: 'mcq', skill: 'grammar', q: `"${stmt}" — ${cfg.chooseVerb} את השאלה הנכונה:`, opts: shuffle(rng, [q, wrong1, wrong2]), ans: q, why: `בשאלה הפועל be עובר להתחלה: ${q}`, hint: `מתחילים ב-${cap(f.subj.beP)}.` });
  }, mcqT * 30);
  const col2 = collector(cfg.pfx + 'dd');
  const b = fillTo(col2, scrT, () => {
    const f = makeFrame(rng, cfg, banks);
    const q = questNow(f);
    col2.add({ t: 'scr', skill: 'grammar', q: `${cfg.orderVerb} את המילים לשאלה:`, sentence: q, ans: [q], why: `${cap(f.subj.beP)} + ${f.subj.mid} + ${f.compEn}.`, hint: `מתחילים ב-${cap(f.subj.beP)}.` });
  }, scrT * 30);
  const col3 = collector(cfg.pfx + 'ddd');
  const c = fillTo(col3, shortT, () => {
    const f = makeFrame(rng, cfg, banks);
    const q = questNow(f);
    const yes = rng() < 0.5;
    const ans = shortAns(f.subj, yes);
    const a = answerSubj(f.subj);
    const wrongForm = a.beP === 'am' ? 'is' : a.beP === 'is' ? 'are' : 'is';
    const wrong1 = yes ? `Yes, ${a.mid} ${wrongForm}.` : `No, ${a.mid} ${wrongForm === 'is' ? "isn't" : "aren't"}.`;
    const wrong2 = yes ? `Yes, ${a.mid} does.` : `No, ${a.mid} doesn't.`;
    if (wrong1 === ans || wrong2 === ans) return;
    col3.add({ t: 'mcq', skill: 'grammar', q: `${q} — ${cfg.chooseVerb} תשובה קצרה נכונה:`, opts: shuffle(rng, [ans, wrong1, wrong2]), ans, why: `תשובה קצרה עם be: ${ans}`, hint: `עונים בגוף המתאים (you ← I).` });
  }, shortT * 30);
  return [...a, ...b, ...c];
}
function buildWh(rng, cfg, banks, whGapT, beGapT, typeT) {
  const whFrames = [
    { wh: 'Where', he: 'איפה', make: (f) => `___ ${f.subj.beP} ${f.subj.mid}?`, ans: 'Where' },
    { wh: 'Who', he: 'מי', make: (f) => `___ ${f.subj.beP} ${f.subj.mid}?`, ans: 'Who' },
    { wh: 'What', he: 'מה', make: (f) => `___ ${f.subj.beP} ${f.compEn === undefined ? '' : 'it'}?`, ans: 'What', itOnly: true },
  ];
  const col = collector(cfg.pfx + 'e');
  const a = fillTo(col, whGapT, () => {
    const f = makeFrame(rng, cfg, banks);
    const kind = Math.floor(rng() * (cfg.grade === 7 ? 6 : 4));
    if (kind === 0) { if (f.compKind !== 'place') return; col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} במילת השאלה (איפה):`, sentence: `___ ${f.subj.beP} ${f.subj.mid} ${f.compEn}?`, ans: ['Where'], why: 'איפה = Where.', hint: 'מתחילה ב-W.' }); }
    else if (kind === 1) { if (f.subj.kind !== 'person') return; col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} במילת השאלה (מי):`, sentence: `___ ${f.subj.beP} ${f.subj.mid}?`, ans: ['Who'], why: 'מי = Who.', hint: 'מתחילה ב-W.' }); }
    else if (kind === 2) { if (f.subj.kind !== 'person' && f.subj.en !== 'The dog' && f.subj.en !== 'The cat') return; col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb}: ___ old ${f.subj.beP} ${f.subj.mid}?`, sentence: '', ans: ['How'], why: 'בן/בת כמה = How old.', hint: 'How old.' }); }
    else if (kind === 3) col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} במילת השאלה (מה):`, sentence: `___ is it?`, ans: ['What'], why: 'מה = What.', hint: 'מתחילה ב-W.' });
    else if (kind === 4) { if (!['The test', 'The lesson', 'The game', 'The film'].includes(f.subj.en)) return; col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} במילת השאלה (מתי):`, sentence: `___ ${f.subj.beP} ${f.subj.mid}?`, ans: ['When'], why: 'מתי = When.', hint: 'מתחילה ב-W.' }); }
    else { if (f.subj.kind !== 'person' || f.compKind !== 'adj') return; col.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} במילת השאלה (למה):`, sentence: `___ ${f.subj.beP} ${f.subj.mid} ${f.compEn}?`, ans: ['Why'], why: 'למה = Why.', hint: 'מתחילה ב-W.' }); }
  }, whGapT * 40);
  // fix items where sentence was placed in q by mistake for kind 2
  for (const it of a) { if (!it.sentence && it.q.includes('___')) { it.sentence = it.q.replace(/^.*?: /, ''); it.q = `${cfg.completeVerb} במילת השאלה:`; } }
  const col2 = collector(cfg.pfx + 'ee');
  const b = fillTo(col2, beGapT, () => {
    const f = makeFrame(rng, cfg, banks);
    const wh = rng() < 0.5 ? 'Where' : 'Who';
    if (wh === 'Where' && f.compKind !== 'place') return;
    if (wh === 'Who' && f.subj.kind !== 'person') return;
    const sentence = wh === 'Where' ? `Where ___ ${f.subj.mid} ${f.compEn}?` : `Who ___ ${f.subj.mid}?`;
    col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} עם am / is / are:`, sentence, ans: [f.subj.beP], why: WHY_BE[f.subj.beP], hint: `${f.subj.en} → ${f.subj.beP}.` });
  }, beGapT * 30);
  const col3 = collector(cfg.pfx + 'eee');
  const c = fillTo(col3, typeT, () => {
    const f = makeFrame(rng, cfg, banks);
    const kind = Math.floor(rng() * 3);
    if (kind === 0) {
      const he = `איפה ${f.subj.he}?`;
      const en = `Where ${f.subj.beP} ${f.subj.mid}?`;
      col3.add({ t: 'type', skill: 'grammar', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en, hint: 'Where + be.' });
    } else if (kind === 1) {
      if (f.subj.kind !== 'person') return;
      const he = `מי ${f.subj.he}?`;
      const en = `Who ${f.subj.beP} ${f.subj.mid}?`;
      col3.add({ t: 'type', skill: 'grammar', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en, hint: 'Who + be.' });
    } else {
      if (f.subj.kind !== 'person' && f.subj.en !== 'The dog' && f.subj.en !== 'The cat') return;
      const g = subjGender(f.subj, cfg);
      const oldHe = g === 'f' ? 'בת כמה' : g === 'mp' || g === 'fp' ? 'בני כמה' : 'בן כמה';
      const he = `${oldHe} ${f.subj.he}?`;
      const en = `How old ${f.subj.beP} ${f.subj.mid}?`;
      col3.add({ t: 'type', skill: 'grammar', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en, hint: 'How old + be.' });
    }
  }, typeT * 30);
  return [...a, ...b, ...c];
}
function buildPast(rng, cfg, banks, mcqT, gapT) {
  const col = collector(cfg.pfx + 'f');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.past[Math.floor(rng() * banks.past.length)];
    col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, opts: shuffle(rng, ['was', 'were', f.subj.beP]), ans: f.subj.bePast, why: WHY_BE[f.subj.bePast] + ` (${f.time.en})`, hint: `${f.time.en} → עבר.` });
  }, mcqT * 30);
  const col2 = collector(cfg.pfx + 'ff');
  const b = fillTo(col2, gapT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.past[Math.floor(rng() * banks.past.length)];
    col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} עם was / were:`, sentence: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, ans: [f.subj.bePast], why: WHY_BE[f.subj.bePast], hint: `${f.subj.en} → ${f.subj.bePast}.` });
  }, gapT * 30);
  return [...a, ...b];
}
function buildPastNegQ(rng, cfg, banks, mcqT, gapT, scrT) {
  const col = collector(cfg.pfx + 'g');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.past[Math.floor(rng() * banks.past.length)];
    const ans = negFormPast(f.subj);
    col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} ${f.time.en}. (שלילה בעבר)`, opts: shuffle(rng, [ans, ans === "wasn't" ? "weren't" : "wasn't", f.subj.beP]), ans, why: `שלילה בעבר: ${ans}.`, hint: `${f.subj.bePast} + not.` });
  }, mcqT * 30);
  const col2 = collector(cfg.pfx + 'gg');
  const b = fillTo(col2, gapT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.past[Math.floor(rng() * banks.past.length)];
    col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} עם was / were (שאלה בעבר):`, sentence: `___ ${f.subj.mid} ${f.compEn} ${f.time.en}?`, ans: [cap(f.subj.bePast)], why: `שאלה בעבר מתחילה ב-${cap(f.subj.bePast)}.`, hint: `${f.subj.en} → ${f.subj.bePast}.` });
  }, gapT * 30);
  const col3 = collector(cfg.pfx + 'ggg');
  const c = fillTo(col3, scrT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.past[Math.floor(rng() * banks.past.length)];
    const q = questPast(f, f.time);
    col3.add({ t: 'scr', skill: 'grammar', q: `${cfg.orderVerb} את המילים לשאלה בעבר:`, sentence: q, ans: [q], why: `${cap(f.subj.bePast)} + ${f.subj.mid} + ...`, hint: `מתחילים ב-${cap(f.subj.bePast)}.` });
  }, scrT * 30);
  return [...a, ...b, ...c];
}
function buildFuture(rng, cfg, banks, mcqT, gapT, typeT) {
  const col = collector(cfg.pfx + 'h');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.fut[Math.floor(rng() * banks.fut.length)];
    col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, opts: shuffle(rng, ['will be', f.subj.beP, f.subj.bePast]), ans: 'will be', why: `${f.time.en} → עתיד: will be.`, hint: 'will be.' });
  }, mcqT * 30);
  const col2 = collector(cfg.pfx + 'hh');
  const b = fillTo(col2, gapT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.fut[Math.floor(rng() * banks.fut.length)];
    if (rng() < 0.5) col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} עם will be:`, sentence: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, ans: ['will be'], why: 'עתיד: will be.', hint: 'will be.' });
    else col2.add({ t: 'gap', skill: 'grammar', q: `${cfg.completeVerb} (שאלה בעתיד):`, sentence: `___ ${f.subj.mid} be ${f.compEn} ${f.time.en}?`, ans: ['Will'], why: 'שאלה בעתיד מתחילה ב-Will.', hint: 'Will.' });
  }, gapT * 30);
  const col3 = collector(cfg.pfx + 'hhh');
  const c = fillTo(col3, typeT, () => {
    const f = makeFrame(rng, cfg, banks); f.time = banks.fut[Math.floor(rng() * banks.fut.length)];
    const he = sentFutHe(f, f.time);
    const en = sentFut(f, f.time).replace(/\.$/, '');
    col3.add({ t: 'type', skill: 'grammar', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: 'will be.' });
  }, typeT * 30);
  return [...a, ...b, ...c];
}

function buildTranslateNow(rng, cfg, banks, target) {
  const col = collector(cfg.pfx + 'i');
  return fillTo(col, target, () => {
    const f = makeFrame(rng, cfg, banks);
    const roll = rng();
    if (roll < 0.55) {
      const today = f.compKind === 'adj' && rng() < 0.3;
      const he = sentNowHe(f, cfg) + (today ? ' היום' : '');
      const en = sentNow(f).replace(/\.$/, '') + (today ? ' today' : '');
      col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: `${f.subj.en} → ${f.subj.beP}.` });
    } else if (roll < 0.8) {
      const he = sentNowHe(f, cfg, true);
      const en = `${f.subj.en} ${negFullP(f.subj)} ${f.compEn}`;
      col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: `${f.subj.beP} + not.` });
    } else {
      const he = `${f.subj.he} ${f.compHe}?`;
      const en = questNow(f).replace(/\?$/, '');
      col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en + '?', hint: `מתחילים ב-${cap(f.subj.beP)}.` });
    }
  }, target * 40);
}
function buildTranslateMix(rng, cfg, banks, target) {
  const col = collector(cfg.pfx + 'j');
  return fillTo(col, target, () => {
    const f = makeFrame(rng, cfg, banks);
    const roll = rng();
    const pastBias = cfg.grade === 7 ? 0.45 : 0.3;
    if (roll < pastBias) {
      f.time = banks.past[Math.floor(rng() * banks.past.length)];
      if (rng() < 0.3) {
        const he = `${f.subj.he} ${f.subj.hePast} ${f.compHe} ${f.time.he}?`;
        const en = questPast(f, f.time).replace(/\?$/, '');
        col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en + '?', hint: `${cap(f.subj.bePast)} + subject.` });
      } else if (rng() < 0.35) {
        const he = `${f.subj.he} לא ${f.subj.hePast} ${f.compHe} ${f.time.he}`;
        const en = sentPastNeg(f, f.time).replace(/\.$/, '');
        col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: negFormPast(f.subj) + '.' });
      } else {
        const he = sentPastHe(f, f.time);
        const en = sentPast(f, f.time).replace(/\.$/, '');
        col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: `${f.subj.en} → ${f.subj.bePast}.` });
      }
    } else if (roll < pastBias + (cfg.grade === 7 ? 0.3 : 0.2)) {
      f.time = banks.fut[Math.floor(rng() * banks.fut.length)];
      if (rng() < 0.3) {
        const he = `${f.subj.he} ${f.subj.heFut} ${f.compHe} ${f.time.he}?`;
        const en = questFut(f, f.time).replace(/\?$/, '');
        col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: [en], why: en + '?', hint: 'Will + subject + be.' });
      } else {
        const he = sentFutHe(f, f.time);
        const en = sentFut(f, f.time).replace(/\.$/, '');
        col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: 'will be.' });
      }
    } else {
      const today = rng() < 0.25;
      const he = sentNowHe(f, cfg) + (today ? ' היום' : '');
      const en = sentNow(f).replace(/\.$/, '') + (today ? ' today' : '');
      col.add({ t: 'type', skill: 'translation', q: `${cfg.trVerb} לאנגלית: "${he}"`, ans: variants(en), why: en + '.', hint: `${f.subj.en} → ${f.subj.beP}.` });
    }
  }, target * 40);
}
function buildTalk(rng, cfg, banks, mcqT, scrT, gapT) {
  const col = collector(cfg.pfx + 'k');
  const a = fillTo(col, mcqT, () => {
    const f = makeFrame(rng, cfg, banks);
    const kind = Math.floor(rng() * 5);
    if (kind === 0) { // Where is X? -> X is <place>
      if (f.compKind !== 'place') return;
      const q = `Where ${f.subj.beP} ${f.subj.mid}?`;
      const ans = `${f.subj.en} ${f.subj.beP} ${f.compEn}.`;
      const wrong1 = `${f.subj.en} ${f.subj.beP === 'is' ? 'are' : 'is'} ${f.compEn}.`;
      const wrong2 = `${f.subj.en} ${f.subj.beP} happy.`;
      col.add({ t: 'mcq', skill: 'conversation', q: `"${q}" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, [ans, wrong1, wrong2]), ans, why: ans, hint: `${f.subj.en} → ${f.subj.beP}.` });
    } else if (kind === 1) { // yes-no -> short answer (person flips in dialogue)
      const q = questNow(f);
      const yes = rng() < 0.5;
      const ans = shortAns(f.subj, yes);
      const a = answerSubj(f.subj);
      const wrong1 = yes ? `Yes, ${a.mid} does.` : `No, ${a.mid} doesn't.`;
      const wrongForm = a.beP === 'am' ? 'is' : a.beP === 'is' ? 'are' : 'is';
      const wrong2 = yes ? `Yes, ${a.mid} ${wrongForm}.` : `No, ${a.mid} ${wrongForm === 'is' ? "isn't" : "aren't"}.`;
      if (wrong1 === ans || wrong2 === ans) return;
      col.add({ t: 'mcq', skill: 'conversation', q: `"${q}" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, [ans, wrong1, wrong2]), ans, why: ans, hint: 'תשובה קצרה עם be.' });
    } else if (kind === 2) { // Who is she? -> She is a teacher (noun complements only)
      if (f.compKind !== 'noun') return;
      const q = `Who ${f.subj.beP} ${f.subj.mid}?`;
      const ans = `${f.subj.en} ${f.subj.beP} ${f.compEn}.`;
      const wrong1 = `${f.subj.en} ${f.subj.beP} in the park.` === ans ? `${f.subj.en} ${f.subj.beP} happy.` : `${f.subj.en} ${f.subj.beP} in the park.`;
      const wrong2 = `${f.subj.en} ${f.subj.beP === 'is' ? 'are' : 'is'} ${f.compEn}.`;
      if (wrong1 === ans) return;
      col.add({ t: 'mcq', skill: 'conversation', q: `"${q}" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, [ans, wrong1, wrong2]), ans, why: ans, hint: `${f.subj.en} → ${f.subj.beP}.` });
    } else if (kind === 3) { // How are you?
      const who = ['I', 'you'][Math.floor(rng() * 2)];
      if (who === 'I') {
        col.add({ t: 'mcq', skill: 'conversation', q: `"How are you?" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, ['I am fine, thank you.', 'I is fine, thank you.', 'I am a student.']), ans: 'I am fine, thank you.', why: 'I am fine, thank you.', hint: 'I → am.' });
      } else {
        const ans = cfg.selfG === 'f' ? 'I am fine, thank you.' : 'I am fine, thank you.';
        col.add({ t: 'mcq', skill: 'conversation', q: `"How are you?" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, [ans, 'I are fine, thank you.', 'Yes, I am.']), ans, why: ans, hint: 'I → am.' });
      }
    } else { // Was/Were ...? -> short answer past
      f.time = banks.past[Math.floor(rng() * banks.past.length)];
      const q = questPast(f, f.time);
      const yes = rng() < 0.5;
      const ans = shortAnsPast(f.subj, yes);
      const a = answerSubj(f.subj);
      const wrong1 = yes ? `Yes, ${a.mid} ${a.bePast === 'was' ? 'were' : 'was'}.` : `No, ${a.mid} ${a.bePast === 'was' ? "weren't" : "wasn't"}.`;
      const wrong2 = yes ? `Yes, ${a.mid} did.` : `No, ${a.mid} didn't.`;
      if (wrong1 === ans || wrong2 === ans) return;
      col.add({ t: 'mcq', skill: 'conversation', q: `"${q}" — ${cfg.chooseVerb} את התשובה הנכונה:`, opts: shuffle(rng, [ans, wrong1, wrong2]), ans, why: ans, hint: 'תשובה קצרה בעבר.' });
    }
  }, mcqT * 40);
  const col2 = collector(cfg.pfx + 'kk');
  const b = fillTo(col2, scrT, () => {
    const f = makeFrame(rng, cfg, banks);
    const s = sentNow(f);
    col2.add({ t: 'scr', skill: 'conversation', q: `${cfg.orderVerb} את המילים לתשובה מלאה:`, sentence: s, ans: [s], why: s, hint: `מתחילים ב-${f.subj.en}.` });
  }, scrT * 30);
  const col3 = collector(cfg.pfx + 'kkk');
  const c = fillTo(col3, gapT, () => {
    const f = makeFrame(rng, cfg, banks);
    col3.add({ t: 'gap', skill: 'conversation', q: `${cfg.completeVerb} את התשובה:`, sentence: `${f.subj.en} ___ ${f.compEn}.`, ans: [f.subj.beP], why: WHY_BE[f.subj.beP], hint: `${f.subj.en} → ${f.subj.beP}.` });
  }, gapT * 30);
  return [...a, ...b, ...c];
}
function buildReview(rng, cfg, banks, target) {
  const col = collector(cfg.pfx + 'r');
  return fillTo(col, target, () => {
    const f = makeFrame(rng, cfg, banks);
    const kind = Math.floor(rng() * 4);
    if (kind === 0) {
      col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} today.`, opts: shuffle(rng, ['am', 'is', 'are'].includes(f.subj.beP) ? [f.subj.beP, f.subj.bePast, 'will be'] : [f.subj.beP, f.subj.bePast, 'will be']), ans: f.subj.beP, why: `today → הווה: ${f.subj.beP}.`, hint: 'today → עכשיו.' });
    } else if (kind === 1) {
      f.time = banks.past[Math.floor(rng() * banks.past.length)];
      col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, opts: shuffle(rng, [f.subj.bePast, f.subj.beP, 'will be']), ans: f.subj.bePast, why: `${f.time.en} → עבר: ${f.subj.bePast}.`, hint: `${f.time.en} → was/were.` });
    } else if (kind === 2) {
      f.time = banks.fut[Math.floor(rng() * banks.fut.length)];
      col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn} ${f.time.en}.`, opts: shuffle(rng, ['will be', f.subj.beP, f.subj.bePast]), ans: 'will be', why: `${f.time.en} → עתיד: will be.`, hint: 'will be.' });
    } else {
      const neg = negFormP(f.subj);
      const others = ["isn't", "aren't", 'am not'].filter(x => x !== neg);
      col.add({ t: 'mcq', skill: 'grammar', q: `${f.subj.en} ___ ${f.compEn}. (שלילה)`, opts: shuffle(rng, [neg, ...others.slice(0, 2)]), ans: neg, why: `שלילה: ${neg}.`, hint: `${f.subj.beP} + not.` });
    }
  }, target * 40);
}

// ---------- handcrafted extras (exam-vocab recycling) ----------
const EXTRAS = {
  HADAR: {
    'translate-now': [
      { t: 'type', skill: 'translation', q: 'תרגמי לאנגלית: "קו המשווה חם"', ans: ['The equator is hot'], why: 'The equator is hot.', hint: 'The equator → is.' },
      { t: 'type', skill: 'translation', q: 'תרגמי לאנגלית: "הכתב רציני"', ans: ['The reporter is serious'], why: 'The reporter is serious.', hint: 'The reporter → is.' },
      { t: 'type', skill: 'translation', q: 'תרגמי לאנגלית: "אני מודאגת מהמבחן"', ans: ['I am worried about the test', "I'm worried about the test"], why: 'I am worried about the test.', hint: 'I → am.' },
    ],
    'wh': [
      { t: 'type', skill: 'grammar', q: 'תרגמי לאנגלית: "מתי המבחן?"', ans: ['When is the test'], why: 'When is the test?', hint: 'When + is.' },
      { t: 'type', skill: 'grammar', q: 'תרגמי לאנגלית: "למה את מאחרת?"', ans: ['Why are you late'], why: 'Why are you late?', hint: 'Why + are.' },
    ],
    'talk': [
      { t: 'mcq', skill: 'conversation', q: '"Is the Nile longer than this river?" — בחרי את התשובה הנכונה:', opts: ['Yes, it is.', 'Yes, it are.', 'Yes, it does.'], ans: 'Yes, it is.', why: 'Yes, it is.', hint: 'it → is.' },
      { t: 'mcq', skill: 'conversation', q: '"Are you ready for the test?" — בחרי את התשובה הנכונה:', opts: ['Yes, I am.', 'Yes, I are.', 'Yes, I do.'], ans: 'Yes, I am.', why: 'Yes, I am.', hint: 'I → am.' },
    ],
  },
  MAAYAN: {
    'translate-now': [
      { t: 'type', skill: 'translation', q: 'תרגם לאנגלית: "השמש חמה היום"', ans: ['The sun is hot today'], why: 'The sun is hot today.', hint: 'The sun → is.' },
      { t: 'type', skill: 'translation', q: 'תרגם לאנגלית: "החתול שחור"', ans: ['The cat is black'], why: 'The cat is black.', hint: 'The cat → is.' },
      { t: 'type', skill: 'translation', q: 'תרגם לאנגלית: "הכדור אדום"', ans: ['The ball is red'], why: 'The ball is red.', hint: 'The ball → is.' },
      { t: 'type', skill: 'translation', q: 'תרגם לאנגלית: "אנחנו משפחה שמחה"', ans: ['We are a happy family'], why: 'We are a happy family.', hint: 'We → are.' },
    ],
    'talk': [
      { t: 'mcq', skill: 'conversation', q: '"Is the dog in the garden?" — בחר את התשובה הנכונה:', opts: ['Yes, it is.', 'Yes, it are.', 'Yes, it does.'], ans: 'Yes, it is.', why: 'Yes, it is.', hint: 'it → is.' },
    ],
  },
};

const FORMS_TABLE = [
  { en: 'I am', he: 'אני', posHe: 'הווה', ex: 'I am happy.' },
  { en: 'you are', he: 'אתה / את', posHe: 'הווה', ex: 'You are ready.' },
  { en: 'he is', he: 'הוא', posHe: 'הווה', ex: 'He is a teacher.' },
  { en: 'she is', he: 'היא', posHe: 'הווה', ex: 'She is at home.' },
  { en: 'it is', he: 'זה', posHe: 'הווה', ex: 'It is hot today.' },
  { en: 'we are', he: 'אנחנו', posHe: 'הווה', ex: 'We are students.' },
  { en: 'they are', he: 'הם / הן', posHe: 'הווה', ex: 'They are in the park.' },
  { en: 'I was', he: 'אני הייתי', posHe: 'עבר', ex: 'I was tired yesterday.' },
  { en: 'you were', he: 'אתה היית', posHe: 'עבר', ex: 'You were late yesterday.' },
  { en: 'he was / she was', he: 'הוא היה / היא הייתה', posHe: 'עבר', ex: 'She was at school.' },
  { en: 'we were / they were', he: 'היינו / היו', posHe: 'עבר', ex: 'They were happy.' },
  { en: 'will be', he: 'יהיה (עתיד)', posHe: 'עתיד', ex: 'Tomorrow I will be at home.' },
];

// ---------- student assembly ----------
function buildStudent(cfg, sectionsSpec) {
  const rng = mulberry32(cfg.seed);
  const banks = banksFor(cfg);
  const sections = [];
  let xi = 0;
  for (const spec of sectionsSpec) {
    let items = spec.build(rng, cfg, banks);
    const extras = (EXTRAS[cfg.key] && EXTRAS[cfg.key][spec.id]) || [];
    for (const ex of extras) { xi += 1; items.push({ id: cfg.pfx + 'x' + xi, ...ex }); }
    sections.push({ id: spec.id, titleHe: spec.titleHe, descHe: spec.descHe, ...(spec.isMock ? { isMock: true } : {}), exercises: items });
  }
  const totalExercises = sections.reduce((s, x) => s + x.exercises.length, 0);
  const mock = sections.find(s => s.isMock);
  return {
    studentKey: cfg.key,
    lessonDate: '2026-12-28',
    kind: 'convo',
    titleHe: cfg.titleHe,
    words: FORMS_TABLE,
    sections,
    totalExercises,
    mockCount: mock ? mock.exercises.length : 0,
    studySummary: {
      titleHe: 'הפועל be — כל הצורות',
      points: cfg.summaryPoints,
    },
  };
}

const HADAR_CFG = {
  key: 'HADAR', pfx: 'hc', grade: 7, selfG: 'f', seed: 20261228,
  trVerb: 'תרגמי', orderVerb: 'סדרי', chooseVerb: 'בחרי', writeVerb: 'כתבי', completeVerb: 'השלימי',
  titleHe: 'שיעור שיחה: הפועל be בכל הזמנים',
  summaryPoints: [
    'הווה: I am · you/we/they are · he/she/it is. שלילה: am not / isn\'t / aren\'t.',
    'שאלת כן/לא: מעבירים את be להתחלה — Is she...? Are they...? תשובה קצרה: Yes, she is. / No, they aren\'t.',
    'שאלות מידע: Where is...? Who is...? How old are you? When is the test? Why are you late?',
    'עבר: was (יחיד) / were (רבים). עתיד: will be לכולם.',
  ],
};
const MAAYAN_CFG = {
  key: 'MAAYAN', pfx: 'mc', grade: 5, selfG: 'm', seed: 20261229,
  trVerb: 'תרגם', orderVerb: 'סדר', chooseVerb: 'בחר', writeVerb: 'כתוב', completeVerb: 'השלם',
  titleHe: 'שיעור שיחה: הפועל be — מדברים אנגלית',
  summaryPoints: [
    'הווה: I am · you/we/they are · he/she/it is. שלילה: am not / isn\'t / aren\'t.',
    'שאלת כן/לא: מעבירים את be להתחלה — Is he...? Are you...? תשובה קצרה: Yes, I am. / No, he isn\'t.',
    'שאלות מידע: Where is...? Who is...? How old are you?',
    'עבר: was (יחיד) / were (רבים). עתיד: will be לכולם.',
  ],
};

const hadar = buildStudent(HADAR_CFG, [
  { id: 'now-choose', titleHe: 'שלב 1 · מזהים: am / is / are', descHe: 'בוחרים את צורת be הנכונה — אנשים, משפחה, בית ספר, רגשות, מקומות ומזג אוויר', build: (r, c, b) => buildChooseNow(r, c, b, 40) },
  { id: 'now-fill', titleHe: 'שלב 2 · משלימים: am / is / are וצורות קצרות', descHe: 'משלימים את צורת be החסרה, וגם צורות קצרות כמו I\'m ו-She\'s', build: (r, c, b) => buildFillNow(r, c, b, 30, 10) },
  { id: 'not-now', titleHe: 'שלב 3 · שלילה בהווה', descHe: 'isn\'t / aren\'t / am not — אומרים מה לא נכון', build: (r, c, b) => buildNegNow(r, c, b, 20, 16) },
  { id: 'questions-now', titleHe: 'שלב 4 · שאלות כן/לא ותשובות קצרות', descHe: 'בונים שאלות עם be ועונים Yes, I am. / No, she isn\'t.', build: (r, c, b) => buildQuestionsNow(r, c, b, 16, 12, 14) },
  { id: 'wh', titleHe: 'שלב 5 · שאלות מידע', descHe: 'Where / Who / What / How old / When / Why + be', build: (r, c, b) => buildWh(r, c, b, 14, 10, 12) },
  { id: 'past', titleHe: 'שלב 6 · עבר: was / were', descHe: 'מה היה אתמול? משפטי עבר עם סמני זמן', build: (r, c, b) => buildPast(r, c, b, 18, 18) },
  { id: 'past-neg-q', titleHe: 'שלב 7 · עבר: שלילה ושאלות', descHe: 'wasn\'t / weren\'t ושאלות Was she...? Were they...?', build: (r, c, b) => buildPastNegQ(r, c, b, 12, 10, 10) },
  { id: 'future', titleHe: 'שלב 8 · עתיד: will be', descHe: 'מה יהיה מחר? will be לכולם + שאלות Will you be...?', build: (r, c, b) => buildFuture(r, c, b, 12, 10, 10) },
  { id: 'translate-now', titleHe: 'שלב 9 · מתרגמים: הווה', descHe: 'משפטים בעברית — מתרגמים לאנגלית עם be בהווה, כולל שלילה ושאלות', build: (r, c, b) => buildTranslateNow(r, c, b, 44) },
  { id: 'translate-mix', titleHe: 'שלב 10 · מתרגמים: עבר ועתיד', descHe: 'משפטים בעברית בכל הזמנים — was/were, will be, שאלות ושלילה', build: (r, c, b) => buildTranslateMix(r, c, b, 44) },
  { id: 'talk', titleHe: 'שלב 11 · שיחה: עונים תשובות מלאות', descHe: 'שאלות שיחה אמיתיות — בוחרים ובונים תשובות מלאות ונכונות', build: (r, c, b) => buildTalk(r, c, b, 22, 10, 8) },
  { id: 'review', titleHe: 'מבחן דמה · ספירלה: כל הזמנים', descHe: 'ערבוב של כל הצורות: הווה, עבר, עתיד ושלילה', isMock: true, build: (r, c, b) => buildReview(r, c, b, 30) },
]);
const maayan = buildStudent(MAAYAN_CFG, [
  { id: 'now-choose', titleHe: 'שלב 1 · מזהים: am / is / are', descHe: 'בוחרים את צורת be הנכונה — משפחה, בית ספר, חיות, צבעים ורגשות', build: (r, c, b) => buildChooseNow(r, c, b, 30) },
  { id: 'now-fill', titleHe: 'שלב 2 · משלימים: am / is / are וצורות קצרות', descHe: 'משלימים את הצורה החסרה, וגם I\'m / He\'s / We\'re', build: (r, c, b) => buildFillNow(r, c, b, 24, 6) },
  { id: 'not-now', titleHe: 'שלב 3 · שלילה בהווה', descHe: 'isn\'t / aren\'t / am not', build: (r, c, b) => buildNegNow(r, c, b, 14, 12) },
  { id: 'questions-now', titleHe: 'שלב 4 · שאלות כן/לא ותשובות קצרות', descHe: 'Is he...? Are they...? ועונים Yes, he is. / No, I am not.', build: (r, c, b) => buildQuestionsNow(r, c, b, 12, 8, 10) },
  { id: 'wh', titleHe: 'שלב 5 · שאלות מידע', descHe: 'Where / Who / What / How old + be', build: (r, c, b) => buildWh(r, c, b, 10, 8, 6) },
  { id: 'past', titleHe: 'שלב 6 · עבר: was / were', descHe: 'מה היה אתמול? משפטי עבר פשוטים', build: (r, c, b) => buildPast(r, c, b, 14, 12) },
  { id: 'future', titleHe: 'שלב 7 · עתיד: will be', descHe: 'מה יהיה מחר? היכרות ראשונה עם will be', build: (r, c, b) => buildFuture(r, c, b, 10, 8, 0) },
  { id: 'translate-now', titleHe: 'שלב 8 · מתרגמים: הווה', descHe: 'משפטים בעברית — מתרגמים לאנגלית עם be בהווה', build: (r, c, b) => buildTranslateNow(r, c, b, 42) },
  { id: 'translate-mix', titleHe: 'שלב 9 · מתרגמים: גם עבר ועתיד', descHe: 'בעיקר הווה, עם קצת was/were ו-will be', build: (r, c, b) => buildTranslateMix(r, c, b, 32) },
  { id: 'talk', titleHe: 'שלב 10 · שיחה: עונים תשובות מלאות', descHe: 'שאלות שיחה — בוחרים ובונים תשובות מלאות', build: (r, c, b) => buildTalk(r, c, b, 16, 8, 6) },
  { id: 'review', titleHe: 'מבחן דמה · ספירלה: כל הצורות', descHe: 'ערבוב של כל מה שלמדנו', isMock: true, build: (r, c, b) => buildReview(r, c, b, 20) },
]);

// ---------- validation ----------
function validate(name, data) {
  const ids = new Set(); const problems = [];
  for (const sec of data.sections) {
    for (const ex of sec.exercises) {
      if (ids.has(ex.id)) problems.push('dup id ' + ex.id);
      ids.add(ex.id);
      if (ex.t === 'mcq') {
        if (!ex.opts.includes(ex.ans)) problems.push(ex.id + ': mcq ans not in opts');
        if (new Set(ex.opts).size !== ex.opts.length) problems.push(ex.id + ': dup opts');
      }
      if (ex.t === 'gap' && !(ex.sentence || '').includes('___')) problems.push(ex.id + ': gap without ___');
      if (ex.t === 'scr' && (!ex.ans || ex.ans[0] !== ex.sentence)) problems.push(ex.id + ': scr ans mismatch');
      if (ex.t === 'type' && (!ex.ans || !ex.ans.length)) problems.push(ex.id + ': type without ans');
      if (/\b(am|is|are|was|were) (am|is|are|was|were)\b/.test(ex.q || '')) problems.push(ex.id + ': double be in q');
    }
  }
  console.log(name, 'total:', data.totalExercises, data.sections.map(s => `${s.id}:${s.exercises.length}`).join(' '));
  if (problems.length) { console.error(name, 'PROBLEMS:', problems.slice(0, 20)); process.exitCode = 1; }
}
validate('HADAR', hadar);
validate('MAAYAN', maayan);

writeFileSync(join(OUT, 'hadar-convo-prep.js'), `// Lamdaa — Hadar conversation lesson: the verb BE in all tenses (2026-12-28).\n// Generated by scripts/gen-convo-be.mjs — spiral/scaffolded conversational bank.\nwindow.HADAR_CONVO_PREP = ${JSON.stringify(hadar)};\n`);
writeFileSync(join(OUT, 'maayan-convo-prep.js'), `// Lamdaa — Maayan conversation lesson: the verb BE in all tenses (2026-12-28).\n// Generated by scripts/gen-convo-be.mjs — spiral/scaffolded conversational bank.\nwindow.MAAYAN_CONVO_PREP = ${JSON.stringify(maayan)};\n`);
console.log('written.');
