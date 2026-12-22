/* News & interesting facts module (Lamdaa).
   - Articles have language variants (fr, ar_spoken_he, later en/es/he), each with
     level, short body, glossary (Hebrew) and an audio language for /api/tts.
   - Content sources are real web sources; articles are short summaries in our
     own words with a link to the source (no full copies).
   - Pilot gate: only pilotKeys (AVIV) see the module until approvedForAll.
   - Muse channel: content requests queue -> Muse returns articles -> admin approves.
*/

export const NEWS_KEY = 'news.module.v1';

export const TOPICS = Object.freeze([
  { id: 'history', label: 'היסטוריה', emoji: '🏺' },
  { id: 'science', label: 'מדע', emoji: '🔬' },
  { id: 'world', label: 'העולם', emoji: '🌍' },
  { id: 'facts', label: 'עובדות מעניינות', emoji: '✨' },
  { id: 'news', label: 'חדשות', emoji: '📰' },
]);

export const LANGUAGES = Object.freeze({
  fr: { id: 'fr', label: 'צרפתית', short: 'FR', ttsLang: 'fr', dir: 'ltr' },
  ar_spoken_he: { id: 'ar_spoken_he', label: 'ערבית מדוברת (תעתיק עברי)', short: 'ערבית', ttsLang: 'he', dir: 'rtl' },
  en: { id: 'en', label: 'אנגלית', short: 'EN', ttsLang: 'en', dir: 'ltr' },
  es: { id: 'es', label: 'ספרדית', short: 'ES', ttsLang: 'es', dir: 'ltr' },
  he: { id: 'he', label: 'עברית', short: 'HE', ttsLang: 'he', dir: 'rtl' },
});

export const PILOT_LANGUAGES = Object.freeze(['fr', 'ar_spoken_he']);

export function languageForLearning(learningLanguage) {
  const ll = String(learningLanguage || '').trim();
  if (/french/i.test(ll)) return 'fr';
  if (/arab/i.test(ll)) return 'ar_spoken_he';
  if (/spanish/i.test(ll)) return 'es';
  if (/hebrew/i.test(ll)) return 'he';
  if (/english/i.test(ll)) return 'en';
  return 'en';
}

export function topicById(id) {
  return TOPICS.find((t) => t.id === id) || { id, label: id, emoji: '📰' };
}

