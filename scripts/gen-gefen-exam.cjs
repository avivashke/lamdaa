const fs = require('fs');

const STARRED = new Set(['at night','important','other','perhaps','put','their','use','with','chess','choose','information','race','secret']);

const RAW = [
 {en:'a hundred',he:'מאה',pos:'number',posHe:'מספר'},
 {en:'a lot of',he:'הרבה',pos:'phrase',posHe:'ביטוי'},
 {en:'age',he:'גיל',pos:'noun',posHe:'שם עצם'},
 {en:'also',he:'גם',pos:'adverb',posHe:'תואר הפועל'},
 {en:'always',he:'תמיד',pos:'adverb',posHe:'תואר הפועל'},
 {en:'April',he:'אפריל',pos:'noun',posHe:'שם עצם'},
 {en:'at night',he:'בלילה',pos:'phrase',posHe:'ביטוי',star:true},
 {en:'August',he:'אוגוסט',pos:'noun',posHe:'שם עצם'},
 {en:'beautiful',he:'יפה',pos:'adjective',posHe:'שם תואר'},
 {en:'because',he:'כי / בגלל ש',pos:'conjunction',posHe:' conjunction'},
 {en:'begin',he:'להתחיל',pos:'verb',posHe:'פועל'},
 {en:'best',he:'הטוב ביותר',pos:'adjective',posHe:'שם תואר'},
 {en:'better',he:'טוב יותר',pos:'adjective',posHe:'שם תואר'},
 {en:'birthday',he:'יום הולדת',pos:'noun',posHe:'שם עצם'},
 {en:'break',he:'הפסקה',pos:'noun',posHe:'שם עצם'},
 {en:'but',he:'אבל',pos:'conjunction',posHe:'conjunction'},
 {en:'call',he:'להתקשר / לקרוא',pos:'verb',posHe:'פועל'},
 {en:'closed',he:'סגור',pos:'adjective',posHe:'שם תואר'},
 {en:'cry',he:'לבכות',pos:'verb',posHe:'פועל'},
 {en:'December',he:'דצמבר',pos:'noun',posHe:'שם עצם'},
 {en:'different',he:'שונה',pos:'adjective',posHe:'שם תואר'},
 {en:'eighteen',he:'שמונה עשרה',pos:'number',posHe:'מספר'},
 {en:'eighty',he:'שמונים',pos:'number',posHe:'מספר'},
 {en:'every',he:'כל',pos:'determiner',posHe:'מ determiner'},
 {en:'fast',he:'מהיר',pos:'adjective',posHe:'שם תואר'},
 {en:'February',he:'פברואר',pos:'noun',posHe:'שם עצם'},
 {en:'fifteen',he:'חמש עשרה',pos:'number',posHe:'מספר'},
 {en:'fifty',he:'חמישים',pos:'number',posHe:'מספר'},
 {en:'find',he:'למצוא',pos:'verb',posHe:'פועל'},
 {en:'first',he:'ראשון',pos:'adjective',posHe:'שם תואר'},
 {en:'flower',he:'פרח',pos:'noun',posHe:'שם עצם'},
 {en:'for',he:'עבור',pos:'preposition',posHe:'מילת יחס'},
 {en:'forty',he:'ארבעים',pos:'number',posHe:'מספר'},
 {en:'fourteen',he:'ארבע עשרה',pos:'number',posHe:'מספר'},
 {en:'give',he:'לתת',pos:'verb',posHe:'פועל'},
 {en:'hard',he:'קשה',pos:'adjective',posHe:'שם תואר'},
 {en:'help',he:'עזרה / לעזור',pos:'verb',posHe:' verb'},
 {en:"I'm sorry.",he:'אני מצטער.',pos:'phrase',posHe:'ביטוי'},
 {en:'idea',he:'רעיון',pos:'noun',posHe:'שם עצם'},
 {en:'if',he:'אם',pos:'conjunction',posHe:'conjunction'},
 {en:'important',he:'חשוב',pos:'adjective',posHe:'שם תואר',star:true},
 {en:'into',he:'אל תוך',pos:'preposition',posHe:'מילת יחס'},
 {en:'January',he:'ינואר',pos:'noun',posHe:'שם עצם'},
 {en:'July',he:'יולי',pos:'noun',posHe:'שם עצם'},
 {en:'June',he:'יוני',pos:'noun',posHe:'שם עצם'},
 {en:'kid',he:'ילד',pos:'noun',posHe:'שם עצם'},
 {en:'learn',he:'ללמוד',pos:'verb',posHe:'פועל'},
 {en:'like',he:'לאהוב / כמו',pos:'verb',posHe:' verb'},
 {en:'March',he:'מרץ',pos:'noun',posHe:'שם עצם'},
 {en:'May',he:'מאי',pos:'noun',posHe:'שם עצם'},
 {en:'money',he:'כסף',pos:'noun',posHe:'שם עצם'},
 {en:'month',he:'חודש',pos:'noun',posHe:'שם עצם'},
 {en:'more',he:'יותר',pos:'adverb',posHe:'תואר הפועל'},
 {en:'near',he:'קרוב',pos:'adjective',posHe:'שם תואר'},
 {en:'next',he:'הבא',pos:'adjective',posHe:'שם תואר'},
 {en:'nice',he:'נחמד',pos:'adjective',posHe:'שם תואר'},
 {en:'nineteen',he:'תשע עשרה',pos:'number',posHe:'מספר'},
 {en:'ninety',he:'תשעים',pos:'number',posHe:'מספר'},
 {en:'November',he:'נובמבר',pos:'noun',posHe:'שם עצם'},
 {en:'now',he:'עכשיו',pos:'adverb',posHe:' adverb'},
 {en:'October',he:'אוקטובר',pos:'noun',posHe:'שם עצם'},
 {en:'old',he:'זקן / ישן',pos:'adjective',posHe:'שם תואר'},
 {en:'other',he:'אחר',pos:'adjective',posHe:'שם תואר',star:true},
 {en:'people',he:'אנשים',pos:'noun',posHe:'שם עצם'},
 {en:'perhaps',he:'אולי',pos:'adverb',posHe:' adverb',star:true},
 {en:'put',he:'לשים',pos:'verb',posHe:' verb',star:true},
 {en:'road',he:'כביש / דרך',pos:'noun',posHe:'שם עצם'},
 {en:'September',he:'ספטמבר',pos:'noun',posHe:'שם עצם'},
 {en:'seventeen',he:'שבע עשרה',pos:'number',posHe:'מספר'},
 {en:'seventy',he:'שבעים',pos:'number',posHe:'מספר'},
 {en:'sick',he:'חולה',pos:'adjective',posHe:'שם תואר'},
 {en:'sixteen',he:'שש עשרה',pos:'number',posHe:'מספר'},
 {en:'sixty',he:'שישים',pos:'number',posHe:'מספר'},
 {en:'special',he:'מיוחד',pos:'adjective',posHe:'שם תואר'},
 {en:'tell a story',he:'לספר סיפור',pos:'phrase',posHe:'ביטוי'},
 {en:'the same',he:'אותו דבר',pos:'phrase',posHe:'ביטוי'},
 {en:'their',he:'שלהם',pos:'determiner',posHe:'determiner',star:true},
 {en:'thirteen',he:'שלוש עשרה',pos:'number',posHe:'מספר'},
 {en:'thirty',he:'שלושים',pos:'number',posHe:'מספר'},
 {en:'time',he:'זמן',pos:'noun',posHe:'שם עצם'},
 {en:'together',he:'יחד',pos:'adverb',posHe:' adverb'},
 {en:'too',he:'גם / יותר מדי',pos:'adverb',posHe:' adverb'},
 {en:'twenty',he:'עשרים',pos:'number',posHe:'מספר'},
 {en:'use',he:'להשתמש',pos:'verb',posHe:' verb',star:true},
 {en:'wait',he:'לחכות',pos:'verb',posHe:' verb'},
 {en:'wash',he:'לרחוץ',pos:'verb',posHe:' verb'},
 {en:'with',he:'עם',pos:'preposition',posHe:'מילת יחס',star:true},
 {en:'year',he:'שנה',pos:'noun',posHe:'שם עצם'},
 {en:'young',he:'צעיר',pos:'adjective',posHe:'שם תואר'},
 {en:'blanket',he:'שמיכה',pos:'noun',posHe:'שם עצם'},
 {en:'brush',he:'מברשת',pos:'noun',posHe:'שם עצם'},
 {en:'chess',he:'שחמט',pos:'noun',posHe:'שם עצם',star:true},
 {en:'choose',he:'לבחור',pos:'verb',posHe:' verb',star:true},
 {en:'hobby',he:'תחביב',pos:'noun',posHe:'שם עצם'},
 {en:'information',he:'מידע',pos:'noun',posHe:'שם עצם',star:true},
 {en:'look for',he:'לחפש',pos:'phrase',posHe:' phrase'},
 {en:'pool',he:'בריכה',pos:'noun',posHe:'שם עצם'},
 {en:'race',he:'מרוץ',pos:'noun',posHe:'שם עצם',star:true},
 {en:'secret',he:'סוד',pos:'noun',posHe:'שם עצם',star:true},
 {en:'take care of',he:'לדאג ל־',pos:'phrase',posHe:' phrase'},
 {en:'team',he:'קבוצה',pos:'noun',posHe:'שם עצם'},
 {en:'toy',he:'צעצוע',pos:'noun',posHe:'שם עצם'},
 {en:'win',he:'לנצח',pos:'verb',posHe:' verb'},
];

