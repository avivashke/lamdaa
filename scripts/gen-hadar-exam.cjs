const fs = require('fs');
function shuffle(a){const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b;}
const W = [
 {en:'challenge',he:'אתגר',pos:'noun',posHe:'שם עצם',ex:'Learning a new language is a big challenge.'},
 {en:'compare',he:'להשוות',pos:'verb',posHe:'פועל',ex:'We can compare the two answers.'},
 {en:'dangerous',he:'מסוכן',pos:'adjective',posHe:'שם תואר',ex:'It is dangerous to cross the road without looking.'},
 {en:'depend on',he:'לתלות ב־ / להיות תלוי ב־',pos:'phrase',posHe:'ביטוי (פועל + מילת יחס)',ex:'We depend on our teacher for help.'},
 {en:'equator',he:'קו המשווה',pos:'noun',posHe:'שם עצם',ex:'The weather is hot near the equator.'},
 {en:'especially',he:'במיוחד',pos:'adverb',posHe:'表 תואר הפועל',ex:'I like sports, especially basketball.'},
 {en:'eventually',he:'בסופו של דבר / לבסוף',pos:'adverb',posHe:'表 תואר הפועל',ex:'He studied hard and eventually passed the test.'},
 {en:'experienced',he:'מנוסה / בעל ניסיון',pos:'adjective',posHe:'表 שם תואר',ex:'The experienced guide knew the way.'},
 {en:'field',he:'שדה / תחום',pos:'noun',posHe:'表 שם עצם',ex:'The children played in the field.'},
 {en:'hardly',he:'בקושי / 거의 לא',pos:'adverb',posHe:'表 תואר הפועל',ex:'I could hardly hear the quiet voice.'},
 {en:'in spite of',he:'למרות',pos:'phrase',posHe:'表 ביטוי (מילת יחס)',ex:'In spite of the rain, we went outside.'},
 {en:'notice',he:'להבחין / לשים לב',pos:'verb',posHe:'表 פועל',ex:'Did you notice the mistake.'},
 {en:'predict',he:'לחזות / לנבא',pos:'verb',posHe:'表 פועל',ex:'It is hard to predict the weather.'},
 {en:'realize',he:'להבין / verstehen',pos:'verb',posHe:'表 פועל',ex:'I did not realize the answer was so simple.'},
 {en:'reporter',he:'כתב / עיתונאי',pos:'noun',posHe:'表 שם עצם',ex:'The reporter wrote a story about the game.'},
 {en:'serious',he:'רציני / חמור',pos:'adjective',posHe:'表 שם תואר',ex:'This is a serious problem.'},
 {en:'shortage',he:'מחסור',pos:'noun',posHe:'表 שם עצם',ex:'There is a shortage of water in summer.'},
 {en:'strange',he:'מוזר',pos:'adjective',posHe:'表 שם תואר',ex:'I heard a strange noise at night.'},
 {en:'certainly',he:'בהחלט / בוודאי',pos:'adverb',posHe:'表 תואר הפועל',ex:'You can certainly ask for help.'},
 {en:'worried',he:'מודאג / דואג',pos:'adjective',posHe:'表 שם תואר',ex:'She was worried about the exam.'}
];
// clean posHe to hebrew only
W.forEach(w=>{ w.posHe = w.posHe.replace(/[^א-ת ״׳()\- \/]/g,'').trim(); if(!w.posHe) w.posHe=w.pos; });

let n=0; const id=()=> 'hep'+(++n);
const mk=(o)=>Object.assign({id:id()},o);