const TEST_ARTICLES = Object.freeze([
  {
    id: 'tutankhamun-tomb-1922',
    topic: 'history',
    emoji: '🏺',
    pilotOnly: true,
    createdBy: 'seed-test',
    he: {
      title: 'גילוי קברו של תות ענח׳ אמון',
      summary: 'ב-1922 הארכיאולוג הווארד קרטר מצא את קברו של מלך מצרי צעיר, כמעט שלם.',
    },
    sources: [
      { name: 'The Metropolitan Museum of Art — Discovering Tutankhamun', url: 'https://www.metmuseum.org/exhibitions/listings/2006/discovering-tutankhamun' },
      { name: 'Griffith Institute, Oxford — Tutankhamun: Anatomy of an Excavation', url: 'https://tutankhamun.griffith.ox.ac.uk/stories/tutankhamun-his-life-tomb-and-curse' },
    ],
    variants: {
      fr: {
        lang: 'fr', level: 'A2', dir: 'ltr', audioLang: 'fr',
        title: 'La découverte du tombeau de Toutânkhamon',
        summary: 'En 1922, un archéologue anglais trouve le tombeau d’un jeune roi égyptien.',
        body: [
          'Le 4 novembre 1922, l’archéologue Howard Carter trouve un escalier dans la Vallée des Rois, en Égypte. C’est le début d’une grande découverte.',
          'Howard Carter cherche depuis plusieurs années. Un riche Anglais, Lord Carnarvon, paie son travail.',
          'Le 26 novembre, Carter regarde dans le tombeau avec une bougie. Il voit beaucoup d’objets en or : des statues, des chariots et des bijoux. Il dit : « Je vois des choses merveilleuses ! »',
          'Le tombeau est celui de Toutânkhamon, un jeune roi qui a vécu il y a plus de 3 000 ans. Il est presque intact. Aujourd’hui, ses objets sont célèbres dans le monde entier.',
        ],
        glossary: [
          { term: 'un tombeau', he: 'קבר' },
          { term: 'un archéologue', he: 'ארכיאולוג' },
          { term: 'une bougie', he: 'נר' },
          { term: 'un objet en or', he: 'חפץ מזהב' },
          { term: 'un chariot', he: 'מרכבה' },
          { term: 'merveilleux', he: 'נפלא, מופלא' },
          { term: 'intact', he: 'שלם, ללא פגע' },
        ],
      },
      ar_spoken_he: {
        lang: 'ar_spoken_he', level: 'A2', dir: 'rtl', audioLang: 'he',
        title: 'אִכְתִּשָאף קַבְּר תוּת עַנְח׳ אַמוּן',
        summary: 'בְּ־1922, אַל־אַתַארִי הוּאַרְד כַּארְתֶר לַקָא קַבְּר מַלֶכּ מַצְרִי צְעִ׳יר.',
        body: [
          'בְּ־4 נוֹבֶמְבֶּר 1922, אַל־אַתַארִי הוּאַרְד כַּארְתֶר לַקָא אִסְלַאם (סוּלַּם) בְּוָאדִי אַל־מֻלוּכ, בְּמַצַר. הָאדַא כַּאן בִּדַּאיַת אִכְתִּשָאף כְּבִּיר.',
          'כַּארְתֶר כַּאן יִדַוִּר מִן סְנִין. רַג׳וּל אִנְגְלִיזִי עַ׳נִי, לוּרְד קַארְנַארְבוֹן, כַּאן יִדְפַע עַלַא שֻׁע׳לוֹ.',
          'בְּ־26 נוֹבֶמְבֶּר, כַּארְתֶר בַּסַּט עַלַא אַל־קַבְּר וְשָאף גוּוַא בִּשַׁמְעָה. שָאף כְּתִיר אַשְׁיַאא מִן דַהַב: תַּמַאתִיל, עַרַבַּיַּאת וְחֻלִי. גַאל: «בַּשוּף אַשְׁיַאא חִלְוֶה כְּתִיר!»',
          'הַדַא אַל־קַבְּר לַא מַלֶכּ תוּת עַנְח׳ אַמוּן, מַלֶכּ צְעִ׳יר עָאשׁ מִן אַקְתַר מִן 3,000 סַנֶה. אַל־קַבְּר כַּאן תַקְרִיבּ מַסְלוּם. אַל־יוֹם, אַל־אַשְׁיַאא תַאעוּ חַ׳ארְגַ׳ה בִּכֻּל אַל־עַאלַם.',
        ],
        glossary: [
          { term: 'אַתַארִי (أثري)', he: 'ארכיאולוג' },
          { term: 'סוּלַּם (سلّم)', he: 'סולם' },
          { term: 'וָאדִי אַל־מֻלוּכ (وادي الملوك)', he: 'עמק המלכים' },
          { term: 'דַהַב (ذهب)', he: 'זהב' },
          { term: 'תַמַאתִיל (تماثيل)', he: 'פסלים' },
          { term: 'עַרַבַּיַּאת (عربيات)', he: 'מרכבות' },
          { term: 'חֻלִי (حلي)', he: 'תכשיטים' },
          { term: 'מַסְלוּם (مسلّم)', he: 'שלם, ללא פגע' },
          { term: 'צְעִ׳יר (زغير)', he: 'צעיר, קטן' },
        ],
      },
    },
  },
  {
    id: 'venus-day-longer-than-year',
    topic: 'science',
    emoji: '🔬',
    pilotOnly: true,
    createdBy: 'seed-test',
    he: {
      title: 'של נוגה: יום ארוך יותר משנה',
      summary: 'נוגה מסתובבת לאט מאוד ובכיוון ההפוך מכדור הארץ, ולכן יום שם ארוך משנה.',
    },
    sources: [
      { name: 'NASA Science — Venus: Facts', url: 'https://science.nasa.gov/venus/facts' },
      { name: 'NASA Space Place — All About Venus', url: 'https://spaceplace.nasa.gov/all-about-venus' },
    ],
    variants: {
      fr: {
        lang: 'fr', level: 'A2', dir: 'ltr', audioLang: 'fr',
        title: 'Sur Vénus, un jour dure plus longtemps qu’une année',
        summary: 'Vénus tourne très lentement sur elle-même, et dans le sens inverse de la Terre.',
        body: [
          'Vénus est la planète la plus proche de la Terre. Elle est presque de la même taille que la Terre, mais elle est très différente.',
          'Sur Vénus, une année dure 225 jours terrestres : c’est le temps nécessaire pour faire le tour du Soleil. Mais un jour dure 243 jours terrestres, parce que la planète tourne très lentement sur elle-même.',
          'Résultat : sur Vénus, un jour est un peu plus long qu’une année !',
          'La planète tourne aussi dans le sens inverse de la Terre. Alors, sur Vénus, le Soleil se lève à l’ouest et se couche à l’est. Et il fait très chaud : environ 460 °C au sol.',
        ],
        glossary: [
          { term: 'une planète', he: 'כוכב לכת' },
          { term: 'une année', he: 'שנה' },
          { term: 'tourner sur elle-même', he: 'להסתובב סביב עצמו' },
          { term: 'dans le sens inverse', he: 'בכיוון ההפוך' },
          { term: 'se lever', he: 'לזרוח (השמש)' },
          { term: 'se coucher', he: 'לשקוע (השמש)' },
          { term: 'au sol', he: 'על הקרקע' },
        ],
      },
      ar_spoken_he: {
        lang: 'ar_spoken_he', level: 'A2', dir: 'rtl', audioLang: 'he',
        title: 'פִי זוּהְרָה, אַל־יוֹם אַטְוַל מִן אַל־סַנֶה',
        summary: 'זוּהְרָה תִדוּר בִּשְׁוֵי שְׁוֵי וּבְּאִתִּגָ׳אח מֻעַאכֶּס לַאל־אַרְד׳.',
        body: [
          'זוּהְרָה הִי אַקְרַב כּוֹכַּב לַאל־אַרְד׳. הִי תַקְרִיבּ בְּנַפְס חַגְ׳ם אַל־אַרְד׳, בַּס הִי מֻחְ׳תַלְפָה כְּתִיר.',
          'עַלַא זוּהְרָה, אַל־סַנֶה הִי 225 יוֹם עַלַא אַל־אַרְד׳: הַאדַא אַל־וַקְת לִדוּר חַוַאלֵּי אַל־שַׁמְס. בַּס אַל־יוֹם הוּ 243 יוֹם, לַאַן אַל־כּוֹכַּב יִדוּר בִּשְׁוֵי שְׁוֵי עַל נַפְסוֹ.',
          'אַל־נַתִיגֶ׳ה: עַלַא זוּהְרָה, אַל־יוֹם אַטְוַל שְׁוֵי מִן אַל־סַנֶה!',
          'כְּמַאן, אַל־כּוֹכַּב יִדוּר בְּאִתִּגָ׳אח מֻעַאכֶּס לַאל־אַרְד׳. עַשָאן הֵיכ, אַל־שַׁמְס תִטְלַע מִן אַל־עַ׳רְב וּתִעְ׳רִב מִן אַל־שַׁרְק. וְהוּ חַאר כְּתִיר: תַקְרִיבּ 460 דַרַגֶ׳ה עַלַא אַל־אַרְד׳.',
        ],
        glossary: [
          { term: 'כּוֹכַּב (كوكب)', he: 'כוכב לכת' },
          { term: 'תַקְרִיבּ (تقريب)', he: 'בערך, כמעט' },
          { term: 'יִדוּר (يدور)', he: 'מסתובב' },
          { term: 'עַל נַפְסוֹ (على نفسه)', he: 'סביב עצמו' },
          { term: 'אַל־נַתִיגֶ׳ה (النتيجة)', he: 'התוצאה' },
          { term: 'מֻעַאכֶּס (معاكس)', he: 'הפוך, מנוגד' },
          { term: 'עַשָאן הֵיכ (عشان هيك)', he: 'בגלל זה' },
          { term: 'תִטְלַע (تطلع)', he: 'זורחת' },
          { term: 'תִעְ׳רִב (تغرب)', he: 'שוקעת' },
          { term: 'חַאר (حار)', he: 'חם' },
        ],
      },
    },
  },
  {
    id: 'shinkansen-1964',
    topic: 'world',
    emoji: '🌍',
    pilotOnly: true,
    createdBy: 'seed-test',
    he: {
      title: 'השינקנסן: הרכבת המהירה הראשונה בעולם',
      summary: 'ב-1 באוקטובר 1964 חיברה הרכבת היפנית טוקיו ואוסקה בארבע שעות בלבד.',
    },
    sources: [
      { name: 'Encyclopædia Britannica — Shinkansen', url: 'https://www.britannica.com/topic/Shinkansen' },
      { name: 'NHK World — Japan Railway Journal: Tokaido Shinkansen', url: 'https://www3.nhk.or.jp/nhkworld/en/shows/2049150' },
    ],
    variants: {
      fr: {
        lang: 'fr', level: 'A2', dir: 'ltr', audioLang: 'fr',
        title: 'Le Shinkansen : le premier train à grande vitesse du monde',
        summary: 'Le 1er octobre 1964, un train japonais relie Tokyo à Osaka en quatre heures.',
        body: [
          'Le 1er octobre 1964, le Japon ouvre la première ligne de train à grande vitesse du monde : le Shinkansen.',
          'Le train va de Tokyo à Osaka, une distance d’environ 550 kilomètres. Il roule à 210 km/h et fait le trajet en quatre heures.',
          'Les Japonais l’appellent le « train-balle » à cause de la forme de son nez. Le Shinkansen est lancé juste avant les Jeux olympiques de Tokyo, en 1964.',
          'Aujourd’hui, les trains Shinkansen roulent jusqu’à 320 km/h. Le Shinkansen est devenu un symbole du Japon.',
        ],
        glossary: [
          { term: 'à grande vitesse', he: 'במהירות גבוהה' },
          { term: 'relier', he: 'לחבר (בין מקומות)' },
          { term: 'environ', he: 'בערך' },
          { term: 'le trajet', he: 'הנסיעה, המסלול' },
          { term: 'le nez', he: 'האף' },
          { term: 'lancer', he: 'להשיק, להפעיל' },
          { term: 'un symbole', he: 'סמל' },
        ],
      },
      ar_spoken_he: {
        lang: 'ar_spoken_he', level: 'A2', dir: 'rtl', audioLang: 'he',
        title: 'אַל־שִׁינְקַאנְסֶן: אַוַּל קִטַאר סַרִיעַ פִּי אַל־עַאלַם',
        summary: 'בְּ־1 אוּכְּתוּבֶּר 1964, קִטַאר יַאבָּאנִי וַסַּל בֵּין טוֹקְיוֹ וְאוֹסַאכָּא בְּאַרְבַּע סַעַאת.',
        body: [
          'בְּ־1 אוּכְּתוּבֶּר 1964, אַל־יַאבָּאן פַתְחַת אַוַּל חַט קִטַאר סַרִיעַ פִּי אַל־עַאלַם: אַל־שִׁינְקַאנְסֶן.',
          'אַל־קִטַאר יִמְשִׁי מִן טוֹקְיוֹ לְאוֹסַאכָּא, מַסָאפֶה תַקְרִיבּ 550 כִּילוּמִטֶר. יִמְשִׁי עַלַא 210 כִּילוּמִטֶר בִּסַּאעָה, וְיַחְ׳לַץ אַל־טַרִיק בְּאַרְבַּע סַעַאת.',
          'אַל־יַאבָּאנִיִּין יִסַמּוּהוּ «קִטַאר רַצָּאצָה» עַשָאן שַׁכֶּל אַנְפוֹ. אַל־שִׁינְקַאנְסֶן בַּדַא קֻבֵּל אוּלַמְפִּיַּאד טוֹקְיוֹ 1964.',
          'אַל־יוֹם, אַל־קִטַארַאת אַל־שִׁינְקַאנְסֶן יִמְשוּ עַלַא 320 כִּילוּמִטֶר בִּסַּאעָה. וְאַל־שִׁינְקַאנְסֶן צָאר רַמְז לַאל־יַאבָּאן.',
        ],
        glossary: [
          { term: 'סַרִיעַ (سريع)', he: 'מהיר' },
          { term: 'חַט (خط)', he: 'קו (רכבת)' },
          { term: 'מַסָאפֶה (مسافة)', he: 'מרחק' },
          { term: 'יַחְ׳לַץ (يخلص)', he: 'מסיים, משלים' },
          { term: 'רַצָּאצָה (رصاصة)', he: 'כדור (ירי)' },
          { term: 'אַנְפוֹ (أنفو)', he: 'האף שלו (במדוברת)' },
          { term: 'קֻבֵּל (قبل)', he: 'לפני' },
          { term: 'צָאר (صار)', he: 'נהיה, הפך' },
          { term: 'רַמְז (رمز)', he: 'סמל' },
        ],
      },
    },
  },
]);

