/* ============================================================
   GEFEN ENGLISH
   Build: APP_BUILD / APP_SW */
const APP_BUILD = '2026-12-22-v32';
const APP_SW = 'lamdaa-shell-v32';
/* ============================================================
   GEFEN ENGLISH COACH — curriculum (4 units) · dance & friends
   Level: A1 → A1+ (continues from "to be" and pronouns)
   ============================================================ */
const DEFAULT_UNITS = [
{
  id:'u1', n:1, icon:'🤝', color:'pink', cefr:'A1',
  title:'Be – Questions', he:'מכירות חברות חדשות',
  lead:'את כבר יודעת am / is / are. עכשיו לומדות לשאול שאלות – כדי להכיר חברות חדשות ולדבר על הסטודיו.',
  canDo:['לשאול "האם את רקדנית?"','לענות בקצרה: Yes, I am / No, she isn\'t','לשאול איפה ומי: Where is…? Who is…?'],
  fact:'כשרוקדים ביחד, המוח משחרר חומר שנקרא אוקסיטוצין – "הורמון החברות". לכן קל כל כך להתיידד בחוג ריקוד!',
  rules:[
    {id:'be-q', title:'שאלה עם Be – הפועל קופץ לפני הנושא', short:'Am / Is / Are + נושא ?',
     formula:'She is a dancer.  →  Is she a dancer?\nYou are my friend.  →  Are you my friend?',
     body:`באנגלית שואלים בלי מילת שאלה: פשוט <b>מחליפים מקום</b>. am / is / are עוברים להתחלה, והנושא אחריהם. תשובה קצרה: <b>Yes, she is.</b> או <b>No, she isn't.</b>`,
     examples:[{en:'Is she a dancer?',he:'האם היא רקדנית?'},{en:'Are you and Dana friends?',he:'האם את ודנה חברות?'},{en:"No, we aren't.",he:'לא, אנחנו לא.'}],
     mistake:'You are a dancer? → <b>Are you</b> a dancer?',
     hook:'am / is / are הם כמו רקדנית ראשית – בשאלה הם נכנסים ראשונים לבמה.'},
    {id:'be-wh', title:'Where / Who – מילות שאלה', short:'Where / Who + is / are',
     formula:'Where + is / are + נושא ?\nWho + is / are + נושא ?',
     body:`<b>Where</b> = איפה, <b>Who</b> = מי. מילת השאלה באה ראשונה, ואחריה am / is / are, ואז הנושא. אחד → <b>is</b>, יותר מאחד → <b>are</b>.`,
     examples:[{en:'Where is the studio?',he:'איפה הסטודיו?'},{en:'Who is your best friend?',he:'מי החברה הכי טובה שלך?'},{en:'Where are my shoes?',he:'איפה הנעליים שלי?'}],
     mistake:'Where <b>are</b> the studio? → Where <b>is</b> the studio?',
     hook:'שואלים "איפה?" – מחפשים מקום. שואלים "מי?" – מחפשים אדם.'}
  ],
  words:[
    {en:'friend',he:'חברה / חבר',pron:'FREND',ex:'She is my best friend.',exHe:'היא החברה הכי טובה שלי.'},
    {en:'dancer',he:'רקדנית',pron:'DAN-ser',ex:'My sister is a dancer.',exHe:'אחותי רקדנית.'},
    {en:'music',he:'מוזיקה',pron:'MYOO-zik',ex:'I love music.',exHe:'אני אוהבת מוזיקה.'},
    {en:'studio',he:'סטודיו',pron:'STOO-dee-oh',ex:'The dance studio is big.',exHe:'סטודיו הריקוד גדול.'},
    {en:'kind',he:'נחמדה / אדיבה',pron:'KAYND',ex:'My friend is kind.',exHe:'החברה שלי אדיבה.'},
    {en:'funny',he:'מצחיקה',pron:'FUN-ee',ex:'Dana is funny.',exHe:'דנה מצחיקה.'},
    {en:'together',he:'ביחד',pron:'too-GETH-er',ex:'We are together.',exHe:'אנחנו ביחד.'},
    {en:'teacher',he:'מורה',pron:'TEE-cher',ex:'The teacher is nice.',exHe:'המורה נחמדה.'},
    {en:'party',he:'מסיבה',pron:'PAR-tee',ex:'The party is on Friday.',exHe:'המסיבה ביום שישי.'},
    {en:'new',he:'חדשה',pron:'NYOO',ex:'She is a new friend.',exHe:'היא חברה חדשה.',skipGap:true}
  ],
  reading:{
    title:'חברה חדשה בסטודיו',
    passage:'Lily is a new friend in our dance studio. She is kind and very funny. "Are you a dancer?" she asks with a big smile. "Yes, I am! And Dana is my best friend," I say. The studio is big and bright, and the teacher is nice. We love music and we are happy together. On Friday, there is a fun party at the studio!',
    vocabulary:[
      {en:'new',he:'חדשה'},{en:'friend',he:'חברה'},{en:'studio',he:'סטודיו'},{en:'kind',he:'אדיבה'},
      {en:'funny',he:'מצחיקה'},{en:'dancer',he:'רקדנית'},{en:'teacher',he:'מורה'},{en:'together',he:'ביחד'},{en:'party',he:'מסיבה'}
    ],
    questions:[
      {q:'איך מתוארת לילי בקטע?',opts:['היא אדיבה ומצחיקה מאוד','היא המורה לריקוד','היא לא אוהבת מוזיקה'],ans:'היא אדיבה ומצחיקה מאוד',why:'בקטע כתוב: She is kind and very funny.'},
      {q:'מתי מתקיימת המסיבה בסטודיו?',opts:['ביום שישי (Friday)','ביום ראשון','ביום שלישי'],ans:'ביום שישי (Friday)',why:'בקטע כתוב: On Friday, there is a fun party at the studio!'}
    ]
  },
  grammar:[
    {t:'mcq',id:'u1.x1',skill:'grammar',rule:'be-q',q:'___ she your best friend?',opts:['Is','Are','Am'],ans:'Is',why:'she = אחת, ולכן שואלים עם Is.',hint:'she הולכת עם is.'},
    {t:'mcq',id:'u1.x2',skill:'grammar',rule:'be-q',q:'___ you a dancer?',opts:['Are','Is','Am'],ans:'Are',why:'you הולך תמיד עם are.',hint:'you → are.'},
    {t:'type',id:'u1.x3',skill:'grammar',rule:'be-q',q:'תרגמי: "האם היא רקדנית?"',ans:['Is she a dancer'],why:'is עובר לפני she: Is she a dancer?',hint:'Is + she + a dancer.'},
    {t:'scr',id:'u1.x4',skill:'grammar',rule:'be-q',q:'בני את השאלה: האם את בסטודיו?',sentence:'Are you at the studio?',ans:['Are you at the studio?'],why:'Are מתחיל, ואחריו you.',hint:'מתחילים ב-Are.'},
    {t:'mcq',id:'u1.x5',skill:'grammar',rule:'be-wh',q:'Where ___ your dance shoes?',opts:['are','is','am'],ans:'are',why:'shoes = כמה, ולכן are.',hint:'נעליים = יותר מאחת.'},
    {t:'type',id:'u1.x6',skill:'grammar',rule:'be-wh',q:'השלימי: ___ is your teacher? (מי)',ans:['Who'],why:'מי = Who.',hint:'מתחילה ב-W.'},
    {t:'mcq',id:'u1.x7',skill:'grammar',rule:'be-q',q:'איזה משפט נכון?',opts:['Is she a dancer?','She is a dancer?','Does she a dancer?'],ans:'Is she a dancer?',why:'בשאלה am/is/are קופץ להתחלה.',hint:'מי בא ראשון?'}
  ]
},
{
  id:'u2', n:2, icon:'🎀', color:'purple', cefr:'A1',
  title:'have / has', he:'מה יש לי בתיק של הריקוד',
  lead:'באנגלית אומרים "אני מחזיקה" במקום "יש לי". לומדות מתי have ומתי has, ואיך אומרים "אין לי".',
  canDo:['לספר מה יש לך: I have…','לספר מה יש לחברה: She has…','לומר מה אין: She doesn\'t have…'],
  fact:'נעלי בלט מיוחדות נקראות "פוינט". רקדניות מקצועיות מחליפות זוג חדש אחרי כמה ימי ריקוד בלבד!',
  rules:[
    {id:'have-has', title:'have או has?', short:'I / you / we / they + have · he / she / it + has',
     formula:'I / you / we / they  +  have\nhe / she / it  +  has',
     body:`<b>have</b> = יש ל… עם I, you, we, they. עם <b>he, she, it</b> (או שם של אחת) אומרים <b>has</b>. זה כמו am ו-is: הפועל משתנה לפי מי מדבר.`,
     examples:[{en:'I have a new dress.',he:'יש לי שמלה חדשה.'},{en:'She has ballet shoes.',he:'יש לה נעלי בלט.'},{en:'We have a secret.',he:'יש לנו סוד.'}],
     mistake:'She <b>have</b> a phone. → She <b>has</b> a phone.',
     hook:'has מתחבר רק לבנות ולבנים יחידים: she has, he has, it has.'},
    {id:'have-neg', title:'אין לי – don\'t / doesn\'t have', short:"don't / doesn't + have",
     formula:"I / you / we / they  +  don't have\nhe / she / it  +  doesn't have",
     body:`כדי לומר "אין", מוסיפים <b>don't</b> (עם I, you, we, they) או <b>doesn't</b> (עם he, she, it). אחרי doesn't חוזרים ל-<b>have</b> – בלי s.`,
     examples:[{en:"I don't have a ticket.",he:'אין לי כרטיס.'},{en:"She doesn't have a camera.",he:'אין לה מצלמה.'},{en:"We don't have time.",he:'אין לנו זמן.'}],
     mistake:"She doesn't <b>has</b> a bag. → She doesn't <b>have</b> a bag.",
     hook:"doesn't לוקחת את ה-s, ולכן אחריה רק have."}
  ],
  words:[
    {en:'dress',he:'שמלה',pron:'DRES',ex:'I have a new dress.',exHe:'יש לי שמלה חדשה.'},
    {en:'shoes',he:'נעליים',pron:'SHOOZ',ex:'She has dance shoes.',exHe:'יש לה נעלי ריקוד.'},
    {en:'ticket',he:'כרטיס',pron:'TIK-it',ex:'We have a ticket.',exHe:'יש לנו כרטיס.'},
    {en:'phone',he:'טלפון',pron:'FOHN',ex:'My friend has a phone.',exHe:'לחברה שלי יש טלפון.'},
    {en:'picture',he:'תמונה',pron:'PIK-cher',ex:'I have a picture of us.',exHe:'יש לי תמונה שלנו.'},
    {en:'costume',he:'תלבושת',pron:'KOS-tyoom',ex:'She has a red costume.',exHe:'יש לה תלבושת אדומה.'},
    {en:'ballet',he:'בלט',pron:'BAL-ay',ex:'I have ballet on Monday.',exHe:'יש לי בלט ביום שני.'},
    {en:'camera',he:'מצלמה',pron:'KAM-ra',ex:'They have a camera.',exHe:'יש להן מצלמה.'},
    {en:'secret',he:'סוד',pron:'SEE-krit',ex:'We have a secret.',exHe:'יש לנו סוד.'},
    {en:'sister',he:'אחות',pron:'SIS-ter',ex:'I have a sister.',exHe:'יש לי אחות.'}
  ],
  reading:{
    title:'מוכנות למופע ביום שני',
    passage:'Today is Monday and I have ballet class! In my big bag, I have pink dance shoes, a shiny costume, and two tickets for my family. My sister has a camera to take a nice picture of us after the show. Dana has a blue dress, but she doesn\'t have her phone today. We have a fun secret song ready for the stage!',
    vocabulary:[
      {en:'ballet',he:'בלט'},{en:'shoes',he:'נעליים'},{en:'costume',he:'תלבושת'},{en:'tickets',he:'כרטיסים'},
      {en:'sister',he:'אחות'},{en:'camera',he:'מצלמה'},{en:'picture',he:'תמונה'},{en:'dress',he:'שמלה'},{en:'secret',he:'סוד'}
    ],
    questions:[
      {q:'מה יש לאחות כדי לצלם אחרי המופע?',opts:['מצלמה (camera)','טלפון חדש','כרטיס קולנוע'],ans:'מצלמה (camera)',why:'בקטע כתוב: My sister has a camera to take a nice picture of us.'},
      {q:'מה אין לדנה היום?',opts:['אין לה את הטלפון שלה','אין לה שמלה','אין לה נעלי ריקוד'],ans:'אין לה את הטלפון שלה',why:'בקטע כתוב: she doesn\'t have her phone today.'}
    ]
  },
  grammar:[
    {t:'mcq',id:'u2.x1',skill:'grammar',rule:'have-has',q:'I ___ a new dress.',opts:['have','has','having'],ans:'have',why:'I → have.',hint:'I הולכת עם have.'},
    {t:'mcq',id:'u2.x2',skill:'grammar',rule:'have-has',q:'She ___ ballet shoes.',opts:['has','have','is'],ans:'has',why:'she → has.',hint:'she + has.'},
    {t:'mcq',id:'u2.x3',skill:'grammar',rule:'have-has',q:'Dana and I ___ a secret.',opts:['have','has','are'],ans:'have',why:'Dana and I = we → have.',hint:'Dana and I = we.'},
    {t:'type',id:'u2.x4',skill:'grammar',rule:'have-has',q:'תרגמי: "יש לי חברה טובה"',ans:['I have a good friend','I have a best friend'],why:'I have + a good friend.',hint:'I have…'},
    {t:'scr',id:'u2.x5',skill:'grammar',rule:'have-has',q:'בני את המשפט: יש לה טלפון חדש.',sentence:'She has a new phone.',ans:['She has a new phone.'],why:'she → has.',hint:'מתחילים ב-She.'},
    {t:'mcq',id:'u2.x6',skill:'grammar',rule:'have-neg',q:'She ___ a camera.',opts:["doesn't have","don't have","doesn't has"],ans:"doesn't have",why:"she → doesn't, ואחריה have בלי s.",hint:"doesn't לוקחת את ה-s."},
    {t:'type',id:'u2.x7',skill:'grammar',rule:'have-has',q:'השלימי: My friend ___ (have) a picture of us.',ans:['has'],why:'My friend = she → has.',hint:'my friend = she.'}
  ]
},
{
  id:'u3', n:3, icon:'💃', color:'cyan', cefr:'A1+',
  title:'can · like + ing', he:'מה אני יודעת ואוהבת לעשות',
  lead:'לומדות לספר מה את יודעת לעשות (I can dance) ומה את אוהבת (I love dancing).',
  canDo:['לומר מה אפשר: I can spin','לומר מה אי אפשר: I can\'t swim','לספר על תחביבים: I love singing'],
  fact:'ריקוד הוא אחד התרגילים הכי מהנים לגוף: שעה של ריקוד שורפת כמו ריצה קלה – וגם משפרת מצב רוח!',
  rules:[
    {id:'can-form', title:'can – אני יכולה', short:'can / can\'t + פועל בסיס',
     formula:"Subject  +  can / can't  +  verb\nCan  +  subject  +  verb ?",
     body:`<b>can</b> = יכולה / יודעת. אחריו בא פועל רגיל <b>בלי s ובלי to</b>, לכל נושא. שלילה: <b>can't</b>. שאלה: <b>Can</b> קופץ להתחלה.`,
     examples:[{en:'I can spin very fast.',he:'אני יודעת להסתובב מהר מאוד.'},{en:"She can't swim.",he:'היא לא יודעת לשחות.'},{en:'Can you dance?',he:'את יודעת לרקוד?'}],
     mistake:'She <b>cans</b> sing. → She <b>can</b> sing. · I can <b>to</b> dance. → I can dance.',
     hook:'can הוא "חלק מילה" – הוא לא משתנה בכלל, לא מוסיפים לו s.'},
    {id:'like-ing', title:'like / love + ing', short:'like / love + פועל + ing',
     formula:'I like / love  +  verb + ing',
     body:`כשמספרים מה אוהבים לעשות, מוסיפים <b>ing</b> לפועל שאחרי like / love. עם he / she / it: <b>likes / loves</b>.`,
     examples:[{en:'I love dancing.',he:'אני אוהבת לרקוד.'},{en:'She likes singing.',he:'היא אוהבת לשיר.'},{en:'We like jumping.',he:'אנחנו אוהבות לקפוץ.'}],
     mistake:'I love <b>dance</b> with my friends. → I love <b>dancing</b> with my friends.',
     hook:'ing הוא ההפיכה של פועל ל"דבר שאוהבים לעשות".'}
  ],
  words:[
    {en:'sing',he:'לשיר',pron:'SING',ex:'I can sing.',exHe:'אני יודעת לשיר.'},
    {en:'jump',he:'לקפוץ',pron:'JUMP',ex:'She can jump high.',exHe:'היא יודעת לקפוץ גבוה.'},
    {en:'spin',he:'להסתובב',pron:'SPIN',ex:'I can spin fast.',exHe:'אני יודעת להסתובב מהר.'},
    {en:'clap',he:'למחוא כפיים',pron:'KLAP',ex:'We clap to the music.',exHe:'אנחנו מוחאות כפיים למוזיקה.'},
    {en:'smile',he:'לחייך',pron:'SMAYL',ex:'I smile when I dance.',exHe:'אני מחייכת כשאני רוקדת.'},
    {en:'stage',he:'במה',pron:'STEYJ',ex:'She is on the stage.',exHe:'היא על הבמה.'},
    {en:'step',he:'צעד',pron:'STEP',ex:'This step is easy.',exHe:'הצעד הזה קל.'},
    {en:'song',he:'שיר',pron:'SONG',ex:'I love this song.',exHe:'אני אוהבת את השיר הזה.'},
    {en:'move',he:'לזוז',pron:'MOOV',ex:'We can move together.',exHe:'אנחנו יכולות לזוז ביחד.'},
    {en:'learn',he:'ללמוד',pron:'LURN',ex:'I learn a new dance.',exHe:'אני לומדת ריקוד חדש.'}
  ],
  reading:{
    title:'על הבמה עם החברות',
    passage:'We are on the big stage today! I love singing and dancing with my friends. Our new song has a fast beat, so we clap, jump high, and spin together. Every step is fun to learn. Maya can jump very high, and I can spin fast! When the music finishes, we smile at the crowd and everyone claps loudly.',
    vocabulary:[
      {en:'stage',he:'במה'},{en:'singing',he:'שירה / לשיר'},{en:'song',he:'שיר'},{en:'clap',he:'למחוא כפיים'},
      {en:'jump',he:'לקפוץ'},{en:'spin',he:'להסתובב'},{en:'step',he:'צעד'},{en:'learn',he:'ללמוד'},{en:'smile',he:'לחייך'}
    ],
    questions:[
      {q:'מה מאיה יודעת לעשות ממש טוב על הבמה?',opts:['לקפוץ גבוה מאוד (jump very high)','לשחות בים','לנגן בפסנתר'],ans:'לקפוץ גבוה מאוד (jump very high)',why:'בקטע כתוב: Maya can jump very high.'},
      {q:'מה הבנות עושות כשהמוזיקה נגמרת?',opts:['מחייכות לקהל והקהל מוחא כפיים','יורדות מיד בלי לחייך','הולכות הביתה מוקדם'],ans:'מחייכות לקהל והקהל מוחא כפיים',why:'בקטע כתוב: When the music finishes, we smile at the crowd and everyone claps loudly.'}
    ]
  },
  grammar:[
    {t:'mcq',id:'u3.x1',skill:'grammar',rule:'can-form',q:'She can ___ very fast.',opts:['spin','spins','spinning'],ans:'spin',why:'אחרי can – פועל בסיס, בלי s.',hint:'can לא משתנה.'},
    {t:'mcq',id:'u3.x2',skill:'grammar',rule:'can-form',q:'Can she jump high? Yes, she ___.',opts:['can','is','does'],ans:'can',why:'עונים עם אותו עוזר: Yes, she can.',hint:'השאלה התחילה ב-Can.'},
    {t:'type',id:'u3.x3',skill:'grammar',rule:'like-ing',q:'תרגמי: "אני אוהבת לרקוד"',ans:['I love dancing','I like dancing'],why:'love / like + dancing.',hint:'I love + dance + ing.'},
    {t:'mcq',id:'u3.x4',skill:'grammar',rule:'like-ing',q:'I love ___ with my friends.',opts:['dancing','dance','dances'],ans:'dancing',why:'אחרי love – פועל עם ing.',hint:'צריך ing.'},
    {t:'scr',id:'u3.x5',skill:'grammar',rule:'can-form',q:'בני את המשפט: אנחנו יכולות לשיר ביחד.',sentence:'We can sing together.',ans:['We can sing together.'],why:'We + can + sing + together.',hint:'מתחילים ב-We.'},
    {t:'mcq',id:'u3.x6',skill:'grammar',rule:'can-form',q:'איזה משפט נכון?',opts:['She can sing.','She cans sing.','She can sings.'],ans:'She can sing.',why:'can בלי s, והפועל אחריו בלי s.',hint:'שתי ה-s מיותרות.'},
    {t:'type',id:'u3.x7',skill:'grammar',rule:'like-ing',q:'השלימי: I like ___ (jump) on the stage.',ans:['jumping'],why:'like + jumping.',hint:'jump + ing.'}
  ]
},
{
  id:'u4', n:4, icon:'🗓️', color:'gold', cefr:'A1+',
  title:'Present Simple – my week', he:'השבוע שלי עם הריקוד',
  lead:'לומדות לספר על שגרה: מה עושים כל יום ובסוף השבוע. עם he / she נוסף s.',
  canDo:['לספר על שגרה: I dance every day','לספר על חברה: She dances on Monday','להשתמש ב-always / sometimes'],
  fact:'רקדנית מקצועית מתאמנת כמעט כל יום. אבל גם 15 דקות ביום מספיקות כדי להשתפר – באנגלית וגם בריקוד!',
  rules:[
    {id:'ps-base', title:'שגרה עם I / you / we / they', short:'I / you / we / they + פועל',
     formula:'I / you / we / they  +  verb',
     body:`כדי לספר על מה שקורה <b>כל יום</b>, משתמשים בפועל הבסיסי. עם <b>I, you, we, they</b> הפועל לא משתנה בכלל. מילות זמן: <b>every day</b>, <b>on Monday</b>, <b>after school</b>.`,
     examples:[{en:'I practice every day.',he:'אני מתאמנת כל יום.'},{en:'We meet after school.',he:'אנחנו נפגשות אחרי בית ספר.'},{en:'They listen to music.',he:'הן מקשיבות למוזיקה.'}],
     mistake:'I <b>am</b> practice every day. → I practice every day.',
     hook:'בלי am ובלי is – הפועל לבד מספיק.'},
    {id:'ps-s', title:'he / she מקבלות s', short:'he / she / it + פועל + s',
     formula:'he / she / it  +  verb + s',
     body:`כשהנושא הוא <b>he, she, it</b> (או שם של אחת), מוסיפים <b>s</b> לפועל: dance → dances. פועלים מיוחדים: <b>go → goes</b>, <b>watch → watches</b>.`,
     examples:[{en:'Dana dances every day.',he:'דנה רוקדת כל יום.'},{en:'She meets her friends on Friday.',he:'היא פוגשת את החברות שלה ביום שישי.'},{en:'My sister goes to ballet.',he:'אחותי הולכת לבלט.'}],
     mistake:'She <b>dance</b> every day. → She <b>dances</b> every day.',
     hook:'s היא כמו סרט של כוכבת: רק she / he / it מקבלות אותו.'}
  ],
  words:[
    {en:'practice',he:'להתאמן',pron:'PRAK-tis',ex:'We practice every day.',exHe:'אנחנו מתאמנות כל יום.'},
    {en:'class',he:'שיעור / חוג',pron:'KLAS',ex:'She has a dance class.',exHe:'יש לה חוג ריקוד.'},
    {en:'lesson',he:'שיעור',pron:'LES-en',ex:'The lesson starts at four.',exHe:'השיעור מתחיל בארבע.'},
    {en:'weekend',he:'סוף שבוע',pron:'WEEK-end',ex:'We dance on the weekend.',exHe:'אנחנו רוקדות בסוף השבוע.'},
    {en:'always',he:'תמיד',pron:'AWL-weyz',ex:'I always smile on stage.',exHe:'אני תמיד מחייכת על הבמה.'},
    {en:'sometimes',he:'לפעמים',pron:'SUM-taymz',ex:'We sometimes watch videos.',exHe:'לפעמים אנחנו רואות סרטונים.'},
    {en:'listen',he:'להקשיב',pron:'LIS-en',ex:'I listen to music.',exHe:'אני מקשיבה למוזיקה.'},
    {en:'wear',he:'ללבוש',pron:'WER',ex:'She wears a pink dress.',exHe:'היא לובשת שמלה ורודה.'},
    {en:'meet',he:'להיפגש',pron:'MEET',ex:'We meet at the studio.',exHe:'אנחנו נפגשות בסטודיו.'},
    {en:'watch',he:'לצפות',pron:'WOCH',ex:'I watch dance videos.',exHe:'אני צופה בסרטוני ריקוד.'}
  ],
  reading:{
    title:'השבוע המוזיקלי שלנו',
    passage:'Every afternoon after school, I listen to happy music and practice my steps. On Monday and Wednesday, we meet at the studio for our dance class. The lesson starts at four o\'clock. My friend Dana always wears her favorite pink shoes and smiles the whole time. On the weekend, we sometimes watch fun videos together and invent new moves!',
    vocabulary:[
      {en:'listen',he:'להקשיב'},{en:'practice',he:'להתאמן'},{en:'meet',he:'להיפגש'},{en:'class',he:'חוג / שיעור'},
      {en:'lesson',he:'שיעור'},{en:'always',he:'תמיד'},{en:'wears',he:'לובשת'},{en:'weekend',he:'סוף שבוע'},{en:'sometimes',he:'לפעמים'},{en:'watch',he:'לצפות'}
    ],
    questions:[
      {q:'באיזו שעה מתחיל השיעור בסטודיו?',opts:['בשעה ארבע (four o\'clock)','בשעה שמונה בבוקר','בשעה שבע בערב'],ans:'בשעה ארבע (four o\'clock)',why:'בקטע כתוב: The lesson starts at four o\'clock.'},
      {q:'מה החברות עושות לפעמים בסוף השבוע?',opts:['צופות בסרטונים כיפיים וממציאות תנועות חדשות','הולכות לבית ספר','לא נפגשות בכלל'],ans:'צופות בסרטונים כיפיים וממציאות תנועות חדשות',why:'בקטע כתוב: On the weekend, we sometimes watch fun videos together and invent new moves!'}
    ]
  },
  grammar:[
    {t:'mcq',id:'u4.x1',skill:'grammar',rule:'ps-s',q:'My friend ___ in a dance class.',opts:['dances','dance','dancing'],ans:'dances',why:'My friend = she → dances.',hint:'she מקבלת s.'},
    {t:'mcq',id:'u4.x2',skill:'grammar',rule:'ps-base',q:'We ___ together every Friday.',opts:['practice','practices','are practice'],ans:'practice',why:'we → פועל בסיס.',hint:'we לא מקבלת s.'},
    {t:'type',id:'u4.x3',skill:'grammar',rule:'ps-s',q:'השלימי: She ___ (like) pop music.',ans:['likes'],why:'she → likes.',hint:'like + s.'},
    {t:'scr',id:'u4.x4',skill:'grammar',rule:'ps-base',q:'בני את המשפט: אני מתאמנת עם חברות כל יום.',sentence:'I practice with my friends every day.',ans:['I practice with my friends every day.'],why:'I + practice + with my friends + every day.',hint:'מתחילים ב-I.'},
    {t:'mcq',id:'u4.x5',skill:'grammar',rule:'ps-base',q:'I ___ to music after school.',opts:['listen','listens','listening'],ans:'listen',why:'I → listen.',hint:'I בלי s.'},
    {t:'type',id:'u4.x6',skill:'grammar',rule:'ps-s',q:'תרגמי: "היא רוקדת כל יום"',ans:['She dances every day'],why:'she → dances.',hint:'She dance+s…'},
    {t:'mcq',id:'u4.x7',skill:'grammar',rule:'ps-s',q:'איזה משפט נכון?',opts:['She meets her friends on Friday.','She meet her friends on Friday.','She is meet her friends on Friday.'],ans:'She meets her friends on Friday.',why:'she → meets, ובלי is.',hint:'she מקבלת s, ובלי is.'}
  ]
},

      {
        "id": "u5",
        "n": 5,
        "icon": "🗓️",
        "color": "gold",
        "cefr": "A1",
        "title": "My Week — Days and Verb Forms",
        "he": "השבוע שלי: ימי השבוע והטיית פעלים",
        "lead": "לומדות את ימי השבוע, איך מספרים מה קורה בכל יום, ואיך הפועל משתנה אחרי he / she.",
        "canDo": [
          "למנות את ימי השבוע: Sunday, Monday, Tuesday…",
          "לספר מה קורה בכל יום: On Monday I have dance class",
          "להטות פועל בגוף שלישי: she goes, he watches"
        ],
        "fact": "שמות ימי השבוע באנגלית מגיעים מהשמיים: Sunday = יום השמש, Monday = יום הירח, ו-Saturday = יום שבתאי (Saturn).",
        "rules": [
          {
            "id": "core-days",
            "title": "ימי השבוע ומילות זמן",
            "short": "Sunday … Saturday · on + יום · in the morning · at four o'clock",
            "formula": "Sunday · Monday · Tuesday · Wednesday · Thursday · Friday · Saturday\nOn Monday I have dance class.\nIn the morning I go to school.\nAt four o'clock we practice.",
            "body": "כל יום בשבוע נכתב ב<b>אות גדולה</b> באנגלית: Sunday, Monday… עם יום בשבוע משתמשים ב-<b>on</b>: on Friday. עם חלק של יום משתמשים ב-<b>in</b>: in the morning. עם שעה מדויקת משתמשים ב-<b>at</b>: at five o'clock.",
            "examples": [
              {
                "en": "On Sunday I write my plan.",
                "he": "ביום ראשון אני כותבת את התוכנית שלי."
              },
              {
                "en": "We have dance class on Wednesday.",
                "he": "יש לנו חוג ריקוד ביום רביעי."
              },
              {
                "en": "In the evening I read a book.",
                "he": "בערב אני קוראת ספר."
              }
            ],
            "mistake": "<b>on</b> the morning → <b>in</b> the morning",
            "hook": "יום שלם = on, חלק של יום = in, שעה = at."
          },
          {
            "id": "core-verbs",
            "title": "הטיית פועל: he / she / it מקבל s",
            "short": "I / you / we / they + verb · he / she / it + verb-s",
            "formula": "I go · you go · we go · they go\nhe goes · she goes · it goes\nwatch → watches · study → studies",
            "body": "עם <b>I, you, we, they</b> הפועל נשאר כמו שהוא. עם <b>he, she, it</b> מוסיפים <b>s</b>: dance → dances. פועל שמסתיים ב-<b>o, ch, sh, ss, x</b> מקבל <b>es</b>: go → goes, watch → watches. פועל שמסתיים ב-<b>y</b> אחרי עיצור: study → studies.",
            "examples": [
              {
                "en": "Dana goes to ballet on Tuesday.",
                "he": "דנה הולכת לבלט ביום שלישי."
              },
              {
                "en": "She watches dance videos every evening.",
                "he": "היא צופה בסרטוני ריקוד כל ערב."
              },
              {
                "en": "We study English together.",
                "he": "אנחנו לומדות אנגלית ביחד."
              }
            ],
            "mistake": "She <b>go</b> to ballet. → She <b>goes</b> to ballet.",
            "hook": "he / she / it = הפועל מקבל s (או es)."
          }
        ],
        "words": [
          {
            "en": "Sunday",
            "he": "יום ראשון",
            "pron": "SUN-day",
            "ex": "On Sunday I write my plan.",
            "exHe": "ביום ראשון אני כותבת את התוכנית שלי."
          },
          {
            "en": "Monday",
            "he": "יום שני",
            "pron": "MUN-day",
            "ex": "We have dance class on Monday.",
            "exHe": "יש לנו חוג ריקוד ביום שני."
          },
          {
            "en": "Wednesday",
            "he": "יום רביעי",
            "pron": "WENZ-day",
            "ex": "My lesson is on Wednesday.",
            "exHe": "השיעור שלי ביום רביעי."
          },
          {
            "en": "Friday",
            "he": "יום שישי",
            "pron": "FRY-day",
            "ex": "On Friday we watch a film.",
            "exHe": "ביום שישי אנחנו צופות בסרט."
          },
          {
            "en": "Saturday",
            "he": "יום שבת",
            "pron": "SAT-er-day",
            "ex": "On Saturday we practice together.",
            "exHe": "ביום שבת אנחנו מתאמנות ביחד."
          },
          {
            "en": "week",
            "he": "שבוע",
            "pron": "WEEK",
            "ex": "My week is busy.",
            "exHe": "השבוע שלי עמוס."
          },
          {
            "en": "plan",
            "he": "תוכנית",
            "pron": "PLAN",
            "ex": "I have a plan for every day.",
            "exHe": "יש לי תוכנית לכל יום."
          },
          {
            "en": "busy",
            "he": "עמוס",
            "pron": "BIZ-ee",
            "ex": "Thursday is a busy day.",
            "exHe": "יום חמישי הוא יום עמוס."
          }
        ],
        "reading": {
          "title": "השבוע העמוס של דנה",
          "passage": "My week is busy, but I love it. On Sunday I write my plan for the week. On Monday and Wednesday I have dance class. On Thursday I meet my friends in the park, and on Friday I watch a film with my family. My sister Dana goes to ballet on Tuesday, and she watches videos every evening. On Saturday we practice together.",
          "vocabulary": [
            {
              "en": "week",
              "he": "שבוע"
            },
            {
              "en": "plan",
              "he": "תוכנית"
            },
            {
              "en": "park",
              "he": "פארק"
            },
            {
              "en": "film",
              "he": "סרט"
            },
            {
              "en": "family",
              "he": "משפחה"
            },
            {
              "en": "ballet",
              "he": "בלט"
            },
            {
              "en": "videos",
              "he": "סרטונים"
            },
            {
              "en": "practice",
              "he": "להתאמן"
            }
          ],
          "questions": [
            {
              "q": "מתי יש לדנה בלט?",
              "opts": [
                "ביום שלישי",
                "ביום ראשון",
                "ביום חמישי"
              ],
              "ans": "ביום שלישי",
              "why": "בקטע כתוב: My sister Dana goes to ballet on Tuesday."
            },
            {
              "q": "מה עושות ביום שבת?",
              "opts": [
                "מתאמנות ביחד",
                "הולכות לפארק",
                "כותבות תוכנית"
              ],
              "ans": "מתאמנות ביחד",
              "why": "בקטע כתוב: On Saturday we practice together."
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u5.x1",
            "skill": "grammar",
            "rule": "core-days",
            "q": "On Monday I ___ dance class.",
            "opts": [
              "have",
              "has",
              "is"
            ],
            "ans": "have",
            "why": "I → have.",
            "hint": "I → have."
          },
          {
            "t": "mcq",
            "id": "u5.x2",
            "skill": "grammar",
            "rule": "core-verbs",
            "q": "Dana ___ to ballet every Tuesday.",
            "opts": [
              "goes",
              "go",
              "goes to"
            ],
            "ans": "goes",
            "why": "she → go + es = goes.",
            "hint": "go → goes."
          },
          {
            "t": "type",
            "id": "u5.x3",
            "skill": "grammar",
            "rule": "core-days",
            "q": "כתבי את היום השלישי בשבוע באנגלית:",
            "ans": [
              "Tuesday"
            ],
            "why": "היום השלישי הוא Tuesday.",
            "hint": "מתחיל ב-T."
          },
          {
            "t": "scr",
            "id": "u5.x4",
            "skill": "grammar",
            "rule": "core-days",
            "q": "סדרי את המשפט: אני הולכת לחוג ריקוד ביום רביעי.",
            "sentence": "I go to dance class on Wednesday.",
            "ans": [
              "I go to dance class on Wednesday."
            ],
            "why": "I go + to dance class + on Wednesday.",
            "hint": "מתחילות ב-I go."
          },
          {
            "t": "gap",
            "id": "u5.x5",
            "skill": "grammar",
            "rule": "core-verbs",
            "q": "השלימי את הפועל בגוף שלישי:",
            "sentence": "My sister ___ (watch) videos every evening.",
            "ans": [
              "watches"
            ],
            "why": "watch + es = watches.",
            "hint": "watch + es."
          },
          {
            "t": "type",
            "id": "u5.x6",
            "skill": "writing",
            "rule": "core-days",
            "q": "כתיבה: כתבי באנגלית \"ביום שישי יש לי שיעור.\"",
            "ans": [
              "On Friday I have a lesson"
            ],
            "why": "On Friday + I have + a lesson.",
            "hint": "מתחילות ב-On Friday."
          }
        ]
      },
      {
        "id": "u6",
        "n": 6,
        "icon": "🧭",
        "color": "cyan",
        "cefr": "A1",
        "title": "Where Is It? Places, Positions and Belonging",
        "he": "איפה זה? מקומות, מילות יחס ושייכות",
        "lead": "לומדות לתאר איפה חפצים נמצאים, למי הם שייכים, ומתי אומרים this ומתי these.",
        "canDo": [
          "לתאר מקום: The bag is under the chair",
          "לספר למי שייך חפץ: Dana's shoes",
          "להבדיל בין this shoe ל-these shoes"
        ],
        "fact": "רקדניות רבות מסמנות את הנעליים שלהן בשם, כי בחדר ההלבשה כולן נראות אותו דבר!",
        "rules": [
          {
            "id": "core-place",
            "title": "מילות יחס של מקום",
            "short": "in · on · under · next to · between · behind · in front of",
            "formula": "in the bag · on the chair · under the table\nnext to the door · between the bags\nbehind the stage · in front of the mirror",
            "body": "מילות היחס אומרות איפה משהו נמצא. <b>in</b> = בתוך, <b>on</b> = על, <b>under</b> = מתחת, <b>next to</b> = ליד, <b>between</b> = בין שני דברים, <b>behind</b> = מאחורי, <b>in front of</b> = לפני.",
            "examples": [
              {
                "en": "My bag is under the chair.",
                "he": "התיק שלי מתחת לכיסא."
              },
              {
                "en": "The mirror is in front of the stage.",
                "he": "המראה נמצאת לפני הבמה."
              },
              {
                "en": "Her shoes are between the bags.",
                "he": "הנעליים שלה בין התיקים."
              }
            ],
            "mistake": "The shoes are <b>in</b> the chair. → The shoes are <b>on</b> the chair.",
            "hook": "in = בפנים, on = על, under = מתחת."
          },
          {
            "id": "core-belonging",
            "title": "שייכות: 's ו-s' + this / these",
            "short": "Dana's bag · the girls' room · this shoe · these shoes",
            "formula": "Dana's bag is on the chair.\nThe girls' room is very tidy.\nThis shoe is new. These shoes are old.",
            "body": "כדי לומר שדבר שייך למישהו מוסיפים <b>'s</b>: Dana's bag. אם השם ברבים ומסתיים ב-s, מוסיפים רק גרש: the girls' room. לדבר אחד אומרים <b>this</b>, ולהרבה דברים אומרים <b>these</b> + s בסוף המילה.",
            "examples": [
              {
                "en": "Dana's bag is on the chair.",
                "he": "התיק של דנה על הכיסא."
              },
              {
                "en": "The students' shoes are in the corner.",
                "he": "הנעליים של התלמידות בפינה."
              },
              {
                "en": "This shoe is new, but these shoes are old.",
                "he": "הנעל הזה חדש, אבל הנעליים האלה ישנות."
              }
            ],
            "mistake": "the <b>girls</b> room → the <b>girls'</b> room",
            "hook": "אחד = 's ו-this, הרבה עם s = רק גרש ' ו-these."
          }
        ],
        "words": [
          {
            "en": "under",
            "he": "מתחת",
            "pron": "UN-der",
            "ex": "My bag is under the chair.",
            "exHe": "התיק שלי מתחת לכיסא."
          },
          {
            "en": "behind",
            "he": "מאחורי",
            "pron": "bee-HYND",
            "ex": "The girls are behind the stage.",
            "exHe": "הבנות מאחורי הבמה."
          },
          {
            "en": "between",
            "he": "בין",
            "pron": "bee-TWEEN",
            "ex": "Her shoes are between the bags.",
            "exHe": "הנעליים שלה בין התיקים."
          },
          {
            "en": "next to",
            "he": "ליד",
            "pron": "NEKST too",
            "ex": "The mirror is next to the door.",
            "exHe": "המראה ליד הדלת."
          },
          {
            "en": "chair",
            "he": "כיסא",
            "pron": "CHAIR",
            "ex": "My costume is on the chair.",
            "exHe": "התלבושת שלי על הכיסא."
          },
          {
            "en": "corner",
            "he": "פינה",
            "pron": "KOR-ner",
            "ex": "The speaker is in the corner.",
            "exHe": "הרמקול בפינה."
          },
          {
            "en": "mirror",
            "he": "מראה",
            "pron": "MEER-er",
            "ex": "We practice in front of the mirror.",
            "exHe": "אנחנו מתאמנות מול המראה."
          }
        ],
        "reading": {
          "title": "הנעל החדש שאבד בסטודיו",
          "passage": "Dana's bag is under the chair, and her costume is on the chair. Her new shoes are in a pink box next to the mirror. But where is her left shoe? It is behind the door, between two big bags! The girls' room is small, and there are many boxes in the corner. Dana laughs and says: \"These shoes are crazy!\"",
          "vocabulary": [
            {
              "en": "bag",
              "he": "תיק"
            },
            {
              "en": "chair",
              "he": "כיסא"
            },
            {
              "en": "costume",
              "he": "תלבושת"
            },
            {
              "en": "shoes",
              "he": "נעליים"
            },
            {
              "en": "box",
              "he": "קופסה"
            },
            {
              "en": "mirror",
              "he": "מראה"
            },
            {
              "en": "door",
              "he": "דלת"
            },
            {
              "en": "corner",
              "he": "פינה"
            },
            {
              "en": "left",
              "he": "שמאל"
            },
            {
              "en": "crazy",
              "he": "משוגע"
            }
          ],
          "questions": [
            {
              "q": "איפה התיק של דנה?",
              "opts": [
                "מתחת לכיסא",
                "על המדף",
                "מאחורי הדלת"
              ],
              "ans": "מתחת לכיסא",
              "why": "בקטע כתוב: Dana's bag is under the chair."
            },
            {
              "q": "איפה הנעל השמאלית?",
              "opts": [
                "מאחורי הדלת, בין שני תיקים",
                "בקופסה ורודה",
                "מול המראה"
              ],
              "ans": "מאחורי הדלת, בין שני תיקים",
              "why": "בקטע כתוב: It is behind the door, between two big bags!"
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u6.x1",
            "skill": "grammar",
            "rule": "core-place",
            "q": "My bag is ___ the chair.",
            "opts": [
              "under",
              "between",
              "next"
            ],
            "ans": "under",
            "why": "under = מתחת.",
            "hint": "מתחת → under."
          },
          {
            "t": "mcq",
            "id": "u6.x2",
            "skill": "grammar",
            "rule": "core-belonging",
            "q": "___ shoes are in the corner.",
            "opts": [
              "Dana's",
              "Dana",
              "Danas'"
            ],
            "ans": "Dana's",
            "why": "אדם אחד מקבל 's: Dana's shoes.",
            "hint": "שם + 's."
          },
          {
            "t": "type",
            "id": "u6.x3",
            "skill": "grammar",
            "rule": "core-place",
            "q": "השלימי: The mirror is ___ the door. (ליד)",
            "ans": [
              "next to"
            ],
            "why": "ליד = next to.",
            "hint": "next to."
          },
          {
            "t": "scr",
            "id": "u6.x4",
            "skill": "grammar",
            "rule": "core-place",
            "q": "סדרי את המשפט: הנעליים בין התיקים.",
            "sentence": "The shoes are between the bags.",
            "ans": [
              "The shoes are between the bags."
            ],
            "why": "between … and… / between the bags.",
            "hint": "מתחילות ב-The shoes."
          },
          {
            "t": "gap",
            "id": "u6.x5",
            "skill": "grammar",
            "rule": "core-belonging",
            "q": "השלימי: רב או יחיד?",
            "sentence": "These ___ are new. (הנעליים)",
            "ans": [
              "shoes"
            ],
            "why": "אחרי these באה מילה ברבים: shoes.",
            "hint": "shoe + s."
          },
          {
            "t": "type",
            "id": "u6.x6",
            "skill": "writing",
            "rule": "core-belonging",
            "q": "כתיבה: כתבי באנגלית \"התיק של דנה על הכיסא.\"",
            "ans": [
              "Dana's bag is on the chair"
            ],
            "why": "Dana's bag + is + on the chair.",
            "hint": "מתחילות ב-Dana's bag."
          }
        ]
      },
      {
        "id": "u7",
        "n": 7,
        "icon": "🔬",
        "color": "purple",
        "cefr": "A1+",
        "title": "Science Around Us: Facts and the Past",
        "he": "מדע סביבנו: עובדות וזמן עבר (was / were)",
        "lead": "לומדות עובדות מדע קצרות ומספרות מה היה פעם: על ניסויים, צמחים ומה שהיה לפני שנים רבות.",
        "canDo": [
          "לתאר עובדה מדעית: Water is liquid",
          "לספר על העבר: The plant was small",
          "להבדיל בין was ל-were"
        ],
        "fact": "מים רותחים ב-100 מעלות צלזיוס בגובה פני הים. בהר גבוה הם רותחים בטמפרטורה נמוכה יותר!",
        "rules": [
          {
            "id": "core-be-facts",
            "title": "עובדות מדעיות עם am / is / are",
            "short": "Water is liquid · Plants are green",
            "formula": "Water is liquid.\nPlants are green.\nIce is cold and hard.",
            "body": "כדי לומר עובדה כללית באנגלית משתמשים ב-<b>is</b> לדבר אחד וב-<b>are</b> להרבה דברים. העובדה נשארת נכונה תמיד, ולכן אין בה זמן עבר.",
            "examples": [
              {
                "en": "Water is liquid at room temperature.",
                "he": "מים הם נוזל בטמפרטורת החדר."
              },
              {
                "en": "Plants are green because of chlorophyll.",
                "he": "צמחים ירוקים בגלל הכלורופיל."
              },
              {
                "en": "The Sun is a very big star.",
                "he": "השמש היא כוכב גדול מאוד."
              }
            ],
            "mistake": "Plants <b>is</b> green. → Plants <b>are</b> green.",
            "hook": "דבר אחד = is, הרבה = are, גם בעובדות מדע."
          },
          {
            "id": "core-be-past",
            "title": "פועל To Be בעבר: was / were",
            "short": "I / he / she / it was · you / we / they were",
            "formula": "The plant was small last year.\nThe experiments were easy.\nWe were at the science museum.",
            "body": "העבר של am / is הוא <b>was</b>, והעבר של are הוא <b>were</b>. עם I, he, she, it אומרים was. עם you, we, they אומרים were.",
            "examples": [
              {
                "en": "The plant was small last year.",
                "he": "הצמח היה קטן בשנה שעברה."
              },
              {
                "en": "The experiments were very easy.",
                "he": "הניסויים היו קלים מאוד."
              },
              {
                "en": "We were at the science museum yesterday.",
                "he": "היינו במוזיאון המדע אתמול."
              }
            ],
            "mistake": "The experiments <b>was</b> easy. → The experiments <b>were</b> easy.",
            "hook": "אחד = was, כמה = were."
          }
        ],
        "words": [
          {
            "en": "science",
            "he": "מדע",
            "pron": "SY-ens",
            "ex": "Science is my favorite subject.",
            "exHe": "מדע הוא המקצוע האהוב עליי."
          },
          {
            "en": "plant",
            "he": "צמח",
            "pron": "PLANT",
            "ex": "The plant needs water and light.",
            "exHe": "הצמח צריך מים ואור."
          },
          {
            "en": "light",
            "he": "אור",
            "pron": "LYT",
            "ex": "Plants need light to grow.",
            "exHe": "צמחים צריכים אור כדי לגדול."
          },
          {
            "en": "ice",
            "he": "קרח",
            "pron": "ICE",
            "ex": "Ice is cold and hard.",
            "exHe": "קרח הוא קר וקשה."
          },
          {
            "en": "float",
            "he": "לצוף",
            "pron": "FLOHT",
            "ex": "Some metals float on water.",
            "exHe": "כמה מתכות צפות על מים."
          },
          {
            "en": "melt",
            "he": "להמיס / להימס",
            "pron": "MELT",
            "ex": "Ice melts in warm water.",
            "exHe": "קרח נמס במים חמים."
          },
          {
            "en": "grow",
            "he": "לגדול",
            "pron": "GROH",
            "ex": "The plant grows very fast.",
            "exHe": "הצמח גדל מהר מאוד."
          }
        ],
        "reading": {
          "title": "ניסוי המים והצבעים",
          "passage": "Last week we had a science lesson. Our teacher put three glasses on the table. One glass was cold, one was warm, and one was very hot. We put one drop of color in every glass. The color in the warm glass was fast, and the color in the cold glass was slow. Then we put a plant next to the window. Plants need light, so the plant was green and strong after two weeks.",
          "vocabulary": [
            {
              "en": "science",
              "he": "מדע"
            },
            {
              "en": "lesson",
              "he": "שיעור"
            },
            {
              "en": "glasses",
              "he": "כוסות"
            },
            {
              "en": "color",
              "he": "צבע"
            },
            {
              "en": "slow",
              "he": "איטי"
            },
            {
              "en": "fast",
              "he": "מהיר"
            },
            {
              "en": "plant",
              "he": "צמח"
            },
            {
              "en": "light",
              "he": "אור"
            },
            {
              "en": "strong",
              "he": "חזק"
            },
            {
              "en": "week",
              "he": "שבוע"
            }
          ],
          "questions": [
            {
              "q": "באיזו כוס הצבע היה מהיר?",
              "opts": [
                "בכוס החמה",
                "בכוס הקרה",
                "בכוס הריקה"
              ],
              "ans": "בכוס החמה",
              "why": "בקטע כתוב: The color in the warm glass was fast."
            },
            {
              "q": "מה צמחים צריכים כדי לגדול?",
              "opts": [
                "אור ומים",
                "רק חושך",
                "רק קרח"
              ],
              "ans": "אור ומים",
              "why": "בקטע כתוב: Plants need light, so the plant was green and strong."
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u7.x1",
            "skill": "grammar",
            "rule": "core-be-facts",
            "q": "Water ___ liquid at room temperature.",
            "opts": [
              "is",
              "are",
              "was"
            ],
            "ans": "is",
            "why": "Water = it, ולכן is.",
            "hint": "יחיד → is."
          },
          {
            "t": "mcq",
            "id": "u7.x2",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "The experiments ___ very easy.",
            "opts": [
              "were",
              "was",
              "are"
            ],
            "ans": "were",
            "why": "experiments = they, ולכן were.",
            "hint": "רבים → were."
          },
          {
            "t": "type",
            "id": "u7.x3",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "השלימי: The plant ___ small last year.",
            "ans": [
              "was"
            ],
            "why": "The plant = it, ולכן was.",
            "hint": "יחיד → was."
          },
          {
            "t": "scr",
            "id": "u7.x4",
            "skill": "grammar",
            "rule": "core-be-facts",
            "q": "סדרי את המשפט: הצמחים ירוקים.",
            "sentence": "The plants are green.",
            "ans": [
              "The plants are green."
            ],
            "why": "The plants + are + green.",
            "hint": "מתחילות ב-The plants."
          },
          {
            "t": "gap",
            "id": "u7.x5",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "השלימו את הפועל בעבר:",
            "sentence": "We ___ at the science museum yesterday.",
            "ans": [
              "were"
            ],
            "why": "We → were.",
            "hint": "we → were."
          },
          {
            "t": "type",
            "id": "u7.x6",
            "skill": "writing",
            "rule": "core-be-past",
            "q": "כתיבה: כתבי באנגלית \"הניסוי היה קל.\"",
            "ans": [
              "The experiment was easy"
            ],
            "why": "The experiment + was + easy.",
            "hint": "מתחילות ב-The experiment was."
          }
        ]
      },
      {
        "id": "u8",
        "n": 8,
        "icon": "🌍",
        "color": "lime",
        "cefr": "A1+",
        "title": "Amazing World and Nature Facts",
        "he": "עובדות מדהימות על העולם והטבע",
        "lead": "מגלות עובדות מדהימות על היבשה, הים והשמיים, ומשוות בין דברים בעזרת bigger than ו-the biggest.",
        "canDo": [
          "לספר עובדה על העולם: The ocean is deep",
          "להשוות: A whale is bigger than a car",
          "לכתוב משפט שלם עם אות גדולה ונקודה"
        ],
        "fact": "האוקיינוס מכסה יותר משבעים אחוזים מכדור הארץ, ואנחנו יודעים על הים פחות מאשר על הירח!",
        "rules": [
          {
            "id": "core-compare",
            "title": "השוואה: bigger than / the biggest",
            "short": "adjective + er + than · the + adjective + est",
            "formula": "A whale is bigger than a car.\nMount Everest is higher than my city.\nThe blue whale is the biggest animal on Earth.",
            "body": "כדי להשוות בין שני דברים מוסיפים <b>er</b> לתואר קצר ואת <b>than</b>: big → bigger than. בשביל השיא (\"הכי…\") שמים <b>the</b> ומוסיפים <b>est</b>: the biggest.",
            "examples": [
              {
                "en": "A whale is bigger than a car.",
                "he": "לווייתן גדול ממכונית."
              },
              {
                "en": "The desert is hotter than the sea.",
                "he": "המדבר חם יותר מהים."
              },
              {
                "en": "The blue whale is the biggest animal on Earth.",
                "he": "הלווייתן הכחול הוא החיה הגדולה ביותר בעולם."
              }
            ],
            "mistake": "A whale is <b>more big</b> than a car. → A whale is <b>bigger</b> than a car.",
            "hook": "שניים משווים = er + than, שיא = the + est."
          },
          {
            "id": "core-writing",
            "title": "כתיבה: אות גדולה, סדר מילים ונקודה",
            "short": "Subject + verb + object · Capital letter · Full stop",
            "formula": "The ocean is deep.\nA whale is bigger than a car.\nMy favorite place is the desert.",
            "body": "בכל משפט באנגלית יש <b>נושא</b> ואז <b>פועל</b>: The ocean (נושא) is (פועל) deep. המשפט מתחיל ב<b>אות גדולה</b> ומסתיים ב<b>נקודה</b>. שמות של מקומות ומדינות תמיד באות גדולה: Israel, the Pacific Ocean.",
            "examples": [
              {
                "en": "The ocean is deep.",
                "he": "האוקיינוס עמוק."
              },
              {
                "en": "Mount Everest is very high.",
                "he": "הר האוורסט גבוה מאוד."
              },
              {
                "en": "I want to visit the desert one day.",
                "he": "אני רוצה לבקר במדבר יום אחד."
              }
            ],
            "mistake": "ocean is deep → <b>The ocean is deep.</b>",
            "hook": "אות גדולה בהתחלה, נקודה בסוף, נושא לפני פועל."
          }
        ],
        "words": [
          {
            "en": "ocean",
            "he": "אוקיינוס",
            "pron": "OH-shen",
            "ex": "The ocean is deep and blue.",
            "exHe": "האוקיינוס עמוק וכחול."
          },
          {
            "en": "desert",
            "he": "מדבר",
            "pron": "DEZ-ert",
            "ex": "The desert is hot and dry.",
            "exHe": "המדבר חם ויבש."
          },
          {
            "en": "mountain",
            "he": "הר",
            "pron": "MOWN-tin",
            "ex": "This mountain is very high.",
            "exHe": "ההר הזה גבוה מאוד."
          },
          {
            "en": "whale",
            "he": "לווייתן",
            "pron": "WAYL",
            "ex": "A whale is bigger than a car.",
            "exHe": "לווייתן גדול ממכונית."
          },
          {
            "en": "insect",
            "he": "חרק",
            "pron": "IN-sekt",
            "ex": "An ant is a small insect.",
            "exHe": "נמלה היא חרק קטן."
          },
          {
            "en": "cloud",
            "he": "ענן",
            "pron": "KLOWD",
            "ex": "A big cloud brings rain.",
            "exHe": "ענן גדול מביא גשם."
          },
          {
            "en": "record",
            "he": "שיא",
            "pron": "REK-ord",
            "ex": "This is a world record!",
            "exHe": "זה שיא עולם!"
          }
        ],
        "reading": {
          "title": "עובדות מדהימות על העולם שלנו",
          "passage": "Our world is full of surprises. The ocean covers more than seventy percent of Earth, and it is deeper than the highest mountain. The Pacific Ocean is the biggest ocean in the world. Deserts are very hot in the day and cold at night. A blue whale is bigger than a bus, and its heart is the size of a small car. Even a tiny insect is important for nature. The world is amazing!",
          "vocabulary": [
            {
              "en": "world",
              "he": "עולם"
            },
            {
              "en": "covers",
              "he": "מכסה"
            },
            {
              "en": "percent",
              "he": "אחוז"
            },
            {
              "en": "deeper",
              "he": "עמוק יותר"
            },
            {
              "en": "deserts",
              "he": "מדבריות"
            },
            {
              "en": "bus",
              "he": "אוטובוס"
            },
            {
              "en": "heart",
              "he": "לב"
            },
            {
              "en": "tiny",
              "he": "זעיר"
            },
            {
              "en": "nature",
              "he": "טבע"
            },
            {
              "en": "amazing",
              "he": "מדהים"
            }
          ],
          "questions": [
            {
              "q": "איזה אוקיינוס הוא הגדול בעולם?",
              "opts": [
                "האוקיינוס השקט",
                "האוקיינוס האטלנטי",
                "הים התיכון"
              ],
              "ans": "האוקיינוס השקט",
              "why": "בקטע כתוב: The Pacific Ocean is the biggest ocean in the world."
            },
            {
              "q": "כמה גדול הלב של לווייתן כחול?",
              "opts": [
                "בגודל מכונית קטנה",
                "בגודל אוטובוס",
                "בגודל ענן"
              ],
              "ans": "בגודל מכונית קטנה",
              "why": "בקטע כתוב: its heart is the size of a small car."
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u8.x1",
            "skill": "grammar",
            "rule": "core-compare",
            "q": "A whale is ___ than a car.",
            "opts": [
              "bigger",
              "big",
              "more big"
            ],
            "ans": "bigger",
            "why": "לתואר קצר מוסיפים er: bigger than.",
            "hint": "big + ger."
          },
          {
            "t": "mcq",
            "id": "u8.x2",
            "skill": "grammar",
            "rule": "core-compare",
            "q": "The blue whale is ___ animal on Earth.",
            "opts": [
              "the biggest",
              "bigger",
              "the big"
            ],
            "ans": "the biggest",
            "why": "שיא מקבל the + est: the biggest.",
            "hint": "the + big + gest."
          },
          {
            "t": "type",
            "id": "u8.x3",
            "skill": "grammar",
            "rule": "core-compare",
            "q": "השלימי: The desert is ___ (חם יותר) than the sea.",
            "ans": [
              "hotter"
            ],
            "why": "hot → hotter.",
            "hint": "hot + ter."
          },
          {
            "t": "scr",
            "id": "u8.x4",
            "skill": "grammar",
            "rule": "core-compare",
            "q": "סדרי את המשפט: האוקיינוס עמוק מאוד.",
            "sentence": "The ocean is very deep.",
            "ans": [
              "The ocean is very deep."
            ],
            "why": "The ocean + is + very deep.",
            "hint": "מתחילות ב-The ocean."
          },
          {
            "t": "gap",
            "id": "u8.x5",
            "skill": "grammar",
            "rule": "core-compare",
            "q": "השלימו את מילת ההשוואה:",
            "sentence": "Mount Everest is higher ___ my city.",
            "ans": [
              "than"
            ],
            "why": "בהשוואה משתמשים ב-than.",
            "hint": "than."
          },
          {
            "t": "type",
            "id": "u8.x6",
            "skill": "writing",
            "rule": "core-writing",
            "q": "כתיבה: כתבי משפט שלם באנגלית על האוקיינוס. התחילי באות גדולה וסיימי בנקודה.",
            "ans": [
              "The ocean is deep and blue."
            ],
            "why": "נושא + פועל + תיאור, עם נקודה בסוף.",
            "hint": "The ocean is …"
          }
        ]
      }
    
];
function defaultUnitsForProfile(){
  const lang=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const level=CURRENT_LEARNER_PROFILE.level||'A1';
  const ui=CURRENT_LEARNER_PROFILE.uiLanguage||'he';
  if(lang==='English' && level==='Pre-A1' && window.LAMDA_LANG_MODULES?.PRE_A1_STARTER_UNITS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.PRE_A1_STARTER_UNITS));
  }
  if(lang==='Hebrew' && window.LAMDA_LANG_MODULES?.HEBREW_ES_UNITS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.HEBREW_ES_UNITS));
  }
  if(lang==='Palestinian Arabic' && window.LAMDA_LANG_MODULES?.PALESTINIAN_ARABIC_UNITS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.PALESTINIAN_ARABIC_UNITS));
  }
  if(lang==='Spanish' && window.LAMDA_LANG_MODULES?.SPANISH_HE_UNITS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.SPANISH_HE_UNITS));
  }
  if(lang==='Russian' && window.LAMDA_LANG_MODULES?.RUSSIAN_HE_UNITS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.RUSSIAN_HE_UNITS));
  }
  if(lang==='French'){
    return [
      {
        id:'u1', n:1, icon:'🥐', color:'pink', cefr:level,
        title:'La vie quotidienne et les projets',
        he:'חיי היומיום ותוכניות (צרפתית A2)',
        lead:'ביחידה הזו מתרגלים שיחות יומיומיות בצרפתית ברמת A2: איך להציג את עצמך, לספר על השגרה ולדבר על תוכניות לעתיד הקרוב עם aller + פועל.',
        canDo:['לספר על השגרה היומית והעבודה בצרפתית','לדבר על תוכניות קרובות עם העתיד הקרוב (Futur proche)','לשאול שאלות מנומסות בחיי היומיום'],
        fact:'צרפתית מדוברת ב-5 יבשות על ידי יותר מ-320 מיליון בני אדם ברחבי העולם.',
        rules:[
          {id:'fr-futur-proche', title:'העתיד הקרוב – Futur proche (aller + infinitif)', short:'je vais / tu vas / il va + פועל בצורת המקור',
           formula:'Je vais + פועל במקור (infinitif)\nTu vas + פועל במקור\nIl / Elle / On va + פועל במקור\nNous allons / Vous allez / Ils vont + פועל במקור',
           body:'כדי לדבר בצרפתית על תוכנית קרובה ("אני הולך/ת לעשות"), מטים את הפועל <b>aller</b> בהווה ומוסיפים אחריו את הפועל בצורת המקור (ללא הטיה).',
           examples:[{en:'Ce soir, je vais cuisiner avec mes amis.',he:'הערב אני הולך לבשל עם החברים שלי.'},{en:'Demain, nous allons visiter un musée à Paris.',he:'מחר אנחנו הולכים לבקר במוזיאון בפריז.'},{en:'Est-ce que tu vas travailler demain ?',he:'האם אתה הולך לעבוד מחר?'}],
           mistake:'Je vais <b>travaille</b>. → Je vais <b>travailler</b> (הפועל השני נשאר בצורת המקור).',
           hook:'aller בהווה הוא המנוע, והפועל שאחריו נשאר שלם עם סיומת er / ir / re.'},
          {id:'fr-questions-a2', title:'שאלות מנומסות עם Est-ce que ואינטונציה', short:'Est-ce que + משפט רגיל ?',
           formula:'Tu habites ici. → Est-ce que tu habites ici ?\nOù est-ce que tu travailles ?',
           body:'ברמת A2 קל מאוד לבנות שאלות: מוסיפים <b>Est-ce que</b> בתחילת המשפט (או אחרי מילת שאלה כמו Où / Quand / Pourquoi), וסדר המילים נשאר רגיל.',
           examples:[{en:'Où est-ce que tu habites ?',he:'איפה אתה גר?'},{en:'Quand est-ce que le train part ?',he:'מתי הרכבת יוצאת?'},{en:'Pourquoi est-ce que tu apprends le français ?',he:'למה אתה לומד צרפתית?'}],
           mistake:'Où est-ce que <b>habites-tu</b> ? → Où est-ce que <b>tu habites</b> ?',
           hook:'אחרי Est-ce que לא הופכים את הסדר – פשוט נושא ואז פועל.'}
        ],
        words:[
          {en:'quotidien',he:'יומיומי / שגרה',pron:'ko-tee-DYEN',ex:'Mon travail quotidien est très intéressant.',exHe:'העבודה היומיומית שלי מעניינת מאוד.'},
          {en:'projet',he:'תוכנית / פרויקט',pron:'pro-ZHEH',ex:'J\'ai un nouveau projet pour le week-end.',exHe:'יש לי תוכנית חדשה לסוף השבוע.'},
          {en:'quartier',he:'שכונה',pron:'kar-TYEH',ex:'Mon quartier est calme et agréable.',exHe:'השכונה שלי שקטה ונעימה.'},
          {en:'rendez-vous',he:'פגישה / תור',pron:'rahn-day-VOO',ex:'J\'ai un rendez-vous à dix heures.',exHe:'יש לי פגישה בשעה עשר.',skipGap:true},
          {en:'ensemble',he:'ביחד',pron:'ahn-SAHM-bl',ex:'Nous allons déjeuner ensemble.',exHe:'אנחנו הולכים לאכול צהריים ביחד.'},
          {en:'bientôt',he:'בקרוב',pron:'byen-TOH',ex:'Je vais partir bientôt.',exHe:'אני הולך לצאת בקרוב.'},
          {en:'choisir',he:'לבחור',pron:'shwa-ZEER',ex:'Tu vas choisir quel film ?',exHe:'איזה סרט אתה הולך לבחור?'}
        ],
        reading:{
          title:'סוף שבוע בפריז',
          passage:'Samedi matin, Aviv va retrouver son ami Marc dans un petit café du quartier. Ensemble, ils vont organiser leur projet pour le week-end. D\'abord, ils vont visiter une exposition de photographie, puis ils vont déjeuner près de la rivière. Dimanche, Aviv va se reposer et préparer sa semaine de travail.',
          vocabulary:[
            {en:'samedi',he:'יום שבת'},{en:'matin',he:'בוקר'},{en:'retrouver',he:'לפגוש'},{en:'quartier',he:'שכונה'},
            {en:'ensemble',he:'ביחד'},{en:'projet',he:'תוכנית / פרויקט'},{en:'exposition',he:'תערוכה'},{en:'déjeuner',he:'לאכול צהריים'},
            {en:'rivière',he:'נהר'},{en:'dimanche',he:'יום ראשון'},{en:'semaine',he:'שבוע'},{en:'travail',he:'עבודה'}
          ],
          questions:[
            {q:'איפה אביב הולך לפגוש את מארק בשבת בבוקר?',opts:['בבית קפה קטן בשכונה','בתחנת הרכבת המרכזית','במשרד שלו'],ans:'בבית קפה קטן בשכונה',why:'בקטע כתוב: dans un petit café du quartier.'},
            {q:'מה הם הולכים לעשות אחרי התערוכה?',opts:['לאכול צהריים ליד הנהר','לחזור מיד הביתה','ללכת לקולנוע'],ans:'לאכול צהריים ליד הנהר',why:'בקטע כתוב: puis ils vont déjeuner près de la rivière.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u1.x1',skill:'grammar',rule:'fr-futur-proche',q:'השלם בעתיד הקרוב: Demain, je ___ visiter le musée.',opts:['vais','vas','va'],ans:'vais',why:'עם je משתמשים ב-vais ואחריו פועל במקור (visiter).',hint:'je → vais.'},
          {t:'mcq',id:'u1.x2',skill:'grammar',rule:'fr-futur-proche',q:'Nous ___ déjeuner ensemble à midi.',opts:['allons','allez','vont'],ans:'allons',why:'עם nous הצורה של aller היא allons.',hint:'nous → allons.'},
          {t:'type',id:'u1.x3',skill:'grammar',rule:'fr-futur-proche',q:'תרגם לצרפתית: "אני הולך לבחור" (Je + aller + choisir)',ans:['Je vais choisir'],why:'Je vais + הפועל במקור choisir.',hint:'Je vais + choisir.'},
          {t:'scr',id:'u1.x4',skill:'grammar',rule:'fr-questions-a2',q:'סדר את השאלה בצרפתית: איפה אתה גר?',sentence:'Où est-ce que tu habites ?',ans:['Où est-ce que tu habites ?'],why:'מילת שאלה Où + est-ce que + נושא ופועל.',hint:'מתחילים ב-Où.'},
          {t:'gap',id:'u1.x5',skill:'grammar',rule:'fr-futur-proche',q:'השלם את הפועל בצורת המקור (לעבוד – travailler):',sentence:'Demain, elle va ___ au bureau.',ans:['travailler'],why:'אחרי va הפועל בא בצורת המקור: travailler.',hint:'מסתיים ב-er.'}
        ]
      },
      {
        id:'u2', n:2, icon:'📖', color:'purple', cefr:level,
        title:'Souvenirs et passé composé',
        he:'חוויות וזמן עבר (Passé composé)',
        lead:'ברמת A2 חשוב לדעת לספר מה עשית אתמול או בחופשה האחרונה. ביחידה הזו נלמד את זמן העבר Passé composé עם הפועל העוזר avoir.',
        canDo:['לספר על פעולות שהסתיימו בעבר עם Passé composé','להשתמש בביטויי זמן בעבר: hier, la semaine dernière','לספר על חוויה או טיול קצר בצרפתית'],
        fact:'בצרפתית מדוברת משתמשים כמעט תמיד ב-Passé composé כדי לספר על אירועים בעבר.',
        rules:[
          {id:'fr-passe-avoir', title:'זמן עבר עם avoir – Passé composé', short:'j\'ai / tu as / il a + participe passé (é / i / u)',
           formula:'J\'ai parlé (דיברתי)\nTu as fini (סיימת)\nIl / Elle a vu (הוא/היא ראה/ראתה)\nNous avons visité (ביקרנו)',
           body:'זמן העבר מורכב משתי מילים: הפועל העוזר <b>avoir</b> בהווה (j\'ai, tu as, il a, nous avons, vous avez, ils ont) + צורת העבר של הפועל. פעלים שמסתיימים ב-<b>er</b> מקבלים <b>é</b> (כמו visiter → visité).',
           examples:[{en:'Hier, j\'ai visité une belle ville.',he:'אתמול ביקרתי בעיר יפה.'},{en:'Nous avons goûté un plat délicieux.',he:'טעמנו מנה טעימה מאוד.'},{en:'Tu as regardé le match hier soir ?',he:'צפית במשחק אתמול בערב?'}],
           mistake:'J\'ai <b>visiter</b>. → J\'ai <b>visité</b> (עם צורת עבר ב-é).',
           hook:'שומעים אותו דבר (visiter / visité), אבל אחרי j\'ai כותבים עם é!'}
        ],
        words:[
          {en:'hier',he:'אתמול',pron:'ee-YAIR',ex:'Hier, j\'ai travaillé toute la journée.',exHe:'אתמול עבדתי כל היום.'},
          {en:'dernier',he:'אחרון / שעבר',pron:'dair-NYEH',ex:'Le week-end dernier, nous avons voyagé.',exHe:'בסוף השבוע שעבר טיילנו.'},
          {en:'goûter',he:'לטעום',pron:'goo-TEH',ex:'J\'ai goûté une soupe française.',exHe:'טעמתי מרק צרפתי.',skipGap:true},
          {en:'découvrir',he:'לגלות',pron:'day-koo-VREER',ex:'Nous avons découvert un bon restaurant.',exHe:'גילינו מסעדה טובה.',skipGap:true},
          {en:'oublier',he:'לשכוח',pron:'oo-blee-YEH',ex:'Il a oublié ses clés sur la table.',exHe:'הוא שכח את המפתחות שלו על השולחן.',skipGap:true},
          {en:'souvenir',he:'זיכרון / מזכרת',pron:'soov-NEER',ex:'C\'est un très bon souvenir.',exHe:'זה זיכרון טוב מאוד.'},
          {en:'spectacle',he:'מופע / הצגה',pron:'spek-TAKL',ex:'Elles ont adoré le spectacle.',exHe:'הן אהבו מאוד את המופע.'}
        ],
        reading:{
          title:'ערב תרבות בליון',
          passage:'La semaine dernière, Aviv a passé deux jours à Lyon. Le premier jour, il a marché dans le vieux centre et il a découvert une petite librairie. Le soir, il a dîné dans un bouchon traditionnel et il a goûté une spécialité locale. Il a aussi assisté à un spectacle de musique.',
          vocabulary:[
            {en:'semaine',he:'שבוע'},{en:'passé',he:'בילה / עבר'},{en:'jours',he:'ימים'},{en:'marché',he:'הלך / צעד'},
            {en:'vieux',he:'עתיק / ישן'},{en:'découvert',he:'גילה'},{en:'librairie',he:'חנות ספרים'},{en:'soir',he:'ערב'},
            {en:'dîné',he:'אכל ארוחת ערב'},{en:'goûté',he:'טעם'},{en:'spectacle',he:'מופע'},{en:'musique',he:'מוזיקה'}
          ],
          questions:[
            {q:'מה אביב גילה במרכז העתיק של ליון?',opts:['חנות ספרים קטנה','מוזיאון לאמנות מודרנית','פארק גדול'],ans:'חנות ספרים קטנה',why:'בקטע כתוב: il a découvert une petite librairie.'},
            {q:'מה הוא עשה בערב בנוסף לארוחת הערב?',opts:['נכח במופע מוזיקה','נסע ברכבת לפריז','קנה בגדים'],ans:'נכח במופע מוזיקה',why:'בקטע כתוב: Il a aussi assisté à un spectacle de musique.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u2.x1',skill:'grammar',rule:'fr-passe-avoir',q:'Hier, j\'___ visité le vieux quartier.',opts:['ai','as','a'],ans:'ai',why:'עם je הפועל העוזר avoir הוא ai → j\'ai visité.',hint:'j\' + ai.'},
          {t:'mcq',id:'u2.x2',skill:'grammar',rule:'fr-passe-avoir',q:'Nous avons ___ un spectacle magnifique.',opts:['regardé','regarder','regardons'],ans:'regardé',why:'אחרי avons באה צורת העבר (participe passé) עם é.',hint:'מסתיים ב-é.'},
          {t:'type',id:'u2.x3',skill:'grammar',rule:'fr-passe-avoir',q:'כתוב בצרפתית: "אתמול עבדתי" (Hier, j\'ai + travaillé)',ans:['Hier, j\'ai travaillé','Hier j\'ai travaillé'],why:'Hier, j\'ai travaillé.',hint:'Hier, j\'ai travaillé.'},
          {t:'scr',id:'u2.x4',skill:'grammar',rule:'fr-passe-avoir',q:'סדר את המשפט: גילינו מסעדה טובה.',sentence:'Nous avons découvert un bon restaurant.',ans:['Nous avons découvert un bon restaurant.'],why:'Nous avons + découvert + un bon restaurant.',hint:'מתחילים ב-Nous.'},
          {t:'gap',id:'u2.x5',skill:'grammar',rule:'fr-passe-avoir',q:'השלם את הפועל העוזר המתאים ל-tu:',sentence:'Est-ce que tu ___ aimé le film ?',ans:['as'],why:'עם tu משתמשים ב-as: tu as aimé.',hint:'tu → as.'}
        ]
      },
      {
        id:'u3', n:3, icon:'🍽️', color:'cyan', cefr:level,
        title:'Au restaurant et faire des achats',
        he:'במסעדה וקניות (כמויות ובקשות מנומסות)',
        lead:'לומדים להזמין אוכל ושתייה בנימוס עם je voudrais, ולהשתמש בביטויי כמות ומילות יחס (du, de la, beaucoup de) ברמת A2.',
        canDo:['להזמין בנימוס במסעדה או בחנות עם Je voudrais…','להשתמש ב-du / de la / des ובכמויות (beaucoup de, un peu de)','לשאול על מחירים, תפריט והמלצות'],
        fact:'בצרפת נהוג תמיד לפתוח פנייה למוכר או למלצר במילה Bonjour לפני שמבקשים משהו.',
        rules:[
          {id:'fr-voudrais', title:'בקשה מנומסת – Je voudrais וביטויי כמות', short:'Je voudrais + שם עצם / פועל · du / de la / un peu de',
           formula:'Je voudrais un café, s\'il vous plaît.\nJe prends du pain et de la salade.\nJe bois un peu d\'eau / beaucoup de thé.',
           body:'במקום לומר Je veux ("אני רוצה" – ישיר מדי), אומרים <b>Je voudrais</b> ("הייתי רוצה"). כשמדברים על אוכל כמותי לא ספיר משתמשים ב-<b>du</b> (זכר), <b>de la</b> (נקבה), וכשיש תיאור כמות כמו <b>un peu de</b> (קצת) או <b>beaucoup de</b> (הרבה) משתמשים רק ב-<b>de</b>.',
           examples:[{en:'Bonjour, je voudrais réserver une table pour deux personnes.',he:'שלום, הייתי רוצה להזמין שולחן לשני אנשים.'},{en:'Je prends du poisson avec un peu de riz.',he:'אני לוקח דג עם קצת אורז.'},{en:'L\'addition, s\'il vous plaît.',he:'החשבון, בבקשה.'}],
           mistake:'beaucoup <b>des</b> fruits → beaucoup <b>de</b> fruits.',
           hook:'אחרי כמות (beaucoup / un peu / trop) תמיד בא de פשוט!'}
        ],
        words:[
          {en:'addition',he:'חשבון (במסעדה)',pron:'a-dee-SYON',ex:'L\'addition, s\'il vous plaît.',exHe:'החשבון, בבקשה.'},
          {en:'commander',he:'להזמין',pron:'ko-mahn-DEH',ex:'Nous sommes prêts à commander.',exHe:'אנחנו מוכנים להזמין.'},
          {en:'plat',he:'מנה',pron:'plah',ex:'Quel est le plat du jour ?',exHe:'מהי מנת היום?'},
          {en:'conseiller',he:'להמליץ / לייעץ',pron:'kon-say-YEH',ex:'Qu\'est-ce que vous me conseillez ?',exHe:'על מה אתה ממליץ לי?',skipGap:true},
          {en:'morceau',he:'חתיכה / פרוסה',pron:'mor-SOH',ex:'Je voudrais un morceau de fromage.',exHe:'הייתי רוצה חתיכת גבינה.'},
          {en:'bouteille',he:'בקבוק',pron:'boo-TAY',ex:'Une bouteille d\'eau fraîche, s\'il vous plaît.',exHe:'בקבוק מים קרים, בבקשה.'},
          {en:'marché',he:'שוק',pron:'mar-SHEH',ex:'J\'achète des légumes frais au marché.',exHe:'אני קונה ירקות טריים בשוק.'}
        ],
        reading:{
          title:'ארוחת צהריים בביסטרו',
          passage:'À midi, Aviv entre dans un bistrot animé. Le serveur apporte la carte et présente le plat du jour : du saumon grillé avec des légumes du marché. Aviv dit : « Bonjour, je voudrais le plat du jour et une carafe d\'eau, s\'il vous plaît. » À la fin du repas, il demande un café et l\'addition.',
          vocabulary:[
            {en:'midi',he:'צהריים'},{en:'bistrot',he:'ביסטרו / מסעדה'},{en:'serveur',he:'מלצר'},{en:'carte',he:'תפריט'},
            {en:'plat',he:'מנה'},{en:'saumon',he:'סלמון'},{en:'légumes',he:'ירקות'},{en:'marché',he:'שוק'},
            {en:'voudrais',he:'הייתי רוצה'},{en:'carafe',he:'קנקן'},{en:'repas',he:'ארוחה'},{en:'addition',he:'חשבון'}
          ],
          questions:[
            {q:'מהי מנת היום שהמלצר מציג?',opts:['סלמון בגריל עם ירקות מהשוק','מרק בצל וגבינה','עוף עם תפוחי אדמה'],ans:'סלמון בגריל עם ירקות מהשוק',why:'בקטע כתוב: du saumon grillé avec des légumes du marché.'},
            {q:'מה אביב מבקש בסוף הארוחה?',opts:['קפה ואת החשבון','קינוח שוקולד','עוד קנקן מים'],ans:'קפה ואת החשבון',why:'בקטע כתוב: il demande un café et l\'addition.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u3.x1',skill:'grammar',rule:'fr-voudrais',q:'איך מבקשים בנימוס: "הייתי רוצה להזמין שולחן"?',opts:['Je voudrais réserver une table.','Je veux réserver une table.','J\'ai réservé une table.'],ans:'Je voudrais réserver une table.',why:'Je voudrais היא הצורה המנומסת לבקשה.',hint:'Je voudrais…'},
          {t:'mcq',id:'u3.x2',skill:'grammar',rule:'fr-voudrais',q:'Il achète beaucoup ___ fruits au marché.',opts:['de','des','du'],ans:'de',why:'אחרי ביטוי כמות כמו beaucoup משתמשים ב-de.',hint:'beaucoup + de.'},
          {t:'type',id:'u3.x3',skill:'grammar',rule:'fr-voudrais',q:'כתוב בצרפתית: "החשבון, בבקשה"',ans:['L\'addition, s\'il vous plaît','L\'addition s\'il vous plaît'],why:'L\'addition, s\'il vous plaît.',hint:'L\'addition…'},
          {t:'scr',id:'u3.x4',skill:'grammar',rule:'fr-voudrais',q:'סדר את המשפט: מהי מנת היום?',sentence:'Quel est le plat du jour ?',ans:['Quel est le plat du jour ?'],why:'Quel est + le plat du jour ?',hint:'מתחילים ב-Quel.'},
          {t:'gap',id:'u3.x5',skill:'grammar',rule:'fr-voudrais',q:'השלם את המילה החסרה לבקשה מנומסת:',sentence:'Bonjour, je ___ un café, s\'il vous plaît.',ans:['voudrais'],why:'Je voudrais = הייתי רוצה.',hint:'מתחיל ב-v.'}
        ]
      },
      {
        id:'u4', n:4, icon:'🚄', color:'gold', cefr:level,
        title:'Voyages, déplacements et comparaisons',
        he:'נסיעות, התמצאות והשוואות',
        lead:'ביחידה הרביעית לומדים להתמצא בעיר ובתחבורה, להשוות בין אפשרויות עם plus / moins / aussi… que, ולתת או לבקש הכוונה.',
        canDo:['להשוות בין מקומות ואמצעי תחבורה (plus rapide que…)','לבקש ולהבין הוראות הגעה בעיר','לקנות כרטיסים ולהסתדר בתחנת הרכבת'],
        fact:'רכבת ה-TGV הצרפתית מגיעה למהירות של 320 קמ"ש ומחברת בין ערים מרכזיות תוך שעתיים.',
        rules:[
          {id:'fr-comparatif', title:'השוואה בצרפתית – Le comparatif', short:'plus / moins / aussi + תואר + que',
           formula:'Le train est plus rapide que la voiture. (הרכבת מהירה יותר מהמכונית)\nLe bus est moins cher que le taxi. (האוטובוס זול יותר מהמונית)\nCe quartier est aussi calme que l\'autre. (השכונה הזו שקטה כמו האחרת)',
           body:'כדי להשוות בין שני דברים בצרפתית: שמים <b>plus</b> (יותר), <b>moins</b> (פחות) או <b>aussi</b> (אותו דבר) לפני התואר, ואחריו את המילה <b>que</b> (מאשר / כמו). יוצא דופן חשוב: טוב יותר = <b>meilleur(e) que</b>.',
           examples:[{en:'Le TGV est plus rapide que le bus.',he:'הרכבת המהירה מהירה יותר מהאוטובוס.'},{en:'Ce billet est moins cher aujourd\'hui.',he:'הכרטיס הזה זול יותר היום.'},{en:'La boulangerie est tout droit, puis à gauche.',he:'המאפייה ישר, ואז שמאלה.'}],
           mistake:'plus <b>bon</b> que → <b>meilleur</b> que.',
           hook:'plus… que (+) · moins… que (-) · aussi… que (=).'}
        ],
        words:[
          {en:'gare',he:'תחנת רכבת',pron:'gahr',ex:'La gare est à dix minutes à pied.',exHe:'תחנת הרכבת נמצאת במרחק עשר דקות הליכה.'},
          {en:'billet',he:'כרטיס נסיעה',pron:'bee-YEH',ex:'J\'ai réservé un billet de train.',exHe:'הזמנתי כרטיס רכבת.'},
          {en:'rapide',he:'מהיר',pron:'ra-PEED',ex:'Le métro est plus rapide que le bus.',exHe:'המטרו מהיר יותר מהאוטובוס.'},
          {en:'cher',he:'יקר',pron:'shair',ex:'Ce trajet est moins cher le matin.',exHe:'הנסיעה הזו זולה יותר בבוקר.'},
          {en:'droite',he:'ימין / ימינה',pron:'drwat',ex:'Tournez à droite après le pont.',exHe:'פנו ימינה אחרי הגשר.'},
          {en:'gauche',he:'שמאל / שמאלה',pron:'gohsh',ex:'La pharmacie est à gauche de la banque.',exHe:'בית המרקחת נמצא משמאל לבנק.'},
          {en:'horaire',he:'לוח זמנים',pron:'o-RAIR',ex:'Je vérifie les horaires des trains.',exHe:'אני בודק את לוחות הזמנים של הרכבות.',skipGap:true}
        ],
        reading:{
          title:'נסיעה ברכבת המהירה',
          passage:'Pour aller de Paris à Marseille, Aviv compare les moyens de transport. L\'avion est rapide, mais l\'aéroport est loin du centre. Le train TGV est plus pratique parce que la gare est au cœur de la ville. De plus, le billet de train est moins cher s\'il réserve à l\'avance.',
          vocabulary:[
            {en:'aller',he:'לנסוע / ללכת'},{en:'compare',he:'משווה'},{en:'transport',he:'תחבורה'},{en:'avion',he:'מטוס'},
            {en:'rapide',he:'מהיר'},{en:'loin',he:'רחוק'},{en:'pratique',he:'נוח / שימושי'},{en:'gare',he:'תחנת רכבת'},
            {en:'ville',he:'עיר'},{en:'billet',he:'כרטיס'},{en:'cher',he:'יקר'},{en:'avance',he:'מראש'}
          ],
          questions:[
            {q:'למה רכבת ה-TGV נוחה יותר עבור אביב?',opts:['כי תחנת הרכבת נמצאת בלב העיר','כי היא חינמית בסופי שבוע','כי אין צורך בכרטיס'],ans:'כי תחנת הרכבת נמצאת בלב העיר',why:'בקטע כתוב: parce que la gare est au cœur de la ville.'},
            {q:'מתי כרטיס הרכבת זול יותר?',opts:['כשמזמינים מראש','כשקונים במטוס','רק בלילה'],ans:'כשמזמינים מראש',why:'בקטע כתוב: moins cher s\'il réserve à l\'avance.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u4.x1',skill:'grammar',rule:'fr-comparatif',q:'Le train est plus rapide ___ la voiture.',opts:['que','de','comme'],ans:'que',why:'בהשוואה עם plus/moins משתמשים ב-que.',hint:'plus + תואר + que.'},
          {t:'mcq',id:'u4.x2',skill:'grammar',rule:'fr-comparatif',q:'איך אומרים "זול יותר" (פחות יקר) בצרפתית?',opts:['moins cher','plus cher','aussi cher'],ans:'moins cher',why:'cher = יקר, ולכן moins cher = פחות יקר (זול יותר).',hint:'moins = פחות.'},
          {t:'type',id:'u4.x3',skill:'grammar',rule:'fr-comparatif',q:'תרגם לצרפתית: "תחנת הרכבת" (השתמש ב-la)',ans:['la gare','La gare'],why:'la gare = תחנת הרכבת.',hint:'la g…'},
          {t:'scr',id:'u4.x4',skill:'grammar',rule:'fr-comparatif',q:'סדר את המשפט: המטרו מהיר יותר מהאוטובוס.',sentence:'Le métro est plus rapide que le bus.',ans:['Le métro est plus rapide que le bus.'],why:'Le métro est + plus rapide que + le bus.',hint:'מתחילים ב-Le métro.'},
          {t:'gap',id:'u4.x5',skill:'grammar',rule:'fr-comparatif',q:'השלם את מילת ההשוואה ("טוב יותר" = meilleur ___):',sentence:'Ce gâteau est meilleur ___ l\'autre.',ans:['que'],why:'meilleur que = טוב יותר מ-.',hint:'3 אותיות, מתחילה ב-q.'}
        ]
      }
    ];
  }
  if(ui==='es'){
    return [
      {
        id:'u1', n:1, icon:'🍳', color:'pink', cefr:level,
        title:'Gastronomy & Culinary Experiences',
        he:'Gastronomía y experiencias culinarias',
        lead:'En esta unidad de nivel B1 practicarás cómo hablar de experiencias culinarias, recetas e ingredientes usando el Present Perfect y el Past Simple.',
        canDo:['Diferenciar entre Present Perfect (experiencias) y Past Simple (momentos específicos)','Describir platos, técnicas de cocina e ingredientes en inglés','Expresar opiniones sobre restaurantes y tendencias gastronómicas'],
        fact:'El inglés culinario adoptó cientos de términos internacionales, pero los verbos de técnica (simmer, roast, whisk) son puramente anglosajones.',
        rules:[
          {id:'es-b1-perf-past', title:'Present Perfect vs. Past Simple', short:'have/has + participio (experiencia) vs. verbo en pasado (fecha concreta)',
           formula:'I have tried Peruvian food several times. (experiencia sin fecha)\nI tried that recipe last Saturday. (momento específico en el pasado)',
           body:'Usamos <b>Present Perfect</b> (have/has + past participle) para hablar de experiencias de vida o acciones con relevancia actual sin decir cuándo ocurrieron. Usamos <b>Past Simple</b> cuando mencionamos un momento cerrado en el pasado (<i>yesterday, last week, in 2022</i>).',
           examples:[{en:'Have you ever baked sourdough bread at home?',he:'¿Alguna vez has horneado pan de masa madre en casa?'},{en:'She opened her own catering business two years ago.',he:'Ella abrió su propio negocio de catering hace dos años.'},{en:'We have already tasted the new seasonal menu.',he:'Ya hemos probado el nuevo menú de temporada.'}],
           mistake:'I <b>have visited</b> that restaurant yesterday. → I <b>visited</b> that restaurant yesterday.',
           hook:'Si hay fecha o "yesterday / last / ago" → Past Simple. Si es experiencia abierta → Present Perfect.'}
        ],
        words:[
          {en:'ingredient',he:'ingrediente',pron:'in-GREE-dee-ent',ex:'Fresh herbs are the key ingredient in this sauce.',exHe:'Las hierbas frescas son el ingrediente clave en esta salsa.'},
          {en:'recipe',he:'receta',pron:'RES-ih-pee',ex:'She has adapted a traditional family recipe.',exHe:'Ella ha adaptado una receta familiar tradicional.'},
          {en:'flavor',he:'sabor',pron:'FLAY-ver',ex:'Roasting the garlic gives the dish a rich flavor.',exHe:'Asar el ajo le da al plato un sabor rico.'},
          {en:'season',he:'sazonar / condimentar',pron:'SEE-zen',ex:'Always season the soup before serving it.',exHe:'Sazona siempre la sopa antes de servirla.'},
          {en:'cuisine',he:'cocina / gastronomía',pron:'kwih-ZEEN',ex:'Mediterranean cuisine uses plenty of olive oil.',exHe:'La cocina mediterránea utiliza abundante aceite de oliva.'},
          {en:'homemade',he:'casero / hecho en casa',pron:'hohm-MAYD',ex:'Nothing beats homemade pasta on a Sunday.',exHe:'Nada supera a la pasta casera un domingo.'},
          {en:'appetizer',he:'entrante / aperitivo',pron:'AP-eh-ty-zer',ex:'We ordered a light appetizer to share.',exHe:'Pedimos un entrante ligero para compartir.'}
        ],
        reading:{
          title:'De la cocina casera a un proyecto gastronómico',
          passage:'Over the last three years, Sofia has transformed her passion for cooking into a thriving local business. She started by testing recipes in her apartment and sharing photos online. Last spring, she rented a small commercial kitchen in the city center. Since then, she has supplied fresh, homemade meals to dozens of offices and has recently launched weekend cooking workshops.',
          vocabulary:[
            {en:'transformed',he:'transformado'},{en:'passion',he:'pasión'},{en:'thriving',he:'próspero'},{en:'business',he:'negocio'},
            {en:'recipes',he:'recetas'},{en:'spring',he:'primavera'},{en:'rented',he:'alquiló'},{en:'kitchen',he:'cocina'},
            {en:'supplied',he:'suministrado'},{en:'homemade',he:'caseras'},{en:'launched',he:'lanzado'},{en:'workshops',he:'talleres'}
          ],
          questions:[
            {q:'¿Cuándo alquiló Sofía una cocina comercial?',opts:['La primavera pasada','Hace tres días','Todavía cocina en su apartamento'],ans:'La primavera pasada',why:'El texto dice: "Last spring, she rented a small commercial kitchen".'},
            {q:'¿Qué actividad nueva ha lanzado recientemente?',opts:['Talleres de cocina de fin de semana','Un libro de arquitectura','Una tienda de ropa'],ans:'Talleres de cocina de fin de semana',why:'El texto dice: "has recently launched weekend cooking workshops".'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u1.x1',skill:'grammar',rule:'es-b1-perf-past',q:'Elige la opción correcta: I ___ this Mediterranean recipe three times so far.',opts:['have made','made','am making'],ans:'have made',why:'"So far" (hasta ahora) indica experiencia acumulada → Present Perfect (have made).',hint:'Experiencia hasta hoy → have + participio.'},
          {t:'mcq',id:'u1.x2',skill:'grammar',rule:'es-b1-perf-past',q:'We ___ a wonderful bistro in Madrid last month.',opts:['discovered','have discovered','discover'],ans:'discovered',why:'"Last month" es un momento cerrado en el pasado → Past Simple.',hint:'"Last month" requiere Past Simple.'},
          {t:'type',id:'u1.x3',skill:'grammar',rule:'es-b1-perf-past',q:'Completa con Present Perfect: She ___ (open) a new bakery recently.',ans:['has opened'],why:'She + has + opened.',hint:'has + verbo con -ed.'},
          {t:'scr',id:'u1.x4',skill:'grammar',rule:'es-b1-perf-past',q:'Ordena la pregunta en inglés: ¿Alguna vez has probado la pasta casera?',sentence:'Have you ever tried homemade pasta?',ans:['Have you ever tried homemade pasta?'],why:'Have + you + ever + tried + homemade pasta?',hint:'Empieza con Have.'},
          {t:'gap',id:'u1.x5',skill:'grammar',rule:'es-b1-perf-past',q:'Completa con el pasado simple de "cook":',sentence:'Last night, we ___ dinner for our guests.',ans:['cooked'],why:'"Last night" requiere Past Simple: cooked.',hint:'cook + ed.'}
        ]
      },
      {
        id:'u2', n:2, icon:'💼', color:'purple', cefr:level,
        title:'Business, Innovation & Negotiations',
        he:'Negocios, innovación y proyectos',
        lead:'Aprende a expresar planes futuros, predicciones y condiciones reales en el mundo de los negocios usando First Conditional y conectores como unless y as soon as.',
        canDo:['Usar el First Conditional para negociar y planificar proyectos','Conectar ideas con unless, as soon as y provided that','Hablar sobre presupuestos, clientes y estrategias comerciales'],
        fact:'En reuniones internacionales de negocios en inglés, usar condicionales suaviza las propuestas y muestra profesionalidad.',
        rules:[
          {id:'es-b1-first-cond', title:'First Conditional y conectores temporales', short:'If / Unless / As soon as + Present Simple, will + verbo',
           formula:'If we improve the design, clients will invest more.\nUnless we reduce costs, the budget won\'t be enough.\nI will call you as soon as the meeting finishes.',
           body:'En las oraciones condicionales reales (<b>First Conditional</b>), la parte que lleva <b>if</b>, <b>unless</b> (a menos que) o <b>as soon as</b> (tan pronto como) va en <b>Present Simple</b>, aunque se refiera al futuro. El resultado lleva <b>will / won\'t / can / might</b> + verbo base.',
           examples:[{en:'If the client approves the proposal, we will launch in May.',he:'Si el cliente aprueba la propuesta, lanzaremos en mayo.'},{en:'We won\'t sign the contract unless they change the deadline.',he:'No firmaremos el contrato a menos que cambien la fecha límite.'},{en:'I will send the report as soon as I arrive at the office.',he:'Enviaré el informe tan pronto como llegue a la oficina.'}],
           mistake:'If the client <b>will approve</b>… → If the client <b>approves</b>…',
           hook:'Después de if / unless / as soon as nunca pongas "will": usa Present Simple.'}
        ],
        words:[
          {en:'budget',he:'presupuesto',pron:'BUJ-it',ex:'We need to stay within our annual budget.',exHe:'Necesitamos mantenernos dentro de nuestro presupuesto anual.'},
          {en:'deadline',he:'fecha límite',pron:'DED-lyn',ex:'The deadline for the design project is Friday.',exHe:'La fecha límite para el proyecto de diseño es el viernes.'},
          {en:'proposal',he:'propuesta',pron:'pruh-POH-zel',ex:'She presented a clear business proposal.',exHe:'Ella presentó una propuesta de negocios clara.'},
          {en:'invest',he:'invertir',pron:'in-VEST',ex:'They want to invest in sustainable fashion.',exHe:'Quieren invertir en moda sostenible.'},
          {en:'schedule',he:'horario / programar',pron:'SKEJ-ool',ex:'Let\'s schedule a call with the supplier.',exHe:'Programemos una llamada con el proveedor.'},
          {en:'profit',he:'beneficio / ganancia',pron:'PROF-it',ex:'The company increased its profit this quarter.',exHe:'La empresa aumentó sus ganancias este trimestre.'},
          {en:'partner',he:'socio / socia',pron:'PART-ner',ex:'She is looking for a reliable business partner.',exHe:'Está buscando un socio comercial confiable.'}
        ],
        reading:{
          title:'Lanzamiento de una marca creativa',
          passage:'Elena and her business partner are preparing to launch an online store that combines modern fashion and artisanal home decor. If their marketing campaign succeeds this month, they will expand to international shipping before the holidays. However, they won\'t sign with the new manufacturer unless the company guarantees sustainable materials and fair delivery deadlines.',
          vocabulary:[
            {en:'partner',he:'socio'},{en:'launch',he:'lanzar'},{en:'combines',he:'combina'},{en:'fashion',he:'moda'},
            {en:'campaign',he:'campaña'},{en:'succeeds',he:'tiene éxito'},{en:'expand',he:'expandirse'},{en:'shipping',he:'envío'},
            {en:'manufacturer',he:'fabricante'},{en:'unless',he:'a menos que'},{en:'sustainable',he:'sostenibles'},{en:'deadlines',he:'plazos'}
          ],
          questions:[
            {q:'¿Qué harán Elena y su socio si la campaña de marketing tiene éxito?',opts:['Ampliarán los envíos a nivel internacional','Cerrarán la tienda en línea','Cambiarán de sector a la gastronomía'],ans:'Ampliarán los envíos a nivel internacional',why:'El texto dice: "they will expand to international shipping".'},
            {q:'¿Bajo qué condición firmarán con el nuevo fabricante?',opts:['Solo si garantiza materiales sostenibles y plazos justos','Si reduce el precio a la mitad','Si está ubicado en la misma calle'],ans:'Solo si garantiza materiales sostenibles y plazos justos',why:'El texto dice: "unless the company guarantees sustainable materials and fair delivery deadlines".'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u2.x1',skill:'grammar',rule:'es-b1-first-cond',q:'If the client ___ the budget today, we will start tomorrow.',opts:['approves','will approve','approved'],ans:'approves',why:'En la cláusula con "if" usamos Present Simple (approves).',hint:'the client (he/she) + Present Simple.'},
          {t:'mcq',id:'u2.x2',skill:'grammar',rule:'es-b1-first-cond',q:'We won\'t finish on time ___ everyone helps with the presentation.',opts:['unless','if not','as soon'],ans:'unless',why:'"Unless" significa "a menos que".',hint:'Equivale a "a menos que".'},
          {t:'type',id:'u2.x3',skill:'grammar',rule:'es-b1-first-cond',q:'Traduce la palabra: "presupuesto"',ans:['budget'],why:'Presupuesto = budget.',hint:'Empieza por b (6 letras).'},
          {t:'scr',id:'u2.x4',skill:'grammar',rule:'es-b1-first-cond',q:'Ordena la frase: Te llamaré tan pronto como termine la reunión.',sentence:'I will call you as soon as the meeting ends.',ans:['I will call you as soon as the meeting ends.'],why:'I will call you + as soon as + the meeting ends.',hint:'Empieza con I will.'},
          {t:'gap',id:'u2.x5',skill:'grammar',rule:'es-b1-first-cond',q:'Completa con "will" para formar el resultado del condicional:',sentence:'If we invest in quality, customers ___ trust our brand.',ans:['will'],why:'El resultado del First Conditional lleva will + verbo base.',hint:'Futuro con w…'}
        ]
      },
      {
        id:'u3', n:3, icon:'🏛️', color:'cyan', cefr:level,
        title:'Architecture, Design & Urban Spaces',
        he:'Arquitectura, diseño y espacios urbanos',
        lead:'En esta unidad aprenderás a describir edificios, interiores y obras arquitectónicas utilizando la voz pasiva (Passive Voice) y cláusulas relativas.',
        canDo:['Usar la voz pasiva en presente y pasado (is built / was designed by)','Describir materiales, estilos arquitectónicos y espacios interiores','Unir información con who, which, that y where'],
        fact:'La arquitectura sostenible moderna reutiliza materiales locales para reducir la huella de carbono de los edificios.',
        rules:[
          {id:'es-b1-passive', title:'La voz pasiva (Passive Voice) en presente y pasado', short:'am/is/are/was/were + participio pasado (+ by)',
           formula:'This building was designed by a famous architect in 1998.\nNatural stone and glass are used in modern facades.',
           body:'Usamos la <b>voz pasiva</b> cuando el objeto o edificio es más importante que quién hizo la acción. Se forma con el verbo <b>to be</b> (<i>is / are / was / were</i>) seguido del <b>past participle</b> (<i>designed, built, restored, made</i>). Para indicar el autor usamos <b>by</b>.',
           examples:[{en:'The old warehouse was converted into a bright design studio.',he:'El antiguo almacén fue convertido en un luminoso estudio de diseño.'},{en:'Many contemporary homes are built with recycled materials.',he:'Muchas casas contemporáneas se construyen con materiales reciclados.'},{en:'The exhibition is visited by thousands of architects every year.',he:'La exposición es visitada por miles de arquitectos cada año.'}],
           mistake:'The museum <b>designed</b> by Zaha Hadid. → The museum <b>was designed</b> by Zaha Hadid.',
           hook:'No olvides el verbo "to be" (was / were / is / are) antes del participio.'}
        ],
        words:[
          {en:'architect',he:'arquitecto / arquitecta',pron:'AR-kih-tekt',ex:'The architect presented the 3D model of the house.',exHe:'La arquitecta presentó el modelo 3D de la casa.'},
          {en:'sustainable',he:'sostenible',pron:'suh-STAY-nuh-bel',ex:'Sustainable architecture saves energy and water.',exHe:'La arquitectura sostenible ahorra energía y agua.'},
          {en:'restore',he:'restaurar',pron:'rih-STOR',ex:'They plan to restore the historic facade.',exHe:'Planean restaurar la fachada histórica.'},
          {en:'spacious',he:'espacioso / amplio',pron:'SPAY-shus',ex:'The living room feels bright and spacious.',exHe:'El salón se siente luminoso y espacioso.'},
          {en:'structure',he:'estructura',pron:'STRUK-cher',ex:'The steel structure supports the glass roof.',exHe:'La estructura de acero sostiene el techo de cristal.'},
          {en:'layout',he:'distribución / diseño',pron:'LAY-owt',ex:'An open-plan layout connects the kitchen and dining area.',exHe:'Una distribución abierta conecta la cocina y el comedor.'},
          {en:'courtyard',he:'patio interior',pron:'KORT-yard',ex:'The rooms are organized around a central courtyard.',exHe:'Las habitaciones están organizadas alrededor de un patio central.'}
        ],
        reading:{
          title:'Un edificio histórico renovado',
          passage:'In the heart of the district stands an old textile factory that was built in the nineteenth century. Five years ago, the building was purchased by a group of young architects and was carefully restored. Today, the ground floor is used as a culinary market and café, while the upper floors house spacious studios where designers and fashion creators work together.',
          vocabulary:[
            {en:'factory',he:'fábrica'},{en:'built',he:'construida'},{en:'century',he:'siglo'},{en:'purchased',he:'comprado'},
            {en:'architects',he:'arquitectos'},{en:'restored',he:'restaurado'},{en:'ground',he:'planta baja'},{en:'market',he:'mercado'},
            {en:'upper',he:'superiores'},{en:'spacious',he:'espaciosos'},{en:'studios',he:'estudios'},{en:'designers',he:'diseñadores'}
          ],
          questions:[
            {q:'¿Qué era originalmente el edificio en el siglo XIX?',opts:['Una antigua fábrica textil','Un hotel de lujo','Una estación de tren'],ans:'Una antigua fábrica textil',why:'El texto dice: "an old textile factory that was built in the nineteenth century".'},
            {q:'¿Para qué se utiliza hoy la planta baja?',opts:['Como mercado gastronómico y cafetería','Como aparcamiento privado','Como almacén de madera'],ans:'Como mercado gastronómico y cafetería',why:'El texto dice: "the ground floor is used as a culinary market and café".'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u3.x1',skill:'grammar',rule:'es-b1-passive',q:'This iconic bridge ___ built in 2005.',opts:['was','is','has'],ans:'was',why:'"In 2005" es pasado y "bridge" es singular → was built.',hint:'Pasado singular del verbo to be.'},
          {t:'mcq',id:'u3.x2',skill:'grammar',rule:'es-b1-passive',q:'Recycled wood and glass ___ used in this studio.',opts:['are','is','was'],ans:'are',why:'Dos materiales (plural) en presente → are used.',hint:'Plural en presente.'},
          {t:'type',id:'u3.x3',skill:'grammar',rule:'es-b1-passive',q:'Completa en voz pasiva (pasado): The house ___ designed by a local architect.',ans:['was'],why:'The house (singular) + was designed.',hint:'3 letras: w…'},
          {t:'scr',id:'u3.x4',skill:'grammar',rule:'es-b1-passive',q:'Ordena la frase: La fachada histórica fue restaurada el año pasado.',sentence:'The historic facade was restored last year.',ans:['The historic facade was restored last year.'],why:'The historic facade + was restored + last year.',hint:'Empieza con The historic.'},
          {t:'gap',id:'u3.x5',skill:'grammar',rule:'es-b1-passive',q:'Completa con la preposición que introduce al autor en voz pasiva:',sentence:'The pavilion was designed ___ an Italian team.',ans:['by'],why:'En la voz pasiva usamos "by" para indicar quién realizó la acción.',hint:'2 letras: b…'}
        ]
      },
      {
        id:'u4', n:4, icon:'👗', color:'gold', cefr:level,
        title:'Fashion, Style & Creative Trends',
        he:'Moda, estilo y tendencias creativas',
        lead:'En la cuarta unidad practicarás modales de deducción y consejo, comparaciones avanzadas y vocabulario sobre moda, tejidos y sostenibilidad.',
        canDo:['Dar recomendaciones y expresar opiniones matizadas con should, ought to, might y must','Hablar sobre tendencias de moda, tejidos y diseño ético','Debatir sobre calidad, estilo personal y consumo responsable'],
        fact:'Las marcas de moda de autor priorizan cada vez más tejidos orgánicos y colecciones cápsula atemporales.',
        rules:[
          {id:'es-b1-modals', title:'Modales de consejo, posibilidad y deducción (should, might, must)', short:'should / must / might / can\'t + verbo en forma base',
           formula:'You should invest in timeless pieces. (consejo)\nThat jacket must be handmade—look at the stitching! (deducción segura)\nThis trend might become popular next winter. (posibilidad)',
           body:'En nivel B1 usamos verbos modales no solo para obligación, sino también para deducir y aconsejar: <b>should</b> (deberías), <b>must</b> (debe de ser – certeza lógica), <b>might / could</b> (puede que – posibilidad) y <b>can\'t</b> (no puede ser). Siempre van seguidos del verbo sin "to".',
           examples:[{en:'Designers should choose durable fabrics.',he:'Los diseñadores deberían elegir tejidos duraderos.'},{en:'That silk dress must be very comfortable.',he:'Ese vestido de seda debe de ser muy cómodo.'},{en:'We might attend the fashion exhibition in Milan.',he:'Puede que asistamos a la exposición de moda en Milán.'}],
           mistake:'She must <b>to be</b> the designer. → She must <b>be</b> the designer.',
           hook:'Después de must / should / might el verbo va directo, nunca lleva "to".'}
        ],
        words:[
          {en:'fabric',he:'tejido / tela',pron:'FAB-rik',ex:'Linen is a breathable fabric for summer.',exHe:'El lino es un tejido transpirable para el verano.'},
          {en:'trend',he:'tendencia',pron:'TREND',ex:'Minimalist tailoring is a major trend this year.',exHe:'La sastrería minimalista es una gran tendencia este año.'},
          {en:'pattern',he:'patrón / estampado',pron:'PAT-ern',ex:'She sketched a geometric pattern for the collection.',exHe:'Ella dibujó un patrón geométrico para la colección.'},
          {en:'tailored',he:'a medida / entallado',pron:'TAY-lerd',ex:'A tailored blazer looks elegant in any business meeting.',exHe:'Una chaqueta entallada luce elegante en cualquier reunión de negocios.'},
          {en:'timeless',he:'atemporal',pron:'TYM-les',ex:'Good architecture and classic fashion are timeless.',exHe:'La buena arquitectura y la moda clásica son atemporales.'},
          {en:'craftsmanship',he:'artesanía / manufactura',pron:'KRAFTS-mun-ship',ex:'Customers appreciate high-quality craftsmanship.',exHe:'Los clientes aprecian la artesanía de alta calidad.'},
          {en:'wardrobe',he:'armario / vestuario',pron:'WOR-drohb',ex:'Building a capsule wardrobe saves time every morning.',exHe:'Crear un armario cápsula ahorra tiempo cada mañana.'}
        ],
        reading:{
          title:'El auge del armario cápsula y el diseño ético',
          passage:'More consumers are rethinking how they buy clothes. Instead of following fast trends that disappear in a few weeks, many professionals prefer a capsule wardrobe made of timeless, tailored garments. Although high-quality fabrics and ethical craftsmanship cost more at first, these pieces last for years and can be combined effortlessly for both business meetings and social events.',
          vocabulary:[
            {en:'consumers',he:'consumidores'},{en:'trends',he:'tendencias'},{en:'disappear',he:'desaparecen'},{en:'wardrobe',he:'armario'},
            {en:'timeless',he:'atemporales'},{en:'tailored',he:'a medida / de corte'},{en:'garments',he:'prendas'},{en:'fabrics',he:'tejidos'},
            {en:'craftsmanship',he:'artesanía'},{en:'pieces',he:'piezas'},{en:'combined',he:'combinadas'},{en:'meetings',he:'reuniones'}
          ],
          questions:[
            {q:'¿Qué prefieren muchos profesionales en lugar de las tendencias rápidas?',opts:['Un armario cápsula con prendas atemporales y bien cortadas','Comprar ropa nueva todas las semanas','Usar únicamente ropa deportiva'],ans:'Un armario cápsula con prendas atemporales y bien cortadas',why:'El texto dice: "prefer a capsule wardrobe made of timeless, tailored garments".'},
            {q:'¿Cuál es la ventaja de los tejidos de alta calidad según el texto?',opts:['Duran años y se combinan fácilmente','Son siempre los más baratos de producir','Solo se pueden usar una vez'],ans:'Duran años y se combinan fácilmente',why:'El texto dice: "these pieces last for years and can be combined effortlessly".'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u4.x1',skill:'grammar',rule:'es-b1-modals',q:'Look at the fine details on that coat—it ___ be handmade!',opts:['must','shouldn\'t','can'],ans:'must',why:'Usamos "must" para una deducción lógica casi segura.',hint:'Deducción positiva segura.'},
          {t:'mcq',id:'u4.x2',skill:'grammar',rule:'es-b1-modals',q:'Brands ___ use more sustainable fabrics in their collections.',opts:['should','might to','must to'],ans:'should',why:'"Should" + verbo base expresa recomendación.',hint:'Sin "to".'},
          {t:'type',id:'u4.x3',skill:'grammar',rule:'es-b1-modals',q:'Traduce al inglés: "tejido / tela"',ans:['fabric'],why:'Tejido o tela = fabric.',hint:'Empieza con f (6 letras).'},
          {t:'scr',id:'u4.x4',skill:'grammar',rule:'es-b1-modals',q:'Ordena la frase: Puede que asistamos al desfile de moda mañana.',sentence:'We might attend the fashion show tomorrow.',ans:['We might attend the fashion show tomorrow.'],why:'We + might + attend + the fashion show tomorrow.',hint:'Empieza con We might.'},
          {t:'gap',id:'u4.x5',skill:'grammar',rule:'es-b1-modals',q:'Completa con el verbo base "be" después del modal:',sentence:'Good design should ___ both functional and beautiful.',ans:['be'],why:'Después de un verbo modal (should) siempre va el infinitivo sin "to" (be).',hint:'Verbo ser/estar en forma base.'}
        ]
      }
    ];
  }
  const isBarry = S.name==='בארי' || CURRENT_LEARNER_PROFILE.id==='BARRY' || CURRENT_LEARNER_PROFILE.interests.includes('כדורגל');
  if(isBarry){
    return [
      {
        id:'u1', n:1, icon:'⚽', color:'lime', cefr:'A2',
        title:'Match Day, Tactics & Teamwork',
        he:'יום המשחק, טקטיקה ועבודת צוות (כדורגל וספורט A2)',
        lead:'אתה כבר יודע אנגלית בסיסית. עכשיו ברמת A2 לומדים לתאר משחקים מרגשים, פעולות מהירות על המגרש וניצחונות גדולים באמצעות פעלים לא-רגילים בעבר (Past Simple).',
        canDo:['לספר על משחק כדורגל ואירועי ספורט בעבר באנגלית','להשתמש בפעלים לא-רגילים בעבר (won, scored, ran, caught, beat)','לתאר עבודת צוות, אסטרטגיה ומהלכים על המגרש'],
        fact:'כדורגל הוא הספורט הנצפה ביותר בעולם עם מעל 4 מיליארד אוהדים! בעיטת הכדורגל המהירה ביותר שנמדדה אי פעם הגיעה למהירות מדהימה של 210 קמ"ש.',
        rules:[
          {id:'a2-past-irregular', title:'פעלים לא-רגילים בעבר (Past Simple Irregular Verbs)', short:'win → won · run → ran · score → scored · catch → caught',
           formula:'Subject + Past verb (ran / scored / won / beat)\nWe won the championship yesterday!\nHe scored a brilliant goal in the 90th minute.',
           body:'בזמן Past Simple, פעלים רבים באנגלית אינם מקבלים -ed אלא משנים צורה לחלוטין: <b>win</b> הופך ל-<b>won</b>, <b>run</b> הופך ל-<b>ran</b>, <b>catch</b> הופך ל-<b>caught</b>. משתמשים בצורות האלו כדי לספר מה קרה במשחק שהסתיים.',
           examples:[{en:'Our team won the championship yesterday.',he:'הקבוצה שלנו זכתה באליפות אתמול.'},{en:'He ran past three defenders and scored.',he:'הוא רץ מעבר לשלושה מגנים והבקיע.'},{en:'The goalkeeper caught the ball in the last second.',he:'השוער תפס את הכדור בשנייה האחרונה.'}],
           mistake:'We <b>winned</b> the final game. → We <b>won</b> the final game.',
           hook:'פעלים חזקים בספורט משנים צורה בעבר: win הופך ל-won, ו-run הופך ל-ran!'},
          {id:'a2-time-past', title:'ביטויי זמן בעבר: yesterday, last week, ago', short:'yesterday / last match / two days ago',
           formula:'Time expression at start or end of sentence:\nYesterday, we practiced penalties.\nOur team beat the rivals two weeks ago.',
           body:'כדי לדייק מתי התרחש המשחק או האימון, מוסיפים ביטויי זמן בעבר: <b>yesterday</b> (אתמול), <b>last week / last match</b> (בשבוע שעבר / במשחק שעבר), או <b>ago</b> (לפני – לדוגמה: three days ago).',
           examples:[{en:'We had intense training yesterday.',he:'היה לנו אימון אינטנסיבי אתמול.'},{en:'They scored three goals ten minutes ago.',he:'הם הבקיעו שלושה שערים לפני עשר דקות.'}],
           mistake:'two days <b>before</b> we won → two days <b>ago</b> we won.',
           hook:'כשסופרים זמן לאחור מההווה משתמשים ב-ago: five minutes ago!'}
        ],
        words:[
          {en:'stadium',he:'אצטדיון',pron:'STAY-dee-um',ex:'Eighty thousand fans cheered in the stadium.',exHe:'שמונים אלף אוהדים הריעו באצטדיון.'},
          {en:'champion',he:'אלוף',pron:'CHAM-pee-on',ex:'Our team fought hard and became the champion.',exHe:'הקבוצה שלנו נלחמה קשה והפכה לאלופה.'},
          {en:'score',he:'להבקיע / ניקוד',pron:'SKOR',ex:'He managed to score a goal from thirty meters.',exHe:'הוא הצליח להבקיע שער ממרחק שלושים מטרים.'},
          {en:'match',he:'משחק / התמודדות',pron:'MATCH',ex:'The championship match was tense until the final whistle.',exHe:'משחק האליפות היה מותח עד שריקת הסיום.'},
          {en:'teammate',he:'חבר לקבוצה',pron:'TEEM-mayt',ex:'He passed the ball directly to his teammate.',exHe:'הוא מסר את הכדור ישירות לחבר שלו לקבוצה.'},
          {en:'coach',he:'מאמן',pron:'KOHTCH',ex:'The coach gave us inspiring instructions before the game.',exHe:'המאמן נתן לנו הוראות מעוררות השראה לפני המשחק.'},
          {en:'trophy',he:'גביע',pron:'TROH-fee',ex:'The captain lifted the gold trophy with pride.',exHe:'הקפטן הניף את גביע הזהב בגאווה.'}
        ],
        reading:{
          title:'הגמר הגדול והשער בדקה ה-90',
          passage:'Last Saturday, Barry played in the regional football final. The stadium was packed with loud supporters. In the first half, the score was zero to zero because both defenses played aggressively. Five minutes before the final whistle, the opponent team attacked, but our goalkeeper made an unbelievable save. Then, Barry received a long pass, ran past two defenders, and scored the winning goal! The coach ran onto the pitch and the team lifted the trophy.',
          vocabulary:[
            {en:'final',he:'גמר'},{en:'stadium',he:'אצטדיון'},{en:'supporters',he:'אוהדים'},{en:'half',he:'מחצית'},
            {en:'whistle',he:'שריקה'},{en:'goalkeeper',he:'שוער'},{en:'save',he:'הצלה'},{en:'received',he:'קיבל'},
            {en:'defenders',he:'מגנים'},{en:'scored',he:'הבקיע'},{en:'coach',he:'מאמן'},{en:'trophy',he:'גביע'}
          ],
          questions:[
            {q:'למה התוצאה במחצית הראשונה הייתה 0-0?',opts:['כי שתי ההגנות שיחקו בצורה אגרסיבית','כי אף אחד לא בעט לשער','כי השופט ביטל את השערים'],ans:'כי שתי ההגנות שיחקו בצורה אגרסיבית',why:'בקטע כתוב: the score was zero to zero because both defenses played aggressively.'},
            {q:'מה קרה רגע לפני שבארי הבקיע את שער הניצחון?',opts:['השוער ביצע הצלה לא תיאמן','הקפטן נפצע והוחלף','הקהל פרץ למגרש'],ans:'השוער ביצע הצלה לא תיאמן',why:'בקטע כתוב: our goalkeeper made an unbelievable save.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u1.x1',skill:'grammar',rule:'a2-past-irregular',q:'Our team played amazingly and ___ the cup last night.',opts:['won','winned','wins'],ans:'won',why:'הפועל win הופך בעבר ל-won.',hint:'צורה לא-רגילה: win → won.'},
          {t:'mcq',id:'u1.x2',skill:'grammar',rule:'a2-time-past',q:'The referee blew the final whistle five minutes ___ .',opts:['ago','before','yesterday'],ans:'ago',why:'כשסופרים זמן לאחור ("לפני חמש דקות") משתמשים ב-ago.',hint:'five minutes + ago.'},
          {t:'type',id:'u1.x3',skill:'grammar',rule:'a2-past-irregular',q:'השלם את צורת העבר של run: The striker ___ very fast.',ans:['ran'],why:'העבר של run הוא ran.',hint:'אות אחת משתנה: u הופכת ל-a.'},
          {t:'scr',id:'u1.x4',skill:'grammar',rule:'a2-past-irregular',q:'סדר את המשפט: הוא הבקיע שער מדהים אתמול.',sentence:'He scored an incredible goal yesterday.',ans:['He scored an incredible goal yesterday.'],why:'He + scored + an incredible goal + yesterday.',hint:'מתחילים ב-He.'},
          {t:'gap',id:'u1.x5',skill:'grammar',rule:'a2-past-irregular',q:'השלם את צורת העבר של הפועל catch:',sentence:'The goalkeeper ___ the ball in the air.',ans:['caught'],why:'העבר של catch הוא caught.',hint:'מתחיל ב-c ומסתיים ב-aught.'}
        ]
      },
      {
        id:'u2', n:2, icon:'🦁', color:'gold', cefr:'A2',
        title:'Animal Superpowers & Wildlife',
        he:'כוחות-על בטבע ועולם החי (חיות וטבע A2)',
        lead:'עולם החיות מלא בכישורי הישרדות עוצרי נשימה: ריצה במהירויות על, הסוואה בלתי נראית וחושים חדים פי עשרה משל בני אדם. ביחידה זו נלמד להשוות ביניהן בעזרת דרגות השוואה (Comparatives & Superlatives).',
        canDo:['להשוות בין חיות וטורפים בטבע בעזרת דרגות השוואה באנגלית','להשתמש ב-faster than, the fastest, more dangerous than','לתאר סביבות מחיה ויכולות הישרדות מיוחדות'],
        fact:'הברדלס (Cheetah) מאיץ מ-0 ל-100 קמ"ש תוך 3 שניות – מהר יותר מרוב מכוניות הספורט! אבל באוויר, הבז הנודד (Peregrine Falcon) צולל במהירות בלתי נתפסת של 390 קמ"ש!',
        rules:[
          {id:'a2-comparatives', title:'השוואה בין שניים: תואר + er + than', short:'fast → faster than · strong → stronger than',
           formula:'Animal A + is + adjective-er + than + Animal B\nThe cheetah is faster than the lion.\nAn eagle is larger than a falcon.',
           body:'כשמשווים בין שני דברים באנגלית, מוסיפים לסיומת של תואר קצר <b>-er</b> ואחריו את המילה <b>than</b> (מ-). לתארים ארוכים (כמו dangerous או intelligent) לא מוסיפים er אלא אומרים: <b>more + adjective + than</b>.',
           examples:[{en:'A cheetah is faster than any horse.',he:'ברדלס מהיר יותר מכל סוס.'},{en:'Lions are more dangerous than wolves.',he:'אריות מסוכנים יותר מזאבים.'}],
           mistake:'A cheetah is more fast than a lion. → A cheetah is <b>faster than</b> a lion.',
           hook:'לתואר קצר (fast) מוסיפים er + than! לתואר ארוך (dangerous) שמים more מלפנים.'},
          {id:'a2-superlatives', title:'השיאן בקבוצה: the + תואר-est / the most', short:'the fastest · the strongest · the most powerful',
           formula:'The + adjective-est / The most + adjective\nThe blue whale is the largest animal on Earth.\nThe falcon is the most incredible diver.',
           body:'כדי לתאר את השיאן של הקבוצה ("הכי מהיר", "הכי חזק"), שמים <b>the</b> לפני התואר ומוסיפים לו את הסיומת <b>-est</b>. לתארים ארוכים משתמשים ב-<b>the most</b>.',
           examples:[{en:'The peregrine falcon is the fastest bird in the world.',he:'הבז הנודד הוא הציפור המהירה ביותר בעולם.'},{en:'Chameleons have the most colorful camouflage.',he:'לזיקיות יש את ההסוואה הצבעונית ביותר.'}],
           mistake:'He is the most fast animal. → He is <b>the fastest</b> animal.',
           hook:'השיאן מקבל תמיד the בהתחלה, ו-est בסוף: the fastest!'}
        ],
        words:[
          {en:'predator',he:'טורף',pron:'PRED-uh-ter',ex:'The lion is a formidable apex predator in Africa.',exHe:'האריה הוא טורף-על אדיר באפריקה.'},
          {en:'cheetah',he:'ברדלס / צ\'יטה',pron:'CHEE-tuh',ex:'The cheetah can sprint at hundred kilometers per hour.',exHe:'הברדלס יכול לרוץ בספרינט במאה קילומטרים לשעה.'},
          {en:'camouflage',he:'הסוואה',pron:'KAM-oo-flahzh',ex:'Tigers use stripe camouflage to blend into tall grass.',exHe:'טיגריסים משתמשים בהסוואת פסים כדי להיטמע בעשב גבוה.'},
          {en:'survival',he:'הישרדות',pron:'ser-VY-vul',ex:'Camouflage is essential for animal survival in the wild.',exHe:'הסוואה חיונית להישרדות בעלי חיים בטבע.'},
          {en:'species',he:'מין (ביולוגי)',pron:'SPEE-sheez',ex:'Scientists discover new animal species every single year.',exHe:'מדענים מגלים מיני בעלי חיים חדשים בכל שנה ושנה.'},
          {en:'wildlife',he:'חיות בר',pron:'WYLD-lyf',ex:'The national park protects endangered wildlife from poachers.',exHe:'הפארק הלאומי מגן על חיות בר בסכנת הכחדה מפני ציידים.'},
          {en:'habitat',he:'סביבת מחיה / בית גידול',pron:'HAB-ih-tat',ex:'Polar bears depend on sea ice as their natural habitat.',exHe:'דובי קוטב תלויים בקרח הים כסביבת המחיה הטבעית שלהם.'}
        ],
        reading:{
          title:'כוחות-העל של חיות הסוואנה',
          passage:'The African savannah is home to some of the most extraordinary creatures on the planet. Animals here develop unique superpowers to survive. The cheetah is famous for being the fastest runner on four legs, using its long flexible spine and non-retractable claws like athletic cleats. Meanwhile, the leopard is not as fast, but it is much stronger than the cheetah. Leopards can drag prey twice their own weight high up into tree branches to keep it safe from hyenas. Across the sky, the martial eagle spots small movements from six kilometers away because its vision is eight times sharper than a human’s!',
          vocabulary:[
            {en:'savannah',he:'סוואנה'},{en:'extraordinary',he:'יוצא דופן'},{en:'survive',he:'לשרוד'},{en:'flexible',he:'גמיש'},
            {en:'claws',he:'טפרים'},{en:'cleats',he:'פקקים (בנעלי ספורט)'},{en:'drag',he:'לגרור'},{en:'branches',he:'ענפים'},
            {en:'hyenas',he:'צבועים'},{en:'eagle',he:'עיט'},{en:'vision',he:'ראייה'},{en:'sharper',he:'חדה יותר'}
          ],
          questions:[
            {q:'במה הנמר (leopard) עולה על הברדלס (cheetah)?',opts:['הוא חזק ממנו ויכול לגרור טרף כבד על עצים','הוא רץ מהר יותר ממנו למרחקים ארוכים','יש לו ראיית לילה טובה יותר'],ans:'הוא חזק ממנו ויכול לגרור טרף כבד על עצים',why:'בקטע כתוב: it is much stronger than the cheetah. Leopards can drag prey twice their own weight high up into tree branches.'},
            {q:'עד כמה ראייתו של העיט חדה יותר מזו של אדם?',opts:['פי 8 מראיית אדם','פי 2 מראיית אדם','פי 20 מראיית אדם'],ans:'פי 8 מראיית אדם',why:'בקטע כתוב: its vision is eight times sharper than a human’s!'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u2.x1',skill:'grammar',rule:'a2-comparatives',q:'A cheetah is ___ than a grizzly bear.',opts:['faster','fastest','more fast'],ans:'faster',why:'תואר קצר (fast) בהשוואה מקבל er + than: faster than.',hint:'fast + er.'},
          {t:'mcq',id:'u2.x2',skill:'grammar',rule:'a2-superlatives',q:'The blue whale is ___ animal in the ocean.',opts:['the largest','larger','most large'],ans:'the largest',why:'כדי לתאר את השיאן המוחלט שמים the ואז תואר עם est.',hint:'the + large + st.'},
          {t:'type',id:'u2.x3',skill:'grammar',rule:'a2-comparatives',q:'השלם את צורת ההשוואה של strong: The leopard is ___ than the cheetah.',ans:['stronger'],why:'strong הופך ל-stronger בהשוואה.',hint:'strong + er.'},
          {t:'scr',id:'u2.x4',skill:'grammar',rule:'a2-superlatives',q:'סדר את המשפט: הבז הוא הציפור המהירה ביותר בעולם.',sentence:'The falcon is the fastest bird in the world.',ans:['The falcon is the fastest bird in the world.'],why:'The falcon + is + the fastest bird + in the world.',hint:'מתחילים ב-The falcon.'},
          {t:'gap',id:'u2.x5',skill:'grammar',rule:'a2-comparatives',q:'השלם את המילה החסרה אחרי תואר ההשוואה:',sentence:'An elephant is heavier ___ a rhino.',ans:['than'],why:'אחרי heavier חייבת לבוא המילה than (מ-).',hint:'מתחיל ב-t (4 אותיות).'}
        ]
      },
      {
        id:'u3', n:3, icon:'🌋', color:'pink', cefr:'A2',
        title:'Wild Nature & Extreme Expeditions',
        he:'טבע פראי, הרי געש ומסעות מחקר (טבע ומסעות A2)',
        lead:'הטבע בכדור הארץ עוצמתי ובלתי צפוי: הרי געש מתפרצים, קרחונים ענקיים וסופות אוקיינוס. ביחידה זו לומדים לתכנן מסעות חקר עם be going to, ולדבר על סיבות ותוצאות עם משפטי תנאי ראשון (First Conditional).',
        canDo:['לתכנן משלחת מחקר בטבע עם be going to באנגלית','להשתמש במשפטי תנאי ראשון (If we cross the river, we will find...)','לתאר תופעות טבע קיצוניות, הרי געש וקרחונים'],
        fact:'מעל 80% מקרקעית האוקיינוסים מעולם לא נחקרה על ידי בני אדם! אנחנו יודעים יותר על פני הירח ומאדים מאשר על המעמקים המסתוריים ביותר של כדור הארץ.',
        rules:[
          {id:'a2-going-to', title:'תוכניות ומסעות לעתיד: be going to', short:'am / is / are + going to + פועל',
           formula:'Subject + am/is/are + going to + verb\nWe are going to explore the volcanic crater tomorrow.\nHe is going to climb the glacier next week.',
           body:'כשמתכננים פעולה עתידית שכבר הוחלט עליה (כמו מסע, טיול או ניסוי), משתמשים בצורה <b>be going to + פועל במקור</b>. זה מקביל ל"אני עומד/הולך לעשות".',
           examples:[{en:'Our expedition team is going to study the volcano.',he:'צוות המשלחת שלנו הולך לחקור את הר הגעש.'},{en:'I am going to bring special heat-proof gear.',he:'אני הולך להביא ציוד מיוחד חסין חום.'}],
           mistake:'We going to climb the mountain. → We <b>are going to climb</b> the mountain.',
           hook:'אל תשכח את ה-be: I am going to, We are going to!'},
          {id:'a2-first-conditional', title:'תנאי ראשון למצבים אמיתיים: If + Present, will + פועל', short:'If it rains, we will stay in the camp',
           formula:'If + Present Simple, will / won\'t + base verb\nIf the volcano erupts, we will evacuate immediately.\nIf we follow the river, we will reach the ocean.',
           body:'במשפטי תנאי ראשון (First Conditional), החלק עם <b>if</b> (אם) מתאר תנאי אפשרי בהווה ונוסח ב-Present Simple, והתוצאה בעתיד מקבלת <b>will</b> או <b>won\'t</b>.',
           examples:[{en:'If we find water, the expedition will continue.',he:'אם נמצא מים, המשלחת תימשך.'},{en:'If the weather turns stormy, we won\'t cross the glacier.',he:'אם מזג האוויר יהפוך לסוער, לא נחצה את הקרחון.'}],
           mistake:'If it <b>will rain</b>, we will wait. → If it <b>rains</b>, we will wait.',
           hook:'אחרי if שמים הווה פשוט (Present Simple), ובתוצאה שמים will!'}
        ],
        words:[
          {en:'volcano',he:'הר געש',pron:'vol-KAY-noh',ex:'The volcano spewed red lava high into the night sky.',exHe:'הר הגעש פלט לבה אדומה גבוה אל שמי הלילה.'},
          {en:'rainforest',he:'יער גשם',pron:'RAYN-for-est',ex:'The Amazon is the largest tropical rainforest in the world.',exHe:'האמזונס הוא יער הגשם הטרופי הגדול בעולם.'},
          {en:'expedition',he:'משלחת מחקר / מסע',pron:'ex-peh-DISH-un',ex:'The scientific expedition spent three months in Antarctica.',exHe:'משלחת המחקר המדעית בילתה שלושה חודשים באנטארקטיקה.'},
          {en:'glacier',he:'קרחון',pron:'GLAY-sher',ex:'The massive glacier moves slowly down the mountain valley.',exHe:'הקרחון העצום נע לאט במורד עמק ההר.'},
          {en:'ocean',he:'אוקיינוס',pron:'OH-shun',ex:'The deepest parts of the ocean remain totally dark.',exHe:'החלקים העמוקים ביותר באוקיינוס נותרים חשוכים לחלוטין.'},
          {en:'danger',he:'סכנה',pron:'DAYN-jer',ex:'Explorers must watch out for the danger of falling rocks.',exHe:'חוקרים חייבים להיזהר מסכנת סלעים נופלים.'},
          {en:'explore',he:'לחקור / לסייר',pron:'ex-PLOR',ex:'We plan to explore hidden caves along the coast.',exHe:'אנחנו מתכננים לחקור מערות נסתרות לאורך החוף.'}
        ],
        reading:{
          title:'משלחת מדעית להר געש פעיל',
          passage:'Next month, an international team of scientists is going to launch an ambitious expedition to Mount Yasur, an active volcano on a remote Pacific island. Mount Yasur has been erupting almost continuously for hundreds of years. The researchers are going to place heat-resistant seismic sensors right near the rim of the crater. "If we collect accurate sound waves from inside the magma chamber, we will predict future explosions much earlier," explains the lead geologist. The team wears silver protective suits because volcanic rock bombs can reach temperatures of over one thousand degrees Celsius!',
          vocabulary:[
            {en:'ambitious',he:'שאפתני'},{en:'remote',he:'מרוחק'},{en:'island',he:'אי'},{en:'continuously',he:'ברציפות'},
            {en:'heat-resistant',he:'עמיד בחום'},{en:'seismic',he:'סייסמי / של רעידות'},{en:'rim',he:'שפה / קצה'},{en:'crater',he:'לוע'},
            {en:'magma',he:'מגמה'},{en:'explosions',he:'פיצוצים'},{en:'geologist',he:'גיאולוג'},{en:'suits',he:'חליפות'}
          ],
          questions:[
            {q:'מה המדענים הולכים להציב ליד לוע הר הגעש?',opts:['חיישנים סייסמיים עמידים בחום','רובוט תת-ימי','מצלמת וידאו רגילה'],ans:'חיישנים סייסמיים עמידים בחום',why:'בקטע כתוב: The researchers are going to place heat-resistant seismic sensors right near the rim of the crater.'},
            {q:'מה יקרה אם המשלחת תאסוף גלי קול מדויקים מתוך תא המגמה?',opts:['הם יוכלו לחזות התפרצויות מוקדם בהרבה','הם יעצרו את ההתפרצות לחלוטין','הר הגעש יתקרר במהירות'],ans:'הם יוכלו לחזות התפרצויות מוקדם בהרבה',why:'בקטע כתוב: If we collect accurate sound waves... we will predict future explosions much earlier.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u3.x1',skill:'grammar',rule:'a2-going-to',q:'Our science team ___ to explore the deep cave tomorrow.',opts:['is going','are going','going'],ans:'is going',why:'נושא ביחיד (our team) מקבל is going to.',hint:'is + going.'},
          {t:'mcq',id:'u3.x2',skill:'grammar',rule:'a2-first-conditional',q:'If the volcano erupts, we ___ to a safe zone immediately.',opts:['will evacuate','evacuated','evacuate'],ans:'will evacuate',why:'תוצאה של First Conditional מקבלת will + פועל בסיסי.',hint:'will + פועל.'},
          {t:'type',id:'u3.x3',skill:'grammar',rule:'a2-going-to',q:'השלם את המילה החסרה: We are ___ to climb the glacier.',ans:['going'],why:'התבנית היא be going to.',hint:'going.'},
          {t:'scr',id:'u3.x4',skill:'grammar',rule:'a2-first-conditional',q:'סדר את המשפט: אם מזג האוויר יהיה בהיר, נגיע לפסגה.',sentence:'If the weather is clear we will reach the summit.',ans:['If the weather is clear we will reach the summit.'],why:'If the weather is clear, we will reach the summit.',hint:'מתחילים ב-If.'},
          {t:'gap',id:'u3.x5',skill:'grammar',rule:'a2-first-conditional',q:'השלם את הפועל ב-Present Simple אחרי If:',sentence:'If they ___ fresh water, they will set up camp.',ans:['find'],why:'אחרי If משתמשים ב-Present Simple: they find.',hint:'פועל בצורת המקור find.'}
        ]
      },
      {
        id:'u4', n:4, icon:'🚀', color:'cyan', cefr:'A2',
        title:'Science Lab & Space Facts',
        he:'מעבדת מדע ועובדות חלל מדהימות (מדע ועובדות מעניינות A2)',
        lead:'היקום מלא בתופעות מדעיות שמאתגרות את ההיגיון: כוכבי לכת בלי לילה, כוח כבידה שגורם לך לקפוץ פי שישה לגובה, וחורים שחורים שבולעים אפילו קרני אור. ביחידה זו נלמד להסביר תופעות מדעיות עם מודאלים (can, could, might, must) ומילות קישור (because, so).',
        canDo:['להסביר עובדות מדעיות ותופעות חלל מרתקות באנגלית','להשתמש בפעלי עזר להשערה ויכולת (can, could, might, must be)','לחבר סיבה ותוצאה עם because ו-so'],
        fact:'יום אחד בכוכב הלכת נוגה (Venus) ארוך יותר משנה שלמה שלו! לוקח לו 243 ימי כדור הארץ להסתובב סביב עצמו, אבל רק 225 ימים להקיף את השמש.',
        rules:[
          {id:'a2-modals-science', title:'פעלי עזר להשערה ויכולת: can, could, might, must', short:'can (יכול) · might (אולי) · must (חייב להיות)',
           formula:'Subject + modal (can / might / must) + base verb\nAstronauts can jump very high on the Moon.\nThat bright light must be planet Jupiter.\nScientists might find microbial life on Mars.',
           body:'במדע ובהשערות משתמשים בפעלי עזר: <b>can</b> מציין יכולת מוכחת, <b>might</b> מציין אפשרות שאינה ודאית ("אולי / ייתכן ש..."), ו-<b>must be</b> מציין מסקנה הגיונית כמעט בטוחה ("זה חייב להיות..."). אחרי כל המודאלים הפועל תמיד נשאר בצורתו הבסיסית!',
           examples:[{en:'Light can travel three hundred thousand kilometers per second.',he:'אור יכול לנוע שלוש מאות אלף קילומטרים בשנייה.'},{en:'There must be billions of galaxies in our universe.',he:'חייבות להיות מיליארדי גלקסיות ביקום שלנו.'},{en:'Telescopes might detect water on distant exoplanets.',he:'טלסקופים עשויים לזהות מים בכוכבי לכת חוץ-שמשיים רחוקים.'}],
           mistake:'It might <b>to rain</b> acid on Venus. → It might <b>rain</b> acid on Venus.',
           hook:'אחרי can / might / must לא שמים to לעולם!'},
          {id:'a2-connectors', title:'סיבה ותוצאה במדע: because ו-so', short:'because (בגלל ש...) · so (לכן / אז)',
           formula:'Result + because + Reason: We float because gravity is low.\nReason + so + Result: Gravity is low, so we float.',
           body:'כדי לחבר רעיונות מדעיים, משתמשים ב-<b>because</b> כדי להסביר את הסיבה ("למה זה קורה?"), וב-<b>so</b> כדי להסביר את התוצאה ("ומה קורה בעקבות זאת?").',
           examples:[{en:'The Moon has less mass, so its gravity is weaker.',he:'לירח יש פחות מסה, לכן כוח הכבידה שלו חלש יותר.'},{en:'Stars shine bright because nuclear fusion produces energy.',he:'כוכבים מאירים בחוזקה מכיוון שהיתוך גרעיני מייצר אנרגיה.'}],
           mistake:'Because it was cold, <b>so</b> we wore suits. → It was cold, <b>so</b> we wore suits.',
           hook:'תבחר אחד: או because בהסבר, או so בתוצאה!'}
        ],
        words:[
          {en:'gravity',he:'כוח כבידה',pron:'GRAV-ih-tee',ex:'Zero gravity allows astronauts to float inside the spaceship.',exHe:'אפס כבידה מאפשר לאסטרונאוטים לרחף בתוך החללית.'},
          {en:'galaxy',he:'גלקסיה',pron:'GAL-ak-see',ex:'The Milky Way is our home spiral galaxy.',exHe:'שביל החלב הוא גלקסיית הבית הספירלית שלנו.'},
          {en:'experiment',he:'ניסוי מדעי',pron:'ex-PEER-ih-ment',ex:'The scientist conducted an experiment to test the magnetic field.',exHe:'המדען ערך ניסוי כדי לבדוק את השדה המגנטי.'},
          {en:'universe',he:'יקום',pron:'YOO-nih-vers',ex:'The universe contains over two trillion galaxies.',exHe:'היקום מכיל מעל שני טריליון גלקסיות.'},
          {en:'planet',he:'כוכב לכת',pron:'PLAN-it',ex:'Jupiter is the largest planet in our solar system.',exHe:'צדק הוא כוכב הלכת הגדול ביותר במערכת השמש שלנו.'},
          {en:'discover',he:'לגלות',pron:'dih-SKUV-er',ex:'Astronomers hope to discover signs of life on icy moons.',exHe:'אסטרונומים מקווים לגלות סימני חיים על ירחים מכוסי קרח.'},
          {en:'evidence',he:'ראיות / הוכחות',pron:'EV-ih-dents',ex:'Fossils provide direct evidence of ancient creatures.',exHe:'מאובנים מספקים ראיות ישירות לקיומם של יצורים קדומים.'}
        ],
        reading:{
          title:'סודות מערכת השמש וכוח הכבידה',
          passage:'Our solar system is packed with mind-boggling scientific mysteries. Take the planet Saturn, for example. Even though Saturn is ninety-five times more massive than Earth, it is made mostly of hydrogen and helium gases. Because its density is lower than water, Saturn could literally float in an enormous cosmic bathtub! Meanwhile, on our neighboring Moon, the gravitational pull is only one-sixth of Earth’s gravity. That means an astronaut who weighs sixty kilograms feels like only ten kilograms on lunar soil, so you can jump over vehicles with ease. Scientists continue to launch robotic probes because each new mission discovers unexpected evidence about the origins of our universe.',
          vocabulary:[
            {en:'mysteries',he:'מסתורין'},{en:'hydrogen',he:'מימן'},{en:'helium',he:'הליום'},{en:'density',he:'צפיפות'},
            {en:'literally',he:'פשוטו כמשמעו'},{en:'enormous',he:'ענק'},{en:'lunar',he:'של הירח'},{en:'soil',he:'אדמה'},
            {en:'vehicles',he:'כלי רכב'},{en:'probes',he:'גשושיות חלל'},{en:'origins',he:'מקורות'},{en:'unexpected',he:'בלתי צפוי'}
          ],
          questions:[
            {q:'למה כוכב הלכת שבתאי (Saturn) היה יכול לצוף באמבטיית מים ענקית?',opts:['כי הצפיפות הממוצעת שלו נמוכה מצפיפות של מים','כי יש לו טבעות קרח מסביבו','כי אין לו כוח כבידה כלל'],ans:'כי הצפיפות הממוצעת שלו נמוכה מצפיפות של מים',why:'בקטע כתוב: Because its density is lower than water, Saturn could literally float in an enormous cosmic bathtub!'},
            {q:'כמה שוקל אדם של 60 ק"ג כשהוא נמצא על הירח?',opts:['הוא מרגיש כמו 10 ק"ג בלבד','הוא שוקל 60 ק"ג בדיוק','הוא שוקל 120 ק"ג'],ans:'הוא מרגיש כמו 10 ק"ג בלבד',why:'בקטע כתוב: an astronaut who weighs sixty kilograms feels like only ten kilograms on lunar soil.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u4.x1',skill:'grammar',rule:'a2-modals-science',q:'On the Moon, gravity is weak, so astronauts ___ jump high.',opts:['can','must to','might to'],ans:'can',why:'can מביע יכולת, ואחריו בא פועל בסיסי ללא to.',hint:'can + פועל.'},
          {t:'mcq',id:'u4.x2',skill:'grammar',rule:'a2-connectors',q:'Saturn is lighter than water ___ it is made mostly of gas.',opts:['because','so','although'],ans:'because',why:'because מסביר את הסיבה למה שבתאי קל ממים.',hint:'מסביר סיבה: because.'},
          {t:'type',id:'u4.x3',skill:'grammar',rule:'a2-modals-science',q:'השלם את המודאל שמביע ודאות הגיונית: That glowing dot ___ be planet Venus.',ans:['must'],why:'must be = חייב להיות (הסקה הגיונית כמעט ודאית).',hint:'must.'},
          {t:'scr',id:'u4.x4',skill:'grammar',rule:'a2-connectors',q:'סדר את המשפט: לירח יש פחות כבידה ולכן קל לקפוץ.',sentence:'The Moon has less gravity so it is easy to jump.',ans:['The Moon has less gravity so it is easy to jump.'],why:'The Moon has less gravity so it is easy to jump.',hint:'מתחילים ב-The Moon.'},
          {t:'gap',id:'u4.x5',skill:'grammar',rule:'a2-modals-science',q:'השלם את המודאל שמביע אפשרות לא ודאית ("עשוי / עלול"):',sentence:'Telescopes ___ discover water on that distant planet.',ans:['might'],why:'might = עשוי / ייתכן ש...',hint:'מתחיל ב-m (5 אותיות).'}
        ]
      }
    ];
  }
  const isMaayan = S.name==='מעיין' || CURRENT_LEARNER_PROFILE.id==='MAAYAN' || CURRENT_LEARNER_PROFILE.interests.some(i=>['בעלי חיים','טבע','חלל','מדע','פוקימון'].includes(i));
  if(isMaayan){
    return [
      {
        "id": "u1",
        "n": 1,
        "icon": "🔬",
        "color": "gold",
        "cefr": "A1",
        "title": "Funny Science Lab & Silly Experiments",
        "he": "מעבדת מדע מצחיקה וניסויים שטותיים (am / is / are)",
        "lead": "ברוכה הבאה למעבדה! ביחידה הזו לומדים לתאר חפצים, ניסוי ותוצאות מצחיקות בעזרת הפועל To Be (am / is / are).",
        "canDo": [
          "לתאר חפץ במעבדה: The bottle is green",
          "לתאר את עצמי: I am a young scientist",
          "לשאול שאלה: Is the water warm? Yes, it is!"
        ],
        "fact": "ניסוי מצחיק ופשוט: סודה לשתייה וחומץ יוצרים המון בועות גז. זה בדיוק מה שמרים עוגות בתנור!",
        "rules": [
          {
            "id": "a1-be-pokemon",
            "title": "הפועל To Be במעבדה: am / is / are",
            "short": "I am · He/She/It is · We/They are",
            "formula": "I am a young scientist.\nThe bottle is green and cold.\nThe bubbles are big and round.\nIs the water warm? Yes, it is!",
            "body": "משתמשים ב-<b>am</b> עם I, ב-<b>is</b> עם חפץ אחד (It / The bottle), וב-<b>are</b> עם כמה חפצים (They / The bubbles). כדי לשאול שאלה הופכים את הסדר: Is the bottle green?",
            "examples": [
              {
                "en": "I am a young scientist.",
                "he": "אני מדענית צעירה."
              },
              {
                "en": "The bottle is green and cold.",
                "he": "הבקבוק ירוק וקר."
              },
              {
                "en": "The bubbles are big and round.",
                "he": "הבועות גדולות ועגולות."
              }
            ],
            "mistake": "The bubbles <b>is</b> big. → The bubbles <b>are</b> big.",
            "hook": "חפץ אחד מקבל is, כמה חפצים מקבלים are."
          }
        ],
        "words": [
          {
            "en": "experiment",
            "he": "ניסוי",
            "pron": "ik-SPER-ih-ment",
            "ex": "This experiment is very funny.",
            "exHe": "הניסוי הזה מאוד מצחיק."
          },
          {
            "en": "scientist",
            "he": "מדען / מדענית",
            "pron": "SY-en-tist",
            "ex": "I am a young scientist.",
            "exHe": "אני מדענית צעירה."
          },
          {
            "en": "bubble",
            "he": "בועה",
            "pron": "BUB-ul",
            "ex": "The bubbles are big and round.",
            "exHe": "הבועות גדולות ועגולות."
          },
          {
            "en": "bottle",
            "he": "בקבוק",
            "pron": "BOT-ul",
            "ex": "The bottle is green and cold.",
            "exHe": "הבקבוק ירוק וקר."
          },
          {
            "en": "mix",
            "he": "לערבב",
            "pron": "MIKS",
            "ex": "We mix water and soap.",
            "exHe": "אנחנו מערבבים מים וסבון."
          },
          {
            "en": "drop",
            "he": "טיפה",
            "pron": "DROP",
            "ex": "One drop of color is enough.",
            "exHe": "טיפה אחת של צבע מספיקה."
          },
          {
            "en": "laugh",
            "he": "לצחוק",
            "pron": "LAF",
            "ex": "The class laughs at the funny result.",
            "exHe": "הכיתה צוחקת מהתוצאה המצחיקה."
          }
        ],
        "reading": {
          "title": "ניסוי הר געש קטן וקולני",
          "passage": "Today is experiment day in the science lab. Maayan is a young scientist. On the table there is a small bottle, a box of baking soda and a cup of vinegar. First, she puts two spoons of soda in the bottle. Then she adds the vinegar. Suddenly the bottle is loud and white foam is on the table! The bubbles are warm and the class laughs. Her teacher says: \"You are a real scientist!\"",
          "vocabulary": [
            {
              "en": "experiment",
              "he": "ניסוי"
            },
            {
              "en": "table",
              "he": "שולחן"
            },
            {
              "en": "soda",
              "he": "סודה"
            },
            {
              "en": "vinegar",
              "he": "חומץ"
            },
            {
              "en": "spoon",
              "he": "כף"
            },
            {
              "en": "foam",
              "he": "קצף"
            },
            {
              "en": "warm",
              "he": "חמים"
            },
            {
              "en": "laughs",
              "he": "צוחק"
            },
            {
              "en": "suddenly",
              "he": "פתאום"
            },
            {
              "en": "teacher",
              "he": "מורה"
            }
          ],
          "questions": [
            {
              "q": "מה מעיין שמה בבקבוק קודם?",
              "opts": [
                "שתי כפות סודה לשתייה",
                "כוס חומץ",
                "מים חמים"
              ],
              "ans": "שתי כפות סודה לשתייה",
              "why": "בקטע כתוב: First, she puts two spoons of soda in the bottle."
            },
            {
              "q": "מה קורה כשמוסיפים חומץ?",
              "opts": [
                "הבקבוק רועש וקצף לבן יוצא",
                "הבקבוק מתקרר ונעלם",
                "המים הופכים לכחולים"
              ],
              "ans": "הבקבוק רועש וקצף לבן יוצא",
              "why": "בקטע כתוב: Suddenly the bottle is loud and white foam is on the table!"
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u1.x1",
            "skill": "grammar",
            "rule": "a1-be-pokemon",
            "q": "The bottle ___ green and cold.",
            "opts": [
              "is",
              "are",
              "am"
            ],
            "ans": "is",
            "why": "חפץ אחד מקבל is: The bottle is.",
            "hint": "יחיד → is."
          },
          {
            "t": "mcq",
            "id": "u1.x2",
            "skill": "grammar",
            "rule": "a1-be-pokemon",
            "q": "I ___ a young scientist.",
            "opts": [
              "am",
              "is",
              "are"
            ],
            "ans": "am",
            "why": "עם I תמיד בא am.",
            "hint": "I → am."
          },
          {
            "t": "type",
            "id": "u1.x3",
            "skill": "grammar",
            "rule": "a1-be-pokemon",
            "q": "השלימי את הפועל: The bubbles ___ big and round.",
            "ans": [
              "are"
            ],
            "why": "כמה בועות = רבים (They), ולכן are.",
            "hint": "רבים → are."
          },
          {
            "t": "scr",
            "id": "u1.x4",
            "skill": "grammar",
            "rule": "a1-be-pokemon",
            "q": "סדרי את המשפט: הבועות גדולות וחגולות.",
            "sentence": "The bubbles are big and round.",
            "ans": [
              "The bubbles are big and round."
            ],
            "why": "The bubbles + are + big and round.",
            "hint": "מתחילים ב-The bubbles."
          },
          {
            "t": "gap",
            "id": "u1.x5",
            "skill": "grammar",
            "rule": "a1-be-pokemon",
            "q": "השלימי את הפועל בשאלה (am / is / are):",
            "sentence": "___ the water warm? Yes, it is!",
            "ans": [
              "Is"
            ],
            "why": "שאלה על חפץ אחד מתחילה ב-Is.",
            "hint": "יחיד → Is."
          },
          {
            "t": "type",
            "id": "u1.x6",
            "skill": "writing",
            "rule": "a1-be-pokemon",
            "q": "כתיבה: כתבי באנגלית \"אני מדענית צעירה.\"",
            "ans": [
              "I am a young scientist"
            ],
            "why": "I am + a young scientist.",
            "hint": "מתחילים ב-I am."
          }
        ]
      },
      {
        id:'u2', n:2, icon:'🐘', color:'pink', cefr:'A1',
        title:'Amazing Animals & Super Powers (can / can\'t)',
        he:'בעלי חיים מדהימים ויכולות על (can / can\'t)',
        lead:'בעולם החי יש אלופים אמיתיים: צ\'יטה רצה מהר יותר ממכונית, פינגווין שוחה כמו טיל אבל לא יכול לעוף, ופיל ענק בכלל לא מצליח לקפוץ! ביחידה זו לומדים לדבר על יכולות עם can ו-can\'t.',
        canDo:['לומר מה בעל חיים יכול לעשות: A cheetah can run very fast','לספר מה הוא לא יכול לעשות: An elephant can\'t jump!','לשאול שאלות על בעלי חיים: Can a penguin fly? No, it can\'t!'],
        fact:'פרעוש קטן יכול לקפוץ לגובה של פי 100 מאורך הגוף שלו — כמו שאדם יקפוץ מעל בניין של שלושים קומות!',
        rules:[
          {id:'a1-can-pokemon', title:'יכולות של בעלי חיים עם can ו-can\'t: ללא to', short:'can + פועל בסיסי · can\'t + פועל',
           formula:'Subject + can / can\'t + base verb\nA cheetah can run very fast.\nCan an elephant jump? No, it can\'t!',
           body:'משתמשים ב-<b>can</b> כדי לומר מה בעל חיים מסוגל לעשות, וב-<b>can\'t</b> למה שהוא לא מסוגל. אחרי can הפועל נשאר פשוט ותמיד ללא to!',
           examples:[{en:'A penguin can swim, but it can\'t fly.',he:'פינגווין יכול לשחות, אבל הוא לא יכול לעוף.'},{en:'An octopus can change its color in one second.',he:'תמנון יכול לשנות את צבעו בשנייה אחת.'}],
           mistake:'A cheetah can <b>to</b> run fast. → A cheetah can <b>run</b> fast.',
           hook:'אחרי can אין to לעולם!'}
        ],
        words:[
          {en:'cheetah',he:'צ\'יטה',pron:'CHEE-tuh',ex:'A cheetah can run one hundred and ten kilometers per hour.',exHe:'צ\'יטה יכולה לרוץ מאה ועשר קילומטרים בשעה.'},
          {en:'penguin',he:'פינגווין',pron:'PEN-gwin',ex:'A penguin can swim fast, but it can\'t fly.',exHe:'פינגווין יכול לשחות מהר, אבל הוא לא יכול לעוף.'},
          {en:'elephant',he:'פיל',pron:'EL-ih-funt',ex:'An elephant can hear quiet sounds from many kilometers away.',exHe:'פיל יכול לשמוע צלילים שקטים ממרחק קילומטרים רבים.'},
          {en:'jump',he:'לקפוץ',pron:'JUMP',ex:'An adult elephant can\'t jump at all!',exHe:'פיל בוגר בכלל לא יכול לקפוץ!'},
          {en:'climb',he:'לטפס',pron:'KLYM',ex:'A monkey can climb a tall tree in seconds.',exHe:'קוף יכול לטפס על עץ גבוה בשניות.'},
          {en:'hear',he:'לשמוע',pron:'HEER',ex:'Dolphins can hear very quiet sounds under water.',exHe:'דולפינים יכולים לשמוע צלילים שקטים מאוד מתחת למים.'},
          {en:'wing',he:'כנף',pron:'WING',ex:'A bat has wings, but it is not a bird.',exHe:'לעטלף יש כנפיים, אבל הוא לא ציפור.'}
        ],
        reading:{
          title:'בעלי החיים המהירים והמצחיקים בעולם',
          passage:'The animal world is full of surprises. A cheetah can run one hundred and ten kilometers per hour, faster than a car in the city. A penguin is a bird, but it cannot fly. It can swim like a small rocket and dive very deep. An elephant is huge and strong, but it cannot jump at all. A dolphin can sleep with one eye open and hear sounds under water. Which animal can do the funniest trick?',
          vocabulary:[
            {en:'cheetah',he:'צ\'יטה'},{en:'kilometers',he:'קילומטרים'},{en:'faster',he:'מהיר יותר'},{en:'penguin',he:'פינגווין'},
            {en:'dive',he:'לצלול'},{en:'deep',he:'עמוק'},{en:'huge',he:'ענק'},{en:'strong',he:'חזק'},
            {en:'dolphin',he:'דולפין'},{en:'eye',he:'עין'},{en:'trick',he:'תעלול'},{en:'surprises',he:'הפתעות'}
          ],
          questions:[
            {q:'איזה בעל חיים יכול לרוץ מהר יותר ממכונית בעיר?',opts:['צ\'יטה','פינגווין','פיל'],ans:'צ\'יטה',why:'בקטע כתוב: A cheetah can run one hundred and ten kilometers per hour, faster than a car in the city.'},
            {q:'מה פיל ענק וחזק לא מצליח לעשות בכלל?',opts:['לקפוץ','לשמוע קולות','לאכול'],ans:'לקפוץ',why:'בקטע כתוב: An elephant is huge and strong, but it cannot jump at all.'},
            {q:'מה מיוחד בשינה של דולפין?',opts:['הוא ישן עם עין אחת פקוחה','הוא ישן רק על החוף','הוא לא ישן אף פעם'],ans:'הוא ישן עם עין אחת פקוחה',why:'בקטע כתוב: A dolphin can sleep with one eye open.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u2.x1',skill:'grammar',rule:'a1-can-pokemon',q:'A cheetah ___ run more than one hundred kilometers per hour.',opts:['can','cans','can to'],ans:'can',why:'אחרי can בא פועל בסיסי ישירות, ול-can אין s.',hint:'can + פועל.'},
          {t:'mcq',id:'u2.x2',skill:'grammar',rule:'a1-can-pokemon',q:'Can a penguin fly? No, it ___ !',opts:['can\'t','isn\'t','don\'t'],ans:'can\'t',why:'שאלת Can נענית ב-No, it can\'t.',hint:'שלילה של can.'},
          {t:'type',id:'u2.x3',skill:'grammar',rule:'a1-can-pokemon',q:'השלם את המילה החסרה: A monkey can ___ (לטפס) tall trees.',ans:['climb'],why:'לטפס באנגלית = climb.',hint:'climb.'},
          {t:'scr',id:'u2.x4',skill:'grammar',rule:'a1-can-pokemon',q:'סדר את המשפט: פיל לא יכול לקפוץ בכלל.',sentence:'An elephant can\'t jump at all.',ans:['An elephant can\'t jump at all.','An elephant cannot jump at all.'],why:'An elephant + can\'t + jump + at all.',hint:'מתחילים ב-An elephant.'},
          {t:'gap',id:'u2.x5',skill:'grammar',rule:'a1-can-pokemon',q:'השלם את שאלת היכולת:',sentence:'___ a dolphin hear sounds under water?',ans:['Can'],why:'שאלת יכולת מתחילה ב-Can.',hint:'Can (3 אותיות).'}
        ]
      },
      {
        id:'u3', n:3, icon:'🐙', color:'cyan', cefr:'A1',
        title:'Animal Super Bodies (have / has)',
        he:'גופים מדהימים של בעלי חיים (have / has)',
        lead:'לתמנון יש שלושה לבבות ודם כחול, לגמל יש דבשת שאוגרת שומן, ולג\'ירף צוואר ארוך עם שבע חוליות בדיוק כמו שלנו. לומדים להשתמש ב-have וב-has כדי לספר מה יש לבעלי חיים.',
        canDo:['לומר מה יש לבעל חיים: An octopus has three hearts','לשאול שאלות שייכות: Does a camel have a hump?','להבדיל בין have ל-has בגוף שלישי'],
        fact:'לתמנון יש שלושה לבבות ודם בצבע כחול — ואם זרוע שלו נקטעת, הוא יכול לגדל זרוע חדשה!',
        rules:[
          {id:'a1-have-pokemon', title:'שייכות: I have לעומת He/She/It has', short:'I/You/We/They have · He/She/It has',
           formula:'An octopus has three hearts.\nCamels have long legs and a hump.\nDoes a bird have feathers? Yes, it does.',
           body:'משתמשים ב-<b>have</b> עם I, You, We, They ועם רבים. כשמדברים על בעל חיים אחד (He / She / It — למשל An octopus) משתמשים ב-<b>has</b>.',
           examples:[{en:'An octopus has three hearts and blue blood.',he:'לתמנון יש שלושה לבבות ודם כחול.'},{en:'Birds have feathers and wings.',he:'לציפורים יש נוצות וכנפיים.'}],
           mistake:'A camel <b>have</b> a hump. → A camel <b>has</b> a hump.',
           hook:'עם he/she/it — או בעל חיים אחד — אומרים has!'}
        ],
        words:[
          {en:'octopus',he:'תמנון',pron:'OK-tuh-pus',ex:'An octopus has three hearts and eight arms.',exHe:'לתמנון יש שלושה לבבות ושמונה זרועות.'},
          {en:'heart',he:'לב',pron:'HART',ex:'A blue whale has a heart the size of a small car.',exHe:'ללווייתן כחול יש לב בגודל של מכונית קטנה.'},
          {en:'camel',he:'גמל',pron:'KAM-ul',ex:'A camel has a hump that stores fat, not water.',exHe:'לגמל יש דבשת שאוגרת שומן, לא מים.'},
          {en:'hump',he:'דבשת',pron:'HUMP',ex:'The hump helps a camel live for weeks in the desert.',exHe:'הדבשת עוזרת לגמל לשרוד שבועות במדבר.'},
          {en:'feather',he:'נוצה',pron:'FETH-er',ex:'Every bird has feathers, but not every bird can fly.',exHe:'לכל ציפור יש נוצות, אבל לא כל ציפור יכולה לעוף.'},
          {en:'neck',he:'צוואר',pron:'NEK',ex:'A giraffe has a very long neck with only seven bones.',exHe:'לג\'ירף יש צוואר ארוך מאוד עם שבע עצמות בלבד.'},
          {en:'blood',he:'דם',pron:'BLUD',ex:'An octopus has blue blood, not red blood.',exHe:'לתמנון יש דם כחול, לא דם אדום.'}
        ],
        reading:{
          title:'בעל החיים עם שלושה לבבות',
          passage:'The octopus is one of the strangest animals in the sea. It has three hearts and blue blood. It has eight arms, and every arm can feel and taste! An octopus has no bones, so it can squeeze through a hole the size of its eye. When a big fish attacks, the octopus can change its color in one second and disappear. If it loses an arm, it grows a new one. On land, a camel has a hump full of fat, and a giraffe has a long neck. Animals have amazing bodies!',
          vocabulary:[
            {en:'octopus',he:'תמנון'},{en:'strangest',he:'המוזר ביותר'},{en:'bones',he:'עצמות'},{en:'squeeze',he:'להידחס'},
            {en:'hole',he:'חור'},{en:'attacks',he:'תוקף'},{en:'disappear',he:'להיעלם'},{en:'loses',he:'מאבד'},
            {en:'grows',he:'מגדל / גדל'},{en:'hump',he:'דבשת'},{en:'fat',he:'שומן'},{en:'amazing',he:'מדהים'}
          ],
          questions:[
            {q:'כמה לבבות יש לתמנון?',opts:['שלושה','אחד','שמונה'],ans:'שלושה',why:'בקטע כתוב: It has three hearts and blue blood.'},
            {q:'מה התמנון עושה כשהוא מאבד זרוע?',opts:['הוא מגדל זרוע חדשה','הוא עובר לחוף','הוא מפסיק לשחות'],ans:'הוא מגדל זרוע חדשה',why:'בקטע כתוב: If it loses an arm, it grows a new one.'},
            {q:'מה יש בדבשת של הגמל?',opts:['שומן','מים','חול'],ans:'שומן',why:'בקטע כתוב: a camel has a hump full of fat.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u3.x1',skill:'grammar',rule:'a1-have-pokemon',q:'An octopus ___ three hearts and blue blood.',opts:['has','have','having'],ans:'has',why:'בעל חיים אחד (it) מקבל has.',hint:'יחיד → has.'},
          {t:'mcq',id:'u3.x2',skill:'grammar',rule:'a1-have-pokemon',q:'Birds ___ feathers and wings.',opts:['have','has','is have'],ans:'have',why:'נושא ברבים (they) מקבל have.',hint:'רבים → have.'},
          {t:'type',id:'u3.x3',skill:'grammar',rule:'a1-have-pokemon',q:'השלם את צורת השייכות עבור A camel: A camel ___ a hump.',ans:['has'],why:'עם בעל חיים אחד (it) משתמשים ב-has.',hint:'has.'},
          {t:'scr',id:'u3.x4',skill:'grammar',rule:'a1-have-pokemon',q:'סדר את המשפט: לתמנון יש שמונה זרועות.',sentence:'An octopus has eight arms.',ans:['An octopus has eight arms.'],why:'An octopus + has + eight arms.',hint:'מתחילים ב-An octopus.'},
          {t:'gap',id:'u3.x5',skill:'grammar',rule:'a1-have-pokemon',q:'השלם את מילת השאלה לשייכות בהווה:',sentence:'Does a giraffe ___ a long neck?',ans:['have'],why:'אחרי Does משתמשים ב-have בצורת המקור.',hint:'have (4 אותיות).'}
        ]
      },
      {
        id:'u4', n:4, icon:'🌍', color:'lime', cefr:'A1',
        title:'A Day in the Wild (Present Simple)',
        he:'יום בחיים של בעלי חיים (Present Simple)',
        lead:'כל יום בעולם החי נראה אחרת: עצלן ישן כמעט כל היום, דבורה מבקרת מאות פרחים, וצפרדעים קופצות לנהר כשמתחיל גשם. לומדים הווה פשוט (Present Simple) עם סיומת s לפעלים בגוף שלישי.',
        canDo:['לתאר שגרה של בעל חיים: A sloth sleeps twenty hours a day','להשתמש בסיומת s בגוף שלישי: A bee visits hundreds of flowers','לספר מה קורה ביער הגשם בבוקר ובערב'],
        fact:'עצלן (sloth) ישן בין 15 ל-20 שעות ביום, ויורד מהעץ בערך פעם בשבוע — וזה מספיק לו!',
        rules:[
          {id:'a1-ps-pokemon', title:'הווה פשוט ושגרה: תוספת s בגוף שלישי', short:'I sleep · He/She/It sleeps · A bee visits',
           formula:'I/We/They + verb (sleep / jump / visit)\nHe/She/It (one animal) + verb-s (sleeps / visits)',
           body:'כשמדברים על פעולה שחוזרת על עצמה בשגרה, משתמשים ב-Present Simple. אם הנושא הוא בעל חיים אחד (He / She / It), הפועל מקבל תוספת <b>s</b> בסופו!',
           examples:[{en:'A sloth sleeps for almost twenty hours every day.',he:'עצלן ישן כמעט עשרים שעות בכל יום.'},{en:'Monkeys climb and jump in the trees every morning.',he:'קופים מטפסים וקופצים בעצים בכל בוקר.'}],
           mistake:'A bee <b>visit</b> hundreds of flowers. → A bee <b>visits</b> hundreds of flowers.',
           hook:'גוף שלישי יחיד אוהב s בסוף הפועל!'}
        ],
        words:[
          {en:'sloth',he:'עצלן',pron:'SLOTH',ex:'A sloth sleeps most of the day and moves very slowly.',exHe:'עצלן ישן רוב היום וזז לאט מאוד.'},
          {en:'bee',he:'דבורה',pron:'BEE',ex:'A bee visits hundreds of flowers every day.',exHe:'דבורה מבקרת מאות פרחים בכל יום.'},
          {en:'honey',he:'דבש',pron:'HUN-ee',ex:'Bees make sweet honey from flower nectar.',exHe:'דבורים מייצרות דבש מתוק מצוף פרחים.'},
          {en:'flower',he:'פרח',pron:'FLOW-er',ex:'Every flower in the garden opens in the morning.',exHe:'כל פרח בגן נפתח בבוקר.'},
          {en:'forest',he:'יער',pron:'FOR-ist',ex:'The rainforest is warm, wet, and full of life.',exHe:'יער הגשם חם, רטוב ומלא חיים.'},
          {en:'wake',he:'להתעורר',pron:'WAYK',ex:'Frogs wake up and sing after the rain.',exHe:'צפרדעים מתעוררות ושרות אחרי הגשם.'},
          {en:'quiet',he:'שקט',pron:'KWY-et',ex:'The forest is very quiet at night.',exHe:'היער שקט מאוד בלילה.'}
        ],
        reading:{
          title:'יום אחד ביער הגשם',
          passage:'The rainforest wakes up early. Birds sing in the tall trees, and monkeys climb from branch to branch. A big sloth sleeps near the top of a tree, because a sloth sleeps for almost twenty hours every day. In the afternoon, a jaguar walks quietly near the river, and colorful frogs jump into the water. Then the rain starts, and everything smells fresh. In the evening, fireflies light up the dark forest like tiny lamps, and bats fly between the trees. The forest never really sleeps!',
          vocabulary:[
            {en:'rainforest',he:'יער גשם'},{en:'branch',he:'ענף'},{en:'sloth',he:'עצלן'},{en:'afternoon',he:'אחר הצהריים'},
            {en:'jaguar',he:'יגואר'},{en:'quietly',he:'בשקט'},{en:'frogs',he:'צפרדעים'},{en:'fireflies',he:'גחליליות'},
            {en:'light up',he:'מאירות'},{en:'bats',he:'עטלפים'},{en:'lamps',he:'מנורות'},{en:'fresh',he:'רענן'}
          ],
          questions:[
            {q:'כמה שעות ביום ישן עצלן?',opts:['כמעט עשרים שעות','שעתיים','שמונה שעות'],ans:'כמעט עשרים שעות',why:'בקטע כתוב: a sloth sleeps for almost twenty hours every day.'},
            {q:'מה עושות הגחליליות בערב?',opts:['מאירות את היער החשוך כמו מנורות קטנות','ישנות על העצים','בורחות מהנהר'],ans:'מאירות את היער החשוך כמו מנורות קטנות',why:'בקטע כתוב: fireflies light up the dark forest like tiny lamps.'},
            {q:'מה קורה ליער כשיורד גשם?',opts:['הכול מריח רענן','כל החיות נרדמות','העצים נופלים'],ans:'הכול מריח רענן',why:'בקטע כתוב: Then the rain starts, and everything smells fresh.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u4.x1',skill:'grammar',rule:'a1-ps-pokemon',q:'A sloth ___ for almost twenty hours every day.',opts:['sleeps','sleep','is sleep'],ans:'sleeps',why:'נושא יחיד (it) מקבל s בסוף הפועל: sleeps.',hint:'יחיד → תוספת s.'},
          {t:'mcq',id:'u4.x2',skill:'grammar',rule:'a1-ps-pokemon',q:'Monkeys ___ from branch to branch every morning.',opts:['jump','jumps','is jump'],ans:'jump',why:'נושא ברבים (they) מקבל פועל בסיסי ללא s: jump.',hint:'רבים → ללא s.'},
          {t:'type',id:'u4.x3',skill:'grammar',rule:'a1-ps-pokemon',q:'הוסף s לפועל עבור גוף שלישי: A bee ___ (visit) hundreds of flowers.',ans:['visits'],why:'visit מקבל s בסוף: visits.',hint:'visits.'},
          {t:'scr',id:'u4.x4',skill:'grammar',rule:'a1-ps-pokemon',q:'סדר את המשפט: ציפורים שרות ביער בכל בוקר.',sentence:'Birds sing in the forest every morning.',ans:['Birds sing in the forest every morning.'],why:'Birds + sing + in the forest + every morning.',hint:'מתחילים ב-Birds.'},
          {t:'gap',id:'u4.x5',skill:'grammar',rule:'a1-ps-pokemon',q:'השלם את הפועל ב-Present Simple עבור נושא ברבים:',sentence:'Fireflies ___ up the dark forest at night.',ans:['light'],why:'עם They (רבים) הפועל נשאר בצורת המקור light.',hint:'light (5 אותיות).'}
        ]
      },
      {
        "id": "u5",
        "n": 5,
        "icon": "🚀",
        "color": "purple",
        "cefr": "A1",
        "title": "Space Trip: Planets and the Past (was / were)",
        "he": "מסע בחלל: כוכבי לכת וזמן עבר (was / were)",
        "lead": "ביחידה הזו טסים לחלל ולומדים לספר על העבר בעזרת was ו-were: איך היה על הירח, ואיך היו החיים לפני הרבה שנים.",
        "canDo": [
          "לתאר את העבר עם was / were",
          "לספר איפה הייתי: I was at the space club",
          "לשאול שאלות על העבר: Was the Moon quiet? Yes, it was!"
        ],
        "fact": "על הירח אין אוויר, ולכן אין שם קול. אסטרונאוטים מדברים דרך רדיו בלבד — העולם שם שקט לגמרי!",
        "rules": [
          {
            "id": "core-be-past",
            "title": "פועל To Be בעבר: was / were",
            "short": "I / he / she / it was · you / we / they were",
            "formula": "I was at home.\nThe Moon was quiet and grey.\nThe astronauts were happy.\nWere you at school? Yes, I was.",
            "body": "העבר של am / is הוא <b>was</b>. העבר של are הוא <b>were</b>. עם I, he, she, it אומרים was. עם you, we, they אומרים were. שלילה: wasn't / weren't.",
            "examples": [
              {
                "en": "The Moon was quiet and grey.",
                "he": "הירח היה שקט ואפור."
              },
              {
                "en": "The astronauts were far from home.",
                "he": "האסטרונאוטים היו רחוקים מהבית."
              },
              {
                "en": "We were at the space club yesterday.",
                "he": "היינו במועדון החלל אתמול."
              }
            ],
            "mistake": "The astronauts <b>was</b> happy. → The astronauts <b>were</b> happy.",
            "hook": "אחד = was, כמה = were."
          }
        ],
        "words": [
          {
            "en": "planet",
            "he": "כוכב לכת",
            "pron": "PLAN-it",
            "ex": "Mars is the red planet.",
            "exHe": "מאדים הוא כוכב הלכת האדום."
          },
          {
            "en": "star",
            "he": "כוכב",
            "pron": "STAR",
            "ex": "The Sun is a big star.",
            "exHe": "השמש היא כוכב גדול."
          },
          {
            "en": "moon",
            "he": "ירח",
            "pron": "MOON",
            "ex": "The Moon was very quiet.",
            "exHe": "הירח היה שקט מאוד."
          },
          {
            "en": "rocket",
            "he": "טיל / חללית",
            "pron": "ROK-it",
            "ex": "The rocket was fast and loud.",
            "exHe": "הטיל היה מהיר ורועש."
          },
          {
            "en": "astronaut",
            "he": "אסטרונאוט",
            "pron": "AS-tro-not",
            "ex": "Two astronauts were on the Moon.",
            "exHe": "שני אסטרונאוטים היו על הירח."
          },
          {
            "en": "space",
            "he": "חלל",
            "pron": "SPAYS",
            "ex": "Space is cold and dark.",
            "exHe": "החלל קר וחשוך."
          },
          {
            "en": "far",
            "he": "רחוק",
            "pron": "FAR",
            "ex": "The stars were very far.",
            "exHe": "הכוכבים היו רחוקים מאוד."
          }
        ],
        "reading": {
          "title": "שני אסטרונאוטים על הירח",
          "passage": "In 1969, two astronauts were on the Moon. The Moon was quiet and grey. There were no trees and no water. The astronauts were far from home, but they were happy. They had a small flag and a camera. Back on Earth, people were very excited. Today the Moon is still a big mystery for scientists.",
          "vocabulary": [
            {
              "en": "astronauts",
              "he": "אסטרונאוטים"
            },
            {
              "en": "quiet",
              "he": "שקט"
            },
            {
              "en": "grey",
              "he": "אפור"
            },
            {
              "en": "flag",
              "he": "דגל"
            },
            {
              "en": "camera",
              "he": "מצלמה"
            },
            {
              "en": "excited",
              "he": "נרגש"
            },
            {
              "en": "mystery",
              "he": "תעלומה"
            },
            {
              "en": "scientists",
              "he": "מדענים"
            }
          ],
          "questions": [
            {
              "q": "איך היה הירח לפי הקטע?",
              "opts": [
                "שקט ואפור",
                "רועש וירוק",
                "חם ומלא עצים"
              ],
              "ans": "שקט ואפור",
              "why": "בקטע כתוב: The Moon was quiet and grey."
            },
            {
              "q": "מה הרגישו האנשים בכדור הארץ?",
              "opts": [
                "הם היו מאוד נרגשים",
                "הם היו עצובים",
                "הם היו עייפים"
              ],
              "ans": "הם היו מאוד נרגשים",
              "why": "בקטע כתוב: Back on Earth, people were very excited."
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u5.x1",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "The Moon ___ quiet and grey.",
            "opts": [
              "was",
              "were",
              "is"
            ],
            "ans": "was",
            "why": "The Moon = it, ולכן was.",
            "hint": "יחיד → was."
          },
          {
            "t": "mcq",
            "id": "u5.x2",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "The astronauts ___ far from home.",
            "opts": [
              "were",
              "was",
              "are"
            ],
            "ans": "were",
            "why": "astronauts = they, ולכן were.",
            "hint": "רבים → were."
          },
          {
            "t": "type",
            "id": "u5.x3",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "השלימי: I ___ at the space club yesterday.",
            "ans": [
              "was"
            ],
            "why": "עם I בעבר משתמשים ב-was.",
            "hint": "I → was."
          },
          {
            "t": "scr",
            "id": "u5.x4",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "סדרי את המשפט: הכוכבים היו רחוקים מאוד.",
            "sentence": "The stars were very far.",
            "ans": [
              "The stars were very far."
            ],
            "why": "The stars + were + very far.",
            "hint": "מתחילים ב-The stars."
          },
          {
            "t": "gap",
            "id": "u5.x5",
            "skill": "grammar",
            "rule": "core-be-past",
            "q": "השלימי את שאלת העבר:",
            "sentence": "___ you at school yesterday? Yes, I was.",
            "ans": [
              "Were"
            ],
            "why": "עם you בעבר שואלים Were you…?",
            "hint": "you → Were."
          },
          {
            "t": "type",
            "id": "u5.x6",
            "skill": "writing",
            "rule": "core-be-past",
            "q": "כתיבה: כתבי באנגלית \"הטיל היה מהיר.\"",
            "ans": [
              "The rocket was fast"
            ],
            "why": "The rocket + was + fast.",
            "hint": "מתחילים ב-The rocket was."
          }
        ]
      },
      {
        "id": "u6",
        "n": 6,
        "icon": "🗓️",
        "color": "gold",
        "cefr": "A1",
        "title": "Days, Numbers and Plural Words",
        "he": "ימים בשבוע, מספרים ורבים",
        "lead": "לומדים את ימי השבוע, מתי מוסיפים s ואיך מבדילים בין דבר אחד להרבה דברים.",
        "canDo": [
          "למנות את ימי השבוע",
          "לספר מה קורה בכל יום: On Monday I read books",
          "להבדיל בין one planet ל-two planets"
        ],
        "fact": "שמות ימי השבוע באנגלית מגיעים מהשמיים: Sunday הוא יום השמש, Monday הוא יום הירח, ו-Saturday הוא יום כוכב הלכת שבתאי.",
        "rules": [
          {
            "id": "core-days",
            "title": "ימי השבוע ומילות זמן",
            "short": "Sunday … Saturday · on + יום · at + שעה",
            "formula": "Sunday · Monday · Tuesday · Wednesday · Thursday · Friday · Saturday\nOn Monday I read about stars.\nAt six o'clock we watch the sky.",
            "body": "כל יום בשבוע נכתב ב<b>אות גדולה</b>: Sunday, Monday… עם יום בשבוע משתמשים ב-<b>on</b>: on Friday. עם שעה משתמשים ב-<b>at</b>: at six o'clock.",
            "examples": [
              {
                "en": "On Sunday I have space club.",
                "he": "ביום ראשון יש לי מועדון חלל."
              },
              {
                "en": "We build rockets on Saturday.",
                "he": "אנחנו בונים טילים ביום שבת."
              },
              {
                "en": "At eight o'clock I look at the stars.",
                "he": "בשמונה אני מסתכלת על הכוכבים."
              }
            ],
            "mistake": "I have space club <b>in</b> Monday. → I have space club <b>on</b> Monday.",
            "hook": "יום בשבוע = on, שעה = at."
          },
          {
            "id": "core-plural",
            "title": "אחד או הרבה? singular / plural",
            "short": "one planet → two planets · child → children",
            "formula": "one star  →  two stars\none box  →  two boxes\none child  →  two children\nthis planet  →  these planets",
            "body": "להוספת רבים מוסיפים <b>s</b>: star → stars. אחרי <b>s, sh, ch, x</b> מוסיפים <b>es</b>: box → boxes. יש גם צורות לא רגילות: child → children, man → men, mouse → mice. לדבר אחד אומרים <b>this</b>, ולהרבה אומרים <b>these</b>.",
            "examples": [
              {
                "en": "This is one planet. These are many planets.",
                "he": "זה כוכב לכת אחד. אלה כוכבי לכת רבים."
              },
              {
                "en": "There are three big boxes on the shelf.",
                "he": "יש שלוש קופסאות גדולות על המדף."
              },
              {
                "en": "Two children look at the Moon.",
                "he": "שני ילדים מסתכלים על הירח."
              }
            ],
            "mistake": "two <b>childs</b> → two <b>children</b>",
            "hook": "אחד = this, הרבה = these + s בסוף המילה."
          }
        ],
        "words": [
          {
            "en": "Sunday",
            "he": "יום ראשון",
            "pron": "SUN-day",
            "ex": "On Sunday I have space club.",
            "exHe": "ביום ראשון יש לי מועדון חלל."
          },
          {
            "en": "Monday",
            "he": "יום שני",
            "pron": "MUN-day",
            "ex": "On Monday I read about stars.",
            "exHe": "ביום שני אני קוראת על כוכבים."
          },
          {
            "en": "Wednesday",
            "he": "יום רביעי",
            "pron": "WENZ-day",
            "ex": "On Wednesday we watch a film.",
            "exHe": "ביום רביעי אנחנו צופות בסרט."
          },
          {
            "en": "Friday",
            "he": "יום שישי",
            "pron": "FRY-day",
            "ex": "On Friday I meet my friends.",
            "exHe": "ביום שישי אני פוגשת חברים."
          },
          {
            "en": "Saturday",
            "he": "יום שבת",
            "pron": "SAT-er-day",
            "ex": "On Saturday we build rockets.",
            "exHe": "ביום שבת אנחנו בונים טילים."
          },
          {
            "en": "week",
            "he": "שבוע",
            "pron": "WEEK",
            "ex": "My week is busy and fun.",
            "exHe": "השבוע שלי עמוס וכיפי."
          },
          {
            "en": "day",
            "he": "יום",
            "pron": "DAY",
            "ex": "Every day I learn one new fact.",
            "exHe": "כל יום אני לומדת עובדה חדשה אחת."
          }
        ],
        "reading": {
          "title": "השבוע של מועדון החלל",
          "passage": "My week is busy. On Sunday I go to space club. On Monday and Wednesday I read books about stars. On Friday I watch a film with my family, and on Saturday I build paper rockets. My friend Noa has two telescopes and three big maps. She loves planets. We are a small team, but we have many ideas.",
          "vocabulary": [
            {
              "en": "busy",
              "he": "עמוס"
            },
            {
              "en": "club",
              "he": "מועדון"
            },
            {
              "en": "stars",
              "he": "כוכבים"
            },
            {
              "en": "film",
              "he": "סרט"
            },
            {
              "en": "build",
              "he": "לבנות"
            },
            {
              "en": "paper",
              "he": "נייר"
            },
            {
              "en": "telescopes",
              "he": "טלסקופים"
            },
            {
              "en": "maps",
              "he": "מפות"
            },
            {
              "en": "team",
              "he": "צוות"
            },
            {
              "en": "ideas",
              "he": "רעיונות"
            }
          ],
          "questions": [
            {
              "q": "מה נועה אוהבת?",
              "opts": [
                "כוכבי לכת",
                "סרטים מצוירים",
                "כדורגל"
              ],
              "ans": "כוכבי לכת",
              "why": "בקטע כתוב: She loves planets."
            },
            {
              "q": "מה עושים ביום שבת?",
              "opts": [
                "בונים טילי נייר",
                "קוראים ספרים",
                "הולכים למועדון חלל"
              ],
              "ans": "בונים טילי נייר",
              "why": "בקטע כתוב: on Saturday I build paper rockets."
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u6.x1",
            "skill": "grammar",
            "rule": "core-days",
            "q": "I have space club ___ Sunday.",
            "opts": [
              "on",
              "in",
              "at"
            ],
            "ans": "on",
            "why": "עם יום בשבוע משתמשים ב-on.",
            "hint": "יום → on."
          },
          {
            "t": "mcq",
            "id": "u6.x2",
            "skill": "grammar",
            "rule": "core-plural",
            "q": "There are two big ___ on the table.",
            "opts": [
              "boxes",
              "box",
              "boxs"
            ],
            "ans": "boxes",
            "why": "אחרי x מוסיפים es: box → boxes.",
            "hint": "box + es."
          },
          {
            "t": "type",
            "id": "u6.x3",
            "skill": "grammar",
            "rule": "core-days",
            "q": "כתבי את היום השני בשבוע באנגלית:",
            "ans": [
              "Monday"
            ],
            "why": "היום השני הוא Monday.",
            "hint": "מתחיל ב-M."
          },
          {
            "t": "scr",
            "id": "u6.x4",
            "skill": "grammar",
            "rule": "core-days",
            "q": "סדרי את המשפט: ביום שישי אני פוגשת חברים.",
            "sentence": "On Friday I meet my friends.",
            "ans": [
              "On Friday I meet my friends."
            ],
            "why": "On Friday + I meet + my friends.",
            "hint": "מתחילים ב-On Friday."
          },
          {
            "t": "gap",
            "id": "u6.x5",
            "skill": "grammar",
            "rule": "core-plural",
            "q": "השלימי את צורת הרבים:",
            "sentence": "One child, two ___ .",
            "ans": [
              "children"
            ],
            "why": "הרבים של child הוא children.",
            "hint": "child → children."
          },
          {
            "t": "type",
            "id": "u6.x6",
            "skill": "writing",
            "rule": "core-days",
            "q": "כתיבה: כתבי באנגלית \"ביום שבת אנחנו בונים טילים.\"",
            "ans": [
              "On Saturday we build rockets"
            ],
            "why": "On Saturday + we build rockets.",
            "hint": "מתחילים ב-On Saturday."
          }
        ]
      },
      {
        "id": "u7",
        "n": 7,
        "icon": "🧭",
        "color": "cyan",
        "cefr": "A1",
        "title": "Where Is It? Positions and Belonging",
        "he": "איפה זה? מקומות, שייכות ומילות יחס",
        "lead": "לומדים לתאר איפה חפצים נמצאים, ולמי הם שייכים: in, on, under, next to, בין היתר — וגם Maayan's ו-s'.",
        "canDo": [
          "לתאר מקום: The book is on the shelf",
          "לספר למי שייך חפץ: Noa's map",
          "לשאול: Where is my pen? It is under the bed"
        ],
        "fact": "אסטרונאוטים בתחנת החלל \"מצמידים\" כל כלי לרצפה או לקיר, אחרת הוא פשוט צף ומתעופף בחדר!",
        "rules": [
          {
            "id": "core-place",
            "title": "מילות יחס של מקום",
            "short": "in · on · under · next to · between · behind · in front of",
            "formula": "in the box · on the shelf · under the bed\nnext to the door · between the desk and the wall\nbehind the door · in front of the window",
            "body": "מילות היחס אומרות איפה משהו נמצא. <b>in</b> = בתוך, <b>on</b> = על, <b>under</b> = מתחת, <b>next to</b> = ליד, <b>between</b> = בין שני דברים, <b>behind</b> = מאחורי, <b>in front of</b> = לפני.",
            "examples": [
              {
                "en": "The rocket model is on the shelf.",
                "he": "דגם הטיל נמצא על המדף."
              },
              {
                "en": "My notebooks are under the bed.",
                "he": "המחברות שלי מתחת למיטה."
              },
              {
                "en": "The cat is behind the door.",
                "he": "החתול מאחורי הדלת."
              }
            ],
            "mistake": "The pen is <b>in</b> the table. → The pen is <b>on</b> the table.",
            "hook": "in = בפנים, on = על המשטח, under = מתחת."
          },
          {
            "id": "core-belonging",
            "title": "שייכות: 's ו-s'",
            "short": "Maayan's book · my friends' room",
            "formula": "Maayan's notebook is on the desk.\nMy sister's bag is blue.\nThe girls' room is very tidy.",
            "body": "כדי לומר שדבר שייך למישהו מוסיפים <b>'s</b> אחרי השם: Noa's map. אם השם ברבים ומסתיים ב-s, מוסיפים רק גרש אחרי ה-s: the girls' room. עם חפצים לא מוסיפים 's: the door of the room.",
            "examples": [
              {
                "en": "Noa's map is on the wall.",
                "he": "המפה של נועה על הקיר."
              },
              {
                "en": "My friend's pen is in the basket.",
                "he": "העט של החברה שלי בסל."
              },
              {
                "en": "The students' books are on the shelf.",
                "he": "הספרים של התלמידים על המדף."
              }
            ],
            "mistake": "the <b>girls</b> room → the <b>girls'</b> room",
            "hook": "אדם אחד = 's, הרבה עם s = רק גרש '."
          }
        ],
        "words": [
          {
            "en": "under",
            "he": "מתחת",
            "pron": "UN-der",
            "ex": "The books are under the bed.",
            "exHe": "הספרים מתחת למיטה."
          },
          {
            "en": "behind",
            "he": "מאחורי",
            "pron": "bee-HYND",
            "ex": "The cat is behind the door.",
            "exHe": "החתול מאחורי הדלת."
          },
          {
            "en": "between",
            "he": "בין",
            "pron": "bee-TWEEN",
            "ex": "The basket is between the desk and the wall.",
            "exHe": "הסל בין השולחן לקיר."
          },
          {
            "en": "next to",
            "he": "ליד",
            "pron": "NEKST too",
            "ex": "My bed is next to the window.",
            "exHe": "המיטה שלי ליד החלון."
          },
          {
            "en": "shelf",
            "he": "מדף",
            "pron": "SHELF",
            "ex": "The rocket is on the shelf.",
            "exHe": "הטיל על המדף."
          },
          {
            "en": "basket",
            "he": "סל",
            "pron": "BAS-kit",
            "ex": "My pens are in a blue basket.",
            "exHe": "העטים שלי בסל כחול."
          },
          {
            "en": "corner",
            "he": "פינה",
            "pron": "KOR-ner",
            "ex": "The telescope is in the corner.",
            "exHe": "הטלסקופ בפינה."
          }
        ],
        "reading": {
          "title": "דגם הטיל האבוד",
          "passage": "Maayan's room is small but full of space things. Her rocket model is on the shelf, next to a big star poster. Her books are under the bed, and her notebooks are in a blue basket between the desk and the wall. The cat likes to sleep behind the door. Where is Maayan's red pen? It is in her sister's bag!",
          "vocabulary": [
            {
              "en": "room",
              "he": "חדר"
            },
            {
              "en": "full",
              "he": "מלא"
            },
            {
              "en": "poster",
              "he": "פוסטר"
            },
            {
              "en": "bed",
              "he": "מיטה"
            },
            {
              "en": "notebooks",
              "he": "מחברות"
            },
            {
              "en": "wall",
              "he": "קיר"
            },
            {
              "en": "sleep",
              "he": "לישון"
            },
            {
              "en": "pen",
              "he": "עט"
            },
            {
              "en": "bag",
              "he": "תיק"
            },
            {
              "en": "sister",
              "he": "אחות"
            }
          ],
          "questions": [
            {
              "q": "איפה נמצא דגם הטיל?",
              "opts": [
                "על המדף",
                "מתחת למיטה",
                "בתיק של אחותה"
              ],
              "ans": "על המדף",
              "why": "בקטע כתוב: Her rocket model is on the shelf."
            },
            {
              "q": "איפה העט האדום של מעיין?",
              "opts": [
                "בתיק של אחותה",
                "על השולחן",
                "מאחורי הדלת"
              ],
              "ans": "בתיק של אחותה",
              "why": "בקטע כתוב: It is in her sister's bag!"
            }
          ]
        },
        "grammar": [
          {
            "t": "mcq",
            "id": "u7.x1",
            "skill": "grammar",
            "rule": "core-place",
            "q": "My books are ___ the bed.",
            "opts": [
              "under",
              "between",
              "next"
            ],
            "ans": "under",
            "why": "under = מתחת.",
            "hint": "מתחת → under."
          },
          {
            "t": "mcq",
            "id": "u7.x2",
            "skill": "grammar",
            "rule": "core-belonging",
            "q": "___ map is on the wall.",
            "opts": [
              "Noa's",
              "Noa",
              "Noas'"
            ],
            "ans": "Noa's",
            "why": "אדם אחד מקבל 's: Noa's map.",
            "hint": "שם + 's."
          },
          {
            "t": "type",
            "id": "u7.x3",
            "skill": "grammar",
            "rule": "core-place",
            "q": "השלימי: The cat is ___ the door. (מאחורי)",
            "ans": [
              "behind"
            ],
            "why": "מאחורי = behind.",
            "hint": "behind."
          },
          {
            "t": "scr",
            "id": "u7.x4",
            "skill": "grammar",
            "rule": "core-place",
            "q": "סדרי את המשפט: הסל בין השולחן לקיר.",
            "sentence": "The basket is between the desk and the wall.",
            "ans": [
              "The basket is between the desk and the wall."
            ],
            "why": "between … and …",
            "hint": "מתחילים ב-The basket."
          },
          {
            "t": "gap",
            "id": "u7.x5",
            "skill": "grammar",
            "rule": "core-belonging",
            "q": "השלימי את השייכות לרבים:",
            "sentence": "The ___ books are on the shelf. (של התלמידים)",
            "ans": [
              "students'"
            ],
            "why": "רבים עם s מקבלים רק גרש: students'.",
            "hint": "students + '"
          },
          {
            "t": "type",
            "id": "u7.x6",
            "skill": "writing",
            "rule": "core-belonging",
            "q": "כתיבה: כתבי באנגלית \"הספר של נועה על המדף.\"",
            "ans": [
              "Noa's book is on the shelf"
            ],
            "why": "Noa's book + is + on the shelf.",
            "hint": "מתחילים ב-Noa's book."
          }
        ]
      }
    ];
  }
  const isHadar = S.name==='הדר' || CURRENT_LEARNER_PROFILE.id==='HADAR' || (CURRENT_LEARNER_PROFILE.interests.includes('ספורט') && CURRENT_LEARNER_PROFILE.interests.includes('העולם'));
  if(isHadar){
    return [
      {
        id:'u1', n:1, icon:'🏀', color:'lime', cefr:'A2',
        title:'World Sports & Athletic Records',
        he:'שיאי ספורט ועולם האתלטיקה (ספורט A2)',
        lead:'איך ספורטאים שוברים שיאי עולם באולימפיאדה, בכדורסל ובריצה? ביחידה זו אתה לומד לספר על תחרויות, ניצחונות והישגים בספורט בעבר (Past Simple).',
        canDo:['לספר על משחקי ספורט, מרוצים ושיאי עולם בעבר באנגלית','להשתמש בפעלים רגילים ולא-רגילים בעבר (broke, won, ran, competed, trained)','לתאר כושר גופני, התמדה ומדע הספורט'],
        fact:'יוסיין בולט הגיע בשיא העולם שלו ל-100 מטר למהירות שיא של 44.72 קמ"ש – מהר יותר מהמהירות המותרת ברחוב עירוני!',
        rules:[
          {id:'a2-past-sports', title:'פעלים בעבר לתיאור שיאי ספורט (Past Simple)', short:'broke · won · ran · competed · trained',
           formula:'Subject + Past verb (-ed or irregular)\nHe broke the world record in 2009.\nOur team trained hard and won the championship.',
           body:'משתמשים ב-<b>Past Simple</b> כדי לספר על משחק, מרוץ או שיא עולם שהתרחשו בעבר. לפעלים רגילים מוסיפים <b>-ed</b> (trained, competed, scored), ולפעלים לא-רגילים יש צורות עבר ייחודיות (<b>break → broke</b>, <b>win → won</b>, <b>run → ran</b>).',
           examples:[{en:'The sprinter broke the Olympic record yesterday.',he:'האצן שבר את השיא האולימפי אתמול.'},{en:'Both teams competed fiercely until the final buzzer.',he:'שתי הקבוצות התחרו בנחישות עד הבאזר האחרון.'}],
           mistake:'He <b>breaked</b> the world record. → He <b>broke</b> the world record.',
           hook:'העבר של break הוא broke, ושל win הוא won — ככה שוברים שיאים!'}
        ],
        words:[
          {en:'athlete',he:'ספורטאי / אתלט',pron:'ATH-leet',ex:'Every top athlete combines daily training with proper sleep.',exHe:'כל ספורטאי צמרת משלב אימון יומי עם שינה טובה.'},
          {en:'championship',he:'אליפות',pron:'CHAM-pee-un-ship',ex:'The basketball team won the national championship in overtime.',exHe:'קבוצת הכדורסל זכתה באליפות הארצית בהארכה.'},
          {en:'stamina',he:'סיבולת / כושר גופני',pron:'STAM-ih-nuh',ex:'Marathon runners need incredible stamina to finish forty-two kilometers.',exHe:'רצי מרתון צריכים סיבולת מדהימה כדי לסיים ארבעים ושניים קילומטרים.'},
          {en:'sprint',he:'ריצת ספרינט / לרוץ מהר',pron:'SPRINT',ex:'The runner started his final sprint fifty meters before the finish line.',exHe:'האצן פתח בספרינט האחרון חמישים מטרים לפני קו הסיום.'},
          {en:'victory',he:'ניצחון',pron:'VIK-tuh-ree',ex:'Smart teamwork brought the squad a historic victory.',exHe:'עבודת צוות חכמה הביאה לנבחרת ניצחון היסטורי.'},
          {en:'compete',he:'להתחרות',pron:'kum-PEET',ex:'Athletes from over two hundred countries compete in the Olympic Games.',exHe:'ספורטאים מיותר ממאתיים מדינות מתחרים במשחקים האולימפיים.'},
          {en:'record',he:'שיא עולמי',pron:'REK-ord',ex:'The swimmer set a new world record by a fraction of a second.',exHe:'השחיין קבע שיא עולמי חדש בשבריר שנייה.'}
        ],
        reading:{
          title:'איך מדע הספורט עוזר לשבור שיאי עולם',
          passage:'Last summer, Hadar watched an international track and field championship and noticed something fascinating. Modern athletes run faster and jump higher than champions from fifty years ago. Why? Sports scientists studied how muscles use oxygen and designed lighter running shoes and smarter recovery plans. In the final race, the youngest sprinter trained for months, stayed calm under pressure, and ran the hundred meters in under ten seconds. When he crossed the finish line, the entire stadium erupted in cheers because he broke the championship record!',
          vocabulary:[
            {en:'international',he:'בינלאומי'},{en:'fascinating',he:'מרתק'},{en:'modern',he:'מודרני'},{en:'muscles',he:'שרירים'},
            {en:'oxygen',he:'חמצן'},{en:'designed',he:'תכננו / עיצבו'},{en:'recovery',he:'התאוששות'},{en:'sprinter',he:'אצן'},
            {en:'pressure',he:'לחץ'},{en:'crossed',he:'חצה'},{en:'erupted',he:'פרץ / הריע'},{en:'record',he:'שיא'}
          ],
          questions:[
            {q:'איך מדעני הספורט עזרו לספורטאים מודרניים להשתפר?',opts:['חקרו שימוש בחמצן בשרירים ותכננו נעליים קלות ותוכניות התאוששות','קיצרו את מסלול הריצה בחצי','ביטלו את האימונים לפני תחרויות'],ans:'חקרו שימוש בחמצן בשרירים ותכננו נעליים קלות ותוכניות התאוששות',why:'בקטע כתוב: Sports scientists studied how muscles use oxygen and designed lighter running shoes and smarter recovery plans.'},
            {q:'למה כל האצטדיון הריע כשהאצן חצה את קו הסיום?',opts:['כי הוא שבר את שיא האליפות','כי המשחק בוטל בגלל גשם','כי הוא קיבל נעליים חדשות'],ans:'כי הוא שבר את שיא האליפות',why:'בקטע כתוב: the entire stadium erupted in cheers because he broke the championship record!'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u1.x1',skill:'grammar',rule:'a2-past-sports',q:'Yesterday, the Olympic swimmer ___ a brand new world record.',opts:['broke','breaked','breaks'],ans:'broke',why:'העבר הלא-רגיל של break הוא broke.',hint:'עבר לא-רגיל של break.'},
          {t:'mcq',id:'u1.x2',skill:'grammar',rule:'a2-past-sports',q:'Our basketball team played smartly and ___ the tournament last week.',opts:['won','winned','winning'],ans:'won',why:'העבר של win הוא won.',hint:'עבר לא-רגיל של win.'},
          {t:'type',id:'u1.x3',skill:'grammar',rule:'a2-past-sports',q:'השלם את צורת העבר של train: The athletes ___ every morning before the race.',ans:['trained'],why:'train + ed = trained.',hint:'trained.'},
          {t:'scr',id:'u1.x4',skill:'grammar',rule:'a2-past-sports',q:'סדר את המשפט: האצן רץ מהר מאוד וזכה בניצחון.',sentence:'The sprinter ran very fast and won the victory.',ans:['The sprinter ran very fast and won the victory.'],why:'The sprinter + ran very fast + and won the victory.',hint:'מתחילים ב-The sprinter.'},
          {t:'gap',id:'u1.x5',skill:'grammar',rule:'a2-past-sports',q:'השלם את הפועל בעבר (compete):',sentence:'Two hundred countries ___ in the games two years ago.',ans:['competed'],why:'two years ago דורש עבר: compete → competed.',hint:'compete + d.'}
        ]
      },
      {
        id:'u2', n:2, icon:'🌍', color:'gold', cefr:'A2',
        title:'Extreme Nature & Wildlife Records',
        he:'שיאי טבע פראי ועולם החי (טבע ועובדות מעניינות A2)',
        lead:'הטבע בעולם מלא בשיאים בלתי נתפסים: יצורים שחיים בלחץ אדיר במעמקי הים וטורפים עם כוחות-על. כאן אתה לומד להשוות בין שיאני הטבע בעזרת דרגות השוואה.',
        canDo:['להשוות בין תופעות טבע וחיות: deeper than, the most extreme','לתאר שיאי טבע קיצוניים ועובדות מעניינות על העולם באנגלית','להשתמש באוצר מילים מדעי על מעמקי האוקיינוס והישרדות'],
        fact:'חסילון האקדח (Pistol Shrimp) סוגר את הצבת שלו במהירות מטורפת שיוצרת בועת חום בטמפרטורת פני השמש (4,700°C) וקול חזק ממטוס סילון!',
        rules:[
          {id:'a2-comp-hadar', title:'דרגות השוואה ושיאים: -er than לעומת the -est', short:'deeper than · the deepest · more extreme than · the most extreme',
           formula:'Adjective-er + than (השוואה בין 2)\nThe + adjective-est (השיאן של כולם)',
           body:'משתמשים בסיומת <b>-er + than</b> להשוואה בין שני דברים (deeper than). לתארים ארוכים שמים <b>more ... than</b>. כדי להכתיר את השיאן שמים <b>the + -est</b> או <b>the most</b>.',
           examples:[{en:'The Mariana Trench is deeper than Mount Everest is tall.',he:'שקע מריאנה עמוק יותר מגובהו של הר האוורסט.'},{en:'The blue whale is the heaviest creature on Earth.',he:'הלווייתן הכחול הוא היצור הכבד ביותר בכדור הארץ.'}],
           mistake:'It is the <b>most deep</b> trench. → It is the <b>deepest</b> trench.',
           hook:'תואר קצר מקבל est בסוף, לא most!'}
        ],
        words:[
          {en:'wildlife',he:'חיות בר',pron:'WYLD-lyf',ex:'The Amazon rainforest protects millions of unique wildlife species.',exHe:'יער הגשם של האמזונס מגן על מיליוני מינים ייחודיים של חיות בר.'},
          {en:'extreme',he:'קיצוני',pron:'ex-TREEM',ex:'Extreme pressure in deep ocean trenches crushes normal submarines.',exHe:'לחץ קיצוני בשקעי אוקיינוס עמוקים מוחץ צוללות רגילות.'},
          {en:'depth',he:'עומק',pron:'DEPTH',ex:'Strange glowing fish live at a depth of four thousand meters.',exHe:'דגים זוהרים ומוזרים חיים בעומק של ארבעת אלפים מטרים.'},
          {en:'pressure',he:'לחץ',pron:'PRESH-er',ex:'Deep sea creatures adapt to survive extreme water pressure.',exHe:'יצורי מעמקים מסתגלים כדי לשרוד לחץ מים קיצוני.'},
          {en:'survive',he:'לשרוד',pron:'ser-VYV',ex:'Tardigrades can survive outer space and freezing ice.',exHe:'דובוני מים מסוגלים לשרוד בחלל החיצון ובקרח קפוא.'},
          {en:'organism',he:'אורגניזם / יצור חי',pron:'OR-guh-niz-um',ex:'The honey mushroom is the largest single living organism on Earth.',exHe:'פטריית הדבש היא האורגניזם החי הבודד הגדול ביותר בכדור הארץ.'},
          {en:'phenomenon',he:'תופעת טבע מדעית',pron:'feh-NOM-eh-non',ex:'Bioluminescence is an incredible glowing natural phenomenon.',exHe:'ביולומינצנציה היא תופעת טבע מדהימה של פליטת אור.'}
        ],
        reading:{
          title:'מסע אל מעמקי שקע מריאנה',
          passage:'Eleven kilometers below the surface of the Pacific Ocean lies the Mariana Trench, the deepest point on our planet. In this pitch-black realm, water pressure is one thousand times stronger than at sea level. Scientists believed that no complex life could survive in such an extreme environment. However, robotic submersibles discovered transparent snailfish swimming effortlessly along the seabed. These fish have flexible bones and special chemical compounds in their cells, making them the deepest-living vertebrates ever discovered.',
          vocabulary:[
            {en:'surface',he:'פני השטח'},{en:'trench',he:'שקע'},{en:'realm',he:'ממלכה / תחום'},{en:'submersibles',he:'צוללות מחקר'},
            {en:'transparent',he:'שקוף'},{en:'effortlessly',he:'ללא מאמץ'},{en:'seabed',he:'קרקעית הים'},{en:'flexible',he:'גמיש'},
            {en:'compounds',he:'תרכובות'},{en:'cells',he:'תאים'},{en:'vertebrates',he:'בעלי חוליות'},{en:'discovered',he:'התגלו'}
          ],
          questions:[
            {q:'מה עוצמת לחץ המים בשקע מריאנה בהשוואה לפני הים?',opts:['פי 1,000 חזק יותר מלחץ פני הים','זהה בדיוק ללחץ פני הים','פי 2 בלבד'],ans:'פי 1,000 חזק יותר מלחץ פני הים',why:'בקטע כתוב: water pressure is one thousand times stronger than at sea level.'},
            {q:'איזה יצור שקוף התגלה שוחה בקלות בקרקעית השקע?',opts:['דג חילזון שקוף (transparent snailfish)','כריש ענק','דולפין'],ans:'דג חילזון שקוף (transparent snailfish)',why:'בקטע כתוב: robotic submersibles discovered transparent snailfish swimming effortlessly.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u2.x1',skill:'grammar',rule:'a2-comp-hadar',q:'The Mariana Trench is ___ than any other canyon on Earth.',opts:['deeper','deepest','more deep'],ans:'deeper',why:'השוואה בין שניים: deep + er + than.',hint:'deep + er.'},
          {t:'mcq',id:'u2.x2',skill:'grammar',rule:'a2-comp-hadar',q:'The blue whale is ___ creature on the planet.',opts:['the largest','larger','most large'],ans:'the largest',why:'השיאן המוחלט מקבל the + est: the largest.',hint:'the + est.'},
          {t:'type',id:'u2.x3',skill:'grammar',rule:'a2-comp-hadar',q:'השלם את תואר ההשוואה עבור heavy: An elephant is ___ than a rhino.',ans:['heavier'],why:'heavy מסתיים ב-y, ולכן הופך ל-heavier.',hint:'heavier.'},
          {t:'scr',id:'u2.x4',skill:'grammar',rule:'a2-comp-hadar',q:'סדר את המשפט: זהו האורגניזם הקיצוני ביותר בטבע.',sentence:'This is the most extreme organism in nature.',ans:['This is the most extreme organism in nature.'],why:'This is + the most extreme organism + in nature.',hint:'מתחילים ב-This is.'},
          {t:'gap',id:'u2.x5',skill:'grammar',rule:'a2-comp-hadar',q:'השלם את המילה החסרה אחרי תואר השוואה:',sentence:'This deep fish is smaller ___ a human hand.',ans:['than'],why:'אחרי smaller שמים than (מ-).',hint:'than (4 אותיות).'}
        ]
      },
      {
        id:'u3', n:3, icon:'🔬', color:'pink', cefr:'A2',
        title:'Science, Space & Earth Mysteries',
        he:'תעלומות מדע, חלל וכדור הארץ (מדע והעולם A2)',
        lead:'גשושיות בחלל, אנרגיה נקייה ותופעות גיאולוגיות מדהימות ברחבי כדור הארץ. ביחידה זו אתה לומד לדבר על תוכניות מדעיות לעתיד עם be going to ועל סיבה ותוצאה עם First Conditional.',
        canDo:['לדבר על משימות חלל וניסויים מדעיים עתידיים עם be going to','להשתמש במשפטי תנאי ראשון (If scientists discover... we will learn...)','להסביר תופעות מדעיות על כדור הארץ והיקום'],
        fact:'על כוכב הלכת צדק ושבתאי יורד גשם אמיתי של יהלומים! לחץ האטמוספירה העצום הופך שם גז פחמן ליהלומים נופלים.',
        rules:[
          {id:'a2-science-future', title:'עתיד ותנאים במדע: be going to & First Conditional', short:'is/are going to + פועל · If + Present, will + פועל',
           formula:'Scientists are going to launch a new telescope next month.\nIf we protect the oceans, marine ecosystems will recover.',
           body:'משתמשים ב-<b>be going to</b> עבור תוכניות מדעיות ומשימות שכבר מתוכננות. במשפטי תנאי (First Conditional) מתארים מה יקרה כתוצאה מניסוי או פעולה: If + Present Simple, ו-will בתוצאה.',
           examples:[{en:'NASA is going to send a robotic probe to Europa.',he:'נאס"א הולכת לשלוח גשושית רובוטית לירח אירופה.'},{en:'If clean solar energy expands, global air will become much cleaner.',he:'אם אנרגיה סולארית נקייה תתרחב, האוויר בעולם יהפוך לנקי בהרבה.'}],
           mistake:'If scientists <b>will find</b> ice on Mars, astronauts will use it. → If scientists <b>find</b> ice on Mars…',
           hook:'אחרי If משתמשים ב-Present Simple, לא ב-will!'}
        ],
        words:[
          {en:'gravity',he:'כוח כבידה',pron:'GRAV-ih-tee',ex:'Gravity keeps all the planets orbiting around the Sun.',exHe:'כוח הכבידה שומר את כל כוכבי הלכת במסלול סביב השמש.'},
          {en:'atmosphere',he:'אטמוספירה',pron:'AT-mus-feer',ex:'Earth’s atmosphere protects living creatures from space radiation.',exHe:'האטמוספירה של כדור הארץ מגנה על יצורים חיים מקרינת חלל.'},
          {en:'experiment',he:'ניסוי מדעי',pron:'ex-PEER-ih-ment',ex:'The team is going to run a physics experiment in zero gravity.',exHe:'הצוות הולך להריץ ניסוי פיזיקה באפס כבידה.'},
          {en:'volcano',he:'הר געש',pron:'vol-KAY-noh',ex:'Over seventy percent of Earth’s active volcanoes lie underwater.',exHe:'מעל שבעים אחוזים מהרי הגעש הפעילים בכדור הארץ נמצאים מתחת למים.'},
          {en:'discover',he:'לגלות',pron:'dih-SKUV-er',ex:'Space telescopes help astronomers discover new planets every year.',exHe:'טלסקופי חלל עוזרים לאסטרונומים לגלות כוכבי לכת חדשים בכל שנה.'},
          {en:'solution',he:'פתרון מדעי',pron:'suh-LOO-shun',ex:'Turning ocean waves into electricity offers a clean energy solution.',exHe:'הפיכת גלי אוקיינוס לחשמל מציעה פתרון אנרגיה נקי.'},
          {en:'energy',he:'אנרגיה',pron:'EN-er-jee',ex:'One bolt of lightning carries enough energy to toast a hundred thousand slices of bread.',exHe:'ברק אחד נושא מספיק אנרגיה כדי לקלות מאה אלף פרוסות לחם.'}
        ],
        reading:{
          title:'משימת העתיד אל הירח הקפוא של צדק',
          passage:'Within the next decade, space agencies are going to explore Europa, an icy moon orbiting planet Jupiter. Underneath its thick frozen crust, scientists believe there is a massive salty ocean with twice as much water as all of Earth’s oceans combined. Engineers are going to send a specialized spacecraft equipped with radar sensors to scan through the ice. "If we detect warm volcanic vents on Europa’s ocean floor, we will find the best place outside Earth to search for life," explains a lead planetary scientist. Every new mission teaches us astonishing facts about our universe.',
          vocabulary:[
            {en:'decade',he:'עשור'},{en:'agencies',he:'סוכנויות'},{en:'orbiting',he:'מקיף'},{en:'crust',he:'קרום'},
            {en:'massive',he:'עצום'},{en:'combined',he:'יחד / משולב'},{en:'equipped',he:'מצויד'},{en:'sensors',he:'חיישנים'},
            {en:'detect',he:'לזהות'},{en:'vents',he:'ארובות תת-ימיות'},{en:'planetary',he:'פלנטרי'},{en:'astonishing',he:'מדהים / מפתיע'}
          ],
          questions:[
            {q:'מה לדעת המדענים מסתתר מתחת לקרום הקרח של הירח אירופה?',opts:['אוקיינוס מלוח עצום עם פי שניים יותר מים מכל אוקיינוסי כדור הארץ','מדבר חם ויבש','יער טרופי ענק'],ans:'אוקיינוס מלוח עצום עם פי שניים יותר מים מכל אוקיינוסי כדור הארץ',why:'בקטע כתוב: there is a massive salty ocean with twice as much water as all of Earth’s oceans combined.'},
            {q:'מה יקרה אם החללית תזהה ארובות געשיות חמות בקרקעית האוקיינוס של אירופה?',opts:['המדענים ימצאו את המקום הטוב ביותר מחוץ לכדור הארץ לחפש בו חיים','הירח יפסיק להקיף את צדק','הקרח יימס תוך יום אחד'],ans:'המדענים ימצאו את המקום הטוב ביותר מחוץ לכדור הארץ לחפש בו חיים',why:'בקטע כתוב: If we detect warm volcanic vents... we will find the best place outside Earth to search for life.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u3.x1',skill:'grammar',rule:'a2-science-future',q:'Space engineers ___ to launch the new exploration probe next year.',opts:['are going','is going','going'],ans:'are going',why:'נושא ברבים (engineers = they) מקבל are going to.',hint:'רבים → are going.'},
          {t:'mcq',id:'u3.x2',skill:'grammar',rule:'a2-science-future',q:'If scientists detect water on Mars, future astronauts ___ build a base there.',opts:['will','would to','building'],ans:'will',why:'תוצאה ב-First Conditional מקבלת will + פועל בסיסי.',hint:'will + פועל.'},
          {t:'type',id:'u3.x3',skill:'grammar',rule:'a2-science-future',q:'השלם את המילה החסרה: Our team is ___ to test a solar battery tomorrow.',ans:['going'],why:'התבנית היא is going to.',hint:'going.'},
          {t:'scr',id:'u3.x4',skill:'grammar',rule:'a2-science-future',q:'סדר את המשפט: טלסקופים חדשים יגלו כוכבי לכת מדהימים בעתיד.',sentence:'New telescopes will discover amazing planets in the future.',ans:['New telescopes will discover amazing planets in the future.'],why:'New telescopes + will discover amazing planets + in the future.',hint:'מתחילים ב-New telescopes.'},
          {t:'gap',id:'u3.x5',skill:'grammar',rule:'a2-science-future',q:'השלם את הפועל ב-Present Simple אחרי If:',sentence:'If countries ___ clean energy, the planet will stay healthier.',ans:['use'],why:'אחרי If משתמשים ב-Present Simple: countries use.',hint:'פועל בצורת המקור use.'}
        ]
      },
      {
        id:'u4', n:4, icon:'🧠', color:'cyan', cefr:'A2',
        title:'Amazing World & Human Brain Facts',
        he:'עובדות מדהימות על העולם והמוח האנושי (עובדות ומדע A2–B1)',
        lead:'למה אנחנו חולמים? איך המוח והגוף מגיבים בזמן ספורט תוך אלפיות שנייה? ואיך עובדות אשליות אופטיות? כאן אתה לומד להסביר השערות ומסקנות עם מודאלים (can, might, must) ומילות קישור (because, so).',
        canDo:['להסביר עובדות מרתקות על המוח, גוף האדם והעולם','להשתמש במודאלים להסקת מסקנות: must be, might happen','לחבר סיבה ותוצאה בצורה טבעית עם because ו-so'],
        fact:'למוח האנושי יש קיבולת אחסון שוות ערך לכ-2.5 מיליון ג\'יגה-בייט, והאותות העצביים בו נעים במהירות של מעל 400 קמ"ש – מהר יותר ממכונית פורמולה 1!',
        rules:[
          {id:'a2-modals-brain', title:'מודאלים להסקה ומילות קישור: must be · might · because · so', short:'must (בטוח) · might (אולי) · because (כי) · so (לכן)',
           formula:'Optical illusions trick our eyes because the brain predicts patterns.\nThat reaction speed must be super fast.\nWe sleep deeply, so the brain organizes our memories.',
           body:'משתמשים ב-<b>must be</b> כשיש מסקנה הגיונית כמעט ודאית, וב-<b>might</b> כשיש השערה לא ודאית. <b>because</b> מסביר את הסיבה ("בגלל ש"), ו-<b>so</b> מסביר את התוצאה ("לכן").',
           examples:[{en:'Your brain must be processing thousands of signals right now.',he:'המוח שלך ודאי מעבד אלפי אותות ברגע זה.'},{en:'Regular exercise might improve memory and reaction speed.',he:'פעילות גופנית קבועה עשויה לשפר את הזיכרון ואת מהירות התגובה.'}],
           mistake:'Because he was tired <b>so</b> he slept. → Because he was tired, he slept.',
           hook:'בוחרים רק אחד: או because או so, לעולם לא שניהם יחד!'}
        ],
        words:[
          {en:'memory',he:'זיכרון',pron:'MEM-uh-ree',ex:'The human brain strengthens memory while you sleep.',exHe:'המוח האנושי מחזק את הזיכרון בזמן שאתה ישן.'},
          {en:'illusion',he:'אשליה (אופטית)',pron:'ih-LOO-zhun',ex:'An optical illusion proves that our eyes can be easily tricked.',exHe:'אשליה אופטית מוכיחה שקל להערים על העיניים שלנו.'},
          {en:'mystery',he:'תעלומה / מסתורין',pron:'MIS-tuh-ree',ex:'How birds navigate across entire oceans is a fascinating mystery.',exHe:'איך ציפורים מנווטות על פני אוקיינוסים שלמים היא תעלומה מרתקת.'},
          {en:'curious',he:'סקרן',pron:'KYOOR-ee-us',ex:'Curious minds ask bold questions and uncover breakthrough facts.',exHe:'מוחות סקרנים שואלים שאלות אמיצות וחושפים עובדות פורצות דרך.'},
          {en:'evidence',he:'ראיות / הוכחות',pron:'EV-ih-dents',ex:'Fossils and brain scans give scientists clear evidence.',exHe:'מאובנים וסריקות מוח נותנים למדענים ראיות ברורות.'},
          {en:'explain',he:'להסביר',pron:'ex-PLAYN',ex:'Physicists can explain why the sky turns red at sunset.',exHe:'פיזיקאים יכולים להסביר מדוע השמיים הופכים אדומים בשקיעה.'},
          {en:'brain',he:'מוח',pron:'BRAYN',ex:'The brain uses twenty percent of all oxygen in the human body.',exHe:'המוח משתמש בעשרים אחוזים מכלל החמצן בגוף האדם.'}
        ],
        reading:{
          title:'איך המוח עובד בזמן ספורט ובזמן שינה',
          passage:'The human brain is the most powerful supercomputer on Earth, weighing less than one and a half kilograms. During fast sports like table tennis or basketball, your brain calculates the ball’s speed, spin, and angle in milliseconds so your body can react instantly. Even more surprising: your brain never truly switches off at night. While you sleep, it replays skills you practiced during the day, strengthens neural pathways, and clears out mental clutter. Scientists have clear evidence that athletes who get enough sleep react faster and remember complex strategies much better.',
          vocabulary:[
            {en:'supercomputer',he:'מחשב-על'},{en:'weighing',he:'שוקל'},{en:'calculates',he:'מחשב'},{en:'angle',he:'זווית'},
            {en:'milliseconds',he:'אלפיות שנייה'},{en:'instantly',he:'באופן מיידי'},{en:'replays',he:'משחזר'},{en:'pathways',he:'נתיבים עצביים'},
            {en:'clutter',he:'עומס / בלגן'},{en:'evidence',he:'ראיות'},{en:'react',he:'להגיב'},{en:'strategies',he:'אסטרטגיות'}
          ],
          questions:[
            {q:'מה המוח מחשב תוך אלפיות שנייה בזמן משחקים מהירים כמו פינג פונג או כדורסל?',opts:['את המהירות, הסיבוב והזווית של הכדור','את מספר האוהדים ביציע','את מזג האוויר בעיר אחרת'],ans:'את המהירות, הסיבוב והזווית של הכדור',why:'בקטע כתוב: your brain calculates the ball’s speed, spin, and angle in milliseconds.'},
            {q:'איך שינה טובה עוזרת לספורטאים לפי המחקרים?',opts:['המוח משחזר מיומנויות, מחזק קשרים עצביים ומשפר מהירות תגובה וזיכרון','היא גורמת למוח להיכבות לגמרי','היא מחליפה את הצורך בשתיית מים'],ans:'המוח משחזר מיומנויות, מחזק קשרים עצביים ומשפר מהירות תגובה וזיכרון',why:'בקטע כתוב: it replays skills you practiced... athletes who get enough sleep react faster and remember complex strategies much better.'}
          ]
        },
        grammar:[
          {t:'mcq',id:'u4.x1',skill:'grammar',rule:'a2-modals-brain',q:'Our eyes see light, ___ the brain creates the actual image.',opts:['but','because to','although so'],ans:'but',why:'ניגוד רעיוני בין העין למוח מסומן ב-but.',hint:'ניגוד: but.'},
          {t:'mcq',id:'u4.x2',skill:'grammar',rule:'a2-modals-brain',q:'Athletes need deep sleep ___ the brain can strengthen new skills.',opts:['so that','because so','although'],ans:'so that',why:'מטרת השינה: so that (כדי ש...).',hint:'כדי ש: so that.'},
          {t:'type',id:'u4.x3',skill:'grammar',rule:'a2-modals-brain',q:'השלם את המודאל שמביע הסקה ודאית הגיונית: That optical trick ___ be an illusion.',ans:['must'],why:'must be = חייב להיות (הסקה הגיונית).',hint:'must.'},
          {t:'scr',id:'u4.x4',skill:'grammar',rule:'a2-modals-brain',q:'סדר את המשפט: המוח משתמש בעשרים אחוזים מהחמצן בגוף.',sentence:'The brain uses twenty percent of body oxygen.',ans:['The brain uses twenty percent of body oxygen.'],why:'The brain uses + twenty percent + of body oxygen.',hint:'מתחילים ב-The brain.'},
          {t:'gap',id:'u4.x5',skill:'grammar',rule:'a2-modals-brain',q:'השלם את המודאל שמביע אפשרות ("עשוי / עלול"):',sentence:'Curious students ___ discover amazing new facts.',ans:['might'],why:'might = עשוי / ייתכן ש...',hint:'might (5 אותיות).'}
        ]
      }
    ];
  }
  return JSON.parse(JSON.stringify(DEFAULT_UNITS));
}
let UNITS = JSON.parse(JSON.stringify(DEFAULT_UNITS));
let CURRENT_COURSE_ID='default';
let ACTIVE_CURRICULUM=null;
/* ============================================================
   Conversation scenarios
   ============================================================ */
const DEFAULT_SCENARIOS = [
{
  id:'newfriend', icon:'🤝', title:'חברה חדשה בכיתה', en:'A new friend',
  who:'Lily', role:'חברה חדשה בכיתה', level:'A1', focus:'Be questions', unit:'u1',
  desc:'ליילי חדשה בכיתה. שאלי אותה שאלות והכירו אחת את השנייה.',
  opening:"Hi Gefen! I am Lily. I am new in your class. Are you a dancer?",
  openingHe:'היי גפן! אני לילי. אני חדשה בכיתה שלך. את רקדנית?',
  startWords:[{en:'new',he:'חדשה'},{en:'friend',he:'חברה'}],
  steps:[
    {bot:"Cool! I like music too. What is your favourite song?",he:'מגניב! גם אני אוהבת מוזיקה. מה השיר האהוב עליך?',suggestions:['My favourite song is a pop song.','I love music from the radio.','I like many songs.']},
    {bot:"Nice! Is Dana your best friend?",he:'יפה! האם דנה החברה הכי טובה שלך?',suggestions:['Yes, she is my best friend.',"No, she isn't. Mia is my best friend.",'Yes, she is. She is funny.']},
    {bot:"Where is the dance studio?",he:'איפה סטודיו הריקוד?',suggestions:['The studio is near my school.','It is next to the park.','It is in my town.']}
  ],
  more:['Are you happy today?','Who is your teacher?','Is your school big?'],
  words:[{en:'new',he:'חדשה'},{en:'favourite',he:'אהוב'},{en:'funny',he:'מצחיקה'}]
},
{
  id:'studio', icon:'💃', title:'בסטודיו לריקוד', en:'At the dance studio',
  who:'Ms. Noa', role:'מורה לריקוד', level:'A1', focus:'can + like', unit:'u3',
  desc:'המורה נועה שואלת מה את יודעת לרקוד ומה את אוהבת.',
  opening:"Welcome to the dance studio, Gefen! I am Ms. Noa. Can you spin?",
  openingHe:'ברוכה הבאה לסטודיו, גפן! אני המורה נועה. את יודעת להסתובב?',
  startWords:[{en:'spin',he:'להסתובב'},{en:'stage',he:'במה'}],
  steps:[
    {bot:"Great! What do you love doing in class?",he:'נהדר! מה את אוהבת לעשות בשיעור?',suggestions:['I love dancing with my friends.','I like jumping and spinning.','I love learning new steps.']},
    {bot:"Can you jump high?",he:'את יודעת לקפוץ גבוה?',suggestions:['Yes, I can jump high.',"No, I can't. But I can try!",'Yes, I can. I love jumping.']},
    {bot:"What music do you like?",he:'איזו מוזיקה את אוהבת?',suggestions:['I like pop music.','I love songs with a fast beat.','I like music from movies.']}
  ],
  more:['Can you clap to the music?','Do you like the stage?','Can you smile and dance?'],
  words:[{en:'step',he:'צעד'},{en:'jump',he:'לקפוץ'},{en:'clap',he:'למחוא כפיים'}]
},
{
  id:'party', icon:'🎂', title:'מסיבת יום הולדת', en:'Birthday party',
  who:'Maya', role:'החברה הכי טובה', level:'A1', focus:'have / has', unit:'u2',
  desc:'מאיה מזמינה אותך למסיבה. מה יש לך ללבוש ולהביא?',
  opening:"Hi Gefen! My birthday party is on Friday! Do you have a dress for the party?",
  openingHe:'היי גפן! מסיבת יום ההולדת שלי ביום שישי! יש לך שמלה למסיבה?',
  startWords:[{en:'party',he:'מסיבה'},{en:'dress',he:'שמלה'}],
  steps:[
    {bot:"Cool! What colour is your dress?",he:'מגניב! באיזה צבע השמלה שלך?',suggestions:['My dress is pink.','I have a blue dress.','My dress is red and white.']},
    {bot:"Dana has a camera. Do you have a camera too?",he:'לדנה יש מצלמה. גם לך יש?',suggestions:["No, I don't have a camera.",'Yes, I have a camera.','I have a phone.']},
    {bot:"We have a secret song for the party! Do you like it?",he:'יש לנו שיר סודי למסיבה! את אוהבת אותו?',suggestions:['Yes, I love it!','I like it. It is fun.','I love dancing to it.']}
  ],
  more:['Do you have a sister?','Who is at the party?','Do you have a gift?'],
  words:[{en:'secret',he:'סוד'},{en:'camera',he:'מצלמה'},{en:'gift',he:'מתנה'}]
},
{
  id:'week', icon:'🗓️', title:'השבוע שלי', en:'My week',
  who:'Dana', role:'חברה מהחוג', level:'A1', focus:'Present Simple', unit:'u4',
  desc:'דנה שואלת על השגרה שלך: מתי רוקדים ומה עושים בסוף השבוע.',
  opening:"Hi Gefen! I practice dance every day. What do you do after school?",
  openingHe:'היי גפן! אני מתאמנת בריקוד כל יום. מה את עושה אחרי בית ספר?',
  startWords:[{en:'practice',he:'להתאמן'},{en:'weekend',he:'סוף שבוע'}],
  steps:[
    {bot:"Nice! Do you meet your friends after school?",he:'יפה! את נפגשת עם חברות אחרי בית ספר?',suggestions:['Yes, I meet my friends.','I meet Mia at the park.','Sometimes I meet my friends.']},
    {bot:"What do you do on the weekend?",he:'מה את עושה בסוף השבוע?',suggestions:['I dance and watch videos.','I play with my friends.','I listen to music.']},
    {bot:"My sister dances too. She has a class on Monday. Do you have a class?",he:'גם אחותי רוקדת. יש לה חוג ביום שני. יש לך חוג?',suggestions:['Yes, I have a dance class.',"No, I don't have a class.",'I have a class on Tuesday.']}
  ],
  more:['Do you always smile on stage?','Who dances with you?','What do you wear to class?'],
  words:[{en:'sometimes',he:'לפעמים'},{en:'always',he:'תמיד'},{en:'class',he:'חוג'}]
},
{
  id:'free', icon:'💬', title:'שיחה חופשית', en:'Free talk',
  who:'Maya', role:'חברה לתרגול אנגלית', level:'A1–A2', focus:'Free conversation', unit:'',
  desc:'בלי תסריט. דברי על ריקוד, חברות או סתם על היום שלך.',
  opening:"Hi Gefen! I am Maya, your English friend. We can talk about dance, friends, music – anything you like. What do you want to talk about?",
  openingHe:'היי גפן! אני מאיה, החברה שלך לאנגלית. אפשר לדבר על ריקוד, חברות, מוזיקה – מה שבא לך. על מה תרצי לדבר?',
  startWords:[{en:'choose',he:'לבחור'},{en:'topic',he:'נושא'}],
  steps:[
    {bot:"Nice choice! Tell me one thing you love about it.",he:'בחירה טובה! ספרי לי דבר אחד שאת אוהבת בזה.',suggestions:['I love dancing with my friends.','I love the music.','I love it because it is fun.']},
    {bot:"What is your best friend like?",he:'איך החברה הכי טובה שלך?',suggestions:['She is kind and funny.','She is my best friend. We dance together.','She is nice.']},
    {bot:"Ask me a question now – I want to hear your English!",he:'עכשיו שאלי אותי שאלה – אני רוצה לשמוע את האנגלית שלך!',suggestions:['What is your favourite song?','Can you dance?','Do you have a best friend?']}
  ],
  more:['What do you do on the weekend?','Do you like music?','Who is your best friend?'],
  words:[{en:'topic',he:'נושא'},{en:'favourite',he:'אהוב'},{en:'best',he:'הכי טוב'}]
}
];
let SCENARIOS = JSON.parse(JSON.stringify(DEFAULT_SCENARIOS));
function defaultScenariosForProfile(){
  const lang=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const level=CURRENT_LEARNER_PROFILE.level||'A1';
  const ui=CURRENT_LEARNER_PROFILE.uiLanguage||'he';
  if(lang==='Hebrew' && window.LAMDA_LANG_MODULES?.HEBREW_ES_SCENARIOS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.HEBREW_ES_SCENARIOS));
  }
  if(lang==='Palestinian Arabic' && window.LAMDA_LANG_MODULES?.PALESTINIAN_ARABIC_SCENARIOS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.PALESTINIAN_ARABIC_SCENARIOS));
  }
  if(lang==='Spanish' && window.LAMDA_LANG_MODULES?.SPANISH_HE_SCENARIOS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.SPANISH_HE_SCENARIOS));
  }
  if(lang==='Russian' && window.LAMDA_LANG_MODULES?.RUSSIAN_HE_SCENARIOS){
    return JSON.parse(JSON.stringify(window.LAMDA_LANG_MODULES.RUSSIAN_HE_SCENARIOS));
  }
  if(lang==='French'){
    return [
      {
        id:'fr-cafe', icon:'🥐', title:'בבית קפה בפריז', en:'Au café à Paris',
        who:'Claire', role:'מלצרית וחברה בפריז', level, focus:'Futur proche & commandes', unit:'u1',
        desc:'קלייר פוגשת אותך בבית קפה בשכונה. דברו על השגרה ועל התוכניות לסוף השבוע.',
        opening:'Bonjour Aviv ! Bienvenue au café du quartier. Qu\'est-ce que tu vas faire ce week-end ?',
        openingHe:'שלום אביב! ברוך הבא לבית הקפה השכונתי. מה אתה הולך לעשות בסוף השבוע הזה?',
        startWords:[{en:'quartier',he:'שכונה'},{en:'projet',he:'תוכנית'}],
        steps:[
          {bot:'Super idée ! Et qu\'est-ce que tu voudrais boire ou manger aujourd\'hui ?',he:'רעיון מעולה! ומה היית רוצה לשתות או לאכול היום?',suggestions:['Je voudrais un café et un croissant, s\'il vous plaît.','Je prends un thé avec un morceau de fromage.','Je voudrais le plat du jour, s\'il vous plaît.']},
          {bot:'Très bien ! Qu\'est-ce que tu as fait la semaine dernière ?',he:'מצוין! מה עשית בשבוע שעבר?',suggestions:['La semaine dernière, j\'ai visité un musée.','Hier, j\'ai travaillé et j\'ai dîné avec des amis.','J\'ai découvert un bon restaurant.']},
          {bot:'Comment est-ce que tu préfères voyager en ville ?',he:'איך אתה מעדיף להתנייד בעיר?',suggestions:['Le métro est plus rapide que le bus.','Je préfère marcher dans le quartier.','Le train est très pratique.']}
        ],
        more:['Quel est ton plat français préféré ?','Est-ce que tu vas voyager bientôt ?','Où est-ce que tu habites ?'],
        words:[{en:'voudrais',he:'הייתי רוצה'},{en:'ensemble',he:'ביחד'},{en:'rapide',he:'מהיר'}]
      },
      {
        id:'fr-voyage', icon:'🚄', title:'בתחנת הרכבת ובטיול', en:'À la gare et en voyage',
        who:'Marc', role:'חבר לעבודה בליון', level, focus:'Passé composé & comparaisons', unit:'u4',
        desc:'מארק מתכנן איתך נסיעה ברכבת המהירה ומשווה בין אפשרויות.',
        opening:'Salut Aviv ! Le train TGV part bientôt. Est-ce que tu as déjà réservé ton billet ?',
        openingHe:'היי אביב! רכבת ה-TGV יוצאת בקרוב. האם כבר הזמנת את הכרטיס שלך?',
        startWords:[{en:'gare',he:'תחנת רכבת'},{en:'billet',he:'כרטיס'}],
        steps:[
          {bot:'Parfait ! Pourquoi est-ce que tu préfères le train à l\'avion ?',he:'מושלם! למה אתה מעדיף את הרכבת על פני המטוס?',suggestions:['Le train est plus pratique et moins cher.','La gare est au centre de la ville.','Le voyage en train est plus agréable.']},
          {bot:'Qu\'est-ce que nous allons visiter en premier ?',he:'במה אנחנו הולכים לבקר קודם?',suggestions:['Nous allons visiter le vieux quartier.','D\'abord, nous allons déjeuner au bistrot.','Nous allons voir une exposition.']},
          {bot:'Quel est ton meilleur souvenir de voyage ?',he:'מהו זיכרון הטיול הכי טוב שלך?',suggestions:['J\'ai adoré mon voyage l\'année dernière.','J\'ai goûté des plats délicieux.','C\'était un week-end magnifique.']}
        ],
        more:['À quelle heure est le prochain train ?','Est-ce que tu aimes la cuisine française ?','Qu\'est-ce que tu vas faire demain ?'],
        words:[{en:'horaire',he:'לוח זמנים'},{en:'cher',he:'יקר'},{en:'souvenir',he:'זיכרון'}]
      }
    ];
  }
  if(ui==='es'){
    return [
      {
        id:'es-culinary-biz', icon:'🍳', title:'Proyecto gastronómico y de negocios', en:'Culinary & Business Pitch',
        who:'Elena', role:'Socia creativa y consultora', level, focus:'Present Perfect & First Conditional', unit:'u1',
        desc:'Conversa con Elena sobre gastronomía, propuestas de negocio y tendencias creativas en inglés B1.',
        opening:'Hi Yuli! I have just reviewed our new culinary and design concept. Have you ever worked on a project that combines food and business?',
        openingHe:'¡Hola, Yuli! Acabo de revisar nuestro nuevo concepto gastronómico y de diseño. ¿Alguna vez has trabajado en un proyecto que combine cocina y negocios?',
        startWords:[{en:'proposal',he:'propuesta'},{en:'cuisine',he:'gastronomía'}],
        steps:[
          {bot:'That sounds fascinating! If we launch the studio next month, what kind of experience will we offer our clients?',he:'¡Suena fascinante! Si lanzamos el estudio el próximo mes, ¿qué tipo de experiencia ofreceremos a nuestros clientes?',suggestions:['If we launch next month, we will offer homemade tasting menus.','We will organize creative workshops if the budget allows it.','Clients will love it if we combine modern architecture and local cuisine.']},
          {bot:'Great point! How should we design the interior layout of the space?',he:'¡Buen punto! ¿Cómo deberíamos diseñar la distribución interior del espacio?',suggestions:['The main room should be spacious and bright.','It could be designed around a central courtyard.','We should use sustainable materials like wood and glass.']},
          {bot:'And what about the brand style and wardrobe for our team?',he:'¿Y qué hay del estilo de la marca y el vestuario de nuestro equipo?',suggestions:['They should wear timeless, tailored aprons and jackets.','Natural linen fabric must be the best option for comfort.','A minimalist pattern might fit our brand identity.']}
        ],
        more:['What dish have you cooked recently that you are proud of?','What architectural style inspires you the most?','How do you choose between fast trends and timeless fashion?'],
        words:[{en:'sustainable',he:'sostenible'},{en:'spacious',he:'espacioso'},{en:'timeless',he:'atemporal'}]
      },
      {
        id:'es-arch-fashion', icon:'🏛️', title:'Estudio de arquitectura y moda', en:'Architecture & Fashion Studio',
        who:'Lucas', role:'Arquitecto y diseñador en Milán', level, focus:'Passive Voice & Modals', unit:'u3',
        desc:'Habla con Lucas sobre restauración de espacios urbanos, exposiciones de diseño y moda ética.',
        opening:'Welcome to the studio, Yuli! This building was restored two years ago. What do you notice first when you enter a well-designed space?',
        openingHe:'¡Bienvenida al estudio, Yuli! Este edificio fue restaurado hace dos años. ¿En qué te fijas primero cuando entras en un espacio bien diseñado?',
        startWords:[{en:'restore',he:'restaurar'},{en:'craftsmanship',he:'artesanía'}],
        steps:[
          {bot:'I completely agree. Natural light changes everything. Have you visited any memorable buildings or exhibitions recently?',he:'Estoy totalmente de acuerdo. La luz natural lo cambia todo. ¿Has visitado algún edificio o exposición memorable recientemente?',suggestions:['Last year I visited a historic building that was converted into a gallery.','I have seen several modern spaces with open-plan layouts.','I love buildings where traditional structure meets modern glass.']},
          {bot:'We are hosting a sustainable fashion pop-up here next week. Why do you think ethical craftsmanship is becoming so important?',he:'La semana que viene organizaremos aquí un evento de moda sostenible. ¿Por qué crees que la artesanía ética se está volviendo tan importante?',suggestions:['People prefer garments that last for years instead of fast trends.','High-quality fabrics feel better and are more sustainable.','Brands should invest in timeless design rather than mass production.']},
          {bot:'If you could design your own creative space or collection, what would it look like?',he:'Si pudieras diseñar tu propio espacio creativo o colección, ¿cómo sería?',suggestions:['It would combine warm architecture, fashion, and a small café.','I would focus on clean lines, natural fabrics, and a welcoming kitchen.','If I had the budget, I would restore an old courtyard house.']}
        ],
        more:['Which material do you prefer in interior design?','What makes a piece of clothing truly timeless?','What business deadline are you working toward right now?'],
        words:[{en:'layout',he:'distribución'},{en:'tailored',he:'a medida'},{en:'budget',he:'presupuesto'}]
      }
    ];
  }
  const isBarry = S.name==='בארי' || CURRENT_LEARNER_PROFILE.id==='BARRY' || CURRENT_LEARNER_PROFILE.interests.includes('כדורגל');
  if(isBarry){
    return [
      {
        id:'barry-football', icon:'⚽', title:'המשחק על האליפות', en:'The Championship Match',
        who:'Coach Leo', role:'מאמן כדורגל', level, focus:'Past Simple & Match tactics', unit:'u1',
        desc:'המאמן ליאו מנתח איתך את הניצחון הגדול במשחק הגמר והשער המכריע.',
        opening:'What an incredible match today, Beeri! You scored the winning goal in the final minute. How did you feel when the ball hit the net?',
        openingHe:'איזה משחק מדהים היום, בארי! הבקעת את שער הניצחון בדקה האחרונה. איך הרגשת כשהכדור פגע ברשת?',
        startWords:[{en:'stadium',he:'אצטדיון'},{en:'score',he:'להבקיע'}],
        steps:[
          {bot:'You ran so fast past their defense! Who passed you the ball before you scored?',he:'רצת כל כך מהר מעבר להגנה שלהם! מי מסר לך את הכדור לפני שהבקעת?',suggestions:['My teammate passed me the ball from the midfield.','Our captain kicked a great cross into the penalty box.','I intercepted the ball and ran straight to the goal.']},
          {bot:'That teamwork was pure magic! What is our main strategy for the next big match?',he:'עבודת הצוות הזו הייתה קסם טהור! מהי האסטרטגיה המרכזית שלנו למשחק הגדול הבא?',suggestions:['We need to practice our defense and quick counter-attacks.','We should keep possession of the ball and pass faster.','We will win if everyone supports each other on the pitch.']},
          {bot:'You have the heart of a true champion. Which world-famous football stadium would you love to play in?',he:'יש לך לב של אלוף אמיתי. באיזה אצטדיון כדורגל מפורסם בעולם היית רוצה לשחק?',suggestions:['I would love to play at Camp Nou or Wembley Stadium.','Santiago Bernabéu is my dream stadium because of its history.','Playing in front of eighty thousand roaring fans would be unforgettable.']}
        ],
        more:['Who is your favourite football player of all time?','Did you train hard yesterday before the game?','How do you celebrate with your teammates after a trophy win?'],
        words:[{en:'champion',he:'אלוף'},{en:'teammate',he:'חבר לקבוצה'},{en:'trophy',he:'גביע'}]
      },
      {
        id:'barry-safari', icon:'🦁', title:'מסע ספארי בעקבות טורפים', en:'Wild Safari Expedition',
        who:'Ranger Alex', role:'חוקר חיות בר וספארי', level, focus:'Comparatives & Animal Superpowers', unit:'u2',
        desc:'הריינג\'ר אלכס לוקח אותך לגילוי כוחות-העל המדהימים של טורפי הסוואנה.',
        opening:'Welcome to the savannah research base, Beeri! Look through your binoculars—a cheetah is resting under that acacia tree. Did you know it is the fastest land animal on Earth?',
        openingHe:'ברוך הבא לתחנת המחקר בסוואנה, בארי! הסתכל במשקפת—ברדלס נח מתחת לעץ השיטה. ידעת שהוא חיית היבשה המהירה ביותר בכדור הארץ?',
        startWords:[{en:'predator',he:'טורף'},{en:'cheetah',he:'ברדלס'}],
        steps:[
          {bot:'It can reach one hundred kilometers per hour in three seconds! Why do you think camouflage is so important for wild predators?',he:'הוא יכול להגיע ל-100 קמ"ש תוך 3 שניות! למה לדעתך הסוואה כל כך חשובה לטורפים בטבע?',suggestions:['Camouflage helps predators hide in the grass before they hunt.','It allows animals to stay invisible to their prey until the last second.','Without natural camouflage, it is much harder to survive in the wild.']},
          {bot:'Exactly right. Look above us! A peregrine falcon is diving. Which animal superpower do you find the most fascinating?',he:'מדויק לגמרי. הסתכל מעלינו! בז נודד צולל. איזה כוח-על של בעל חיים הכי מרתק אותך?',suggestions:['I love the extreme speed of the cheetah and the diving falcon.','An eagle has sight that is much sharper than human vision.','Electric eels and deep-sea creatures with natural light are incredible.']},
          {bot:'Nature is full of miracles. If we build a wildlife sanctuary, which endangered species should we protect first?',he:'הטבע מלא בניסים. אם נבנה שמורת טבע, על איזה מין בסכנת הכחדה נגן קודם?',suggestions:['We should protect big cats like lions, tigers, and cheetahs.','Rhinos and sea turtles need safe habitats away from danger.','Every single species is connected, so we must protect their entire ecosystem.']}
        ],
        more:['Have you ever seen an owl hunt at night?','Which animal is stronger: a grizzly bear or a gorilla?','How do chameleon colors change when their temperature shifts?'],
        words:[{en:'camouflage',he:'הסוואה'},{en:'wildlife',he:'חיות בר'},{en:'habitat',he:'סביבת מחיה'}]
      },
      {
        id:'barry-science', icon:'🔬', title:'מעבדת מדע וחלל', en:'Space Facts & Science Lab',
        who:'Dr. Noah', role:'חוקר חלל ואסטרופיזיקאי', level, focus:'Modals & Mind-blowing Facts', unit:'u4',
        desc:'ד"ר נח עורך איתך ניסויים ומגלה עובדות מדעיות מפתיעות על החלל.',
        opening:'Hello Beeri! Welcome to the astrophysics laboratory. Here is a mind-blowing fact: one single day on planet Venus is longer than its entire year! Can you guess why that happens?',
        openingHe:'שלום בארי! ברוך הבא למעבדת האסטרופיזיקה. הנה עובדה שתפוצץ לך את המוח: יום אחד בכוכב הלכת נוגה ארוך יותר מכל השנה שלו! אתה יכול לנחש למה זה קורה?',
        startWords:[{en:'galaxy',he:'גלקסיה'},{en:'gravity',he:'כוח כבידה'}],
        steps:[
          {bot:'Venus rotates backwards and spins extremely slowly! What happens to gravity when an astronaut walks on the Moon?',he:'נוגה מסתובב לאחור ומסתובב לאט בצורה קיצונית! מה קורה לכוח הכבידה כשאסטרונאוט הולך על הירח?',suggestions:['The Moon has weaker gravity, so you can jump six times higher!','There is less mass on the Moon, so gravity is much lighter than on Earth.','Astronauts almost float because gravitational pull is lower.']},
          {bot:'Brilliant scientific thinking! What do you think would happen if we sent a robotic rover inside a black hole?',he:'חשיבה מדעית מבריקה! מה לדעתך יקרה אם נשלח רכב מחקר רובוטי לתוך חור שחור?',suggestions:['Gravity must be so intense that even light cannot escape it.','The rover might lose radio contact because space and time bend.','Scientists believe matter stretches like spaghetti near the center!']},
          {bot:'You have the mind of a true scientist, Beeri. If you could design your own science experiment, what would you test?',he:'יש לך מוח של מדען אמיתי, בארי. אם היית יכול לתכנן ניסוי מדעי משלך, מה היית בודק?',suggestions:['I would test how plants grow in zero gravity aboard the space station.','I would build a magnetic levitation train that travels with zero friction.','I would explore deep ocean trenches to discover new glowing organisms.']}
        ],
        more:['How many stars do you think exist in our galaxy?','Why is Mars called the Red Planet?','Can solar energy power an entire space base on Mars?'],
        words:[{en:'universe',he:'יקום'},{en:'experiment',he:'ניסוי'},{en:'discover',he:'לגלות'}]
      },
      {
        id:'barry-world', icon:'🌍', title:'שיאים ועובדות מדהימות בעולם', en:'Amazing World & Earth Facts',
        who:'Explorer Sam', role:'חוקר פלאי עולם ומדע', level, focus:'First Conditional & World Facts', unit:'u3',
        desc:'סאם לוקח אותך למסע סביב העולם בין הרי געש, אוקיינוסים עמוקים ועובדות שיאים מפתיעות.',
        opening:'Welcome aboard the world exploration ship, Beeri! Here is a wild fact: over eighty percent of Earth’s oceans are still unexplored! If you could explore any extreme place on Earth, where would we go first?',
        openingHe:'ברוך הבא לספינת המחקר העולמית שלנו, בארי! הנה עובדה מטורפת: מעל שמונים אחוזים מהאוקיינוסים בכדור הארץ עדיין לא נחקרו! אם היית יכול לחקור כל מקום קיצוני בעולם, לאן היינו נוסעים קודם?',
        startWords:[{en:'expedition',he:'משלחת מחקר'},{en:'volcano',he:'הר געש'}],
        steps:[
          {bot:'Awesome destination! What surprising nature or science fact about our planet blows your mind the most?',he:'יעד אדיר! איזו עובדה מפתיעה על הטבע או המדע בכדור הארץ הכי מפוצצת לך את המוח?',suggestions:['Underwater volcanoes form entire new islands in the middle of the ocean!','The Mariana Trench is deeper than Mount Everest is tall.','Lightning is five times hotter than the surface of the Sun!']},
          {bot:'That is an unforgettable fact! If we pack our scientific expedition gear tomorrow, what tools are we going to bring?',he:'זו עובדה בלתי נשכחת! אם נארוז מחר את ציוד משלחת המחקר שלנו, אילו כלים אנחנו הולכים להביא?',suggestions:['We are going to bring deep-sea cameras and heat-proof sensors.','We should pack a drone to map the rainforest and volcano crater.','We will need strong flashlights and waterproof notebooks.']},
          {bot:'You are ready to lead a real National Geographic expedition, Beeri! Which sport or outdoor challenge would you combine with world travel?',he:'אתה מוכן להוביל משלחת אמיתית של נשיונל ג\'יאוגרפיק, בארי! איזה ספורט או אתגר שטח היית משלב עם מסע בעולם?',suggestions:['I would climb giant glaciers and play football with local teams in every country!','Scuba diving near coral reefs to spot rare ocean predators would be epic.','Running a trail race near waterfalls and mountains sounds awesome.']}
        ],
        more:['Which continent has the wildest weather on Earth?','Why do glaciers slowly shape whole mountain valleys?','What is the coolest world record you know?'],
        words:[{en:'glacier',he:'קרחון'},{en:'ocean',he:'אוקיינוס'},{en:'explore',he:'לחקור'}]
      }
    ];
  }
  const isMaayan = S.name==='מעיין' || CURRENT_LEARNER_PROFILE.id==='MAAYAN' || CURRENT_LEARNER_PROFILE.interests.some(i=>['בעלי חיים','טבע','חלל','מדע','פוקימון'].includes(i));
  if(isMaayan){
    return [
      {
        "id": "maayan-lab",
        "icon": "🔬",
        "title": "מעבדת המדע המצחיקה של ד\"ר נועה",
        "en": "Dr. Noa's Funny Science Lab",
        "who": "Dr. Noa",
        "role": "מדענית שאוהבת ניסויים מצחיקים",
        "level": "A1",
        "focus": "am / is / are & Science Words",
        "unit": "u1",
        "desc": "ד\"ר נועה מזמינה אותך למעבדה: מתארים חפצים, צבעים ותוצאות של ניסוי — בעזרת am / is / are.",
        "opening": "Welcome to my science lab! Look at this bottle — it is green and the bubbles are huge. Are you ready to make a funny experiment with me?",
        "openingHe": "ברוכה הבאה למעבדה שלי! הסתכלי על הבקבוק הזה — הוא ירוק והבועות ענקיות. את מוכנה לעשות איתי ניסוי מצחיק?",
        "startWords": [
          {
            "en": "experiment",
            "he": "ניסוי"
          },
          {
            "en": "bubble",
            "he": "בועה"
          }
        ],
        "steps": [
          {
            "bot": "Great! First, tell me about one thing on the table. What color is it, and what is it?",
            "he": "מעולה! קודם כל, ספרי לי על חפץ אחד על השולחן. איזה צבע הוא ומה הוא?",
            "suggestions": [
              "The bottle is green and cold.",
              "The water is blue and very cold.",
              "The box is small and yellow."
            ]
          },
          {
            "bot": "Perfect! Now we mix the soda and the vinegar. What happens? Is the mixture cold or warm?",
            "he": "מושלם! עכשיו נערבב את הסודה והחומץ. מה קורה? התערובת קרה או חמה?",
            "suggestions": [
              "The mixture is warm and very loud!",
              "The bubbles are big and white.",
              "It is loud, and the class laughs."
            ]
          },
          {
            "bot": "That made me laugh! Tell me about you: are you a young scientist?",
            "he": "זה הצחיק אותי! ספרי לי על עצמך: את מדענית צעירה?",
            "suggestions": [
              "Yes, I am a young scientist!",
              "I am a curious scientist and I love experiments.",
              "We are a good science team!"
            ]
          }
        ],
        "more": [
          "Is the water warm or cold?",
          "Are the bubbles big or small?",
          "What color is your favorite experiment?"
        ],
        "words": [
          {
            "en": "scientist",
            "he": "מדען / מדענית"
          },
          {
            "en": "laugh",
            "he": "לצחוק"
          },
          {
            "en": "mix",
            "he": "לערבב"
          }
        ]
      },
      {
        "id": "maayan-space",
        "icon": "🚀",
        "title": "משימת חלל עם טייסת הכוכבים",
        "en": "Space Mission with the Star Crew",
        "who": "Captain Tamar",
        "role": "מפקדת משימת חלל",
        "level": "A1",
        "focus": "was / were & Space Facts",
        "unit": "u5",
        "desc": "קפטן תמר מספרת על טיסה לירח, ומתרגלת איתך את זמן העבר was / were.",
        "opening": "Welcome aboard, Maayan! Last year we were on the Moon. It was quiet and grey. Were you ever in a rocket?",
        "openingHe": "ברוכה הבאה על הסיפון, מעיין! בשנה שעברה היינו על הירח. הוא היה שקט ואפור. היית פעם בטיל?",
        "startWords": [
          {
            "en": "rocket",
            "he": "טיל"
          },
          {
            "en": "planet",
            "he": "כוכב לכת"
          }
        ],
        "steps": [
          {
            "bot": "The Moon was amazing! What was the most surprising thing for you in space?",
            "he": "הירח היה מדהים! מה היה הדבר הכי מפתיע בשבילך בחלל?",
            "suggestions": [
              "It was very quiet and there was no sound.",
              "The stars were bright and very far.",
              "It was cold and dark in space."
            ]
          },
          {
            "bot": "Exactly! Where were you yesterday afternoon?",
            "he": "בדיוק! איפה היית אתמול אחר הצהריים?",
            "suggestions": [
              "I was at the space club yesterday.",
              "I was at home with my family.",
              "We were at school until four o'clock."
            ]
          },
          {
            "bot": "One last question, captain: which planet is your favorite, and why?",
            "he": "שאלה אחרונה, קפטן: איזה כוכב לכת הכי אהוב עליך, ולמה?",
            "suggestions": [
              "I love Mars because it is red and exciting.",
              "Saturn is my favorite because of its big rings.",
              "Earth is the best planet because of the oceans."
            ]
          }
        ],
        "more": [
          "Was the Moon quiet?",
          "Were the astronauts happy?",
          "Is space cold or warm?"
        ],
        "words": [
          {
            "en": "moon",
            "he": "ירח"
          },
          {
            "en": "astronaut",
            "he": "אסטרונאוט"
          },
          {
            "en": "far",
            "he": "רחוק"
          }
        ]
      },
      {
        "id": "maayan-world",
        "icon": "🌍",
        "title": "מועדון עובדות העולם והטבע",
        "en": "Ranger Dan's World Facts Club",
        "who": "Ranger Dan",
        "role": "חוקר טבע שאוסף עובדות מוזרות",
        "level": "A1",
        "focus": "Present Simple & Plural Words",
        "unit": "u6",
        "desc": "דן מציג עובדות מדהימות על בעלי חיים ועל העולם, ומתרגל איתך ימים בשבוע ורבים.",
        "opening": "Welcome to the world facts club, Maayan! Here is a fact: a sloth sleeps about twenty hours a day. What does a busy bee do every day?",
        "openingHe": "ברוכה הבאה למועדון עובדות העולם, מעיין! הנה עובדה: עצלן ישן בערך עשרים שעות ביום. מה עושה דבורה עסוקה בכל יום?",
        "startWords": [
          {
            "en": "sloth",
            "he": "עצלן"
          },
          {
            "en": "honey",
            "he": "דבש"
          }
        ],
        "steps": [
          {
            "bot": "Right! A bee visits hundreds of flowers. What do you do every morning before school?",
            "he": "נכון! דבורה מבקרת מאות פרחים. מה את עושה בכל בוקר לפני בית הספר?",
            "suggestions": [
              "I wake up early and eat breakfast.",
              "I read one page about space.",
              "I go to school with my friends."
            ]
          },
          {
            "bot": "Lovely! Which day of the week is your favorite, and what do you do on that day?",
            "he": "נהדר! איזה יום בשבוע הכי אהוב עליך, ומה את עושה ביום הזה?",
            "suggestions": [
              "My favorite day is Saturday, because we build rockets.",
              "I love Friday, because we watch a film.",
              "On Sunday I go to space club."
            ]
          },
          {
            "bot": "You know so much about the world! Tell me one amazing fact about animals.",
            "he": "את יודעת כל כך הרבה על העולם! ספרי לי עובדה מדהימה אחת על בעלי חיים.",
            "suggestions": [
              "An octopus has three hearts and blue blood.",
              "Two children can see the Moon with one telescope.",
              "A blue whale has a heart the size of a car."
            ]
          }
        ],
        "more": [
          "How many hours does a sloth sleep?",
          "What do bees make?",
          "Are there many stars in the sky?"
        ],
        "words": [
          {
            "en": "sloth",
            "he": "עצלן"
          },
          {
            "en": "week",
            "he": "שבוע"
          },
          {
            "en": "fact",
            "he": "עובדה"
          }
        ]
      }
    ];
  }
  const isHadar = S.name==='הדר' || CURRENT_LEARNER_PROFILE.id==='HADAR' || (CURRENT_LEARNER_PROFILE.interests.includes('ספורט') && CURRENT_LEARNER_PROFILE.interests.includes('העולם'));
  if(isHadar){
    return [
      {
        id:'hadar-sports', icon:'🏀', title:'אולפן שיאי ספורט ואתלטיקה', en:'World Sports & Records Studio',
        who:'Coach Alex', role:'פרשן ומאמן מדע הספורט', level, focus:'Past Simple & Sports Science', unit:'u1',
        desc:'אלכס מנתח איתך שיאי עולם באולימפיאדה, כושר גופני ורגעים גדולים בספורט.',
        opening:'Hey Hadar! Welcome to the Sports Science Studio. Did you know Usain Bolt reached over forty-four kilometers per hour during his world record sprint? What sport excites you the most?',
        openingHe:'היי הדר! ברוך הבא לאולפן מדע הספורט. ידעת שיוסיין בולט הגיע ליותר מ-44 קמ"ש בריצת שיא העולם שלו? איזה ענף ספורט הכי מלהיב אותך?',
        startWords:[{en:'athlete',he:'ספורטאי'},{en:'record',he:'שיא עולמי'}],
        steps:[
          {bot:'Awesome choice! What was the most exciting game or sports moment you watched or played recently?',he:'בחירה אדירה! מה היה המשחק או רגע הספורט הכי מותח שראית או שיחקת בו לאחרונה?',suggestions:['I watched a crazy basketball game that ended in overtime!','Last week my team trained hard and won a tough match.','I love watching Olympic races where athletes break world records.']},
          {bot:'That sounds intense! Why do you think modern athletes keep breaking older records?',he:'נשמע מותח בטירוף! למה לדעתך ספורטאים מודרניים ממשיכים לשבור שיאים ישנים?',suggestions:['Sports scientists study muscles, nutrition, and sleep to improve stamina.','Lighter gear and smarter training plans make a huge difference.','Athletes analyze every movement with cameras and data now.']},
          {bot:'If you could compete in any Olympic event or world championship, which one would you pick and why?',he:'אם היית יכול להתחרות בכל ענף אולימפי או אליפות עולם, במה היית בוחר ולמה?',suggestions:['I would compete in the hundred-meter sprint because I love speed.','I would play basketball because teamwork and quick strategy are awesome.','I would try swimming or cycling to test my stamina!']}
        ],
        more:['Who is the greatest athlete in history in your opinion?','How does sleep help the brain and body recover after sports?','Which world record do you think will never be broken?'],
        words:[{en:'stamina',he:'סיבולת'},{en:'championship',he:'אליפות'},{en:'victory',he:'ניצחון'}]
      },
      {
        id:'hadar-records', icon:'🌍', title:'משלחת מעמקים ושיאי טבע', en:'Extreme Earth Expedition',
        who:'Dr. Leo', role:'חוקר שיאי טבע ומעמקים', level, focus:'Comparatives & Extreme Nature', unit:'u2',
        desc:'ד"ר ליאו לוקח אותך למסע מחקר בעקבות היצורים הקיצוניים ביותר בכדור הארץ.',
        opening:'Welcome aboard our oceanic research submarine, Hadar! We are descending toward the deepest abyss on Earth. Did you know that deep-sea pressure can crush steel pipes like paper?',
        openingHe:'ברוך הבא לצוללת המחקר הימית שלנו, הדר! אנחנו צוללים לעבר התהום העמוקה ביותר בכדור הארץ. ידעת שלחץ במעמקים יכול למעוך צינורות פלדה כמו נייר?',
        startWords:[{en:'extreme',he:'קיצוני'},{en:'depth',he:'עומק'}],
        steps:[
          {bot:'Look outside our quartz viewing window! A transparent snailfish is swimming smoothly. Why can it survive at such an extreme depth?',he:'הסתכל מחוץ לחלון הקוורץ שלנו! דג חילזון שקוף שוחה בקלות. למה הוא מסוגל לשרוד בעומק כה קיצוני?',suggestions:['It has flexible cartilage bones instead of rigid hard bone.','Special cellular compounds protect its organs from high pressure.','It adapted over millions of years to thrive without sunlight.']},
          {bot:'Incredible scientific deduction! Which extreme creature record on Earth surprises you the most?',he:'הסקה מדעית מדהימה! איזה שיא של יצור קיצוני בכדור הארץ הכי מפתיע אותך?',suggestions:['The pistol shrimp creates bubbles that flash hotter than the surface of the sun!','Tardigrades can survive outer space, radiation, and freezing cold!','The blue whale has a heart the size of a small car.']},
          {bot:'Earth is packed with mind-blowing mysteries. If you led our next science expedition, where would we travel?',he:'כדור הארץ מלא בתעלומות מרתקות. אם היית מוביל את משלחת המדע הבאה שלנו, לאן היינו נוסעים?',suggestions:['I would explore hydrothermal vents at the bottom of the Arctic Ocean.','We should investigate glowing caves in deep rainforest underground rivers.','I would study microbes living inside active volcanic craters.']}
        ],
        more:['Why do deep sea creatures glow in the dark?','Which animal is faster: a cheetah on land or a falcon in the air?','What is the most surprising wildlife fact you know?'],
        words:[{en:'survive',he:'לשרוד'},{en:'phenomenon',he:'תופעה'},{en:'wildlife',he:'חיות בר'}]
      },
      {
        id:'hadar-world', icon:'🔬', title:'מעבדת עובדות מדע והעולם', en:'Science & World Facts Lab',
        who:'Prof. Dan', role:'מדען וחוקר עובדות מפתיעות על העולם', level, focus:'Modals & World Science Facts', unit:'u3',
        desc:'פרופ\' דן מאתגר אותך בעובדות מדע מדהימות על החלל, כדור הארץ וגוף האדם.',
        opening:'Hey Hadar! Ready for a mind-blowing fact from our science lab? On Jupiter and Saturn, intense pressure actually makes it rain real diamonds! What is the coolest science or world fact you have ever heard?',
        openingHe:'היי הדר! מוכן לעובדה מדהימה ממעבדת המדע שלנו? על צדק ושבתאי הלחץ האדיר ממש גורם לגשם של יהלומים אמיתיים! מה העובדה הכי מגניבה על מדע או על העולם ששמעת אי פעם?',
        startWords:[{en:'gravity',he:'כוח כבידה'},{en:'discover',he:'לגלות'}],
        steps:[
          {bot:'Whoa, that is a brilliant fact! Speaking of space, engineers are going to send a probe to Jupiter’s icy moon Europa. What do you think they might discover under the ice?',he:'וואו, זו עובדה מבריקה! ואם כבר חלל, מהנדסים הולכים לשלוח גשושית לירח הקפוא אירופה של צדק. מה לדעתך הם עשויים לגלות מתחת לקרח?',suggestions:['They might discover a huge ocean with warm volcanic vents.','Scientists could find tiny organisms living in the dark water.','Every new space probe teaches us something unexpected about the universe.']},
          {bot:'Great scientific thinking! Now think about our own planet: if we use more clean solar and wave energy, how will the world change in twenty years?',he:'חשיבה מדעית מעולה! עכשיו תחשוב על כדור הארץ שלנו: אם נשתמש יותר באנרגיה נקייה מהשמש ומהים, איך העולם ישתנה בעוד עשרים שנה?',suggestions:['Cities will have cleaner air and much healthier ecosystems.','If countries invest in clean energy, wildlife habitats will recover.','We will power electric transport without polluting the atmosphere.']},
          {bot:'You think like a real explorer, Hadar! If you could run one big science experiment anywhere in the world, what would you test?',he:'אתה חושב כמו חוקר אמיתי, הדר! אם היית יכול להריץ ניסוי מדעי גדול אחד בכל מקום בעולם, מה היית בודק?',suggestions:['I would test how athletes react and jump in lower gravity!','I would study how migrating birds navigate across entire continents.','I would map the unexplored underwater volcanoes in the Pacific Ocean.']}
        ],
        more:['Why does the sky look blue during the day and red at sunset?','How fast do nerve signals travel inside the human brain?','Which natural wonder in the world would you love to visit first?'],
        words:[{en:'atmosphere',he:'אטמוספירה'},{en:'experiment',he:'ניסוי מדעי'},{en:'evidence',he:'ראיות'}]
      }
    ];
  }
  const rawFallback=JSON.parse(JSON.stringify(DEFAULT_SCENARIOS));
  const activeName=S.name&&S.name!=='תלמיד'&&S.name!=='תלמידה'?S.name:'';
  const personalized=activeName&&activeName!=='גפן'
    ? rawFallback.map(sc=>({
        ...sc,
        opening:String(sc.opening||'').replace(/\bGefen\b/g,activeName),
        openingHe:String(sc.openingHe||'').replace(/גפן/g,activeName),
      }))
    : rawFallback;
  return CURRENT_LEARNER_GENDER==='male'
    ? masculineCurriculum(personalized)
    : personalized;
}
const QUICK_PHRASES = [
  {en:'Can you repeat that, please?',he:'אפשר לחזור על זה?'},
  {en:'How do you say … in English?',he:'איך אומרים … באנגלית?'},
  {en:'I don’t understand. Can you help?',he:'לא הבנתי. אפשר לעזור?'},
  {en:'Can I have a hint, please?',he:'אפשר רמז, בבקשה?'},
  {en:'Can we talk slowly?',he:'אפשר לדבר לאט?'},
  {en:'That’s fun! Tell me more.',he:'כיף! ספרי לי עוד.'}
];
const ARABIC_CHAT_TOPICS = [
  {label:'☕ בית קפה', prompt:'خلّينا نحكي عن القهوة والماكولات في يافا/القدس.'},
  {label:'🛍️ שוק', prompt:'أسألني عن الأسعار والتسوق في السوق.'},
  {label:'🚕 עיר ותחבורה', prompt:'ساعدني بالاتجاهات والمواصلات في المدينة.'},
  {label:'🤝 היכרות', prompt:'تعارف معي — اسألني عن الهوايات والعمل.'},
  {label:'✈️ נסיעות', prompt:'احكيلي عن رحلة أو مكان بتحبه.'},
  {label:'🍽️ אוכל', prompt:'ما أكلتك المفضلة؟ احكيلي عن الطبخ.'}
];
const ARABIC_QUICK_PHRASES = [
  {en:'مرحبا! كيفك اليوم؟',he:'שלום! מה שלומך היום? (מַרְחַבַּא! כִּיפַכּ אִלְיוֹם?)'},
  {en:'بدّي قهوة وسط لو سمحت.',he:'אני רוצה קפה בינוני, בבקשה. (בִּדִּי אַהְוֶוה וַסַט לַו סַמַחְתּ)'},
  {en:'قدّيش الحساب؟',he:'כמה החשבון? (אַדֵּישׁ אִלְחִסָאבּ?)'},
  {en:'وين المحطة؟',he:'איפה התחנה? (וֵין אִלְמַחַטַּה?)'},
  {en:'ما فهمت، يمكن تعيد؟',he:'לא הבנתי, אפשר לחזור? (מַא פַהְמַת, יַכֶּן תַעִיד?)'},
  {en:'يمكن تتحدث ببطء؟',he:'אפשר לדבר לאט? (יַכֶּן תַתַחַדַתּ בִּבַּטְא?)'},
  {en:'يعطيك العافية!',he:'יישר כוח! (יַעְטִיכּ אִלְעָאפְיֶה!)'},
  {en:'ما فيش مشكلة.',he:'אין בעיה. (מַא פִישׁ מֻשְׁכִּלֶה)'},
  {en:'يسلمو كتير!',he:'תודה רבה! (יַסְלַמוּ כְּתִיר!)'},
  {en:'شوي شوي، أنا بتعلّم عربي.',he:'לאט לאט, אני לומד ערבית. (שֻׁوִי שֻׁوִי, אַנַא בִּתְתְעַלַּם عַرַבִּי)'}
];
const LOCAL_FIXES = [
  {re:/\bi is\b/i, fix:()=>'I am', why:'עם I תמיד am: I am.'},
  {re:/\b(he|she|it) are\b/i, fix:m=>m[1]+' is', why:'עם he / she / it אומרים is.'},
  {re:/\b(we|you|they) (is|am)\b/i, fix:m=>m[1]+' are', why:'עם we / you / they אומרים are.'},
  {re:/\bi has\b/i, fix:()=>'I have', why:'עם I אומרים have, לא has.'},
  {re:/\b(he|she|it) have\b/i, fix:m=>m[1]+' has', why:'עם he / she / it אומרים has.'},
  {re:/\b(he|she|it) (dance|like|love|go|play|want|practice|meet|watch|listen|sing)\b/i, fix:m=>{const v=m[2].toLowerCase();return m[1]+' '+({go:'goes',watch:'watches'}[v]||v+'s')}, why:'עם he / she / it הפועל מקבל s.'},
  {re:/\b(he|she|it) don'?t\b/i, fix:m=>m[1]+" doesn't", why:"עם he / she / it אומרים doesn't."},
  {re:/\bcan (to) (dance|sing|jump|spin|swim)\b/i, fix:m=>'can '+m[2], why:'אחרי can אין to.'},
  {re:/\bcan (dances|sings|jumps|spins|swims|goes|plays)\b/i, fix:m=>'can '+({dances:'dance',sings:'sing',jumps:'jump',spins:'spin',swims:'swim',goes:'go',plays:'play'}[m[1].toLowerCase()]), why:'אחרי can הפועל נשאר בלי s.'},
  {re:/\bi am (dance|sing|like|love|have|practice)\b/i, fix:m=>'I '+m[1], why:'עם פועל רגיל לא אומרים am.'},
  {re:/\b(like|love) (dance|sing|swim|read|draw|jump)\b(?!ing)/i, fix:m=>m[1]+' '+({dance:'dancing',sing:'singing',swim:'swimming',read:'reading',draw:'drawing',jump:'jumping'}[m[2].toLowerCase()]), why:'אחרי like / love מוסיפים ing לפועל.'}
];

/* ============================================================
   BEERI ENGLISH COACH — core: state, data, home, path, exercises
   ============================================================ */
const KEY = 'gefen_english_coach_v1';
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 16, 35]; // days by mastery box
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const escA = s => esc(s).replace(/'/g, '&#39;');
const rnd = a => a[Math.floor(Math.random() * a.length)];
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
function shuffle(a){const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
function dateKey(ts){const d=new Date(ts==null?Date.now():ts);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const todayKey = () => dateKey();
function dayIndex(){return Math.floor((Date.now()-(new Date().getTimezoneOffset()*-60000))/DAY)}
const CONTR = {"i'm":'i am',"you're":'you are',"he's":'he is',"she's":'she is',"it's":'it is',"we're":'we are',"they're":'they are',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',"don't":'do not',"doesn't":'does not',"didn't":'did not',"can't":'can not',"couldn't":'could not',"won't":'will not',"wouldn't":'would not',"haven't":'have not',"hasn't":'has not',"mustn't":'must not',"let's":'let us',"i'll":'i will',"i've":'i have',"i'd":'i would',"you'll":'you will',"we'll":'we will',"they'll":'they will',"he'll":'he will',"she'll":'she will',"it'll":'it will'};
function stripAccents(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function normEN(s){s=String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();return s.split(' ').map(w=>CONTR[w]||w).join(' ').replace(/[’']/g,'').replace(/\s+/g,' ').trim()}
function normHE(s){return String(s||'').replace(/[\u0591-\u05C7]/g,'').replace(/["'׳״.,!?()\-–—]/g,' ').replace(/\s+/g,' ').trim()}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function compareAnswer(given, accepted){
  const g=normEN(given);
  const gPlain=stripAccents(g);
  for(const a of accepted){
    const na=normEN(a);
    if(g===na) return {ok:true,near:false};
    if(gPlain && gPlain===stripAccents(na)) return {ok:true,near:true};
  }
  const target=stripAccents(normEN(accepted[0]));
  if(target.indexOf(' ')===-1 && target.length>=5 && lev(gPlain,target)<=1) return {ok:true,near:true};
  // Writing answers: ignore capital letters and all punctuation (a missing full stop is fine).
  const gLoose=looseAnswer(given);
  if(gLoose) for(const a of accepted){ if(gLoose===looseAnswer(a)) return {ok:true,near:false}; }
  return {ok:false,near:false};
}
function looseAnswer(s){return String(s||'').toLowerCase().replace(/[’‘`´']/g,'').replace(/[^a-z0-9\u0590-\u05FF]+/g,' ').replace(/\s+/g,' ').trim()}
function thinHint(target,lvl){
  const words=String(target).split(' '), he=/[\u0590-\u05FF]/.test(target);
  if(lvl<=1){
    return words.length>1 ? `בתשובה יש <b>${words.length}</b> מילים. הראשונה מתחילה ב-<b>${words[0][0]}</b>.` : `במילה יש <b>${target.length}</b> אותיות, והיא מתחילה ב-<b>${target[0].toUpperCase()}</b>.`;
  }
  if(lvl===2){
    return words.map(w=>w.length>2?w[0]+'•'.repeat(w.length-1):w).join(' ');
  }
  return words.map(w=>w.slice(0,Math.ceil(w.length/2))+'…').join(' ');
}

/* ================= state ================= */
const ACHIEVEMENTS = [
  {id:'first',icon:'🎯',name:'הצעד הראשון',desc:'תשובה ראשונה',test:S=>S.stats.answers>=1},
  {id:'ten',icon:'🔟',name:'מתחמם',desc:'10 תשובות',test:S=>S.stats.answers>=10},
  {id:'streak3',icon:'🔥',name:'רצף של 3',desc:'3 ימים ברצף',test:S=>S.streak>=3},
  {id:'streak7',icon:'⚡',name:'שבוע שלם',desc:'7 ימים ברצף',test:S=>S.streak>=7},
  {id:'words25',icon:'📚',name:'25 מילים',desc:'25 מילים במעגל החזרה',test:S=>Object.keys(S.words).length>=25},
  {id:'words60',icon:'🧠',name:'60 מילים',desc:'60 מילים במעגל החזרה',test:S=>Object.keys(S.words).length>=60},
  {id:'mastered20',icon:'🏆',name:'20 מילים יציבות',desc:'20 מילים ברמה 4+',test:S=>Object.values(S.words).filter(w=>(w.box||0)>=4).length>=20},
  {id:'unit1',icon:'✅',name:'יחידה ראשונה',desc:'סיום יחידה 1',test:S=>{const u=UNITS[0];return u.exercises.every(e=>S.prog[e.id]&&S.prog[e.id].done)}},
  {id:'unit4',icon:'🚀',name:'שתי יחידות',desc:'סיום 2 יחידות',test:S=>UNITS.slice(0,2).every(u=>u.exercises.every(e=>S.prog[e.id]&&S.prog[e.id].done))},
  {id:'allunits',icon:'👑',name:'המסלול המלא',desc:'סיום כל היחידות',test:S=>UNITS.every(u=>u.exercises.every(e=>S.prog[e.id]&&S.prog[e.id].done))},
  {id:'chat1',icon:'💬',name:'שיחה ראשונה',desc:'שיחת AI ראשונה',test:S=>S.stats.chats>=1},
  {id:'chat5',icon:'🗣️',name:'5 שיחות',desc:'5 שיחות עם המאמנת',test:S=>S.stats.chats>=5},
  {id:'exam85',icon:'📝',name:'מבחן מצוין',desc:'85+ במבחן מסכם',test:S=>S.exam.best>=85},
  {id:'review50',icon:'🔁',name:'50 חזרות',desc:'50 חזרות חכמות',test:S=>S.stats.reviews>=50},
  {id:'speak',icon:'🎤',name:'קול בטוח',desc:'תרגול דיבור ראשון',test:S=>S.stats.speak>=1},
  {id:'perfect10',icon:'💎',name:'בלי טעויות',desc:'10 תשובות נכונות ברצף',test:S=>S.stats.bestStreak>=10}
];
/* Spanish labels for learners whose interface is Spanish. */
const ACHIEVEMENT_ES={
  first:['Primer paso','Primera respuesta'],ten:['Calentando','10 respuestas'],
  streak3:['Racha de 3','3 días seguidos'],streak7:['Semana completa','7 días seguidos'],
  words25:['25 palabras','25 palabras en tu ciclo de repaso'],words60:['60 palabras','60 palabras en tu ciclo de repaso'],
  mastered20:['20 palabras dominadas','20 palabras en nivel 4+'],unit1:['Primera unidad','Terminar la unidad 1'],
  unit4:['Dos unidades','Terminar 2 unidades'],allunits:['El recorrido completo','Terminar todas las unidades'],
  chat1:['Primera conversación','Primera charla con IA'],chat5:['5 charlas','5 charlas con la entrenadora'],
  exam85:['Examen excelente','85+ en el examen final'],review50:['50 repasos','50 repasos inteligentes'],
  speak:['Voz segura','Primera práctica de habla'],perfect10:['Sin errores','10 respuestas correctas seguidas']
};
const RULES = new Set();
const ALL_WORDS = {};
const ALL_WORD_LIST = [];
const RULE_MAP = {};
const EX_MAP = {};
const FACTS = [
  'כשרוקדים ביחד המוח משחרר אוקסיטוצין – "הורמון החברות".',
  'רקדנית בלט יכולה להסתובב על קצה האצבעות יותר מ-30 פעמים ברצף!',
  'ריקוד משפר מצב רוח, שינה וזיכרון – גם באנגלית.',
  'המילה Ballet באה מצרפתית, ובאנגלית אומרים אותה BAL-ay.',
  'ריקוד הוא אחת הדרכים העתיקות ביותר שבהן אנשים מספרים סיפורים.',
  'חיוך על הבמה גורם גם לקהל וגם לרקדנית להרגיש טוב יותר.',
  'חברים טובים צוחקים יחד יותר, וצחוק עוזר ללמוד מילים חדשות.',
  'המוח זוכר מילה חדשה טוב יותר כשמשלבים אותה בתנועה – נסי לרקוד את המילה!',
  'באנגלית "Best friend" אפשר לומר גם BFF = Best Friends Forever.',
  'עשר דקות אנגלית כל יום מנצחות שעה אחת פעם בשבוע.'
];












function freshState(){
  return {
    v:1, name:'תלמיד/ה', courseId:'default', courseSnapshot:null,
    xp:0, streak:0, lastDay:'', activeDays:{},
    daily:{date:todayKey(), xp:0, answers:0, reviews:0, chats:0, minutes:0},
    settings:{sound:true, ttsRate:.9, autoSpeak:false, noAudioMode:false, showTr:true, fontScale:1, colorMode:'dark', highContrast:false, readingSpacing:false, goal:60, correction:'balanced', level:'A1', speakingCornerCadence:4},
    prog:{}, words:{}, rules:{}, unitPos:{}, seen:{intro:{},units:{}},
    stats:{answers:0, correct:0, streak:0, bestStreak:0, reviews:0, chats:0, speak:0, speakScore:0, totalMinutes:0, bySkill:{vocab:{a:0,c:0},grammar:{a:0,c:0},reading:{a:0,c:0},listening:{a:0,c:0},writing:{a:0,c:0}}},
    badges:{}, exam:{last:null, best:0, attempts:0, active:null},
    review:{lastDate:'', doneToday:0, queue:[], idx:0, results:[]},
    chat:{scenario:'', messages:[], history:[], localTurn:0, sessionStart:0, learned:{}, sessions:0},
    avatar:{skin:'light', hair:'long', hairColor:'brown', eyes:'brown', shirt:'teal', accessory:'none', bg:'mint'},
    adaptive:{mistakes:[], discoveredInterests:[], customExercises:[], boosters:[], lastBooster:null, lastAdaptedAt:null, answersSinceAdapt:0},
    alefbet:{lessons:{}},
    activeLanguage:'',
    langProfiles:{},
    last:{route:'#/home',unit:'u1'}
  };
}
let S = freshState();
window.getLearnerState=()=>S;
let lastSaved = 0;
let saveTimer = null;
let syncing = false;

function stateStorageKey(){
  const account=window.apiSync&&window.apiSync.user?window.apiSync.user():null;
  return account?.id ? `${KEY}_${account.id}` : `${KEY}_guest`;
}

function mergeState(base, incoming){
  const out = {...base, ...incoming};
  out.settings = {...base.settings, ...(incoming.settings||{})};
  out.stats = {...base.stats, ...(incoming.stats||{})};
  out.stats.bySkill = {...base.stats.bySkill, ...((incoming.stats&&incoming.stats.bySkill)||{})};
  out.review = {...base.review, ...(incoming.review||{})};
  out.chat = {...base.chat, ...(incoming.chat||{})};
  out.avatar = {...base.avatar, ...(incoming.avatar||{})};
  out.exam = {...base.exam, ...(incoming.exam||{})};
  out.daily = {...base.daily, ...(incoming.daily||{})};
  out.adaptive = {...base.adaptive, ...(incoming.adaptive||{})};
  out.last = {...base.last, ...(incoming.last||{})};
  delete out.api;
  return out;
}

function isNewer(remote, local){
  const r = Date.parse(remote || '') || 0;
  const l = Date.parse(local || '') || 0;
  return r > l + 1000;
}

function loadState(){
  let removeLegacyAiSettings=false;
  try{
    const raw = localStorage.getItem(stateStorageKey());
    if(raw){
      const data = JSON.parse(raw);
      removeLegacyAiSettings=Boolean(data.api);
      S = mergeState(freshState(), data);
    }
  }catch(e){ console.warn('load failed', e); }

  if(S.daily.date !== todayKey()) S.daily = {date:todayKey(), xp:0, answers:0, reviews:0, chats:0};
  if(S.review.lastDate !== todayKey()){ S.review.lastDate = todayKey(); S.review.doneToday = 0; }
  if(S.lastDay && S.lastDay !== todayKey() && S.lastDay !== dateKey(Date.now()-DAY)) S.streak = 0;
  applyFontScale();
  if(removeLegacyAiSettings) persistLocal();
}

/* ---------------- cloud sync bridge ---------------- */
function cloudReady(){
  return !!(window.apiSync && window.apiSync.isEnabled());
}
function applyCloud(data, updatedAt){
  if(!data || typeof data !== 'object') return;
  const localTime = Date.parse(S.updated_at || '') || 0;
  const remoteTime = Date.parse(updatedAt || '') || 0;
  if(isNewer(updatedAt, S.updated_at)){
    S = mergeState(freshState(), data);
    const account=window.apiSync&&window.apiSync.user?window.apiSync.user():null;
    if(account) setStudentIdentity(account);
    S.courseId=CURRENT_COURSE_ID;
    S.courseSnapshot=S.courseSnapshot||courseSnapshot();
    S.updated_at = updatedAt || new Date().toISOString();
    persistLocal();
    applyFontScale();
    if(typeof render === 'function') render();
    if(typeof updateHeader === 'function') updateHeader();
    if(typeof toast === 'function') toast('ההתקדמות נטענה מהענן ✓');
  }else{
    // Local is at least as new: push it up so both devices converge.
    cloudPush(true);
  }
}
function cloudPush(force){
  if(!cloudReady() || typeof window.apiSync.save !== 'function') return;
  S.updated_at = new Date().toISOString();
  S.courseId=CURRENT_COURSE_ID;
  S.courseSnapshot=courseSnapshot();
  persistLocal();
  window.apiSync.save(S, {force:!!force});
}
function studentDisplayName(username){
  return username==='יולי'?'Yuli':username==='אביב'?'Aviv':username==='מילא'?'מילא (Mila)':username;
}
let TEACHER_WHATSAPP='';
let CURRENT_LEARNER_GENDER='female';
let CURRENT_UI_LANGUAGE='he';
let CURRENT_LEARNER_PROFILE={gender:'female',interests:[],level:'A1',levelStage:'תחילת A1',uiLanguage:'he',learningLanguage:'English',nativeLanguage:'Hebrew'};
const UI_TRANSLATIONS=[
  ['בית הספר','the school','la escuela'],['בית ספר','school','escuela'],
  ['בית','Home','Inicio'],['לומדים','Learn','Aprender'],['ללמוד','Learn','Aprender'],
  ['חזרה','Review','Repaso'],['שיחה','Conversation','Conversación'],['סטטיסטיקה','Progress','Progreso'],
  ['הגדרות','Settings','Ajustes'],['כניסה','Sign in','Entrar'],['יציאה','Sign out','Salir'],
  ['חזרה אחורה','Back','Atrás'],['לדף הבית','Home','Inicio'],['המשך','Continue','Continuar'],
  ['תפריט ראשי','Main menu','Menú principal'],['פתח תפריט','Open menu','Abrir menú'],
  ['חזרה למסך הקודם','Back to previous screen','Volver a la pantalla anterior'],
  ['חזרה לדף הבית','Back to home','Volver al inicio'],['חזרה למסלול','Back to course','Volver al curso'],
  ['כל התרחישים','All scenarios','Todas las situaciones'],
  ['הבא','Next','Siguiente'],['הבא ←','Next →','Siguiente →'],['הקודם','Previous','Anterior'],
  ['שמור','Save','Guardar'],  ['ביטול','Cancel','Cancelar'],['סגירה','Close','Cerrar'],['לחזרה','Review','Repasar'],
  ['שיחה עם המאמנת','Chat with your coach','Hablar con tu tutora'],['המסלול שלי','My course','Mi curso'],
  ['התקדמות נשמרת בענן','Progress syncing to cloud','Progreso sincronizándose en la nube'],
  ['מסונכרן בענן','Synced to cloud','Sincronizado en la nube'],
  ['נשמר במכשיר','Saved on this device','Guardado en este dispositivo'],
  ['לא מסונכרן','Not synced','Sin sincronizar'],
  ['ימים','days','días'],['נקודות ניסיון','experience points','puntos de experiencia'],
  ['משהו נתקע 🙂','Something went wrong 🙂','Algo salió mal 🙂'],
  ['נסי לרענן. השגיאה לא מוחקת את ההתקדמות.','Try refreshing. This error does not erase your progress.','Prueba a actualizar. Este error no borra tu progreso.'],
  ['היי ','Hi, ','Hola, '],['מוכנה לתרגל אנגלית?','Ready to practice?','¿Lista para practicar?'],
  ['המשיכי ללמוד','Continue learning','Seguir aprendiendo'],['שיחה עם המאמנת','Chat with your coach','Hablar con tu tutora'],
  ['המשימות של היום','Today’s goals','Objetivos de hoy'],['חזרה חכמה','Smart review','Repaso inteligente'],
  ['תרגול יומי','Daily practice','Práctica diaria'],['שיחה באנגלית','English conversation','Conversación en inglés'],
  ['⚡ יום ','⚡ Day ','⚡ Día '],['ברצף · רמה ','in a row · Level ','seguido · Nivel '],
  ['מהיעד היומי','of daily goal','del objetivo diario'],['XP היום','XP today','XP hoy'],
  ['לרמה ','to level ','para el nivel '],['יחידות','units','unidades'],['מילים במעגל','words in review','palabras en repaso'],
  ['ממשיכים מאיפה שעצרת','Pick up where you left off','Continúa donde lo dejaste'],
  ['חזרה על ההסבר','Review the explanation','Repasar la explicación'],['כל המסלול','Full course','Todo el curso'],
  ['המילה של היום','Word of the day','Palabra del día'],['עובדה שכדאי לדעת','A fact worth knowing','Un dato interesante'],
  ['רמת שליטה','Mastery level','Nivel de dominio'],['עוד לא התאמנת עליה','You haven’t practiced this yet','Aún no has practicado esta palabra'],
  ['האזיני, ואז נסי לספר אותה באנגלית.','Listen, then try to say it in English.','Escucha y luego intenta contarla en inglés.'],
  ['נדבר על זה עם המאמנת','Discuss this with your coach','Habla de esto con tu tutora'],
  ['מעגל החזרה שלך','Your review cycle','Tu ciclo de repaso'],['לכל החזרות','All reviews','Ir a todos los repasos'],
  ['ממתינות לחזרה','Due for review','Pendientes de repaso'],['בהטמעה','In progress','En aprendizaje'],
  ['יציבות','Mastered','Dominadas'],['חדשות במעגל','New in review','Nuevas para repasar'],
  ['אין חזרות ממתינות','No reviews due','No hay repasos pendientes'],
  ['0/5 מילים במעגל','0/5 words in review','0/5 palabras en repaso'],
  ['0/10 תשובות','0/10 answers','0/10 respuestas'],['עוד לא דיברת היום','You haven’t spoken today','Aún no has hablado hoy'],
  ['נכונות','correct','correctas'],['מתוך','of','de'],['הושלמו','completed','completadas'],
  ['התחילי לתרגל','Start practicing','Empieza a practicar'],['מוכנה','Ready','Lista'],
  ['📖 חזרה על ההסבר','📖 Review the explanation','📖 Repasar la explicación'],
  ['🗺️ כל המסלול','🗺️ Full course','🗺️ Todo el curso'],
  ['מכירות חברות חדשות','Getting to know new friends','Conociendo nuevas amigas'],
  ['היי, ','Hi, ','Hola, '],['קצב השיחה','Conversation pace','Ritmo de conversación'],
  ['לחזרה','Review','Repasar'],['לתרגל','Practice','Practicar'],['לדבר','Speak','Hablar'],
  ['מה יש כאן','What you’ll find here','Qué encontrarás aquí'],['עוד לא הייתה שיחה. בחרי תרחיש למעלה – זה לוקח 30 שניות.','No conversations yet. Choose a scenario above to get started.','Aún no hay conversaciones. Elige un escenario para empezar.'],
  ['המאמנת שלך','Your coach','Tu tutora'],['שיחה אמיתית באנגלית – עם תיקון עדין, הצעות תשובה, תרגום והקראה. בחרי תרחיש, או דברי בחופשיות.','Practice with feedback, reply suggestions, translations, and audio. Choose a scenario or start chatting.','Practica con correcciones, sugerencias, traducciones y audio. Elige una situación o empieza a hablar.'],
  ['בוחרי תרחיש','Choose a scenario','Elige una situación'],['בחרי תרחיש','Choose a scenario','Elige una situación'],
  ['בוחרי תרחיש','Choose a scenario','Elige una situación'],['בחרי תרחיש','Choose a scenario','Elige una situación'],
  ['תרגום בלחיצה','Tap to translate','Toca para traducir'],['לא הבנת? תרגום לעברית מתחת לכל הודעה – רק אם את רוצה.','Need help? Show a translation below each message.','¿Necesitas ayuda? Muestra la traducción debajo de cada mensaje.'],
  ['תיקון בזמן אמת','Live feedback','Correcciones al instante'],['הצעות תשובה','Suggested replies','Sugerencias de respuesta'],
  ['דברי למיקרופון, והמאמנת מקריאה את התשובות בקול.','Speak into the microphone and hear replies aloud.','Habla por el micrófono y escucha las respuestas en voz alta.'],
  ['מילים לחזרה','Words to review','Palabras para repasar'],['דוח סיום','Session report','Informe de la sesión'],
  ['🎭 בחרי תרחיש','🎭 Choose a scenario','🎭 Elige una situación'],
  ['💬 המאמנת שלך','💬 Your coach','💬 Tu tutora'],['📜 שיחות אחרונות','📜 Recent conversations','📜 Conversaciones recientes'],
  ['💡 אפשר לענות כך:','💡 You could say:','💡 Puedes responder así:'],
  ['פידבק על התשובה שלך','Feedback on your answer','Comentarios sobre tu respuesta'],
  ['עצירת השמעה','Stop audio','Detener audio'],
  ['השמעה','Play audio','Reproducir audio'],['תרגום','Translate','Traducir'],
  ['🔊 השמע שוב','🔊 Play again','🔊 Reproducir de nuevo'],['לחצי על מילה באנגלית כדי לשמוע אותה ולראות את התרגום.','Tap an English word to hear it and see its translation.','Toca una palabra en inglés para escucharla y ver su traducción.'],
  ['לחצי על מילה באנגלית כדי לראות תרגום ולשמוע אותה.','Tap an English word to see its translation and hear it.','Toca una palabra en inglés para ver su traducción y escucharla.'],
  ['טוען תרגום…','Loading translation…','Cargando traducción…'],
  ['תרגום לא זמין','Translation unavailable','Traducción no disponible'],
  ['המילה לא נמצאה במילון המקומי','Word not found in the local dictionary','Palabra no encontrada en el diccionario local'],
  ['התחברי כדי לתרגם מילים חדשות','Sign in to translate new words','Inicia sesión para traducir palabras nuevas'],
  ['התרגום לא זמין כרגע. נסי שוב.','Translation is unavailable right now. Try again.','La traducción no está disponible ahora. Inténtalo de nuevo.'],
  ['לא זיהיתי דיבור. דברי קרוב יותר למיקרופון ונסי שוב.','I didn’t hear speech. Move closer to the microphone and try again.','No detecté voz. Acércate al micrófono e inténtalo de nuevo.'],
  ['הגישה למיקרופון נדחתה. אשרי מיקרופון בהגדרות האתר או הדפדפן ונסי שוב.','Microphone access was denied. Allow it in your browser or site settings and try again.','Se denegó el acceso al micrófono. Permítelo en el navegador o en el sitio e inténtalo de nuevo.'],
  ['הדפדפן לא תומך בזיהוי דיבור. אפשר להקליד את התשובה במקום.','Speech recognition is not supported. You can type your answer instead.','El navegador no admite el reconocimiento de voz. Puedes escribir la respuesta.'],
  ['שירות זיהוי הדיבור לא זמין כרגע. אפשר להקליד את התשובה.','Speech recognition is unavailable. You can type your answer instead.','El reconocimiento de voz no está disponible. Puedes escribir la respuesta.'],
  ['כדי להשתמש במיקרופון צריך לפתוח את האתר ב-HTTPS או ב-localhost.','Use HTTPS or localhost to access the microphone.','Para usar el micrófono, abre el sitio con HTTPS o en localhost.'],
  ['לא נמצא מיקרופון זמין במכשיר.','No microphone was found on this device.','No se encontró un micrófono en este dispositivo.'],
  ['המיקרופון בשימוש באפליקציה אחרת. סגרי אותה ונסי שוב.','The microphone is being used by another app. Close it and try again.','Otra aplicación está usando el micrófono. Ciérrala e inténtalo de nuevo.'],
  ['לא הצלחתי להפעיל את המיקרופון. בדקי את ההרשאות ונסי שוב.','Could not start the microphone. Check permissions and try again.','No se pudo iniciar el micrófono. Revisa los permisos e inténtalo de nuevo.'],
  ['ההקלטה הופסקה.','Recording stopped.','Grabación detenida.'],['🎧 מקשיבה… דברי עכשיו','🎧 Listening… speak now','🎧 Escuchando… habla ahora'],
  ['כניסה לתלמידים','Student sign in','Acceso de estudiantes'],['בחרי את שם המשתמש והקלידי את הסיסמה שלך.','Choose your username and enter your password.','Elige tu usuario e introduce tu contraseña.'],
  ['שם משתמש','Username','Usuario'],['סיסמה','Password','Contraseña'],['סיסמה חדשה','New password','Contraseña nueva'],
  ['הגדרת סיסמה / איפוס עם קוד','Set or reset password with a code','Crear o restablecer contraseña con un código'],
  ['בקשת קוד איפוס בוואטסאפ','Request a reset code on WhatsApp','Solicitar un código por WhatsApp'],
  ['ההתקדמות והרמה נשמרות בנפרד לכל תלמיד.','Progress and level are saved separately for each student.','El progreso y el nivel se guardan por separado para cada estudiante.'],
  ['חזרה לכניסה','Back to sign in','Volver al acceso'],['שמירת הסיסמה','Save password','Guardar contraseña'],
  ['פידבק','Feedback','Comentarios'],['תיקון','Correction style','Tipo de corrección'],
  ['עדין','Gentle','Amable'],['מאוזן','Balanced','Equilibrado'],['קפדן','Detailed','Detallado'],
  ['רמז','Hint','Pista'],['תקן אותי','Correct me','Corrígeme'],['שאלי אותי','Ask me','Pregúntame'],
  ['ביטויים','Phrases','Frases'],['שלחי','Send','Enviar'],['סיום','Finish','Finalizar'],['חדש','New','Nuevo'],
  ['התקדמות','Progress','Progreso'],['מילים יציבות','mastered words','palabras dominadas'],
  ['לחצי כדי לעצור','Tap to stop','Toca para detener'],['דברי למיקרופון','Speak into the microphone','Habla por el micrófono'],
  ['קלט קולי','Voice input','Entrada de voz'],['הודעה','Message','Mensaje'],
  ['המאמנת המקומית','Local coach','Tutora local'],['מאמנת AI','AI coach','Tutora con IA'],
  ['מסלול','Course','Curso'],['מאמנת AI','AI coach','Tutora con IA'],['ניהול מורה','Teacher dashboard','Panel del docente'],
  ['צליל','Sound','Sonido'],['המשך שיחה','Continue conversation','Continuar conversación'],
  ['רמת שיחה:','Conversation level:','Nivel de conversación:'],['נקבעת לפי חשבון התלמידה','Based on the learner’s account','Según la cuenta de estudiante'],
  ['השירות המקוון לא זמין כרגע – ממשיכים במאמנת המקומית.','The online service is unavailable. Continuing with the local coach.','El servicio en línea no está disponible. Continuamos con la tutora local.'],
  ['עברנו למאמנת המקומית','Switched to the local coach','Cambiamos a la tutora local'],
  ['הצעד הבא','Next step','Siguiente paso'],['ההסבר','Explanation','Explicación'],
  ['הכלל יעזור','The rule may help','La regla puede ayudar'],['פתח את הכלל','Open the rule','Ver la regla'],
  ['לשאלה הבאה','Next question','Siguiente pregunta'],['הוסיפי','Add','Añadir'],
  ['הכל מתחיל בצעד אחד. עשר דקות ביום ואת מרגיש את ההבדל.','It starts with one step. Ten minutes a day makes a difference.','Todo empieza con un paso. Diez minutos al día marcan la diferencia.'],
  ['דיוק כללי','Overall accuracy','Precisión general'],['מילים יציבות','mastered words','palabras dominadas'],
  ['הכלל','The rule','La regla'],['הכלל עוזר','The rule helps','La regla ayuda'],
  ['🗺️ מסלול הלמידה','🗺️ Learning path','🗺️ Ruta de aprendizaje'],
  ['סדר מומלץ: כל יחידה בונה על הקודמת. אפשר לחזור לכל יחידה בכל רגע – החזרות מחזירות אותך למילים ולתחביר שוב ושוב.','Recommended order: each unit builds on the previous one. You can revisit any unit at any time.','Orden recomendado: cada unidad se basa en la anterior. Puedes volver a cualquier unidad cuando quieras.'],
  ['🏁 מבחן סוף המסלול','🏁 Course-end test','🏁 Examen final del curso'],
  ['טרם בוצע','Not taken yet','Aún no realizado'],
  ['20 שאלות מכל היחידות, בלי לחץ זמן. בסוף תקבלי ציון, פירוט לפי נושא וטיפים לחזרה.','20 questions from all units, with no time limit. Get a score, topic breakdown, and review tips.','20 preguntas de todas las unidades, sin límite de tiempo. Recibe una puntuación, un resumen por tema y consejos.'],
  ['📝 למבחן המסכם','📝 Take the final test','📝 Hacer el examen final'],
  ['📖 הסבר','📖 Explanation','📖 Explicación'],['📚 מילים','📚 Vocabulary','📚 Vocabulario'],
  ['✏️ תרגול','✏️ Practice','✏️ Práctica'],['🎯 מה תדעי לעשות','🎯 What you’ll learn','🎯 Lo que aprenderás'],
  ['📌 הכללים – בקצרה ולעומק','📌 Grammar rules','📌 Reglas gramaticales'],
  ['פתוח תמיד בתרגיל','Always available during practice','Disponible durante la práctica'],
  ['⚠️ הטעות הנפוצה:','⚠️ Common mistake:','⚠️ Error frecuente:'],
  ['💡 טריק לזכור:','💡 Memory tip:','💡 Truco para recordar:'],
  ['💡 עובדה שתדביק אותך','💡 A fact to remember','💡 Un dato para recordar'],
  ['▶ בואי נתרגל את היחידה','▶ Practice this unit','▶ Practicar esta unidad'],
  ['הסבר היחידה','Unit explanation','Explicación de la unidad'],
  ['למילים','Vocabulary','Vocabulario'],['לתרגול','Practice','Practicar'],
  ['תרגיל','Exercise','Ejercicio'],['מפה','Map','Mapa'],['אוצר מילים','Vocabulary','Vocabulario'],
  ['💡 רמז','💡 Hint','💡 Pista'],['📖 על הכללים','📖 About the rules','📖 Sobre las reglas'],
  ['📚 המילים','📚 Vocabulary','📚 Vocabulario'],['פתרון','Answer','Respuesta'],
  ['🔁 עוד סיבוב','🔁 Another round','🔁 Otra ronda'],['לתפריט','Menu','Menú'],
  ['🔁 מעגל החזרה','🔁 Review cycle','🔁 Ciclo de repaso'],
  ['מרווחת: כל מילה חוזרת בדיוק כשהמוח עומד לשכוח אותה. זה מה שהופך מילה מ״הכרתי״ ל״ידעתי״.','Spaced review brings each word back just before you forget it.','El repaso espaciado presenta cada palabra justo antes de que la olvides.'],
  ['מילים ממתינות לחזרה עכשיו','Words due for review','Palabras pendientes de repaso'],
  ['▶ על החלשות','▶ Review difficult words','▶ Repasar palabras difíciles'],
  ['⏳ מה חוזר בקרוב','⏳ Coming up soon','⏳ Próximamente'],
  ['🎯 אימונים קצרים','🎯 Quick practice','🎯 Prácticas cortas'],
  ['ספרינט 5 דקות','5-minute sprint','Reto de 5 minutos'],
  ['10 תרגילים מעורבים מכל מה שלמדת','10 mixed exercises from everything you’ve learned','10 ejercicios variados de todo lo que has aprendido'],
  ['אוזן חדה','Listening challenge','Reto auditivo'],
  ['שמיעה – מילה שנשמעת, את מזהה','Listen to a word and identify it','Escucha una palabra e identifícala'],
  ['ציד טעויות','Spot the mistake','Encuentra el error'],
  ['מצאו את המשפט הנכון','Find the correct sentence','Encuentra la frase correcta'],
  ['תרגול דיבור','Speaking practice','Práctica oral'],
  ['אמרי בקול, קבלי ציון על ההגייה','Speak aloud and get a pronunciation score','Habla en voz alta y recibe una puntuación de pronunciación'],
  ['🧠 למה דווקא במעגלים?','🧠 Why spaced review?','🧠 ¿Por qué repasar por ciclos?'],
  ['כשתפגשי מילה שוב אחרי יום, ואז אחרי שלושה, ואז אחרי שבוע – המוח מבין שזה חשוב ושומר אותה.','When you review a word after a day, then three days, then a week, your brain keeps it.','Al repasar una palabra al día siguiente, luego a los tres días y después a la semana, tu cerebro la retiene.'],
  ['📈 ההתקדמות שלך','📈 Your progress','📈 Tu progreso'],
  ['לא רק ציונים – תמונת מצב של איך את לומדת, זוכרת ומדברת.','More than scores: see how you learn, remember, and speak.','Más que notas: descubre cómo aprendes, recuerdas y hablas.'],
  ['מוכנות כללית','Overall readiness','Preparación general'],
  ['בתחילת הדרך – כל יום מוסיף לבסיס 🌱','Just getting started—every day builds your foundation 🌱','Estás empezando: cada día fortalece tu base 🌱'],
  ['🔥 השבוע שלך','🔥 Your week','🔥 Tu semana'],['ימים ברצף','day streak','días seguidos'],
  ['📊 פרופיל כישורים','📊 Skill profile','📊 Perfil de habilidades'],
  ['📚 אוצר מילים','📚 Vocabulary','📚 Vocabulario'],['📘 דקדוק','📘 Grammar','📘 Gramática'],
  ['כללים נפגשו','rules practiced','reglas practicadas'],['📖 הבנת הנקרא','📖 Reading','📖 Comprensión lectora'],
  ['תרגילי קריאה','reading exercises','ejercicios de lectura'],['👂 שמיעה','👂 Listening','👂 Comprensión auditiva'],
  ['תרגילי שמיעה','listening exercises','ejercicios de comprensión auditiva'],
  ['🎤 דיבור','🎤 Speaking','🎤 Expresión oral'],['אימוני דיבור','speaking practices','prácticas orales'],
  ['שיחות','conversations','conversaciones'],['למסלול ←','Course →','Curso →'],
  ['🏅 הישגים','🏅 Achievements','🏅 Logros'],['הצעד הראשון','First step','Primer paso'],
  ['תשובה ראשונה','First answer','Primera respuesta'],['10 תשובות','10 answers','10 respuestas'],
  ['רצף של 3','3-day streak','Racha de 3 días'],['3 ימים ברצף','3 days in a row','3 días seguidos'],
  ['שבוע שלם','A full week','Una semana completa'],['7 ימים ברצף','7 days in a row','7 días seguidos'],
  ['25 מילים','25 words','25 palabras'],['60 מילים','60 words','60 palabras'],
  ['20 מילים ברמה 4+','20 words at level 4+','20 palabras en nivel 4+'],
  ['יחידה ראשונה','First unit','Primera unidad'],['המסלול המלא','Full course','Curso completo'],
  ['מבחן מצוין','Excellent test','Excelente examen'],['85+ במבחן מסכם','85+ on the final test','85+ en el examen final'],
  ['50 חזרות','50 reviews','50 repasos'],['קול של רקדנית','Confident voice','Voz segura'],
  ['תרגול דיבור ראשון','First speaking practice','Primera práctica oral'],
  ['בלי טעויות','No mistakes','Sin errores'],['10 תשובות נכונות ברצף','10 correct answers in a row','10 respuestas correctas seguidas'],
  ['📝 מבחן מסכם','📝 Final test','📝 Examen final'],
  ['20 שאלות מכל היחידות. בסוף תקבלי ציון ופירוט.','20 questions from all units, followed by a score and breakdown.','20 preguntas de todas las unidades y luego recibirás una puntuación y un resumen.'],
  ['התחילי מבחן','Start test','Empezar examen'],
  ['💾 הנתונים והגיבוי','💾 Data and backup','💾 Datos y copia de seguridad'],
  ['ההתקדמות נשמרת אוטומטית בדפדפן הזה. ליתר ביטחון אפשר לייצא גיבוי או ליצור קישור למכשיר אחר.','Progress is saved automatically. Export a backup or create a link to move it to another device.','El progreso se guarda automáticamente. Exporta una copia o crea un enlace para usarlo en otro dispositivo.'],
  ['⬇️ ייצוא גיבוי','⬇️ Export backup','⬇️ Exportar copia'],
  ['🔗 קישור למכשיר אחר','🔗 Link to another device','🔗 Enlace para otro dispositivo'],
  ['⬆️ ייבוא','⬆️ Import','⬆️ Importar'],['המפתח של Groq לא נכלל בגיבוי או בקישור.','The Groq key is not included in backups or links.','La clave de Groq no se incluye en copias ni enlaces.'],
  ['✨ מה יש כאן','✨ What you’ll find here','✨ Qué encontrarás aquí'],
  ['שיחה אמיתית באנגלית – עם תיקון עדין, הצעות תשובה, תרגום והקראה. בחרי תרחיש, או דברי בחופשיות.','Practice with gentle corrections, reply suggestions, translations, and audio. Choose a scenario or chat freely.','Practica con correcciones amables, sugerencias, traducciones y audio. Elige una situación o conversa libremente.'],
  ['טעית? המאמנת מראה מה נכון ולמה, בעברית פשוטה.','Make a mistake? Your coach shows the correction and explains why.','¿Te equivocaste? Tu tutora te muestra la corrección y te explica por qué.'],
  ['תקועה? קבלי 3 דרכים לומר את מה שרצית – ברמה שלך.','Need help? Get three ways to say what you mean at your level.','¿No sabes qué decir? Recibe tres opciones adaptadas a tu nivel.'],
  ['בסוף שיחה: כמה דיברת, מה לתקן ומה הצעד הבא.','At the end: see how much you spoke, what to improve, and what to do next.','Al final: descubre cuánto hablaste, qué mejorar y cuál es el siguiente paso.'],
  ['בלי תסריט. דברי על ריקוד, חברות או סתם על היום שלך.','No script. Talk about anything you like.','Sin guion. Habla de lo que quieras.'],
  ['▶ פתחי שיחה','▶ Start conversation','▶ Iniciar conversación'],
  ['מצב מקומי:','Local mode:','Modo local:'],['📊 סיום','📊 Finish','📊 Finalizar'],['✚ חדש','✚ New','✚ Nuevo'],
  ['🧠 המוח האדפטיבי של הלומדה','🧠 Adaptive Learning Brain','🧠 Cerebro de aprendizaje adaptativo'],
  ['מותאם אישית בזמן אמת','Personalized in real time','Personalizado en tiempo real'],
  ['המאמנת לומדת אותך תוך כדי תרגול ושיחה','Your coach learns how you study through practice and conversation','Tu tutora aprende de ti mientras practicas y conversas'],
  ['לחיזוק כרגע:','Focus areas right now:','Para reforzar ahora:'],
  ['מילים שהמנוע מחזק לך:','Words being reinforced for you:','Palabras que el sistema refuerza para ti:'],
  ['נקודות חוזק שזוהו:','Identified strengths:','Puntos fuertes identificados:'],
  ['נושאים שלמדתי שאת אוהבת:','Topics I noticed you enjoy:','Temas que noté que te gustan:'],
  ['בוסטר אישי מוכן:','Personal booster ready:','Impulso personal listo:'],
  ['⚡ תרגול מותאם אישית עכשיו','⚡ Start adaptive practice now','⚡ Practicar impulso adaptativo ahora'],
  ['🔄 עדכון והתאמת הלומדה מחדש','🔄 Refresh adaptive booster','🔄 Actualizar impulso adaptativo'],
  ['בונה תרגול אישי…','Building personal practice…','Creando práctica personal…'],
  ['בוסטר AI אישי','Personal AI Booster','Impulso personal con IA'],
  ['תרגילים שנבנו במיוחד לנקודות החיזוק שלך','Exercises built specifically for your focus areas','Ejercicios creados especialmente para tus puntos a reforzar'],
];
UI_TRANSLATIONS.push(['במעגל החזרה','In review','En repaso'],['יציבה בזיכרון','Stable in memory','Estable en la memoria']);
/* Spanish interface for the Hebrew-for-Spanish-speakers module (Yuli). */
UI_TRANSLATIONS.push(
  ['התקדמות במודול הנוכחי:','Progress in this module:','Progreso en el módulo actual:'],
  ['סיימ/י את כל היחידות כדי לפתוח את מודול ההמשך.','Complete all the units to unlock the next module.','Completa todas las unidades para abrir el siguiente módulo.'],
  ['סולם המודולים','Module ladder','Escalera de módulos'],
  ['שיחה חופשית עם ג׳מיני על כל היחידות במודול הנוכחי','Free conversation with Gemini about all the units in this module','Conversación libre con Gemini sobre todas las unidades de este módulo'],
  ['מבחן מסכם למודול','Module final test','Examen final del módulo'],
  ['20 שאלות מכל היחידות · ציון 75+ פותח את מודול ההמשך.','20 questions from all units. A score of 75+ unlocks the next module.','20 preguntas de todas las unidades. Una nota de 75+ abre el siguiente módulo.'],
  ['מסלול הלמידה שלך','Your learning path','Tu ruta de aprendizaje'],
  ['מסלול יסוד','Foundation path','Ruta base'],
  ['קפיצת מדרגה','Step up','Salto de nivel'],
  ['שטף ואלופים','Fluency and champions','Fluidez y nivel avanzado'],
  ['מסלול שלב','Course stage','Curso etapa'],
  ['הבא בתור','Next up','Siguiente'],
  ['טרם בוצע','Not taken yet','Aún no realizado'],
  ['למבחן','Go to test','Ir al examen'],
  ['📖 הסבר','📖 Explanation','📖 Explicación'],
  ['📚 מילים','📚 Words','📚 Palabras'],
  ['📖 קריאה','📖 Reading','📖 Lectura'],
  ['✏️ תרגול','✏️ Practice','✏️ Práctica'],
  ['💬 שיחה','💬 Conversation','💬 Conversación'],
  ['🎯 מה תדע לעשות','🎯 What you will be able to do','🎯 Lo que sabrás hacer'],
  ['📌 הכללים – בקצרה ולעומק','📌 The rules — short and in depth','📌 Las reglas: en breve y a fondo'],
  ['פתוח תמיד בתרגיל','Always available in practice','Siempre disponible en la práctica'],
  ['⚠️ הטעות הנפוצה:','⚠️ The common mistake:','⚠️ El error más común:'],
  ['💡 עובדה שתדביק אותך','💡 A fact that will stick','💡 Un dato que se te queda'],
  ['▶ לתרגול היחידה','▶ Practice this unit','▶ Practicar la unidad'],
  ['▶ המשך לתרגל','▶ Keep practicing','▶ Seguir practicando'],
  ['📖 הבנת הנקרא של היחידה','📖 Unit reading comprehension','📖 Comprensión lectora de la unidad'],
  ['לחץ 🔊 לשמוע. כל מילה שנפגוש בתרגול נכנסת אוטומטית למעגל החזרות.','Tap 🔊 to listen. Every word you meet in practice joins your review cycle automatically.','Pulsa 🔊 para escuchar. Cada palabra que aparece en la práctica entra automáticamente en tu ciclo de repaso.'],
  ['🃏 כרטיסיות תלת-ממדיות','🃏 3D flashcards','🃏 Tarjetas 3D'],
  ['💬 שיחה שקשורה ליחידה','💬 Conversation for this unit','💬 Conversación de la unidad'],
  ['🎯 איך להפיק הכי הרבה','🎯 How to get the most out of it','🎯 Cómo aprovecharla al máximo'],
  ['▶ פתח שיחה עם','▶ Start a conversation with','▶ Iniciar conversación con'],
  ['▶ שיחה חופשית','▶ Free conversation','▶ Conversación libre'],
  ['לכל התרחישים','All scenarios','Todas las situaciones'],
  ['חזרה למסלול','Back to the course','Volver al curso'],
  ['ענה במשפט שלם – גם אם יש טעויות. המאמנת מתקנת בעדינות.','Answer in a full sentence, even with mistakes. The coach corrects you gently.','Responde con una frase completa, aunque tengas errores. La tutora te corrige con suavidad.'],
  ['לחצי על 💡 רמז אם את תקועה, ועל 🌐 תרגום אם לא הבנת.','Tap 💡 hint if you are stuck, and 🌐 translation if you did not understand.','Pulsa 💡 pista si te bloqueas, y 🌐 traducción si no entendiste.'],
  ['בסוף השיחה תקבלי דוח ומילים חדשות לחזרה.','At the end you get a report and new words to review.','Al final recibes un informe y palabras nuevas para repasar.'],
  ['הושלמו','completed','completadas'],
  ['סיימת את היחידה!','You finished the unit!','¡Terminaste la unidad!'],
  ['המילים נכנסו למעגל החזרה – שם הן יהפכו ליציבות.','The words joined your review cycle, where they become stable.','Las palabras entraron en tu ciclo de repaso, donde se vuelven estables.'],
  ['🔁 לחזרה החכמה','🔁 Smart review','🔁 Repaso inteligente'],
  ['תרגל שוב','Practice again','Practicar otra vez'],
  ['📚 נושא לשוני','📚 Language topic','📚 Tema lingüístico'],
  ['▲ הסתר כלל','▲ Hide rule','▲ Ocultar regla'],
  ['▼ הצג כלל ועזרה','▼ Show rule and help','▼ Mostrar regla y ayuda'],
  ['💡 דוגמה מנחה:','💡 Guiding example:','💡 Ejemplo guía:'],
  ['⚠️ שימי לב:','⚠️ Watch out:','⚠️ Ojo:'],
  ['📖 חזרה על הכללים','📖 Review the rules','📖 Repasar las reglas'],
  ['📚 המילים','📚 The words','📚 Las palabras'],
  ['🎤 הקרא למיקרופון','🎤 Read aloud to the microphone','🎤 Leer en voz alta al micrófono'],
  ['⏹ עצור הקלטה (מאזין…)','⏹ Stop recording (listening…)','⏹ Detener grabación (escuchando…)'],
  ['🔊 האזן לדוגמה','🔊 Listen to the example','🔊 Escuchar el ejemplo'],
  ['ציון הגייה:','Pronunciation score:','Puntuación de pronunciación:'],
  ['💡 טיפים לשיפור ההגייה:','💡 Tips to improve pronunciation:','💡 Consejos para mejorar la pronunciación:'],
  ['🔊 שמע איך הוגים','🔊 Hear the pronunciation','🔊 Escuchar la pronunciación'],
  ['לחץ על 🎤 והקרא את הקטע בקול — תקבל ציון הגייה וטיפים מדויקים לשיפור.','Tap 🎤 and read the passage aloud — you get a pronunciation score and precise tips.','Pulsa 🎤 y lee el texto en voz alta: obtendrás una nota de pronunciación y consejos precisos.'],
  ['📖 שאלות הבנת הנקרא','📖 Reading comprehension questions','📖 Preguntas de comprensión lectora'],
  ['קטע קריאה','Reading passage','Texto de lectura'],
  ['📚 אוצר מילים לקטע','📚 Vocabulary from the passage','📚 Vocabulario del texto'],
  ['שאלות נכונות','correct answers','respuestas correctas'],
  ['דק׳ קריאה','min read','min de lectura'],
  ['לחץ לשמיעה','Tap to listen','Pulsa para escuchar'],
  ['לא נמצא קטע קריאה.','Reading passage not found.','No se encontró el texto.'],
  ['לכל קטעי הקריאה','All reading passages','Todos los textos de lectura'],
  ['✏️ לתרגול המלא של היחידה','✏️ Full unit practice','✏️ Práctica completa de la unidad'],
  ['דלג לתוכן הראשי','Skip to main content','Saltar al contenido principal'],
  ['לימוד קריאה','Learn to read','Aprender a leer'],
  ['כרטיסיות','Flashcards','Tarjetas'],
  ['הרשמה','Sign up','Registrarse'],
  ['נגישות','Accessibility','Accesibilidad'],
  ['מצב תצוגה','Display mode','Modo de pantalla'],
  ['סנכרון','Sync','Sincronización'],
  ['הבנת הנקרא','Reading','Comprensión lectora'],
  ['מורה','Teacher','Docente'],
  ['קריאה','Reading','Lectura'],
  ['תלמיד/ה','Student','Estudiante'],
  ['ימים','days','días'],
  ['מתוך','of','de'],
  ['נכונים','correct','correctas'],
  ['תרגיל','exercise','ejercicio'],
  ['מילות מפתח','key words','palabras clave'],
  ['נותרו','left','quedan'],
  ['שלב','Stage','Etapa'],
  ['מודול','Module','Módulo'],
  ['המשך','Continuation','Continuación'],
  ['פעיל','Active','Activo'],
  ['הושלם','Completed','Completado'],
  ['יחידה','Unit','Unidad'],
  ['🗺️ מסלול הלמידה שלך','🗺️ Your learning path','🗺️ Tu ruta de aprendizaje'],
  ['🎤 חימום קריאה בקול','🎤 Read-aloud warm-up','🎤 Calentamiento de lectura en voz alta'],
  ['קרא בקול את הקטע הקצר לפני התרגילים','Read the short passage aloud before the exercises','Lee el texto corto en voz alta antes de los ejercicios'],
  ['תרגיל הקראה קצר למיקרופון','Short read-aloud exercise with the microphone','Ejercicio corto de lectura en voz alta con el micrófono'],
  ['▼ פתח הקראה','▼ Open read-aloud','▼ Abrir lectura en voz alta'],
  ['▲ הסתר','▲ Hide','▲ Ocultar'],
  ['הסבר היחידה','Unit explanation','Explicación de la unidad'],
  ['שאלת הבנת הנקרא','Reading question','Pregunta de comprensión'],
  ['שאלת מבחן','Test question','Pregunta de examen'],
  ['כרטיס חזרה','Review card','Tarjeta de repaso'],
  ['ביחידה הזו נתרגל שיחה חופשית – ספרי למאמנת מה למדת והשתמש במילים החדשות.','In this unit we practise a free conversation — tell your coach what you learned and use the new words.','En esta unidad practicamos una conversación libre: cuéntale a tu tutora lo que aprendiste y usa las palabras nuevas.'],
  ['שיחה חופשית עם ג׳מיני על','Free conversation with Gemini about','Conversación libre con Gemini sobre'],
  ['הקלד את המילה החסרה','Type the missing word','Escribe la palabra que falta'],
  ['בחר מילים לפי הסדר הנכון…','Pick the words in the right order…','Elige las palabras en el orden correcto…'],
  ['מילה חסרה','missing word','palabra que falta'],
  ['שדה תשובה','Answer field','Campo de respuesta'],
  ['מקלדת:','Keyboard:','Teclado:'],
  ['לבחירה','to choose','para elegir'],
  ['לבדיקה','to check','para comprobar'],
  ['להבא','next','siguiente'],
  ['לרמז','for a hint','para pista'],
  ['ניקוי','Clear','Limpiar'],
  ['השמע','Listen','Escuchar'],
  ['בדיקה','Check','Comprobar'],
  ['רמז','Hint','Pista'],
  ['הכלל','Rule','Regla'],
  ['ציון:','Score:','Nota:'],
  ['רצף','streak','racha'],
  ['🔊 האזנה לקטע','🔊 Listen to the passage','🔊 Escuchar el texto'],
  ['⏹ עצירה','⏹ Stop','⏹ Pausa'],
  ['✨ הדגש מילות מפתח','✨ Highlight key words','✨ Resaltar palabras clave'],
  ['🔤 טקסט מוגדל','🔤 Larger text','🔤 Texto más grande'],
  ['🐢 קצב איטי','🐢 Slow rate','🐢 Ritmo lento'],
  ['▶ קצב רגיל','▶ Normal rate','▶ Ritmo normal'],
  ['⚡ קצב שוטף','⚡ Fast rate','⚡ Ritmo rápido'],
  ['כלי קריאה והאזנה','Reading and listening tools','Herramientas de lectura y audio'],
  ['מילים','words','palabras'],
  // Sidebar, theme and language names (a Spanish learner must never see Hebrew here).
  ['🌍 שפה:','🌍 Language:','🌍 Idioma:'],
  ['החלפת שפת לימוד','Switch learning language','Cambiar idioma de estudio'],
  ['מצב בהיר','Light mode','Modo claro'],['מצב כהה','Dark mode','Modo oscuro'],
  ['שרת','Server','Servidor'],
  ['עברית','Hebrew','Hebreo'],['אנגלית','English','Inglés'],['ספרדית','Spanish','Español'],
  ['צרפתית','French','Francés'],['רוסית','Russian','Ruso'],['ערבית','Arabic','Árabe'],['ערבית מדוברת','Spoken Arabic','Árabe hablado'],
  ['הסבר מלא','Full explanation','Explicación completa'],
  ['לתרגול','To practice','A practicar'],
  ['סוף המסלול','End of the path','Fin del recorrido'],
  ['כל היחידות הושלמו!','All units completed!','¡Todas las unidades completadas!'],
  // Login / password modal
  ['יש לבחור שם משתמש ולהקליד סיסמה.','Choose a username and enter your password.','Elige un usuario e introduce tu contraseña.'],
  ['✨ משתמש חדש? הרשמה ומבדק רמה אישי','✨ New learner? Sign up and take a placement test','✨ ¿Nuevo estudiante? Regístrate y haz la prueba de nivel'],
  ['שם משתמש','Username','Usuario'],
  ['הקלדת סיסמה…','Type your password…','Escribe tu contraseña…'],
  ['אפשרויות נוספות','More options','Más opciones'],
  ['🔑 יצירת סיסמה (פעם ראשונה — ללא קוד)','🔑 Create a password (first time — no code)','🔑 Crear contraseña (primera vez — sin código)'],
  ['📲 שכחתי סיסמה / בקשת איפוס בוואטסאפ','📲 Forgot my password / request a reset on WhatsApp','📲 Olvidé mi contraseña / pedir un reinicio por WhatsApp'],
  ['כניסת מורה / אדמין','Teacher / admin sign in','Acceso de profesor / administrador'],
  ['ההתקדמות והרמה נשמרות בנפרד לכל תלמיד · אפשר ללחוץ Enter לאישור.','Progress and level are saved separately for each learner · press Enter to confirm.','El progreso y el nivel se guardan por separado para cada estudiante · pulsa Enter para confirmar.'],
  ['טוען רשימת תלמידים…','Loading the learner list…','Cargando la lista de estudiantes…'],
  // Practice-card bits and the 3D flashcards page
  ['✨ טריק לזכור:','✨ Memory tip:','✨ Truco para recordar:'],
  ['דקדוק','Grammar','Gramática'],
  ['כרטיסיות מסתובבות ב-3D, טיימר מהיר ומשחק התאמה לכל הרמות','3D flip cards, a quick timer and a matching game for every level','Tarjetas 3D que giran, temporizador rápido y juego de emparejar para todos los niveles'],
  ['🗂️ כרטיסיות 3D','🗂️ 3D cards','🗂️ Tarjetas 3D'],
  ['⏱️ משחק התאמה','⏱️ Matching game','⏱️ Juego de emparejar'],
  ['▶️ אוטומטי','▶️ Auto','▶️ Automático'],['⏸️ עוצר','⏸️ Paused','⏸️ En pausa'],
  ['כרטיס','Card','Tarjeta'],
  ['👆 לחצי כדי להפוך','👆 Tap to flip','👆 Toca para girar'],
  ['🔄 הפוך','🔄 Flip','🔄 Girar'],
  ['תרגום ופירוש','Translation and meaning','Traducción y significado'],
  ['איך הרגשת עם המילה?','How did that word feel?','¿Cómo te sentiste con la palabra?'],
  ['🔴 שוב','🔴 Again','🔴 Otra vez'],['חוזר מיד','Back right away','Vuelve enseguida'],
  ['🟡 קשה','🟡 Hard','🟡 Difícil'],['יום 1','1 day','1 día'],
  ['🟢 טוב','🟢 Good','🟢 Bien'],['3 ימים','3 days','3 días'],
  ['🌟 קל (+5 XP)','🌟 Easy (+5 XP)','🌟 Fácil (+5 XP)'],['יציב','Stable','Estable'],
  ['⏮️ הקודם','⏮️ Previous','⏮️ Anterior'],['הבא ⏭️','Next ⏭️','Siguiente ⏭️'],
  ['💡 רמז','💡 Hint','💡 Pista'],['חופשי','Free','Libre'],
  ['🗑️ שיחה חדשה','🗑️ New conversation','🗑️ Nueva conversación'],
  // Progress page
  ['📈 ההתקדמות שלך','📈 Your progress','📈 Tu progreso'],
  ['לא רק ציונים – תמונת מצב של איך את לומדת, זוכרת ומדברת.','Not just scores — a picture of how you learn, remember and speak.','No solo notas: una foto de cómo aprendes, recuerdas y hablas.'],
  ['🔥 השבוע שלך','🔥 Your week','🔥 Tu semana'],
  ['ימים ברצף','days in a row','días seguidos'],
  ['מוכנות כללית','overall readiness','preparación general'],
  ['📊 פרופיל כישורים','📊 Skills profile','📊 Perfil de habilidades'],
  ['🗺️ יחידות','🗺️ Units','🗺️ Unidades'],
  ['למסלול ←','To the path ←','Al recorrido ←'],
  ['🏅 הישגים','🏅 Achievements','🏅 Logros'],
  ['📝 מבחן מסכם','📝 Final exam','📝 Examen final'],
  ['טרם בוצע','Not taken yet','Aún no realizado'],
  ['נסי שוב','Try again','Inténtalo otra vez'],
  ['התחילי מבחן','Start the exam','Empezar el examen'],
  ['💾 הנתונים והגיבוי','💾 Data and backup','💾 Datos y copia de seguridad'],
  ['⬇️ ייצוא גיבוי','⬇️ Export backup','⬇️ Exportar copia'],
  ['⬆️ ייבוא','⬆️ Import','⬆️ Importar'],
  ['ההתקדמות נשמרת אוטומטית בדפדפן הזה. ליתר ביטחון אפשר לייצא גיבוי או ליצור קישור המשך למכשיר אחר.','Progress is saved automatically in this browser. To be safe you can export a backup or create a link for another device.','El progreso se guarda automáticamente en este navegador. Por seguridad puedes exportar una copia o crear un enlace para otro dispositivo.'],
  ['☁️ ההתקדמות שלך נשמרת ומסונכרנת אוטומטית בענן בין כל המכשירים.','☁️ Your progress is saved and synced automatically in the cloud across all devices.','☁️ Tu progreso se guarda y sincroniza automáticamente en la nube entre todos los dispositivos.'],
  ['יום א׳','Sun','Dom'],['יום ב׳','Mon','Lun'],['יום ג׳','Tue','Mar'],['יום ד׳','Wed','Mié'],
  ['יום ה׳','Thu','Jue'],['יום ו׳','Fri','Vie'],['שבת','Sat','Sáb'],
  ['אוצר מילים','Vocabulary','Vocabulario'],['שמיעה','Listening','Comprensión auditiva'],
  ['הבנת הנקרא','Reading comprehension','Comprensión lectora'],
  ['🎤 דיבור','🎤 Speaking','🎤 Habla'],['💬 שיחה','💬 Conversation','💬 Conversación'],
  // Smart review and coach pages
  ['🔁 חזרה חכמה','🔁 Smart review','🔁 Repaso inteligente'],
  ['אימון AI מותאם אישית','AI training tailored to you','Entrenamiento de IA personalizado'],
  ['תרגול חכם שנבנה מהטעויות והמילים שלך בזמן אמת','Smart practice built from your mistakes and words in real time','Práctica inteligente creada a partir de tus errores y tus palabras en tiempo real'],
  ['כרטיסי זיכרון תלת-ממדיים','3D memory cards','Tarjetas de memoria 3D'],
  ['כרטיסיות מסתובבות 3D, טיימר מהיר ומשחק התאמה','3D flip cards, a quick timer and a matching game','Tarjetas 3D que giran, temporizador rápido y juego de emparejar'],
  ['▶ פתח שיחה','▶ Open conversation','▶ Abrir conversación'],
  ['דיבור והקראה','Speaking and read-aloud','Habla y lectura en voz alta'],
  ['מילים חדשות מהשיחה נכנסות למעגל החזרה.','New words from the conversation join your review cycle.','Las palabras nuevas de la conversación entran en tu ciclo de repaso.'],
  ['המאמנת שלך','Your coach','Tu entrenadora'],
  // Achievements shown on the progress page
  ['מתחמם','Warming up','Calentando'],['10 תשובות','10 answers','10 respuestas'],
  ['20 מילים יציבות','20 mastered words','20 palabras dominadas'],
  ['25 מילים במעגל החזרה','25 words in your review cycle','25 palabras en tu ciclo de repaso'],
  ['60 מילים במעגל החזרה','60 words in your review cycle','60 palabras en tu ciclo de repaso'],
  ['שתי יחידות','Two units','Dos unidades'],['סיום 2 יחידות','Finishing 2 units','Terminar 2 unidades'],
  ['המסלול המלא','The full path','El recorrido completo'],['סיום כל היחידות','Finishing all the units','Terminar todas las unidades'],
  ['שיחה ראשונה','First conversation','Primera conversación'],['שיחת AI ראשונה','First AI chat','Primera charla con IA'],
  ['5 שיחות','5 chats','5 charlas'],['5 שיחות עם המאמנת','5 chats with the coach','5 charlas con la entrenadora'],
  ['50 חזרות','50 reviews','50 repasos'],['50 חזרות חכמות','50 smart reviews','50 repasos inteligentes'],
  ['קול בטוח','Confident voice','Voz segura'],['תרגול דיבור ראשון','First speaking practice','Primera práctica de habla'],
  ['20 שאלות מכל הקורס. בסוף תקבלי ציון ופירוט.','20 questions from the whole course, then a score and a breakdown.','20 preguntas de todo el curso y al final una nota y un desglose.'],
  // Review cycle page
  ['🔁 מעגל החזרה','🔁 Review cycle','🔁 Ciclo de repaso'],
  ['חזרה מרווחת: כל מילה חוזרת בדיוק כשהמוח עומד לשכוח אותה. זה מה שהופך מילה מ"הכרתי" ל"ידעתי".','Spaced review: every word comes back exactly when the brain is about to forget it. That is what turns a word from "I recognised it" into "I knew it".','Repaso espaciado: cada palabra vuelve justo cuando el cerebro está a punto de olvidarla. Eso es lo que convierte una palabra de «la reconocí» a «la sabía».'],
  ['▶ חזרה על החלשות','▶ Review the weak spots','▶ Repasar lo más débil'],
  ['עדיין אין מילים במעגל.','No words in the cycle yet.','Todavía no hay palabras en el ciclo.'],
  ['כשתתרגל יחידה, המילים יופיעו כאן.','When you practice a unit, its words show up here.','Cuando practiques una unidad, sus palabras aparecerán aquí.'],
  ['כשתתרגלי יחידה, המילים יופיעו כאן.','When you practice a unit, its words show up here.','Cuando practiques una unidad, sus palabras aparecerán aquí.'],
  ['פוגש','Meet','Conoces'],['בתרגיל','in practice','en el ejercicio'],
  ['מזהה','Recognise','Reconoces'],['בבחירה','in a choice','en la elección'],
  ['כותב','Write','Escribes'],['מהזיכרון','from memory','de memoria'],
  ['מיישם','Apply','Aplicas'],['בשיחה','in conversation','en la conversación'],
  ['חוזר רחוק','far back','muy atrás'],['חדשות','New','Nuevas'],
  ['כשאת פוגשת מילה שוב אחרי יום, ואז אחרי שלושה, ואז אחרי שבוע – המוח מבין שזה חשוב ושומר אותה. אם מפספסים חזרה, המילה חוזרת מהר יותר. במסלול הזה כל מילה שלך עוברת בין 5 תחנות: פוגשת → מזהה → כותבת → משתמשת → יציב. את לא צריכה לנהל כלום – המערכת מזכירה לך.','When you meet a word again after a day, then three days, then a week, the brain decides it matters and keeps it. If a review is missed, the word comes back sooner. In this path every word passes through 5 stops: meet → recognise → write → use → stable. You do not have to manage anything — the system reminds you.','Cuando vuelves a encontrar una palabra al día siguiente, luego a los tres días y después a la semana, el cerebro entiende que importa y la retiene. Si se salta un repaso, la palabra vuelve antes. En este recorrido cada palabra pasa por 5 etapas: conoces → reconoces → escribes → aplicas → estable. No tienes que gestionar nada: el sistema te avisa.'],
  ['ספרינט 5 דקות','5-minute sprint','Sprint de 5 minutos'],
  ['10 שאלות מעורבות מכל המסלול. תרגול מהיר לכל המוחות.','10 mixed questions from the whole path. A quick workout for every brain.','10 preguntas variadas de todo el recorrido. Práctica rápida para todas las mentes.'],
  ['אוזן חדה','Sharp ear','Oído fino'],['ציד טעויות','Error hunt','Caza de errores'],
  // Coach page
  ['מודל:','Model:','Modelo:'],
  ['הגדרות','Settings','Ajustes'],
  ['אחרי הכניסה, השיחה תשתמש במודל שקבע אביב.','After signing in, the conversation uses the model Aviv chose.','Tras iniciar sesión, la conversación usa el modelo que eligió Aviv.'],
  ['המאמנת המקומית מלמדת, אבל לא מבינה כל משפט.','The local coach teaches, but does not understand every sentence.','La entrenadora local enseña, pero no entiende todas las frases.'],
  ['שיחה אמיתית באנגלית – עם תיקון עדין, הצעות תשובה, תרגום והקראה. בחר/י תרחיש, או דבר/י בחופשיות.','Real conversation in English — with gentle correction, reply suggestions, translation and read-aloud. Pick a scenario, or just start talking.','Conversación real en inglés: correcciones amables, sugerencias de respuesta, traducción y lectura en voz alta. Elige una situación o habla libremente.']
);
const SORTED_UI_TRANSLATIONS=UI_TRANSLATIONS.slice().sort((a,b)=>b[0].length-a[0].length);
function localizedText(value){
  if(typeof value!=='string'||CURRENT_UI_LANGUAGE==='he') return value;
  let localized=value;
  localized=localized.replace(/יחידה (\d+) · ([A-Z0-9+]+)/g,(_,n,level)=>`Unit ${n} · ${level}`);
  localized=localized.replace(/(\d+) מתוך (\d+) · (\d+) נכונות/g,'$1 of $2 · $3 correct');
  localized=localized.replace(/(\d+) מתוך (\d+) נכונות/g,'$1 of $2 correct');
  localized=localized.replace(/(\d+) יחידות/g,'$1 units').replace(/(\d+) עולמות/g,'$1 scenarios');
  if(CURRENT_UI_LANGUAGE==='es'){
    localized=localized.replace(/Unit (\d+) · ([A-Z0-9+]+)/g,'Unidad $1 · $2');
    localized=localized.replace(/(\d+) units/g,'$1 unidades').replace(/(\d+) scenarios/g,'$1 situaciones');
    localized=localized.replace(/(\d+) of (\d+) · (\d+) correct/g,'$1 de $2 · $3 correctas');
    localized=localized.replace(/(\d+) of (\d+) correct/g,'$1 de $2 correctas');
    localized=localized.replace(/(\d+)% דיוק · (\d+) תשובות · (\d+) שיא רצף נכון/g,'$1% de precisión · $2 respuestas · $3 mejor racha');
    localized=localized.replace(/עוד (\d+) XP לרמה (\d+)/g,'Faltan $1 XP para el nivel $2');
    localized=localized.replace(/· רמה ([A-Z0-9+]+)/g,'· Nivel $1');
    localized=localized.replace(/רמה (\d+)/g,'Nivel $1');
  }
  /* Exact phrases are translated first, so number+noun patterns run afterwards
     and never break a full-sentence match. */
  let result=SORTED_UI_TRANSLATIONS
    .reduce((text,[he,english,spanish])=>{
      const replacement=CURRENT_UI_LANGUAGE==='es'?spanish:english;
      const escaped=he.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const pattern=/[\s]/.test(he)
        ?new RegExp(escaped,'g')
        :new RegExp(`(^|[^\\u0590-\\u05FF])${escaped}(?=$|[^\\u0590-\\u05FF])`,'g');
      return text.replace(pattern,(match,prefix)=>replacement+(/\s/.test(he)?'':prefix||''));
    },localized);
  if(CURRENT_UI_LANGUAGE==='es'){
    result=result.replace(/(\d+) questions/,'$1 preguntas');
    result=result.replace(/(\d+) מילים/g,'$1 palabras').replace(/(\d+) תרגילים/g,'$1 ejercicios');
    result=result.replace(/נותרו (\d+)/g,'quedan $1');
  }
  return result;
}
let ADMIN_STUDENTS=null;
let ADMIN_RESET_CODES={};
let ADMIN_CURRICULUM_BUSY={};
let ADMIN_LOADING=false;
let ADMIN_ERROR='';
let ADMIN_AI_MODELS=null;
let ADMIN_AI_BUSY=false;
let ADMIN_AI_ERROR='';
let PUBLIC_AI_STATUS={enabled:false,label:'מאמנת AI'};
const MASCULINE_UI_PHRASES=[
  ['ברוכה הבאה','ברוך הבא'],
  ['תמשיכי כך','תמשיך כך'],
  ['תראי למעלה','תראה למעלה'],
  ['בואי נתרגל','בוא נתרגל'],
  ['את לומדת, זוכרת ומדברת','אתה לומד, זוכר ומדבר'],
  ['מוכנה – את מדברת ובוטחת','מוכן – אתה מדבר ובוטח'],
  ['רק אם את רוצה','רק אם אתה רוצה'],
  ['אני אוהבת שאת שואלת','אני אוהב שאתה שואל'],
  ['את לא צריכה','אתה לא צריך'],
  ['את תקועה','אתה תקוע'],
  ['את מזהה','אתה מזהה'],
  ['כשאת פוגשת','כשאתה פוגש'],
  ['שאת חושבת','שאתה חושב'],
  ['שאת שואלת','שאתה שואל'],
  ['את/ה הופכ/ת ליותר שוטפ/ת','אתה הופך ליותר שוטף'],
  ['את/ה נהנה/נהנית','אתה נהנה'],
  ['את/ה יכול/ה','אתה יכול'],
  ['מסכים/מסכימה','מסכים'],
  ['תן/תני','תן'],
  ['שלו/ה','שלו'],
  ['תראה/י','תראה'],
  ['תמשיכ/י','תמשיך'],
  ['תתרגל/י','תתרגל'],
  ['תרגל/י','תרגל'],
  ['שוחח/י','שוחח'],
  ['בחר/י','בחר'],
  ['שמע/י','שמע'],
  ['תוכל/י','תוכל'],
  ['יכול/ה','יכול'],
  ['נוסע/ת','נוסע'],
  ['סקרן / סקרנית','סקרן'],
  ['יצירתי / יצירתית','יצירתי'],
  ['מתרגשת / נרגש','נרגש'],
  ['הגיבור/ה הגיב/ה','הגיבור הגיב'],
  ['🎧 מקשיבה…','🎧 מקשיב…'],
  ['התלמידה','התלמיד'],
  ['תלמידה','תלמיד'],
  ['אלופה','אלוף'],
  ['מוכנה','מוכן'],
  ['תקועה','תקוע'],
  ['את לומדת','אתה לומד'],
  ['את מתאמנת','אתה מתאמן'],
  ['את רוקדת','אתה רוקד'],
  ['את מדברת','אתה מדבר'],
  ['את מתקדמת','אתה מתקדם'],
  ['את מוכנה','אתה מוכן'],
  ['את עושה','אתה עושה'],
  ['את יודעת','אתה יודע'],
  ['את אוהבת','אתה אוהב'],
  ['את יכולה','אתה יכול'],
  ['את רוצה','אתה רוצה'],
  ['את צריכה','אתה צריך'],
  ['את משתמשת','אתה משתמש'],
  ['את מרגישה','אתה מרגיש'],
  ['את חושבת','אתה חושב'],
  ['את שואלת','אתה שואל'],
  ['את בוחרת','אתה בוחר'],
  ['את מבקרת','אתה מבקר'],
  ['את מתכוונת','אתה מתכוון'],
  ['את הולכת','אתה הולך'],
  ['אני לומדת','אני לומד'],
  ['אני מתאמנת','אני מתאמן'],
  ['אני רוקדת','אני רוקד'],
  ['אני מחייכת','אני מחייך'],
  ['אני מקשיבה','אני מקשיב'],
  ['אני מוכנה','אני מוכן'],
  ['אני מתכוונת','אני מתכוון'],
  ['אני הולכת','אני הולך'],
  ['אני מסכימה','אני מסכים'],
  ['אני מעדיפה','אני מעדיף'],
  ['אני מתרגשת','אני מתרגש'],
  ['אנחנו יכולות','אנחנו יכולים'],
  ['אנחנו מוחאות','אנחנו מוחאים'],
  ['אנחנו נפגשות','אנחנו נפגשים'],
  ['אנחנו רוקדות','אנחנו רוקדים'],
  ['אנחנו מתאמנות','אנחנו מתאמנים'],
  ['אנחנו יודעות','אנחנו יודעים'],
  ['אנחנו אוהבות','אנחנו אוהבים'],
  ['אם תמשיכי','אם תמשיך'],
  ['אם תוכלי','אם תוכל'],
  ['מה תוכלי','מה תוכל'],
  ['לפני שתצאי','לפני שתצא'],
  ['לא כדאי שתשכחי','לא כדאי שתשכח'],
  ['פוגשת','פוגש'],
  ['כותבת','כותב'],
  ['משתמשת','משתמש'],
  ['זוכרת','זוכר'],
  ['בוטחת','בוטח'],
  ['בחרי','בחר'],
  ['ובחרי','ובחר'],
  ['כתבי','כתוב'],
  ['וכתבי','וכתוב'],
  ['התחילי','התחל'],
  ['המשיכי','המשך'],
  ['השלימי','השלם'],
  ['תרגמי','תרגם'],
  ['הזיני','הזן'],
  ['הקלידי','הקלד'],
  ['לחצי','לחץ'],
  ['נסי','נסה'],
  ['ונסי','ונסה'],
  ['קחי','קח'],
  ['שימי','שים'],
  ['דברי','דבר'],
  ['חזרי','חזור'],
  ['בדקי','בדוק'],
  ['העבירי','העבר'],
  ['הגדירי','הגדר'],
  ['התחברי','התחבר'],
  ['היכנסי','היכנס'],
  ['פני','פנה'],
  ['ופני','ופנה'],
  ['תמשיכי','תמשיך'],
  ['תראי','תראה'],
  ['ספרי','ספר'],
  ['קבלי','קבל'],
  ['וקבלי','וקבל'],
  ['תקבלי','תקבל'],
  ['הקשיבי','הקשב'],
  ['אמרי','אמור'],
  ['שמעי','שמע'],
  ['קראי','קרא'],
  ['האזיני','האזן'],
  ['עני','ענה'],
  ['שאלי','שאל'],
  ['ושאלי','ושאל'],
  ['שלחי','שלח'],
  ['הוסיפי','הוסף'],
  ['המתיני','המתן'],
  ['בקשי','בקש'],
  ['הדביקי','הדבק'],
  ['סדרי','סדר'],
  ['תכנני','תכנן'],
  ['שחקי','שחק'],
  ['לכי','לך'],
  ['שמרי','שמור'],
  ['דמייני','דמיין'],
  ['סיימי','סיים'],
  ['סמני','סמן'],
  ['תרגלי','תרגל'],
  ['ותתרגלי','ותתרגל'],
  ['זהי','זהה'],
  ['אשרי','אשר'],
  ['סגרי','סגור'],
  ['פתחי','פתח'],
  ['בואי','בוא'],
  ['תרצי','תרצה'],
  ['צריכה','צריך'],
  ['תני','תן'],
  ['עלייך','עליך'],
  ['בעינייך','בעיניך'],
  ['אלייך','אליך']
];
const MASCULINE_CURRICULUM_PHRASES=[
  ['מכירות חברות חדשות','מכירים חברים חדשים'],
  ['מה אני יודעת ואוהבת לעשות','מה אני יודע ואוהב לעשות'],
  ['לומדות לספר מה את יודעת לעשות','לומדים לספר מה אתה יודע לעשות'],
  ['לומדות לספר','לומדים לספר'],
  ['מה את יודעת','מה אתה יודע'],
  ['עכשיו לומדות','עכשיו לומדים'],
  ['לומדות לשאול','לומדים לשאול'],
  ['לומדות מתי','לומדים מתי'],
  ['את כבר יודעת','אתה כבר יודע'],
  ['את ודנה חברות','אתה ודנה חברים'],
  ['האם את רקדנית','האם אתה רקדן'],
  ['מי החברה הכי טובה שלך','מי החבר הכי טוב שלך'],
  ['החברה הכי טובה שלי','החבר הכי טוב שלי'],
  ['החברות שלי','החברים שלי'],
  ['החברה שלי','החבר שלי'],
  ['חברה / חבר','חבר'],
  ['חברה טובה','חבר טוב'],
  ['חברות חדשות','חברים חדשים'],
  ['חברות טובות','חברים טובים'],
  ['אדיבה','אדיב'],
  ['נחמדה','נחמד'],
  ['מצחיקה','מצחיק'],
  ['להכיר חברות חדשות','להכיר חברים חדשים'],
  ['חברה חדשה','חבר חדש'],
  ['חברות','חברים'],
  ['רקדנית ראשית','רקדן ראשי'],
  ['רקדנית מקצועית','רקדן מקצועי'],
  ['רקדניות מקצועיות','רקדנים מקצועיים'],
  ['רקדניות','רקדנים'],
  ['רקדנית','רקדן'],
  ['את יודעת','אתה יודע'],
  ['את אוהבת','אתה אוהב'],
  ['את יכולה','אתה יכול'],
  ['את רוצה','אתה רוצה'],
  ['את צריכה','אתה צריך'],
  ['את בוחרת','אתה בוחר'],
  ['את עושה','אתה עושה'],
  ['את לומדת','אתה לומד'],
  ['את מתאמנת','אתה מתאמן'],
  ['את רוקדת','אתה רוקד'],
  ['את מרגישה','אתה מרגיש'],
  ['את משתמשת','אתה משתמש'],
  ['את מדברת','אתה מדבר'],
  ['את מתקדמת','אתה מתקדם'],
  ['את מוכנה','אתה מוכן'],
  ['יכולה / יודעת','יכול / יודע'],
  ['כשאת ','כשאתה '],
  ['איך שאת ','איך שאתה '],
  ['אני אוהבת','אני אוהב'],
  ['אני יודעת','אני יודע'],
  ['אני מחזיקה','אני מחזיק'],
  ['אני מתאמנת','אני מתאמן'],
  ['אני רוקדת','אני רוקד'],
  ['אנחנו יודעות','אנחנו יודעים'],
  ['אנחנו אוהבות','אנחנו אוהבים'],
  ['אנחנו יכולות','אנחנו יכולים'],
  ['אנחנו מוחאות','אנחנו מוחאים'],
  ['אנחנו נפגשות','אנחנו נפגשים'],
  ['אנחנו רוקדות','אנחנו רוקדים'],
  ['אנחנו מתאמנות','אנחנו מתאמנים'],
  ['אנחנו מחייכות','אנחנו מחייכים'],
  ['אנחנו מקשיבות','אנחנו מקשיבים']
];
function compileMasculineRules(phrases){
  return phrases.map(([feminine,masculine])=>{
    const escaped=feminine.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const startsHe=/^[\u0590-\u05FF]/.test(feminine);
    const endsHe=/[\u0590-\u05FF]$/.test(feminine);
    const pattern=(startsHe?'(^|[^\\u0590-\\u05FF])':'')+escaped+(endsHe?'(?=$|[^\\u0590-\\u05FF])':'');
    return {re:new RegExp(pattern,'g'),startsHe,masculine};
  });
}
const COMPILED_MASCULINE_UI=compileMasculineRules(MASCULINE_UI_PHRASES);
const COMPILED_MASCULINE_CURRICULUM=compileMasculineRules(MASCULINE_CURRICULUM_PHRASES);
function applyMasculineRules(value,rules){
  if(typeof value!=='string') return value;
  return rules.reduce((text,{re,startsHe,masculine})=>
    startsHe
      ? text.replace(re,(_,prefix)=>(prefix||'')+masculine)
      : text.replace(re,masculine),
    value);
}
function masculineHebrew(value){
  return applyMasculineRules(value,COMPILED_MASCULINE_UI);
}
function masculineCurriculumText(value){
  return applyMasculineRules(applyMasculineRules(value,COMPILED_MASCULINE_UI),COMPILED_MASCULINE_CURRICULUM);
}
function masculineCurriculum(value){
  if(typeof value==='string') return masculineCurriculumText(value);
  if(Array.isArray(value)) return value.map(masculineCurriculum);
  if(value&&typeof value==='object'){
    return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,masculineCurriculum(item)]));
  }
  return value;
}
function currentHebrewGender(){
  return parts()[0]==='admin'?'male':CURRENT_LEARNER_GENDER;
}

/* ================= Hebrew → Spanish transliteration (learners who can't read Hebrew yet) ================= */
/* Yuli learns Hebrew with a Spanish interface. Until she reads Hebrew letters, every Hebrew word in her
   Hebrew course is displayed in a Spanish-friendly phonetic transliteration instead of Hebrew script.
   The alef-bet module (#/alefbet) teaches the letters separately. */
const HE_TRANSLIT_WORDS={
  'אני':'aní','אתה':'ata','את':'at','אנחנו':'anajnu','הוא':'hu','היא':'hi','הן':'hen','הם':'hem',
  'שלי':'shelí','שלך':'sheljá','שלו':'sheló','שלה':'shelá','שלנו':'shelánu','לך':'lejá','לי':'li','לנו':'lánu','לכם':'lajém',
  'זה':'ze','זאת':'zot','הזה':'ha-ze','הזאת':'ha-zot','מה':'ma','מי':'mi','איפה':'efó','מתי':'matái','כמה':'kama',
  'איזה':'éize','איזו':'éizo','כן':'ken','לא':'lo','גם':'gam','עוד':'od','שוב':'shuv','כל':'kol','קצת':'ktzat','מאוד':'meod',
  'אחד':'ejad','אפשר':'efshar','יש':'yesh','אין':'ein','עם':'im','על':'al','עד':'ad','כי':'ki','של':'shel','ליד':'leyad','אחר':'ajar',
  'עכשיו':'ajsháv','היום':'hayom','מחר':'majar','אתמול':'etmól',
  'טוב':'tov','טובה':'tová','שמח':'saméaj','שמחה':'smeja','שמחים':'smejim','יפה':'yafé','יפות':'yafót',
  'חדש':'jadash','חדשה':'jadashá','חדשים':'jadashim','גדול':'gadól','גדולה':'gdolá','קטן':'katán','קטנה':'ktaná',
  'נהדר':'nehedár','נהדרת':'nehedéret','מצוין':'metzuyán','מצוינת':'metzuyénet','מיוחד':'meyujád','המיוחדת':'ha-meyujédet',
  'מודרני':'moderní','המודרני':'ha-moderní','יומיומית':'yomyomít','חשובה':'jashuvá','מעניינת':'meanyénet','מוצלחת':'motzlájat',
  'יצירתיים':'yetziratiyim','נפלא':'niflá','נכון':'najón','נוח':'nóaj','אלגנטי':'eleganí','שקט':'shakét','עתיק':'atík',
  'מדהימה':'madhimá','בריא':'barí','מתוק':'matók','טרי':'tarí','טעים':'taím','טעימה':'teimá','קרים':'karim','חם':'jam',
  'מואר':'muár','פתוחה':'ptujá','שבע':'shéva','ראשון':'rishón','אחרון':'ajarón','מרוצה':'merutzá',
  'שלום':'shalom','נעים':'naím','תודה':'todá','רבה':'rabá','בבקשה':'bevakashá','סליחה':'slijá','בוקר':'bóker','ערב':'érev','לילה':'láyla',
  'יום':'yom','שבוע':'shavúa','שעה':'shaá','קפה':'kafé','הקפה':'ha-kafé','תה':'té','מים':'máyim','כוס':'kos','אוכל':'ójel',
  'מטבח':'mitbaj','המטבח':'ha-mitbaj','במטבח':'ba-mitbaj','חשבון':'jeshbón','לחם':'léjem','עוגה':'ugá','העוגה':'ha-ugá',
  'לימון':'limón','סוכר':'súkar','חלב':'jálav','שקדים':'shkedím','מתכון':'matkón','תנור':'tanúr',
  'בית':'beit','בבית':'ba-báyit','הבית':'ha-báyit','בניין':'binyán','הבניין':'ha-binyán','אדריכלות':'adrijalut',
  'האדריכלות':'ha-adrijalut','באדריכלות':'ba-adrijalut','אופנה':'ofná','האופנה':'ha-ofná','עיצוב':'itzuv','העיצוב':'ha-itzuv',
  'רחוב':'rejov','הרחוב':'ha-rejov','ברחוב':'ba-rejov','חנות':'janut','החנות':'ha-janut','לחנות':'la-janut',
  'עבודה':'avodá','עסקים':'asakim','בעסקים':'ba-asakim','פגישה':'pgishá','הפגישה':'ha-pgishá','פגישת':'pgishát',
  'רעיון':'raayón','רעיונות':'raayonót','פרויקט':'proyékt','הפרויקט':'ha-proyékt','משרד':'misrád','במשרד':'ba-misrád',
  'שותפה':'shutafá','השותפה':'ha-shutafá','חברה':'javerá','החברה':'ha-javerá','חברים':'javerim','לחברים':'la-javerim',
  'עברית':'ivrit','העברית':'ha-ivrit','בעברית':'be-ivrit','ספרדית':'sfaradít','אנגלית':'anglít','שפה':'safá','השפה':'ha-safá',
  'עיר':'ir','העיר':'ha-ir','הלבנה':'ha-levaná','שם':'shem','שמי':'shmí','בשם':'be-shem','סיומת':'siyómet','אהבה':'ahavá',
  'באהבה':'be-ahavá','תחום':'tjum','בתחום':'bi-tjum','הבתים':'ha-batim','הישנים':'ha-yeshanim','המרפסות':'ha-mirpasót',
  'היפות':'ha-yafót','הנחה':'hanajá','שמלה':'simlá','השמלה':'ha-simlá','מעיל':'meíl','טיול':'tiyúl','הצהריים':'ha-tzohoráyim',
  'המקום':'ha-makóm','העזרה':'ha-ezrá','הסלט':'ha-salát','שבת':'shabát','בשבת':'be-Shabát','אביב':'avív','תל':'Tel',
  'נועה':'Noa','תמר':'Tamar','דנה':'Dana','יולי':'Yuli','ליולי':'le-Yuli','כיף':'kef','זמן':'zman','מקום':'makóm',
  'שלומך':'shlomej','איך':'ej','היי':'hey','לה':'la','בבוקר':'ba-bóker','הפוך':'hafúj','למלצר':'la-meltzár',
  'המלצר':'ha-meltzár','מהתנור':'me-ha-tanúr','וואו':'vau','בנווה':'be-Nevé','צדק':'Tzédek','עולה':'olá',
  'המוכרת':'ha-mojéret','עליה':'aléha','מדברים':'medabrim','בעשר':'ba-éser','יושבות':'yoshvót','יחד':'yájad',
  'רוצה':'rotzá','אוהבת':'ohévet','עובדת':'ovédet','מדברת':'medabéret','כותבת':'kotévet','לבשל':'levashel','לכתוב':'likhtóv',
  'לדבר':'ledabér','לעבוד':'laavód','לאהוב':'leehóv','ללמוד':'lilmod','להזמין':'lehazmín','להיות':'lihyót',
  'להיכנס':'lehikanés','לראות':'lirót','להיפגש':'lehipagésh','לפגוש':'lifgósh','לדעת':'ladáat','מתחילה':'matjilá',
  'אומרת':'oméret','אומר':'omér','עונה':'oná','ואומרת':'ve-oméret','ועונה':'ve-oná','מחייכת':'mejayéjet','פוגשת':'pogéshet',
  'דוברת':'dovéret','נכנסת':'nijníset','טועמת':'toémet','מסתכלת':'mistakélet','מטיילת':'metayélet','רואה':'roá',
  'שואלת':'shoélet','ושואלת':'ve-shoélet','מתעניינת':'mitanyénet','שמעתי':'shamáti','קניתי':'kaníti','נתחיל':'natjíl',
  'נדבר':'nedabér','נפגש':'nifgásh','ניפגש':'nifgásh','נשמע':'nishmá','בואי':'bói','שיהיה':'she-yihyé','להתראות':'lehitraót',
  'ישנת':'yashánt','ברוכה':'brujá','הבאה':'ha-baá','אבא':'abá','אמא':'imá',
  'ועיצוב':'ve-itzuv','ואופנה':'ve-ofná','ושיחה':'ve-sijá','ויזמות':'ve-yazmút','ומדברות':'u-medabrót','וכוס':'ve-kos',
  'ועוגת':'ve-ugát','ונעים':'ve-naím','וקצת':'ve-ktzat','וטרי':'ve-tarí','וחם':'ve-jám','והמטבח':'ve-ha-mitbaj',
  'ויש':'ve-yesh','ואדריכלות':'ve-adrijalut','ואני':'ve-aní','וגדול':'ve-gadól',
  'ה':'ha','ו':'ve','ב':'be','ל':'le','מ':'me','ש':'she','כ':'ke','־ת':'et'
};
const HE_TRANSLIT_LETTERS={'א':'','ב':'b','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'j','ט':'t','י':'y','כ':'k','ך':'k','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פ':'p','ף':'f','צ':'tz','ץ':'tz','ק':'k','ר':'r','ש':'sh','ת':'t'};
const HE_TRANSLIT_PREFIXES=[['ו','ve-'],['ב','be-'],['ל','le-'],['מ','me-'],['ה','ha-'],['ש','she-'],['כ','ke-']];
function heTranslitSpell(word){
  const chars=[...String(word||'')];
  let out='';
  chars.forEach((ch,index)=>{
    const letter=HE_TRANSLIT_LETTERS[ch];
    if(letter===undefined){ out+=ch; return; }
    const atEnd=index===chars.length-1;
    if(ch==='ו'||ch==='י'){
      if(/[a-z]$/.test(out)){ out+=ch==='ו'?'o':'i'; return; }
    }
    if(ch==='ה'&&atEnd){ out+='a'; return; }
    if(letter && /[bcdfghjklmnpqrstvwxz]$/.test(out)) out+='a';
    out+=letter;
  });
  return out;
}
function heTranslitWord(raw){
  const cleaned=String(raw||'').replace(/[\u0591-\u05C7]/g,'').replace(/[\u05BE\u05F3\u05F4]/g,'');
  if(!cleaned) return '';
  if(HE_TRANSLIT_WORDS[cleaned]) return HE_TRANSLIT_WORDS[cleaned];
  if(cleaned.length>2){
    for(const [prefix,latin] of HE_TRANSLIT_PREFIXES){
      if(cleaned[0]!==prefix) continue;
      const rest=cleaned.slice(1);
      if(HE_TRANSLIT_WORDS[rest]) return latin+HE_TRANSLIT_WORDS[rest];
    }
  }
  return heTranslitSpell(cleaned);
}
function heTranslitText(value){
  if(typeof value!=='string'||!/[\u0590-\u05FF]/.test(value)) return value;
  return value
    .replace(/[\u0590-\u05FF][\u0590-\u05FF\u05B0-\u05C7\u05BE\u05F3\u05F4]*/g,run=>heTranslitWord(run))
    .replace(/(^|[.!?]\s+|\n\s*)([a-záéíóúñü])/g,(match,prefix,letter)=>prefix+letter.toUpperCase());
}
/* Hebrew words stay in the exercises, the word bank, the readings and the chat scenarios —
   only the interface and the explanations are transliterated/translated. */
const HEBREW_CONTENT_KEYS=new Set(['words','reading','exercises','grammar','scenario','opening','openingHe','startWords','steps','more']);
function heTranslitDeep(value){
  if(typeof value==='string') return heTranslitText(value);
  if(Array.isArray(value)) return value.map(heTranslitDeep);
  if(value&&typeof value==='object'){
    return Object.fromEntries(Object.entries(value).map(([key,item])=>{
      if(key==='pron') return [key,''];
      if(HEBREW_CONTENT_KEYS.has(key)) return [key,JSON.parse(JSON.stringify(item))];
      return [key,heTranslitDeep(item)];
    }));
  }
  return value;
}
function needsHebrewTranslit(){
  return CURRENT_UI_LANGUAGE!=='he' && (CURRENT_LEARNER_PROFILE?.learningLanguage||'')==='Hebrew';
}
function heForLearner(value){
  return needsHebrewTranslit()?heTranslitText(value):value;
}
function looksFrenchText(text){
  const s=String(text||'');
  if(!/[A-Za-z\u00C0-\u024F]/.test(s)) return false;
  // Strong French signals only (ç, œ, ë, ï, ù, û, ê, î, ô, â, è, à) so Spanish/Portuguese are not misread.
  if(/[\u00E7\u00C7\u0153\u0152\u00EB\u00EF\u00F9\u00FB\u00EA\u00EE\u00F4\u00E2\u00E8\u00E0]/i.test(s)) return true;
  const words=s.toLowerCase().replace(/[^a-z\u00C0-\u024F' ]/g,' ').split(/\s+/).filter(Boolean);
  if(words.length<2) return false;
  const fr=['je','tu','il','elle','nous','vous','ils','elles','bonjour','salut','merci','suis','sommes','etes','sont','avec','pour','dans','les','des','une','un','le','la','et','pas','que','qui','quoi','mon','ma','mes','ton','ta','tes','votre','vos','notre','ce','cette','ces','aujourd','hui','demain','hier','tres','bien','oui','non','plait','comment','pourquoi','quand','ou','mais','aussi','beaucoup','toujours','jamais','fais','fait','faire','aller','vais','va','habite','parle','parler','appelle','appeler','mange','manger','aime','aimer','voudrais','peux','peut','pouvez','avez','avons'];
  const hits=words.filter(w=>fr.includes(w)).length;
  // Require clear French signal: at least 2 French words (or 1 when the sentence is short)
  return hits>=2 || (words.length<=3 && hits>=1);
}
function speechLocaleForText(text){
  if(/[\u0400-\u04FF]/.test(String(text||''))) return 'ru-RU';
  if((CURRENT_LEARNER_PROFILE?.learningLanguage||'').toLowerCase().startsWith('french')) return 'fr-FR';
  if((CURRENT_LEARNER_PROFILE?.learningLanguage||'')==='Hebrew' && !/[\u0590-\u05FF]/.test(String(text||''))) return 'es-ES';
  const baseLocale=learningSpeechLocale();
  if(baseLocale==='en-US' && looksFrenchText(text)) return 'fr-FR';
  return baseLocale;
}
const PERSONALIZED_TEXT_SOURCE=new WeakMap();
const PERSONALIZED_ATTRIBUTE_SOURCE=new WeakMap();
function personalizeVisibleText(root=document.body){
  if(!root) return;
  const translateAttributes=['aria-label','title','placeholder','alt'];
  const visit=(node)=>{
    if(node.nodeType===Node.TEXT_NODE){
      /* Exercise, word and reading content keeps the target language untouched. */
      if(node.parentElement&&node.parentElement.closest('[data-no-i18n]')) return;
      const current=node.nodeValue;
      const previous=PERSONALIZED_TEXT_SOURCE.get(node);
      const source=previous&&previous.displayed===current?previous.original:current;
      const text=CURRENT_UI_LANGUAGE==='he'
        ?(currentHebrewGender()==='male'?masculineHebrew(source):source)
        :localizedText(source);
      PERSONALIZED_TEXT_SOURCE.set(node,{original:source,displayed:text});
      if(text!==current) node.nodeValue=text;
      return;
    }
    if(node.nodeType===Node.ELEMENT_NODE){
      if(node.closest('[data-no-i18n]')) return;
      let attributeSources=PERSONALIZED_ATTRIBUTE_SOURCE.get(node);
      if(!attributeSources){ attributeSources=new Map(); PERSONALIZED_ATTRIBUTE_SOURCE.set(node,attributeSources); }
      translateAttributes.forEach(attribute=>{
        const value=node.getAttribute(attribute);
        if(!value) return;
        const previous=attributeSources.get(attribute);
        const source=previous&&previous.displayed===value?previous.original:value;
        const text=CURRENT_UI_LANGUAGE==='he'
          ?(currentHebrewGender()==='male'?masculineHebrew(source):source)
          :localizedText(source);
        attributeSources.set(attribute,{original:source,displayed:text});
        if(text!==value) node.setAttribute(attribute,text);
      });
      if(['SCRIPT','STYLE','TEXTAREA'].includes(node.tagName)) return;
    }
    node.childNodes?.forEach(visit);
  };
  visit(root);
}
function watchPersonalizedText(){
  if(!window.MutationObserver||!document.body) return;
  const observer=new MutationObserver(records=>{
    records.forEach(record=>{
      if(record.type==='characterData') personalizeVisibleText(record.target);
      else if(record.type==='attributes') personalizeVisibleText(record.target);
      else record.addedNodes.forEach(personalizeVisibleText);
    });
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
}
const TEACHER_CONTACT_PATH='/api/contact/teacher';
function whatsappResetUrl(username){
  // The teacher's number stays on the server; this hits a redirect endpoint.
  return `${TEACHER_CONTACT_PATH}?username=${encodeURIComponent(username||'')}`;
}
function refreshWhatsAppLinks(root=document){
  root.querySelectorAll('[data-whatsapp-reset]').forEach(link=>{
    const url=whatsappResetUrl(link.dataset.username||'');
    link.href=url||'#';
    link.setAttribute('aria-disabled',url?'false':'true');
  });
}
function setStudentIdentity(account){
  if(!account) return;
  const name=account.displayName||account.username||'תלמיד';
  const gender=account.gender==='male'?'male':'female';
  const genderChanged=CURRENT_LEARNER_GENDER!==gender;
  CURRENT_LEARNER_GENDER=gender;
  CURRENT_UI_LANGUAGE=account.uiLanguage||'he';
  CURRENT_LEARNER_PROFILE={
    id:account.id||account.key||'',
    gender,
    interests:Array.isArray(account.interests)?account.interests:[],
    level:account.level||'A1',
    targetLevel:account.targetLevel||account.level||'A1',
    levelStage:account.levelStage||'',
    moduleStage:Math.max(1,Number(account.moduleStage)||1),
    uiLanguage:CURRENT_UI_LANGUAGE,
    learningLanguage:account.learningLanguage||'English',
    nativeLanguage:account.nativeLanguage||'Hebrew'
  };
  document.documentElement.lang=CURRENT_UI_LANGUAGE;
  document.documentElement.dir=CURRENT_UI_LANGUAGE==='he'?'rtl':'ltr';
  document.title=`Lamdaa – ${name}`;
  const brand=$('#app-name'); if(brand) brand.textContent=`Lamdaa · ${name}`;
  applyStudentTheme(account);
  S.name=name;
  S.settings.level=account.level||S.settings.level||'A1';
  updateHeader();
  personalizeVisibleText(document.body);
  return genderChanged;
}
function applyStudentTheme(account){
  if(!account){
    delete document.documentElement.dataset.theme;
    $$('.sidebar-user .avatar').forEach(el=>el.textContent='✨');
    return;
  }
  const u = account.username || '';
  const k = account.key || account.id || '';
  const interests = Array.isArray(account.interests) ? account.interests : [];
  let theme = '', icon = '✨';

  if(u === 'הדר' || k === 'HADAR'){
    theme = 'hadar'; icon = '🌍';
  }else if(u === 'בארי' || k === 'BARRY' || interests.some(i => typeof i === 'string' && (i.includes('כדורגל') || i.includes('ספורט')))){
    theme = 'barry'; icon = '⚽';
  }else if(interests.some(i => typeof i === 'string' && (i.includes('מדע') || i.includes('חלל')))){
    theme = 'hadar'; icon = '🚀';
  }else if(interests.some(i => typeof i === 'string' && i.includes('גיימינג'))){
    theme = 'barry'; icon = '🎮';
  }else if(interests.some(i => typeof i === 'string' && (i.includes('חיות') || i.includes('טבע')))){
    theme = 'maayan'; icon = '🐾';
  }else if(u === 'מעיין' || k === 'MAAYAN' || interests.some(i => typeof i === 'string' && i.includes('פוקימון'))){
    theme = 'maayan'; icon = '⚡';
  }else if(u === 'יולי' || k === 'YULI' || account.uiLanguage === 'es'){
    theme = 'yuli'; icon = '✨';
  }else if(u === 'אביב' || k === 'AVIV' || account.learningLanguage === 'French'){
    theme = 'aviv'; icon = '🗼';
  }else if(u === 'מיה' || k === 'MIA' || interests.some(i => typeof i === 'string' && i.includes('אמנות'))){
    theme = 'mia'; icon = '🎨';
  }else if(u === 'גפן' || k === 'GEFEN' || u === 'שקד' || k === 'SHAKED' || interests.some(i => typeof i === 'string' && i.includes('ריקוד'))){
    theme = ''; icon = '💃';
  }

  if(theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;

  $$('.sidebar-user .avatar').forEach(el=>el.textContent=icon);
}
function clearStudentIdentity(){
  CURRENT_LEARNER_GENDER='female';
  CURRENT_UI_LANGUAGE='he';
  CURRENT_LEARNER_PROFILE={id:'',gender:'female',interests:[],level:'A1',levelStage:'תחילת A1',moduleStage:1,uiLanguage:'he',learningLanguage:'English',nativeLanguage:'Hebrew'};
  applyStudentTheme(null);
  document.documentElement.lang='he';
  document.documentElement.dir='rtl';
  S.name='תלמיד';
  document.title='Lamdaa — English learning';
  const brand=$('#app-name'); if(brand) brand.textContent='Lamdaa';
  personalizeVisibleText(document.body);
}

let CACHED_STUDENT_ROSTER = [];
let ROSTER_FETCH = null;
function getKnownStudentNames(){
  let custom = [];
  try {
    custom = JSON.parse(localStorage.getItem('gefen_known_students') || '[]');
  } catch {}
  // The roster comes from the server at login; device-seen names fill any gaps.
  const list = [];
  for (const n of [...CACHED_STUDENT_ROSTER, ...custom]) {
    if (n && typeof n === 'string' && !list.includes(n)) list.push(n);
  }
  const curr = window.apiSync?.user?.()?.username;
  if (curr && !list.includes(curr)) list.push(curr);
  return list;
}
function syncStudentSelect(selector){
  const select = $(selector);
  if (!select) return;
  const names = getKnownStudentNames();
  if (!names.length) return;
  const current = select.value;
  select.innerHTML = names
    .map(name => `<option value="${escA(name)}" ${name === current ? 'selected' : ''}>${esc(studentDisplayName(name))}</option>`)
    .join('');
  if (!names.includes(current)) select.value = names[0];
}
function refreshStudentRoster(){
  if (ROSTER_FETCH) return ROSTER_FETCH;
  ROSTER_FETCH = (async () => {
    try{
      const res = await fetch('/api/auth/students', { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      const data = await res.json();
      const names = Array.isArray(data?.students)
        ? data.students.map(student => String(student?.username || '').trim()).filter(Boolean)
        : [];
      if (!names.length) return;
      CACHED_STUDENT_ROSTER = names;
      syncStudentSelect('#student-username');
      syncStudentSelect('#activation-username');
    }catch(error){
      console.warn('[auth] student roster unavailable:', error.message);
    }
  })().finally(() => { ROSTER_FETCH = null; });
  return ROSTER_FETCH;
}

function rememberKnownStudent(username){
  if (!username || typeof username !== 'string') return;
  try {
    const list = JSON.parse(localStorage.getItem('gefen_known_students') || '[]');
    if (!list.includes(username)) {
      list.push(username);
      localStorage.setItem('gefen_known_students', JSON.stringify(list));
    }
  } catch {}
}

let PASSWORD_SETUP_MODE='create';
function openStudentLogin(message=''){
  const known = getKnownStudentNames();
  const currentUser=$('#student-username')?.value||window.apiSync?.user?.()?.username||known[0];
  const options=known.length
    ? known.map(name=>`<option value="${escA(name)}" ${name===currentUser?'selected':''}>${esc(studentDisplayName(name))}</option>`).join('')
    : '<option value="">טוען רשימת תלמידים…</option>';
  openModal(`<div class="auth-modal">
    <div class="auth-head">
      <h3>👋 כניסה לתלמידים</h3>
      <p class="small muted">יש לבחור שם משתמש ולהקליד סיסמה.</p>
    </div>
    ${message?`<div class="auth-error" role="alert">${esc(message)}</div>`:''}
    <div style="margin-bottom:14px; text-align:center;">
      <button type="button" class="btn primary-outline wide" style="padding:10px 14px; font-weight:700; border:2px dashed var(--primary, #6366f1); border-radius:12px;" data-act="student-signup-open">
        ✨ משתמש חדש? הרשמה ומבדק רמה אישי
      </button>
    </div>
    <form class="auth-form" data-submit-act="student-login" novalidate>
      <div class="auth-fields">
        <div class="field"><label for="student-username">שם משתמש</label><select id="student-username" name="username">${options}</select></div>
        <div class="field"><label for="student-password">סיסמה</label><input id="student-password" name="password" type="password" autocomplete="current-password" placeholder="הקלדת סיסמה…"></div>
      </div>
      <button type="submit" class="btn primary wide auth-submit">כניסה</button>
    </form>
    <div class="auth-divider"><span>אפשרויות נוספות</span></div>
    <div class="auth-secondary">
      <button type="button" class="btn ghost wide" data-act="password-setup-open" data-mode="create">🔑 יצירת סיסמה (פעם ראשונה — ללא קוד)</button>
      <button type="button" class="btn ghost wide" data-act="password-setup-open" data-mode="reset">📲 שכחתי סיסמה / בקשת איפוס בוואטסאפ</button>
      <button type="button" class="btn ghost wide" data-go="#/admin">כניסת מורה / אדמין</button>
    </div>
    <p class="tiny muted auth-foot">ההתקדמות והרמה נשמרות בנפרד לכל תלמיד · אפשר ללחוץ Enter לאישור.</p>
  </div>`);
  setTimeout(()=>$('#student-password')?.focus(),0);
  refreshStudentRoster();
}
function openPasswordSetup(message='', mode, notice=''){
  if(mode==='create'||mode==='reset') PASSWORD_SETUP_MODE=mode;
  const isReset=PASSWORD_SETUP_MODE==='reset';
  const known = getKnownStudentNames();
  const username=$('#activation-username')?.value||$('#student-username')?.value||known[0];
  const prevPhone=$('#reset-student-phone')?.value||'';
  const options=known.length
    ? known.map(name=>`<option value="${escA(name)}" ${name===username?'selected':''}>${esc(studentDisplayName(name))}</option>`).join('')
    : '<option value="">טוען רשימת תלמידים…</option>';
  openModal(`<div class="auth-modal">
    <div class="auth-head">
      <h3>${isReset?'📲 איפוס סיסמה שנשכחה':'🔑 יצירת סיסמה אישית'}</h3>
      <p class="small muted">${isReset
        ?'לחץ/י על בקשת קוד איפוס — תישלח בקשה לוואטסאפ של המורה ותקבל/י קוד אימות בן 6 ספרות ליצירת סיסמה חדשה.'
        :'בפעם הראשונה פשוט בוחרים שם משתמש ויוצרים סיסמה אישית בקלות — ללא צורך בקוד אימות.'}</p>
    </div>
    <div class="seg" style="margin-bottom:12px">
      <button type="button" class="${!isReset?'active':''}" data-act="password-mode-switch" data-mode="create">🔑 יצירת סיסמה</button>
      <button type="button" class="${isReset?'active':''}" data-act="password-mode-switch" data-mode="reset">📲 שכחתי סיסמה</button>
    </div>
    ${message?`<div class="auth-error" role="alert">${esc(message)}</div>`:''}
    ${notice?`<div class="help" role="status" style="margin-bottom:10px">${notice}</div>`:''}
    <form class="auth-form" data-submit-act="password-setup" novalidate>
      <div class="auth-fields">
        <div class="field"><label for="activation-username">שם משתמש</label><select id="activation-username" name="username">${options}</select></div>
        ${isReset?`
          <div class="card" style="padding:10px 12px;margin:4px 0 6px;background:var(--bg2);border:1px solid var(--border)">
            <div class="tiny muted" style="margin-bottom:6px">שלב 1 — קבלת קוד אימות מהוואטסאפ של המורה:</div>
            <div class="field" style="margin-bottom:8px">
              <label for="reset-student-phone">מספר הוואטסאפ שלך (אופציונלי — לקבלת הקוד מהר)</label>
              <input id="reset-student-phone" name="student-phone" type="tel" dir="ltr" value="${escA(prevPhone)}" placeholder="050-1234567">
            </div>
            <button type="button" class="btn ghost wide" id="btn-request-reset" data-act="student-request-reset">📲 בקשת קוד איפוס בוואטסאפ מהמורה</button>
          </div>
          <div class="field"><label for="activation-code">שלב 2 — קוד אימות בן 6 ספרות שקיבלת בוואטסאפ</label><input id="activation-code" name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="לדוגמה: 482910"></div>
        `:''}
        <div class="field"><label for="activation-password">סיסמה חדשה (6 תווים לפחות)</label><input id="activation-password" name="new-password" type="password" autocomplete="new-password" placeholder="לפחות 6 תווים"></div>
        <div class="field"><label for="activation-password-confirm">אימות סיסמה</label><input id="activation-password-confirm" name="confirm-password" type="password" autocomplete="new-password" placeholder="הקלדת הסיסמה שוב"></div>
      </div>
      <button type="submit" class="btn primary wide auth-submit">${isReset?'איפוס ושמירת סיסמה חדשה':'שמירת סיסמה וכניסה'}</button>
    </form>
    <div class="auth-divider"><span>או</span></div>
    <div class="auth-secondary">
      <button type="button" class="btn ghost wide" data-act="student-login-open">חזרה לכניסה</button>
    </div>
  </div>`);
  setTimeout(()=>$(isReset?'#activation-code':'#activation-password')?.focus(),0);
  refreshStudentRoster();
}
async function submitForgotPasswordRequest(){
  const username=$('#activation-username')?.value;
  const studentPhone=$('#reset-student-phone')?.value?.trim()||'';
  if(!username){ openPasswordSetup('יש לבחור שם משתמש.', 'reset'); return; }
  const btn=$('#btn-request-reset');
  if(btn){ btn.disabled=true; btn.textContent='שולח בקשת איפוס…'; }
  try{
    const res=await window.apiSync.requestReset(username, studentPhone);
    const waLink=res?.whatsappUrl
      ? `<div style="margin-top:8px"><a class="btn sm primary" href="${escA(res.whatsappUrl)}" target="_blank" rel="noopener">💬 פתיחת וואטסאפ למורה עכשיו</a></div>`
      : '';
    openPasswordSetup('', 'reset', `${esc(res?.message||'בקשת האיפוס נשלחה למורה! הזן/י כאן את קוד האימות שתקבל/י בוואטסאפ.')}${waLink}`);
  }catch(e){
    openPasswordSetup(e.message||'שליחת בקשת האיפוס נכשלה. נסו שוב.', 'reset');
  }
}
let PRIMARY_ASSIGNED_CURRICULUM=null;
let PRIMARY_LEARNING_LANGUAGE='English';
let STUDENT_PARENT_PHONES=['','',''];
let STUDENT_PARENT_NAMES=['','',''];
let STUDENT_PARENT_FREQ='daily';
let STUDENT_PARENT_PHONES_LOADED=false;
async function refreshStudentParentPhones(){
  if(!window.apiSync?.user?.() || !window.apiSync?.getParentPhones){
    STUDENT_PARENT_PHONES=['','',''];
    STUDENT_PARENT_NAMES=['','',''];
    STUDENT_PARENT_FREQ='daily';
    STUDENT_PARENT_PHONES_LOADED=false;
    return;
  }
  try{
    const res=await window.apiSync.getParentPhones();
    const p=Array.isArray(res?.parentPhones)?res.parentPhones:['','',''];
    const n=Array.isArray(res?.parentNames)?res.parentNames:['','',''];
    STUDENT_PARENT_PHONES=[p[0]||'',p[1]||'',p[2]||''];
    STUDENT_PARENT_NAMES=[n[0]||'',n[1]||'',n[2]||''];
    STUDENT_PARENT_FREQ=res?.reportFrequency||'daily';
    STUDENT_PARENT_PHONES_LOADED=true;
    if(parts()[0]==='home') render();
  }catch{
    STUDENT_PARENT_PHONES_LOADED=false;
  }
}
function openParentPhonesModal(){
  const p=STUDENT_PARENT_PHONES||['','',''];
  const n=STUDENT_PARENT_NAMES||['','',''];
  openModal(`<button class="x" data-close>✕</button>
    <h3>👨‍👩‍👧‍👦 פרטי הורים לדוחות וואטסאפ (אופציונלי)</h3>
    <p class="small muted" style="margin-bottom:12px">הזינו שם ומספר וואטסאפ לעד 3 הורים כדי שיוכלו לקבל דוחות התקדמות פדגוגיים. <b>זה לגמרי לא חובה</b> — אפשר גם לדלג ולהמשיך לתרגל מיד.</p>
    <div class="auth-fields" style="display:flex;flex-direction:column;gap:10px">
      ${[0,1,2].map(i=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="field"><label for="modal-parent-n${i+1}">שם הורה ${i+1}</label><input id="modal-parent-n${i+1}" type="text" value="${escA(n[i]||'')}" placeholder="${i===0?'למשל: אמא / דנה':i===1?'למשל: אבא / יוסי':'שם הורה (אופציונלי)'}"></div>
        <div class="field"><label for="modal-parent-p${i+1}">וואטסאפ הורה ${i+1}</label><input id="modal-parent-p${i+1}" type="tel" dir="ltr" value="${escA(p[i]||'')}" placeholder="050-1234567"></div>
      </div>`).join('')}
    </div>
    <div class="row" style="margin-top:14px;gap:8px">
      <button type="button" class="btn primary" style="flex:1" data-act="save-parent-phones-modal">💾 שמור פרטי הורים</button>
      <button type="button" class="btn ghost" data-act="dismiss-parent-prompt">אולי אחר כך</button>
    </div>`);
}
async function saveStudentParentPhonesFrom(prefix, closeAfter=false){
  if(!window.apiSync?.saveParentPhones) return;
  const phones=[1,2,3].map(i=>$(`#${prefix}-p${i}`)?.value?.trim()||'');
  const names=[1,2,3].map(i=>$(`#${prefix}-n${i}`)?.value?.trim()||'');
  const freq=$(`#${prefix}-freq`)?.value||STUDENT_PARENT_FREQ||'daily';
  try{
    const res=await window.apiSync.saveParentPhones(phones, names, freq);
    const savedP=Array.isArray(res?.parentPhones)?res.parentPhones:phones;
    const savedN=Array.isArray(res?.parentNames)?res.parentNames:names;
    STUDENT_PARENT_PHONES=[savedP[0]||'',savedP[1]||'',savedP[2]||''];
    STUDENT_PARENT_NAMES=[savedN[0]||'',savedN[1]||'',savedN[2]||''];
    STUDENT_PARENT_FREQ=res?.reportFrequency||freq;
    STUDENT_PARENT_PHONES_LOADED=true;
    toast('פרטי הוואטסאפ ותדירות הדוחות נשמרו ✓');
    if(closeAfter) closeModal();
    render();
  }catch(e){
    toast(`שמירת פרטי ההורים נכשלה: ${e.message}`);
  }
}
async function loadStudentAccount(account){
  S=freshState();
  loadState();
  S.name=account.username;
  S.settings.level=account.level||'A1';
  PRIMARY_LEARNING_LANGUAGE=account.learningLanguage||'English';
  PRIMARY_ASSIGNED_CURRICULUM=null;
  STUDENT_PARENT_PHONES=['','',''];
  STUDENT_PARENT_NAMES=['','',''];
  STUDENT_PARENT_FREQ='daily';
  STUDENT_PARENT_PHONES_LOADED=false;
  setStudentIdentity(account);
  try{
    const assigned=await window.apiSync.curriculum();
    PRIMARY_ASSIGNED_CURRICULUM=assigned;
    const result=await window.apiSync.load();
    const savedLang=S.activeLanguage||S.settings?.learningLanguage||'';
    const isValidSavedLang=savedLang && LEARNING_LANGUAGE_OPTIONS.some(l=>l.id===savedLang);
    const activeLang=isValidSavedLang?savedLang:PRIMARY_LEARNING_LANGUAGE;
    CURRENT_LEARNER_PROFILE.learningLanguage=activeLang;
    S.activeLanguage=activeLang;
    S.settings.learningLanguage=activeLang;
    if(activeLang===PRIMARY_LEARNING_LANGUAGE){
      installCurriculum(assigned,true);
    }else{
      installCurriculum({curriculum:null, courseId:`lang-${activeLang.toLowerCase().replace(/\s+/g,'-')}`, moduleStage:1}, true);
    }
    snapshotActiveLanguageToProfile(activeLang);
    VOICE=findBestVoice(learningSpeechLocale());
    S.courseId=CURRENT_COURSE_ID;
    S.courseSnapshot=courseSnapshot();
    if(!result.data){ S.updated_at=new Date().toISOString(); saveNow(); await window.apiSync.flush(); }
    else if(!result.data.courseSnapshot||result.data.courseId!==CURRENT_COURSE_ID){
      saveNow();
      await window.apiSync.flush();
    }
    refreshStudentParentPhones();
  }catch(e){
    console.warn('[sync] progress load after login failed:',e.message);
    installCurriculum({curriculum:null,courseId:'default',moduleStage:account.moduleStage||1},true);
    updateSyncBadge('error');
  }
}
async function submitPasswordSetup(){
  const isReset=PASSWORD_SETUP_MODE==='reset';
  const username=$('#activation-username')?.value;
  const code=isReset?($('#activation-code')?.value?.trim()||''):'';
  const password=$('#activation-password')?.value||'';
  const confirmation=$('#activation-password-confirm')?.value||'';
  if(isReset && !code){ openPasswordSetup('יש להזין את קוד האימות שקיבלת מהמורה בוואטסאפ (או ללחוץ למעלה על בקשת קוד).', 'reset'); return; }
  if(password.length<6){ openPasswordSetup('הסיסמה חייבת להכיל 6 תווים לפחות.', PASSWORD_SETUP_MODE); return; }
  if(password!==confirmation){ openPasswordSetup('הסיסמאות אינן זהות.', PASSWORD_SETUP_MODE); return; }
  try{
    toast('שומר סיסמה...');
    const account=await window.apiSync.activate(username,code,password);
    rememberKnownStudent(username);
    await loadStudentAccount(account);
    closeModal();
    render(); updateHeader();
    toast(`${CURRENT_LEARNER_GENDER==='male'?'הסיסמה נשמרה. ברוך הבא':'הסיסמה נשמרה. ברוכה הבאה'}, ${account.username} ✓`);
  }catch(e){
    if(!isReset && e.status===400 && String(e.message||'').includes('קוד')){
      openPasswordSetup('לחשבון הזה כבר קיימת סיסמה. אם שכחת אותה, לחץ/י על בקשת קוד איפוס בוואטסאפ.', 'reset');
      return;
    }
    openPasswordSetup(e.status===401?'קוד האימות שגוי, נוצל או שפג תוקפו. יש לבקש קוד חדש בוואטסאפ מהמורה.':(e.message||'לא הצלחתי לשמור את הסיסמה. יש לבדוק חיבור ולנסות שוב.'), PASSWORD_SETUP_MODE);
  }
}
async function submitStudentLogin(){
  const username=$('#student-username')?.value;
  const password=$('#student-password')?.value;
  if(!username||!password){ openStudentLogin('יש לבחור שם משתמש ולהקליד סיסמה.'); return; }
  try{
    toast('מתחבר...');
    const account=await window.apiSync.login(username,password);
    rememberKnownStudent(username);
    await loadStudentAccount(account);
    closeModal();
    render();
    updateHeader();
    toast(`${CURRENT_LEARNER_GENDER==='male'?'ברוך הבא':'ברוכה הבאה'}, ${account.username} ✓`);
  }catch(e){
    openStudentLogin(e.status===401?'שם המשתמש או הסיסמה שגויים.':'לא הצלחתי להתחבר. יש לבדוק חיבור ולנסות שוב.');
  }
}

const ONBOARDING_INTEREST_OPTIONS = [
  { id: 'football', label: 'כדורגל וספורט', icon: '⚽' },
  { id: 'animals', label: 'טבע וחיות', icon: '🐾' },
  { id: 'science', label: 'מדע וחלל', icon: '🚀' },
  { id: 'gaming', label: 'גיימינג וטכנולוגיה', icon: '🎮' },
  { id: 'music', label: 'מוזיקה ושירים', icon: '🎵' },
  { id: 'movies', label: 'סרטים וקולנוע', icon: '🎬' },
  { id: 'cooking', label: 'בישול ואוכל', icon: '🍕' },
  { id: 'travel', label: 'טיולים בעולם', icon: '✈️' },
  { id: 'art', label: 'אמנות וציור', icon: '🎨' }
];

const PLACEMENT_QUESTIONS = [
  // אוצר מילים (3 שאלות)
  {
    id: 'v1',
    category: 'vocab',
    categoryName: 'אוצר מילים',
    question: 'מה הפירוש המדויק ביותר של המילה <strong>enormous</strong>?',
    options: [
      { text: 'very big (ענק / גדול מאוד)', value: 'very big' },
      { text: 'tiny (זעיר וקטן)', value: 'tiny' },
      { text: 'dangerous (מסוכן)', value: 'dangerous' },
      { text: 'boring (משעמם)', value: 'boring' }
    ]
  },
  {
    id: 'v2',
    category: 'vocab',
    categoryName: 'אוצר מילים',
    question: 'איזו מילה פירושה באנגלית <strong>עתיק / קדום מאוד</strong>?',
    options: [
      { text: 'ancient', value: 'very old' },
      { text: 'modern', value: 'modern' },
      { text: 'friendly', value: 'friendly' },
      { text: 'broken', value: 'broken' }
    ]
  },
  {
    id: 'v3',
    category: 'vocab',
    categoryName: 'אוצר מילים',
    question: 'אם מישהו מתואר כ-<strong>reluctant</strong> לבצע פעולה מסוימת, מה זה אומר?',
    options: [
      { text: 'He is unwilling or hesitant (מהסס / מסויג ולא שש לעשות זאת)', value: 'unwilling' },
      { text: 'He is enthusiastic and excited (נלהב ושמח)', value: 'excited' },
      { text: 'He is completely confident (בטוח בעצמו לחלוטין)', value: 'confident' },
      { text: 'He is angry and furious (זועם וכועס)', value: 'angry' }
    ]
  },

  // הבנת הנקרא (2 שאלות)
  {
    id: 'r1',
    category: 'reading',
    categoryName: 'הבנת הנקרא',
    passage: 'Maya loves observing marine animals. Yesterday, while diving in the Red Sea, she noticed that dolphins communicate using specific clicks and whistles when they hunt together.',
    question: 'לפי הקטע, מתי הדולפינים משתמשים בשריקות ונקישות כדי לתקשר?',
    options: [
      { text: 'When they hunt together (כאשר הם צדים יחד)', value: 'correct' },
      { text: 'Only when they sleep (רק כשהם ישנים במים)', value: 'wrong1' },
      { text: 'When they are in deep danger (כשהם בסכנה גדולה)', value: 'wrong2' },
      { text: 'When tourists swim near them (כשתיירים שוחים בסביבתם)', value: 'wrong3' }
    ]
  },
  {
    id: 'r2',
    category: 'reading',
    categoryName: 'הבנת הנקרא',
    passage: 'Although electric cars produce zero emissions during driving, scientists emphasize that their battery production requires rare minerals and significant energy consumption.',
    question: 'מה מדגישים המדענים לגבי מכוניות חשמליות?',
    options: [
      { text: 'Battery production requires rare minerals and lots of energy (ייצור הסוללות דורש מינרלים נדירים והרבה אנרגיה)', value: 'correct' },
      { text: 'Electric cars are unsafe on roads (הן אינן בטוחות לנסיעה בכביש)', value: 'wrong1' },
      { text: 'They produce exhaust smoke while driving (הן פולטות עשן בזמן הנסיעה)', value: 'wrong2' },
      { text: 'They will soon replace all trains and airplanes (הן יחליפו בקרוב את כל המטוסים והרכבות)', value: 'wrong3' }
    ]
  },

  // הרכבת משפטים (2 שאלות)
  {
    id: 's1',
    category: 'sentence',
    categoryName: 'הרכבת משפטים',
    question: 'איזה משפט מנוסח בסדר המילים הנכון והטבעי ביותר באנגלית?',
    options: [
      { text: 'She usually drinks warm tea before going to sleep.', value: 'correct' },
      { text: 'Usually she tea warm drinks before to sleep.', value: 'wrong1' },
      { text: 'She drinks before going to sleep warm tea usually.', value: 'wrong2' },
      { text: 'Drinks she warm tea usually before sleeping.', value: 'wrong3' }
    ]
  },
  {
    id: 's2',
    category: 'sentence',
    categoryName: 'הרכבת משפטים',
    question: 'איך שואלים בצורה הדקדוקית הנכונה: "לאן הם נסעו בקיץ האחרון?"',
    options: [
      { text: 'Where did they go last summer?', value: 'correct' },
      { text: 'Where they went last summer?', value: 'wrong1' },
      { text: 'Where did they went last summer?', value: 'wrong2' },
      { text: 'Where were they go last summer?', value: 'wrong3' }
    ]
  },

  // הטיית פעלים וזמנים (3 שאלות)
  {
    id: 'g1',
    category: 'verb',
    categoryName: 'הטיית פעלים ודקדוק',
    question: 'השלימו את הפועל המתאים לפעולה שהתרחשה בעבר: "Last night, Daniel ___ to a great concert."',
    options: [
      { text: 'went', value: 'went' },
      { text: 'goes', value: 'goes' },
      { text: 'go', value: 'go' },
      { text: 'has gone', value: 'has gone' }
    ]
  },
  {
    id: 'g2',
    category: 'verb',
    categoryName: 'הטיית פעלים ודקדוק',
    question: 'השלימו לפעולה שהחלה בעבר ונמשכת עד עכשיו: "Emma ___ in London for five years, and she still lives there."',
    options: [
      { text: 'has lived', value: 'has lived' },
      { text: 'lived', value: 'lived' },
      { text: 'lives', value: 'lives' },
      { text: 'had lived', value: 'had lived' }
    ]
  },
  {
    id: 'g3',
    category: 'verb',
    categoryName: 'הטיית פעלים ודקדוק',
    question: 'השלימו לביטוי תוכנית עתידית מוגדרת: "Next month, we ___ to Japan."',
    options: [
      { text: 'will travel', value: 'will travel' },
      { text: 'traveled', value: 'traveled' },
      { text: 'are travel', value: 'are travel' },
      { text: 'travels', value: 'travels' }
    ]
  }
];

let ONBOARDING_STATE = {
  step: 1,
  name: '',
  username: '',
  password: '',
  confirmPassword: '',
  gender: 'female',
  learningLanguage: 'English',
  interests: ['כדורגל וספורט', 'טבע וחיות'],
  quizIndex: 0,
  answers: {},
  submitting: false,
  error: ''
};

const LEARNING_LANGUAGE_OPTIONS = [
  { id: 'English', flag: '🇬🇧', label: 'אנגלית', labelEs: 'Inglés', sub: 'English · A1–B2 + AI Coach', subEs: 'Inglés · A1–B2 + Coach AI' },
  { id: 'Hebrew', flag: '🇮🇱', label: 'עברית', labelEs: 'Hebreo', sub: 'עברית לדוברי ספרדית · A1', subEs: 'Hebreo moderno · gramática, lectura y conversación' },
  { id: 'Spanish', flag: '🇪🇸', label: 'ספרדית', labelEs: 'Español', sub: 'Español · דקדוק, קריאה ושיחה', subEs: 'Español · gramática, lectura y conversación' },
  { id: 'French', flag: '🇫🇷', label: 'צרפתית', labelEs: 'Francés', sub: 'Français · שגרה, עבר ושיחה', subEs: 'Francés · rutina, pasado y conversación' },
  { id: 'Russian', flag: '🇷🇺', label: 'רוסית', labelEs: 'Ruso', sub: 'Русский · אלפבית, דקדוק ושיחה', subEs: 'Ruso · alfabeto, gramática y conversación' },
  { id: 'Palestinian Arabic', flag: '🗣️', label: 'ערבית מדוברת', labelEs: 'Árabe palestino', sub: 'פלסטינית עירונית + בוט שיחתי', subEs: 'Árabe hablado urbano + chat conversacional' }
];
function langOptionLabel(item){
  if(!item) return '';
  return CURRENT_UI_LANGUAGE==='es' ? (item.labelEs || item.label) : item.label;
}
function langOptionSub(item){
  if(!item) return '';
  return CURRENT_UI_LANGUAGE==='es' ? (item.subEs || item.sub) : item.sub;
}
function learningLanguageLabel(lang){
  const item = LEARNING_LANGUAGE_OPTIONS.find(l => l.id === lang);
  return item ? `${item.flag} ${langOptionLabel(item)}` : String(lang || (CURRENT_UI_LANGUAGE==='es'?'Inglés':'אנגלית'));
}
function activePlacementQuestions(){
  const lang = ONBOARDING_STATE.learningLanguage || 'English';
  const custom = window.LAMDA_LANG_MODULES?.PLACEMENT_BY_LANGUAGE?.[lang];
  return (Array.isArray(custom) && custom.length) ? custom : PLACEMENT_QUESTIONS;
}

function resetOnboardingState(){
  ONBOARDING_STATE = {
    step: 1,
    name: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: 'female',
    learningLanguage: 'English',
    interests: ['כדורגל וספורט', 'טבע וחיות'],
    quizIndex: 0,
    answers: {},
    submitting: false,
    error: ''
  };
}

function calculatePlacementScores(answers){
  const lang = ONBOARDING_STATE.learningLanguage || 'English';
  const questions = activePlacementQuestions();
  if (lang !== 'English' && window.LAMDA_LANG_MODULES?.PLACEMENT_BY_LANGUAGE?.[lang]) {
    let vocab = 0, reading = 0, sentence = 0, verb = 0, total = 0;
    const catMap = {};
    questions.forEach(q => {
      const c = q.category || 'other';
      if (!catMap[c]) catMap[c] = { label: c, correct: 0, total: 0 };
      catMap[c].total++;
      if (answers[q.id] === 'correct') {
        total++; catMap[c].correct++;
        if (q.category === 'vocab') vocab++;
        else if (q.category === 'reading') reading++;
        else if (q.category === 'grammar') sentence++;
        else verb++;
      }
    });
    const maxQ = questions.length || 5;
    const ratio = total / maxQ;
    let level = 'A1';
    let levelLabel = 'A1 (מתחיל ראשוני)';
    if (ratio >= 0.9) { level = 'B1'; levelLabel = 'B1 (עצמאי)'; }
    else if (ratio >= 0.6) { level = 'A2'; levelLabel = 'A2 (בסיסי מתקדם)'; }
    else if (ratio >= 0.4) { level = 'A1+'; levelLabel = 'A1+ (בסיסי מבוסס)'; }
    const catLabels = { vocab:'אוצר מילים', reading:'הבנת הנקרא', grammar:'דקדוק', verb:'פועל/שימוש' };
    const categories = Object.entries(catMap).map(([k,v]) => ({ ...v, label: catLabels[k] || k }));
    return { vocab, reading, sentence, verb, total, maxTotal: maxQ, level, levelLabel, categories };
  }

  let vocab = 0;
  let reading = 0;
  let sentence = 0;
  let verb = 0;

  if (answers.v1 === 'very big') vocab++;
  if (answers.v2 === 'very old') vocab++;
  if (answers.v3 === 'unwilling') vocab++;

  if (answers.r1 === 'correct') reading++;
  if (answers.r2 === 'correct') reading++;

  if (answers.s1 === 'correct') sentence++;
  if (answers.s2 === 'correct') sentence++;

  if (answers.g1 === 'went') verb++;
  if (answers.g2 === 'has lived') verb++;
  if (answers.g3 === 'will travel') verb++;

  const total = vocab + reading + sentence + verb;
  let level = 'A1';
  let levelLabel = 'A1 (מתחיל ראשוני)';
  if (total >= 10) { level = 'B2'; levelLabel = 'B2 (מתקדם עצמאי)'; }
  else if (total >= 8) { level = 'B1'; levelLabel = 'B1 (עצמאי)'; }
  else if (total >= 6) { level = 'A2'; levelLabel = 'A2 (בסיסי מתקדם)'; }
  else if (total >= 4) { level = 'A1+'; levelLabel = 'A1+ (בסיסי מבוסס)'; }

  const categories = [
    { label:'אוצר מילים', correct:vocab, total:3 },
    { label:'הבנת הנקרא', correct:reading, total:2 },
    { label:'מבנה משפט', correct:sentence, total:2 },
    { label:'דקדוק וזמנים', correct:verb, total:3 },
  ];
  return { vocab, reading, sentence, verb, total, maxTotal: 10, level, levelLabel, categories };
}

function openStudentSignup(defaultLang){
  resetOnboardingState();
  if (defaultLang) ONBOARDING_STATE.learningLanguage = defaultLang;
  renderOnboardingModal();
}

function assessmentKeyForLang(lang){ return String(lang||PRIMARY_LEARNING_LANGUAGE||'English'); }
function hasAssessmentForLang(lang){
  const k=assessmentKeyForLang(lang);
  const map = (S && S.assessmentByLang) || {};
  if(map[k] && map[k].completedAt) return true;
  const acc = window.apiSync?.user?.();
  if(acc && acc.assessmentResults && (acc.assessmentResults.language||PRIMARY_LEARNING_LANGUAGE)===k && acc.assessmentResults.completedAt) return true;
  return false;
}
function markAssessmentDone(lang, result){
  if(!S.assessmentByLang) S.assessmentByLang={};
  S.assessmentByLang[assessmentKeyForLang(lang)] = { completedAt:new Date().toISOString(), level:result?.level||'', version:1 };
  saveNow();
}
let DIAGNOSTIC_OPEN=false;
function maybeTriggerDiagnostic(){
  try{
    const u = window.apiSync?.user?.();
    if(!u || window.adminApi?.impersonatingStudent?.()) return;
    if(sessionStorage.getItem('placementDismissed')==='1') return;
    const root=parts()[0]||'home';
    const practiceRoots=new Set(['home','learn','unit','review','drill','cards','chat','speak','reading','alefbet']);
    if(!practiceRoots.has(root)) return;
    const lang = CURRENT_LEARNER_PROFILE?.learningLanguage || S?.settings?.learningLanguage || PRIMARY_LEARNING_LANGUAGE || 'English';
    if(hasAssessmentForLang(lang)) return;
    if(DIAGNOSTIC_OPEN) return;
    DIAGNOSTIC_OPEN=true;
    openDiagnosticPlacement(lang);
  }catch(e){ console.warn('diagnostic trigger',e); }
}
function openDiagnosticPlacement(lang){
  ONBOARDING_STATE = {
    step: 0,
    name: window.apiSync?.user?.()?.username || S.name || '',
    username: window.apiSync?.user?.()?.username || '',
    password: '',
    confirmPassword: '',
    gender: CURRENT_LEARNER_GENDER || 'female',
    interests: Array.isArray(CURRENT_LEARNER_PROFILE?.interests)&&CURRENT_LEARNER_PROFILE.interests.length?CURRENT_LEARNER_PROFILE.interests:['Animals and nature'],
    learningLanguage: lang || 'English',
    parentPhones: ['','',''],
    parentNames: ['','',''],
    quizIndex: 0,
    answers: {},
    error: '',
    submitting: false,
    diagnosticOnly: true,
  };
  renderOnboardingModal();
}

function renderOnboardingModal(){
  const st = ONBOARDING_STATE;
  const quizQuestions = activePlacementQuestions();
  let bodyHtml = '';

  const stepPills = `
    <div class="onboarding-steps" style="display:flex; gap:6px; flex-wrap:wrap; margin:10px 0 16px 0;">
      <div class="onboarding-step-pill ${st.step === 1 ? 'active' : ''}" style="padding:4px 10px; border-radius:999px; font-size:0.8rem; font-weight:700; background:${st.step === 1 ? 'var(--lime, #6366f1)' : 'var(--card2, #1a2b47)'}; color:${st.step === 1 ? 'var(--ink, #fff)' : 'var(--mu, #94a3b8)'};">1. פרטים ושפה</div>
      <div class="onboarding-step-pill ${st.step === 2 ? 'active' : ''}" style="padding:4px 10px; border-radius:999px; font-size:0.8rem; font-weight:700; background:${st.step === 2 ? 'var(--lime, #6366f1)' : 'var(--card2, #1a2b47)'}; color:${st.step === 2 ? 'var(--ink, #fff)' : 'var(--mu, #94a3b8)'};">2. תחומי עניין</div>
      <div class="onboarding-step-pill ${st.step === 3 ? 'active' : ''}" style="padding:4px 10px; border-radius:999px; font-size:0.8rem; font-weight:700; background:${st.step === 3 ? 'var(--lime, #6366f1)' : 'var(--card2, #1a2b47)'}; color:${st.step === 3 ? 'var(--ink, #fff)' : 'var(--mu, #94a3b8)'};">3. מבדק רמה (${Math.min(st.quizIndex + 1, quizQuestions.length)}/${quizQuestions.length})</div>
      <div class="onboarding-step-pill ${st.step === 4 ? 'active' : ''}" style="padding:4px 10px; border-radius:999px; font-size:0.8rem; font-weight:700; background:${st.step === 4 ? 'var(--lime, #6366f1)' : 'var(--card2, #1a2b47)'}; color:${st.step === 4 ? 'var(--ink, #fff)' : 'var(--mu, #94a3b8)'};">4. לומדה אישית</div>
    </div>
  `;

  if (st.step === 0) {
    bodyHtml = `
      <div class="auth-head">
        <h3>✨ בדיקת רמה קצרה</h3>
        <p class="small muted" style="line-height:1.8; direction:rtl; text-align:right; margin-top:8px;">
          זו בדיקה קצרה של כשלוש דקות. היא עוזרת ל-Lomda להתאים את הלמידה בדיוק בשבילך. הבדיקה מוצאת את הרמה שלך בשפה שאתה לומד, מתאימה את השלבים והתרגילים, וכך תמיד תהיה מאותגר ברמה הנכונה — לא קל מדי ולא קשה מדי. זו לא בחינה ואין עובר/נכשל.
        </p>
      </div>
      <button type="button" class="btn primary wide" data-act="diagnostic-start-quiz" style="margin-top:14px; font-weight:700;">להתחיל את הבדיקה</button>
      <button type="button" class="btn ghost wide" data-act="diagnostic-dismiss" style="margin-top:8px; font-weight:600;">אחר כך</button>
    `;
  } else if (st.step === 1) {
    bodyHtml = `
      <div class="auth-head">
        <h3>✨ הרשמת תלמיד חדש</h3>
        <p class="small muted">בחרו את השפה שברצונכם ללמוד, הגדירו שם וסיסמה, ונבנה עבורכם מסלול חינוכי מותאם אישית.</p>
      </div>
      ${stepPills}
      ${st.error ? `<div class="auth-error" role="alert">${esc(st.error)}</div>` : ''}
      <form class="auth-form" onsubmit="event.preventDefault();" novalidate>
        <div class="auth-fields">
          <div class="field">
            <label>איזו שפה תרצו ללמוד?</label>
            <div class="lang-pick-grid" role="radiogroup" aria-label="בחירת שפת לימוד">
              ${LEARNING_LANGUAGE_OPTIONS.map(l => `
                <button type="button" class="lang-pick-card ${st.learningLanguage === l.id ? 'active' : ''}" data-act="onboard-set-lang" data-lang="${escA(l.id)}" role="radio" aria-checked="${st.learningLanguage === l.id}">
                  <span class="lang-pick-flag" aria-hidden="true">${l.flag}</span>
                  <span class="lang-pick-meta"><b>${esc(l.label)}</b><small>${esc(l.sub)}</small></span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="field">
            <label for="onboard-name">שם התלמיד / הכינוי</label>
            <input id="onboard-name" type="text" value="${escA(st.name)}" placeholder="למשל: דניאל או Daniel" autocomplete="name">
          </div>
          <div class="field">
            <label for="onboard-username">שם משתמש לכניסה (אותיות או עברית)</label>
            <input id="onboard-username" type="text" value="${escA(st.username)}" placeholder="למשל: daniel10" autocomplete="username">
          </div>
          <div class="field">
            <label for="onboard-password">סיסמה אישית (לפחות 6 תווים)</label>
            <input id="onboard-password" type="password" value="${escA(st.password)}" placeholder="בחרו סיסמה אישית" autocomplete="new-password">
          </div>
          <div class="field">
            <label for="onboard-password-confirm">אימות סיסמה</label>
            <input id="onboard-password-confirm" type="password" value="${escA(st.confirmPassword)}" placeholder="הקלידו את הסיסמה שוב" autocomplete="new-password">
          </div>
          <div class="field">
            <label>פנייה מועדפת במערכת</label>
            <div style="display:flex; gap:10px; margin-top:4px;">
              <button type="button" class="btn ${st.gender === 'male' ? 'primary' : 'ghost'} wide" data-act="onboard-set-gender" data-gender="male">בן 👦</button>
              <button type="button" class="btn ${st.gender === 'female' ? 'primary' : 'ghost'} wide" data-act="onboard-set-gender" data-gender="female">בת 👧</button>
            </div>
          </div>
          <details style="margin-top:6px;padding:10px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--line)">
            <summary class="small" style="cursor:pointer;font-weight:700">👨‍👩‍👧‍👦 פרטי הורים לדוחות וואטסאפ (אופציונלי — לא חובה)</summary>
            <div class="tiny muted" style="margin:6px 0 8px">אפשר להוסיף שם ומספר לעד 3 הורים, או לדלג ולהוסיף בכל עת מההגדרות.</div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${[0,1,2].map(i=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
                <input id="onboard-n${i+1}" type="text" value="${escA((st.parentNames||[])[i]||'')}" placeholder="שם הורה ${i+1}${i===0?' (למשל אמא)':''}">
                <input id="onboard-p${i+1}" type="tel" dir="ltr" value="${escA((st.parentPhones||[])[i]||'')}" placeholder="וואטסאפ הורה ${i+1}">
              </div>`).join('')}
            </div>
          </details>
        </div>
        <button type="button" class="btn primary wide auth-submit" data-act="onboarding-next-details" style="margin-top:14px; font-weight:700;">
          המשך לבחירת תחומי עניין ←
        </button>
      </form>
      <div class="auth-divider"><span>כבר רשומים?</span></div>
      <div class="auth-secondary">
        <button type="button" class="btn ghost wide" data-act="student-login-open">כניסה עם משתמש קיים</button>
      </div>
    `;
  } else if (st.step === 2) {
    const interestItems = ONBOARDING_INTEREST_OPTIONS.map(opt => {
      const isSelected = st.interests.includes(opt.label) || st.interests.includes(opt.id);
      return `
        <button type="button" class="onboarding-interest-btn ${isSelected ? 'selected' : ''}" data-act="onboarding-toggle-interest" data-interest="${escA(opt.label)}" style="display:flex; align-items:center; gap:8px; padding:10px 14px; border-radius:12px; border:2px solid ${isSelected ? 'var(--primary, #6366f1)' : 'var(--border, #e2e8f0)'}; background:${isSelected ? 'rgba(99,102,241,0.08)' : 'var(--surface, #fff)'}; cursor:pointer; font-weight:${isSelected ? '700' : '500'};">
          <span style="font-size:1.3rem;">${opt.icon}</span>
          <span>${esc(opt.label)}</span>
        </button>
      `;
    }).join('');

    bodyHtml = `
      <div class="auth-head">
        <h3>🎯 מה מעניין אותך בחיים?</h3>
        <p class="small muted">בחרו נושא אחד או יותר. הלומדה האישית, הטקסטים והתרגילים ישלבו את תחומי העניין האהובים עליכם!</p>
      </div>
      ${stepPills}
      ${st.error ? `<div class="auth-error" role="alert">${esc(st.error)}</div>` : ''}
      <div class="onboarding-interest-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin:16px 0;">
        ${interestItems}
      </div>
      <div style="display:flex; gap:10px; margin-top:14px;">
        <button type="button" class="btn ghost" data-act="onboarding-back-to-details">← חזרה</button>
        <button type="button" class="btn primary wide" data-act="onboarding-next-interests" style="font-weight:700;">
          המשך למבדק רמה קצר (${quizQuestions.length} שאלות) ←
        </button>
      </div>
    `;
  } else if (st.step === 3) {
    const q = quizQuestions[st.quizIndex] || quizQuestions[0];
    const selectedVal = st.answers[q.id];
    const isAnswered = Boolean(selectedVal);

    const optionsHtml = q.options.map(opt => {
      const isSelected = selectedVal === opt.value;
      return `
        <button type="button" class="btn ${isSelected ? 'primary' : 'ghost'} quiz-opt-btn" data-act="onboarding-answer-quiz" data-qid="${escA(q.id)}" data-val="${escA(opt.value)}" style="justify-content:flex-start; text-align:right; padding:12px 14px; font-size:0.95rem; line-height:1.4;">
          <span class="quiz-opt-indicator" style="margin-left:8px; font-size:1.1rem;" aria-hidden="true">${isSelected ? '●' : '○'}</span>
          <span>${esc(opt.text || opt.label || '')}</span>
        </button>
      `;
    }).join('');

    const categoryBadge = `<span class="tag lime" style="margin-bottom:8px;display:inline-block;">${esc(q.categoryName || q.categoryLabel || learningLanguageLabel(st.learningLanguage))}</span>`;

    bodyHtml = `
      <div class="auth-head">
        <h3>📝 מבדק רמה דיאגנוסטי — ${esc(learningLanguageLabel(st.learningLanguage))}</h3>
        <p class="small muted">השאלון בודק אוצר מילים, הבנת הנקרא ודקדוק כדי לבנות לך לומדה חינוכית מדויקת.</p>
      </div>
      ${stepPills}
      <div class="diagnostic-box" style="margin-top:14px;">
        ${categoryBadge}
        ${q.passage ? `<div class="passage-preview" style="margin-bottom:12px; padding:12px; border-radius:10px; background:rgba(var(--primary-rgb),.08); border-right:4px solid var(--lime); font-size:0.95rem; line-height:1.6;">📖 <strong>קטע קריאה:</strong><br>${esc(q.passage)}</div>` : ''}
        <h4 style="margin:8px 0 14px 0; font-size:1.05rem; line-height:1.4;">${q.question}</h4>
        <div class="quiz-options-list" style="display:flex; flex-direction:column; gap:8px;">
          ${optionsHtml}
        </div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
        ${st.quizIndex > 0 ? `<button type="button" class="btn ghost" data-act="onboarding-prev-quiz">← שאלה קודמת</button>` : `<div></div>`}
        <button type="button" class="btn ${isAnswered ? 'primary' : 'ghost'} ${!isAnswered ? 'disabled' : ''}" data-act="onboarding-next-quiz" ${!isAnswered ? 'disabled' : ''} style="font-weight:700;">
          ${st.quizIndex < quizQuestions.length - 1 ? 'לשאלה הבאה ←' : 'סיום מבדק וסיכום ✨'}
        </button>
      </div>
    `;
  } else if (st.step === 4) {
    const scores = calculatePlacementScores(st.answers);
    const maxQ = scores.maxTotal || quizQuestions.length || 10;

    if (st.submitting) {
      bodyHtml = `
        <div class="auth-head" style="text-align:center; padding:30px 10px;">
          <div class="spinner" style="width:48px; height:48px; margin:0 auto 16px auto; border-width:4px;"></div>
          <h3>✨ מייצר לומדה מותאמת אישית (${esc(learningLanguageLabel(st.learningLanguage))})...</h3>
          <p class="small muted" style="max-width:380px; margin:8px auto 0 auto; line-height:1.6;">
            המערכת מרכיבה עבורך ${UNITS.length} יחידות לימוד מותאמות ברמת <strong>${esc(scores.level)}</strong>, סביב <strong>${esc(st.interests.join(', '))}</strong> עם כללי דקדוק, קטעי קריאה ותרגילים אינטראקטיביים!
          </p>
        </div>
      `;
    } else {
      const skillRows = (scores.categories||[]).map(c => {
        const pct = c.total ? Math.round((c.correct/c.total)*100) : 0;
        const label = pct >= 70 ? 'חוזק' : (pct >= 40 ? 'ביניים' : 'צריך חיזוק');
        return `<div style="display:flex; justify-content:space-between; gap:8px; padding:6px 0; border-bottom:1px solid rgba(255,255,255,.08);"><span>${esc(c.label)}</span><span style="font-weight:700;">${c.correct}/${c.total} · ${label}</span></div>`;
      }).join('');
      const stageNum = ({'A1':1,'A1+':1,'A2':2,'B1':2,'B2':3}[scores.level] || 1);
      const nextStep = st.diagnosticOnly ? 'נמשיך מהשלב שהותאם לך בתרגול.' : 'נבנה לך מסלול מתאים ונמשיך לשלב הזה.';
      const actionBtn = st.diagnosticOnly
        ? `<button type="button" class="btn primary wide" data-act="diagnostic-finish" style="padding:14px; font-size:1.05rem; font-weight:800; border-radius:12px;">המשך ללמידה</button>`
        : `<button type="button" class="btn primary wide" data-act="onboarding-submit-registration" style="padding:14px; font-size:1.05rem; font-weight:800; border-radius:12px;">🚀 יצירת הלומדה שלי ב${esc(learningLanguageLabel(st.learningLanguage))} והתחלת למידה!</button>`;
      bodyHtml = `
        <div class="auth-head">
          <h3>🎉 תוצאות בדיקת הרמה</h3>
          <p class="small muted">סיימנו. הנה הרמה שלך ומה שכדאי לעשות עכשיו.</p>
        </div>
        ${stepPills}
        ${st.error ? `<div class="auth-error" role="alert">${esc(st.error)}</div>` : ''}

        <div class="level-banner" style="margin:14px 0; padding:14px; border-radius:12px; background:linear-gradient(135deg, rgba(var(--primary-rgb),.18), rgba(45,212,191,.12)); border:1px solid var(--lime); text-align:center;">
          <div class="small muted">שפת לימוד: <b>${esc(learningLanguageLabel(st.learningLanguage))}</b></div>
          <div style="font-size:1.5rem; font-weight:800; color:var(--lime); margin:4px 0;">${esc(scores.levelLabel)}</div>
          <div class="small">ציון כולל: ${scores.total} מתוך ${maxQ}</div>
        </div>

        <div style="margin:10px 0 14px 0;">
          <div style="font-weight:700; margin-bottom:6px;">חוזקות ופערים לפי תחום</div>
          <div class="small" style="direction:rtl;">${skillRows || '<div class="muted">אין פירוט תחומים.</div>'}</div>
        </div>

        <div class="small" style="margin-bottom:14px; line-height:1.7; direction:rtl; text-align:right;">
          <div><strong>שלב התחלה מותאם:</strong> שלב ${stageNum}</div>
          <div><strong>הצעד הבא:</strong> ${esc(nextStep)}</div>
        </div>

        <div style="margin-bottom:16px; font-size:0.9rem; line-height:1.5;">
          <strong>🎯 תחומי עניין ללמידה:</strong><br>
          <span style="color:var(--cyan); font-weight:600;">${esc((st.interests||[]).join(' · ') || '—')}</span>
        </div>

        ${actionBtn}
      `;
    }
  }

  openModal(`<div class="auth-modal onboarding-modal">${bodyHtml}</div>`);
}

function handleOnboardingNextDetails(){
  const nameInput = $('#onboard-name')?.value?.trim();
  const usernameInput = $('#onboard-username')?.value?.trim();
  const passwordInput = $('#onboard-password')?.value;
  const confirmInput = $('#onboard-password-confirm')?.value;

  if (!usernameInput) {
    ONBOARDING_STATE.error = 'יש להזין שם משתמש לכניסה.';
    renderOnboardingModal();
    return;
  }
  if (!passwordInput || passwordInput.length < 6) {
    ONBOARDING_STATE.error = 'הסיסמה חייבת להכיל 6 תווים לפחות.';
    renderOnboardingModal();
    return;
  }
  if (passwordInput !== confirmInput) {
    ONBOARDING_STATE.error = 'הסיסמאות אינן תואמות.';
    renderOnboardingModal();
    return;
  }

  ONBOARDING_STATE.name = nameInput || usernameInput;
  ONBOARDING_STATE.username = usernameInput;
  ONBOARDING_STATE.password = passwordInput;
  ONBOARDING_STATE.confirmPassword = confirmInput;
  ONBOARDING_STATE.parentPhones = [
    $('#onboard-p1')?.value?.trim() || '',
    $('#onboard-p2')?.value?.trim() || '',
    $('#onboard-p3')?.value?.trim() || '',
  ];
  ONBOARDING_STATE.parentNames = [
    $('#onboard-n1')?.value?.trim() || '',
    $('#onboard-n2')?.value?.trim() || '',
    $('#onboard-n3')?.value?.trim() || '',
  ];
  ONBOARDING_STATE.error = '';
  ONBOARDING_STATE.step = 2;
  renderOnboardingModal();
}

function handleOnboardingToggleInterest(interest){
  if (!interest) return;
  const idx = ONBOARDING_STATE.interests.indexOf(interest);
  if (idx >= 0) {
    if (ONBOARDING_STATE.interests.length > 1) {
      ONBOARDING_STATE.interests.splice(idx, 1);
    } else {
      toast('יש לבחור לפחות תחום עניין אחד 🙂');
    }
  } else {
    ONBOARDING_STATE.interests.push(interest);
  }
  renderOnboardingModal();
}

function handleOnboardingNextInterests(){
  if (!ONBOARDING_STATE.interests || ONBOARDING_STATE.interests.length === 0) {
    ONBOARDING_STATE.error = 'יש לבחור לפחות תחום עניין אחד.';
    renderOnboardingModal();
    return;
  }
  ONBOARDING_STATE.error = '';
  ONBOARDING_STATE.step = 3;
  ONBOARDING_STATE.quizIndex = 0;
  renderOnboardingModal();
}

function handleOnboardingAnswerQuiz(qid, val){
  const quizQuestions = activePlacementQuestions();
  ONBOARDING_STATE.answers[qid] = val;
  renderOnboardingModal();
  setTimeout(() => {
    if (ONBOARDING_STATE.step === 3 && ONBOARDING_STATE.answers[qid] === val) {
      if (ONBOARDING_STATE.quizIndex < quizQuestions.length - 1) {
        ONBOARDING_STATE.quizIndex++;
        renderOnboardingModal();
      } else {
        ONBOARDING_STATE.step = 4;
        renderOnboardingModal();
      }
    }
  }, 260);
}

function handleOnboardingNextQuiz(){
  const quizQuestions = activePlacementQuestions();
  const q = quizQuestions[ONBOARDING_STATE.quizIndex];
  if (!q || !ONBOARDING_STATE.answers[q.id]) {
    toast('יש לבחור תשובה כדי להמשיך 🙂');
    return;
  }
  if (ONBOARDING_STATE.quizIndex < quizQuestions.length - 1) {
    ONBOARDING_STATE.quizIndex++;
  } else {
    ONBOARDING_STATE.step = 4;
  }
  renderOnboardingModal();
}

function handleOnboardingPrevQuiz(){
  if (ONBOARDING_STATE.quizIndex > 0) {
    ONBOARDING_STATE.quizIndex--;
    renderOnboardingModal();
  }
}

async function handleDiagnosticSubmit(){
  if (ONBOARDING_STATE.submitting) return;
  ONBOARDING_STATE.submitting = true;
  ONBOARDING_STATE.error = '';
  renderOnboardingModal();
  const scores = calculatePlacementScores(ONBOARDING_STATE.answers);
  const lang = ONBOARDING_STATE.learningLanguage || 'English';
  try {
    const res = await window.apiSync.saveAssessment({
      scores: { vocab: scores.vocab, reading: scores.reading, sentence: scores.sentence, verb: scores.verb, total: scores.total },
      answers: ONBOARDING_STATE.answers,
      language: lang,
    });
    if (res && res.user) {
      setStudentIdentity(res.user);
      S.settings.level = res.user.level || S.settings.level;
      if (res.moduleStage && res.moduleStage > (S.moduleStage||1)) S.moduleStage = res.moduleStage;
    }
    markAssessmentDone(lang, { level: scores.level });
    DIAGNOSTIC_OPEN=false;
    closeModal();
    render();
    updateHeader();
    toast('🎉 האבחון הושלם — Lomda מותאם לרמה שלך!');
  } catch (err) {
    ONBOARDING_STATE.submitting = false;
    ONBOARDING_STATE.error = err.message || 'שגיאה בשמירת האבחון';
    DIAGNOSTIC_OPEN=false;
    renderOnboardingModal();
  }
}

async function handleOnboardingSubmitRegistration(){
  if (ONBOARDING_STATE.diagnosticOnly) { await handleDiagnosticSubmit(); return; }
  if (ONBOARDING_STATE.submitting) return;
  ONBOARDING_STATE.submitting = true;
  ONBOARDING_STATE.error = '';
  renderOnboardingModal();

  const scores = calculatePlacementScores(ONBOARDING_STATE.answers);
  const payload = {
    username: ONBOARDING_STATE.username,
    password: ONBOARDING_STATE.password,
    displayName: ONBOARDING_STATE.name,
    gender: ONBOARDING_STATE.gender,
    learningLanguage: ONBOARDING_STATE.learningLanguage || 'English',
    nativeLanguage: 'Hebrew',
    uiLanguage: 'he',
    interests: ONBOARDING_STATE.interests,
    parentPhones: Array.isArray(ONBOARDING_STATE.parentPhones) ? ONBOARDING_STATE.parentPhones : [],
    parentNames: Array.isArray(ONBOARDING_STATE.parentNames) ? ONBOARDING_STATE.parentNames : [],
    assessment: {
      vocabScore: scores.vocab,
      readingScore: scores.reading,
      sentenceScore: scores.sentence,
      verbScore: scores.verb,
      totalScore: scores.total,
      scores: { total: scores.total },
      level: scores.level,
      answers: ONBOARDING_STATE.answers
    }
  };

  try {
    const result = await window.apiSync.signup(payload);
    rememberKnownStudent(ONBOARDING_STATE.username);
    await loadStudentAccount(result.user);
    closeModal();
    render();
    updateHeader();
    toast(`🎉 ברוך/ה הבא/ה ${result.user.displayName || result.user.username}! הלומדה האישית שלך מוכנה`);
  } catch (err) {
    ONBOARDING_STATE.submitting = false;
    ONBOARDING_STATE.error = err.message || 'אירעה שגיאה ביצירת המשתמש. יש לבדוק חיבור ולנסות שוב.';
    renderOnboardingModal();
  }
}
function logoutStudent(){
  if(window.adminApi?.impersonatingStudent()){
    exitAdminStudent();
    return;
  }
  saveNow();
  window.apiSync.flush().finally(()=>{
    window.apiSync.logout();
    S=freshState();
    clearStudentIdentity();
    installCurriculum({curriculum:null,courseId:'default'},true);
    render();
    openStudentLogin();
  });
}
function persistLocal(){
  try{ localStorage.setItem(stateStorageKey(), JSON.stringify(S)); lastSaved = Date.now(); }catch(e){ console.warn('save failed', e); }
}
function saveNow(){
  if(cloudReady()) cloudPush();
  else persistLocal();
}
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(()=>{ saveNow(); updateHeader(); }, 160);
}

function initCloudSync(){
  if(!window.apiSync) return;
  window.apiSync.on((event, payload) => {
    if(event === 'loaded'){
      applyCloud(payload && payload.data, payload && payload.updated_at);
    }else if(event === 'conflict'){
      applyCloud(payload && payload.data, payload && payload.updated_at);
      if(payload?.courseId && payload.courseId!==S.courseId){
        window.apiSync.curriculum().then(installCurriculum).then(()=>window.apiSync.load()).catch(error=>console.warn('[sync] course refresh failed:',error.message));
      }
    }else if(event === 'curriculum'){
      installCurriculum(payload);
      if(payload?.autoUnlocked?.moduleStage){
        const st=payload.autoUnlocked.moduleStage;
        const lvl=payload.autoUnlocked.level?` · ${payload.autoUnlocked.level}`:'';
        toast(CURRENT_UI_LANGUAGE==='es'?`🎉 ¡Tu siguiente etapa ya está abierta! Etapa ${st}${lvl}`:`🎉 השלב הבא נפתח אוטומטית! ברוכים הבאים לשלב ${st}${lvl}`);
      }
    }else if(event === 'saved'){
      if(typeof updateSyncBadge === 'function') updateSyncBadge(window.apiSync.storage()==='netlify-blobs'?'saved':'server');
      if(payload?.nextModuleUnlocked){
        window.apiSync.curriculum().then(assigned=>{
          if(payload.level) CURRENT_LEARNER_PROFILE.level=payload.level;
          installCurriculum(assigned,true);
          toast(CURRENT_UI_LANGUAGE==='es'?'🎉 ¡Felicidades! Has desbloqueado el siguiente módulo con 80+ en el examen.':'🎉 כל הכבוד! עברת את המבחן בציון 80+ והמודול הבא נפתח עבורך!');
        }).catch(error=>console.warn('[sync] next module unlock refresh failed:',error.message));
      }
    }else if(event === 'offline'){
      if(typeof updateSyncBadge === 'function') updateSyncBadge('offline');
    }else if(event === 'online'){
      if(typeof updateSyncBadge === 'function') updateSyncBadge('online');
      if(syncing) cloudPush(true);
    }else if(event === 'error'){
      if(typeof updateSyncBadge === 'function') updateSyncBadge('error',payload?.message);
    }else if(event === 'session'){
      if(payload&&payload.user){
        // Do not auto-sign-in on fresh app open: show login screen instead.
        // The user must explicitly tap "כניסה" to load an account.
        if(typeof updateSyncBadge==='function') updateSyncBadge('saved');
      }
    }else if(event === 'impersonation-ended'){
      exitAdminStudent(true);
    }else if(event === 'unauthorized'){
      if(window.adminApi?.isEnabled()){
        go('#/admin');
        return;
      }
      syncing=false;
      S=freshState();
      clearStudentIdentity();
      installCurriculum({curriculum:null,courseId:'default'});
      render();
      // #/home is the public landing page for visitors, so only deep links
      // into the app need the login prompt on top of it.
      const guestRoot=parts()[0];
      if(guestRoot && guestRoot!=='admin' && guestRoot!=='home') openStudentLogin();
    }
  });

  window.apiSync.init();
}
function markActive(){
  const t = todayKey();
  if(S.lastDay !== t){
    S.streak = (S.lastDay === dateKey(Date.now()-DAY)) ? (S.streak||0)+1 : 1;
    S.lastDay = t;
  }
  if(!S.activeDays[t]) S.activeDays[t] = 0;
}
function levelInfo(){ const lvl = Math.floor(S.xp/250)+1, into = S.xp%250; return {lvl, into, need:250, pct:Math.round(into/250*100)}; }
function addXP(n, node){
  if(!n) return;
  S.xp += n;
  S.daily.xp = (S.daily.xp||0)+n;
  if(S.activeDays[todayKey()]==null) S.activeDays[todayKey()]=0;
  S.activeDays[todayKey()] += n;
  floatXP(n,node);
  save();
}
function floatXP(n,node){
  const r = (node && node.getBoundingClientRect) ? node.getBoundingClientRect() : {left:innerWidth/2,top:innerHeight/2,width:0};
  const e = document.createElement('div');
  e.className='xpfloat'; e.textContent='+'+n+' XP';
  e.style.left = Math.max(20, r.left + r.width/2 - 18)+'px';
  e.style.top = Math.max(70, Math.min(r.top, innerHeight-80))+'px';
  document.body.appendChild(e); setTimeout(()=>e.remove(),1000);
}
function toast(t){
  const el=$('#toast'); if(!el) return;
  el.textContent=CURRENT_UI_LANGUAGE==='he'
    ?(currentHebrewGender()==='male'?masculineHebrew(t):t)
    :localizedText(t);
  el.classList.add('show');
  clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove('show'),2600);
}
function confetti(n=26){
  const ems=['🎉','⭐','✨','🌟','🎊','💫','⚡'];
  for(let i=0;i<n;i++){
    const s=document.createElement('span'); s.className='conf'; s.textContent=rnd(ems);
    s.style.left=Math.random()*100+'vw'; s.style.animationDelay=(Math.random()*.5)+'s';
    document.body.appendChild(s); setTimeout(()=>s.remove(),2800);
  }
}

/* ================= audio ================= */
let VOICE=null, AC=null, SPEAKING_CHAT_INDEX=null, SPEAKING_TOKEN=0, SPEAK_KEEPALIVE=null, SPEAK_CHUNK_TIMER=null, VOICE_HANDS_FREE=false;
function learningSpeechLocale(){
  const language=(CURRENT_LEARNER_PROFILE.learningLanguage||'English').toLowerCase();
  if(language.includes('arabic')) return 'ar-JO';
  if(language.startsWith('french')) return 'fr-FR';
  if(language.startsWith('spanish')) return 'es-ES';
  if(language.startsWith('russian')) return 'ru-RU';
  if(language.startsWith('hebrew')) return 'he-IL';
  return 'en-US';
}
function scoreVoiceNaturalness(v, targetLocale, langPrefix){
  const vLang = (v.lang || '').replace('_', '-').toLowerCase();
  const isExact = vLang === targetLocale;
  const isMatch = isExact || vLang.startsWith(langPrefix);
  if(!isMatch) return -9999;

  let score = 0;
  if(isExact) score += 45;
  else if(langPrefix==='en' && (vLang==='en-gb' || vLang==='en-us')) score += 30;

  const name = (v.name || '').toLowerCase();
  // Highest priority: Modern neural / natural voices (Edge Online Natural, macOS/iOS Enhanced, Google)
  if(name.includes('natural') || name.includes('neural')) score += 160;
  if(name.includes('online')) score += 110;
  if(name.includes('enhanced') || name.includes('premium') || name.includes('siri')) score += 105;
  if(v.localService === false) score += 45;

  // Top-tier natural voice personas across Windows Edge, Chrome, macOS, iOS, Android
  if(/\b(aria|jenny|ava|emma|andrew|brian|guy|sonia|ryan|libby|steffan|michelle|ana)\b/i.test(name)) score += 90;
  if(/\b(samantha|zoe|serena|allison|daniel|karen|moira|tessa|nicky|aaron)\b/i.test(name)) score += 70;
  if(/google us english|google uk english/i.test(name)) score += 85;
  else if(/google/i.test(name)) score += 60;
  if(/\b(denise|henri|vivienne|remy|rémy|eloise|éloïse|thomas|audrey|amélie|celeste)\b/i.test(name)) score += 85;
  if(/\b(elvira|alvaro|álvaro|mónica|jorge|paulina|dalia|paloma)\b/i.test(name)) score += 80;
  if(/\b(svetlana|dmitry|dariya|milena|yuri|katya|irina|pavel)\b/i.test(name)) score += 85;

  // Strongly penalize robotic legacy Windows SAPI5 & compact engines
  if(/\b(david|zira|mark|hazel|george|susan|heera|ravi|hortense|paul|julie)\b/i.test(name) && !name.includes('natural') && !name.includes('online')) score -= 110;
  if(name.includes('desktop') && !name.includes('natural')) score -= 70;
  if(name.includes('compact') || name.includes('espeak') || name.includes('whisper') || name.includes('eloquence')) score -= 140;

  return score;
}
function availableVoicesForLocale(locale){
  if(!('speechSynthesis' in window)) return [];
  const voices = speechSynthesis.getVoices() || [];
  if(!voices.length) return [];
  const targetLocale = (locale || learningSpeechLocale()).replace('_', '-').toLowerCase();
  const langPrefix = targetLocale.split('-')[0];
  return voices
    .map(v => ({ voice: v, score: scoreVoiceNaturalness(v, targetLocale, langPrefix) }))
    .filter(item => item.score > -5000)
    .sort((a, b) => b.score - a.score);
}
function findBestVoice(locale){
  const ranked = availableVoicesForLocale(locale);
  if(!ranked.length) return null;
  const preferred = S?.settings?.voiceName;
  if(preferred){
    const chosen = ranked.find(item => item.voice.name === preferred);
    if(chosen) return chosen.voice;
  }
  return ranked[0].voice;
}
function isNeuralVoice(voice){
  const n = (voice?.name || '').toLowerCase();
  return /natural|neural|online|enhanced|premium|google|siri/i.test(n) || voice?.localService === false;
}
function cleanSpeechText(text){
  return String(text || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*#`_~]/g, '')
    .replace(/\([^)]{1,40}\)/g, ' ')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s*([.!?…؟。，！？])\s*/g, '$1 ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}
function splitSpeechChunks(text){
  const clean = cleanSpeechText(text);
  if(!clean) return [];
  // Keep paragraph/newline boundaries, and split on Latin/Arabic/CJK sentence punctuation.
  const rawSentences = clean.match(/[^.!?…؟\n]+[.!?…؟]*\s*/g) || [clean];
  const chunks = [];
  rawSentences.forEach(s => {
    const part = s.trim();
    if(!part) return;
    if(part.length <= 165){ chunks.push(part); return; }
    // Split long clauses cleanly at commas/dashes/Arabic comma so Windows/Chrome never stalls
    const subParts = part.split(/(?<=[,;—–،])\s+/);
    let buf = '';
    subParts.forEach(sub => {
      if((buf + ' ' + sub).trim().length > 160 && buf){
        chunks.push(buf.trim());
        buf = sub;
      }else{
        buf = (buf + ' ' + sub).trim();
      }
    });
    if(buf){
      // Hard-split any remaining over-long run at word boundaries so TTS never stalls/truncates.
      if(buf.length > 165){
        const words = buf.split(/\s+/);
        let b = '';
        words.forEach(w => {
          if((b + ' ' + w).trim().length > 150 && b){
            chunks.push(b.trim());
            b = w;
          }else{
            b = (b + ' ' + w).trim();
          }
        });
        if(b) chunks.push(b.trim());
      }else{
        chunks.push(buf.trim());
      }
    }
  });
  return chunks;
}
function initVoice(){
  loadDialectAudio();
  if(!('speechSynthesis' in window)) return;
  const pick = () => {
    VOICE = findBestVoice(learningSpeechLocale());
  };
  pick();
  speechSynthesis.onvoiceschanged = pick;
}
function updateAvatarSpeaking(){
  const active=SPEAKING_CHAT_INDEX!==null && !SPEAK_PAUSED;
  $$('[data-chat-head-avatar] .lama-avatar').forEach(el=>el.classList.toggle('is-speaking',active));
  $$('.lama-avatar[data-speak-index]').forEach(el=>{
    el.classList.toggle('is-speaking', active && Number(el.dataset.speakIndex)===SPEAKING_CHAT_INDEX);
  });
}
function updateChatSpeakButtons(){
  $$('[data-chat-say]').forEach(btn=>{
    const idx=Number(btn.dataset.chatSay);
    const active=SPEAKING_CHAT_INDEX===idx;
    btn.classList.toggle('speaking',active);
    btn.setAttribute('aria-pressed',active?'true':'false');
  });
  $$('[data-chat-stop]').forEach(btn=>{
    const idx=Number(btn.dataset.chatStop);
    const active=SPEAKING_CHAT_INDEX===idx;
    btn.classList.toggle('hide',!active);
  });
  $$('[data-chat-pause]').forEach(btn=>{
    const idx=Number(btn.dataset.chatPause);
    const active=SPEAKING_CHAT_INDEX===idx;
    btn.classList.toggle('hide',!active);
    btn.textContent=SPEAK_PAUSED?'▶️':'⏸️';
    btn.title=SPEAK_PAUSED?'המשך השמעה':'השהיית השמעה';
    btn.setAttribute('aria-label',SPEAK_PAUSED?'המשך השמעה':'השהיית השמעה');
    btn.setAttribute('aria-pressed',SPEAK_PAUSED?'true':'false');
  });
  updateAvatarSpeaking();
}
function toggleSpeakPause(){
  if(!SPEAK_CTRL) return;
  if(SPEAK_PAUSED){
    SPEAK_PAUSED=false;
    try{ SPEAK_CTRL.resume(); }catch(e){}
  }else{
    SPEAK_PAUSED=true;
    try{ SPEAK_CTRL.pause(); }catch(e){}
  }
  updateChatSpeakButtons();
}
let ACTIVE_TTS_AUDIO=null;
let SPEAK_PAUSED=false;
let SPEAK_CTRL=null;
function stopSpeaking(){
  SPEAKING_TOKEN++;
  SPEAKING_CHAT_INDEX=null;
  SPEAK_PAUSED=false;
  SPEAK_CTRL=null;
  clearInterval(SPEAK_KEEPALIVE); SPEAK_KEEPALIVE=null;
  clearTimeout(SPEAK_CHUNK_TIMER); SPEAK_CHUNK_TIMER=null;
  if(ACTIVE_TTS_AUDIO){
    try{ ACTIVE_TTS_AUDIO.pause(); ACTIVE_TTS_AUDIO.src=''; }catch(e){}
    ACTIVE_TTS_AUDIO=null;
  }
  try{
    if('speechSynthesis' in window) speechSynthesis.cancel();
  }catch(e){}
  updateChatSpeakButtons();
  updateGlobalAudioStop();
}
function updateGlobalAudioStop(){
  const btn=document.getElementById('global-audio-stop');
  if(!btn) return;
  const playing = SPEAKING_TOKEN>0 && (ACTIVE_TTS_AUDIO || SPEAK_CTRL);
  btn.hidden = !playing;
}
// Expose for other modules (conv-bot, gemini-nested, news reader).
window.speak = speak;
window.stopSpeaking = stopSpeaking;
window.speakText = (text, lang) => speak(text, undefined, { locale: lang || undefined });
function playServerTtsChunks(chunks, langPrefix, rate, token, finishAll, startIdx=0){
  let idx=startIdx;
  let paused=false;
  let currentAudio=null;
  let failCount=0;
  const playNext=()=>{
    if(SPEAKING_TOKEN!==token || paused) return;
    if(idx>=chunks.length){ finishAll(true); return; }
    const textPart=chunks[idx].slice(0,210);
    const url=`/api/tts?lang=${encodeURIComponent(langPrefix||'ar')}&text=${encodeURIComponent(textPart)}`;
    const audio=new Audio(url);
    currentAudio=audio;
    ACTIVE_TTS_AUDIO=audio;
    try{ audio.playbackRate=clamp(rate||0.95, 0.7, 1.3); }catch(e){}
    audio.onended=()=>{
      if(SPEAKING_TOKEN!==token) return;
      ACTIVE_TTS_AUDIO=null;
      currentAudio=null;
      idx++;
      failCount=0;
      if(idx>=chunks.length) finishAll(true);
      else SPEAK_CHUNK_TIMER=setTimeout(playNext, 110);
    };
    const onFail=()=>{
      if(SPEAKING_TOKEN!==token) return;
      ACTIVE_TTS_AUDIO=null;
      currentAudio=null;
      failCount++;
      if(failCount<=1){
        // one retry per chunk, then skip to next chunk; do not loop
        SPEAK_CHUNK_TIMER=setTimeout(playNext, 250);
      }else{
        idx++; failCount=0;
        if(idx>=chunks.length) finishAll(false);
        else SPEAK_CHUNK_TIMER=setTimeout(playNext, 110);
      }
    };
    audio.onerror=onFail;
    audio.play().catch(onFail);
  };
  // Pause/resume: <audio> supports pause/resume in all browsers (unlike speechSynthesis on Android).
  SPEAK_CTRL={
    pause(){
      paused=true;
      clearTimeout(SPEAK_CHUNK_TIMER); SPEAK_CHUNK_TIMER=null;
      if(currentAudio){ try{ currentAudio.pause(); }catch(e){} }
      updateGlobalAudioStop();
    },
    resume(){
      if(!paused) return;
      paused=false;
      if(currentAudio && currentAudio.paused){ currentAudio.play().catch(()=>{}); }
      else playNext();
      updateGlobalAudioStop();
    },
  };
  playNext();
}
/* סוכן הקלטות בניב פלסטיני מדובר — public/audio/ar-ps/manifest.json ממפה משפט לקובץ אודיו.
   כשאין קובץ למשפט, ההשמעה נופלת חזרה ל-speechSynthesis/‏TTS בדיוק כמו היום. */
let DIALECT_AUDIO=null;
function dialectAudioKey(text){
  const s=String(text||'');
  let out='';
  let depth=0;
  for(const ch of s){
    if(ch==='('){ depth++; continue; }
    if(ch===')'){ if(depth>0) depth--; continue; }
    if(depth>0) continue;
    const code=ch.codePointAt(0);
    if(code>=0x0590 && code<=0x05FF) continue;
    out+=ch;
  }
  return out.split(/[ \t\r\n]+/).filter(Boolean).join(' ').trim();
}
async function loadDialectAudio(){
  if(DIALECT_AUDIO!==null) return DIALECT_AUDIO;
  try{
    const res=await fetch('/audio/ar-ps/manifest.json?v=4',{cache:'no-cache'});
    const data=res.ok?await res.json():null;
    DIALECT_AUDIO=(data && typeof data==='object' && !Array.isArray(data))?data:{};
  }catch(e){ DIALECT_AUDIO={}; }
  return DIALECT_AUDIO;
}
function playDialectAudio(file, token, finishAll, rate, onFail){
  const audio=new Audio(file);
  ACTIVE_TTS_AUDIO=audio;
  try{ audio.playbackRate=clamp(rate||1, 0.7, 1.3); }catch(e){}
  SPEAK_CTRL={
    pause(){ try{ audio.pause(); }catch(e){} },
    resume(){
      if(!audio.paused) return;
      audio.play().catch(()=>{ if(SPEAKING_TOKEN===token) onFail(); });
    },
  };
  audio.onended=()=>{
    if(SPEAKING_TOKEN!==token) return;
    ACTIVE_TTS_AUDIO=null;
    finishAll(true);
  };
  audio.onerror=()=>{
    if(SPEAKING_TOKEN!==token) return;
    ACTIVE_TTS_AUDIO=null;
    onFail();
  };
  audio.play().catch(()=>{
    if(SPEAKING_TOKEN!==token) return;
    ACTIVE_TTS_AUDIO=null;
    onFail();
  });
}
function noAudioModeOn(){ return Boolean(S?.settings?.noAudioMode); }
function speak(text, rate, options={}){
  try{
    // Respect the sound on/off setting: do not play when sound is disabled.
    if(S?.settings?.sound===false || S?.settings?.noAudioMode){
      if(typeof options.onDone==='function') options.onDone();
      return;
    }
    const token=++SPEAKING_TOKEN;
    window.__SPEAKING_TEXT=String(text||'');
    clearInterval(SPEAK_KEEPALIVE); SPEAK_KEEPALIVE=null;
    clearTimeout(SPEAK_CHUNK_TIMER); SPEAK_CHUNK_TIMER=null;
    if(ACTIVE_TTS_AUDIO){
      try{ ACTIVE_TTS_AUDIO.pause(); ACTIVE_TTS_AUDIO.src=''; }catch(e){}
      ACTIVE_TTS_AUDIO=null;
    }
    if('speechSynthesis' in window) speechSynthesis.cancel();
    SPEAK_PAUSED=false;
    SPEAK_CTRL=null;
    SPEAKING_CHAT_INDEX=Number.isInteger(options.chatIndex)?options.chatIndex:null;
    updateChatSpeakButtons();
    updateGlobalAudioStop();

    const rawText=String(text||'');
    const hasArabic=/[\u0600-\u06FF]/.test(rawText);
    // If Arabic text also includes Hebrew transliteration in parentheses, strip Hebrew so TTS speaks pure Arabic
    const preparedText=hasArabic
      ? rawText.replace(/\([^)]*[\u0590-\u05FF][^)]*\)/g,' ').replace(/[\u0590-\u05FF]+/g,' ').trim()
      : rawText;

    const chunks = splitSpeechChunks(preparedText);
    if(!chunks.length){
      SPEAKING_CHAT_INDEX=null;
      updateChatSpeakButtons();
      return;
    }

    const locale = options.locale || (hasArabic ? 'ar-JO' : speechLocaleForText(text));
    const langPrefix = locale.replace('_','-').toLowerCase().split('-')[0];
    const matchedVoice = options.voice || findBestVoice(locale);
    const voiceMatchesLang = matchedVoice && (matchedVoice.lang||'').replace('_','-').toLowerCase().startsWith(langPrefix);
    const voice = voiceMatchesLang ? matchedVoice : null;
    const neural = isNeuralVoice(voice);
    const baseRate = Number(rate || S?.settings?.ttsRate || (neural ? 0.96 : 0.92));
    const finalRate = clamp(baseRate, 0.65, 1.25);

    const finishAll = (completed) => {
      if(SPEAKING_TOKEN !== token) return;
      clearInterval(SPEAK_KEEPALIVE); SPEAK_KEEPALIVE=null;
      clearTimeout(SPEAK_CHUNK_TIMER); SPEAK_CHUNK_TIMER=null;
      if(ACTIVE_TTS_AUDIO){
        try{ ACTIVE_TTS_AUDIO.pause(); }catch(e){}
        ACTIVE_TTS_AUDIO=null;
      }
      SPEAK_PAUSED = false;
      SPEAK_CTRL = null;
      SPEAKING_CHAT_INDEX = null;
      updateChatSpeakButtons();
      if(completed && typeof options.onDone === 'function') options.onDone();
    };

    // 1) הקלטה אמיתית בניב (אם קיימת) — pause/resume אמיתי דרך <audio>.
    const dialectFile = (DIALECT_AUDIO && hasArabic && options.allowDialect !== false)
      ? DIALECT_AUDIO[dialectAudioKey(preparedText)] || DIALECT_AUDIO[preparedText]
      : '';
    if(dialectFile){
      playDialectAudio(dialectFile, token, finishAll, 1, () => {
        if(SPEAKING_TOKEN===token) speak(text, rate, {...options, allowDialect:false});
      });
      return;
    }

    // If no native voice for this language is installed (very common for Arabic) or speechSynthesis is unavailable,
    // immediately stream crisp MP3 audio via /api/tts!
    // French: browser voices are often missing or silent, so always stream French audio from /api/tts.
    // Arabic: Palestinian dialect recordings only. Never fall back to fusha (MSA) server TTS.
    //   If a Palestinian recording exists it was already played above. Otherwise use a local Arabic voice
    //   if one is installed; if none, finish silently rather than speak fusha.
    if(langPrefix === 'ar'){
      // Never fusha: no server TTS for Arabic. Use a local Arabic voice if present, else finish silently.
      if(!voice || !('speechSynthesis' in window)){
        finishAll(false);
        return;
      }
    } else if(!('speechSynthesis' in window) || !voice || langPrefix==='fr'){
      playServerTtsChunks(chunks, langPrefix, finalRate, token, finishAll, 0);
      return;
    }

    // Prevent Chrome/Windows speechSynthesis 15-second pause bug
    const startKeepAlive = () => {
      clearInterval(SPEAK_KEEPALIVE);
      SPEAK_KEEPALIVE = setInterval(() => {
        if(SPEAKING_TOKEN !== token){ clearInterval(SPEAK_KEEPALIVE); return; }
        try{
          if(speechSynthesis.speaking && !speechSynthesis.paused){
            speechSynthesis.pause();
            speechSynthesis.resume();
          }
        }catch(e){}
      }, 10000);
    };

    let idx = 0;
    let selfPaused = false;
    const speakNext = () => {
      if(SPEAKING_TOKEN !== token || selfPaused) return;
      if(idx >= chunks.length){ finishAll(true); return; }
      const u = new SpeechSynthesisUtterance(chunks[idx]);
      u.lang = voice?.lang || locale;
      u.rate = finalRate;
      u.pitch = neural ? 1.0 : 1.01;
      u.volume = 1.0;
      if(voice) u.voice = voice;
      u.onend = () => {
        if(SPEAKING_TOKEN !== token || selfPaused) return;
        idx++;
        if(idx >= chunks.length) finishAll(true);
        else SPEAK_CHUNK_TIMER = setTimeout(speakNext, 125);
      };
      u.onerror = () => {
        if(SPEAKING_TOKEN !== token || selfPaused) return;
        clearInterval(SPEAK_KEEPALIVE); SPEAK_KEEPALIVE=null;
        playServerTtsChunks(chunks, langPrefix, finalRate, token, finishAll, idx);
      };
      speechSynthesis.speak(u);
    };
    // באנדרואיד pause() של speechSynthesis מתנהג כמו cancel(), לכן ההשהיה מבטלת
    // וההמשך חוזר ומנגן מהמשפט הנוכחי — התנהגות זהה בכל מכשיר.
    SPEAK_CTRL = {
      pause(){
        selfPaused = true;
        clearTimeout(SPEAK_CHUNK_TIMER); SPEAK_CHUNK_TIMER = null;
        clearInterval(SPEAK_KEEPALIVE); SPEAK_KEEPALIVE = null;
        try{ speechSynthesis.cancel(); }catch(e){}
      },
      resume(){
        if(!selfPaused) return;
        selfPaused = false;
        startKeepAlive();
        speakNext();
      },
    };
    startKeepAlive();
    speakNext();
  }catch(e){
    SPEAKING_CHAT_INDEX=null;
    updateChatSpeakButtons();
  }
}
function openVoicePickerModal(){
  const locale = learningSpeechLocale();
  const ranked = availableVoicesForLocale(locale);
  const activeVoice = findBestVoice(locale);
  const sampleText = locale.startsWith('fr')
    ? 'Bonjour ! Je suis ravi de pratiquer le français avec toi aujourd\'hui.'
    : locale.startsWith('ru')
      ? 'Привет! Я рад практиковать русский язык с тобой сегодня.'
      : locale.startsWith('es')
        ? '¡Hola! Estoy encantado de practicar español contigo hoy.'
        : locale.startsWith('he')
          ? 'שלום! כיף לתרגל איתך עברית היום.'
          : 'Hi there! I am excited to practice speaking with you today.';
  openModal(`<button class="x" data-close>✕</button>
    <h3>🎙️ בחירת קול ומהירות לשיחה</h3>
    <p class="small muted">בחר/י את הקול שנשמע הכי טבעי ונעים במכשיר שלך (קולות <b>Natural / Online / Google</b> נשמעים הכי אנושיים).</p>
    <div class="field" style="margin-top:12px">
      <label>מהירות דיבור</label>
      <div class="row">
        ${[[0.82,'🐢 איטי (0.82×)'],[0.95,'✨ טבעי (0.95×)'],[1.08,'⚡ שוטף (1.08×)']].map(([r,lbl])=>`<button class="chip ${Math.abs((S.settings.ttsRate||0.95)-r)<0.06?'active':''}" data-act="voice-set-rate" data-rate="${r}">${lbl}</button>`).join('')}
      </div>
    </div>
    <div class="field" style="margin-top:12px">
      <label>קולות זמינים (${ranked.length})</label>
      <div class="voice-list">
        <button class="voice-item ${!S.settings.voiceName?'active':''}" data-act="voice-select" data-voice="">
          <div><b>✨ בחירה אוטומטית (הקול הטבעי ביותר)</b><div class="tiny muted">${esc(ranked[0]?.voice?.name||'ברירת מחדל של הדפדפן')}</div></div>
          <span class="tag lime">מומלץ</span>
        </button>
        ${ranked.slice(0,14).map(({voice,score})=>`<div class="voice-item ${S.settings.voiceName===voice.name?'active':''}">
          <button class="voice-pick-main" data-act="voice-select" data-voice="${escA(voice.name)}">
            <b>${esc(voice.name.replace(/Microsoft |Google /g,''))}</b>
            <div class="tiny muted">${esc(voice.lang)} ${score>=160?'· ⭐ קול טבעי (Neural)':''}</div>
          </button>
          <button class="iconbtn" data-act="voice-preview" data-voice="${escA(voice.name)}" title="השמעת דוגמה" aria-label="השמעת דוגמה">🔊</button>
        </div>`).join('')||'<p class="small muted">הדפדפן עדיין טוען את רשימת הקולות. נסו לפתוח שוב בעוד שנייה.</p>'}
      </div>
    </div>
    <div class="row" style="margin-top:12px">
      <button class="btn primary wide" data-act="voice-preview-current" data-sample="${escA(sampleText)}">🔊 שמע/י דוגמה עם הקול הנבחר</button>
      <button class="btn ghost wide" data-close>סיום</button>
    </div>`);
}
function beep(ok){
  if(S.settings && !S.settings.sound) return;
  try{
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    const seq = ok ? [[660,0],[880,.11]] : [[210,0]];
    seq.forEach(([f,d])=>{
      const o=AC.createOscillator(), g=AC.createGain();
      o.frequency.value=f; o.type=ok?'sine':'triangle'; g.gain.value=.06;
      o.connect(g); g.connect(AC.destination); o.start(AC.currentTime+d); o.stop(AC.currentTime+d+.16);
    });
  }catch(e){}
}
function listenOnce(lang,onRes,onErr,onEnd,onInterim){
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!window.isSecureContext){ onErr&&onErr('secure-context'); onEnd&&onEnd(); return null; }
  const mediaDevices=navigator.mediaDevices;
  const requestPermission=typeof mediaDevices?.getUserMedia==='function';
  const appleMobile=/iPad|iPhone|iPod/i.test(navigator.userAgent)
    || (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!Recognition&&!requestPermission){ onErr&&onErr('unsupported'); onEnd&&onEnd(); return null; }

  let recognition=null, timer=null, finished=false, receivedResult=false, bestInterim='';
  const finish=(error)=>{
    if(finished) return;
    finished=true;
    clearTimeout(timer);
    if(error&&recognition){ try{ recognition.abort(); }catch(e){} }
    if(!receivedResult && bestInterim && (!error || error==='no-speech')){
      receivedResult=true;
      onRes&&onRes([bestInterim]);
      onEnd&&onEnd();
      return;
    }
    if(error) onErr&&onErr(error);
    onEnd&&onEnd();
  };
  const controller={
    stop(){
      if(recognition){ try{ recognition.stop(); }catch(e){} }
      setTimeout(()=>finish(), 180);
    }
  };
  const mapError=(error)=>{
    const name=String(error&&((error.name)||(error.error))||error||'');
    if(['NotAllowedError','PermissionDeniedError','SecurityError','not-allowed','service-not-allowed'].includes(name)) return 'not-allowed';
    if(['NotFoundError','DevicesNotFoundError','audio-capture'].includes(name)) return 'no-microphone';
    if(['NotReadableError','TrackStartError'].includes(name)) return 'microphone-busy';
    if(['AbortError','InvalidStateError'].includes(name)) return 'microphone-busy';
    if(name==='no-speech'||name==='timeout') return 'no-speech';
    if(name==='network') return 'network';
    return 'error';
  };

  const startRecognition=()=>{
    if(finished||!Recognition) return;
    try{
      recognition=new Recognition();
      recognition.lang=lang;
      recognition.interimResults=Boolean(onInterim);
      recognition.maxAlternatives=5;
      recognition.onresult=ev=>{
        if(finished||receivedResult) return;
        let interimText='';
        for(let i=ev.resultIndex;i<ev.results.length;i++){
          const res=ev.results[i];
          if(res.isFinal){
            receivedResult=true;
            const alts=[...res].map(item=>item.transcript.trim()).filter(Boolean);
            onRes&&onRes(alts);
            return;
          }else{
            interimText+=(res[0]?.transcript||'');
          }
        }
        if(interimText.trim()){
          bestInterim=interimText.trim();
          onInterim&&onInterim(bestInterim);
        }
      };
      recognition.onerror=ev=>finish(receivedResult?null:mapError(ev));
      recognition.onend=()=>finish(receivedResult?null:'no-speech');
      recognition.start();
    }catch(error){ finish(mapError(error)); }
  };
  timer=setTimeout(()=>finish('timeout'),20000);
  if(requestPermission){
    try{
      const permission=mediaDevices.getUserMedia({audio:true,video:false});
      if(Recognition&&appleMobile) startRecognition();
      permission.then(stream=>{
        stream.getTracks().forEach(track=>track.stop());
        if(!Recognition) finish('unsupported');
        else if(!appleMobile) startRecognition();
      }).catch(error=>finish(mapError(error)));
    }catch(error){ finish(mapError(error)); }
  }else if(Recognition) startRecognition();
  return finished ? null : controller;
}
let RECOGNIZER=null;
function microphoneErrorText(code){
  if(code==='secure-context') return 'כדי להשתמש במיקרופון צריך לפתוח את האתר ב-HTTPS או ב-localhost.';
  if(code==='permission-unavailable') return 'הדפדפן לא מאפשר גישה למיקרופון. נסי לפתוח את האפליקציה בדפדפן מעודכן.';
  if(code==='unsupported') return 'הדפדפן לא תומך בזיהוי דיבור. אפשר להקליד את התשובה במקום.';
  if(code==='not-allowed') return 'הגישה למיקרופון נדחתה. אשרי מיקרופון בהגדרות האתר או הדפדפן ונסי שוב.';
  if(code==='no-microphone') return 'לא נמצא מיקרופון זמין במכשיר.';
  if(code==='microphone-busy') return 'המיקרופון בשימוש באפליקציה אחרת. סגרי אותה ונסי שוב.';
  if(code==='no-speech') return 'לא זיהיתי דיבור. דברי קרוב יותר למיקרופון ונסי שוב.';
  if(code==='network') return 'שירות זיהוי הדיבור לא זמין כרגע. אפשר להקליד את התשובה.';
  return 'לא הצלחתי להפעיל את המיקרופון. בדקי את ההרשאות ונסי שוב.';
}
function setChatMicState(listening){
  const btn=$('#chat-mic');
  if(!btn) return;
  btn.classList.toggle('rec',listening);
  btn.setAttribute('aria-label',listening?'עצירת הקלטה':'קלט קולי');
  btn.title=listening?'לחצי כדי לעצור':'דברי למיקרופון';
}
const A11Y_PREFS_KEY='lamda_a11y_v1';
function loadA11yPrefs(){
  try{
    const raw=localStorage.getItem(A11Y_PREFS_KEY);
    return raw?JSON.parse(raw):{};
  }catch(_){ return {}; }
}
function saveA11yPrefs(patch){
  const cur=loadA11yPrefs();
  const next={...cur,...patch};
  try{ localStorage.setItem(A11Y_PREFS_KEY, JSON.stringify(next)); }catch(_){}
  if(S&&S.settings){
    if(next.fontScale!=null) S.settings.fontScale=next.fontScale;
    if(next.colorMode!=null) S.settings.colorMode=next.colorMode;
    if(next.highContrast!=null) S.settings.highContrast=next.highContrast;
    if(next.readingSpacing!=null) S.settings.readingSpacing=next.readingSpacing;
    if(next.grayscale!=null) S.settings.grayscale=next.grayscale;
    if(next.highlightLinks!=null) S.settings.highlightLinks=next.highlightLinks;
    if(next.reduceMotion!=null) S.settings.reduceMotion=next.reduceMotion;
  }
  applyFontScale();
  return next;
}
function activeA11yPrefs(){
  const saved=loadA11yPrefs();
  const st=(S&&S.settings)||{};
  return {
    fontScale: Number(saved.fontScale ?? st.fontScale ?? 1) || 1,
    colorMode: (saved.colorMode ?? st.colorMode ?? 'dark')==='light'?'light':'dark',
    highContrast: Boolean(saved.highContrast ?? st.highContrast),
    readingSpacing: Boolean(saved.readingSpacing ?? st.readingSpacing),
    grayscale: Boolean(saved.grayscale ?? st.grayscale),
    highlightLinks: Boolean(saved.highlightLinks ?? st.highlightLinks),
    reduceMotion: Boolean(saved.reduceMotion ?? st.reduceMotion)
  };
}
function applyFontScale(){
  const p=activeA11yPrefs();
  const root=document.documentElement;
  root.style.setProperty('--fs', clamp(p.fontScale, 0.85, 1.4));
  if(p.colorMode==='light') root.setAttribute('data-color-mode','light');
  else root.removeAttribute('data-color-mode');
  if(p.highContrast) root.setAttribute('data-contrast','high');
  else root.removeAttribute('data-contrast');
  if(p.readingSpacing) root.setAttribute('data-reading-spacing','true');
  else root.removeAttribute('data-reading-spacing');
  if(p.grayscale) root.setAttribute('data-grayscale','true');
  else root.removeAttribute('data-grayscale');
  if(p.highlightLinks) root.setAttribute('data-highlight-links','true');
  else root.removeAttribute('data-highlight-links');
  if(p.reduceMotion) root.setAttribute('data-reduce-motion','true');
  else root.removeAttribute('data-reduce-motion');
  const metaTheme=document.querySelector('meta[name="theme-color"]');
  if(metaTheme) metaTheme.setAttribute('content', p.colorMode==='light'?'#f4f7fb':'#0b1220');
  const modeBtn=$('#btn-color-mode');
  const isEsMode=CURRENT_UI_LANGUAGE==='es';
  if(modeBtn) modeBtn.textContent=p.colorMode==='light'
    ?(isEsMode?'🌙 Modo oscuro':'🌙 מצב כהה')
    :(isEsMode?'☀️ Modo claro':'☀️ מצב בהיר');
}
function openAccessibilityModal(){
  const p=activeA11yPrefs();
  const pct=Math.round(p.fontScale*100);
  const toggleBtn=(key,icon,label,on)=>`<button type="button" class="a11y-toggle ${on?'active':''}" data-act="a11y-toggle" data-key="${key}" aria-pressed="${on}">
    <span><span aria-hidden="true">${icon}</span> ${label}</span>
    <span class="state">${on?'פעיל':'כבוי'}</span>
  </button>`;
  openModal(`<button class="x" data-close aria-label="סגור תפריט נגישות">✕</button>
    <h3>♿ תפריט נגישות — תקן ישראלי ת״י 5568 (AA)</h3>
    <p class="small muted">ההתאמות נשמרות אוטומטית בדפדפן ופועלות הן בדף הנחיתה והן בכל מסכי האפליקציה. קיצור מקלדת: <kbd>Alt+A</kbd>.</p>
    <div class="a11y-font-bar">
      <span class="small"><b>גודל טקסט:</b> ${pct}%</span>
      <div class="row" style="gap:6px">
        <button type="button" class="btn xs ghost" data-act="a11y-font" data-delta="-0.1" aria-label="הקטן טקסט">A-</button>
        <button type="button" class="btn xs ghost" data-act="a11y-font" data-reset="1" aria-label="גודל טקסט רגיל">100%</button>
        <button type="button" class="btn xs primary" data-act="a11y-font" data-delta="0.1" aria-label="הגדל טקסט">A+</button>
      </div>
    </div>
    <div class="a11y-grid" role="group" aria-label="התאמות נגישות">
      ${toggleBtn('highContrast','◐','ניגודיות גבוהה',p.highContrast)}
      ${toggleBtn('colorModeLight','☀️','מצב בהיר',p.colorMode==='light')}
      ${toggleBtn('readingSpacing','🔤','ריווח וגופן קריא',p.readingSpacing)}
      ${toggleBtn('highlightLinks','🔗','הדגשת קישורים',p.highlightLinks)}
      ${toggleBtn('grayscale','⬛','גווני אפור',p.grayscale)}
      ${toggleBtn('reduceMotion','⏸️','עצירת אנימציות',p.reduceMotion)}
    </div>
    <div class="divider"></div>
    <div class="row" style="justify-content:space-between;align-items:center">
      <button type="button" class="btn sm ghost" data-act="a11y-reset">🔄 איפוס נגישות</button>
      <button type="button" class="btn sm primary" data-act="a11y-statement">📄 הצהרת נגישות מלאה</button>
    </div>`);
}
function pageAccessibility(){
  return `<div class="page a11y-statement">
    <div class="page-head">
      <button class="back" data-go="#/home" aria-label="חזרה לדף הבית">→</button>
      <div>
        <div class="unit-kicker">תקן ישראלי ת״י 5568 · WCAG 2.1 AA</div>
        <h1 class="page-title">♿ הצהרת נגישות — Lamdaa</h1>
      </div>
      <button type="button" class="btn sm primary" style="margin-inline-start:auto" data-act="a11y-open">פתח כלי נגישות</button>
    </div>
    <div class="card">
      <p>אנו ב-<b>Lamdaa — Language Coach</b> רואים חשיבות עליונה במתן שירות שוויוני, מכבד, עצמאי ונגיש לכלל הלומדים והגולשים, לרבות אנשים עם מוגבלות, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, תשנ״ח-1998 ותקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע״ג-2013.</p>

      <h2>1. רמת הנגישות באתר</h2>
      <p>האתר והאפליקציה עוצבו ופותחו בהתאם להנחיות התקן הישראלי <b>ת״י 5568</b> (המבוסס על הנחיות הנגישות הבינלאומיות <b>WCAG 2.1</b>) ברמת <b>AA</b>.</p>

      <h2>2. התאמות הנגישות שבוצעו באתר ובדף הנחיתה</h2>
      <ul>
        <li><b>תפריט נגישות זמין בכל עמוד (כפתור ♿ או קיצור Alt+A):</b> מאפשר הגדלה והקטנה של טקסט (85%–140%), מעבר למצב בהיר/כהה, מצב ניגודיות גבוהה, גווני אפור, הדגשת קישורים וכפתורים, ריווח מוגדל לקריאה ועצירת אנימציות והבהובים.</li>
        <li><b>ניווט מלא באמצעות מקלדת:</b> קישור "דלג לתוכן הראשי" בראש העמוד, מיקוד מקלדת ברור (Focus Visible), וקיצורי מקלדת לתרגילים (1–4 לבחירה, Enter להבא, H לרמז, R להשמעה).</li>
        <li><b>תמיכה בקוראי מסך וטכנולוגיות מסייעות:</b> מבנה כותרות היררכי, תגיות סמנטיות (header, nav, main, section, footer), מאפייני ARIA (aria-label, aria-live, aria-pressed, role="dialog"), והסתרת אייקונים דקורטיביים מקורא מסך.</li>
        <li><b>תמיכה קולית ורב-חושית:</b> הקראת טקסטים ומילים עם שליטה במהירות ההקראה (איטי / טבעי / שוטף), תרגום מיידי בלחיצה, ותמיכה ב-<code>prefers-reduced-motion</code>.</li>
        <li><b>יחסי ניגודיות צבעים:</b> פלטת צבעים יוניסקס עם ניגודיות העומדת בדרישות WCAG 2.1 AA, בנוסף למצב ניגודיות גבוהה ייעודי.</li>
      </ul>

      <h2>3. תאימות דפדפנים</h2>
      <p>האתר נבדק ונמצא תואם לדפדפנים המודרניים הנפוצים (Chrome, Edge, Safari, Firefox) במחשב נייח, בטאבלט ובטלפון נייד (iOS ו-Android).</p>

      <h2>4. סייגים לנגישות ושיפור מתמיד</h2>
      <p>אנו ממשיכים לפעול לשיפור מתמיד של הנגישות בכל עדכון של המערכת. ייתכן שחלק מרכיבי צד שלישי (כגון קולות הקראה של מערכת ההפעלה) תלויים בהגדרות הדפדפן או המכשיר של המשתמש.</p>

      <h2>5. פרטי רכז נגישות ודרכי פנייה</h2>
      <p>נתקלתם בקושי בגלישה או בתקלת נגישות? נשמח מאוד לקבל פנייה ולטפל בה בהקדם (מענה ראשוני תוך עד 5 ימי עסקים):</p>
      <ul>
        <li><b>רכז נגישות:</b> אביב אשכנזי</li>
        <li><b>דוא״ל לפניות נגישות:</b> <a href="mailto:avivashke95@gmail.com">avivashke95@gmail.com</a></li>
      </ul>
      <p class="tiny muted" style="margin-top:12px"><b>תאריך עדכון ההצהרה:</b> נובמבר 2026</p>
    </div>
  </div>`;
}
function ensureLangProfiles(){
  if(!S.langProfiles || typeof S.langProfiles!=='object') S.langProfiles={};
  return S.langProfiles;
}
function snapshotActiveLanguageToProfile(lang){
  const target=lang||CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const profiles=ensureLangProfiles();
  try{
    profiles[target]={
      prog: JSON.parse(JSON.stringify(S.prog||{})),
      words: JSON.parse(JSON.stringify(S.words||{})),
      rules: JSON.parse(JSON.stringify(S.rules||{})),
      unitPos: JSON.parse(JSON.stringify(S.unitPos||{})),
      seen: JSON.parse(JSON.stringify(S.seen||{intro:{},units:{}})),
      chat: JSON.parse(JSON.stringify(S.chat||{scenario:'',messages:[],history:[],localTurn:0,sessionStart:0,learned:{},sessions:0})),
      courseId: S.courseId||CURRENT_COURSE_ID||'',
      updatedAt: new Date().toISOString(),
    };
  }catch{}
}
function restoreLanguageFromProfile(lang){
  const profiles=ensureLangProfiles();
  const saved=profiles[lang];
  if(saved && typeof saved==='object'){
    S.prog=JSON.parse(JSON.stringify(saved.prog||{}));
    S.words=JSON.parse(JSON.stringify(saved.words||{}));
    S.rules=JSON.parse(JSON.stringify(saved.rules||{}));
    S.unitPos=JSON.parse(JSON.stringify(saved.unitPos||{}));
    S.seen=JSON.parse(JSON.stringify(saved.seen||{intro:{},units:{}}));
    S.chat=JSON.parse(JSON.stringify(saved.chat||{scenario:'',messages:[],history:[],localTurn:0,sessionStart:0,learned:{},sessions:0}));
  }else{
    S.prog={};
    S.words={};
    S.rules={};
    S.unitPos={};
    S.seen={intro:{},units:{}};
    S.chat={scenario:'',messages:[],history:[],localTurn:0,sessionStart:0,learned:{},sessions:0};
    snapshotActiveLanguageToProfile(lang);
  }
}
function getLanguageProgressSummary(lang){
  const activeLang=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const isActive=activeLang===lang;
  const src=isActive?S:(S.langProfiles?.[lang]||null);
  const solved=src?.prog?Object.values(src.prog).filter(p=>p&&p.correct>0).length:0;
  const words=src?.words?Object.keys(src.words).length:0;
  return { isActive, solved, words, started: isActive || solved>0 || words>0 };
}
function renderHomeLanguagesStrip(){
  const activeLang=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const visibleLangs=isEs
    ? LEARNING_LANGUAGE_OPTIONS.filter(l=>l.id!=='Spanish')
    : LEARNING_LANGUAGE_OPTIONS.filter(l=>l.id!=='Hebrew');
  return `<section class="lang-hub-card" aria-label="${isEs?'Seleccionar idioma de estudio':'בחירת שפת לימוד'}">
    <div class="lang-hub-head">
      <b>${isEs?'🌍 Mis idiomas — puedes aprender varios idiomas en tu cuenta':'🌍 השפות שלי — ניתן ללמוד כמה שפות באותו חשבון'}</b>
      <span class="tiny muted">${isEs?'Tu progreso en cada idioma se guarda por separado':'ההתקדמות בכל שפה נשמרת בנפרד'}</span>
    </div>
    <div class="lang-hub-grid" role="radiogroup" aria-label="${isEs?'Idiomas disponibles':'שפות לימוד זמינות'}">
      ${visibleLangs.map(l=>{
        const info=getLanguageProgressSummary(l.id);
        const statusText=isEs
          ? (info.isActive ? (info.solved>0?`✓ Activo · ${info.solved} ej.`:'✓ Idioma activo') : (info.solved>0?`${info.solved} ej. · Seguir`:'+ Empezar'))
          : (info.isActive ? (info.solved>0?`✓ פעיל · ${info.solved} תרגילים`:'✓ שפה פעילה') : (info.solved>0?`${info.solved} תרגילים · המשך`:'+ התחל לתרגל'));
        return `<button type="button" class="lang-hub-pill ${activeLang===l.id?'active':''}" data-act="switch-learning-lang" data-lang="${escA(l.id)}" role="radio" aria-checked="${activeLang===l.id}">
          <span class="flag" aria-hidden="true">${l.flag}</span>
          <span class="meta">
            <strong>${esc(langOptionLabel(l))}</strong>
            <span>${esc(statusText)}</span>
          </span>
        </button>`;
      }).join('')}
    </div>
  </section>`;
}
function openLanguageSwitcherModal(){
  const activeLang=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const isEs=CURRENT_UI_LANGUAGE==='es';
  openModal(`<button class="x" data-close>✕</button>
    <h3>${isEs?'🌍 Mis idiomas — elige qué idioma estudiar':'🌍 השפות שלי — בחר שפת לימוד'}</h3>
    <p class="small muted" style="margin-bottom:10px">${isEs
      ?'Puedes cambiar libremente entre varios idiomas dentro de tu cuenta. El vocabulario, los ejercicios y las conversaciones de cada idioma se guardan por separado, ¡y tus XP y racha se suman juntos!'
      :'אפשר לעבור בחופשיות בין כמה שפות בתוך המשתמש שלך. אוצר המילים, התרגילים והשיחות של כל שפה נשמרים בנפרד, וה-XP והרצף נצברים יחד!'}</p>
    <div class="lang-pick-grid" role="radiogroup" aria-label="${isEs?'Seleccionar idioma':'בחירת שפת לימוד'}">
      ${LEARNING_LANGUAGE_OPTIONS.map(l=>{
        const info=getLanguageProgressSummary(l.id);
        const badge=isEs
          ? (info.isActive ? '✓ Idioma activo ahora' : (info.solved>0||info.words>0 ? `${info.solved} ejercicios · ${info.words} palabras` : 'Toca para empezar'))
          : (info.isActive ? '✓ שפה פעילה כרגע' : (info.solved>0||info.words>0 ? `${info.solved} תרגילים · ${info.words} מילים` : 'לחץ כדי להתחיל ללמוד'));
        return `<button type="button" class="lang-pick-card ${activeLang===l.id?'active':''}" data-act="switch-learning-lang" data-lang="${escA(l.id)}" role="radio" aria-checked="${activeLang===l.id}">
          <span class="lang-pick-flag" aria-hidden="true">${l.flag}</span>
          <span class="lang-pick-meta">
            <b>${esc(langOptionLabel(l))}</b>
            <small>${esc(langOptionSub(l))}</small>
            <small style="color:${info.isActive?'var(--lime)':'var(--cyan)'};font-weight:700">${esc(badge)}</small>
          </span>
        </button>`;
      }).join('')}
    </div>`);
}
function switchLearningLanguage(lang){
  if(!lang) return;
  const prevLang=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  snapshotActiveLanguageToProfile(prevLang);
  if(lang===prevLang){
    updateHeader();
    render();
    return;
  }
  CURRENT_LEARNER_PROFILE.learningLanguage=lang;
  S.activeLanguage=lang;
  if(S&&S.settings) S.settings.learningLanguage=lang;
  restoreLanguageFromProfile(lang);
  VOICE=findBestVoice(learningSpeechLocale());
  if(lang===PRIMARY_LEARNING_LANGUAGE && PRIMARY_ASSIGNED_CURRICULUM){
    installCurriculum(PRIMARY_ASSIGNED_CURRICULUM, true);
  }else{
    installCurriculum({curriculum:null, courseId:`lang-${lang.toLowerCase().replace(/\s+/g,'-')}`, moduleStage:1}, true);
  }
  snapshotActiveLanguageToProfile(lang);
  S.courseId=CURRENT_COURSE_ID;
  S.courseSnapshot=courseSnapshot();
  if(typeof QS!=='undefined') QS=null;
  saveNow();
  if(cloudReady()) cloudPush();
  updateHeader();
  if(parts()[0]==='unit'){
    go('#/home');
  }else{
    render();
  }
  toast(`🌍 עברת ללימוד ${learningLanguageLabel(lang)} · ההתקדמות בכל שפה נשמרת בנפרד ✓`);
}
function speakBtn(text,label){
  return `<button class="iconbtn" data-say="${escA(text)}" aria-label="השמעת ${escA(label||text)}" title="השמעה">🔊</button>`;
}
function heTranslitLabel(text){
  return heTranslitText(String(text||'')).replace(/\s+/g,' ').trim();
}
/* Latin transliteration of Hebrew words is only for learners of Hebrew whose interface is not Hebrew.
   Hebrew speakers learning English (or any other language) read the Hebrew directly — no transliteration. */
function showHebrewTranslit(){
  return needsHebrewTranslit();
}
/* Latin pronunciation respelling (FREND, MYOO-zik) belongs to foreign-language courses.
   In the English course the Hebrew meaning plus the audio button are enough — no transliteration noise. */
function showWordPron(){
  return (CURRENT_LEARNER_PROFILE?.learningLanguage||'English')!=='English';
}
/* A Hebrew word the learner can tap to hear it read aloud in Hebrew. */
function heWordChip(text,label){
  return `<button type="button" class="he-word" data-say="${escA(text)}" aria-label="${escA('🔊 '+(label||text))}">${esc(text)}</button>`;
}
/* Target word inside an exercise: Hebrew stays, with a Spanish transliteration and audio. */
function targetWordHTML(word){
  const text=String(word||'');
  if(/[\u0590-\u05FF]/.test(text)){
    const translit=showHebrewTranslit()?`<span class="q-translit" dir="ltr">${esc(heTranslitLabel(text))}</span>`:'';
    return `<b class="he-target" dir="rtl"><button type="button" class="tap-word" data-say="${escA(text)}" aria-label="${escA('🔊 '+text)}">${esc(text)}</button></b>${translit}`;
  }
  return `<b class="en">${text}</b>`;
}

const COMMON_WORD_TRANSLATIONS={
  a:'מילת יידוע', an:'מילת יידוע', the:'ה־', i:'אני', you:'את/ה', he:'הוא', she:'היא', it:'זה',
  "i'm":'אני', "i've":'יש לי', "i'll":'אני א־', "you're":'את/ה', "you've":'יש לך',
  "he's":'הוא', "she's":'היא', "it's":'זה', "we're":'אנחנו', "they're":'הם/הן',
  "don't":'לא', "doesn't":'לא', "didn't":'לא', "can't":'לא יכול/ה', "isn't":'אינו/אינה',
  "aren't":'אינם/אינן', "wasn't":'לא היה/הייתה', "won't":'לא יהיה/תהיה',
  we:'אנחנו', they:'הם/הן', my:'שלי', your:'שלך', his:'שלו', her:'שלה', our:'שלנו',
  is:'הוא/היא', am:'אני', are:'הם/הן', was:'היה/הייתה', were:'היו', be:'להיות',
  have:'יש / להחזיק', has:'יש לו/לה', had:'היה לו/לה', do:'לעשות', does:'עושה',
  did:'עשה/עשתה', can:'יכול/ה', could:'יכול/ה', will:'יהיה / יעשה', would:'היה / הייתה',
  and:'ו־', or:'או', but:'אבל', because:'כי', with:'עם', for:'עבור', from:'מ־',
  in:'בתוך', on:'על / ב־', at:'ב־', to:'אל / ל־', of:'של', by:'על ידי',
  this:'זה / זאת', that:'ההוא / ההיא', these:'אלה', those:'ההם / ההן',
  what:'מה', when:'מתי', where:'איפה', who:'מי', why:'למה', how:'איך',
  not:'לא', very:'מאוד', more:'יותר', than:'מאשר', their:'שלהם/שלהן',
  every:'כל', after:'אחרי', before:'לפני', if:'אם', then:'אז', also:'גם',
  make:'להכין / ליצור', made:'הכין/הכינה', use:'להשתמש', uses:'משתמש/ת',
  work:'עבודה / לעבוד', works:'עובד/ת', want:'לרצות', wants:'רוצה',
  best:'הכי טוב/ה', love:'לאהוב / אהבה', likes:'אוהב/ת', liked:'אהב/ה', dance:'לרקוד / ריקוד',
  dances:'רוקד/ת', dancing:'ריקוד', big:'גדול/ה', small:'קטן/ה', good:'טוב/ה', nice:'נחמד/ה',
  new:'חדש/ה', old:'ישן/ה', fast:'מהר / מהיר/ה', high:'גבוה/ה', easy:'קל/ה', happy:'שמח/ה',
  friend:'חבר/ה', friends:'חברים/חברות', sister:'אחות', brother:'אח', day:'יום', days:'ימים',
  name:'שם', school:'בית ספר', student:'תלמיד/ה', students:'תלמידים/ות', visit:'לבקר',
  visits:'מבקר/ת', asks:'שואל/ת', asked:'שאל/ה', compare:'להשוות', compares:'משווה',
  different:'שונה', products:'מוצרים',   product:'מוצר', writes:'כותב/ת', us:'אותנו',
  starts:'מתחיל/ה', four:'ארבע', down:'למטה', local:'מקומי/ת', shop:'חנות', learn:'ללמוד',
  learned:'למד/ה', explains:'מסביר/ה', gives:'נותן/ת', reason:'סיבה', favorite:'אהוב/ה',
  choice:'בחירה', funny:'מצחיק/ה', party:'מסיבה', friday:'יום שישי',
  music:'מוזיקה', studio:'סטודיו', kind:'נחמד/ה', picture:'תמונה', costume:'תלבושת',
  phone:'טלפון', camera:'מצלמה', shoes:'נעליים', red:'אדום/ה', pink:'ורוד/ה',
};
const SPANISH_WORD_TRANSLATIONS={
  a:'un / una', an:'un / una', the:'el / la', i:'yo', you:'tú', he:'él', she:'ella', it:'eso',
  we:'nosotros / nosotras', they:'ellos / ellas', my:'mi', your:'tu', is:'es / está', am:'soy / estoy',
  are:'eres / estás', have:'tener', has:'tiene', can:'poder', do:'hacer', does:'hace',
  and:'y', or:'o', but:'pero', because:'porque', with:'con', for:'para', from:'de', in:'en',
  on:'sobre / en', at:'en', to:'a / para', of:'de', this:'este / esta', that:'ese / esa',
  what:'qué', when:'cuándo', where:'dónde', who:'quién', why:'por qué', how:'cómo',
  not:'no', very:'muy', more:'más', every:'cada', after:'después', before:'antes',
  friend:'amigo / amiga', friends:'amigos / amigas', sister:'hermana', brother:'hermano',
  day:'día', school:'escuela', student:'estudiante', learn:'aprender', learned:'aprendió',
  good:'bueno / buena', nice:'agradable', new:'nuevo / nueva', happy:'feliz', best:'mejor',
  love:'amar / encantar', dance:'bailar', dancing:'baile', song:'canción', music:'música',
  party:'fiesta', friday:'viernes', studio:'estudio', practice:'practicar', class:'clase',
  lesson:'lección', weekend:'fin de semana', always:'siempre', sometimes:'a veces',
  listen:'escuchar', wear:'llevar', meet:'encontrarse', watch:'mirar', sing:'cantar',
  jump:'saltar', spin:'girar', clap:'aplaudir', smile:'sonreír', stage:'escenario',
  step:'paso', move:'moverse', funny:'divertido / divertida', favorite:'favorito / favorita',
};
let wordBubbleTimer=null;
function learningLangInHe(lang){
  const l=lang||CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  if(l==='Palestinian Arabic') return 'בערבית';
  if(l==='Spanish') return 'בספרדית';
  if(l==='French') return 'בצרפתית';
  if(l==='Russian') return 'ברוסית';
  if(l==='Hebrew') return 'בעברית';
  return 'באנגלית';
}
function stripArabicDiacritics(s){
  return String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').trim();
}
/* Word-level Hebrew transliteration taken from the pedagogical dictionary
   (each entry stores its pronunciation in parentheses, e.g. 'קפה (אַהְוֶוה)'). */
function arabicWordTranslit(word){
  const raw=String(word||'').replace(/[^\u0621-\u064A\u0671-\u06D3]/g,'');
  const key=stripArabicDiacritics(raw);
  if(!key) return '';
  const tries=[key, key.replace(/^(?:و|ب|ل|ال|وال|بال|لل|عال)/,'')];
  for(const k of tries){
    const entry=COMMON_ARABIC_TRANSLATIONS[k];
    if(!entry) continue;
    const text=String(entry).trim();
    const m=text.match(/\(([^()]*[\u0590-\u05FF][^()]*)\)/);
    if(m) return m[1].trim();
    if(/^[\u0590-\u05FF\s׳\u05F3]+$/.test(text)) return text;
  }
  return '';
}
function arabicToHebrewTranslit(text){
  const map={
    'ا':'א','أ':'א','إ':'א','آ':'אָא','ب':'בּ','ت':'ת','ث':'ת׳','ج':'ג׳','ح':'ח','خ':'ח׳',
    'د':'ד','ذ':'ד׳','ر':'ר','ز':'ז','س':'ס','ش':'ש','ص':'ס','ض':'ד','ط':'ט','ظ':'ז',
    'ع':'ע','غ':'ע׳','ف':'פֿ','ق':'א','ك':'כּ','ل':'ל','م':'מ','ن':'נ','ه':'ה','ة':'ה',
    'و':'ו','ي':'י','ى':'א','ئ':'א','ؤ':'ו','ء':'א',
    '،':',','؟':'?','؛':';','٪':'%'
  };
  const translateOther=chunk=>chunk.split('').map(ch=>map[ch]!==undefined?map[ch]:ch).join('');
  return String(text||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').split(/(\s+)/).map(part=>{
    if(!part||/^\s+$/.test(part)) return part;
    const letters=part.replace(/[^\u0621-\u064A\u0671-\u06D3]/g,'');
    const rest=part.replace(/[\u0621-\u064A\u0671-\u06D3]/g,'');
    const known=letters?arabicWordTranslit(letters):'';
    return (known || translateOther(letters)) + translateOther(rest);
  }).join('');
}
/* Hebrew transliteration of an Arabic string: prefers a transliteration already
   embedded in parentheses, then the word dictionary, then letter-by-letter. */
function arabicTranslitFor(text){
  const raw=String(text||'');
  const m=raw.match(/\(([^()]*[\u0590-\u05FF][^()]*)\)/);
  if(m&&m[1].trim()) return m[1].trim();
  return arabicToHebrewTranslit(raw).trim();
}
function isArabicCourse(){
  return (CURRENT_LEARNER_PROFILE&&CURRENT_LEARNER_PROFILE.learningLanguage==='Palestinian Arabic')
    || (S&&S.activeLanguage==='Palestinian Arabic');
}
let AR_TRANSLIT_SEQ=0;
/* A small button under an Arabic text that reveals its Hebrew transliteration. */
function arTranslitHTML(text){
  if(!isArabicCourse()) return '';
  const raw=String(text||'');
  if(!/[\u0600-\u06FF]/.test(raw)) return '';
  const translit=arabicTranslitFor(raw);
  if(!translit) return '';
  const id=`ar-translit-${++AR_TRANSLIT_SEQ}`;
  return `<div class="ar-translit-wrap" data-no-i18n><button type="button" class="ar-translit-btn" data-act="ar-translit-toggle" aria-expanded="false" aria-controls="${id}">🔤 תעתיק עברי</button><div class="ar-translit-inline" id="${id}" dir="rtl" hidden>${esc(translit)}</div></div>`;
}
const AR_LETTER_TEST=/[\u0600-\u06FF]/;
/* Safety net: after every render, any Arabic text that does not already have a
   transliteration button gets one. Word-tappable areas are skipped on purpose —
   there every word is already tappable for audio, transliteration and translation. */
function arEnhanceTranslit(root){
  const arabicCourse=isArabicCourse();
  if(!arabicCourse&&!isRussianCourse()) return;
  const scope=(root&&root.querySelectorAll)?root:document.getElementById('main');
  if(!scope) return;
  const SKIP='.ar-translit-wrap,.reading-text,.ra-passage,.ex-sentence,.opts,.opt-wrap,.gap-translit,.opt-translit,[data-no-translit],input,textarea,select,script,style';
  const groups=new Map();
  for(const el of scope.querySelectorAll('li,p,div,span,td,th,dd,dt,h1,h2,h3,h4,small,b,strong,button')){
    if(el.dataset.arTranslitDone==='1') continue;
    if(el.closest(SKIP)) continue;
    let own='';
    for(const node of el.childNodes){ if(node.nodeType===3) own+=' '+node.nodeValue; }
    if(!own.trim()) continue;
    const test=arabicCourse?AR_LETTER_TEST:RU_LETTER_TEST;
    const target=own.split(/\s+/).filter(t=>test.test(t)).join(' ').trim();
    if(!target) continue;
    const bank=el.closest('.gap-bank,.scr-bank,.scr-zone,.reading-vocab-strip,.reading-card');
    const anchor=bank || el.closest('.opt-row') || el.closest('button') || el.closest('li,p,div,dd') || el;
    if(anchor.dataset.arTranslitDone==='1') continue;
    const list=groups.get(anchor)||[];
    list.push(target);
    groups.set(anchor,list);
  }
  for(const [anchor,list] of groups){
    if(anchor.dataset.arTranslitDone==='1') continue;
    const html=(arabicCourse?arTranslitHTML:ruTranslitHTML)(list.join(' '));
    if(!html) continue;
    anchor.dataset.arTranslitDone='1';
    const holder=document.createElement('div');
    holder.innerHTML=html;
    const wrap=holder.firstElementChild;
    if(!wrap) continue;
    if(anchor.tagName==='LI' || anchor.classList.contains('reading-card') || /^(UL|OL|TBODY|TR|TABLE)$/.test(anchor.parentElement?.tagName||'')){
      anchor.appendChild(wrap);
    }else{
      anchor.insertAdjacentElement('afterend',wrap);
    }
  }
}
/* ================= Russian -> Hebrew transliteration ================= */
/* Aviv learns Russian with a Hebrew interface: every Russian text can show a Hebrew
   transliteration (pronunciation respelling), and the alphabet reference explains each
   Cyrillic letter next to the Hebrew letter it sounds like. */
const RU_LETTER_TEST=/[\u0400-\u04FF]/;
const RU_CONS={'б':'ב','в':'ו','г':'ג','д':'ד','ж':'ז׳','з':'ז','к':'ק','л':'ל','м':'מ','н':'נ','п':'פ','р':'ר','с':'ס','т':'ט','ф':'פ','х':'ח','ц':'צ','ч':'צ׳','ш':'ש','щ':'שצ׳'};
const RU_VOWEL_AFTER={'а':'ַ','о':'וֹ','у':'וּ','ы':'ִי','и':'ִי','э':'ֶ','е':'ֶ','ё':'ְיוֹ','ю':'ְיוּ','я':'ְיָה'};
const RU_VOWEL_START={'а':'אַ','о':'אוֹ','у':'אוּ','ы':'אִי','и':'אִי','э':'אֶ','е':'יֶ','ё':'יוֹ','ю':'יוּ','я':'יָה'};
/* Frequent words whose Hebrew spelling is nicer than the letter-by-letter fallback. */
const RU_TRANSLIT_WORDS={
  'привет':'פְּרִיבְיֶט','здравствуйте':'זְדְרָאסְטְבוּיְטֶה','спасибо':'סְפָּסִיבָּה','пожалуйста':'פָּזָ׳אלוּסְטָה',
  'хорошо':'חָרָשׁוֹ','да':'דָּה','нет':'נְיֶט','есть':'יֶסְט','можно':'מוֹזְ׳נָה','вкусно':'פְקוּסְנָה',
  'меня':'מִנְיָה','зовут':'זָבוּט','тебя':'טֶבְּיָה','мне':'מְנְיֶה','мы':'מִי','вы':'בִי','ты':'טִי',
  'он':'אוֹן','она':'אָנָה','они':'אָנִי','это':'אֶטָה','как':'קָאק','что':'שׁטוֹ','где':'גְּדֶה','кто':'קטוֹ',
  'из':'אִיז','и':'אִי','а':'אָה','но':'נוֹ','или':'אִילִי','не':'נְיֶה','очень':'אוֹצ׳ֶן','всё':'פְסְיוֹ',
  'ещё':'יֶשְׁצ׳וֹ','хочу':'חָצ׳וּ','дела':'דֶלָה','приятно':'פְּרִיָאטְנָה','познакомиться':'פָּזְנָאקוֹמִיטְסְיָה',
  'свидания':'סְבִידָאנְיָה','до':'דָה','доброе':'דוֹבְּרַיֶה','утро':'אוּטְרָה','горячий':'גָרְיָאצִ׳י',
  'свежий':'סְבְיֶז׳ִי','завтрак':'זָאבְטְרָק','красное':'קְרָאסְנָיֶה','одно':'אָדְנוֹ','большое':'בָּלְשׁוֹיֶה',
  'большой':'בָּלְשׁוֹי','большая':'בָּלְשָׁיָה','извините':'אִיזְבִּינִיטֶה','рядом':'רְיָאדָם','прямо':'פְּרְיָאמָה',
  'направо':'נָפְּרָאבָה','налево':'נָלְיֶבָה','поверните':'פָּבִירְנִיטֶה','идите':'אִידִיטֶה','потом':'פָּטָם',
  'находится':'נָאחוֹדִיטְסְיָה','станция':'סְטָאנְצִייָה','кафе':'קָאפֶה','около':'אוֹקָלוֹ','улица':'אוּלִיצָה',
  'улице':'אוּלִיצֶה','вместе':'בְמְיֶסְטֶה','вечером':'בֶצ׳ֵרָם','слушать':'סְלוּשָׁט','читать':'צ׳יטָאט',
  'учит':'אוּצִ׳יט','языки':'יָאזִיקִי','будем':'בּוּדֶם','время':'בְרֶמְיָה','интересную':'אִינְטֶרֶסְנוּיוּ',
  'книгу':'קְנִיגוּ','книги':'קְנִיגִי','музыку':'מוּזִיקוּ','дома':'דוֹמָה','дом':'דוֹם','семья':'סֶמְיָה',
  'друг':'דְּרוּג','максим':'מָקְסִים','анна':'אָנָּה','тель-авива':'תֵּל־אָבִיבָה','по-русски':'פּוֹ-רוּסְקִי',
  'русски':'רוּסְקִי','сколько':'סְקוֹלְקָה','стоит':'סְטוֹאִיט','язык':'יָאזִיק','я':'יָה','скажи':'סְקָאז׳ִי','скажите':'סְקָאז׳ִיטֶה','пока':'פָּקָה'
};
let RU_TRANSLIT_DICT=null;
function isRussianCourse(){
  return (CURRENT_LEARNER_PROFILE&&CURRENT_LEARNER_PROFILE.learningLanguage==='Russian')
    || (S&&S.activeLanguage==='Russian');
}
function ruTranslitDictionary(){
  if(RU_TRANSLIT_DICT) return RU_TRANSLIT_DICT;
  const dict=Object.assign({},RU_TRANSLIT_WORDS);
  const modules=(typeof window!=='undefined'&&window.LAMDA_LANG_MODULES)||{};
  (modules.RUSSIAN_HE_UNITS||[]).forEach(unit=>{
    (unit.words||[]).forEach(word=>{
      const key=String(word.en||'').toLowerCase().trim();
      if(key&&word.pron&&!dict[key]) dict[key]=String(word.pron).trim();
    });
  });
  RU_TRANSLIT_DICT=dict;
  return dict;
}
function ruLettersToHebrew(word){
  const chars=[...String(word||'').toLowerCase()];
  let out='';
  chars.forEach((ch,i)=>{
    if(ch==='ъ'||ch==='ь') return;
    if(ch==='й'){ out+='י'; return; }
    if(RU_VOWEL_START[ch]!==undefined){
      const prev=chars[i-1];
      out+=(prev&&RU_CONS[prev]!==undefined)?RU_VOWEL_AFTER[ch]:RU_VOWEL_START[ch];
      return;
    }
    if(RU_CONS[ch]!==undefined){ out+=RU_CONS[ch]; return; }
    out+=ch;
  });
  return out
    .replace(/ַ$/,'ָה')
    .replace(/ֶ$/,'ֶה')
    .replace(/יִי/g,'ִי')
    .replace(/יי/g,'י')
    .replace(/וו/g,'ו');
}
function ruWordTranslit(raw){
  const key=String(raw||'').toLowerCase().replace(/[^а-яё\-]/g,'');
  if(!key) return '';
  const dict=ruTranslitDictionary();
  return dict[key]||ruLettersToHebrew(key);
}
/* Hebrew transliteration of a Russian string, word by word (punctuation kept in place). */
function ruTranslitFor(text){
  const raw=String(text||'');
  if(!RU_LETTER_TEST.test(raw)) return '';
  return raw.split(/(\s+)/).map(part=>{
    if(!part||/^\s+$/.test(part)) return part;
    const lead=(part.match(/^[^\u0400-\u04FF]*/)||[''])[0];
    const trail=(part.match(/[^\u0400-\u04FF]*$/)||[''])[0];
    const core=part.slice(lead.length,part.length-trail.length);
    if(!core) return part;
    return lead+ruWordTranslit(core)+trail;
  }).join('').trim();
}
let RU_TRANSLIT_SEQ=0;
/* A small button under a Russian text that reveals its Hebrew transliteration. */
function ruTranslitHTML(text){
  if(!isRussianCourse()) return '';
  const raw=String(text||'');
  if(!RU_LETTER_TEST.test(raw)) return '';
  const translit=ruTranslitFor(raw);
  if(!translit) return '';
  const id=`ru-translit-${++RU_TRANSLIT_SEQ}`;
  return `<div class="ar-translit-wrap" data-no-i18n><button type="button" class="ar-translit-btn" data-act="ar-translit-toggle" aria-expanded="false" aria-controls="${id}">🔤 תעתיק עברי</button><div class="ar-translit-inline" id="${id}" dir="rtl" hidden>${esc(translit)}</div></div>`;
}
/* Arabic course -> Arabic transliteration; Russian course -> Russian transliteration. */
function targetTranslitHTML(text){
  return isArabicCourse()?arTranslitHTML(text):ruTranslitHTML(text);
}

/* ================= Cyrillic alphabet reference (letters + Hebrew equivalents) ================= */
const RU_ALPHABET=[
  {up:'А',low:'а',name:'אָה',sound:'a',heb:'א',ex:'мама — אמא (מָאמָה)'},
  {up:'Б',low:'б',name:'בֵּה',sound:'b',heb:'ב',ex:'банан — בננה (בָּאנָאן)'},
  {up:'В',low:'в',name:'וֵה',sound:'v',heb:'ו',ex:'вода — מים (וָדָה)'},
  {up:'Г',low:'г',name:'גֵּה',sound:'g',heb:'ג',ex:'город — עיר (גוֹרָד)'},
  {up:'Д',low:'д',name:'דֵּה',sound:'d',heb:'ד',ex:'дом — בית (דוֹם)'},
  {up:'Е',low:'е',name:'יֵה',sound:'ye',heb:'י',ex:'есть — יש (יֶסְט)'},
  {up:'Ё',low:'ё',name:'יוֹ',sound:'yo',heb:'יו',ex:'ёлка — עץ אשוח (יוֹלְקָה)'},
  {up:'Ж',low:'ж',name:'זֵ׳ה',sound:'zh',heb:'ז׳',ex:'журнал — מגזין (ז׳וּרְנָאל)'},
  {up:'З',low:'з',name:'זֵה',sound:'z',heb:'ז',ex:'зуб — שן (זוּב)'},
  {up:'И',low:'и',name:'אִי',sound:'i',heb:'י',ex:'имя — שם (אִימְיָה)'},
  {up:'Й',low:'й',name:'אִי קְרָאטְקוֹיֶה',sound:'y (קצר)',heb:'י',ex:'чай — תה (צָ׳אי)'},
  {up:'К',low:'к',name:'קָה',sound:'k',heb:'ק',ex:'книга — ספר (קְנִיגָה)'},
  {up:'Л',low:'л',name:'אֶל',sound:'l',heb:'ל',ex:'лампа — מנורה (לָאמְפָּה)'},
  {up:'М',low:'м',name:'אֶם',sound:'m',heb:'מ',ex:'море — ים (מוֹרְיֶה)'},
  {up:'Н',low:'н',name:'אֶן',sound:'n',heb:'נ',ex:'нос — אף (נוֹס)'},
  {up:'О',low:'о',name:'אוֹ',sound:'o',heb:'ו',ex:'окно — חלון (אָקְנוֹ)'},
  {up:'П',low:'п',name:'פֵּה',sound:'p',heb:'פ',ex:'парк — פארק (פָּארְק)'},
  {up:'Р',low:'р',name:'אֶר',sound:'r',heb:'ר',ex:'рука — יד (רוּקָה)'},
  {up:'С',low:'с',name:'אֶס',sound:'s',heb:'ס',ex:'солнце — שמש (סוֹלְנְצֶה)'},
  {up:'Т',low:'т',name:'טֵה',sound:'t',heb:'ט',ex:'торт — עוגה (טוֹרְט)'},
  {up:'У',low:'у',name:'אוּ',sound:'u',heb:'ו',ex:'утро — בוקר (אוּטְרָה)'},
  {up:'Ф',low:'ф',name:'אֶף',sound:'f',heb:'פ',ex:'футбол — כדורגל (פוּטְבּוֹל)'},
  {up:'Х',low:'х',name:'חָה',sound:'kh',heb:'ח',ex:'хлеб — לחם (חְלֶבּ)'},
  {up:'Ц',low:'ц',name:'צֵה',sound:'ts',heb:'צ',ex:'цена — מחיר (צֶנָה)'},
  {up:'Ч',low:'ч',name:'צֵ׳ה',sound:'ch',heb:'צ׳',ex:'чай — תה (צָ׳אי)'},
  {up:'Ш',low:'ш',name:'שָׁה',sound:'sh',heb:'שׁ',ex:'школа — בית ספר (שְׁקוֹלָה)'},
  {up:'Щ',low:'щ',name:'שְׁצָ׳ה',sound:'shch',heb:'שׁ׳',ex:'щи — מרק כרוב (שְׁצִ׳י)'},
  {up:'Ъ',low:'ъ',name:'טְבְיוֹרְדִי זְנָאק',sound:'לא נשמעת (סימן קשיות)',heb:'—',ex:'объект — אובייקט (אָבְּיֶקְט)'},
  {up:'Ы',low:'ы',name:'אִי',sound:'y',heb:'י',ex:'мы — אנחנו (מִי)'},
  {up:'Ь',low:'ь',name:'מְיָאחְקִי זְנָאק',sound:'לא נשמעת (סימן רכות)',heb:'—',ex:'соль — מלח (סוֹל)'},
  {up:'Э',low:'э',name:'אֶה',sound:'e',heb:'א',ex:'этаж — קומה (אֶטָאז׳)'},
  {up:'Ю',low:'ю',name:'יוּ',sound:'yu',heb:'יו',ex:'юг — דרום (יוּג)'},
  {up:'Я',low:'я',name:'יָה',sound:'ya',heb:'יָה',ex:'язык — שפה (יָאזִיק)'}
];
function ruAlphabetHTML(){
  return `<button class="x" data-close aria-label="סגור">✕</button>
    <h3>🔤 האלפבית הרוסי — 33 האותיות והמקבילות בעברית</h3>
    <p class="small muted" style="margin:6px 0 0">כל אות קירילית, איך היא נקראת ואיך היא נשמעת, האות המקבילה לה בעברית ומילה לדוגמה. כך כל מילה שתראו ברוסית אפשר לקרוא מיד בעברית.</p>
    <div class="ru-letter-grid" dir="ltr">
      ${RU_ALPHABET.map(letter=>`<div class="ru-letter">
        <div class="ru-letter-char">${letter.up}<span>${letter.low}</span></div>
        <div class="ru-letter-name" dir="rtl">${esc(letter.name)}</div>
        <div class="ru-letter-sound" dir="rtl">נשמעת: <b dir="ltr">${esc(letter.sound)}</b></div>
        <div class="ru-letter-heb" dir="rtl">מקבילה בעברית: <b>${esc(letter.heb)}</b></div>
        <div class="ru-letter-ex">${esc(letter.ex)}</div>
      </div>`).join('')}
    </div>
    <div class="card flat" style="margin-top:14px">
      <b class="small">⚠️ אותיות שמבלבלות</b>
      <p class="tiny muted" style="margin:6px 0 0">В = ו׳ (V) ולא ב׳ · Н = נ׳ (N) ולא ה׳ · Р = ר׳ (R) ולא פ׳ · С = ס׳ (S) ולא כ׳ · У = אוּ (U). שתי אותיות לא נשמעות בכלל: ъ (סימן קשיות) ו-ь (סימן רכות) — הן רק משנות את ההגייה של האות שלפניהן.</p>
    </div>
    <div class="row" style="margin-top:12px"><button type="button" class="btn primary wide" data-close>הבנתי, חזרה למסלול</button></div>`;
}
function openRussianAlphabet(){ openModal(ruAlphabetHTML()); }

const COMMON_ARABIC_TRANSLATIONS={
  'مرحبا':'שלום / הי (מַרְחַבַּא)','انا':'אני (אַנַא)','انت':'אתה (אִנְתֶּ)','انتي':'את (אִנְתִּי)',
  'هو':'הוא (הֻוֶּה)','هي':'היא (הִיֶּה)','احنا':'אנחנו (אִחְנַא)','في':'ב־ / בתוך (פִֿי)',
  'على':'על / אל (עַלַא)','من':'מ־ / מן (מִן)','مع':'עם (מַע)','عن':'על / אודות (עַן)',
  'يا':'הוי / פנייה (יָא)','شو':'מה (שוּ)','وين':'איפה (וֵין)','ليش':'למה (לֵישׁ)',
  'كيف':'איך (כִּיף)','كيفك':'מה שלומך? לגבר (כִּיפַכּ)','كيفيك':'מה שלומך? לאישה (כִּיפִכּ)',
  'اليوم':'היום (אִלְיוֹם)','بكرا':'מחר (בֻּכְּרַא)','امبارح':'אתמול (אִמְבָּארֶח)',
  'منيح':'טוב / בסדר (מְנִיח)','كتير':'הרבה / מאוד (כְּתִיר)','شوي':'קצת (שְׁוַי)',
  'قهوة':'קפה (אַהְוֶוה)','شاي':'תה (שָׁאי)','مي':'מים (מַי)','بدي':'אני רוצה (בִּדִּי)',
  'بدك':'אתה רוצה (בִּדַּכּ)','بديك':'את רוצה (בִּדִּכּ)','بده':'הוא רוצה (בִּדּוֹ)',
  'بدها':'היא רוצה (בִּדְהַא)','بدنا':'אנחנו רוצים (בִּדְנַא)','يسلمو':'תודה רבה (יִסְלַמוּ)',
  'شكرا':'תודה (שֻׁכְּרַן)','اهلا':'אהלן / ברוך הבא (אַהְלַן)','وسهلا':'וברוך הנמצא (וּסַהְלַן)',
  'قال':'אמר (אָאל)','قالت':'אמרה (אָאלַת)','قلت':'אמרתי (אֻלְת)','له':'לו (לוֹ)','لها':'לה (לְהַא)',
  'بس':'אבל / רק (בַּס)','مش':'לא (מִשׁ)','ما':'לא (מַא)','فيش':'אין (פִֿישׁ)',
  'رح':'עומד ל־ / עתיד (רַח)','كمان':'גם / עוד (כַּמָאן)','بعدين':'אחר כך (בַּעְדֵין)',
  'جنب':'ליד (גַ׳נְבּ)','قدامك':'מולך (אֻדָּאמַכּ)','دغري':'ישר (דֻעְ׳רִי)',
  'لو':'אם / אנא (לַוְ)','سمحت':'בבקשה / סליחה (סַמַחְת)','تفضلي':'בבקשה לאישה (תְפַדַּלִי)',
  'تفضل':'בבקשה לגבר (תְפַדַּל)','صحتين':'לבריאות / בתאבון (סַחְתֵין)','زاكي':'טעים (זָאכִּי)',
  'زاكية':'טעימה (זָאכְּיֶה)','قديش':'כמה (אַדֵּיש)','الحساب':'החשבון (אִלְחִסָאבּ)',
  'شيكل':'שקל (שֶׁיכֶּל)','صديق':'חבר (סַדִיא)','جديد':'חדש (גְ׳דִיד)','اسمه':'שמו (אִסְמוֹ)',
  'شربنا':'שתינו (שְׁרִבְּנַא)','حكينا':'דיברנו (חַכֵּינַא)','الشغل':'העבודה (אִשֻּׁעְ׳ל)',
  'المدينة':'העיר (אִלְמַדִינֶה)','الشارع':'הרחוב (אִשָּׁארֶע)','السوق':'השוק (אִסּוּא)',
  'القديم':'העתיק / הישן (אִלְאַדִים)','الوقت':'הזמן (אִלְוַאֶת)','وقت':'זמן (וַאֶת)',
  'تمام':'מעולה / בסדר (תַמָאם)','مشكلة':'בעיה (מֻשְׁכִּלֶה)','عشان':'בשביל / כי (עַשָׁאן)',
  'حلوة':'יפה / מתוקה (חִלְוֶוה)','فكرة':'רעיון (פִֿכְּרָה)','تعبان':'עייף (תַעְבָּאן)',
  'فاضي':'פנוי (פָֿאדִי)','مبسوط':'שמח / מרוצה (מַבְּסוּט)','الجو':'מזג האוויר (אִלְגַ׳ו)',
  'لطيف':'נעים (לַטִיף)','عنجد':'באמת?! (עַנְגַ׳ד)','بشوفك':'אראה אותך (בַּשׁוּפַכּ)',
  'الليل':'הלילה (אִלֵּיל)','الصبح':'הבוקר (אִסֻּבְּח)','الساعة':'השעה (אִסָּאעָה)',
  'عشرة':'עשר (עַשַׁרָה)','خمس':'חמש (חַ׳מְס)','خمسة':'חמש (חַ׳מְסֶה)','وعشرين':'ועשרים (וּעִשְׁרִין)',
  'القطار':'הרכבת (אִלְאִטָאר)','المحطة':'התחנה (אִלְמַחַטַּה)','محطة':'תחנה (מַחַטַּה)',
  'بعيدة':'רחוקה (בְּעִידֶה)','ابدا':'בכלל לא (אַבַּדַן)','امشي':'לך/י (אִמְשִׁי)',
  'لف':'פנה/י (לִף)','المكتبة':'הספרייה (אִלְמַכְּתַבֶּה)','الكبيرة':'הגדולה (אִלְכְּבִּירֶה)',
  'النادل':'המלצר (אִלְנָאדִל)','سخنة':'חמה (סֻחְ׳נֶה)','كنافة':'כנאפה (כְּנָאפֶה)',
  'قطعة':'חתיכה (אֻטְעָה)','صغيرة':'קטנה (זְעִ׳ירֶה)','وسط':'בינוני / מרכז (וַסַט)',
  'الحمد':'השבח (אִלְחַמְד)','لله':'לאל (לִלַּה)','تشرفنا':'נעים מאוד (תְשַׁרַּפְנַא)',
  'ساكن':'גר (סָאכִּן)','يافا':'יפו (יָאפָא)','داني':'דני','كريم':'כרים','منى':'מונא',
  'يوسف':'יוסף','سارة':'שרה','رامي':'ראמי','واحد':'אחד (וָאחַד)','الرجل':'האיש (אִרַּגֻ׳ל)',
  'سأل':'שאל (סַאַל)','وصل':'הגיע (וִסִל)','يروح':'ללכת (יְרוּח)','تشوف':'תראה (תְשׁוּף)',
  'ارجع':'אחזור (אַרְגַ׳ע)','ازور':'אבקר (אַזוּר)','مرة':'פעם (מַרַּה)','يوم':'יום (יוֹם)',
  'الخميس':'חמישי (אִלְחַ׳מִיס)','رسالة':'הודעה (רִסָאלֶה)','الجامعة':'האוניברסיטה (אִלְגָ׳אמְעָה)',
  'عالبحر':'לים (עַלְבַּחְר)','نروح':'נלך (נְרוּח)','نلتقي':'ניפגש (נִלְתְאִי)','خلينا':'בוא/י נ־ (חַ׳לִּינַא)',
  'بكون':'יהיה (בִּכּוּן)','عندك':'יש לך (עִנְדַכּ)','اخبارك':'החדשות שלך / מה נשמע (אַחְ׳בָּארַכּ)',
  'يعطيك':'ייתן לך (יַעְטִיכּ)','العافية':'בריאות / כוח (אִלְעָאפְיֶה)','مع':'עם (מַע)','بعض':'יחד / חלק (בַּעְד)',
  'اخر':'סוף / אחרון (אָאחֶ׳ר)','اللقاء':'המפגש (אִלְלִאָא)','جاوبني':'ענה לי (גַ׳אוַבְּנִי)',
  'التقيت':'פגשתי (אִלְתַאֵית)','دخلت':'נכנסה (דַחְ׳לַת)','جاب':'הביא (גָ׳אבּ)','داقت':'טעמה (דָאאַת)',
  'تشربي':'לשתות לאישה (תִשְׁרַבִּי)','وكاسة':'וכוס (וּכָּאסֶת)','بعد':'אחרי (בַּעְד)','واو':'וואו',
  'دقايق':'דקות (דַאָאיֶא)','عاليمين':'ימינה (עַלְיַמִין)','قصرت':'החסרת (אַסַּרְת)','بالليل':'בלילה (בִּלֵּיל)',
  'بعتت':'שלחה (בַּעְתַת)','لصديقها':'לחבר שלה (לְסַדִיאְהַא)','رد':'ענה (רַד)','عليها':'לה (עַלֵיהַא)',
  'كنت':'הייתי (כֻּנְת)','رأيك':'דעתך (רַאיַכּ)','ان':'אם (אִן)','شاء':'רצה (שָׁאא)','الله':'אלוהים (אִלְלַּה)'
};
function isFrenchLearning(){
  return String(CURRENT_LEARNER_PROFILE?.learningLanguage||S?.activeLanguage||'').toLowerCase().startsWith('french');
}
function frenchGloss(word){
  const gloss=window.LAMDA_FR_HE_GLOSS;
  if(!gloss) return '';
  const base=String(word||'').toLowerCase().replace(/[’]/g,"'").trim();
  if(!base) return '';
  const direct=[base, base.replace(/s$/,''), base.replace(/x$/,'')];
  for(const key of direct){
    if(key && Object.prototype.hasOwnProperty.call(gloss,key)) return gloss[key];
  }
  if(base.includes("'")){
    const tail=base.slice(base.indexOf("'")+1);
    for(const key of [tail, tail.replace(/s$/,'')]){
      if(key && Object.prototype.hasOwnProperty.call(gloss,key)) return gloss[key];
    }
  }
  if(base.includes('-')){
    for(const part of base.split('-')){
      if(part && Object.prototype.hasOwnProperty.call(gloss,part)) return gloss[part];
    }
  }
  return '';
}
function frenchTapHTML(html){
  if(!isFrenchLearning()) return String(html||'');
  return clickableQuestionHTML(String(html||''),{audioOnly:false});
}
function wordTranslation(word,vocabulary=[]){
  const raw=String(word||'').trim();
  const key=raw.toLocaleLowerCase('en');
  const arKey=stripArabicDiacritics(raw);
  const arNoPrefix=arKey.replace(/^(?:و|ب|ل|ال|وال|بال|لل|عال)/,'');
  const entry=vocabulary.find(item=>{
      const e=String(item.en||'').trim();
      const el=e.toLocaleLowerCase('en');
      const ea=stripArabicDiacritics(e);
      return el===key || (arKey && (ea===arKey || ea.split(/\s+/).includes(arKey)));
    })
    ||ALL_WORDS[key]
    ||ALL_WORDS[key.replace(/ies$/,'y')]
    ||ALL_WORDS[key.replace(/s$/,'')]
    ||ALL_WORDS[key.replace(/(?:ing|ed)$/,'')];
  if(entry?.he&&(ACTIVE_CURRICULUM||CURRENT_UI_LANGUAGE==='es'||CURRENT_LEARNER_PROFILE.learningLanguage!=='English')) return entry.he;
  if(CURRENT_UI_LANGUAGE==='es'&&SPANISH_WORD_TRANSLATIONS[key]) return SPANISH_WORD_TRANSLATIONS[key];
  if(entry?.he&&CURRENT_UI_LANGUAGE==='he') return entry.he;
  if(arKey && COMMON_ARABIC_TRANSLATIONS[arKey]) return COMMON_ARABIC_TRANSLATIONS[arKey];
  if(arNoPrefix && COMMON_ARABIC_TRANSLATIONS[arNoPrefix]) return COMMON_ARABIC_TRANSLATIONS[arNoPrefix];
  if(CURRENT_UI_LANGUAGE==='he' && COMMON_WORD_TRANSLATIONS[key]) return COMMON_WORD_TRANSLATIONS[key];
  if(isFrenchLearning()){
    const fr=frenchGloss(raw);
    if(fr) return fr;
  }
  if(window.GEFEN_DICTIONARY?.get){
    const d=window.GEFEN_DICTIONARY.get(raw, CURRENT_UI_LANGUAGE);
    if(d) return d;
  }
  if(CURRENT_UI_LANGUAGE!=='es'){
    const gloss=localGloss(raw);
    if(gloss) return gloss;
  }
  return '';
}
/* Built-in English→Hebrew gloss (public/en-he-gloss.js) so every tap resolves instantly, offline. */
function localGloss(word){
  if(isFrenchLearning()){
    const fr=frenchGloss(word);
    if(fr) return fr;
  }
  const gloss=window.LAMDA_EN_HE_GLOSS;
  if(!gloss) return '';
  const base=String(word||'').toLowerCase().replace(/[’]/g,"'").trim();
  if(!base) return '';
  const candidates=[base,base.replace(/'s$/,''),base.replace(/ies$/,'y'),base.replace(/es$/,''),base.replace(/s$/,''),base.replace(/ed$/,''),base.replace(/ed$/,'e'),base.replace(/ing$/,''),base.replace(/ing$/,'e')];
  for(const key of candidates){
    if(key && Object.prototype.hasOwnProperty.call(gloss,key)) return gloss[key];
  }
  return '';
}
function clickableEnglish(text,vocabulary=[],opts={}){
  const vocabSet=opts.highlightVocab
    ? new Set((vocabulary||[]).flatMap(v=>String(v.en||'').toLowerCase().split(/\s+/)).filter(w=>w.length>2))
    : null;
  const raw=String(text||'');
  const isRtl=/[\u0590-\u06FF]/.test(raw) && !/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(raw);
  const inner=raw.match(/[\p{L}]+(?:['’][\p{L}]+)*|[^\p{L}]+/gu)?.map(part=>{
    if(!/^[\p{L}]/u.test(part)) return esc(part);
    const translation=wordTranslation(part,vocabulary);
    const label=translation?`${part}: ${translation}; ${localizedText('השמעה')}`:`${localizedText('תרגום')}: ${part}`;
    const hl=vocabSet && (vocabSet.has(part.toLowerCase()) || vocabSet.has(part.toLowerCase().replace(/s$/,''))) ? ' vocab-hl' : '';
    return `<button type="button" class="tap-word${hl}" data-word-audio="${escA(part)}" data-word-translation="${escA(translation)}" aria-label="${escA(label)}">${esc(part)}</button>`;
  }).join('')||'';
  if(!inner) return '';
  const lang=(CURRENT_LEARNER_PROFILE?.learningLanguage||'English').toString().toLowerCase();
  const flowClass=lang==='english'?'en-flow':'flow';
  return isRtl ? inner : `<span class="${flowClass}" dir="ltr">${inner}</span>`;
}
function clickableQuestionHTML(html,opts={}){
  const raw=String(html||'');
  if(!raw) return '';
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const isFr=isFrenchLearning();
  const audioOnly=opts.audioOnly!==false && !isFr;
  const isRu=CURRENT_LEARNER_PROFILE.learningLanguage==='Russian';
  const forceAllLatin=!!opts.forceAllLatin || (isEs && raw.includes('___') && !/[¿¡áéíóúñÁÉÍÓÚÑ]/.test(raw));
  const tip=isEs?'Pulsa para escuchar':isFr?'לחץ לשמיעה בצרפתית':isRu?'לחץ לשמיעה ברוסית':'לחץ לשמיעה';
  const tokens=raw.split(/(<[^>]+>)/g);
  let buttonDepth=0;
  let enDepth=0;
  const tagStack=[];
  return tokens.map(seg=>{
    if(!seg) return '';
    if(seg.startsWith('<')&&seg.endsWith('>')){
      const closeMatch=seg.match(/^<\/\s*([a-z0-9]+)/i);
      if(closeMatch){
        const tagName=closeMatch[1].toLowerCase();
        if(tagName==='button'&&buttonDepth>0) buttonDepth--;
        for(let i=tagStack.length-1;i>=0;i--){
          if(tagStack[i].tag===tagName){
            if(tagStack[i].isEn&&enDepth>0) enDepth--;
            tagStack.splice(i,1);
            break;
          }
        }
      }else if(!/\/>$/.test(seg)&&!/^<!/.test(seg)){
        const openMatch=seg.match(/^<\s*([a-z0-9]+)/i);
        if(openMatch){
          const tagName=openMatch[1].toLowerCase();
          const isVoid=/^(br|hr|img|input|meta|link|source|wbr)$/.test(tagName);
          if(tagName==='button') buttonDepth++;
          if(!isVoid){
            const isEn=/\bclass\s*=\s*["'][^"']*\ben\b[^"']*["']/i.test(seg);
            if(isEn) enDepth++;
            tagStack.push({tag:tagName,isEn});
          }
        }
      }
      return seg;
    }
    if(buttonDepth>0) return seg;
    const shouldWrapAll=!isEs || forceAllLatin || enDepth>0;
    if(!shouldWrapAll) return seg;
    const wrapWord=match=>{
      if(audioOnly){
        return `<button type="button" class="tap-word tap-word-audio" data-word-audio="${escA(match)}" data-audio-only="1" title="${escA(tip)}" aria-label="${escA(`${match} - ${tip}`)}">${match}</button>`;
      }
      const tr=wordTranslation(match,opts.vocabulary||[]);
      const label=tr?`${match}: ${tr}; ${tip}`:`${match} - ${tip}`;
      return `<button type="button" class="tap-word" data-word-audio="${escA(match)}" data-word-translation="${escA(tr)}" title="${escA(tip)}" aria-label="${escA(label)}">${match}</button>`;
    };
    return seg.split(/(&[a-zA-Z0-9#]+;)/g).map(part=>{
      if(!part) return '';
      if(/^&[a-zA-Z0-9#]+;$/.test(part)) return part;
      return part.replace(/[A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF0-9][A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF0-9'’.,!?;:…\-–—_\/()\s]*/g,run=>{
        const core=run.replace(/\s+$/,'');
        const tail=run.slice(core.length);
        if(!/[A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]/.test(core)) return run;
        const inner=core.replace(/[A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]+)*/g,wrapWord);
        return `<span class="ltr-flow" dir="ltr">${inner}</span>${tail}`;
      });
    }).join('');
  }).join('');
}
function fallbackReading(unit){
  const words=(unit.words||[]).filter(word=>word.ex&&word.exHe).slice(0,5);
  const vocabulary=words.map(word=>({en:word.en,he:word.he}));
  const questions=words.slice(0,Math.min(3,words.length)).map((word,index)=>{
    const choices=[word.ex,...words.filter((item,itemIndex)=>itemIndex!==index).slice(0,2).map(item=>item.ex)];
    return {q:`איזה משפט בקטע מכיל את המילה ${word.en}?`,opts:choices,ans:word.ex,why:`המשפט מופיע בקטע הקריאה ומכיל את המילה ${word.en}.`};
  });
  return {
    title:`קוראים: ${unit.he||unit.title}`,
    passage:words.map(word=>word.ex).join(' '),
    vocabulary,
    questions,
  };
}

/* ================= build all exercises ================= */
function buildData(){
  UNITS.forEach(u=>{
    u.rules.forEach(r=>{ RULE_MAP[r.id] = {...r, unitId:u.id, unitTitle:u.title}; });
    u.words.forEach(w=>{
      const key=w.en.toLowerCase();
      if(!ALL_WORDS[key]){ ALL_WORDS[key]={...w, key}; ALL_WORD_LIST.push(ALL_WORDS[key]); }
    });
    const vocab = buildVocabExercises(u);
    u.reading=u.reading||fallbackReading(u);
    const readingExercises=(u.reading.questions||[]).map((question,index)=>({
      t:'readmcq',
      id:`${u.id}.r${index+1}`,
      skill:'reading',
      q:question.q,
      opts:question.opts||question.options,
      ans:question.ans||question.answer,
      why:question.why,
      reading:u.reading,
    }));
    u.exercises = [...vocab, ...u.grammar.map(g=>({...g, unit:u.id, skill:g.skill||'grammar'})), ...readingExercises];
    u.exercises.forEach(e=>{ e.unit=u.id; EX_MAP[e.id]=e; });
  });
  if(window.CORE_FOUNDATIONS){
    const uiLang=typeof CURRENT_UI_LANGUAGE!=='undefined'?CURRENT_UI_LANGUAGE:'he';
    window.CORE_FOUNDATIONS.getAllRules(uiLang).forEach(r=>{
      RULE_MAP[r.id]={...r, unitId:'core', unitTitle:'Core Foundations'};
    });
    window.CORE_FOUNDATIONS.getAllExercises(uiLang).forEach(ex=>{
      EX_MAP[ex.id]={...ex, unit:'core'};
    });
  }
}
function corePillarProgress(pillarId){
  const m=S.rules?.[pillarId];
  const seen=Number(m?.seen)||0;
  const correct=Number(m?.correct)||0;
  const wrong=Number(m?.wrong)||0;
  const total=correct+wrong;
  const pct=total?Math.round((correct/total)*100):0;
  return {seen,correct,wrong,total,pct};
}
function renderCoreFoundationsSection({compact=false}={}){
  if(!window.CORE_FOUNDATIONS) return '';
  const activeLang=CURRENT_LEARNER_PROFILE?.learningLanguage||S.activeLanguage||'English';
  if(activeLang!=='English') return '';
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const pillars=window.CORE_FOUNDATIONS.getPillars(isEs?'es':'he');
  const masteredCount=pillars.filter(p=>corePillarProgress(p.id).pct>=80 && corePillarProgress(p.id).total>=3).length;
  const heading=isEs?'⭐ Pilares clave de inglés (práctica esencial)':'⭐ יסודות חובה באנגלית — תרגול ממוקד לכולם';
  const sub=isEs
    ?'Verbos en pasado, posesivo ’s, horas/días/números, describir objetos/eventos y uso exacto de to, of, are, is, a, an y conectores.'
    :'דגש מיוחד לכל התלמידים: פעלים בעבר, s שיוך, תיאור אירועים בזמנים וימים (שעות ומספרים), תיאור חפצים ואירועים, ושימוש נכון ב-to, of, are, is, a, an ומילות קישור.';
  const mixLabel=isEs?'⚡ Práctica mixta (los 5 pilares)':'⚡ אימון משולב (כל 5 היסודות)';
  return `<section class="card core-foundations-card ${compact?'core-compact':''}" aria-label="${escA(heading)}">
    <div class="core-head">
      <div>
        <div class="core-kicker">${isEs?'DOMINIO DE ORACIONES · TODOS LOS ALUMNOS':'שליטה בבניית משפטים · מוטמע לכל התלמידים'}</div>
        <h2 class="core-title">${heading}</h2>
        <p class="tiny muted" style="margin:4px 0 0;line-height:1.5">${sub}</p>
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <span class="tag lime">${masteredCount}/${pillars.length} ${isEs?'dominados':'בשליטה'}</span>
        <button type="button" class="btn xs primary" data-act="start-drill" data-kind="core-all">${mixLabel}</button>
      </div>
    </div>
    <div class="core-grid">
      ${pillars.map(p=>{
        const st=corePillarProgress(p.id);
        const badge=st.total===0
          ?(isEs?'Nuevo':'חדש לתרגול')
          :`${st.pct}% (${st.correct}/${st.total})`;
        return `<article class="core-pill" style="--core-accent:${p.color}">
          <div class="core-pill-top">
            <span class="core-ic" aria-hidden="true">${p.icon}</span>
            <div style="flex:1;min-width:0">
              <div class="core-pill-title">${esc(p.title)}</div>
              <div class="tiny muted core-pill-sub">${esc(p.subtitle)}</div>
            </div>
            <span class="core-pct ${st.pct>=80&&st.total>=3?'good':st.total>0&&st.pct<65?'warn':''}">${badge}</span>
          </div>
          <div class="core-bar"><i style="width:${st.total?st.pct:0}%"></i></div>
          <div class="core-pill-actions">
            <button type="button" class="btn xs primary" data-act="start-drill" data-kind="${escA(p.drillKind)}">▶ ${isEs?'Practicar':'תרגול עכשיו'}</button>
            <button type="button" class="btn xs ghost" data-act="rule" data-rule="${escA(p.id)}">📘 ${isEs?'Ver regla':'הכלל ודוגמאות'}</button>
          </div>
        </article>`;
      }).join('')}
    </div>
  </section>`;
}
let CURRENT_MODULE_STAGE=1;
let NEWS_Q='',NEWS_SRC='',NEWS_LANG='';
let NEWS_ARTICLE=null;
let ACTIVE_CONTINUATION_META=null;
function courseSnapshot(){
  const totalExercises=UNITS.reduce((sum,u)=>sum+(u.exercises?.length||0),0);
  return {
    id:CURRENT_COURSE_ID,
    title:ACTIVE_CURRICULUM?.title||ACTIVE_CONTINUATION_META?.title||'מסלול בסיסי',
    level:ACTIVE_CURRICULUM?.level||ACTIVE_CONTINUATION_META?.level||S.settings.level||'A1',
    moduleStage:CURRENT_MODULE_STAGE,
    totalExercises,
    units:UNITS.map(unit=>({
      id:unit.id,
      title:unit.title,
      he:unit.he,
      exerciseCount:unit.exercises?.length||0,
      // מילות היעד של הרמה — נשמרות כדי שדוח ההורים יוכל לדווח שליטה מדויקת בכל מילה.
      words:(unit.words||[]).map(word=>({en:word.en,he:word.he||''})),
      rules:(unit.rules||[]).map(rule=>({id:rule.id,title:rule.title}))
    }))
  };
}
function courseOverallPercent(){
  const total=UNITS.reduce((sum,u)=>sum+(u.exercises?.length||0),0);
  const done=UNITS.reduce((sum,u)=>sum+unitDoneCount(u),0);
  return total?Math.min(100,Math.round(done/total*100)):0;
}
function allUnitsCompleted(){
  return UNITS.length>0 && UNITS.every(unitComplete);
}
function canAdvanceContinuation(){
  if(PENDING_NEXT_CURRICULUM) return true;
  if(CURRENT_MODULE_STAGE<3) return true;
  return false;
}
async function advanceToContinuationModule(requestedStage){
  const nextStage=requestedStage||Math.min(3,CURRENT_MODULE_STAGE+1);
  if(cloudReady()&&window.apiSync?.advanceModuleStage){
    try{
      toast('🚀 פותח מודול המשך ושומר את ההתקדמות…');
      const result=await window.apiSync.advanceModuleStage(nextStage);
      if(result?.user) setStudentIdentity(result.user);
      installCurriculum({
        curriculum:result.curriculum||null,
        courseId:result.courseId||`stage-${result.moduleStage||nextStage}`,
        moduleStage:result.moduleStage||nextStage,
        pendingNextCurriculum:null,
      },true);
      confetti(38);
      toast(`🎉 מודול ההמשך נפתח! ברוכים הבאים לשלב ${CURRENT_MODULE_STAGE}`);
      go('#/learn');
      return;
    }catch(e){
      toast(`לא הצלחתי לשמור מעבר בענן: ${e.message}`);
    }
  }
  const targetCourseId=nextStage>1?`stage-${nextStage}`:'default';
  installCurriculum({curriculum:null,courseId:targetCourseId,moduleStage:nextStage,pendingNextCurriculum:null},true);
  confetti(38);
  toast(`🎉 מודול ההמשך נפתח! שלב ${CURRENT_MODULE_STAGE}`);
  go('#/learn');
}
let PENDING_NEXT_CURRICULUM=null;
let CURRENT_PROFILE_SIGNATURE='';
function currentProfileSignature(){
  return [
    CURRENT_LEARNER_PROFILE?.id||S.name||'',
    CURRENT_LEARNER_GENDER,
    CURRENT_UI_LANGUAGE,
    CURRENT_LEARNER_PROFILE?.level||'',
    CURRENT_LEARNER_PROFILE?.learningLanguage||'English'
  ].join('|');
}
function installCurriculum(result,force=false){
  const sourceCurriculum=result?.curriculum||null;
  PENDING_NEXT_CURRICULUM=result?.pendingNextCurriculum||null;
  let curriculum=sourceCurriculum&&CURRENT_LEARNER_GENDER==='male'&&CURRENT_UI_LANGUAGE==='he'
    ? masculineCurriculum(sourceCurriculum)
    : sourceCurriculum;
  if(curriculum&&needsHebrewTranslit()) curriculum=heTranslitDeep(curriculum);
  const stageFromResult=Number(result?.moduleStage)||Number(CURRENT_LEARNER_PROFILE?.moduleStage)||Number(S?.moduleStage)||1;
  const stageFromId=/^stage-(\d+)$/.test(String(result?.courseId||''))?Number(String(result.courseId).split('-')[1]):0;
  const targetStage=Math.max(1,Math.min(3,stageFromId||stageFromResult||1));
  const courseId=result?.courseId||curriculum?.id||(targetStage>1?`stage-${targetStage}`:'default');
  const profileSig=currentProfileSignature();
  const profileChanged=profileSig!==CURRENT_PROFILE_SIGNATURE;
  const courseChanged=courseId!==CURRENT_COURSE_ID||courseId!==(S.courseId||'default')||targetStage!==CURRENT_MODULE_STAGE;
  const changed=force||courseChanged||profileChanged;
  if(!changed){
    if(curriculum) ACTIVE_CURRICULUM=curriculum;
    S.courseId=courseId;
    S.moduleStage=CURRENT_MODULE_STAGE;
    S.courseSnapshot=courseSnapshot();
    return false;
  }
  CURRENT_PROFILE_SIGNATURE=profileSig;
  CURRENT_COURSE_ID=courseId;
  CURRENT_MODULE_STAGE=targetStage;
  ACTIVE_CURRICULUM=curriculum;
  ACTIVE_CONTINUATION_META=null;

  let baseUnits=null;
  let baseScenarios=null;
  if(curriculum){
    baseUnits=curriculum.units;
    baseScenarios=curriculum.units.map((unit)=>({
      id:`scenario-${unit.id}`,
      icon:unit.icon||'📘',
      title:unit.scenario.title,
      en:unit.scenario.en,
      who:unit.scenario.who,
      role:unit.scenario.role,
      level:curriculum.level,
      focus:unit.scenario.focus,
      unit:unit.id,
      desc:unit.scenario.desc,
      opening:unit.scenario.opening,
      openingHe:unit.scenario.openingHe,
      startWords:unit.words.slice(0,2).map(word=>({en:word.en,he:word.he})),
      steps:unit.scenario.steps,
      more:unit.scenario.more,
      words:unit.words.slice(0,3).map(word=>({en:word.en,he:word.he}))
    }));
  }else if(targetStage>=2 && typeof window.getContinuationModule==='function'){
    const cont=window.getContinuationModule(CURRENT_LEARNER_PROFILE,targetStage);
    ACTIVE_CONTINUATION_META={stage:cont.stage,title:cont.title,subtitle:cont.subtitle,level:cont.level};
    baseUnits=cont.units;
    baseScenarios=cont.scenarios;
  }else{
    baseUnits=defaultUnitsForProfile();
    baseScenarios=defaultScenariosForProfile();
  }

  if(needsHebrewTranslit()){
    baseUnits=heTranslitDeep(baseUnits);
    baseScenarios=heTranslitDeep(baseScenarios);
  }

  const shouldMasculinize=CURRENT_LEARNER_GENDER==='male'&&CURRENT_UI_LANGUAGE==='he';
  const courseUnits=JSON.parse(JSON.stringify(baseUnits));
  UNITS=shouldMasculinize&&!sourceCurriculum?masculineCurriculum(courseUnits):courseUnits;
  const courseScenarios=JSON.parse(JSON.stringify(baseScenarios));
  SCENARIOS=shouldMasculinize?masculineCurriculum(courseScenarios):courseScenarios;

  Object.keys(RULE_MAP).forEach(key=>delete RULE_MAP[key]);
  Object.keys(EX_MAP).forEach(key=>delete EX_MAP[key]);
  Object.keys(ALL_WORDS).forEach(key=>delete ALL_WORDS[key]);
  ALL_WORD_LIST.length=0;
  RULES.clear();
  buildData();
  rebuildScenarioMap();
  const __totalEx = UNITS.reduce((s,u)=>s+(u.exercises?.length||0),0);
  if (__totalEx === 0 && window.__lastNonEmptyUnits && window.__lastNonEmptyUnits.length) {
    // Real fallback: reuse the last non-empty module's units as review practice.
    UNITS = JSON.parse(JSON.stringify(window.__lastNonEmptyUnits));
    // Mark each unit as review practice so the UI can label it clearly.
    UNITS.forEach(u => { u.isReviewPractice = true; if(u.title) u.title = 'תרגול חזרה: ' + u.title; });
    buildData();
    rebuildScenarioMap();
    S.emptyModuleFlagged = (S.emptyModuleFlagged||0) + 1;
    S.reviewPracticeMode = true;
    window.__REVIEW_PRACTICE_MODE = true;
    try { save(); } catch(e){}
    try { toast('מודול ההמשך ריק — נפתח תרגול חזרה מהמודול הקודם'); } catch(e){}
  } else if (__totalEx > 0) {
    window.__REVIEW_PRACTICE_MODE = false;
    if(S) S.reviewPracticeMode = false;
    window.__lastNonEmptyUnits = JSON.parse(JSON.stringify(UNITS));
  }

  const isBuiltInStageCourseId = (id) => {
    const value = String(id || 'default');
    return value === 'default' || /^stage-\d+$/.test(value);
  };
  const stageCarryOver = targetStage >= 2
    && isBuiltInStageCourseId(courseId)
    && (isBuiltInStageCourseId(S.courseId || 'default') || isBuiltInStageCourseId(CURRENT_COURSE_ID));
  S.courseId=courseId;
  S.moduleStage=CURRENT_MODULE_STAGE;
  if(courseChanged){
    const fresh=freshState();
    if(stageCarryOver){
      S.prog=S.prog||{};
      S.words=S.words||{};
      S.rules=S.rules||{};
      S.unitPos=S.unitPos||{};
      S.seen={...fresh.seen,...(S.seen||{}),intro:{...fresh.seen.intro,...(S.seen?.intro||{})},units:{...fresh.seen.units,...(S.seen?.units||{})}};
      S.stats={...fresh.stats,...(S.stats||{}),bySkill:{...fresh.stats.bySkill,...(S.stats?.bySkill||{})}};
      S.daily=(S.daily?.date===fresh.daily.date)?{...fresh.daily,...S.daily}:fresh.daily;
      S.exam={...fresh.exam,...(S.exam||{}),active:null};
      S.review=fresh.review;
      S.chat={...fresh.chat,learned:{...(S.chat?.learned||{})},sessions:Number(S.chat?.sessions)||0,history:Array.isArray(S.chat?.history)?S.chat.history.slice(0,20):[]};
      S.xp=Number(S.xp)||0;
      S.streak=Number(S.streak)||0;
      S.badges=S.badges||{};
      S.activeDays=S.activeDays||{};
    }else{
      const keepXp=S.xp||0, keepStreak=S.streak||0, keepBadges=S.badges||{}, keepDays=S.activeDays||{}, keepWords=S.words||{};
      S.prog=fresh.prog;
      S.words=targetStage>=2?keepWords:fresh.words;
      S.rules=fresh.rules;
      S.unitPos=fresh.unitPos;
      S.seen=fresh.seen;
      S.stats=fresh.stats;
      S.daily={...fresh.daily,xp:S.daily?.xp||0};
      S.exam=fresh.exam;
      S.review=fresh.review;
      S.chat=fresh.chat;
      if(targetStage>=2){ S.xp=keepXp; S.streak=keepStreak; S.badges=keepBadges; S.activeDays=keepDays; }
    }
    S.settings.level=curriculum?.level||ACTIVE_CONTINUATION_META?.level||CURRENT_LEARNER_PROFILE.level||S.settings.level||'A1';
  }
  S.courseSnapshot=courseSnapshot();
  persistLocal();
  if(typeof render==='function') render();
  return true;
}
function buildVocabExercises(u){
  const exs=[];
  const isSpanish=CURRENT_UI_LANGUAGE==='es';
  const curLearnLang=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const targetLangHe=learningLangInHe();
  const targetLangEs=curLearnLang==='French'?'en francés':curLearnLang==='Russian'?'en ruso':curLearnLang==='Hebrew'?'en hebreo':curLearnLang==='Palestinian Arabic'?'en árabe':'en inglés';
  const hePool = [...new Set(u.words.map(w=>w.he))];
  const allHe = [...new Set(ALL_WORD_LIST.map(w=>w.he))];
  const distractors = (correct, n) => {
    const pool = shuffle([...new Set([...hePool, ...allHe])].filter(h=>h!==correct));
    return pool.slice(0,n);
  };
  u.words.forEach((w,idx)=>{
    exs.push({
      t:'mcq', id:`${u.id}.m.${w.en}`, unit:u.id, skill:'vocab', word:w.en, rule:'',
      q:isSpanish?`¿Cuál es el significado de ${targetWordHTML(w.en)}?`:`מה המשמעות של ${targetWordHTML(w.en)}?`,
      opts:shuffle([w.he,...distractors(w.he,3)]), ans:w.he,
      why:isSpanish?`<b class="en">${w.en}</b> = ${w.he}. Ejemplo: <span class="en">${w.ex}</span> — ${w.exHe}`:`<b class="en">${w.en}</b> = ${w.he}. דוגמה: <span class="en">${w.ex}</span> — ${w.exHe}`,
      hint:isSpanish?`La palabra aparece en el ejemplo: <span class="en">${w.ex}</span>`:`המילה מופיעה בתחילת הדוגמה: <span class="en">${w.ex}</span>`
    });
  });
  u.words.filter(w=>w.en.replace(/[^\p{L}]/gu,'').length>=5).slice(0,4).forEach(w=>{
    exs.push({
      t:'type', id:`${u.id}.t.${w.en}`, unit:u.id, skill:'vocab', word:w.en, rule:'',
      q:isSpanish?`¿Cómo se escribe ${targetLangEs}: <b>${w.he}</b>?`:`איך כותבים ${targetLangHe}: <b>${w.he}</b>?`,
      ans:[w.en], why:`<b class="en">${w.en}</b> = ${w.he}. <span class="en">${w.ex}</span> — ${w.exHe}`,
      hint:isSpanish?`${w.en.length} letras, empieza por ${w.en[0].toUpperCase()}.${w.pron&&showWordPron()?` Pronunciación: ${w.pron}`:''}`:`${w.en.length} אותיות, מתחילה ב-${w.en[0].toUpperCase()}.${w.pron&&showWordPron()?` הגייה: ${w.pron}`:''}`
    });
  });
  const gapWords = u.words.map(w=>{
    if(w.skipGap || w.en.includes(' ')) return null;
    const base=w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    let form=null;
    try{
      const m=w.ex.match(new RegExp('(?:^|[^\\p{L}])('+base+'[\\p{L}]*)(?=$|[^\\p{L}])','iu'));
      if(m) form=m[1];
    }catch(e){}
    if(!form) return null;
    return {w, form, sentence:w.ex.replace(form,'___')};
  }).filter(Boolean).slice(0,3);
  const isMale=CURRENT_LEARNER_GENDER==='male';
  gapWords.forEach(g=>{
    exs.push({
      t:'gap', id:`${u.id}.g.${g.w.en}`, unit:u.id, skill:'vocab', word:g.w.en, rule:'',
      q:isSpanish?`¿Qué palabra falta en la frase? (${g.w.he})`:`איזו מילה חסרה במשפט? (${g.w.he})`,
      sentence:g.sentence, ans:[g.form], base:g.w.en,
      why:isSpanish?`Frase completa: <span class="en">${g.w.ex}</span> — ${g.w.exHe}. La palabra que falta es <b>${g.w.en}</b>.`:`המשפט המלא: <span class="en">${g.w.ex}</span> — ${g.w.exHe}. המילה החסרה היא <b>${g.w.en}</b>.`,
      hint:isSpanish?`La palabra empieza por ${g.w.en[0]}.`:`המילה החסרה מתחילה ב-${g.w.en[0]}.`
    });
  });
  const l1=u.words[0], l2=u.words[Math.min(6,u.words.length-1)];
  if(l1) exs.push({
    t:'listenmcq', id:`${u.id}.lc.${l1.en}`, unit:u.id, skill:'listening', word:l1.en, rule:'', audio:l1.en,
    q:isSpanish?'Pulsa el botón para escuchar la palabra y elige su significado.':(isMale?'לחץ על הכפתור, הקשב למילה – ובחר את המשמעות.':'לחצי על הכפתור, הקשיבי למילה – ובחרי את המשמעות.'),
    opts:shuffle([l1.he,...distractors(l1.he,3)]), ans:l1.he,
    why:isSpanish?`Escuchaste <b class="en">${l1.en}</b> = ${l1.he}. <span class="en">${l1.ex}</span>`:`שמעת <b class="en">${l1.en}</b> = ${l1.he}. <span class="en">${l1.ex}</span>`,
    hint:isSpanish?`La palabra empieza por ${l1.en[0].toUpperCase()} (${l1.en.length} letras).`:`המילה מתחילה ב-${l1.en[0].toUpperCase()} (${l1.en.length} אותיות).`
  });
  if(l2) exs.push({
    t:'listen', id:`${u.id}.lw.${l2.en}`, unit:u.id, skill:'listening', word:l2.en, heWord:l2.he, rule:'', audio:l2.en,
    q:isSpanish?'Pulsa el botón y escribe la palabra que escuchaste.':(isMale?'לחץ על הכפתור וכתוב את המילה ששמעת.':'לחצי על הכפתור וכתבי את המילה ששמעת.'),
    ans:[l2.en], why:`<b class="en">${l2.en}</b> = ${l2.he}. <span class="en">${l2.ex}</span>`,
    hint:isSpanish?`${l2.en.length} letras, empieza por ${l2.en[0].toUpperCase()}.`:`${l2.en.length} אותיות, מתחילה ב-${l2.en[0].toUpperCase()}.`
  });
  return exs;
}
buildData();

/* ================= calculations ================= */
function unitDoneCount(u){ return u.exercises.filter(e=>S.prog[e.id]&&S.prog[e.id].done).length; }
function unitCorrectCount(u){ return u.exercises.filter(e=>S.prog[e.id]&&S.prog[e.id].correct>0).length; }
function unitPct(u){ return Math.round(unitDoneCount(u)/u.exercises.length*100); }
function unitComplete(u){ return unitDoneCount(u)===u.exercises.length; }
function nextUnit(){ return UNITS.find(u=>!unitComplete(u)) || UNITS[UNITS.length-1]; }
function dueWords(){ return Object.values(S.words).filter(w=>w.seen && (w.due||0)<=Date.now()).sort((a,b)=>(a.box||0)-(b.box||0)); }
function wordStats(){
  const vals=Object.values(S.words);
  return {
    total:vals.length,
    due:vals.filter(w=>(w.due||0)<=Date.now()).length,
    newW:vals.filter(w=>(w.box||0)===0).length,
    learning:vals.filter(w=>(w.box||0)>0&&(w.box||0)<3).length,
    stable:vals.filter(w=>(w.box||0)>=3&&(w.box||0)<5).length,
    mastered:vals.filter(w=>(w.box||0)>=5).length
  };
}
function ruleStrength(){
  const vals=Object.values(S.rules);
  if(!vals.length) return 0;
  const correct=vals.reduce((a,r)=>a+(r.correct||0),0);
  const all=vals.reduce((a,r)=>a+(r.seen||0),0);
  return all?Math.round(correct/all*100):0;
}
function accuracy(){
  const a=S.stats.answers||0;
  return a?Math.round((S.stats.correct||0)/a*100):0;
}
function overallReadiness(){
  const unitPart = UNITS.reduce((a,u)=>a+unitPct(u),0)/UNITS.length;
  const ws=wordStats();
  const masteredPart = ws.total?ws.mastered/ws.total*100:0;
  const chatPart = Math.min(100,(S.stats.chats||0)*8);
  const examPart = S.exam.best||0;
  return Math.round(unitPart*.5 + masteredPart*.25 + chatPart*.1 + examPart*.15);
}
function masteryDots(en){
  const box=(S.words[en.toLowerCase()]&&S.words[en.toLowerCase()].box)||0;
  return `<span class="mastery" title="רמת שליטה ${box}/5">${[0,1,2,3,4].map(i=>`<i class="${i<box?(box>=4?'on':'mid'):''}"></i>`).join('')}</span>`;
}

/* ================= header / badges ================= */
function setTopbarMore(open){
  const bar=$('#topbar'), btn=$('#topbar-account-btn');
  if(!bar) return;
  bar.classList.toggle('more-open', Boolean(open));
  if(btn) btn.setAttribute('aria-expanded', open?'true':'false');
}
/* ================= install app (PWA) ================= */
const PWA_DISMISS_KEY='lamdaa_install_prompt_dismissed';
const PWA_INSTALLED_KEY='lamdaa_installed_v1';
const PWA_BANNER_DELAY=2600;
let PWA_PROMPT=null;
let PWA_BANNER_TIMER=null;

function pwaMatch(query){ try{ return window.matchMedia(query).matches; }catch(e){ return false; } }
function pwaIsStandalone(){
  return pwaMatch('(display-mode: standalone)') || pwaMatch('(display-mode: fullscreen)') || window.navigator.standalone===true;
}
function pwaIsMobile(){ return pwaMatch('(max-width: 899px)'); }
function pwaIsIOS(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
}
function pwaIsInstalled(){ try{ return localStorage.getItem(PWA_INSTALLED_KEY)==='1'; }catch(e){ return false; } }
function pwaWasDismissed(){ try{ return localStorage.getItem(PWA_DISMISS_KEY)==='1'; }catch(e){ return false; } }
function pwaRemember(key, value){ try{ localStorage.setItem(key, value); }catch(e){} }
function pwaHideBanner(){
  clearTimeout(PWA_BANNER_TIMER);
  const banner=$('#install-banner');
  if(banner) banner.hidden=true;
}
function pwaHideTopButton(){ const btn=$('#topbar-install-btn'); if(btn) btn.classList.add('hide'); }
function pwaShowTopButton(){
  const btn=$('#topbar-install-btn');
  if(!btn) return;
  const show=pwaIsMobile() && !pwaIsStandalone() && !pwaIsInstalled();
  btn.classList.toggle('hide', !show);
}
function pwaShowBanner(){
  if(!pwaIsMobile() || pwaIsStandalone() || pwaIsInstalled() || pwaWasDismissed()) return;
  const banner=$('#install-banner');
  if(banner) banner.hidden=false;
}
function pwaLater(){
  pwaRemember(PWA_DISMISS_KEY,'1');
  pwaHideBanner();
  pwaShowTopButton();
  if($('#topbar')?.classList.contains('more-open')) setTopbarMore(false);
}
function pwaMarkInstalled(){
  pwaRemember(PWA_INSTALLED_KEY,'1');
  PWA_PROMPT=null;
  pwaHideBanner();
  pwaHideTopButton();
}
function pwaInstallHelp(){
  const ios=pwaIsIOS();
  const steps=ios?[
    'פתחו את האתר ב‑Safari (לא בתוך אפליקציה אחרת).',
    'לחצו על כפתור השיתוף <b>⬆️</b> בתחתית המסך.',
    'בחרו <b>„הוסף למסך הבית”</b> ואשרו ב‑<b>„הוסף”</b>.'
  ]:[
    'פתחו את תפריט הדפדפן (⋮ בפינה העליונה).',
    'בחרו <b>„התקנת אפליקציה”</b> או <b>„הוסף למסך הבית”</b>.',
    'אשרו — Lamdaa תופיע כאפליקציה על המסך.'
  ];
  openModal(`<button class="x" data-close aria-label="סגור">✕</button>
    <h3>📲 הורדת Lamdaa</h3>
    <p class="small muted">${ios?'ב‑iPhone וב‑iPad מוסיפים את האפליקציה למסך הבית דרך Safari:':'כך מוסיפים את Lamdaa למסך הבית:'}</p>
    <ol class="install-steps">${steps.map(step=>`<li>${step}</li>`).join('')}</ol>
    <button class="btn primary wide" data-close>הבנתי</button>`);
}
async function pwaInstall(){
  pwaHideBanner();
  pwaShowTopButton();
  const prompt=PWA_PROMPT;
  if(!prompt){ pwaInstallHelp(); return; }
  PWA_PROMPT=null;
  try{
    prompt.prompt();
    const choice=await prompt.userChoice;
    if(choice && choice.outcome==='accepted'){
      pwaMarkInstalled();
      toast('🎉 Lamdaa נוספה למסך הבית');
    }else{
      pwaLater();
    }
  }catch(e){ pwaLater(); }
}
function initPwaInstall(){
  if(pwaIsStandalone() || pwaIsInstalled()){ pwaHideTopButton(); return; }
  // Self-heal: if a stale SW is controlling this page, unregister + clear caches + reload once.
  try {
    if('serviceWorker' in navigator && navigator.serviceWorker.controller){
      const ctrlUrl = navigator.serviceWorker.controller.scriptURL || '';
      if(ctrlUrl && ctrlUrl.indexOf(APP_SW) === -1){
        if(!sessionStorage.getItem('swSelfHealTried')){
          sessionStorage.setItem('swSelfHealTried','1');
          navigator.serviceWorker.getRegistrations().then((regs)=>Promise.all(regs.map((r)=>r.unregister()))).then(()=>{
            if('caches' in window) return caches.keys().then((ks)=>Promise.all(ks.map((k)=>caches.delete(k))));
          }).then(()=>{ window.location.replace(window.location.pathname + '?_cb=' + Date.now() + window.location.hash); }).catch(()=>{});
          return;
        }
      } else {
        try{ sessionStorage.removeItem('swSelfHealTried'); }catch(e){}
      }
    }
  } catch(e){}
  if('serviceWorker' in navigator){
    window.addEventListener('load',()=>{
      navigator.serviceWorker.register('/sw.js?v=' + encodeURIComponent(APP_SW), { updateViaCache: 'none' }).then((reg)=>{
        try{ reg.update(); }catch(e){}
        document.addEventListener('visibilitychange',()=>{ if(!document.hidden){ try{ reg.update(); }catch(e){} } });
      }).catch(()=>{});
    },{once:true});
    let reloading=false;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(reloading) return;
      if(sessionStorage.getItem('swReloaded')==='1') return;
      sessionStorage.setItem('swReloaded','1');
      reloading=true;
      window.location.reload();
    });
    // clear loop guard after a successful load
    setTimeout(()=>{ try{ sessionStorage.removeItem('swReloaded'); }catch(e){} }, 5000);
  }
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    PWA_PROMPT=event;
    if(!pwaWasDismissed()) pwaShowBanner();
  });
  window.addEventListener('appinstalled',pwaMarkInstalled);
  if(pwaWasDismissed()){
    pwaShowTopButton();
  }else{
    PWA_BANNER_TIMER=setTimeout(pwaShowBanner,PWA_BANNER_DELAY);
  }
}

function updateHeader(){
  const hs=$('#h-streak'), hx=$('#h-xp');
  if(hs) hs.textContent=S.streak||0;
  if(hx) hx.textContent=S.xp||0;
  const snd=$('#btn-sound'); if(snd) snd.textContent=S.settings.sound?'🔊':'🔇';
  const hasDue=dueWords().length>0;
  const dot=$('#nav-dot-review'); if(dot) dot.classList.toggle('hide', !hasDue);
  const dotTop=$('#nav-dot-review-top'); if(dotTop) dotTop.classList.toggle('hide', !hasDue);
  const dotMob=$('#nav-dot-review-mobile'); if(dotMob) dotMob.classList.toggle('hide', !hasDue);

  // Show/hide logout and login buttons based on login state
  const account=window.apiSync&&window.apiSync.user?window.apiSync.user():null;
  const logoutBtn=$$('button[data-act="student-logout"]');
  logoutBtn.forEach(b=>b.style.display=account?'inline-flex':'none');
  const loginBtn=$('#topbar-login-btn');
  if(loginBtn) loginBtn.style.display=account?'none':'inline-flex';
  const signupBtn=$('#topbar-signup-btn');
  if(signupBtn) signupBtn.style.display=account?'none':'inline-flex';
  const topBrand=$('#topbar-brand-name');
  if(topBrand) topBrand.textContent=account?(S.name||account.username||'Lamdaa'):'Lamdaa';

  // Update sync indicator in topbar
  const syncInd=$('#topbar-sync-indicator');
  if(syncInd){
    if(account){
      const storage=window.apiSync?.storage?.()||'local';
      const isCloud=storage==='netlify-blobs'||storage==='supabase';
      syncInd.innerHTML=isCloud?'☁️ <span class="hide-mobile" style="color:var(--lime);font-size:.72rem;font-weight:900">ענן</span>':'💾 <span class="hide-mobile" style="color:var(--gold);font-size:.72rem;font-weight:900">שרת</span>';
      syncInd.title=isCloud?'מסונכרן בענן — ההתקדמות נשמרת בין מכשירים':'נשמר בשרת מקומי';
      syncInd.style.borderColor='';
    }else{
      syncInd.innerHTML='☁️';
      syncInd.title='לא מחובר לחשבון תלמיד — לחץ להתחברות ושמירה בענן';
      syncInd.style.borderColor='rgba(255,201,77,.4)';
    }
  }

  // Update sidebar
  const sidebarName=$('#sidebar-name'); if(sidebarName) sidebarName.textContent=S.name||'תלמידה';
  const sidebarXp=$('#sidebar-xp'); if(sidebarXp) sidebarXp.textContent=S.xp||0;
  const sidebarStreak=$('#sidebar-streak'); if(sidebarStreak) sidebarStreak.textContent=S.streak||0;

  // Update active learning language indicator in topbar & sidebar
  const activeLangId=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const langMeta=LEARNING_LANGUAGE_OPTIONS.find(l=>l.id===activeLangId)||LEARNING_LANGUAGE_OPTIONS[0];
  if(langMeta){
    const tf=$('#topbar-lang-flag'); if(tf) tf.textContent=langMeta.flag;
    const tn=$('#topbar-lang-name'); if(tn) tn.textContent=langOptionLabel(langMeta);
    const sl=$('#sidebar-lang-label'); if(sl) sl.textContent=langOptionLabel(langMeta);
  }
}
function checkBadges(){
  ACHIEVEMENTS.forEach(b=>{
    if(!S.badges[b.id] && b.test(S)){
      S.badges[b.id]=Date.now();
      toast(`${b.icon} הישג חדש: ${b.name}`);
    }
  });
}
function trackAnswer(ex, ok){
  S.stats.answers++; if(ok)S.stats.correct++;
  S.stats.streak = ok ? (S.stats.streak||0)+1 : 0;
  if(S.stats.streak>S.stats.bestStreak) S.stats.bestStreak=S.stats.streak;
  const skill=ex.skill||'vocab';
  S.stats.bySkill[skill]=S.stats.bySkill[skill]||{a:0,c:0};
  S.stats.bySkill[skill].a++; if(ok)S.stats.bySkill[skill].c++;
  S.daily.answers++;
  if(ex.word) recordWord(ex.word,ok);
  if(ex.rule) recordRule(ex.rule,ok);
  recordAdaptiveAnswer(ex, ok);
  markActive();
  checkBadges();
}
function ensureAdaptiveState(){
  if(!S.adaptive||typeof S.adaptive!=='object'){
    S.adaptive={mistakes:[],discoveredInterests:[],customExercises:[],boosters:[],lastBooster:null,lastAdaptedAt:null,answersSinceAdapt:0};
  }
  if(!Array.isArray(S.adaptive.mistakes)) S.adaptive.mistakes=[];
  if(!Array.isArray(S.adaptive.discoveredInterests)) S.adaptive.discoveredInterests=[];
  if(!Array.isArray(S.adaptive.customExercises)) S.adaptive.customExercises=[];
  if(!Array.isArray(S.adaptive.boosters)) S.adaptive.boosters=[];
  return S.adaptive;
}
function recordAdaptiveAnswer(ex, ok){
  const adaptive=ensureAdaptiveState();
  adaptive.answersSinceAdapt=(Number(adaptive.answersSinceAdapt)||0)+1;
  if(!ok && ex){
    adaptive.mistakesSinceAdapt=(Number(adaptive.mistakesSinceAdapt)||0)+1;
    const ruleObj=ex.rule?RULE_MAP[ex.rule]:null;
    const expected=Array.isArray(ex.ans)?ex.ans[0]:(ex.ans||ex.sentence||'');
    const given=QS?.given||QS?.typed||QS?.choice||'';
    adaptive.mistakes.unshift({
      id:ex.id||'',
      rule:ex.rule||'',
      topic:ruleObj?.title||ex.word||ex.skill||'grammar',
      q:String(ex.q||'').replace(/<[^>]*>/g,'').slice(0,140),
      given:String(given||'').slice(0,120),
      expected:String(expected||'').slice(0,120),
      why:String(ex.why||'').replace(/<[^>]*>/g,'').slice(0,180),
      ts:Date.now()
    });
    adaptive.mistakes=adaptive.mistakes.slice(0,15);
  }
  // Automatically trigger silent background AI adaptation when enough answers or mistakes accumulate
  const lastAdaptMs=Date.parse(adaptive.lastAdaptedAt||'')||0;
  const cooldownPassed=!lastAdaptMs || (Date.now()-lastAdaptMs)>5*60_000;
  if(((adaptive.mistakesSinceAdapt>=4 && cooldownPassed) || adaptive.answersSinceAdapt>=8) && canUseAI() && !ADAPTIVE_BUSY){
    adaptive.answersSinceAdapt=0;
    adaptive.mistakesSinceAdapt=0;
    generateAdaptiveBooster({silent:true});
  }
}
function recordAdaptiveChatTurn(userText, aiRes){
  const adaptive=ensureAdaptiveState();
  (aiRes?.corrections||[]).forEach(c=>{
    if(c&&c.right){
      adaptive.mistakes.unshift({
        id:'chat-corr',
        rule:'chat',
        topic:CURRENT_UI_LANGUAGE==='es'?'Conversación':'שיחה עם המאמנת',
        q:String(userText||'').slice(0,120),
        given:String(c.wrong||userText||'').slice(0,120),
        expected:String(c.right||'').slice(0,120),
        why:String(c.why||'').slice(0,180),
        ts:Date.now()
      });
    }
  });
  adaptive.mistakes=adaptive.mistakes.slice(0,15);
  const interestMatchers=[
    ['music',/music|song|concert|band|מוזיקה|שיר/i,'מוזיקה / Music'],
    ['travel',/travel|trip|paris|flight|train|hotel|טיול|נסיעה|פריז/i,'טיולים / Travel'],
    ['food',/cook|recipe|food|restaurant|cafe|dinner|בישול|אוכל|מסעדה/i,'קולינריה / Gastronomy'],
    ['sports',/football|soccer|sport|run|gym|dance|כדורגל|ספורט|ריקוד/i,'ספורט ותנועה / Sports'],
    ['architecture',/architect|design|building|house|studio|אדריכלות|עיצוב/i,'עיצוב ואדריכלות / Design'],
    ['fashion',/fashion|style|dress|fabric|trend|אופנה|סטייל/i,'אופנה / Fashion'],
    ['science',/space|planet|star|science|nature|experiment|חלל|מדע|טבע/i,'חלל ומדע / Space & Science']
  ];
  interestMatchers.forEach(([,regex,label])=>{
    if(regex.test(userText||'') && !adaptive.discoveredInterests.includes(label)){
      adaptive.discoveredInterests.unshift(label);
      adaptive.discoveredInterests=adaptive.discoveredInterests.slice(0,8);
    }
  });
}
function learnerAdaptiveSummary(){
  const adaptive=ensureAdaptiveState();
  const weakRules=Object.entries(S.rules||{})
    .filter(([,m])=>(m.seen||0)>=1 && (m.wrong||0)>0)
    .map(([id,m])=>{
      const r=RULE_MAP[id];
      const acc=Math.round((m.correct||0)/((m.correct||0)+(m.wrong||0))*100);
      return {id,title:r?.title||id,accuracy:acc,wrong:m.wrong||0,seen:m.seen||0};
    })
    .sort((a,b)=>a.accuracy-b.accuracy||b.wrong-a.wrong)
    .slice(0,4);
  const strongRules=Object.entries(S.rules||{})
    .filter(([,m])=>(m.seen||0)>=2 && Math.round((m.correct||0)/((m.correct||0)+(m.wrong||0))*100)>=80)
    .map(([id,m])=>{
      const r=RULE_MAP[id];
      const acc=Math.round((m.correct||0)/((m.correct||0)+(m.wrong||0))*100);
      return {id,title:r?.title||id,accuracy:acc};
    })
    .slice(0,4);
  const weakWords=Object.values(S.words||{})
    .filter(w=>w&&w.en&&((w.wrong||0)>0||((w.seen||0)>0&&(w.box||0)<=1)))
    .sort((a,b)=>(b.wrong||0)-(a.wrong||0))
    .slice(0,6)
    .map(w=>({en:w.en,he:w.he||wordByKey(w.en.toLowerCase())?.he||'',wrong:w.wrong||0,box:w.box||0}));
  return {
    weakRules,
    strongRules,
    weakWords,
    recentMistakes:adaptive.mistakes.slice(0,5),
    discoveredInterests:adaptive.discoveredInterests,
    customExercises:adaptive.customExercises||[],
    lastBooster:adaptive.lastBooster||null,
    lastAdaptedAt:adaptive.lastAdaptedAt||null
  };
}
function buildLocalAdaptiveBooster(summary){
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const isFr=CURRENT_LEARNER_PROFILE.learningLanguage==='French';
  const isEn=(CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English')==='English';
  const id=`local-adapt-${Date.now()}`;
  const focusRule=summary.weakRules[0];
  const corePool=(isEn && window.CORE_FOUNDATIONS)?window.CORE_FOUNDATIONS.getAllExercises(isEs?'es':'he'):[];
  const pool=[...UNITS.flatMap(u=>u.exercises).filter(e=>['mcq','type','gap','scr'].includes(e.t)), ...corePool];
  const weakPool=pool.filter(e=>{
    const p=S.prog[e.id];
    return (p&&p.wrong>0) || (focusRule&&e.rule===focusRule.id);
  });
  const baseChosen=shuffle(weakPool.length>=3?weakPool:pool).slice(0,3);
  const coreChosen=isEn&&corePool.length?shuffle(corePool.filter(e=>!baseChosen.some(b=>b.id===e.id))).slice(0,2):[];
  const chosen=shuffle([...baseChosen,...coreChosen]).slice(0,5).map((e,idx)=>({
    ...JSON.parse(JSON.stringify(e)),
    id:`${id}.x${idx+1}`,
    adaptive:true
  }));
  const words=(summary.weakWords.length?summary.weakWords:ALL_WORD_LIST.slice(0,4)).slice(0,4).map(w=>{
    const full=wordByKey(String(w.en||'').toLowerCase())||w;
    return {en:full.en,he:full.he||'',pron:full.pron||'',ex:full.ex||full.en,exHe:full.exHe||full.he||''};
  });
  return {
    id,
    level:S.settings.level||CURRENT_LEARNER_PROFILE.level||'A1',
    title:isEs?'Entrenamiento adaptativo personalizado':isFr?'אימון צרפתית מותאם אישית':'אימון AI מותאם אישית עבורך',
    insight:isEs
      ?(focusRule?`Noté que podemos reforzar "${focusRule.title}" (${focusRule.accuracy}% de precisión). Preparé 5 ejercicios prácticos para dominarlo.`:'Analicé tu ritmo de estudio y seleccioné ejercicios clave para consolidar tu vocabulario y gramática de nivel B1.')
      :(focusRule?`זיהיתי שכדאי לחזק את הנושא "${focusRule.title}" (דיוק נוכחי: ${focusRule.accuracy}%). בניתי עבורך מקבץ ממוקד שיעזור לך לשלוט בו בביטחון.`:'המערכת ניתחה את התשובות האחרונות שלך ובנתה תרגול חכם שמחזק בדיוק את המילים והמבנים שפגשת לאחרונה.'),
    focusTip:focusRule&&(RULE_MAP[focusRule.id]?.hook||RULE_MAP[focusRule.id]?.short)
      ?`${RULE_MAP[focusRule.id].title}: ${RULE_MAP[focusRule.id].hook||RULE_MAP[focusRule.id].short}`
      :(isEs?'Lee toda la oración antes de elegir el tiempo verbal o la estructura.':'קרא/י את כל המשפט וזהה/י את מילת הזמן או הנושא לפני בחירת התשובה.'),
    generatedAt:new Date().toISOString(),
    words,
    exercises:chosen
  };
}
let ADAPTIVE_BUSY=false;
async function generateAdaptiveBooster({silent=false,openAfter=false,focusTopic=''}={}){
  if(ADAPTIVE_BUSY) return;
  ADAPTIVE_BUSY=true;
  if(!silent) render();
  const summary=learnerAdaptiveSummary();
  try{
    let booster=null;
    if(canUseAI() && window.apiSync?.aiAdaptiveBooster){
      const res=await window.apiSync.aiAdaptiveBooster({
        focusTopic,
        summary:{
          weakRules:summary.weakRules,
          weakWords:summary.weakWords,
          recentMistakes:summary.recentMistakes
        }
      });
      booster=res?.booster||null;
    }
    if(!booster){
      booster=buildLocalAdaptiveBooster(summary);
    }
    const adaptive=ensureAdaptiveState();
    adaptive.lastBooster=booster;
    adaptive.lastAdaptedAt=booster.generatedAt||new Date().toISOString();
    adaptive.boosters=[booster,...(adaptive.boosters||[])].slice(0,8);
    (booster.words||[]).forEach(w=>{
      if(!w||!w.en) return;
      const key=w.en.toLowerCase();
      if(!ALL_WORDS[key]){ ALL_WORDS[key]={...w,key}; ALL_WORD_LIST.push(ALL_WORDS[key]); }
    });
    const newExs=(booster.exercises||[]).map(ex=>({...ex,unit:UNITS[0]?.id||'u1',adaptive:true}));
    newExs.forEach(ex=>{ EX_MAP[ex.id]=ex; });
    adaptive.customExercises=[...newExs,...(adaptive.customExercises||[])].slice(0,25);
    saveNow();
    if(!silent){
      toast(CURRENT_UI_LANGUAGE==='es'?'✨ ¡Tu entrenamiento adaptativo está listo!':'✨ התרגול האישי החדש שלך מוכן!');
    }
    if(openAfter){
      startDrill('adaptive');
      return;
    }
  }catch(err){
    const fallback=buildLocalAdaptiveBooster(summary);
    const adaptive=ensureAdaptiveState();
    adaptive.lastBooster=fallback;
    adaptive.lastAdaptedAt=fallback.generatedAt;
    (fallback.exercises||[]).forEach(ex=>{ EX_MAP[ex.id]=ex; });
    adaptive.customExercises=[...(fallback.exercises||[]),...(adaptive.customExercises||[])].slice(0,25);
    saveNow();
    if(openAfter){ startDrill('adaptive'); return; }
  }finally{
    ADAPTIVE_BUSY=false;
    if(!silent) render();
  }
}
function recordWord(en, ok){
  const key=String(en).toLowerCase();
  const w=S.words[key] || (S.words[key]={box:0,due:Date.now(),seen:0,correct:0,wrong:0,last:0});
  w.key=key;
  if(!w.en) w.en=(ALL_WORDS[key]&&ALL_WORDS[key].en)||en;
  if(!w.he) w.he=(ALL_WORDS[key]&&ALL_WORDS[key].he)||'';
  w.seen=(w.seen||0)+1; w.last=Date.now();
  if(ok){
    w.correct=(w.correct||0)+1;
    w.box=Math.min(5,(w.box||0)+1);
    w.due=Date.now()+INTERVALS[w.box]*DAY;
  }else{
    w.wrong=(w.wrong||0)+1;
    w.box=Math.max(0,(w.box||0)-1);
    w.due=Date.now()+15*60000;
  }
}
function recordRule(id, ok){
  if(!id) return;
  const r=S.rules[id] || (S.rules[id]={seen:0,correct:0,wrong:0});
  r.seen++; if(ok)r.correct++; else r.wrong++;
}
function hydrateExtraWords(){
  Object.values(S.words||{}).forEach(w=>{
    if(!w||!w.en) return;
    const key=String(w.en).toLowerCase();
    if(!ALL_WORDS[key]){
      const obj={en:w.en,he:w.he||'',pron:'',ex:'From your conversation: '+w.en+'.',exHe:'מהשיחה שלך.'};
      ALL_WORDS[key]=obj; ALL_WORD_LIST.push(obj);
    }
  });
  const adaptive=ensureAdaptiveState();
  (adaptive.customExercises||[]).forEach(ex=>{
    if(ex&&ex.id) EX_MAP[ex.id]=ex;
  });
  (adaptive.boosters||[]).forEach(b=>{
    (b.words||[]).forEach(w=>{
      if(!w||!w.en) return;
      const key=w.en.toLowerCase();
      if(!ALL_WORDS[key]){ ALL_WORDS[key]={...w,key}; ALL_WORD_LIST.push(ALL_WORDS[key]); }
    });
  });
}

function adaptiveCoachRadarHTML(){
  const summary=learnerAdaptiveSummary();
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const booster=summary.lastBooster;
  const weakRules=summary.weakRules;
  const weakWords=summary.weakWords;
  const strongRules=summary.strongRules;
  const interests=[...(CURRENT_LEARNER_PROFILE.interests||[]),...(summary.discoveredInterests||[])].slice(0,6);
  const title=isEs?'🧠 Tu Tutor IA Adaptativo en Tiempo Real':'🧠 המאמנת האישית שלומדת אותך תוך כדי תנועה';
  const sub=isEs
    ?'La IA analiza tus respuestas, conversaciones y puntos fuertes para adaptar tus ejercicios continuamente.'
    :'הבינה המלאכותית מנתחת את התשובות, השיחות והטעויות שלך ובונה עבורך חיזוקים מותאמים אישית בזמן אמת.';
  const insightText=booster?.insight
    ||(weakRules.length
      ?(isEs?`Foco detectado: conviene reforzar "${weakRules[0].title}" (${weakRules[0].accuracy}% de precisión).`:`מוקד שזוהה: כדאי לחזק את הנושא "${weakRules[0].title}" (${weakRules[0].accuracy}% דיוק).`)
      :(isEs?'Vas por excelente camino. Pulsa para generar un entrenamiento adaptado a tu nivel y tus intereses.':'ההתקדמות שלך יציבה! אפשר ליצור בכל רגע מקבץ תרגול חכם שמותאם לרמה ולתחומי העניין שלך.'));
  return `<div class="card section adaptive-card">
    <div class="section-head" style="flex-wrap:wrap">
      <h2>${title}</h2>
      <span class="tag purple">${isEs?'Adaptación activa':'התאמה חיה'} · ${esc(S.settings.level||CURRENT_LEARNER_PROFILE.level||'A1')}</span>
    </div>
    <p class="small muted">${sub}</p>
    <div class="adaptive-insight">
      <b>💡 ${esc(booster?.title||(isEs?'Análisis personalizado':'תובנת המאמנת האישית'))}:</b>
      <p class="small" style="margin-top:4px">${esc(insightText)}</p>
      ${booster?.focusTip?`<div class="tiny" style="margin-top:6px;color:var(--cyan)">📌 <b>${isEs?'Consejo clave':'טיפ ממוקד'}:</b> ${esc(booster.focusTip)}</div>`:''}
    </div>
    <div class="grid two" style="margin-top:12px">
      <div class="card flat" style="padding:12px">
        <div class="tiny muted"><b>🎯 ${isEs?'Temas para reforzar':'נושאים ומילים לחיזוק אישי'}</b></div>
        <div class="chips" style="margin-top:8px">
          ${weakRules.map(r=>`<span class="tag gold">📘 ${esc(r.title)} (${r.accuracy}%)</span>`).join('')}
          ${weakWords.slice(0,4).map(w=>`<span class="tag"><span class="en">${esc(w.en)}</span> · ${esc(w.he)}</span>`).join('')}
          ${(!weakRules.length&&!weakWords.length)?`<span class="tiny muted">${isEs?'Sin errores frecuentes detectados aún.':'עדיין לא זוהו נקודות תורפה – כל תשובה מעדכנת את המודל.'}</span>`:''}
        </div>
      </div>
      <div class="card flat" style="padding:12px">
        <div class="tiny muted"><b>🌟 ${isEs?'Puntos fuertes e intereses':'נקודות חוזק ותחומי עניין שהמערכת למדה'}</b></div>
        <div class="chips" style="margin-top:8px">
          ${strongRules.map(r=>`<span class="tag lime">✓ ${esc(r.title)} (${r.accuracy}%)</span>`).join('')}
          ${interests.map(item=>`<span class="tag purple">✨ ${esc(item)}</span>`).join('')}
          ${(!strongRules.length&&!interests.length)?`<span class="tiny muted">${isEs?'Practica para descubrir tus puntos fuertes.':'תרגל/י או שוחח/י עם המאמנת כדי לחשוף נקודות חוזק.'}</span>`:''}
        </div>
      </div>
    </div>
    <div class="row" style="margin-top:14px">
      <button class="btn primary" data-act="adaptive-generate-open" ${ADAPTIVE_BUSY?'disabled':''}>
        ${ADAPTIVE_BUSY?(isEs?'⏳ Generando entrenamiento…':'⏳ בונה תרגול מותאם אישית…'):(isEs?'🚀 Entrenar con ejercicios adaptados':'🚀 פתח תרגול AI מותאם אישית עכשיו')}
      </button>
      <button class="btn ghost sm" data-act="adaptive-refresh" ${ADAPTIVE_BUSY?'disabled':''}>
        🔄 ${isEs?'Actualizar análisis con IA':'בקש מה-AI לעדכן את המסלול עבורי'}
      </button>
    </div>
  </div>`;
}
function praise(){
  const isMale=CURRENT_LEARNER_GENDER==='male';
  const fallback=isMale?'תלמיד':'תלמידה';
  return rnd([`מעולה, ${S.name||fallback}!`,'בול!','מדויק!',`וואו, ${S.name||fallback}!`,'יפה מאוד!',isMale?'אלוף! 🏆':'אלופה! 🏆','בדיוק כך!']);
}
function nope(){
  const fallback=CURRENT_LEARNER_GENDER==='male'?'תלמיד':'תלמידה';
  return rnd([`כמעט, ${S.name||fallback} 💪`,'לא נורא – מכאן לומדים','קרוב מאוד!','עוד ניסיון קטן','טעות טובה – עכשיו נבין']);
}

function continuationUnlockCardHTML(compact=false){
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const allDone=allUnitsCompleted();
  const examPassed=(S.exam?.best||0)>=75;
  const unlocked=allDone||examPassed;
  const hasNext=canAdvanceContinuation();
  if(!unlocked && !PENDING_NEXT_CURRICULUM && compact) return '';
  if(!hasNext && allDone){
    return `<div class="card continuation-card unlocked">
      <div class="row" style="justify-content:space-between;align-items:center">
        <div>
          <span class="tag lime">🏆 ${isEs?'¡Todos los módulos completados!':'השלמת את כל מודולי המסלול!'}</span>
          <h2 style="margin-top:6px;font-size:1.08rem">${isEs?'Sigue creciendo con entrenamiento IA personalizado':'ממשיכים להתקדם עם אימון AI חופשי!'}</h2>
          <p class="small muted">${isEs?'Genera nuevos retos adaptativos o practica conversación avanzada.':'אפשר ליצור מקבצי אתגר מותאמים אישית או לתרגל שיחות ברמה גבוהה עם המאמנת.'}</p>
        </div>
        <div class="row">
          <button class="btn primary sm" data-act="adaptive-generate-open">🚀 אימון AI חדש</button>
          <button class="btn ghost sm" data-go="#/chat">💬 שיחה חופשית</button>
        </div>
      </div>
    </div>`;
  }
  if(unlocked && hasNext){
    const nextStage=Math.min(3,CURRENT_MODULE_STAGE+1);
    const nextLabel=PENDING_NEXT_CURRICULUM
      ? `${PENDING_NEXT_CURRICULUM.title} (${PENDING_NEXT_CURRICULUM.level||''})`
      : (isEs?`Módulo de Continuación ${nextStage-1}`:`מודול המשך ${nextStage-1} (שלב ${nextStage})`);
    return `<div class="card continuation-card unlocked">
      <div class="row" style="justify-content:space-between;align-items:center;gap:12px">
        <div style="flex:1;min-width:220px">
          <span class="tag lime">🏆 ${isEs?'¡Módulo completado!':'סיימת את כל המשימות!'}</span>
          <h2 style="margin-top:6px;font-size:1.1rem">${isEs?'Tu siguiente módulo ya está listo':'מודול ההמשך מוכן ונפתח עבורך!'}</h2>
          <p class="small muted" style="margin-top:3px"><b>${esc(nextLabel)}</b> · ${isEs?`${UNITS.length} unidades nuevas, vocabulario y conversaciones.`:`${UNITS.length} יחידות חדשות, אוצר מילים, קריאה ושיחות AI ברמה הבאה — תוך שמירה על ה-XP והרצף שלך.`}</p>
        </div>
        <button class="btn primary" data-act="advance-continuation-module">🚀 ${isEs?'Abrir siguiente módulo':'פתח מודול המשך'}</button>
      </div>
    </div>`;
  }
  if(compact) return '';
  const nextStage=Math.min(3,CURRENT_MODULE_STAGE+1);
  return `<div class="card continuation-card locked" style="margin-top:14px">
    <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
      <div style="flex:1;min-width:210px">
        <span class="tag gold">🔒 ${isEs?'Siguiente módulo':'מודול ההמשך מחכה לך'} · ${PENDING_NEXT_CURRICULUM?esc(PENDING_NEXT_CURRICULUM.level||''):`שלב ${nextStage}`}</span>
        <div class="small" style="margin-top:5px"><b>${PENDING_NEXT_CURRICULUM?esc(PENDING_NEXT_CURRICULUM.title||''):(isEs?`Módulo de Continuación ${nextStage-1}`:`מודול המשך ${nextStage-1} — קפיצת מדרגה`)}</b></div>
        <p class="tiny muted" style="margin-top:2px">${isEs?'Completa las 4 unidades o aprueba el examen final (75+) para desbloquearlo automáticamente.':'השלמת כל היחידות או ציון 75+ במבחן המסכם תפתח את מודול ההמשך אוטומטית.'}</p>
      </div>
      <span class="tag">${courseOverallPercent()}%</span>
    </div>
  </div>`;
}

function landingPage(){
  const features=[
    {ic:'🧭',t:'מסלול אישי לפי רמה ועניין',s:'מבדק רמה קצר בונה מסלול CEFR מותאם — סביב הנושאים שאוהבים, לא מספר לימוד אפור.'},
    {ic:'💬',t:'מאמנת AI לשיחה חיה',s:'מדברים בשפה שבחרתם, מקבלים תיקון עדין והסבר בעברית, ומתרגלים הגייה — בלי לחכות למורה.'},
    {ic:'🗣️',t:'ערבית מדוברת פלסטינית עירונית',s:'מסלול שלם ובוט שיחתי ייעודי למדוברת עירונית (ירושלים, יפו, חיפה) עם תעתיק עברי, תרגום וכללי הגייה.'},
    {ic:'📖',t:'הבנת הנקרא אינטראקטיבית',s:'קטעי קריאה מדורגים עם הקראה בקצב מותאם, תרגום מיידי בלחיצה על כל מילה ושאלות הבנה.'},
    {ic:'🔁',t:'חזרה חכמה במרווחים',s:'המערכת מחשבת מתי כל מילה עומדת להישכח ומחזירה אותה בדיוק בזמן.'},
    {ic:'🃏',t:'כרטיסיות ומשחקי זיכרון',s:'כרטיסיות תלת-ממד ומשחק התאמה שהופכים חזרת אוצר מילים למשהו שמחכים לו.'},
    {ic:'🌍',t:'אנגלית, ספרדית, צרפתית, רוסית וערבית',s:'בוחרים שפה כבר בהרשמה ומקבלים מסלול חינוכי, דקדוק ובוט שיחה מותאמים לשפה שנבחרה.'},
    {ic:'♿',t:'נגישות מלאה לפי ת״י 5568',s:'ניווט מקלדת, מצב בהיר/כהה, ניגודיות גבוהה, הגדלת טקסט, עצירת אנימציות והצהרת נגישות תקנית.'}
  ];
  const steps=[
    {n:'1',t:'בוחרים שפה ועושים מבדק קצר',s:'אנגלית, ספרדית, צרפתית, רוסית או ערבית מדוברת פלסטינית עירונית — עם מבדק התאמה קצר ולא מאיים.'},
    {n:'2',t:'מקבלים מסלול חינוכי אישי',s:'יחידות, אוצר מילים, הבנת הנקרא ותרגילים שנבנים סביב הרמה ותחומי העניין שלכם.'},
    {n:'3',t:'מתרגלים בשיחה ומתקדמים כל יום',s:'בוט שיחתי ייעודי, יעד יומי קצר, XP ודוח התקדמות — והכול נשמר בענן.'}
  ];
  return `<div class="landing">
  <header class="lp-nav" role="banner">
    <div class="lp-brand">
      <span class="brand-mark" aria-hidden="true"><img src="/favicon.svg" alt="" class="brand-logo-img"></span>
      <div class="lp-brand-txt"><b>Lamdaa</b><span>LANGUAGE COACH</span></div>
    </div>
    <nav class="lp-nav-actions" aria-label="פעולות ראשיות">
      <button type="button" class="topbar-action ghost" data-act="news-notif-open" aria-label="התראות חדשות" title="התראות חדשות" style="position:relative;flex:none;min-width:44px;min-height:44px" onclick="if(typeof openNewsNotifPanel==='function')openNewsNotifPanel();return false;">🔔 <span class="badge hide news-notif-badge">0</span></button>
      <button type="button" class="btn ghost sm" data-act="a11y-open" aria-label="פתח תפריט נגישות">♿ נגישות</button>
      <button type="button" class="btn ghost sm" data-act="student-login-open">כניסה</button>
      <button type="button" class="btn primary sm" data-act="student-signup-open">הרשמה חינם</button>
    </nav>
  </header>

  <section class="lp-hero" aria-labelledby="lp-hero-title">
    <div class="lp-hero-copy">
      <span class="lp-eyebrow">✨ מאמנת AI אישית ללימוד שפות</span>
      <h1 id="lp-hero-title">לומדים שפות <span class="lp-grad">בקצב שלך</span>,<br>עם מאמנת שמכירה אותך</h1>
      <p class="lp-lead">אנגלית, ספרדית, צרפתית, רוסית וערבית מדוברת פלסטינית עירונית — מבדק רמה קצר, מסלול אישי, הבנת הנקרא ושיחה חיה עם בוט AI, מכל מכשיר.</p>
      <div class="lp-cta">
        <button type="button" class="btn primary lp-lg" data-act="student-signup-open">✨ הרשמה ובחירת שפה</button>
        <button type="button" class="btn ghost lp-lg" data-act="student-login-open">יש לי כבר חשבון</button>
      </div>
      <ul class="lp-trust" aria-label="יתרונות מרכזיים">
        <li>✓ בלי התקנה — מהדפדפן</li>
        <li>✓ נגיש לפי תקן ת״י 5568 (AA)</li>
        <li>✓ ההתקדמות נשמרת בענן</li>
      </ul>
    </div>
    <div class="lp-visual" aria-hidden="true">
      <div class="lp-mock">
        <div class="lp-mock-head"><span class="lp-mock-ic">💬</span><b>מאמנת AI</b><span class="tag lime">שיחה חיה · 5 שפות</span></div>
        <div class="lp-bubble bot">أهلاً! شو بدّك تشرب اليوم؟ · Hi! Ready to practice?</div>
        <div class="lp-bubble me">بدّي قهوة وسط لو سمحت ☕</div>
        <div class="lp-bubble bot">على راسي! תעתיק: עַלַא רָאסִי — בשמחה!</div>
        <div class="lp-mock-foot"><span>🎯 דיוק 86%</span><span>🔥 רצף 6 ימים</span><span>⭐ 240 XP</span></div>
      </div>
      <div class="lp-float lp-float-a">📖 הבנת הנקרא + שמע</div>
      <div class="lp-float lp-float-b">🗣️ מדוברת פלסטינית עירונית</div>
    </div>
  </section>

  <section class="lp-facts" aria-label="נתונים מרכזיים">
    <div class="lp-fact"><b>5 שפות</b><span>אנגלית · ספרדית · צרפתית · רוסית · ערבית</span></div>
    <div class="lp-fact"><b>Pre-A1 – C2</b><span>מסלול חינוכי לכל רמה</span></div>
    <div class="lp-fact"><b>24/7</b><span>בוט שיחתי אישי ותרגול</span></div>
    <div class="lp-fact"><b>ת״י 5568 AA</b><span>נגישות מלאה לפי התקן הישראלי</span></div>
  </section>

  <section class="lp-section" aria-labelledby="lp-features-title">
    <div class="lp-sec-head">
      <h2 id="lp-features-title">מה מקבלים בפנים</h2>
      <p>כל מה שצריך כדי להתקדם בשפה — בצורה פדגוגית, נגישה ומותאמת אישית.</p>
    </div>
    <div class="lp-grid">
      ${features.map(f=>`<article class="lp-card">
        <span class="lp-card-ic" aria-hidden="true">${f.ic}</span>
        <h3>${f.t}</h3>
        <p>${f.s}</p>
      </article>`).join('')}
    </div>
  </section>

  <section class="lp-section" aria-labelledby="lp-steps-title">
    <div class="lp-sec-head">
      <h2 id="lp-steps-title">איך זה עובד</h2>
      <p>שלושה צעדים מהרשמה לשיעור הראשון.</p>
    </div>
    <div class="lp-steps">
      ${steps.map(s=>`<div class="lp-step">
        <span class="lp-step-n" aria-hidden="true">${s.n}</span>
        <div><h3>${s.t}</h3><p>${s.s}</p></div>
      </div>`).join('')}
    </div>
  </section>

  <section class="lp-band" aria-labelledby="lp-cta-title">
    <div>
      <h2 id="lp-cta-title">מוכנים להתחיל?</h2>
      <p>בחרו שפה בהרשמה — אנגלית, ספרדית, צרפתית, רוסית או ערבית מדוברת פלסטינית עירונית — וההתקדמות נשמרת מהרגע הראשון.</p>
    </div>
    <div class="lp-cta">
      <button type="button" class="btn primary lp-lg" data-act="student-signup-open">✨ הרשמה ובחירת שפה</button>
      <button type="button" class="btn ghost lp-lg" data-act="student-login-open">כניסה לחשבון</button>
    </div>
  </section>

  <footer class="lp-footer" role="contentinfo">
    <span>Lamdaa · למידת שפות עם מאמנת AI</span>
    <div class="row" style="gap:12px">
      <a href="#/accessibility" data-go="#/accessibility">♿ הצהרת נגישות (ת״י 5568 AA)</a>
      <button type="button" class="btn xs ghost" data-act="a11y-open">התאמות נגישות</button>
    </div>
    <span>מורים נכנסים דרך “כניסה” ← “כניסת מורה / אדמין”</span>
  </footer>
</div>`;
}

function pageHome(){
  const ds=wordStats();
  const goal=S.settings.goal||60;
  const dailyPct=Math.min(100,Math.round((S.daily.xp||0)/goal*100));
  const u=nextUnit();
  const allDone=allUnitsCompleted();
  const contTotal=u.exercises?.length||0;
  const contPos=clamp(S.unitPos[u.id]||0,0,Math.max(0,contTotal-1));
  const contLeft=Math.max(1,contTotal-unitDoneCount(u));
  const contMinutes=Math.max(1,Math.round(contLeft*0.4));
  const contNext=UNITS[UNITS.indexOf(u)+1]||null;
  const activeLangId=CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English';
  const activeLangMeta=LEARNING_LANGUAGE_OPTIONS.find(l=>l.id===activeLangId)||LEARNING_LANGUAGE_OPTIONS[0];
  const isSpanishUI=CURRENT_UI_LANGUAGE==='es';
  const stageBadge=ACTIVE_CURRICULUM?.title
    ? `${ACTIVE_CURRICULUM.level||S.settings.level}`
    : `שלב ${CURRENT_MODULE_STAGE} · ${S.settings.level||CURRENT_LEARNER_PROFILE.level||'A1'}`;

  const showParentPrompt = Boolean(
    window.apiSync?.user?.()
    && STUDENT_PARENT_PHONES_LOADED
    && !STUDENT_PARENT_PHONES.some(Boolean)
    && !sessionStorage.getItem('lamda_parent_prompt_dismissed')
  );

  return `<div class="page duo-home">
    ${showParentPrompt?`<div class="card flat duo-parent-prompt">
      <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="flex:1;min-width:180px">
          <b class="small">👨‍👩‍👧‍👦 רוצים שההורים יקבלו דוח התקדמות בוואטסאפ?</b>
          <div class="tiny muted">אפשר להוסיף עד 3 מספרי הורים (לא חובה).</div>
        </div>
        <div class="row" style="gap:6px">
          <button type="button" class="btn xs primary" data-act="open-parent-phones-modal">📲 הגדרה</button>
          <button type="button" class="btn xs ghost" data-act="dismiss-parent-prompt" aria-label="סגור הודעה">לא עכשיו ✕</button>
        </div>
      </div>
    </div>`:''}
    <div class="duo-continue">
      <div class="duo-continue-txt">
        <span class="duo-continue-kicker">${allDone?'המסלול הושלם':'המשך מאיפה שעצרת'}</span>
        <b class="duo-continue-title">${u.icon} יחידה ${u.n} · ${esc(u.he)}</b>
        <span class="duo-continue-meta">${allDone?'כל היחידות הושלמו — אפשר לגשת למבחן המסכם':'תרגיל '+(contPos+1)+' מתוך '+contTotal+' · כ־'+contMinutes+' דקות · '+unitPct(u)+'% הושלמו'}</span>
      </div>
      <div class="duo-continue-actions">
        ${allDone
          ? `<button type="button" class="btn primary" data-go="#/exam">🏁 למבחן המסכם</button>`
          : `<button type="button" class="btn primary" data-go="#/unit/${u.id}/practice">▶ המשך</button>`}
        ${!allDone && contNext && unitComplete(u)?`<button type="button" class="btn ghost" data-go="#/unit/${contNext.id}/explain">${contNext.icon} ליחידה ${contNext.n}</button>`:''}
      </div>
    </div>
    ${ds.due?`<button type="button" class="duo-due" data-go="#/review">🔁 <b>${ds.due}</b> ${ds.due===1?'מילה מחכה':'מילים מחכות'} לחזרה חכמה <span aria-hidden="true">→</span></button>`:''}
    ${isHadarStudent()?renderHadarExamHomeCard():''}
    ${renderHomeLanguagesStrip()}
    <div class="duo-top">
      <div>
        <div class="duo-hello">${isSpanishUI?'Hola':'היי'} <b>${esc(S.name||'תלמידה')}</b> 👋</div>
        <div class="duo-sub">${activeLangMeta.flag} ${esc(activeLangMeta.label)} · ${esc(stageBadge)} <span class="duo-current-badge">השלב שלך עכשיו</span></div>
      </div>
      <div class="duo-pills">
        <span class="duo-pill streak" title="ימי רצף">🔥 ${S.streak||1}</span>
        <span class="duo-pill" title="XP היום מתוך היעד">⚡ ${S.daily.xp||0}/${goal}</span>
      </div>
    </div>
    <div class="duo-goalbar" role="progressbar" aria-valuenow="${dailyPct}" aria-valuemin="0" aria-valuemax="100" aria-label="יעד יומי"><i style="width:${dailyPct}%"></i></div>

    <div class="duo-path">
      ${UNITS.map(unit=>{
        const pct=unitPct(unit), done=unitComplete(unit), active=unit.id===u.id&&!done;
        const locked=!done&&!active;
        const prevUnit=UNITS[UNITS.indexOf(unit)-1]||null;
        const lockNeedAttr=prevUnit?` data-need="${prevUnit.n}" data-need-title="${escA(String(prevUnit.he||'').replace(/\s*\([^)]*\)\s*$/,''))}"`:'';
        const rem=Math.max(0,(unit.exercises?.length||0)-unitDoneCount(unit));
        const infoId=`step-info-${unit.id}`;
        const practiceLabel=done?'חזור לתרגול':(pct>0?'המשך תרגול':'התחל תרגול');
        const practiceBtn=locked
          ? `<button type="button" class="btn xs duo-locked-link" data-act="step-locked"${lockNeedAttr}>🔒 פתיחת התרגול נעולה</button>`
          : `<button type="button" class="btn xs primary" data-go="#/unit/${unit.id}/practice">▶ ${practiceLabel}</button>`;
        const explainBtn=locked
          ? `<button type="button" class="btn xs duo-locked-link" data-act="step-locked"${lockNeedAttr}>🔒 ההסבר ייפתח אחרי היחידה הקודמת</button>`
          : `<button type="button" class="btn xs ghost" data-go="#/unit/${unit.id}/explain">${done?'חזור על ההסבר':'הסבר מלא'}</button>`;
        return `<div class="duo-step ${done?'done':''} ${active?'active':''} ${locked?'locked':''}">
          <button type="button" class="duo-node" data-act="toggle-step-info" aria-expanded="false" aria-controls="${infoId}" aria-label="מידע על יחידה ${unit.n} ${escA(unit.he)}">
            <span class="duo-node-ic">${done?'✓':locked?'🔒':unit.icon}</span>
            ${active?`<span class="duo-start">המשך</span>`:''}
            ${locked?`<span class="duo-lock">נעול</span>`:''}
          </button>
          <div class="duo-step-main">
            <button type="button" class="duo-step-head" data-act="toggle-step-info" aria-expanded="false" aria-controls="${infoId}">
              <span class="duo-step-title">${esc(unit.he)}<small>יחידה ${unit.n} · ${pct}%${done?' · הושלם ✓':locked?' · נעול · לחץ לפרטים':' · לחץ לפרטים'}</small></span>
              <span class="duo-chev" aria-hidden="true">▾</span>
            </button>
            <div class="duo-step-bar"><i style="width:${pct}%"></i></div>
            <div class="duo-step-info" id="${infoId}" hidden>
              ${unit.lead?`<p>${esc(unit.lead)}</p>`:''}
              ${(unit.canDo&&unit.canDo.length)?`<ul>${unit.canDo.map(c=>`<li>${c}</li>`).join('')}</ul>`:''}
              <div class="duo-info-meta">${unit.words?.length||0} מילים · ${unit.exercises?.length||0} תרגילים${done?' · הושלם':rem?` · נותרו ${rem}`:''}</div>
              <div class="duo-step-actions">${practiceBtn}${explainBtn}</div>
            </div>
          </div>
        </div>`;
      }).join('')}
      <div class="duo-finish ${allDone?'done':''}">🏁 ${allDone?'כל היחידות הושלמו!':'סוף המסלול'}</div>
    </div>

    ${S.adaptive?.lastBooster?.exercises?.length?`<div class="card flat" style="margin-top:14px;border-color:rgba(192,132,252,.4);background:rgba(192,132,252,.08)">
      <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="flex:1;min-width:200px">
          <b class="small">🧠 ${esc(S.adaptive.lastBooster.title||(isSpanishUI?'Entrenamiento AI personalizado listo':'אימון חיזוק AI אישי מוכן עבורך'))}</b>
          <div class="tiny muted" style="margin-top:3px">${esc(S.adaptive.lastBooster.insight||'')}</div>
        </div>
        <button type="button" class="btn xs primary" data-act="start-drill" data-kind="adaptive">▶ ${isSpanishUI?'Empezar':'התחל אימון'}</button>
      </div>
    </div>`:''}

    ${renderCoreFoundationsSection({compact:true})}

    ${allDone && typeof canAdvanceContinuation==='function' && canAdvanceContinuation()?`<button class="btn primary wide" style="margin-top:14px" data-act="advance-continuation-module">🚀 פתח מודול המשך</button>`:''}

    <div class="duo-footer">
      <button class="duo-q" data-go="#/review"><span>🔁</span><small>חזרה</small>${ds.due?`<b>${ds.due}</b>`:''}</button>
      <button class="duo-q" data-go="#/cards"><span>🃏</span><small>כרטיסיות</small></button>
      <button class="duo-q" data-go="#/chat"><span>💬</span><small>שיחה</small></button>
      <button class="duo-q" data-go="#/stats"><span>📊</span><small>התקדמות</small></button>
    </div>
  </div>`;
}
function geminiNestedFor(ctx){
  if(!window.LamdaGemini?.renderNestedWidget) return '';
  return window.LamdaGemini.renderNestedWidget({
    learningLanguage: CURRENT_LEARNER_PROFILE.learningLanguage || 'English',
    level: S.settings?.level || CURRENT_LEARNER_PROFILE.level || 'A1',
    uiLanguage: CURRENT_UI_LANGUAGE,
    ...ctx
  });
}

/* ================= path ================= */
function pageLearn(){
  const cur=nextUnit();
  const stageInfo=typeof window.getModuleStageInfo==='function'
    ? window.getModuleStageInfo(CURRENT_LEARNER_PROFILE, CURRENT_MODULE_STAGE)
    : {currentStage:CURRENT_MODULE_STAGE,stages:[{n:1,label:'מודול 1',desc:'מסלול יסוד'},{n:2,label:'המשך 1',desc:'קפיצת מדרגה'},{n:3,label:'המשך 2',desc:'שטף ואלופים'}]};
  const coursePct=courseOverallPercent();
  const courseTitle=ACTIVE_CURRICULUM?.title||ACTIVE_CONTINUATION_META?.title||'מסלול הלמידה שלך';

  return `<div class="page">
    <div class="page-head">
      <div>
        <h1 class="page-title">🗺️ ${esc(courseTitle)}</h1>
        <p class="page-sub">התקדמות במודול הנוכחי: <b>${coursePct}%</b> · סיימ/י את כל היחידות (${UNITS.length}) כדי לפתוח את מודול ההמשך.</p>
      </div>
      <span class="tag lime" style="margin-inline-start:auto">שלב ${CURRENT_MODULE_STAGE} · ${esc(S.settings.level||CURRENT_LEARNER_PROFILE.level||'A1')}</span>
    </div>

    <div class="module-ladder" aria-label="סולם המודולים">
      <div class="ladder-connector"></div>
      ${stageInfo.stages.map((st,i)=>{
        const isCurrent=st.n===CURRENT_MODULE_STAGE;
        const isDone=st.n<CURRENT_MODULE_STAGE;
        const isNextUnlocked=st.n===CURRENT_MODULE_STAGE+1 && (allUnitsCompleted()||(S.exam?.best||0)>=75);
        const isLast=i===stageInfo.stages.length-1;
        return `<div class="ladder-step ${isCurrent?'current':isDone?'done':isNextUnlocked?'ready':'locked'}">
          <div class="ladder-num">${isDone?'✓':isCurrent?'🎯':st.n}</div>
          <div>
            <b>${esc(st.label)}</b>
            <span>${isCurrent?'השלב שלך עכשיו':isDone?'הושלם במלואו':isNextUnlocked?'מוכן להמשך':'נעול · סיים את הקודם'} · ${esc(st.desc)}</span>
          </div>
          ${isCurrent?'<span class="tag lime">השלב שלך עכשיו</span>':isDone?'<span class="tag lime">✓ הושלם</span>':isNextUnlocked?`<button class="btn xs primary" data-act="advance-continuation-module" data-stage="${st.n}">פתח שלב ${st.n}</button>`:'<span class="tiny muted">🔒 נעול</span>'}
          ${!isLast?`<div class="ladder-line ${isDone||isCurrent?'active':''}"></div>`:''}
        </div>`;
      }).join('')}
    </div>

    <div class="bar" style="margin:12px 0 16px"><i style="width:${coursePct}%"></i></div>

    ${CURRENT_LEARNER_PROFILE.learningLanguage==='Hebrew'?`<div class="card alefbet-entry" style="margin-bottom:14px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div style="min-width:200px">
        <b>🔤 ${CURRENT_UI_LANGUAGE==='es'?'Aprende a leer en hebreo':'מודול לימוד קריאה'}</b>
        <p class="tiny muted" style="margin:4px 0 0">${CURRENT_UI_LANGUAGE==='es'?'Módulo aparte: letras, sílabas y primeras palabras, con transliteración y audio.':'מסלול נפרד: אותיות, הברות ומילים ראשונות, עם תעתיק והקראה.'}</p>
      </div>
      <button class="btn primary sm" data-go="#/alefbet">${CURRENT_UI_LANGUAGE==='es'?'Abrir módulo de lectura':'למודול הקריאה'} →</button>
    </div>`:''}

    ${CURRENT_LEARNER_PROFILE.learningLanguage==='Russian'?`<div class="card alefbet-entry" style="margin-bottom:14px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div style="min-width:200px">
        <b>🔤 האלפבית הרוסי — האותיות ומקבילותיהן בעברית</b>
        <p class="tiny muted" style="margin:4px 0 0">כל 33 האותיות הקיריליות: איך הן נשמעות, מהי האות המקבילה בעברית ומילה לדוגמה. וכל טקסט רוסי במסלול מקבל גם תעתיק עברי בלחיצה.</p>
      </div>
      <button class="btn primary sm" data-act="ru-alphabet">לפתוח את האותיות →</button>
    </div>`:''}

    <div class="grid two">
      ${UNITS.map(u=>{
        const pct=unitPct(u), done=unitComplete(u);
        const rem=Math.max(0,(u.exercises?.length||0)-unitDoneCount(u));
        const isNext=u.id===cur.id&&!done;
        return `<button class="unit-card ${done?'done':isNext?'next-up':''}" data-go="#/unit/${u.id}/${pct>0?'practice':'explain'}">
          <div class="unit-ic">${u.icon}</div>
          <div class="unit-body">
            <div class="row" style="justify-content:space-between">
              <div class="unit-kicker">יחידה ${u.n} · ${esc(u.cefr)}</div>
              ${isNext?'<span class="tag lime">הבא בתור</span>':done?'<span class="tag lime">✓ הושלם</span>':`<span class="tiny muted">נותרו ${rem}</span>`}
            </div>
            <div class="unit-title">${esc(u.he)}</div>
            <div class="unit-desc">${esc(u.lead)}</div>
            <div class="unit-foot"><div class="bar"><i style="width:${pct}%"></i></div><span class="unit-pct">${done?'100%':pct+'%'}</span></div>
          </div>
        </button>`;
      }).join('')}
    </div>

    ${renderCoreFoundationsSection()}

    ${continuationUnlockCardHTML(false)}

    <div class="card" style="margin-top:16px">
      <div class="row" style="justify-content:space-between;align-items:center">
        <div>
          <h2 style="font-size:1.05rem">🏁 מבחן מסכם למודול</h2>
          <p class="small muted">20 שאלות מכל היחידות · ציון 75+ פותח את מודול ההמשך.</p>
        </div>
        <div class="row">
          <span class="tag gold">${S.exam.best?S.exam.best+'/100':'טרם בוצע'}</span>
          <button class="btn primary sm" data-go="#/exam">📝 למבחן</button>
        </div>
      </div>
    </div>
    ${geminiNestedFor({moduleId:`learn-stage-${CURRENT_MODULE_STAGE}`, title:CURRENT_UI_LANGUAGE==='es'?`Ruta del módulo ${CURRENT_MODULE_STAGE}`:`מסלול שלב ${CURRENT_MODULE_STAGE}`, subtitle:CURRENT_UI_LANGUAGE==='es'?'Conversación libre con Gemini sobre todas las unidades del módulo actual':'שיחה חופשית עם ג׳מיני על כל היחידות במודול הנוכחי', words:ALL_WORD_LIST.slice(0,10).map(w=>w.en)})}
  </div>`;
}

/* ================= unit ================= */
function pageUnit(unitId, section){
  const u=UNITS.find(x=>x.id===unitId);
  if(!u){ go('#/learn'); return ''; }
  section=section||'explain';
  S.last.unit=u.id;
  save();
  const pct=unitPct(u), done=unitDoneCount(u);
  const tabs=[['explain','📖 הסבר'],['words','📚 מילים'],['reading','📖 קריאה'],['practice','✏️ תרגול'],['chat','💬 שיחה']];
  const sc=SCENARIOS.find(s=>s.unit===u.id);
  let inner='';
  const isFrLesson=isFrenchLearning();
  if(section==='explain'){
    inner=`<div class="card flat" style="margin-bottom:12px">
        <div class="row"><span class="tag lime">🎯 מה תדע לעשות</span></div>
        <ul style="margin:10px 0 0 0;padding-inline-start:18px;font-size:.88rem;line-height:1.9">${u.canDo.map(x=>`<li>${isFrLesson?frenchTapHTML(x):x}</li>`).join('')}</ul>
      </div>
      <div class="section-head" style="margin-top:16px"><h2>📌 הכללים – בקצרה ולעומק</h2><span class="tiny muted">פתוח תמיד בתרגיל</span></div>
      ${isRussianCourse()?`<div class="row" style="margin-bottom:10px"><button type="button" class="btn xs ghost" data-act="ru-alphabet">🔤 האלפבית הרוסי — האותיות ומקבילותיהן בעברית</button></div>`:''}
      ${u.rules.map((r,i)=>`<details class="rule" ${i===0?'open':''}>
        <summary><span class="n">${i+1}</span>${r.title}<span class="chev">▾</span></summary>
        <div class="rule-body">
          <p>${isFrLesson?frenchTapHTML(r.body):r.body}</p>
          <div class="formula">${isFrLesson?frenchTapHTML(r.formula):esc(r.formula)}</div>
          <ul class="ex-list">${r.examples.map(ex=>`<li data-no-translit>${isFrLesson?clickableEnglish(ex.en):`<span class="en">${esc(ex.en)}</span>`} ${speakBtn(ex.en)}<span class="he">${ex.he}</span>${targetTranslitHTML(ex.en)}</li>`).join('')}</ul>
          <div class="mistake"><b>⚠️ הטעות הנפוצה:</b> ${isFrLesson?frenchTapHTML(r.mistake):r.mistake}</div>
          <div class="hook"><b>💡 טריק לזכור:</b> ${isFrLesson?frenchTapHTML(r.hook):r.hook}</div>
        </div>
      </details>`).join('')}
      <div class="card" style="margin-top:14px"><div class="section-head"><h2>💡 עובדה שתדביק אותך</h2></div><div class="fact">${isFrLesson?frenchTapHTML(u.fact):u.fact}</div></div>
      <div class="row" style="margin-top:14px;gap:8px">
        <button class="btn primary" style="flex:1" data-go="#/unit/${u.id}/practice">▶ ${done?'המשך לתרגל':'לתרגול היחידה'}</button>
        <button class="btn ghost" style="flex:1" data-go="#/unit/${u.id}/reading">📖 הבנת הנקרא של היחידה</button>
      </div>`;
  }else if(section==='words'){
    inner=`<div class="card">
      <div class="section-head"><h2>📚 ${u.words.length} מילות מפתח</h2><span class="tag">${u.cefr}</span></div>
      <p class="tiny muted" style="margin-bottom:6px">לחץ 🔊 לשמוע. כל מילה שנפגוש בתרגול נכנסת אוטומטית למעגל החזרות.</p>
      ${u.words.map(w=>{
        const heWord=/[\u0590-\u05FF]/.test(String(w.en||''));
        const heTranslit=heWord&&showHebrewTranslit()?heTranslitLabel(w.en):'';
        const translit=(showWordPron()?String(w.pron||'').trim():'')||heTranslit;
        const heExTranslit=heWord&&showHebrewTranslit()?heTranslitLabel(w.ex):'';
        const head=heWord
          ? `${heWordChip(w.en)}${translit?`<span class="pron" dir="ltr"> · ${esc(translit)}</span>`:''}`
          : `<span class="en word-en">${esc(w.en)}</span>${translit?`<span class="pron" dir="ltr"> · ${esc(translit)}</span>`:''}`;
        const exBlock=heWord
          ? `<span dir="ltr">${esc(w.ex)}</span>${heExTranslit?` <span dir="ltr" class="muted" style="opacity:.75">(${esc(heExTranslit)})</span>`:''}<span class="he-note">${esc(w.exHe||'')}</span>`
          : `${isFrLesson?clickableEnglish(w.ex):`<span class="en">${esc(w.ex)}</span>`}<span class="he">${esc(w.exHe)}</span>`;
        return `<div class="word">
        <div class="word-main" data-no-translit>
          <div data-no-i18n>${head}<span class="word-he">${esc(w.he)}</span></div>
          ${targetTranslitHTML(w.en)}
          <div class="word-ex" data-no-i18n>${exBlock}</div>
          ${targetTranslitHTML(w.ex)}
          <div class="row" style="margin-top:5px">${masteryDots(w.en)}<span class="tiny muted">${(S.words[w.en.toLowerCase()]&&S.words[w.en.toLowerCase()].box>=4)?'יציבה בזיכרון':'במעגל החזרה'}</span></div>
        </div>
        ${speakBtn(w.ex,w.en)}
      </div>`;}).join('')}
    </div>
    <div class="row" style="margin-top:12px;gap:8px">
      <button class="btn primary" style="flex:1" data-go="#/cards?unit=${u.id}">🃏 כרטיסיות תלת-ממדיות</button>
      <button class="btn ghost" style="flex:1" data-go="#/unit/${u.id}/reading">📖 הבנת הנקרא</button>
    </div>`;
  }else if(section==='reading'){
    const entry=unitReadingEntry(u);
    inner=`<div id="reading-studio-host">${readingStudioShellHTML(entry, {inUnit:true, unitId:u.id})}</div>`;
  }else if(section==='practice'){
    inner=`<div id="practice-host">${practiceHTML(u)}</div>`;
  }else{
    inner=`<div class="card">
      <div class="section-head"><h2>💬 שיחה שקשורה ליחידה</h2><span class="tag purple">${sc?sc.level:'A2–B2'}</span></div>
      ${sc?`<p class="small muted">${sc.desc}</p>
        <div class="row" style="margin-top:12px"><span class="tag">${sc.icon} ${sc.who}</span><span class="tag">${sc.focus}</span></div>
        <button class="btn primary wide" style="margin-top:14px" data-go="#/chat/${sc.id}">▶ פתח שיחה עם ${sc.who}</button>`
      :`<p class="small muted">ביחידה הזו נתרגל שיחה חופשית – ספרי למאמנת מה למדת והשתמש במילים החדשות.</p>
        <button class="btn primary wide" style="margin-top:14px" data-go="#/chat/free">▶ שיחה חופשית</button>`}
      <div class="divider"></div>
      <h3 style="font-size:.92rem;margin-bottom:6px">🎯 איך להפיק הכי הרבה</h3>
      <ul style="font-size:.84rem;color:var(--mu);padding-inline-start:18px;line-height:1.9">
        <li>ענה במשפט שלם – גם אם יש טעויות. המאמנת מתקנת בעדינות.</li>
        <li>לחצי על 💡 רמז אם את תקועה, ועל 🌐 תרגום אם לא הבנת.</li>
        <li>בסוף השיחה תקבלי דוח ומילים חדשות לחזרה.</li>
      </ul>
      <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-go="#/chat">לכל התרחישים</button></div>
    </div>`;
  }
  return `<div class="page">
    <div class="page-head">
      <button class="back" data-go="#/learn" aria-label="חזרה למסלול">→</button>
      <div><div class="unit-kicker">יחידה ${u.n} · ${u.cefr}</div><h1 class="page-title">${u.he}</h1><div class="page-sub" style="margin:0">${u.title}</div></div>
      <span class="tag lime" style="margin-inline-start:auto">${pct}% הושלמו</span>
    </div>
    <div class="bar" style="margin-bottom:14px"><i style="width:${pct}%"></i></div>
    <div class="seg">
      ${tabs.map(([k,label])=>`<button data-go="#/unit/${u.id}/${k}" class="${section===k?'active':''}">${label}</button>`).join('')}
    </div>
    ${inner}
    ${section==='reading'?'':geminiNestedFor({
      moduleId:`unit-${u.id}`,
      title:CURRENT_UI_LANGUAGE==='es'?`Unidad ${u.n}: ${u.he}`:`יחידה ${u.n}: ${u.he}`,
      subtitle:CURRENT_UI_LANGUAGE==='es'?`Conversación libre con Gemini sobre «${u.he}» y el vocabulario de la unidad`:`שיחה חופשית עם ג׳מיני על "${u.he}" ומילות היחידה`,
      words:(u.words||[]).map(w=>w.en),
      rules:(u.rules||[]).map(r=>r.title)
    })}
  </div>`;
}

/* ================= read-aloud warmup (pronunciation coach) ================= */
let READ_ALOUD_STATE={unitId:'', listening:false, open:null, rec:null, results:{}};
function readAloudOpenFor(u){
  if(READ_ALOUD_STATE.open!==null) return READ_ALOUD_STATE.open;
  return !(u && unitDoneCount(u)>0);
}

function unitReadAloudText(u){
  if(!u) return '';
  const passage=String(u.reading?.passage||'').trim();
  if(passage){
    const sentences=passage.match(/[^.!?؟]+[.!?؟]+/g)||[passage];
    return sentences.slice(0,2).join(' ').trim();
  }
  const exs=(u.words||[]).map(w=>w.ex).filter(Boolean).slice(0,2);
  return exs.join(' ').trim();
}
function raNormalizeWord(w){
  return String(w||'').toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');
}
function raEditDist(a,b){
  const m=a.length, n=b.length;
  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
  for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){
      dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}
function pronunciationTipForWord(word){
  const w=raNormalizeWord(word);
  if(!w) return 'האזן לדוגמה וחזור לאט וברור.';
  if(/[\u0600-\u06FF]/.test(w)){
    if(w.includes('ق')) return 'במדוברת פלסטינית עירונית האות ق נהגית כמו א׳ (אל״ף קלה).';
    return 'הקשב להגייה בקול ונסה להדגיש את ההברה המרכזית.';
  }
  if(/^th|th/.test(w)) return 'שמים את קצה הלשון בעדינות בין השיניים כדי להגות th (ולא ס׳ או ד׳).';
  if(/sh/.test(w)) return 'הצירוף sh נהגה כמו ש׳ רכה (שׁ).';
  if(/ch/.test(w)) return 'הצירוף ch נהגה כמו צ׳ (צ׳יפס).';
  if(/ph/.test(w)) return 'הצירוף ph נהגה כמו פ׳ רפה (פ).';
  if(/oo/.test(w)) return 'הצירוף oo נהגה כתנועת אוּ עגולה וארוכה.';
  if(/ee|ea/.test(w)) return 'הצירוף ee/ea נהגה כתנועת אִי ארוכה (כמו ב-"גיל").';
  if(/ing$/.test(w)) return 'בסיומת ing מבטאים "אִינְג" רכה בלי להדגיש את ה-ג׳ בסוף.';
  if(/^r|r/.test(w)) return 'האות r באנגלית היא ר׳ רכה — הלשון מתעגלת מעט אחורה בלי לגעת בחיך.';
  if(/[aeiou][bcdfghjklmnpqrstvwxyz]e$/.test(w)) return 'ה-e בסוף המילה שקטה וגורמת לתנועה שלפניה להישמע ארוכה.';
  if(/w/.test(w)) return 'האות w נהגית עם שפתיים עגולות ("ווּ") ולא כמו ו׳ רגילה.';
  return 'חלק את המילה להברות, האזן לדוגמה 🔊 וחזור עליה לאט.';
}
function evaluateReadAloud(targetText, spokenText){
  const targetTokens=String(targetText||'').trim().split(/\s+/).filter(Boolean);
  const spokenNorm=String(spokenText||'').trim().split(/\s+/).map(raNormalizeWord).filter(Boolean);
  const used=new Set();
  const wordStates=targetTokens.map(raw=>{
    const clean=raNormalizeWord(raw);
    if(!clean) return {raw, clean, ok:true};
    let matchedIdx=-1;
    for(let i=0;i<spokenNorm.length;i++){
      if(used.has(i)) continue;
      const cand=spokenNorm[i];
      const maxErr=clean.length<=3?0:clean.length<=6?1:2;
      if(cand===clean || raEditDist(clean,cand)<=maxErr){
        matchedIdx=i;
        break;
      }
    }
    if(matchedIdx>=0){ used.add(matchedIdx); return {raw, clean, ok:true}; }
    return {raw, clean, ok:false};
  });
  const total=wordStates.filter(w=>w.clean).length||1;
  const okCount=wordStates.filter(w=>w.clean && w.ok).length;
  const score=Math.round((okCount/total)*100);
  const missed=wordStates.filter(w=>w.clean && !w.ok).slice(0,4).map(w=>({
    word:w.raw.replace(/[.,!?؟]+$/,''),
    tip:pronunciationTipForWord(w.clean)
  }));
  const summary=score>=85
    ? '🌟 הגייה נהדרת וברורה! אפשר להמשיך ישר לתרגילים.'
    : score>=60
      ? '👍 קריאה טובה מאוד! שים לב למילים המסומנות באדום ונסה להקריא שוב.'
      : '💪 התחלה טובה! האזן לדוגמה 🔊, תרגל את המילים שלמטה ונסה שוב.';
  return {score, spokenText, wordStates, missed, summary};
}
function readAloudWarmupHTML(u){
  const text=unitReadAloudText(u);
  if(!text) return '';
  const res=READ_ALOUD_STATE.results[u.id]||null;
  const isListening=READ_ALOUD_STATE.listening && READ_ALOUD_STATE.unitId===u.id;
  const isRtl=/[\u0600-\u06FF]/.test(text);
  const isOpen=readAloudOpenFor(u);
  const preview=String(text).split(/(?<=[.!?])\s+/)[0].slice(0,90);
  const passageHtml=res
    ? res.wordStates.map(w=>`<span class="ra-word ${w.ok?'ok':'miss'}">${esc(w.raw)}</span>`).join(' ')
    : clickableEnglish(text, u.words||[]);
  return `<section class="read-aloud-card" id="read-aloud-box" aria-label="תרגיל הקראה קצר למיקרופון">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div class="row" style="gap:6px">
        <span class="tag lime">🎤 חימום קריאה בקול</span>
        <b class="small">קרא בקול את הקטע הקצר לפני התרגילים</b>
      </div>
      <div class="row" style="gap:6px">
        ${res?`<span class="tag ${res.score>=80?'lime':res.score>=60?'gold':''}">ציון: ${res.score}%</span>`:''}
        <button type="button" class="btn xs ghost" data-act="ra-toggle">${isOpen?'▲ הסתר':'▼ פתח הקראה'}</button>
      </div>
    </div>
    ${!isOpen?`<div class="ra-collapsed" dir="ltr">${esc(preview)}${String(text).length>preview.length?'…':''}</div>`:''}
    ${isOpen?`
      <div class="ra-passage ${isRtl?'ra-rtl':''}" data-no-i18n>${passageHtml}</div>
      ${targetTranslitHTML(text)}
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button type="button" class="btn sm primary ra-mic-btn ${isListening?'recording':''}" data-act="ra-mic" data-unit="${escA(u.id)}">
          ${isListening?'⏹ עצור הקלטה (מאזין…)':'🎤 הקרא למיקרופון'}
        </button>
        <button type="button" class="btn sm ghost" data-say="${escA(text)}">🔊 האזן לדוגמה</button>
      </div>
      ${res?`<div class="ra-result" aria-live="polite">
        <div class="row" style="justify-content:space-between;align-items:center">
          <b>ציון הגייה: ${res.score}/100</b>
          <span class="tiny muted">שמעתי: "${esc(res.spokenText)}"</span>
        </div>
        <div class="small" style="margin-top:4px">${esc(res.summary)}</div>
        ${res.missed.length?`<div class="ra-tips">
          <div class="tiny muted" style="font-weight:700">💡 טיפים לשיפור ההגייה:</div>
          ${res.missed.map(m=>`<div class="ra-tip-row">
            <div><b class="en" style="color:var(--cyan)">${esc(m.word)}</b> — <span>${esc(m.tip)}</span></div>
            <button type="button" class="btn xs ghost" data-say="${escA(m.word)}">🔊 שמע איך הוגים</button>
          </div>`).join('')}
        </div>`:''}
      </div>`:`<div class="tiny muted" style="margin-top:6px">לחץ על 🎤 והקרא את הקטע בקול — תקבל ציון הגייה וטיפים מדויקים לשיפור.</div>`}
    `:''}
  </section>`;
}
function stopUnitReadAloud(){
  try{ if(READ_ALOUD_STATE.rec) READ_ALOUD_STATE.rec.stop(); }catch(_){}
  READ_ALOUD_STATE.rec=null;
  READ_ALOUD_STATE.listening=false;
}
function startUnitReadAloud(unitId){
  const u=UNITS.find(x=>x.id===unitId);
  if(!u) return;
  if(READ_ALOUD_STATE.listening){
    stopUnitReadAloud();
    refreshUnitReadAloudUI(u);
    return;
  }
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
    toast('הדפדפן הזה לא תומך בזיהוי דיבור. נסה Chrome או Safari מעודכן 🎤');
    return;
  }
  const target=unitReadAloudText(u);
  const rec=new SR();
  rec.lang=learningSpeechLocale();
  rec.interimResults=false;
  rec.maxAlternatives=1;
  READ_ALOUD_STATE.unitId=u.id;
  READ_ALOUD_STATE.listening=true;
  READ_ALOUD_STATE.rec=rec;
  refreshUnitReadAloudUI(u);
  rec.onresult=(ev)=>{
    const spoken=ev.results?.[0]?.[0]?.transcript||'';
    READ_ALOUD_STATE.listening=false;
    READ_ALOUD_STATE.rec=null;
    const evaluation=evaluateReadAloud(target, spoken);
    const prevBest=READ_ALOUD_STATE.results[u.id]?.score||0;
    READ_ALOUD_STATE.results[u.id]=evaluation;
    if(evaluation.score>=70 && prevBest<70){
      addXP(8, $('#read-aloud-box'));
      beep(true);
      save();
    }
    S.stats.speak=(S.stats.speak||0)+1;
    S.stats.speakScore=(S.stats.speakScore||0)+evaluation.score;
    refreshUnitReadAloudUI(u);
  };
  rec.onerror=(ev)=>{
    READ_ALOUD_STATE.listening=false;
    READ_ALOUD_STATE.rec=null;
    toast(speechErrorMessage(ev?.error));
    refreshUnitReadAloudUI(u);
  };
  rec.onend=()=>{
    if(READ_ALOUD_STATE.listening){
      READ_ALOUD_STATE.listening=false;
      READ_ALOUD_STATE.rec=null;
      refreshUnitReadAloudUI(u);
    }
  };
  try{ rec.start(); }catch(e){
    READ_ALOUD_STATE.listening=false;
    toast('לא הצלחתי להפעיל את המיקרופון. בדוק הרשאות.');
    refreshUnitReadAloudUI(u);
  }
}
function refreshUnitReadAloudUI(u){
  const box=$('#read-aloud-box');
  if(!box || !u) return;
  box.outerHTML=readAloudWarmupHTML(u);
  const nextBox=$('#read-aloud-box');
  if(nextBox) personalizeVisibleText(nextBox);
}

/* ================= exercise engine ================= */
let QS=null;
let PRACTICE_RULE_OPEN = false;
function currentUnitExercise(u){
  const pos=clamp(S.unitPos[u.id]||0,0,u.exercises.length-1);
  return {ex:u.exercises[pos],index:pos};
}
function practiceHTML(u){
  const {ex,index}=currentUnitExercise(u);
  const done=unitDoneCount(u);
  const allDone=done===u.exercises.length;
  const activeRule = (ex && ex.rule ? RULE_MAP[ex.rule] : null) || (u.rules && u.rules[0]) || null;
  return `${readAloudWarmupHTML(u)}
    <div class="card flat" style="margin-bottom:12px">
      <div class="row"><span class="tag">${u.icon} ${u.he}</span><span class="tag lime">הושלמו ${done} מתוך ${u.exercises.length}</span>
      <button class="btn xs ghost" style="margin-inline-start:auto" data-act="toggle-map">מפה</button></div>
      <div class="ex-map ${S.seen.mapOpen?'':'hide'}" id="ex-map">${u.exercises.map((e,i)=>{
        const p=S.prog[e.id];
        return `<button data-act="jump" data-idx="${i}" class="${p&&p.done?'done':''} ${i===index?'cur':''} ${p&&p.wrong&&!p.correct?'wrong':''}" title="תרגיל ${i+1}">${i+1}</button>`;
      }).join('')}</div>
    </div>
    ${allDone && !S.seen.retryPractice ? (()=>{
      const total=u.exercises.length||1;
      const firstTry=u.exercises.filter(e=>S.prog[e.id]&&S.prog[e.id].first).length;
      const acc=Math.round(firstTry/total*100);
      const nextUnitObj=UNITS[UNITS.indexOf(u)+1]||null;
      const weak=(u.words||[]).filter(w=>{const st=S.words[w.en];return !st||(st.box||0)<2;}).slice(0,6).map(w=>w.en);
      const level=acc>=80?'מעולה — היחידה הזאת יושבת לך טוב.':acc>=50?'יפה מאוד — עוד סבב קצר והכל מתקבע.':'בסדר גמור — הגענו לסוף, ועכשיו נחזק את מה שפחות חלק.';
      return `<div class="card center unit-done-card">
      <div style="font-size:2rem" aria-hidden="true">🏁</div>
      <h2 style="margin:6px 0">סיימת את יחידה ${u.n}!</h2>
      <p class="muted small">${esc(level)}</p>
      <div class="unit-done-stats">
        <div><b>${unitCorrectCount(u)}/${u.exercises.length}</b><span>תרגילים נכונים</span></div>
        <div><b>${acc}%</b><span>דיוק בניסיון ראשון</span></div>
        <div><b>${(u.words||[]).length}</b><span>מילים חדשות ביחידה</span></div>
      </div>
      ${weak.length?`<div class="unit-done-words"><b>עוד כדאי לחזק:</b><div class="en unit-done-wordlist" dir="ltr">${weak.map(w=>esc(w)).join(' · ')}</div></div>`:`<div class="unit-done-words"><b>כל המילים של היחידה כבר בכיס.</b></div>`}
      <p class="tiny muted" style="margin-top:8px">המילים נכנסו למעגל החזרה החכמה — שם הן הופכות ליציבות לאורך זמן.</p>
      <div class="row" style="justify-content:center;margin-top:12px">
        ${nextUnitObj?`<button class="btn primary" data-go="#/unit/${nextUnitObj.id}/explain">${nextUnitObj.icon} ליחידה ${nextUnitObj.n}</button>`:''}
        <button class="btn ${nextUnitObj?'ghost':'primary'}" data-go="#/review">🔁 חזרה חכמה</button>
        <button class="btn ghost" data-act="re-practice">תרגל שוב</button>
        <button class="btn ghost" data-go="#/unit/${u.id}/chat">💬 שיחה</button>
      </div>
    </div>`;})() : `
      <div class="card linguistic-rule-guide">
        <div class="row" style="justify-content:space-between;align-items:center">
          <div class="row" style="gap:6px">
            <span class="tag purple">📚 נושא לשוני</span>
            <b class="rule-guide-title">${esc(u.linguisticTopic || activeRule?.title || u.title)}</b>
          </div>
          <button class="btn xs ghost" data-act="toggle-practice-rule">
            ${PRACTICE_RULE_OPEN ? '▲ הסתר כלל' : '▼ הצג כלל ועזרה'}
          </button>
        </div>
        <div id="practice-rule-box" class="${PRACTICE_RULE_OPEN ? '' : 'hide'}" style="margin-top:10px">
          ${activeRule ? `
            <div class="rule-guide-body">${isFrenchLearning()?frenchTapHTML(activeRule.body||u.lead):(activeRule.body||u.lead)}</div>
            ${activeRule.formula ? `<div class="formula" style="margin:8px 0">${isFrenchLearning()?frenchTapHTML(activeRule.formula):esc(activeRule.formula)}</div>` : ''}
            ${activeRule.examples?.length ? `<div class="rule-guide-ex"><b>💡 דוגמה מנחה:</b> ${isFrenchLearning()?clickableEnglish(activeRule.examples[0].en):`<span class="en">${esc(activeRule.examples[0].en)}</span>`} ${speakBtn(activeRule.examples[0].en)} <span class="muted">— ${activeRule.examples[0].he}</span></div>` : ''}
            ${activeRule.mistake ? `<div class="mistake"><b>⚠️ שימי לב:</b> ${isFrenchLearning()?frenchTapHTML(activeRule.mistake):activeRule.mistake}</div>` : ''}
            ${activeRule.hook ? `<div class="hook"><b>✨ טריק לזכור:</b> ${isFrenchLearning()?frenchTapHTML(activeRule.hook):activeRule.hook}</div>` : ''}
          ` : `<div class="rule-guide-body">${isFrenchLearning()?frenchTapHTML(u.lead):u.lead}</div>`}
        </div>
      </div>
      <div id="ex-host"></div>
    `}
    <div class="row" style="margin-top:12px"><button class="btn sm ghost" data-go="#/unit/${u.id}/explain">📖 חזרה על הכללים</button><button class="btn sm ghost" data-go="#/unit/${u.id}/words">📚 המילים</button></div>`;
}
function mountUnitPractice(u){
  const host=$('#ex-host'); if(!host) return;
  const idx=clamp(S.unitPos[u.id]||0,0,u.exercises.length-1);
  mountExercise(host,u.exercises[idx],{scope:'unit',unitId:u.id,index:idx,total:u.exercises.length});
}
function replaceBlanksWithSlots(html){
  return String(html||'').replace(/_{3,}/g,'<span class="blank" data-blank-slot role="status" aria-live="polite" aria-label="מילה חסרה">______</span>');
}
function updateBlankSlots(text, state){
  const slots=$$('.ex-card [data-blank-slot]');
  if(!slots.length) return;
  const val=String(text||'').trim();
  slots.forEach(slot=>{
    slot.classList.remove('typing','filled','correct','wrong');
    if(!val){
      slot.textContent='______';
      slot.setAttribute('aria-label','מילה חסרה');
      return;
    }
    slot.textContent=val;
    if(state==='typing'){
      slot.classList.add('typing');
      slot.setAttribute('aria-label',`מילה שהוקלדה: ${val}`);
    }else if(state==='correct'){
      slot.classList.add('filled','correct');
      slot.setAttribute('aria-label',`תשובה נכונה שהושלמה: ${val}`);
    }else if(state==='wrong'){
      slot.classList.add('filled','wrong');
      slot.setAttribute('aria-label',`בחירה שגויה: ${val}`);
    }
  });
}
function buildGapWordBank(ex){
  if(!ex || ex.t!=='gap') return [];
  const accepted=([].concat(ex.ans||[])).filter(Boolean);
  // הצ'יפ הוא תמיד המילה עצמה (wear), גם כשבמשפט היא מופיעה בצורת נטייה (wears).
  const target=String(ex.base||accepted[0]||'').trim();
  if(!target) return [];
  if(Array.isArray(ex.opts) && ex.opts.length>=2){
    return shuffle([...new Set(ex.opts.map(x=>String(x).trim()).filter(Boolean))]);
  }
  const lower=target.toLowerCase();
  const commonDistractors={
    than:['then','that','with'],
    did:['do','does','was'],
    does:['do','did','is'],
    do:['does','did','are'],
    is:['are','am','was'],
    are:['is','am','were'],
    was:['were','is','did'],
    were:['was','are','did'],
    have:['has','had','having'],
    has:['have','had','is'],
    might:['must','will','can'],
    will:['would','can','did'],
    use:['uses','used','using'],
    que:['de','comme','qui'],
    de:['des','du','le'],
    as:['ai','a','est'],
    travailler:['travaille','travaillé','travaillons'],
    voudrais:['veux','voulais','voudrai'],
    // פעלים/מילים נוספים בתרגילי ההשלמה: האפשרויות הן תמיד מאותו סוג דקדוקי,
    // כדי שלא יוצגו מילים אחרות לגמרי במקום הצורה המבוקשת.
    cooked:['cooks','cooking','cook'],
    baked:['bake','baking','bakes'],
    caught:['catch','catched','catching'],
    competed:['compete','competes','competing'],
    find:['finds','found','finding'],
    light:['lights','lit','lighting'],
    by:['from','with','of'],
    be:['being','been','is'],
    can:['do','is','are'],
    to:['for','of','at'],
    "shouldn't":['should','must','is'],
    opinion:['mind','belief','idea'],
    therefore:['however','because','although'],
    could:['should','do','are'],
    ai:['as','a','est'],
    pourriez:['pouviez','avez','étiez'],
    avis:['idée','vue','pensée'],
    vaut:['vaux','valent','valoir']
  };
  const pool=[];
  if(commonDistractors[lower]){
    pool.push(...commonDistractors[lower]);
  }
  const sameUnit=UNITS.find(u=>u.id===ex.unit);
  const wordCandidates=[
    ...(sameUnit?.words||[]).map(w=>w.en),
    ...ALL_WORD_LIST.map(w=>w.en)
  ].filter(w=>w && w.toLowerCase()!==lower && !accepted.some(a=>String(a).toLowerCase()===String(w).toLowerCase()) && !/\s{2,}/.test(w));
  const picks=shuffle(wordCandidates);
  for(const w of picks){
    if(pool.length>=3) break;
    if(!pool.some(p=>p.toLowerCase()===w.toLowerCase())) pool.push(w);
  }
  return shuffle([target, ...pool.slice(0,3)]);
}
function pickGapChip(word, chipEl){
  if(!QS || QS.answered || QS.ex.t!=='gap') return;
  const val=String(word||'').trim();
  if(!val) return;
  const inp=$('#answer-input');
  if(inp) inp.value=val;
  QS.typed=val;
  const res=compareAnswer(val, currentAccepted());
  QS.near=res.near;
  if(res.ok){
    if(chipEl) chipEl.classList.add('correct');
    updateBlankSlots(currentAccepted()[0]||val, 'correct');
    finalize(true, val);
  }else{
    QS.attempts++;
    if(chipEl){
      chipEl.classList.add('wrong');
      chipEl.disabled=true;
    }
    updateBlankSlots(val, 'wrong');
    beep(false);
    setTimeout(()=>{
      if(QS && !QS.answered){
        if(inp && inp.value===val){ inp.value=''; QS.typed=''; }
        updateBlankSlots('', 'empty');
      }
    }, 650);
  }
}
function bindExerciseControls(){
  const inp=$('#answer-input');
  if(inp){
    inp.addEventListener('input',e=>{
      QS.typed=e.target.value;
      updateBlankSlots(QS.typed, QS.typed.trim()?'typing':'empty');
    });
    inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); e.stopPropagation(); checkTyped(); } });
    if(window.matchMedia && window.matchMedia('(pointer: fine)').matches){
      setTimeout(()=>{ if(document.activeElement!==inp && !inp.disabled) inp.focus(); },40);
    }
  }
}
function mountExercise(host,ex,ctx){
  QS={ex,ctx,attempts:0,hint:0,answered:false,tokens:null,zone:[],typed:'',choice:null,revealed:false,gapBank:null};
  if(ex.t==='scr'){
    const words=String(ex.sentence||'').trim().split(/\s+/).filter(Boolean);
    let sh=shuffle(words);
    if(words.length>2){ let tries=0; while(sh.join(' ')===words.join(' ')&&tries++<10) sh=shuffle(words); }
    QS.tokens=sh.map((w,i)=>({w,id:i,used:false}));
  }
  if(ex.t==='gap'){
    QS.gapBank=buildGapWordBank(ex);
  }
  host.innerHTML=exerciseCardHTML();
  personalizeVisibleText(host);
  arEnhanceTranslit(host);
  bindExerciseControls();
}
function isChoiceExercise(ex){
  return ex && (ex.t==='mcq' || ex.t==='listenmcq' || ex.t==='readmcq');
}
function exerciseCardHTML(){
  const {ex,ctx}=QS;
  const u=UNITS.find(x=>x.id===ex.unit)||{};
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const isFr=CURRENT_LEARNER_PROFILE.learningLanguage==='French';
  const badge = ctx.scope==='review'?'🔁 חזרה':ctx.scope==='exam'?'📝 מבחן':ctx.scope==='drill'?'🎯 תרגול':ctx.scope==='reading'?'📖 הבנת הנקרא':`${u.icon||'📘'} יחידה ${u.n||''}`;
  const skillTag = ex.skill==='grammar'?'דקדוק':ex.skill==='listening'?'שמיעה':ex.skill==='reading'?'הבנת הנקרא':ex.skill==='writing'?'כתיבה':'אוצר מילים';
  let body='';
  const disabled=QS.answered?'disabled':'';
  const quietMode=noAudioModeOn();
  const listenAsText=quietMode&&(ex.t==='listen'||ex.t==='listenmcq');
  const typePlaceholder=isEs?'Escribe aquí…':`הקלד ${learningLangInHe()}…`;
  const gapPlaceholder=isEs?'Escribe la palabra que falta…':'או הקלד את המילה החסרה…';
  const renderOpt=(o,i)=>{
    const isHeOpt=/[\u0590-\u05FF]/.test(String(o||''));
    const hasLatin=/[A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]{2,}/.test(String(o||''));
    const showSay=ex.t!=='listenmcq'&&!isHeOpt&&hasLatin&&!(isEs&&/[¿¡áéíóúñÁÉÍÓÚÑ]/.test(String(o||'')));
    const translit=isHeOpt&&showHebrewTranslit()?heTranslitLabel(o):'';
    const arTranslit=targetTranslitHTML(o);
    const btn=`<button class="opt ${QS.choice===o?(QS.choiceCorrect?'correct':'wrong'):''}" data-opt="${escA(o)}" ${disabled} data-no-i18n>
        <span class="k">${'ABCD'[i]||i+1}</span><span class="${isHeOpt?'he-opt':'en'}">${esc(o)}</span>${translit?`<span class="opt-translit" dir="ltr">${esc(translit)}</span>`:''}</button>`;
    if(!arTranslit && !showSay && !isHeOpt) return btn;
    const sayLabel=isEs?`Escuchar: ${o}`:`השמע: ${o}`;
    const row=`<div class="opt-row">${btn}${showSay||isHeOpt?`<button type="button" class="opt-say" data-say="${escA(o)}" aria-label="${escA(sayLabel)}" title="${escA(sayLabel)}">🔊</button>`:''}</div>`;
    return arTranslit?`<div class="opt-wrap">${row}${arTranslit}</div>`:row;
  };
  if(ex.t==='readmcq'){
    const reading=ex.reading||{};
    const passageBlock=ctx.hidePassage?'':`<section class="reading-passage" aria-label="קטע קריאה">
        <div class="reading-head">
          <div class="reading-title">📖 ${esc(reading.title||'קטע קריאה')}</div>
          ${reading.passage?`<button class="btn xs ghost" type="button" data-say="${escA(reading.passage)}">🔊 ${isEs?'Escuchar texto':'האזנה לקטע'}</button>`:''}
        </div>
        <div class="reading-text" data-no-i18n>${clickableEnglish(reading.passage||'',reading.vocabulary)}</div>
        ${targetTranslitHTML(reading.passage||'')}
        <div class="tiny muted" style="margin-top:8px">${isEs?'Toca cualquier palabra para escucharla y ver su traducción.':'לחץ על כל מילה כדי לשמוע אותה ולראות את התרגום.'}</div>
      </section>`;
    body=`${passageBlock}
      <div class="opts">${ex.opts.map(renderOpt).join('')}</div>`;
  }else if(listenAsText){
    const textModePrompt=ex.t==='listen'
      ? `📝 מצב טקסט — לא צריך לשמוע או להקליט: כתוב/כתבי את המילה ב${learningLangInHe()} שמשמעותה <b>${esc(ex.heWord||'')}</b>.`
      : `📝 מצב טקסט — לא צריך לשמוע או להקליט: קרא/קראי את המילה <b class="en" dir="ltr" data-no-i18n>${esc(ex.word||ex.audio||'')}</b> והקלד/י את המשמעות בעברית.`;
    body=`<div class="no-audio-note">${textModePrompt}</div>
      <input class="txt" id="answer-input" placeholder="${ex.t==='listen'?typePlaceholder:'הקלד משמעות בעברית…'}" value="${escA(QS.typed)}" ${disabled} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="שדה תשובה">`;
  }else if(ex.t==='mcq'||ex.t==='listenmcq'){
    body = `${ex.t==='listenmcq'?`<button class="listen-big" data-act="listen">🔊 ${isEs?'Escuchar de nuevo':'השמע שוב'}</button>`:''}
      <div class="opts">${ex.opts.map(renderOpt).join('')}</div>`;
  }else if(ex.t==='gap'){
    const sentence=String(ex.sentence||'___');
    const gapChips=(QS.gapBank&&QS.gapBank.length)?`<div class="gap-bank-wrap">
        <div class="gap-bank-label"><span>🧩 ${isEs?'Toca la palabra correcta para insertarla:':'לחץ על המילה הנכונה כדי לשתול אותה בשדה החסר:'}</span></div>
        <div class="gap-bank" role="group" aria-label="בנק מילים להשלמה">
          ${QS.gapBank.map(w=>{const t=/[\u0590-\u05FF]/.test(String(w))&&showHebrewTranslit()?heTranslitLabel(w):'';return `<button type="button" class="gap-chip" data-gap-chip="${escA(w)}" ${disabled} data-no-i18n>${esc(w)}${t?`<span class="gap-translit" dir="ltr">${esc(t)}</span>`:''}</button>`;}).join('')}
        </div>
      </div>`:'';
    body=`      <div class="ex-sentence" data-no-i18n data-no-translit>${sentence.split(/_{3,}/).map((part,i,arr)=>clickableQuestionHTML(esc(part),{audioOnly:true,forceAllLatin:true})+(i<arr.length-1?'<span class="blank" data-blank-slot role="status" aria-live="polite" aria-label="מילה חסרה">______</span>':'')).join('')}</div>
      ${/[\u0590-\u05FF]/.test(sentence)&&showHebrewTranslit()?`<div class="ex-translit" dir="ltr">${esc(heTranslitLabel(sentence.replace(/_{3,}/g,'___')))}</div>`:''}
      ${targetTranslitHTML(sentence.replace(/_{3,}/g,''))}
      ${gapChips}
      <input class="txt" id="answer-input" placeholder="${gapPlaceholder}" value="${escA(QS.typed)}" ${disabled} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="הקלד את המילה החסרה">`;
  }else if(ex.t==='type'||ex.t==='listen'){
    body=`${ex.t==='listen'?`<button class="listen-big" data-act="listen">🔊 ${isEs?'Escuchar':'השמע'}</button>`:''}
      <input class="txt" id="answer-input" placeholder="${typePlaceholder}" value="${escA(QS.typed)}" ${disabled} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="שדה תשובה">`;
  }else if(ex.t==='scr'){
    const placeholderText=isEs?'Pulsa las palabras en orden…':'בחר מילים לפי הסדר הנכון…';
    body=`<div class="scr-zone ${QS.zone.length?'has-tokens':''}" id="scr-zone" data-no-i18n>${QS.zone.length?QS.zone.map(id=>{const t=QS.tokens.find(x=>x.id===id);return `<button class="tok in-zone" data-act="unpick" data-id="${id}">${esc(t.w)}</button>`}).join(''):`<span class="scr-placeholder">${placeholderText}</span>`}</div>
      <div class="scr-zone scr-bank" data-no-i18n>${QS.tokens.filter(t=>!QS.zone.includes(t.id)).map(t=>`<button class="tok" data-act="pick" data-id="${t.id}">${esc(t.w)}</button>`).join('')}</div>`;
  }
  const isExam=ctx.scope==='exam';
  const choiceType=isChoiceExercise(ex);
  const actions = isExam
    ? (choiceType ? '' : `<button class="btn primary" data-act="check">✔ בדיקה</button>`)
    : (choiceType
      ? `<button class="btn sm ghost" data-act="hint">💡 רמז</button>${ex.rule?`<button class="btn sm ghost" data-act="rule" data-rule="${ex.rule}">📘 הכלל</button>`:''}`
      : `<button class="btn primary" data-act="check">✔ בדיקה</button>
         <button class="btn sm ghost" data-act="hint">💡 רמז</button>
         ${ex.t==='scr'?`<button class="btn sm ghost" data-act="clear">↩ ניקוי</button>`:''}
         ${ex.rule?`<button class="btn sm ghost" data-act="rule" data-rule="${ex.rule}">📘 הכלל</button>`:''}`);
  const ruleObj = ex.rule ? RULE_MAP[ex.rule] : null;
  const streakPill = (S.stats?.streak||0)>=2 && !isExam ? `<span class="tag gold">🔥 רצף ${S.stats.streak}</span>` : '';
  const questionHtml = listenAsText
    ? (ex.t==='listen' ? '✍️ מצב טקסט: כתוב/כתבי את המילה בשפת הלימוד לפי המשמעות.' : '✍️ מצב טקסט: מה המשמעות של המילה בעברית?')
    : replaceBlanksWithSlots(clickableQuestionHTML(ex.q,{audioOnly:true}));
  const hasAudioWords = !listenAsText && (questionHtml.includes('data-word-audio') || body.includes('data-audio-only'));
  const audioHint = hasAudioWords
    ? `<div class="ex-audio-tip">🔊 ${isEs?'Toca cualquier palabra para escucharla.':`לחץ על כל מילה ${learningLangInHe()} בשאלה כדי לשמוע אותה.`}</div>`
    : '';
  const kbdHint = choiceType
    ? `<div class="kbd-hint" aria-hidden="true"><span>מקלדת:</span> <kbd>1</kbd>–<kbd>${Math.min(4,(ex.opts||[]).length||4)}</kbd> לבחירה · <kbd>Enter</kbd> להבא${!isExam?' · <kbd>H</kbd> לרמז':''}</div>`
    : `<div class="kbd-hint" aria-hidden="true"><span>מקלדת:</span> <kbd>Enter</kbd> לבדיקה / להבא</div>`;
  return `<div class="ex-shell">
    <div class="ex-top">
      <span class="tag">${badge}</span><span class="tag lime">${skillTag}</span>${streakPill}${quietMode?'<span class="tag gold">🔇 מצב טקסט</span>':''}
      ${ctx.total?`<span class="tiny muted">${ctx.index+1} מתוך ${ctx.total}</span>`:''}
      <button type="button" class="btn xs ghost no-audio-toggle" data-act="toggle-no-audio" aria-pressed="${quietMode?'true':'false'}">${quietMode?'🔊 הפעלת שמע והקלטה':'🔇 לא יכול/ה לשמוע או להקליט עכשיו'}</button>
      ${ruleObj?`<button class="btn xs ghost" data-act="rule" data-rule="${ex.rule}">📘 ${esc(ruleObj.short||ruleObj.title)}</button>`:ctx.scope==='unit'?`<button class="btn xs ghost" data-act="unit-rules">📖 הסבר היחידה</button>`:''}
    </div>
    <div class="ex-progress"><i style="width:${ctx.total?Math.round(((ctx.index+(QS.answered?1:0))/ctx.total)*100):0}%"></i></div>
    <div class="ex-card">
      <div class="ex-num">${ctx.scope==='exam'?'שאלת מבחן':ctx.scope==='review'?'כרטיס חזרה':ctx.scope==='reading'?'שאלת הבנת הנקרא':'תרגיל'} ${ctx.index+1}${ctx.total?' מתוך '+ctx.total:''}</div>
      <div class="ex-q" data-no-i18n>${questionHtml}</div>
      ${audioHint}
      ${body}
      <div id="hint-slot"></div>
      <div class="ex-actions">${actions}</div>
      <div id="fb-slot" aria-live="polite"></div>
      ${kbdHint}
    </div>
  </div>`;
}
function renderQuestion(){
  const host=$('#ex-host');
  if(host){
    host.innerHTML=exerciseCardHTML();
    personalizeVisibleText(host);
  }else{
    const shell=$('.ex-shell');
    if(shell){ shell.outerHTML=exerciseCardHTML(); personalizeVisibleText($('.ex-shell')); }
  }
  bindExerciseControls();
}
function currentAccepted(){
  const ex=QS.ex;
  if(ex.ans!=null){
    const arr=[].concat(ex.ans).filter(Boolean);
    if(arr.length){
      // בצורת נטייה במשפט (wears) גם צורת הבסיס (wear) נחשבת תשובה נכונה.
      if(ex.base && !arr.some(a=>normEN(a)===normEN(ex.base))) arr.push(ex.base);
      return arr;
    }
  }
  if(ex.sentence) return [ex.sentence];
  return [];
}
function optionMatchesAnswer(optVal, ansVal){
  return /[\u0590-\u05FF]/.test(String(ansVal||''))
    ? normHE(optVal)===normHE(ansVal)
    : stripAccents(normEN(optVal))===stripAccents(normEN(ansVal));
}
function finalize(ok, given){
  if(QS.answered) return;
  QS.answered=true; QS.correct=ok; QS.given=given;
  // Hide the check/answer action row once the answer has been submitted.
  // It comes back only through retryQuestion(), which re-mounts the exercise.
  const actionsRow=$('.ex-actions');
  if(actionsRow) actionsRow.style.display='none';
  const ex=QS.ex, firstTry=QS.attempts===0;
  trackAnswer(ex,ok);
  markProg(ex,ok);
  let gain=0;
  if(ok){
    gain = QS.ctx.scope==='review' ? (firstTry?5:2) : (firstTry?10:5);
    if(QS.hint>0) gain=Math.min(gain,3);
    addXP(gain,$('.ex-card')); beep(true);
  }
  else beep(false);
  if(isChoiceExercise(ex)){
    $$('.opt').forEach(b=>{
      b.disabled=true;
      if(optionMatchesAnswer(b.dataset.opt, ex.ans)) b.classList.add('correct');
      else if(b.dataset.opt===given) b.classList.add('wrong');
      else b.classList.add('dim');
    });
  }
  if(ex.t==='gap'){
    $$('[data-gap-chip]').forEach(c=>{
      c.disabled=true;
      if(optionMatchesAnswer(c.dataset.gapChip, currentAccepted()[0])) c.classList.add('correct');
    });
  }
  const accepted=currentAccepted();
  if(ok){
    updateBlankSlots(accepted[0]||given, 'correct');
  }else if(given){
    updateBlankSlots(given, 'wrong');
  }
  const inp=$('#answer-input'); if(inp) inp.disabled=true;
  const bar=$('.ex-progress i');
  if(bar && QS.ctx.total){ bar.style.width=Math.round(((QS.ctx.index+1)/QS.ctx.total)*100)+'%'; }
  if(QS.ctx.scope==='review' && typeof reviewAnswered==='function') reviewAnswered(ok);
  if(QS.ctx.scope==='exam' && typeof examAnswered==='function') examAnswered(ok);
  if(QS.ctx.scope==='drill' && typeof drillAnswered==='function') drillAnswered(ok);
  if(QS.ctx.scope==='reading' && typeof readingQuestionAnswered==='function') readingQuestionAnswered(ok);
  showFeedback(ok,gain);
  save();
}
function markProg(ex,ok){
  if(QS.ctx.scope==='review'||QS.ctx.scope==='exam'||QS.ctx.scope==='drill') return;
  const p=S.prog[ex.id] || (S.prog[ex.id]={done:false,correct:0,wrong:0,seen:0,first:false,ts:0});
  p.done=true; p.seen=(p.seen||0)+1; p.ts=Date.now();
  if(ok){ p.correct=(p.correct||0)+1; if(p.seen===1) p.first=true; }
  else p.wrong=(p.wrong||0)+1;
  // Speaking corner cadence: every 4 regular exercises.
  S.speakingCorners = S.speakingCorners || { sinceLast:0, completed:0 };
  const cadence = Math.max(2, Math.min(8, Number(S.settings?.speakingCornerCadence) || 4));
  S.speakingCorners.sinceLast = (S.speakingCorners.sinceLast||0) + 1;
  if (S.speakingCorners.sinceLast >= cadence) {
    S.speakingCorners.sinceLast = 0;
    setTimeout(function(){ try { openSpeakingCorner(ex); } catch(e){ console.warn(e); } }, 700);
  }
}

function arabicCoachReply(userText){
  const t = String(userText || '').trim();
  // Deterministic Palestinian urban 'ammiya coach: warm acknowledgement + model phrase + one follow-up question.
  if (/سلام|هلا|مرحبا|أهلا|صباح|مساء|كيفك|شو أخبارك/.test(t)) {
    return 'أهلاً وسهلاً! نورت. كيفك اليوم؟ شو أخبارك؟';
  }
  if (/ما بدّيش|ما بدي|ما بدنا|ما أريد|لا أريد|ما أبي/.test(t)) {
    return 'ولا يهمّك، مفهوم. ما بدّيش هلّأ، شكرًا. شو بدّك بدل هيك؟';
  }
  if (/بدّي|بدي|بدنا|أريد|أبي/.test(t)) {
    if (/قهوة|اهوة|قهو/.test(t)) return 'تمام، طلب حلو. بدّي قهوة وسط، لو سمحت. بتحبّها سادة ولا وسط؟';
    return 'تمام، فهمت عليك. بدّي إشي خفيف هلّأ، لو سمحت. إنت شو بدّك؟';
  }
  if (/وين/.test(t)) {
    return 'سؤال منيح. وين بدّك تروح؟ امشي دغري وبعدين لف يمين. إنت وين ساكن؟';
  }
  if (/ليش|ليه/.test(t)) {
    return 'سؤال حلو. ليش؟ عشان هيك أحسن. إنت ليش بتسأل؟';
  }
  if (/هلّأ|هسا|الحين|الآن/.test(t)) {
    return 'تمام، هلّأ واضح. هلّأ بقدر أساعدك شوي شوي. شو بدّك تعمل هلّأ؟';
  }
  if (/شكر|يسلمو|يعطيك|تسلم/.test(t)) {
    return 'عفوًا، ولا يهمّك. يسلمو إيديك! بدّك تتعلّم جملة كمان؟';
  }
  if (/قدّيش|اديش|كم/.test(t)) {
    return 'تمام. قدّيش بدّك؟ الحساب بسيط. شو بدّك تشتري؟';
  }
  // Default: sensible 'ammiya follow-up
  return 'تمام، فهمت عليك. خلّينا نحكي بالعامية شوي شوي. شو بتحب نحكي عنه اليوم؟';
}
function isValidArabicReply(reply, userText){
  const r = String(reply || '').trim();
  if (!/[\u0600-\u06FF]/.test(r)) return false;
  if (/[A-Za-z]{4,}/.test(r)) return false;
  if (/We need to|The user|I should|developer|Let'?s|Sure|Okay|As an AI/i.test(r)) return false;
  const words = r.match(/[\u0600-\u06FF\u0640]+/g) || [];
  if (words.length < 3) return false;
  const norm = (s) => String(s||'').replace(/["'،؟!.,:()\-\s]/g,'').trim();
  const u = norm(userText);
  const nr = norm(r);
  if (u && nr === u) return false; // echo
  // reject if reply is basically just the user text repeated
  if (u && nr.startsWith(u) && nr.length <= u.length + 6) return false;
  if (u && u.length > 3 && nr.includes(u) && nr.length <= u.length + 10) return false;
  return true;
}
function openSpeakingCorner(ex){
  const mat = (function(){
    const accepted = (typeof currentAccepted === 'function') ? currentAccepted() : [];
    const answer = Array.isArray(accepted) ? accepted.join(' / ') : String(accepted || '');
    return { lang: CURRENT_LEARNER_PROFILE?.learningLanguage || 'English', q: ex?.q || '', answer: answer, rule: ex?.rule || '' };
  })();
  const isArabic = /arab/i.test(mat.lang);
  const systemPrompt = isArabic
    ? 'رد بالعامية الفلسطينية فقط. ممنوع الفصحى وممنوع الإنجليزي. جملة أو جملتين. اسأل سؤال بسيط بالعامية.'
    : 'You are a friendly speaking coach for ' + mat.lang + '. Keep it short (1-2 turns). Give brief encouraging feedback and a natural model answer.';
  const goal = mat.q ? ('Practice using: "' + mat.q + '" (answer: "' + mat.answer + '").') : 'Practice speaking about what you just learned.';
  const messages = [ { role: 'system', content: systemPrompt }, { role: 'user', content: 'I just finished an exercise. ' + goal + ' Ask me to say one sentence, then give feedback.' } ];
  const modalHtml = '<div class="page" style="max-width:520px;margin:auto"><h2>Speaking corner</h2><p class="small muted">Short speaking practice on what you just learned.</p><div id="sc-chat" style="max-height:240px;overflow:auto;border:1px solid #ddd;padding:8px;border-radius:8px;margin:8px 0"></div><textarea id="sc-input" rows="2" style="width:100%" placeholder="Type or speak..."></textarea><div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button class="btn primary sm" id="sc-send">Send</button><button class="btn ghost sm" id="sc-extend">Extend</button><button class="btn ghost sm" id="sc-skip">Skip</button><button class="btn ghost sm" id="sc-mic">Mic</button></div><p class="tiny muted" id="sc-status"></p></div>';
  openModal(modalHtml);
  const chatEl = document.getElementById('sc-chat');
  const inputEl = document.getElementById('sc-input');
  const statusEl = document.getElementById('sc-status');
  let turns = 0;
  function append(role, text){
    const div = document.createElement('div');
    div.style.margin = '4px 0';
    div.innerHTML = '<b>' + (role === 'user' ? 'You' : 'Coach') + ':</b> ' + esc(text);
    chatEl.appendChild(div);
    chatEl.scrollTop = chatEl.scrollHeight;
  }
  async function sendOne(){
    const text = (inputEl.value || '').trim();
    if (!text) return;
    inputEl.value = '';
    append('user', text);
    messages.push({ role: 'user', content: text });
    statusEl.textContent = 'Thinking...';
    try {
      const data = await window.apiSync.aiChat(messages, { temperature: 0.7, max_tokens: 220 });
      const raw = data?.choices?.[0]?.message?.content || data?.reply || data?.message || data?.content || '';
      let reply = String(raw).trim();
      if (isArabic) {
        const matches = reply.match(/[\u0600-\u06FF][^]*?(?=\n\n|$)/g);
        if (matches && matches.length) {
          const last = matches[matches.length - 1].trim();
          if (last && /[\u0600-\u06FF]/.test(last)) reply = last;
        }
      }
      // Quality validation + retry + deterministic fallback (Arabic only)
      if (isArabic && !isValidArabicReply(reply, text)) {
        try {
          const retryData = await window.apiSync.aiChat(messages.concat([{role:'user',content:'رد بالعامية الفلسطينية فقط. جملة أو جملتين. اسأل سؤال بسيط. ممنوع إنجليزي.'}]), { temperature: 0.4, max_tokens: 80 });
          const r2 = retryData?.choices?.[0]?.message?.content || '';
          const cleaned2 = (r2.match(/[\u0600-\u06FF][^]*?(?=\n\n|$)/g)||[]).pop()?.trim() || r2.trim();
          if (isValidArabicReply(cleaned2, text)) reply = cleaned2;
        } catch(e){}
      }
      if (isArabic && !isValidArabicReply(reply, text)) {
        reply = arabicCoachReply(text);
      }
      if (!reply) reply = 'Nice try! Keep going.';
      append('assistant', reply);
      messages.push({ role: 'assistant', content: reply });
      turns++;
      if (turns === 1) {
        S.speakingCorners = S.speakingCorners || { sinceLast:0, completed:0 };
        S.speakingCorners.completed = (S.speakingCorners.completed||0) + 1;
        try { save(); } catch(e){}
      }
      statusEl.textContent = turns >= 2 ? 'You can extend or finish.' : '';
    } catch (e) {
      statusEl.textContent = 'AI unavailable. You can continue with regular exercises.';
      append('assistant', isArabic ? 'الذكاء مشغول هلّأ. جرّب كمان شوي أو كمّل التمارين.' : 'AI is busy right now. Try again later or skip.');
    }
  }
  document.getElementById('sc-send').onclick = sendOne;
  document.getElementById('sc-skip').onclick = function(){ closeModal(); };
  document.getElementById('sc-extend').onclick = function(){
    inputEl.value = 'Please continue with one more short exchange.';
    sendOne();
  };
  const micBtn = document.getElementById('sc-mic');
  if (micBtn) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { micBtn.disabled = true; }
    else {
      micBtn.onclick = function(){
        const r = new SR();
        r.lang = isArabic ? 'ar-PS' : (mat.lang === 'Spanish' ? 'es-ES' : (mat.lang === 'French' ? 'fr-FR' : 'en-US'));
        r.onresult = function(e){ inputEl.value = e.results[0][0].transcript; };
        r.start();
        statusEl.textContent = 'Listening...';
      };
    }
  }
  // initial coach prompt
  (async function(){
    try {
      messages.push({ role: 'user', content: 'Start with a short prompt.' });
      const data = await window.apiSync.aiChat(messages, { temperature: 0.7, max_tokens: 220 });
      const raw = data?.choices?.[0]?.message?.content || data?.reply || data?.message || data?.content || '';
      let reply = String(raw).trim();
      if (isArabic) {
        const matches = reply.match(/[\u0600-\u06FF][^]*?(?=\n\n|$)/g);
        if (matches && matches.length) {
          const last = matches[matches.length - 1].trim();
          if (last && /[\u0600-\u06FF]/.test(last)) reply = last;
        }
      }
      if (isArabic && !isValidArabicReply(reply, '')) {
        reply = 'يلا، قول جملة بالعامية: بدّي قهوة وسط، لو سمحت. شو بتحب تشرب أنت؟';
      }
      if (!reply) reply = 'Say one sentence using what you just learned.';
      append('assistant', reply);
      messages.push({ role: 'assistant', content: reply });
    } catch (e) {
      append('assistant', 'AI is busy. You can skip and continue exercises.');
    }
  })();
}
function showFeedback(ok,gain){
  const ex=QS.ex, slot=$('#fb-slot'); if(!slot) return;
  const accepted=currentAccepted();
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const fullGapSentence=ex.t==='gap'&&ex.sentence&&accepted[0]?ex.sentence.replace(/_{3,}/,accepted[0]):'';
  const fullQBlankSentence=(!fullGapSentence && /_{3,}/.test(String(ex.q||'')) && accepted[0])
    ? String(ex.q).replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ_]*:\s*/,'').replace(/\s*\([^)]*[\u0590-\u05FF][^)]*\)\s*/g,' ').replace(/_{3,}/,accepted[0]).trim()
    : '';
  const fullCompleted = fullGapSentence || (/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(fullQBlankSentence) && !/[\u0590-\u05FF]/.test(fullQBlankSentence) ? fullQBlankSentence : '');
  const speakTarget=fullCompleted || accepted.find(a=>/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(String(a))) || (ex.audio||ex.word||'');
  const speakAnswerBtn=speakTarget?`<button class="btn xs ghost" type="button" data-say="${escA(speakTarget)}">🔊 ${isEs?'Escuchar':'השמע תשובה'}</button>`:'';
  const answerLine=fullCompleted
    ? `<span class="en">${clickableEnglish(fullCompleted)}</span>`
    : accepted.map(a=>/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(String(a))?`<span class="en">${clickableEnglish(a)}</span>`:`<span>${esc(a)}</span>`).join(' / ');
  const clickableAnswers=ok
    ? (fullCompleted ? clickableEnglish(fullCompleted) : accepted.filter(answer=>/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(String(answer))).map(answer=>clickableEnglish(answer)).join(' / '))
    : '';
  const ruleObj=ex.rule?RULE_MAP[ex.rule]:null;
  const ruleBtn=(ruleObj&&QS.ctx.scope!=='exam')?`<button class="btn xs ghost" data-act="rule" data-rule="${ex.rule}">📘 פתח את הכלל</button>`:'';
  const nextLabel=QS.ctx.scope==='exam'?'לשאלה הבאה ←':QS.ctx.scope==='reading'&&QS.ctx.index+1>=QS.ctx.total?'סיום הקטע ✓':'הבא ←';
  const isFr=CURRENT_LEARNER_PROFILE.learningLanguage==='French';
  const tapAnswerTip=isEs?'Toca una palabra para escucharla y ver su significado.':`לחץ על מילה ${learningLangInHe()} כדי לשמוע אותה ולראות את התרגום.`;
  const whyHtml=ex.why?clickableQuestionHTML(ex.why,{audioOnly:false}):'';
  const hasLatinAnswer=Boolean(fullCompleted || accepted.some(a=>/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(String(a))));
  if(ok){
    slot.innerHTML=`<div class="fb ok">
      <div class="fb-head">
        <h4>✅ ${praise()} ${gain?`<span class="fb-xp">+${gain} XP</span>`:''}</h4>
        ${speakAnswerBtn}
      </div>
      ${clickableAnswers?`<div class="answer-line ${hasLatinAnswer?'ltr-line':''}">${clickableAnswers}</div><div class="tiny muted">${tapAnswerTip}</div>`:''}
      ${QS.near?`<div class="small" style="color:var(--gold);margin-top:4px">${isEs?'¡Casi perfecto! Fíjate en la ortografía:':'כמעט מושלם – שים לב לאיות המדויק:'} <span class="en"><b>${esc(accepted[0])}</b></span></div>`:''}
      ${whyHtml?`<div class="why">${whyHtml}</div>`:''}
      <div class="divider" style="margin:10px 0"></div>
      <div class="row">${ruleBtn}<button class="btn sm primary" data-act="next">${nextLabel}</button></div>
    </div>`;
  }else{
    slot.innerHTML=`<div class="fb no">
      <div class="fb-head">
        <h4>💪 ${nope()}</h4>
        ${speakAnswerBtn}
      </div>
      <div class="small muted">${isEs?'Respuesta correcta:':'התשובה הנכונה:'}</div>
      <div class="answer-line ${hasLatinAnswer?'ltr-line':''}">${answerLine}</div>
      ${whyHtml?`<div class="why">${whyHtml}</div>`:''}
      ${ruleObj?.hook?`<div class="fb-tip">💡 <b>${isEs?'Truco para recordar:':'טיפ לזכור:'}</b> ${ruleObj.hook}</div>`:''}
      <div class="row" style="margin-top:10px">${ruleBtn}<button class="btn sm ghost" data-act="retry">🔄 נסה שוב</button><button class="btn sm primary" data-act="next">${nextLabel}</button></div>
    </div>`;
  }
  personalizeVisibleText(slot);
  slot.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function checkCurrent(){
  if(!QS||QS.answered) return;
  if(QS.ex.t==='scr'){
    const val=(QS.zone||[]).map(id=>{const t=QS.tokens.find(x=>x.id===id);return t?t.w:''}).join(' ');
    if(!val.trim()){ toast('בחר מילים כדי לבנות משפט 🙂'); return; }
    const res=compareAnswer(val,currentAccepted());
    QS.near=res.near;
    if(res.ok) finalize(true,val);
    else { QS.attempts++; QS.typed=val; finalize(false,val); }
    return;
  }
  checkTyped();
}
function checkTyped(){
  if(!QS||QS.answered) return;
  if(QS.ex.t==='scr'){ checkCurrent(); return; }
  const input=$('#answer-input'); const val=input?input.value:'';
  QS.typed=val;
  if(!val.trim()){ toast('כתוב תשובה קודם 🙂'); return; }
  const res=compareAnswer(val,currentAccepted());
  QS.near=res.near;
  if(res.ok) finalize(true,val);
  else { QS.attempts++; finalize(false,val); }
}
function chooseOption(val){
  if(!QS||QS.answered) return;
  const ex=QS.ex;
  const ok = optionMatchesAnswer(val, ex.ans);
  QS.choice=val; QS.choiceCorrect=ok;
  if(!ok) QS.attempts++;
  finalize(ok,val);
}
function showHint(){
  if(!QS||QS.answered) return;
  QS.hint++;
  const slot=$('#hint-slot'); if(!slot) return;
  const ex=QS.ex;
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const ruleBtn=ex.rule&&RULE_MAP[ex.rule]?`<button class="btn xs ghost" style="margin-top:6px" data-act="rule" data-rule="${ex.rule}">📘 ${isEs?'Ver la regla':'פתח את הכלל'}</button>`:'';
  const listenBtn=(ex.t==='listen'||ex.t==='listenmcq')?`<button class="btn xs ghost" style="margin-top:6px" data-act="listen">🔊 ${isEs?'Escuchar de nuevo':'השמע שוב'}</button>`:'';
  const customHint=ex.hint?`<div><b>💡 ${isEs?'Pista:':'רמז:'}</b> ${ex.hint}</div>`:'';
  if(isChoiceExercise(ex)){
    if(QS.hint===1){
      const wrong=[...$$('.opt:not(:disabled)')].filter(b=>!optionMatchesAnswer(b.dataset.opt,ex.ans));
      if(wrong.length>0 && $$('.opt:not(:disabled)').length>2){
        wrong[0].classList.add('dim'); wrong[0].disabled=true;
      }
      const elimNote=isEs?'Descartamos una opción incorrecta.':'פסלנו אפשרות אחת לא נכונה.';
      slot.innerHTML=`<div class="hintbox">${customHint||`<div>💡 ${elimNote}</div>`}${customHint?`<div class="tiny muted" style="margin-top:4px">${elimNote}</div>`:''}<div class="row" style="margin-top:4px">${listenBtn}${ruleBtn}</div></div>`;
    }else{
      const wrong=[...$$('.opt:not(:disabled)')].filter(b=>!optionMatchesAnswer(b.dataset.opt,ex.ans));
      if(wrong.length>0 && $$('.opt:not(:disabled)').length>2){
        wrong[0].classList.add('dim'); wrong[0].disabled=true;
      }
      slot.innerHTML=`<div class="hintbox">💡 ${thinHint(ex.ans,2)}<div class="row" style="margin-top:6px">${listenBtn}${ruleBtn}</div></div>`;
    }
  }else if(ex.t==='scr'){
    const words=String(ex.sentence||'').trim().split(/\s+/);
    const preview=QS.hint===1?words[0]:words.slice(0,Math.min(2,words.length)).join(' ');
    const leadText=isEs
      ? `La frase empieza por <b class="en">${esc(preview)}</b> (${words.length} palabras en total).`
      : `המשפט מתחיל ב-<b class="en">${esc(preview)}</b> (בסך הכול ${words.length} מילים).`;
    slot.innerHTML=`<div class="hintbox">${customHint}<div style="${customHint?'margin-top:4px':''}">💡 ${leadText}</div>${ruleBtn}</div>`;
  }else{
    const target=currentAccepted()[0]||'';
    const reveal=thinHint(target,QS.hint);
    slot.innerHTML=`<div class="hintbox">${QS.hint===1&&customHint?`${customHint}<div class="tiny muted" style="margin-top:4px">${reveal}</div>`:`<div>💡 ${reveal}</div>`}<div class="row" style="margin-top:4px">${listenBtn}${ruleBtn}</div></div>`;
  }
  personalizeVisibleText(slot);
}
function retryQuestion(){
  if(!QS) return;
  const ex=QS.ex, ctx=QS.ctx, attempts=QS.attempts, hint=QS.hint;
  mountExercise($('#ex-host'),ex,ctx);
  QS.attempts=attempts; QS.hint=hint;
}
function focusExerciseArea(){
  const host=$('#ex-host');
  if(host){
    host.scrollIntoView({behavior:'smooth',block:'start'});
  }
}
function refreshUnitPracticeInPlace(u){
  const ph=$('#practice-host');
  if(!ph){ render(); return; }
  ph.innerHTML=practiceHTML(u);
  personalizeVisibleText(ph);
  mountUnitPractice(u);
  requestAnimationFrame(focusExerciseArea);
}
function nextInUnit(){
  const u=UNITS.find(x=>x.id===QS.ctx.unitId);
  if(!u) return;
  let idx=QS.ctx.index+1;
  if(idx>=u.exercises.length){
    S.unitPos[u.id]=u.exercises.length-1; save();
    refreshUnitPracticeInPlace(u);
    toast('🏁 סיימת את היחידה! עכשיו לחזרה החכמה');
    return;
  }
  S.unitPos[u.id]=idx; save();
  refreshUnitPracticeInPlace(u);
}
function jumpExercise(i){
  const u=UNITS.find(x=>x.id===QS.ctx.unitId);
  if(!u) return;
  S.unitPos[u.id]=clamp(Number(i),0,u.exercises.length-1); save();
  refreshUnitPracticeInPlace(u);
}
function openRule(ruleId){
  const r=RULE_MAP[ruleId];
  if(!r){ toast('הכלל יופיע בהסבר היחידה'); return; }
  const u=UNITS.find(x=>x.id===r.unitId);
  openModal(`<button class="x" data-close>✕</button>
    <span class="tag lime">📘 ${u?u.he:''}</span>
    <h3 style="margin-top:8px">${r.title}</h3>
    <p class="small muted">${r.short||''}</p>
    <div class="rule-body" style="padding:0;margin-top:10px">
      <p>${isFrenchLearning()?frenchTapHTML(r.body):r.body}</p>
      <div class="formula">${isFrenchLearning()?frenchTapHTML(r.formula):esc(r.formula)}</div>
      <ul class="ex-list">${r.examples.map(ex=>`<li>${isFrenchLearning()?clickableEnglish(ex.en):`<span class="en">${esc(ex.en)}</span>`} ${speakBtn(ex.en)}<span class="he">${ex.he}</span></li>`).join('')}</ul>
      <div class="mistake"><b>⚠️ שימי לב:</b> ${isFrenchLearning()?frenchTapHTML(r.mistake):r.mistake}</div>
      <div class="hook"><b>💡 טריק:</b> ${isFrenchLearning()?frenchTapHTML(r.hook):r.hook}</div>
    </div>
    <button class="btn primary wide" style="margin-top:12px" data-close>הבנתי, חזרה לתרגיל</button>`);
}

/* ================= reading comprehension hub & studio ================= */
const EXTRA_READINGS=[
  {
    id:'lib-science-museum',
    level:'A1',
    icon:'🔬',
    topic:'מדע וטכנולוגיה',
    title:'A Morning at the Science Museum',
    heTitle:'בוקר במוזיאון המדע',
    passage:'On Saturday morning, Tom and Maya visit the city science museum. First, they walk into the space room and look at a giant model of Earth. A friendly guide shows them how rockets fly into space. Next, they try a robot game where they give short commands on a screen. The small blue robot turns left, moves forward, and picks up a yellow ball. Before they go home, they buy two postcards at the museum shop. Both friends agree it is the best weekend trip.',
    vocabulary:[
      {en:'museum',he:'מוזיאון'},{en:'giant',he:'ענק'},{en:'guide',he:'מדריך/ה'},
      {en:'rockets',he:'רקטות / טילים'},{en:'commands',he:'פקודות'},{en:'postcards',he:'גלויות'}
    ],
    questions:[
      {q:'מה תום ומאיה רואים קודם בחדר החלל?',opts:['דגם ענק של כדור הארץ','רובוט כחול','חנות מזכרות','סרט על כוכבים'],ans:'דגם ענק של כדור הארץ',why:'בקטע כתוב: "First, they walk into the space room and look at a giant model of Earth."'},
      {q:'מה הרובוט הכחול מרים במשחק?',opts:['כדור צהוב','גלויה','טיל קטן','מסך'],ans:'כדור צהוב',why:'בקטע כתוב: "The small blue robot turns left, moves forward, and picks up a yellow ball."'},
      {q:'מה פירוש המילה "commands" בהקשר של הקטע?',opts:['פקודות / הוראות','שאלות','ציורים','שירים'],ans:'פקודות / הוראות',why:'במשחק הרובוט הם נותנים פקודות קצרות על המסך (short commands) כדי להזיז את הרובוט.'}
    ]
  },
  {
    id:'lib-smart-bike',
    level:'A1',
    icon:'🚲',
    topic:'יומיום ותחבורה',
    title:'The New Bicycle Path',
    heTitle:'שביל האופניים החדש',
    passage:'Every morning, Amir rides his bicycle to school along a new green path near the park. The path is safe because cars cannot drive there. Along the way, Amir passes tall trees, a small bakery, and a busy bus stop. He always wears a helmet and rings his bell when he sees people walking. Riding to school takes only twelve minutes, and Amir feels awake and ready to learn when he arrives.',
    vocabulary:[
      {en:'path',he:'שביל'},{en:'safe',he:'בטוח'},{en:'bakery',he:'מאפייה'},
      {en:'helmet',he:'קסדה'},{en:'rings',he:'מצלצל'},{en:'awake',he:'ערני'}
    ],
    questions:[
      {q:'למה שביל האופניים בטוח?',opts:['כי מכוניות לא יכולות לנסוע שם','כי הוא קצר מאוד','כי יש בו רמזורים','כי הוא פתוח רק בבוקר'],ans:'כי מכוניות לא יכולות לנסוע שם',why:'בקטע כתוב: "The path is safe because cars cannot drive there."'},
      {q:'כמה זמן לוקחת הרכיבה של אמיר לבית הספר?',opts:['12 דקות','20 דקות','10 דקות','15 דקות'],ans:'12 דקות',why:'בקטע כתוב: "Riding to school takes only twelve minutes."'},
      {q:'איך אמיר מרגיש כשהוא מגיע לבית הספר?',opts:['ערני ומוכן ללמוד','עייף ורעב','מאחר לשיעור','קר לו'],ans:'ערני ומוכן ללמוד',why:'בקטע כתוב: "Amir feels awake and ready to learn when he arrives."'}
    ]
  },
  {
    id:'lib-astronaut-sleep',
    level:'A2',
    icon:'🚀',
    topic:'חלל וגילויים',
    title:'How Astronauts Sleep in Space',
    heTitle:'איך אסטרונאוטים ישנים בחלל?',
    passage:'Sleeping in space is very different from sleeping on Earth. Inside the International Space Station, there is almost no gravity, so people and objects float in the air. Astronauts do not use regular beds or pillows. Instead, they zip themselves into lightweight sleeping bags attached to the wall of a small cabin. Because the station orbits Earth sixteen times a day, astronauts see sixteen sunrises every twenty-four hours! To rest properly, they wear eye masks and follow a strict sleep schedule.',
    vocabulary:[
      {en:'gravity',he:'כוח משיכה'},{en:'float',he:'לרחף'},{en:'lightweight',he:'קל משקל'},
      {en:'attached',he:'מחובר'},{en:'orbits',he:'מקיף במסלול'},{en:'schedule',he:'לוח זמנים'}
    ],
    questions:[
      {q:'למה אסטרונאוטים מחברים את שק השינה לקיר?',opts:['כדי שלא ירחפו באוויר בגלל היעדר כוח משיכה','כדי לחסוך בחשמל','כי הקיר חם יותר','כי אין רצפה בתחנה'],ans:'כדי שלא ירחפו באוויר בגלל היעדר כוח משיכה',why:'בקטע מוסבר שכמעט אין כוח משיכה ולכן אנשים וחפצים מרחפים.'},
      {q:'כמה זריחות רואים אסטרונאוטים ביממה בתחנת החלל?',opts:['16 זריחות','זריחה אחת','8 זריחות','24 זריחות'],ans:'16 זריחות',why:'בקטע כתוב: "astronauts see sixteen sunrises every twenty-four hours!"'},
      {q:'מה עוזר לאסטרונאוטים לישון היטב למרות הזריחות התכופות?',opts:['כיסוי עיניים ולוח זמנים קבוע','מיטות מיוחדות וכריות','מוזיקה שקטה','כיבוי המנועים'],ans:'כיסוי עיניים ולוח זמנים קבוע',why:'בקטע כתוב: "they wear eye masks and follow a strict sleep schedule."'}
    ]
  },
  {
    id:'lib-night-market',
    level:'A2',
    icon:'🏮',
    topic:'תרבות ואוכל בעולם',
    title:'Evening at the Night Market',
    heTitle:'ערב בשוק הלילה',
    passage:'When the sun goes down in Taipei, narrow streets transform into colorful night markets. Hundreds of small stalls light up with warm lanterns, and the air fills with the smell of grilled corn, fresh mango, and warm dumplings. Families, students, and travelers walk slowly from stall to stall, sharing small plates of food so everyone can taste more dishes. Many vendors have cooked the same family recipe for thirty years, and they happily explain their ingredients to curious visitors.',
    vocabulary:[
      {en:'narrow',he:'צר'},{en:'transform',he:'משתנים / הופכים'},{en:'stalls',he:'דוכנים'},
      {en:'lanterns',he:'פנסים'},{en:'vendors',he:'מוכרים / רוכלים'},{en:'ingredients',he:'מרכיבים'}
    ],
    questions:[
      {q:'למה מבקרים בשוק הלילה חולקים מנות קטנות?',opts:['כדי שכולם יוכלו לטעום יותר מאכלים','כי האוכל יקר מדי','כי אסור לקנות מנה שלמה','כי אין מקומות ישיבה'],ans:'כדי שכולם יוכלו לטעום יותר מאכלים',why:'בקטע כתוב: "sharing small plates of food so everyone can taste more dishes."'},
      {q:'מה מיוחד במתכונים של רבים מהמוכרים בשוק?',opts:['הם מכינים את אותו מתכון משפחתי כבר 30 שנה','הם משנים תפריט כל שעה','הם מוכרים רק קינוחים','הם משתמשים ברובוטים'],ans:'הם מכינים את אותו מתכון משפחתי כבר 30 שנה',why:'בקטע כתוב: "Many vendors have cooked the same family recipe for thirty years."'},
      {q:'מה פירוש המילה "transform" במשפט הראשון?',opts:['הופכים / משתנים','נסגרים','מתרוקנים','נעלמים'],ans:'הופכים / משתנים',why:'עם שקיעת השמש, הרחובות הצרים הופכים (transform into) לשווקי לילה צבעוניים.'}
    ]
  },
  {
    id:'lib-no-screens',
    level:'B1',
    icon:'🌿',
    topic:'חברה והרגלים',
    title:'A Weekend Without Screens',
    heTitle:'סוף שבוע בלי מסכים',
    passage:'Last month, a group of eighth-grade students decided to run a simple experiment: forty-eight hours without phones, tablets, or video games. On Friday evening, several participants admitted they kept reaching for their pockets by habit. By Saturday afternoon, however, the mood shifted completely. Students cooked lunch with their families, finished books they had ignored for months, and met outside for a long basketball game. When they returned to class on Sunday, almost everyone noticed the same surprising result—not only did they feel calmer, but time actually seemed to move more slowly.',
    vocabulary:[
      {en:'experiment',he:'ניסוי'},{en:'participants',he:'משתתפים'},{en:'admitted',he:'הודו'},
      {en:'habit',he:'הרגל'},{en:'shifted',he:'השתנה'},{en:'calmer',he:'רגועים יותר'}
    ],
    questions:[
      {q:'מה קרה ביום שישי בערב בתחילת הניסוי?',opts:['כמה משתתפים שלחו יד לכיס מתוך הרגל','כולם פרשו מהניסוי','הם שיחקו כדורסל כל הערב','הם קראו שני ספרים'],ans:'כמה משתתפים שלחו יד לכיס מתוך הרגל',why:'בקטע כתוב: "several participants admitted they kept reaching for their pockets by habit."'},
      {q:'איזו תוצאה מפתיעה רוב התלמידים ציינו ביום ראשון?',opts:['הם הרגישו רגועים יותר והזמן הרגיש איטי יותר','הם השתעממו כל סוף השבוע','הם שכחו להכין שיעורים','הם ישנו פחות טוב'],ans:'הם הרגישו רגועים יותר והזמן הרגיש איטי יותר',why:'בקטע כתוב: "not only did they feel calmer, but time actually seemed to move more slowly."'},
      {q:'מה הרעיון המרכזי של הקטע?',opts:['הפסקה ממסכים יכולה לשפר רוגע, קשרים ותחושת זמן','טלפונים מועילים רק בלימודים','משחקי וידאו עדיפים על ספורט','אי אפשר להסתדר בלי מסכים'],ans:'הפסקה ממסכים יכולה לשפר רוגע, קשרים ותחושת זמן',why:'הקטע מראה איך 48 שעות בלי מסכים הובילו לפעילות משותפת, קריאה, רוגע ותחושת זמן טובה יותר.'}
    ]
  },
  {
    id:'lib-young-inventor',
    level:'B1',
    icon:'💡',
    topic:'יזמות וחדשנות',
    title:'Turning Plastic Waste into Bricks',
    heTitle:'להפוך פסולת פלסטיק ללבני בנייה',
    passage:'In many growing cities, plastic waste creates a serious environmental challenge. Instead of waiting for someone else to solve the problem, a young engineer named Nzambi Matee started testing ways to recycle discarded plastic bags and bottles in her backyard. After months of trial and error, she built a compact machine that mixes melted plastic with sand and presses it into sturdy paving bricks. The recycled bricks are lighter than concrete, last longer, and cost less to produce. Today, her workshop recycles tons of plastic every week and proves that creative engineering can protect both communities and nature.',
    vocabulary:[
      {en:'challenge',he:'אתגר'},{en:'discarded',he:'מושלך / שנזרק'},{en:'trial and error',he:'ניסוי וטעייה'},
      {en:'compact',he:'קומפקטי'},{en:'sturdy',he:'חזק / יציב'},{en:'concrete',he:'בטון'}
    ],
    questions:[
      {q:'ממה עשויות הלבנים הממוחזרות שפיתחה נזמבי מטי?',opts:['פלסטיק מותך מעורבב עם חול','בטון וזכוכית','נייר ממוחזר ועץ','מתכת ואבן'],ans:'פלסטיק מותך מעורבב עם חול',why:'בקטע כתוב: "a compact machine that mixes melted plastic with sand and presses it into sturdy paving bricks."'},
      {q:'מהו יתרון של הלבנים הממוחזרות לעומת בטון?',opts:['הן קלות יותר, עמידות יותר וזולות יותר לייצור','הן שקופות','הן נמסות בגשם','לוקח שנה לייצר אותן'],ans:'הן קלות יותר, עמידות יותר וזולות יותר לייצור',why:'בקטע כתוב: "The recycled bricks are lighter than concrete, last longer, and cost less to produce."'},
      {q:'מה המשמעות של הביטוי "trial and error" בקטע?',opts:['ניסוי וטעייה עד שמצליחים','טעות חד-פעמית','קנייה של מכונה מוכנה','עבודה בלי תכנון'],ans:'ניסוי וטעייה עד שמצליחים',why:'"trial and error" מתאר תהליך של בדיקה, תיקון ושיפור חוזר עד להגעה לפתרון עובד.'}
    ]
  }
];

let READING_UI={filter:'all', activeId:'', qIdx:0, highlightVocab:false, largeText:false, showTranslit:false, rate:null};

function unitReadingEntry(u){
  const r=u.reading||fallbackReading(u);
  const questions=(r.questions||[]).map((q,i)=>({
    t:'readmcq',
    id:`${u.id}.r${i+1}`,
    unit:u.id,
    skill:'reading',
    q:q.q,
    opts:q.opts||q.options||[],
    ans:q.ans||q.answer,
    why:q.why||'',
    reading:r
  }));
  return {
    id:`unit-${u.id}`,
    unitId:u.id,
    source:'unit',
    level:u.cefr||S.settings.level||'A1',
    icon:u.icon||'📖',
    topic:`יחידה ${u.n} · ${u.he}`,
    title:r.title||u.title,
    heTitle:`יחידה ${u.n}: ${u.he}`,
    passage:r.passage||'',
    transliteration:r.transliteration||'',
    vocabulary:r.vocabulary||(u.words||[]).slice(0,6).map(w=>({en:w.en,he:w.he})),
    questions
  };
}
function allReadingPassages(){
  const unitEntries=UNITS.map(unitReadingEntry).filter(e=>e.passage&&e.questions.length);
  const isEnglish=(CURRENT_LEARNER_PROFILE.learningLanguage||S.activeLanguage||'English')==='English';
  const libEntries=isEnglish ? EXTRA_READINGS.map(r=>({
    ...r,
    source:'library',
    questions:(r.questions||[]).map((q,i)=>({
      t:'readmcq',
      id:`read.${r.id}.q${i+1}`,
      unit:'',
      skill:'reading',
      q:q.q,
      opts:q.opts||[],
      ans:q.ans,
      why:q.why||'',
      reading:r
    }))
  })) : [];
  return [...unitEntries, ...libEntries];
}
function readingDoneCount(entry){
  return (entry.questions||[]).filter(q=>S.prog[q.id]?.correct>0).length;
}
function readingStudioShellHTML(entry, opts={}){
  if(!entry) return `<div class="card center"><p class="muted">לא נמצא קטע קריאה.</p><button class="btn primary" data-go="#/reading">לכל קטעי הקריאה</button></div>`;
  const wordsCount=String(entry.passage||'').trim().split(/\s+/).filter(Boolean).length;
  const estMin=Math.max(1,Math.ceil(wordsCount/90));
  const doneCount=readingDoneCount(entry);
  const totalQ=entry.questions.length;
  const qIdx=clamp(READING_UI.qIdx||0, 0, Math.max(0,totalQ-1));
  const rate=READING_UI.rate||S.settings.ttsRate||0.95;
  const vocabList=(entry.vocabulary||[]).slice(0,10);
  const isArabicPassage=(CURRENT_LEARNER_PROFILE.learningLanguage==='Palestinian Arabic') || /[\u0600-\u06FF]/.test(entry.passage||'');
  const isHebrewLearning=CURRENT_LEARNER_PROFILE.learningLanguage==='Hebrew';
  const showTranslitBtn=isArabicPassage || (isHebrewLearning && Boolean(entry.transliteration));
  const translitText=isArabicPassage
    ? (entry.transliteration || arabicToHebrewTranslit(entry.passage||''))
    : (entry.transliteration || '');
  const isEsUi=CURRENT_UI_LANGUAGE==='es';
  return `<div class="reading-studio" data-reading-id="${escA(entry.id)}">
    <section class="reading-passage ${READING_UI.largeText?'large-reading':''}" aria-label="קטע קריאה">
      <div class="reading-head">
        <div>
          <div class="row" style="gap:6px;margin-bottom:4px">
            <span class="tag lime">${esc(entry.level||'A1')}</span>
            <span class="tag">${esc(entry.icon||'📖')} ${esc(entry.topic||'הבנת הנקרא')}</span>
            <span class="tiny muted">${wordsCount} מילים · ~${estMin} דק׳ קריאה</span>
          </div>
          <div class="reading-title">${esc(entry.title)}</div>
          ${entry.heTitle&&entry.heTitle!==entry.title?`<div class="tiny muted">${esc(entry.heTitle)}</div>`:''}
        </div>
        <span class="tag ${doneCount===totalQ&&totalQ>0?'lime':''}">${doneCount}/${totalQ} שאלות נכונות</span>
      </div>
      <div class="reading-toolbar" role="toolbar" aria-label="כלי קריאה והאזנה">
        <button class="btn xs primary" type="button" data-act="reading-speak" data-reading-id="${escA(entry.id)}">🔊 האזנה לקטע</button>
        <button class="btn xs ghost" type="button" data-act="reading-stop">⏹ עצירה</button>
        <button class="chip ${Math.abs(rate-0.78)<0.06?'active':''}" type="button" data-act="reading-rate" data-rate="0.78" title="קצב איטי">🐢 0.78×</button>
        <button class="chip ${Math.abs(rate-0.95)<0.06?'active':''}" type="button" data-act="reading-rate" data-rate="0.95" title="קצב רגיל">▶ 0.95×</button>
        <button class="chip ${Math.abs(rate-1.1)<0.06?'active':''}" type="button" data-act="reading-rate" data-rate="1.1" title="קצב שוטף">⚡ 1.1×</button>
        <button class="chip ${READING_UI.highlightVocab?'active':''}" type="button" data-act="reading-toggle-hl">✨ הדגש מילות מפתח</button>
        <button class="chip ${READING_UI.largeText?'active':''}" type="button" data-act="reading-toggle-size">🔤 טקסט מוגדל</button>
      </div>
      <div class="reading-text" id="reading-passage-text" data-no-i18n>${clickableEnglish(entry.passage||'', vocabList, {highlightVocab:READING_UI.highlightVocab})}</div>
      ${showTranslitBtn?`<div class="row" style="margin-top:10px;gap:8px;align-items:center">
        <button type="button" class="btn xs ${READING_UI.showTranslit?'primary':'ghost'}" data-act="reading-toggle-translit" aria-expanded="${!!READING_UI.showTranslit}">
          ${isEsUi
            ?(READING_UI.showTranslit?'🙈 Ocultar transliteración':'🔤 Mostrar transliteración (pronunciación)')
            :(READING_UI.showTranslit?'🙈 הסתר תעתיק עברי':'🔤 חשוף תעתיק עברי של הטקסט')}
        </button>
      </div>
      ${READING_UI.showTranslit?`<div class="ar-translit-box" role="region" aria-label="${isEsUi?'Transliteración':'תעתיק עברי של הטקסט'}" style="${isHebrewLearning?'direction:ltr;text-align:left':''}">
        <div class="tiny muted" style="margin-bottom:4px">${isHebrewLearning?'🔤 Transliteración fonética en español:':'🔤 תעתיק עברי (הגייה פלסטינית עירונית — ق נהגית כמו א׳):'}</div>
        <div>${esc(translitText)}</div>
      </div>`:''}`:''}
      <div class="tiny muted" style="margin-top:10px">${isEsUi?'💡 Toca cualquier palabra del texto para escuchar la pronunciación y ver su traducción al español.':`💡 לחץ על כל מילה ${learningLangInHe()} בקטע כדי לשמוע הגייה ולראות תרגום מיידי.`}</div>
      ${vocabList.length?`<details style="margin-top:10px" ${doneCount===0?'open':''}>
        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--cyan)">📚 אוצר מילים לקטע (${vocabList.length} מילים — לחץ לשמיעה)</summary>
        <div class="reading-vocab-strip">
          ${vocabList.map(v=>`<button type="button" class="reading-vocab-chip" data-no-i18n data-say="${escA(v.en)}" aria-label="${escA(v.en+': '+v.he)}"><b>${esc(v.en)}</b><span>${esc(v.he)}</span><span>🔊</span></button>`).join('')}
        </div>
      </details>`:''}
    </section>

    <div class="card flat" style="margin:12px 0">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
        <b class="small">🎯 שאלות הבנת הנקרא</b>
        <span class="tiny muted">שאלה ${qIdx+1} מתוך ${totalQ}</span>
      </div>
      <div class="reading-q-progress" role="tablist" aria-label="מעבר בין שאלות הקטע">
        ${entry.questions.map((q,i)=>{
          const p=S.prog[q.id];
          const cls=i===qIdx?'active':p?.correct>0?'done':p?.wrong>0?'wrong':'';
          return `<button type="button" class="reading-q-pill ${cls}" data-act="reading-jump" data-idx="${i}" aria-label="שאלה ${i+1}">${p?.correct>0?'✓':i+1}</button>`;
        }).join('')}
      </div>
    </div>
    <div id="ex-host"></div>
    ${opts.inUnit?`<div class="row" style="margin-top:12px;gap:8px">
      <button class="btn primary" style="flex:1" data-go="#/unit/${opts.unitId}/practice">✏️ לתרגול המלא של היחידה</button>
      <button class="btn ghost" data-go="#/reading">📖 לכל קטעי הקריאה</button>
    </div>`:''}
    ${geminiNestedFor({
      moduleId:`reading-${entry.id}`,
      title:CURRENT_UI_LANGUAGE==='es'?`Comprensión lectora: ${entry.heTitle||entry.title}`:`הבנת הנקרא: ${entry.heTitle||entry.title}`,
      subtitle:CURRENT_UI_LANGUAGE==='es'?'Conversa libremente con Gemini sobre el texto o pregunta por palabras del texto':'שוחחו בחופשיות עם ג׳מיני על קטע הקריאה או שאלו על מילים בקטע',
      words:(entry.vocabulary||[]).map(v=>v.en),
      passage:entry.passage
    })}
  </div>`;
}
function pageReading(readingId){
  const list=allReadingPassages();
  if(readingId){
    const entry=list.find(r=>r.id===readingId);
    if(!entry){ go('#/reading'); return ''; }
    if(READING_UI.activeId!==entry.id){
      READING_UI.activeId=entry.id;
      const firstUndone=entry.questions.findIndex(q=>!(S.prog[q.id]?.correct>0));
      READING_UI.qIdx=firstUndone>=0?firstUndone:0;
    }
    return `<div class="page">
      <div class="page-head">
        <button class="back" data-go="#/reading" aria-label="חזרה למרכז הבנת הנקרא">→</button>
        <div>
          <div class="unit-kicker">הבנת הנקרא · ${esc(entry.level||'A1')}</div>
          <h1 class="page-title">${esc(entry.heTitle||entry.title)}</h1>
        </div>
      </div>
      <div id="reading-studio-host">${readingStudioShellHTML(entry,{inUnit:false})}</div>
    </div>`;
  }
  const f=READING_UI.filter||'all';
  const filtered=list.filter(r=>{
    if(f==='all') return true;
    if(f==='units') return r.source==='unit';
    return String(r.level||'').toUpperCase().startsWith(f);
  });
  const totalQ=list.reduce((s,r)=>s+r.questions.length,0);
  const doneQ=list.reduce((s,r)=>s+readingDoneCount(r),0);
  const completedPassages=list.filter(r=>r.questions.length>0 && readingDoneCount(r)===r.questions.length).length;
  return `<div class="page">
    <div class="page-head">
      <div>
        <h1 class="page-title">📖 הבנת הנקרא</h1>
        <p class="page-sub">קטעי קריאה מדורגים עם הקראה בקצב מותאם, תרגום מיידי בלחיצה על כל מילה ושאלות הבנה.</p>
      </div>
      <span class="tag lime" style="margin-inline-start:auto">${completedPassages}/${list.length} קטעים הושלמו</span>
    </div>
    <div class="card flat" style="margin-bottom:12px">
      <div class="row" style="justify-content:space-between;align-items:center">
        <span class="small"><b>התקדמות בהבנת הנקרא:</b> ${doneQ} מתוך ${totalQ} שאלות נכונות</span>
        <span class="tiny muted">${totalQ?Math.round(doneQ/totalQ*100):0}%</span>
      </div>
      <div class="bar" style="margin-top:8px"><i style="width:${totalQ?Math.round(doneQ/totalQ*100):0}%"></i></div>
    </div>
    <div class="row" role="tablist" aria-label="סינון קטעי קריאה">
      ${[['all','הכל ('+list.length+')'],['units','📚 מהיחידות שלי'],['A1','🌱 A1 מתחילים'],['A2','🚀 A2 בסיסי'],['B1','⭐ B1 מתקדם']].map(([k,lbl])=>`<button type="button" class="chip ${f===k?'active':''}" data-act="reading-filter" data-filter="${k}">${lbl}</button>`).join('')}
    </div>
    <div class="reading-hub-grid">
      ${filtered.map(r=>{
        const dc=readingDoneCount(r), tq=r.questions.length, done=tq>0&&dc===tq;
        const wc=String(r.passage||'').trim().split(/\s+/).filter(Boolean).length;
        return `<article class="reading-card ${done?'done':''}">
          <div class="row" style="justify-content:space-between">
            <span class="tag ${done?'lime':''}">${esc(r.icon||'📖')} ${esc(r.level||'A1')}</span>
            <span class="tiny muted">${done?'✓ הושלם':`${dc}/${tq} שאלות`}</span>
          </div>
          <div>
            <div class="reading-card-title">${esc(r.heTitle||r.title)}</div>
            <div class="tiny muted en" style="margin-top:2px">${esc(r.title)}</div>
          </div>
          <p class="reading-card-preview">${esc(r.passage)}</p>
          <div class="row" style="justify-content:space-between;align-items:center;margin-top:auto">
            <span class="tiny muted">${wc} מילים · ${tq} שאלות</span>
            <button class="btn sm ${done?'ghost':'primary'}" data-go="#/reading/${escA(r.id)}">${done?'קרא שוב':'▶ התחל קריאה'}</button>
          </div>
        </article>`;
      }).join('')}
    </div>
  </div>`;
}
function mountReadingPractice(readingId){
  const list=allReadingPassages();
  const entry=list.find(r=>r.id===readingId);
  const host=$('#ex-host');
  if(!entry || !host || !entry.questions.length) return;
  if(READING_UI.activeId!==entry.id){
    READING_UI.activeId=entry.id;
    const firstUndone=entry.questions.findIndex(q=>!(S.prog[q.id]?.correct>0));
    READING_UI.qIdx=firstUndone>=0?firstUndone:0;
  }
  const idx=clamp(READING_UI.qIdx||0, 0, entry.questions.length-1);
  READING_UI.qIdx=idx;
  mountExercise(host, entry.questions[idx], {scope:'reading', readingId:entry.id, index:idx, total:entry.questions.length, hidePassage:true});
}
function readingQuestionAnswered(ok){
  const pills=$$('.reading-q-pill');
  const pill=pills[READING_UI.qIdx];
  if(pill){
    pill.classList.remove('active','wrong','done');
    pill.classList.add(ok?'done':'wrong');
    if(ok) pill.textContent='✓';
  }
}
function nextReadingQuestion(){
  const list=allReadingPassages();
  const entry=list.find(r=>r.id===READING_UI.activeId);
  if(!entry) return;
  if(READING_UI.qIdx+1 < entry.questions.length){
    READING_UI.qIdx++;
    mountReadingPractice(entry.id);
    $$('.reading-q-pill').forEach((p,i)=>p.classList.toggle('active',i===READING_UI.qIdx));
    requestAnimationFrame(focusExerciseArea);
  }else{
    toast('🎉 כל הכבוד! סיימת את כל שאלות הבנת הנקרא של הקטע!');
    const nextIdx=list.findIndex(r=>r.id===entry.id)+1;
    if(nextIdx>0 && nextIdx<list.length && location.hash.startsWith('#/reading/')){
      READING_UI.qIdx=0;
      go('#/reading/'+list[nextIdx].id);
    }else{
      render();
    }
  }
}

/* ============================================================
   BEERI ENGLISH COACH — core 2: review, stats, exam, settings, router
   ============================================================ */

/* ================= review / spaced repetition ================= */
function startReview(){
  Object.keys(S.words).forEach(k=>{ if(S.words[k]) S.words[k].key=k; });
  let keys=dueWords().map(w=>w.key);
  if(!keys.length){
    keys=Object.keys(S.words).filter(k=>((S.words[k].box||0)<4)).sort((a,b)=>(S.words[a].box||0)-(S.words[b].box||0)).slice(0,10);
  }
  if(!keys.length){
    toast('עוד אין מילים במעגל – התחילי מיחידה 1');
    go('#/learn'); return;
  }
  S.review.queue=keys.slice(0,12);
  S.review.idx=0; S.review.results=[]; S.review.finished=false;
  save(); go('#/review/session');
}
function wordByKey(k){
  if(ALL_WORDS[k]) return ALL_WORDS[k];
  return ALL_WORD_LIST.find(w=>w.en.toLowerCase()===k)||null;
}
function reviewExercise(word){
  const key=word.en.toLowerCase();
  const s=S.words[key]||{box:0};
  const others=shuffle(ALL_WORD_LIST.filter(w=>w.he!==word.he&&w.en!==word.en));
  const box=s.box||0;
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const isFr=CURRENT_LEARNER_PROFILE.learningLanguage==='French';
  const isMale=CURRENT_LEARNER_GENDER==='male';
  const targetLangHe=learningLangInHe();
  const mode = box>=4 ? 'listen' : box>=3 ? 'gap' : box===2 ? 'type' : 'mcq';
  if(mode==='type'){
    return {t:'type', id:'rev.'+key, unit:'', skill:'vocab', word:key,
      q:isEs?`¿Cómo se escribe en inglés: <b>${esc(word.he)}</b>?`:`איך כותבים ${targetLangHe}: <b>${esc(word.he)}</b>?`, ans:[word.en],
      why:`<b class="en">${word.en}</b> = ${word.he}. ${word.ex}`,
      hint:isEs?`${word.en.length} letras, empieza por ${word.en[0].toUpperCase()}.`:`${word.en.length} אותיות, מתחילה ב-${word.en[0].toUpperCase()}.`};
  }
  if(mode==='gap'){
    const base=word.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    let m=null;
    // גבולות מילה לפי אותיות מכל אלפבית (\b לא מזהה עברית/ערבית/קירילית).
    try{ m=word.ex.match(new RegExp('(?:^|[^\\p{L}])('+base+'\\p{L}*)','iu')); }catch(e){}
    if(!m){ try{ m=word.ex.match(new RegExp('\\b'+base+'\\w*\\b','i')); }catch(e2){} }
    if(m){
      const form=m[1]||m[0];
      const at=word.ex.indexOf(form);
      return {t:'gap', id:'rev.g.'+key, unit:'', skill:'vocab', word:key, base:word.en,
        q:isEs?`¿Qué palabra falta en la frase? (${word.he})`:`איזו מילה חסרה במשפט? (${word.he})`,
        sentence:at<0?word.ex.replace(form,'___'):word.ex.slice(0,at)+'___'+word.ex.slice(at+form.length),
        ans:[form], why:`${word.ex} — ${word.exHe}. ${isEs?'La palabra que falta es':'המילה החסרה היא'} <b>${word.en}</b>.`,
        hint:isEs?`Empieza por ${word.en[0]}.`:`מתחילה ב-${word.en[0]}.`};
    }
  }
  if(mode==='listen'){
    return {t:'listen', id:'rev.l.'+key, unit:'', skill:'listening', word:key, heWord:word.he, audio:word.en,
      q:isEs?'Pulsa 🔊 y escribe la palabra que escuchas.':(isMale?'לחץ 🔊, הקשב וכתוב את המילה ששמעת.':'לחצי 🔊, הקשיבי וכתבי את המילה ששמעת.'), ans:[word.en],
      why:`<b class="en">${word.en}</b> = ${word.he}. ${word.ex}`,
      hint:isEs?`${word.en.length} letras, empieza por ${word.en[0].toUpperCase()}.`:`${word.en.length} אותיות, מתחילה ב-${word.en[0].toUpperCase()}.`};
  }
  const otherHe=[...new Set(others.map(w=>w.he))].filter(h=>h!==word.he).slice(0,3);
  return {t:'mcq', id:'rev.m.'+key, unit:'', skill:'vocab', word:key,
    q:isEs?`¿Cuál es el significado de <b class="en">${word.en}</b>?`:`מה המשמעות של <b class="en">${word.en}</b>?`,
    opts:shuffle([word.he,...otherHe]), ans:word.he,
    why:`<b class="en">${word.en}</b> = ${word.he}. ${word.ex}`,
    hint:isEs?`Ejemplo: ${word.ex}`:`המילה מופיעה בדוגמה: ${word.ex}`};
}
function reviewAnswered(ok){
  if(!Array.isArray(S.review.results)) S.review.results=[];
  S.review.results.push(!!ok);
  S.review.doneToday=(S.review.doneToday||0)+1;
  S.daily.reviews=(S.daily.reviews||0)+1;
  S.stats.reviews=(S.stats.reviews||0)+1;
  if(ok) toast(rnd(['נכנס עמוק יותר לזיכרון 🧠','עוד צעד ליציבות ✨','חזרה טובה! +XP']));
  checkBadges(); save();
}
function nextReview(){
  S.review.idx=(S.review.idx||0)+1;
  if(S.review.idx>=S.review.queue.length){
    S.review.finished=true;
    const good=S.review.results.filter(Boolean).length;
    if(S.review.results.length) confetti(good>=S.review.results.length*.7?30:14);
    save(); render(); return;
  }
  save(); render();
}
function reviewOverviewHTML(){
  const ds=wordStats();
  const next=S.review.queue.length && !S.review.finished;
  return `<div class="page">
    <div class="page-head"><h1 class="page-title">🔁 מעגל החזרה</h1><p class="page-sub">חזרה מרווחת: כל מילה חוזרת בדיוק כשהמוח עומד לשכוח אותה. זה מה שהופך מילה מ"הכרתי" ל"ידעתי".</p></div>
    <div class="card">
      <div class="rings-card">
        <div class="ring" style="--p:${ds.total?Math.round(ds.mastered/ds.total*100):0}"><div>${ds.mastered}<small>מילים יציבות</small></div></div>
        <div class="legend">
          <div class="legend-row"><span class="legend-dot" style="background:var(--gold)"></span> ממתינות לחזרה <b>${ds.due}</b></div>
          <div class="legend-row"><span class="legend-dot" style="background:var(--cyan)"></span> בהטמעה (1–2) <b>${ds.learning}</b></div>
          <div class="legend-row"><span class="legend-dot" style="background:var(--green)"></span> יציבות (3–4) <b>${ds.stable}</b></div>
          <div class="legend-row"><span class="legend-dot" style="background:var(--line2)"></span> חדשות <b>${ds.newW}</b></div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="row" style="justify-content:space-between">
        <div><div class="due-big">${ds.due}</div><div class="due-label">מילים ממתינות לחזרה עכשיו</div></div>
        <button class="btn primary" data-act="start-review">${ds.due?'▶ התחילי חזרה':'▶ חזרה על החלשות'}</button>
      </div>
    </div>
    <div class="grid two section">
      <div class="card">
        <div class="section-head"><h2>⏳ מה חוזר בקרוב</h2></div>
        <div class="upcoming">${upcomingHTML()}</div>
      </div>
      <div class="card">
        <div class="section-head"><h2>🎯 אימונים קצרים</h2></div>
        <div class="col">
          <button class="continue" data-go="#/cards" style="border:1px solid rgba(var(--primary-rgb),.4);background:rgba(var(--primary-rgb),.08)"><span class="ic">🃏</span><span style="flex:1"><b>כרטיסי זיכרון תלת-ממדיים</b><span>כרטיסיות מסתובבות 3D, טיימר מהיר ומשחק התאמה</span></span><span class="tag lime">חדש!</span><span class="arr">←</span></button>
          <button class="continue" data-act="adaptive-generate-open"><span class="ic">🧠</span><span style="flex:1"><b>אימון AI מותאם אישית</b><span>תרגול חכם שנבנה מהטעויות והמילים שלך בזמן אמת</span></span><span class="arr">←</span></button>
          <button class="continue" data-go="#/drill/sprint"><span class="ic">⚡</span><span style="flex:1"><b>ספרינט 5 דקות</b><span>10 תרגילים מעורבים מכל מה שלמדת</span></span><span class="arr">←</span></button>
          <button class="continue" data-go="#/drill/listen"><span class="ic">👂</span><span style="flex:1"><b>אוזן חדה</b><span>שמיעה – מילה שנשמעת, את מזהה</span></span><span class="arr">←</span></button>
          <button class="continue" data-go="#/drill/errors"><span class="ic">🕵️</span><span style="flex:1"><b>ציד טעויות</b><span>מצאו את המשפט הנכון</span></span><span class="arr">←</span></button>
          <button class="continue" data-go="#/speak"><span class="ic">🎤</span><span style="flex:1"><b>תרגול דיבור</b><span>אמרי בקול, קבלי ציון על ההגייה</span></span><span class="arr">←</span></button>
        </div>
      </div>
    </div>
    ${renderCoreFoundationsSection()}
    <div class="card section">
      <div class="section-head"><h2>🧠 למה דווקא במעגלים?</h2></div>
      <p class="small" style="color:#dbe4f0;line-height:1.8">כשאת פוגשת מילה שוב אחרי יום, ואז אחרי שלושה, ואז אחרי שבוע – המוח מבין שזה חשוב ושומר אותה. אם מפספסים חזרה, המילה חוזרת מהר יותר. במסלול הזה כל מילה שלך עוברת בין 5 תחנות: פוגשת → מזהה → כותבת → משתמשת → יציב. את לא צריכה לנהל כלום – המערכת מזכירה לך.</p>
      <div class="grid four" style="margin-top:12px">
        ${[['1','פוגש','בתרגיל'],['2','מזהה','בבחירה'],['3','כותב','מהזיכרון'],['4','מיישם','בשיחה'],['5','יציב','חוזר רחוק']].map(([n,t,s])=>`<div class="stat-chip" style="text-align:center"><b>${n}</b> ${t}<div class="tiny muted">${s}</div></div>`).join('')}
      </div>
    </div>
    ${geminiNestedFor({moduleId:'review', title:CURRENT_UI_LANGUAGE==='es'?'Repaso inteligente — aplicar palabras en la conversación':'חזרה חכמה — יישום מילים בשיחה', subtitle:CURRENT_UI_LANGUAGE==='es'?'Convierte las palabras del repaso en una conversación real con Gemini':'הפכו מילים מהחזרה החכמה לשיחה אמיתית עם ג׳מיני', words:ALL_WORD_LIST.slice(0,10).map(w=>w.en)})}
  </div>`;
}
function upcomingHTML(){
  const list=Object.entries(S.words).map(([k,w])=>({k,w})).sort((a,b)=>(a.w.due||0)-(b.w.due||0)).slice(0,7);
  if(!list.length) return `<div class="empty"><span class="big">🌱</span> עדיין אין מילים במעגל.<br>כשתתרגל יחידה, המילים יופיעו כאן.</div>`;
  return list.map(({k,w})=>{
    const word=wordByKey(k); if(!word) return '';
    const delta=(w.due||0)-Date.now();
    const when=delta<=0?'עכשיו':delta<DAY?'היום':delta<2*DAY?'מחר':`בעוד ${Math.ceil(delta/DAY)} ימים`;
    return `<div class="up-row"><span class="en">${esc(word.en)}</span><span class="tiny muted">${word.he}</span><span class="when">${when}</span></div>`;
  }).join('');
}
function pageReviewSession(){
  const done=S.review.finished;
  if(done){
    const results=S.review.results||[], good=results.filter(Boolean).length, total=results.length||1;
    return `<div class="page"><div class="chat-summary">
      <div class="card result-hero">
        <div style="font-size:2.4rem">${good/total>=.8?'🏆':'💪'}</div>
        <div class="result-score">${good}/${total}</div>
        <h2>${good/total>=.8?'הזיכרון שלך מתחזק!':'עוד סיבוב והוא יתייצב'}</h2>
        <p class="muted small">כל חזרה מעבירה את המילים צעד אחד במעגל. המילים שטעית בהן יחזרו מוקדם יותר – בדיוק בזמן הנכון.</p>
        <div class="row" style="justify-content:center;margin-top:14px">
          <button class="btn primary" data-go="#/home">🏠 לבית</button>
          <button class="btn ghost" data-act="start-review">🔁 עוד סיבוב</button>
          <button class="btn ghost" data-go="#/chat">💬 לשיחה</button>
        </div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="section-head"><h2>🔮 מתי נפגש שוב</h2></div>
        ${upcomingHTML()}
      </div>
    </div></div>`;
  }
  const key=(S.review.queue||[])[S.review.idx];
  const word=key?wordByKey(key):null;
  if(!word){ startReview(); return ''; }
  const ex=reviewExercise(word);
  return `<div class="page"><div class="chat-summary">
    <div class="page-head"><button class="back" data-go="#/review" aria-label="חזרה">→</button><div><h1 class="page-title">🔁 חזרה חכמה</h1><div class="page-sub" style="margin:0">${S.review.idx+1} מתוך ${S.review.queue.length} · ${word.he}</div></div></div>
    <div id="ex-host"></div>
    <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="end-review">סיימי חזרה</button><button class="btn sm ghost" data-go="#/review">לתפריט החזרות</button></div>
  </div></div>`;
}
function mountReview(){
  const key=(S.review.queue||[])[S.review.idx];
  const word=key?wordByKey(key):null;
  if(!word||!$('#ex-host')) return;
  mountExercise($('#ex-host'),reviewExercise(word),{scope:'review',index:S.review.idx,total:S.review.queue.length});
}

/* ================= quick drills ================= */
let DRILL=null;
const DRILL_META={
  sprint:{icon:'⚡',title:'ספרינט 5 דקות',desc:'10 שאלות מעורבות מכל המסלול ויסודות הדקדוק. תרגול מהיר לכל המוחות.'},
  listen:{icon:'👂',title:'אוזן חדה',desc:'שמיעה בלבד: הקשיבי, זהי ובחרי. תרגול לשמיעה חדה ומהירה.'},
  errors:{icon:'🕵️',title:'ציד טעויות',desc:'בכל שאלה מחכים שלושה משפטים – רק אחד נכון.'},
  adaptive:{icon:'🧠',title:'אימון AI מותאם אישית',desc:'תרגילים שהבינה המלאכותית בנתה במיוחד עבורך לפי הטעויות, המילים והנושאים שדורשים חיזוק תוך כדי תנועה.'},
  'core-all':{icon:'⭐',title:'אימון משולב — 5 יסודות הזהב',desc:'10 תרגילים ממוקדים: פעלים בעבר, s שיוך, זמנים/ימים/מספרים, תיאור חפצים ואירועים, ו-to/of/are/is/a/an ומילות קישור.'},
  'core-past-tense':{icon:'⏮️',title:'פעלים בלשון עבר (Past Simple)',desc:'פעלים רגילים (-ed), יוצאי דופן (went, saw, ate, had), שלילה עם didn’t ושאלות עם Did.'},
  'core-possessive-s':{icon:'🏷️',title:'s שיוך (Possessive ’s)',desc:'שימוש מדויק ב-’s ו-s’ לשיוך חפצים והבחנה מרבים ומקיצור של is.'},
  'core-time-days-numbers':{icon:'🕒',title:'זמנים, ימים, שעות ומספרים',desc:'at לשעות, on לימים ותאריכים, in לחלקי יום וחודשים, אמירת שעות ומספרים מדויקים.'},
  'core-describe-objects-events':{icon:'🎨',title:'תיאור חפצים ואירועים',desc:'סדר שמות תואר לפני שם עצם, There is/are, There was/were ותיאור אירועים וחוויות.'},
  'core-connectors-articles':{icon:'🔗',title:'to, of, are, is, a, an ומילות קישור',desc:'בניית משפטים שלמים ומדויקים עם a/an, is/are, to/of ו-and/but/because/so/when/before.'},
};
function startDrill(kind){
  let pool=[];
  const adaptive=ensureAdaptiveState();
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const uiLang=isEs?'es':'he';
  const isEn=(CURRENT_LEARNER_PROFILE?.learningLanguage||S.activeLanguage||'English')==='English';
  if(kind==='core-all' && window.CORE_FOUNDATIONS){
    // לוקח 2 תרגילים מכל אחד מ-5 יסודות החובה, עם עדיפות ליסודות שעדיין לא בשליטה מלאה
    const pillars=window.CORE_FOUNDATIONS.getPillars(uiLang);
    pool=shuffle(pillars.flatMap(p=>shuffle(p.exercises).slice(0,2)));
  }else if(String(kind||'').startsWith('core-') && window.CORE_FOUNDATIONS){
    const pillar=window.CORE_FOUNDATIONS.getPillar(kind, uiLang);
    if(pillar) pool=shuffle(pillar.exercises);
  }
  if(kind==='adaptive'){
    pool=(adaptive.lastBooster?.exercises?.length?adaptive.lastBooster.exercises:adaptive.customExercises)||[];
    if(!pool.length){
      const booster=buildLocalAdaptiveBooster(learnerAdaptiveSummary());
      adaptive.lastBooster=booster;
      adaptive.customExercises=booster.exercises;
      pool=booster.exercises;
    }
    pool=pool.slice(0,8);
  }
  if(kind==='sprint'){
    const custom=(adaptive.customExercises||[]).slice(0,3);
    const coreExs=(isEn && window.CORE_FOUNDATIONS)?shuffle(window.CORE_FOUNDATIONS.getAllExercises(uiLang)).slice(0,3):[];
    const base=shuffle(UNITS.flatMap(u=>u.exercises).filter(e=>['mcq','type','gap','scr'].includes(e.t))).slice(0,Math.max(4,10-custom.length-coreExs.length));
    pool=shuffle([...custom,...coreExs,...base]).slice(0,10);
  }
  if(kind==='listen') pool=shuffle(UNITS.flatMap(u=>u.exercises).filter(e=>['listen','listenmcq'].includes(e.t))).slice(0,10);
  if(kind==='errors'){
    const unitErrors=UNITS.flatMap(u=>u.exercises).filter(e=>e.t==='mcq'&&e.q.includes('איזה משפט'));
    const coreErrors=(isEn && window.CORE_FOUNDATIONS)?window.CORE_FOUNDATIONS.getAllExercises(uiLang).filter(e=>e.t==='mcq'):[];
    pool=shuffle([...unitErrors,...coreErrors.slice(0,4)]).slice(0,10);
  }
  if(pool.length<3) pool=shuffle(UNITS.flatMap(u=>u.exercises).filter(e=>e.t==='mcq')).slice(0,8);
  DRILL={kind,list:pool,idx:0,correct:0};
  go('#/drill/'+kind);
}
function drillAnswered(ok){
  if(!DRILL) return;
  if(ok) DRILL.correct++;
}
function pageDrill(kind){
  const isEs=CURRENT_UI_LANGUAGE==='es';
  const corePillar=(String(kind||'').startsWith('core-') && kind!=='core-all' && window.CORE_FOUNDATIONS)
    ? window.CORE_FOUNDATIONS.getPillar(kind, isEs?'es':'he')
    : null;
  const meta=corePillar
    ? {icon:corePillar.icon, title:corePillar.title, desc:corePillar.subtitle}
    : (DRILL_META[kind]||DRILL_META.sprint);
  const backTarget=String(kind||'').startsWith('core-')?'#/home':'#/review';
  if(!DRILL||DRILL.kind!==kind){
    return `<div class="page"><div class="page-head"><button class="back" data-go="${backTarget}">→</button><div><h1 class="page-title">${meta.icon} ${esc(meta.title)}</h1></div></div>
      <div class="card center"><div style="font-size:2.6rem">${meta.icon}</div><h2 style="margin:6px 0">${esc(meta.title)}</h2><p class="muted small">${esc(meta.desc)}</p>
      <div class="row" style="justify-content:center;gap:8px;margin-top:14px">
        <button class="btn primary" data-act="start-drill" data-kind="${escA(kind)}">▶ ${isEs?'Empezar práctica':'התחילי תרגול'}</button>
        ${corePillar?`<button class="btn ghost" data-act="rule" data-rule="${escA(corePillar.id)}">📘 ${isEs?'Ver regla':'הכלל ודוגמאות'}</button>`:''}
      </div></div></div>`;
  }
  if(DRILL.idx>=DRILL.list.length){
    const pct=Math.round(DRILL.correct/DRILL.list.length*100);
    return `<div class="page"><div class="chat-summary"><div class="card result-hero">
      <div style="font-size:2.2rem">${pct>=80?'🔥':pct>=50?'💪':'🌱'}</div>
      <div class="result-score">${pct}%</div><h2>${pct>=80?'תרגול חזק מאוד':'עוד תרגול קטן ואת שם'}</h2>
      <p class="muted small">${DRILL.correct} מתוך ${DRILL.list.length} נכונות.</p>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-act="start-drill" data-kind="${escA(kind)}">🔁 עוד סיבוב</button><button class="btn ghost" data-go="${backTarget}">חזרה</button></div>
    </div></div></div>`;
  }
  const ex=DRILL.list[DRILL.idx];
  return `<div class="page"><div class="chat-summary">
    <div class="page-head"><button class="back" data-go="${backTarget}" aria-label="חזרה">→</button><div><h1 class="page-title">${meta.icon} ${esc(meta.title)}</h1><div class="page-sub" style="margin:0">${DRILL.idx+1} מתוך ${DRILL.list.length} · ${DRILL.correct} נכונות</div></div></div>
    ${corePillar?`<div class="card flat" style="margin-bottom:10px;padding:10px 12px;border-color:rgba(96,165,250,.35)"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span class="tiny">💡 <b>${esc(corePillar.rule.short)}</b></span><button type="button" class="btn xs ghost" data-act="rule" data-rule="${escA(corePillar.id)}">📘 הכלל המלא</button></div></div>`:''}
    <div id="ex-host"></div>
  </div></div>`;
}
function mountDrill(){
  if(!DRILL||!$('#ex-host')) return;
  const ex=DRILL.list[DRILL.idx];
  if(!ex) return;
  mountExercise($('#ex-host'),ex,{scope:'drill',index:DRILL.idx,total:DRILL.list.length});
}
function nextDrill(){
  if(!DRILL) return;
  DRILL.idx++; save(); render();
}

/* ================= 3D flashcards & memory card matching module ================= */
const CARDS_STATE = {
  mode: 'flip', // 'flip' | 'match'
  unitFilter: 'all',
  deck: [],
  index: 0,
  flipped: false,
  timerSeconds: 10, // 0 = off, 5, 10, 15
  timeLeft: 10,
  timerInterval: null,
  sessionSeconds: 0,
  sessionInterval: null,
  autoPlay: false,
  autoPlayTimer: null,
  autoSpeak: true,
  hintVisible: false,
  starredKeys: new Set(),
  stats: { again: 0, hard: 0, good: 0, easy: 0, reviewed: 0 },
  match: {
    tiles: [],
    selected: [],
    moves: 0,
    matches: 0,
    totalPairs: 6,
    startTime: 0,
    elapsedMs: 0,
    timerInterval: null,
    combo: 0,
    maxCombo: 0,
    isBusy: false,
    finished: false,
    bestTimeMs: null
  }
};

function playCardAudio(kind){
  if(S.settings && !S.settings.sound) return;
  try{
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state === 'suspended') AC.resume();
    const t = AC.currentTime;
    if(kind==='flip'){
      const o=AC.createOscillator(), g=AC.createGain();
      o.frequency.setValueAtTime(320, t);
      o.frequency.exponentialRampToValueAtTime(560, t+0.06);
      g.gain.setValueAtTime(0.04, t);
      g.gain.exponentialRampToValueAtTime(0.001, t+0.07);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t+0.07);
    } else if(kind==='match'){
      [[523.25, 0], [659.25, 0.08], [783.99, 0.16]].forEach(([f, d]) => {
        const o=AC.createOscillator(), g=AC.createGain();
        o.type='sine'; o.frequency.value=f;
        g.gain.setValueAtTime(0.05, t+d);
        g.gain.exponentialRampToValueAtTime(0.001, t+d+0.22);
        o.connect(g); g.connect(AC.destination);
        o.start(t+d); o.stop(t+d+0.24);
      });
    } else if(kind==='wrong'){
      const o=AC.createOscillator(), g=AC.createGain();
      o.type='triangle'; o.frequency.setValueAtTime(180, t);
      o.frequency.linearRampToValueAtTime(130, t+0.16);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t+0.18);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t+0.18);
    } else if(kind==='combo'){
      [[587.33, 0], [739.99, 0.07], [880, 0.14], [1046.5, 0.21]].forEach(([f, d]) => {
        const o=AC.createOscillator(), g=AC.createGain();
        o.type='sine'; o.frequency.value=f;
        g.gain.setValueAtTime(0.06, t+d);
        g.gain.exponentialRampToValueAtTime(0.001, t+d+0.2);
        o.connect(g); g.connect(AC.destination);
        o.start(t+d); o.stop(t+d+0.22);
      });
    } else if(kind==='victory'){
      [[523.25,0],[659.25,.1],[783.99,.2],[1046.5,.32]].forEach(([f,d])=>{
        const o=AC.createOscillator(), g=AC.createGain();
        o.type='triangle'; o.frequency.value=f;
        g.gain.setValueAtTime(0.07, t+d);
        g.gain.exponentialRampToValueAtTime(0.001, t+d+0.35);
        o.connect(g); g.connect(AC.destination);
        o.start(t+d); o.stop(t+d+0.38);
      });
    }
  }catch(e){}
}

function loadStarredCards(){
  if(Array.isArray(S.starredCards)){
    CARDS_STATE.starredKeys = new Set(S.starredCards);
  }
}

function saveStarredCards(){
  S.starredCards = Array.from(CARDS_STATE.starredKeys);
  save();
}

function getCardsDeck(unitFilter){
  const pool = [];
  UNITS.forEach(u => {
    if(unitFilter !== 'all' && unitFilter !== 'starred' && u.id !== unitFilter) return;
    (u.words || []).forEach(w => {
      const key = String(w.en || '').toLowerCase();
      if(unitFilter === 'starred' && !CARDS_STATE.starredKeys.has(key)) return;
      pool.push({
        ...w,
        key,
        unitId: u.id,
        unitTitle: u.title,
        unitHe: u.he,
        unitIcon: u.icon
      });
    });
  });
  return pool;
}

function initCards(unitFilter, mode){
  loadStarredCards();
  if(unitFilter !== undefined) CARDS_STATE.unitFilter = unitFilter;
  if(mode !== undefined) CARDS_STATE.mode = mode;
  CARDS_STATE.deck = shuffle(getCardsDeck(CARDS_STATE.unitFilter));
  CARDS_STATE.index = 0;
  CARDS_STATE.flipped = false;
  CARDS_STATE.hintVisible = false;
  CARDS_STATE.timeLeft = CARDS_STATE.timerSeconds;
  CARDS_STATE.stats = { again: 0, hard: 0, good: 0, easy: 0, reviewed: 0 };
  
  if(CARDS_STATE.mode === 'match'){
    initMatchGame(CARDS_STATE.unitFilter);
  } else {
    startCardsSessionTimer();
    restartCardTimer();
    if(CARDS_STATE.autoSpeak && CARDS_STATE.deck.length > 0){
      setTimeout(()=>{ if(CARDS_STATE.deck[0]) speak(CARDS_STATE.deck[0].en); }, 350);
    }
  }
}

function cleanupCardsTimers(){
  if(CARDS_STATE.timerInterval){ clearInterval(CARDS_STATE.timerInterval); CARDS_STATE.timerInterval = null; }
  if(CARDS_STATE.sessionInterval){ clearInterval(CARDS_STATE.sessionInterval); CARDS_STATE.sessionInterval = null; }
  if(CARDS_STATE.autoPlayTimer){ clearTimeout(CARDS_STATE.autoPlayTimer); CARDS_STATE.autoPlayTimer = null; }
  if(CARDS_STATE.match.timerInterval){ clearInterval(CARDS_STATE.match.timerInterval); CARDS_STATE.match.timerInterval = null; }
}

function startCardsSessionTimer(){
  if(CARDS_STATE.sessionInterval) clearInterval(CARDS_STATE.sessionInterval);
  CARDS_STATE.sessionInterval = setInterval(()=>{
    CARDS_STATE.sessionSeconds++;
    const el = $('#cards-session-time');
    if(el) el.textContent = formatCardsSec(CARDS_STATE.sessionSeconds);
  }, 1000);
}

function formatCardsSec(totalSec){
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m<10?'0':''}${m}:${s<10?'0':''}${s}`;
}

function restartCardTimer(){
  if(CARDS_STATE.timerInterval){ clearInterval(CARDS_STATE.timerInterval); CARDS_STATE.timerInterval = null; }
  if(CARDS_STATE.autoPlayTimer){ clearTimeout(CARDS_STATE.autoPlayTimer); CARDS_STATE.autoPlayTimer = null; }
  
  if(CARDS_STATE.timerSeconds <= 0){
    const bar = $('#flashcard-timer-fill');
    if(bar) bar.style.width = '0%';
    const txt = $('#card-timer-num');
    if(txt) txt.textContent = 'חופשי';
    return;
  }
  
  CARDS_STATE.timeLeft = CARDS_STATE.timerSeconds;
  updateTimerUI();
  
  const stepMs = 100;
  CARDS_STATE.timerInterval = setInterval(()=>{
    if(CARDS_STATE.flipped){
      clearInterval(CARDS_STATE.timerInterval);
      CARDS_STATE.timerInterval = null;
      return;
    }
    CARDS_STATE.timeLeft -= (stepMs / 1000);
    if(CARDS_STATE.timeLeft <= 0){
      CARDS_STATE.timeLeft = 0;
      updateTimerUI();
      clearInterval(CARDS_STATE.timerInterval);
      CARDS_STATE.timerInterval = null;
      // Auto flip on timeout
      flipCurrentCard(true);
    } else {
      updateTimerUI();
    }
  }, stepMs);
  
  if(CARDS_STATE.autoPlay && !CARDS_STATE.flipped){
    CARDS_STATE.autoPlayTimer = setTimeout(()=>{
      if(!CARDS_STATE.flipped) flipCurrentCard();
    }, 4000);
  }
}

function updateTimerUI(){
  const bar = $('#flashcard-timer-fill');
  const txt = $('#card-timer-num');
  if(bar && CARDS_STATE.timerSeconds > 0){
    const pct = Math.max(0, Math.min(100, (CARDS_STATE.timeLeft / CARDS_STATE.timerSeconds) * 100));
    bar.style.width = `${pct}%`;
  }
  if(txt){
    txt.textContent = `${Math.ceil(CARDS_STATE.timeLeft)}s`;
  }
}

function flipCurrentCard(isTimeout = false){
  const cardEl = $('#active-flashcard');
  if(!cardEl) return;
  CARDS_STATE.flipped = !CARDS_STATE.flipped;
  cardEl.classList.toggle('flipped', CARDS_STATE.flipped);
  playCardAudio('flip');
  
  if(isTimeout){
    cardEl.style.animation = 'shake .4s ease';
    setTimeout(()=>{ if(cardEl) cardEl.style.animation = ''; }, 450);
  }
  
  if(CARDS_STATE.flipped){
    if(CARDS_STATE.timerInterval){ clearInterval(CARDS_STATE.timerInterval); CARDS_STATE.timerInterval = null; }
    if(CARDS_STATE.autoPlay){
      CARDS_STATE.autoPlayTimer = setTimeout(()=>{
        rateCurrentCard('good');
      }, 3500);
    }
  } else {
    restartCardTimer();
    if(CARDS_STATE.autoSpeak){
      const card = CARDS_STATE.deck[CARDS_STATE.index];
      if(card) speak(card.en);
    }
  }
}

function rateCurrentCard(grade){
  if(CARDS_STATE.deck.length === 0) return;
  const card = CARDS_STATE.deck[CARDS_STATE.index];
  CARDS_STATE.stats[grade] = (CARDS_STATE.stats[grade] || 0) + 1;
  CARDS_STATE.stats.reviewed++;
  
  const key = card.key;
  S.words[key] = S.words[key] || { box: 0, due: Date.now(), seen: 0, correct: 0, wrong: 0, last: Date.now(), key, en: card.en, he: card.he };
  S.words[key].seen++;
  S.words[key].last = Date.now();
  
  if(grade === 'easy'){
    S.words[key].box = Math.min(5, (S.words[key].box || 0) + 2);
    S.words[key].correct++;
    addXp(5);
    confetti(12);
  } else if(grade === 'good'){
    S.words[key].box = Math.min(5, (S.words[key].box || 0) + 1);
    S.words[key].correct++;
    addXp(3);
  } else if(grade === 'hard'){
    S.words[key].box = Math.max(1, (S.words[key].box || 0));
    S.words[key].correct++;
    addXp(1);
  } else if(grade === 'again'){
    S.words[key].box = 0;
    S.words[key].wrong++;
    // Re-queue card to end of deck so it repeats
    CARDS_STATE.deck.push(card);
  }
  save();
  
  // Advance to next card
  CARDS_STATE.index++;
  CARDS_STATE.flipped = false;
  CARDS_STATE.hintVisible = false;
  
  renderCardsPage();
  if(CARDS_STATE.autoSpeak && CARDS_STATE.index < CARDS_STATE.deck.length){
    setTimeout(()=>{
      const nextCard = CARDS_STATE.deck[CARDS_STATE.index];
      if(nextCard) speak(nextCard.en);
    }, 250);
  }
}

function navigateCard(step){
  if(CARDS_STATE.deck.length === 0) return;
  CARDS_STATE.index = (CARDS_STATE.index + step + CARDS_STATE.deck.length) % CARDS_STATE.deck.length;
  CARDS_STATE.flipped = false;
  CARDS_STATE.hintVisible = false;
  renderCardsPage();
  if(CARDS_STATE.autoSpeak){
    const card = CARDS_STATE.deck[CARDS_STATE.index];
    if(card) speak(card.en);
  }
}

function toggleCardStar(key){
  if(CARDS_STATE.starredKeys.has(key)){
    CARDS_STATE.starredKeys.delete(key);
    toast('⭐ הוסר מהכרטיסיות המסומנות');
  } else {
    CARDS_STATE.starredKeys.add(key);
    toast('⭐ נוסף לכרטיסיות המסומנות');
  }
  saveStarredCards();
  const starBtn = $(`[data-act="card-star"][data-key="${escA(key)}"]`);
  if(starBtn) starBtn.classList.toggle('active', CARDS_STATE.starredKeys.has(key));
}

function toggleCardHint(){
  CARDS_STATE.hintVisible = !CARDS_STATE.hintVisible;
  const hintEl = $('#card-hint-box');
  if(hintEl) hintEl.classList.toggle('hide', !CARDS_STATE.hintVisible);
}

function cycleCardTimer(){
  const durs = [10, 15, 5, 0];
  const currIdx = durs.indexOf(CARDS_STATE.timerSeconds);
  CARDS_STATE.timerSeconds = durs[(currIdx + 1) % durs.length];
  toast(`⏱️ טיימר כרטיס: ${CARDS_STATE.timerSeconds ? CARDS_STATE.timerSeconds + ' שניות' : 'ללא טיימר'}`);
  restartCardTimer();
  renderCardsPage();
}

function toggleAutoPlay(){
  CARDS_STATE.autoPlay = !CARDS_STATE.autoPlay;
  toast(CARDS_STATE.autoPlay ? '▶️ ניגון אוטומטי הופעל' : '⏸️ ניגון אוטומטי הופסק');
  restartCardTimer();
  renderCardsPage();
}

function toggleAutoSpeak(){
  CARDS_STATE.autoSpeak = !CARDS_STATE.autoSpeak;
  toast(CARDS_STATE.autoSpeak ? '🔊 הקראה אוטומטית פעילה' : '🔇 הקראה אוטומטית כבויה');
  renderCardsPage();
}

/* ================= Speed Match Memory Game ================= */
function initMatchGame(unitFilter){
  cleanupCardsTimers();
  const pool = getCardsDeck(unitFilter || CARDS_STATE.unitFilter);
  const selectedWords = shuffle(pool).slice(0, 6);
  
  const tiles = [];
  selectedWords.forEach((w, idx) => {
    tiles.push({
      id: `en-${idx}`,
      pairId: idx,
      text: w.en,
      sub: showWordPron() ? (w.pron || '') : '',
      isTarget: true,
      flipped: false,
      matched: false,
      mismatch: false
    });
    tiles.push({
      id: `he-${idx}`,
      pairId: idx,
      text: w.he,
      sub: '',
      isTarget: false,
      flipped: false,
      matched: false,
      mismatch: false
    });
  });
  
  CARDS_STATE.match = {
    tiles: shuffle(tiles),
    selected: [],
    moves: 0,
    matches: 0,
    totalPairs: selectedWords.length,
    startTime: Date.now(),
    elapsedMs: 0,
    timerInterval: null,
    combo: 0,
    maxCombo: 0,
    isBusy: false,
    finished: false,
    bestTimeMs: S.matchBestTime || null
  };
  
  CARDS_STATE.match.timerInterval = setInterval(()=>{
    if(CARDS_STATE.match.finished) return;
    CARDS_STATE.match.elapsedMs = Date.now() - CARDS_STATE.match.startTime;
    const el = $('#match-timer');
    if(el) el.textContent = formatMatchTimer(CARDS_STATE.match.elapsedMs);
  }, 100);
}

function formatMatchTimer(ms){
  const totalSec = Math.floor(ms / 1000);
  const tenths = Math.floor((ms % 1000) / 100);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m<10?'0':''}${m}:${s<10?'0':''}${s}.${tenths}`;
}

function handleMatchTileClick(index){
  const m = CARDS_STATE.match;
  if(m.isBusy || m.finished) return;
  const tile = m.tiles[index];
  if(!tile || tile.flipped || tile.matched) return;
  
  tile.flipped = true;
  playCardAudio('flip');
  m.selected.push(index);
  updateMatchGridUI();
  
  if(m.selected.length === 2){
    m.moves++;
    const [idx1, idx2] = m.selected;
    const tile1 = m.tiles[idx1];
    const tile2 = m.tiles[idx2];
    
    if(tile1.pairId === tile2.pairId){
      // Correct Match!
      tile1.matched = true;
      tile2.matched = true;
      m.matches++;
      m.combo++;
      if(m.combo > m.maxCombo) m.maxCombo = m.combo;
      m.selected = [];
      
      if(m.combo > 1){
        playCardAudio('combo');
        toast(`🔥 קומבו x${m.combo}!`);
      } else {
        playCardAudio('match');
      }
      
      if(m.matches === m.totalPairs){
        // Game complete!
        m.finished = true;
        clearInterval(m.timerInterval);
        playCardAudio('victory');
        confetti(35);
        addXp(25);
        if(!m.bestTimeMs || m.elapsedMs < m.bestTimeMs){
          m.bestTimeMs = m.elapsedMs;
          S.matchBestTime = m.bestTimeMs;
          save();
        }
      }
      updateMatchGridUI();
    } else {
      // Mismatch
      m.isBusy = true;
      m.combo = 0;
      playCardAudio('wrong');
      tile1.mismatch = true;
      tile2.mismatch = true;
      updateMatchGridUI();
      
      setTimeout(()=>{
        tile1.flipped = false;
        tile2.flipped = false;
        tile1.mismatch = false;
        tile2.mismatch = false;
        m.selected = [];
        m.isBusy = false;
        updateMatchGridUI();
      }, 750);
    }
  }
}

function updateMatchGridUI(){
  const host = $('#cards-main-view');
  if(!host) return;
  if(CARDS_STATE.mode === 'match'){
    host.innerHTML = matchGameHTML();
  }
}

function pageMemoryCards(subroute){
  if(subroute === 'match') CARDS_STATE.mode = 'match';
  else if(subroute === 'flip') CARDS_STATE.mode = 'flip';
  
  const hash = location.hash;
  if(hash.includes('unit=')){
    const uMatch = hash.match(/unit=([^&]+)/);
    if(uMatch && uMatch[1]) CARDS_STATE.unitFilter = uMatch[1];
  }
  
  if(!CARDS_STATE.deck.length && CARDS_STATE.mode === 'flip'){
    initCards(CARDS_STATE.unitFilter, CARDS_STATE.mode);
  } else if(!CARDS_STATE.match.tiles.length && CARDS_STATE.mode === 'match'){
    initMatchGame(CARDS_STATE.unitFilter);
  }
  
  const isSpanish = CURRENT_UI_LANGUAGE === 'es';
  const isFrench = CURRENT_LEARNER_PROFILE.learningLanguage === 'French';
  const title = isSpanish ? 'Tarjetas de Memoria 3D' : isFrench ? 'כרטיסי זיכרון בצרפתית' : 'כרטיסי זיכרון תלת-ממדיים';
  
  return `<div class="page">
    <div class="cards-container">
      <div class="page-head" style="margin-bottom:0">
        <button class="back" data-go="#/review" aria-label="חזרה">→</button>
        <div>
          <h1 class="page-title">🃏 ${esc(title)}</h1>
          <p class="page-sub" style="margin:0">כרטיסיות מסתובבות ב-3D, טיימר מהיר ומשחק התאמה לכל הרמות</p>
        </div>
      </div>
      
      <!-- Top Toolbar -->
      <div class="cards-toolbar">
        <div class="cards-mode-pills">
          <button class="mode-pill ${CARDS_STATE.mode==='flip'?'active':''}" data-act="card-mode-switch" data-mode="flip">
            🗂️ כרטיסיות 3D
          </button>
          <button class="mode-pill ${CARDS_STATE.mode==='match'?'active':''}" data-act="card-mode-switch" data-mode="match">
            ⏱️ משחק התאמה
          </button>
        </div>
        
        <div class="cards-controls">
          <!-- Unit Filter -->
          <select id="card-unit-select" class="txt sm" data-act="card-unit-filter" style="font-weight:700;border-radius:10px;padding:6px 10px;background:#0c1624">
            <option value="all" ${CARDS_STATE.unitFilter==='all'?'selected':''}>🌟 כל היחידות (${ALL_WORD_LIST.length})</option>
            ${UNITS.map(u=>`<option value="${u.id}" ${CARDS_STATE.unitFilter===u.id?'selected':''}>${u.icon} ${u.he} (${u.words.length})</option>`).join('')}
            <option value="starred" ${CARDS_STATE.unitFilter==='starred'?'selected':''}>⭐ מסומנים (${CARDS_STATE.starredKeys.size})</option>
          </select>
          
          ${CARDS_STATE.mode==='flip'?`
            <button class="btn xs ghost" data-act="card-timer-cycle" title="שנה טיימר">
              ⏱️ <span id="card-timer-label">${CARDS_STATE.timerSeconds?CARDS_STATE.timerSeconds+'s':'חופשי'}</span>
            </button>
            <button class="btn xs ${CARDS_STATE.autoPlay?'primary':'ghost'}" data-act="card-autoplay-toggle" title="ניגון אוטומטי">
              ${CARDS_STATE.autoPlay?'⏸️ עוצר':'▶️ אוטומטי'}
            </button>
            <button class="btn xs ${CARDS_STATE.autoSpeak?'primary':'ghost'}" data-act="card-autospeak-toggle" title="הקראה אוטומטית">
              ${CARDS_STATE.autoSpeak?'🔊':'🔇'}
            </button>
            <button class="btn xs ghost" data-act="card-shuffle" title="ערבב כרטיסים">🔀</button>
          `:`
            <button class="btn xs ghost" data-act="match-restart">🔄 משחק חדש</button>
          `}
        </div>
      </div>
      
      <!-- Main Content Host -->
      <div id="cards-main-view">
        ${CARDS_STATE.mode === 'flip' ? flashcardViewHTML() : matchGameHTML()}
      </div>
      ${geminiNestedFor({moduleId:'cards', title:CURRENT_UI_LANGUAGE==='es'?'Tarjetas y memoria':'כרטיסיות וזיכרון', subtitle:CURRENT_UI_LANGUAGE==='es'?'Practica frases con las palabras de las tarjetas en una charla libre con Gemini':'תרגלו משפטים עם המילים מהכרטיסיות בשיחה חופשית עם ג׳מיני', words:ALL_WORD_LIST.slice(0,10).map(w=>w.en)})}
    </div>
  </div>`;
}

function flashcardViewHTML(){
  const deck = CARDS_STATE.deck;
  if(!deck.length){
    return `<div class="card center" style="padding:40px 20px">
      <div style="font-size:3rem">⭐</div>
      <h3 style="margin:12px 0 6px">אין כרטיסיות להצגה בסינון זה</h3>
      <p class="muted small">${CARDS_STATE.unitFilter==='starred'?'סמני כוכב על כרטיסיות כדי ליצור רשימת מילים אישית להתמקדות.':'בחרי יחידה אחרת או "כל היחידות".'}</p>
      <button class="btn primary" style="margin-top:14px" data-act="card-unit-filter-reset">הצג את כל היחידות</button>
    </div>`;
  }
  
  if(CARDS_STATE.index >= deck.length){
    const s = CARDS_STATE.stats;
    return `<div class="card center" style="padding:36px 20px">
      <div style="font-size:3.2rem">🏆</div>
      <h2 style="margin:10px 0 6px">סיימת את הסיבוב בהצלחה!</h2>
      <p class="muted small">תרגלת ${s.reviewed} כרטיסיות זיכרון בסיבוב זה.</p>
      
      <div class="grid four" style="margin:20px 0;gap:8px">
        <div class="stat-chip" style="text-align:center"><b>${s.easy}</b><span class="tiny muted" style="color:#86efac">קלות ⭐</span></div>
        <div class="stat-chip" style="text-align:center"><b>${s.good}</b><span class="tiny muted" style="color:#93c5fd">טובות 👍</span></div>
        <div class="stat-chip" style="text-align:center"><b>${s.hard}</b><span class="tiny muted" style="color:#fde047">קשות ⚡</span></div>
        <div class="stat-chip" style="text-align:center"><b>${s.again}</b><span class="tiny muted" style="color:#fca5a5">שוב 🔁</span></div>
      </div>
      
      <div class="row" style="justify-content:center;gap:10px">
        <button class="btn primary" data-act="card-restart">🔁 סיבוב חדש</button>
        <button class="btn ghost" data-act="card-mode-switch" data-mode="match">⏱️ לעבור למשחק זיכרון</button>
        <button class="btn ghost" data-go="#/review">לתפריט החזרות</button>
      </div>
    </div>`;
  }
  
  const card = deck[CARDS_STATE.index];
  const isStarred = CARDS_STATE.starredKeys.has(card.key);
  const cardPos = `${CARDS_STATE.index + 1} / ${deck.length}`;
  const highlightedEx = card.ex ? card.ex.replace(new RegExp(`\\b(${card.en})\\b`, 'gi'), '<mark>$1</mark>') : '';
  const firstLetter = card.en ? card.en[0].toUpperCase() : '';
  const hintText = `${card.en.length} אותיות · מתחילה באות "${firstLetter}"`;
  
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:0 6px;margin-bottom:8px">
      <span class="tiny muted">כרטיס <b>${cardPos}</b></span>
      <div class="row" style="gap:12px">
        <span class="tiny muted" id="cards-session-time">⏱️ ${formatCardsSec(CARDS_STATE.sessionSeconds)}</span>
        ${CARDS_STATE.timerSeconds > 0 ? `<span class="badge" id="card-timer-num" style="background:rgba(255,255,255,.08);font-family:monospace">${Math.ceil(CARDS_STATE.timeLeft)}s</span>` : ''}
      </div>
    </div>
    
    <div class="flashcard-stage">
      <div class="flashcard-3d ${CARDS_STATE.flipped?'flipped':''}" id="active-flashcard" data-act="card-flip">
        
        <!-- FRONT FACE -->
        <div class="flashcard-face flashcard-front">
          <div class="flashcard-timer-bar">
            <div class="flashcard-timer-fill" id="flashcard-timer-fill" style="width:${CARDS_STATE.timerSeconds>0?(CARDS_STATE.timeLeft/CARDS_STATE.timerSeconds)*100:0}%"></div>
          </div>
          
          <div class="flashcard-top-row">
            <span class="flashcard-badge">${card.unitIcon||'📚'} ${card.unitHe||card.unitTitle}</span>
            <div class="row" style="gap:4px">
              <button class="flashcard-star ${isStarred?'active':''}" data-act="card-star" data-key="${escA(card.key)}" title="סמן בכוכב">⭐</button>
            </div>
          </div>
          
          <div class="flashcard-body" data-no-translit>
            <div class="row" style="justify-content:center;gap:10px">
              <span class="flashcard-word">${card.en}</span>
              <button class="btn-voice sm" data-act="card-speak" data-word="${escA(card.en)}" title="השמעה" style="margin-top:4px">🔊</button>
            </div>
            ${targetTranslitHTML([card.en, card.ex].filter(Boolean).join(' '))}
            ${card.pron ? `<div class="flashcard-pron">[ ${card.pron} ]</div>` : ''}
            ${highlightedEx ? `<div class="flashcard-ex">${highlightedEx}</div>` : ''}
            <div id="card-hint-box" class="flashcard-hint-text ${CARDS_STATE.hintVisible?'':'hide'}">${hintText}</div>
          </div>
          
          <div>
            <div class="row" style="justify-content:space-between;align-items:center">
              <button class="btn xs ghost" data-act="card-hint">💡 רמז</button>
              <div class="flashcard-flip-prompt"><span>👆 לחצי כדי להפוך</span></div>
              <button class="btn xs ghost" data-act="card-flip">🔄 הפוך</button>
            </div>
          </div>
        </div>
        
        <!-- BACK FACE -->
        <div class="flashcard-face flashcard-back">
          <div class="flashcard-top-row">
            <span class="flashcard-badge" style="background:rgba(var(--primary-rgb),.2);color:var(--lime)">תרגום ופירוש</span>
            <button class="flashcard-star ${isStarred?'active':''}" data-act="card-star" data-key="${escA(card.key)}" title="סמן בכוכב">⭐</button>
          </div>
          
          <div class="flashcard-body" data-no-translit>
            <div class="row" style="justify-content:center;gap:8px">
              <span class="flashcard-word" style="background:none;-webkit-text-fill-color:initial;color:var(--lime);font-size:2.2rem">${card.he}</span>
              <button class="btn-voice sm" data-act="card-speak" data-word="${escA(card.en)}" title="השמעה">🔊</button>
            </div>
            ${card.pron ? `<div class="flashcard-pron">${card.en} · [ ${card.pron} ]</div>` : `<div class="flashcard-pron">${card.en}</div>`}
            ${card.exHe ? `<div class="flashcard-ex" style="border-color:rgba(var(--primary-rgb),.2)">${card.exHe}</div>` : ''}
          </div>
          
          <div>
            <div class="tiny muted" style="text-align:center;margin-bottom:4px">איך הרגשת עם המילה?</div>
            <div class="flashcard-rating-grid">
              <button class="btn-rate again" data-act="card-rate" data-grade="again">
                <span>🔴 שוב</span>
                <span class="rate-time">חוזר מיד</span>
              </button>
              <button class="btn-rate hard" data-act="card-rate" data-grade="hard">
                <span>🟡 קשה</span>
                <span class="rate-time">יום 1</span>
              </button>
              <button class="btn-rate good" data-act="card-rate" data-grade="good">
                <span>🟢 טוב</span>
                <span class="rate-time">3 ימים</span>
              </button>
              <button class="btn-rate easy" data-act="card-rate" data-grade="easy">
                <span>🌟 קל (+5 XP)</span>
                <span class="rate-time">יציב</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Bottom Deck Controls -->
    <div class="row" style="justify-content:space-between;align-items:center;margin-top:14px">
      <button class="btn ghost sm" data-act="card-prev" ${CARDS_STATE.index===0?'disabled':''}>⏮️ הקודם</button>
      <div class="tiny muted" style="direction:ltr;font-family:monospace">
        [Space] flip · [1-4] rate · [S] audio
      </div>
      <button class="btn ghost sm" data-act="card-next">הבא ⏭️</button>
    </div>
  `;
}

function matchGameHTML(){
  const m = CARDS_STATE.match;
  
  if(m.finished){
    const sec = (m.elapsedMs / 1000).toFixed(1);
    const stars = m.moves <= 9 ? '⭐⭐⭐' : m.moves <= 13 ? '⭐⭐' : '⭐';
    return `<div class="card center" style="padding:36px 20px">
      <div style="font-size:3.2rem">🎉</div>
      <h2 style="margin:10px 0 4px">ניצחון מעולה! כל הכבוד!</h2>
      <div style="font-size:1.8rem;margin:6px 0">${stars}</div>
      <p class="muted small">התאמת את כל הזוגות בזמן שיא!</p>
      
      <div class="grid three" style="margin:20px 0;gap:10px">
        <div class="stat-chip" style="text-align:center"><div class="tiny muted">זמן</div><b>${sec}s</b></div>
        <div class="stat-chip" style="text-align:center"><div class="tiny muted">מהלכים</div><b>${m.moves}</b></div>
        <div class="stat-chip" style="text-align:center"><div class="tiny muted">קומבו שיא</div><b>x${m.maxCombo}</b></div>
      </div>
      
      <div class="row" style="justify-content:center;gap:10px">
        <button class="btn primary" data-act="match-restart">🔄 שחק שוב עם מילים חדשות</button>
        <button class="btn ghost" data-act="card-mode-switch" data-mode="flip">🗂️ מעבר לכרטיסיות</button>
      </div>
    </div>`;
  }
  
  return `
    <div class="match-header" style="margin-bottom:14px">
      <div class="match-stat-item">
        <span>⏱️</span>
        <span id="match-timer" style="font-family:monospace;font-size:1.1rem;color:var(--lime)">${formatMatchTimer(m.elapsedMs)}</span>
      </div>
      <div class="match-stat-item">
        <span>🎯 זוגות:</span>
        <b>${m.matches} / ${m.totalPairs}</b>
      </div>
      <div class="match-stat-item">
        <span>👟 מהלכים:</span>
        <b>${m.moves}</b>
      </div>
      ${m.combo > 1 ? `<div class="tag lime">🔥 COMBO x${m.combo}!</div>` : ''}
    </div>
    
    <div class="match-grid">
      ${m.tiles.map((tile, idx) => `
        <div class="match-tile ${tile.flipped?'flipped':''} ${tile.matched?'matched':''} ${tile.mismatch?'mismatch':''}" data-act="match-tile-click" data-idx="${idx}">
          <div class="match-tile-inner">
            <div class="match-tile-front">🃏</div>
            <div class="match-tile-back" style="${tile.isTarget?'color:var(--lime)':''}">
              <div>
                <div style="font-size:.95rem;line-height:1.2">${tile.text}</div>
                ${tile.sub ? `<div class="tiny muted" style="margin-top:3px">${tile.sub}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderCardsPage(){
  const host = $('#cards-main-view');
  if(host){
    host.innerHTML = CARDS_STATE.mode === 'flip' ? flashcardViewHTML() : matchGameHTML();
    arEnhanceTranslit(host);
  } else {
    render();
  }
}

function mountCards(){
  startCardsSessionTimer();
  if(CARDS_STATE.mode === 'flip'){
    restartCardTimer();
  }
  if(!window.__CARDS_KEY_BOUND){
    window.__CARDS_KEY_BOUND = true;
    document.addEventListener('keydown', handleCardsKeydown);
  }
}

function handleCardsKeydown(e){
  if(location.hash !== '#/cards' && !location.hash.startsWith('#/cards/')) return;
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) return;
  
  if(CARDS_STATE.mode === 'flip'){
    if(e.code === 'Space' || e.key === 'Enter'){
      e.preventDefault();
      flipCurrentCard();
    } else if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){
      e.preventDefault();
      navigateCard(1);
    } else if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){
      e.preventDefault();
      navigateCard(-1);
    } else if(e.key === '1' && CARDS_STATE.flipped){
      e.preventDefault(); rateCurrentCard('again');
    } else if(e.key === '2' && CARDS_STATE.flipped){
      e.preventDefault(); rateCurrentCard('hard');
    } else if(e.key === '3' && CARDS_STATE.flipped){
      e.preventDefault(); rateCurrentCard('good');
    } else if(e.key === '4' && CARDS_STATE.flipped){
      e.preventDefault(); rateCurrentCard('easy');
    } else if(e.key === 's' || e.key === 'S' || e.key === 'ד'){
      e.preventDefault();
      const card = CARDS_STATE.deck[CARDS_STATE.index];
      if(card) speak(card.en);
    } else if(e.key === 'h' || e.key === 'H' || e.key === 'י'){
      e.preventDefault();
      toggleCardHint();
    }
  }
}

/* ================= speaking lab ================= */
const SPEAK_SENTENCES=[
  {en:'I am a dancer and I love music.',he:'אני רקדנית ואני אוהבת מוזיקה.'},
  {en:'Dana is my best friend.',he:'דנה היא החברה הכי טובה שלי.'},
  {en:'Is she your friend? Yes, she is.',he:'היא חברה שלך? כן, היא.'},
  {en:'I have a pink dress and new shoes.',he:'יש לי שמלה ורודה ונעליים חדשות.'},
  {en:'She has a camera and a phone.',he:'יש לה מצלמה וטלפון.'},
  {en:'We can dance together on the stage.',he:'אנחנו יכולות לרקוד ביחד על הבמה.'},
  {en:'I love dancing with my friends.',he:'אני אוהבת לרקוד עם החברות שלי.'},
  {en:'She practices every day after school.',he:'היא מתאמנת כל יום אחרי בית ספר.'},
  {en:'Where is the dance studio?',he:'איפה סטודיו הריקוד?'},
  {en:'The party is on Friday. Are you ready?',he:'המסיבה ביום שישי. את מוכנה?'}
];
const SPEAK_SENTENCES_BARRY = [
  {en:'I scored the winning goal in the final minute.',he:'הבקעתי את שער הניצחון בדקה האחרונה.'},
  {en:'Our team played in a huge football stadium.',he:'הקבוצה שלנו שיחקה באצטדיון כדורגל ענק.'},
  {en:'The cheetah is faster than any other land animal.',he:'הברדלס מהיר יותר מכל חיית יבשה אחרת.'},
  {en:'Peregrine falcons dive at incredible speeds.',he:'בזים נודדים צוללים במהירויות מדהימות.'},
  {en:'We are going to explore the active volcano next week.',he:'אנחנו הולכים לחקור את הר הגעש הפעיל בשבוע הבא.'},
  {en:'Scientists discovered ice on distant planets.',he:'מדענים גילו קרח בכוכבי לכת רחוקים.'},
  {en:'Gravity on the Moon is much weaker than on Earth.',he:'כוח הכבידה על הירח חלש בהרבה מאשר בכדור הארץ.'},
  {en:'Can you pass the ball to your teammate quickly?',he:'אתה יכול למסור את הכדור לחבר שלך לקבוצה במהירות?'}
];
const SPEAK_SENTENCES_MAAYAN = [
[
    {
      "en": "I am a young scientist and I love funny experiments.",
      "he": "אני מדענית צעירה ואני אוהבת ניסויים מצחיקים."
    },
    {
      "en": "The bottle is green and the bubbles are big.",
      "he": "הבקבוק ירוק והבועות גדולות."
    },
    {
      "en": "We mix water, soda and vinegar in the lab.",
      "he": "אנחנו מערבבים מים, סודה וחומץ במעבדה."
    },
    {
      "en": "The Moon was quiet and grey last night.",
      "he": "הירח היה שקט ואפור בלילה שעבר."
    },
    {
      "en": "Two astronauts were far from home.",
      "he": "שני אסטרונאוטים היו רחוקים מהבית."
    },
    {
      "en": "On Monday I read books about the stars.",
      "he": "ביום שני אני קוראת ספרים על הכוכבים."
    },
    {
      "en": "My rocket model is on the shelf, next to a star poster.",
      "he": "דגם הטיל שלי על המדף, ליד פוסטר של כוכבים."
    },
    {
      "en": "Plants need light and water to grow strong.",
      "he": "צמחים צריכים אור ומים כדי לגדול חזק."
    }
  ]
];
const SPEAK_SENTENCES_HADAR = [
  {en:'The Olympic sprinter broke the world record yesterday.',he:'האצן האולימפי שבר את שיא העולם אתמול.'},
  {en:'Marathon athletes need incredible stamina to finish the race.',he:'רצי מרתון צריכים סיבולת מדהימה כדי לסיים את המרוץ.'},
  {en:'The Mariana Trench is deeper than Mount Everest is tall.',he:'שקע מריאנה עמוק יותר מגובהו של הר האוורסט.'},
  {en:'Pistol shrimps create bubbles as hot as the sun.',he:'חסילוני אקדח מייצרים בועות חמות כמו השמש.'},
  {en:'Most active volcanoes on Earth lie under the ocean.',he:'רוב הרי הגעש הפעילים בכדור הארץ נמצאים מתחת לאוקיינוס.'},
  {en:'Space agencies are going to explore Jupiter’s icy moon Europa.',he:'סוכנויות חלל הולכות לחקור את אירופה, הירח הקפוא של צדק.'},
  {en:'Gravity keeps all the planets orbiting around the Sun.',he:'כוח הכבידה שומר את כל כוכבי הלכת במסלול סביב השמש.'},
  {en:'The human brain strengthens memory and reaction speed during sleep.',he:'המוח האנושי מחזק את הזיכרון ומהירות התגובה במהלך השינה.'}
];
function getProfileSpeakSentences(){
  const u = S.name || '';
  const id = CURRENT_LEARNER_PROFILE.id || '';
  const interests = CURRENT_LEARNER_PROFILE.interests || [];
  if(u==='הדר' || id==='HADAR') return SPEAK_SENTENCES_HADAR;
  if(u==='בארי' || id==='BARRY' || interests.includes('כדורגל')) return SPEAK_SENTENCES_BARRY;
  if(u==='מעיין' || id==='MAAYAN' || interests.includes('פוקימון')) return SPEAK_SENTENCES_MAAYAN;
  const unitSentences=UNITS.flatMap(u=>(u.words||[]).filter(w=>w.ex&&w.exHe).map(w=>({en:w.ex,he:w.exHe})));
  const adaptiveWords=(ensureAdaptiveState().lastBooster?.words||[]).filter(w=>w.ex&&w.exHe).map(w=>({en:w.ex,he:w.exHe}));
  const combined=[...adaptiveWords,...unitSentences];
  if(combined.length>=6 && (ACTIVE_CURRICULUM || CURRENT_UI_LANGUAGE!=='he' || CURRENT_LEARNER_PROFILE.learningLanguage!=='English')){
    return combined.slice(0,10);
  }
  return SPEAK_SENTENCES;
}











let SPEAK={idx:0,results:[],started:false,last:null};
function pageSpeak(){
  const sentences=getProfileSpeakSentences();
  const quietMode=noAudioModeOn();
  if(!SPEAK.started){
    return `<div class="page"><div class="page-head"><button class="back" data-go="#/review">→</button><div><h1 class="page-title">🎤 תרגול דיבור</h1></div></div>
      <div class="card center"><div style="font-size:2.6rem">🎤</div><h2 style="margin:6px 0">תרגול הגייה שוטפת</h2>
      <p class="muted small">${sentences.length} משפטים מתוך המסלול האישי שלך. הקשיבי, אמרי בקול, וקבלי ציון על מה שנקלט. הדפדפן צריך לאשר גישה למיקרופון.</p>
      <div class="fact" style="text-align:start;margin-top:12px">טיפ: לאט וברור מנצח מהר ומבולגן.</div>
      <div class="row" style="justify-content:center;margin-top:14px;flex-wrap:wrap">
        <button class="btn primary" data-act="speak-start">▶ להתחיל</button>
        <button class="btn ghost" data-act="toggle-no-audio">${quietMode?'🔊 הפעלת שמע והקלטה':'🔇 לא יכול/ה לשמוע או להקליט עכשיו'}</button>
      </div>
      ${quietMode?'<div class="no-audio-note" style="margin-top:12px">📝 מצב טקסט פעיל: במקום הקלטה תקבל/י את המשפט כתוב, תרגום, והקלדת התשובה.</div>':''}
    </div></div>`;
  }
  if(SPEAK.idx>=sentences.length){
    const avg=SPEAK.results.length?Math.round(SPEAK.results.reduce((a,b)=>a+b,0)/SPEAK.results.length):0;
    return `<div class="page"><div class="chat-summary"><div class="card result-hero">
      <div style="font-size:2.2rem">🎤</div><div class="result-score">${avg}%</div><h2>${avg>=80?'הגייה חזקה!':avg>=55?'יש בסיס טוב':'כל חזרה תשפר'}</h2>
      <p class="muted small">הציון מבוסס על הטקסט שהדפדפן זיהה. מיקרופון טוב ועוד חזרות יעשו את ההבדל.</p>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-act="speak-start">🔁 עוד סיבוב</button><button class="btn ghost" data-go="#/review">לתפריט</button></div>
    </div></div></div>`;
  }
  const s=sentences[SPEAK.idx];
  return `<div class="page"><div class="chat-summary">
    <div class="page-head"><button class="back" data-go="#/review">→</button><div><h1 class="page-title">🎤 תרגול דיבור</h1><div class="page-sub" style="margin:0">${SPEAK.idx+1} מתוך ${sentences.length}</div></div></div>
    <div class="ex-progress"><i style="width:${Math.round(SPEAK.idx/sentences.length*100)}%"></i></div>
    <div class="card">
      <div class="ex-sentence" style="font-size:1.1rem">${esc(s.en)}</div>
      <div class="small muted">${s.he}</div>
      <div class="row" style="margin-top:12px">
        ${quietMode?'':`<button class="btn ghost" data-say="${escA(s.en)}">🔊 שמעי</button><button class="btn primary" data-act="speak-mic">🎤 דברי</button>`}
        <button class="btn ghost" data-act="speak-next">דלג ←</button>
        <button class="btn sm ghost no-audio-toggle" data-act="toggle-no-audio">${quietMode?'🔊 הפעלת שמע והקלטה':'🔇 לא יכול/ה לשמוע או להקליט עכשיו'}</button>
      </div>
      ${quietMode?`<div class="speak-text-alt">
        <div class="tiny muted">📝 מצב טקסט — לא צריך לשמוע או להקליט. קרא/י את המשפט והקלד/י אותו בשפת הלימוד:</div>
        <div class="speak-alt-sentence" dir="ltr">${esc(s.en)}</div>
        <div class="small muted">${esc(s.he)}</div>
        <input class="txt" id="speak-type-input" placeholder="הקלד את המשפט כאן…" autocomplete="off" autocapitalize="off" spellcheck="false">
        <div class="row" style="margin-top:8px"><button class="btn primary" data-act="speak-type-check">✔ בדיקה</button></div>
      </div>` : ''}
      <div id="speak-result">${SPEAK.last?speakResultHTML(SPEAK.last):''}</div>
    </div>
  </div></div>`;
}
function similarity(a,b){
  const A=normEN(a).split(' ').filter(Boolean), B=normEN(b).split(' ').filter(Boolean);
  if(!B.length) return 0;
  let hit=0; const used=new Set();
  B.forEach(w=>{ const i=A.findIndex((x,j)=>!used.has(j)&&(x===w||lev(x,w)<=1)); if(i>=0){hit++;used.add(i);} });
  return Math.round(hit/B.length*100);
}
function speakResultHTML(r){
  return `<div class="fb ${r.score>=70?'ok':'info'}" style="margin-top:12px">
    <h4>${r.score>=85?'🎯 נשמע מעולה!':r.score>=65?'👏 קרוב מאוד!':'💪 עוד חזרה אחת'}</h4>
    <div class="small">מה שזוהה: <span class="en">${esc(r.heard||'—')}</span></div>
    <div class="bar" style="margin-top:8px"><i style="width:${r.score}%"></i></div>
    <div class="row" style="margin-top:10px"><button class="btn sm primary" data-act="speak-next">הבא ←</button><button class="btn sm ghost" data-act="speak-mic">נסי שוב</button></div>
  </div>`;
}
function startSpeak(){
  SPEAK={idx:0,results:[],started:true,last:null}; render();
}
function speakTypeCheck(){
  const input=$('#speak-type-input'); if(!input) return;
  const val=input.value||'';
  if(!val.trim()){ toast('כתוב/כתבי את המשפט קודם 🙂'); return; }
  const sentences=getProfileSpeakSentences();
  const s=sentences[SPEAK.idx]||SPEAK_SENTENCES[0];
  const score=similarity(val,s.en);
  SPEAK.last={heard:val,score}; SPEAK.results.push(score);
  S.stats.speak=(S.stats.speak||0)+1; S.stats.speakScore=(S.stats.speakScore||0)+score;
  markActive(); addXP(score>=70?6:2); checkBadges(); save();
  input.disabled=true;
  const box=$('#speak-result'); if(box) box.innerHTML=speakResultHTML(SPEAK.last);
  if(score>=70) beep(true);
}
function speakMic(){
  const box=$('#speak-result');
  if(RECOGNIZER){
    RECOGNIZER.stop();
    RECOGNIZER=null;
    if(box) box.innerHTML='<div class="fb info" style="margin-top:12px">ההקלטה הופסקה.</div>';
    return;
  }
  const sentences=getProfileSpeakSentences();
  const s=sentences[SPEAK.idx]||SPEAK_SENTENCES[0];
  if(box) box.innerHTML='<div class="fb info" style="margin-top:12px">🎧 מקשיבה… דברי עכשיו</div>';
  RECOGNIZER=listenOnce(learningSpeechLocale(),alts=>{
    const heard=alts[0]||'';
    const score=similarity(heard,s.en);
    SPEAK.last={heard,score}; SPEAK.results.push(score);
    S.stats.speak=(S.stats.speak||0)+1; S.stats.speakScore=(S.stats.speakScore||0)+score;
    markActive(); addXP(score>=70?6:2); checkBadges(); save();
    if(box) box.innerHTML=speakResultHTML(SPEAK.last);
    if(score>=70) beep(true);
  },err=>{
    const msg=microphoneErrorText(err);
    if(box) box.innerHTML=`<div class="fb no" style="margin-top:12px">${esc(msg)}<div class="row" style="margin-top:8px"><button class="btn sm ghost" data-act="speak-self">אמרתי את זה נכון</button><button class="btn sm ghost" data-act="speak-next">המשיכי ←</button></div></div>`;
  },()=>{ RECOGNIZER=null; });
}
function nextSpeak(){
  SPEAK.idx++; SPEAK.last=null; save(); render();
}

/* ================= stats ================= */
function pageNews(){
  setTimeout(mountNews, 0);
  return `
    <div class="page">
      <div class="card">
        <h3>📰 חדשות והיסטוריה</h3>
        <p class="small muted">Feed (Aviv-only private items).</p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin:8px 0">
          <input id="news-q" placeholder="search" value="${escA(NEWS_Q||'')}" style="flex:1;min-width:120px">
          <button class="btn sm" data-act="news-search">Search</button>
          <button class="btn sm ghost" data-act="news-interests">⚙ Interests</button>
        </div>
        <div id="news-list"><p class="small muted">Loading…</p></div>
    <p class="tiny muted" style="margin-top:8px">Build: ${APP_BUILD} · SW: ${APP_SW}</p>
      </div>
    </div>
  `;
}
async function mountNews(){
  const list=document.getElementById('news-list');
  if(!list) return;
  let articles=[];
  try { const r=await window.apiSync.newsFeed({q:NEWS_Q||'',source:NEWS_SRC||'',lang:NEWS_LANG||''}); articles=r.articles||[]; } catch(e){ articles=[]; }
  list.innerHTML = articles.map(a=>`
    <div class="card" style="margin:8px 0;padding:10px">
      <div style="font-weight:700">${esc(a.title)}</div>
      <div class="tiny muted">${esc(a.source?.platform||'')} · ${esc(a.source?.group||'')} · ${(a.date||'').slice(0,10)} ${(a.matchedInterests||[]).length? '· matches: '+esc((a.matchedInterests||[]).join(', ')):''}</div>
      <div class="small">${esc(a.summary||'')}</div>
      <div class="row" style="gap:6px;margin-top:6px">
        <button class="btn xs" data-act="news-open" data-id="${escA(a.id)}">Read</button>
        <button class="btn xs ghost" data-act="news-bookmark" data-id="${escA(a.id)}">${(a.bookmarkedBy||[]).includes((window.apiSync.user()||{}).id)?'★':'☆'}</button>
        <button class="btn xs ghost" data-act="news-markread" data-id="${escA(a.id)}">Mark read</button>
      </div>
    </div>
  `).join('') || '<p class="small muted">No articles yet.</p>';
}

async function openNewsReader(a){
  const orig = (a.body||[]).join('\n') || a.summary || '';
  const cacheKey = 'news-reader:'+a.id;
  let cache = {}; try { cache = JSON.parse(localStorage.getItem(cacheKey)||'{}'); } catch(e){}
  const langs = [{code:'orig',label:'Original'},{code:'en',label:'English'},{code:'he',label:'Hebrew'},{code:'fr',label:'French'},{code:'es',label:'Spanish'},{code:'ar',label:'Arabic'},{code:'de',label:'German'},{code:'ru',label:'Russian'},{code:'it',label:'Italian'},{code:'pt',label:'Portuguese'},{code:'nl',label:'Dutch'},{code:'pl',label:'Polish'},{code:'tr',label:'Turkish'},{code:'ja',label:'Japanese'},{code:'ko',label:'Korean'},{code:'zh-CN',label:'Chinese (Simplified)'},{code:'hi',label:'Hindi'},{code:'bn',label:'Bengali'},{code:'th',label:'Thai'},{code:'vi',label:'Vietnamese'},{code:'id',label:'Indonesian'},{code:'ms',label:'Malay'},{code:'sv',label:'Swedish'},{code:'no',label:'Norwegian'},{code:'da',label:'Danish'},{code:'fi',label:'Finnish'},{code:'cs',label:'Czech'},{code:'ro',label:'Romanian'},{code:'hu',label:'Hungarian'},{code:'el',label:'Greek'},{code:'uk',label:'Ukrainian'},{code:'fa',label:'Persian'}];
  let selected = cache.lang || 'orig';
  let showOrig = cache.showOrig !== false;
  let showTrans = cache.showTrans !== false;
  let tls = {enabled:true,scope:'nonlatin',position:'under',systems:['he','ar','ru','el']};
  try { const loc=JSON.parse(localStorage.getItem('news.interests.local')||'null'); if(loc&&loc.transliteration) tls=Object.assign(tls,loc.transliteration); } catch(e){}
  try { if(window.apiSync?.newsInterestsGet){ const r=await window.apiSync.newsInterestsGet(); if(r&&r.transliteration) tls=Object.assign(tls,r.transliteration); } } catch(e){}
  let showTranslit = cache.showTranslit !== false && tls.enabled !== false;
  const box = document.createElement('div');
  box.innerHTML = '<button class="x" data-close>✕</button><h3>'+esc(a.title)+'</h3>'
    + '<div class="small muted">'+esc((a.source?.platform||'')+' · '+(a.source?.group||''))+'</div>'
    + '<div class="row" style="gap:6px;margin:8px 0;flex-wrap:wrap">'
    + '<label class="small">Language: <select id="nr-lang">'+langs.map(l=>'<option value="'+l.code+'">'+l.label+'</option>').join('')+'</select></label>'
    + '<label class="small"><input type="checkbox" id="nr-orig" checked> Original</label>'
    + '<label class="small"><input type="checkbox" id="nr-trans" checked> Translation</label>'
    + '<label class="small"><input type="checkbox" id="nr-translit" checked> Transliteration</label>'
    + '</div>'
    + '<div id="nr-body" style="white-space:pre-wrap;margin-top:8px"></div>'
    + '<div class="row" style="gap:8px;margin-top:10px">'
    + '<button class="btn sm" id="nr-play">🔊 Play</button>'
    + '<button class="btn sm ghost" id="nr-stop">⏹ Stop</button>'
    + '<a class="btn sm ghost" href="'+escA(a.source?.url||'#')+'" target="_blank" rel="noopener">Source</a>'
    + '</div>';
  openModal(box.innerHTML);
  const modal = document.querySelector('.modal, .overlay, [role="dialog"]') || document.body;
  const langSel = document.getElementById('nr-lang');
  const cbOrig = document.getElementById('nr-orig');
  const cbTrans = document.getElementById('nr-trans');
  const cbTranslit = document.getElementById('nr-translit');
  const bodyEl = document.getElementById('nr-body');
  if (langSel) langSel.value = selected;
  if (cbOrig) cbOrig.checked = showOrig;
  if (cbTrans) cbTrans.checked = showTrans;
  if (cbTranslit) cbTranslit.checked = showTranslit;

  function transliterate(text, toScript) {
    // Simple phonetic transliteration Latin->Hebrew for short words; for Hebrew/Arabic->Latin use a basic map.
    const heToLat = {'א':'a','ב':'b','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'k','ך':'k','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'a','פ':'p','ף':'f','צ':'ts','ץ':'ts','ק':'k','ר':'r','ש':'sh','ת':'t'};
    const arToLat = {'ا':'a','ب':'b','ت':'t','ث':'th','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y'};
    const ruToLat = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya','А':'A','Б':'B','В':'V','Г':'G','Д':'D','Е':'E','Ё':'Yo','Ж':'Zh','З':'Z','И':'I','Й':'Y','К':'K','Л':'L','М':'M','Н':'N','О':'O','П':'P','Р':'R','С':'S','Т':'T','У':'U','Ф':'F','Х':'Kh','Ц':'Ts','Ч':'Ch','Ш':'Sh','Щ':'Shch','Ъ':'','Ы':'Y','Ь':'','Э':'E','Ю':'Yu','Я':'Ya'};
    const elToLat = {'α':'a','β':'b','γ':'g','δ':'d','ε':'e','ζ':'z','η':'i','θ':'th','ι':'i','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','τ':'t','υ':'y','φ':'ph','χ':'ch','ψ':'ps','ω':'o','Α':'A','Β':'B','Γ':'G','Δ':'D','Ε':'E','Ζ':'Z','Η':'I','Θ':'Th','Ι':'I','Κ':'K','Λ':'L','Μ':'M','Ν':'N','Ξ':'X','Ο':'O','Π':'P','Ρ':'R','Σ':'S','Τ':'T','Υ':'Y','Φ':'Ph','Χ':'Ch','Ψ':'Ps','Ω':'O'};
    let out = '';
    for (const ch of text) {
      if (toScript === 'lat') {
        if (heToLat[ch]) out += heToLat[ch];
        else if (arToLat[ch]) out += arToLat[ch];
        else if (ruToLat[ch]) out += ruToLat[ch];
        else if (elToLat[ch]) out += elToLat[ch];
        else out += ch;
      } else {
        out += ch;
      }
    }
    return out;
  }

  async function renderBody() {
    selected = langSel ? langSel.value : selected;
    showOrig = cbOrig ? cbOrig.checked : showOrig;
    showTrans = cbTrans ? cbTrans.checked : showTrans;
    showTranslit = cbTranslit ? cbTranslit.checked : showTranslit;
    cache.lang = selected; cache.showOrig = showOrig; cache.showTrans = showTrans; cache.showTranslit = showTranslit;
    try { localStorage.setItem(cacheKey, JSON.stringify(cache)); } catch(e){}
    let html = '';
    if (showOrig && selected === 'orig') {
      html += '<div><b>Original:</b><br>'+esc(orig)+'</div>';
    }
    if (showOrig && selected !== 'orig') {
      html += '<div><b>Original:</b><br>'+esc(orig)+'</div>';
    }
    let translated = '';
    if (selected !== 'orig' && showTrans) {
      if (cache['t_'+selected]) translated = cache['t_'+selected];
      else {
        try {
          const rr = await fetch('/api/ai/translate-text', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:orig.slice(0,4000),targetLang:selected,sourceLang:'auto'})});
          const jj = await rr.json();
          translated = jj.translated || '';
          cache['t_'+selected] = translated;
          try { localStorage.setItem(cacheKey, JSON.stringify(cache)); } catch(e){}
        } catch(e) { translated = ''; }
      }
      html += '<div style="margin-top:8px"><b>Translation ('+selected+'):</b><br>'+esc(translated)+'</div>';
    }
    if (showTranslit) {
      const src = (selected !== 'orig' && translated) ? translated : orig;
      const tl = translitToLatin(src);
      if (tl && tl !== src) html += '<div style="margin-top:8px" dir="ltr"><b>Transliteration:</b><br>'+esc(tl)+'</div>';
    }
    if (bodyEl) bodyEl.innerHTML = html || '<span class="muted">Nothing to show.</span>';
  }

  if (langSel) langSel.addEventListener('change', renderBody);
  if (cbOrig) cbOrig.addEventListener('change', renderBody);
  if (cbTrans) cbTrans.addEventListener('change', renderBody);
  if (cbTranslit) cbTranslit.addEventListener('change', renderBody);
  const playBtn = document.getElementById('nr-play');
  const stopBtn = document.getElementById('nr-stop');
  if (playBtn) playBtn.addEventListener('click', () => {
    const txt = (bodyEl ? (bodyEl.innerText || bodyEl.textContent || '') : orig).trim();
    const locale = (langSel && langSel.value && langSel.value !== 'orig') ? langSel.value : 'en';
    if (!txt) return;
    if (typeof stopSpeaking === 'function') stopSpeaking();
    if (typeof speak === 'function') speak(txt, undefined, { locale });
  });
  if (stopBtn) stopBtn.addEventListener('click', () => { if (typeof stopSpeaking === 'function') stopSpeaking(); });
  renderBody();
}
const NEWS_LANGS = [{code:'en',label:'English'},{code:'he',label:'Hebrew'},{code:'fr',label:'French'},{code:'es',label:'Spanish'},{code:'ar',label:'Arabic'},{code:'de',label:'German'},{code:'ru',label:'Russian'},{code:'it',label:'Italian'},{code:'pt',label:'Portuguese'},{code:'nl',label:'Dutch'},{code:'pl',label:'Polish'},{code:'tr',label:'Turkish'},{code:'ja',label:'Japanese'},{code:'ko',label:'Korean'},{code:'zh-CN',label:'Chinese (Simplified)'},{code:'hi',label:'Hindi'},{code:'bn',label:'Bengali'},{code:'th',label:'Thai'},{code:'vi',label:'Vietnamese'},{code:'id',label:'Indonesian'},{code:'ms',label:'Malay'},{code:'sv',label:'Swedish'},{code:'no',label:'Norwegian'},{code:'da',label:'Danish'},{code:'fi',label:'Finnish'},{code:'cs',label:'Czech'},{code:'ro',label:'Romanian'},{code:'hu',label:'Hungarian'},{code:'el',label:'Greek'},{code:'uk',label:'Ukrainian'},{code:'fa',label:'Persian'}];
function translitToLatin(text){
  const heToLat = {'א':'a','ב':'b','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'k','ך':'k','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'a','פ':'p','ף':'f','צ':'ts','ץ':'ts','ק':'k','ר':'r','ש':'sh','ת':'t'};
  const arToLat = {'ا':'a','ب':'b','ت':'t','ث':'th','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y'};
  const ruToLat = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'};
  const elToLat = {'α':'a','β':'b','γ':'g','δ':'d','ε':'e','ζ':'z','η':'i','θ':'th','ι':'i','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','τ':'t','υ':'y','φ':'ph','χ':'ch','ψ':'ps','ω':'o'};
  let out='';
  for(const ch of String(text||'')){
    out += heToLat[ch]||arToLat[ch]||ruToLat[ch]||ruToLat[ch.toLowerCase()]||elToLat[ch]||elToLat[ch.toLowerCase()]||ch;
  }
  return out;
}
const NEWS_TOPICS = ['history','archaeology','science','politics','culture','languages','education','technology','environment','middle-east','world-affairs','animals','nature','space','health','economics'];
const NEWS_SOURCES = ['nasa','bbc-world','guardian-science','smithsonian-history','lemonde','haaretz-headlines','haaretz','arxiv-physics','arxiv-cs','arxiv-eess','x-twitter'];
const TRANSLIT_SYSTEMS = [{id:'he',label:'Hebrew',ex:'שלום'},{id:'ar',label:'Arabic',ex:'مرحبا'},{id:'ru',label:'Russian (Cyrillic)',ex:'Привет'},{id:'el',label:'Greek',ex:'Γεια'}];
function newsTranslitPreview(sysId){ const s=TRANSLIT_SYSTEMS.find(x=>x.id===sysId); if(!s) return ''; try { const tl=translitToLatin(s.ex); return tl&&tl!==s.ex?tl:s.ex; } catch(e){ return s.ex; } }
async function openNewsInterests(){
  let cur = { topics:[], keywords:[], languages:['en','he','fr'], preferredSources:[], blockedSources:[], transliteration:{enabled:true,scope:'nonlatin',position:'under',systems:['he','ar','ru','el']} };
  try { const loc=JSON.parse(localStorage.getItem('news.interests.local')||'null'); if(loc) cur=Object.assign(cur,loc); } catch(e){}
  try { if(window.apiSync?.newsInterestsGet) { const r=await window.apiSync.newsInterestsGet(); if(r) cur=Object.assign(cur,r); } } catch(e){}
  const t = cur.transliteration||{};
  const chip=(cls,val,label,checked)=>'<button type="button" class="chip '+(checked?'active':'')+'" data-'+cls+'="'+escA(val)+'" style="min-height:36px">'+esc(label)+'</button>';
  const box=document.createElement('div');
  box.innerHTML = '<button class="x" data-close>✕</button><h3>📰 News options</h3>'
    + '<div class="small muted">Topics, languages, transliteration, sources. Saved for you.</div>'
    + '<div style="margin-top:10px"><b>Topics <span id="ni-topic-count" class="tiny muted"></span></b><br><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px" id="ni-topics">'+NEWS_TOPICS.map(tp=>chip('topic',tp,tp,(cur.topics||[]).includes(tp))).join('')+'</div>'
    + '<div class="row" style="gap:6px;margin-top:6px"><button class="btn xs ghost" data-act="ni-topics-all">Select all</button><button class="btn xs ghost" data-act="ni-topics-clear">Clear</button></div></div>'
    + '<div style="margin-top:10px"><b>Keywords</b><br><input id="ni-kw" style="width:100%" value="'+escA((cur.keywords||[]).join(', '))+'"></div>'
    + '<div style="margin-top:10px"><b>Languages <span id="ni-lang-count" class="tiny muted"></span></b><br><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px" id="ni-langs">'+NEWS_LANGS.map(l=>chip('lang',l.code,l.label+' ('+l.code+')',(cur.languages||[]).includes(l.code))).join('')+'</div>'
    + '<div class="row" style="gap:6px;margin-top:6px"><button class="btn xs ghost" data-act="ni-langs-all">Select all</button><button class="btn xs ghost" data-act="ni-langs-clear">Clear</button></div></div>'
    + '<div style="margin-top:10px"><b>Transliteration</b><br>'
    + '<label class="small"><input type="checkbox" id="ni-tl-on" '+(t.enabled!==false?'checked':'')+'> Show transliteration</label>'
    + '<div style="margin-top:4px"><span class="small">Scope:</span> <label class="small"><input type="radio" name="ni-tl-scope" value="all" '+(t.scope==='all'?'checked':'')+'> All languages</label> <label class="small"><input type="radio" name="ni-tl-scope" value="nonlatin" '+(t.scope!=='all'?'checked':'')+'> Non-Latin only</label></div>'
    + '<div style="margin-top:4px"><span class="small">Position:</span> <select id="ni-tl-pos"><option value="under" '+(t.position==='under'?'selected':'')+'>Under title</option><option value="inline" '+(t.position==='inline'?'selected':'')+'>Inline</option><option value="article" '+(t.position==='article'?'selected':'')+'>In article view</option></select></div>'
    + '<div style="margin-top:4px"><span class="small">Systems:</span><br>'+TRANSLIT_SYSTEMS.map(s=>'<label class="small" style="margin-right:8px"><input type="checkbox" data-tlsys="'+s.id+'" '+((t.systems||[]).includes(s.id)?'checked':'')+'> '+s.label+'</label>').join('')+'</div>'
    + '<div class="small muted" style="margin-top:6px">Preview: <span id="ni-tl-preview" style="font-weight:700"></span></div></div>'
    + '<div style="margin-top:10px"><b>Sources</b><br><div class="small muted">Preferred:</div><div class="row" style="gap:6px;flex-wrap:wrap" id="ni-pref">'+NEWS_SOURCES.map(s=>chip('pref',s,s,(cur.preferredSources||[]).includes(s))).join('')+'</div>'
    + '<div class="small muted" style="margin-top:6px">Blocked:</div><div class="row" style="gap:6px;flex-wrap:wrap" id="ni-block">'+NEWS_SOURCES.map(s=>chip('block',s,s,(cur.blockedSources||[]).includes(s))).join('')+'</div>'
    + '<div style="margin-top:6px"><span class="tiny muted">Advanced ids (preferred):</span><br><input id="ni-pref-adv" style="width:100%" value="'+escA((cur.preferredSources||[]).join(', '))+'"></div>'
    + '<div style="margin-top:6px"><span class="tiny muted">Advanced ids (blocked):</span><br><input id="ni-block-adv" style="width:100%" value="'+escA((cur.blockedSources||[]).join(', '))+'"></div></div>'
    + '<div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn sm" id="ni-save">Save</button><button class="btn sm ghost" data-act="ni-reset">Reset defaults</button><button class="btn sm ghost" data-close>Cancel</button></div>'
    + '<div id="ni-status" class="tiny muted" style="margin-top:6px"></div>';
  openModal(box.innerHTML);
  function countSelected(sel){ return document.querySelectorAll(sel+'.active, '+sel+' input:checked').length; }
  function updateCounts(){
    const tc = document.querySelectorAll('#ni-topics .active, #ni-topics input:checked').length;
    const lc = document.querySelectorAll('#ni-langs .active, #ni-langs input:checked').length;
    const el1=document.getElementById('ni-topic-count'); if(el1) el1.textContent='('+tc+'/'+NEWS_TOPICS.length+')';
    const el2=document.getElementById('ni-lang-count'); if(el2) el2.textContent='('+lc+'/'+NEWS_LANGS.length+')';
  }
  function updatePreview(){
    const sys = (Array.from(document.querySelectorAll('[data-tlsys]:checked')).map(c=>c.dataset.tlsys))[0] || 'he';
    const p=document.getElementById('ni-tl-preview'); if(p) p.textContent = newsTranslitPreview(sys);
  }
  // chip toggles
  box.querySelectorAll('[data-topic],[data-lang],[data-pref],[data-block]').forEach(b=>{
    b.addEventListener('click', (e)=>{ e.preventDefault(); b.classList.toggle('active'); updateCounts(); });
  });
  document.querySelectorAll('[data-tlsys]').forEach(c=>c.addEventListener('change', updatePreview));
  // select all/clear
  const wire=(allSel,clearSel,containerSel)=>{
    document.querySelector(allSel)?.addEventListener('click', ()=>{ document.querySelectorAll(containerSel+' .chip').forEach(c=>c.classList.add('active')); updateCounts(); });
    document.querySelector(clearSel)?.addEventListener('click', ()=>{ document.querySelectorAll(containerSel+' .chip').forEach(c=>c.classList.remove('active')); updateCounts(); });
  };
  wire('[data-act="ni-topics-all"]','[data-act="ni-topics-clear"]','#ni-topics');
  wire('[data-act="ni-langs-all"]','[data-act="ni-langs-clear"]','#ni-langs');
  updateCounts(); updatePreview();
  // reset
  document.querySelector('[data-act="ni-reset"]')?.addEventListener('click', ()=>{
    document.querySelectorAll('#ni-topics .chip').forEach(c=>c.classList.add('active'));
    document.querySelectorAll('#ni-langs .chip').forEach(c=>c.classList.add('active'));
    document.getElementById('ni-kw').value='';
    document.getElementById('ni-tl-on').checked=true;
    document.querySelectorAll('input[name="ni-tl-scope"]').forEach(r=>r.checked=(r.value==='nonlatin'));
    document.getElementById('ni-tl-pos').value='under';
    document.querySelectorAll('[data-tlsys]').forEach(c=>c.checked=true);
    updateCounts(); updatePreview();
  });
  const saveBtn=document.getElementById('ni-save');
  if(saveBtn) saveBtn.addEventListener('click', async ()=>{
    const selTopics=Array.from(document.querySelectorAll('#ni-topics .chip.active')).map(c=>c.dataset.topic);
    const selLangs=Array.from(document.querySelectorAll('#ni-langs .chip.active')).map(c=>c.dataset.lang);
    const prefChips=Array.from(document.querySelectorAll('#ni-pref .chip.active')).map(c=>c.dataset.pref);
    const blockChips=Array.from(document.querySelectorAll('#ni-block .chip.active')).map(c=>c.dataset.block);
    const prefAdv=(document.getElementById('ni-pref-adv')?.value||'').split(',').map(x=>x.trim()).filter(Boolean);
    const blockAdv=(document.getElementById('ni-block-adv')?.value||'').split(',').map(x=>x.trim()).filter(Boolean);
    const pref=[...new Set([...prefChips,...prefAdv])];
    const block=[...new Set([...blockChips,...blockAdv])];
    const kw=(document.getElementById('ni-kw')?.value||'').split(',').map(x=>x.trim()).filter(Boolean);
    const tl={enabled:document.getElementById('ni-tl-on')?.checked!==false, scope:document.querySelector('input[name="ni-tl-scope"]:checked')?.value||'nonlatin', position:document.getElementById('ni-tl-pos')?.value||'under', systems:Array.from(document.querySelectorAll('[data-tlsys]:checked')).map(c=>c.dataset.tlsys)};
    const payload={topics:selTopics,keywords:kw,languages:selLangs,preferredSources:pref,blockedSources:block,transliteration:tl};
    const status=document.getElementById('ni-status');
    try {
      if(window.apiSync?.newsInterestsSet) await window.apiSync.newsInterestsSet(payload);
      else { localStorage.setItem('news.interests.local', JSON.stringify(payload)); }
      if(!window.apiSync?.newsInterestsSet) localStorage.setItem('news.interests.local', JSON.stringify(payload));
      localStorage.setItem('news.interests.local', JSON.stringify(payload));
      if(status) status.textContent='Saved.';
      toast('Options saved');
    } catch(e){ if(status) status.textContent='Save failed: '+(e&&e.message?e.message:e); toast('Save failed'); }
  });
}
function pageStats(){
  const li=levelInfo(), acc=accuracy(), ds=wordStats(), readiness=overallReadiness();
  const bySkill=S.stats.bySkill||{};
  const pct=(o)=>o&&o.a?Math.round(o.c/o.a*100):0;
  const speakAvg=S.stats.speak?Math.round((S.stats.speakScore||0)/S.stats.speak):0;
  const chatScore=Math.min(100,(S.stats.chats||0)*10);
  const skills=[
    ['📚 אוצר מילים',ds.total?Math.round(ds.mastered/ds.total*100):0,`${ds.mastered} מילים יציבות`],
    ['📘 דקדוק',ruleStrength(),`${Object.keys(S.rules).length} כללים נפגשו`],
    ['📖 הבנת הנקרא',pct(bySkill.reading),`${bySkill.reading?bySkill.reading.a:0} תרגילי קריאה`],
    ['✍️ כתיבה',pct(bySkill.writing),`${bySkill.writing?bySkill.writing.a:0} תרגילי כתיבה`],
    ['👂 שמיעה',pct(bySkill.listening),`${bySkill.listening?bySkill.listening.a:0} תרגילי שמיעה`],
    ['🎤 דיבור',speakAvg,`${S.stats.speak||0} אימוני דיבור`],
    ['💬 שיחה',chatScore,`${S.stats.chats||0} שיחות`]
  ];
  const week=[]; for(let i=6;i>=0;i--){ const t=Date.now()-i*DAY, k=dateKey(t); week.push({k,label:new Date(t).toLocaleDateString('he-IL',{weekday:'short'}),xp:S.activeDays[k]||0,today:i===0}); }
  const max=Math.max(10,...week.map(w=>w.xp));
  const adaptiveSum=learnerAdaptiveSummary();
  const recentMistakes=(S.adaptive?.mistakeLog||[]).slice(-5).reverse();
  return `<div class="page">
    <div class="page-head"><h1 class="page-title">📈 ההתקדמות שלך</h1><p class="page-sub">לא רק ציונים – תמונת מצב של איך את לומדת, זוכרת ומדברת.</p></div>
    ${adaptiveCoachRadarHTML()}
    ${recentMistakes.length?`<div class="card section">
      <div class="section-head"><h2>🔍 יומן למידה אדפטיבי – מה המאמנת זיהתה</h2><span class="tag purple">${(S.adaptive?.customExercises||[]).length} תרגילים אישיים נבנו</span></div>
      <p class="small muted">הבינה המלאכותית שומרת דפוסי טעויות מהתרגולים ומהשיחות ומשלבת אותם אוטומטית באימונים הבאים שלך.</p>
      <div class="col" style="margin-top:8px">
        ${recentMistakes.map(m=>`<div class="card flat" style="padding:10px 12px">
          <div class="row" style="justify-content:space-between"><span class="tag ${m.skill==='chat'?'cyan':'gold'}">${m.skill==='chat'?'💬 תיקון משיחה':m.ruleTitle||m.skill||'תרגול'}</span><span class="tiny muted">${m.at?new Date(m.at).toLocaleDateString('he-IL'):''}</span></div>
          <div class="small" style="margin-top:5px">${esc(m.q||'')}</div>
          ${m.expected?`<div class="tiny" style="margin-top:3px;color:var(--lime)">✓ צורה נכונה: <b class="en">${esc(m.expected)}</b></div>`:''}
          ${m.why?`<div class="tiny muted" style="margin-top:2px">${esc(m.why)}</div>`:''}
        </div>`).join('')}
      </div>
    </div>`:''}
    <div class="grid two">
      <div class="card">
        <div class="row"><span class="tag lime">רמה ${li.lvl}</span><span class="tag">${S.xp} XP</span></div>
        <div class="stat-big" style="margin-top:10px">${readiness}% <small>מוכנות כללית</small></div>
        <div class="bar" style="margin-top:10px"><i style="width:${readiness}%"></i></div>
        <div class="small muted" style="margin-top:6px">${readiness<35?'בתחילת הדרך – כל יום מוסיף לבסיס 🌱':readiness<60?'מתקדם יפה – השגרה עובדת 🚀':readiness<80?'כמעט שם – עוד קצת חזרות 💪':'מוכנה – את מדברת ובוטחת 🏆'}</div>
        <div class="divider"></div>
        <div class="small muted">עוד ${250-li.into} XP לרמה ${li.lvl+1}</div>
        <div class="bar" style="margin-top:5px"><i style="width:${li.pct}%"></i></div>
      </div>
      <div class="card">
        <div class="section-head"><h2>🔥 השבוע שלך</h2><span class="tag gold">${S.streak||0} ימים ברצף</span></div>
        <div class="week-chart">${week.map(w=>`<div class="week-bar ${w.today?'today':''}"><b>${w.xp||''}</b><i style="height:${Math.max(3,Math.round(w.xp/max*78))}%"></i><span>${w.label}</span></div>`).join('')}</div>
        <div class="small muted" style="margin-top:8px">${acc}% דיוק · ${S.stats.answers||0} תשובות · ${S.stats.bestStreak||0} שיא רצף נכון</div>
      </div>
    </div>
    <div class="card section">
      <div class="section-head"><h2>📊 פרופיל כישורים</h2></div>
      ${skills.map(([n,p,s])=>`<div class="skill-row"><div class="skill-top"><span>${n}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div><div class="tiny muted">${s}</div></div>`).join('')}
    </div>
    <div class="card section">
      <div class="section-head"><h2>🗺️ יחידות</h2><span class="more" data-go="#/learn">למסלול ←</span></div>
      ${UNITS.map(u=>`<div class="up-row" style="cursor:pointer" data-go="#/unit/${u.id}/practice"><span>${u.icon}</span><span>${u.he}</span><span class="tiny muted">${u.title}</span><span class="when">${unitPct(u)}%</span></div>`).join('')}
    </div>
    <div class="section">
      <div class="section-head"><h2>🏅 הישגים</h2><span class="tiny muted">${ACHIEVEMENTS.filter(a=>S.badges[a.id]).length}/${ACHIEVEMENTS.length}</span></div>
      <div class="badge-grid">${ACHIEVEMENTS.map(a=>{const es=CURRENT_UI_LANGUAGE==='es'?ACHIEVEMENT_ES[a.id]:null;const nm=es?es[0]:a.name;const ds=es?es[1]:a.desc;return `<div class="badge ${S.badges[a.id]?'on':''}" title="${ds}"><span class="ic">${a.icon}</span><b>${nm}</b><span>${ds}</span></div>`;}).join('')}</div>
    </div>
    <div class="card section">
      <div class="section-head"><h2>📝 מבחן מסכם</h2><span class="tag ${S.exam.best>=85?'lime':'gold'}">${S.exam.best?S.exam.best+'/100':'טרם בוצע'}</span></div>
      <p class="small muted">${S.exam.last?`בוצע לאחרונה ב-${new Date(S.exam.last.date).toLocaleDateString('he-IL')} · ${S.exam.last.correct}/${S.exam.last.total} נכונות`:CURRENT_UI_LANGUAGE==='es'?'20 preguntas de todo el recorrido. Al final recibes una nota y un desglose.':'20 שאלות מכל המסלול. בסוף תקבלי ציון ופירוט.'}</p>
      <button class="btn primary" style="margin-top:10px" data-go="#/exam">${S.exam.last?'נסי שוב':'התחילי מבחן'}</button>
    </div>
    <div class="card section">
      <div class="section-head"><h2>💾 הנתונים והגיבוי</h2></div>
      <p class="small muted">ההתקדמות נשמרת אוטומטית בדפדפן הזה. ליתר ביטחון אפשר לייצא גיבוי או ליצור קישור המשך למכשיר אחר.</p>
      <div class="row" style="margin-top:10px">
        <button class="btn sm ghost" data-act="export">⬇️ ייצוא גיבוי</button>
        <button class="btn sm ghost" data-act="import-file">⬆️ ייבוא</button>
        <button class="btn sm ghost" data-act="settings">⚙️ הגדרות</button>
      </div>
      <div class="tiny muted" style="margin-top:8px">☁️ ההתקדמות שלך נשמרת ומסונכרנת אוטומטית בענן בין כל המכשירים.</div>
    </div>
  </div>`;
}

let ADMIN_LESSON_KEY='';
let ADMIN_LESSON_LEVEL='';
function lessonRank(level){
  const l=String(level||'A1').toUpperCase().trim();
  if(l.indexOf('PRE')===0) return 0;
  if(l.indexOf('A2')===0) return 2;
  if(l.indexOf('B')===0||l.indexOf('C')===0) return 3;
  return 1;
}
const LESSON_PLAN_SECTIONS=[
  {id:'past-regular',icon:'📅',minRank:0,title:'עבר פשוט – פעלים רגילים (+ed)',
   goal:'התלמיד/ה מספר/ת מה עשה/תה בעבר עם פעלים רגילים.',
   tip:'כלל מהיר: פועל + ed · like → liked · study → studied · stop → stopped. שואלים: Did you …? מה עונים: Yes, I did / No, I did not.',
   pairs:[{q:'What did you do yesterday?',a:'I played football with my friends.',he:'שיחקתי כדורגל עם החברים שלי.'},
     {q:'What did she watch last night?',a:'She watched a film at home.',he:'היא צפתה בסרט בבית.'},
     {q:'Who did you visit on Saturday?',a:'We visited my aunt.',he:'ביקרנו אצל הדודה.'},
     {q:'Who cooked dinner yesterday?',a:'My father cooked dinner for the family.',he:'אבא בישל ארוחת ערב למשפחה.'},
     {q:'Did you clean your room?',a:'Yes, I cleaned it in the morning.',he:'כן, ניקיתי אותו בבוקר.'},
     {q:'Where did they walk?',a:'They walked to the park near the school.',he:'הם הלכו לפארק ליד בית הספר.'},
     {q:'Who did the teacher talk to?',a:'She talked to my parents.',he:'היא דיברה עם ההורים שלי.'},
     {q:'How did you help your friend?',a:'I helped my friend with his homework.',he:'עזרתי לחבר שלי עם שיעורי הבית.'},
     {q:'Did she ask a question?',a:'Yes, she asked a very good question.',he:'כן, היא שאלה שאלה טובה מאוד.'},
     {q:'When did he call you?',a:'He called me after dinner.',he:'הוא התקשר אלי אחרי ארוחת הערב.'},
     {q:'What did you finish at school today?',a:'I finished my art project.',he:'סיימתי את פרויקט האמנות שלי.'},
     {q:'How long did she study?',a:'She studied English for an hour.',he:'היא למדה אנגלית במשך שעה.'},
     {q:'Why did the bus stop?',a:'It stopped near the school.',he:'הוא עצר ליד בית הספר.'},
     {q:'Did you try to fix your bike?',a:'Yes, I tried, but it was hard.',he:'כן, ניסיתי, אבל זה היה קשה.',min:1},
     {q:'Where did you travel last summer?',a:'We traveled to Eilat.',he:'נסענו לאילת.',min:2}],
   drills:[{q:'Yesterday I ___ (watch) a movie.',a:'Yesterday I watched a movie.',he:'אתמול צפיתי בסרט.'},
     {q:'Last week we ___ (visit) my grandmother.',a:'Last week we visited my grandmother.',he:'בשבוע שעבר ביקרנו אצל סבתא שלי.'},
     {q:'She ___ (study) for the test.',a:'She studied for the test.',he:'היא למדה למבחן.'},
     {q:'They ___ (play) football in the park.',a:'They played football in the park.',he:'הם שיחקו כדורגל בפארק.'},
     {q:'He ___ (stop) the car near the shop.',a:'He stopped the car near the shop.',he:'הוא עצר את המכונית ליד החנות.'},
     {q:'I ___ (cook) dinner for my family.',a:'I cooked dinner for my family.',he:'בישלתי ארוחת ערב למשפחה שלי.'},
     {q:'We ___ (clean) the kitchen together.',a:'We cleaned the kitchen together.',he:'ניקינו את המטבח ביחד.'},
     {q:'My sister ___ (walk) to school this morning.',a:'My sister walked to school this morning.',he:'אחותי הלכה לבית הספר הבוקר.'},
     {q:'My teacher ___ (talk) to my parents yesterday.',a:'My teacher talked to my parents yesterday.',he:'המורה שלי דיבר עם ההורים שלי אתמול.'},
     {q:'I ___ (help) my mother in the kitchen.',a:'I helped my mother in the kitchen.',he:'עזרתי לאמא שלי במטבח.'},
     {q:'She ___ (ask) a good question in class.',a:'She asked a good question in class.',he:'היא שאלה שאלה טובה בכיתה.'},
     {q:'He ___ (call) me after dinner.',a:'He called me after dinner.',he:'הוא התקשר אלי אחרי ארוחת הערב.'},
     {q:'We ___ (open) all the windows.',a:'We opened all the windows.',he:'פתחנו את כל החלונות.'},
     {q:'I ___ (finish) my homework before eight.',a:'I finished my homework before eight.',he:'סיימתי שיעורי בית לפני שמונה.'},
     {q:'The baby ___ (cry) all night.',a:'The baby cried all night.',he:'התינוק בכה כל הלילה.',min:1},
     {q:'She ___ (try) to fix her bike.',a:'She tried to fix her bike.',he:'היא ניסתה לתקן את האופניים שלה.',min:1},
     {q:'We ___ (travel) to Eilat last summer.',a:'We traveled to Eilat last summer.',he:'נסענו לאילת בקיץ שעבר.',min:2},
     {q:'They ___ (plan) a surprise party.',a:'They planned a surprise party.',he:'הם תכננו מסיבת הפתעה.',min:2}],
   questions:['What did you do yesterday morning?','Where did you go last weekend?','What did you cook last week?',
     'Did you watch anything fun yesterday?','What did you clean in your room?','Who visited your home last month?',
     'What did you study at school this week?','Did you walk to school today? Why?','Who did you talk to after school?',
     'Who did you help at home this week?','What did you finish today?','Did you open the window this morning?']},
  {id:'past-irregular',icon:'⚡',minRank:0,title:'עבר פשוט – פעלים לא רגילים',
   goal:'התלמיד/ה משתמש/ת נכון בפעלים לא רגילים בעבר בלי ed.',
   tip:'אין ed – לומדים בזוגות ובעל פה. שואלים: Did you go? What did you eat? חוזרים על אותו פועל בשלוש צורות: היום / אתמול / שאלה.',
   pairs:[{q:'What did you eat for lunch?',a:'I ate pizza with my sister.',he:'אכלתי פיצה עם אחותי.'},
     {q:'Where did you go on Friday?',a:'I went to the beach.',he:'הלכתי לחוף הים.'},
     {q:'What did you see there?',a:'We saw a big bird in the sky.',he:'ראינו ציפור גדולה בשמיים.'},
     {q:'What did he drink after the game?',a:'He drank a lot of water.',he:'הוא שתה הרבה מים.'},
     {q:'Did you have a good day?',a:'Yes, I had a long but good day.',he:'כן, היה לי יום ארוך אבל טוב.'},
     {q:'What did she make for the party?',a:'She made a chocolate cake.',he:'היא הכינה עוגת שוקולד.'},
     {q:'How did he get to work?',a:'He took the bus at seven.',he:'הוא לקח את האוטובוס בשבע.'},
     {q:'Why did they come late?',a:'They came late because of the traffic.',he:'הם הגיעו מאוחר בגלל הפקק.'},
     {q:'What did you buy this week?',a:'I bought new shoes.',he:'קניתי נעליים חדשות.'},
     {q:'What did you think about the film?',a:'I thought it was very funny.',he:'חשבתי שהוא היה מצחיק מאוד.'},
     {q:'Who did you meet at the mall?',a:'I met my old friends.',he:'פגשתי חברים ותיקים.'},
     {q:'Did you sleep well last night?',a:'Yes, I slept eight hours.',he:'כן, ישנתי שמונה שעות.'},
     {q:'What did she tell you?',a:'She told me a funny story.',he:'היא סיפרה לי סיפור מצחיק.'},
     {q:'Did you find your keys?',a:'Yes, I found them in my bag.',he:'כן, מצאתי אותם בתיק שלי.',min:1},
     {q:'Did you bring your laptop?',a:'Yes, I brought it with me.',he:'כן, הבאתי אותו איתי.',min:2},
     {q:'Who won the game?',a:'Our team won the final.',he:'הקבוצה שלנו ניצחה בגמר.',min:2}],
   drills:[{q:'I ___ (go) to the beach last Friday.',a:'I went to the beach last Friday.',he:'הלכתי לחוף הים ביום שישי שעבר.'},
     {q:'She ___ (eat) pasta for dinner.',a:'She ate pasta for dinner.',he:'היא אכלה פסטה לארוחת ערב.'},
     {q:'We ___ (see) a huge whale.',a:'We saw a huge whale.',he:'ראינו לוויתן ענק.'},
     {q:'He ___ (buy) a new bike.',a:'He bought a new bike.',he:'הוא קנה אופניים חדשים.'},
     {q:'They ___ (come) to the party late.',a:'They came to the party late.',he:'הם הגיעו למסיבה מאוחר.'},
     {q:'I ___ (think) about your question.',a:'I thought about your question.',he:'חשבתי על השאלה שלך.'},
     {q:'She ___ (write) a message to her friend.',a:'She wrote a message to her friend.',he:'היא כתבה הודעה לחברה שלה.'},
     {q:'We ___ (drink) cold water after the game.',a:'We drank cold water after the game.',he:'שתינו מים קרים אחרי המשחק.'},
     {q:'He ___ (take) the train to work.',a:'He took the train to work.',he:'הוא לקח את הרכבת לעבודה.'},
     {q:'I ___ (sleep) only five hours.',a:'I slept only five hours.',he:'ישנתי רק חמש שעות.'},
     {q:'I ___ (meet) my friends at the mall.',a:'I met my friends at the mall.',he:'פגשתי את החברים שלי בקניון.'},
     {q:'She ___ (tell) me the truth.',a:'She told me the truth.',he:'היא סיפרה לי את האמת.'},
     {q:'We ___ (find) a small cat in the garden.',a:'We found a small cat in the garden.',he:'מצאנו חתול קטן בגינה.'},
     {q:'He ___ (give) me his old phone.',a:'He gave me his old phone.',he:'הוא נתן לי את הטלפון הישן שלו.'},
     {q:'They ___ (leave) the house at seven.',a:'They left the house at seven.',he:'הם עזבו את הבית בשבע.'},
     {q:'I ___ (feel) sick in the morning.',a:'I felt sick in the morning.',he:'הרגשתי חולה בבוקר.'},
     {q:'Our team ___ (win) the final.',a:'Our team won the final.',he:'הקבוצה שלנו ניצחה בגמר.',min:1},
     {q:'She ___ (bring) a cake to school.',a:'She brought a cake to school.',he:'היא הביאה עוגה לבית הספר.',min:2}],
   questions:['What did you eat for breakfast?','Where did you go on your last trip?','What did you buy this month?',
     'Who did you see yesterday?','What did you think about the film?','What did you do after school today?',
     'Did you sleep well last night?','What did you read this week?','Who did you meet last weekend?',
     'What did someone tell you today?','Did you lose anything this month?','What did you make at home lately?']},
  {id:'be-have',icon:'🔑',minRank:0,title:'am / is / are / was / were · have / has / had · פעלים מודאליים',
   goal:'שליטה בצורות am, is, are, was, were, has, have, had, can, can\'t, could, would, should have.',
   tip:'להווה וליחיד: am / is · לרבים: are · לעבר: was (I, he, she, it) / were (you, we, they). have עם I / you / we / they, has עם he / she / it, had לכולם בעבר. should have = צורת ביקורת או חרטה: I should have studied.',
   pairs:[{q:'Where are you now?',a:'I am at home now.',he:'אני בבית עכשיו.'},
     {q:'Is he your brother?',a:'Yes, he is my brother.',he:'כן, הוא אחי.'},
     {q:'Are you ready for the test?',a:'Yes, we are ready.',he:'כן, אנחנו מוכנים.'},
     {q:'Where were you last night?',a:'I was at work until nine.',he:'הייתי בעבודה עד תשע.'},
     {q:'Were they late again?',a:'Yes, they were late.',he:'כן, הם איחרו.'},
     {q:'Do you have a dog?',a:'Yes, I have a small dog.',he:'כן, יש לי כלב קטן.'},
     {q:'Does she have a garden?',a:'Yes, she has a big garden.',he:'כן, יש לה גינה גדולה.'},
     {q:'Did you have homework yesterday?',a:'Yes, I had a lot of homework.',he:'כן, היה לי הרבה שיעורי בית.'},
     {q:'Is there a shop near your house?',a:'Yes, there is a small shop here.',he:'כן, יש כאן חנות קטנה.'},
     {q:'Are there birds in the tree?',a:'Yes, there are many birds there.',he:'כן, יש שם הרבה ציפורים.'},
     {q:'Can you swim?',a:'Yes, I can swim very well.',he:'כן, אני יודע/ת לשחות טוב.'},
     {q:'Can she cook?',a:'No, she can\'t cook.',he:'לא, היא לא יודעת לבשל.'},
     {q:'Could you help me, please?',a:'Yes, of course I could help you.',he:'כן, כמובן שיכולתי לעזור לך.',min:1},
     {q:'Would you like some tea?',a:'Yes, I would like tea, please.',he:'כן, הייתי רוצה תה, בבקשה.',min:1},
     {q:'What should I do?',a:'You should drink more water.',he:'אתה צריך לשתות יותר מים.',min:1},
     {q:'What should you have done?',a:'I should have studied for the test.',he:'הייתי צריך ללמוד למבחן.',min:2}],
   drills:[{q:'I ___ tired yesterday.',a:'I was tired yesterday.',he:'אתמול הייתי עייף/ה.'},
     {q:'They ___ at school right now.',a:'They are at school right now.',he:'הם בבית הספר עכשיו.'},
     {q:'She ___ a beautiful garden.',a:'She has a beautiful garden.',he:'יש לה גינה יפה.'},
     {q:'We ___ at the beach last week.',a:'We were at the beach last week.',he:'היינו בחוף הים בשבוע שעבר.'},
     {q:'He ___ swim very fast.',a:'He can swim very fast.',he:'הוא יודע לשחות מהר מאוד.'},
     {q:'I ___ like a glass of water, please.',a:'I would like a glass of water, please.',he:'הייתי רוצה כוס מים, בבקשה.'},
     {q:'I ___ run fast when I was six. (could)',a:'I could run fast when I was six.',he:'יכלתי לרוץ מהר כשהייתי בן/בת שש.'},
     {q:'My parents ___ a big house.',a:'My parents have a big house.',he:'להורים שלי יש בית גדול.'},
     {q:'She ___ not at home yesterday.',a:'She was not at home yesterday.',he:'היא לא הייתה בבית אתמול.'},
     {q:'There ___ a small shop near my house.',a:'There is a small shop near my house.',he:'יש חנות קטנה ליד הבית שלי.'},
     {q:'There ___ many students in the class.',a:'There are many students in the class.',he:'יש הרבה תלמידים בכיתה.'},
     {q:'We ___ two dogs and one cat.',a:'We have two dogs and one cat.',he:'יש לנו שני כלבים וחתול אחד.'},
     {q:'It ___ very cold this morning.',a:'It was very cold this morning.',he:'היה קר מאוד הבוקר.'},
     {q:'They ___ not ready for the test.',a:'They were not ready for the test.',he:'הם לא היו מוכנים למבחן.'},
     {q:'You ___ drink more water. (should)',a:'You should drink more water.',he:'אתה/את צריך/ה לשתות יותר מים.',min:1},
     {q:'You ___ told me earlier. (should have)',a:'You should have told me earlier.',he:'היית צריך/ה לספר לי מוקדם יותר.',min:2}],
   questions:['Where are you from? Where were you born?','What can you do very well? What can\'t you do?',
     'What do you have in your bag?','What did you have for breakfast?','What could you do when you were six?',
     'What would you like to do next weekend?','What should you have done yesterday but did not do?',
     'Is there something you should not have said? Why?','What is there in your room?','Were you at home last night?',
     'What should you do before a test?','How many brothers and sisters do you have?']},
  {id:'present-persons',icon:'🗣️',minRank:0,title:'הווה: גוף ראשון, שני, שלישי ביחיד וברבים · תיאור דברים',
   goal:'התלמיד/ה מדבר/ת על שגרה ועל רגע עכשיו, ומתאר/ת אנשים וחפצים.',
   tip:'he / she / it מקבלים s: he goes, she watches, it works. שאלה: Do you …? / Does he …? שלילה: do not / does not. עכשיו קורה: am / is / are + ing. תיאור: The bag is big and black.',
   pairs:[{q:'How do you go to school?',a:'I go to school by bus.',he:'אני נוסע/ת לבית הספר באוטובוס.'},
     {q:'What time does she go to work?',a:'She goes to work at eight.',he:'היא הולכת לעבודה בשמונה.'},
     {q:'What food does he like?',a:'He likes pizza and salad.',he:'הוא אוהב פיצה וסלט.'},
     {q:'How many brothers does she have?',a:'She has two brothers.',he:'יש לה שני אחים.'},
     {q:'What does he do in the evening?',a:'He watches TV in the evening.',he:'הוא צופה בטלוויזיה בערב.'},
     {q:'How often does she study English?',a:'She studies English every day.',he:'היא לומדת אנגלית כל יום.'},
     {q:'What do they do on Fridays?',a:'They play tennis on Fridays.',he:'הם משחקים טניס בימי שישי.'},
     {q:'What time does he finish work?',a:'He finishes work at five.',he:'הוא מסיים עבודה בחמש.'},
     {q:'What does she teach?',a:'She teaches science at school.',he:'היא מלמדת מדעים בבית הספר.'},
     {q:'Where does she fly every year?',a:'She flies to London every year.',he:'היא טסה ללונדון כל שנה.',min:1},
     {q:'What is he doing right now?',a:'He is running fast.',he:'הוא רץ מהר עכשיו.',min:1},
     {q:'What are they eating?',a:'They are eating lunch now.',he:'הם אוכלים צהריים עכשיו.',min:1},
     {q:'Is she working today?',a:'No, she is not working today.',he:'לא, היא לא עובדת היום.',min:2}],
   drills:[{q:'She ___ (go) to work by bus.',a:'She goes to work by bus.',he:'היא נוסעת לעבודה באוטובוס.'},
     {q:'I ___ (like) apples.',a:'I like apples.',he:'אני אוהב/ת תפוחים.'},
     {q:'They ___ (play) tennis every Friday.',a:'They play tennis every Friday.',he:'הם משחקים טניס כל יום שישי.'},
     {q:'He ___ (watch) TV in the evening.',a:'He watches TV in the evening.',he:'הוא צופה בטלוויזיה בערב.'},
     {q:'My brother ___ (study) English.',a:'My brother studies English.',he:'אחי לומד אנגלית.'},
     {q:'We ___ (not / have) a car.',a:'We do not have a car.',he:'אין לנו מכונית.'},
     {q:'She ___ (not / like) coffee.',a:'She does not like coffee.',he:'היא לא אוהבת קפה.'},
     {q:'___ you speak Spanish?',a:'Do you speak Spanish?',he:'האם אתה/את מדבר/ת ספרדית?'},
     {q:'Right now I ___ (write) a message.',a:'Right now I am writing a message.',he:'כרגע אני כותב/ת הודעה.'},
     {q:'The bag ___ big and black.',a:'The bag is big and black.',he:'התיק גדול ושחור.'},
     {q:'He ___ (finish) work at five.',a:'He finishes work at five.',he:'הוא מסיים עבודה בחמש.'},
     {q:'My mother ___ (teach) math.',a:'My mother teaches math.',he:'אמא שלי מלמדת מתמטיקה.'},
     {q:'Look! She ___ (run) to the bus.',a:'Look! She is running to the bus.',he:'תראו! היא רצה לאוטובוס.',min:1},
     {q:'The children ___ (play) outside now.',a:'The children are playing outside now.',he:'הילדים משחקים בחוץ עכשיו.',min:1},
     {q:'___ she live in Tel Aviv?',a:'Does she live in Tel Aviv?',he:'האם היא גרה בתל אביב?',min:1}],
   questions:['Describe your room in three sentences.','Describe your best friend: what does he or she like?',
     'What do you do every morning? What does your mother do?','What is your favorite food? Describe it.',
     'What are you doing right now?','Describe the clothes you are wearing.','What does your father do at work?',
     'Tell me about your family: I have…, he has…, they have…','What does your teacher do in class?',
     'What are your friends doing at this moment?','Do you like mornings or evenings? Why?','Describe your school bag.']},
  {id:'future',icon:'🔮',minRank:1,title:'עתיד: will · going to · would like · תוכניות',
   goal:'התלמיד/ה מדבר/ת על העתיד הקרוב והרחוק, ומביע/ה רצון.',
   tip:'will + פועל בסיסי (I will go). going to + פועל לתוכנית (I am going to visit). would like + שם עצם או to + פועל (I would like to travel). בלי to אחרי will.',
   pairs:[{q:'What will you do tomorrow?',a:'Tomorrow I will study English.',he:'מחר אני אלמד אנגלית.'},
     {q:'When will she call you?',a:'She will call me tonight.',he:'היא תתקשר אלי הערב.'},
     {q:'Where will we meet?',a:'We will meet at six near the mall.',he:'ניפגש בשש ליד הקניון.'},
     {q:'What are you going to do next month?',a:'I am going to travel next month.',he:'אני הולך/ת לטייל בחודש הבא.'},
     {q:'What is he going to buy?',a:'He is going to buy a new car.',he:'הוא הולך לקנות מכונית חדשה.'},
     {q:'Where are they going to move?',a:'They are going to move to Haifa.',he:'הם עוברים לחיפה.'},
     {q:'What would you like to learn?',a:'I would like to learn to drive.',he:'הייתי רוצה ללמוד לנהוג.'},
     {q:'Are you going to stay home tonight?',a:'No, I am not going to stay home.',he:'לא, אני לא נשאר/ת בבית.'},
     {q:'Will you come to my party?',a:'Yes, I will come, thank you.',he:'כן, אני אגיע, תודה.'},
     {q:'Do you think the trip will be fun?',a:'I hope it will be a fun trip.',he:'אני מקווה שזה יהיה טיול כיף.',min:2},
     {q:'When do you plan to start?',a:'I plan to start early tomorrow.',he:'אני מתכנן/ת להתחיל מוקדם מחר.',min:2},
     {q:'Will you visit your aunt?',a:'I might visit her later.',he:'אולי אבקר אותה אחר כך.',min:2}],
   drills:[{q:'Tomorrow I ___ (study) for the test. (will)',a:'Tomorrow I will study for the test.',he:'מחר אני אלמד למבחן.'},
     {q:'She ___ (call) you tonight. (will)',a:'She will call you tonight.',he:'היא תתקשר אליך הערב.'},
     {q:'We ___ (meet) at six. (are going to)',a:'We are going to meet at six.',he:'אנחנו נפגשים בשש.'},
     {q:'He ___ (buy) a new car. (going to)',a:'He is going to buy a new car.',he:'הוא הולך לקנות מכונית חדשה.'},
     {q:'I ___ (travel) next month. (going to)',a:'I am going to travel next month.',he:'אני מתכנן/ת לטייל בחודש הבא.'},
     {q:'They ___ (move) to Haifa. (are going to)',a:'They are going to move to Haifa.',he:'הם עוברים לחיפה.'},
     {q:'I ___ like to learn to drive. (would)',a:'I would like to learn to drive.',he:'הייתי רוצה ללמוד לנהוג.'},
     {q:'___ you come to my party?',a:'Will you come to my party?',he:'האם תגיע/י למסיבה שלי?'},
     {q:'I am ___ going to stay home tonight. (not)',a:'I am not going to stay home tonight.',he:'אני לא הולך/ת להישאר בבית הלילה.'},
     {q:'I think it ___ be fun.',a:'I think it will be fun.',he:'אני חושב/ת שזה יהיה כיף.'},
     {q:'She is ___ to visit us on Friday. (going)',a:'She is going to visit us on Friday.',he:'היא מתכננת לבקר אצלנו ביום שישי.',min:1},
     {q:'We would ___ to see the sea.',a:'We would like to see the sea.',he:'היינו רוצים לראות את הים.',min:1},
     {q:'I hope you ___ pass the test. (will)',a:'I hope you will pass the test.',he:'אני מקווה שתעבור/י את המבחן.',min:2},
     {q:'I ___ start early tomorrow. (plan to)',a:'I plan to start early tomorrow.',he:'אני מתכנן/ת להתחיל מוקדם מחר.',min:2}],
   questions:['What are you going to do next weekend?','Where will you go in the next holiday?','Who will you go with?',
     'What would you like to do this year?','Will you study tonight? Why?','What are your plans for tomorrow morning?',
     'What are you going to eat tonight?','What would you like to change in your school?',
     'Will you meet friends this week?','What do you hope to learn next year?']},
  {id:'comparison',icon:'⚖️',minRank:1,title:'השוואה: bigger than · the biggest · more … than',
   goal:'התלמיד/ה משווה בין אנשים, מקומות ודברים.',
   tip:'תואר קצר: big → bigger than → the biggest · happy → happier → the happiest. תואר ארוך: more beautiful than → the most beautiful. חריגים: good → better → the best, bad → worse → the worst.',
   pairs:[{q:'Which is bigger, an elephant or a dog?',a:'An elephant is bigger than a dog.',he:'פיל גדול יותר מכלב.'},
     {q:'Is your room big?',a:'My room is smaller than yours.',he:'החדר שלי קטן משלך.'},
     {q:'Which is faster, a cheetah or a car?',a:'A cheetah is faster than a car.',he:'ברדלס מהיר יותר ממכונית.'},
     {q:'Who is taller, you or your brother?',a:'My brother is taller than me.',he:'אחי גבוה ממני.'},
     {q:'Which building is older?',a:'This building is older than that one.',he:'הבניין הזה ישן מזה.'},
     {q:'Which bag is cheaper?',a:'This bag is cheaper than the red one.',he:'התיק הזה זול מהאדום.'},
     {q:'Is English easy for you?',a:'English is easier than Japanese.',he:'אנגלית קלה מיפנית.'},
     {q:'Which pizza is better?',a:'This pizza is better than the other one.',he:'הפיצה הזו טובה מהאחרת.'},
     {q:'How is the weather today?',a:'The weather today is worse than yesterday.',he:'מזג האוויר היום גרוע מאתמול.'},
     {q:'Which is more interesting, the book or the film?',a:'The book is more interesting than the film.',he:'הספר מעניין יותר מהסרט.',min:2},
     {q:'When is the sea most beautiful?',a:'The sea is more beautiful at sunset.',he:'הים יפה יותר בשקיעה.',min:2},
     {q:'Is your phone new?',a:'My phone is as new as yours.',he:'הטלפון שלי חדש כמו שלך.',min:2}],
   drills:[{q:'An elephant is ___ (big) than a dog.',a:'An elephant is bigger than a dog.',he:'פיל גדול יותר מכלב.'},
     {q:'This bag is ___ (cheap) than that one.',a:'This bag is cheaper than that one.',he:'התיק הזה זול מזה.'},
     {q:'My brother is ___ (tall) than me.',a:'My brother is taller than me.',he:'אחי גבוה ממני.'},
     {q:'A cheetah is ___ (fast) than a horse.',a:'A cheetah is faster than a horse.',he:'ברדלס מהיר יותר מסוס.'},
     {q:'English is ___ (easy) than Japanese.',a:'English is easier than Japanese.',he:'אנגלית קלה יותר מיפנית.'},
     {q:'This pizza is ___ (good) than the other one.',a:'This pizza is better than the other one.',he:'הפיצה הזו טובה מהאחרת.'},
     {q:'The weather today is ___ (bad) than yesterday.',a:'The weather today is worse than yesterday.',he:'מזג האוויר היום גרוע יותר מאתמול.'},
     {q:'She is the ___ (tall) girl in the class.',a:'She is the tallest girl in the class.',he:'היא הגבוהה ביותר בכיתה.'},
     {q:'Mount Everest is the ___ (high) mountain.',a:'Mount Everest is the highest mountain.',he:'הר האוורסט הוא ההר הגבוה ביותר.'},
     {q:'This is the ___ (good) day of my life.',a:'This is the best day of my life.',he:'זה היום הטוב ביותר בחיים שלי.'},
     {q:'This book is ___ (interesting) than the film.',a:'This book is more interesting than the film.',he:'הספר הזה מעניין יותר מהסרט.',min:2},
     {q:'The sea is ___ (beautiful) at sunset.',a:'The sea is more beautiful at sunset.',he:'הים יפה יותר בשקיעה.',min:2}],
   questions:['Which is bigger, your city or Tel Aviv?','What is the best food in the world? Why?',
     'Who is taller, you or your best friend?','What is the most interesting place you visited?',
     'Is summer better than winter? Why?','Which subject is easier for you?','What is the fastest animal you know?',
     'Is a phone more useful than a computer? Why?','What is the best day of the week for you?','Compare two of your friends.']},
  {id:'questions',icon:'❓',minRank:1,title:'שאלות ותשובות קצרות: Do · Does · Did · Is · Was',
   goal:'התלמיד/ה שואל/ת שאלות נכונות ועונה בתשובה קצרה ובמשפט שלם.',
   tip:'Do you …? / Does he …? / Did they …? + פועל בסיסי. Is / Are / Was / Were בלי do. תשובה קצרה: Yes, I do / No, she does not. אחרי Did הפועל חוזר לבסיס: Did you go?',
   pairs:[{q:'Do you like coffee?',a:'Yes, I do.',he:'אתה אוהב קפה? כן.'},
     {q:'Does she live here?',a:'No, she does not.',he:'היא גרה כאן? לא.'},
     {q:'Did they arrive on time?',a:'Yes, they did.',he:'הם הגיעו בזמן? כן.'},
     {q:'Is she your sister?',a:'No, she is not.',he:'היא אחותך? לא.'},
     {q:'Are you ready?',a:'Yes, I am.',he:'אתה מוכן? כן.'},
     {q:'Was it cold yesterday?',a:'Yes, it was.',he:'היה קר אתמול? כן.'},
     {q:'Where do you study?',a:'I study at home.',he:'איפה אתה לומד? אני לומד בבית.'},
     {q:'What did you eat for breakfast?',a:'I ate eggs and bread.',he:'מה אכלת לארוחת בוקר? אכלתי ביצים ולחם.'},
     {q:'Why does she run every morning?',a:'Because she likes sport.',he:'למה היא רצה כל בוקר? כי היא אוהבת ספורט.'},
     {q:'How often do you train?',a:'Twice a week.',he:'באיזו תדירות אתה מתאמן? פעמיים בשבוע.',min:2},
     {q:'Have you ever been to Eilat?',a:'Yes, I have.',he:'היית פעם באילת? כן.',min:2},
     {q:'What are you going to do tomorrow?',a:'I am going to visit my family.',he:'מה אתה הולך לעשות מחר? אני מבקר את המשפחה.',min:2}],
   drills:[{q:'___ you like coffee?',a:'Do you like coffee?',he:'האם אתה/את אוהב/ת קפה?'},
     {q:'___ she live here?',a:'Does she live here?',he:'האם היא גרה כאן?'},
     {q:'___ they arrive on time?',a:'Did they arrive on time?',he:'האם הם הגיעו בזמן?'},
     {q:'___ he your brother?',a:'Is he your brother?',he:'האם הוא אחיך?'},
     {q:'___ you ready for the test?',a:'Are you ready for the test?',he:'האם אתה/את מוכן/ה למבחן?'},
     {q:'___ it cold yesterday?',a:'Was it cold yesterday?',he:'האם היה קר אתמול?'},
     {q:'Where ___ you study?',a:'Where do you study?',he:'איפה אתה/את לומד/ת?'},
     {q:'What ___ you eat for lunch?',a:'What did you eat for lunch?',he:'מה אכלת לארוחת צהריים?'},
     {q:'Why ___ she run every morning?',a:'Why does she run every morning?',he:'למה היא רצה כל בוקר?'},
     {q:'Did you go to school? Yes, I ___.',a:'Did you go to school? Yes, I did.',he:'הלכת לבית הספר? כן.'},
     {q:'Does he like tea? No, he ___.',a:'Does he like tea? No, he does not.',he:'הוא אוהב תה? לא.'},
     {q:'Are they at home? No, they ___.',a:'Are they at home? No, they are not.',he:'הם בבית? לא.'},
     {q:'How often ___ you train?',a:'How often do you train?',he:'באיזו תדירות אתה/את מתאמן/ת?',min:2},
     {q:'Have you ever ___ to Eilat?',a:'Have you ever been to Eilat?',he:'היית פעם באילת?',min:2}],
   questions:['Do you like mornings or evenings?','Does your best friend play sport?','Did you study English yesterday?',
     'What did you eat for dinner?','Where do you usually go on Saturday?','Why do you learn English?',
     'Are you tired now? Why?','Was your day good? What happened?','Who does the cooking in your home?',
     'How often do you use your phone?','What are you going to do after this lesson?','Ask me three questions about my day.']},
  {id:'writing-words',icon:'✍️',minRank:0,title:'כתיבה קצרה בשיעור',
   goal:'התלמיד/ה כותב/ת 3–6 משפטים נכונים, ואז מקריא/ת אותם בקול.',
   tip:'נושא + פועל + סיום. אות גדולה בהתחלה, נקודה בסוף. בבדיקה לא מקפידים על נקודה או אות גדולה – בודקים שהמשפט מובן ונכון.',
   pairs:[],
   drills:[{q:'Write: מה עשית אתמול (2 משפטים, עבר).',a:'I played with my friends. I watched a film.',he:'שיחקתי עם החברים שלי. צפיתי בסרט.'},
     {q:'Write: תאר/י את החדר שלך (2 משפטים, is / are).',a:'My room is small. There are two windows.',he:'החדר שלי קטן. יש בו שני חלונות.'},
     {q:'Write: מה אתה/את אוהב/ת לעשות (2 משפטים, I like / She likes).',a:'I like music. My friend likes sport.',he:'אני אוהב/ת מוזיקה. החבר/ה שלי אוהב/ת ספורט.'},
     {q:'Write: מה התוכניות שלך לשבוע הבא (2 משפטים, going to).',a:'I am going to study English. We are going to visit my aunt.',he:'אני הולך/ת ללמוד אנגלית. אנחנו הולכים לבקר אצל הדודה.',min:1},
     {q:'Write: השווה בין שני מקומות (1–2 משפטים, bigger than).',a:'My city is bigger than the next town.',he:'העיר שלי גדולה יותר מהעיר השכנה.',min:1},
     {q:'Write: 3 שאלות למורה באנגלית.',a:'Do you like coffee? Did you sleep well? What is your favorite film?',he:'אתה אוהב קפה? ישנת טוב? מה הסרט האהוב עליך?',min:1},
     {q:'Write: משהו שהיית צריך/ה לעשות (1 משפט, should have).',a:'I should have studied for the test.',he:'הייתי צריך/ה ללמוד למבחן.',min:2},
     {q:'Write: סיפור קצר על יום כיף (4 משפטים, עבר).',a:'First I went to the beach. Then I swam in the sea. After that we ate ice cream. Finally we went home.',he:'קודם הלכתי לחוף הים. אחר כך שחיתי בים. לאחר מכן אכלנו גלידה. לבסוף הלכנו הביתה.',min:1}],
   questions:['Read your sentences aloud.','Can you say the same sentence in the past?','Can you make it a question?',
     'Can you add one more detail to each sentence?','Which sentence was the hardest to write? Why?',
     'Can you join two sentences with and or because?']}
];

const LESSON_PLAN_ACTIVITIES=[
  {icon:'🎤',title:'ראיון אישי (Interview)',minutes:'8 דק׳',minRank:0,
   goal:'שיחה חופשית קצרה עם שאלות בסיסיות.',
   steps:['המורה שואל/ת 5 שאלות, התלמיד/ה עונה במשפט שלם.','מחליפים תפקידים: התלמיד/ה שואל/ת את המורה.','חוזרים על 3 שאלות שהתלמיד/ה התקשה בהן.'],
   questions:['What is your name? How old are you?','Where do you live? Where were you born?','Tell me about your family.','What do you do on a normal day?','What do you like to eat?','What did you do last weekend?','What are your plans for next week?'],
   fix:'מתקנים רק טעות אחת בכל תור, ואז מבקשים לחזור על המשפט הנכון.'},
  {icon:'👵',title:'סיפור לסבתא (Story for grandma)',minutes:'8 דק׳',minRank:0,
   goal:'סיפור ברצף בעבר, 5–7 משפטים.',
   steps:['נותנים פתיחה: “Last Friday I visited my grandmother…”.','התלמיד/ה ממשיך/ה עם then, after that, finally.','שואלים שתי שאלות הבהרה: Why? What happened next?'],
   questions:['What did you eat at her home?','What did you talk about?','How did she feel?','What did you do after that?','What did she tell you?','Was it a good day? Why?'],
   fix:'שמים לב לסדר הזמנים: קודם then, אחר כך after that, בסוף finally.'},
  {icon:'🕰️',title:'סיפור על משהו שקרה (What happened?)',minutes:'8 דק׳',minRank:0,
   goal:'עבר פשוט עם פעלים לא רגילים.',
   steps:['מבקשים סיפור על יום בלתי נשכח.','התלמיד/ה מספר/ת 4–6 משפטים.','המורה חוזר/ת על הסיפור בעבר ומבקש/ת לתקן פועל אחד.'],
   questions:['Where were you?','Who was with you?','What did you see?','What did you do?','How did it end?','What did you learn from it?'],
   fix:'כותבים על הלוח 3 פעלים לא רגילים שהתלמיד/ה השתמש/ה בהם לא נכון.'},
  {icon:'🔮',title:'סיפור על משהו שהולך לקרות (Plans)',minutes:'7 דק׳',minRank:1,
   goal:'will / going to / would like.',
   steps:['שואלים: What are you going to do next weekend?','התלמיד/ה בונה תוכנית ב-3 שלבים.','מוסיפים משאלה: I would like to…'],
   questions:['Where will you go?','Who will you go with?','What will you eat?','What would you like to change?','What will you do if it rains?','How will you get there?'],
   fix:'will + פועל בסיסי, בלי to: I will go (לא I will to go).'},
  {icon:'💭',title:'הבעת דעה (Opinion)',minutes:'7 דק׳',minRank:1,
   goal:'מבנה I think … because … בעד ונגד.',
   steps:['נותנים נושא אחד.','התלמיד/ה אומר/ת דעה + שתי סיבות.','מבקשים דעה הפוכה ומנסים לענות.'],
   questions:['Should students use phones in class?','Is homework important?','Is sport at school necessary?','Is fast food a good idea for children?','Is it better to study alone or with friends?','Should children choose their own bedtime?'],
   fix:'בודקים ש-I think בא עם נושא: I think it is (לא I think is).'},
  {icon:'🛡️',title:'הגנה על טענות (Defending a claim)',minutes:'8 דק׳',minRank:2,
   goal:'נימוק, הסכמה חלקית וניסוח מחדש.',
   steps:['המורה מציג/ה טענה.','התלמיד/ה מגן/ה על עמדה עם 2 נימוקים ודוגמה.','המורה מביא/ה טענה נגדית, והתלמיד/ה עונה: I see your point, but…'],
   questions:['Social media makes people less social. Do you agree?','Every child should learn to cook. Why?','Tests do not show real knowledge. What do you think?','Money is more important than free time. Do you agree?','Schools should start later in the morning. Why or why not?'],
   fix:'מחדדים מילות קישור: because, for example, however, that is why.'},
  {icon:'🍳',title:'תיאור תהליך בישול (Cooking process)',minutes:'8 דק׳',minRank:1,
   goal:'רצף פעולות עם first, then, next, after that, finally.',
   steps:['בוחרים מתכון פשוט: סלט, כריך או פנקייק.','התלמיד/ה מסביר/ת שלב-שלב בהווה.','מבקשים לספר את אותו תהליך בעבר: Yesterday I made…'],
   questions:['What do we need first?','How long do we cook it?','What do we do next?','What can go wrong?','Which ingredient is the most important?','How does it taste at the end?'],
   fix:'פועלי הוראה: cut, mix, add, put, cook, wait, serve.'},
  {icon:'🎬',title:'תיאור פעולות (Describing actions)',minutes:'6 דק׳',minRank:0,
   goal:'הווה ממושך: am / is / are + ing.',
   steps:['מראים תמונה או מבקשים להסתכל מהחלון.','התלמיד/ה מתאר/ת 5 פעולות שקורות עכשיו.','מוסיפים שאלה: What is he doing? What are they doing?'],
   questions:['What is the person on the left doing?','Are they working or resting?','What is happening outside?','What are you doing right now?','What is not happening in the picture?'],
   fix:'is / are לפי גוף, ופועל עם ing: she is opening, they are waiting.'},
  {icon:'📞',title:'תרחיש שיחה (Role play)',minutes:'8 דק׳',minRank:1,
   goal:'שיחה מציאותית עם תפקידים.',
   steps:['בוחרים תרחיש: מסעדה, חנות, טלפון, שדה תעופה.','המורה משחק/ת את הפקיד/ה, התלמיד/ה את הלקוח/ה.','מחליפים תפקידים ומשפרים את הביטוי החלש.'],
   questions:['Can I have the menu, please?','How much does it cost?','Could you say that again, please?','I would like to change my order.','Can I pay by card?','What time do you close?'],
   fix:'בודקים נימוס: could / would / please.'},
  {icon:'🖼️',title:'תיאור תמונה (Picture description)',minutes:'6 דק׳',minRank:0,
   goal:'תיאור מקום, אנשים וחפצים ב-5 משפטים.',
   steps:['בוחרים תמונה מהטלפון או מהספר.','התלמיד/ה מתאר/ת מה רואים, איפה, ומה קורה.','מוסיפים השוואה: bigger than / more beautiful than.'],
   questions:['What can you see in the picture?','Where is it?','Who is in the picture and what are they doing?','What is the weather like?','Which part do you like best? Why?'],
   fix:'תואר לפני שם עצם: a big blue bag, ולא a blue big bag.'},
  {icon:'🎲',title:'הסבר משחק (Explaining a game)',minutes:'7 דק׳',minRank:1,
   goal:'הוראות ברצף, הווה פשוט וציווי.',
   steps:['התלמיד/ה בוחר/ת משחק שהוא/היא אוהב/ת.','מסביר/ה את החוקים ב-4 שלבים.','המורה מנסה לשחק לפי ההוראות ושואל/ת שאלות.'],
   questions:['How many players can play?','What do you need to play?','How do you win?','What are the rules?','Why do you like this game?'],
   fix:'הוראות בהווה: you take, you move, you try – בלי ed.'},
  {icon:'📅',title:'השבוע שלי (My week timeline)',minutes:'7 דק׳',minRank:1,
   goal:'עבר, הווה ועתיד ברצף אחד.',
   steps:['התלמיד/ה מסמן/ת שלושה ימים בשבוע.','על כל יום: מה קרה, מה קורה ומה יקרה.','מחברים לכמה משפטים עם first, then, next.'],
   questions:['What did you do on Sunday?','What are you doing today?','What will you do on Friday?','Which day was the best? Why?','What would you like to change next week?'],
   fix:'בודקים את הזמן של הפועל בכל משפט – עבר, הווה או עתיד.'},
  {icon:'🏆',title:'טיעון בעד ונגד (Mini debate)',minutes:'8 דק׳',minRank:2,
   goal:'שאלות, השוואה ונימוק.',
   steps:['מחלקים את הכיתה לשתי קבוצות.','כל קבוצה מביאה שני נימוקים ודוגמה אחת.','מסכמים יחד: what is the best solution?'],
   questions:['Which is better for children: sport or music?','Should school start early?','Is it better to live in a city or in the country?','Do phones help us learn?'],
   fix:'מבקשים מכל טענה משפט מלא: I think … because …'}
];
function renderAdminLessonPlan(student){
  const level=ADMIN_LESSON_LEVEL||student.level||'A1';
  const rank=lessonRank(level);
  const sections=LESSON_PLAN_SECTIONS.filter(sec=>sec.minRank<=rank);
  const activities=LESSON_PLAN_ACTIVITIES.filter(a=>a.minRank<=rank);
  const exampleCount=sections.reduce((sum,sec)=>sum+(sec.pairs||[]).filter(p=>(p.min||0)<=rank).length,0);
  const drillCount=sections.reduce((sum,sec)=>sum+(sec.drills||[]).filter(d=>(d.min||0)<=rank).length,0);
  const levelButtons=['Pre-A1','A1','A2','B1+'].map(l=>`<button class="chip ${level===l?'active':''}" data-act="admin-lesson-level" data-level="${escA(l)}">${esc(l)}</button>`).join('');
  const rows=sections.map(sec=>{
    const pairs=(sec.pairs||[]).filter(p=>(p.min||0)<=rank);
    const drills=(sec.drills||[]).filter(d=>(d.min||0)<=rank);
    const pairTable=pairs.length?`<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr><th>המורה שואל/ת</th><th>התלמיד/ה עונה</th><th>עברית</th></tr></thead><tbody>${pairs.map(p=>`<tr><td class="ltr-line"><b>${esc(p.q)}</b> <button type="button" class="iconbtn no-print" data-say="${escA(p.q)}" title="השמעת השאלה">🔊</button></td><td class="ltr-line">${esc(p.a)}</td><td class="tiny muted">${esc(p.he)}</td></tr>`).join('')}</tbody></table></div>`:'';
    const drillTable=drills.length?`<div class="lesson-table-wrap"><table class="lesson-table lesson-drill-table"><thead><tr><th>המורה שואל/ת</th><th>התלמיד/ה עונה (משפט מלא)</th><th>עברית</th></tr></thead><tbody>${drills.map(d=>`<tr><td class="ltr-line"><b>${esc(d.q)}</b></td><td class="ltr-line">${esc(d.a)}</td><td class="tiny muted">${esc(d.he||'')}</td></tr>`).join('')}</tbody></table></div>`:'';
    return `<section class="card section lesson-section">
      <div class="lesson-sec-head"><h2>${sec.icon} ${esc(sec.title)}</h2><span class="tag">${pairs.length?`${pairs.length} שאלות ותשובות`:'כתיבה'}</span></div>
      <p class="small muted">${esc(sec.goal)}</p>
      <div class="lesson-tip">💡 ${esc(sec.tip)}</div>
      ${pairTable}
      <div class="lesson-block"><h3>🔁 שאלות חזרה לכיתה</h3><ol class="lesson-list">${(sec.questions||[]).map(q=>`<li class="ltr-line">${esc(q)} <button type="button" class="iconbtn no-print" data-say="${escA(q)}" title="השמעה">🔊</button></li>`).join('')}</ol></div>
      <div class="lesson-block"><h3>✏️ תרגול מהיר (השלמה)</h3>${drillTable}</div>
    </section>`;
  }).join('');

  const activityCards=activities.map(a=>`<article class="card flat lesson-activity">
    <div class="lesson-sec-head"><h3>${a.icon} ${esc(a.title)}</h3><span class="tag gold">${esc(a.minutes)}</span></div>
    <p class="tiny muted">${esc(a.goal)}</p>
    <ol class="lesson-list">${a.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
    <div class="lesson-block"><h4>שאלות לשיחה</h4><ul class="lesson-list">${a.questions.map(q=>`<li class="ltr-line">${esc(q)} <button type="button" class="iconbtn no-print" data-say="${escA(q)}" title="השמעה">🔊</button></li>`).join('')}</ul></div>
    <div class="tiny">🛠️ ${esc(a.fix)}</div>
  </article>`).join('');

  const studioHTML=window.LAMDA_ADMIN_LESSON_PLAN?.renderAdminLessonPlan(ADMIN_STUDENTS||[student], {
    studentKey: student.key,
    levelOverride: level,
    classicSectionsHTML: rows,
    classicActivitiesHTML: activityCards
  });

  return `<div class="page lesson-plan">
    <div class="page-head no-print">
      <button class="back" data-act="admin-lesson-close">→</button>
      <div>
        <h1 class="page-title">📚 מערך שיעור · ${esc(student.username)}</h1>
        <p class="page-sub">מותאם לרמת ${esc(level)} · 12 מודולי דקדוק שיחתי · 8 ערכות נושאי שיחה · ${exampleCount} צמדי שאלה–תשובה · ${drillCount} תרגילי השלמה · ${activities.length} פעילויות</p>
      </div>
      <div class="row" style="margin-inline-start:auto">
        <button class="btn sm ghost" data-act="admin-lesson-print">🖨️ הדפסה</button>
      </div>
    </div>
    <div class="card section no-print">
      <div class="row" style="flex-wrap:wrap;gap:6px;align-items:center">
        <span class="small"><b>רמת המערך:</b></span>${levelButtons}
        <span class="tiny muted">ברירת המחדל היא רמת התלמיד/ה (${esc(student.level||'A1')}).</span>
      </div>
    </div>
    ${studioHTML||`${rows}<div class="section-head"><h2>💬 פעילויות שיחה ותרגול דיבור</h2></div><div class="grid two">${activityCards}</div>`}
  </div>`;
}
let ADMIN_TAB='progress';
let ADMIN_FILTER='all';
let ADMIN_SORT='progress';
let ADMIN_WA_DATA=null;
let ADMIN_WA_BUSY=false;
let ADMIN_WA_ERROR='';
let ADMIN_WA_PREVIEW={};
const WA_FREQUENCY_OPTIONS=[
  ['daily','יומי (פעם ביום בשעה 18:00)'],
  ['every_2_days','כל יומיים (בשעה 18:00)'],
  ['every_3_days','כל 3 ימים (בשעה 18:00)'],
  ['every_4_days','כל 4 ימים (בשעה 18:00)'],
  ['every_5_days','כל 5 ימים (בשעה 18:00)'],
  ['every_6_days','כל 6 ימים (בשעה 18:00)'],
  ['weekly','שבועי (כל 7 ימים בשעה 18:00)'],
  ['session','לאחר כל סיום סשן באפליקציה'],
];
function formatRelativeTimeHe(iso){
  if(!iso) return 'טרם התחיל/ה';
  const diffMs=Date.now()-Date.parse(iso);
  if(!Number.isFinite(diffMs)||diffMs<0) return 'עכשיו';
  const mins=Math.floor(diffMs/60000);
  if(mins<2) return 'ממש עכשיו';
  if(mins<60) return `לפני ${mins} דק׳`;
  const hrs=Math.floor(mins/60);
  if(hrs<24) return `לפני ${hrs} שע׳`;
  const days=Math.floor(hrs/24);
  if(days===1) return 'אתמול';
  if(days<14) return `לפני ${days} ימים`;
  return new Date(iso).toLocaleDateString('he-IL');
}
function formatAdaptiveItem(item, kind){
  if(typeof item==='string') return esc(item);
  if(!item||typeof item!=='object') return '';
  if(kind==='word'){
    return `<span class="en">${esc(item.en||'')}</span>${item.he?` (${esc(item.he)})`:''}`;
  }
  const title=item.title||item.id||'';
  const acc=item.accuracy!=null?` (${item.accuracy}%)`:'';
  return `${esc(title)}${acc}`;
}
function adminStudentStatus(student){
  if(student.readyForContinuation) return {cls:'lime',label:'🏆 מוכן להמשך'};
  if(student.activeToday) return {cls:'cyan',label:'🟢 פעיל היום'};
  if(Number(student.completedExercises)>0||Number(student.xp)>0) return {cls:'purple',label:'📘 בתהליך'};
  if(student.activated) return {cls:'gold',label:'⏳ טרם תרגל'};
  return {cls:'',label:'🔒 לא הופעל'};
}
function adminStudentCard(student){
  const completed=Number(student.completedExercises)||0;
  const attempted=Number(student.attemptedExercises)||0;
  const total=Number(student.totalExercises)||attempted;
  const completion=student.overallPercent!=null
    ? Math.max(0,Math.min(100,Number(student.overallPercent)||0))
    : (total?Math.max(0,Math.min(100,Math.round(completed/total*100))):0);
  const accuracy=student.accuracy==null?'—':`${Math.max(0,Math.min(100,Number(student.accuracy)||0))}%`;
  const skills=(student.skills||[]).filter(skill=>skill.attempts>0);
  const skillLabels={vocab:'אוצר מילים',grammar:'דקדוק',listening:'שמיעה',reading:'הבנת הנקרא'};
  const units=student.unitProgress||[];
  const completedUnits=Number(student.completedUnits)||0;
  const totalUnits=Number(student.totalUnits)||units.length||8;
  const moduleStage=Math.max(1,Number(student.moduleStage)||1);
  const status=adminStudentStatus(student);
  const levelLabel=student.targetLevel&&student.targetLevel!==student.level
    ? `${student.level} → ${student.targetLevel}`
    : `${student.level}`;
  const interests=Array.isArray(student.interests)?student.interests:[];
  const weakRules=(student.adaptiveProfile?.weakRules||[]).map(r=>formatAdaptiveItem(r,'rule')).filter(Boolean);
  const weakWords=(student.adaptiveProfile?.weakWords||[]).map(w=>formatAdaptiveItem(w,'word')).filter(Boolean);
  const strongRules=(student.adaptiveProfile?.strongRules||[]).map(r=>formatAdaptiveItem(r,'rule')).filter(Boolean);
  const discInterests=(student.adaptiveProfile?.discoveredInterests||[]).map(esc).filter(Boolean);

  return `<article class="card flat admin-student-card" id="admin-card-${escA(student.key)}" data-admin-student="${escA(student.key)}">
    <div class="admin-student-head">
      <div>
        <div class="row" style="gap:7px;align-items:center">
          <h2>${esc(student.username)}</h2>
          <span class="tag ${status.cls}">${status.label}</span>
        </div>
        <div class="row" style="margin-top:5px;gap:5px">
          <span class="tag">${esc(levelLabel)}</span>
          <span class="tag purple">שלב ${moduleStage}</span>
          ${student.completedModulesCount?`<span class="tag lime">✓ ${student.completedModulesCount} מודולים הושלמו</span>`:''}
        </div>
      </div>
      <div class="admin-pct-badge" title="השלמת המודול הנוכחי">
        <b>${completion}%</b>
        <span>${completedUnits}/${totalUnits} יח׳</span>
      </div>
    </div>

    <div class="tiny muted" style="margin-top:7px">
      ${esc(student.learningLanguage||'English')} · פעילות אחרונה: <b>${esc(formatRelativeTimeHe(student.lastActive))}</b>
      ${student.activeToday?` · היום: <b>${Number(student.dailyXp)||0} XP</b> (${Number(student.dailyAnswers)||0} תשובות, ${Number(student.dailyChats)||0} שיחות)`:''}
    </div>

    <div class="admin-progress-block">
      <div class="row">
        <span class="small">התקדמות במודול (${esc(student.curriculum?.title||`מודול שלב ${moduleStage}`)})</span>
        <b class="small spacer" style="text-align:end">${completed}${total?` / ${total}`:''} תרגילים (${completion}%)</b>
      </div>
      <div class="admin-progress-track" role="img" aria-label="${completion}% מהתרגילים הושלמו"><i style="width:${completion}%"></i></div>
    </div>

    <div class="admin-kpis">
      <div class="admin-kpi"><b>${Number(student.xp)||0}</b><span>XP</span></div>
      <div class="admin-kpi"><b>${Number(student.streak)||0} 🔥</b><span>ימי רצף</span></div>
      <div class="admin-kpi"><b>${accuracy}</b><span>דיוק</span></div>
      <div class="admin-kpi"><b>${Number(student.masteredWords)||0}</b><span>מילים יציבות</span></div>
    </div>

    <div class="row tiny muted" style="margin-top:8px;gap:10px">
      <span>💬 שיחות AI: <b>${Number(student.chatSessions)||0}</b></span>
      <span>📝 מבחן מסכם: <b>${student.examBest?`${student.examBest}/100`:'טרם בוצע'}</b></span>
      <span>✏️ תשובות: <b>${Number(student.totalAnswers)||0}</b></span>
    </div>

    ${units.length?`<div class="admin-unit-bars" aria-label="התקדמות ביחידות">${units.map(unit=>{
      const percent=Math.max(0,Math.min(100,Number(unit.percent)||0));
      return `<div class="admin-mini-bar">
        <span title="${esc(unit.title)}">${esc(unit.title)}</span>
        <div class="admin-progress-track"><i style="width:${percent}%"></i></div>
        <b>${unit.total?`${unit.completed}/${unit.total}`:`${percent}%`}</b>
      </div>`;
    }).join('')}</div>`:''}

    ${skills.length?`<div class="admin-skill-bars">${skills.map(skill=>{
      const percent=skill.accuracy==null?0:Math.max(0,Math.min(100,Number(skill.accuracy)||0));
      return `<div class="admin-mini-bar"><span>${skillLabels[skill.key]||esc(skill.key)}</span><div class="admin-progress-track"><i style="width:${percent}%"></i></div><b>${skill.accuracy==null?'—':`${percent}%`}</b></div>`;
    }).join('')}</div>`:''}

    ${(weakRules.length||weakWords.length||strongRules.length||discInterests.length)?`
    <div class="card flat" style="margin-top:9px;padding:10px;border-color:rgba(192,132,252,.35);background:rgba(192,132,252,.06)">
      <div class="tiny" style="font-weight:800;color:var(--purple)">🧠 תובנות אדפטיביות:</div>
      ${weakRules.length?`<div class="tiny muted" style="margin-top:4px">לחיזוק: <b>${weakRules.join(' · ')}</b></div>`:''}
      ${weakWords.length?`<div class="tiny muted" style="margin-top:2px">מילים לחיזוק: <b>${weakWords.join(', ')}</b></div>`:''}
      ${strongRules.length?`<div class="tiny muted" style="margin-top:2px">שליטה חזקה: <b>${strongRules.join(' · ')}</b></div>`:''}
      ${discInterests.length?`<div class="tiny muted" style="margin-top:2px">תחומי עניין שהתגלו: <b>${discInterests.join(' · ')}</b></div>`:''}
    </div>`:''}

    ${interests.length?`<div class="tiny muted" style="margin-top:7px">תחומי עניין: ${interests.map(esc).join(' · ')}</div>`:''}

    ${student.pendingNextCurriculum?`<div class="card flat" style="margin-top:8px;padding:10px;border-color:rgba(255,201,77,.4);background:rgba(255,201,77,.07)">
      <div class="row" style="justify-content:space-between;align-items:center">
        <div>
          <span class="tag gold">⏳ מודול הבא מוכן (${esc(student.pendingNextCurriculum.level)})</span>
          <div class="small" style="margin-top:4px"><b>${esc(student.pendingNextCurriculum.title)}</b></div>
          <div class="tiny muted">ייפתח אוטומטית בציון 80/100 במבחן המסכם או באישור מיידי שלך.</div>
        </div>
        <button class="btn xs primary" data-act="admin-approve-next-curriculum" data-key="${escA(student.key)}">✅ אשר ופתח</button>
      </div>
    </div>`:''}

    <div class="admin-student-actions row" style="flex-wrap:wrap;gap:6px">
      <button class="btn xs primary" data-act="admin-impersonate" data-key="${escA(student.key)}">${student.activated?'כניסה לחשבון':'בדיקת החשבון'}</button>
      <button class="btn xs ghost" data-act="admin-optimize-student" data-key="${escA(student.key)}" title="ניתוח מילים וכללים חלשים ויצירת אימון חיזוק אישי דרך בריכת ה-AI">🧠 מיטוב פדגוגי AI</button>
      ${moduleStage<3?`<button class="btn xs ghost" data-act="admin-advance-module" data-key="${escA(student.key)}" title="פתח את מודול ההמשך המובנה לשלב ${moduleStage+1}">🚀 פתח שלב ${moduleStage+1}</button>`:''}
      ${(student.pendingNextCurriculum||student.readyForContinuation)&&(moduleStage<3||student.pendingNextCurriculum)?`<button class="btn xs primary" data-act="admin-advance-adapted" data-key="${escA(student.key)}" title="פתח את השלב הבא עם תוכן חדש ומותאם לרמה, לתחומי העניין ולנקודות החלשות">✨ פתח שלב מותאם ${Math.min(3,moduleStage+1)}</button>`:''}
      <button class="btn xs ghost" data-act="admin-edit-curriculum" data-key="${escA(student.key)}" data-mode="replace">עריכת מסלול</button>
      <button class="btn xs ghost" data-act="admin-edit-curriculum" data-key="${escA(student.key)}" data-mode="next">✨ הכנת מודול AI הבא</button>
      <button class="btn xs ghost" data-act="admin-lesson" data-key="${escA(student.key)}">📚 מערך שיעור</button>
      <button class="btn xs ghost" data-act="admin-view-reports" data-key="${escA(student.key)}">📊 דוחות (${student.completedModulesCount||0})</button>
      <button class="btn xs ghost" data-act="admin-reset-code" data-key="${escA(student.key)}">${student.activated?'קוד איפוס':'קוד הפעלה'}</button>
      <button class="btn xs ghost" data-act="admin-set-password" data-key="${escA(student.key)}">🔑 קביעת סיסמה</button>
    </div>
    ${ADMIN_RESET_CODES[student.key]?`<div class="tiny" style="margin-top:7px;direction:ltr"><code>${esc(ADMIN_RESET_CODES[student.key])}</code> <button class="btn xs ghost" data-copy="${escA(ADMIN_RESET_CODES[student.key])}">העתקה</button></div>`:''}
  </article>`;
}
function renderAdminProgressTable(students){
  if(!students.length) return '<p class="small muted">אין תלמידים תואמים לסינון הנבחר.</p>';
  return `<div class="admin-table-wrap">
    <table class="admin-progress-table">
      <thead>
        <tr>
          <th>תלמיד/ה</th>
          <th>רמה / שלב</th>
          <th>התקדמות במודול</th>
          <th>יחידות</th>
          <th>דיוק</th>
          <th>רצף / XP</th>
          <th>פעילות אחרונה</th>
          <th>סטטוס</th>
        </tr>
      </thead>
      <tbody>
        ${students.map(s=>{
          const pct=Math.max(0,Math.min(100,Number(s.overallPercent)||0));
          const acc=s.accuracy==null?'—':`${s.accuracy}%`;
          const st=adminStudentStatus(s);
          return `<tr class="admin-table-row" data-act="admin-scroll-student" data-key="${escA(s.key)}">
            <td><b>${esc(s.username)}</b></td>
            <td><span class="tag">${esc(s.level)}</span> <span class="tiny muted">שלב ${Number(s.moduleStage)||1}</span></td>
            <td>
              <div class="admin-table-bar">
                <div class="admin-progress-track"><i style="width:${pct}%"></i></div>
                <b>${pct}%</b>
              </div>
            </td>
            <td><b>${Number(s.completedUnits)||0}</b>/${Number(s.totalUnits)||8}</td>
            <td>${acc}</td>
            <td><b>${Number(s.xp)||0}</b> XP · ${Number(s.streak)||0}🔥</td>
            <td class="tiny muted">${esc(formatRelativeTimeHe(s.lastActive))}</td>
            <td><span class="tag ${st.cls}">${st.label}</span></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}
const CLOUDFLARE_AI_PROXY_WORKER_CODE = `// Lamdaa AI Pool — Cloudflare Worker Proxy (Z.AI / Groq / OpenRouter / Gemini)
// Settings -> Variables and Secrets:
//   UPSTREAM_API_KEY (Secret) = מפתח ה-API שלך מ-Z.AI / Groq / OpenRouter
//   UPSTREAM_URL     (Text)   = https://api.z.ai/api/paas/v4/chat/completions
//                            או https://api.groq.com/openai/v1/chat/completions
//   UPSTREAM_MODEL   (Text)   = glm-4.7-flash  |  llama-3.3-70b-versatile  |  openrouter/free
//   ALLOWED_ORIGINS  (Text)   = https://lamdaa.org,https://wonderful-squirrel-816721.netlify.app

const DEFAULT_ALLOWED = ['https://lamdaa.org', 'https://www.lamdaa.org', 'https://wonderful-squirrel-816721.netlify.app'];

function corsHeaders(origin, list) {
  const allow = !origin || list.includes('*') || list.includes(origin) ? (origin || '*') : list[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const list = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const cors = corsHeaders(request.headers.get('Origin') || '', list.length ? list : DEFAULT_ALLOWED);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return new Response(JSON.stringify({ ok: true, model: env.UPSTREAM_MODEL || 'auto', configured: Boolean(env.UPSTREAM_API_KEY) }), {
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }
    if (request.method !== 'POST' || !['/chat', '/v1/chat/completions', '/chat/completions'].includes(url.pathname)) {
      return new Response(JSON.stringify({ error: 'Use POST /chat' }), { status: 404, headers: { ...cors, 'Content-Type': 'application/json' } });
    }
    if (!env.UPSTREAM_API_KEY) {
      return new Response(JSON.stringify({ error: 'UPSTREAM_API_KEY secret missing' }), { status: 503, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    const body = await request.json().catch(() => ({}));
    const upstreamUrl = String(env.UPSTREAM_URL || 'https://api.z.ai/api/paas/v4/chat/completions').trim();
    const headers = { 'Content-Type': 'application/json', Authorization: \`Bearer \${env.UPSTREAM_API_KEY}\` };
    if (upstreamUrl.includes('openrouter.ai')) {
      headers['HTTP-Referer'] = 'https://lamdaa.org';
      headers['X-Title'] = 'Lamdaa Language Coach';
    }

    const res = await fetch(upstreamUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: String(env.UPSTREAM_MODEL || body.model || 'glm-4.7-flash').trim(),
        messages: Array.isArray(body.messages) ? body.messages : [],
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.7,
        max_tokens: typeof body.max_tokens === 'number' ? Math.min(6000, Math.max(16, body.max_tokens)) : 1200,
        ...(body.stream ? { stream: true } : {}),
      }),
    });

    return new Response(res.body, {
      status: res.status,
      headers: { ...cors, 'Content-Type': res.headers.get('content-type') || 'application/json', 'Cache-Control': 'no-store' },
    });
  },
};`;

function renderAdminAiModels(){
  if(ADMIN_AI_BUSY&&!ADMIN_AI_MODELS) return '<p class="small muted">טוען הגדרות AI…</p>';
  if(!ADMIN_AI_MODELS) return `<p class="small muted">${esc(ADMIN_AI_ERROR||'הגדרות המודלים עדיין לא נטענו.')}</p>`;
  const providers=ADMIN_AI_MODELS.providers||[];
  const poolHealth=ADMIN_AI_MODELS.poolHealth||{};
  const freeBuiltInCount=(ADMIN_AI_MODELS.freePresets||[]).length||6;
  const activeOptions=providers.map(provider=>`<option value="${escA(provider.id)}" ${ADMIN_AI_MODELS.activeProviderId===provider.id?'selected':''}>${esc(provider.name)} · ${esc(provider.model)}${provider.isFree?' (חינמי / Worker)':''}</option>`).join('');
  const rows=providers.map((provider, idx)=>{
    const isFree = Boolean(provider.isFree || provider.kind==='worker' || provider.apiUrl?.includes('pollinations.ai') || provider.apiUrl?.includes('workers.dev'));
    const h=poolHealth[provider.id];
    const healthTag=h
      ?(h.coolingDown
        ?`<span class="tag gold" title="${escA(h.lastError||'')}">⏳ קירור זמני (60ש׳)</span>`
        :`<span class="tag lime">✅ תקין (${h.successCount||0} בקשות)</span>`)
      :'';
    return `<article class="card section" data-admin-model-provider="${escA(provider.id)}" data-is-free="${isFree}">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
      <span class="tag">#${idx+1}</span>
      <b style="font-size:0.95rem">${esc(provider.name)}</b>
      ${ADMIN_AI_MODELS.activeProviderId===provider.id?'<span class="tag lime">⭐ ראשי בבריכה</span>':'<span class="tiny muted">גיבוי אוטומטי בבריכה</span>'}
      ${isFree?'<span class="tag success" style="font-size:0.75rem">✨ ללא מפתח באפליקציה</span>':''}
      ${healthTag}
    </div>
    <div class="grid two">
      <div class="field"><label>שם לתצוגה</label><input data-model-name value="${escA(provider.name)}" maxlength="80"></div>
      <div class="field"><label>סוג ספק</label><select data-model-kind>
        <option value="worker" ${provider.kind==='worker'?'selected':''}>Cloudflare Worker Proxy (מומלץ)</option>
        <option value="zai" ${provider.kind==='zai'?'selected':''}>Z.AI (GLM-4.7-Flash חינמי)</option>
        <option value="groq" ${provider.kind==='groq'?'selected':''}>Groq (Llama 3.3 / 3.1 חינמי)</option>
        <option value="openrouter" ${provider.kind==='openrouter'?'selected':''}>OpenRouter (openrouter/free)</option>
        <option value="gemini" ${provider.kind==='gemini'?'selected':''}>Google Gemini (OpenAI API)</option>
        <option value="openai-compatible" ${provider.kind==='openai-compatible'?'selected':''}>OpenAI-compatible / Pollinations</option>
      </select></div>
    </div>
    <div class="field"><label>כתובת API</label><input data-model-url class="ltr" type="url" value="${escA(provider.apiUrl)}" placeholder="https://my-worker.subdomain.workers.dev/chat"><div class="help">הדבק כתובת Cloudflare Worker (למשל <code>.../chat</code>) או כתובת OpenAI-compatible ישירה (Z.AI / Groq / OpenRouter / Gemini).</div></div>
    <div class="grid two">
      <div class="field"><label>מזהה מודל</label><input data-model-name-id class="ltr" value="${escA(provider.model)}" maxlength="160"></div>
      <div class="field"><label>מפתח API ${provider.hasApiKey?'(מוגדר ומוצפן; השאר ריק כדי לשמור)':isFree?'(לא נדרש — המפתח ב-Worker או ספק חינמי)':'(חובה לחיבור ישיר)'}</label><input data-model-key class="ltr" type="password" autocomplete="new-password" spellcheck="false" placeholder="${provider.hasApiKey?'•••••••• (מוגדר בשרת)':isFree?'לא נדרש מפתח כאן':'הדבק מפתח API'}"></div>
    </div>
    <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
      <button class="btn xs ghost" data-act="admin-test-ai-model" data-id="${escA(provider.id)}">🧪 בדיקת חיבור</button>
      <button class="btn xs danger" data-act="admin-remove-ai-model" data-id="${escA(provider.id)}">🗑️ הסרה מהבריכה</button>
      ${provider.hasApiKey?'<span class="tiny muted">🔒 המפתח מוצפן AES-256 ונשאר בשרת</span>':isFree?'<span class="tiny muted">🌐 פועל ללא מפתח בצד האפליקציה</span>':''}
    </div>
  </article>`;
  }).join('');

  return `<div class="section">
    <div class="card section">
      <h2 style="font-size:1.1rem">🤖 בריכת ה-AI (Failover Pool) — שיחות תלמידים + מיטוב פדגוגי אוטומטי</h2>
      <p class="small muted" style="line-height:1.6">
        כל הספקים שמוגדרים כאן פועלים יחד כ<b>בריכת AI חכמה עם Failover אוטומטי</b>: המערכת מנסה קודם את המודל הראשי, ואם הוא עמוס או הגיע למכסה — עוברת מיד לספק הבא בבריכה (ומכניסה ספק שנכשל לקירור של 60 שניות).
        בנוסף פועלים ברקע <b>${freeBuiltInCount} מקורות חינמיים מובנים ללא מפתח</b> (Cloudflare Workers + Pollinations Fast / OpenAI / Mistral / Reasoning).
      </p>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0">
        <span class="tag lime">🔌 ספקים אישיים בבריכה: ${providers.length}</span>
        <span class="tag">🌐 מקורות חינמיים מובנים ברקע: ${freeBuiltInCount}</span>
        <span class="tag gold">💬 מזין שיחות AI + 🧠 מיטוב פדגוגי אוטומטי</span>
      </div>

      <div style="background:var(--bg2);border:1px dashed var(--border);border-radius:12px;padding:12px;margin:12px 0">
        <div style="font-weight:700;font-size:0.86rem;margin-bottom:8px">✨ הוספת מקורות חינמיים ללא מפתח (פועל מיד):</div>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="cloudflare-gefen-ai">🌐 CF Worker (gefen-ai)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="cloudflare-tight-cake">🌐 CF Worker (tight-cake 120B)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="pollinations-fast">⚡ Pollinations Fast</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="pollinations-openai">🟢 Pollinations OpenAI</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="pollinations-mistral">🌀 Pollinations Mistral</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="pollinations-reasoning">🧠 Pollinations Reasoning</button>
        </div>
        <div style="font-weight:700;font-size:0.86rem;margin-bottom:8px">🚀 תבניות חינם / Free-Tier מומלצות (Z.AI, Groq, OpenRouter, Gemini & Cloudflare Worker):</div>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button class="btn xs primary" data-act="admin-add-free-model" data-preset="custom-cf-worker">☁️ + Cloudflare Worker מותאם (Z.AI / Groq)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="zai-glm-4-7-flash">🟣 + Z.AI GLM-4.7-Flash (חינמי 100%)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="zai-glm-4-5-flash">🟣 + Z.AI GLM-4.5-Flash (גיבוי חינמי)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="groq-llama-3-3-70b">⚡ + Groq Llama 3.3 70B (חינמי)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="groq-llama-3-1-8b">⚡ + Groq Llama 3.1 8B (14.4K/יום)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="openrouter-free">🔀 + OpenRouter Free (20+ מודלים)</button>
          <button class="btn xs ghost" data-act="admin-add-free-model" data-preset="gemini-2-5-flash">💎 + Gemini 2.5 Flash (חינמי)</button>
        </div>
      </div>

      ${providers.length?`<div class="field"><label for="admin-ai-active">מודל ראשי מועדף בבריכה (השאר ישמשו כגיבוי אוטומטי לפי הסדר)</label><select id="admin-ai-active">${activeOptions}</select></div>`:'<p class="tiny muted">עדיין לא הוגדרו מודלים אישיים — 6 המקורות החינמיים המובנים פעילים אוטומטית ברקע.</p>'}
      ${rows}
      ${ADMIN_AI_ERROR?`<div class="auth-error" style="margin:10px 0">${esc(ADMIN_AI_ERROR)}</div>`:''}
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
        <button class="btn sm ghost" data-act="admin-add-ai-model">+ הוסף מודל ידני</button>
        <button class="btn sm primary" data-act="admin-save-ai-models" ${ADMIN_AI_BUSY?'disabled':''}>${ADMIN_AI_BUSY?'שומר…':'💾 שמירת בריכת ה-AI'}</button>
      </div>
    </div>

    <div class="card section" style="border-color:rgba(192,132,252,.4);background:linear-gradient(135deg,rgba(192,132,252,.07),rgba(96,165,250,.05))">
      <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <h2 style="font-size:1.05rem;margin-bottom:4px">🧠 מיטוב פדגוגי אוטומטי לכל תלמיד (דרך בריכת ה-AI)</h2>
          <p class="small muted" style="margin:0;line-height:1.6">
            בריכת ה-AI משמשת אוטומטית הן ל<b>שיחות התרגול</b> והן ל<b>מיטוב פדגוגי חכם</b>: המערכת מנתחת לכל תלמיד את המילים שטעה בהן, הטעויות האחרונות והשליטה ב-5 יסודות האנגלית (פעלים בעבר, <code>'s</code> שיוך, זמנים/ימים/מספרים, תיאור חפצים ואירועים, <code>to/of/are/is/a/an</code> ומילות קישור) ובונה עבורו אימון חיזוק אישי שנשמר ישר בחשבון שלו!
          </p>
        </div>
        <button class="btn sm primary" data-act="admin-optimize-all-students">⚡ הפעל מיטוב פדגוגי לכל התלמידים עכשיו</button>
      </div>
      <div class="tiny muted" style="margin-top:8px">💡 בנוסף, המערכת מפעילה מיטוב אוטומטי ברקע אצל כל תלמיד אחרי 4 טעויות או 8 תשובות, ואפשר גם ללחוץ <b>🧠 מיטוב פדגוגי AI</b> בכרטיס של כל תלמיד בלשונית התלמידים.</div>
    </div>

    <div class="card section">
      <h2 style="font-size:1.08rem;margin-bottom:6px">📘 מדריך מפורט לאדמין: הגדרת Z.AI, Groq ו-Cloudflare Workers וחיבורם לבריכת ה-AI</h2>
      <p class="small muted" style="margin-bottom:14px;line-height:1.6">
        רוצה להוסיף כוח AI חינמי, מהיר ויציב במיוחד בלי לחשוף מפתחות API ובלי לשלם? העיקרון פשוט: פותחים מפתח חינמי ב-<b>Z.AI</b> וב-<b>Groq</b>, עוטפים כל אחד מהם ב-<b>Cloudflare Worker</b> חינמי (100,000 בקשות ביום בחינם!), ומדביקים את כתובת ה-Worker לתוך הבריכה למעלה.
      </p>

      <div class="ai-guide-steps">
        <div class="ai-guide-step">
          <div class="ai-guide-num">1</div>
          <div>
            <b>פתיחת מפתח API חינמי ב-Z.AI (מודל GLM-4.7-Flash — חינם לגמרי!)</b>
            <ol class="ai-guide-list">
              <li>נכנסים לאתר <a href="https://z.ai" target="_blank" rel="noopener">z.ai</a> (או <a href="https://docs.z.ai" target="_blank" rel="noopener">docs.z.ai</a>) ונרשמים לחשבון מפתח חינמי.</li>
              <li>נכנסים ל-<b>API Keys</b> ולוחצים <b>Create API Key</b> — מעתיקים את המפתח.</li>
              <li>פרטי החיבור של Z.AI:
                <div class="ai-guide-meta" dir="ltr">
                  <div><b>UPSTREAM_URL:</b> <code>https://api.z.ai/api/paas/v4/chat/completions</code></div>
                  <div><b>UPSTREAM_MODEL:</b> <code>glm-4.7-flash</code> (חינמי 100%) או <code>glm-4.5-flash</code> (גיבוי חינמי)</div>
                </div>
              </li>
            </ol>
          </div>
        </div>

        <div class="ai-guide-step">
          <div class="ai-guide-num">2</div>
          <div>
            <b>פתיחת מפתח API חינמי ב-Groq (הכי מהיר לשיחות ולמיטוב פדגוגי!)</b>
            <ol class="ai-guide-list">
              <li>נכנסים ל-<a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a> ונכנסים עם חשבון Google.</li>
              <li>לוחצים <b>Create API Key</b>, נותנים שם (למשל <code>lamda-app</code>) ומעתיקים את המפתח (מתחיל ב-<code>gsk_...</code>).</li>
              <li>פרטי החיבור של Groq:
                <div class="ai-guide-meta" dir="ltr">
                  <div><b>UPSTREAM_URL:</b> <code>https://api.groq.com/openai/v1/chat/completions</code></div>
                  <div><b>UPSTREAM_MODEL:</b> <code>llama-3.3-70b-versatile</code> (1,000 בקשות/יום, איכותי מאוד) או <code>llama-3.1-8b-instant</code> (14,400 בקשות/יום!)</div>
                </div>
              </li>
            </ol>
          </div>
        </div>

        <div class="ai-guide-step">
          <div class="ai-guide-num">3</div>
          <div>
            <b>בונוס — מקורות חינמיים נוספים שאפשר להוסיף באותה שיטה:</b>
            <ul class="ai-guide-list">
              <li><b>OpenRouter Free Router:</b> מפתח חינמי ב-<a href="https://openrouter.ai/keys" target="_blank" rel="noopener">openrouter.ai/keys</a> · כתובת <code dir="ltr">https://openrouter.ai/api/v1/chat/completions</code> · מודל <code dir="ltr">openrouter/free</code> (בוחר אוטומטית בין 20+ מודלים חינמיים!).</li>
              <li><b>Google Gemini 2.5 Flash:</b> מפתח חינמי ב-<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> · כתובת <code dir="ltr">https://generativelanguage.googleapis.com/v1beta/openai/chat/completions</code> · מודל <code dir="ltr">gemini-2.5-flash</code>.</li>
            </ul>
          </div>
        </div>

        <div class="ai-guide-step">
          <div class="ai-guide-num">4</div>
          <div>
            <b>הקמת Cloudflare Worker לחיבור Z.AI או Groq לבריכת ה-AI (לוקח 2 דקות!)</b>
            <ol class="ai-guide-list">
              <li>נכנסים ל-<a href="https://dash.cloudflare.com" target="_blank" rel="noopener">dash.cloudflare.com</a> → בתפריט הצד בוחרים <b>Workers &amp; Pages</b> → לוחצים <b>Create</b> → <b>Create Worker</b>.</li>
              <li>נותנים לו שם ברור, למשל <code dir="ltr">lamda-zai-worker</code> (ואחר כך אפשר להקים עוד אחד בשם <code dir="ltr">lamda-groq-worker</code> לגיבוי כפול!), ולוחצים <b>Deploy</b>.</li>
              <li>לוחצים <b>Edit Code</b>, מוחקים את הקוד הקיים, מדביקים את הקוד המוכן שלמטה, ולוחצים <b>Deploy</b> שוב.</li>
              <li>חוזרים לדף ה-Worker → לשונית <b>Settings</b> → <b>Variables and Secrets</b> → לוחצים <b>Add</b> ומוסיפים את 3 המשתנים הבאים:
                <div class="ai-guide-meta" dir="ltr">
                  <div>1. <b>UPSTREAM_API_KEY</b> (Type: <b>Secret</b>) → המפתח מ-Z.AI או מ-Groq</div>
                  <div>2. <b>UPSTREAM_URL</b> (Type: <b>Text</b>) → <code>https://api.z.ai/api/paas/v4/chat/completions</code> (או של Groq)</div>
                  <div>3. <b>UPSTREAM_MODEL</b> (Type: <b>Text</b>) → <code>glm-4.7-flash</code> (או <code>llama-3.3-70b-versatile</code>)</div>
                  <div>4. (אופציונלי) <b>ALLOWED_ORIGINS</b> (Type: <b>Text</b>) → <code>https://lamdaa.org,https://wonderful-squirrel-816721.netlify.app</code></div>
                </div>
              </li>
              <li>מעתיקים את כתובת ה-Worker שקיבלתם מ-Cloudflare ומוסיפים בסופה <code dir="ltr">/chat</code>, למשל:
                <div class="ai-guide-meta" dir="ltr"><code>https://lamda-zai-worker.&lt;your-subdomain&gt;.workers.dev/chat</code></div>
              </li>
              <li>חוזרים לחלק העליון של הדף הזה → לוחצים <b>☁️ + Cloudflare Worker מותאם</b> → מדביקים את הכתובת → משאירים שדה מפתח ריק (כי המפתח שמור מאובטח בתוך Cloudflare!) → לוחצים <b>💾 שמירת בריכת ה-AI</b> → ואז <b>🧪 בדיקת חיבור</b>!</li>
            </ol>
          </div>
        </div>

        <div class="ai-guide-step">
          <div class="ai-guide-num">5</div>
          <div>
            <b>טיפ זהב לבריכה בלתי ניתנת לעצירה 🏆</b>
            <p class="small muted" style="margin:4px 0 0;line-height:1.6">
              הקימו <b>2 וורקרים נפרדים</b> — אחד ל-<b>Groq Llama 3.3 70B</b> (מהירות על) ואחד ל-<b>Z.AI GLM-4.7-Flash</b> (חינמי 100%) — והוסיפו את שניהם לבריכת ה-AI למעלה, יחד עם <b>OpenRouter Free</b> או <b>Pollinations</b> כגיבוי שלישי. כך אם תלמידים רבים משוחחים בו-זמנית או שהמערכת מריצה מיטוב פדגוגי אוטומטי לכל הכיתה, הבריכה תחליק אוטומטית בין הספקים בלי שום הפסקת שירות!
            </p>
          </div>
        </div>
      </div>

      <div style="margin-top:14px">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
          <b class="small">💻 קוד מוכן להדבקה ב-Cloudflare Worker (<code>templates/ai-proxy-worker.js</code>):</b>
          <button type="button" class="btn xs primary" data-act="admin-copy-worker-code">📋 העתק קוד Worker</button>
        </div>
        <pre id="admin-cf-worker-code" dir="ltr" style="max-height:310px;overflow:auto;padding:12px;border-radius:10px;background:#0b1220;color:#dbeafe;border:1px solid var(--border);font-size:0.78rem;line-height:1.5;text-align:left;white-space:pre">${esc(CLOUDFLARE_AI_PROXY_WORKER_CODE)}</pre>
      </div>
    </div>
  </div>`;
}
function adminBotBridgeBody(bridge){
  const b=bridge||{};
  const qr=b.qrDataUrl||'';
  const connected=Boolean(b.connected);
  const pairCode=b.pairCode||'';
  const pairPhone=b.pairCodePhone?`<span dir="ltr">${esc(b.pairCodePhone)}</span>`:'';
  const lastSeen=b.lastSeenAt?`<span class="tiny muted">הבוט דיווח לאחרונה: ${esc(formatRelativeTimeHe(b.lastSeenAt))}</span>`:'';
  const phoneLine=b.phone?`<span dir="ltr">${esc(b.phone)}</span>`:'';
  const liveTag=b.botLive
    ? '<span class="tag lime" style="align-self:center">🟢 הבוט פעיל</span>'
    : '<span class="tag" style="align-self:center;background:#fee2e2;color:#991b1b">🔴 הבוט לא פעיל</span>';
  const reconnectBtn=(label)=>'<button class="btn xs ghost" data-act="admin-wa-reconnect">'+label+'</button>';
  if(connected){
    return `<div>✅ <b>הוואטסאפ מחובר לבוט</b>${phoneLine?` — ${phoneLine}`:''}. הדוחות נשלחים מהמספר שלך כל עוד הבוט רץ במחשב.</div>
      <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">${liveTag}${lastSeen}</div>
      <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
        ${reconnectBtn('🔄 נתק וחבר מחדש (ברקוד חדש)')}
        <span class="tiny muted" style="align-self:center">אם הוואטסאפ התנתק — לחץ כאן ותופיע כאן ברקוד חדש לסריקה.</span>
      </div>`;
  }
  let body=`<div class="row" style="margin-bottom:8px;gap:8px;flex-wrap:wrap">${liveTag}</div>
    <p class="small muted" style="margin:0 0 10px">הבוט לא מחובר כרגע. אפשר לסרוק ברקוד (מתחלף כל ~20 שניות — התצוגה כאן מתרעננת לבד) או להתחבר לפי מספר טלפון עם קוד התאמה.</p>`;
  if(pairCode){
    body=`<div style="padding:12px;border-radius:12px;background:var(--bg2);border:1px dashed var(--border)">
      <div style="font-size:.9rem;margin-bottom:4px">🔢 <b>קוד התאמה</b> ${pairPhone?`למספר ${pairPhone}`:''}</div>
      <div style="font-size:2rem;font-weight:800;letter-spacing:6px;direction:ltr">${esc(pairCode)}</div>
      <div class="tiny muted" style="margin-top:6px">בטלפון: <b>וואטסאפ → הגדרות → מכשירים מקושרים → קישור עם מספר טלפון</b>, והזן את הקוד. הקוד מתחלף לבד; אם פג תוקף — לחץ שוב על „שלח קוד התאמה”.</div>
      <button class="btn xs ghost" data-act="admin-wa-pair-cancel" style="margin-top:10px">✋ ביטול — חזור לברקוד</button>
    </div>`;
  }
  if(qr && !pairCode){
    const qrAge=b.qrUpdatedAt?`<span class="tiny muted">הברקוד נוצר ${esc(formatRelativeTimeHe(b.qrUpdatedAt))} ומתחלף לבד כל ~20 שניות — אם סריקה לא הצליחה, המתן לברקוד הבא וסרוק שוב.</span>`:'';
    body+=`<div style="background:#fff;border-radius:14px;padding:12px;display:inline-block;margin-top:6px"><img id="wa-bot-qr-img" src="${escA(qr)}" alt="ברקוד לחיבור וואטסאפ" width="320" height="320" style="display:block;width:320px;height:320px;image-rendering:pixelated"></div>
      <p class="small muted" style="margin:10px 0 0">סרוק מהטלפון: <b>וואטסאפ → הגדרות → מכשירים מקושרים → קישור מכשיר</b>.</p>
      ${qrAge}`;
  }else if(!pairCode){
    body+=b.botLive
      ? `<p class="small muted">🚀 הבוט פעיל במחשב ויוצר ברקוד עכשיו — הוא יופיע כאן לבד בתוך כמה שניות.</p>`
      : `<p class="small muted">⚠️ <b>הבוט לא מחובר כרגע — ההורים לא מקבלים דוחות.</b><br>הפעל אותו מהמחשב: <code>cd sender && npm start</code> — הברקוד יופיע כאן לבד אחרי כמה שניות.</p>`;
  }
  return `${body}<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
      ${reconnectBtn('🔄 אפס חיבור והצג ברקוד חדש')}
      <span class="tiny muted" style="align-self:center">מוחק את החיבור השמור ומבקש מהבוט ברקוד חדש.</span>
    </div>
    <div class="row" style="margin-top:8px">${lastSeen}</div>`;
}
function renderAdminBotBridge(autosend){
  const bridge=autosend?.botBridge||{};
  ensureAdminBotPolling();
  return `<div class="card section">
    <div class="section-head">
      <h2>📷 חיבור הוואטסאפ לבוט — ברקוד או מספר טלפון</h2>
    </div>
    <div id="wa-bot-bridge-body">${adminBotBridgeBody(bridge)}</div>
    <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div class="field" style="margin:0;flex:1;min-width:220px">
        <label for="wa-pair-phone">חיבור לפי מספר טלפון (בלי סריקה)</label>
        <input id="wa-pair-phone" type="tel" dir="ltr" placeholder="972501234567">
        <div class="help">הזן את מספר הוואטסאפ שאליו תתחבר ולחץ על הכפתור — יופיע קוד התאמה להזנה בטלפון.</div>
      </div>
      <button class="btn sm primary" data-act="admin-wa-pair">🔢 שלח קוד התאמה</button>
      <button class="btn sm ghost" data-act="admin-wa-refresh-qr">🔄 רענון</button>
    </div>
  </div>`;
}
let ADMIN_BOT_POLL_TIMER=null;
function ensureAdminBotPolling(){
  if(ADMIN_BOT_POLL_TIMER) return;
  ADMIN_BOT_POLL_TIMER=setInterval(async()=>{
    if(typeof parts!=='function'||parts()[0]!=='admin'||ADMIN_TAB!=='whatsapp'||!window.adminApi?.isEnabled()) return;
    const box=document.getElementById('wa-bot-bridge-body');
    if(!box) return;
    try{
      const res=await window.adminApi.getWhatsAppBot();
      const bridge=res?.botBridge||{};
      if(ADMIN_WA_DATA) ADMIN_WA_DATA.autosend={...(ADMIN_WA_DATA.autosend||{}),botBridge:bridge};
      const pollErr=document.getElementById('wa-bot-poll-error');
      if(pollErr) pollErr.remove();
      // לא מחליפים את ה-HTML אם שום דבר לא השתנה — שלא יהבהב הברקוד.
      const sig=[bridge.connected,bridge.qrUpdatedAt,bridge.pairCode,bridge.phone,bridge.botLive,bridge.lastSeenAt].join('|');
      if(box.dataset.sig===sig) return;
      box.dataset.sig=sig;
      box.innerHTML=adminBotBridgeBody(bridge);
    }catch(e){
      if(!document.getElementById('wa-bot-poll-error')){
        const p=document.createElement('p');
        p.id='wa-bot-poll-error';
        p.className='tiny muted';
        p.style.color='#b91c1c';
        p.style.marginTop='8px';
        p.textContent=`לא מצליח לקרוא את מצב הבוט מהשרת (${e.message||'שגיאה'}). פג תוקף כניסת אדמין? התחבר מחדש.`;
        box.appendChild(p);
      }
    }
  },3000);
}
async function reconnectAdminWhatsAppBot(){
  if(!confirm('לנתק את החיבור הקיים לוואטסאפ ולייצר ברקוד חדש? תצטרך לסרוק אותו מהטלפון.')) return;
  const btn=document.querySelector('[data-act="admin-wa-reconnect"]');
  if(btn){ btn.disabled=true; }
  try{
    const res=await window.adminApi.reconnectWhatsAppBot();
    if(res?.botBridge){
      if(ADMIN_WA_DATA) ADMIN_WA_DATA.autosend={...(ADMIN_WA_DATA.autosend||{}),botBridge:res.botBridge};
      const box=document.getElementById('wa-bot-bridge-body');
      if(box) box.innerHTML=adminBotBridgeBody(res.botBridge);
    }
    toast('הבקשה נשלחה — הבוט יתנתק ויעלה ברקוד חדש כאן תוך כמה שניות');
  }catch(e){
    toast(`שגיאה: ${e.message}`);
  }
}
async function cancelAdminWhatsAppPair(){
  try{
    const res=await window.adminApi.pairWhatsAppBot('', true);
    if(res?.botBridge){
      if(ADMIN_WA_DATA) ADMIN_WA_DATA.autosend={...(ADMIN_WA_DATA.autosend||{}),botBridge:res.botBridge};
      const box=document.getElementById('wa-bot-bridge-body');
      if(box) box.innerHTML=adminBotBridgeBody(res.botBridge);
    }
    toast('החיבור לפי מספר בוטל');
  }catch(e){ toast(`שגיאה: ${e.message}`); }
}
async function pairAdminWhatsAppBot(){
  const phone=$('#wa-pair-phone')?.value?.trim()||'';
  if(phone.replace(/\D+/g,'').length<9){ toast('הזן מספר טלפון מלא, למשל 972501234567'); return; }
  const btn=document.querySelector('[data-act="admin-wa-pair"]');
  if(btn){ btn.disabled=true; btn.textContent='שולח…'; }
  try{
    const res=await window.adminApi.pairWhatsAppBot(phone);
    if(res?.botBridge){
      if(ADMIN_WA_DATA) ADMIN_WA_DATA.autosend={...(ADMIN_WA_DATA.autosend||{}),botBridge:res.botBridge};
      const box=document.getElementById('wa-bot-bridge-body');
      if(box) box.innerHTML=adminBotBridgeBody(res.botBridge);
    }
    toast('הבקשה נשלחה — הקוד יופיע כאן תוך כמה שניות');
  }catch(e){
    toast(`שגיאה: ${e.message}`);
  }finally{
    if(btn){ btn.disabled=false; btn.textContent='🔢 שלח קוד התאמה'; }
  }
}
function renderAdminWhatsApp(){
  if(!ADMIN_WA_DATA){
    return `<div class="card section"><p class="small muted">${ADMIN_WA_ERROR?esc(ADMIN_WA_ERROR):'טוען הגדרות דוחות וואטסאפ להורים…'}</p></div>`;
  }
  const teacherPhone=ADMIN_WA_DATA.teacherPhone||'';
  const webhookUrl=ADMIN_WA_DATA.webhookUrl||'';
  const autosend=ADMIN_WA_DATA.autosend||{};
  const bridge=autosend.botBridge||{};
  const greenApi=ADMIN_WA_DATA.greenApi||{};
  const sendMode=ADMIN_WA_DATA.sendMode||'none';
  const schedule=ADMIN_WA_DATA.schedule||{ sendHour: 18, timezone: 'Asia/Jerusalem', currentIsraelTime: '' };
  const botSeenRecently=Boolean(bridge.connected && bridge.lastSeenAt && (Date.now()-Date.parse(bridge.lastSeenAt))<5*60_000);
  const localBotActive=sendMode==='none'&&(botSeenRecently||autosend.lastAutoSendSummary?.via==='local-bot'||autosend.lastAutoSendSummary?.via==='manual-bot');
  const lastAutoSendSummary=autosend.lastAutoSendSummary||{};
  const students=ADMIN_WA_DATA.students||[];
  const pendingResets=students.filter(s=>s.pendingReset);
  const dueCount=students.filter(s=>s.reportDue).length;
  const withParents=students.filter(s=>(s.parentPhones||[]).some(Boolean));
  const totalConfiguredParentPhones=withParents.reduce((sum,s)=>sum+(Number(s.scheduleStatus?.configuredParentsCount)||(s.parentPhones||[]).filter(Boolean).length),0);
  const scheduledTodayCount=withParents.filter(s=>s.scheduleStatus?.scheduledForToday||s.reportDue).length;
  const nonDailyWithParents=withParents.filter(s=>s.reportFrequency!=='daily');

  return `<div class="section">
    ${ADMIN_WA_ERROR?`<div class="auth-error" role="alert" style="margin-bottom:12px">${esc(ADMIN_WA_ERROR)}</div>`:''}

    ${renderAdminBotBridge(autosend)}

    <div class="card section">
      <div class="section-head">
        <h2>📱 מספר וואטסאפ של המורה לשליחת דוחות ואיפוס סיסמאות</h2>
      </div>
      <p class="small muted" style="margin-bottom:12px">
        הגדר את מספר הוואטסאפ שלך (שממנו יישלחו הדוחות להורים וקודי האימות לתלמידים ששכחו סיסמה).
        כל הדוחות המתוזמנים נשלחים <b>פעם אחת ביום בשעה ${Number(schedule.sendHour)||18}:00 שעון ישראל</b> לכל ההורים המוגדרים לכל תלמיד/ה (שליחה ידנית לא מבטלת את דוח 18:00).
      </p>
      <div class="auth-fields" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">
        <div class="field">
          <label for="wa-teacher-phone">מספר הוואטסאפ שלי (השולח)</label>
          <input id="wa-teacher-phone" type="tel" dir="ltr" value="${escA(teacherPhone)}" placeholder="050-1234567 או 972501234567">
        </div>
        <div class="field">
          <label for="wa-green-id">Green API — Instance ID</label>
          <input id="wa-green-id" dir="ltr" value="${escA(greenApi.instanceId||'')}" placeholder="1101000000" autocomplete="off" spellcheck="false">
        </div>
        <div class="field">
          <label for="wa-green-token">Green API — Token</label>
          <input id="wa-green-token" type="password" dir="ltr" autocomplete="new-password" spellcheck="false" placeholder="${greenApi.hasToken?'•••••••• (שמור) — השאר ריק כדי לא לשנות':'הדבק את הטוקן מ-Green API'}">
        </div>
        <div class="field">
          <label for="wa-webhook-url">או: כתובת Webhook (מתקדם, אופציונלי)</label>
          <input id="wa-webhook-url" type="url" dir="ltr" value="${escA(webhookUrl)}" placeholder="https://hook.eu1.make.com/...">
        </div>
      </div>
      <div class="row" style="margin-top:12px;gap:8px;align-items:center;flex-wrap:wrap">
        <button class="btn sm primary" data-act="admin-wa-save-global" ${ADMIN_WA_BUSY?'disabled':''}>${ADMIN_WA_BUSY?'שומר…':'💾 שמירת מספר המורה והגדרות'}</button>
        <button class="btn sm" style="background:#16a34a;color:#fff;border:none" data-act="admin-wa-test-self">🧪 שלח לי טסט לוואטסאפ (התלמיד הכי פעיל)</button>
        ${teacherPhone?`<span class="tiny muted">מספר מוגדר: <b dir="ltr">${esc(teacherPhone)}</b></span>`:'<span class="tiny muted">טרם הוגדר מספר מורה</span>'}
      </div>
      <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--bg2);border:1px dashed var(--border);font-size:.85rem;line-height:1.6">
        ${localBotActive
          ? `✅ <b>שליחה אוטומטית פעילה — בוט מקומי</b> מהמספר שלך (תיקיית <code>sender/</code>). הדוחות נשלחים אוטומטית בשעה <b>${Number(schedule.sendHour)||18}:00 שעון ישראל</b> פעם אחת ביום לכל ההורים המוגדרים (${withParents.length} תלמידים · ${totalConfiguredParentPhones} מספרי הורים${scheduledTodayCount?` · ${scheduledTodayCount} מתוזמנים להיום`:''}).${schedule.currentIsraelTime?` השעה בישראל כעת: <b>${esc(schedule.currentIsraelTime)}</b>.`:''}${autosend.lastAutoSendAt?`<div class="tiny muted">דוח מתוזמן אחרון נשלח: ${esc(formatRelativeTimeHe(autosend.lastAutoSendAt))}.</div>`:''}`
          : sendMode!=='none'
          ? `✅ <b>אמצעי שליחה מוגדר</b> (${sendMode==='greenapi'?'Green API — מהמספר שלך':'Webhook'}) — הדוחות יישלחו אוטומטית בשעה <b>${Number(schedule.sendHour)||18}:00 שעון ישראל</b> (${withParents.length} תלמידים · ${totalConfiguredParentPhones} מספרי הורים).${autosend.configured?'':` <b>אבל</b> חסר הסוד <code>WHATSAPP_AUTOSEND_SECRET</code> בשרת.`}${autosend.lastAutoSendAt?`<div class="tiny muted">ריצה אחרונה: ${esc(formatRelativeTimeHe(autosend.lastAutoSendAt))} · ${Number(lastAutoSendSummary.reportsSent)||0} דוחות נשלחו מתוך ${Number(lastAutoSendSummary.due)||0} שהגיע זמנם.</div>`:'<div class="tiny muted">טרם רצה ריצה אוטומטית.</div>'}`
          : `⚠️ <b>הבוט המקומי לא מחובר כרגע</b> (וגם לא הוגדר Green API/Webhook) — ודא שהבוט רץ על המחשב (<code>bash sender/install-autostart.sh</code>) ומופיע כ„מחובר” בכרטיס למטה כדי שהדוחות ייצאו ב-18:00.`}
      </div>
    </div>

    ${Array.isArray(ADMIN_WA_DATA.contactInbox) && ADMIN_WA_DATA.contactInbox.length?`
      <div class="card section" style="border:1.5px solid rgba(37,211,102,.45)">
        <div class="section-head">
          <h2>💬 הודעות מהצ׳אט הצף באפליקציה (${ADMIN_WA_DATA.contactInbox.length})</h2>
        </div>
        <p class="tiny muted" style="margin-bottom:10px">הודעות שנשלחו אליך מתוך צ׳אט הוואטסאפ הפנימי באפליקציה (נשלחות ישירות לוואטסאפ שלך ונשמרות גם כאן כגיבוי).</p>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:320px;overflow-y:auto">
          ${ADMIN_WA_DATA.contactInbox.map(msg=>{
            const stBadge=msg.status==='delivered'
              ?'<span class="tag lime">✅ נמסר לוואטסאפ</span>'
              :msg.status==='failed'
                ?'<span class="tag" style="background:rgba(248,113,113,.2);color:var(--red)">⚠️ שגיאת שליחה</span>'
                :'<span class="tag gold">⏳ ממתין לשליחה לבוט</span>';
            return `<div style="padding:10px 12px;border-radius:10px;background:var(--bg2);border:1px solid var(--line)">
              <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:4px">
                <div><b>${esc(msg.name||'אורח/ת')}</b>${msg.phone?` · <span dir="ltr" class="tiny muted">${esc(msg.phone)}</span>`:''}${msg.studentLevel?` <span class="tag">${esc(msg.studentLevel)}</span>`:''}</div>
                <div class="row" style="gap:6px;align-items:center">${stBadge}<span class="tiny muted">${esc(formatRelativeTimeHe(msg.createdAt))}</span></div>
              </div>
              <div class="small" style="white-space:pre-wrap;line-height:1.55">${esc(msg.message||'')}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `:''}

    ${pendingResets.length?`
      <div class="card section" style="border:2px solid var(--warn,#f59e0b)">
        <div class="section-head">
          <h2>🔐 בקשות איפוס סיסמה ממתינות (${pendingResets.length})</h2>
        </div>
        <p class="small muted" style="margin-bottom:10px">תלמידים שלחצו על "שכחתי סיסמה". לחץ על הכפתור כדי לשלוח להם את קוד האימות ישירות מהוואטסאפ שלך:</p>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${pendingResets.map(s=>{
            const pr=s.pendingReset;
            const msg=`היי ${s.username}! קוד האימות שלך לאיפוס סיסמה ב-Lamdaa הוא: ${pr.code} (תקף ל-24 שעות).`;
            const waHref=pr.studentPhone
              ? `https://wa.me/${pr.studentPhone}?text=${encodeURIComponent(msg)}`
              : `https://wa.me/?text=${encodeURIComponent(msg)}`;
            return `<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px;border-radius:10px;background:var(--bg2)">
              <div>
                <b>${esc(s.username)}</b> <span class="tiny muted">(${esc(s.displayName)})</span>
                <div class="tiny muted">קוד אימות: <b dir="ltr" style="font-size:1.05rem;letter-spacing:1px">${esc(pr.code)}</b> · התבקש ${esc(formatRelativeTimeHe(pr.requestedAt))}${pr.studentPhone?` · טלפון: <span dir="ltr">${esc(pr.studentPhone)}</span>`:''}</div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <a class="btn sm primary" href="${escA(waHref)}" target="_blank" rel="noopener">📲 שלח קוד בוואטסאפ</a>
                ${pr.studentPhone?`<a class="btn sm" style="background:#2563eb;color:#fff;border:none" href="sms:${escA(pr.studentPhone)}?body=${encodeURIComponent(msg)}">✉️ שלח ב-SMS</a>`:''}
                <button class="btn sm ghost" data-act="admin-wa-copy-code" data-code="${escA(pr.code)}" data-name="${escA(s.username)}">📋 העתק קוד</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `:''}

    <div class="section-head" style="margin-top:16px;flex-wrap:wrap;gap:8px">
      <h2>👨‍👩‍👧‍👦 הגדרת דוחות וואטסאפ לפי תלמיד (${withParents.length}/${students.length} עם הורים מוגדרים)</h2>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-inline-start:auto">
        ${dueCount?`<span class="pill" style="background:var(--warn,#f59e0b);color:#111;font-weight:700">🔔 ${dueCount} ממתינים לשליחה עכשיו</span>`:''}
        ${nonDailyWithParents.length?`<button class="btn sm primary" data-act="admin-wa-set-all-daily" ${ADMIN_WA_BUSY?'disabled':''}>⏰ הגדר "יומי ב-18:00" לכל ${withParents.length} התלמידים עם הורים (${nonDailyWithParents.length} לא על יומי)</button>`:''}
      </div>
    </div>
    <p class="small muted" style="margin-bottom:12px">
      לכל תלמיד ניתן להגדיר עד 3 מספרי וואטסאפ של הורים ותדירות שליחת דוח פדגוגי מלא. דוחות יומיים/תקופתיים נשלחים אוטומטית פעם אחת ביום בשעה <b>18:00 שעון ישראל</b> לכל ההורים המוגדרים.
    </p>

    <div style="display:flex;flex-direction:column;gap:14px">
      ${students.map(s=>{
        const m=s.metrics||{};
        const ss=s.scheduleStatus||{};
        const phones=s.parentPhones||['','',''];
        const names=s.parentNames||['','',''];
        const showPreview=!!ADMIN_WA_PREVIEW[s.key];
        const configuredPhones=phones.map((p,i)=>({phone:p, name:names[i]||'', idx:i+1})).filter(x=>x.phone);
        const failedToday=Array.isArray(ss.failedToday)?ss.failedToday:[];
        const statusBadge=!configuredPhones.length
          ? '<span class="tiny muted">אין מספרי הורים מוגדרים</span>'
          : s.reportDue
            ? `<span class="pill" style="background:var(--warn,#f59e0b);color:#111;font-weight:700">🔔 ממתין לשליחה עכשיו (${configuredPhones.length} הורים)</span>`
            : ss.sentToday
              ? `<span class="pill" style="background:#16a34a;color:#fff;font-weight:700">✅ נשלח היום (${ss.sentTodayCount||configuredPhones.length}/${configuredPhones.length}) · הבא: ${esc(ss.nextSendLabel||'מחר ב-18:00')}</span>`
              : `<span class="pill" style="background:var(--bg2);border:1px solid var(--line);font-weight:600">⏰ הבא: ${esc(ss.nextSendLabel||'היום ב-18:00')} (${configuredPhones.length} הורים)</span>`;
        return `<div class="card" id="wa-student-${escA(s.key)}">
          <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <div>
              <b style="font-size:1.05rem">${esc(s.username)}</b>
              <span class="tiny muted">(${esc(s.displayName)} · רמה ${esc(s.level||'A1')})</span>
            </div>
            <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
              ${s.welcomeNoticePending?'<span class="tag gold">🌟 הודעה ראשונה כוללת שם משתמש, סיסמה וקישור</span>':''}
              ${statusBadge}
              <span class="tiny muted">${s.lastReportSentAt?`דוח מתוזמן אחרון: ${esc(formatRelativeTimeHe(s.lastReportSentAt))}`:'טרם נשלח דוח מתוזמן'}</span>
            </div>
          </div>

          ${failedToday.length?`<div class="auth-error" style="margin-bottom:10px;font-size:.82rem">⚠️ שגיאת שליחה היום אצל חלק מההורים: ${failedToday.map(f=>`<span dir="ltr">${esc(f.phone)}</span> (${esc(f.error||'נכשל')})`).join(' · ')}</div>`:''}

          <div class="row" style="gap:10px;flex-wrap:wrap;margin-bottom:12px;padding:8px 10px;border-radius:10px;background:var(--bg2);font-size:.85rem">
            <span>⏱️ <b>${m.estimatedMinutes||0}</b> דק׳ (${m.todayMinutes||0} היום)</span>
            <span>✏️ <b>${m.totalAnswers||0}</b> תרגילים (${m.accuracyPct||0}% דיוק)</span>
            <span>🔤 שליטה באוצר מילים: <b>${m.vocabMasteryPct||0}%</b> (${m.masteredWordsCount||0} יציבות / ${m.practicingWordsCount||0} בתרגול)</span>
            <span>🎯 רמה: <b>${esc(m.level||s.level||'A1')}</b> (שלב ${m.stage||1})</span>
          </div>

          <div class="field" style="margin-bottom:10px;max-width:340px">
            <label for="wa-freq-${escA(s.key)}">תדירות שליחת דוח להורים</label>
            <select id="wa-freq-${escA(s.key)}">
              ${WA_FREQUENCY_OPTIONS.map(([val,lbl])=>`<option value="${val}" ${s.reportFrequency===val?'selected':''}>${lbl}</option>`).join('')}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-bottom:12px">
            ${[0,1,2].map(i=>`<div style="padding:8px 10px;border-radius:10px;background:var(--bg2);border:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="field">
                <label for="wa-n${i+1}-${escA(s.key)}">שם הורה ${i+1}</label>
                <input id="wa-n${i+1}-${escA(s.key)}" type="text" value="${escA(names[i]||'')}" placeholder="${i===0?'אמא / דנה':i===1?'אבא / יוסי':'שם הורה'}">
              </div>
              <div class="field">
                <label for="wa-p${i+1}-${escA(s.key)}">וואטסאפ הורה ${i+1}</label>
                <input id="wa-p${i+1}-${escA(s.key)}" type="tel" dir="ltr" value="${escA(phones[i]||'')}" placeholder="050-0000000">
              </div>
            </div>`).join('')}
          </div>

          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button class="btn sm primary" data-act="admin-wa-save-student" data-key="${escA(s.key)}" ${ADMIN_WA_BUSY?'disabled':''}>💾 שמור הגדרות</button>
            <button class="btn sm ghost" data-act="admin-wa-toggle-preview" data-key="${escA(s.key)}">${showPreview?'🙈 הסתר דוח':'👁️ תצוגה מקדימה של הדוח'}</button>
            <button class="btn sm ghost" data-act="admin-wa-copy" data-key="${escA(s.key)}">📋 העתק דוח</button>
            ${ss.sentToday && configuredPhones.length?`<button class="btn sm ghost" data-act="admin-wa-reset-today" data-key="${escA(s.key)}" title="מאפשר שליחה חוזרת של הדוח המתוזמן של היום ב-18:00">↻ תזמן שוב להיום ב-18:00</button>`:''}
            ${configuredPhones.length
              ? configuredPhones.map(x=>`<button class="btn sm" style="background:#16a34a;color:#fff;border:none" data-act="admin-wa-send" data-key="${escA(s.key)}" data-phone="${escA(x.phone)}" data-parent-name="${escA(x.name)}" title="שליחה ידנית ישירה מהמספר שלך (לא מבטלת את הדוח היומי של 18:00)">📲 שלח עכשיו ל${x.name?`־${esc(x.name)}`:`הורה ${x.idx}`}</button>`).join('')
              : '<span class="tiny muted" style="align-self:center">הזן ושמור מספר הורה אחד לפחות לשליחה ב-1 קליק</span>'}
          </div>

          ${showPreview?`<pre style="margin-top:10px;padding:12px;border-radius:10px;background:var(--bg2);border:1px solid var(--border);white-space:pre-wrap;font-family:inherit;font-size:.86rem;line-height:1.55;direction:rtl">${esc(s.reportText||'')}</pre>`:''}
        </div>`;
      }).join('')}
    </div>
  </div>`;
}
function pageAdmin(){
  if(!window.adminApi?.isEnabled()){
    return `<div class="page">
      <div class="card auth-card">
        <div class="auth-head">
          <h1 class="page-title" style="font-size:1.35rem">🛡️ לוח אביב</h1>
          <p class="small muted">כניסת אדמין מאובטחת לצפייה בהתקדמות התלמידים ולניהול המאמנת.</p>
        </div>
        ${ADMIN_ERROR?`<div class="auth-error" role="alert">${esc(ADMIN_ERROR)}</div>`:''}
        <form class="auth-form" data-submit-act="admin-login" novalidate>
          <div class="auth-fields">
            <div class="field"><label for="admin-username">שם משתמש אדמין</label><input id="admin-username" name="username" autocomplete="username" placeholder="שם משתמש"></div>
            <div class="field"><label for="admin-password">סיסמת אדמין</label><input id="admin-password" name="password" type="password" autocomplete="current-password" placeholder="סיסמה"></div>
          </div>
          <button type="submit" class="btn primary wide auth-submit">כניסה ללוח אביב</button>
        </form>
        <div class="auth-divider"><span>או</span></div>
        <div class="auth-secondary">
          <button type="button" class="btn ghost wide" data-go="#/home">חזרה לאפליקציה</button>
        </div>
        <p class="tiny muted auth-foot">חשבון האדמין מוגדר כסוד בשרת ואינו אחד מחשבונות התלמידים · אפשר ללחוץ Enter לכניסה.</p>
      </div>
    </div>`;
  }

  if(ADMIN_LESSON_KEY){
    const planned=(ADMIN_STUDENTS||[]).find(s=>s.key===ADMIN_LESSON_KEY);
    if(planned) return renderAdminLessonPlan(planned);
  }

  const allStudents=ADMIN_STUDENTS||[];
  const adminName=window.adminApi.user()?.displayName||'אביב';
  const activeTodayCount=allStudents.filter(s=>s.activeToday).length;
  const readyCount=allStudents.filter(s=>s.readyForContinuation).length;
  const avgProgress=allStudents.length
    ? Math.round(allStudents.reduce((sum,s)=>sum+(Number(s.overallPercent)||0),0)/allStudents.length)
    : 0;
  const accuracyValues=allStudents.map(s=>s.accuracy).filter(v=>v!=null&&Number.isFinite(Number(v)));
  const averageAccuracy=accuracyValues.length?`${Math.round(accuracyValues.reduce((sum,v)=>sum+Number(v),0)/accuracyValues.length)}%`:'—';
  const completedModulesTotal=allStudents.reduce((sum,s)=>sum+(Number(s.completedModulesCount)||0),0);
  const progressedToUnlock=allStudents.filter(s=>(s.pendingNextCurriculum||s.readyForContinuation)&&((Number(s.moduleStage)||1)<3||s.pendingNextCurriculum));

  let filtered=allStudents.slice();
  if(ADMIN_FILTER==='today') filtered=filtered.filter(s=>s.activeToday);
  else if(ADMIN_FILTER==='ready') filtered=filtered.filter(s=>s.readyForContinuation);
  else if(ADMIN_FILTER==='inactive') filtered=filtered.filter(s=>!s.lastActive&&!(Number(s.completedExercises)>0));

  filtered.sort((a,b)=>{
    if(ADMIN_SORT==='recent') return (Date.parse(b.lastActive||0)||0)-(Date.parse(a.lastActive||0)||0);
    if(ADMIN_SORT==='xp') return (Number(b.xp)||0)-(Number(a.xp)||0);
    if(ADMIN_SORT==='name') return String(a.username||'').localeCompare(String(b.username||''),'he');
    return (Number(b.overallPercent)||0)-(Number(a.overallPercent)||0)||(Number(b.xp)||0)-(Number(a.xp)||0);
  });

  const waStudents=ADMIN_WA_DATA?.students||[];
  const waAlertCount=waStudents.filter(s=>s.pendingReset||s.reportDue).length;

  return `<div class="page">
    <div class="page-head">
      <div>
        <h1 class="page-title">🛡️ דשבורד התקדמות · ${esc(adminName)}</h1>
        <p class="page-sub">מעקב מלא אחרי התקדמות התלמידים, יחידות, דיוק, דוחות וואטסאפ ומודולי המשך.</p>
      </div>
      <div class="row" style="margin-inline-start:auto; gap:6px; flex-wrap:wrap">
        <button class="btn sm ghost" data-go="#/home">🏠 תצוגת תלמיד</button>
        <button class="btn sm ghost" data-go="#/news">📰 חדשות</button>
        <button class="btn sm ghost" data-act="news-notif-open">🔔 התראות</button>
        <button class="btn sm ghost" data-act="admin-refresh">🔄 רענון</button>
        <button class="btn sm danger" data-act="admin-logout">יציאה</button>
      </div>
    </div>

    ${ADMIN_ERROR?`<div class="help section">${esc(ADMIN_ERROR)}</div>`:''}

    <div class="seg" style="margin-top:6px">
      <button class="${ADMIN_TAB==='progress'?'active':''}" data-act="admin-tab" data-tab="progress">📊 התקדמות תלמידים (${allStudents.length})</button>
      <button class="${ADMIN_TAB==='lesson-plan'?'active':''}" data-act="admin-tab" data-tab="lesson-plan">📚 מערכי שיעור</button>
      <button class="${ADMIN_TAB==='whatsapp'?'active':''}" data-act="admin-tab" data-tab="whatsapp">📱 דוחות להורים וואטסאפ${waAlertCount?` (${waAlertCount})`:''}</button>
      <button class="${ADMIN_TAB==='ai'?'active':''}" data-act="admin-tab" data-tab="ai">🤖 הגדרות מודלי AI</button>
    </div>

    ${ADMIN_TAB==='ai'?renderAdminAiModels():ADMIN_TAB==='whatsapp'?renderAdminWhatsApp():ADMIN_TAB==='lesson-plan'?(window.LAMDA_ADMIN_LESSON_PLAN?.renderAdminLessonPlan(allStudents)||'<div class="card"><p class="small muted">טוען מערך שיעור…</p></div>'):`
      ${ADMIN_LOADING&&!ADMIN_STUDENTS?'<div class="card"><p class="small muted">טוען נתוני התקדמות תלמידים…</p></div>':`
        <div class="admin-summary-grid">
          <div class="admin-summary-item"><b>${avgProgress}%</b><span>התקדמות ממוצעת</span></div>
          <div class="admin-summary-item"><b>${activeTodayCount} / ${allStudents.length}</b><span>פעילים היום</span></div>
          <div class="admin-summary-item"><b>${averageAccuracy}</b><span>דיוק ממוצע</span></div>
          <div class="admin-summary-item"><b>${completedModulesTotal}</b><span>מודולים שהושלמו</span></div>
        </div>

        ${progressedToUnlock.length?`<div class="card section" style="border-color:rgba(74,222,128,.45);background:linear-gradient(135deg,rgba(74,222,128,.08),rgba(59,130,246,.05))">
          <div class="row" style="justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div style="flex:1;min-width:240px">
              <h2 style="font-size:1.05rem;margin-bottom:4px">🚀 פתיחת השלב הבא למי שהתקדם</h2>
              <p class="small muted" style="margin:0;line-height:1.6">
                <b>${progressedToUnlock.length}</b> תלמיד/ה סיימו את השלב הנוכחי או מוכנים למעבר. הפעולה פותחת להם את השלב הבא ובונה עבורם <b>תוכן חדש, מעניין ומותאם אישית</b> לרמה, לתחומי העניין ולנקודות החלשות שלהם (ואם ה-AI לא זמין — נפתח מיד מודול ההמשך המובנה המותאם לרמה).
              </p>
            </div>
            <button class="btn sm primary" data-act="admin-advance-progressed-all">🚀 פתח שלב הבא + תוכן מותאם (${progressedToUnlock.length})</button>
          </div>
          <div class="tiny muted" style="margin-top:8px">💡 אפשר גם לפתוח שלב בודד בכרטיס של כל תלמיד/ה עם <b>✨ פתח שלב מותאם</b>. תלמידים שכבר מתחילים את השלב הבא ימשיכו בו אוטומטית.</div>
        </div>`:''}

        <div class="card section">
          <div class="section-head" style="flex-wrap:wrap;gap:8px">
            <h2>📋 מבט-על על התקדמות הכיתה</h2>
            <div class="row" style="margin-inline-start:auto;gap:6px">
              ${[['all','הכל'],['today',`פעילים היום (${activeTodayCount})`],['ready',`מוכנים להמשך (${readyCount})`],['inactive','טרם התחילו']].map(([val,lbl])=>`<button class="chip ${ADMIN_FILTER===val?'active':''}" data-act="admin-filter" data-filter="${val}">${lbl}</button>`).join('')}
            </div>
          </div>
          <div class="row" style="margin-bottom:10px;gap:6px">
            <span class="tiny muted">מיון לפי:</span>
            ${[['progress','התקדמות %'],['recent','פעילות אחרונה'],['xp','XP'],['name','שם']].map(([val,lbl])=>`<button class="chip ${ADMIN_SORT===val?'active':''}" data-act="admin-sort" data-sort="${val}">${lbl}</button>`).join('')}
          </div>
          ${renderAdminProgressTable(filtered)}
        </div>

        <div class="section">
          <div class="section-head">
            <h2>👥 פירוט התקדמות אישית לפי תלמיד/ה</h2>
            <span class="tiny muted">${filtered.length} מוצגים · לחצי על תלמיד בטבלה למעבר מהיר</span>
          </div>
          <div class="grid admin-student-grid">${filtered.map(adminStudentCard).join('')}</div>
        </div>
      `}
    `}
  </div>`;
}
async function adminAdvanceStudentModule(key){
  if(ADMIN_CURRICULUM_BUSY[key]) return;
  ADMIN_CURRICULUM_BUSY[key]=true;
  try{
    toast('פותח מודול המשך ושומר דוח התקדמות…');
    const result=await window.adminApi.advanceModuleStage(key);
    ADMIN_STUDENTS=null;
    toast(`מודול ההמשך נפתח (שלב ${result.moduleStage||''} · ${result.level||''}) ✓`);
    await loadAdminDashboard();
  }catch(error){
    ADMIN_ERROR=`פתיחת מודול ההמשך נכשלה: ${error.message}`;
    toast(ADMIN_ERROR);
    render();
  }finally{
    ADMIN_CURRICULUM_BUSY[key]=false;
  }
}
async function adminUnlockNextAdapted(key, ai=true){
  const token=localStorage.getItem('admin_token')||'';
  const res=await fetch(`/api/admin/students/${encodeURIComponent(key)}/advance-progressed`,{
    method:'POST',
    headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},
    body:JSON.stringify({ai}),
  });
  const text=await res.text();
  let body=null;
  try{ body=text?JSON.parse(text):null; }catch{}
  if(!res.ok) throw new Error(body?.error||`HTTP ${res.status}`);
  return body;
}
async function adminAdvanceStudentAdapted(key, button){
  if(ADMIN_CURRICULUM_BUSY[key]) return;
  ADMIN_CURRICULUM_BUSY[key]=true;
  const originalText=button?.textContent||'';
  if(button){ button.disabled=true; button.textContent='✨ בונה שלב מותאם…'; }
  try{
    toast('✨ בונה שלב חדש ומותאם אישית לתלמיד/ה…');
    const result=await adminUnlockNextAdapted(key,true);
    toast(`✨ שלב ${result.moduleStage||''} נפתח עם תוכן מותאם (${result.level||''}${result.source==='built-in'?' · תוכן מובנה':''}) ✓`);
    ADMIN_STUDENTS=null;
    await loadAdminDashboard();
  }catch(error){
    toast(`שגיאה בפתיחת השלב: ${error.message}`);
    if(button&&button.isConnected){ button.disabled=false; button.textContent=originalText; }
  }finally{
    ADMIN_CURRICULUM_BUSY[key]=false;
  }
}
async function advanceAllProgressedStudents(button){
  if(!window.adminApi?.isEnabled()) return;
  if(button) button.disabled=true;
  try{
    if(!ADMIN_STUDENTS?.length){
      const res=await window.adminApi.students();
      ADMIN_STUDENTS=res?.students||[];
    }
    const eligible=(ADMIN_STUDENTS||[]).filter(s=>(s.pendingNextCurriculum||s.readyForContinuation)&&((Number(s.moduleStage)||1)<3||s.pendingNextCurriculum));
    if(!eligible.length){
      toast('אין תלמידים שמוכנים למעבר שלב כרגע');
      return;
    }
    if(!confirm(`לפתוח את השלב הבא ל-${eligible.length} תלמידים שהתקדמו?\nלכל תלמיד/ה ייפתח שלב חדש עם תוכן מותאם לרמה, לתחומי העניין ולנקודות החלשות (או מודול ממתין שכבר הוכן).`)) return;
    let ok=0, failCount=0;
    const failures=[];
    for(let i=0;i<eligible.length;i++){
      const st=eligible[i];
      if(button) button.textContent=`🚀 פותח שלב מותאם… (${i+1}/${eligible.length})`;
      try{
        await adminUnlockNextAdapted(st.key,true);
        ok++;
      }catch(error){
        failCount++;
        failures.push(`${st.username}: ${error.message}`);
      }
    }
    ADMIN_STUDENTS=null;
    await loadAdminDashboard();
    toast(`🚀 ${ok} תלמידים קודמו לשלב הבא עם תוכן מותאם${failCount?` · ${failCount} נכשלו`:''} ✓`);
    if(failCount){
      ADMIN_ERROR=`חלק מהתלמידים לא קודמו: ${failures.slice(0,4).join(' · ')}`;
      render();
    }
  }catch(error){
    toast(`שגיאה בפתיחת השלבים: ${error.message}`);
  }finally{
    if(button&&button.isConnected){ button.disabled=false; }
  }
}
async function loadAdminDashboard(){
  if(ADMIN_LOADING||!window.adminApi?.isEnabled()) return;
  ADMIN_LOADING=true; ADMIN_ERROR='';
  try{
    const [studentsResult,modelsResult,waResult]=await Promise.allSettled([
      window.adminApi.students(),
      window.adminApi.aiModels(),
      window.adminApi.getWhatsAppReports ? window.adminApi.getWhatsAppReports() : Promise.resolve(null),
    ]);
    if(studentsResult.status==='rejected') throw studentsResult.reason;
    ADMIN_STUDENTS=studentsResult.value.students||[];
    if(modelsResult.status==='fulfilled'){
      ADMIN_AI_MODELS=modelsResult.value;
      ADMIN_AI_ERROR='';
    }else{
      ADMIN_AI_MODELS=null;
      ADMIN_AI_ERROR=`טעינת מודלי ה-AI נכשלה: ${modelsResult.reason.message}`;
    }
    if(waResult.status==='fulfilled' && waResult.value){
      ADMIN_WA_DATA=waResult.value;
      ADMIN_WA_ERROR='';
      if(waResult.value.teacherPhone) TEACHER_WHATSAPP=waResult.value.teacherPhone;
    }else if(waResult.status==='rejected'){
      ADMIN_WA_DATA=null;
      ADMIN_WA_ERROR=`טעינת הגדרות וואטסאפ נכשלה: ${waResult.reason.message}`;
    }
  }catch(error){
    ADMIN_STUDENTS=[];
    ADMIN_ERROR=error.status===401?'פג תוקף החיבור. התחברי שוב.':`טעינת הנתונים נכשלה: ${error.message}`;
    if(error.status===401) window.adminApi.logout();
  }finally{
    ADMIN_LOADING=false;
    if(parts()[0]==='admin') render();
  }
}
async function refreshAdminWhatsApp(){
  try{
    ADMIN_WA_DATA=await window.adminApi.getWhatsAppReports();
    ADMIN_WA_ERROR='';
    if(ADMIN_WA_DATA?.teacherPhone) TEACHER_WHATSAPP=ADMIN_WA_DATA.teacherPhone;
  }catch(e){
    ADMIN_WA_ERROR=`טעינת דוחות וואטסאפ נכשלה: ${e.message}`;
  }
  render();
}
async function saveAdminWhatsAppGlobal(){
  if(ADMIN_WA_BUSY) return;
  const teacherPhone=$('#wa-teacher-phone')?.value?.trim()||'';
  const webhookUrl=$('#wa-webhook-url')?.value?.trim()||'';
  const greenApiInstanceId=$('#wa-green-id')?.value?.trim()||'';
  const greenApiToken=$('#wa-green-token')?.value?.trim()||'';
  ADMIN_WA_BUSY=true; ADMIN_WA_ERROR=''; render();
  try{
    await window.adminApi.saveWhatsAppReports({
      teacherPhone,
      webhookUrl,
      greenApiInstanceId,
      ...(greenApiToken?{greenApiToken}:{}),
    });
    await refreshAdminWhatsApp();
    toast('מספר הוואטסאפ והגדרות המורה נשמרו ✓');
  }catch(e){
    ADMIN_WA_ERROR=`שמירת הגדרות המורה נכשלה: ${e.message}`;
    toast(ADMIN_WA_ERROR);
  }finally{
    ADMIN_WA_BUSY=false;
    render();
  }
}
async function saveAdminWhatsAppStudent(key){
  if(ADMIN_WA_BUSY||!key) return;
  const freq=$(`#wa-freq-${key}`)?.value||'daily';
  const p1=$(`#wa-p1-${key}`)?.value?.trim()||'';
  const p2=$(`#wa-p2-${key}`)?.value?.trim()||'';
  const p3=$(`#wa-p3-${key}`)?.value?.trim()||'';
  const n1=$(`#wa-n1-${key}`)?.value?.trim()||'';
  const n2=$(`#wa-n2-${key}`)?.value?.trim()||'';
  const n3=$(`#wa-n3-${key}`)?.value?.trim()||'';
  ADMIN_WA_BUSY=true; ADMIN_WA_ERROR=''; render();
  try{
    await window.adminApi.saveWhatsAppReports({
      students: {
        [key]: {
          reportFrequency: freq,
          parentPhones: [p1, p2, p3],
          parentNames: [n1, n2, n3],
        },
      },
    });
    await refreshAdminWhatsApp();
    toast('פרטי ההורים והתדירות נשמרו ✓');
  }catch(e){
    ADMIN_WA_ERROR=`שמירת הגדרות התלמיד נכשלה: ${e.message}`;
    toast(ADMIN_WA_ERROR);
  }finally{
    ADMIN_WA_BUSY=false;
    render();
  }
}
async function setAllAdminWhatsAppDaily(){
  if(ADMIN_WA_BUSY||!ADMIN_WA_DATA) return;
  const targets=(ADMIN_WA_DATA.students||[]).filter(s=>(s.parentPhones||[]).some(Boolean));
  if(!targets.length){ toast('אין תלמידים עם מספרי הורים מוגדרים.'); return; }
  const studentsPayload={};
  for(const s of targets){
    studentsPayload[s.key]={ reportFrequency:'daily' };
  }
  ADMIN_WA_BUSY=true; ADMIN_WA_ERROR=''; render();
  try{
    await window.adminApi.saveWhatsAppReports({ students: studentsPayload });
    await refreshAdminWhatsApp();
    toast(`הוגדר דוח יומי בשעה 18:00 לכל ${targets.length} התלמידים עם מספרי הורים ✓`);
  }catch(e){
    ADMIN_WA_ERROR=`עדכון התדירות נכשל: ${e.message}`;
    toast(ADMIN_WA_ERROR);
  }finally{
    ADMIN_WA_BUSY=false;
    render();
  }
}
async function resetAdminWhatsAppStudentToday(key){
  if(ADMIN_WA_BUSY||!key) return;
  ADMIN_WA_BUSY=true; ADMIN_WA_ERROR=''; render();
  try{
    await window.adminApi.saveWhatsAppReports({
      students: { [key]: { resetTodaySchedule: true } },
    });
    await refreshAdminWhatsApp();
    toast('הדוח של התלמיד/ה יתוזמן שוב להיום בשעה 18:00 ✓');
  }catch(e){
    ADMIN_WA_ERROR=`איפוס התזמון להיום נכשל: ${e.message}`;
    toast(ADMIN_WA_ERROR);
  }finally{
    ADMIN_WA_BUSY=false;
    render();
  }
}
async function sendAdminWhatsAppReport(key, phone, parentName=''){
  const item=(ADMIN_WA_DATA?.students||[]).find(s=>s.key===key);
  if(!item) return;
  // כשמוגדר אמצעי שליחה (Green API / Webhook) השרת שולח בעצמו — אין צורך לפתוח וואטסאפ.
  if((ADMIN_WA_DATA?.sendMode||'none')!=='none'){
    try{
      const result=await window.adminApi.markWhatsAppReportSent(key);
      const sentCount=Number(result?.webhookSent)||0;
      toast(sentCount>0?`הדוח נשלח בוואטסאפ ל${sentCount} מספרים ✓`:'השליחה נכשלה — בדוק את חיבור Green API');
      await refreshAdminWhatsApp();
    }catch(e){
      toast(`שליחת הדוח נכשלה: ${e.message}`);
    }
    return;
  }
  // שליחה ישירה דרך הבוט המקומי — שולח ברקע, בלי לפתוח וואטסאפ ובלי לבטל את דוח 18:00 היומי.
  const btn=document.querySelector(`[data-act="admin-wa-send"][data-key="${key}"][data-phone="${phone}"]`);
  if(btn){ btn.disabled=true; btn.dataset.label=btn.textContent; btn.textContent='שולח ברקע…'; }
  try{
    await window.adminApi.sendWhatsAppReportNow(key, phone, parentName);
    toast(`📤 הדוח הועבר לבוט לשליחה מיידית${parentName?` אל ${parentName}`:''} (אינו מבטל את דוח 18:00) ✓`);
    ensureAdminBotPolling();
  }catch(e){
    toast(`שליחת הדוח נכשלה: ${e.message}`);
  }finally{
    if(btn){ btn.disabled=false; btn.textContent=btn.dataset.label||'📲 שלח עכשיו'; }
  }
}
function copyAdminWhatsAppReport(key){
  const item=(ADMIN_WA_DATA?.students||[]).find(s=>s.key===key);
  if(!item?.reportText) return;
  navigator.clipboard?.writeText(item.reportText).then(()=>toast('הדוח הועתק ללוח ✓')).catch(()=>toast('לא הצלחתי להעתיק'));
}
function sendAdminWhatsAppTestMostActive(){
  const students=ADMIN_WA_DATA?.students||[];
  if(!students.length){ toast('אין עדיין נתוני תלמידים.'); return; }
  const sorted=students.slice().sort((a,b)=>{
    const sa=(Number(a.metrics?.totalAnswers)||0)*10 + (Number(a.metrics?.estimatedMinutes)||0);
    const sb=(Number(b.metrics?.totalAnswers)||0)*10 + (Number(b.metrics?.estimatedMinutes)||0);
    return sb-sa;
  });
  const top=sorted[0];
  const phone=String(ADMIN_WA_DATA?.teacherPhone||TEACHER_WHATSAPP||'').replace(/\D+/g,'');
  if(!phone){ toast('לא הוגדר מספר מורה — הגדירו אותו בכרטיס דוחות הוואטסאפ'); return; }
  const testHeader=`🧪 *דוח טסט — התלמיד הפעיל ביותר (${top.username})*\n\n`;
  const url=`https://wa.me/${phone}?text=${encodeURIComponent(testHeader+(top.reportText||''))}`;
  window.open(url, '_blank', 'noopener');
  toast(`נפתח וואטסאפ עם דוח הטסט של ${top.username} ✓`);
}
function addAdminFreeAiPreset(presetKey){
  if(!ADMIN_AI_MODELS) ADMIN_AI_MODELS={providers:[],activeProviderId:null,envFallback:{enabled:false}};
  const uid=()=>`worker-${Date.now().toString(36)}`;
  const presets={
    'cloudflare-gefen-ai':{
      id:'cloudflare-gefen-ai',name:'Cloudflare Worker (gefen-ai)',kind:'worker',
      apiUrl:'https://gefen-ai.avivashke95.workers.dev/chat',model:'openai/gpt-oss-20b',
      hasApiKey:false,isFree:true,
    },
    'cloudflare-tight-cake':{
      id:'cloudflare-tight-cake',name:'Cloudflare Worker (tight-cake 120B)',kind:'worker',
      apiUrl:'https://tight-cake-d704.avivashke95.workers.dev/chat',model:'openai/gpt-oss-120b',
      hasApiKey:false,isFree:true,
    },
    'pollinations-fast':{
      id:'pollinations-fast',name:'Pollinations AI (חינמי מהיר)',kind:'openai-compatible',
      apiUrl:'https://text.pollinations.ai/openai/chat/completions',model:'openai-fast',
      hasApiKey:false,isFree:true,
    },
    'pollinations-openai':{
      id:'pollinations-openai',name:'Pollinations OpenAI (חינמי מאוזן)',kind:'openai-compatible',
      apiUrl:'https://text.pollinations.ai/openai/chat/completions',model:'openai',
      hasApiKey:false,isFree:true,
    },
    'pollinations-mistral':{
      id:'pollinations-mistral',name:'Pollinations Mistral (חינמי לשיחה)',kind:'openai-compatible',
      apiUrl:'https://text.pollinations.ai/openai/chat/completions',model:'mistral',
      hasApiKey:false,isFree:true,
    },
    'pollinations-reasoning':{
      id:'pollinations-reasoning',name:'Pollinations Reasoning (GPT-OSS-20B)',kind:'openai-compatible',
      apiUrl:'https://text.pollinations.ai/openai/chat/completions',model:'gpt-oss-20b',
      hasApiKey:false,isFree:true,
    },
    'custom-cf-worker':{
      id:uid(),name:'Cloudflare Worker (Z.AI / Groq)',kind:'worker',
      apiUrl:'https://lamda-zai-worker.YOUR-SUBDOMAIN.workers.dev/chat',model:'glm-4.7-flash',
      hasApiKey:false,isFree:true,allowMultiple:true,
    },
    'zai-glm-4-7-flash':{
      id:'zai-glm-4-7-flash',name:'Z.AI · GLM-4.7-Flash (חינמי 100%)',kind:'zai',
      apiUrl:'https://api.z.ai/api/paas/v4/chat/completions',model:'glm-4.7-flash',
      hasApiKey:false,isFree:false,
    },
    'zai-glm-4-5-flash':{
      id:'zai-glm-4-5-flash',name:'Z.AI · GLM-4.5-Flash (גיבוי חינמי)',kind:'zai',
      apiUrl:'https://api.z.ai/api/paas/v4/chat/completions',model:'glm-4.5-flash',
      hasApiKey:false,isFree:false,
    },
    'groq-llama-3-3-70b':{
      id:'groq-llama-3-3-70b',name:'Groq · Llama 3.3 70B (חינמי איכותי)',kind:'groq',
      apiUrl:'https://api.groq.com/openai/v1/chat/completions',model:'llama-3.3-70b-versatile',
      hasApiKey:false,isFree:false,
    },
    'groq-llama-3-1-8b':{
      id:'groq-llama-3-1-8b',name:'Groq · Llama 3.1 8B Instant (מכסה גבוהה)',kind:'groq',
      apiUrl:'https://api.groq.com/openai/v1/chat/completions',model:'llama-3.1-8b-instant',
      hasApiKey:false,isFree:false,
    },
    'openrouter-free':{
      id:'openrouter-free',name:'OpenRouter · Free Models Router',kind:'openrouter',
      apiUrl:'https://openrouter.ai/api/v1/chat/completions',model:'openrouter/free',
      hasApiKey:false,isFree:false,
    },
    'gemini-2-5-flash':{
      id:'gemini-2-5-flash',name:'Google Gemini 2.5 Flash (חינמי)',kind:'gemini',
      apiUrl:'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',model:'gemini-2.5-flash',
      hasApiKey:false,isFree:false,
    },
  };
  const selected=presets[presetKey];
  if(!selected) return;
  const entry={...selected};
  delete entry.allowMultiple;
  if(selected.allowMultiple || !ADMIN_AI_MODELS.providers.some(p=>p.id===entry.id)){
    ADMIN_AI_MODELS.providers.push(entry);
  }
  if(!ADMIN_AI_MODELS.activeProviderId){
    ADMIN_AI_MODELS.activeProviderId=entry.id;
  }
  ADMIN_AI_ERROR='';
  render();
  toast(`התווסף לבריכת ה-AI: ${entry.name} ✓ (לחץ שמירה להחלה)`);
}
function copyAdminWorkerCode(){
  navigator.clipboard?.writeText(CLOUDFLARE_AI_PROXY_WORKER_CODE)
    .then(()=>toast('קוד ה-Cloudflare Worker הועתק ללוח ✓'))
    .catch(()=>toast('לא הצלחתי להעתיק — אפשר לסמן ולהעתיק מהתיבה'));
}
async function optimizeAdminStudent(key, button){
  if(!key || !window.adminApi?.optimizeStudent) return;
  if(button){ button.disabled=true; button.textContent='🧠 מנתח ובונה…'; }
  try{
    const res=await window.adminApi.optimizeStudent(key);
    const prov=res?.provider?.name?` (${res.provider.name})`:'';
    toast(`✨ נבנה אימון מיטוב פדגוגי אישי עבור ${res.username||key}${prov} ✓`);
    ADMIN_STUDENTS=null;
    loadAdminStudents();
  }catch(err){
    toast(`שגיאה במיטוב הפדגוגי: ${err.message}`);
  }finally{
    if(button && button.isConnected){ button.disabled=false; button.textContent='🧠 מיטוב פדגוגי AI'; }
  }
}
async function optimizeAllAdminStudents(button){
  if(!window.adminApi?.optimizeStudent) return;
  if(button){ button.disabled=true; button.textContent='⚡ מריץ מיטוב לכל הכיתה…'; }
  try{
    if(!ADMIN_STUDENTS?.length){
      const res=await window.adminApi.students();
      ADMIN_STUDENTS=res?.students||[];
    }
    const list=ADMIN_STUDENTS||[];
    let ok=0, failCount=0;
    for(const st of list){
      try{
        await window.adminApi.optimizeStudent(st.key);
        ok++;
      }catch{
        failCount++;
      }
    }
    toast(`🧠 מיטוב פדגוגי הסתיים: ${ok} תלמידים עודכנו${failCount?` (${failCount} נכשלו)`:''} ✓`);
  }catch(err){
    toast(`שגיאה במיטוב הקבוצתי: ${err.message}`);
  }finally{
    if(button && button.isConnected){ button.disabled=false; button.textContent='⚡ הפעל מיטוב פדגוגי לכל התלמידים עכשיו'; }
  }
}
function addAdminAiModel(){
  if(!ADMIN_AI_MODELS) ADMIN_AI_MODELS={providers:[],activeProviderId:null,envFallback:{enabled:false}};
  const id=window.crypto?.randomUUID?.()||`model-${Date.now()}`;
  ADMIN_AI_MODELS.providers.push({
    id,name:'Groq',kind:'groq',apiUrl:'https://api.groq.com/openai/v1/chat/completions',
    model:'llama-3.3-70b-versatile',hasApiKey:false,
  });
  if(!ADMIN_AI_MODELS.activeProviderId) ADMIN_AI_MODELS.activeProviderId=id;
  ADMIN_AI_ERROR='';
  render();
}
function removeAdminAiModel(id){
  if(!ADMIN_AI_MODELS) return;
  ADMIN_AI_MODELS.providers=ADMIN_AI_MODELS.providers.filter(provider=>provider.id!==id);
  if(ADMIN_AI_MODELS.activeProviderId===id){
    ADMIN_AI_MODELS.activeProviderId=ADMIN_AI_MODELS.providers[0]?.id||null;
  }
  ADMIN_AI_ERROR='';
  render();
}
async function saveAdminAiModels(){
  if(ADMIN_AI_BUSY||!ADMIN_AI_MODELS) return;
  const rows=$$('#main [data-admin-model-provider]');
  const providers=rows.map(row=>{
    const kind=row.querySelector('[data-model-kind]').value;
    const apiUrl=row.querySelector('[data-model-url]').value;
    const isFree=row.dataset.isFree==='true' || kind==='worker' || apiUrl.includes('workers.dev') || apiUrl.includes('pollinations.ai');
    return {
      id:row.dataset.adminModelProvider,
      name:row.querySelector('[data-model-name]').value,
      kind,
      apiUrl,
      model:row.querySelector('[data-model-name-id]').value,
      apiKey:row.querySelector('[data-model-key]').value,
      isFree,
    };
  });
  const activeProviderId=$('#admin-ai-active')?.value||null;
  ADMIN_AI_BUSY=true; ADMIN_AI_ERROR=''; render();
  try{
    ADMIN_AI_MODELS=await window.adminApi.saveAiModels({
      providers,
      activeProviderId,
    });
    toast('הגדרות מודלי ה-AI נשמרו ✓');
  }catch(error){
    ADMIN_AI_ERROR=error.message;
  }finally{
    ADMIN_AI_BUSY=false;
    if(parts()[0]==='admin') render();
  }
}
async function testAdminAiModel(id,button){
  if(!button||button.disabled) return;
  button.disabled=true;
  const original=button.textContent;
  button.textContent='בודק…';
  try{
    const result=await window.adminApi.testAiModel(id);
    toast(`החיבור הצליח ✓ · ${result.model}`);
  }catch(error){
    ADMIN_AI_ERROR=error.message;
    render();
  }finally{
    if(button.isConnected){ button.disabled=false; button.textContent=original; }
  }
}
async function enterAdminStudent(key){
  const button=$(`[data-act="admin-impersonate"][data-key="${CSS.escape(key)}"]`);
  if(button){ button.disabled=true; button.textContent='נכנסת…'; }
  try{
    const account=await window.adminApi.enterStudent(key);
    await loadStudentAccount(account);
    closeModal();
    go('#/home');
    toast(`נכנסת לחשבון של ${account.username}. שינויים יישמרו כהתקדמות שלו/ה.`);
  }catch(error){
    if(button){ button.disabled=false; button.textContent='כניסה לחשבון'; }
    toast(`הכניסה לחשבון נכשלה: ${error.message}`);
  }
}
async function exitAdminStudent(expired=false){
  try{
    const account=await window.adminApi.exitStudent();
    if(account) await loadStudentAccount(account);
    else{
      S=freshState();
      clearStudentIdentity();
      installCurriculum({curriculum:null,courseId:'default'});
    }
    ADMIN_STUDENTS=null;
    ADMIN_ERROR='';
    go('#/admin');
    if(expired) toast('פג תוקף הכניסה לחשבון התלמיד. חזרת ללוח האדמין.');
    else toast('חזרת ללוח האדמין.');
  }catch(error){
    toast(`לא ניתן לצאת לפני סנכרון ההתקדמות: ${error.message}`);
  }
}
async function submitAdminLogin(){
  const username=$('#admin-username')?.value?.trim();
  const password=$('#admin-password')?.value||'';
  if(!username||!password){ ADMIN_ERROR='יש להזין שם משתמש וסיסמה.'; render(); return; }
  try{
    await window.adminApi.login(username,password);
    ADMIN_ERROR=''; ADMIN_STUDENTS=null; ADMIN_RESET_CODES={};
    render();
    loadAdminDashboard();
  }catch(error){
    ADMIN_ERROR=error.status===503?error.message:'שם המשתמש או הסיסמה שגויים.';
    render();
  }
}
async function issueStudentResetCode(key){
  try{
    const result=await window.adminApi.issueResetCode(key);
    ADMIN_RESET_CODES[key]=result.code;
    toast(result.purpose==='activation'?'קוד הפעלה נוצר. העבירי אותו לתלמיד/ה בפרטי.':'קוד איפוס נוצר. העבירי אותו לתלמיד/ה בפרטי.');
    render();
  }catch(error){
    ADMIN_ERROR=`יצירת קוד האיפוס נכשלה: ${error.message}`;
    render();
  }
}
function openAdminSetPassword(key){
  const student=ADMIN_STUDENTS?.find(item=>item.key===key);
  if(!student) return;
  openModal(`<h3>🔑 קביעת סיסמה — ${esc(student.username)}</h3>
    <p class="small muted" style="margin-bottom:12px">אפשר לקבוע סיסמה חדשה בעצמך, בלי שליחת קוד בוואטסאפ או ב-SMS. מסרו את הסיסמה לתלמיד/ה והיא תיכנס איתה מיד.</p>
    <div class="field"><label for="admin-set-password-input">סיסמה חדשה (6 תווים לפחות)</label><input id="admin-set-password-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="הקלידו סיסמה חדשה"></div>
    <div class="row" style="margin-top:14px;gap:8px">
      <button class="btn primary" style="flex:1" data-act="admin-set-password-save" data-key="${escA(student.key)}">💾 שמירת סיסמה</button>
      <button class="btn ghost" data-close>ביטול</button>
    </div>`);
  setTimeout(()=>$('#admin-set-password-input')?.focus(),0);
}
async function saveAdminSetPassword(key){
  const password=$('#admin-set-password-input')?.value?.trim()||'';
  if(password.length<6){ toast('הסיסמה חייבת להכיל 6 תווים לפחות'); return; }
  const btn=$('#overlay [data-act="admin-set-password-save"]');
  if(btn){ btn.disabled=true; btn.textContent='שומר…'; }
  try{
    await window.adminApi.setPassword(key,password);
    closeModal();
    toast('הסיסמה עודכנה. אפשר למסור אותה לתלמיד/ה ✓');
  }catch(error){
    if(btn){ btn.disabled=false; btn.textContent='💾 שמירת סיסמה'; }
    toast(`קביעת הסיסמה נכשלה: ${error.message}`);
  }
}
const CEFR_LEVEL_OPTIONS=['Pre-A1','A1','A1+','A2','B1','B1+','B2','C1','C2'];
function openCurriculumEditor(key,message='',promptValue,modeValue,levelValue){
  const student=ADMIN_STUDENTS?.find(item=>item.key===key);
  if(!student) return;
  const mode=modeValue==='next'?'next':'replace';
  const defaultLevel=mode==='next'
    ?(student.pendingNextCurriculum?.level||student.suggestedNextLevel||student.targetLevel||student.level||'A2')
    :(student.curriculum?.level||student.level||'A1');
  const selectedLevel=levelValue||defaultLevel;
  const initialPrompt=promptValue??(mode==='next'
    ?(student.pendingNextCurriculumPrompt||student.nextModulePrompt||student.profilePrompt||'')
    :(student.curriculumPrompt||student.profilePrompt||''));
  const levelOptions=CEFR_LEVEL_OPTIONS.map(lvl=>`<option value="${escA(lvl)}" ${lvl===selectedLevel?'selected':''}>${esc(lvl)}${lvl===student.level?' (רמה נוכחית)':lvl===student.suggestedNextLevel?' (הרמה הבאה המומלצת)':''}</option>`).join('');
  openModal(`<h3>✨ ${mode==='next'?'הכנת מודול הבא':'יצירה ועדכון מסלול / רמת לימוד'} — ${esc(student.username)}</h3>
    <p class="small muted">בחר/י את רמת ה-CEFR המבוקשת לתרגילים ואת אופן העדכון: החלפה מיידית של המסלול הנוכחי, או שמירה כ<b>מודול הבא</b> שייפתח אוטומטית כשהתלמיד/ה יסיימו את המבחן המסכם בציון <b>80 מתוך 100</b> (או ברגע שתאשר/י אותו בלוח הניהול).</p>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0">
      ${student.curriculum?`<span class="tag lime">מסלול נוכחי: ${esc(student.curriculum.title)} · ${esc(student.curriculum.level)}</span>`:`<span class="tag">מסלול נוכחי: מסלול בסיסי (${esc(student.level)})</span>`}
      ${student.pendingNextCurriculum?`<span class="tag gold">ממתין לאישור / 80+: ${esc(student.pendingNextCurriculum.title)} · ${esc(student.pendingNextCurriculum.level)}</span>`:''}
    </div>
    ${message?`<div class="help" style="margin:8px 0">${esc(message)}</div>`:''}
    <div class="grid two">
      <div class="field">
        <label for="curriculum-level">רמת לימוד לתרגילים (CEFR)</label>
        <select id="curriculum-level">${levelOptions}</select>
      </div>
      <div class="field">
        <label for="curriculum-mode">אופן פתיחת המודול</label>
        <select id="curriculum-mode">
          <option value="next" ${mode==='next'?'selected':''}>🚀 מודול הבא (נפתח בציון 80/100 במבחן או באישור אדמין)</option>
          <option value="replace" ${mode==='replace'?'selected':''}>⚡ החלפה מיידית של המסלול הנוכחי</option>
        </select>
      </div>
    </div>
    ${window.LAMDA_ADMIN_LESSON_PLAN?.renderCurriculumQuickChipsHTML?.()||''}
    <div class="field"><label for="curriculum-prompt">הנחיות למורה / פרומפט</label><textarea id="curriculum-prompt" rows="7" maxlength="5000" placeholder="הוסיפי נושאים, מטרות וסגנון לימוד.">${esc(initialPrompt)}</textarea></div>
    <div class="row">
      <button class="btn primary" data-act="admin-generate-curriculum" data-key="${escA(key)}">${mode==='next'?'יצירה ושמירה כמודול הבא':'יצירה והחלפת המסלול'}</button>
      ${student.pendingNextCurriculum?`<button class="btn ghost" data-act="admin-approve-next-curriculum" data-key="${escA(key)}">✅ אשר ופתח מודול ממתין עכשיו</button>`:''}
      <button class="btn ghost" data-close>ביטול</button>
    </div>
    <p class="tiny muted" style="margin-top:8px">התוכן נוצר דרך שירות ה-AI שהוגדר בשרת; לפני מעבר למודול חדש נשמר דוח מלא של ההתקדמות הקודמת.</p>`);
  $('#curriculum-mode')?.addEventListener('change',event=>{
    const newMode=event.target.value;
    const btn=$('#overlay [data-act="admin-generate-curriculum"]');
    if(btn) btn.textContent=newMode==='next'?'יצירה ושמירה כמודול הבא':'יצירה והחלפת המסלול';
    const lvlSelect=$('#curriculum-level');
    if(lvlSelect&&newMode==='next'&&lvlSelect.value===student.level&&student.suggestedNextLevel){
      lvlSelect.value=student.suggestedNextLevel;
    }
  });
}
function reportDate(value){
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'':date.toLocaleString('he-IL');
}
function renderProgressReport(report){
  const summary=report.summary||{};
  const accuracy=summary.accuracy==null?'—':`${summary.accuracy}%`;
  const status=(pct)=>pct==null?'<span class="tag">⚪ טרם תורגל</span>'
    :pct>=80?'<span class="tag lime">🟢 שולט/ת</span>'
    :pct>=60?'<span class="tag gold">🟡 בדרך</span>'
    :'<span class="tag">🔴 צריך/ה תרגול</span>';
  const words=(items)=>items?.length
    ? `<div class="chips">${items.map(word=>`<span class="chip"><span class="en">${esc(word.en)}</span> — ${esc(word.he)} <span class="tiny muted">(${word.mastery}/5)</span></span>`).join('')}</div>`
    : '<p class="tiny muted">אין נתונים עדיין.</p>';
  const coreSkills=Array.isArray(report.coreSkills)?report.coreSkills:[];
  return `<div class="card flat" style="margin-top:12px">
    <div class="row"><b>${esc(report.courseTitle||'מסלול קודם')}</b><span class="tag">${esc(report.level||'')}</span><span class="tiny muted">${esc(reportDate(report.archivedAt))}</span></div>
    <p class="small" style="margin-top:8px">נענו ${Number(summary.answers)||0} תשובות · דיוק ${accuracy} · ${Number(summary.completedExercises)||0} תרגילים הושלמו · ${Number(summary.xp)||0} XP · רצף ${Number(summary.streak)||0} ימים</p>
    ${coreSkills.length?`<div class="section-head" style="margin-top:10px"><h2>נושאי הליבה</h2></div><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><tbody>${coreSkills.map(row=>`<tr><td style="padding:5px;border-bottom:1px solid var(--line)">${esc(row.label)}</td><td class="tiny">${status(row.pct)}</td><td class="tiny">${row.pct==null?'—':`${row.pct}% (${row.ok}/${row.seen})`}</td></tr>`).join('')}</tbody></table></div>`:''}
    ${report.units?.length?`<div class="section-head" style="margin-top:12px"><h2>יחידות</h2></div><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><tbody>${report.units.map(unit=>`<tr><td style="padding:6px;border-bottom:1px solid var(--line)"><b>${esc(unit.title)}</b><div class="tiny muted">${esc((unit.topics||[]).join(' · '))}</div></td><td class="tiny">${Number(unit.completed)||0}/${Number(unit.attempted)||0} הושלמו</td><td class="tiny">${unit.accuracy==null?'—':`${unit.accuracy}%`}</td></tr>`).join('')}</tbody></table></div>`:''}
    ${report.skills?.length?`<p class="small" style="margin-top:10px"><b>מיומנויות:</b> ${report.skills.map(skill=>`${esc(skill.name)} ${skill.accuracy==null?'—':`${skill.accuracy}%`} (${Number(skill.attempts)||0})`).join(' · ')}</p>`:''}
    ${report.strongTopics?.length?`<p class="small" style="margin-top:8px"><b>נושאים חזקים:</b> ${report.strongTopics.map(topic=>`${esc(topic.topic)} (${topic.accuracy}%)`).join(' · ')}</p>`:''}
    ${report.focusTopics?.length?`<p class="small" style="margin-top:8px"><b>נושאים לחיזוק:</b> ${report.focusTopics.map(topic=>`${esc(topic.topic)} (${topic.accuracy}%)`).join(' · ')}</p>`:''}
    <div class="section-head" style="margin-top:12px"><h2>מילים יציבות</h2></div>${words(report.masteredWords)}
    <div class="section-head" style="margin-top:12px"><h2>מילים שכדאי לחזק</h2></div>${words(report.wordsToReview)}
  </div>`;
}
async function showCurriculumReports(key){
  const student=ADMIN_STUDENTS?.find(item=>item.key===key);
  if(!student) return;
  openModal(`<h3>📊 דוחות קודמים — ${esc(student.username)}</h3><p class="small muted">טוען דוחות…</p>`);
  try{
    const result=await window.adminApi.curriculumReports(key);
    const reports=result.reports||[];
    openModal(`<h3>📊 דוחות קודמים — ${esc(student.username)}</h3>
      ${reports.length?reports.map(renderProgressReport).join(''):'<p class="small muted">עדיין לא נשמרו דוחות. דוח יישמר לפני החלפת המסלול הראשונה.</p>'}
      <button class="btn ghost wide" style="margin-top:12px" data-close>סגירה</button>`);
  }catch(error){
    openModal(`<h3>📊 דוחות קודמים</h3><div class="help">${esc(`טעינת הדוחות נכשלה: ${error.message}`)}</div><button class="btn ghost wide" data-close>סגירה</button>`);
  }
}
async function generateStudentCurriculum(key){
  const prompt=$('#curriculum-prompt')?.value?.trim()||'';
  const mode=$('#curriculum-mode')?.value==='next'?'next':'replace';
  const level=$('#curriculum-level')?.value||'';
  if(ADMIN_CURRICULUM_BUSY[key]) return;
  ADMIN_CURRICULUM_BUSY[key]=true;
  const button=$('#overlay [data-act="admin-generate-curriculum"]');
  if(button){ button.disabled=true; button.textContent='יוצרת מסלול…'; }
  try{
    const result=await window.adminApi.generateCurriculum(key,prompt,{mode,level});
    const student=ADMIN_STUDENTS?.find(item=>item.key===key);
    if(student){
      if(result.mode==='next'){
        student.pendingNextCurriculum=result.pendingNextCurriculum;
        student.pendingNextCurriculumPrompt=prompt;
      }else{
        student.curriculum=result.curriculum;
        student.curriculumPrompt=prompt;
        if(result.level) student.level=result.level;
      }
    }
    ADMIN_ERROR='';
    closeModal();
    render();
    if(result.mode==='next'){
      toast(`המודול הבא (${result.pendingNextCurriculum?.level||level}) מוכן וייפתח בציון 80/100 או באישור שלך ✓`);
    }else{
      toast(result.archivedReport?'המסלול החדש נשמר ודוח ההתקדמות הקודם נוצר ✓':'המסלול האישי נשמר ✓');
    }
  }catch(error){
    openCurriculumEditor(key,`יצירת המסלול נכשלה: ${error.message}`,prompt,mode,level);
  }finally{
    ADMIN_CURRICULUM_BUSY[key]=false;
  }
}
async function approveStudentNextCurriculum(key){
  if(ADMIN_CURRICULUM_BUSY[key]) return;
  ADMIN_CURRICULUM_BUSY[key]=true;
  try{
    toast('מאשרת ופותחת את המודול הבא…');
    const result=await window.adminApi.approveNextCurriculum(key);
    const student=ADMIN_STUDENTS?.find(item=>item.key===key);
    if(student){
      student.curriculum=result.curriculum;
      student.pendingNextCurriculum=null;
      student.pendingNextCurriculumPrompt='';
      if(result.level) student.level=result.level;
      if(result.targetLevel) student.targetLevel=result.targetLevel;
      student.xp=0;
      student.completedExercises=0;
      student.attemptedExercises=0;
      student.examBest=0;
    }
    closeModal();
    render();
    toast(`המודול החדש (${result.level||result.curriculum?.level||''}) נפתח לתלמיד/ה ✓`);
  }catch(error){
    ADMIN_ERROR=`אישור המודול הבא נכשל: ${error.message}`;
    toast(ADMIN_ERROR);
    render();
  }finally{
    ADMIN_CURRICULUM_BUSY[key]=false;
  }
}

/* ================= exam ================= */
let EXAM=null, EXAM_RESULT=null, examTimer=null;
function startExam(){
  const pool=UNITS.flatMap(u=>u.exercises).filter(e=>['mcq','type','gap','scr'].includes(e.t));
  const list=shuffle(pool).slice(0,20);
  EXAM={list,idx:0,correct:0,answers:[],start:Date.now()};
  S.exam.active={ids:list.map(e=>e.id),idx:0,correct:0,answers:[],start:EXAM.start};
  EXAM_RESULT=null; save(); go('#/exam');
}
function hydrateExam(){
  if(EXAM || !S.exam.active || !S.exam.active.ids) return;
  const list=S.exam.active.ids.map(id=>EX_MAP[id]).filter(Boolean);
  if(!list.length){ S.exam.active=null; return; }
  EXAM={list,idx:S.exam.active.idx||0,correct:S.exam.active.correct||0,answers:S.exam.active.answers||[],start:S.exam.active.start||Date.now()};
}
function examAnswered(ok){
  if(!EXAM) return;
  if(ok) EXAM.correct++;
  EXAM.answers[EXAM.idx]=ok;
  S.exam.active={ids:EXAM.list.map(e=>e.id),idx:EXAM.idx,correct:EXAM.correct,answers:EXAM.answers,start:EXAM.start};
  save();
}
function nextExam(){
  if(!EXAM) return;
  EXAM.idx++;
  if(EXAM.idx>=EXAM.list.length){ finishExam(); return; }
  S.exam.active.idx=EXAM.idx; save(); render();
}
function finishExam(){
  if(!EXAM) return;
  const total=EXAM.list.length, correct=EXAM.correct, score=Math.round(correct/total*100);
  S.exam.last={score,correct,total,date:Date.now()};
  S.exam.best=Math.max(S.exam.best||0,score); S.exam.attempts=(S.exam.attempts||0)+1;
  S.exam.active=null;
  const unlockedPending=Boolean(PENDING_NEXT_CURRICULUM && score>=80);
  const unlockedBuiltIn=Boolean(!PENDING_NEXT_CURRICULUM && score>=75 && canAdvanceContinuation());
  const unlockedNext=unlockedPending||unlockedBuiltIn;
  EXAM_RESULT={
    score,correct,total,unlockedNext,unlockedBuiltIn,
    nextTitle:PENDING_NEXT_CURRICULUM?.title||`מודול המשך (שלב ${Math.min(3,CURRENT_MODULE_STAGE+1)})`,
    nextLevel:PENDING_NEXT_CURRICULUM?.level||'',
  };
  addXP(Math.max(10,Math.round(score/3)),$('#ex-host'));
  checkBadges(); saveNow();
  if(cloudReady()) window.apiSync.flush();
  EXAM=null;
  confetti(score>=70?34:12);
  render();
}
function pageExam(){
  if(EXAM_RESULT){
    const {score,correct,total,unlockedNext,unlockedBuiltIn,nextTitle,nextLevel}=EXAM_RESULT;
    return `<div class="page"><div class="chat-summary"><div class="card result-hero">
      <div style="font-size:2.4rem">${score>=80?'🏆':score>=60?'🎯':'🌱'}</div>
      <div class="result-score">${score}</div>
      <h2>${score>=80?`מצוין, ${esc(S.name||'תלמידה')}!`:score>=60?'עבודה טובה':'בסיס טוב – ממשיכים'}</h2>
      <p class="muted small">${correct} מתוך ${total} נכונות · הציון נשמר בפרופיל שלך.</p>
      ${unlockedNext?`<div class="card flat" style="margin-top:12px;border-color:rgba(74,222,128,.5);background:rgba(74,222,128,.1)">
        <b>🚀 ${CURRENT_UI_LANGUAGE==='es'?'¡Nuevo módulo desbloqueado!':'מודול ההמשך נפתח עבורך!'}</b>
        <p class="small" style="margin-top:4px">${CURRENT_UI_LANGUAGE==='es'?`Con tu puntuación de ${score}/100, ya tienes acceso a:`:`בזכות ציון ${score}/100, נפתח עבורך:`} <b>${esc(nextTitle)}${nextLevel?` (${esc(nextLevel)})`:''}</b></p>
        ${unlockedBuiltIn
          ? `<button class="btn sm primary" style="margin-top:8px" data-act="advance-continuation-module">🚀 ${CURRENT_UI_LANGUAGE==='es'?'Abrir módulo siguiente':'פתח את מודול ההמשך עכשיו'}</button>`
          : `<button class="btn sm primary" style="margin-top:8px" data-go="#/learn">${CURRENT_UI_LANGUAGE==='es'?'Ir al nuevo módulo →':'למעבר למודול החדש ←'}</button>`}
      </div>`:''}
      <div class="cert"><div class="seal">🥇</div><b>תעודת מבחן</b><span>Lamdaa · ${esc(S.name||'')} · ${new Date().toLocaleDateString('he-IL')} · ציון ${score}/100</span></div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" data-act="start-exam">🔁 נסי שוב</button><button class="btn ghost" data-go="#/stats">📈 להתקדמות</button><button class="btn ghost" data-go="#/review">🔁 לחזרה</button></div>
    </div></div></div>`;
  }
  hydrateExam();
  if(!EXAM){
    return `<div class="page"><div class="page-head"><button class="back" data-go="#/learn">→</button><div><h1 class="page-title">📝 מבחן סוף מסלול</h1></div></div>
      <div class="card center"><div style="font-size:2.6rem">🏁</div><h2 style="margin:6px 0">מוכנה למבחן?</h2>
      <p class="muted small" style="max-width:46ch;margin:0 auto">20 שאלות מכל היחידות. אין לחץ זמן – ציון 75+ פותח את מודול ההמשך לשלב הבא.</p>
      ${S.exam.last?`<div class="fact" style="margin-top:12px">הציון האחרון שלך: <b>${S.exam.last.score}/100</b> · השיא: ${S.exam.best}/100</div>`:''}
      <button class="btn primary" style="margin-top:14px" data-act="start-exam">▶ התחילי מבחן</button></div>
    </div>`;
  }
  const ex=EXAM.list[EXAM.idx];
  if(!ex){ finishExam(); return ''; }
  return `<div class="page"><div class="chat-summary">
    <div class="exam-head"><button class="back" data-go="#/learn">→</button><div><h1 class="page-title" style="font-size:1.1rem">📝 מבחן מסכם</h1><div class="tiny muted">${EXAM.idx+1} מתוך ${EXAM.list.length}</div></div>
    <span class="timer" id="exam-timer" style="margin-inline-start:auto">00:00</span><span class="tag lime">${EXAM.correct} נכונות</span></div>
    <div id="ex-host"></div>
    <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="abort-exam">צא מהמבחן</button></div>
  </div></div>`;
}
function mountExam(){
  if(!EXAM||!$('#ex-host')) return;
  const ex=EXAM.list[EXAM.idx];
  if(!ex) return;
  mountExercise($('#ex-host'),ex,{scope:'exam',index:EXAM.idx,total:EXAM.list.length});
  const t0=EXAM.start||Date.now();
  clearInterval(examTimer);
  const upd=()=>{const el=$('#exam-timer');if(!el)return;const s=Math.floor((Date.now()-t0)/1000);el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
  upd(); examTimer=setInterval(upd,1000);
}

/* ================= settings / data ================= */
function utf8ToBase64Url(text){
  const bytes=new TextEncoder().encode(String(text));
  let binary='';
  for(let i=0;i<bytes.length;i++) binary+=String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function base64UrlToUtf8(b64url){
  let b64=String(b64url||'').replace(/-/g,'+').replace(/_/g,'/');
  while(b64.length%4) b64+='=';
  const binary=atob(b64);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function updateSyncBadge(state,detail=''){
  const el=document.getElementById('sync-badge');
  if(!el) return;
  const map={saved:['✅','מסונכרן בענן'],server:['💾','נשמר בשרת מקומי'],syncing:['🔄','מסנכרן…'],offline:['📴','לא מקוון'],error:['⚠️','שגיאת סנכרון'],off:['💾','מקומי בלבד']};
  const [icon,label]=map[state]||map.off;
  el.textContent=`${icon} ${label}`;
  el.className='tag '+(state==='saved'?'lime':state==='error'||state==='server'?'gold':'');
  el.title=detail|| (state==='server'
    ?'השמירה כרגע בקובץ מקומי בשרת; שירותי אירוח ללא דיסק מתמיד עלולים למחוק אותו באתחול.'
    :state==='error'?'הסנכרון נכשל. בדקי חיבור ואת הגדרות האחסון.':'');
}
function renderSyncPanel(){
  const enabled=cloudReady();
  const account=window.apiSync&&window.apiSync.user?window.apiSync.user():null;
  const storage=window.apiSync?.storage?.()||'local';
  const isCloud=storage==='netlify-blobs'||storage==='supabase';
  const badge=enabled
    ?isCloud
      ?'<span class="tag lime" id="sync-badge">✅ מסונכרן בענן</span>'
      :'<span class="tag gold" id="sync-badge">💾 נשמר בשרת</span>'
    :'<span class="tag" id="sync-badge">🔒 נדרשת כניסה</span>';
  if(enabled){
    return `<div class="field"><div class="row" style="align-items:center">
      <span style="flex:1"><b>${esc(account?.username||'תלמידה')}</b> · רמה ${esc(account?.level||S.settings.level)} · שלב ${CURRENT_MODULE_STAGE}</span>${badge}
      <button class="btn xs danger" data-act="student-logout">יציאה</button></div></div>
      <p class="tiny muted">${isCloud?'ההתקדמות נשמרת בחשבון האישי בענן ומסתנכרנת אוטומטית בין הטלפון למחשב.':'האחסון הנוכחי הוא שרת מקומי.'}</p>`;
  }
  return `<div class="field"><p class="tiny muted">יש להתחבר עם שם משתמש וסיסמה כדי לשמור את ההתקדמות בענן ולסנכרן אותה בין הטלפון למחשב.</p>
    <button class="btn primary wide" data-act="student-login-open">כניסה לחשבון תלמיד</button></div>`;
}
function openSettings(){
  const activeVoice=findBestVoice(learningSpeechLocale());
  openModal(`<button class="x" data-close>✕</button>
    <h3>⚙️ הגדרות</h3>
    <p class="small muted">ההתקדמות והרמה מוגדרות לכל תלמיד בנפרד ונשמרות בחשבון שלו.</p>

    <div class="divider"></div>
    <h3 style="font-size:1rem">👥 חשבון תלמידה</h3>
    ${renderSyncPanel()}

    <div class="divider"></div>
    <h3 style="font-size:1rem">🎙️ קול ושמע לשיחה</h3>
    <div class="row" style="justify-content:space-between;align-items:center;margin-top:6px">
      <span class="small muted">קול פעיל: <b>${esc(activeVoice?.name?.replace(/Microsoft |Google /g,'')||'בחירה אוטומטית')}</b></span>
      <button class="btn xs ghost" data-act="voice-picker">🎙️ החלפת קול</button>
    </div>

    <div class="divider"></div>
    <h3 style="font-size:1rem">🌍 שפת לימוד פעילה</h3>
    <div class="lang-pick-grid" style="margin-top:8px" role="radiogroup" aria-label="החלפת שפת לימוד">
      ${LEARNING_LANGUAGE_OPTIONS.map(l=>`<button type="button" class="lang-pick-card ${(CURRENT_LEARNER_PROFILE.learningLanguage||'English')===l.id?'active':''}" data-act="switch-learning-lang" data-lang="${escA(l.id)}" role="radio" aria-checked="${(CURRENT_LEARNER_PROFILE.learningLanguage||'English')===l.id}">
        <span class="lang-pick-flag" aria-hidden="true">${l.flag}</span>
        <span class="lang-pick-meta"><b>${esc(l.label)}</b><small>${esc(l.sub)}</small></span>
      </button>`).join('')}
    </div>

    ${window.apiSync?.user?.()?`<div class="divider"></div>
    <h3 style="font-size:1rem">👨‍👩‍👧‍👦 פרטי הורים לדוחות וואטסאפ (אופציונלי)</h3>
    <p class="tiny muted" style="margin:4px 0 8px">ניתן להזין שם ומספר וואטסאפ לעד 3 הורים ולבחור את תדירות שליחת הדוח (ברירת המחדל: כל יום בשעה 18:00 שעון ישראל).</p>
    <div class="field" style="margin-bottom:8px">
      <label for="set-parent-freq">תדירות שליחת הדוח להורים</label>
      <select id="set-parent-freq">
        ${WA_FREQUENCY_OPTIONS.map(([val,lbl])=>`<option value="${val}" ${(STUDENT_PARENT_FREQ||'daily')===val?'selected':''}>${lbl}</option>`).join('')}
      </select>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${[0,1,2].map(i=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="field"><label for="set-parent-n${i+1}">שם הורה ${i+1}</label><input id="set-parent-n${i+1}" type="text" value="${escA((STUDENT_PARENT_NAMES||[])[i]||'')}" placeholder="${i===0?'אמא / דנה':i===1?'אבא / יוסי':'שם הורה'}"></div>
        <div class="field"><label for="set-parent-p${i+1}">וואטסאפ הורה ${i+1}</label><input id="set-parent-p${i+1}" type="tel" dir="ltr" value="${escA((STUDENT_PARENT_PHONES||[])[i]||'')}" placeholder="050-1234567"></div>
      </div>`).join('')}
    </div>
    <div class="row" style="margin-top:8px">
      <button type="button" class="btn sm ghost" data-act="save-student-parent-phones">💾 שמור פרטי הורים ותדירות</button>
    </div>`:''}

    <div class="divider"></div>
    <h3 style="font-size:1rem">🧠 אבחון רמה</h3>
    <button type="button" class="btn sm ghost" data-act="retake-diagnostic">🔄 בדיקת רמה מחדש</button>

    <div class="divider"></div>
    <form data-submit-act="save-settings">
      <div class="field"><label>יעד יומי (XP)</label><input type="number" id="set-goal" min="10" max="300" step="10" value="${S.settings.goal}"></div>
      <div class="grid two">
        <div class="field"><label>גודל טקסט</label><select id="set-fs">${[['.92','קטן'],['1','רגיל'],['1.1','גדול'],['1.2','גדול מאוד']].map(([v,l])=>`<option value="${v}" ${String(S.settings.fontScale)===v?'selected':''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label>מהירות השמעה</label><select id="set-rate">${[['0.78','איטי (0.78×)'],['0.95','טבעי (0.95×)'],['1.08','שוטף (1.08×)']].map(([v,l])=>`<option value="${v}" ${Math.abs((S.settings.ttsRate||0.95)-Number(v))<0.06?'selected':''}>${l}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label>מצב תצוגה</label><select id="set-color-mode">
        <option value="dark" ${(S.settings.colorMode||'dark')==='dark'?'selected':''}>🌙 כהה (יוניסקס ברירת מחדל)</option>
        <option value="light" ${S.settings.colorMode==='light'?'selected':''}>☀️ בהיר (קריאה מוארת)</option>
      </select></div>
      <div class="field"><label>♿ נגישות וקריאה</label>
        <label class="radio-opt"><input type="checkbox" id="set-high-contrast" ${S.settings.highContrast?'checked':''}> <span><b>ניגודיות גבוהה</b><span>צבעים ומסגרות חדות יותר להקלה על העיניים</span></span></label>
        <label class="radio-opt" style="margin-top:6px"><input type="checkbox" id="set-reading-spacing" ${S.settings.readingSpacing?'checked':''}> <span><b>ריווח מוגדל לקריאה</b><span>מרווח אותיות ושורות נוח יותר לקריאה ממושכת</span></span></label>
      </div>
      <div class="field"><label>צלילי משוב</label><label class="radio-opt"><input type="checkbox" id="set-sound" ${S.settings.sound?'checked':''}> <span><b>הפעל צלילים</b><span>צליל קצר לתשובה נכונה/שגויה</span></span></label></div>
      <div class="field"><label>תרגום אוטומטי בשיחה</label><label class="radio-opt"><input type="checkbox" id="set-tr" ${S.settings.showTr?'checked':''}> <span><b>הצג תרגום לעברית</b><span>אפשר להסתיר בכל הודעה בנפרד</span></span></label></div>
      <div class="field"><label class="radio-opt"><input type="checkbox" id="set-autospeak" ${S.settings.autoSpeak?'checked':''}> <span><b>הקראה אוטומטית של תשובות המאמנת</b><span>המאמנת תקריא כל תשובה בקול טבעי</span></span></label></div>
      <div class="field"><label class="radio-opt"><input type="checkbox" id="set-no-audio" ${S.settings.noAudioMode?'checked':''}> <span><b>🔇 לא יכול/ה לשמוע או להקליט עכשיו</b><span>תרגילי האזנה והקלטה יוצגו כחלופת טקסט: משפט כתוב, הקלדת תשובה ותרגום. אפשר לכבות בכל רגע.</span></span></label></div>

      <div class="divider"></div>
      <div class="row"><button type="submit" class="btn primary" style="flex:1">שמור הגדרות</button><button type="button" class="btn ghost" data-close>סגור</button></div>
    </form>
    <div class="row" style="margin-top:12px"><button type="button" class="btn sm ghost" data-act="a11y-statement">♿ הצהרת נגישות</button><button type="button" class="btn sm ghost" data-act="export">⬇️ ייצוא גיבוי</button><button type="button" class="btn sm ghost" data-act="import-file">⬆️ ייבוא</button></div>
    <p class="tiny muted" style="margin-top:6px">☁️ ההתקדמות שלך נשמרת אוטומטית בענן וזמינה מכל מכשיר עם הכניסה לחשבון.</p>
    <div class="row" style="margin-top:10px"><button type="button" class="btn sm danger" data-act="reset-all">🔄 איפוס כל ההתקדמות</button></div>`);
}
function readSettings(){
  S.settings.goal=clamp(Number($('#set-goal').value)||60,10,300);
  const fs=Number($('#set-fs').value)||1;
  const cm=$('#set-color-mode')?.value==='light'?'light':'dark';
  const hc=!!$('#set-high-contrast')?.checked;
  const rs=!!$('#set-reading-spacing')?.checked;
  S.settings.ttsRate=Number($('#set-rate').value)||0.95;
  S.settings.sound=$('#set-sound').checked;
  S.settings.showTr=$('#set-tr').checked;
  S.settings.autoSpeak=$('#set-autospeak').checked;
  S.settings.noAudioMode=!!$('#set-no-audio')?.checked;
  saveA11yPrefs({fontScale:fs,colorMode:cm,highContrast:hc,readingSpacing:rs});
  saveNow(); closeModal(); toast('ההגדרות נשמרו ✓');
  if(location.hash.includes('/chat')) render();
}
function exportBackup(){
  const copy=JSON.parse(JSON.stringify(S));
  delete copy.api;
  const blob=new Blob([JSON.stringify(copy,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='lamda-progress.json';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast('⬇️ הגיבוי הורד');
}
function miniState(){
  const c=JSON.parse(JSON.stringify(S));
  delete c.api; delete c.chat.messages; delete c.chat.history; delete c.chat.learned;
  return c;
}
function backupLink(){
  const json=JSON.stringify(miniState());
  const b64=utf8ToBase64Url(json);
  const url=location.origin+location.pathname+'#/import/'+b64;
  if(url.length>8000){ toast('הקישור ארוך – עדיף ייצוא קובץ'); }
  try{ navigator.clipboard.writeText(url); toast('🔗 הקישור הועתק'); }catch(e){}
  openModal(`<button class="x" data-close>✕</button><h3>🔗 קישור המשך</h3>
    <p class="small muted">פתח את הקישור הזה במכשיר אחר – ההתקדמות תיובא אחרי אישור. הקישור לא כולל את מפתח ה-API או את היסטוריית השיחות.</p>
    <textarea class="txt ltr" style="height:90px;font-size:.7rem" readonly>${escA(url)}</textarea>
    <div class="row" style="margin-top:10px"><button class="btn sm" data-copy="${escA(url)}">📋 העתקה</button><button class="btn sm primary" data-go="${escA(url)}">פתח במכשיר הזה</button></div>`);
}
function importFilePicker(){
  const input=document.createElement('input'); input.type='file'; input.accept='application/json,.json';
  input.onchange=()=>{
    const f=input.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>{ try{ const obj=JSON.parse(r.result); if(!obj||typeof obj!=='object') throw 0; applyImport(obj); }catch(e){ toast('הקובץ לא תקין'); } };
    r.readAsText(f);
  };
  input.click();
}
function applyImport(obj){
  const name=S.name;
  S={...freshState(), ...obj};
  delete S.api;
  S.name=name;
  S.daily={date:todayKey(),xp:0,answers:0,reviews:0,chats:0};
  S.settings={...freshState().settings,...(obj.settings||{})};
  S.review={...freshState().review,...(obj.review||{}),queue:[],idx:0,finished:false};
  S.chat={...freshState().chat,...(obj.chat||{})};
  S.avatar={...freshState().avatar,...(obj.avatar||{})};
  S.exam.active=null;
  S.updated_at=new Date().toISOString();
  hydrateExtraWords();
  persistLocal(); closeModal(); updateHeader(); toast('✅ ההתקדמות יובאה');
  cloudPush(true);
  go('#/home');
}
function openReset(){
  openModal(`<button class="x" data-close>✕</button><h3 style="color:var(--red)">לאפס הכול?</h3>
    <p class="small muted">כל הנקודות, ההתקדמות, המילים, ההישגים והשיחות בפרופיל הזה יימחקו מהמכשיר ומהענן. אין שחזור.</p>
    <div class="row" style="margin-top:14px"><button class="btn" data-close>ביטול</button><button class="btn danger" data-act="confirm-reset">כן, אפס הכול</button></div>`);
}
async function doReset(){
  const fresh=freshState();
  fresh.updated_at=new Date().toISOString();
  S=fresh;
  try{ localStorage.removeItem(stateStorageKey()); localStorage.setItem(stateStorageKey(), JSON.stringify(fresh)); }catch(e){}
  cloudPush(true);
  if(cloudReady()) await window.apiSync.flush();
  try{ history.replaceState(null,'',location.pathname); }catch(e){}
  setTimeout(()=>location.reload(), cloudReady()?900:0);
}

/* ================= modal ================= */
function openModal(html){
  const o=$('#overlay');
  if(!o) return;
  o.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  try{ personalizeVisibleText(o); }catch(e){}
  o.hidden=false;
  document.body.style.overflow='hidden';
}
function closeModal(){
  const o=$('#overlay');
  const wasDiagnostic = DIAGNOSTIC_OPEN && ONBOARDING_STATE && ONBOARDING_STATE.diagnosticOnly && ONBOARDING_STATE.step !== 4;
  if(o){ o.hidden=true; o.innerHTML=''; o.style.display=''; }
  document.body.style.overflow='';
  if(wasDiagnostic){ try{ sessionStorage.setItem('placementDismissed','1'); }catch(e){} }
  DIAGNOSTIC_OPEN=false;
}

/* ================= chat report hooks (defined in chat.js) ================= */
function openChatReport(){ if(typeof showChatReport==='function') showChatReport(); }

/* ================= router ================= */
function parts(){ return location.hash.replace(/^#\/?/,'').split('/').filter(Boolean); }
const routeHistory=[];
let expectedHashChange=null;
function go(hash){
  if(!hash) return;
  closeModal();
  if(location.hash===hash){ render(); return; }
  routeHistory.push(location.hash||'#/home');
  if(routeHistory.length>30) routeHistory.shift();
  expectedHashChange=hash;
  location.hash=hash;
}
function routeBackFallback(){
  const [root,child]=parts();
  if(root==='unit'||root==='exam') return '#/learn';
  if(root==='review'&&child==='session') return '#/review';
  if(root==='drill'||root==='speak') return '#/review';
  if(root==='chat'&&child) return '#/chat';
  return '#/home';
}
function goBack(){
  closeModal();
  const target=routeHistory.pop()||routeBackFallback();
  if(location.hash===target){ render(); return; }
  expectedHashChange=target;
  location.hash=target;
}
function handleHashChange(){
  const current=location.hash||'#/home';
  if(expectedHashChange===current) expectedHashChange=null;
  else routeHistory.length=0;
  render();
}
function updateNav(){
  const p=parts(), root=p[0]||'home';
  const map={home:'home',learn:'learn',unit:'learn',reading:'reading',alefbet:'alefbet',cards:'cards',review:'review',drill:'review',exam:'review',speak:'review',chat:'chat',stats:'stats',admin:'admin',news:'news'};
  const activeNav=map[root]||'home';
  $$('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.nav===activeNav));
  $$('.top-nav-tab').forEach(b=>b.classList.toggle('active',b.dataset.nav===activeNav));
  $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.nav===activeNav));
  const isLearner=Boolean(window.apiSync?.user?.());
  const isAvivOrAdmin = (typeof window.adminApi?.isEnabled === 'function' && window.adminApi.isEnabled()) || String(window.apiSync?.user?.()?.id||'').toUpperCase()==='AVIV' || String(window.apiSync?.user?.()?.username||'').toUpperCase()==='AVIV';
  $$('[data-nav="admin"]').forEach(button=>button.classList.toggle('hide',isLearner && !isAvivOrAdmin));
  $$('[data-aviv-only="1"]').forEach(button=>button.classList.toggle('hide',!isAvivOrAdmin));
  const showAlefBet=CURRENT_LEARNER_PROFILE.learningLanguage==='Hebrew';
  $$('[data-nav="alefbet"]').forEach(button=>button.classList.toggle('hide',!showAlefBet));
  const activeTop=$('.top-nav-tab.active');
  if(activeTop&&typeof activeTop.scrollIntoView==='function'){
    try{ activeTop.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); }catch(e){}
  }
  if(isAvivOrAdmin) refreshNewsNotifications();
  else clearNewsNotifications();
  updatePushBanner();
  // Direct, synchronous binding so the bell always opens the panel even if delegation misses.
  $$('[data-act="news-notif-open"]').forEach(b=>{
    if(b._bellBound) return;
    b._bellBound=true;
    b.addEventListener('click', (e)=>{ e.preventDefault(); e.stopPropagation(); try{ openNewsNotifPanel(); }catch(err){} });
  });
}
let NEWS_NOTIFS=[];
let NEWS_NOTIF_UNREAD=0;
function clearNewsNotifications(){
  NEWS_NOTIFS=[]; NEWS_NOTIF_UNREAD=0;
  document.querySelectorAll('#news-notif-badge, .news-notif-badge').forEach(badge=>{ badge.textContent='0'; badge.classList.add('hide'); });
}
async function refreshNewsNotifications(){
  if(!(typeof window.adminApi?.isEnabled==='function' && window.adminApi.isEnabled()) && String(window.apiSync?.user?.()?.id||'').toUpperCase()!=='AVIV' && String(window.apiSync?.user?.()?.username||'').toUpperCase()!=='AVIV'){
    clearNewsNotifications(); return;
  }
  try{
    const r=await window.apiSync.newsNotifications();
    NEWS_NOTIFS = (r&&r.notifications)||[];
    NEWS_NOTIF_UNREAD = (r&&typeof r.unread==='number') ? r.unread : NEWS_NOTIFS.filter(n=>!n.read).length;
  }catch(e){ NEWS_NOTIFS=[]; NEWS_NOTIF_UNREAD=0; }
  document.querySelectorAll('#news-notif-badge, .news-notif-badge').forEach(badge=>{
    badge.textContent=String(NEWS_NOTIF_UNREAD);
    badge.classList.toggle('hide', NEWS_NOTIF_UNREAD===0);
  });
}
function isPushSupported(){ return ('Notification' in window) && ('serviceWorker' in navigator) && ('PushManager' in window); }
function iosNeedsHomeScreen(){
  const ua=navigator.userAgent||'';
  const isIOS=/iPhone|iPad|iPod/i.test(ua);
  const standalone = (window.navigator.standalone===true) || window.matchMedia('(display-mode: standalone)').matches;
  return isIOS && !standalone;
}
function notificationPermission(){ try { return (typeof Notification!=='undefined')?Notification.permission:'unsupported'; } catch(e){ return 'unsupported'; } }
async function enablePushNotifications(){
  const statusEl=document.getElementById('push-status');
  const set=(m)=>{ if(statusEl) statusEl.textContent=m; };
  if(!isPushSupported()){
    if(iosNeedsHomeScreen()) set('iOS requires installing the app to the Home Screen before notifications can be enabled.');
    else set('This browser does not support notifications.');
    return;
  }
  try{
    const perm=await Notification.requestPermission();
    if(perm!=='granted'){ set('Permission denied. Enable notifications in your browser/site settings, then try again.'); updatePushBanner(); return; }
    const reg=await navigator.serviceWorker.ready;
    let sub=await reg.pushManager.getSubscription();
    if(!sub){
      let key='';
      try{ const r=await window.apiSync.vapidPublicKey(); key=r&&r.publicKey; }catch(e){ key='BMOCdmB5UtNfwOyuHxAeoVOMcZbHYvfrrs5Jn3RDsqwRiyh1eGXa9S_szi4FF4UkXVYLMDZDzzPVhF2Qfl_-f_c'; }
      sub=await reg.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey:urlBase64ToUint8Array(key) });
    }
    try{ await window.apiSync.pushSubscribe(sub.toJSON?sub.toJSON():sub); }catch(e){}
    set('Notifications enabled.');
    try{ new Notification('Lamdaa', { body:'Notifications are enabled.', icon:'/icons/icon-180.png' }); }catch(e){}
  }catch(e){ set('Could not enable notifications: '+(e&&e.message?e.message:e)); }
  updatePushBanner();
}
function urlBase64ToUint8Array(base64String){
  const padding='='.repeat((4-base64String.length%4)%4);
  const base64=(base64String+padding).replace(/-/g,'+').replace(/_/g,'/');
  const raw=window.atob(base64);
  const out=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++) out[i]=raw.charCodeAt(i);
  return out;
}
function updatePushBanner(){
  const banner=document.getElementById('push-enable-banner');
  if(!banner) return;
  const isAvivOrAdmin = (typeof window.adminApi?.isEnabled === 'function' && window.adminApi.isEnabled()) || String(window.apiSync?.user?.()?.id||'').toUpperCase()==='AVIV' || String(window.apiSync?.user?.()?.username||'').toUpperCase()==='AVIV';
  const perm=notificationPermission();
  const dismissed=localStorage.getItem('pushBannerDismissed')==='1';
  const show = isAvivOrAdmin && perm==='default' && !dismissed;
  banner.classList.toggle('hide', !show);
}
function pushStatusText(){
  const perm=notificationPermission();
  if(perm==='granted') return 'Notifications enabled.';
  if(perm==='denied') return 'Notifications blocked. Enable them in browser/site settings.';
  if(perm==='unsupported'){
    if(iosNeedsHomeScreen()) return 'On iPhone, add this app to the Home Screen first, then enable notifications.';
    return 'This browser does not support notifications.';
  }
  return 'Notifications not enabled yet.';
}
function openNewsNotifPanel(){
  try {
  const items = NEWS_NOTIFS.length
    ? NEWS_NOTIFS.map(n=>`<div class="card" style="margin:8px 0;padding:10px;cursor:pointer" data-news-notif="${escA(n.id)}" data-news-article="${escA(n.articleId||'')}">
        <div style="font-weight:700">${esc(n.title||'')}${n.read?'':' <span class="badge">NEW</span>'}</div>
        <div class="small">${esc(n.body||'')}</div>
        <div class="tiny muted">${esc(n.createdAt||'')}</div>
      </div>`).join('')
    : '<p class="small muted">No notifications.</p>';
  openModal(`<button class="x" data-close>✕</button>
    <h3>🔔 News notifications</h3>
    <div class="card" style="margin:8px 0;padding:10px">
      <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
        <b>Notifications</b>
        <span class="small muted" id="push-status">${pushStatusText()}</span>
      </div>
      ${(typeof window.adminApi?.isEnabled === 'function' && window.adminApi.isEnabled()) || String(window.apiSync?.user?.()?.id||'').toUpperCase()==='AVIV' || String(window.apiSync?.user?.()?.username||'').toUpperCase()==='AVIV' ? (notificationPermission()==='default'?'<button class="btn sm primary" data-act="enable-push" style="margin-top:8px">Enable notifications</button>':'') : ''}
      ${notificationPermission()==='denied' && ((typeof window.adminApi?.isEnabled === 'function' && window.adminApi.isEnabled()) || String(window.apiSync?.user?.()?.id||'').toUpperCase()==='AVIV' || String(window.apiSync?.user?.()?.username||'').toUpperCase()==='AVIV') ?'<p class="tiny muted" style="margin-top:6px">To re-enable: browser settings → Site settings → Notifications → Allow for lamdaa.org.</p>':''}
      ${iosNeedsHomeScreen()?'<p class="tiny muted" style="margin-top:6px">On iPhone: tap Share → Add to Home Screen, then open the installed app and enable notifications.</p>':''}
      <div class="tiny muted" style="margin-top:8px">Build: ${APP_BUILD} · SW: ${APP_SW}</div>
      <button class="btn sm ghost" data-act="update-app" style="margin-top:6px">Update app</button>
    </div>
    <div style="max-height:60vh;overflow:auto">${items}</div>
    <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
      <button class="btn sm primary" data-go="#/news">Open news feed</button>
      <button class="btn sm ghost" data-act="news-interests">News options</button>
      <button class="btn sm ghost" data-close>Close</button>
    </div>`);
  setTimeout(()=>{
    document.querySelectorAll('[data-news-notif]').forEach(el=>{
      el.addEventListener('click', async ()=>{
        const id=el.getAttribute('data-news-notif');
        try{ await window.apiSync.newsNotifRead(id); }catch(e){}
        closeModal();
        go('#/news');
        refreshNewsNotifications();
      });
    });
  },0);
  } catch(e) {
    try { openModal(`<button class="x" data-close>✕</button><h3>🔔 News notifications</h3><p class="small muted">Could not load panel.</p><div class="tiny muted" style="margin-top:8px">Build: ${APP_BUILD} · SW: ${APP_SW}</div><button class="btn sm ghost" data-act="update-app" style="margin-top:6px">Update app</button>`); } catch(_){}
  }
}
function personalizedCoursePendingHTML(){
  const isSpanish=CURRENT_UI_LANGUAGE==='es';
  const isHebrew=CURRENT_UI_LANGUAGE==='he';
  const learningLanguage=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const languageLabel=isSpanish
    ?({English:'inglés',French:'francés',Spanish:'español',Russian:'ruso',Hebrew:'hebreo','Palestinian Arabic':'árabe palestino'}[learningLanguage]||learningLanguage)
    :isHebrew
      ?({English:'אנגלית',French:'צרפתית',Spanish:'ספרדית',Russian:'רוסית',Hebrew:'עברית','Palestinian Arabic':'ערבית מדוברת'}[learningLanguage]||learningLanguage)
      :learningLanguage;
  const level=CURRENT_LEARNER_PROFILE.level||'A2';
  const target=CURRENT_LEARNER_PROFILE.targetLevel;
  const levelText=target&&target!==level?`${level} → ${target}`:level;
  const title=isSpanish
    ?`Tu curso personalizado de ${languageLabel} aún no está listo`
    :isHebrew
      ?`הקורס האישי שלך ב${languageLabel} עדיין לא מוכן`
      :`Your personalized ${learningLanguage} course is not ready yet`;
  const profile=isSpanish
    ?`Tu perfil está configurado para aprender ${languageLabel} en el nivel ${levelText}, con instrucciones en español.`
    :isHebrew
      ?`הפרופיל שלך מוגדר ללימוד ${languageLabel} ברמה ${levelText}, עם הסברים בעברית.`
      :`Your profile is set up to learn ${learningLanguage} at level ${levelText}, with instructions in English.`;
  const next=isSpanish
    ?'Pide al profesor que genere tu curso desde el panel docente. Después, vuelve a entrar para empezar.'
    :isHebrew
      ?'אפשר לבקש מהמורה ליצור את הקורס בלוח המורה. לאחר מכן, יש להתחבר מחדש כדי להתחיל.'
      :'Ask your teacher to generate your course in the teacher dashboard. Then sign in again to get started.';
  const saved=isSpanish
    ?'Tu progreso se guardará por separado en tu cuenta cuando empieces a estudiar.'
    :isHebrew
      ?'ההתקדמות שלך תישמר בחשבון שלך כשתתחיל ללמוד.'
      :'Your progress will be saved to your account as soon as you start learning.';
  const direction=isHebrew?'rtl':'ltr';
  return `<section class="page" lang="${CURRENT_UI_LANGUAGE}" dir="${direction}">
    <div class="card center" role="status" aria-live="polite">
      <div style="font-size:2.4rem" aria-hidden="true">📚</div>
      <h1 class="page-title" style="margin:8px 0 12px">${esc(title)}</h1>
      <p class="small">${esc(profile)}</p>
      <p class="small muted" style="margin-top:8px">${esc(next)}</p>
      <div class="divider"></div>
      <p class="tiny muted">${esc(saved)}</p>
    </div>
  </section>`;
}
/* ================= Hadar exam prep module ================= */
function isHadarStudent(){
  try{
    return S.name==='הדר' || (CURRENT_LEARNER_PROFILE && CURRENT_LEARNER_PROFILE.id==='HADAR') || (window.apiSync && window.apiSync.user && (String(window.apiSync.user().username||'').toUpperCase()==='HADAR' || String(window.apiSync.user().id||'').toUpperCase()==='HADAR'));
  }catch(e){ return false; }
}
function renderHadarExamHomeCard(){
  const st = (window.HADAR_EXAM_PREP_STATE = window.HADAR_EXAM_PREP_STATE || {sectionId:null,idx:0,correct:0,total:0,mock:false,finished:false});
  return `<div class="card flat" style="margin:14px 0;border-color:rgba(6,182,212,.5);background:linear-gradient(135deg,rgba(6,182,212,.12),rgba(16,185,129,.08))">
    <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:200px">
        <b class="small">📝 הכנה למבחן באנגלית — 28.12.2026</b>
        <div class="tiny muted" style="margin-top:3px">הכנה ממוקדת: דרגות השוואה + 20 מילים. ${HADAR_PREP_TOTAL()} תרגילים + מבחן דמה.</div>
      </div>
      <button type="button" class="btn primary" data-go="#/hadar-exam">▶ התחל הכנה</button>
    </div>
  </div>`;
}
function HADAR_PREP_TOTAL(){ try{ return (window.HADAR_EXAM_PREP && window.HADAR_EXAM_PREP.totalExercises) || 0; }catch(e){return 0;} }
let HADAR_PREP = { sectionId:null, idx:0, correct:0, total:0, mock:false, finished:false };
function hadarPrepReset(){ HADAR_PREP = { sectionId:null, idx:0, correct:0, total:0, mock:false, finished:false }; }
function pageHadarExamPrep(){
  if(!isHadarStudent()){
    return `<div class="page"><div class="card"><h3>המודול הזה זמין רק להדר</h3><p class="small muted">This page is for Hadar only.</p><button class="btn ghost" data-go="#/home">לבית</button></div></div>`;
  }
  const data = window.HADAR_EXAM_PREP;
  if(!data){ return `<div class="page"><div class="card"><h3>המודול לא נטען</h3><p class="small muted">רענן את הדף.</p><button class="btn ghost" data-go="#/home">לבית</button></div></div>`; }
  const st = HADAR_PREP;
  // section list view
  if(!st.sectionId){
    const secs = data.sections.map(s=>`
      <div class="card" style="margin:8px 0;padding:12px">
        <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div style="flex:1;min-width:180px">
            <b>${s.titleHe}</b>
            <div class="tiny muted">${s.descHe} · ${s.exercises.length} תרגילים</div>
          </div>
          <button class="btn xs primary" data-act="hadar-section" data-sec="${s.id}">▶ התחל</button>
        </div>
      </div>`).join('');
    const vocabTable = data.words.map(w=>`<tr><td dir="ltr" style="font-weight:700">${w.en}</td><td>${w.he}</td><td>${w.posHe}</td><td dir="ltr" class="tiny">${w.ex}</td></tr>`).join('');
    const summary = (data.studySummary.points||[]).map(p=>`<li>${p}</li>`).join('');
    return `<div class="page">
      <div class="page-head"><button class="back" data-go="#/home">→</button><div><h1 class="page-title">📝 הכנה למבחן באנגלית — 28.12</h1><div class="tiny muted">הדר · כיתה ז׳ · ${data.totalExercises} תרגילים + ${data.mockCount} שאלות מבחן דמה</div></div></div>
      <div class="card flat" style="margin-bottom:12px">
        <b>סיכום: ${data.studySummary.titleHe}</b>
        <ul style="margin:6px 0 0 0;padding-inline-start:20px;line-height:1.7">${summary}</ul>
      </div>
      <div class="card" style="margin-bottom:12px">
        <b>20 מילים (רשימת חובה)</b>
        <div style="overflow:auto;margin-top:8px">
          <table style="width:100%;border-collapse:collapse;font-size:.9rem">
            <thead><tr><th style="text-align:left;padding:4px">English</th><th style="text-align:right;padding:4px">עברית</th><th style="text-align:right;padding:4px">חלק דיבר</th><th style="text-align:left;padding:4px">Example</th></tr></thead>
            <tbody>${vocabTable}</tbody>
          </table>
        </div>
        <p class="tiny muted" style="margin-top:8px">הערה: מבית הספר גם הוזכר כל אוצר המילים של פרק 1 (עמודים 32-33). אין לנו את הספר, לכן המודול בנוי רק על 20 המילים שצוינו.</p>
      </div>
      <h3 style="margin:12px 0 6px">בחר נושא לתרגול</h3>
      ${secs}
    </div>`;
  }
  // runner view
  const sec = data.sections.find(s=>s.id===st.sectionId);
  if(!sec){ hadarPrepReset(); return pageHadarExamPrep(); }
  const ex = sec.exercises[st.idx];
  const isMock = !!sec.isMock;
  if(st.finished){
    const score = st.total? Math.round((st.correct/st.total)*100) : 0;
    return `<div class="page">
      <div class="page-head"><button class="back" data-go="#/hadar-exam" data-act="hadar-back">→</button><div><h1 class="page-title">${sec.titleHe}</h1></div></div>
      <div class="card result-hero" style="text-align:center">
        <div style="font-size:2.4rem">${score>=80?'🏆':score>=60?'🎯':'🌱'}</div>
        <div class="result-score">${score}</div>
        <h2>${score>=80?'מצוין!':score>=60?'עבודה טובה':'בסיס טוב – ממשיכים'}</h2>
        <p class="muted small">${st.correct} מתוך ${st.total} נכונות.</p>
        <div class="row" style="justify-content:center;margin-top:14px;gap:8px">
          <button class="btn primary" data-act="hadar-retry">🔁 נסה שוב</button>
          <button class="btn ghost" data-go="#/hadar-exam" data-act="hadar-back">📋 חזרה לרשימה</button>
        </div>
      </div>
    </div>`;
  }
  const progress = `${st.idx+1} מתוך ${sec.exercises.length}`;
  return `<div class="page">
    <div class="page-head"><button class="back" data-go="#/hadar-exam" data-act="hadar-back">→</button><div><h1 class="page-title" style="font-size:1.1rem">${sec.titleHe}</h1><div class="tiny muted">${progress}${isMock?' · מבחן דמה':''}</div></div>
      ${isMock?`<span class="tag lime" style="margin-inline-start:auto">${st.correct} נכונות</span>`:''}</div>
    <div id="hadar-ex-host"></div>
    <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
      <button class="btn sm ghost" data-act="hadar-prev" ${st.idx===0?'disabled':''}>← הקודם</button>
      <button class="btn sm primary" data-act="hadar-next">הבא →</button>
      ${isMock?'':`<button class="btn sm ghost" data-act="hadar-back">סיום</button>`}
    </div>
  </div>`;
}
function mountHadarExamPrep(){
  const st = HADAR_PREP;
  const data = window.HADAR_EXAM_PREP;
  if(!data || st.sectionId===null || st.finished) return;
  const sec = data.sections.find(s=>s.id===st.sectionId);
  if(!sec) return;
  const host = document.getElementById('hadar-ex-host');
  if(!host) return;
  const ex = sec.exercises[st.idx];
  if(!ex) return;
  const isMock = !!sec.isMock;
  const ctx = { scope: isMock?'exam':'unit', index: st.idx, total: sec.exercises.length };
  // wrap mountExercise to track score
  const origFinalize = window.__hadarOrigFinalize;
  mountExercise(host, ex, ctx);
  // monkey: track answer correctness by overriding finalize? Instead, poll QS.answered
  if(!window.__hadarTrackTimer){
    window.__hadarTrackTimer = setInterval(()=>{
      try{
        if(window.QS && window.QS.answered && !window.QS._hadarCounted){
          window.QS._hadarCounted = true;
          const ok = window.QS.choiceCorrect || (window.QS.lastResult===true);
          // We'll instead check via a stored flag set in checkTyped? fallback: count on next
        }
      }catch(e){}
    }, 200);
  }
}
/* event delegation for hadar prep */
document.addEventListener('click', function(e){
  const t = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
  if(!t) return;
  const act = t.getAttribute('data-act');
  if(act==='hadar-section'){
    const sec = t.getAttribute('data-sec');
    HADAR_PREP.sectionId = sec;
    HADAR_PREP.idx = 0;
    HADAR_PREP.correct = 0;
    HADAR_PREP.total = 0;
    HADAR_PREP.finished = false;
    const d = window.HADAR_EXAM_PREP;
    const s = d.sections.find(x=>x.id===sec);
    HADAR_PREP.total = s ? s.exercises.length : 0;
    HADAR_PREP.mock = !!(s && s.isMock);
    render();
  }
  if(act==='hadar-back'){
    hadarPrepReset();
    render();
  }
  if(act==='hadar-retry'){
    const sid = HADAR_PREP.sectionId;
    HADAR_PREP.idx = 0;
    HADAR_PREP.correct = 0;
    HADAR_PREP.finished = false;
    render();
  }
  if(act==='hadar-prev'){
    if(HADAR_PREP.idx>0){ HADAR_PREP.idx--; render(); }
  }
  if(act==='hadar-next'){
    const d = window.HADAR_EXAM_PREP;
    const sec = d.sections.find(s=>s.id===HADAR_PREP.sectionId);
    if(!sec) return;
    // count correctness: check QS
    try{
      if(window.QS && window.QS.answered){
        if(window.QS.correct === true) HADAR_PREP.correct++;
      }
    }catch(e){}
    if(HADAR_PREP.idx < sec.exercises.length-1){
      HADAR_PREP.idx++;
      render();
    } else {
      HADAR_PREP.finished = true;
      render();
    }
  }
}, true);
function render(){
  clearInterval(examTimer);
  cleanupCardsTimers();
  stopUnitReadAloud();
  const p=parts(), root=p[0]||'home';
  const main=$('#main'); if(!main) return;
  const personalizedCoursePending=false;
  const guestLanding=root==='home' && !window.apiSync?.user?.() && !window.adminApi?.isEnabled();
  let html='';
  try{
    if(personalizedCoursePending) html=personalizedCoursePendingHTML();
    else
    if(root==='home') html=guestLanding?landingPage():pageHome();
    else if(root==='accessibility') html=pageAccessibility();
    else if(root==='learn') html=pageLearn();
    else if(root==='reading') html=pageReading(p[1]||'');
    else if(root==='alefbet') html=window.renderAlefBetPage?window.renderAlefBetPage(p[1]||''):'';
    else if(root==='unit') html=pageUnit(p[1],p[2]||'explain');
    else if(root==='cards') html=pageMemoryCards(p[1]);
    else if(root==='review') html=p[1]==='session'?pageReviewSession():reviewOverviewHTML();
    else if(root==='drill') html=pageDrill(p[1]||'sprint');
    else if(root==='speak') html=pageSpeak();
    else if(root==='chat') html=pageChat(p[1]||'');
    else if(root==='stats') html=pageStats();
    else if(root==='news') html=pageNews();
    else if(root==='hadar-exam') html=pageHadarExamPrep();
    else if(root==='admin') html=pageAdmin();
    else if(root==='exam') html=pageExam();
    else if(root==='import'){ handleImportRoute(p.slice(1).join('/')); return; }
    else html=pageHome();
  }catch(e){
    console.error(e);
    html=`<div class="page"><div class="card"><h3>משהו נתקע 🙂</h3><p class="small muted">נסה לרענן. השגיאה לא מוחקת את ההתקדמות.</p><button class="btn primary" data-go="#/home">לבית</button></div></div>`;
  }
  const impersonated=window.adminApi?.impersonatingStudent?.();
  const impMale=impersonated?.gender==='male';
  const banner=impersonated?`<div class="admin-impersonation-banner" role="status">
    <span>⚠️ אדמין במצב ${impMale?'תלמיד':'תלמידה'}: <b>${esc(impersonated.username||(impMale?'תלמיד':'תלמידה'))}</b>. ${impersonated.activated?`הפעולות נשמרות בחשבון ${impMale?'שלו':'שלה'}.`:`חשבון ${impMale?'התלמיד':'התלמידה'} עדיין לא הופעל; בדיקות יישמרו כהתקדמות ${impMale?'שלו':'שלה'}.`}</span>
    <button class="btn sm" data-act="admin-impersonation-exit">חזרה ללוח האדמין</button>
  </div>`:'';
  document.body.classList.toggle('landing-mode',guestLanding);
  main.innerHTML=banner+html;
  personalizeVisibleText(main);
  updateHeader(); updateNav();
  if(!personalizedCoursePending){
    if(root==='unit' && p[2]==='practice'){ const u=UNITS.find(x=>x.id===p[1]); if(u) mountUnitPractice(u); }
    if(root==='unit' && p[2]==='reading'){ const u=UNITS.find(x=>x.id===p[1]); if(u) mountReadingPractice(`unit-${u.id}`); }
    if(root==='reading' && p[1]){ mountReadingPractice(p[1]); }
    if(root==='alefbet' && typeof window.mountAlefBet==='function'){ window.mountAlefBet(p[1]||''); }
    if(root==='cards') mountCards();
    if(root==='review' && p[1]==='session' && !S.review.finished) mountReview();
    if(root==='drill') mountDrill();
    if(root==='speak') {} // rendered directly
    if(root==='exam') mountExam();
    if(root==='hadar-exam') mountHadarExamPrep();
    if(root==='chat' && typeof mountChat==='function') mountChat();
    if(root==='admin'&&window.adminApi?.isEnabled()&&!ADMIN_STUDENTS) loadAdminDashboard();
    if(root==='admin'&&!window.adminApi?.isEnabled()){ setTimeout(()=>$('#admin-username')?.focus(),0); }
  }
  arEnhanceTranslit(main);
  if(root!=='admin'){ S.last.route=location.hash||'#/home'; save(); }
  window.scrollTo({top:0,behavior:'instant'});
  setTimeout(maybeTriggerDiagnostic, 300);
}
function handleImportRoute(data){
  try{
    const json=base64UrlToUtf8(data);
    const obj=JSON.parse(json);
    PENDING_IMPORT=obj;
    openModal(`<button class="x" data-close>✕</button><h3>📥 ייבאי התקדמות?</h3>
      <p class="small muted">מצאתי בקישור התקדמות של Lamdaa. לייבא אותה למכשיר הזה? הנתונים הנוכחיים יוחלפו (מפתח ה-API נשמר).</p>
      <div class="row" style="margin-top:12px"><button class="btn ghost" data-close>ביטול</button><button class="btn primary" data-act="confirm-import">ייבאי עכשיו</button></div>`);
    history.replaceState(null,'','#/home');
    render();
  }catch(e){ toast('הקישור לא תקין'); go('#/home'); }
}
let PENDING_IMPORT=null;

let VOCAB_TOOLTIP_TIMER=null;
const VOCAB_TRANSLATION_CACHE=new Map();
function closeVocabTooltip(){
  clearTimeout(VOCAB_TOOLTIP_TIMER);
  VOCAB_TOOLTIP_TIMER=null;
  $('#vocab-tooltip')?.remove();
}
function showVocabTooltip(anchor,word,translation='טוען תרגום…'){
  closeVocabTooltip();
  const tooltip=document.createElement('div');
  tooltip.id='vocab-tooltip';
  tooltip.className='vocab-tooltip';
  tooltip.setAttribute('role','status');
  tooltip.setAttribute('aria-live','polite');
  tooltip.style.direction=CURRENT_UI_LANGUAGE==='he'?'rtl':'ltr';
  const arTranslitRaw=(isArabicCourse()&&AR_LETTER_TEST.test(String(word||'')))?arabicTranslitFor(word):'';
  const arTranslitLine=(arTranslitRaw && !String(translation).includes(arTranslitRaw))?arTranslitRaw:'';
  tooltip.innerHTML=`<div class="vocab-tooltip-text"><span class="vocab-tooltip-word" dir="rtl">${esc(word)}</span><span class="vocab-tooltip-translation">${esc(translation)}</span>${arTranslitLine?`<span class="vocab-tooltip-translit" dir="rtl">🔤 ${esc(arTranslitLine)}</span>`:''}</div><button class="iconbtn" data-vocab-say="${escA(word)}" aria-label="${escA(localizedText('השמעה'))}" title="${escA(localizedText('השמעה'))}">🔊</button>`;
  document.body.appendChild(tooltip);
  const rect=anchor.getBoundingClientRect();
  const above=rect.top>90;
  tooltip.style.left=`${Math.max(8,Math.min(rect.left,window.innerWidth-tooltip.offsetWidth-8))}px`;
  tooltip.style.top=`${Math.max(8,above?rect.top-8:rect.bottom+8)}px`;
  if(above) tooltip.style.transform='translateY(-100%)';
  VOCAB_TOOLTIP_TIMER=setTimeout(closeVocabTooltip,4000);
  return tooltip;
}
function knownWordTranslation(word){
  const cleanWord = String(word || '').trim();
  if (!cleanWord) return '';
  if (isFrenchLearning()) {
    const fr = frenchGloss(cleanWord);
    if (fr) return fr;
  }
  if (window.GEFEN_DICTIONARY) {
    const dictTrans = window.GEFEN_DICTIONARY.get(cleanWord, CURRENT_UI_LANGUAGE);
    if (dictTrans) return dictTrans;
  }
  if (CURRENT_UI_LANGUAGE !== 'es') {
    const gloss = localGloss(cleanWord);
    if (gloss) return gloss;
  }
  const key = cleanWord.toLowerCase();
  const found = wordByKey(key);
  if (found && (found.he || found.es) && (CURRENT_UI_LANGUAGE === 'he' || ACTIVE_CURRICULUM)) {
    return CURRENT_UI_LANGUAGE === 'es' ? (found.es || found.he) : found.he;
  }
  const learned = (S.chat && S.chat.learned) || {};
  const learnedKey = Object.keys(learned).find((k) => k.toLowerCase() === key);
  if (learnedKey && learned[learnedKey]) return learned[learnedKey];
  for (const message of (S.chat && S.chat.messages) || []) {
    const match = (message.words || []).find((w) => w.en && w.en.toLowerCase() === key && (w.he || w.es));
    if (match) return CURRENT_UI_LANGUAGE === 'es' ? (match.es || match.he) : match.he;
  }
  return '';
}
async function translateVocabWord(word){
  const cleanWord = String(word || '').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
  if (!cleanWord) return '';
  const known = knownWordTranslation(cleanWord) || wordTranslation(cleanWord);
  if (known) return known;

  const sourceLang = CURRENT_LEARNER_PROFILE.learningLanguage || S.activeLanguage || 'English';
  const translationLanguage = CURRENT_UI_LANGUAGE === 'he' ? 'Hebrew' : CURRENT_UI_LANGUAGE === 'es' ? 'Spanish' : 'English';
  const cacheKey = `${sourceLang}:${translationLanguage}:${cleanWord.toLowerCase()}`;
  if (VOCAB_TRANSLATION_CACHE.has(cacheKey)) return VOCAB_TRANSLATION_CACHE.get(cacheKey);

  const request = (async () => {
    // 1. Try public translate-word endpoint (AI + Google Translate resilient fallback)
    try {
      const res = await fetch('/api/ai/translate-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: cleanWord, targetLang: CURRENT_UI_LANGUAGE, sourceLang }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.result?.translation) {
          const trans = String(data.result.translation).trim().replace(/^["'“”]+|["'“”]+$/g, '').slice(0, 120);
          if (trans) return trans;
        }
      }
    } catch {}

    // 2. Fallback to student aiChat if authenticated
    if (canUseAI() && window.apiSync?.aiChat) {
      try {
        const data = await window.apiSync.aiChat([
          { role: 'system', content: `Translate the supplied ${sourceLang} word or short phrase into natural ${translationLanguage}. Reply with only the translation; if it has several common meanings, give up to two concise meanings.` },
          { role: 'user', content: cleanWord },
        ], { temperature: 0, max_tokens: 60 });
        const trans = String(data.choices?.[0]?.message?.content || data.choices?.[0]?.message?.reasoning || '').trim().replace(/^["'“”]+|["'“”]+$/g, '').slice(0, 120);
        if (trans) return trans;
      } catch {}
    }

    throw new Error('Translation not found');
  })().then((translation) => {
    VOCAB_TRANSLATION_CACHE.set(cacheKey, translation);
    return translation;
  }).catch((error) => {
    VOCAB_TRANSLATION_CACHE.delete(cacheKey);
    throw error;
  });

  VOCAB_TRANSLATION_CACHE.set(cacheKey, request);
  return request;
}
async function showWordTranslation(anchor,word){
  const cleanWord = String(word || '').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
  const localHit = wordTranslation(cleanWord || word);
  const info = window.GEFEN_DICTIONARY?.getInfo(cleanWord);
  const initialTrans = localHit || (info ? (info[CURRENT_UI_LANGUAGE === 'es' ? 'es' : 'he'] || info.he) : localizedText('טוען תרגום…'));
  const tooltip = showVocabTooltip(anchor, cleanWord || word, initialTrans);
  if (localHit || info) return;

  try {
    const translation = await translateVocabWord(cleanWord || word);
    if (tooltip.isConnected) {
      tooltip.querySelector('.vocab-tooltip-translation').textContent =
        translation || localizedText('המילה לא נמצאה במילון המקומי');
    }
  } catch (error) {
    if (tooltip.isConnected) {
      tooltip.querySelector('.vocab-tooltip-translation').textContent = localizedText('התרגום לא זמין כרגע. נסי שוב.');
    }
  }
}

/* ================= global events ================= */
let AVATAR_MODAL_OPEN=false;
function openAvatarDesigner(){
  AVATAR_MODAL_OPEN=true;
  const name=(S.name && S.name!=='תלמיד/ה')?S.name:'';
  openModal(LamdaAvatar.designerHTML(S.avatar,name));
}
async function handleGlobalClick(e){
  const topbarBar=$('#topbar');
  if(topbarBar?.classList.contains('more-open') && !e.target.closest('#topbar-account-btn')){
    if(e.target.closest('#topbar .topbar-nav') || !e.target.closest('#topbar')) setTopbarMore(false);
  }
  const resetLink=e.target.closest('[data-whatsapp-reset][aria-disabled="true"]');
  if(resetLink){ e.preventDefault(); toast('קישור הוואטסאפ עדיין לא הוגדר. פני למורה ישירות.'); return; }
  const readingWord=e.target.closest('[data-word-audio]');
  if(readingWord){
    e.preventDefault();
    e.stopPropagation();
    readingWord.classList.add('speaking');
    setTimeout(()=>{ if(readingWord.isConnected) readingWord.classList.remove('speaking'); },650);
    if(readingWord.dataset.audioOnly==='1'){
      const w=String(readingWord.dataset.wordAudio||'');
      if(window.__SPEAKING_TEXT===w && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
      else { speak(w); }
      return;
    }
    document.querySelectorAll('.word-translation-bubble').forEach(bubble=>bubble.remove());
    clearTimeout(wordBubbleTimer);
    const bubble=document.createElement('span');
    bubble.className='word-translation-bubble';
    bubble.setAttribute('role','status');
    const spoken=readingWord.dataset.wordAudio||'';
    const meaning=readingWord.dataset.wordTranslation||'';
    const translit=(isArabicCourse()&&AR_LETTER_TEST.test(spoken))?arabicTranslitFor(spoken):'';
    const bubbleText=value=>{
      if(!value) return translit;
      if(translit && value.includes(translit)) return value;
      return [translit,value].filter(Boolean).join(' · ');
    };
    bubble.textContent=bubbleText(meaning)||localizedText('טוען תרגום…');
    readingWord.appendChild(bubble);
    if(!meaning) translateVocabWord(spoken).then(result=>{
      if(bubble.isConnected) bubble.textContent=bubbleText(result)||localizedText('תרגום לא זמין');
    }).catch(()=>{ if(bubble.isConnected) bubble.textContent=bubbleText('')||localizedText('התרגום לא זמין כרגע. נסי שוב.'); });
    wordBubbleTimer=setTimeout(()=>bubble.remove(),4000);
    const w=String(readingWord.dataset.wordAudio||'');
    if(window.__SPEAKING_TEXT===w && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
    else { speak(w); }
    return;
  }
  const t=e.target.closest('[data-say]');
  if(t){
    const text=String(t.dataset.say||'');
    if(window.__SPEAKING_TEXT && window.__SPEAKING_TEXT===text && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
    else { speak(text); }
    return;
  }
  const vocabSay=e.target.closest('[data-vocab-say]');
  if(vocabSay){
    const text=String(vocabSay.dataset.vocabSay||'');
    if(window.__SPEAKING_TEXT===text && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
    else { speak(text); }
    return;
  }
  const vocabWord=e.target.closest('[data-vocab-word]');
  if(vocabWord){ showWordTranslation(vocabWord,vocabWord.dataset.vocabWord); return; }
  const nav=e.target.closest('[data-nav]');
  if(nav){ e.preventDefault(); go(nav.getAttribute('href') || '#/'+nav.dataset.nav); 
    // Close sidebar on mobile after navigation
    const sidebar=$('#sidebar'); const overlay=$('#sidebar-overlay');
    if(sidebar && overlay){ sidebar.classList.remove('open'); overlay.classList.remove('show'); }
    return; }
  const g=e.target.closest('[data-go]');
  if(g){
    const href=g.dataset.go||'';
    if(href.startsWith('http')){
      try{
        const u=new URL(href);
        if(u.protocol==='https:') window.location.href=u.href;
      }catch(err){}
    }else go(href);
    const sidebar=$('#sidebar'); const overlay=$('#sidebar-overlay');
    if(sidebar && overlay){ sidebar.classList.remove('open'); overlay.classList.remove('show'); }
    return;
  }
  const cp=e.target.closest('[data-copy]');
  if(cp){ try{ navigator.clipboard.writeText(cp.dataset.copy); toast('📋 הועתק'); }catch(err){} return; }
  const avPick=e.target.closest('[data-av-pick]');
  if(avPick){
    const key=avPick.dataset.avPick, val=avPick.dataset.avVal;
    S.avatar={...(S.avatar||{}),[key]:val};
    saveNow();
    openAvatarDesigner();
    return;
  }
  if(e.target.closest('[data-av-done]')){
    saveNow(); AVATAR_MODAL_OPEN=false; closeModal();
    toast('🎨 האווטאר נשמר');
    if(location.hash.startsWith('#/chat')) render();
    return;
  }
  if(e.target.closest('[data-close]')){
    const wasAvatarModal=AVATAR_MODAL_OPEN;
    AVATAR_MODAL_OPEN=false;
    closeModal();
    if(wasAvatarModal && location.hash.startsWith('#/chat')) render();
    return;
  }
  if(e.target.id==='overlay'){ closeModal(); return; }

  // Sidebar toggle
  if(e.target.id==='menu-toggle' || e.target.closest('#menu-toggle')){
    const sidebar=$('#sidebar'); const overlay=$('#sidebar-overlay'); const btn=$('#menu-toggle');
    if(sidebar && overlay){
      const isOpen=sidebar.classList.toggle('open');
      overlay.classList.toggle('show', isOpen);
      if(btn){ btn.setAttribute('aria-expanded', isOpen); btn.textContent=isOpen?'✕':'☰'; }
    }
    return;
  }
  if(e.target.id==='sidebar-overlay'){
    const sidebar=$('#sidebar'); const overlay=$('#sidebar-overlay'); const btn=$('#menu-toggle');
    if(sidebar && overlay){
      sidebar.classList.remove('open'); overlay.classList.remove('show');
      if(btn){ btn.setAttribute('aria-expanded', 'false'); btn.textContent='☰'; }
    }
    return;
  }

  const opt=e.target.closest('[data-opt]');
  if(opt && QS && !QS.answered){ chooseOption(opt.dataset.opt); return; }
  const gapChip=e.target.closest('[data-gap-chip]');
  if(gapChip && QS && !QS.answered){ pickGapChip(gapChip.dataset.gapChip, gapChip); return; }
  const lpAddPrompt=e.target.closest('[data-lp-add-prompt]');
  if(lpAddPrompt){ window.LAMDA_ADMIN_LESSON_PLAN?.handleQuickPromptChip(lpAddPrompt.dataset.lpAddPrompt); return; }
  const lpAct=e.target.closest('[data-lp-act]');
  if(lpAct && window.LAMDA_ADMIN_LESSON_PLAN?.handleAction(lpAct, ADMIN_STUDENTS||[], adminLessonPlanHelpers())) return;
  const act=e.target.closest('[data-act]');
  if(!act) return;
  const a=act.dataset.act;
  switch(a){
    case 'card-flip': flipCurrentCard(); break;
    case 'card-rate': rateCurrentCard(act.dataset.grade); break;
    case 'card-prev': navigateCard(-1); break;
    case 'card-next': navigateCard(1); break;
    case 'card-star': e.stopPropagation(); toggleCardStar(act.dataset.key); break;
    case 'card-hint': e.stopPropagation(); toggleCardHint(); break;
    case 'card-speak': e.stopPropagation(); {
      const w=act.dataset.word||'';
      if(w && window.__SPEAKING_TEXT===w && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
      else { speak(w); }
      break;
    }
    case 'card-shuffle': initCards(CARDS_STATE.unitFilter, CARDS_STATE.mode); toast('🔀 הכרטיסיות עורבבו'); renderCardsPage(); break;
    case 'card-timer-cycle': cycleCardTimer(); break;
    case 'card-autoplay-toggle': toggleAutoPlay(); break;
    case 'card-autospeak-toggle': toggleAutoSpeak(); break;
    case 'card-unit-filter-reset': initCards('all', CARDS_STATE.mode); renderCardsPage(); break;
    case 'card-restart': initCards(CARDS_STATE.unitFilter, CARDS_STATE.mode); renderCardsPage(); break;
    case 'card-mode-switch': CARDS_STATE.mode = act.dataset.mode; initCards(CARDS_STATE.unitFilter, CARDS_STATE.mode); renderCardsPage(); break;
    case 'match-tile-click': handleMatchTileClick(Number(act.dataset.idx)); break;
    case 'match-restart': initMatchGame(CARDS_STATE.unitFilter); updateMatchGridUI(); break;
    case 'toggle-practice-rule': {
      PRACTICE_RULE_OPEN = !PRACTICE_RULE_OPEN;
      const box = $('#practice-rule-box');
      const btn = $('[data-act="toggle-practice-rule"]');
      if(box) box.classList.toggle('hide', !PRACTICE_RULE_OPEN);
      if(btn) btn.textContent = PRACTICE_RULE_OPEN ? '▲ הסתר כלל' : '▼ הצג כלל ועזרה';
      break;
    }
    case 'advance-continuation-module': advanceToContinuationModule(act.dataset.stage?Number(act.dataset.stage):undefined); break;
    case 'avatar-edit': openAvatarDesigner(); break;
    case 'avatar-random':
      S.avatar=LamdaAvatar.randomConfig();
      saveNow();
      openAvatarDesigner();
      break;
    case 'voice-picker': openVoicePickerModal(); break;
         case 'news-notif-open': openNewsNotifPanel(); break;
     case 'enable-push': enablePushNotifications(); break;
     case 'dismiss-push-banner': { localStorage.setItem('pushBannerDismissed','1'); updatePushBanner(); } break;
     case 'update-app': (async()=>{ try{ if('serviceWorker' in navigator){ const regs=await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r=>r.unregister())); } if('caches' in window){ const ks=await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); } }catch(e){} try{ sessionStorage.setItem('updateAppTried','1'); }catch(e){} window.location.replace(window.location.pathname + '?_cb=' + Date.now() + window.location.hash); })(); break;
    case 'voice-set-rate': {
      S.settings.ttsRate=Number(act.dataset.rate)||0.95;
      saveNow();
      openVoicePickerModal();
      break;
    }
    case 'voice-select': {
      S.settings.voiceName=act.dataset.voice||'';
      VOICE=findBestVoice(learningSpeechLocale());
      saveNow();
      toast(S.settings.voiceName?`🎙️ הקול עודכן`:'🎙️ בחירה אוטומטית של הקול הטבעי ביותר');
      openVoicePickerModal();
      break;
    }
    case 'voice-preview': {
      e.stopPropagation();
      const locale=learningSpeechLocale();
      const v=(speechSynthesis.getVoices()||[]).find(item=>item.name===act.dataset.voice);
      const sample=locale.startsWith('fr')
        ?'Bonjour ! Voici ma voix pour notre conversation.'
        :locale.startsWith('ru')
          ?'Привет! Вот мой голос для нашего урока.'
          :locale.startsWith('es')
            ?'¡Hola! Así suena mi voz para nuestra conversación.'
            :locale.startsWith('he')
              ?'שלום! כך נשמע הקול שלי בשיחה שלנו.'
              :'Hi! This is how I sound during our conversation.';
      speak(sample,S.settings.ttsRate,{voice:v||undefined,locale});
      break;
    }
    case 'voice-preview-current': {
      speak(act.dataset.sample||'Hi! Ready to talk?',S.settings.ttsRate);
      break;
    }
    case 'student-login': submitStudentLogin(); break;
    case 'nav-back': goBack(); break;
    case 'student-login-open': openStudentLogin(); break;
    case 'student-signup-open': openStudentSignup(); break;
    case 'onboard-set-lang':
      ONBOARDING_STATE.learningLanguage = act.dataset.lang || 'English';
      ONBOARDING_STATE.answers = {};
      ONBOARDING_STATE.quizIndex = 0;
      renderOnboardingModal();
      break;
    case 'onboard-set-gender':
      ONBOARDING_STATE.gender = act.dataset.gender || 'female';
      renderOnboardingModal();
      break;
    case 'lang-switcher-open':
      openLanguageSwitcherModal();
      break;
    case 'switch-learning-lang':
      closeModal();
      switchLearningLanguage(act.dataset.lang || 'English');
      break;
    case 'a11y-open':
      openAccessibilityModal();
      break;
    case 'a11y-font': {
      const cur=activeA11yPrefs().fontScale;
      const next=act.dataset.reset ? 1 : clamp(Math.round((cur + Number(act.dataset.delta||0))*100)/100, 0.85, 1.4);
      saveA11yPrefs({fontScale:next});
      openAccessibilityModal();
      break;
    }
    case 'a11y-toggle': {
      const k=act.dataset.key;
      const p=activeA11yPrefs();
      if(k==='colorModeLight') saveA11yPrefs({colorMode:p.colorMode==='light'?'dark':'light'});
      else if(k) saveA11yPrefs({[k]:!p[k]});
      openAccessibilityModal();
      break;
    }
    case 'a11y-reset':
      saveA11yPrefs({fontScale:1,colorMode:'dark',highContrast:false,readingSpacing:false,grayscale:false,highlightLinks:false,reduceMotion:false});
      openAccessibilityModal();
      toast('♿ הגדרות הנגישות אופסו');
      break;
    case 'a11y-statement':
      closeModal();
      go('#/accessibility');
      break;
    case 'onboarding-next-details': handleOnboardingNextDetails(); break;
    case 'onboarding-back-to-details':
      ONBOARDING_STATE.step = 1;
      renderOnboardingModal();
      break;
    case 'onboarding-toggle-interest': handleOnboardingToggleInterest(act.dataset.interest); break;
    case 'onboarding-next-interests': handleOnboardingNextInterests(); break;
    case 'onboarding-answer-quiz': handleOnboardingAnswerQuiz(act.dataset.qid, act.dataset.val); break;
    case 'onboarding-prev-quiz': handleOnboardingPrevQuiz(); break;
    case 'onboarding-next-quiz': handleOnboardingNextQuiz(); break;
    case 'onboarding-submit-registration': handleOnboardingSubmitRegistration(); break;
    case 'diagnostic-start-quiz': ONBOARDING_STATE.step=3; ONBOARDING_STATE.quizIndex=0; renderOnboardingModal(); break;
    case 'diagnostic-dismiss': try{ sessionStorage.setItem('placementDismissed','1'); }catch(e){} DIAGNOSTIC_OPEN=false; closeModal(); break;
    case 'password-setup-open': openPasswordSetup('', act.dataset.mode||'create'); break;
    case 'password-mode-switch': openPasswordSetup('', act.dataset.mode||'create'); break;
    case 'student-request-reset': submitForgotPasswordRequest(); break;
    case 'password-setup': submitPasswordSetup(); break;
    case 'student-logout': logoutStudent(); break;
    case 'topbar-more-toggle': setTopbarMore(!$('#topbar')?.classList.contains('more-open')); break;
    case 'pwa-install': pwaInstall(); break;
    case 'pwa-later': pwaLater(); break;
    case 'admin-set-password': openAdminSetPassword(act.dataset.key); break;
    case 'admin-set-password-save': saveAdminSetPassword(act.dataset.key); break;
    case 'admin-login': submitAdminLogin(); break;
    case 'admin-lesson': ADMIN_LESSON_KEY=act.dataset.key||''; ADMIN_LESSON_LEVEL=''; render(); window.scrollTo({top:0,behavior:'smooth'}); break;
    case 'admin-lesson-close': ADMIN_LESSON_KEY=''; ADMIN_LESSON_LEVEL=''; render(); break;
    case 'admin-lesson-level': ADMIN_LESSON_LEVEL=act.dataset.level||''; render(); break;
    case 'admin-lesson-print': window.print(); break;
    case 'toggle-no-audio': {
      S.settings.noAudioMode=!S.settings.noAudioMode;
      saveNow();
      toast(S.settings.noAudioMode?'🔇 מצב טקסט פעיל — בלי שמע והקלטה':'🔊 שמע והקלטה חזרו לפעול');
      try{ if($('#overlay')) closeModal(); }catch(err){}
      render();
      break;
    }
    case 'speak-type-check': speakTypeCheck(); break;
    case 'admin-tab': ADMIN_LESSON_KEY=''; ADMIN_TAB=act.dataset.tab||'progress'; render(); break;
    case 'admin-filter': ADMIN_FILTER=act.dataset.filter||'all'; render(); break;
    case 'admin-sort': ADMIN_SORT=act.dataset.sort||'progress'; render(); break;
    case 'admin-scroll-student': {
      const el=document.getElementById('admin-card-'+(act.dataset.key||''));
      if(el){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.add('highlight-flash'); setTimeout(()=>el.classList.remove('highlight-flash'),1200); }
      break;
    }
    case 'admin-advance-module': adminAdvanceStudentModule(act.dataset.key); break;
    case 'admin-advance-adapted': adminAdvanceStudentAdapted(act.dataset.key, act); break;
    case 'admin-advance-progressed-all': advanceAllProgressedStudents(act); break;
    case 'admin-refresh': ADMIN_STUDENTS=null; ADMIN_AI_MODELS=null; ADMIN_AI_ERROR=''; ADMIN_WA_DATA=null; ADMIN_WA_ERROR=''; render(); loadAdminDashboard(); break;
    case 'open-parent-phones-modal': openParentPhonesModal(); break;
    case 'save-parent-phones-modal': saveStudentParentPhonesFrom('modal-parent', true); break;
    case 'save-student-parent-phones': saveStudentParentPhonesFrom('set-parent', false); break;
    case 'retake-diagnostic': { closeModal(); const __lang=CURRENT_LEARNER_PROFILE?.learningLanguage||'English'; DIAGNOSTIC_OPEN=true; openDiagnosticPlacement(__lang); break; }
    case 'diagnostic-finish': { await handleDiagnosticSubmit(); break; }
    case 'news-search': { NEWS_Q = document.getElementById('news-q')?.value||''; render(); break; }
    case 'news-bookmark': { if(window.apiSync?.newsBookmark) await window.apiSync.newsBookmark(act.dataset.id); render(); break; }
    case 'news-markread': { if(window.apiSync?.newsMarkRead) await window.apiSync.newsMarkRead(act.dataset.id); render(); break; }
    case 'news-interests': { openNewsInterests(); break; }
    case 'news-open': { try{ const r=await window.apiSync.newsFeed({}); const a=(r.articles||[]).find(x=>x.id===act.dataset.id); if(a){ openNewsReader(a); if(window.apiSync?.newsMarkRead) window.apiSync.newsMarkRead(a.id); } }catch(e){ toast('Cannot open article'); } break; }
    case 'dismiss-parent-prompt':
      try{ sessionStorage.setItem('lamda_parent_prompt_dismissed','1'); }catch{}
      closeModal();
      render();
      break;
    case 'admin-wa-save-global': saveAdminWhatsAppGlobal(); break;
    case 'admin-wa-refresh-qr': refreshAdminWhatsApp(); break;
    case 'admin-wa-pair': pairAdminWhatsAppBot(); break;
    case 'admin-wa-pair-cancel': cancelAdminWhatsAppPair(); break;
    case 'admin-wa-reconnect': reconnectAdminWhatsAppBot(); break;
    case 'admin-wa-test-self': sendAdminWhatsAppTestMostActive(); break;
    case 'admin-wa-save-student': saveAdminWhatsAppStudent(act.dataset.key); break;
    case 'admin-wa-set-all-daily': setAllAdminWhatsAppDaily(); break;
    case 'admin-wa-reset-today': resetAdminWhatsAppStudentToday(act.dataset.key); break;
    case 'admin-wa-toggle-preview': ADMIN_WA_PREVIEW[act.dataset.key]=!ADMIN_WA_PREVIEW[act.dataset.key]; render(); break;
    case 'admin-wa-send': sendAdminWhatsAppReport(act.dataset.key, act.dataset.phone, act.dataset.parentName||''); break;
    case 'admin-wa-copy': copyAdminWhatsAppReport(act.dataset.key); break;
    case 'admin-wa-copy-code':
      navigator.clipboard?.writeText(act.dataset.code||'').then(()=>toast(`קוד האיפוס של ${act.dataset.name||''} הועתק ✓`)).catch(()=>toast('לא הצלחתי להעתיק'));
      break;
    case 'admin-add-ai-model': addAdminAiModel(); break;
    case 'admin-add-free-model': addAdminFreeAiPreset(act.dataset.preset); break;
    case 'admin-copy-worker-code': copyAdminWorkerCode(); break;
    case 'admin-optimize-student': optimizeAdminStudent(act.dataset.key, act); break;
    case 'admin-optimize-all-students': optimizeAllAdminStudents(act); break;
    case 'admin-remove-ai-model': removeAdminAiModel(act.dataset.id); break;
    case 'admin-save-ai-models': saveAdminAiModels(); break;
    case 'admin-test-ai-model': testAdminAiModel(act.dataset.id,act); break;
    case 'admin-impersonate': enterAdminStudent(act.dataset.key); break;
    case 'admin-impersonation-exit': exitAdminStudent(); break;
    case 'admin-reset-code': issueStudentResetCode(act.dataset.key); break;
    case 'admin-edit-curriculum': openCurriculumEditor(act.dataset.key,'',undefined,act.dataset.mode||'replace'); break;
    case 'admin-approve-next-curriculum': approveStudentNextCurriculum(act.dataset.key); break;
    case 'admin-view-reports': showCurriculumReports(act.dataset.key); break;
    case 'admin-generate-curriculum': generateStudentCurriculum(act.dataset.key); break;
    case 'admin-logout':
      window.adminApi.logout(); ADMIN_STUDENTS=null; ADMIN_AI_MODELS=null; ADMIN_WA_DATA=null; ADMIN_RESET_CODES={}; ADMIN_ERROR=''; ADMIN_AI_ERROR=''; ADMIN_WA_ERROR=''; render(); break;
    case 'check': checkCurrent(); break;
    case 'hint': showHint(); break;
    case 'next':
      if(QS.ctx.scope==='review') nextReview();
      else if(QS.ctx.scope==='drill') nextDrill();
      else if(QS.ctx.scope==='exam') nextExam();
      else if(QS.ctx.scope==='reading') nextReadingQuestion();
      else nextInUnit();
      break;
    case 'reading-filter':
      READING_UI.filter=act.dataset.filter||'all';
      render();
      break;
    case 'reading-speak': {
      const entry=allReadingPassages().find(r=>r.id===(act.dataset.readingId||READING_UI.activeId));
      if(entry?.passage){
        const p=entry.passage;
        if(window.__SPEAKING_TEXT===p && (ACTIVE_TTS_AUDIO||SPEAK_CTRL)){ stopSpeaking(); }
        else { speak(p, READING_UI.rate||S.settings.ttsRate||0.95); }
      }
      break;
    }
    case 'reading-stop':
      stopSpeaking();
      break;
    case 'reading-rate': {
      READING_UI.rate=Number(act.dataset.rate)||0.95;
      S.settings.ttsRate=READING_UI.rate;
      save();
      render();
      break;
    }
    case 'reading-toggle-hl':
      READING_UI.highlightVocab=!READING_UI.highlightVocab;
      render();
      break;
    case 'reading-toggle-size':
      READING_UI.largeText=!READING_UI.largeText;
      render();
      break;
    case 'reading-toggle-translit':
      READING_UI.showTranslit=!READING_UI.showTranslit;
      render();
      break;
    case 'reading-jump':
      READING_UI.qIdx=Number(act.dataset.idx)||0;
      mountReadingPractice(READING_UI.activeId);
      $$('.reading-q-pill').forEach((p,i)=>p.classList.toggle('active',i===READING_UI.qIdx));
      requestAnimationFrame(focusExerciseArea);
      break;
    case 'ra-mic':
      startUnitReadAloud(act.dataset.unit||QS?.ctx?.unitId||S.last?.unit);
      break;
    case 'ra-toggle': {
      const u=UNITS.find(x=>x.id===(QS?.ctx?.unitId||S.last?.unit));
      READ_ALOUD_STATE.open=!readAloudOpenFor(u);
      if(u) refreshUnitReadAloudUI(u);
      break;
    }
    case 'toggle-color-mode': {
      const nextMode=(activeA11yPrefs().colorMode==='light')?'dark':'light';
      saveA11yPrefs({colorMode:nextMode});
      saveNow();
      toast(nextMode==='light'?'☀️ מצב בהיר פעיל':'🌙 מצב כהה פעיל');
      break;
    }
    case 'retry': retryQuestion(); break;
    case 'listen': if(QS){ const src=QS.ex.audio||QS.ex.ans[0]; speak(src); } break;
    case 'rule': e.stopPropagation(); openRule(act.dataset.rule); break;
    case 'unit-rules': { const u=UNITS.find(x=>x.id===QS.ctx.unitId); if(u) openUnitRules(u); break; }
    case 'pick': if(QS&&!QS.answered){ QS.zone.push(Number(act.dataset.id)); renderQuestion(); } break;
    case 'unpick': if(QS&&!QS.answered){ QS.zone=QS.zone.filter(x=>x!==Number(act.dataset.id)); renderQuestion(); } break;
    case 'clear': if(QS&&!QS.answered){ QS.zone=[]; renderQuestion(); } break;
    case 'jump': if(QS&&QS.ctx.unitId) jumpExercise(act.dataset.idx); break;
    case 'toggle-map': S.seen.mapOpen=!S.seen.mapOpen; render(); break;
    case 're-practice': S.seen.retryPractice=true; S.unitPos[UNITS.find(x=>x.id===QS?.ctx.unitId)?.id||'u1']=0; render(); break;
    case 'start-review': startReview(); break;
    case 'end-review': S.review.finished=true; S.review.queue=[]; save(); go('#/review'); break;
    case 'start-drill': startDrill(act.dataset.kind); break;
    case 'adaptive-generate-open': generateAdaptiveBooster({openAfter:true}); break;
    case 'adaptive-refresh': generateAdaptiveBooster({silent:false}); break;
    case 'speak-start': startSpeak(); break;
    case 'speak-mic': speakMic(); break;
    case 'speak-next': nextSpeak(); break;
    case 'speak-self': { SPEAK.results.push(80); SPEAK.last={heard:'(אישור עצמי)',score:80}; S.stats.speak++; S.stats.speakScore+=80; addXP(4); nextSpeak(); break; }
    case 'start-exam': startExam(); break;
    case 'abort-exam': if(confirm('לצאת מהמבחן? ההתקדמות במבחן לא תישמר.')){ EXAM=null; S.exam.active=null; save(); EXAM_RESULT=null; go('#/learn'); } break;
    case 'settings': openSettings(); break;
    case 'toggle-sound': S.settings.sound=!S.settings.sound; saveNow(); updateHeader(); toast(S.settings.sound?'🔊 צליל פעיל':'🔇 צליל כבוי'); break;
    case 'save-settings': readSettings(); break;
    case 'export': exportBackup(); break;
    case 'import-file': importFilePicker(); break;
    case 'backup-link': backupLink(); break;
    case 'reset-all': openReset(); break;
    case 'confirm-reset': doReset().catch(err=>toast('איפוס הפרופיל נכשל: '+err.message)); break;
    case 'confirm-import': if(PENDING_IMPORT) applyImport(PENDING_IMPORT); break;
    case 'chat-report': openChatReport(); break;
    case 'toggle-step-info':{
      const st=act.closest('.duo-step');
      const box=st&&st.querySelector('.duo-step-info');
      if(!box) break;
      const willOpen=box.hasAttribute('hidden');
      if(willOpen) box.removeAttribute('hidden'); else box.setAttribute('hidden','');
      st.classList.toggle('open', willOpen);
      st.querySelectorAll('[data-act="toggle-step-info"]').forEach(btn=>btn.setAttribute('aria-expanded', willOpen?'true':'false'));
      break;
    }
    case 'ru-alphabet': openRussianAlphabet(); break;
    case 'ar-translit-toggle':{
      const box=document.getElementById(act.getAttribute('aria-controls')||'');
      if(!box) break;
      const willOpen=box.hasAttribute('hidden');
      if(willOpen) box.removeAttribute('hidden'); else box.setAttribute('hidden','');
      act.setAttribute('aria-expanded', willOpen?'true':'false');
      act.textContent=willOpen?'🙈 הסתר תעתיק':'🔤 תעתיק עברי';
      break;
    }
    case 'step-locked':{
      const need=act.dataset.need;
      const needTitle=act.dataset.needTitle;
      toast(need
        ? `🔒 קודם משלימים את יחידה ${need}${needTitle?` («${needTitle}»)`:''} — ואז השלב הזה נפתח.`
        : 'שלב זה עדיין נעול 🔒 · סיים את היחידה הנוכחית כדי לעבור לשלב הבא.');
      break;
    }
    default: if(typeof handleChatAction==='function') handleChatAction(a,act);
  }
}
function adminLessonPlanHelpers(){
  return {
    render,
    toast,
    openCurriculumEditor,
    onSelectStudent:(k)=>{ if(ADMIN_LESSON_KEY) ADMIN_LESSON_KEY=k||''; ADMIN_LESSON_LEVEL=''; }
  };
}
document.addEventListener('change', e=>{
  if(window.LAMDA_ADMIN_LESSON_PLAN?.handleChange(e.target, ADMIN_STUDENTS||[], adminLessonPlanHelpers())) return;
});
document.addEventListener('input', e=>{
  if(window.LAMDA_ADMIN_LESSON_PLAN?.handleInput(e.target, ADMIN_STUDENTS||[], adminLessonPlanHelpers())) return;
});
document.addEventListener('keydown', e=>{
  if(e.altKey && (e.key==='a'||e.key==='A'||e.key==='ש')){
    e.preventDefault();
    openAccessibilityModal();
    return;
  }
  if(!QS || !$('.ex-card')) return;
  const ov=$('#overlay');
  if(ov && !ov.hidden) return;
  const tag=(e.target&&e.target.tagName)||'';
  const typing=tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||e.target?.isContentEditable;
  if(QS.answered){
    if(e.key==='Enter' && !typing){
      e.preventDefault();
      const nextBtn=$('.ex-card [data-act="next"]');
      if(nextBtn) nextBtn.click();
    }
    return;
  }
  if(typing) return;
  if(isChoiceExercise(QS.ex) && /^[1-4]$/.test(e.key)){
    const idx=Number(e.key)-1;
    const opts=$$('.ex-card [data-opt]:not(:disabled)');
    if(opts[idx]){ e.preventDefault(); chooseOption(opts[idx].dataset.opt); }
  }else if((e.key==='h'||e.key==='H') && QS.ctx.scope!=='exam'){
    e.preventDefault(); showHint();
  }else if(e.key==='r'||e.key==='R'){
    const src=QS.ex.audio||(QS.ex.t==='listenmcq'?QS.ex.ans?.[0]:'');
    if(src){ e.preventDefault(); speak(src); }
  }
});
function openUnitRules(u){
  openModal(`<button class="x" data-close>✕</button><h3>📖 כללי ${u.he}</h3>
    <p class="small muted">${isFrenchLearning()?frenchTapHTML(u.lead):u.lead}</p>
    ${u.rules.map((r,i)=>`<details class="rule" style="margin-top:10px" ${i===0?'open':''}><summary><span class="n">${i+1}</span>${r.title}<span class="chev">▾</span></summary><div class="rule-body"><p>${isFrenchLearning()?frenchTapHTML(r.body):r.body}</p><div class="formula">${isFrenchLearning()?frenchTapHTML(r.formula):esc(r.formula)}</div><ul class="ex-list">${r.examples.map(ex=>`<li>${isFrenchLearning()?clickableEnglish(ex.en):`<span class="en">${esc(ex.en)}</span>`} ${speakBtn(ex.en)}<span class="he">${ex.he}</span></li>`).join('')}</ul>${r.mistake?`<div class="mistake"><b>⚠️ שימי לב:</b> ${isFrenchLearning()?frenchTapHTML(r.mistake):r.mistake}</div>`:''}${r.hook?`<div class="hook"><b>💡 טריק לזכור:</b> ${isFrenchLearning()?frenchTapHTML(r.hook):r.hook}</div>`:''}</div></details>`).join('')}
    <button class="btn primary wide" style="margin-top:12px" data-close>חזרה לתרגיל</button>`);
}
function handleGlobalSubmit(e){
  const form=e.target.closest('form[data-submit-act]');
  if(!form) return;
  e.preventDefault();
  const act=form.dataset.submitAct;
  if(act==='student-login') submitStudentLogin();
  else if(act==='password-setup') submitPasswordSetup();
  else if(act==='admin-login') submitAdminLogin();
  else if(act==='save-settings') readSettings();
}
function handleGlobalKeydown(e){
  if(e.defaultPrevented||e.isComposing) return;
  const overlay=$('#overlay');
  const modalOpen=Boolean(overlay && !overlay.hidden);
  const target=e.target;
  const tag=(target?.tagName||'').toUpperCase();
  const isTextarea=tag==='TEXTAREA';
  const isInput=tag==='INPUT';
  const isSelect=tag==='SELECT';
  const isButton=tag==='BUTTON'||tag==='A';

  if(e.key==='Escape'){
    if(modalOpen){ e.preventDefault(); closeModal(); return; }
    if($('#topbar')?.classList.contains('more-open')){ setTopbarMore(false); return; }
    const sidebar=$('#sidebar'), sideOv=$('#sidebar-overlay');
    if(sidebar?.classList.contains('open')){
      sidebar.classList.remove('open');
      sideOv?.classList.remove('show');
      const btn=$('#menu-toggle');
      if(btn){ btn.setAttribute('aria-expanded','false'); btn.textContent='☰'; }
    }
    return;
  }

  // Exercise keyboard shortcuts when not typing inside a form control or modal
  if(!modalOpen && !isInput && !isTextarea && !isSelect && typeof QS!=='undefined' && QS && !QS.answered && $('#fb-slot')){
    if(isChoiceExercise(QS.ex) && /^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey){
      const opts=$$('.opt');
      const chosen=opts[Number(e.key)-1];
      if(chosen && !chosen.disabled){ e.preventDefault(); chooseOption(chosen.dataset.opt); return; }
    }
    if(QS.ex?.t==='scr' && e.key==='Backspace' && Array.isArray(QS.zone) && QS.zone.length>0){
      e.preventDefault();
      QS.zone.pop();
      renderQuestion();
      return;
    }
  }

  if(e.key!=='Enter') return;
  if(e.shiftKey||e.altKey) return;

  // Inside a <textarea>: only Ctrl/Cmd+Enter submits modals/forms (chat-input has its own Enter handler)
  if(isTextarea){
    if((e.ctrlKey||e.metaKey) && modalOpen){
      const primary=$('#overlay .btn.primary:not([disabled])');
      if(primary){ e.preventDefault(); primary.click(); }
    }
    return;
  }

  // Pressing Enter on a <select> or <input> inside any semantic form submits it naturally
  if(isInput||isSelect){
    const form=target.closest('form[data-submit-act]');
    if(form){
      e.preventDefault();
      if(typeof form.requestSubmit==='function') form.requestSubmit();
      else form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
      return;
    }
    // Pressing Enter inside Admin AI Model inputs saves model settings
    if(target.closest('[data-admin-model-provider]')){
      e.preventDefault();
      saveAdminAiModels();
      return;
    }
    // Pressing Enter inside any open modal triggers its primary action button
    if(modalOpen){
      const primary=$('#overlay .btn.primary:not([disabled])');
      if(primary){ e.preventDefault(); primary.click(); }
      return;
    }
    return;
  }

  // When a modal is open and focus is not on a specific button/link, Enter confirms the primary button
  if(modalOpen){
    if(!isButton){
      const primary=$('#overlay .btn.primary:not([disabled])');
      if(primary){ e.preventDefault(); primary.click(); }
    }
    return;
  }

  // Natural Enter during Exercises / Review / Drills / Exam (when not typing in a field or focusing another control)
  if(!isButton && typeof QS!=='undefined' && QS && $('#fb-slot')){
    if(QS.answered){
      const nextBtn=$('[data-act="next"]:not([disabled])');
      if(nextBtn){ e.preventDefault(); nextBtn.click(); }
      return;
    }
    if(QS.ex?.t==='scr' && Array.isArray(QS.zone) && QS.zone.length>0){
      e.preventDefault();
      checkCurrent();
    }
  }
}
function boot(){
  if(window.apiSync?.config){
    window.apiSync.config().then(config=>{
      TEACHER_WHATSAPP=config.teacherWhatsApp||'';
      PUBLIC_AI_STATUS=config.ai||{enabled:false,label:'מאמנת AI'};
      AI_AVAILABLE=PUBLIC_AI_STATUS.enabled!==false;
      refreshWhatsAppLinks();
      if(parts()[0]==='chat') render();
    }).catch(error=>console.warn('[config] could not load public app config:',error.message));
  }
  loadState();
  // Restore the signed-in learner's profile before building the course, so the
  // interface language and the curriculum match the account instead of the
  // Hebrew defaults (a Spanish-interface learner must not open in Hebrew).
  const savedAccount=window.apiSync&&window.apiSync.user?window.apiSync.user():null;
  if(savedAccount) setStudentIdentity(savedAccount);
  refreshStudentRoster();
  Object.keys(S.words).forEach(k=>{ if(S.words[k]) S.words[k].key=k; });
  hydrateExtraWords();
  buildData();
  initVoice();
  applyFontScale();
  if(!location.hash){
    const last=S.last.route&&S.last.route.startsWith('#/')?S.last.route:'#/home';
    history.replaceState(null,'',last);
  }
  document.addEventListener('click',handleGlobalClick);
  document.addEventListener('submit',handleGlobalSubmit);
  document.addEventListener('keydown',handleGlobalKeydown);
  document.addEventListener('change', e => {
    const unitSelect = e.target.closest('#card-unit-select');
    if(unitSelect){
      initCards(unitSelect.value, CARDS_STATE.mode);
      renderCardsPage();
    }
  });
  window.addEventListener('hashchange',handleHashChange);
  window.addEventListener('beforeunload',saveNow);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) saveNow(); else if(cloudReady()) cloudPush(); });
  watchPersonalizedText();
  render();
  initCloudSync();
  updateSyncBadge(cloudReady()?'saved':'off');
  initPwaInstall();
  setTimeout(updateHeader,700);
  // On fresh app open, always show the login screen so the user chooses
  // which account to open (instead of auto-signing into a saved account).
  if(savedAccount) openStudentLogin();
  setInterval(()=>{
    if(S.daily.date!==todayKey()){
      S.daily={date:todayKey(),xp:0,answers:0,reviews:0,chats:0,minutes:0};
      S.review.doneToday=0; S.review.lastDate=todayKey();
      saveNow(); updateHeader();
    }
    if(document.visibilityState==='visible' && window.apiSync?.user?.()){
      S.stats.totalMinutes=(Number(S.stats.totalMinutes)||0)+1;
      S.daily.minutes=(Number(S.daily.minutes)||0)+1;
      saveNow();
    }
  },60000);
  // Periodic background push keeps multi-device state fresh.
  setInterval(()=>{ if(cloudReady()) cloudPush(); }, 60000);
}
/* ============================================================
   BEERI ENGLISH COACH — the conversation coach (TalkPal style)
   Groq connection + fully usable local coach + voice + report
   ============================================================ */
let CHAT_BUSY=false;
let CHAT_INIT=false;
let SCENARIO_MAP={};
function rebuildScenarioMap(){
  SCENARIO_MAP={};
  SCENARIOS.forEach(s=>SCENARIO_MAP[s.id]=s);
}
rebuildScenarioMap();

function getScenario(id){ return SCENARIO_MAP[id]||null; }
/* The backend proxy is always available when the app is served by our server. */
let AI_AVAILABLE = true;
function canUseAI(){
  return AI_AVAILABLE&&PUBLIC_AI_STATUS.enabled&&Boolean(window.apiSync?.isEnabled?.());
}
function aiModeLabel(){
  if(!canUseAI()) return 'מאמנת מקומית';
  return PUBLIC_AI_STATUS.label||'מאמנת AI';
}
function scenarioById(id){ return SCENARIOS.find(s=>s.id===id); }

/* ================= gallery ================= */
function pageChat(scenarioId){
  if(scenarioId){
    const sc=scenarioById(scenarioId);
    if(sc){ ensureChat(sc); return chatScreenHTML(sc); }
  }
  return chatGalleryHTML();
}
function ensureChat(sc){
  if(S.chat.scenario!==sc.id || !S.chat.messages || !S.chat.messages.length){
    S.chat.scenario=sc.id;
    const learnerName=S.name||'the learner';
    const opening=String(sc.opening||'').replace(/\bGefen\b/g,learnerName);
    const openingHe=String(sc.openingHe||'').replace(/גפן/g,learnerName);
    S.chat.messages=[{role:'ai',text:opening,he:openingHe,suggestions:(sc.steps[0]&&sc.steps[0].suggestions)||[],words:sc.startWords||[],ts:Date.now()}];
    S.chat.localTurn=0; S.chat.sessionStart=Date.now(); S.chat.learned={}; S.chat.reported=false;
    (sc.startWords||[]).forEach(w=>{ S.chat.learned[w.en]=w.he; });
    saveNow();
  }
}
function chatGalleryHTML(){
  const saved=S.chat.scenario?scenarioById(S.chat.scenario):null;
  const msgs=S.chat.messages||[];
  const lastAI=[...msgs].reverse().find(m=>m.role==='ai');
  return `<div class="page">
    <div class="page-head"><h1 class="page-title">💬 המאמנת שלך</h1><p class="page-sub">שיחה אמיתית ${learningLangInHe()} – עם תיקון עדין, הצעות תשובה, תרגום והקראה. בחר/י תרחיש, או דבר/י בחופשיות.</p></div>
    <div class="card" style="background:linear-gradient(135deg,rgba(var(--primary-rgb),.09),rgba(61,220,245,.05));border-color:rgba(var(--primary-rgb),.25)">
      <div class="row">
        <span class="chat-teacher-avatar">${LamdaAvatar.teacherHTML(null,{size:48})}</span>
        <div style="flex:1"><b style="font-size:.95rem">${aiModeLabel()}</b><div class="tiny muted">${canUseAI()?`מודל: ${esc(PUBLIC_AI_STATUS.model||PUBLIC_AI_STATUS.label)} · רמה ${S.settings.level}`:PUBLIC_AI_STATUS.enabled?'להתחברות למאמנת המקוונת יש להיכנס לחשבון תלמיד.':'עובד גם בלי אינטרנט – מאמנת מקומית.'}</div></div>
        <button class="btn xs ghost av-edit-inline" data-act="avatar-edit" title="עצב/י את האווטאר שלך">${LamdaAvatar.studentHTML(S.avatar,{size:24})}<span>🎨 האווטאר שלי</span></button>
        <button class="btn xs ghost" data-act="settings">הגדרות</button>
      </div>
      ${canUseAI()?'':`<div class="row" style="margin-top:10px"><span class="tiny muted">${PUBLIC_AI_STATUS.enabled?'אחרי הכניסה, השיחה תשתמש במודל שקבע אביב.':'המאמנת המקומית מלמדת, אבל לא מבינה כל משפט.'}</span></div>`}
      <div class="divider"></div>
      <div class="row">
        <span class="tiny muted">רמת שיחה: <b>${esc(S.settings.level)}</b> · ${esc(learningLanguageLabel(CURRENT_LEARNER_PROFILE.learningLanguage||'English'))}</span>
        <span class="tiny muted" style="margin-inline-start:auto">תיקון:</span>
        ${[['gentle','עדין'],['balanced','מאוזן'],['strict','קפדן']].map(([v,l])=>`<button class="chip ${S.settings.correction===v?'active':''}" data-set-corr="${v}">${l}</button>`).join('')}
      </div>
    </div>
    ${geminiNestedFor({moduleId:'chat-direct-gemini', title:CURRENT_UI_LANGUAGE==='es'?'Charla libre directa con Gemini':'שיחה חופשית ישירה עם ג׳מיני', subtitle:CURRENT_UI_LANGUAGE==='es'?'Conversación abierta e inmediata directamente con Google Gemini':'שיחה פתוחה ומיידית ישירות מול Google Gemini', words:ALL_WORD_LIST.slice(0,8).map(w=>w.en)})}

    ${saved&&msgs.length>1?`<button class="continue section" data-go="#/chat/${saved.id}" style="width:100%">
      <span class="ic">${saved.icon}</span>
      <span style="flex:1"><b>המשיכי שיחה: ${saved.title}</b><span>${esc((lastAI&&lastAI.text||'').slice(0,70))}…</span></span>
      <span class="arr">←</span>
    </button>`:''}

    <div class="section-head" style="margin-top:18px"><h2>🎭 בחרי תרחיש</h2><span class="tiny muted">${SCENARIOS.length} עולמות</span></div>
    <div class="scenario-grid">
      ${SCENARIOS.map(s=>`<button class="scenario" data-go="#/chat/${s.id}">
        <div class="row"><span class="ic">${s.icon}</span><span class="tag" style="margin-inline-start:auto">${s.level}</span></div>
        <b>${s.title}</b><p>${s.desc}</p>
        <div class="meta"><span class="tag">${s.who}</span><span class="tag lime">${s.focus}</span></div>
        <div class="start">▶ פתח שיחה</div>
      </button>`).join('')}
    </div>

    <div class="card section">
      <div class="section-head"><h2>✨ מה יש כאן</h2></div>
      <div class="grid two">
        ${[['🗣️','תיקון בזמן אמת','טעית? המאמנת מראה מה נכון ולמה, בעברית פשוטה.'],
           ['💡','הצעות תשובה','תקועה? קבלי 3 דרכים לומר את מה שרצית – ברמה שלך.'],
           ['🌐','תרגום בלחיצה','לא הבנת? תרגום לעברית מתחת לכל הודעה – רק אם את רוצה.'],
           ['🎤','דיבור והקראה','דברי למיקרופון, והמאמנת מקריאה את התשובות בקול.'],
           ['🧠','מילים לחזרה','מילים חדשות מהשיחה נכנסות למעגל החזרה.'],
           ['📊','דוח סיום','בסוף שיחה: כמה דיברת, מה לתקן ומה הצעד הבא.']].map(([i,t,d])=>`<div class="stat-chip" style="text-align:start"><div style="font-size:1.2rem">${i}</div><b style="font-size:.82rem">${t}</b><div class="tiny muted">${d}</div></div>`).join('')}
      </div>
    </div>
    <div class="card section">
      <div class="section-head"><h2>📜 שיחות אחרונות</h2></div>
      ${(S.chat.history||[]).length?S.chat.history.slice(0,5).map(h=>{const sc=scenarioById(h.scenario);return `<div class="up-row"><span>${sc?sc.icon:'💬'}</span><span>${sc?sc.title:'שיחה'}</span><span class="tiny muted">${new Date(h.date).toLocaleDateString('he-IL')}</span><span class="when">${h.score}% · ${h.corrections} תיקונים</span></div>`}).join(''):'<div class="empty"><span class="big">💬</span> עוד לא הייתה שיחה. בחרי תרחיש למעלה – זה לוקח 30 שניות.</div>'}
    </div>
  </div>`;
}
let LAST_FAILED_CHAT_TEXT='';
function chatScreenHTML(sc){
  const rate=Number(S.settings.ttsRate)||0.95;
  const rateLabel=rate<=0.86?'0.82×':rate>=1.03?'1.08×':'0.95×';
  const curLang=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const langLabel=curLang==='French'?'צרפתית':curLang==='Russian'?'רוסית':curLang==='Spanish'?'ספרדית':curLang==='Hebrew'?'עברית':'אנגלית';
  const chatPlaceholder=isArabicCourse()
    ?'اكتب بالعربية… (Enter للإرسال)'
    :curLang==='French'?'Écris en français… (Enter לשליחה)'
    :curLang==='Russian'?'Пишите по-русски… (Enter לשליחה)'
    :curLang==='Spanish'?'Escribe en español… (Enter לשליחה)'
    :curLang==='Hebrew'?'כתבו בעברית… (Enter לשליחה)'
    :'Write in English… (Enter לשליחה)';
  return `<div class="page">
    <div class="page-head">
      <button class="back" data-go="#/chat" aria-label="כל התרחישים">→</button>
      <div><h1 class="page-title" style="font-size:1.1rem">${sc.icon} ${sc.title}</h1><div class="page-sub" style="margin:0">${sc.who} · ${sc.focus} · ${S.settings.level}</div></div>
      <div class="row" style="margin-inline-start:auto"><button class="btn xs ghost" data-act="chat-report">📊 סיום</button><button class="btn xs ghost" data-act="chat-new">✚ חדש</button></div>
    </div>
    ${canUseAI()?'':`<div class="chat-note">💡 <b>${PUBLIC_AI_STATUS.enabled?'נדרשת כניסה לחשבון':'מצב מקומי'}:</b> ${PUBLIC_AI_STATUS.enabled?'לאחר הכניסה השיחה תשתמש במודל החכם שקבע אביב.':'המאמנת המקומית עוקבת אחרי התרחיש ומתקנת טעויות נפוצות.'}</div>`}
    <div class="chat-shell" id="chat-shell">
      <div class="chat-head">
        <span class="chat-teacher-avatar" data-chat-head-avatar>${LamdaAvatar.teacherHTML(sc,{size:52})}</span>
        <div class="who"><b>${sc.who}</b><span>${sc.role} · ${aiModeLabel()}</span></div>
        <div class="tools">
          <button class="av-edit-btn" data-act="avatar-edit" title="עצב/י את האווטאר שלך" aria-label="עצב את האווטאר שלי">${LamdaAvatar.studentHTML(S.avatar,{size:30})}<span class="av-edit-badge" aria-hidden="true">🎨</span></button>
          <button class="iconbtn ${VOICE_HANDS_FREE?'speaking':''}" data-tool="handsfree" title="שיחה קולית רציפה (מקריא ואז מקשיב)" aria-pressed="${VOICE_HANDS_FREE?'true':'false'}">🎧</button>
          <button class="iconbtn" data-act="voice-picker" title="בחירת קול טבעי">🎙️</button>
          <button class="iconbtn tiny-speed" data-tool="speed" title="מהירות דיבור">${rateLabel}</button>
          <button class="iconbtn ${S.settings.autoSpeak?'speaking':''}" data-tool="autospeak" title="הקראה אוטומטית">🔊</button>
          <button class="iconbtn ${S.settings.showTr?'speaking':''}" data-tool="translate" title="תרגום">🌐</button>
        </div>
      </div>
      ${isArabicCourse()?`<div class="chat-topics" style="display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.06)">
        ${ARABIC_CHAT_TOPICS.map(t=>`<button class="mini-chip" data-chat-topic="${escA(t.prompt)}">${t.label}</button>`).join('')}
      </div>`:''}
      <div class="msgs" id="msgs">${chatMessagesHTML()}</div>
      <div class="composer">
        <div class="composer-tools">
          <button class="mini-chip" data-tool="hint">💡 רמז חכם</button>
          <button class="mini-chip" data-tool="fix">🛠 שפר את המשפט שלי</button>
          <button class="mini-chip" data-tool="question">❓ שאלה מעניינת</button>
          <button class="mini-chip" data-tool="phrases">📖 ביטויים</button>
          <button class="mini-chip" data-tool="translate">🌐 תרגום</button>
        </div>
        <div class="composer-row">
          <button class="mic-btn" id="chat-mic" data-act="chat-mic" title="דברי למיקרופון" aria-label="קלט קולי">🎤</button>
          <textarea id="chat-input" rows="1" placeholder="${escA(chatPlaceholder)}" aria-label="הודעה"></textarea>
          <button class="send-btn" id="chat-send" data-act="chat-send" title="שלחי" aria-label="שלחי">➤</button>
        </div>
      </div>
    </div>
  </div>`;
}
function fmt(t,clickable=false){
  const formatted=esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
  if(!clickable) return formatted;
  const clickableHtml=formatted.split(/(<[^>]+>)/g).map(part=>part.startsWith('<')?part:part.replace(/[A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿ\u0400-\u04FF]+)*/g,word=>
    `<button class="vocab-word" type="button" data-vocab-word="${escA(word)}" aria-label="תרגום למילה ${escA(word)}">${word}</button>`
  )).join('');
  return `<span class="auto-dir" dir="auto">${clickableHtml}</span>`;
}
function chatMessagesHTML(){
  const sc=scenarioById(S.chat.scenario);
  const msgs=S.chat.messages||[];
  let out=msgs.map((m,i)=>{
    if(m.role==='me'){
      return `<div class="msg me has-avatar" data-mi="${i}"><span class="msg-avatar">${LamdaAvatar.studentHTML(S.avatar,{size:30})}</span><div class="bubble">${fmt(m.text,true)}</div></div>`;
    }
    const retryBtn=m.canRetry&&LAST_FAILED_CHAT_TEXT?` <button class="mini-chip" data-act="chat-retry">🔄 נסה שוב עם AI</button>`:'';
    const aiText=heForLearner(m.text);
    const aiSuggestions=(m.suggestions||[]).map(s=>heForLearner(s));
    const corr=(m.error?`<div class="corr" style="border-color:rgba(255,128,128,.35);background:rgba(255,128,128,.07)">⚠️ ${esc(m.error)}${retryBtn}</div>`:'')+((m.corrections&&m.corrections.length)?`<div class="corr"><b>פידבק עדין על המשפט שלך</b>${m.corrections.map(c=>`<div class="fix">${c.wrong?`<s>${fmt(c.wrong,true)}</s> → `:''}<em>${fmt(c.right,true)}</em></div>${c.why?`<div class="tiny muted">${esc(c.why)}</div>`:''}`).join('')}</div>`:'');
    const praise=m.praise?`<div class="chat-praise">✨ ${esc(m.praise)}</div>`:'';
    const words=(m.words&&m.words.length)?`<div class="suggest" style="margin-top:5px">${m.words.slice(0,2).map(w=>`<span class="tag lime">${esc(w.en)} = ${esc(w.he)}</span>`).join('')}</div>`:'';
    const sugg=(aiSuggestions.length && i===msgs.length-1 && !CHAT_BUSY)?`<div class="suggest" aria-label="הצעות לתשובה"><span class="suggest-label">💡 אפשר לענות למשל:</span>${aiSuggestions.slice(0,3).map(s=>`<span class="suggestion-text"><button class="sugg-say" type="button" data-say="${escA(s)}" title="שמע/י הגייה" aria-label="השמעת הצעה">🔊</button>${fmt(s,true)}</span>`).join('')}</div>`:'';
    return `<div class="msg ai has-avatar ${S.settings.showTr?'show-tr':''}" data-mi="${i}">
      <span class="msg-avatar">${LamdaAvatar.teacherHTML(sc,{size:30,speakIndex:i})}</span>
      ${corr}${praise}
      <div class="bubble"><span class="en">${fmt(aiText,true)}</span>${m.he?`<div class="he-tr">${esc(m.he)}</div>`:''}</div>
      <div class="bubble-actions">
        <button class="iconbtn ${SPEAKING_CHAT_INDEX===i?'speaking':''}" data-chat-say="${i}" title="השמעה" aria-label="השמעה" aria-pressed="${SPEAKING_CHAT_INDEX===i?'true':'false'}">🔊</button>
        <button class="iconbtn stop-btn ${SPEAKING_CHAT_INDEX===i?'':'hide'}" data-chat-pause="${i}" title="השהיית השמעה" aria-label="השהיית השמעה" aria-pressed="false">⏸️</button>
        <button class="iconbtn stop-btn ${SPEAKING_CHAT_INDEX===i?'':'hide'}" data-chat-stop="${i}" title="עצירת השמעה" aria-label="עצירת השמעה">⏹️</button>
        <button class="iconbtn" data-chat-tr="${i}" title="תרגום" aria-label="תרגום">🌐</button>
        <button class="iconbtn" data-chat-copy="${i}" title="העתקת טקסט" aria-label="העתקת טקסט">📋</button>
        ${isArabicCourse()?`<button class="iconbtn" data-chat-translit="${i}" title="תעתיק עברי" aria-label="תעתיק עברי">🔤</button>`:''}
      </div>
      ${words}${sugg}
    </div>`;
  }).join('');
  if(CHAT_BUSY) out+=`<div class="msg ai has-avatar"><span class="msg-avatar">${LamdaAvatar.teacherHTML(sc,{size:30})}</span><div class="bubble typing-bubble"><span class="typing"><i></i><i></i><i></i></span><span class="tiny muted" style="margin-inline-start:8px">${esc(sc?.who||'המאמנת')} חושב/ת…</span></div></div>`;
  return out;
}
function mountChat(){
  const inp=$('#chat-input');
  if(inp){
    inp.addEventListener('input',()=>{ inp.style.height='auto'; inp.style.height=Math.min(120,inp.scrollHeight)+'px'; });
    inp.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendChat(); } });
  }
  if(!CHAT_INIT){
    CHAT_INIT=true;
    document.addEventListener('click',chatDelegatedClick);
  }
  updateAvatarSpeaking();
  scrollChat();
}
function scrollChat(){
  const box=$('#msgs'); if(box) box.scrollTop=box.scrollHeight;
}
function renderChatMessages(){
  const box=$('#msgs'); if(!box) return;
  box.innerHTML=chatMessagesHTML();
  personalizeVisibleText(box);
  arEnhanceTranslit(box);
  updateAvatarSpeaking();
  scrollChat();
}

/* ================= sending ================= */
function speakChatReplyIfEnabled(replyText, chatIndex){
  if(!S.settings.autoSpeak && !VOICE_HANDS_FREE) return;
  speak(replyText, undefined, {
    chatIndex,
    onDone: () => {
      if(VOICE_HANDS_FREE && location.hash.startsWith('#/chat/') && !CHAT_BUSY && !RECOGNIZER){
        setTimeout(() => {
          if(VOICE_HANDS_FREE && !CHAT_BUSY && !RECOGNIZER && $('#chat-mic')) chatMic();
        }, 380);
      }
    },
  });
}
function sendChat(){
  const inp=$('#chat-input'); if(!inp) return;
  const text=inp.value.trim(); if(!text) return;
  sendText(text);
  inp.value=''; inp.style.height='auto';
}
function sendText(text, {isRetry=false, hiddenPrompt=''}={}){
  if((!text && !hiddenPrompt) || CHAT_BUSY) return;
  stopSpeaking();
  if(!isRetry && text){
    const wasFirst=!(S.chat.messages||[]).some(m=>m.role==='me');
    S.chat.messages.push({role:'me',text,ts:Date.now()});
    if(wasFirst){ S.stats.chats=(S.stats.chats||0)+1; S.chat.sessions=(S.chat.sessions||0)+1; }
    S.chat.reported=false;
    S.daily.chats=(S.daily.chats||0)+1;
    S.daily.chatXp=S.daily.chatXp||0;
    if(S.daily.chatXp<10){ addXP(2,$('#chat-shell')); S.daily.chatXp+=2; }
    markActive(); saveNow();
  }
  CHAT_BUSY=true;
  renderChatMessages();
  if(canUseAI()){
    aiTurn(text, hiddenPrompt).then(res=>{
      CHAT_BUSY=false;
      LAST_FAILED_CHAT_TEXT='';
      if(text) recordAdaptiveChatTurn(text,res);
      appendAI(res);
      speakChatReplyIfEnabled(res.reply, (S.chat.messages||[]).length-1);
    }).catch(err=>{
      CHAT_BUSY=false;
      LAST_FAILED_CHAT_TEXT=text||'';
      // Never permanently lock out AI on a single transient hiccup; gracefully fall back for this turn only.
      if(err && (err.status===503 || err.status===502 || err.name==='AbortError')){
        const fallbackRes={...localCoachReply(text||'Hello'), error:'הייתה הפרעה רגעית בחיבור ל-AI – עניתי במצב מקומי, ואפשר לנסות שוב.', canRetry:Boolean(text)};
        if(text) recordAdaptiveChatTurn(text,fallbackRes);
        appendAI(fallbackRes);
        return;
      }
      appendAI({reply:'I had a brief connection hiccup. Let\'s keep going — you can retry or send your next thought!',he:'הייתה בעיית חיבור קצרה. אפשר לנסות שוב או להמשיך!',corrections:[],suggestions:[],words:[],error:apiErrorHe(err),canRetry:Boolean(text)});
    });
  }else{
    setTimeout(()=>{
      CHAT_BUSY=false;
      const res=localCoachReply(text||'Hello');
      if(text) recordAdaptiveChatTurn(text,res);
      appendAI(res);
      speakChatReplyIfEnabled(res.reply, (S.chat.messages||[]).length-1);
    },450);
  }
}
function appendAI(res){
  const words=(res.words||[]).slice(0,2);
  words.forEach(w=>{ if(w&&w.en) S.chat.learned[w.en]=w.he||''; });
  S.chat.messages.push({
    role:'ai', text:res.reply||'…', he:res.translation||res.he||'',
    corrections:res.corrections||[], suggestions:res.suggestions||[], words,
    praise:res.praise||'', error:res.error||'', canRetry:Boolean(res.canRetry), ts:Date.now()
  });
  if(S.chat.messages.length>80) S.chat.messages=S.chat.messages.slice(-80);
  saveNow(); renderChatMessages();
}
function apiErrorHe(err){
  const c=err&&err.apiCode;
  if(err&&err.status===401) return 'צריך להתחבר לחשבון תלמיד כדי להשתמש במאמנת המקוונת.';
  if(err&&err.name==='AbortError') return 'הבקשה לקחה יותר מדי זמן. נסי שוב.';
  if(c===401||c===403) return 'המפתח לא תקין או שאין הרשאה. בדקי את המפתח בהגדרות.';
  if(c===429) return 'עומס רגעי בשירות ה-AI. המתיני שתי שניות ונסי שוב.';
  if(c===400) return 'הבקשה לא התקבלה – בדקי את הגדרת המודל.';
  if(c===0) return 'אין חיבור אינטרנט כרגע.';
  if(c===404) return 'כתובת ה-API לא נמצאה.';
  return 'הפרעת חיבור רגעית ('+(err?.status||c||'?')+'). אפשר לנסות שוב.';
}
async function aiTurn(userText, hiddenPrompt=''){
  const sc=scenarioById(S.chat.scenario)||SCENARIOS[SCENARIOS.length-1];
  const sys=buildSystemPrompt(sc);
  const msgs=[{role:'system',content:sys}];
  (S.chat.messages||[]).slice(-16).forEach(m=>{
    if(m.role==='me') msgs.push({role:'user',content:m.text});
    else msgs.push({role:'assistant',content:m.text});
  });
  if(hiddenPrompt) msgs.push({role:'user',content:hiddenPrompt});

  const data=await window.apiSync.aiChat(msgs,{temperature:0.75,max_tokens:950});
  if(!data.choices?.[0]?.message?.content) throw new Error('empty response');
  let res=parseAI(data.choices[0].message.content);
  // Arabic quality validation + retry + deterministic fallback (bubble)
  const isArabicChat = /arab/i.test(CURRENT_LEARNER_PROFILE?.learningLanguage||'');
  if (isArabicChat) {
    const reply = String(res.reply||'').trim();
    if (!isValidArabicReply(reply, userText)) {
      try {
        const retryData = await window.apiSync.aiChat(msgs.concat([{role:'user',content:'رد بالعامية الفلسطينية فقط. جملة أو جملتين. اسأل سؤال بسيط. ممنوع إنجليزي.'}]), {temperature:0.4,max_tokens:80});
        if (retryData?.choices?.[0]?.message?.content) {
          const r2 = parseAI(retryData.choices[0].message.content);
          if (isValidArabicReply(String(r2.reply||'').trim(), userText)) res = r2;
          else res.reply = arabicCoachReply(userText);
        } else {
          res.reply = arabicCoachReply(userText);
        }
      } catch(e){ res.reply = arabicCoachReply(userText); }
    }
    if (!isValidArabicReply(String(res.reply||'').trim(), userText)) res.reply = arabicCoachReply(userText);
  }
  return res;
}
function buildSystemPrompt(sc){
  const level=S.settings.level||'A1';
  const style={gentle:'Only correct 1 clear error that affects meaning; ignore tiny slips. Keep tone extra warm.',balanced:'Correct up to 2 clear grammar or phrasing mistakes concisely, and offer a natural way to say it.',strict:'Correct up to 3 mistakes including word choice, tense, and natural phrasing.'}[S.settings.correction]||'Correct up to 2 clear mistakes concisely.';
  const target=(sc.words||[]).map(w=>w.en).join(', ');
  const learnerName=S.name||'the learner';
  const learningLanguage=CURRENT_LEARNER_PROFILE.learningLanguage||'English';
  const explanationLanguage=CURRENT_LEARNER_PROFILE.uiLanguage==='es'?'Spanish':CURRENT_LEARNER_PROFILE.uiLanguage==='en'?'English':'Hebrew';
  const levelGuidance=level==='A1'||level==='A1+'
    ? `Keep ${learningLanguage} crisp, clear, and accessible (short natural sentences, high-frequency everyday words).`
    : level==='A2'
      ? `Use natural everyday ${learningLanguage} with simple past, future, and light connectors — engaging, never childish.`
      : `Use authentic, intelligent, expressive ${learningLanguage} appropriate for CEFR ${level} with vivid vocabulary and subtle nuance.`;
  const genderGuidance=explanationLanguage==='Hebrew'
    ?(CURRENT_LEARNER_GENDER==='male'?'The learner is male. Always use masculine singular Hebrew in translation, explanations, and praise.':'The learner is female. Always use feminine singular Hebrew in translation, explanations, and praise.')
    :`Use respectful, natural forms of address in ${explanationLanguage}.`;
  const learnerInterests=CURRENT_LEARNER_PROFILE.interests.length
    ? CURRENT_LEARNER_PROFILE.interests.join(', ')
    : 'everyday life, stories, travel, and fun discoveries';
  const levelTarget=CURRENT_LEARNER_PROFILE.targetLevel&&CURRENT_LEARNER_PROFILE.targetLevel!==level
    ? `Stretch gently toward CEFR ${CURRENT_LEARNER_PROFILE.targetLevel}.`
    : '';
  const adaptiveSum=learnerAdaptiveSummary();
  const adaptiveCoachingNotes=[
    adaptiveSum.weakRules.length?`Grammar to model naturally (without lecturing): ${adaptiveSum.weakRules.map(r=>r.title).join(', ')}.`:'',
    adaptiveSum.weakWords.length?`Words to weave in naturally if relevant: ${adaptiveSum.weakWords.slice(0,4).map(w=>w.en).join(', ')}.`:'',
    adaptiveSum.discoveredInterests.length?`Interests mentioned earlier: ${adaptiveSum.discoveredInterests.join(', ')}.`:''
  ].filter(Boolean).join(' ');

  if(learningLanguage==='Palestinian Arabic' && window.LAMDA_LANG_MODULES?.buildPalestinianArabicSystemPrompt){
    return window.LAMDA_LANG_MODULES.buildPalestinianArabicSystemPrompt(sc,{
      level, style, target, learnerName, genderGuidance, learnerInterests
    });
  }

  return `You are ${sc.who}, a ${sc.role}, having a lively, intelligent, genuinely human ${learningLanguage} conversation with ${learnerName}.
${genderGuidance}
Scenario: ${sc.title} — ${sc.desc}. Learner interests: ${learnerInterests}. ${levelTarget} ${adaptiveCoachingNotes}
Target vocabulary to weave in organically when it fits: ${target}.

CONVERSATIONAL INTELLIGENCE & FLOW:
1. Listen closely and react specifically to the substance, humor, or emotion of what ${learnerName} actually said! Never start with generic filler like "Great job!" or "That's interesting!" every turn.
2. Remember details ${learnerName} mentioned earlier in this chat and build continuity like a smart, attentive friend.
3. If ${learnerName} asks YOU a question, answer it thoughtfully and playfully first before asking your follow-up.
4. Use subtle conversational recasting: if they made a small mistake, echo their idea smoothly using the natural phrasing inside your reply, while logging the concrete fix in "corrections".
5. Keep your spoken reply smooth and natural for text-to-speech: 2–3 crisp, conversational sentences ending with ONE genuinely curious, open-ended question that invites a real answer (not just yes/no). Avoid markdown, bullet lists, or emojis inside "reply".
6. CEFR ${level}: ${levelGuidance}
7. Correction style: ${style}
8. If the learner writes in ${CURRENT_LEARNER_PROFILE.nativeLanguage||'Hebrew'}, understand them warmly, reply in ${learningLanguage}, and show how to express that exact thought naturally in "corrections" or "suggestions".
9. Keep everything age-appropriate, truthful (say "I'm not sure" instead of inventing facts), and encouraging.

Return ONLY one valid JSON object (no markdown fences, no text outside JSON):
{"reply":"natural spoken ${learningLanguage} reply, 2-3 sentences, ending with one engaging question","translation":"natural translation of reply into ${explanationLanguage}","corrections":[{"wrong":"learner's exact phrase","right":"natural corrected ${learningLanguage}","why":"clear, friendly 4-12 word tip in ${explanationLanguage}"}],"suggestions":["natural reply 1 in ${learningLanguage}","natural reply 2 in ${learningLanguage}","natural reply 3 in ${learningLanguage}"],"words":[{"en":"1-2 useful words/phrases from your reply","he":"accurate meaning in ${explanationLanguage}"}],"praise":"short, specific encouragement in ${explanationLanguage} (or empty string if none needed)"}

Field rules:
- "corrections": 0 to 2 real improvements from the learner's latest message. Use [] if the sentence is already natural!
- "suggestions": exactly 3 varied, natural replies at CEFR ${level} that directly answer your question (one simple, one expressive, one playful/curious).
- "words": 1 to 2 genuinely useful words/expressions from your reply.
- "reply" and "suggestions" MUST be purely in ${learningLanguage}. "translation", "why", and "praise" MUST be in ${explanationLanguage}.`;
}
function parseAI(raw){
  let t=String(raw).trim().replace(/^```(json)?/i,'').replace(/```$/,'').trim();
  let obj=null;
  const a=t.indexOf('{'), b=t.lastIndexOf('}');
  if(a>=0&&b>a){
    try{ obj=JSON.parse(t.slice(a,b+1)); }catch(e){
      try{ obj=JSON.parse(t.slice(a,b+1).replace(/,\s*}/g,'}').replace(/,\s*]/g,']')); }catch(e2){}
    }
  }
  if(!obj){
    const m=t.match(/"reply"\s*:\s*"((?:\\.|[^"\\])*)"/);
    if(m){
      try{
        const reply=JSON.parse('"'+m[1]+'"');
        const taxi=t.match(/"translation"\s*:\s*"((?:\\.|[^"\\])*)"/);
        const translation=taxi?JSON.parse('"'+taxi[1]+'"'):'';
        return {reply,translation,corrections:[],suggestions:[],words:[],praise:''};
      }catch(e){}
    }
    return {reply:t.replace(/^["']|["']$/g,'').slice(0,1200)||'Tell me more about that — what happened next?',translation:'',corrections:[],suggestions:[],words:[],praise:''};
  }
  const cleanArr=x=>Array.isArray(x)?x.filter(Boolean):[];
  const corrections=cleanArr(obj.corrections).map(c=>{
    if(typeof c==='string') return {wrong:'',right:c,why:''};
    return {wrong:String(c.wrong||c.original||''),right:String(c.right||c.correct||c.corrected||''),why:String(c.why||c.explanation||'')};
  }).filter(c=>c.right).slice(0,3);
  const suggestions=cleanArr(obj.suggestions).map(s=>typeof s==='string'?s:String(s.text||s.reply||'')).filter(Boolean).slice(0,3);
  const words=cleanArr(obj.words).map(w=>typeof w==='string'?{en:w,he:''}:{en:String(w.en||w.word||''),he:String(w.he||w.meaning||'')}).filter(w=>w.en).slice(0,2);
  return {
    reply:String(obj.reply||obj.message||'').trim()||'That sounds really interesting! What do you think about it?',
    translation:String(obj.translation||obj.hebrew||''),
    corrections,suggestions,words,praise:String(obj.praise||'')
  };
}

/* ================= local coach ================= */
function localCorrections(text){
  const found=[]; const seen=new Set();
  for(const rule of LOCAL_FIXES){
    const m=text.match(rule.re);
    if(m){
      const right=rule.fix(m);
      const wrong=m[0];
      if(!right||normEN(right)===normEN(wrong)) continue;
      const k=wrong.toLowerCase();
      if(seen.has(k)) continue;
      seen.add(k);
      found.push({wrong,right,why:rule.why});
      if(found.length>=2) break;
    }
  }
  return found;
}
function localCoachReply(text){
  const sc=scenarioById(S.chat.scenario)||SCENARIOS[SCENARIOS.length-1];
  if(CURRENT_LEARNER_PROFILE.learningLanguage==='Palestinian Arabic' && window.LAMDA_LANG_MODULES?.localPalestinianArabicReply){
    const res=window.LAMDA_LANG_MODULES.localPalestinianArabicReply(text, sc, S.chat.localTurn||0);
    S.chat.localTurn=(S.chat.localTurn||0)+1;
    return res;
  }
  const lower=String(text||'').toLowerCase().trim();
  const hebrew=/[\u0590-\u05FF]/.test(text);
  const words=text.trim().split(/\s+/).filter(Boolean);
  let corrections=hebrew?[]:localCorrections(text);
  let step=sc.steps[Math.min(S.chat.localTurn,sc.steps.length-1)]||{bot:'Tell me more about that!',he:'ספרי לי עוד על זה!',suggestions:[]};
  let reply, he, suggestions;
  if(S.chat.localTurn<sc.steps.length){
    reply=step.bot; he=step.he; suggestions=(step.suggestions||[]).slice();
  }else{
    const moreList=sc.more&&sc.more.length?sc.more:['Tell me more about why you think that!'];
    const more=moreList[S.chat.localTurn%moreList.length];
    reply=more; he='ספרי לי עוד על זה – מה דעתך?'; suggestions=['I think it is really interesting because it feels new.','I tried something like that recently!','What do you think about it?'];
  }
  S.chat.localTurn++;

  if(hebrew){
    const example=suggestions[0]||'I want to share my idea in English.';
    reply=`I understood what you mean! In English you can try: "${example}". ${reply}`;
    he=`הבנתי לגמרי! באנגלית אפשר לומר למשל: "${example}". ${he}`;
    corrections=[];
  }else if(/\?$/.test(lower)){
    reply=`Good question! I love when you ask back. Honestly, I think it depends on the day — ${reply}`;
    he=`שאלה מעולה! אני אוהבת שאת שואלת חזרה. ${he}`;
  }else if(/^(hi|hello|hey|bonjour|salut)\b/.test(lower) && words.length<=3){
    reply=`Hey ${S.name||''}! Great to chat with you. ${reply}`;
    he=`היי ${S.name||''}! כיף לדבר איתך. ${he}`;
  }else if(words.length<3){
    const example=suggestions[0]||'I really like it because it is fun.';
    reply=`Nice start! Try stretching it into a full sentence, like "${example}". ${reply}`;
    he=`התחלה טובה! נסי להרחיב למשפט שלם, למשל: "${example}". ${he}`;
  }
  const scWords=(sc.words||[]).filter(w=>!S.chat.learned[w.en]).slice(0,1);
  const praise=corrections.length?'כל הכבוד על הניסיון – שווה להציץ בתיקון העדין למעלה.':`יפה מאוד, ${S.name||'תלמידה'}! זרימה טבעית וברורה.`;
  return {reply,translation:he,corrections,suggestions,words:scWords,praise};
}
function askCorrection(){
  const msgs=S.chat.messages||[];
  const last=[...msgs].reverse().find(m=>m.role==='me');
  if(!last){ toast('עוד לא כתבת הודעה'); return; }
  if(canUseAI()){
    sendText('', {
      isRetry: true,
      hiddenPrompt: `The learner clicked "Improve my sentence". Review their last message ("${last.text}") warmly: show a more natural/fluent way to phrase it in "corrections" with a short explanation, compliment what worked well in "praise", and gently continue the conversation with one short question.`,
    });
    return;
  }
  const fixes=localCorrections(last.text);
  appendAI({
    reply:'Here is my feedback on your last message. Keep going — you are building real fluency!',
    translation:'הנה הפידבק שלי על ההודעה האחרונה שלך. המשיכי כך – השטף שלך משתפר!',
    corrections:fixes.length?fixes:[{wrong:'',right:last.text,why:'לא מצאתי טעות ברורה – המשפט תקין. כל הכבוד!'}],
    suggestions:[],words:[],praise:fixes.length?'':'משפט מדויק!'
  });
}

/* ================= report ================= */
function showChatReport(){
  const sc=scenarioById(S.chat.scenario);
  const msgs=S.chat.messages||[];
  const turns=msgs.filter(m=>m.role==='me').length;
  const corrections=msgs.reduce((a,m)=>a+((m.corrections&&m.corrections.length)||0),0);
  const learned=Object.entries(S.chat.learned||{});
  const score=clamp(55+turns*5-Math.min(25,corrections*2),25,100);
  if(!S.chat.reported && turns>0){
    addXP(turns>=3?20:10,$('#chat-shell'));
    S.chat.reported=true;
    S.chat.history=S.chat.history||[];
    S.chat.history.unshift({scenario:sc?sc.id:'free',date:Date.now(),turns,corrections,score,words:learned.length});
    S.chat.history=S.chat.history.slice(0,8);
    checkBadges();
  }
  saveNow();
  openModal(`<button class="x" data-close>✕</button>
    <div class="center"><span class="tag lime">דוח שיחה</span></div>
    <h3 style="text-align:center;margin-top:8px">${sc?sc.icon+' '+sc.title:'שיחה'}</h3>
    <div class="result-hero" style="padding:10px 0 4px"><div class="result-score" style="font-size:3rem">${score}</div><div class="tiny muted">ציון שיחה</div></div>
    <div class="grid three" style="text-align:center">
      <div class="stat-chip"><b>${turns}</b><br><span class="tiny">תשובות שלך</span></div>
      <div class="stat-chip"><b>${corrections}</b><br><span class="tiny">תיקונים שקיבלת</span></div>
      <div class="stat-chip"><b>${learned.length}</b><br><span class="tiny">מילים חדשות</span></div>
    </div>
    <div class="fact" style="margin-top:12px">${turns===0?'עוד לא כתבת הודעה. גם משפט קצר הוא התחלה!':score>=80?'שיחה חזקה! את משתמשת בשפה בביטחון.':'כל שיחה כזו משפרת את הזרימה. שימי לב לתיקונים – הם הזהב שלך.'}</div>
    ${learned.length?`<div class="section-head" style="margin-top:14px"><h2>📚 מילים מהשיחה</h2></div><div class="row">${learned.slice(0,8).map(([en,he])=>`<span class="tag">${esc(en)}${he?' = '+esc(he):''}</span>`).join('')}</div>`:''}
    ${corrections?`<div class="small muted" style="margin-top:10px">התיקונים מופיעים מתחת להודעות המאמנת בשיחה – אפשר לחזור אליהם בכל רגע.</div>`:''}
    <div class="row" style="margin-top:16px">
      ${learned.length?`<button class="btn primary" data-chat-learn style="flex:1">➕ הוסיפי ${learned.length} מילים לחזרה</button>`:''}
    </div>
    <div class="row" style="margin-top:8px">
      <button class="btn ghost" data-go="#/review">🔁 לחזרה</button>
      <button class="btn ghost" data-act="chat-new">✚ שיחה חדשה</button>
      <button class="btn ghost" data-close>סגור</button>
    </div>`);
}
function addChatWordsToReview(){
  const learned=S.chat.learned||{};
  let added=0;
  Object.entries(learned).forEach(([en,he])=>{
    const key=String(en).toLowerCase();
    if(!he) return;
    if(!ALL_WORDS[key]){
      const w={en,he,ex:'From your conversation: '+en+'.',exHe:'מהשיחה שלך.',pron:''};
      ALL_WORDS[key]=w; ALL_WORD_LIST.push(w);
    }
    if(!S.words[key]){
      S.words[key]={box:0,due:Date.now()+DAY,seen:1,correct:0,wrong:0,last:Date.now(),key,en,he};
      added++;
    }
    if(!S.words[key].en) S.words[key].en=en;
    if(!S.words[key].he) S.words[key].he=he;
    if(!S.words[key].key) S.words[key].key=key;
  });
  saveNow(); toast(added?`➕ ${added} מילים נכנסו למעגל החזרה`:'המילים כבר במעגל');
  closeModal();
}

/* ================= chat events ================= */
function chatDelegatedClick(e){
  const stop=e.target.closest('[data-chat-stop]');
  if(stop){ stopSpeaking(); e.stopPropagation(); return; }
  const pause=e.target.closest('[data-chat-pause]');
  if(pause){ toggleSpeakPause(); e.stopPropagation(); return; }
  const say=e.target.closest('[data-chat-say]');
  if(say){
    const i=+say.dataset.chatSay;
    if(SPEAKING_CHAT_INDEX===i && (window.speechSynthesis?.speaking || ACTIVE_TTS_AUDIO || SPEAK_CTRL)){
      stopSpeaking();
    }else{
      const m=S.chat.messages[i];
      if(m) speak(m.text,undefined,{chatIndex:i});
    }
    e.stopPropagation();
    return;
  }
  const tr=e.target.closest('[data-chat-tr]');
  if(tr){ const i=+tr.dataset.chatTr; const el=document.querySelector('.msg[data-mi="'+i+'"]'); if(el) el.classList.toggle('show-tr'); e.stopPropagation(); return; }
  const cp=e.target.closest('[data-chat-copy]');
  if(cp){ const i=+cp.dataset.chatCopy; const m=S.chat.messages[i]; if(m){ const txt=String(m.text||''); if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(()=>toast('📋 הועתק')).catch(()=>toast('ההעתקה נכשלה')); } else { toast('ההעתקה לא נתמכת'); } } e.stopPropagation(); return; }
  const tl=e.target.closest('[data-chat-translit]');
  if(tl){ const i=+tl.dataset.chatTranslit; const m=S.chat.messages[i]; if(m){ const t=arabicTranslitFor(m.text||''); if(t) toast('🔤 '+t); } e.stopPropagation(); return; }
  const corr=e.target.closest('[data-set-corr]');
  if(corr){ S.settings.correction=corr.dataset.setCorr; saveNow(); render(); return; }
  const tool=e.target.closest('[data-tool]');
  if(tool){ chatTool(tool.dataset.tool); return; }
  const topic=e.target.closest('[data-chat-topic]');
  if(topic){ const p=topic.dataset.chatTopic; if(p && !CHAT_BUSY){ sendText(p); } e.stopPropagation(); return; }
  if(e.target.closest('[data-chat-learn]')){ addChatWordsToReview(); return; }
}
function chatTool(tool){
  if(tool==='translate'){
    S.settings.showTr=!S.settings.showTr; saveNow();
    document.querySelectorAll('.msg.ai').forEach(m=>m.classList.toggle('show-tr',S.settings.showTr));
    $('[data-tool="translate"]')?.classList.toggle('speaking',S.settings.showTr);
    toast(S.settings.showTr?'🌐 תרגום מוצג':'תרגום מוסתר');
  }else if(tool==='autospeak'){
    S.settings.autoSpeak=!S.settings.autoSpeak; saveNow();
    $('[data-tool="autospeak"]')?.classList.toggle('speaking',S.settings.autoSpeak);
    toast(S.settings.autoSpeak?'🔊 המאמנת תקריא תשובות בקול טבעי':'הקראה אוטומטית כבויה');
  }else if(tool==='handsfree'){
    VOICE_HANDS_FREE=!VOICE_HANDS_FREE;
    if(VOICE_HANDS_FREE) S.settings.autoSpeak=true;
    saveNow();
    $('[data-tool="handsfree"]')?.classList.toggle('speaking',VOICE_HANDS_FREE);
    $('[data-tool="autospeak"]')?.classList.toggle('speaking',S.settings.autoSpeak);
    toast(VOICE_HANDS_FREE?'🎧 מצב שיחה קולית רציפה פעיל — המאמנת תקריא ותאזין אוטומטית':'מצב שיחה רציפה כבוי');
  }else if(tool==='speed'){
    const rates=[0.82,0.95,1.08];
    const cur=Number(S.settings.ttsRate)||0.95;
    const nextIdx=(rates.findIndex(r=>Math.abs(r-cur)<0.06)+1)%rates.length;
    S.settings.ttsRate=rates[nextIdx];
    saveNow();
    const btn=$('[data-tool="speed"]');
    if(btn) btn.textContent=`${S.settings.ttsRate}×`;
    toast(`⚡ מהירות דיבור: ${S.settings.ttsRate}×`);
  }else if(tool==='settings'){ openSettings();
  }else if(tool==='hint'){
    if(canUseAI()){
      sendText('', {
        isRetry: true,
        hiddenPrompt: 'The learner asked for a helpful hint to answer your last question. Give a brief encouraging nudge and 3 fresh, clear example replies at their exact CEFR level in "suggestions".',
      });
      return;
    }
    const sc=scenarioById(S.chat.scenario);
    const step=sc&&sc.steps[Math.min(S.chat.localTurn,sc.steps.length-1)];
    const s=step&&step.suggestions&&step.suggestions[0];
    appendAI({reply:s?`Try saying: "${s}"`:'Take your time. Try a short sentence about what you think.',translation:s?'נסי לומר: '+s:'קחי את הזמן. נסי משפט קצר על מה שאת חושבת.',corrections:[],suggestions:step?step.suggestions:[],words:[],praise:''});
  }else if(tool==='fix'){ askCorrection();
  }else if(tool==='question'){
    const sc=scenarioById(S.chat.scenario);
    const interests=CURRENT_LEARNER_PROFILE.interests?.length
      ? CURRENT_LEARNER_PROFILE.interests.join(', ')
      : (sc?.title||'everyday life');
    if(canUseAI()){
      sendText('', {
        isRetry: true,
        hiddenPrompt: `Ask the learner one genuinely intriguing, fun, open-ended question in ${CURRENT_LEARNER_PROFILE.learningLanguage||'English'} related to the current scenario (${sc?.title||'free chat'}) or their interests (${interests}). Keep it at CEFR ${S.settings.level||'A1'}.`,
      });
    }else{
      const q=(sc&&sc.more&&sc.more[Math.floor(Math.random()*sc.more.length)])||'What is something cool you learned or enjoyed recently?';
      appendAI({reply:q,translation:'שאלה מעניינת בשבילך – עני במשפט מלא!',corrections:[],suggestions:[],words:[],praise:''});
      S.chat.localTurn++;
    }
  }else if(tool==='phrases'){
    const phrases=isArabicCourse()?ARABIC_QUICK_PHRASES:QUICK_PHRASES;
    const title=isArabicCourse()?'📖 ביטויים במדוברת פלסטינית עירונית':'📖 ביטויים שיעזרו לך';
    openModal(`<button class="x" data-close>✕</button><h3>${title}</h3><p class="small muted">קראי או האזיני לביטויים. כדי לתרגל, אמרי אותם בעצמך או הקלידי אותם. underneath each Arabic phrase there is a transliteration button.</p>
      <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
        <button class="btn xs ghost" data-act="chat-pause-toggle" title="השהיה / המשך של ההשמעה">⏸️ השהיה / המשך</button>
        <span class="tiny muted" style="align-self:center">הפאוז עובד גם כשאין קול ערבי בדפדפן.</span>
      </div>
      <div class="col" style="margin-top:10px">${phrases.map(q=>`<div class="word" data-no-translit><div class="word-main"><span class="en" style="font-weight:700" dir="auto">${esc(q.en)}</span><span class="word-he">${esc(q.he)}</span></div>${speakBtn(q.en)}${targetTranslitHTML(q.en)}</div>`).join('')}</div>
      <button class="btn primary wide" style="margin-top:10px" data-close>חזרה לשיחה</button>`);
  }
}
function handleChatAction(a,el){
  if(a==='chat-pause-toggle'){ toggleSpeakPause(); if(el) el.textContent=SPEAK_PAUSED?'▶️ המשך':'⏸️ השהיה'; }
  else if(a==='chat-send') sendChat();
  else if(a==='chat-mic') chatMic();
  else if(a==='chat-report') showChatReport();
  else if(a==='chat-retry'){
    if(LAST_FAILED_CHAT_TEXT && !CHAT_BUSY){
      AI_AVAILABLE=true;
      sendText(LAST_FAILED_CHAT_TEXT, {isRetry:true});
    }
  }
  else if(a==='chat-new'){
    if((S.chat.messages||[]).length>2 || confirm('להתחיל שיחה חדשה? השיחה הנוכחית תישאר בהיסטוריה.')){
      stopSpeaking();
      closeModal();
      S.chat.scenario=''; S.chat.messages=[]; S.chat.localTurn=0; S.chat.learned={}; S.chat.reported=false;
      saveNow(); go('#/chat');
    }
  }
}
function chatMic(){
  if(RECOGNIZER){ RECOGNIZER.stop(); RECOGNIZER=null; setChatMicState(false); return; }
  stopSpeaking();
  setChatMicState(true);
  RECOGNIZER=listenOnce(learningSpeechLocale(),alts=>{
    const heard=(alts&&alts[0])||'';
    const inp=$('#chat-input');
    if(inp&&heard){
      inp.value=heard;
      inp.style.height='auto';
      inp.style.height=Math.min(120,inp.scrollHeight)+'px';
      inp.focus();
    }
    if(heard) setTimeout(()=>{ if($('#chat-input')&&$('#chat-input').value.trim()) sendChat(); },320);
  },err=>{
    if(err!=='no-speech'||!VOICE_HANDS_FREE) toast(microphoneErrorText(err));
  },()=>{
    RECOGNIZER=null;
    setChatMicState(false);
  },interim=>{
    const inp=$('#chat-input');
    if(inp&&interim){
      inp.value=interim;
      inp.style.height='auto';
      inp.style.height=Math.min(120,inp.scrollHeight)+'px';
    }
  });
}
boot();


document.addEventListener('click', function(e){
  const b=e.target && e.target.closest && e.target.closest('#global-audio-stop');
  if(b){ e.preventDefault(); stopSpeaking(); }
});
setInterval(updateGlobalAudioStop, 400);