const W = RAW.map(w => ({...w, star: !!w.star || STARRED.has(w.en)}));

let n=0; const id=()=> 'gep'+(++n);
const mk=(o)=>Object.assign({id:id()},o);
function shuffle(a){const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b;}

const hePool = W.map(w=>w.he);
const enPool = W.map(w=>w.en);

// 1. word -> Hebrew meaning (mcq)
const vocab = [];
for(const w of W){
  const others = hePool.filter(x=>x!==w.he).sort(()=>Math.random()-0.5).slice(0,3);
  vocab.push(mk({t:'mcq',skill:'vocab',q:`What does "${w.en}" mean?`, opts:shuffle([w.he,...others]), ans:w.he, why:`${w.en} = ${w.he}.`, hint:w.pos}));
}
// starred repetition
for(const w of W.filter(x=>x.star)){
  const others = hePool.filter(x=>x!==w.he).sort(()=>Math.random()-0.5).slice(0,3);
  vocab.push(mk({t:'mcq',skill:'vocab',q:`(★) What does "${w.en}" mean?`, opts:shuffle([w.he,...others]), ans:w.he, why:`${w.en} = ${w.he}.`, hint:w.pos}));
}

// 2. Hebrew -> word (mcq)
const vocabrev = [];
for(const w of W){
  const others = enPool.filter(x=>x!==w.en).sort(()=>Math.random()-0.5).slice(0,3);
  vocabrev.push(mk({t:'mcq',skill:'vocab',q:`How do you say "${w.he}" in English?`, opts:shuffle([w.en,...others]), ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.pos}));
}
for(const w of W.filter(x=>x.star)){
  const others = enPool.filter(x=>x!==w.en).sort(()=>Math.random()-0.5).slice(0,3);
  vocabrev.push(mk({t:'mcq',skill:'vocab',q:`(★) How do you say "${w.he}" in English?`, opts:shuffle([w.en,...others]), ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.pos}));
}