function seedRequests(nowIso) {
  return [
    {
      id: 'mreq_seed_history_fr',
      topic: 'history',
      topicLabel: 'היסטוריה',
      level: 'A2',
      targetLanguages: ['fr', 'ar_spoken_he'],
      brief: 'תקציר קצר על אירוע היסטורי ידוע, בצרפתית A2 ובערבית מדוברת בתעתיק עברי, עם מקורות אמיתיים.',
      source: null,
      status: 'pending_muse',
      requestedBy: 'seed-test',
      createdAt: nowIso,
    },
    {
      id: 'mreq_seed_science_fr',
      topic: 'science',
      topicLabel: 'מדע',
      level: 'A2',
      targetLanguages: ['fr', 'ar_spoken_he'],
      brief: 'עובדה מדעית מעניינת (חלל / טבע / גוף האדם) בשפה פשוטה, עם ביאור מילים קשות בעברית ומקור אמיתי.',
      source: null,
      status: 'pending_muse',
      requestedBy: 'seed-test',
      createdAt: nowIso,
    },
    {
      id: 'mreq_seed_world_fr',
      topic: 'world',
      topicLabel: 'העולם',
      level: 'A2',
      targetLanguages: ['fr', 'ar_spoken_he'],
      brief: 'דבר מעניין שקורה בעולם (תרבות, טכנולוגיה, מקום מיוחד) בשפה פשוטה, עם מקור אמיתי.',
      source: null,
      status: 'pending_muse',
      requestedBy: 'seed-test',
      createdAt: nowIso,
    },
  ];
}

