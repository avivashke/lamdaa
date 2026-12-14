/* Lamdaa — Curated Daily-Rotating Reading Bank for Admin Lesson Plans
   8 rich, engaging, level-calibrated reading passages per CEFR tier (A1, A2, B1+ = 24 passages),
   each with clean short paragraphs, key vocabulary with Hebrew meanings, and 5 comprehension questions
   with model answers. Rotates daily per student after visiting their lesson plan and calibrates to
   the student's actual app performance. */
(function (global) {
  'use strict';

  const READING_BANK = {
    A1: [
      {
        id: 'a1-1',
        title: 'A Happy Day in the Park',
        heTitle: 'יום שמח בפארק',
        icon: '🦋',
        focus: 'am / is / are · הווה פשוט · צבעים וטבע',
        paragraphs: [
          'I am a little girl.\nToday is a sunny day.\nI go to the park with my family.',
          'The park is big and green.\nThere are many trees and flowers.\nThe flowers are red, yellow and pink.\nI like the pink flowers the most.',
          'I see a big blue butterfly.\nThe butterfly flies high in the sky.\nI run after the butterfly.\nIt is very fast!',
          'Then I see a small brown dog.\nThe dog is happy.\nIt runs and jumps.\nI play with the dog.\nWe run together on the grass.',
          'Later I sit under a big tree.\nI eat a sweet apple.\nThe apple is red and juicy.\nMy mother gives me water too.',
          'I hear birds singing in the trees.\nThe birds are small and brown.\nThey fly from tree to tree.',
          'The sun is warm on my face.\nI feel happy and free.\nI love the park!\nI want to come again tomorrow.'
        ],
        vocab: [
          { en: 'sunny', he: 'שמשי' },
          { en: 'park', he: 'פארק' },
          { en: 'flowers', he: 'פרחים' },
          { en: 'butterfly', he: 'פרפר' },
          { en: 'dog', he: 'כלב' },
          { en: 'grass', he: 'דשא' },
          { en: 'apple', he: 'תפוח' },
          { en: 'birds', he: 'ציפורים' },
          { en: 'warm', he: 'חם' },
          { en: 'free', he: 'חופשי/ה' }
        ],
        questions: [
          { q: 'Where does the girl go?', a: 'She goes to the park with her family.' },
          { q: 'What colors are the flowers?', a: 'The flowers are red, yellow, and pink.' },
          { q: 'What animal does she see first?', a: 'First, she sees a big blue butterfly.' },
          { q: 'What does she eat?', a: 'She eats a sweet, red, juicy apple.' },
          { q: 'How does she feel at the end?', a: 'She feels happy and free.' }
        ]
      },
      {
        id: 'a1-2',
        title: 'A Morning at the Bakery',
        heTitle: 'בוקר במאפייה',
        icon: '🥐',
        focus: 'הווה פשוט · שעות בוקר · אוכל ונימוס',
        paragraphs: [
          'It is Friday morning at eight o\'clock.\nThe street is quiet and cool.\nI walk to the little bakery with my grandpa.',
          'When we open the door, the smell is amazing!\nThere is fresh bread on the wooden shelves.\nThere are sweet cakes and warm rolls too.',
          'The baker wears a white hat and a big smile.\n"Good morning!" he says to us.\n"What would you like today?"',
          'My grandpa buys a round loaf of bread.\nI choose a chocolate croissant.\nIt is still warm from the oven.',
          'We say "Thank you very much!" and walk home.\nAt home, my whole family sits around the table.\nWe eat breakfast together and laugh.'
        ],
        vocab: [
          { en: 'morning', he: 'בוקר' },
          { en: 'bakery', he: 'מאפייה' },
          { en: 'quiet', he: 'שקט' },
          { en: 'smell', he: 'ריח' },
          { en: 'fresh', he: 'טרי' },
          { en: 'bread', he: 'לחם' },
          { en: 'shelves', he: 'מדפים' },
          { en: 'smile', he: 'חיוך' },
          { en: 'choose', he: 'לבחור' },
          { en: 'oven', he: 'תנור' }
        ],
        questions: [
          { q: 'What day and time is it in the story?', a: 'It is Friday morning at eight o\'clock.' },
          { q: 'Who walks to the bakery with the narrator?', a: 'Grandpa walks to the bakery with them.' },
          { q: 'What does the baker wear?', a: 'The baker wears a white hat and a big smile.' },
          { q: 'What does the narrator choose to eat?', a: 'A warm chocolate croissant.' },
          { q: 'Where does the family eat breakfast?', a: 'At home around the table.' }
        ]
      },
      {
        id: 'a1-3',
        title: 'The Little Cat on the Roof',
        heTitle: 'החתול הקטן על הגג',
        icon: '🐱',
        focus: 'מילות מיקום (on / under / up) · חיות · עזרה',
        paragraphs: [
          'After school, I hear a soft sound outside.\n"Meow! Meow!"\nI look under the bench, but nothing is there.',
          'Then I look up at the red roof of our shed.\nThere is a tiny orange cat on the roof!\nThe cat has bright green eyes and white paws.',
          'The little cat is scared.\nIt cannot jump down because the roof is too high.\nI run inside and call my dad.',
          'My dad brings a tall ladder and a small bowl of milk.\nHe climbs up slowly and speaks in a gentle voice.\nThe cat walks to him and sits in his hands.',
          'Soon the cat is safe on the grass.\nIt drinks the milk very fast.\nNow the little orange cat visits our garden every afternoon!'
        ],
        vocab: [
          { en: 'soft', he: 'רך / שקט' },
          { en: 'outside', he: 'בחוץ' },
          { en: 'roof', he: 'גג' },
          { en: 'tiny', he: 'קטנטן' },
          { en: 'paws', he: 'כפות רגליים (של חיה)' },
          { en: 'scared', he: 'מפוחד' },
          { en: 'ladder', he: 'סולם' },
          { en: 'bowl', he: 'קערה' },
          { en: 'gentle', he: 'עדין' },
          { en: 'safe', he: 'בטוח' }
        ],
        questions: [
          { q: 'What sound does the child hear after school?', a: 'A soft "Meow! Meow!" outside.' },
          { q: 'Where is the tiny orange cat?', a: 'It is on the red roof of the shed.' },
          { q: 'Why can\'t the cat jump down?', a: 'Because the roof is too high and it is scared.' },
          { q: 'What two things does dad bring?', a: 'A tall ladder and a small bowl of milk.' },
          { q: 'What does the cat do every afternoon now?', a: 'It visits their garden every afternoon.' }
        ]
      },
      {
        id: 'a1-4',
        title: 'A Fun Trip to the Beach',
        heTitle: 'טיול כיפי לחוף הים',
        icon: '🏖️',
        focus: 'There is / There are · תיאור מקום וצבעים · ימי השבוע',
        paragraphs: [
          'On Saturday morning, the sky is clear and bright.\nWe pack our blue bags and drive to the beach.\nI wear my yellow hat and sunglasses.',
          'The sand is soft and warm under our feet.\nThe sea is deep blue with white waves.\nThere are colorful umbrellas all along the shore.',
          'First, my brother and I build a tall sandcastle.\nWe put four small shells on top like flags.\nA little crab walks next to our castle!',
          'Then we jump into the cool water.\nWe swim and splash for a long time.\nWhen we come out, we dry off with big towels.',
          'Mom cuts cold red watermelon for everyone.\nIt tastes so sweet in the sun.\nThe beach is my favorite place in summer!'
        ],
        vocab: [
          { en: 'clear', he: 'בהיר / צלול' },
          { en: 'sand', he: 'חול' },
          { en: 'waves', he: 'גלים' },
          { en: 'shore', he: 'חוף' },
          { en: 'sandcastle', he: 'ארמון חול' },
          { en: 'shells', he: 'צדפים' },
          { en: 'crab', he: 'סרטן' },
          { en: 'splash', he: 'להשפריץ' },
          { en: 'towel', he: 'מגבת' },
          { en: 'watermelon', he: 'אבטיח' }
        ],
        questions: [
          { q: 'Which day of the week do they go to the beach?', a: 'They go on Saturday morning.' },
          { q: 'What does the narrator wear?', a: 'A yellow hat and sunglasses.' },
          { q: 'What do the children put on top of the sandcastle?', a: 'Four small shells like flags.' },
          { q: 'What little animal walks next to their castle?', a: 'A little crab.' },
          { q: 'What fruit does Mom cut for everyone?', a: 'Cold red watermelon.' }
        ]
      },
      {
        id: 'a1-5',
        title: 'My Best Friend\'s Birthday',
        heTitle: 'יום ההולדת של החברה הכי טובה שלי',
        icon: '🎂',
        focus: 'שייכות \'s · שעות וימים · הווה פשוט',
        paragraphs: [
          'Today is my best friend Maya\'s birthday!\nHer party starts at four o\'clock in the afternoon.\nHer living room is full of purple and silver balloons.',
          'Ten friends arrive with wrapped gifts and cards.\nMy gift is a sketchbook and twelve bright markers.\nMaya loves drawing animals and flowers.',
          'First, we play music and dance in a big circle.\nEveryone laughs when we play musical chairs.\nMaya\'s little dog barks and dances with us too.',
          'At five thirty, Maya\'s mom brings out a huge chocolate cake.\nThere are ten glowing candles on the cake.\nWe sing "Happy Birthday" loudly together.',
          'Maya closes her eyes, makes a secret wish, and blows out every candle.\nShe hugs all of us and says, "This is the best day ever!"'
        ],
        vocab: [
          { en: 'party', he: 'מסיבה' },
          { en: 'balloons', he: 'בלונים' },
          { en: 'gift', he: 'מתנה' },
          { en: 'sketchbook', he: 'מחברת ציור' },
          { en: 'circle', he: 'מעגל' },
          { en: 'huge', he: 'ענקי' },
          { en: 'candles', he: 'נרות' },
          { en: 'loudly', he: 'בקול רם' },
          { en: 'wish', he: 'משאלה' },
          { en: 'hug', he: 'לחבק' }
        ],
        questions: [
          { q: 'Whose birthday is it today?', a: 'It is Maya\'s birthday.' },
          { q: 'What time does the party start?', a: 'It starts at four o\'clock in the afternoon.' },
          { q: 'What gift does the narrator bring for Maya?', a: 'A sketchbook and twelve bright markers.' },
          { q: 'What happens at five thirty?', a: 'Maya\'s mom brings out a huge chocolate cake with ten candles.' },
          { q: 'What does Maya do before she blows out the candles?', a: 'She closes her eyes and makes a secret wish.' }
        ]
      },
      {
        id: 'a1-6',
        title: 'A Cozy Rainy Day',
        heTitle: 'יום גשום ונעים בבית',
        icon: '🌧️',
        focus: 'הווה ממושך (am/is/are + ing) · מזג אוויר · בית',
        paragraphs: [
          'Outside my window, gray clouds cover the sky.\nHeavy rain is falling on the street.\nDrops of water tap softly on the glass.',
          'Today we are staying inside where it is warm and cozy.\nI am wearing thick wool socks and my favorite sweater.\nDad is making hot cocoa in the kitchen.',
          'My brother and I sit on the soft rug.\nWe open a big box with a fun board game.\nI roll the dice and move my green piece three steps.',
          'Our cat sleeps near the heater.\nSometimes we look out the window and see colorful umbrellas walking by.\nEven the trees look fresh and clean in the rain.',
          'We drink our sweet hot cocoa with tiny marshmallows.\nRainy days are great for slowing down and being together.'
        ],
        vocab: [
          { en: 'clouds', he: 'עננים' },
          { en: 'rain', he: 'גשם' },
          { en: 'cozy', he: 'נעים וחמים' },
          { en: 'sweater', he: 'סוודר' },
          { en: 'hot cocoa', he: 'שוקו חם' },
          { en: 'rug', he: 'שטיח' },
          { en: 'board game', he: 'משחק קופסה' },
          { en: 'dice', he: 'קוביות משחק' },
          { en: 'umbrella', he: 'מטרייה' },
          { en: 'together', he: 'ביחד' }
        ],
        questions: [
          { q: 'What is the weather like outside?', a: 'Gray clouds cover the sky and heavy rain is falling.' },
          { q: 'What is the narrator wearing?', a: 'Thick wool socks and a favorite sweater.' },
          { q: 'What is Dad making in the kitchen?', a: 'He is making hot cocoa.' },
          { q: 'What game do the brother and narrator play on the rug?', a: 'They play a board game.' },
          { q: 'Where is the cat sleeping?', a: 'The cat is sleeping near the heater.' }
        ]
      },
      {
        id: 'a1-7',
        title: 'A Visit to the Zoo',
        heTitle: 'ביקור בגן החיות',
        icon: '🦒',
        focus: 'חיות · שמות תואר (tall / fast / funny) · גוף שלישי יחיד',
        paragraphs: [
          'Our class goes on a trip to the big zoo on Tuesday.\nWe arrive at nine o\'clock with our backpacks and water bottles.\nEveryone is excited to see the animals.',
          'First, we visit the giraffes.\nA giraffe has a very long neck and brown spots.\nIt eats green leaves from the top of a tall tree.',
          'Next, we walk to the monkey island.\nThe monkeys are funny and noisy.\nOne little monkey swings from rope to rope and waves at us.',
          'Near the pond, there are pink flamingos standing on one leg.\nAcross the path, two big lions sleep in the shade.\nTheir golden fur shines in the sun.',
          'Before we leave, I buy a small postcard of a baby elephant.\nLearning about animals up close is unforgettable!'
        ],
        vocab: [
          { en: 'zoo', he: 'גן חיות' },
          { en: 'excited', he: 'נרגש/ת' },
          { en: 'neck', he: 'צוואר' },
          { en: 'leaves', he: 'עלים' },
          { en: 'island', he: 'אי' },
          { en: 'noisy', he: 'רועש' },
          { en: 'swing', he: 'להתנדנד' },
          { en: 'shade', he: 'צל' },
          { en: 'fur', he: 'פרווה' },
          { en: 'postcard', he: 'גלויה' }
        ],
        questions: [
          { q: 'When does the class visit the zoo?', a: 'On Tuesday at nine o\'clock.' },
          { q: 'What does the giraffe eat?', a: 'It eats green leaves from the top of a tall tree.' },
          { q: 'How are the monkeys described?', a: 'They are funny and noisy.' },
          { q: 'What are the two big lions doing?', a: 'They are sleeping in the shade.' },
          { q: 'What does the narrator buy before leaving?', a: 'A small postcard of a baby elephant.' }
        ]
      },
      {
        id: 'a1-8',
        title: 'My Shiny Blue Bicycle',
        heTitle: 'האופניים הכחולים והמבריקים שלי',
        icon: '🚲',
        focus: 'can / can\'t · פעלים יומיומיים · רגשות והתמדה',
        paragraphs: [
          'I have a shiny new blue bicycle.\nIt has a silver bell and a small basket in the front.\nToday I want to ride it without training wheels.',
          'My mom comes with me to the quiet bike path.\nI put on my helmet and hold the handlebars tight.\nAt first, the bike wobbles a little.',
          'I stop, take a deep breath, and try again.\n"Look ahead, not down!" my mom calls.\nI push the pedals one, two, three times.',
          'Suddenly, I am riding all by myself!\nThe wind blows gently across my face.\nI ring the silver bell: "Ring! Ring!"',
          'My mom claps and cheers from the side of the path.\nI feel so proud and brave.\nNow I can ride my bike every evening!'
        ],
        vocab: [
          { en: 'shiny', he: 'מבריק' },
          { en: 'bell', he: 'פעמון' },
          { en: 'basket', he: 'סלסילה' },
          { en: 'helmet', he: 'קסדה' },
          { en: 'path', he: 'שביל' },
          { en: 'deep breath', he: 'נשימה עמוקה' },
          { en: 'pedals', he: 'דוושות' },
          { en: 'suddenly', he: 'פתאום' },
          { en: 'proud', he: 'גאה' },
          { en: 'brave', he: 'אמיץ/ה' }
        ],
        questions: [
          { q: 'What color is the new bicycle, and what is on the front?', a: 'It is shiny blue, with a silver bell and a small basket.' },
          { q: 'What safety item does the child put on first?', a: 'A helmet.' },
          { q: 'What advice does Mom give?', a: '"Look ahead, not down!"' },
          { q: 'What sound does the child make while riding?', a: 'They ring the silver bell ("Ring! Ring!").' },
          { q: 'How does the child feel at the end?', a: 'Proud and brave.' }
        ]
      }
    ],

    A2: [
      {
        id: 'a2-1',
        title: 'The Mystery of the Missing Keys',
        heTitle: 'תעלומת המפתחות שנעלמו',
        icon: '🔑',
        focus: 'עבר פשוט (Past Simple) · מילות מיקום · שעות',
        paragraphs: [
          'On Tuesday morning at seven forty-five, our whole house was in a hurry.\nMy backpack was ready by the door, and my brother was tying his shoes.\nSuddenly, Dad stopped and looked at his empty hands. "Where are my car keys?" he asked.',
          'We checked the kitchen counter, the table, and Dad\'s jacket pockets.\nMom looked under the sofa cushions while I searched behind the television.\nIt was already seven fifty-five, and we didn\'t want to be late for school.',
          'Then I noticed our little dog, Bruno, sitting quietly next to his basket.\nHe wagged his tail and looked very proud of himself.\nWhen I lifted his blue blanket, something shiny caught my eye.',
          'There were Dad\'s car keys, right next to Bruno\'s favorite rubber bone!\nDad laughed so hard that he almost forgot to grab his coffee.\nWe made it to school at eight sharp — and now Dad always hangs his keys high on the wall!'
        ],
        vocab: [
          { en: 'in a hurry', he: 'ממהרים' },
          { en: 'empty', he: 'ריק' },
          { en: 'counter', he: 'שיש / דלפק' },
          { en: 'pockets', he: 'כיסים' },
          { en: 'cushions', he: 'כריות ספה' },
          { en: 'noticed', he: 'שם לב' },
          { en: 'wagged', he: 'כשכש (בזנב)' },
          { en: 'blanket', he: 'שמיכה' },
          { en: 'grab', he: 'לחטוף / לקחת מהר' },
          { en: 'sharp (8 sharp)', he: 'בדיוק (בשמונה בדיוק)' }
        ],
        questions: [
          { q: 'What day and time did the problem start?', a: 'On Tuesday morning at seven forty-five.' },
          { q: 'Name three places where the family looked for the keys.', a: 'The kitchen counter, jacket pockets, under the sofa cushions, or behind the TV.' },
          { q: 'Who gave the narrator a clue without speaking?', a: 'Bruno, their little dog.' },
          { q: 'Where were the keys hiding?', a: 'Under Bruno\'s blue blanket, next to his rubber bone.' },
          { q: 'What did Dad change after that morning?', a: 'He started hanging his keys high on the wall.' }
        ]
      },
      {
        id: 'a2-2',
        title: 'Our Night Under the Desert Stars',
        heTitle: 'לילה מתחת לכוכבי המדבר',
        icon: '🌌',
        focus: 'עבר פשוט (רגילים ויוצאי דופן) · before / after · טבע',
        paragraphs: [
          'Last Friday afternoon, my family drove south to the desert for a camping trip.\nWe arrived at five o\'clock, just before the sun began to set.\nThe sky turned orange, pink, and deep purple over the quiet hills.',
          'Before it got dark, we put up two green tents and unrolled our warm sleeping bags.\nDad lit a small campfire while Mom prepared fresh vegetables and pita dough.\nWe cooked the warm pita right over the fire, and it tasted better than any restaurant meal.',
          'After dinner, we turned off all our flashlights and lay down on a big blanket.\nBecause there were no city lights nearby, the sky was packed with thousands of bright stars.\nMy sister shouted when she saw a shooting star streak across the dark sky!',
          'It was chilly at night, so we drank sweet herbal tea to stay warm.\nI fell asleep listening to the gentle desert wind.\nIt was the most peaceful night I have ever spent outdoors.'
        ],
        vocab: [
          { en: 'desert', he: 'מדבר' },
          { en: 'sunset', he: 'שקיעה' },
          { en: 'put up (a tent)', he: 'להקים (אוהל)' },
          { en: 'campfire', he: 'מדורה' },
          { en: 'dough', he: 'בצק' },
          { en: 'flashlight', he: 'פנס' },
          { en: 'nearby', he: 'בקרבת מקום' },
          { en: 'shooting star', he: 'כוכב נופל' },
          { en: 'chilly', he: 'קריר' },
          { en: 'peaceful', he: 'שליו / רגוע' }
        ],
        questions: [
          { q: 'When did the family arrive in the desert?', a: 'Last Friday afternoon at five o\'clock, just before sunset.' },
          { q: 'What did they do before it got dark?', a: 'They put up two green tents and unrolled their sleeping bags.' },
          { q: 'Why could they see so many stars?', a: 'Because there were no city lights nearby.' },
          { q: 'Why did the narrator\'s sister shout?', a: 'She saw a shooting star streak across the sky.' },
          { q: 'What did they drink to stay warm?', a: 'Sweet herbal tea.' }
        ]
      },
      {
        id: 'a2-3',
        title: 'Chef for One Evening',
        heTitle: 'שף לערב אחד',
        icon: '🍕',
        focus: 'עבר פשוט · a/an/of · תיאור תהליך',
        paragraphs: [
          'Last Thursday, my parents worked late, so my older sister and I decided to surprise them with homemade pizza.\nWe tied on big aprons and wrote down a quick shopping list.\nAt four thirty, we walked to the corner store and bought flour, tomatoes, mozzarella cheese, and fresh basil.',
          'Back in the kitchen, we mixed a bowl of flour with warm water and olive oil.\nWhen I tried to spin the dough in the air like a real Italian chef, it landed right on my head!\nMy sister laughed so loudly that she almost dropped the spoon.',
          'After we cleaned up, we rolled the dough into a neat circle and spread rich tomato sauce on top.\nWe added slices of yellow pepper, olives, and plenty of cheese.\nThen we baked the pizza in a hot oven for fifteen minutes.',
          'When our parents opened the front door at seven o\'clock, the whole apartment smelled delicious.\nThey couldn\'t believe we made everything ourselves.\nEvery single slice disappeared in ten minutes!'
        ],
        vocab: [
          { en: 'homemade', he: 'תוצרת בית' },
          { en: 'apron', he: 'סינר' },
          { en: 'flour', he: 'קמח' },
          { en: 'olive oil', he: 'שמן זית' },
          { en: 'spin', he: 'לסובב' },
          { en: 'spread', he: 'למרוח / לפזר' },
          { en: 'sauce', he: 'רוטב' },
          { en: 'plenty of', he: 'הרבה / בשפע' },
          { en: 'bake', he: 'לאפות' },
          { en: 'disappeared', he: 'נעלם' }
        ],
        questions: [
          { q: 'Why did the kids decide to cook dinner?', a: 'Because their parents worked late and they wanted to surprise them.' },
          { q: 'What funny accident happened with the dough?', a: 'The narrator tried to spin it in the air and it landed on their head.' },
          { q: 'Which toppings did they put on the pizza?', a: 'Tomato sauce, yellow pepper, olives, and plenty of cheese.' },
          { q: 'How long did the pizza bake in the oven?', a: 'For fifteen minutes.' },
          { q: 'What time did the parents come home?', a: 'At seven o\'clock.' }
        ]
      },
      {
        id: 'a2-4',
        title: 'The Violin Player in the Old Market',
        heTitle: 'נגן הכינור בשוק הישן',
        icon: '🎻',
        focus: 'תיאור מקום ואנשים · עבר פשוט · חושים',
        paragraphs: [
          'Every Thursday afternoon, the old outdoor market in our city comes alive.\nLast week, I went there with my aunt to buy fruit and spices.\nThe narrow alleys were full of colorful stalls, shouting sellers, and sweet smells.',
          'Near a stone fountain in the center of the market, we heard beautiful music.\nAn elderly man with silver hair and a dark vest was playing a wooden violin.\nPeople slowed down and formed a quiet circle around him.',
          'First, he played a slow, gentle melody that made everyone smile.\nThen he switched to a fast, joyful folk tune.\nA little boy near the front started clapping in rhythm, and soon the whole crowd clapped along.',
          'When the song ended, everyone cheered and dropped coins into his open violin case.\nMy aunt bought two baskets of red strawberries, and we walked home humming his tune.\nSometimes the best concerts happen in the middle of an ordinary street.'
        ],
        vocab: [
          { en: 'market', he: 'שוק' },
          { en: 'spices', he: 'תבלינים' },
          { en: 'alleys', he: 'סמטאות' },
          { en: 'stalls', he: 'דוכנים' },
          { en: 'fountain', he: 'מזרקה' },
          { en: 'elderly', he: 'מבוגר / קשיש' },
          { en: 'melody', he: 'מנגינה' },
          { en: 'rhythm', he: 'קצב' },
          { en: 'crowd', he: 'קהל' },
          { en: 'ordinary', he: 'רגיל / יומיומי' }
        ],
        questions: [
          { q: 'Who went to the market with the narrator?', a: 'Their aunt.' },
          { q: 'Where was the violin player standing?', a: 'Near a stone fountain in the center of the market.' },
          { q: 'How did the music change from the first song to the second?', a: 'First it was slow and gentle, then fast and joyful.' },
          { q: 'What did the crowd do during the second tune?', a: 'They clapped along in rhythm.' },
          { q: 'What did the aunt buy before going home?', a: 'Two baskets of red strawberries.' }
        ]
      },
      {
        id: 'a2-5',
        title: 'A Rainy Practice We Never Forgot',
        heTitle: 'האימון הגשום שלא שכחנו',
        icon: '⚽',
        focus: 'because / so / although · עבר פשוט · שעות וימים',
        paragraphs: [
          'On Wednesday at five o\'clock, our team met at the outdoor field for practice.\nDark clouds were gathering above us, but our coach decided to start anyway.\nWe warmed up, stretched, and passed the ball across the green grass.',
          'Ten minutes later, big drops of rain suddenly poured down from the sky.\nAlthough we got completely soaked, nobody wanted to stop playing.\nThe ball slid faster across the wet field, and every kick sent up a huge splash of mud.',
          'At first, I slipped and fell flat on my back.\nInstead of getting upset, I started laughing, and my teammates helped me up.\nWe played a thrilling twenty-minute match where everyone cheered for every single pass.',
          'When practice ended at six fifteen, our shoes were covered in brown mud, so we walked home carefully.\nAfter a hot shower and warm soup, I felt tired but proud.\nThat rainy afternoon taught us that great teamwork can brighten even the stormiest day.'
        ],
        vocab: [
          { en: 'field', he: 'מגרש / שדה' },
          { en: 'gathering', he: 'מתאספים' },
          { en: 'stretched', he: 'נמתחו' },
          { en: 'soaked', he: 'רטוב לגמרי' },
          { en: 'mud', he: 'בוץ' },
          { en: 'slipped', he: 'החליק' },
          { en: 'teammates', he: 'חברים לקבוצה' },
          { en: 'thrilling', he: 'מרגש ומותח' },
          { en: 'teamwork', he: 'עבודת צוות' },
          { en: 'brighten', he: 'להאיר / לשמח' }
        ],
        questions: [
          { q: 'When did the team\'s practice start and end?', a: 'It started at five o\'clock and ended at six fifteen on Wednesday.' },
          { q: 'What happened ten minutes after practice began?', a: 'Big drops of rain suddenly poured down.' },
          { q: 'How did the narrator react after slipping and falling?', a: 'Instead of getting upset, they started laughing.' },
          { q: 'What did the narrator do after getting home?', a: 'Took a hot shower and ate warm soup.' },
          { q: 'What lesson did the rainy afternoon teach the team?', a: 'That great teamwork can brighten even the stormiest day.' }
        ]
      },
      {
        id: 'a2-6',
        title: 'Grandma\'s Secret Photo Box',
        heTitle: 'קופסת התמונות הסודית של סבתא',
        icon: '📷',
        focus: 'שייכות \'s · Wh-questions · עבר מול הווה',
        paragraphs: [
          'Last Sunday, I helped my grandmother clean the top shelf of her bedroom closet.\nBehind some old winter blankets, we found a heavy wooden box with brass corners.\n"Oh! I haven\'t opened that in twenty years," Grandma said with a bright smile.',
          'We carried the box to the living room table and lifted the lid.\nInside, there were dozens of black-and-white photographs, old postcards, and concert tickets.\nIn one picture, a young girl with long braids stood next to an old blue bicycle.',
          '"Who is that?" I asked.\n"That\'s me when I was twelve years old!" Grandma laughed.\nShe told me stories about walking to school without smartphones and listening to songs on vinyl records.',
          'I asked her ten different questions about her childhood friends and favorite games.\nTwo hours flew by like ten minutes.\nBefore I left, Grandma gave me a copy of her bicycle photo for my desk.'
        ],
        vocab: [
          { en: 'closet', he: 'ארון בגדים' },
          { en: 'wooden', he: 'מעץ' },
          { en: 'lid', he: 'מכסה' },
          { en: 'dozens of', he: 'עשרות של' },
          { en: 'braids', he: 'צמות' },
          { en: 'childhood', he: 'ילדות' },
          { en: 'records (vinyl)', he: 'תקליטים' },
          { en: 'flew by', he: 'חלפו במהירות' },
          { en: 'copy', he: 'עותק' },
          { en: 'desk', he: 'שולחן כתיבה' }
        ],
        questions: [
          { q: 'Where did the narrator and Grandma find the wooden box?', a: 'On the top shelf of Grandma\'s bedroom closet, behind old blankets.' },
          { q: 'What was inside the box?', a: 'Black-and-white photographs, old postcards, and concert tickets.' },
          { q: 'Who was the girl with long braids in the photograph?', a: 'Grandma when she was twelve years old.' },
          { q: 'How did Grandma listen to music when she was young?', a: 'On vinyl records.' },
          { q: 'What did Grandma give the narrator before leaving?', a: 'A copy of her bicycle photo.' }
        ]
      },
      {
        id: 'a2-7',
        title: 'The Evening the Lights Went Out',
        heTitle: 'הערב שבו החשמל כבה',
        icon: '🕯️',
        focus: 'There was / There were · עבר פשוט · שעות',
        paragraphs: [
          'On Monday night at eight fifteen, a strong wind blew outside our building.\nAll of a sudden, the TV turned off, the Wi-Fi stopped, and every lamp went completely dark.\n"Looks like a power cut!" Mom called from the hallway.',
          'At first, my little brother groaned because he was in the middle of a video game.\nDad found four white candles and placed them safely in glass jars on the dining table.\nThe soft golden light made the living room look like a cozy cabin in the woods.',
          'Since there were no screens, we invented our own entertainment.\nWe made shadow animals on the wall with our hands — a rabbit, a flying eagle, and a snapping crocodile.\nThen each person told a funny two-minute story while eating bowls of popcorn.',
          'At ten o\'clock, the lights suddenly blinked back on.\nSurprisingly, nobody rushed back to their phones.\nWe decided to have one "candlelight evening" every month on purpose!'
        ],
        vocab: [
          { en: 'all of a sudden', he: 'לפתע פתאום' },
          { en: 'power cut', he: 'הפסקת חשמל' },
          { en: 'groaned', he: 'נאנח / התלונן' },
          { en: 'jars', he: 'צנצנות' },
          { en: 'cabin', he: 'בקתה' },
          { en: 'entertainment', he: 'בידור' },
          { en: 'shadow', he: 'צללית / צל' },
          { en: 'blinked', he: 'הבהב' },
          { en: 'surprisingly', he: 'באופן מפתיע' },
          { en: 'on purpose', he: 'בכוונה' }
        ],
        questions: [
          { q: 'When did the power cut happen?', a: 'On Monday night at eight fifteen.' },
          { q: 'Why did the little brother groan at first?', a: 'Because he was in the middle of a video game.' },
          { q: 'Where did Dad put the candles?', a: 'Safely inside glass jars on the dining table.' },
          { q: 'What two activities did the family do in the dark?', a: 'They made shadow animals on the wall and told funny two-minute stories.' },
          { q: 'What new family tradition did they decide to start?', a: 'Having one "candlelight evening" every month on purpose.' }
        ]
      },
      {
        id: 'a2-8',
        title: 'Planning the Perfect Summer Trip',
        heTitle: 'מתכננים את טיול הקיץ המושלם',
        icon: '🗺️',
        focus: 'עתיד (going to / will) · השוואות · תכנון',
        paragraphs: [
          'School finishes in three weeks, so our family sat down on Saturday night to plan our summer vacation.\nWe had two exciting ideas: renting a small cabin in the green northern mountains, or visiting a sunny coastal town by the sea.',
          'My brother said the beach is warmer and better for swimming.\nI argued that the mountains are cooler, greener, and more peaceful for hiking.\nAfter comparing both places for twenty minutes, Mom came up with a clever compromise.',
          '"We are going to spend two days near the sea, and then we are going to drive up to the mountains for three days!" she announced.\nEveryone cheered immediately.\nDad promised he will book the rooms tomorrow morning and check the best hiking trails.',
          'I am already making a packing list: comfortable sneakers, a swimsuit, a light jacket, and my camera.\nI know it will be the best vacation we have ever planned together!'
        ],
        vocab: [
          { en: 'vacation', he: 'חופשה' },
          { en: 'renting', he: 'לשכור' },
          { en: 'coastal', he: 'חופי / על החוף' },
          { en: 'argued', he: 'טען' },
          { en: 'hiking', he: 'טיול רגלי' },
          { en: 'comparing', he: 'להשוות' },
          { en: 'compromise', he: 'פשרה' },
          { en: 'announced', he: 'הכריז/ה' },
          { en: 'trails', he: 'שבילי טיול' },
          { en: 'packing list', he: 'רשימת אריזה' }
        ],
        questions: [
          { q: 'What were the two vacation options the family compared?', a: 'A cabin in the northern mountains or a sunny town by the sea.' },
          { q: 'Why did the narrator prefer the mountains?', a: 'Because they are cooler, greener, and more peaceful for hiking.' },
          { q: 'What clever compromise did Mom suggest?', a: 'Spending two days by the sea and three days in the mountains.' },
          { q: 'What did Dad promise he will do tomorrow morning?', a: 'Book the rooms and check the best hiking trails.' },
          { q: 'Name three items on the narrator\'s packing list.', a: 'Comfortable sneakers, a swimsuit, a light jacket, or a camera.' }
        ]
      }
    ],

    'B1+': [
      {
        id: 'b1-1',
        title: 'The Boy Who Built a Windmill from Scrap',
        heTitle: 'הנער שבנה טחנת רוח מגרוטאות',
        icon: '🌬️',
        focus: 'סיפור השראה · עבר + מילות קישור · תיאור תהליך',
        paragraphs: [
          'In a small village where electricity was rare, fourteen-year-old William faced a difficult year.\nA severe drought ruined his family\'s harvest, and he had to leave school because they could no longer afford the fees.\nInstead of giving up on learning, he walked to a tiny community library every afternoon and borrowed science books.',
          'One day, a book cover caught his attention: it showed tall white windmills generating clean power from the wind.\nAlthough his English was still developing, William carefully studied the diagrams and looked up unfamiliar words one by one.\nHe realized that a homemade windmill could pump water for his village and light up his family\'s house at night.',
          'For months, neighbors laughed as he searched scrap yards for an old bicycle frame, plastic pipes, and a rusty tractor fan.\nHe melted plastic over a small fire to shape the blades and wired the generator using copper from broken radios.\nWhen he finally raised the wooden tower, a strong afternoon breeze caught the blades — and a single light bulb glowed brightly in his hand.',
          'The crowd went silent, then burst into applause.\nWilliam\'s determination didn\'t just bring light to his home; it earned him a scholarship and inspired young inventors across the world.'
        ],
        vocab: [
          { en: 'drought', he: 'בצורת' },
          { en: 'harvest', he: 'יבול' },
          { en: 'afford', he: 'להרשות לעצמו כלכלית' },
          { en: 'generating', he: 'מייצר (חשמל/אנרגיה)' },
          { en: 'diagrams', he: 'תרשימים' },
          { en: 'scrap yard', he: 'מגרש גרוטאות' },
          { en: 'blades', he: 'להבים' },
          { en: 'breeze', he: 'בריזה / רוח קלה' },
          { en: 'determination', he: 'נחישות' },
          { en: 'scholarship', he: 'מלגת לימודים' }
        ],
        questions: [
          { q: 'Why did William have to leave school, and how did he keep learning?', a: 'A drought ruined the harvest so his family couldn\'t pay fees; he kept learning by reading science books at a community library.' },
          { q: 'How did William understand the science book even though his English was still developing?', a: 'He studied the diagrams carefully and looked up unfamiliar words one by one.' },
          { q: 'What everyday scrap materials did he use to build the windmill?', a: 'An old bicycle frame, plastic pipes, a rusty tractor fan, and copper wire from broken radios.' },
          { q: 'How did the neighbors\' reaction change by the end of the story?', a: 'At first they laughed, but when the bulb glowed they fell silent and burst into applause.' },
          { q: 'What qualities helped William succeed despite the obstacles?', a: 'Curiosity, creativity, persistence, and determination.' }
        ]
      },
      {
        id: 'b1-2',
        title: 'Twenty-Four Hours Without a Smartphone',
        heTitle: '24 שעות בלי סמארטפון',
        icon: '📵',
        focus: 'הבעת דעה · תיאור חוויה · ניגוד (however / although)',
        paragraphs: [
          'Last Saturday morning, I decided to try an experiment: I turned off my smartphone, placed it in a drawer, and promised not to touch it for twenty-four hours.\nUsually, I check messages before I even get out of bed, so the first two hours felt strangely uncomfortable.\nEvery few minutes, my hand automatically reached toward my pocket before I remembered there was nothing there.',
          'However, around noon, something unexpected happened.\nWithout constant notifications pulling my attention away, time suddenly seemed to stretch out.\nI finished reading sixty pages of a mystery novel I had ignored for months, cooked lunch without watching a video at the same time, and walked to the park just to look around.',
          'During the walk, I noticed small details I normally miss: the pattern of sunlight through oak leaves, two neighbors chatting warmly over a fence, and a dog chasing pigeons.\nIn the evening, my family played cards for two hours without a single interruption.\nNobody glanced down at a glowing screen.',
          'When I switched my phone back on Sunday morning, the world was still there — and none of the missed messages were truly urgent.\nTechnology is an incredible tool, yet stepping away from it occasionally reminds us how rich real life actually is.'
        ],
        vocab: [
          { en: 'experiment', he: 'ניסוי' },
          { en: 'drawer', he: 'מגירה' },
          { en: 'automatically', he: 'באופן אוטומטי' },
          { en: 'notifications', he: 'התראות' },
          { en: 'stretch out', he: 'להימתח / להתארך' },
          { en: 'ignored', he: 'התעלם מ־' },
          { en: 'details', he: 'פרטים קטנים' },
          { en: 'interruption', he: 'הפרעה / קטיעה' },
          { en: 'urgent', he: 'דחוף' },
          { en: 'occasionally', he: 'מדי פעם' }
        ],
        questions: [
          { q: 'Why did the first two hours without the phone feel uncomfortable?', a: 'Because checking messages was an automatic habit and their hand kept reaching for their pocket.' },
          { q: 'What three activities did the narrator enjoy once notifications stopped?', a: 'Reading 60 pages of a novel, cooking lunch without videos, and walking in the park.' },
          { q: 'What details did the narrator notice during the walk?', a: 'Sunlight through oak leaves, neighbors chatting over a fence, and a dog chasing pigeons.' },
          { q: 'What did the narrator discover when turning the phone back on Sunday morning?', a: 'None of the missed messages were truly urgent.' },
          { q: 'Would you try a 24-hour phone-free day? Why or why not?', a: 'Open opinion question — encourage "In my opinion… because…"' }
        ]
      },
      {
        id: 'b1-3',
        title: 'The Corner Café of Many Languages',
        heTitle: 'בית הקפה של כל השפות',
        icon: '☕',
        focus: 'למידת שפות · מודאלים · שיחה וביטחון עצמי',
        paragraphs: [
          'Tucked into a narrow street near the train station is a tiny café called "Babel Cup."\nAt first glance, it looks like any other coffee shop, with warm brick walls and the aroma of freshly ground beans.\nYet on Wednesday evenings, every table hosts a different language: English by the window, Spanish near the bookcase, French in the corner, and Hebrew at the long wooden counter.',
          'The rules are wonderfully simple.\nAnyone may join a table, regardless of their level, as long as they try to speak the table\'s language.\nNo one is allowed to laugh at a mistake, because mistakes are treated as proof that you are stretching your brain.',
          'When I visited for the first time, I was nervous about sitting at the English table.\nFor the first five minutes, I worried about choosing the perfect verb tense.\nThen a friendly traveler from Canada laughed and told me how she once accidentally asked for "soap" instead of "soup" in Spain.',
          'Her story broke the ice immediately.\nBefore I knew it, I was talking freely for an entire hour about travel, music, and favorite foods.\nI realized that confidence doesn\'t come before you speak — it grows while you speak.'
        ],
        vocab: [
          { en: 'tucked into', he: 'חבוי בתוך' },
          { en: 'at first glance', he: 'במבט ראשון' },
          { en: 'aroma', he: 'ניחוח' },
          { en: 'regardless of', he: 'ללא קשר ל־' },
          { en: 'proof', he: 'הוכחה' },
          { en: 'accidentally', he: 'בטעות / במקרה' },
          { en: 'broke the ice', he: 'שבר את הקרח' },
          { en: 'entire', he: 'שלם / מלא' },
          { en: 'confidence', he: 'ביטחון עצמי' },
          { en: 'fluency', he: 'שטף דיבור' }
        ],
        questions: [
          { q: 'What makes "Babel Cup" different on Wednesday evenings?', a: 'Every table hosts a conversation in a different language.' },
          { q: 'How are mistakes treated at the café?', a: 'Nobody laughs at them; they are treated as proof that you are stretching your brain.' },
          { q: 'What funny mistake did the Canadian traveler share?', a: 'She once accidentally asked for "soap" instead of "soup" in Spain.' },
          { q: 'What happened after her story broke the ice?', a: 'The narrator relaxed and spoke English freely for an entire hour.' },
          { q: 'What does the final sentence mean to you as a language learner?', a: 'Confidence grows through actually speaking, not by waiting to be perfect first.' }
        ]
      },
      {
        id: 'b1-4',
        title: 'How Bees Communicate Through Dance',
        heTitle: 'איך דבורים מדברות בעזרת ריקוד',
        icon: '🐝',
        focus: 'מאמר מדעי קצר · הווה פשוט · סיבה ותוצאה',
        paragraphs: [
          'If you found a field full of delicious food, how would you give directions to your friends without a map or a phone?\nHoneybees solved this challenge millions of years ago using one of nature\'s most remarkable inventions: the "waggle dance."',
          'When a scout bee discovers flowers rich in nectar, she flies straight back to the dark hive and performs a figure-eight dance on the honeycomb.\nEvery movement carries exact information.\nThe angle of her dance relative to gravity tells the other bees which direction to fly compared to the sun.',
          'Even more astonishing is how she measures distance.\nThe longer she waggles her body in the center of the figure-eight, the farther away the flowers are.\nA one-second waggle roughly means the food is about one kilometer from the hive!\nMeanwhile, the other bees touch her with their antennae to smell the exact scent of the flowers.',
          'Thanks to this tiny dance, a colony of fifty thousand bees works with incredible efficiency.\nBy pollinating fruit trees, vegetables, and wildflowers, these brilliant dancers quietly help feed the entire planet.'
        ],
        vocab: [
          { en: 'remarkable', he: 'יוצא דופן / מרשים' },
          { en: 'scout', he: 'סיירת / גששת' },
          { en: 'nectar', he: 'צוף' },
          { en: 'hive', he: 'כוורת' },
          { en: 'angle', he: 'זווית' },
          { en: 'gravity', he: 'כוח הכבידה' },
          { en: 'astonishing', he: 'מדהים' },
          { en: 'roughly', he: 'בערך / בקירוב' },
          { en: 'efficiency', he: 'יעילות' },
          { en: 'pollinating', he: 'מאביקות' }
        ],
        questions: [
          { q: 'What problem does the honeybee\'s "waggle dance" solve?', a: 'It gives other bees exact directions to flowers rich in nectar without a map.' },
          { q: 'What does the angle of the dance tell the other bees?', a: 'Which direction to fly compared to the sun.' },
          { q: 'How does the scout bee show how far away the flowers are?', a: 'By how long she waggles her body (about 1 second per kilometer).' },
          { q: 'Why do the other bees touch her with their antennae?', a: 'To smell the exact scent of the flowers.' },
          { q: 'Why are honeybees so important for the whole planet?', a: 'Because by pollinating crops and wildflowers, they help produce much of our food.' }
        ]
      },
      {
        id: 'b1-5',
        title: 'A Message in a Bottle Fifty Years Later',
        heTitle: 'מכתב בבקבוק אחרי חמישים שנה',
        icon: '🍾',
        focus: 'נרטיב בעבר · תיאור מפורט · שאלות השערה',
        paragraphs: [
          'Early one winter morning, after a fierce storm had swept across the coast, two cousins walked along a deserted stretch of beach looking for sea glass.\nHalf-buried in wet seaweed lay a thick green glass bottle sealed tightly with darkened wax.\nInside, they could clearly see a rolled-up sheet of yellowed paper.',
          'Back at home, they carefully opened the bottle and unfolded the fragile letter.\nWritten in neat blue ink, the note was dated November 14, 1976, and signed by a thirteen-year-old boy named Nikos from a Greek island across the Mediterranean.\nHe had written about his love for sailing, described his small harbor, and asked whoever found the bottle to reply with a description of their own town.',
          'With their parents\' help, the cousins searched online for the village mentioned in the letter and contacted the local town hall.\nTo everyone\'s amazement, Nikos still lived near the same harbor — now a retired boat builder with three grandchildren!\nTwo weeks later, the two families met on a joyful video call.',
          'Nikos held up a faded map of the sea while the cousins showed him the exact spot where the bottle had washed ashore.\nA single curious note had drifted for half a century to build a brand-new friendship.'
        ],
        vocab: [
          { en: 'fierce', he: 'עז / סוער' },
          { en: 'deserted', he: 'שומם / ריק מאדם' },
          { en: 'sealed', he: 'אטום / חתום' },
          { en: 'fragile', he: 'שביר / עדין' },
          { en: 'ink', he: 'דיו' },
          { en: 'harbor', he: 'נמל' },
          { en: 'amazement', he: 'תדהמה' },
          { en: 'retired', he: 'בגמלאות / פרש מעבודה' },
          { en: 'washed ashore', he: 'נסחף אל החוף' },
          { en: 'drifted', he: 'נסחף / שט עם הזרם' }
        ],
        questions: [
          { q: 'When and where did the two cousins find the bottle?', a: 'Early on a winter morning after a storm, half-buried in wet seaweed on a deserted beach.' },
          { q: 'Who wrote the letter inside, and when was it dated?', a: 'A 13-year-old boy named Nikos from a Greek island, dated November 14, 1976.' },
          { q: 'How did the cousins manage to locate Nikos?', a: 'They searched online for his village and contacted the local town hall.' },
          { q: 'What was Nikos doing fifty years later?', a: 'He was a retired boat builder living near the same harbor with three grandchildren.' },
          { q: 'If you sent a message in a bottle today, what would you write inside?', a: 'Open speaking prompt — encourage rich descriptions and future/conditional forms.' }
        ]
      },
      {
        id: 'b1-6',
        title: 'Vertical Forests in Modern Cities',
        heTitle: 'יערות אנכיים בערים מודרניות',
        icon: '🌿',
        focus: 'אדריכלות וסביבה · השוואות · עתיד',
        paragraphs: [
          'When people picture a large modern city, they usually imagine endless walls of concrete, steel, and glass.\nIn summer, these hard surfaces absorb heat all day, turning city streets into uncomfortable ovens.\nTo change this, innovative architects in cities like Milan and Singapore began designing "vertical forests" — apartment towers covered from top to bottom in living trees and shrubs.',
          'Building a forest in the sky requires clever engineering.\nBalconies must be reinforced to support heavy soil and mature trees, while special irrigation pipes deliver recycled rainwater directly to every plant.\nGardeners even rappel down the sides of the buildings twice a year, like mountain climbers, to trim the branches safely.',
          'The results are far more than decorative.\nA single vertical forest tower can hold over eight hundred trees, producing fresh oxygen, filtering dust from the air, and shading apartments naturally so residents use less air conditioning.\nBirds, butterflies, and ladybugs quickly move in, turning concrete neighborhoods into vibrant ecosystems.',
          'As urban populations continue to grow, blending nature directly into architecture may become one of the smartest ways to make future cities healthier and cooler.'
        ],
        vocab: [
          { en: 'concrete', he: 'בטון' },
          { en: 'absorb', he: 'לספוג' },
          { en: 'innovative', he: 'חדשני' },
          { en: 'reinforced', he: 'מחוזק' },
          { en: 'irrigation', he: 'השקיה' },
          { en: 'recycled', he: 'ממוחזר' },
          { en: 'trim', he: 'לגזום' },
          { en: 'oxygen', he: 'חמצן' },
          { en: 'residents', he: 'דיירים / תושבים' },
          { en: 'ecosystem', he: 'מערכת אקולוגית' }
        ],
        questions: [
          { q: 'Why do traditional city streets get so hot in summer?', a: 'Because concrete, steel, and glass absorb heat all day.' },
          { q: 'What engineering features are needed to grow trees on tall buildings?', a: 'Reinforced balconies for heavy soil and special irrigation pipes using recycled rainwater.' },
          { q: 'How do gardeners trim the trees on the outside of the towers?', a: 'They rappel down the sides of the buildings like mountain climbers twice a year.' },
          { q: 'List three environmental benefits of vertical forests.', a: 'They produce oxygen, filter dust, cool/shade apartments, and attract wildlife.' },
          { q: 'Would you like to live in a vertical forest building? Why?', a: 'Open opinion question — compare pros and cons.' }
        ]
      },
      {
        id: 'b1-7',
        title: 'Breaking Through the Week-Three Wall',
        heTitle: 'לפרוץ את מחסום השבוע השלישי',
        icon: '🎸',
        focus: 'התמדה ולמידה · מודאלים ועצות · זמנים מעורבים',
        paragraphs: [
          'Almost everyone knows the excitement of starting a brand-new skill — whether it is playing guitar, skateboarding, or speaking a new language.\nDuring the first week, every small step feels thrilling.\nBy week three, however, many beginners hit what coaches call "the frustration wall": progress suddenly feels slow, and quitting looks tempting.',
          'When Maya started learning classical guitar, she hit that exact wall.\nHer fingers hurt from pressing the strings, and changing between chords took twice as long as she hoped.\nOne evening she closed her music book and told her instructor, "Maybe I just don\'t have natural talent for this."',
          'Her instructor smiled and suggested a tiny change in strategy.\nInstead of practicing the whole song nervously for forty minutes, Maya practiced only the single hardest chord transition slowly for five minutes a day.\nShe recorded herself once a week so she could actually hear her progress over time.',
          'Three weeks later, Maya played the entire piece smoothly without pausing.\nTalent can give you a nice head start, she realized, but smart, patient practice is what carries you over the wall.'
        ],
        vocab: [
          { en: 'excitement', he: 'התרגשות' },
          { en: 'frustration', he: 'תסכול' },
          { en: 'tempting', he: 'מפתה' },
          { en: 'chords', he: 'אקורדים' },
          { en: 'instructor', he: 'מדריך / מורה' },
          { en: 'strategy', he: 'אסטרטגיה / שיטה' },
          { en: 'transition', he: 'מעבר' },
          { en: 'smoothly', he: 'בצורה חלקה' },
          { en: 'head start', he: 'יתרון התחלתי' },
          { en: 'patient', he: 'סבלני' }
        ],
        questions: [
          { q: 'What is "the frustration wall" that beginners often face in week three?', a: 'The point where progress suddenly feels slow and quitting looks tempting.' },
          { q: 'Why did Maya think she didn\'t have natural talent?', a: 'Her fingers hurt and switching chords took much longer than she hoped.' },
          { q: 'What new practice strategy did her instructor suggest?', a: 'Practicing just the hardest chord transition slowly for 5 minutes a day and recording weekly progress.' },
          { q: 'What was the result three weeks later?', a: 'Maya played the entire piece smoothly without pausing.' },
          { q: 'Can you share a time when patient practice helped you master something hard?', a: 'Personal storytelling prompt using Past Simple and connectors.' }
        ]
      },
      {
        id: 'b1-8',
        title: 'The Midnight Train Across the Mountains',
        heTitle: 'רכבת החצות שחוצה את ההרים',
        icon: '🚆',
        focus: 'תיאור חוויית מסע · תארים עשירים · דיאלוג',
        paragraphs: [
          'Traveling by night train feels like stepping into another era.\nLast April, my family boarded a sleeper train in Zurich at ten thirty PM, heading south toward northern Italy.\nOur compact cabin had fold-down bunk beds, crisp white sheets, and a wide window framing the glowing station lamps.',
          'As the train glided smoothly out of the city, the gentle rhythmic clatter of the tracks quickly made everyone sleepy.\nYet I stayed awake on the top bunk with the curtain slightly open, watching dark pine forests and silver lakes drift past under a bright moon.\nAround midnight, we entered a long mountain tunnel, and the glass turned into a dark mirror.',
          'When I woke up at six forty-five the next morning, the scenery had transformed completely.\nInstead of snowy peaks, warm golden sunlight spilled across olive groves, terracotta rooftops, and steep green vineyards.\nOver hot espresso and fresh rolls in the dining car, we chatted with an Italian photographer who recommended a hidden lakeside town.',
          'Flying would have been faster, of course, but taking the train turned the journey itself into the highlight of our trip.'
        ],
        vocab: [
          { en: 'era', he: 'תקופה / עידן' },
          { en: 'boarded', he: 'עלו (לרכבת/מטוס)' },
          { en: 'compact', he: 'קומפקטי' },
          { en: 'bunk beds', he: 'מיטות קומותיים' },
          { en: 'glided', he: 'גלשה / נעה בחלקות' },
          { en: 'rhythmic', he: 'קצבי' },
          { en: 'scenery', he: 'נוף' },
          { en: 'transformed', he: 'השתנה לגמרי' },
          { en: 'vineyards', he: 'כרמים' },
          { en: 'highlight', he: 'גולת הכותרת' }
        ],
        questions: [
          { q: 'Where did the family\'s train journey begin and where was it heading?', a: 'It began in Zurich at 10:30 PM and headed south toward northern Italy.' },
          { q: 'What did the narrator see from the top bunk before midnight?', a: 'Dark pine forests and silver lakes under a bright moon.' },
          { q: 'How had the scenery changed by six forty-five the next morning?', a: 'From snowy peaks and pine forests to sunny olive groves, terracotta roofs, and green vineyards.' },
          { q: 'Who did the family meet in the dining car?', a: 'An Italian photographer who recommended a hidden lakeside town.' },
          { q: 'Why did the narrator prefer the train even though flying is faster?', a: 'Because the train turned the journey itself into the highlight of the trip.' }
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
