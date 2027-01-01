/* Lamdaa — Structured Admin Conversational & Grammar Lesson Plan Engine
   Provides per-student structured lesson plans for the teacher/admin dashboard:
   - 12 comprehensive grammar-driven conversational modules (Wh-questions, Times & Days,
     am/is/are, Present/Past/Future conjugations by 1st/2nd/3rd person, Present Progressive,
     Possessives & have/has, Describing Objects/People/Events, Comparatives & Prepositions,
     Modals & Polite Speech, Connectors & Storytelling)
   - 8 everyday thematic conversation packs cross-tagged with grammar skills
   - Automatic per-student prioritization based on CEFR level, weak rules, weak words & interests
   - Teacher controls: covered checklist, notes, 5-question warm-up roller, TTS playback,
     copy/print export, and 1-click handoff to the AI Curriculum Editor. */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'lamdaa_admin_lesson_plans_v1';

  /* ================= 12 GRAMMAR-DRIVEN CONVERSATIONAL MODULES ================= */
  const GRAMMAR_MODULES = [
    {
      id: 'wh-questions',
      icon: '❓',
      title: 'מילות שאלה ושאלות שיחה',
      enTitle: 'Wh-Questions & Yes/No Questions',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['wh', 'question', 'do-does', 'did', 'ask'],
      summary: 'בניית שאלות טבעיות לניהול שיחה דו-כיוונית: Who, What, Where, When, Why, Which, Whose, How (+ How much/many/often/long).',
      formula: 'Wh-word + do / does / did / am / is / are / can + Subject + Verb?\nדוגמה: Where do you live? · Why did she go? · How often does he practice?',
      table: {
        headers: ['מילת שאלה', 'משמעות', 'דוגמה בשיחה', 'תשובה לדוגמה'],
        rows: [
          ['Who', 'מי (אדם)', 'Who is your best friend?', 'My best friend is Noa.'],
          ['What', 'מה / איזה', 'What do you do after school?', 'I play soccer and listen to music.'],
          ['Where', 'איפה / לאן', 'Where does your family travel?', 'We travel to the north.'],
          ['When', 'מתי', 'When does the lesson start?', 'It starts at four o\'clock.'],
          ['Why', 'למה', 'Why do you like this song?', 'Because it is happy and fast.'],
          ['Which', 'איזה (מתוך בחירה)', 'Which season do you prefer?', 'I prefer spring.'],
          ['Whose', 'של מי', 'Whose notebook is on the desk?', 'It is Maya\'s notebook.'],
          ['How / How often / How many', 'איך / כל כמה זמן / כמה', 'How often do you read in English?', 'I read three times a week.']
        ]
      },
      questions: [
        { id: 'wh1', level: 'A1', q: 'What is your favorite thing to do after school?', model: 'My favorite thing to do after school is…', focus: 'What + is', mistake: 'להימנע מ-"What your favorite..." (שוכחים is).' },
        { id: 'wh2', level: 'A1', q: 'Where do you usually do your homework?', model: 'I usually do my homework in my room / at the kitchen table.', focus: 'Where + do you', mistake: 'סדר מילים: Where do you (לא Where you do).' },
        { id: 'wh3', level: 'A1', q: 'Who makes dinner in your house?', model: 'My mom / My dad usually makes dinner.', focus: 'Who כנושא (בלי do)', mistake: 'כש-Who הוא הנושא אין צורך ב-does: Who makes (ולא Who does make).' },
        { id: 'wh4', level: 'A1', q: 'When is your birthday, and how do you like to celebrate it?', model: 'My birthday is in [month] / on [date]. I like to…', focus: 'When + How', mistake: 'in לחודש, on לתאריך מדויק.' },
        { id: 'wh5', level: 'A2', q: 'How often do you meet your friends during the week?', model: 'I meet my friends twice a week / every afternoon.', focus: 'How often + ביטוי תדירות', mistake: 'twice a week (לא two times in week).' },
        { id: 'wh6', level: 'A2', q: 'Which is better for you: studying in the morning or at night? Why?', model: 'Studying in the morning is better for me because…', focus: 'Which + Why + because', mistake: 'תשובה ל-Why פותחת ב-Because.' },
        { id: 'wh7', level: 'A2', q: 'How many languages does someone in your family speak?', model: 'My grandmother speaks three languages: Hebrew, …', focus: 'How many + does + V1', mistake: 'אחרי does הפועל נשאר בצורת הבסיס speak (בלי s).' },
        { id: 'wh8', level: 'A2', q: 'Whose phone / bag / shoes are closest to you right now? Ask me a "Whose" question too!', model: 'That is my mom\'s bag. Whose pen is on your desk?', focus: 'Whose + \'s שיוך', mistake: 'לא לבלבל בין Whose (של מי) ל-Who\'s (מי זה).' },
        { id: 'wh9', level: 'B1+', q: 'What did you ask someone recently when you needed help?', model: 'Yesterday I asked my teacher where / how to…', focus: 'Wh + Past Simple', mistake: 'בשאלה עקיפה הסדר רגיל: I asked where the room was.' },
        { id: 'wh10', level: 'B1+', q: 'How long does it take you to get ready in the morning?', model: 'It takes me about twenty minutes to get ready.', focus: 'How long does it take', mistake: 'It takes me (לא It take to me).' },
        { id: 'wh11', level: 'B1+', q: 'If you could interview any famous person, what three questions would you ask them?', model: 'First, I would ask why they chose… Second, how did they…', focus: 'יצירת שאלות עצמאיות', mistake: 'התלמיד/ה מתרגלים לשאול בעצמם ולא רק לענות!' }
      ],
      topics: [
        { title: '🎙️ תפקיד הפוך: התלמיד/ה מראיינים את המורה', prompt: 'התלמיד/ה שואלים 5 שאלות עם 5 מילות שאלה שונות (Who, Where, When, Why, How often) כדי לגלות דברים חדשים על המורה.' },
        { title: '🕵️ משחק הבלש (10 שאלות)', prompt: 'המורה חושב על חפץ, בעל חיים או דמות; התלמיד/ה שואלים רק שאלות Yes/No ו-Wh (Is it…? Does it…? Where can you find it?).' },
        { title: '✈️ תכנון טיול מפתיע', prompt: 'שאלות תכנון הדדיות: Where are we going? When do we leave? What should we pack? How much does it cost?' }
      ],
      probes: ['Can you ask ME a question about that?', 'Why do you think so?', 'How did that happen?', 'Who was with you?']
    },
    {
      id: 'times-days-dates',
      icon: '🕒',
      title: 'זמנים, שעות, ימים, תאריכים ומספרים',
      enTitle: 'Times, Days, Dates, Numbers & Schedules',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['core-time-days-numbers', 'time', 'days', 'numbers', 'prepositions-time', 'schedule'],
      summary: 'שליטה בתיאור אירועים בשעות ובימים מדויקים: at לשעה, on ליום ותאריך, in לחודש/עונה/חלק יום, אמירת שעות (half past / quarter to) ומספרים מדויקים.',
      formula: 'AT + שעה מדויקת (at 7:30, at noon, at night)\nON + יום / תאריך (on Monday, on Friday evening, on May 12th)\nIN + חודש / שנה / עונה / חלק יום (in July, in 2026, in the morning)',
      table: {
        headers: ['מילת יחס', 'מתי משתמשים', 'דוגמאות חיוניות', 'תבנית משפט'],
        rows: [
          ['at', 'שעה מדויקת / לילה / צהריים', 'at 8:00, at half past four, at quarter to six, at night', 'My dance class starts at four thirty.'],
          ['on', 'ימי השבוע / תאריכים / ימים מיוחדים', 'on Sunday, on Tuesday morning, on my birthday, on June 3rd', 'On Monday and Wednesday, we have English.'],
          ['in', 'חלקי יום / חודשים / עונות / שנים', 'in the morning, in the afternoon, in August, in winter', 'In the summer, we wake up late.'],
          ['מספרים ותדירות', 'גיל, מחיר, כמות, תדירות', 'first/second/third, twenty-five, twice a week, every day', 'It costs thirty-five shekels.']
        ]
      },
      questions: [
        { id: 'td1', level: 'A1', q: 'What time do you wake up on school days, and what time on Saturday?', model: 'On school days I wake up at seven o\'clock, and on Saturday at nine thirty.', focus: 'at + שעה / on + יום', mistake: 'להקפיד על at (ולא in/on) לפני שעה.' },
        { id: 'td2', level: 'A1', q: 'Which day of the week is your favorite, and which day is the busiest?', model: 'Friday is my favorite day because… Tuesday is the busiest because…', focus: 'ימי השבוע (אות גדולה)', mistake: 'ימים וחודשים תמיד באות גדולה (Monday, August).' },
        { id: 'td3', level: 'A1', q: 'What do you usually do on Tuesday afternoon at four o\'clock?', model: 'On Tuesday afternoon at four o\'clock, I go to… / I practice…', focus: 'שילוב on + יום + at + שעה', mistake: 'לא לדלג על on לפני היום.' },
        { id: 'td4', level: 'A1', q: 'How do you say these times in English: 3:15, 5:30, 7:45, 12:00?', model: 'Quarter past three, half past five, quarter to eight, twelve o\'clock / noon.', focus: 'קריאת שעות מדויקת', mistake: 'quarter to eight = 7:45 (רבע לשמונה, לא 8:45!).' },
        { id: 'td5', level: 'A2', q: 'Describe your routine from 7:00 in the morning until 9:00 at night.', model: 'At seven fifteen I eat breakfast. In the afternoon I… At night I…', focus: 'in the morning / at night', mistake: 'at night (ולא in the night).' },
        { id: 'td6', level: 'A2', q: 'What happened on the last holiday or birthday? Say the month and what time the event started.', model: 'In [month], we celebrated… The party started at six thirty on Friday.', focus: 'עבר + חודש + יום + שעה', mistake: 'בלבול בין in לחודש ו-on ליום.' },
        { id: 'td7', level: 'A2', q: 'How many minutes does it take to get to school, and what time does your first lesson begin?', model: 'It takes fifteen minutes. My first lesson begins at eight fifteen.', focus: 'מספרים (15/50, 14/40) + 3rd person', mistake: 'להבדיל בהגייה בין fifteen (15) ל-fifty (50).' },
        { id: 'td8', level: 'A2', q: 'What are you doing on Friday evening and on Sunday morning?', model: 'On Friday evening I am having dinner with my family…', focus: 'on Friday evening', mistake: 'כשמצרפים יום + חלק יום משתמשים ב-on (on Monday morning).' },
        { id: 'td9', level: 'B1+', q: 'Tell me about an important date or event in your life — when was it and why do you remember it?', model: 'It happened on the tenth of July, two years ago, at around five in the afternoon…', focus: 'תאריכים סידוריים (first, second, tenth)', mistake: 'on the tenth of July (סדר תאריך עם the + of).' },
        { id: 'td10', level: 'B1+', q: 'If you had 24 hours with no school or work, plan your ideal day hour by hour.', model: 'At 9:00 AM I would… From 11:00 to 1:00 I would… In the evening…', focus: 'From X to Y + תכנון שעות', mistake: 'from… to… (לא from… until to).' }
      ],
      topics: [
        { title: '📅 בניית מערכת שעות שבועית בעל-פה', prompt: 'עוברים על Sunday–Saturday: התלמיד/ה מספרים על פעילות אחת ושעה מדויקת בכל יום.' },
        { title: '🎟️ הזמנת כרטיסים בטלפון (סימולציה)', prompt: 'המורה הוא קופאי בקולנוע/מוזיאון: בוחרים יום, שעה (quarter past / half past), מספר כרטיסים ומחיר מדויק.' },
        { title: '🎂 לוח השנה של המשפחה', prompt: 'מספרים מתי ימי ההולדת של בני המשפחה (חודש + תאריך + עונה) ואיך חוגגים בכל עונה.' }
      ],
      probes: ['What exact time did it start?', 'Was that on a weekday or on the weekend?', 'How long did it last?', 'Say that number again slowly!']
    },
    {
      id: 'be-am-is-are',
      icon: '🧩',
      title: 'הפועל To Be — am / is / are (והעבר was / were)',
      enTitle: 'Verb To Be: am / is / are (+ was / were)',
      levels: ['A1', 'A2'],
      ruleHints: ['be', 'am-is-are', 'is-are', 'core-connectors-articles', 'was-were'],
      summary: 'הבסיס לכל משפט תיאור באנגלית (שלא קיים בעברית בהווה!): התאמת am / is / are לכל גוף בחיוב, שלילה, שאלה וקיצורים.',
      formula: 'I am (I\'m) · He / She / It is (He\'s) · You / We / They are (They\'re)\nשלילה: am not / isn\'t / aren\'t · שאלה: Am I…? / Is she…? / Are they…?\nעבר: I/He/She/It was · You/We/They were',
      table: {
        headers: ['גוף', 'הווה חיוב', 'הווה שלילה', 'הווה שאלה', 'עבר (Past)'],
        rows: [
          ['I (גוף ראשון יחיד)', 'I am / I\'m', 'I am not / I\'m not', 'Am I…?', 'I was / wasn\'t'],
          ['You (גוף שני)', 'You are / You\'re', 'You aren\'t', 'Are you…?', 'You were / weren\'t'],
          ['He / She / It (גוף שלישי יחיד)', 'He is / She\'s / It\'s', 'isn\'t', 'Is he / she / it…?', 'was / wasn\'t'],
          ['We (גוף ראשון רבים)', 'We are / We\'re', 'We aren\'t', 'Are we…?', 'We were / weren\'t'],
          ['They (גוף שלישי רבים)', 'They are / They\'re', 'They aren\'t', 'Are they…?', 'They were / weren\'t']
        ]
      },
      questions: [
        { id: 'be1', level: 'A1', q: 'How are you feeling today? Are you tired, excited, or relaxed?', model: 'Today I am feeling great! I am a little tired, but I am happy.', focus: 'I am + רגש/תואר', mistake: 'דוברי עברית נוטים לשכוח am/is/are: I happy ❌ → I am happy ✅.' },
        { id: 'be2', level: 'A1', q: 'Tell me about your family: Who is tall? Who is funny? Who is very busy?', model: 'My brother is very funny. My parents are busy during the week.', focus: 'is ליחיד / are לרבים', mistake: 'My parents is ❌ → My parents are ✅.' },
        { id: 'be3', level: 'A1', q: 'What is the weather like today? Is it hot, windy, or cloudy?', model: 'Today it is sunny and warm. It isn\'t cold at all.', focus: 'It is / It isn\'t', mistake: 'חובה It is (ולא Today sunny).' },
        { id: 'be4', level: 'A1', q: 'Look around your room: What is on the table? What are the colors of the walls?', model: 'My laptop is on the table. The walls are white and blue.', focus: 'is לחפץ אחד / are לרבים', mistake: 'The walls is ❌ → The walls are ✅.' },
        { id: 'be5', level: 'A1', q: 'Are your shoes comfortable? Is your school bag heavy today?', model: 'Yes, my shoes are comfortable, and my bag isn\'t heavy today.', focus: 'תשובות קצרות Yes, they are / No, it isn\'t', mistake: 'לא לענות רק Yes it — תמיד Yes, it is / No, it isn\'t.' },
        { id: 'be6', level: 'A2', q: 'Describe your best friend using three positive sentences with "is" and one negative sentence with "isn\'t".', model: 'She is kind, smart, and creative. She isn\'t shy at all!', focus: 'is מול isn\'t', mistake: 'לא לשים is לפני פועל רגיל: She is like ❌ → She likes ✅.' },
        { id: 'be7', level: 'A2', q: 'Where were you yesterday afternoon? Were you at home or somewhere else?', model: 'Yesterday afternoon I was at my friend\'s house. We were in the park.', focus: 'was / were בעבר', mistake: 'We was ❌ → We were ✅.' },
        { id: 'be8', level: 'A2', q: 'How old are the people in your family? (Use: is / are + years old)', model: 'I am twelve years old. My sister is nine, and my parents are…', focus: 'גיל עם am/is/are (ולא have!)', mistake: 'I have 12 years ❌ → I am 12 years old ✅.' },
        { id: 'be9', level: 'A2', q: 'Are you good at sports, music, or drawing? What are you interested in?', model: 'I am good at drawing, and I am interested in animals.', focus: 'be good at / be interested in', mistake: 'I good in ❌ → I am good at ✅.' },
        { id: 'be10', level: 'B1+', q: 'Compare last week and this week: How was last week, and how is this week going so far?', model: 'Last week was stressful because of tests, but this week is much calmer.', focus: 'ניגוד was/were מול is/are', mistake: 'שמירה עקבית על זמן עבר מול הווה.' }
      ],
      topics: [
        { title: '🎭 "מי אני?" — תיאור דמות עם is / isn\'t', prompt: 'התלמיד/ה בוחרים דמות מסרט/ספר/ספורט ונותנים 5 רמזים עם He/She is… ו-He/She isn\'t… עד שהמורה מנחש.' },
        { title: '🏠 סיור חי בחדר (is vs. are)', prompt: 'בוחרים 5 חפצים יחידים (The lamp is…) ו-5 זוגות/רבים (The books are…) ומתארים צבע, גודל ומיקום.' },
        { title: '🌦️ כתב מזג אוויר ותחושות', prompt: 'מדווחים על מזג האוויר היום (is), אתמול (was), ואיך אנשים מרגישים (are / were).' }
      ],
      probes: ['Is it singular (is) or plural (are)?', 'Now say the negative sentence with isn\'t / aren\'t!', 'How do we say that about yesterday (was/were)?']
    },
    {
      id: 'present-simple-persons',
      icon: '🔄',
      title: 'הטיית פעלים בהווה פשוט לפי גופים (I/You/We/They מול He/She/It)',
      enTitle: 'Present Simple — 1st, 2nd & 3rd Person Conjugation',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['ps-s', 'ps-base', 'present-simple', 'do-does', 'verbs'],
      summary: 'שליטה בהבדל בין גוף ראשון/שני/רבים (פועל בסיס + do/don\'t) לבין גוף שלישי יחיד He/She/It (תוספת s/es/ies + does/doesn\'t).',
      formula: 'I / You / We / They + Verb (base) · don\'t + V1 · Do you…?\nHe / She / It + Verb + s / es / ies · doesn\'t + V1 · Does she…?\nיוצאי דופן חשובים: have → has · go → goes · do → does · study → studies',
      table: {
        headers: ['גוף', 'פועל לדוגמה (play / go / have)', 'שלילה', 'שאלה'],
        rows: [
          ['I (ראשון יחיד)', 'I play / I go / I have', 'I don\'t play / don\'t go', 'Do I play?'],
          ['You (שני)', 'You play / You go / You have', 'You don\'t play', 'Do you play?'],
          ['He / She / It (שלישי יחיד ★)', 'He plays / She goes / It has', 'She doesn\'t play (בלי s!)', 'Does he go? (בלי es!)'],
          ['We (ראשון רבים)', 'We play / We go / We have', 'We don\'t have', 'Do we go?'],
          ['They (שלישי רבים)', 'They play / They go / They have', 'They don\'t study', 'Do they study?']
        ]
      },
      questions: [
        { id: 'ps1', level: 'A1', q: 'What do YOU eat for breakfast, and what does your mom or dad eat?', model: 'I eat cereal and fruit, and my mom drinks coffee and eats toast.', focus: 'ניגוד I eat מול She eats', mistake: 'מעבר מ-I ל-She/He ושכחת ה-s.' },
        { id: 'ps2', level: 'A1', q: 'What hobbies do you have? What hobby does your best friend have?', model: 'I have a guitar and I play music. My best friend has a bike and rides it every day.', focus: 'have מול has + הטיית פועל', mistake: 'He have ❌ → He has ✅.' },
        { id: 'ps3', level: 'A1', q: 'Do you watch TV in the evening? What shows does your family watch together?', model: 'I don\'t watch much TV, but my family watches comedies on Friday.', focus: 'watch → watches', mistake: 'סיומת ch/sh/ss/x/o מקבלת -es.' },
        { id: 'ps4', level: 'A1', q: 'What does a teacher / doctor / chef do every day?', model: 'A chef cooks tasty food, checks the menu, and works in a kitchen.', focus: 'גוף שלישי יחיד רצוף', mistake: 'לשמור על -s גם בפועל השני והשלישי במשפט!' },
        { id: 'ps5', level: 'A2', q: 'Tell me two things you love doing and two things you don\'t like doing.', model: 'I love swimming and reading. I don\'t like waking up early or cleaning.', focus: 'I love / I don\'t like + V-ing', mistake: 'I no like ❌ → I don\'t like ✅.' },
        { id: 'ps6', level: 'A2', q: 'What does your brother/sister/friend NOT like to eat or do?', model: 'He doesn\'t like tomatoes, and he doesn\'t play video games.', focus: 'doesn\'t + פועל בסיס (בלי s)', mistake: 'He doesn\'t likes ❌ → He doesn\'t like ✅.' },
        { id: 'ps7', level: 'A2', q: 'How does your friend go to school, and how do you go?', model: 'I walk to school, and my friend goes by bus.', focus: 'go → goes', mistake: 'She go ❌ → She goes ✅.' },
        { id: 'ps8', level: 'A2', q: 'What does your favorite animal eat, where does it live, and how does it move?', model: 'A dolphin lives in the ocean, eats fish, and swims very fast.', focus: 'It + 3 פעלים עם -s', mistake: 'תרגול טבעי של It lives / eats / sleeps.' },
        { id: 'ps9', level: 'B1+', q: 'How does your daily routine change between school days and vacation days?', model: 'During school days I study and follow a schedule, whereas on vacation my family travels…', focus: 'שילוב גופים I / we / it', mistake: 'התאמת פועל כשנושא המשפט ארוך (My whole family travels).' },
        { id: 'ps10', level: 'B1+', q: 'Describe someone you admire: What habits make them successful?', model: 'She practices every morning, never gives up, and helps others.', focus: 'גוף שלישי + מילות תדירות', mistake: 'מיקום never/always לפני הפועל הרגיל.' }
      ],
      topics: [
        { title: '🪞 "אני מול החבר/ה שלי" (משחק זוגות גופים)', prompt: 'על כל משפט שהתלמיד/ה אומרים על עצמם (I play / I don\'t eat), אומרים מיד משפט מקביל על חבר/הורה (She plays / He doesn\'t eat).' },
        { title: '🐾 חידון בעלי חיים (It lives / It eats / It doesn\'t…)', prompt: 'התלמיד/ה מתארים חיה ב-4 משפטי Present Simple בגוף שלישי יחיד והמורה מנחש.' },
        { title: '👩‍🍳 יום בחיי מקצוע מעניין', prompt: 'מתארים סדר יום של שף, טייסת, מאמן כדורגל או וטרינרית (He wakes up… She checks… He talks to…).' }
      ],
      probes: ['Now tell me the same thing about your friend (He/She…)!', 'Remember the -s for he/she/it!', 'How do you make that negative with doesn\'t?']
    },
    {
      id: 'present-progressive',
      icon: '🎬',
      title: 'הווה ממושך מול הווה פשוט (Now vs. Usually)',
      enTitle: 'Present Progressive (am/is/are + V-ing) vs. Present Simple',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['present-progressive', 'present-continuous', 'ing'],
      summary: 'הבחנה חדה בין מה שקורה ממש עכשיו או בתקופה הזו (am/is/are + V-ing) לבין שגרה והרגלים קבועים (Present Simple).',
      formula: 'עכשיו (Now / Right now / Look!): Subject + am / is / are + Verb-ing\nשגרה (Every day / Usually / Always): Subject + Verb (s/es)',
      table: {
        headers: ['גוף', 'חיוב (Now)', 'שלילה', 'שאלה'],
        rows: [
          ['I', 'I am talking / I\'m sitting', 'I\'m not running', 'Am I speaking clearly?'],
          ['You / We / They', 'You are learning / They are playing', 'aren\'t watching', 'Are they working now?'],
          ['He / She / It', 'She is reading / It is raining', 'isn\'t sleeping', 'Is he listening?']
        ]
      },
      questions: [
        { id: 'pp1', level: 'A1', q: 'What are you wearing today, and what are you sitting on right now?', model: 'Today I am wearing a blue t-shirt and jeans. I am sitting on a chair.', focus: 'I am + V-ing', mistake: 'I wearing ❌ → I am wearing ✅ (שוכחים am/is/are).' },
        { id: 'pp2', level: 'A1', q: 'What are the other people in your house doing right now?', model: 'My mom is cooking in the kitchen, and my brother is playing in his room.', focus: 'He/She is + V-ing', mistake: 'My mom cooking ❌ → My mom is cooking ✅.' },
        { id: 'pp3', level: 'A1', q: 'What are we doing right now, and what do we usually do at the start of our lesson?', model: 'Right now we are practicing speaking, and we usually start with warm-up questions.', focus: 'ניגוד Progressive מול Simple', mistake: 'Right now we practice ❌ → Right now we are practicing ✅.' },
        { id: 'pp4', level: 'A2', q: 'Look outside the window (or imagine a busy street): Describe 3 things that are happening.', model: 'A dog is walking with its owner, cars are driving by, and birds are flying.', focus: 'יחיד is / רבים are + V-ing', mistake: 'Cars is driving ❌ → Cars are driving ✅.' },
        { id: 'pp5', level: 'A2', q: 'What book, series, or game are you enjoying these days?', model: 'These days I am reading a great book / playing a new game.', focus: 'פעולה זמנית בתקופה הנוכחית', mistake: 'הווה ממושך מתאים גם ל-"these days / this week".' },
        { id: 'pp6', level: 'A2', q: 'What is something you usually do, that you are NOT doing today?', model: 'I usually walk to school, but today I am staying home / going by car.', focus: 'usually + Simple מול today + Progressive', mistake: 'שילוב but לניגוד בין שגרה להיום.' },
        { id: 'pp7', level: 'B1+', q: 'What new skill are you currently working on improving, and how are you practicing it?', model: 'I am currently working on speaking faster in English, so I am practicing every day.', focus: 'currently + V-ing', mistake: 'פעלי מצב (like, know, want, believe) אינם מקבלים -ing.' },
        { id: 'pp8', level: 'B1+', q: 'Are you planning anything special for this weekend? (Present Continuous for arrangements)', model: 'Yes! On Saturday we are visiting my cousins and having lunch together.', focus: 'הווה ממושך לתוכנית סגורה', mistake: 'We visiting ❌ → We are visiting ✅.' }
      ],
      topics: [
        { title: '🖼️ תיאור סצנה חיה (מצלמה נסתרת)', prompt: 'המורה בוחר מקום (חוף ים, קניון, פארק, כיתה) והתלמיד/ה מתארים 5 פעולות שקורות בו ממש עכשיו.' },
        { title: '⚖️ היום לעומת בדרך כלל (Today vs. Usually)', prompt: 'יוצרים 4 משפטי ניגוד: Usually I… but today I am…' },
        { title: '📞 שיחת טלפון: "מה אתה עושה עכשיו?"', prompt: 'סימולציית טלפון קצרה שבה שואלים מה קורה כרגע, מי נמצא לידך, ומה עושים בהמשך הערב.' }
      ],
      probes: ['Don\'t forget am / is / are before the -ing verb!', 'Is that happening RIGHT NOW or EVERY DAY?']
    },
    {
      id: 'past-simple-persons',
      icon: '⏮️',
      title: 'זמן עבר פשוט — פעלים רגילים ויוצאי דופן (Past Simple)',
      enTitle: 'Past Simple — Regular (-ed), Irregular Verbs & did/didn\'t',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['core-past-tense', 'past', 'past-simple', 'irregular', 'did', 'ed'],
      summary: 'שליטה בסיפור אירועים בעבר בכל הגופים (צורה אחידה לכל הגופים!), פעלים רגילים (-ed), פעלים יוצאי דופן חיוניים, ושימוש נכון ב־did / didn\'t + פועל בסיס.',
      formula: 'חיוב (כל הגופים I/You/He/She/It/We/They): Subject + V2 (walked / went / ate)\nשלילה: Subject + didn\'t + V1 (I didn\'t go — לא didn\'t went!)\nשאלה: Did + Subject + V1? (Did you see? — לא Did you saw!)',
      table: {
        headers: ['גוף / סוג', 'פועל רגיל (play / watch)', 'פועל יוצא דופן (go / eat / see)', 'שלילה / שאלה (V1!)'],
        rows: [
          ['I / You (ראשון ושני)', 'I played / You watched', 'I went / You ate', 'I didn\'t go · Did you eat?'],
          ['He / She / It (שלישי יחיד)', 'She played / He visited', 'She saw / He bought', 'She didn\'t see · Did he buy?'],
          ['We / They (רבים)', 'We walked / They cooked', 'We made / They took', 'We didn\'t make · Did they take?'],
          ['15 יוצאי דופן חובה', 'go→went · see→saw · eat→ate', 'buy→bought · make→made · take→took', 'have→had · come→came · give→gave · say→said · get→got · meet→met · write→wrote · find→found · feel→felt']
        ]
      },
      questions: [
        { id: 'pa1', level: 'A1', q: 'What did you do yesterday after school?', model: 'Yesterday after school I went home, ate lunch, and played with my friend.', focus: 'went / ate / played', mistake: 'להימנע מ-I go yesterday ❌ → I went yesterday ✅.' },
        { id: 'pa2', level: 'A1', q: 'What did you eat for dinner last night? Did you like it?', model: 'Last night I ate pasta and salad. Yes, I really liked it!', focus: 'ate + liked', mistake: 'eat → ate (לא eated!).' },
        { id: 'pa3', level: 'A1', q: 'Did you watch a movie or video this week? What was it about?', model: 'Yes, I watched a funny video about… It was great!', focus: 'watched + was', mistake: 'Yes, I did watched ❌ → Yes, I watched ✅.' },
        { id: 'pa4', level: 'A1', q: 'Who did you talk to yesterday, and what did you talk about?', model: 'I talked to my best friend, and we talked about school and music.', focus: 'talked (רגיל -ed)', mistake: 'לא להוסיף did בחיוב רגיל.' },
        { id: 'pa5', level: 'A2', q: 'Tell me about your last weekend: Where did you go, who did you meet, and what did you do?', model: 'On Saturday we went to the beach, met our cousins, and swam for two hours.', focus: 'רצף פעלי עבר (went, met, swam)', mistake: 'לשמור על זמן עבר לאורך כל הסיפור בלי לקפוץ חזרה להווה.' },
        { id: 'pa6', level: 'A2', q: 'Tell me two things you DID yesterday and two things you DIDN\'T do.', model: 'Yesterday I finished my homework and called grandma. I didn\'t watch TV and I didn\'t go out.', focus: 'V2 בחיוב מול didn\'t + V1 בשלילה', mistake: 'I didn\'t went ❌ → I didn\'t go ✅.' },
        { id: 'pa7', level: 'A2', q: 'What did you buy recently (or what gift did someone give you)?', model: 'Last week I bought new sneakers / My aunt gave me a cool book.', focus: 'buy→bought / give→gave', mistake: 'buyed ❌ → bought ✅; gived ❌ → gave ✅.' },
        { id: 'pa8', level: 'A2', q: 'What did your mom, dad, or sibling do last weekend?', model: 'My dad cooked a big dinner, and my sister went to a birthday party.', focus: 'גוף שלישי בעבר (אין s!)', mistake: 'בעבר אין s ל-he/she: He cooked (ולא He cookeds).' },
        { id: 'pa9', level: 'B1+', q: 'Tell me about the best trip or vacation you ever took. What surprised you?', model: 'Two summers ago we flew to… We saw amazing places and tried local food.', focus: 'סיפור מורחב ב-Past Simple', mistake: 'שימוש נכון ב-ago (two years ago — לא before two years).' },
        { id: 'pa10', level: 'B1+', q: 'Describe a funny mistake or unexpected moment that happened to you.', model: 'One day I forgot my… Suddenly I realized… In the end we laughed about it.', focus: 'forget→forgot + מילות רצף', mistake: 'תיקון עדין של פעלים יוצאי דופן תוך כדי סיפור.' },
        { id: 'pa11', level: 'B1+', q: 'Ask me 3 questions in the Past Simple about my last weekend!', model: 'Where did you go? Did you eat anything special? What time did you get home?', focus: 'Did + subject + V1?', mistake: 'Did you went ❌ → Did you go ✅.' }
      ],
      topics: [
        { title: '📰 "חדשות אתמול" — ציר זמן מהבוקר עד הלילה', prompt: 'התלמיד/ה מספרים 5 פעולות שעשו אתמול לפי הסדר (First I woke up… Then I went… After that I ate… Finally I slept…).' },
        { title: '🎢 החופשה / היום הכי טוב שהיה לי', prompt: 'שיחה מודרכת על חוויה אהובה: מתי זה היה, עם מי, מה ראיתם, מה אכלתם ולמה זה היה מיוחד.' },
        { title: '⚡ אתגר יוצאי דופן מהיר (Verb Ping-Pong)', prompt: 'המורה אומר פועל בהווה (go, buy, see, make, take, tell, find) והתלמיד/ה בונים מיד משפט קצר בעבר.' }
      ],
      probes: ['What is the past form of that verb?', 'Did you say "didn\'t + base verb"?', 'What happened next?', 'How did you feel when that happened?']
    },
    {
      id: 'future-will-going-to',
      icon: '🚀',
      title: 'זמן עתיד לפי גופים — will מול going to',
      enTitle: 'Future Forms: will / won\'t vs. am/is/are going to',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['future', 'will', 'going-to', 'plans'],
      summary: 'דיבור על תוכניות עתידיות, תחזיות והחלטות: am/is/are going to לתוכנית שכבר הוחלטה, ו־will / won\'t לתחזית, הבטחה או החלטה רגעית.',
      formula: 'תוכנית (Planned): I am / He is / They are + going to + V1\nתחזית או הבטחה (Prediction / Promise): Subject + will / won\'t + V1 (זהה לכל הגופים!)',
      table: {
        headers: ['גוף', 'תוכנית (be going to)', 'תחזית / הבטחה (will)', 'שלילה / שאלה'],
        rows: [
          ['I (ראשון יחיד)', 'I am going to travel', 'I will (I\'ll) help you', 'I\'m not going to… / I won\'t…'],
          ['You (שני)', 'You are going to love it', 'You will (You\'ll) succeed', 'Are you going to…? / Will you…?'],
          ['He / She / It (שלישי יחיד)', 'She is going to study', 'He will (He\'ll) call later', 'Isn\'t she going to…? / He won\'t…'],
          ['We / They (רבים)', 'We are going to visit', 'They will (They\'ll) arrive at 6', 'Are they going to…? / Will they…?']
        ]
      },
      questions: [
        { id: 'fu1', level: 'A1', q: 'What are you going to do right after our lesson today?', model: 'Right after our lesson, I am going to eat dinner and rest.', focus: 'I am going to + V1', mistake: 'I going to ❌ → I am going to ✅.' },
        { id: 'fu2', level: 'A1', q: 'What are you and your family going to do this weekend?', model: 'This weekend we are going to visit my grandparents / go to the park.', focus: 'We are going to + V1', mistake: 'לא להוסיף -ing אחרי going to: going to going ❌ → going to go ✅.' },
        { id: 'fu3', level: 'A1', q: 'What do you think the weather will be like tomorrow?', model: 'I think it will be sunny and warm tomorrow. It won\'t rain.', focus: 'I think + will / won\'t', mistake: 'It will sunny ❌ → It will be sunny ✅ (שוכחים be!).' },
        { id: 'fu4', level: 'A2', q: 'What is your friend or sibling going to do during the next school holiday?', model: 'My sister is going to go to summer camp, and my friend is going to fly abroad.', focus: 'He/She is going to + V1', mistake: 'She going to ❌ → She is going to ✅.' },
        { id: 'fu5', level: 'A2', q: 'Make 2 promises for this week using "I will" and 1 using "I won\'t".', model: 'I will practice English for 10 minutes every day, and I won\'t forget my homework!', focus: 'will / won\'t להבטחות', mistake: 'will not = won\'t (לא willn\'t).' },
        { id: 'fu6', level: 'A2', q: 'Imagine I say "I\'m really thirsty" or "This bag is heavy!" — Respond quickly with "I\'ll…"', model: 'I\'ll bring you a glass of water! / I\'ll carry it for you!', focus: 'החלטה ספונטנית עם I\'ll', mistake: 'בהחלטה של הרגע משתמשים ב-I\'ll ולא ב-going to.' },
        { id: 'fu7', level: 'B1+', q: 'How do you think schools, cars, or phones will change in the next 15 years?', model: 'In 15 years, I believe cars will drive themselves and schools will use more AI.', focus: 'תחזיות עתיד עם will', mistake: 'אחרי will תמיד פועל בסיס בלי to ובלי s.' },
        { id: 'fu8', level: 'B1+', q: 'What is a goal you are going to work toward this year, and what steps will help you reach it?', model: 'I am going to improve my English speaking. I will watch shows in English and practice weekly.', focus: 'שילוב going to (מטרה) + will (צעדים)', mistake: 'שמירה על הבחנה טבעית בין תוכנית לתחזית.' }
      ],
      topics: [
        { title: '🎉 תכנון מסיבה או יום כיף', prompt: 'מחלקים משימות: I am going to bring… My friend is going to prepare… We are going to play…' },
        { title: '🔮 מכונת הזמן לשנת 2040', prompt: 'מדברים על העתיד (תחבורה, עבודה, חלל, רובוטים, חופשות) עם will / won\'t / probably.' },
        { title: '🧳 תכנון החופשה הבאה', prompt: 'לאן נוסעים, מה אורזים, מתי יוצאים ומה מתכננים לראות (going to).' }
      ],
      probes: ['Is that already planned (going to) or a prediction (will)?', 'Remember "be" after "will" before an adjective (will be fun)!']
    },
    {
      id: 'possessives-have-has',
      icon: '🏷️',
      title: 'שייכות והחזקה (\'s שיוך, כינויי שייכות ו־have / has)',
      enTitle: 'Possessive \'s, Possessive Adjectives & Have / Has',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['core-possessive-s', 'possessive', 'have-has', 's-shiyuch'],
      summary: 'שימוש מדויק ב־\'s שיוך (Maya\'s dog — לא the dog of Maya), כינויי שייכות לכל גוף (my/your/his/her/its/our/their) והבחנה בין have ל־has.',
      formula: 'שם + \'s + חפץ/אדם: Gefen\'s shoes · my dad\'s car · my friends\' house\nI/You/We/They + have / don\'t have · He/She/It + has / doesn\'t have',
      table: {
        headers: ['גוף', 'כינוי שייכות', 'בעלות (have / has)', 'דוגמה בשיחה'],
        rows: [
          ['I', 'my (שלי)', 'I have / I don\'t have', 'I have a notebook. My notebook is green.'],
          ['You', 'your (שלך)', 'You have', 'Your backpack is very cool!'],
          ['He', 'his (שלו)', 'He has / He doesn\'t have', 'He has a bike. His bike is red.'],
          ['She', 'her (שלה)', 'She has / She doesn\'t have', 'Maya\'s dog is cute. Her dog loves to run.'],
          ['It', 'its (שלו/שלה לחפץ/חיה)', 'It has', 'The cat licks its paws.'],
          ['We / They', 'our / their', 'We have / They have', 'Our school has a big yard. Their team won.']
        ]
      },
      questions: [
        { id: 'po1', level: 'A1', q: 'What is your mom\'s or dad\'s favorite food, and what is your best friend\'s favorite color?', model: 'My mom\'s favorite food is…, and my best friend\'s favorite color is…', focus: 'שם + \'s', mistake: 'the food of my mom ❌ → my mom\'s food ✅.' },
        { id: 'po2', level: 'A1', q: 'What do you have in your school bag right now? What does your teacher have on the desk?', model: 'I have a bottle of water and three notebooks. My teacher has a laptop.', focus: 'I have מול He/She has', mistake: 'My teacher have ❌ → My teacher has ✅.' },
        { id: 'po3', level: 'A1', q: 'Do you have any pets? Does someone in your family have a pet? What is its name?', model: 'We have a dog. Its name is… / My cousin has a cat. Her cat\'s name is…', focus: 'have/has + its/his/her', mistake: 'לא לבלבל בין its (שלו) ל-it\'s (it is).' },
        { id: 'po4', level: 'A2', q: 'Tell me about your family\'s hobbies using \'s (e.g., my brother\'s hobby, my parents\' favorite place).', model: 'My brother\'s hobby is basketball, and my parents\' favorite place is the Galilee.', focus: '\'s ביחיד מול s\' ברבים', mistake: 'my parents\' house (הגרש אחרי ה-s ברבים).' },
        { id: 'po5', level: 'A2', q: 'What is something you have that is really important to you? Whose idea was it to get it?', model: 'I have a special bracelet. It was my grandmother\'s gift to me.', focus: 'שיוך + סיפור קצר', mistake: 'להקפיד על הסדר: בעלים קודם + \'s + חפץ.' },
        { id: 'po6', level: 'A2', q: 'Talk about a friend: What does he/she have in his/her room? What doesn\'t he/she have?', model: 'She has a keyboard and posters in her room, but she doesn\'t have a TV.', focus: 'has מול doesn\'t have', mistake: 'She doesn\'t has ❌ → She doesn\'t have ✅.' },
        { id: 'po7', level: 'B1+', q: 'How are your tastes similar to or different from your parents\' tastes in music and movies?', model: 'My parents\' favorite music is rock, while my favorite style is pop.', focus: 'השוואת שייכות מורכבת', mistake: 'שמירה על his/her/their בהתאמה לגוף הנכון.' }
      ],
      topics: [
        { title: '👨‍👩‍👧‍👦 עץ משפחה ושייכות', prompt: 'מציגים את בני המשפחה דרך שיוך: My mom\'s brother is my uncle… My sister\'s favorite movie is…' },
        { title: '🎒 "מה יש בתיק?" (Have / Has / Doesn\'t have)', prompt: 'משווים בין מה שיש לתלמיד/ה בתיק לבין מה שיש למטייל או לאסטרונאוט.' }
      ],
      probes: ['Put the owner FIRST with \'s!', 'Does he/she use HAVE or HAS?', 'Remember: doesn\'t HAVE (never doesn\'t has)!']
    },
    {
      id: 'describing-objects-events',
      icon: '🎨',
      title: 'תיאור חפצים, אנשים, מקומות ואירועים (a/an/the, is/are, to, of)',
      enTitle: 'Describing Objects, People, Places & Events',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['core-describe-objects-events', 'core-connectors-articles', 'articles', 'there-is', 'adjectives'],
      summary: 'היכולת לתאר בבהירות חפץ, מקום או אירוע בעזרת שמות תואר, There is / There are, תוויות a / an / the, ומילות קישור בסיסיות to ו־of.',
      formula: 'There is a/an + יחיד · There are + רבים\na + עיצור (a cup of tea) · an + תנועה a/e/i/o/u (an apple, an hour)\nסדר תיאור: גודל → צבע → חומר → שם עצם (a small blue glass bottle of water)',
      table: {
        headers: ['כלי תיאור', 'כלל מהיר', 'דוגמאות שימושיות', 'טעות נפוצה לתקן'],
        rows: [
          ['a / an / the', 'a לפני עיצור, an לפני צליל תנועה, the לידוע', 'a big bag · an orange umbrella · the red chair', 'an big apple ❌ → a big apple ✅'],
          ['There is / There are', 'יש (יחיד) / יש (רבים)', 'There is a lamp on the desk. There are two windows.', 'There is two books ❌ → There are two books ✅'],
          ['of / to', 'of = של/מתוך · to = אל/לכיוון/לפועל', 'a glass of water · a photo of my dog · go to school', 'cup water ❌ → a cup of water ✅'],
          ['שמות תואר', 'תואר תמיד לפני שם העצם (ולא מקבל רבים!)', 'a wooden table · colorful lights · an exciting event', 'shoes pinks ❌ → pink shoes ✅']
        ]
      },
      questions: [
        { id: 'de1', level: 'A1', q: 'Pick one object near you and describe it: What color, size, and shape is it? What is it made of?', model: 'It is a small silver metal bottle. I use it to drink water.', focus: 'a/an + סדר תארים + of/to', mistake: 'תואר בא לפני שם העצם (small bottle, לא bottle small).' },
        { id: 'de2', level: 'A1', q: 'Describe your bedroom using "There is" (3 things) and "There are" (3 things).', model: 'There is a bed, a desk, and an armchair. There are books, pillows, and two posters.', focus: 'There is a/an מול There are', mistake: 'להקפיד על a/an לפני שם עצם ספיר יחיד.' },
        { id: 'de3', level: 'A1', q: 'Describe your favorite snack or drink using "a/an" and "of" (e.g., a slice of…, a cup of…).', model: 'My favorite snack is a bowl of fruit and a glass of cold orange juice.', focus: 'a bowl/glass/piece of…', mistake: 'לא לדלג על of (a glass of water).' },
        { id: 'de4', level: 'A2', q: 'Describe a special event you went to (a birthday, wedding, concert, or game): Where was it, who was there, and what did it look like?', model: 'It was an exciting concert in Tel Aviv. There were colorful lights and hundreds of people.', focus: 'There was / There were + תארים', mistake: 'There was many people ❌ → There were many people ✅.' },
        { id: 'de5', level: 'A2', q: 'Describe a person you know well — both how they look and their personality.', model: 'She has long curly hair and brown eyes. She is warm, patient, and very creative.', focus: 'has (מראה) מול is (אופי/גובה)', mistake: 'She is long hair ❌ → She has long hair ✅.' },
        { id: 'de6', level: 'A2', q: 'Think of a famous place in Israel and describe it without saying its name so I can guess.', model: 'It is a famous city near the sea. There are sunny beaches, cafés, and tall buildings.', focus: 'תיאור מקום עשיר', mistake: 'שימוש עקבי ב-It is / There are.' },
        { id: 'de7', level: 'B1+', q: 'Describe a photo or memory that makes you smile: set the scene, describe the objects and the atmosphere.', model: 'In the middle of the photo there is… In the background you can see… The atmosphere was peaceful.', focus: 'תיאור תמונה (in the foreground/background)', mistake: 'שימוש במילות מיקום מדויקות (in the middle of, next to).' },
        { id: 'de8', level: 'B1+', q: 'If you lost your backpack at an airport, describe it in detail to the staff so they can find it.', model: 'It is a medium-sized dark green backpack with two side pockets and a keychain of a star.', focus: 'תיאור פרקטי ומדויק', mistake: 'דיוק בשילוב of, with, a/an.' }
      ],
      topics: [
        { title: '🎁 "נחש את החפץ!" (Taboo תיאורי)', prompt: 'התלמיד/ה מתארים חפץ יומיומי (מברשת שיניים, אוזניות, מטרייה, מפתח) לפי גודל, צבע, חומר ושימוש (It is made of… You use it to…) בלי לומר את שמו.' },
        { title: '🎉 תיאור אירוע ב-4 שאלות', prompt: 'מתארים חג, יום הולדת או טיול: מתי היה, איפה, מה ראיתם ושמעתם (There was/were), ואיך הרגשתם.' },
        { title: '🏡 מעצבים את חדר החלומות', prompt: 'מתארים איך נראה חדר החלומות עם There is / There are, צבעים, חומרים ומיקומים.' }
      ],
      probes: ['Add one more adjective (color, size, or feeling)!', 'Should that be "a" or "an"?', 'Use "of" or "to" to connect those two words!']
    },
    {
      id: 'comparatives-prepositions',
      icon: '⚖️',
      title: 'השוואות ומילות יחס של מקום ותנועה',
      enTitle: 'Comparatives, Superlatives & Prepositions of Place',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['comparative', 'superlative', 'prepositions', 'place', 'directions'],
      summary: 'השוואה בין דברים ואנשים (-er / more… than / the -est / the most) ותיאור מדויק של מיקום והוראות הגעה (in, on, under, next to, between, behind, in front of, across).',
      formula: 'תואר קצר: taller than · the tallest (big → bigger → the biggest)\nתואר ארוך: more interesting than · the most interesting\nיוצאי דופן: good → better → the best · bad → worse → the worst',
      table: {
        headers: ['קטגוריה', 'מבנה', 'דוגמה בשיחה'],
        rows: [
          ['השוואה (בין 2)', '-er + than / more + תואר + than', 'Summer is hotter than winter. English is more useful than ever.'],
          ['הכי (מתוך קבוצה)', 'the + -est / the most + תואר', 'That was the funniest movie of the year!'],
          ['שוויון', 'as + תואר + as', 'My phone is as fast as a computer.'],
          ['מיקום ותנועה', 'in, on, under, next to, between, opposite, across, into', 'The café is between the bakery and the park, across from the station.']
        ]
      },
      questions: [
        { id: 'cp1', level: 'A1', q: 'Which is better: cats or dogs? Pizza or sushi? Give one reason!', model: 'I think dogs are friendlier than cats because they love to play.', focus: '-er + than', mistake: 'more good ❌ → better ✅; more big ❌ → bigger ✅.' },
        { id: 'cp2', level: 'A1', q: 'Where is your phone, your chair, and the door in your room? Use: on, under, next to, behind, in front of.', model: 'My phone is on the desk next to my notebook. The door is behind me.', focus: 'מילות יחס של מקום', mistake: 'next to (ולא next לבד); in front of (3 מילים!).' },
        { id: 'cp3', level: 'A2', q: 'Who is the tallest person in your family, and who is the funniest?', model: 'My dad is the tallest person in my family, and my little brother is the funniest.', focus: 'the + -est', mistake: 'לא לשכוח the לפני superlative.' },
        { id: 'cp4', level: 'A2', q: 'Compare your city/town with another city you visited: Which is bigger, quieter, or more interesting?', model: 'Tel Aviv is bigger and busier than my town, but my town is quieter.', focus: 'תארים קצרים וארוכים יחד', mistake: 'more busier ❌ (לא כופלים more + -er!).' },
        { id: 'cp5', level: 'A2', q: 'Give me simple directions from your front door to the kitchen or to a nearby shop.', model: 'Walk out of the room, turn left, go straight, and it is on your right next to…', focus: 'הוראות הגעה ותנועה', mistake: 'turn left / turn right (בלי to).' },
        { id: 'cp6', level: 'B1+', q: 'What is the most challenging thing about learning English, and what is the easiest?', model: 'Speaking quickly is the most challenging part, while understanding videos is the easiest.', focus: 'the most + תואר ארוך', mistake: 'שמירה על than בהשוואה (ולא that/then).' },
        { id: 'cp7', level: 'B1+', q: 'Compare watching a movie at home versus going to the cinema. Which is more enjoyable?', model: 'The cinema has a much bigger screen, but watching at home is more comfortable and cheaper.', focus: 'much + comparative', mistake: 'more cheaper ❌ → cheaper ✅.' }
      ],
      topics: [
        { title: '🥊 "מה עדיף?" — 6 סיבובי השוואות', prompt: 'קיץ מול חורף · ספר מול סרט · ים מול בריכה · בוקר מול לילה · עיר מול כפר · אוטובוס מול אופניים.' },
        { title: '🗺️ ניווט במפה דמיונית', prompt: 'מציירים או מדמיינים רחוב ראשי ונותנים הוראות הגעה עם between, opposite, across from, next to.' }
      ],
      probes: ['Never use "more" AND "-er" together!', 'Don\'t forget "the" before "-est / most"!', 'Add "than" when comparing two things!']
    },
    {
      id: 'modals-polite-speech',
      icon: '🤝',
      title: 'פעלי מודאל ודיבור יומיומי מנומס (can, could, should, must, would like)',
      enTitle: 'Modals & Functional Everyday Speech',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['modal', 'can', 'should', 'must', 'polite', 'would-like'],
      summary: 'דיבור פרקטי ומנומס בחיי היומיום: יכולת (can/could), המלצה ועצה (should), חובה (must / have to) ובקשות מנומסות (Could I…? / I would like…).',
      formula: 'Subject + can / could / should / must + Verb (BASE! בלי to ובלי s)\nבקשה מנומסת: Could I have…? / May I…? / I would like (I\'d like) to…',
      table: {
        headers: ['מודאל', 'שימוש', 'דוגמה טבעית', 'שלילה'],
        rows: [
          ['can / could', 'יכולת / בקשה מנומסת', 'I can swim well. Could you repeat that, please?', 'can\'t / couldn\'t'],
          ['should', 'עצה / המלצה', 'You should drink more water and rest.', 'shouldn\'t'],
          ['must / have to', 'חובה / כלל חשוב', 'We must wear a seatbelt. I have to finish this.', 'mustn\'t / don\'t have to'],
          ['would like', 'רצון מנומס (במסעדה/חנות)', 'I\'d like a cup of tea and a croissant, please.', 'wouldn\'t like']
        ]
      },
      questions: [
        { id: 'mo1', level: 'A1', q: 'What are three things you can do well, and one thing you can\'t do yet?', model: 'I can ride a bike, cook pasta, and draw. I can\'t play the piano yet.', focus: 'can / can\'t + V1', mistake: 'I can to swim ❌ → I can swim ✅.' },
        { id: 'mo2', level: 'A1', q: 'Pretend you are at a café: Order a drink and a snack politely using "I would like" or "Can I have".', model: 'Hi! I would like a glass of orange juice and a cheese sandwich, please.', focus: 'I\'d like / Can I have… please?', mistake: 'I want coffee (ישיר מדי) → I\'d like a coffee, please.' },
        { id: 'mo3', level: 'A2', q: 'Your friend is nervous before an English test. What advice can you give using "should" and "shouldn\'t"?', model: 'You should sleep early and review the key words. You shouldn\'t worry too much.', focus: 'should / shouldn\'t', mistake: 'You should to sleep ❌ → You should sleep ✅.' },
        { id: 'mo4', level: 'A2', q: 'What rules must students follow at your school, and what do you have to do at home?', model: 'At school we must arrive on time. At home I have to tidy my room.', focus: 'must מול have to', mistake: 'He has to (ולא He have to).' },
        { id: 'mo5', level: 'A2', q: 'How do you ask a stranger politely for directions or for help finding something in a store?', model: 'Excuse me, could you help me? Could you tell me where the exit is?', focus: 'Excuse me + Could you…?', mistake: 'שימוש במילות נימוס (Excuse me, please, thank you).' },
        { id: 'mo6', level: 'B1+', q: 'What is something you couldn\'t do two years ago, that you can do easily now?', model: 'Two years ago I couldn\'t hold a conversation in English, and now I can!', focus: 'couldn\'t בעבר מול can בהווה', mistake: 'I didn\'t can ❌ → I couldn\'t ✅.' },
        { id: 'mo7', level: 'B1+', q: 'A tourist is visiting Israel for 3 days. What places should they visit and what must they try?', model: 'They should definitely visit Jerusalem and Tel Aviv, and they must try fresh hummus.', focus: 'המלצות מפורטות עם should/must', mistake: 'לא להוסיף s למודאל בגוף שלישי (He shoulds ❌).' }
      ],
      topics: [
        { title: '☕ סימולציית בית קפה / מסעדה', prompt: 'המורה הוא מלצר: הזמנה מנומסת (I\'d like…), בקשה מיוחדת (Could I have… without…?), ובקשת חשבון (Could we have the bill, please?).' },
        { title: '🩺 "ד״ר עצה" (Advice Clinic)', prompt: 'המורה מציג 4 דילמות (עייפות, איחור לבית ספר, ריב עם חבר, מבחן קשה) והתלמיד/ה נותנים עצות עם should / shouldn\'t / could.' },
        { title: '🛍️ קניות בחנות בחו״ל', prompt: 'שואלים על מידה, צבע, מחיר ותשלום (Can I try this on? Do you have a larger size?).' }
      ],
      probes: ['No "to" after can/could/should/must!', 'Make it sound extra polite with "Could I…" or "I\'d like…"']
    },
    {
      id: 'connectors-storytelling',
      icon: '🔗',
      title: 'מילות קישור, בניית סיפור והבעת דעה',
      enTitle: 'Connectors, Cause & Effect, Opinions & Fluency',
      levels: ['A1', 'A2', 'B1+'],
      ruleHints: ['core-connectors-articles', 'connectors', 'because', 'opinion', 'story'],
      summary: 'שדרוג תשובות קצרות למשפטים מחוברים ושוטפים באמצעות and, but, because, so, when, before, after, if, although, ומילות רצף ודעה.',
      formula: 'סיבה ותוצאה: because (כי) · so (ולכן)\nניגוד: but (אבל) · although / however (למרות ש־)\nזמן ורצף: when · before · after · First, Then, After that, Finally\nדעה: I think that… · In my opinion… · For example…',
      table: {
        headers: ['סוג קשר', 'מילות קישור', 'דוגמה משדרגת'],
        rows: [
          ['הוספה וניגוד', 'and, also, but, however', 'I love basketball, but I also enjoy swimming.'],
          ['סיבה ותוצאה', 'because, so', 'It was raining, so we stayed inside because we didn\'t have umbrellas.'],
          ['זמן ורצף סיפור', 'when, before, after, first, then, finally', 'After I finished dinner, I called my friend. First we talked, then we played.'],
          ['תנאי ודעה', 'if, I think, in my opinion, for example', 'In my opinion, sports are great because, for example, they give you energy.']
        ]
      },
      questions: [
        { id: 'co1', level: 'A1', q: 'Finish this sentence in 3 different ways: "I like weekends because…" / "…, but…" / "…, so…"', model: 'I like weekends because I can sleep late, but sometimes I have homework, so I do it on Friday.', focus: 'because / but / so', mistake: 'לא להתבלבל בין because (סיבה) ל-so (תוצאה).' },
        { id: 'co2', level: 'A1', q: 'What do you do BEFORE you go to sleep, and what do you do AFTER you wake up?', model: 'Before I go to sleep, I read a chapter. After I wake up, I brush my teeth.', focus: 'before / after', mistake: 'חיבור שני חלקי המשפט עם נושא ופועל בכל חלק.' },
        { id: 'co3', level: 'A2', q: 'Tell a mini-story in 4 sentences using: First, Then, After that, Finally.', model: 'First we packed our bags. Then we took the train. After that we walked by the sea. Finally we ate ice cream.', focus: 'רצף סיפורי ברור', mistake: 'שמירה על אותו זמן (עבר או הווה) בכל 4 המשפטים.' },
        { id: 'co4', level: 'A2', q: 'What do you do WHEN you feel bored or when it rains outside?', model: 'When I feel bored, I listen to music or call a friend.', focus: 'when + משפט מלא', mistake: 'When I bored ❌ → When I am bored / When I feel bored ✅.' },
        { id: 'co5', level: 'A2', q: 'What will you do IF you finish your homework early today?', model: 'If I finish early, I will go outside and ride my bike.', focus: 'First Conditional (If + Present, will + V1)', mistake: 'If I will finish ❌ → If I finish ✅ (אין will אחרי if).' },
        { id: 'co6', level: 'B1+', q: 'In your opinion, should students have less homework? Give two reasons and one example.', model: 'In my opinion, students should have less homework because they need time for hobbies. For example…', focus: 'הבעת דעה + נימוק + דוגמה', mistake: 'In my opinion I think ❌ (לא כופלים את שניהם יחד).' },
        { id: 'co7', level: 'B1+', q: 'Tell me about a time you tried something difficult — use "although" or "even though".', model: 'Although I was nervous at first, I kept practicing and succeeded in the end.', focus: 'although / even though', mistake: 'אין לשים but באותו משפט עם although (Although… but ❌).' }
      ],
      topics: [
        { title: '📖 בניית סיפור משותף (משפט-משפט)', prompt: 'המורה מתחיל משפט, והתלמיד/ה ממשיכים אותו בעזרת מילת קישור אחרת בכל תור (because → so → but → when → finally).' },
        { title: '⚖️ מיני-דיבייט של 2 דקות', prompt: 'נושא קליל (טלפונים בבית ספר / חופש גדול ארוך יותר / למידה מקוונת מול כיתה): 2 טיעונים + דוגמה עם In my opinion / For example / On the other hand.' }
      ],
      probes: ['Connect those two ideas with "because", "so", or "but"!', 'Can you add a "for example" sentence?', 'Now wrap it up with "Finally…" or "In the end…"']
    }
  ];

  /* ================= 8 THEMATIC CONVERSATION PACKS ================= */
  const CONVERSATION_THEMES = [
    {
      id: 'theme-daily-school',
      icon: '🎒',
      title: 'שגרה יומית, בית ספר וחוגים',
      enTitle: 'Daily Routine, School & Activities',
      grammarTags: ['times-days-dates', 'present-simple-persons', 'wh-questions'],
      vocab: ['schedule', 'subject', 'break', 'practice', 'homework', 'afternoon', 'usually', 'busy'],
      starters: [
        'Walk me through your typical weekday from morning to evening.',
        'Which school subject is the most interesting, and which one is the hardest?',
        'What clubs, sports, or lessons do you have during the week, and at what exact times?'
      ],
      roleplay: 'תלמיד/ה חדש/ה מגיעים לבית הספר ושואלים איך נראה היום, מתי ההפסקה ומה כדאי לדעת.'
    },
    {
      id: 'theme-family-friends',
      icon: '👨‍👩‍👧‍👦',
      title: 'משפחה, חברים ורגשות',
      enTitle: 'Family, Friends & Feelings',
      grammarTags: ['be-am-is-are', 'possessives-have-has', 'present-simple-persons'],
      vocab: ['sibling', 'cousin', 'patient', 'funny', 'proud', 'helpful', 'together', 'celebrate'],
      starters: [
        'Introduce two people in your family — what are they like and what do they enjoy doing?',
        'What makes someone a really good friend?',
        'When was the last time your family laughed together? What happened?'
      ],
      roleplay: 'מציגים תמונה דמיונית של המשפחה לחבר מחו״ל (שימוש ב-is/are, \'s שיוך, וגוף שלישי יחיד).'
    },
    {
      id: 'theme-food-cafe',
      icon: '🍕',
      title: 'אוכל, בישול ובית קפה',
      enTitle: 'Food, Cooking & Ordering at a Café',
      grammarTags: ['modals-polite-speech', 'describing-objects-events', 'wh-questions'],
      vocab: ['menu', 'order', 'delicious', 'sweet', 'spicy', 'slice of', 'glass of', 'bill'],
      starters: [
        'What is your favorite meal of the day, and how is it made?',
        'If you opened your own restaurant, what would be on the menu?',
        'Order a full meal for two people politely — starter, main course, drink, and dessert.'
      ],
      roleplay: 'מסעדה בלונדון: המורה מלצר/ית, התלמיד/ה שואלים על מנות, מבקשים שינוי קטן ומזמינים בנימוס.'
    },
    {
      id: 'theme-hobbies-media',
      icon: '🎧',
      title: 'תחביבים, ספורט, מוזיקה ומסכים',
      enTitle: 'Hobbies, Sports, Music & Entertainment',
      grammarTags: ['present-simple-persons', 'present-progressive', 'comparatives-prepositions'],
      vocab: ['favorite', 'creative', 'team', 'lyrics', 'episode', 'exciting', 'relaxing', 'challenge'],
      starters: [
        'What hobby gives you the most energy? How often do you do it?',
        'Recommend a song, movie, game, or book — explain why I should try it!',
        'Compare doing a hobby alone versus doing it with friends.'
      ],
      roleplay: 'פודקאסט קצר: התלמיד/ה מתארחים כמומחים לתחביב שלהם ועונים על 5 שאלות מהמנחה.'
    },
    {
      id: 'theme-city-travel',
      icon: '✈️',
      title: 'טיולים, עיר, תחבורה וניווט',
      enTitle: 'Travel, City Life & Directions',
      grammarTags: ['past-simple-persons', 'future-will-going-to', 'comparatives-prepositions'],
      vocab: ['airport', 'ticket', 'suitcase', 'station', 'straight', 'opposite', 'crowded', 'explore'],
      starters: [
        'Where did you go on your favorite trip, and what did you see there?',
        'If you could fly anywhere next summer, where would you go and why?',
        'Explain how to get from your home to your favorite place in town.'
      ],
      roleplay: 'תייר/ת אבודים בעיר: שואלים איך להגיע לתחנת הרכבת/חוף הים ומקבלים הוראות הגעה ברורות.'
    },
    {
      id: 'theme-objects-shopping',
      icon: '🛍️',
      title: 'תיאור חפצים, חדר וקניות',
      enTitle: 'Describing Objects, Rooms & Shopping',
      grammarTags: ['describing-objects-events', 'possessives-have-has', 'modals-polite-speech'],
      vocab: ['size', 'price', 'made of', 'lightweight', 'comfortable', 'exchange', 'receipt', 'wooden'],
      starters: [
        'Describe your favorite item in your room without saying its name.',
        'What are three things you couldn\'t live without on a camping trip?',
        'Ask a shop assistant about the price, size, and color of a jacket.'
      ],
      roleplay: 'חנות בגדים/מתנות: קונים מתנה ליום הולדת של חבר/ה, משווים מחירים ובוחרים את המתנה הכי טובה.'
    },
    {
      id: 'theme-stories-events',
      icon: '🎉',
      title: 'אירועים, חגיגות וסיפורים מהחיים',
      enTitle: 'Events, Celebrations & Real-Life Stories',
      grammarTags: ['past-simple-persons', 'times-days-dates', 'connectors-storytelling'],
      vocab: ['suddenly', 'remember', 'excited', 'guest', 'surprise', 'unforgettable', 'finally', 'laugh'],
      starters: [
        'Tell me the story of a fun birthday or celebration from start to finish.',
        'Describe a day when something unexpected happened — how did you solve it?',
        'Tell me about a time you felt really proud of yourself.'
      ],
      roleplay: 'כתבים בשטח: מדווחים על אירוע שקרה אתמול (מתי, איפה, מי היה, מה קרה ולמה היה מוצלח).'
    },
    {
      id: 'theme-future-opinions',
      icon: '💡',
      title: 'עתיד, חלומות ודיון דעות',
      enTitle: 'Future Goals, Dreams & Opinions',
      grammarTags: ['future-will-going-to', 'connectors-storytelling', 'modals-polite-speech'],
      vocab: ['opinion', 'improve', 'goal', 'decide', 'advantage', 'imagine', 'technology', 'probably'],
      starters: [
        'What are three goals you are going to focus on this year?',
        'In your opinion, what makes a great teacher or a great school?',
        'If you could invent one helpful app or gadget, what would it do?'
      ],
      roleplay: 'הצגת רעיון (Mini Pitch): התלמיד/ה מציעים רעיון לשיפור בית הספר או השכונה ועונים על שאלות.'
    }
  ];

  /* ================= STATE & PERSISTENCE (PER STUDENT) ================= */
  let UI_STATE = {
    studentKey: '',
    viewMode: 'grammar', // 'grammar' | 'themes'
    levelFilter: 'all',  // 'all' | 'A1' | 'A2' | 'B1+'
    search: '',
    expandedModules: {},
    warmup: null
  };

  function loadStore() {
    try {
      const raw = global.localStorage?.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {}
    return {};
  }

  function saveStore(store) {
    try {
      global.localStorage?.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }

  function studentStore(key) {
    const store = loadStore();
    if (!store[key] || typeof store[key] !== 'object') {
      store[key] = { checkedQuestions: {}, selectedModules: {}, stages: {}, notes: '', updatedAt: null };
    }
    const data = store[key];
    // Seed Mia Shin's conversation lesson plan (To Be in all tenses + time-adverbials ring, updated 31 Dec 2026 evening) into her notes.
    if (key === 'MIA_SHIRAN' && global.MIA_SHIN_LESSON_PLAN && (!data.notes || !String(data.notes).includes('הפועל To Be בכל הזמנים + טבעת ביטויי זמן'))) {
      data.notes = global.MIA_SHIN_LESSON_PLAN;
      data.updatedAt = new Date().toISOString();
      saveStore(store);
    }
    // Seed Gefen's conversation lesson plan (comparatives + question formation + time ring, built 1 Jan 2027 from her recorded lesson) into her notes.
    if (key === 'GEFEN' && global.GEFEN_LESSON_PLAN && (!data.notes || !String(data.notes).includes('השוואות ובניית שאלות + טבעת זמן'))) {
      data.notes = global.GEFEN_LESSON_PLAN;
      data.updatedAt = new Date().toISOString();
      saveStore(store);
    }
    // Seed Shaked's conversation lesson plan (To Be present+past + numbers/ages ring, built 1 Jan 2027 from her recorded lesson) into her notes.
    if (key === 'SHAKED' && global.SHAKED_LESSON_PLAN && (!data.notes || !String(data.notes).includes('To Be בהווה ובעבר + מספרים וגילאים'))) {
      data.notes = global.SHAKED_LESSON_PLAN;
      data.updatedAt = new Date().toISOString();
      saveStore(store);
    }
    // Seed Baeri's conversation lesson plan (Past Simple with Did + Was/Were, built 1 Jan 2027 from his recorded lesson) into his notes.
    if (key === 'BARRY' && global.BAERI_LESSON_PLAN && (!data.notes || !String(data.notes).includes('עבר פשוט עם Did + Was/Were'))) {
      data.notes = global.BAERI_LESSON_PLAN;
      data.updatedAt = new Date().toISOString();
      saveStore(store);
    }
    return { store, data: data };
  }

  function updateStudentStore(key, mutator) {
    const { store, data } = studentStore(key);
    mutator(data);
    data.updatedAt = new Date().toISOString();
    saveStore(store);
    return data;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escA(str) {
    return esc(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalizeLevelBucket(level) {
    const l = String(level || 'A1').toUpperCase();
    if (l.startsWith('PRE') || l === 'A1' || l === 'A1+') return 'A1';
    if (l === 'A2' || l === 'A2+') return 'A2';
    return 'B1+';
  }

  function recommendedModuleIdsFor(student) {
    const weakRules = (student?.adaptiveProfile?.weakRules || []).map((r) => String(r || '').toLowerCase());
    const found = new Set();
    GRAMMAR_MODULES.forEach((mod) => {
      if (mod.ruleHints.some((hint) => weakRules.some((wr) => wr.includes(hint) || hint.includes(wr)))) {
        found.add(mod.id);
      }
    });
    // Always recommend essential core speaking pillars by CEFR level if few weak rules exist
    const bucket = normalizeLevelBucket(student?.level);
    const defaultsByLevel = bucket === 'A1'
      ? ['be-am-is-are', 'wh-questions', 'present-simple-persons', 'times-days-dates']
      : bucket === 'A2'
        ? ['past-simple-persons', 'times-days-dates', 'possessives-have-has', 'describing-objects-events']
        : ['past-simple-persons', 'future-will-going-to', 'connectors-storytelling', 'modals-polite-speech'];
    defaultsByLevel.forEach((id) => {
      if (found.size < 4) found.add(id);
    });
    return [...found];
  }

  function interestQuestionsFor(student) {
    const interests = [
      ...(Array.isArray(student?.interests) ? student.interests : []),
      ...(Array.isArray(student?.adaptiveProfile?.discoveredInterests) ? student.adaptiveProfile.discoveredInterests : [])
    ].map((x) => String(x || '').trim()).filter(Boolean);
    const unique = [...new Set(interests)].slice(0, 4);
    const weakWords = (student?.adaptiveProfile?.weakWords || []).map((w) => {
      if (typeof w === 'string') return w;
      return w?.en || w?.word || '';
    }).filter(Boolean).slice(0, 5);

    const out = [];
    unique.forEach((interest, idx) => {
      out.push({
        id: `int-pres-${idx}`,
        tag: 'הווה + מילות שאלה',
        q: `Why do you enjoy "${interest}", and how often do you spend time on it?`,
        he: `למה מעניין אותך "${interest}" וכל כמה זמן מתעסקים בזה? (Present Simple + How often)`
      });
      out.push({
        id: `int-past-${idx}`,
        tag: 'עבר פשוט + זמן',
        q: `Tell me about the last time you did something related to "${interest}" — what happened and when?`,
        he: `ספר/י על הפעם האחרונה שקרתה חוויה סביב "${interest}" — מתי ומה קרה? (Past Simple + on/at)`
      });
    });
    if (unique.length) {
      out.push({
        id: 'int-fut-0',
        tag: 'עתיד + תיאור',
        q: `What are you going to try next related to "${unique[0]}"? Describe what you will need.`,
        he: `מה מתכננים לעשות בקרוב סביב "${unique[0]}"? (going to + will + תיאור)`
      });
    }
    if (weakWords.length) {
      out.push({
        id: 'int-weak-words',
        tag: 'שילוב מילים לחיזוק',
        q: `Challenge! Try to build 2–3 spoken sentences using these words: ${weakWords.join(', ')}.`,
        he: `אתגר דיבור: שילוב מילים שזוהו לחיזוק אצל ${student.username}: ${weakWords.join(', ')}`
      });
    }
    return { interests: unique, weakWords, prompts: out };
  }

  function pickWarmup(student) {
    const recIds = recommendedModuleIdsFor(student);
    const bucket = normalizeLevelBucket(student?.level);
    const pool = [];
    GRAMMAR_MODULES.forEach((mod) => {
      const priority = recIds.includes(mod.id) ? 2 : 1;
      mod.questions.forEach((q) => {
        const levelMatch = q.level === bucket || (bucket === 'A2' && q.level === 'A1') || (bucket === 'B1+');
        if (levelMatch) {
          for (let i = 0; i < priority; i++) {
            pool.push({ ...q, moduleId: mod.id, moduleTitle: mod.title, icon: mod.icon });
          }
        }
      });
    });
    const picked = [];
    const seen = new Set();
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    for (const item of shuffled) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      picked.push(item);
      if (picked.length >= 5) break;
    }
    return picked;
  }

  function buildPromptFromLessonPlan(student, saved) {
    const selectedMods = GRAMMAR_MODULES.filter((m) => saved.selectedModules?.[m.id]);
    const recIds = recommendedModuleIdsFor(student);
    const activeMods = selectedMods.length
      ? selectedMods
      : GRAMMAR_MODULES.filter((m) => recIds.includes(m.id)).slice(0, 4);

    const lines = [
      `מערך שיעור שיחתי ודקדוקי מובנה עבור ${student.username} (רמה: ${student.level || 'A1'}):`,
      '',
      'נושאים דקדוקיים ושיחתיים מרכזיים לשילוב ביחידות, בדוגמאות ובשיחה:'
    ];
    activeMods.forEach((m, i) => {
      lines.push(`${i + 1}. ${m.title} (${m.enTitle}) — ${m.summary}`);
    });

    const interests = Array.isArray(student.interests) ? student.interests.filter(Boolean) : [];
    if (interests.length) {
      lines.push('', `תחומי עניין של התלמיד/ה לשילוב בשאלות ובסימולציות: ${interests.join(', ')}.`);
    }
    if (saved.notes && saved.notes.trim()) {
      lines.push('', `דגשים אישיים מהמורה: ${saved.notes.trim()}`);
    }
    lines.push('', 'בנה תרגילים מגוונים (השלמת משפטים, סידור משפט, בחירה מרובה ושיחה פעילה) שמחזקים את השימוש המעשי בזמנים, גופים, שאלות ותיאור.');
    return lines.join('\n');
  }

  function buildPlainTextExport(student, saved) {
    const recIds = recommendedModuleIdsFor(student);
    const selectedMods = GRAMMAR_MODULES.filter((m) => saved.selectedModules?.[m.id]);
    const mods = selectedMods.length ? selectedMods : GRAMMAR_MODULES.filter((m) => recIds.includes(m.id));
    const lines = [
      `=== מערך שיעור אישי — ${student.username} ===`,
      `שפה: ${student.learningLanguage || 'English'} | רמה: ${student.level || 'A1'}${student.targetLevel ? ` → ${student.targetLevel}` : ''}`,
      student.interests?.length ? `תחומי עניין: ${student.interests.join(', ')}` : '',
      '',
      '--- מבנה השיעור (45 דקות) ---',
      '1. חימום שיחתי (5 דק׳): 3–5 שאלות פתיחה קצרות (מילות שאלה + איך היה השבוע).',
      '2. דקדוק מונחה (15 דק׳): חזרה על טבלת ההטיות + 5 שאלות ממוקדות ותיקון עדין.',
      '3. שיחה וסימולציה לפי נושא (18 דק׳): משחק תפקידים / תיאור אירוע או חפץ.',
      '4. סיכום ומשימה קצרה (7 דק׳): חזרה על 3 משפטים מוצלחים ויעד לאפליקציה.',
      ''
    ].filter((x) => x !== null);

    mods.forEach((m, i) => {
      lines.push(`${i + 1}. ${m.icon} ${m.title} (${m.enTitle})`);
      lines.push(`   כלל: ${m.formula.replace(/\n/g, ' | ')}`);
      m.questions.slice(0, 6).forEach((q, qi) => {
        const done = saved.checkedQuestions?.[q.id] ? '[✓]' : '[ ]';
        lines.push(`   ${done} Q${qi + 1} (${q.level}): ${q.q}`);
        lines.push(`       תבנית: ${q.model}`);
      });
      if (m.topics.length) {
        lines.push(`   נושאי שיחה: ${m.topics.map((t) => t.title).join(' · ')}`);
      }
      lines.push('');
    });

    if (saved.notes?.trim()) {
      lines.push('--- הערות מורה ---', saved.notes.trim());
    }
    return lines.join('\n');
  }

  function openPrintView(student, saved) {
    const selectedMods = GRAMMAR_MODULES.filter((m) => saved.selectedModules?.[m.id]);
    const recIds = recommendedModuleIdsFor(student);
    const mods = selectedMods.length ? selectedMods : GRAMMAR_MODULES.filter((m) => recIds.includes(m.id));
    const html = `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="UTF-8"><title>מערך שיעור — ${esc(student.username)}</title>
      <style>
        body{font-family:Heebo,Arial,sans-serif;max-width:860px;margin:24px auto;padding:0 16px;color:#0f172a;line-height:1.5}
        h1{margin:0 0 6px;font-size:1.5rem} h2{margin:18px 0 8px;font-size:1.1rem;border-bottom:2px solid #e2e8f0;padding-bottom:4px}
        .meta{color:#475569;font-size:.9rem;margin-bottom:14px}
        .box{border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:14px;page-break-inside:avoid}
        .en{direction:ltr;unicode-bidi:embed;font-weight:700;color:#0f172a}
        .sub{font-size:.86rem;color:#475569;margin-top:2px}
        table{width:100%;border-collapse:collapse;font-size:.82rem;margin:8px 0}
        th,td{border:1px solid #cbd5e1;padding:5px 7px;text-align:start}
        th{background:#f1f5f9}
        ul{margin:6px 0;padding-inline-start:18px} li{margin-bottom:6px}
      </style></head><body>
      <h1>📋 מערך שיעור שיחתי ודקדוקי — ${esc(student.username)}</h1>
      <div class="meta">שפה: ${esc(student.learningLanguage || 'English')} · רמה: ${esc(student.level || 'A1')}${student.interests?.length ? ` · תחומי עניין: ${esc(student.interests.join(', '))}` : ''}</div>
      <div class="box"><b>מבנה שיעור מומלץ (45 דק׳):</b> 5 דק׳ חימום שיחתי → 15 דק׳ תרגול דקדוק מונחה → 18 דק׳ שיחה וסימולציה → 7 דק׳ סיכום וחיזוק.</div>
      ${mods.map((m) => `<div class="box">
        <h2>${m.icon} ${esc(m.title)} — <span class="en">${esc(m.enTitle)}</span></h2>
        <div class="sub">${esc(m.summary)}</div>
        <div class="sub" style="margin-top:4px;white-space:pre-line"><b>תבנית:</b> ${esc(m.formula)}</div>
        ${m.table ? `<table><thead><tr>${m.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${m.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
        <b>שאלות שיחה מומלצות:</b>
        <ul>${m.questions.map((q) => `<li><span class="en">${esc(q.q)}</span> <span class="sub">(${esc(q.level)} · ${esc(q.focus)})</span><div class="sub">תבנית תשובה: <span class="en">${esc(q.model)}</span></div></li>`).join('')}</ul>
        <b>נושאי שיחה וסימולציה:</b>
        <ul>${m.topics.map((t) => `<li><b>${esc(t.title)}:</b> ${esc(t.prompt)}</li>`).join('')}</ul>
      </div>`).join('')}
      ${saved.notes?.trim() ? `<div class="box"><b>הערות מורה:</b><div style="white-space:pre-line;margin-top:4px">${esc(saved.notes)}</div></div>` : ''}
      <script>window.print();</script>
    </body></html>`;
    const win = global.open('', '_blank', 'width=940,height=780');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  }

  /* ================= RENDER MAIN LESSON PLAN STUDIO ================= */
  function renderAdminLessonPlan(students, opts) {
    const options = opts && typeof opts === 'object' ? opts : {};
    const list = Array.isArray(students) ? students : [];
    if (!list.length) {
      return '<div class="card section"><p class="small muted">אין תלמידים טעונים עדיין. לחץ על "רענון" כדי לטעון את רשימת התלמידים.</p></div>';
    }
    if (options.studentKey && list.some((s) => s.key === options.studentKey) && UI_STATE.studentKey !== options.studentKey) {
      UI_STATE.studentKey = options.studentKey;
      UI_STATE.warmup = null;
      UI_STATE.expandedModules = {};
    }
    if (!UI_STATE.studentKey || !list.some((s) => s.key === UI_STATE.studentKey)) {
      UI_STATE.studentKey = list[0].key;
      UI_STATE.warmup = null;
    }
    const student = list.find((s) => s.key === UI_STATE.studentKey) || list[0];
    const effectiveLevel = options.levelOverride || student.level || 'A1';
    const { data: saved } = studentStore(student.key);
    const recIds = recommendedModuleIdsFor(student);
    const studentLevelBucket = normalizeLevelBucket(effectiveLevel);
    const selectedCount = Object.values(saved.selectedModules || {}).filter(Boolean).length;
    const totalQuestions = GRAMMAR_MODULES.reduce((sum, m) => sum + m.questions.length, 0);
    const checkedCount = Object.values(saved.checkedQuestions || {}).filter(Boolean).length;
    const interestPack = interestQuestionsFor(student);
    const readingInfo = resolveDailyReading(student, options.levelOverride || '', true);
    const hasClassic = Boolean(options.classicSectionsHTML);

    // Ensure at least the top recommended module is expanded on first open
    if (!Object.keys(UI_STATE.expandedModules).length && recIds.length) {
      UI_STATE.expandedModules[recIds[0]] = true;
    }

    const searchQ = (UI_STATE.search || '').trim().toLowerCase();
    const matchesSearch = (mod) => {
      if (!searchQ) return true;
      const hay = [
        mod.title, mod.enTitle, mod.summary, mod.formula,
        ...mod.questions.map((q) => `${q.q} ${q.model} ${q.focus}`),
        ...mod.topics.map((t) => `${t.title} ${t.prompt}`)
      ].join(' ').toLowerCase();
      return hay.includes(searchQ);
    };

    // Sort recommended modules first so teacher sees the most relevant ones immediately
    const orderedModules = GRAMMAR_MODULES.slice().sort((a, b) => {
      const aSel = saved.selectedModules?.[a.id] ? 1 : 0;
      const bSel = saved.selectedModules?.[b.id] ? 1 : 0;
      if (aSel !== bSel) return bSel - aSel;
      const aRec = recIds.includes(a.id) ? 1 : 0;
      const bRec = recIds.includes(b.id) ? 1 : 0;
      return bRec - aRec;
    }).filter(matchesSearch);

    const stages = [
      { id: 's1', min: '5 דק׳', title: 'חימום שיחתי', desc: '3–5 שאלות פתיחה קלות (Wh-Questions / איך היה היום / מילות זמן)' },
      { id: 's2', min: '15 דק׳', title: 'תרגול דקדוק בשיחה', desc: 'חזרה על טבלת ההטיות + תרגול בעל-פה לפי גופים וזמנים' },
      { id: 's3', min: '18 דק׳', title: 'שיחה וסימולציה לפי נושא', desc: 'משחק תפקידים, תיאור חפץ/אירוע או סיפור רציף עם מילות קישור' },
      { id: 's4', min: '7 דק׳', title: 'סיכום וחיזוק', desc: '3 משפטים חזקים שהתלמיד/ה בנו + דגש קצר לתרגול באפליקציה' }
    ];

    const weakRules = (student.adaptiveProfile?.weakRules || []).filter(Boolean);
    const weakWords = interestPack.weakWords;
    const activeView = (UI_STATE.viewMode === 'classic' && !hasClassic) ? 'grammar' : UI_STATE.viewMode;

    return `<div class="lp-admin-wrap">
      <div class="card section lp-student-bar no-print">
        <div class="lp-student-bar-top">
          <div>
            <h2>📋 מערך שיעור שיחתי ודקדוקי — ${esc(student.username)}</h2>
            <p class="tiny muted">${GRAMMAR_MODULES.length} מודולי דקדוק שיחתי · ${totalQuestions}+ שאלות מדורגות לפי רמה · טבלאות הטיה לפי גופים וזמנים · ${CONVERSATION_THEMES.length} ערכות נושאי שיחה.</p>
          </div>
          <div class="lp-student-select-wrap">
            <label for="admin-lp-student-select" class="tiny muted">החלף תלמיד/ה:</label>
            <select id="admin-lp-student-select" data-lp-change="select-student">
              ${list.map((s) => `<option value="${escA(s.key)}" ${s.key === student.key ? 'selected' : ''}>${esc(s.username)} (${esc(s.level || 'A1')} · ${esc(s.learningLanguage || 'English')})</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="lp-student-chips">
          ${list.map((s) => `<button type="button" class="chip ${s.key === student.key ? 'active' : ''}" data-lp-act="select-student" data-key="${escA(s.key)}">${esc(s.username)} <span class="tiny">(${esc(s.level || 'A1')})</span></button>`).join('')}
        </div>

        <div class="lp-student-profile-strip">
          <span class="tag lime">רמה: ${esc(effectiveLevel)}${student.targetLevel && student.targetLevel !== effectiveLevel ? ` → ${esc(student.targetLevel)}` : ''}</span>
          <span class="tag">${esc(student.learningLanguage || 'English')}</span>
          <span class="tag purple">✅ תורגלו: ${checkedCount} שאלות · נבחרו לשיעור: ${selectedCount} נושאים</span>
          ${student.interests?.length ? `<span class="tag gold">🎯 תחומי עניין: ${esc(student.interests.join(' · '))}</span>` : ''}
        </div>

        ${(weakRules.length || weakWords.length) ? `<div class="lp-priority-alert">
          <b>🎯 מיקוד אוטומטי מהביצועים של ${esc(student.username)}:</b>
          ${weakRules.length ? `<div>כללים לחיזוק: <b>${esc(weakRules.join(' · '))}</b></div>` : ''}
          ${weakWords.length ? `<div>מילים לחיזוק בשיחה: <b dir="ltr">${esc(weakWords.join(', '))}</b></div>` : ''}
        </div>` : ''}

        ${student.learningLanguage && student.learningLanguage !== 'English' ? `<div class="tiny muted" style="margin-top:8px">💡 שפת הלימוד הראשית של ${esc(student.username)} היא <b>${esc(student.learningLanguage)}</b>. הבנק הדקדוקי כאן ממוקד באנגלית שיחתית ומשמש כבנק תרגול לשיעורי אנגלית או כהשראה למבנה השיעור.</div>` : ''}

        <div class="row lp-action-bar">
          <button type="button" class="btn sm primary" data-lp-act="roll-warmup">🎲 הגרל 5 שאלות חימום (${esc(studentLevelBucket)})</button>
          <button type="button" class="btn sm ghost" data-lp-act="send-to-ai">🚀 שלח מסומנים ליצירת מסלול AI</button>
          <button type="button" class="btn sm ghost" data-lp-act="copy-plan">📋 העתק מערך שיעור</button>
          <button type="button" class="btn sm ghost" data-lp-act="print-plan">🖨️ הדפסה / PDF</button>
          <button type="button" class="btn sm ghost" data-lp-act="reset-checks">🔄 איפוס סימונים לשיעור חדש</button>
        </div>
      </div>

      ${UI_STATE.warmup?.length ? `<div class="card section lp-warmup-card">
        <div class="row" style="justify-content:space-between;align-items:center">
          <h3>🎲 5 שאלות חימום מוכנות לפתיחת השיעור עם ${esc(student.username)}</h3>
          <div class="row" style="gap:6px">
            <button type="button" class="btn xs ghost" data-lp-act="roll-warmup">🔀 הגרל מחדש</button>
            <button type="button" class="btn xs ghost" data-lp-act="clear-warmup">✕ סגור</button>
          </div>
        </div>
        <div class="lp-q-list" style="margin-top:10px">
          ${UI_STATE.warmup.map((q, idx) => renderQuestionRow(q, saved, `${idx + 1}. ${q.icon} ${q.moduleTitle}`)).join('')}
        </div>
      </div>` : ''}

      <div class="card section">
        <div class="section-head" style="margin-bottom:8px">
          <h3>⏱️ מבנה שיעור מומלץ (45–60 דקות)</h3>
          <span class="tiny muted">סמן/י שלבים שהושלמו במהלך השיעור</span>
        </div>
        <div class="lp-stages-grid">
          ${stages.map((st) => {
            const done = !!saved.stages?.[st.id];
            return `<label class="lp-stage-card ${done ? 'done' : ''}">
              <input type="checkbox" data-lp-stage="${escA(st.id)}" ${done ? 'checked' : ''}>
              <div>
                <div class="row" style="gap:6px;align-items:center"><span class="tag">${esc(st.min)}</span><b>${esc(st.title)}</b></div>
                <div class="tiny muted" style="margin-top:4px">${esc(st.desc)}</div>
              </div>
            </label>`;
          }).join('')}
        </div>
      </div>

      ${readingInfo?.story ? `<div class="card section lp-reading-spotlight">
        <div class="lp-reading-spot-row">
          <div>
            <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
              <span class="tag lime">📖 קטע הקריאה של היום (${readingInfo.index + 1}/8)</span>
              <span class="tag">${esc(readingInfo.tier)}</span>
              ${readingInfo.rotatedToday ? '<span class="tag gold">✨ התחלף אוטומטית להיום!</span>' : ''}
            </div>
            <h3 style="margin:6px 0 2px">${readingInfo.story.icon} <span dir="ltr">${esc(readingInfo.story.title)}</span> — ${esc(readingInfo.story.heTitle)}</h3>
            <div class="tiny muted">${esc(readingInfo.reason)} · מתחלף אוטומטית בכל יום חדש שבו נכנסים למערך של ${esc(student.username)}.</div>
          </div>
          <div class="row no-print" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm primary" data-lp-act="reading-open">📖 פתח קטע קריאה</button>
            <button type="button" class="btn sm ghost" data-lp-act="reading-next">⏭️ קטע הבא</button>
          </div>
        </div>
      </div>` : ''}

      ${interestPack.prompts.length ? `<div class="card section lp-interest-card">
        <h3>✨ שאלות שיחה מותאמות אישית לתחומי העניין של ${esc(student.username)}</h3>
        <div class="lp-interest-list">
          ${interestPack.prompts.map((p) => {
            const done = !!saved.checkedQuestions?.[p.id];
            return `<div class="lp-q-item ${done ? 'done' : ''}">
              <label class="lp-q-check"><input type="checkbox" data-lp-check-q="${escA(p.id)}" ${done ? 'checked' : ''}></label>
              <div class="lp-q-body">
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="tag gold">${esc(p.tag)}</span>
                  <span class="lp-q-en" dir="ltr">${esc(p.q)}</span>
                </div>
                <div class="tiny muted" style="margin-top:3px">${esc(p.he)}</div>
              </div>
              <div class="lp-q-btns">
                <button type="button" class="iconbtn" data-say="${escA(p.q)}" title="השמעת השאלה">🔊</button>
                <button type="button" class="iconbtn" data-copy="${escA(p.q)}" title="העתקת השאלה">📋</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}

      <div class="card section lp-filter-bar no-print">
        <div class="lp-filter-row">
          <div class="seg" style="margin:0;flex-wrap:wrap">
            <button type="button" class="${activeView === 'grammar' ? 'active' : ''}" data-lp-act="set-view" data-view="grammar">📐 לפי נושאים דקדוקיים (${GRAMMAR_MODULES.length})</button>
            <button type="button" class="${activeView === 'reading' ? 'active' : ''}" data-lp-act="set-view" data-view="reading">📖 קטעי קריאה יומיים (8)</button>
            <button type="button" class="${activeView === 'themes' ? 'active' : ''}" data-lp-act="set-view" data-view="themes">💬 נושאי שיחה ופעילויות (${CONVERSATION_THEMES.length})</button>
            ${hasClassic ? `<button type="button" class="${activeView === 'classic' ? 'active' : ''}" data-lp-act="set-view" data-view="classic">🗂️ טבלאות שאלה–תשובה והשלמות</button>` : ''}
          </div>
          ${activeView === 'grammar' ? `<div class="row" style="gap:6px;flex-wrap:wrap">
            <span class="tiny muted">רמת שאלות:</span>
            ${[['all', 'הכל'], ['A1', 'A1 בסיסי'], ['A2', 'A2 ביניים'], ['B1+', 'B1+ אתגר']].map(([val, lbl]) => `<button type="button" class="chip ${UI_STATE.levelFilter === val ? 'active' : ''}" data-lp-act="set-level" data-level="${val}">${lbl}</button>`).join('')}
          </div>` : ''}
        </div>
        ${(activeView === 'grammar' || activeView === 'themes') ? `<div class="lp-filter-row" style="margin-top:8px">
          <input id="admin-lp-search" type="search" class="lp-search-input" value="${escA(UI_STATE.search)}" placeholder="🔎 חיפוש נושא, מילת שאלה, פועל או תבנית (למשל: was, going to, עבר, שעות, should)…" data-lp-input="search">
          ${activeView === 'grammar' ? `<div class="row" style="gap:6px">
            <button type="button" class="btn xs ghost" data-lp-act="expand-all">פתח הכול</button>
            <button type="button" class="btn xs ghost" data-lp-act="collapse-all">כווץ הכול</button>
          </div>` : ''}
        </div>` : ''}
      </div>

      ${activeView === 'reading'
        ? renderReadingTabView(student, readingInfo, saved)
        : activeView === 'classic' && hasClassic
          ? `<div class="lp-classic-wrap">${options.classicSectionsHTML}</div>`
          : activeView === 'themes'
            ? `${renderThemesView(searchQ)}${options.classicActivitiesHTML ? `<div class="section-head" style="margin-top:16px"><h2>🎭 פעילויות שיחה מודרכות נוספות לכיתה</h2></div><div class="grid two">${options.classicActivitiesHTML}</div>` : ''}`
            : renderGrammarModulesView(orderedModules, recIds, saved)}

      <div class="card section">
        <div class="section-head" style="margin-bottom:6px">
          <h3>📝 הערות מורה לשיעור הנוכחי / הבא — ${esc(student.username)}</h3>
          <span class="tiny muted">נשמר אוטומטית לכל תלמיד/ה בנפרד</span>
        </div>
        <textarea id="admin-lp-notes" rows="3" placeholder="כתוב/י כאן דגשים מהשיעור, מילים חדשות שעלו בשיחה, או מה כדאי להמשיך בשיעור הבא…" data-lp-notes="1">${esc(saved.notes || '')}</textarea>
      </div>
    </div>`;
  }

  function resolveDailyReading(student, manualLevelOverride, allowAutoRotate = true) {
    const bankApi = global.LAMDA_ADMIN_READING_BANK;
    if (!bankApi?.READING_BANK || !student?.key) return null;
    const { data: saved } = studentStore(student.key);
    const today = bankApi.israelDateKey();
    const rec = saved.reading || {};
    const evalRes = bankApi.evaluateStudentReadingLevel(student, rec.manualTier || manualLevelOverride || '');
    const tier = bankApi.READING_BANK[evalRes.tier] ? evalRes.tier : 'A1';
    const stories = bankApi.READING_BANK[tier] || [];
    if (!stories.length) return null;

    let idx = Number.isInteger(rec.index) ? ((rec.index % stories.length) + stories.length) % stories.length : 0;
    let rotatedToday = false;

    if (allowAutoRotate) {
      if (!rec.lastVisitDate) {
        updateStudentStore(student.key, (d) => {
          d.reading = { ...(d.reading || {}), index: idx, lastVisitDate: today };
        });
      } else if (rec.lastVisitDate !== today) {
        idx = (idx + 1) % stories.length;
        rotatedToday = true;
        updateStudentStore(student.key, (d) => {
          d.reading = { ...(d.reading || {}), index: idx, lastVisitDate: today, rotatedOn: today };
        });
      } else if (rec.rotatedOn === today) {
        rotatedToday = true;
      }
    }

    return {
      tier,
      manualTier: rec.manualTier || '',
      reason: evalRes.reason,
      autoAdjusted: evalRes.autoAdjusted,
      index: idx,
      stories,
      story: stories[idx],
      today,
      rotatedToday
    };
  }

  function buildReadingPlainText(story) {
    const lines = [
      `### ${story.title}`,
      '',
      ...story.paragraphs.flatMap((p) => [p, '']),
      '### מילים חשובות:',
      ...story.vocab.map((v) => `- ${v.en} = ${v.he}`),
      '',
      '### שאלות להבנה:',
      ...story.questions.map((q, i) => `${i + 1}. ${q.q}`)
    ];
    return lines.join('\n');
  }

  function openReadingPrintView(student, story, info) {
    const html = `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="UTF-8"><title>${esc(story.title)} — ${esc(student.username)}</title>
      <style>
        body{font-family:Heebo,Arial,sans-serif;max-width:780px;margin:24px auto;padding:0 18px;color:#0f172a;line-height:1.65}
        h1{margin:0 0 4px;font-size:1.55rem;direction:ltr;text-align:left}
        .meta{color:#475569;font-size:.88rem;margin-bottom:16px}
        .story{direction:ltr;text-align:left;font-size:1.08rem;border:1px solid #cbd5e1;border-radius:12px;padding:18px 22px;background:#fff}
        .story p{margin:0 0 14px;white-space:pre-line}
        .story p:last-child{margin-bottom:0}
        h2{margin:20px 0 8px;font-size:1.1rem;border-bottom:2px solid #e2e8f0;padding-bottom:4px}
        .vocab{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;font-size:.95rem}
        ol{direction:rtl;text-align:right;padding-right:22px;font-size:1rem}
        ol li{margin-bottom:8px}
        .story p{break-inside:avoid}
      </style></head><body>
      <div class="meta">תלמיד/ה: <b>${esc(student.username)}</b> · רמת קריאה: <b>${esc(info.tier)}</b> · קטע ${info.index + 1} מתוך ${info.stories.length} · ${esc(new Date().toLocaleDateString('he-IL'))}</div>
      <h1>${story.icon} ${esc(story.title)}</h1>
      <div class="story">${story.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <h2>📚 מילים חשובות</h2>
      <div class="vocab">${story.vocab.map((v) => `<div><b dir="ltr">${esc(v.en)}</b> = ${esc(v.he)}</div>`).join('')}</div>
      <h2>❓ שאלות להבנה (בעברית)</h2>
      <ol>${story.questions.map((q, qi) => `<li dir="rtl">${qi + 1}. ${esc(q.q)}</li>`).join('')}</ol>
      <script>window.print();</script>
    </body></html>`;
    const win = global.open('', '_blank', 'width=860,height=760');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  }

  function renderReadingTabView(student, info, saved) {
    if (!info?.story) {
      return '<div class="card section"><p class="small muted">בנק קטעי הקריאה אינו זמין כרגע.</p></div>';
    }
    const { story, stories, index, tier, manualTier, reason, rotatedToday } = info;
    const fullStoryText = story.paragraphs.join('\n\n');
    const showAnswers = !!UI_STATE.showReadingAnswers;

    return `<div class="lp-reading-wrap" id="lp-reading-card">
      <div class="card section">
        <div class="lp-reading-head">
          <div>
            <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
              <span class="tag lime">קטע ${index + 1} מתוך ${stories.length}</span>
              <span class="tag purple">רמת קריאה: ${esc(tier)}</span>
              <span class="tag">${esc(story.focus)}</span>
              ${rotatedToday ? '<span class="tag gold">✨ קטע חדש להיום</span>' : ''}
            </div>
            <h2 class="lp-reading-title" dir="ltr">${story.icon} ${esc(story.title)}</h2>
            <div class="tiny muted">${esc(story.heTitle)} · ${esc(reason)}</div>
          </div>
          <div class="row no-print" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm primary" data-say="${escA(fullStoryText)}">🔊 השמע את כל הקטע</button>
            <button type="button" class="btn sm ghost" data-lp-act="reading-next">⏭️ קטע הבא</button>
            <button type="button" class="btn sm ghost" data-lp-act="reading-copy">📋 העתק קטע</button>
            <button type="button" class="btn sm ghost" data-lp-act="reading-print">🖨️ הדפסת דף קריאה</button>
          </div>
        </div>

        <div class="lp-reading-controls no-print">
          <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
            <span class="tiny muted"><b>8 הקטעים ברמת ${esc(tier)}:</b></span>
            ${stories.map((st, i) => `<button type="button" class="chip ${i === index ? 'active' : ''}" data-lp-act="reading-select" data-idx="${i}" title="${escA(st.title)}">${i + 1}. ${st.icon} ${esc(st.heTitle)}</button>`).join('')}
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px">
            <span class="tiny muted">התאמת רמת קטעים:</span>
            <button type="button" class="chip ${!manualTier ? 'active' : ''}" data-lp-act="reading-tier" data-tier="">🤖 אוטומטי לפי תשובות (${esc(tier)})</button>
            ${['A1', 'A2', 'B1+'].map((t) => `<button type="button" class="chip ${manualTier === t ? 'active' : ''}" data-lp-act="reading-tier" data-tier="${t}">${t}</button>`).join('')}
          </div>
        </div>

        <div class="lp-reading-story" dir="ltr">
          ${story.paragraphs.map((para) => `<div class="lp-reading-para">
            <p>${esc(para)}</p>
            <button type="button" class="iconbtn no-print" data-say="${escA(para)}" title="השמעת פסקה">🔊</button>
          </div>`).join('')}
        </div>

        <div class="lp-reading-section">
          <h3>📚 מילים חשובות (${story.vocab.length})</h3>
          <div class="lp-reading-vocab-grid">
            ${story.vocab.map((v) => `<div class="lp-reading-vocab-item">
              <button type="button" class="iconbtn no-print" data-say="${escA(v.en)}" title="השמעת המילה">🔊</button>
              <b dir="ltr">${esc(v.en)}</b>
              <span class="muted">=</span>
              <span>${esc(v.he)}</span>
            </div>`).join('')}
          </div>
        </div>

        <div class="lp-reading-section">
          <div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <h3 style="margin:0">❓ שאלות להבנה (${story.questions.length})</h3>
            <button type="button" class="btn xs ghost no-print" data-lp-act="reading-toggle-answers">${showAnswers ? '🙈 הסתר תשובות למורה' : '👁️ הצג תשובות למורה'}</button>
          </div>
          <div class="lp-q-list">
            ${story.questions.map((q, qi) => {
              const qid = `rd-${story.id}-${qi}`;
              const done = !!saved.checkedQuestions?.[qid];
              const qIsHe = /[\u0590-\u05FF]/.test(q.q || '');
              const aIsHe = /[\u0590-\u05FF]/.test(q.a || '');
              return `<div class="lp-q-item ${done ? 'done' : ''}">
                <label class="lp-q-check no-print"><input type="checkbox" data-lp-check-q="${escA(qid)}" ${done ? 'checked' : ''}></label>
                <div class="lp-q-body">
                  <div class="lp-q-en" dir="${qIsHe ? 'rtl' : 'ltr'}" style="margin-top:0;text-align:${qIsHe ? 'right' : 'left'}">${qi + 1}. ${esc(q.q)}</div>
                  ${showAnswers ? `<div class="lp-q-model"><span class="tiny muted">תשובה מוצעת:</span> <span dir="${aIsHe ? 'rtl' : 'ltr'}">${esc(q.a)}</span></div>` : ''}
                </div>
                <div class="lp-q-btns no-print">
                  ${qIsHe ? '' : `<button type="button" class="iconbtn" data-say="${escA(q.q)}" title="השמעת השאלה">🔊</button>`}
                  <button type="button" class="iconbtn" data-copy="${escA(q.q)}" title="העתקה">📋</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderQuestionRow(q, saved, extraBadge) {
    const done = !!saved.checkedQuestions?.[q.id];
    const lvlCls = q.level === 'A1' ? 'lime' : q.level === 'A2' ? 'gold' : 'purple';
    return `<div class="lp-q-item ${done ? 'done' : ''}">
      <label class="lp-q-check" title="סמן כתורגל בשיעור"><input type="checkbox" data-lp-check-q="${escA(q.id)}" ${done ? 'checked' : ''}></label>
      <div class="lp-q-body">
        <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
          <span class="tag ${lvlCls}">${esc(q.level)}</span>
          ${extraBadge ? `<span class="tag">${esc(extraBadge)}</span>` : ''}
          <span class="tag">${esc(q.focus)}</span>
        </div>
        <div class="lp-q-en" dir="ltr">${esc(q.q)}</div>
        <div class="lp-q-model"><span class="tiny muted">תבנית תשובה:</span> <span dir="ltr">${esc(q.model)}</span></div>
        ${q.mistake ? `<div class="lp-q-mistake">⚠️ ${esc(q.mistake)}</div>` : ''}
      </div>
      <div class="lp-q-btns">
        <button type="button" class="iconbtn" data-say="${escA(q.q)}" title="השמעת השאלה">🔊</button>
        <button type="button" class="iconbtn" data-copy="${escA(q.q)}" title="העתקת השאלה">📋</button>
      </div>
    </div>`;
  }

  function renderGrammarModulesView(modules, recIds, saved) {
    if (!modules.length) {
      return '<div class="card section"><p class="small muted">לא נמצאו נושאים תואמים לחיפוש. נסה/י מילת חיפוש אחרת.</p></div>';
    }
    return `<div class="lp-modules-stack">
      ${modules.map((mod) => {
        const isRec = recIds.includes(mod.id);
        const isSelected = !!saved.selectedModules?.[mod.id];
        const isOpen = !!UI_STATE.expandedModules[mod.id];
        const filteredQs = UI_STATE.levelFilter === 'all'
          ? mod.questions
          : mod.questions.filter((q) => q.level === UI_STATE.levelFilter);
        const doneInMod = mod.questions.filter((q) => saved.checkedQuestions?.[q.id]).length;

        return `<article class="card section lp-mod-card ${isSelected ? 'selected' : ''} ${isRec ? 'recommended' : ''}" id="lp-mod-${escA(mod.id)}">
          <div class="lp-mod-head">
            <button type="button" class="lp-mod-toggle" data-lp-act="toggle-module" data-mod="${escA(mod.id)}" aria-expanded="${isOpen ? 'true' : 'false'}">
              <span class="lp-mod-ic" aria-hidden="true">${mod.icon}</span>
              <div class="lp-mod-titles">
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <b>${esc(mod.title)}</b>
                  <span class="tiny muted" dir="ltr">${esc(mod.enTitle)}</span>
                </div>
                <div class="tiny muted" style="margin-top:3px">${esc(mod.summary)}</div>
              </div>
              <span class="lp-mod-chev">${isOpen ? '▲' : '▼'}</span>
            </button>
            <div class="lp-mod-meta">
              ${isRec ? '<span class="tag gold">🎯 מומלץ לחיזוק</span>' : ''}
              <span class="tag">${doneInMod}/${mod.questions.length} שאלות</span>
              <button type="button" class="btn xs ${isSelected ? 'primary' : 'ghost'}" data-lp-act="toggle-select-mod" data-mod="${escA(mod.id)}">${isSelected ? '✓ במערך השיעור' : '+ הוסף למערך'}</button>
            </div>
          </div>

          ${isOpen ? `<div class="lp-mod-body">
            <div class="lp-formula-box">
              <div class="tiny" style="font-weight:800;color:var(--cyan);margin-bottom:4px">📌 תבנית הדקדוק לתזכורת מהירה:</div>
              <div class="lp-formula-text" dir="auto">${esc(mod.formula)}</div>
            </div>

            ${mod.table ? `<div class="lp-table-wrap">
              <table class="lp-gram-table">
                <thead><tr>${mod.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${mod.table.rows.map((row) => `<tr>${row.map((cell, ci) => `<td ${ci > 0 ? 'dir="auto"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>` : ''}

            <div class="lp-subhead">
              <b>💬 שאלות שיחה מדורגות (${filteredQs.length})</b>
              <span class="tiny muted">לחיצה על 🔊 משמיעה את השאלה בקול · V מסמן כתורגל</span>
            </div>
            <div class="lp-q-list">
              ${filteredQs.length
                ? filteredQs.map((q) => renderQuestionRow(q, saved)).join('')
                : '<p class="tiny muted">אין שאלות ברמה המסוננת במודול זה — העבר ל"הכל" לצפייה בכל השאלות.</p>'}
            </div>

            <div class="lp-subhead" style="margin-top:14px">
              <b>🎭 נושאי שיחה, משחקי תפקידים וסימולציות (${mod.topics.length})</b>
            </div>
            <div class="lp-topics-grid">
              ${mod.topics.map((t) => `<div class="lp-topic-card">
                <b>${esc(t.title)}</b>
                <p class="tiny muted" style="margin-top:4px">${esc(t.prompt)}</p>
              </div>`).join('')}
            </div>

            ${mod.probes?.length ? `<div class="lp-probes-bar">
              <span class="tiny" style="font-weight:700">⚡ שאלות המשך מהירות לפיתוח שיחה:</span>
              <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:5px">
                ${mod.probes.map((pr) => `<button type="button" class="chip" data-say="${escA(pr)}" title="לחץ להשמעה">🔊 <span dir="ltr">${esc(pr)}</span></button>`).join('')}
              </div>
            </div>` : ''}
          </div>` : ''}
        </article>`;
      }).join('')}
    </div>`;
  }

  function renderThemesView(searchQ) {
    const filtered = CONVERSATION_THEMES.filter((t) => {
      if (!searchQ) return true;
      const hay = [t.title, t.enTitle, t.roleplay, ...t.vocab, ...t.starters].join(' ').toLowerCase();
      return hay.includes(searchQ);
    });
    if (!filtered.length) {
      return '<div class="card section"><p class="small muted">לא נמצאו ערכות שיחה תואמות לחיפוש.</p></div>';
    }
    const modById = Object.fromEntries(GRAMMAR_MODULES.map((m) => [m.id, m]));
    return `<div class="lp-themes-grid">
      ${filtered.map((th) => `<article class="card section lp-theme-card">
        <div class="row" style="gap:8px;align-items:center">
          <span style="font-size:1.55rem" aria-hidden="true">${th.icon}</span>
          <div>
            <b>${esc(th.title)}</b>
            <div class="tiny muted" dir="ltr">${esc(th.enTitle)}</div>
          </div>
        </div>

        <div class="row" style="gap:5px;flex-wrap:wrap;margin-top:10px">
          <span class="tiny muted">דקדוק משולב:</span>
          ${th.grammarTags.map((gid) => {
            const m = modById[gid];
            return m ? `<button type="button" class="chip" data-lp-act="jump-grammar" data-mod="${escA(gid)}">${m.icon} ${esc(m.title.split('(')[0].trim())}</button>` : '';
          }).join('')}
        </div>

        <div class="lp-theme-block">
          <b class="tiny">💬 פתיחי שיחה מוצעים:</b>
          <ul class="lp-theme-starters">
            ${th.starters.map((st) => `<li>
              <span dir="ltr">${esc(st)}</span>
              <button type="button" class="iconbtn" data-say="${escA(st)}" title="השמעה">🔊</button>
            </li>`).join('')}
          </ul>
        </div>

        <div class="lp-theme-block">
          <b class="tiny">🎭 סימולציה / משחק תפקידים:</b>
          <p class="tiny muted" style="margin-top:3px">${esc(th.roleplay)}</p>
        </div>

        <div class="lp-theme-block">
          <b class="tiny">📚 מילות מפתח לשילוב בשיחה:</b>
          <div class="row" style="gap:5px;flex-wrap:wrap;margin-top:5px">
            ${th.vocab.map((w) => `<button type="button" class="tag" data-say="${escA(w)}" dir="ltr" title="לחץ להשמעה">${esc(w)}</button>`).join('')}
          </div>
        </div>
      </article>`).join('')}
    </div>`;
  }

  /* ================= QUICK TOPIC CHIPS FOR CURRICULUM EDITOR ================= */
  const CURRICULUM_QUICK_CHIPS = [
    { label: '+ מילות שאלה (Wh)', text: 'דגש שיחתי על שימוש במילות שאלה (Who, What, Where, When, Why, Which, How much/many/often) ובניית שאלות עם do/does/did.' },
    { label: '+ זמנים, שעות וימים', text: 'דגש על תיאור אירועים בשעות ובימים מדויקים (at/on/in, אמירת שעות כמו half past ו-quarter to, ימי השבוע ומספרים).' },
    { label: '+ הפועל am/is/are', text: 'תרגול מדויק של הפועל To Be (am/is/are + was/were) בחיוב, שלילה ושאלה לתיאור אנשים, רגשות ומקומות.' },
    { label: '+ הווה פשוט (גופים)', text: 'תרגול הטיות פעלים בהווה פשוט לפי גוף ראשון, שני ושלישי יחיד (He/She/It + s/es/ies, do/does/don\'t/doesn\'t).' },
    { label: '+ הווה ממושך (ing)', text: 'הבחנה שיחתית בין הווה ממושך (am/is/are + V-ing למה שקורה עכשיו) לבין הווה פשוט (שגרה).' },
    { label: '+ עבר פשוט (רגילים + יוצאי דופן)', text: 'שליטה בזמן עבר פשוט (Past Simple) — פעלים רגילים (-ed), פעלים יוצאי דופן נפוצים (went, saw, ate, bought, made, took) ו-did/didn\'t + פועל בסיס.' },
    { label: '+ עתיד (will / going to)', text: 'דיבור על תוכניות עתידיות ותחזיות עם am/is/are going to ו-will/won\'t לפי כל הגופים.' },
    { label: '+ שייכות \'s ו-have/has', text: 'שימוש נכון ב-\'s שיוך, כינויי שייכות (my/his/her/our/their) ו-have/has.' },
    { label: '+ תיאור חפצים ואירועים', text: 'תיאור עשיר של חפצים, אנשים ואירועים עם There is/are, a/an/the, to, of ושמות תואר.' },
    { label: '+ מודאלים ובקשות מנומסות', text: 'שימוש שיחתי ב-can, could, should, must, have to ו-would like בסיטואציות יומיומיות.' },
    { label: '+ מילות קישור וסיפור', text: 'חיבור משפטים ודיבור שוטף עם and, but, because, so, when, before, after, if ומילות רצף.' }
  ];

  function renderCurriculumQuickChipsHTML() {
    return `<div class="lp-editor-chips" aria-label="הוספת נושאי דקדוק ושיחה מהירה">
      <div class="tiny muted" style="margin-bottom:5px">⚡ הוספה מהירה של נושאי תרגול שיחתיים ודקדוקיים לפרומפט:</div>
      <div class="row" style="gap:5px;flex-wrap:wrap">
        ${CURRICULUM_QUICK_CHIPS.map((c, idx) => `<button type="button" class="chip" data-lp-add-prompt="${idx}">${esc(c.label)}</button>`).join('')}
      </div>
    </div>`;
  }

  /* ================= INTERACTION HANDLERS ================= */
  function openForStudent(studentKey, rerender) {
    if (studentKey) UI_STATE.studentKey = studentKey;
    UI_STATE.warmup = null;
    if (typeof rerender === 'function') rerender();
  }

  function handleAction(el, students, helpers) {
    const act = el.dataset.lpAct;
    const student = (students || []).find((s) => s.key === UI_STATE.studentKey) || students?.[0];
    if (!act) return false;

    if (act === 'select-student') {
      UI_STATE.studentKey = el.dataset.key || el.value || UI_STATE.studentKey;
      UI_STATE.warmup = null;
      UI_STATE.expandedModules = {};
      helpers.onSelectStudent?.(UI_STATE.studentKey);
      helpers.render();
      return true;
    }
    if (act === 'set-view') {
      const v = el.dataset.view;
      UI_STATE.viewMode = v === 'themes' ? 'themes' : v === 'classic' ? 'classic' : v === 'reading' ? 'reading' : 'grammar';
      helpers.render();
      return true;
    }
    if (act === 'set-level') {
      UI_STATE.levelFilter = el.dataset.level || 'all';
      helpers.render();
      return true;
    }
    if (act === 'toggle-module') {
      const id = el.dataset.mod;
      if (id) UI_STATE.expandedModules[id] = !UI_STATE.expandedModules[id];
      helpers.render();
      return true;
    }
    if (act === 'expand-all') {
      GRAMMAR_MODULES.forEach((m) => { UI_STATE.expandedModules[m.id] = true; });
      helpers.render();
      return true;
    }
    if (act === 'collapse-all') {
      UI_STATE.expandedModules = {};
      helpers.render();
      return true;
    }
    if (act === 'jump-grammar') {
      const id = el.dataset.mod;
      if (id) {
        UI_STATE.viewMode = 'grammar';
        UI_STATE.search = '';
        UI_STATE.expandedModules[id] = true;
        helpers.render();
        setTimeout(() => {
          document.getElementById(`lp-mod-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
      return true;
    }
    if (!student) return false;

    if (act === 'reading-open') {
      UI_STATE.viewMode = 'reading';
      helpers.render();
      setTimeout(() => {
        document.getElementById('lp-reading-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return true;
    }
    if (act === 'reading-select') {
      const idx = Math.max(0, Math.min(7, Number(el.dataset.idx) || 0));
      const today = global.LAMDA_ADMIN_READING_BANK?.israelDateKey?.() || new Date().toISOString().slice(0, 10);
      updateStudentStore(student.key, (d) => {
        d.reading = { ...(d.reading || {}), index: idx, lastVisitDate: today };
      });
      helpers.render();
      return true;
    }
    if (act === 'reading-next') {
      const today = global.LAMDA_ADMIN_READING_BANK?.israelDateKey?.() || new Date().toISOString().slice(0, 10);
      updateStudentStore(student.key, (d) => {
        const cur = Number(d.reading?.index) || 0;
        d.reading = { ...(d.reading || {}), index: (cur + 1) % 8, lastVisitDate: today };
      });
      helpers.toast?.('עברת לקטע הקריאה הבא ✓');
      helpers.render();
      return true;
    }
    if (act === 'reading-tier') {
      const tier = el.dataset.tier || '';
      const today = global.LAMDA_ADMIN_READING_BANK?.israelDateKey?.() || new Date().toISOString().slice(0, 10);
      updateStudentStore(student.key, (d) => {
        d.reading = { ...(d.reading || {}), manualTier: tier, lastVisitDate: today };
      });
      helpers.render();
      return true;
    }
    if (act === 'reading-toggle-answers') {
      UI_STATE.showReadingAnswers = !UI_STATE.showReadingAnswers;
      helpers.render();
      return true;
    }
    if (act === 'reading-copy') {
      const info = resolveDailyReading(student, null, false);
      if (info?.story) {
        const txt = buildReadingPlainText(info.story);
        navigator.clipboard?.writeText(txt).then(
          () => helpers.toast?.(`קטע הקריאה "${info.story.title}" הועתק ללוח ✓`),
          () => helpers.toast?.('לא ניתן להעתיק אוטומטית בדפדפן זה')
        );
      }
      return true;
    }
    if (act === 'reading-print') {
      const info = resolveDailyReading(student, null, false);
      if (info?.story) openReadingPrintView(student, info.story, info);
      return true;
    }

    if (act === 'toggle-select-mod') {
      const id = el.dataset.mod;
      updateStudentStore(student.key, (d) => {
        d.selectedModules = d.selectedModules || {};
        d.selectedModules[id] = !d.selectedModules[id];
      });
      helpers.render();
      return true;
    }
    if (act === 'roll-warmup') {
      UI_STATE.warmup = pickWarmup(student);
      helpers.render();
      return true;
    }
    if (act === 'clear-warmup') {
      UI_STATE.warmup = null;
      helpers.render();
      return true;
    }
    if (act === 'reset-checks') {
      updateStudentStore(student.key, (d) => {
        d.checkedQuestions = {};
        d.stages = {};
      });
      helpers.toast?.(`הסימונים אופסו לשיעור חדש עבור ${student.username} ✓`);
      helpers.render();
      return true;
    }
    if (act === 'copy-plan') {
      const { data: saved } = studentStore(student.key);
      const txt = buildPlainTextExport(student, saved);
      navigator.clipboard?.writeText(txt).then(
        () => helpers.toast?.('מערך השיעור הועתק ללוח ✓'),
        () => helpers.toast?.('לא ניתן להעתיק אוטומטית בדפדפן זה')
      );
      return true;
    }
    if (act === 'print-plan') {
      const { data: saved } = studentStore(student.key);
      openPrintView(student, saved);
      return true;
    }
    if (act === 'send-to-ai') {
      const { data: saved } = studentStore(student.key);
      const prompt = buildPromptFromLessonPlan(student, saved);
      helpers.openCurriculumEditor?.(student.key, 'הנושאים מהמערך הוכנסו אוטומטית לפרומפט — אפשר לערוך וליצור מסלול מותאם!', prompt, 'next');
      return true;
    }
    return false;
  }

  function handleChange(target, students, helpers) {
    if (!target) return false;
    if (target.dataset?.lpChange === 'select-student') {
      UI_STATE.studentKey = target.value;
      UI_STATE.warmup = null;
      UI_STATE.expandedModules = {};
      helpers.onSelectStudent?.(UI_STATE.studentKey);
      helpers.render();
      return true;
    }
    const student = (students || []).find((s) => s.key === UI_STATE.studentKey) || students?.[0];
    if (!student) return false;

    if (target.dataset?.lpCheckQ) {
      const qid = target.dataset.lpCheckQ;
      updateStudentStore(student.key, (d) => {
        d.checkedQuestions = d.checkedQuestions || {};
        d.checkedQuestions[qid] = !!target.checked;
      });
      helpers.render();
      return true;
    }
    if (target.dataset?.lpStage) {
      const sid = target.dataset.lpStage;
      updateStudentStore(student.key, (d) => {
        d.stages = d.stages || {};
        d.stages[sid] = !!target.checked;
      });
      helpers.render();
      return true;
    }
    return false;
  }

  function handleInput(target, students, helpers) {
    if (!target) return false;
    if (target.dataset?.lpInput === 'search') {
      UI_STATE.search = target.value || '';
      const pos = target.selectionStart;
      helpers.render();
      const el = document.getElementById('admin-lp-search');
      if (el) {
        el.focus();
        if (typeof pos === 'number') el.setSelectionRange(pos, pos);
      }
      return true;
    }
    if (target.dataset?.lpNotes) {
      const student = (students || []).find((s) => s.key === UI_STATE.studentKey) || students?.[0];
      if (student) {
        updateStudentStore(student.key, (d) => { d.notes = target.value || ''; });
      }
      return true;
    }
    return false;
  }

  function handleQuickPromptChip(idx) {
    const item = CURRICULUM_QUICK_CHIPS[Number(idx)];
    const ta = document.getElementById('curriculum-prompt');
    if (!item || !ta) return false;
    const cur = ta.value.trim();
    if (!cur.includes(item.text)) {
      ta.value = cur ? `${cur}\n• ${item.text}` : `• ${item.text}`;
    }
    ta.focus();
    return true;
  }

  global.LAMDA_ADMIN_LESSON_PLAN = {
    GRAMMAR_MODULES,
    CONVERSATION_THEMES,
    CURRICULUM_QUICK_CHIPS,
    renderAdminLessonPlan,
    renderCurriculumQuickChipsHTML,
    openForStudent,
    handleAction,
    handleChange,
    handleInput,
    handleQuickPromptChip,
    recommendedModuleIdsFor,
    buildPromptFromLessonPlan
  };
})(typeof window !== 'undefined' ? window : globalThis);