export function seedNotifications(articles, nowIso) {
  const list = [];
  let i = 0;
  for (const article of articles) {
    const topic = topicById(article.topic);
    const langs = Object.keys(article.variants || {});
    const fr = article.variants?.fr;
    const title = `${topic.emoji} כתבה חדשה (טסט): ${article.he?.title || fr?.title || article.id}`;
    const body = `${topic.label} · ${fr ? `צרפתית ${fr.level}` : ''}${fr && langs.includes('ar_spoken_he') ? ' + ערבית מדוברת בתעתיק עברי' : ''}. ${article.he?.summary || ''}`.trim();
    list.push({
      id: `ntf_seed_${article.id}_AVIV`,
      studentKey: 'AVIV',
      articleId: article.id,
      topic: article.topic,
      emoji: topic.emoji,
      title,
      body,
      test: true,
      createdAt: new Date(Date.parse(nowIso) - (3 - i) * 60000).toISOString(),
      readAt: null,
    });
    i += 1;
  }
  return list;
}

export function createSeedState(nowIso = new Date().toISOString()) {
  const articles = TEST_ARTICLES.map((a) => ({
    ...JSON.parse(JSON.stringify(a)),
    status: 'published',
    pilotOnly: true,
    createdAt: nowIso,
    publishedAt: nowIso,
    pilotApprovedByAviv: false,
  }));
  return {
    config: {
      pilotOnly: true,
      pilotKeys: ['AVIV'],
      approvedForAll: false,
      testMode: true,
      disclaimer: 'תקצירים קצרים במילים שלנו על בסיס מקורות אמיתיים; הקישור למקור מצורף לכל כתבה.',
      createdAt: nowIso,
    },
    userPrefs: {
      AVIV: {
        topics: ['history', 'science', 'world'],
        enabled: true,
        languages: ['fr', 'ar_spoken_he'],
        read: {},
        updatedAt: nowIso,
      },
    },
    articles,
    contentRequests: seedRequests(nowIso),
    notifications: seedNotifications(articles, nowIso),
    log: [{ at: nowIso, type: 'seed', note: 'פיד טסט לאביב: 3 כתבות בצרפתית + ערבית מדוברת בתעתיק עברי' }],
    rev: 0,
    updated: nowIso,
  };
}

export function normalizeState(raw) {
  const base = createSeedState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    config: { ...base.config, ...(raw.config || {}) },
    userPrefs: raw.userPrefs && typeof raw.userPrefs === 'object' ? raw.userPrefs : base.userPrefs,
    articles: Array.isArray(raw.articles) ? raw.articles : base.articles,
    contentRequests: Array.isArray(raw.contentRequests) ? raw.contentRequests : [],
    notifications: Array.isArray(raw.notifications) ? raw.notifications : [],
    log: Array.isArray(raw.log) ? raw.log : [],
  };
}

