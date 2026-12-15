/* Lamdaa — Curated Daily-Rotating Reading Bank for Admin Lesson Plans
   8 educational reading passages per CEFR tier (A1, A2, B1+ = 24 passages).
   Every passage is based on real facts from science, nature, history and psychology,
   with key vocabulary in Hebrew and comprehension questions in Hebrew.
   Rotates daily per student after visiting their lesson plan and calibrates to
   the student's actual app performance. */
(function (global) {
  'use strict';

  const READING_BANK = {
    A1: [
      {
        id: 'a1-1',
        title: 'The Sun and the Moon',
        heTitle: 'השמש והירח',
        icon: '☀️',
        focus: 'הווה פשוט · is / has / gives · מדע בסיסי',
        paragraphs: [
          'The Sun is a big star.\nIt is very hot and bright.\nThe Sun gives us light and heat every day.',
          'The Earth goes around the Sun.\nOne year is 365 days.\nThe Sun is very far from us.\nIts light takes about eight minutes to reach the Earth.',
          'The Moon is smaller than the Earth.\nThe Moon has no light of its own.\nIt looks bright because it reflects light from the Sun.',
          'At night we can see the Moon and many stars.\nThe Moon moves around the Earth.\nIt takes about 27 days to go around the Earth once.'
        ],
        vocab: [
          { en: 'star', he: 'כוכב' },
          { en: 'hot', he: 'חם' },
          { en: 'light', he: 'אור' },
          { en: 'Earth', he: 'כדור הארץ' },
          { en: 'reflects', he: 'מחזיר (אור)' },
          { en: 'far', he: 'רחוק' }
        ],
        questions: [
          { q: 'מה השמש נותנת לנו כל יום?', a: 'אור וחום.' },
          { q: 'למה הירח נראה בוהק?', a: 'כי הוא מחזיר אור מהשמש.' },
          { q: 'כמה זמן לוקח לירח להקיף את כדור הארץ?', a: 'בערך 27 ימים.' }
        ]
      },
      {
        id: 'a1-2',
        title: 'Bees and Flowers',
        heTitle: 'דבורים ופרחים',
        icon: '🐝',
        focus: 'הווה פשוט · can / help + פועל · טבע',
        paragraphs: [
          'Bees are small insects.\nThey live in a big family called a hive.\nA hive can have many thousands of bees.',
          'Bees love flowers.\nThey fly from flower to flower.\nThey take sweet juice from the flowers.\nThis juice is called nectar.',
          'When a bee visits a flower, it moves pollen.\nThis helps the flower make new seeds and fruit.\nThis job is called pollination.',
          'Bees are very important for people too.\nMany fruits and vegetables need pollination.\nWithout bees, we would have much less food.'
        ],
        vocab: [
          { en: 'bees', he: 'דבורים' },
          { en: 'insects', he: 'חרקים' },
          { en: 'hive', he: 'כוורת' },
          { en: 'nectar', he: 'צוף' },
          { en: 'pollen', he: 'אבקה' },
          { en: 'important', he: 'חשוב' }
        ],
        questions: [
          { q: 'איפה דבורים חיות?', a: 'בכוורת.' },
          { q: 'מה זה pollination?', a: 'העברת אבקה מפרח לפרח, שעוזרת לפרח ליצור זרעים ופירות.' },
          { q: 'למה דבורים חשובות לאנשים?', a: 'כי פירות וירקות רבים צריכים האבקה, ובלעדיהן יהיה לנו הרבה פחות אוכל.' }
        ]
      },
      {
        id: 'a1-3',
        title: 'The Journey of Water',
        heTitle: 'המסע של המים',
        icon: '💧',
        focus: 'הווה פשוט · תהליך · טבע',
        paragraphs: [
          'Water is everywhere on Earth.\nIt is in rivers, lakes and oceans.\nMost of the water on Earth is salty ocean water.',
          'The Sun heats the water.\nSome water goes up into the air as gas.\nThis is called evaporation.',
          'High in the sky, the gas gets cold.\nIt turns into small drops of water.\nThe drops make clouds.\nThis is called condensation.',
          'When the drops get heavy, they fall down.\nThey fall as rain or snow.\nThis is called precipitation.\nThen the water goes back to rivers and the sea. The circle starts again.'
        ],
        vocab: [
          { en: 'oceans', he: 'אוקיינוסים' },
          { en: 'heats', he: 'מחמם' },
          { en: 'gas', he: 'גז' },
          { en: 'drops', he: 'טיפות' },
          { en: 'clouds', he: 'עננים' },
          { en: 'rain', he: 'גשם' }
        ],
        questions: [
          { q: 'רוב המים בכדור הארץ הם מים מתוקים או מלוחים?', a: 'מלוחים — הם באוקיינוסים.' },
          { q: 'מה קורה למים כשהשמש מחממת אותם?', a: 'הם עולים לאוויר כגז (התאדות).' },
          { q: 'מה יוצר את העננים?', a: 'טיפות מים קטנות שנוצרות כשהגז מתקרר גבוה בשמיים.' }
        ]
      },
      {
        id: 'a1-4',
        title: 'The First Airplane',
        heTitle: 'המטוס הראשון',
        icon: '✈️',
        focus: 'עבר פשוט · היה / היו · היסטוריה',
        paragraphs: [
          'Long ago, people only dreamed about flying.\nThey watched birds and wanted to fly too.',
          'Two brothers from America, Orville and Wilbur Wright, built a flying machine.\nThey tested it again and again.\nThey learned from every mistake.',
          'On December 17, 1903, their airplane flew in the air.\nThe first flight was very short.\nIt lasted only 12 seconds.',
          'People watched and were very excited.\nThe Wright brothers showed the world that flying was possible.\nToday, planes carry millions of people every day.'
        ],
        vocab: [
          { en: 'dreamed', he: 'חלמו' },
          { en: 'built', he: 'בנו' },
          { en: 'tested', he: 'בדקו / ניסו' },
          { en: 'flight', he: 'טיסה' },
          { en: 'short', he: 'קצר' },
          { en: 'possible', he: 'אפשרי' }
        ],
        questions: [
          { q: 'מי בנה את המטוס הראשון?', a: 'האחים אורוויל ווילבר רייט.' },
          { q: 'כמה זמן נמשכה הטיסה הראשונה?', a: 'רק 12 שניות.' },
          { q: 'מה האחים הראו לעולם?', a: 'שטיסה אפשרית.' }
        ]
      },
      {
        id: 'a1-5',
        title: 'Why Do We Yawn?',
        heTitle: 'למה אנחנו מפהקים?',
        icon: '🥱',
        focus: 'הווה פשוט · feel / think · מדע ופסיכולוגיה',
        paragraphs: [
          'Everyone yawns sometimes.\nWe yawn when we are tired or bored.\nWe also yawn when we wake up in the morning.',
          'Yawning is contagious.\nWhen you see a friend yawn, you often yawn too.\nScientists think this happens because our brains copy other people.',
          'Why do we yawn?\nOne idea is that a yawn helps cool the brain.\nAnother idea is that it helps us stay awake.\nScientists are still studying this question.'
        ],
        vocab: [
          { en: 'yawn', he: 'לפהק' },
          { en: 'tired', he: 'עייף/ה' },
          { en: 'bored', he: 'משועמם/ת' },
          { en: 'contagious', he: 'מידבק / מדבק' },
          { en: 'scientists', he: 'מדענים' },
          { en: 'awake', he: 'ער/ה' }
        ],
        questions: [
          { q: 'מתי אנחנו בדרך כלל מפהקים?', a: 'כשאנחנו עייפים, משועממים או מתעוררים בבוקר.' },
          { q: 'מה קורה כשאנחנו רואים חבר מפהק?', a: 'גם אנחנו לפעמים מפהקים, כי פיהוק מידבק.' },
          { q: 'האם המדענים יודעים בוודאות למה אנחנו מפהקים?', a: 'לא. יש כמה רעיונות, למשל קירור המוח, אבל הם עוד חוקרים.' }
        ]
      },
      {
        id: 'a1-6',
        title: 'The Great Wall of China',
        heTitle: 'החומה הגדולה של סין',
        icon: '🏯',
        focus: 'עבר פשוט + הווה · מספרים · היסטוריה',
        paragraphs: [
          'The Great Wall of China is one of the biggest buildings in the world.\nIt is in the north of China.',
          'People started to build it more than 2,000 years ago.\nMany workers built it from stone and earth.\nThe most famous parts are from the Ming dynasty, about 500 years ago.',
          'The wall is very long.\nIt goes up and down over mountains and deserts.\nAll the different parts together are about 21,000 kilometers long.',
          'Some people say you can see the wall from space.\nBut astronauts say this is not really true.\nThe wall is amazing — but it is not that easy to see from far away!'
        ],
        vocab: [
          { en: 'wall', he: 'חומה' },
          { en: 'build', he: 'לבנות' },
          { en: 'workers', he: 'עובדים' },
          { en: 'stone', he: 'אבן' },
          { en: 'long', he: 'ארוך' },
          { en: 'astronauts', he: 'אסטרונאוטים' }
        ],
        questions: [
          { q: 'מתי אנשים התחילו לבנות את החומה?', a: 'לפני יותר מ-2,000 שנה.' },
          { q: 'מאיזה חומרים בנו את החומה?', a: 'מאבן ומאדמה.' },
          { q: 'האם אפשר לראות את החומה מהחלל?', a: 'אסטרונאוטים אומרים שזה לא באמת נכון.' }
        ]
      },
      {
        id: 'a1-7',
        title: 'Elephants Never Forget',
        heTitle: 'פילים זוכרים הכל',
        icon: '🐘',
        focus: 'הווה פשוט · can / have · טבע',
        paragraphs: [
          'Elephants are the biggest animals on land.\nThey live in Africa and Asia.\nThey can live for 60 or 70 years.',
          'Elephants have very good memory.\nThey remember the places where they find water.\nThey also remember their family and their friends.',
          'Elephants live in big family groups.\nThe old females often lead the group.\nThey help the young elephants find food and stay safe.',
          'Elephants also show feelings.\nThey use their trunks to touch each other.\nWhen a friend dies, elephants sometimes stay near the body for a long time.'
        ],
        vocab: [
          { en: 'elephants', he: 'פילים' },
          { en: 'memory', he: 'זיכרון' },
          { en: 'remember', he: 'לזכור' },
          { en: 'family', he: 'משפחה' },
          { en: 'trunks', he: 'חדקים' },
          { en: 'feelings', he: 'רגשות' }
        ],
        questions: [
          { q: 'איפה פילים חיים?', a: 'באפריקה ובאסיה.' },
          { q: 'מה פילים זוכרים טוב?', a: 'מקומות עם מים, את המשפחה ואת החברים שלהם.' },
          { q: 'איך פילים נוגעים זה בזה?', a: 'בעזרת החדק.' }
        ]
      },
      {
        id: 'a1-8',
        title: 'Why Sleep Is Important',
        heTitle: 'למה שינה חשובה',
        icon: '😴',
        focus: 'הווה פשוט · need / helps · מדע ופסיכולוגיה',
        paragraphs: [
          'Sleep is very important for our body and our brain.\nChildren need about 9 to 12 hours of sleep every night.\nAdults need about 7 to 9 hours.',
          'When we sleep, our body rests.\nOur brain is still busy.\nIt puts new information into our memory.',
          'Students who sleep well usually remember more in class.\nThey also feel happier and have more energy.',
          'So before a test, sleep is as important as studying!\nTry to go to bed at the same time every night.\nYour brain will thank you.'
        ],
        vocab: [
          { en: 'sleep', he: 'שינה' },
          { en: 'body', he: 'גוף' },
          { en: 'brain', he: 'מוח' },
          { en: 'memory', he: 'זיכרון' },
          { en: 'energy', he: 'אנרגיה' },
          { en: 'test', he: 'מבחן' }
        ],
        questions: [
          { q: 'כמה שעות שינה צריכים ילדים?', a: 'בערך 9 עד 12 שעות.' },
          { q: 'מה המוח עושה בזמן שאנחנו ישנים?', a: 'הוא שם מידע חדש בזיכרון.' },
          { q: 'לפי הקטע, מה חשוב לפני מבחן?', a: 'גם שינה וגם לימודים.' }
        ]
      }
    ],

    A2: [
      {
        id: 'a2-1',
        title: 'The Octopus and Its Three Hearts',
        heTitle: 'התמנון ושלושת הלבבות שלו',
        icon: '🐙',
        focus: 'הווה פשוט ·can / has · טבע',
        paragraphs: [
          'The octopus is one of the most surprising animals in the sea.\nIt has eight arms, and each arm has hundreds of suckers that can taste things!',
          'An octopus has three hearts.\nTwo hearts push blood to its gills, and the third heart sends blood to the rest of its body.\nIts blood is blue, not red.',
          'Octopuses are very intelligent.\nThey can open jars, solve puzzles and remember what they learned.\nIn experiments, some octopuses even recognised different people.',
          'An octopus can also change its colour in less than a second.\nSpecial cells in its skin help it hide from enemies and disappear into the rocks.'
        ],
        vocab: [
          { en: 'surprising', he: 'מפתיע' },
          { en: 'suckers', he: 'כפות יניקה' },
          { en: 'hearts', he: 'לבבות' },
          { en: 'intelligent', he: 'אינטליגנטי / חכם' },
          { en: 'puzzles', he: 'חידות' },
          { en: 'recognised', he: 'זיהה' },
          { en: 'hide', he: 'להסתתר' }
        ],
        questions: [
          { q: 'כמה לבבות יש לתמנון ולמה צבע הדם שלו?', a: 'שלושה לבבות, והדם שלו כחול.' },
          { q: 'כיצד התמנון מראה שהוא חכם?', a: 'הוא פותח צנצנות, פותר חידות וזוכר מה למד.' },
          { q: 'מה עוזר לתמנון להתחבא מאויבים?', a: 'יכולתו לשנות צבע תוך פחות משנייה בעזרת תאים מיוחדים בעורו.' },
          { q: 'מה מיוחד בזרועות התמנון?', a: 'יש בהן כפות יניקה שיכולות לטעום.' }
        ]
      },
      {
        id: 'a2-2',
        title: 'The Library of Alexandria',
        heTitle: 'הספרייה של אלכסנדריה',
        icon: '📜',
        focus: 'עבר פשוט · was / were · היסטוריה',
        paragraphs: [
          'More than 2,000 years ago, the city of Alexandria in Egypt was a centre of learning.\nIts famous library tried to collect every book in the world.',
          'The books in that time were papyrus scrolls.\nScholars copied them by hand, and they also translated texts from Greek, Egyptian and other languages.\nThousands of students came to study astronomy, medicine and mathematics.',
          'The library did not last forever.\nOver the centuries, wars and fires damaged parts of it, and papyrus breaks down over time.\nHistorians believe that it disappeared slowly rather than in one single night.',
          'Even today, the story of the Library of Alexandria reminds us how important it is to protect knowledge.'
        ],
        vocab: [
          { en: 'centre', he: 'מרכז' },
          { en: 'collect', he: 'לאסוף' },
          { en: 'scrolls', he: 'מגילות' },
          { en: 'scholars', he: 'מלומדים / חוקרים' },
          { en: 'damaged', he: 'פגעו / הזיקו' },
          { en: 'disappeared', he: 'נעלמה' },
          { en: 'knowledge', he: 'ידע' }
        ],
        questions: [
          { q: 'מה ניסתה הספרייה של אלכסנדריה לעשות?', a: 'לאסוף כל ספר בעולם.' },
          { q: 'באיזה חומר היו הספרים نوشובים?', a: 'על מגילות פפירוס.' },
          { q: 'האם הספרייה נשרפה בלילה אחד?', a: 'לא. לפי ההיסטוריונים היא נעלמה לאט במשך מאות שנים בגלל מלחמות, שריפות ושיני הזמן.' },
          { q: 'אילו נושאים למדו בספרייה?', a: 'אסטרונומיה, רפואה ומתמטיקה.' }
        ]
      },
      {
        id: 'a2-3',
        title: 'How Sleep Builds Memory',
        heTitle: 'איך שינה בונה זיכרון',
        icon: '🧠',
        focus: 'עבר פשוט + עתיד · מדע ופסיכולוגיה',
        paragraphs: [
          'Have you ever studied hard for a test and then forgotten everything the next day?\nScientists say that sleep plays a big role in memory.',
          'During the night, the brain repeats information from the day.\nMemories move from a small area called the hippocampus to other parts of the brain for long-term storage.\nThis process is called memory consolidation.',
          'In experiments, students who slept after learning new words remembered more of them the next morning than students who stayed awake all night.\nEven a short nap can help.',
          'The lesson is simple: do not study all night before an exam.\nStudy a little every day, and then get a good night\'s sleep.'
        ],
        vocab: [
          { en: 'forgotten', he: 'שכח' },
          { en: 'role', he: 'תפקיד' },
          { en: 'repeats', he: 'חוזר על' },
          { en: 'storage', he: 'אחסון' },
          { en: 'experiments', he: 'ניסויים' },
          { en: 'stayed awake', he: 'נשארו ערים' },
          { en: 'nap', he: 'תנומה' }
        ],
        questions: [
          { q: 'מה קורה לזיכרונות בזמן השינה?', a: 'המוח חוזר על המידע ומעביר אותו לאחסון לטווח ארוך.' },
          { q: 'מה הראו הניסויים עם מילים חדשות?', a: 'תלמידים שישנו אחרי הלמידה זכרו יותר מילים למחרת.' },
          { q: 'למה לא כדאי ללמוד כל הלילה לפני מבחן?', a: 'כי שינה חשובה לזיכרון, ועדיף ללמוד קצת כל יום ולישון טוב.' },
          { q: 'מהי "התגבשות זיכרון" (memory consolidation)?', a: 'התהליך שבו המוח מחזק זיכרונות ומעביר אותם לאחסון ארוך טווח במהלך השינה.' }
        ]
      },
      {
        id: 'a2-4',
        title: 'Water on Mars',
        heTitle: 'מים על מאדים',
        icon: '🔴',
        focus: 'הווה פשוט + עבר · מדע',
        paragraphs: [
          'Mars is the fourth planet from the Sun.\nIt is called the "Red Planet" because its soil contains a lot of iron oxide, which is red.',
          'Today Mars is cold and dry.\nBut scientists have found strong evidence that water once flowed there.\nImages from spaceships show ancient river valleys and lake beds.',
          'There is also ice at the north and south poles of Mars, and some ice may be frozen under the ground.\nThe atmosphere of Mars is very thin, so liquid water cannot stay on the surface for long today.',
          'Several robots and rovers are exploring Mars right now.\nThey are looking for signs of ancient life and helping scientists plan future human missions.'
        ],
        vocab: [
          { en: 'soil', he: 'אדמה' },
          { en: 'evidence', he: 'עדויות' },
          { en: 'flowed', he: 'זרמו' },
          { en: 'valleys', he: 'עמקים' },
          { en: 'atmosphere', he: 'אטמוספרה' },
          { en: 'surface', he: 'פני השטח' },
          { en: 'missions', he: 'משימות' }
        ],
        questions: [
          { q: 'למה מאדים נקרא "הכוכב האדום"?', a: 'כי באדמה שלו יש הרבה תחמוצת ברזל, שהיא אדומה.' },
          { q: 'איזו עדות מצביעה על מים זורמים בעבר במאדים?', a: 'עמקי נהרות ואגמים עתיקים בתמונות של חלליות.' },
          { q: 'למה מים נוזליים לא נשארים היום על פני מאדים?', a: 'כי האטמוספרה דקה מאוד והכוכב קר ויבש.' },
          { q: 'מה מחפשים הרוברים במאדים?', a: 'סימנים לחיים עתיקים, ומידע לתכנון משימות אנושיות בעתיד.' }
        ]
      },
      {
        id: 'a2-5',
        title: 'Galileo and the Telescope',
        heTitle: 'גלילאו והטלסקופ',
        icon: '🔭',
        focus: 'עבר פשוט · was / could · היסטוריה של המדע',
        paragraphs: [
          'Galileo Galilei was an Italian scientist who lived about 400 years ago.\nIn 1609, he heard about a new invention called the telescope and built a better one himself.',
          'When Galileo looked at the night sky, he saw things nobody had seen before.\nHe discovered four large moons around Jupiter.\nHe also saw mountains on the Moon and many stars that were invisible to the eye.',
          'These discoveries supported the idea that the Earth moves around the Sun.\nAt that time, many people believed the opposite.',
          'Galileo\'s ideas caused a big argument with the Church.\nHe had to defend his work, and in 1633 he was put under house arrest.\nToday, scientists call him one of the fathers of modern science.'
        ],
        vocab: [
          { en: 'invention', he: 'המצאה' },
          { en: 'telescope', he: 'טלסקופ' },
          { en: 'discovered', he: 'גילה' },
          { en: 'invisible', he: 'בלתי נראה' },
          { en: 'supported', he: 'תמכו ב־' },
          { en: 'argument', he: 'ויכוח' },
          { en: 'house arrest', he: 'מעצר בית' }
        ],
        questions: [
          { q: 'מה גלילאו בנה בשנת 1609?', a: 'טלסקופ משופר בעצמו.' },
          { q: 'אילו תגליות עשה גלילאו בשמיים?', a: 'ארבעה ירחים גדולים של צדק, הרים על הירח וכוכבים רבים שלא נראו בעין.' },
          { q: 'איזה רעיון תמכו בו התגליות שלו?', a: 'שכדור הארץ נע סביב השמש.' },
          { q: 'מה קרה לגלילאו בגלל הוויכוח עם הכנסייה?', a: 'בשנת 1633 הוא הושם במעצר בית.' }
        ]
      },
      {
        id: 'a2-6',
        title: 'The Bystander Effect',
        heTitle: 'אפקט הצופה מהצד',
        icon: '👀',
        focus: 'עבר פשוט + הווה · פסיכולוגיה',
        paragraphs: [
          'Imagine that a person falls down in a busy street.\nWill someone help quickly if there are many people around?',
          'In 1968, psychologists John Darley and Bibb Latané did an experiment to answer this question.\nStudents heard a person asking for help over an intercom.\nWhen the students thought they were the only listener, most of them helped fast.\nWhen they believed that many other students were listening, they helped much more slowly — and some did not help at all.',
          'The researchers called this the bystander effect.\nThey explained it with a concept called "diffusion of responsibility": when many people are present, each person feels less personally responsible.',
          'The lesson is practical: if you ever need help in a crowd, point at one person and say, "You, please call for help!"\nThis makes it clear who is responsible.'
        ],
        vocab: [
          { en: 'crowd', he: 'קהל / המון' },
          { en: 'experiment', he: 'ניסוי' },
          { en: 'intercom', he: 'אינטרקום' },
          { en: 'listener', he: 'מאזין' },
          { en: 'bystander', he: 'צופה מהצד / עובר אורח' },
          { en: 'responsibility', he: 'אחריות' },
          { en: 'practical', he: 'מעשי' }
        ],
        questions: [
          { q: 'מהי שאלת המחקר של דרלי ולטנה?', a: 'האם אנשים עוזרים מהר יותר כשיש הרבה אנשים סביבם.' },
          { q: 'מה קרה כשתלמידים חשבו שרבים אחרים שומעים?', a: 'הם עזרו לאט יותר, וחלקם לא עזרו בכלל.' },
          { q: 'מהי "פיזור אחריות"?', a: 'כשהרבה אנשים נוכחים, כל אחד מרגיש פחות אחראי אישית.' },
          { q: 'מה הטיפ המעשי של החוקרים?', a: 'לפנות לאדם אחד ספציפי ולבקש ממנו לעזור.' }
        ]
      },
      {
        id: 'a2-7',
        title: 'The Amazing Axolotl',
        heTitle: 'האקסולוטל המדהים',
        icon: '🦎',
        focus: 'הווה פשוט · can · טבע',
        paragraphs: [
          'The axolotl is a small amphibian that lives only in the lakes near Mexico City.\nIt looks like a smiling fish with four legs and six feathery gills on its head.',
          'The most amazing thing about the axolotl is its ability to regenerate.\nIf it loses a leg or a part of its heart, it can grow a new one — without a scar.',
          'Scientists study axolotls carefully because this ability could help people in medicine one day.\nHowever, wild axolotls are in danger.\nCity growth and pollution have destroyed much of their natural habitat.',
          'Today, many axolotls live in laboratories and aquariums, and conservation projects are trying to protect the remaining wild population.'
        ],
        vocab: [
          { en: 'amphibian', he: 'דו-חי' },
          { en: 'gills', he: 'זימים' },
          { en: 'regenerate', he: 'לחדש / לגדל מחדש' },
          { en: 'scar', he: 'צלקת' },
          { en: 'pollution', he: 'זיהום' },
          { en: 'habitat', he: 'בית גידול' },
          { en: 'conservation', he: 'שימור' }
        ],
        questions: [
          { q: 'איפה האקסולוטל חי בטבע?', a: 'באגמים ליד מקסיקו סיטי.' },
          { q: 'מה היכולת המיוחדת של האקסולוטל?', a: 'הוא יכול לגדל מחדש איברים שאבד, בלי צלקת.' },
          { q: 'למה חוקרים מתעניינים בו?', a: 'כי היכולת הזו עשויה לעזור לרפואה בעתיד.' },
          { q: 'מה מסכן את האקסולוטלים בטבע?', a: 'גדילה של העיר וזיהום שפוגעים בבית הגידול שלהם.' }
        ]
      },
      {
        id: 'a2-8',
        title: 'The Silk Road',
        heTitle: 'דרך המשי',
        icon: '🐪',
        focus: 'עבר פשוט · was / were · היסטוריה',
        paragraphs: [
          'For more than 1,500 years, a network of trade roads connected China with the Middle East and Europe.\nLater, people called it the Silk Road.',
          'Merchants travelled by camel across deserts and mountains.\nThey bought silk, spices, paper and glass from faraway places and sold them for high prices.\nThe trip was long and dangerous, so they often travelled in large groups.',
          'The Silk Road was not only about goods.\nIdeas, religions, technologies and even illnesses travelled along the same roads.\nPapermaking, for example, spread from China to the west.',
          'The Silk Road became less important when sea travel improved in the 15th century.\nBut it had already changed the world by connecting different cultures.'
        ],
        vocab: [
          { en: 'trade', he: 'מסחר' },
          { en: 'merchants', he: 'סוחרים' },
          { en: 'camel', he: 'גמל' },
          { en: 'spices', he: 'תבלינים' },
          { en: 'goods', he: 'סחורות' },
          { en: 'spread', he: 'התפשט' },
          { en: 'cultures', he: 'תרבויות' }
        ],
        questions: [
          { q: 'מה חיברה דרך המשי?', a: 'רשת דרכי מסחר שחיברה את סין עם המזרח התיכון ואירופה.' },
          { q: 'למה סוחרים נסעו בקבוצות גדולות?', a: 'כי המסע היה ארוך ומסוכן.' },
          { q: 'מה עוד נסע לאורך דרך המשי חוץ מסחורות?', a: 'רעיונות, דתות, טכנולוגיות ומחלות.' },
          { q: 'למה חשיבותה של דרך המשי ירדה?', a: 'כי הפליגה בים השתפרה במאה ה-15.' }
        ]
      }
    ],

    'B1+': [
      {
        id: 'b1-1',
        title: 'The Dunning–Kruger Effect',
        heTitle: 'אפקט דאנינג–קרוגר',
        icon: '🎭',
        focus: 'פסיכולוגיה · מאמר קצר · הטיית תפיסה',
        paragraphs: [
          'In 1999, psychologists David Dunning and Justin Kruger published a study about how people judge their own abilities.\nThey found a surprising pattern: people who did poorly on tests of logic and grammar often believed they did much better than they actually did.',
          'The researchers suggested that the skills needed to perform a task well are similar to the skills needed to recognise good performance.\nIn other words, if you do not know enough about a subject, you may not realise how much you still have to learn.',
          'Interestingly, highly skilled people sometimes underestimated their own performance, because they assumed that tasks that were easy for them were also easy for everyone else.',
          'Later researchers have pointed out that the effect is more complex than a simple slogan, and its size varies between studies.\nStill, the main lesson is useful for learners: ask for feedback, compare your work with examples, and stay curious.'
        ],
        vocab: [
          { en: 'published', he: 'פרסמו' },
          { en: 'abilities', he: 'יכולות' },
          { en: 'perform', he: 'לבצע' },
          { en: 'recognise', he: 'לזהות' },
          { en: 'underestimated', he: 'העריכו בחסר' },
          { en: 'assumed', he: 'הניחו' },
          { en: 'feedback', he: 'משוב' },
          { en: 'curious', he: 'סקרן/ית' }
        ],
        questions: [
          { q: 'מה מצאו דאנינג וקרוגר במחקר משנת 1999?', a: 'אנשים שהתקשו במבחני לוגיקה ודקדוק לעיתים האמינו שהם הצליחו יותר ממה שהצליחו באמת.' },
          { q: 'למה אנשים פחות מיומנים לא תמיד יודעים שהם טועים?', a: 'כי היכולת להעריך ביצועים דורשת ידע דומה ליכולת לבצע את המשימה עצמה.' },
          { q: 'מה קרה לאנשים מוכשרים במיוחד במחקרים?', a: 'לפעמים הם העריכו את עצמם בחסר, כי הניחו שמה שקל להם קל לכולם.' },
          { q: 'מה הסתייגות החוקרים המאוחרים?', a: 'שהאפקט מורכב יותר מסיסמה פשוטה וגודלו משתנה בין מחקרים.' },
          { q: 'איזה לקח מעשי מציע הקטע ללומדים?', a: 'לבקש משוב, להשוות לעבודות לדוגמה ולהישאר סקרנים.' }
        ]
      },
      {
        id: 'b1-2',
        title: 'How CRISPR Edits Genes',
        heTitle: 'איך CRISPR עורך גנים',
        icon: '🧬',
        focus: 'מדע · ביולוגיה · הווה פשוט + עתיד',
        paragraphs: [
          'CRISPR is a tool that allows scientists to change the DNA of living cells with great precision.\nIt is based on a natural system that bacteria use to remember and fight viruses.',
          'Inside the system, a protein called Cas9 works like a pair of molecular scissors.\nA short piece of RNA guides Cas9 to the exact place in the DNA that needs to be cut.\nAfter the cut, the cell repairs the DNA, and scientists can insert or change genetic information.',
          'In 2020, Emmanuelle Charpentier and Jennifer Doudna won the Nobel Prize in Chemistry for developing CRISPR as a tool for gene editing.\nDoctors have already used it to treat a few serious blood diseases.',
          'The technology is powerful, but it also raises serious ethical questions.\nScientists and governments are debating where the limits should be, especially when changes can be passed on to future generations.'
        ],
        vocab: [
          { en: 'DNA', he: 'DNA (חומר תורשתי)' },
          { en: 'precisely', he: 'בדיוק' },
          { en: 'bacteria', he: 'חיידקים' },
          { en: 'protein', he: 'חלבון' },
          { en: 'molecular', he: 'מולקולרי' },
          { en: 'repairs', he: 'מתקן' },
          { en: 'ethical', he: 'מוסרי / אתי' },
          { en: 'generations', he: 'דורות' }
        ],
        questions: [
          { q: 'מאיזה מערכת טבעית נגזר CRISPR?', a: 'ממערכת של חיידקים שמשמשת לזכור ולהילחם בנגיפים.' },
          { q: 'מה תפקידו של החלבון Cas9?', a: 'הוא פועל כמו מספריים מולקולריות וחותך את ה-DNA במקום שה-RNA מכוון אליו.' },
          { q: 'איזה פרס ניתן לחוקרות שפיתחו את CRISPR והשתמשו בו ככלי?', a: 'פרס נובל לכימיה בשנת 2020.' },
          { q: 'למה השימוש בטכנולוגיה מעורר שאלות אתיות?', a: 'כי היא עוצמתית, ויש מחלוקת על גבולות השימוש, במיוחד בשינויים שעוברים לדורות הבאים.' },
          { q: 'מה תפקיד ה-RNA במערכת?', a: 'הוא מכוון את Cas9 למקום המדויק ב-DNA.' }
        ]
      },
      {
        id: 'b1-3',
        title: 'The Antikythera Mechanism',
        heTitle: 'מנגנון אנטיקיתרה',
        icon: '⚙️',
        focus: 'היסטוריה וארכיאולוגיה · עבר פשוט · תיאור ממצא',
        paragraphs: [
          'In 1901, divers found an ancient shipwreck near the Greek island of Antikythera.\nAmong the statues and pottery, they noticed a small, corroded lump of bronze.\nAt first, nobody understood what it was.',
          'Decades of study revealed that the lump was a complex mechanical device with dozens of bronze gears.\nIt was built in the second century BCE and was probably used to calculate the positions of the Sun and the Moon, the phases of the Moon and even eclipses.',
          'The level of engineering was remarkable for its time.\nNothing equally complex is known from the ancient world for more than a thousand years after it.',
          'Modern researchers continue to study the fragments using X-ray imaging and computer models.\nThe Antikythera Mechanism shows that ancient scientists were asking detailed questions about the sky and building machines to answer them.'
        ],
        vocab: [
          { en: 'shipwreck', he: 'ספינה טרופה' },
          { en: 'corroded', he: 'שחוק משיתוך / קורוזיה' },
          { en: 'gears', he: 'גלגלי שיניים' },
          { en: 'calculate', he: 'לחשב' },
          { en: 'eclipses', he: 'ליקויי חמה/לבנה' },
          { en: 'remarkable', he: 'מרשים / יוצא דופן' },
          { en: 'fragments', he: 'שברים' },
          { en: 'imaging', he: 'הדמיה' }
        ],
        questions: [
          { q: 'איפה ומתי נמצא מנגנון אנטיקיתרה?', a: 'בשנת 1901, בספינה טרופה ליד האי היווני אנטיקיתרה.' },
          { q: 'מה המנגנון היה בנוי לעשות?', a: 'לחשב את מיקומי השמש והירח, את מופעי הירח ואפילו ליקויים.' },
          { q: 'מה מיוחד ברמה ההנדסית שלו?', a: 'שלא היה ידוע ממצא מורכב כמוהו בעולם העתיק במשך יותר מאלף שנה.' },
          { q: 'באילו שיטות חוקרים אותו היום?', a: 'באמצעות הדמיית רנטגן ומודלים ממוחשבים.' },
          { q: 'מה הממצא מלמד על המדענים בעת העתיקה?', a: 'שהם שאלו שאלות מפורטות על השמיים ובנו מכונות כדי לענות עליהן.' }
        ]
      },
      {
        id: 'b1-4',
        title: 'The Hidden Network Under the Forest',
        heTitle: 'הרשת הנסתרת מתחת ליער',
        icon: '🌲',
        focus: 'טבע · אקולוגיה · מילות קישור',
        paragraphs: [
          'Under the soil of a forest, tree roots are connected to a huge network of fungi called mycorrhizae.\nThese fungi grow around and inside the roots and help the trees take in water and minerals such as phosphorus and nitrogen.',
          'In return, the trees give the fungi sugars that they produce through photosynthesis.\nThe partnership is very old: scientists believe that plants and mycorrhizal fungi have been working together for hundreds of millions of years.',
          'Researchers have shown that carbon and nutrients can move between trees through these fungal connections.\nSome popular articles call this the "wood wide web" and suggest that old trees deliberately feed young ones.',
          'Other scientists warn that this idea is exaggerated.\nThe network is real and important, but we still do not know exactly how much control a tree has over what moves through it.'
        ],
        vocab: [
          { en: 'fungi', he: 'פטריות' },
          { en: 'roots', he: 'שורשים' },
          { en: 'minerals', he: 'מינרלים' },
          { en: 'photosynthesis', he: 'פוטוסינתזה' },
          { en: 'partnership', he: 'שותפות' },
          { en: 'nutrients', he: 'חומרי תזונה' },
          { en: 'deliberately', he: 'בכוונה' },
          { en: 'exaggerated', he: 'מוגזם' }
        ],
        questions: [
          { q: 'מה נותנות הפטריות לעצים ומה הם נותנים להן בתמורה?', a: 'הפטריות עוזרות לעצים לספוג מים ומינרלים; העצים מספקים לפטריות סוכרים.' },
          { q: 'מה הראו המחקרים על תנועה בין עצים?', a: 'שרכיבי פחמן וחומרי תזונה יכולים לעבור בין עצים דרך החיבורים הפטרייתיים.' },
          { q: 'מה המחקר עוד לא יודע בוודאות?', a: 'עד כמה עץ שולט בכוונה על מה שעובר דרכו.' },
          { q: 'כמה זמן קיימת השותפות בין צמחים לפטריות לפי המדענים?', a: 'מאות מיליוני שנים.' },
          { q: 'למה חוקרים מזהירים מפני הגזמה?', a: 'כי הרשת אמיתית וחשובה, אבל לא ברור עדיין כמה שליטה יש לעץ על מה שעובר בה.' }
        ]
      },
      {
        id: 'b1-5',
        title: 'How Vaccines Train the Immune System',
        heTitle: 'איך חיסונים מאמנים את מערכת החיסון',
        icon: '💉',
        focus: 'מדע ורפואה · היסטוריה קצרה · רצף זמן',
        paragraphs: [
          'A vaccine teaches the immune system to recognise a dangerous virus or bacterium without making the person sick.\nIt usually contains a weakened or inactivated part of the germ, or instructions that tell cells to produce one harmless piece of it.',
          'After vaccination, immune cells learn to recognise the foreign piece.\nThey produce antibodies and create memory cells that stay in the body for a long time.\nIf the real germ enters the body later, these memory cells respond quickly.',
          'The first vaccine was developed by Edward Jenner in 1796 against smallpox.\nNearly two centuries later, in 1980, the World Health Organization declared that smallpox had been completely erased from the world through vaccination.',
          'Modern vaccines, including some mRNA vaccines, can be designed much faster than in the past.\nHowever, scientists emphasise that no vaccine is completely without risk, and each one is tested carefully before it is approved.'
        ],
        vocab: [
          { en: 'immune system', he: 'מערכת החיסון' },
          { en: 'germ', he: 'חיידק / פתוגן' },
          { en: 'antibodies', he: 'נוגדנים' },
          { en: 'memory cells', he: 'תאי זיכרון' },
          { en: 'smallpox', he: 'אבעבועות שחורות' },
          { en: 'declared', he: 'הכריז' },
          { en: 'erased', he: 'נמחק / הושמד' },
          { en: 'approved', he: 'מאושר' }
        ],
        questions: [
          { q: 'מה מלמד החיסון את מערכת החיסון?', a: 'לזהות נגיף או חיידק מסוכן בלי לחלות.' },
          { q: 'מה תפקידם של תאי הזיכרון?', a: 'הם נשארים בגוף זמן רב ומגיבים במהירות אם החיידק האמיתי חודר בעתיד.' },
          { q: 'מי פיתח את החיסון הראשון ומתי?', a: 'אדוארד ג\'נר, בשנת 1796, נגד אבעבועות שחורות.' },
          { q: 'מה הכריז ארגון הבריאות העולמי בשנת 1980?', a: 'שאבעבועות שחורות הושמדו לגמרי בעולם בזכות החיסון.' },
          { q: 'מה מדגישים המדענים לגבי חיסונים מודרניים?', a: 'שאין חיסון נטול סיכון לחלוטין ושכל חיסון נבדק בקפידה לפני אישור.' }
        ]
      },
      {
        id: 'b1-6',
        title: 'The Rosetta Stone and the Key to Hieroglyphs',
        heTitle: 'אבן רוזטה והמפתח לכתב ההירוגליפי',
        icon: '🗿',
        focus: 'היסטוריה · עבר פשוט · פענוח ותגליות',
        paragraphs: [
          'In 1799, during Napoleon\'s campaign in Egypt, French soldiers found a large dark stone near the town of Rosetta.\nThe stone was part of an official decree written in 196 BCE during the reign of King Ptolemy V.',
          'What made the stone extraordinary was that the same text appeared in three scripts: Greek, Egyptian hieroglyphs and a simpler Egyptian script called demotic.\nScholars could read Greek, so they could use it as a key to the other two.',
          'Deciphering hieroglyphs was not easy.\nIt took more than twenty years of work by several scholars.\nThe French linguist Jean-François Champollion finally solved the puzzle in 1822, showing that hieroglyphs were not just pictures but a full writing system with sounds and meanings.',
          'The Rosetta Stone is now in the British Museum in London.\nEgyptian experts have asked for its return, and the debate about museums and ancient objects continues.'
        ],
        vocab: [
          { en: 'decree', he: 'צו / כתב מלכותי' },
          { en: 'extraordinary', he: 'יוצא דופן' },
          { en: 'scripts', he: 'כתבים / שיטות כתיבה' },
          { en: 'hieroglyphs', he: 'כתב הירוגליפי' },
          { en: 'deciphering', he: 'פענוח כתב' },
          { en: 'linguist', he: 'בלשן' },
          { en: 'puzzle', he: 'חידה' },
          { en: 'debate', he: 'דיון / מחלוקת' }
        ],
        questions: [
          { q: 'מתי ובאיזו נסיבות נמצאה אבן רוזטה?', a: 'בשנת 1799, על ידי חיילים צרפתיים במהלך מסעו של נפוליאון במצרים.' },
          { q: 'מה הפך את האבן לכל כך חשובה?', a: 'אותו טקסט הופיע בשלושה כתבים: יוונית, הירוגליפים ודמוטית.' },
          { q: 'למה היווני היה המפתח לפענוח?', a: 'כי חוקרים ידעו לקרוא יוונית, וכך יכלו לפענח את שני הכתבים האחרים.' },
          { q: 'מה גילה שמפוליון בשנת 1822?', a: 'שההירוגליפים הם מערכת כתיבה שלמה עם צלילים ומשמעות, לא רק תמונות.' },
          { q: 'איזו מחלוקת קיימת היום לגבי האבן?', a: 'מצרים מבקשת את החזרתה מהמוזיאון הבריטי.' }
        ]
      },
      {
        id: 'b1-7',
        title: 'The Spacing Effect: Why Cramming Fails',
        heTitle: 'אפקט הריווח: למה דחיסת חומר נכשלת',
        icon: '📚',
        focus: 'פסיכולוגיה של למידה · הווה + עצות · כיצד ללמוד',
        paragraphs: [
          'Many students wait until the night before an exam and study everything at once.\nThis method is called cramming, and it usually creates a false feeling of confidence.',
          'More than 130 years ago, the German psychologist Hermann Ebbinghaus studied how quickly people forget new information.\nHe drew the famous "forgetting curve", which shows that most details disappear from memory within a few days unless they are reviewed.',
          'Later experiments showed the spacing effect: information is remembered much better when study sessions are spread out over time instead of packed into one long session.\nFor example, reviewing new words for ten minutes on four different days works better than studying them for forty minutes on one day.',
          'Another powerful technique is retrieval practice.\nInstead of only reading your notes again, try to recall the answers from memory, for example by testing yourself.\nEach time you actively retrieve something, the memory becomes stronger.'
        ],
        vocab: [
          { en: 'cramming', he: 'דחיסת חומר לימוד' },
          { en: 'confidence', he: 'ביטחון עצמי' },
          { en: 'forgetting curve', he: 'עקומת השכחה' },
          { en: 'reviewed', he: 'חזרו על' },
          { en: 'spread out', he: 'מפוזר / פרוס' },
          { en: 'recall', he: 'להיזכר' },
          { en: 'retrieval practice', he: 'תרגול שליפת מידע מהזיכרון' },
          { en: 'actively', he: 'באופן פעיל' }
        ],
        questions: [
          { q: 'מהי דחיסת חומר (cramming) ולמה היא בעייתית?', a: 'לימוד מרוכז בלילה אחד לפני המבחן; היא יוצרת תחושת ביטחון כוזבת והמידע נשכח מהר.' },
          { q: 'מה הראה המחקר של אבינגהאוס?', a: 'שרוב הפרטים נשכחים תוך ימים ספורים אלא אם חוזרים עליהם.' },
          { q: 'מהו אפקט הריווח?', a: 'מידע נזכר טוב יותר כשהלמידה מפוזרת על פני זמן ולא מרוכזת במפגש אחד ארוך.' },
          { q: 'מהי תרגול שליפת מידע ולמה הוא יעיל?', a: 'מנסים להיזכר בחומר מהזיכרון במקום רק לקרוא אותו שוב; כל שליפה מחזקת את הזיכרון.' },
          { q: 'לפי הקטע, איך כדאי ללמוד מילים חדשות?', a: 'עשר דקות בארבעה ימים שונים עדיף על ארבעים דקות ביום אחד.' }
        ]
      },
      {
        id: 'b1-8',
        title: 'Tardigrades: The Toughest Animals on Earth',
        heTitle: 'טרדיגריידים: בעלי החיים העמידים ביותר על פני כדור הארץ',
        icon: '🔬',
        focus: 'טבע ומדע · תיאור יצור · עמידות בתנאים קיצוניים',
        paragraphs: [
          'Tardigrades, also known as water bears, are tiny animals that are usually about half a millimetre long.\nThey have eight short legs and a mouth that looks like a small tube.\nScientists have found them almost everywhere on Earth, from high mountains to the deep ocean.',
          'What makes them famous is their extreme survival ability.\nWhen conditions become too dry or too cold, a tardigrade can enter a special state called a "tun".\nIn this state, it loses most of its water and its metabolism almost stops.',
          'In the tun state, tardigrades have survived temperatures close to absolute zero, pressures several times higher than at the bottom of the deepest ocean trench, and even direct exposure to space during experiments in 2007.',
          'However, this does not mean they can live anywhere.\nActive tardigrades still need water and suitable conditions to grow and reproduce.\nScientists study their protective proteins in the hope of finding new ways to preserve medicines and food.'
        ],
        vocab: [
          { en: 'millimetre', he: 'מילימטר' },
          { en: 'extreme', he: 'קיצוני' },
          { en: 'survival', he: 'הישרדות' },
          { en: 'metabolism', he: 'חילוף חומרים' },
          { en: 'absolute zero', he: 'האפס המוחלט' },
          { en: 'trench', he: 'שקע ימי עמוק' },
          { en: 'exposure', he: 'חשיפה' },
          { en: 'preserve', he: 'לשמר' }
        ],
        questions: [
          { q: 'מה גודלם של הטרדיגריידים ואיפה מוצאים אותם?', a: 'כחצי מילימטר, והם נמצאים כמעט בכל מקום על כדור הארץ.' },
          { q: 'מה קורה לטרדיגרייד כאשר התנאים נעשים יבשים או קרים מדי?', a: 'הוא נכנס למצב מיוחד שנקרא "טון", מאבד רוב המים וחילוף החומרים שלו כמעט נעצר.' },
          { q: 'לאילו תנאים קיצוניים הם שרדו בניסויים?', a: 'קור קרוב לאפס המוחלט, לחצים גבוהים מאוד וחשיפה ישירה לחלל.' },
          { q: 'האם הם יכולים לחיות בכל מקום?', a: 'לא. כשהם פעילים הם עדיין צריכים מים ותנאים מתאימים כדי לגדול ולהתרבות.' },
          { q: 'למה מדענים חוקרים אותם?', a: 'בתקווה לגלות שיטות חדשות לשימור תרופות ומזון.' }
        ]
      }
    ]
  };

  function israelDateKey(dateObj) {
    try {
      const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Jerusalem',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      return fmt.format(dateObj || new Date()); // YYYY-MM-DD
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function levelTierFromCefr(level) {
    const l = String(level || 'A1').toUpperCase();
    if (l.startsWith('PRE') || l === 'A1' || l === 'A1+') return 'A1';
    if (l === 'A2' || l === 'A2+') return 'A2';
    return 'B1+';
  }

  /* Computes the student's adaptive reading tier from their actual answers & progress in the app. */
  function evaluateStudentReadingLevel(student, manualOverride) {
    const baseCefr = manualOverride || student?.level || 'A1';
    const baseTier = levelTierFromCefr(baseCefr);
    if (manualOverride) {
      return {
        tier: baseTier,
        reason: `נבחר ידנית לפי רמת המערך (${manualOverride})`,
        autoAdjusted: false
      };
    }

    const totalAnswers = Number(student?.totalAnswers) || 0;
    const completed = Number(student?.completedExercises) || 0;
    const overallPct = Number(student?.overallPercent) || 0;
    const overallAcc = student?.accuracy != null ? Number(student.accuracy) : null;
    const examBest = Number(student?.examBest) || 0;
    const readingSkill = (student?.skills || []).find((s) => s.key === 'reading' && Number(s.attempts) >= 4);
    const effectiveAcc = readingSkill?.accuracy != null ? Number(readingSkill.accuracy) : overallAcc;

    const enoughData = totalAnswers >= 15 || completed >= 12;
    if (enoughData && effectiveAcc != null) {
      if (effectiveAcc >= 88 && (overallPct >= 65 || examBest >= 85)) {
        if (baseTier === 'A1') {
          return {
            tier: 'A2',
            reason: `הועלה אוטומטית ל־A2 לפי דיוק גבוה בתשובות באפליקציה (${Math.round(effectiveAcc)}%)`,
            autoAdjusted: true
          };
        }
        if (baseTier === 'A2') {
          return {
            tier: 'B1+',
            reason: `הועלה אוטומטית ל־B1+ לפי שליטה גבוהה בתשובות באפליקציה (${Math.round(effectiveAcc)}%)`,
            autoAdjusted: true
          };
        }
      }
      if (effectiveAcc < 55) {
        if (baseTier === 'B1+') {
          return {
            tier: 'A2',
            reason: `הותאם ל־A2 לחיזוק ביטחון לפי דיוק התשובות האחרונות (${Math.round(effectiveAcc)}%)`,
            autoAdjusted: true
          };
        }
        if (baseTier === 'A2') {
          return {
            tier: 'A1',
            reason: `הותאם ל־A1 לחיזוק שטף קריאה לפי דיוק התשובות האחרונות (${Math.round(effectiveAcc)}%)`,
            autoAdjusted: true
          };
        }
      }
      return {
        tier: baseTier,
        reason: `מותאם לרמת ${baseTier} לפי ביצועי התלמיד/ה באפליקציה (דיוק ${Math.round(effectiveAcc)}% · ${totalAnswers} תשובות)`,
        autoAdjusted: false
      };
    }

    return {
      tier: baseTier,
      reason: `מותאם לרמת הבסיס של התלמיד/ה (${student?.level || 'A1'}) — יתעדכן אוטומטית עם צבירת תשובות`,
      autoAdjusted: false
    };
  }

  global.LAMDA_ADMIN_READING_BANK = {
    READING_BANK,
    israelDateKey,
    levelTierFromCefr,
    evaluateStudentReadingLevel
  };
})(typeof window !== 'undefined' ? window : globalThis);