// 3. spelling: type English word from Hebrew
const spelling = [];
for(const w of W){
  spelling.push(mk({t:'fill',skill:'spelling',q:`Spell the English word: ${w.he}`, ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.en[0]+'...'}));
}
for(const w of W.filter(x=>x.star)){
  spelling.push(mk({t:'fill',skill:'spelling',q:`(★) Spell the English word: ${w.he}`, ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.en[0]+'...'}));
}

// 4. use in sentence: fill gap
const sentence = [];
for(const w of W){
  const ex = `I ${w.en} every day.`;
  // simple template
  const q = `Fill the blank with the correct word (${w.he}): "I ___ every day."`;
  sentence.push(mk({t:'fill',skill:'sentence',q, ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.en[0]+'...'}));
}
for(const w of W.filter(x=>x.star)){
  const q = `(★) Fill the blank (${w.he}): "Please ___ it now."`;
  sentence.push(mk({t:'fill',skill:'sentence',q, ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.en[0]+'...'}));
}

// mock exam mixed
const mock = [];
const all = [...vocab.slice(0,15), ...vocabrev.slice(0,15), ...spelling.slice(0,10), ...sentence.slice(0,10)];
for(const e of all){ mock.push(mk({t:e.t,skill:'mixed',q:e.q,opts:e.opts,ans:e.ans,why:e.why,hint:e.hint})); }

const sections = [
 {id:'vocab',titleHe:'אוצר מילים: משמעויות (English → Hebrew)',descHe:'התאמת משמעויות',exercises:vocab},
 {id:'vocabrev',titleHe:'אוצר מילים: מילה בעברית → English',descHe:'התאמת מילים',exercises:vocabrev},
 {id:'spelling',titleHe:'איות (Spelling)',descHe:'כתיבת המילה באנגלית',exercises:spelling},
 {id:'sentence',titleHe:'שימוש במשפט (Use in a sentence)',descHe:'השלמת משפט',exercises:sentence},
 {id:'starred',titleHe:'★ מילים מסומנות — חזרה',descHe:'חזרה על המילים המסומנות',exercises:[
   ...W.filter(x=>x.star).map(w=>mk({t:'mcq',skill:'vocab',q:`(★) What does "${w.en}" mean?`, opts:shuffle([w.he,...hePool.filter(x=>x!==w.he).sort(()=>Math.random()-0.5).slice(0,3)]), ans:w.he, why:`${w.en} = ${w.he}.`, hint:w.pos})),
   ...W.filter(x=>x.star).map(w=>mk({t:'fill',skill:'spelling',q:`(★) Spell: ${w.he}`, ans:w.en, why:`${w.he} = ${w.en}.`, hint:w.en[0]+'...'})),
 ]},
 {id:'mock',titleHe:'מבחן דמה',descHe:'exam format',exercises:mock,isMock:true},
];

const totalExercises = sections.filter(s=>s.id!=='mock').reduce((a,s)=>a+s.exercises.length,0);
const mockCount = mock.length;

const data = {
 studentKey:'GEFEN',
 examDate:'2027-01-01',
 words:W,
 sections,
 totalExercises,
 mockCount,
 studySummary:{titleHe:'סיכום: אוצר מילים Unit 1 (Grade 5)', points:[
  'Words marked ★ get extra practice.',
  'Practice all four skills: meaning, reverse, spelling, and use in a sentence.',
  'Focus on numbers, months, and family words.',
 ]},
};
const out = 'window.GEFEN_EXAM_PREP = ' + JSON.stringify(data) + ';';
fs.writeFileSync('public/gefen-exam-prep.js', out);
console.log('words', W.length, 'starred', W.filter(x=>x.star).length, 'total', totalExercises, 'mock', mockCount, 'sections', sections.map(s=>s.id+':'+s.exercises.length));