function logEvent(state, type, extra = {}) {
  state.log = Array.isArray(state.log) ? state.log : [];
  state.log.push({ at: new Date().toISOString(), type, ...extra });
  if (state.log.length > 200) state.log = state.log.slice(-200);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function httpUrl(value) {
  const s = String(value || '').trim();
  return /^https?:\/\/[^\s]+$/i.test(s) ? s : '';
}

export function isPilotKey(state, studentKey) {
  const cfg = state.config || {};
  if (cfg.approvedForAll) return true;
  if (!cfg.pilotOnly) return true;
  return Array.isArray(cfg.pilotKeys) && cfg.pilotKeys.includes(studentKey);
}

export function isPilotTester(state, studentKey) {
  return Array.isArray(state.config?.pilotKeys) && state.config.pilotKeys.includes(studentKey);
}

function languagesForArticle(state, student, studentKey) {
  if (isPilotTester(state, studentKey)) return Object.keys(LANGUAGES);
  const lang = languageForLearning(student?.learningLanguage);
  return lang ? [lang] : [];
}

function prefsFor(state, studentKey) {
  if (!state.userPrefs[studentKey]) {
    state.userPrefs[studentKey] = {
      topics: [],
      enabled: true,
      languages: [],
      read: {},
      updatedAt: new Date().toISOString(),
    };
  }
  const p = state.userPrefs[studentKey];
  p.topics = Array.isArray(p.topics) ? p.topics : [];
  p.read = p.read && typeof p.read === 'object' ? p.read : {};
  return p;
}

export function createNotification(state, studentKey, article, nowIso = new Date().toISOString()) {
  const articleId = article.id;
  const exists = (state.notifications || []).some((n) => n.studentKey === studentKey && n.articleId === articleId);
  if (exists) return null;
  const topic = topicById(article.topic);
  const pref = state.userPrefs?.[studentKey];
  const langs = Object.keys(article.variants || {}).filter((l) => LANGUAGES[l]);
  const shown = isPilotTester(state, studentKey)
    ? langs
    : langs.filter((l) => l === pref?.studentLanguage);
  const fr = article.variants?.fr;
  const parts = [];
  const labelFor = { fr: 'צרפתית', ar_spoken_he: 'ערבית מדוברת בתעתיק עברי', en: 'אנגלית', es: 'ספרדית', he: 'עברית' };
  for (const l of (shown.length ? shown : langs)) {
    const v = article.variants[l];
    if (v) parts.push(`${labelFor[l] || l} ${v.level || ''}`.trim());
  }
  const title = `${topic.emoji} כתבה חדשה${article.test ? ' (טסט)' : ''}: ${article.he?.title || fr?.title || articleId}`;
  const body = `${topic.label} · ${parts.join(' + ')}. ${article.he?.summary || ''}`.trim();
  const notif = {
    id: `ntf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    studentKey,
    articleId,
    topic: article.topic,
    emoji: topic.emoji,
    title,
    body,
    test: Boolean(article.test),
    createdAt: nowIso,
    readAt: null,
  };
  state.notifications = Array.isArray(state.notifications) ? state.notifications : [];
  state.notifications.push(notif);
  if (state.notifications.length > 500) state.notifications = state.notifications.slice(-500);
  return notif;
}

function variantForLanguages(article, allowedLangs) {
  const variants = {};
  for (const lang of allowedLangs) {
    if (article.variants?.[lang] && !variants[lang]) variants[lang] = article.variants[lang];
  }
  return variants;
}

export function feedForStudent(state, student, { lang = '', topic = '' } = {}) {
  const studentKey = student.key;
  const pilot = isPilotKey(state, studentKey);
  if (!pilot) {
    return {
      ok: true,
      locked: true,
      pilotOnly: true,
      message: 'מודול החדשות והעובדות המעניינות בהרצה. הוא ייפתח לכל התלמידים אחרי אישור המורה.',
    };
  }
  const realState = state;
  const pref = realState.userPrefs?.[studentKey] || { topics: [], enabled: true, read: {}, languages: [] };
  const allowed = languagesForArticle(realState, student, studentKey);
  const articles = [];
  for (const article of realState.articles || []) {
    if (article.status !== 'published') continue;
    if (article.pilotOnly && !isPilotKey(realState, studentKey)) continue;
    if (topic && article.topic !== topic) continue;
    let langs = allowed;
    if (lang) langs = langs.filter((l) => l === lang);
    const variants = variantForLanguages(article, langs);
    if (!Object.keys(variants).length) continue;
    const topicInfo = topicById(article.topic);
    articles.push({
      id: article.id,
      topic: article.topic,
      topicLabel: topicInfo.label,
      emoji: topicInfo.emoji,
      image: article.image || `https://picsum.photos/seed/${encodeURIComponent(article.id)}/800/450`,
      heTitle: article.he?.title || '',
      heSummary: article.he?.summary || '',
      test: Boolean(article.test),
      pilotOnly: Boolean(article.pilotOnly),
      pilotApprovedByAviv: Boolean(article.pilotApprovedByAviv),
      sources: article.sources || [],
      createdAt: article.createdAt || '',
      publishedAt: article.publishedAt || '',
      readAt: pref?.read?.[article.id] || null,
      variants,
    });
  }
  articles.sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
  const notifs = (realState.notifications || [])
    .filter((n) => n.studentKey === studentKey)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 30);
  const languages = allowed
    .filter((l) => LANGUAGES[l])
    .map((l) => ({ ...LANGUAGES[l], available: (realState.articles || []).some((a) => a.status === 'published' && a.variants?.[l]) }));
  return {
    ok: true,
    locked: false,
    pilot,
    studentKey,
    displayName: student.displayName || student.username || '',
    level: student.level || 'A2',
    topics: TOPICS,
    languages,
    prefs: {
      topics: pref?.topics || [],
      enabled: pref?.enabled !== false,
      updatedAt: pref?.updatedAt || '',
    },
    notifications: notifs,
    unread: notifs.filter((n) => !n.readAt).length,
    articles,
    disclaimer: realState.config.disclaimer,
    testMode: Boolean(realState.config.testMode),
  };
}

export function updatePrefs(state, studentKey, body = {}, student = null) {
  const next = clone(state);
  const pref = prefsFor(next, studentKey);
  if (student?.learningLanguage) pref.studentLanguage = languageForLearning(student.learningLanguage);
  else if (!isPilotTester(next, studentKey) && !body.languages) pref.studentLanguage = pref.studentLanguage || 'en';
  if (Array.isArray(body.topics)) {
    const valid = new Set(TOPICS.map((t) => t.id));
    pref.topics = [...new Set(body.topics.map(String).filter((t) => valid.has(t)))];
  }
  if (typeof body.enabled === 'boolean') pref.enabled = body.enabled;
  if (Array.isArray(body.languages)) {
    pref.languages = body.languages.map(String).filter((l) => LANGUAGES[l]);
  } else if (pref.studentLanguage) {
    pref.languages = [pref.studentLanguage];
  }
  pref.updatedAt = new Date().toISOString();
  if (pref.enabled !== false && pref.topics.length) {
    for (const article of next.articles || []) {
      if (article.status !== 'published') continue;
      if (article.pilotOnly && !isPilotKey(next, studentKey)) continue;
      if (!pref.topics.includes(article.topic)) continue;
      createNotification(next, studentKey, article, pref.updatedAt);
    }
  }
  logEvent(next, 'prefs-updated', { studentKey, topics: pref.topics, enabled: pref.enabled });
  return { ok: true, state: next, prefs: { topics: pref.topics, enabled: pref.enabled } };
}