const grammar = [
 mk({t:'mcq',skill:'grammar',q:'The Nile is ___ than this river.',opts:['longer','longest','more long'],ans:'longer',why:'Comparison: long + er + than.',hint:'long + er.'}),
 mk({t:'mcq',skill:'grammar',q:'This is ___ mountain in the world.',opts:['the highest','higher','most high'],ans:'the highest',why:'Superlative: the + highest.',hint:'the + est.'}),
 mk({t:'mcq',skill:'grammar',q:'This exercise is ___ than the last one.',opts:['easier','easyer','more easy'],ans:'easier',why:'easy ends with y -> easier.',hint:'easy -> easier.'}),
 mk({t:'mcq',skill:'grammar',q:'My sister is ___ than me.',opts:['taller','tallest','more tall'],ans:'taller',why:'tall -> taller.',hint:'tall + er.'}),
 mk({t:'mcq',skill:'grammar',q:'Today is ___ day of the week.',opts:['the hottest','hotter','most hot'],ans:'the hottest',why:'Superlative: the + hottest (double t).',hint:'the + hottest.'}),
 mk({t:'mcq',skill:'grammar',q:'This puzzle is ___ than that one.',opts:['more interesting','interestinger','most interesting'],ans:'more interesting',why:'Long adjective: more ... than.',hint:'more + adjective.'}),
 mk({t:'mcq',skill:'grammar',q:'She is ___ student in class.',opts:['the most careful','more careful','carefulest'],ans:'the most careful',why:'Long adjective: the most.',hint:'the most.'}),
 mk({t:'mcq',skill:'grammar',q:'Your answer is ___ than mine.',opts:['better','best','more good'],ans:'better',why:'Irregular: good -> better.',hint:'good -> better.'}),
 mk({t:'mcq',skill:'grammar',q:'This is ___ cake I have ever tasted.',opts:['the best','better','most good'],ans:'the best',why:'Irregular: good -> the best.',hint:'the best.'}),
 mk({t:'mcq',skill:'grammar',q:'The storm today is ___ than yesterday.',opts:['worse','worst','more bad'],ans:'worse',why:'Irregular: bad -> worse.',hint:'bad -> worse.'}),
 mk({t:'mcq',skill:'grammar',q:'That was ___ mistake of all.',opts:['the worst','worse','most bad'],ans:'the worst',why:'Irregular: bad -> the worst.',hint:'the worst.'}),
 mk({t:'mcq',skill:'grammar',q:'The station is ___ than the school.',opts:['farther','farthest','more far'],ans:'farther',why:'Irregular: far -> farther.',hint:'far -> farther.'}),
 mk({t:'mcq',skill:'grammar',q:'This is ___ point on the map.',opts:['the farthest','farther','most far'],ans:'the farthest',why:'Irregular: far -> the farthest.',hint:'the farthest.'}),
 mk({t:'mcq',skill:'grammar',q:'This bag is ___ than mine.',opts:['bigger','biger','more big'],ans:'bigger',why:'big -> bigger (double g).',hint:'big -> bigger.'}),
 mk({t:'mcq',skill:'grammar',q:'She is ___ than her friend.',opts:['happier','happyer','more happy'],ans:'happier',why:'happy -> happier (y to i).',hint:'happy -> happier.'}),
 mk({t:'mcq',skill:'grammar',q:'This room is ___ than that room.',opts:['hotter','hoter','more hot'],ans:'hotter',why:'hot -> hotter (double t).',hint:'hot -> hotter.'}),
 mk({t:'mcq',skill:'grammar',q:'Tom is as ___ as Dan.',opts:['fast','faster','fastest'],ans:'fast',why:'as + adjective + as.',hint:'as ... as.'}),
 mk({t:'mcq',skill:'grammar',q:'This book is not as ___ as that one.',opts:['long','longer','longest'],ans:'long',why:'not as + adjective + as.',hint:'as ... as.'}),
 mk({t:'gap',skill:'grammar',q:'Complete with the missing word:',sentence:'My house is bigger ___ your house.',ans:['than'],why:'After comparative use than.',hint:'than.'}),
 mk({t:'gap',skill:'grammar',q:'Complete with the missing word:',sentence:'She is as smart ___ her brother.',ans:['as'],why:'as ... as.',hint:'as.'}),
 mk({t:'gap',skill:'grammar',q:'Complete with the missing word:',sentence:'This is the ___ interesting story.',ans:['most'],why:'the most + long adjective.',hint:'most.'}),
 mk({t:'gap',skill:'grammar',q:'Complete with the missing word:',sentence:'He is ___ than me at math.',ans:['better'],why:'good -> better.',hint:'better.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: big -> (comparative) "This box is ___ than that box."',ans:['bigger'],why:'big -> bigger.',hint:'bigger.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: happy -> (comparative) "She is ___ today."',ans:['happier'],why:'happy -> happier.',hint:'happier.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: hot -> (superlative) "It is ___ day of the year."',ans:['the hottest','hottest'],why:'hot -> the hottest.',hint:'the hottest.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: good -> (comparative) "This is ___ than before."',ans:['better'],why:'good -> better.',hint:'better.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: bad -> (superlative) "That was ___ day ever."',ans:['the worst','worst'],why:'bad -> the worst.',hint:'the worst.'}),
 mk({t:'type',skill:'grammar',q:'Write the correct form: far -> (comparative) "The park is ___ than the shop."',ans:['farther','further'],why:'far -> farther/further.',hint:'farther.'}),
 mk({t:'type',skill:'grammar',q:'Complete: "My phone is ___ (expensive) than yours."',ans:['more expensive'],why:'Long adjective: more expensive.',hint:'more expensive.'}),
 mk({t:'type',skill:'grammar',q:'Complete: "This is ___ (beautiful) place in town."',ans:['the most beautiful','most beautiful'],why:'Long adjective: the most beautiful.',hint:'the most beautiful.'}),
 mk({t:'scr',skill:'grammar',q:'Put the words in order:',sentence:'She is taller than her brother.',ans:['She is taller than her brother.'],why:'She is + taller than + her brother.',hint:'Starts with She.'}),
 mk({t:'scr',skill:'grammar',q:'Put the words in order:',sentence:'This is the best day ever.',ans:['This is the best day ever.'],why:'This is + the best + day ever.',hint:'Starts with This.'}),
 mk({t:'scr',skill:'grammar',q:'Put the words in order:',sentence:'My bag is as heavy as yours.',ans:['My bag is as heavy as yours.'],why:'as + heavy + as.',hint:'Starts with My.'}),
 mk({t:'scr',skill:'grammar',q:'Put the words in order:',sentence:'He is the most experienced player.',ans:['He is the most experienced player.'],why:'the most + experienced.',hint:'Starts with He.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['He is more tall than me.','He is taller than me.','He is tallest than me.'],ans:'He is taller than me.',why:'Short adjective: taller.',hint:'taller.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['This is the most big city.','This is the biggest city.','This is bigger city.'],ans:'This is the biggest city.',why:'big -> the biggest.',hint:'the biggest.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['She is more happier today.','She is happier today.','She is happiest today than before.'],ans:'She is happier today.',why:'happy -> happier.',hint:'happier.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['This test is more easy.','This test is easier.','This test is easyer.'],ans:'This test is easier.',why:'easy -> easier.',hint:'easier.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['He is the goodest player.','He is the best player.','He is the most good player.'],ans:'He is the best player.',why:'good -> the best.',hint:'the best.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['It was the baddest day.','It was the worst day.','It was the most bad day.'],ans:'It was the worst day.',why:'bad -> the worst.',hint:'the worst.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['My house is more far than yours.','My house is farther than yours.','My house is farest than yours.'],ans:'My house is farther than yours.',why:'far -> farther.',hint:'farther.'}),
 mk({t:'mcq',skill:'grammar',q:'Choose the correct sentence:',opts:['She runs more fast than me.','She runs faster than me.','She runs fast than me.'],ans:'She runs faster than me.',why:'fast -> faster.',hint:'faster.'}),
 mk({t:'type',skill:'grammar',q:'Correct the error: "He is more tall than me."',ans:['He is taller than me.'],why:'Short adjective: taller.',hint:'taller.'}),
 mk({t:'type',skill:'grammar',q:'Correct the error: "This is the most big house."',ans:['This is the biggest house.'],why:'big -> the biggest.',hint:'the biggest.'}),
 mk({t:'type',skill:'grammar',q:'Correct the error: "She is more happier than before."',ans:['She is happier than before.'],why:'happy -> happier.',hint:'happier.'}),
 mk({t:'type',skill:'grammar',q:'Correct the error: "He runned faster than me."',ans:['He ran faster than me.'],why:'run -> ran.',hint:'ran.'}),
 mk({t:'type',skill:'grammar',q:'Correct the error: "This is the most good movie."',ans:['This is the best movie.'],why:'good -> the best.',hint:'the best.'})
];

const vocabMeaning = [];
W.forEach(w=>{
  const others = W.filter(x=>x.en!==w.en).map(x=>x.he).slice(0,3);
  vocabMeaning.push(mk({t:'mcq',skill:'vocabulary',q:'What is the Hebrew meaning of "'+w.en+'"?',opts:shuffle([w.he,...others]),ans:w.he,why:w.en+' = '+w.he+'.',hint:w.he}));
});
W.forEach(w=>{
  const blank = w.ex.replace(new RegExp(w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'___');
  vocabMeaning.push(mk({t:'type',skill:'vocabulary',q:'Fill in the missing word: '+blank,ans:[w.en],why:'The word is "'+w.en+'".',hint:w.en[0].toUpperCase()+w.en.slice(1)}));
});

const posExs = W.map(w=> mk({t:'mcq',skill:'vocabulary',q:'What part of speech is "'+w.en+'"?',opts:shuffle(['noun','verb','adjective','adverb','phrase']),ans:w.pos,why:w.en+' is a '+w.pos+'.',hint:w.pos}));

const spellingExs = [];
W.forEach(w=>{
  spellingExs.push(mk({t:'type',skill:'writing',q:'Dictation: write the English word for "'+w.he+'".',ans:[w.en],why:'The word is "'+w.en+'".',hint:w.en[0].toUpperCase()+'...'}));
});
W.forEach(w=>{
  const hint = w.en.split('').map((c,i)=> i===0?c:'_').join(' ');
  spellingExs.push(mk({t:'type',skill:'writing',q:'First-letter hint: '+hint+' ('+w.he+')',ans:[w.en],why:'The word is "'+w.en+'".',hint:w.en}));
});
W.forEach(w=>{
  const scr = w.en.split('').sort(()=>Math.random()-0.5).join(' ');
  spellingExs.push(mk({t:'scr',skill:'writing',q:'Unscramble the letters to form the word ('+w.he+'): '+scr, sentence:w.en.split('').join(' '), ans:[w.en], why:'The word is "'+w.en+'".',hint:w.en[0].toUpperCase()}));
});

const mockPool = [...grammar.slice(0,10), ...vocabMeaning.filter(e=>e.t==='mcq').slice(0,6), ...posExs.slice(0,4), ...spellingExs.filter(e=>e.t==='type').slice(0,2)];
const mockExs = mockPool.slice(0,22).map(e=>mk({...e}));

const sections = [
 { id:'grammar', titleHe:'דקדוק: דרגות השוואה', descHe:'סיכום + תרגילים', exercises:[...grammar] },
 { id:'vocab', titleHe:'אוצר מילים: 20 מילים', descHe:'משמעות ובחירה', exercises: vocabMeaning.filter(e=>e.t==='mcq') },
 { id:'vocabfill', titleHe:'מילוי מילה במשפט', descHe:'השלמת משפטים', exercises: vocabMeaning.filter(e=>e.t==='type') },
 { id:'pos', titleHe:'חלק הדיבר', descHe:'זיהוי', exercises: posExs },
 { id:'spelling', titleHe:'איות וכתיבה', descHe:'דיקטה, רמז, אותיות מבולבלות', exercises: spellingExs },
 { id:'mock', titleHe:'מבחן דמה (Mock Exam)', descHe:'22 שאלות משולבות + ציון', exercises: mockExs, isMock:true }
];

const totalEx = sections.reduce((s,x)=>s+x.exercises.length,0);

const data = {
 studentKey:'HADAR', examDate:'2026-12-28', words:W, sections,
 totalExercises: totalEx, mockCount: mockExs.length,
 studySummary: {
  titleHe:'סיכום: דרגות השוואה (Comparison of Adjectives)',
  points:[
   'positive: tall, big, happy, hot, good, bad, far.',
   'comparative (2 things): adjective + er + than (taller than), or more + adjective + than (more interesting than).',
   'superlative (3+ things): the + adjective + est (the tallest), or the most + adjective (the most interesting).',
   'irregulars: good -> better -> the best; bad -> worse -> the worst; far -> farther/further -> the farthest/furthest.',
   'spelling: big -> bigger (double last letter); hot -> hotter; happy -> happier (y -> ier).',
   'equality: as + adjective + as (as tall as); not as + adjective + as.',
  ]
 }
};

fs.writeFileSync('public/hadar-exam-prep.js', 'window.HADAR_EXAM_PREP = '+JSON.stringify(data)+';\n', 'utf8');
console.log('total exercises:', totalEx, 'mock:', mockExs.length, 'sections:', sections.map(s=>s.id+':'+s.exercises.length).join(', '));