export function markArticleRead(state, studentKey, articleId) {
  const next = clone(state);
  const pref = prefsFor(next, studentKey);
  const article = (next.articles || []).find((a) => a.id === articleId);
  if (!article) return { ok: false, status: 404, error: 'הכתבה לא נמצאה' };
  const now = new Date().toISOString();
  pref.read[articleId] = now;
  pref.updatedAt = now;
  for (const n of next.notifications || []) {
    if (n.studentKey === studentKey && n.articleId === articleId && !n.readAt) n.readAt = now;
  }
  logEvent(next, 'article-read', { studentKey, articleId });
  return { ok: true, state: next };
}

export function markNotificationsRead(state, studentKey, id = '') {
  const next = clone(state);
  const now = new Date().toISOString();
  let changed = 0;
  for (const n of next.notifications || []) {
    if (n.studentKey !== studentKey || n.readAt) continue;
    if (id && n.id !== id) continue;
    n.readAt = now;
    changed += 1;
  }
  return { ok: true, state: next, changed };
}

function validateArticleInput(article) {
  if (!article || typeof article !== 'object') return 'חסר אובייקט כתבה';
  const topicIds = new Set(TOPICS.map((t) => t.id));
  if (!topicIds.has(article.topic)) return 'נושא לא תקין';
  const sources = Array.isArray(article.sources) ? article.sources : [];
  if (!sources.length || sources.some((s) => !httpUrl(s?.url))) return 'כל כתבה חייבת מקור עם קישור אמיתי (http/https)';
  if (!article.variants || typeof article.variants !== 'object' || !Object.keys(article.variants).length) return 'חסרים נוסחי שפה (variants)';
  for (const [lang, v] of Object.entries(article.variants)) {
    if (!LANGUAGES[lang]) return `שפה לא נתמכת: ${lang}`;
    if (!v || typeof v.title !== 'string' || !v.title.trim()) return `חסר כותרת בשפה ${lang}`;
    if (!Array.isArray(v.body) || !v.body.length || v.body.some((p) => typeof p !== 'string' || !p.trim())) return `חסר טקסט בשפה ${lang}`;
    if (Array.isArray(v.glossary) && v.glossary.some((g) => !g || !g.term || !g.he)) return `ביאור מילים לא תקין בשפה ${lang}`;
  }
  return '';
}

export function publishArticle(state, articleId, { pilotOnly, test, approvedByAviv = false, actor = 'admin' } = {}) {
  const next = clone(state);
  const article = (next.articles || []).find((a) => a.id === articleId);
  if (!article) return { ok: false, status: 404, error: 'הכתבה לא נמצאה' };
  const err = validateArticleInput(article);
  if (err) return { ok: false, status: 400, error: err };
  const now = new Date().toISOString();
  article.status = 'published';
  article.publishedAt = article.publishedAt || now;
  if (typeof pilotOnly === 'boolean') article.pilotOnly = pilotOnly;
  if (typeof test === 'boolean') article.test = test;
  if (approvedByAviv) article.pilotApprovedByAviv = true;
  const created = [];
  const candidates = new Set(Object.keys(next.userPrefs || {}));
  if (article.pilotOnly) for (const k of next.config.pilotKeys || []) candidates.add(k);
  for (const studentKey of candidates) {
    if (article.pilotOnly && !isPilotKey(next, studentKey)) continue;
    if (next.config.pilotOnly && !(next.config.pilotKeys || []).includes(studentKey) && !next.config.approvedForAll) continue;
    const pref = prefsFor(next, studentKey);
    if (pref.enabled === false) continue;
    if (!pref.topics.length) continue;
    if (!pref.topics.includes(article.topic)) continue;
    const allLangs = Object.keys(article.variants || {});
    let langs = allLangs;
    if (!isPilotTester(next, studentKey)) {
      const mine = pref.studentLanguage || (pref.languages || [])[0] || '';
      langs = allLangs.filter((l) => l === mine);
    }
    if (!langs.length) continue;
    const n = createNotification(next, studentKey, article, now);
    if (n) created.push(n.id);
  }
  logEvent(next, 'article-published', { actor, articleId, pilotOnly: Boolean(article.pilotOnly), notifications: created.length });
  return { ok: true, state: next, article, notificationsCreated: created.length, notificationIds: created };
}

function slugId(value) {
  const base = String(value || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return base || `article-${Date.now().toString(36)}`;
}

export function upsertArticle(state, article, { status = 'pending_review', actor = 'admin', test = false, pilotOnly = true } = {}) {
  const next = clone(state);
  const input = article && typeof article === 'object' ? clone(article) : {};
  input.sources = Array.isArray(input.sources) ? input.sources.map((s) => ({ name: String(s?.name || ''), url: String(s?.url || '') })) : [];
  for (const [lang, v] of Object.entries(input.variants || {})) {
    v.lang = lang;
    v.dir = v.dir || (lang === 'ar_spoken_he' || lang === 'he' ? 'rtl' : 'ltr');
    v.audioLang = v.audioLang || (LANGUAGES[lang]?.ttsLang || 'en');
    v.glossary = Array.isArray(v.glossary) ? v.glossary.map((g) => ({ term: String(g?.term || ''), he: String(g?.he || '') })).filter((g) => g.term && g.he) : [];
  }
  const err = validateArticleInput(input);
  if (err) return { ok: false, status: 400, error: err };
  const now = new Date().toISOString();
  input.id = String(input.id || slugId(input.heTitle || input.he?.title || input.variants?.fr?.title || ''));
  if (next.articles.some((a) => a.id === input.id)) input.id = `${input.id}-${Date.now().toString(36)}`;
  input.status = status;
  input.createdAt = input.createdAt || now;
  input.createdBy = actor;
  input.test = Boolean(test || input.test);
  input.pilotOnly = typeof input.pilotOnly === 'boolean' ? input.pilotOnly : pilotOnly;
  input.variants = input.variants || {};
  input.createdAt = input.createdAt || now;
  input.he = input.he || { title: String(input.heTitle || input.variants?.fr?.title || input.id), summary: String(input.heSummary || '') };
  next.articles.unshift(input);
  logEvent(next, 'article-created', { actor, articleId: input.id, status });
  return { ok: true, state: next, article: input };
}

export function removeArticle(state, articleId, actor = 'admin') {
  const next = clone(state);
  const idx = (next.articles || []).findIndex((a) => a.id === articleId);
  if (idx < 0) return { ok: false, status: 404, error: 'הכתבה לא נמצאה' };
  next.articles.splice(idx, 1);
  logEvent(next, 'article-removed', { actor, articleId });
  return { ok: true, state: next };
}

export function createContentRequest(state, body = {}, actor = 'admin') {
  const next = clone(state);
  const topic = topicById(String(body.topic || 'facts'));
  const req = {
    id: `mreq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    topic: topic.id,
    topicLabel: topic.label,
    level: String(body.level || 'A2'),
    targetLanguages: Array.isArray(body.targetLanguages) && body.targetLanguages.length
      ? body.targetLanguages.filter((l) => LANGUAGES[l])
      : ['fr', 'ar_spoken_he'],
    brief: String(body.brief || '').trim() || `בקשה לכתבה קצרה בנושא ${topic.label} ברמה ${String(body.level || 'A2')} עם מקורות אמיתיים.`,
    source: body.source && httpUrl(body.source.url)
      ? { name: String(body.source.name || ''), url: body.source.url, eventText: String(body.source.eventText || '') }
      : null,
    status: 'pending_muse',
    requestedBy: actor,
    createdAt: new Date().toISOString(),
  };
  next.contentRequests = Array.isArray(next.contentRequests) ? next.contentRequests : [];
  next.contentRequests.unshift(req);
  logEvent(next, 'content-request-created', { actor, requestId: req.id, topic: req.topic });
  return { ok: true, state: next, request: req };
}

export function museQueue(state) {
  const reqs = (state.contentRequests || []).filter((r) => r.status === 'pending_muse');
  return {
    ok: true,
    instructions: 'כתבו כתבה קצרה (3–5 פסקאות) במילים שלכם על בסיס המקור, בלי להמציא עובדות. החזירו POST /api/news/muse/publish עם requestId ו-article (כולל sources עם קישורים אמיתיים, variants לכל שפה עם title/body/glossary בעברית). הכתבה תמתין לאישור אדמין לפני פרסום.',
    queue: reqs,
    topics: TOPICS,
    languages: LANGUAGES,
  };
}

export function musePublish(state, body = {}) {
  const next = clone(state);
  const requestId = String(body.requestId || '');
  const req = (next.contentRequests || []).find((r) => r.id === requestId);
  if (!req) return { ok: false, status: 404, error: 'בקשת התוכן לא נמצאה' };
  if (req.status !== 'pending_muse') return { ok: false, status: 409, error: 'הבקשה כבר טופלה' };
  const raw = body.article && typeof body.article === 'object' ? clone(body.article) : {};
  raw.topic = raw.topic || req.topic;
  raw.heTitle = raw.heTitle || raw.he?.title || '';
  raw.heSummary = raw.heSummary || raw.he?.summary || '';
  if (!Array.isArray(raw.sources) || !raw.sources.length) {
    if (req.source?.url) raw.sources = [{ name: req.source.name || 'מקור', url: req.source.url }];
  } else if (req.source?.url) {
    raw.sources.push({ name: req.source.name || 'מקור', url: req.source.url });
  }
  const result = upsertArticle(next, raw, { status: 'pending_review', actor: 'muse', test: Boolean(req.test) });
  if (!result.ok) return result;
  const out = result.state;
  const reqOut = out.contentRequests.find((r) => r.id === requestId);
  reqOut.status = 'returned';
  reqOut.returnedAt = new Date().toISOString();
  reqOut.articleId = result.article.id;
  logEvent(out, 'muse-publish', { requestId, articleId: result.article.id });
  return { ok: true, state: out, article: result.article, request: reqOut };
}

/* ---------------- Web source scanner (Wikipedia On this day, CC BY-SA) ---------------- */

function classifyEvent(text) {
  const t = String(text || '').toLowerCase();
  if (/(space|planet|nasa|telescope|orbit|satellite|moon|mars|venus|comet|physics|chemistry|dna|vaccine|scientist|discover)/.test(t)) return 'science';
  if (/(war|battle|king|queen|emperor|empire|independence|treaty|revolution|pharaoh|dynasty|president|assassinat|coronat)/.test(t)) return 'history';
  if (/(invent|first|record|launch|opens|opened|bridge|tunnel|train|flight|olympic)/.test(t)) return 'world';
  return 'facts';
}

export function requestsFromWikipediaEvents(state, payload, { date = '', limit = 2, actor = 'scan' } = {}) {
  const next = clone(state);
  const events = Array.isArray(payload?.events) ? payload.events : [];
  const existingUrls = new Set();
  for (const r of next.contentRequests || []) if (r.source?.url) existingUrls.add(r.source.url);
  for (const a of next.articles || []) for (const s of a.sources || []) if (s.url) existingUrls.add(s.url);
  const existingTitles = new Set((next.contentRequests || []).map((r) => String(r.sourceTitle || '').toLowerCase()).filter(Boolean));
  let added = 0;
  const picked = [];
  for (const ev of events) {
    if (added >= limit) break;
    const text = String(ev?.text || '').trim();
    const year = Number(ev?.year) || 0;
    if (!text || year < 1500) continue;
    const pages = Array.isArray(ev?.pages) ? ev.pages : [];
    const page = pages.find((p) => httpUrl(p?.content_urls?.desktop?.page)) || pages.find((p) => httpUrl(p?.content_urls?.mobile?.page));
    const url = httpUrl(page?.content_urls?.desktop?.page || page?.content_urls?.mobile?.page || '');
    if (!url) continue;
    const title = String(page?.titles?.canonical || page?.title || text.slice(0, 60));
    const key = title.toLowerCase();
    if (existingUrls.has(url) || existingTitles.has(key)) continue;
    existingUrls.add(url);
    existingTitles.add(key);
    const topic = classifyEvent(text);
    const req = {
      id: `mreq_scan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      topic,
      topicLabel: topicById(topic).label,
      level: 'A2',
      targetLanguages: ['fr', 'ar_spoken_he'],
      brief: `כתבה קצרה בצרפתית A2 ובערבית מדוברת בתעתיק עברי על האירוע: ${text.slice(0, 180)}`,
      source: { name: `Wikipedia — ${title} (${year})`, url, eventText: text.slice(0, 600) },
      sourceTitle: title,
      eventYear: year,
      eventDate: date,
      status: 'pending_muse',
      requestedBy: actor,
      createdAt: new Date().toISOString(),
    };
    next.contentRequests.unshift(req);
    picked.push(req);
    added += 1;
  }
  if (added) logEvent(next, 'source-scan', { actor, added, date, source: 'wikipedia-onthisday' });
  return { ok: true, state: next, added, requests: picked };
}

export async function scanWikipediaOnThisDay(state, { date = '', fetchImpl = fetch, baseUrl = '' } = {}) {
  const now = new Date();
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const useDate = /^\d{2}\/\d{2}$/.test(date) ? date : `${mm}/${dd}`;
  const base = String(baseUrl || process.env.NEWS_WIKI_FEED_BASE || 'https://en.wikipedia.org/api/rest_v1/feed/onthisday/events').replace(/\/+$/, '');
  const url = `${base}/${useDate}`;
  let res;
  try {
    res = await fetchImpl(url, {
      headers: { 'User-Agent': 'LamdaaNewsBot/1.0 (https://lamdaa.org; educational summaries with attribution)', Accept: 'application/json' },
      signal: AbortSignal.timeout(9000),
    });
  } catch (e) {
    return { ok: false, status: 502, error: `סריקת המקורות נכשלה: ${e.message}` };
  }
  if (!res.ok) return { ok: false, status: 502, error: `סריקת המקורות נכשלה: HTTP ${res.status}` };
  let payload;
  try { payload = await res.json(); } catch { return { ok: false, status: 502, error: 'תשובת מקור לא תקינה' }; }
  return { ...requestsFromWikipediaEvents(state, payload, { date: useDate, limit: 2 }), date: useDate, sourceUrl: url };
}

export function adminSummary(state) {
  const byStatus = {};
  for (const a of state.articles || []) byStatus[a.status || 'draft'] = (byStatus[a.status || 'draft'] || 0) + 1;
  return {
    config: state.config,
    topics: TOPICS,
    languages: LANGUAGES,
    articles: state.articles || [],
    contentRequests: state.contentRequests || [],
    pendingMuse: (state.contentRequests || []).filter((r) => r.status === 'pending_muse').length,
    pendingReview: (state.articles || []).filter((a) => a.status === 'pending_review').length,
    notifications: (state.notifications || []).slice(-60).reverse(),
    userPrefs: state.userPrefs || {},
    counts: { published: byStatus.published || 0, byStatus },
    log: (state.log || []).slice(-60).reverse(),
  };
}

export function updateConfig(state, patch = {}) {
  const next = clone(state);
  const cfg = next.config || {};
  if (typeof patch.pilotOnly === 'boolean') cfg.pilotOnly = patch.pilotOnly;
  if (typeof patch.approvedForAll === 'boolean') {
    cfg.approvedForAll = patch.approvedForAll;
    if (patch.approvedForAll) cfg.pilotOnly = false;
  }
  if (Array.isArray(patch.pilotKeys)) cfg.pilotKeys = patch.pilotKeys.map((k) => String(k).trim()).filter(Boolean);
  if (typeof patch.testMode === 'boolean') cfg.testMode = patch.testMode;
  if (typeof patch.disclaimer === 'string') cfg.disclaimer = patch.disclaimer.slice(0, 400);
  next.config = cfg;
  logEvent(next, 'config-updated', { pilotOnly: cfg.pilotOnly, approvedForAll: cfg.approvedForAll, pilotKeys: cfg.pilotKeys });
  return { ok: true, state: next, config: cfg };
}

export function createTestNotification(state, studentKey = 'AVIV') {
  const next = clone(state);
  const key = String(studentKey || 'AVIV').trim().toUpperCase();
  const published = (next.articles || []).filter((a) => a.status === 'published');
  const article = published.find((a) => (next.userPrefs?.[key]?.topics || []).includes(a.topic)) || published[0];
  if (!article) return { ok: false, status: 400, error: 'אין כתבה מפורסמת לשלוח עליה התראה' };
  // Dedupe-feed can be forced for test notifications: remove old test notification for this article.
  next.notifications = (next.notifications || []).filter((n) => !(n.studentKey === key && n.articleId === article.id && n.test));
  const now = new Date().toISOString();
  const topic = topicById(article.topic);
  const notif = {
    id: `ntf_test_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    studentKey: key,
    articleId: article.id,
    topic: article.topic,
    emoji: topic.emoji,
    title: `${topic.emoji} התראת טסט: ${article.he?.title || article.id}`,
    body: `${topic.label} · צרפתית + ערבית מדוברת (תעתיק עברי). לחצו כדי לפתוח את הכתבה.`,
    test: true,
    createdAt: now,
    readAt: null,
  };
  next.notifications.push(notif);
  logEvent(next, 'test-notification', { studentKey: key, articleId: article.id, notificationId: notif.id });
  return { ok: true, state: next, notification: notif };
}
