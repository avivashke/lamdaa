/**
 * Lamdaa — local English → Hebrew gloss
 * -------------------------------------------------------------
 * Every English word the learner can tap in the built-in readings,
 * drills and conversations gets an immediate Hebrew translation,
 * without waiting for the AI / Google Translate round-trip.
 * The server endpoint stays as a fallback for anything not listed here.
 */
(function (root) {
  'use strict';

  var GLOSS = {
    /* ---------- core function words ---------- */
    yes: 'כן', no: 'לא', ok: 'בסדר', okay: 'בסדר', hi: 'היי', hello: 'שלום', hey: 'היי',
    bye: 'ביי', goodbye: 'להתראות', please: 'בבקשה', thanks: 'תודה', thank: 'להודות',
    sorry: 'סליחה', welcome: 'ברוך הבא', sure: 'בטח', maybe: 'אולי', well: 'ובכן / טוב',
    also: 'גם', too: 'גם / יותר מדי', only: 'רק', just: 'רק / בדיוק', even: 'אפילו',
    still: 'עדיין', already: 'כבר', yet: 'עוד', again: 'שוב', always: 'תמיד',
    never: 'אף פעם', sometimes: 'לפעמים', usually: 'בדרך כלל', often: 'לעיתים קרובות',
    soon: 'בקרוב', now: 'עכשיו', then: 'אז', today: 'היום', tomorrow: 'מחר', yesterday: 'אתמול',
    here: 'כאן', there: 'שם', somewhere: 'איפשהו', everywhere: 'בכל מקום', anywhere: 'בכל מקום',
    someone: 'מישהו', anyone: 'מישהו', everyone: 'כולם', nobody: 'אף אחד', something: 'משהו',
    anything: 'משהו', everything: 'הכול', nothing: 'כלום', else: 'אחר', other: 'אחר',
    another: 'עוד אחד', each: 'כל אחד', both: 'שניהם', all: 'הכול / כולם', some: 'כמה',
    any: 'כלשהו', many: 'הרבה', much: 'הרבה', few: 'מעט', little: 'קטן / מעט', lot: 'הרבה',
    enough: 'מספיק', almost: 'כמעט', about: 'בערך / על', around: 'סביב', between: 'בין',
    through: 'דרך', across: 'מעבר ל־', along: 'לאורך', into: 'לתוך', onto: 'על גבי',
    inside: 'בפנים', outside: 'בחוץ', above: 'מעל', below: 'מתחת', under: 'מתחת',
    over: 'מעל / נגמר', behind: 'מאחורי', next: 'הבא', last: 'אחרון / שעבר',
    first: 'ראשון', second: 'שני', third: 'שלישי', whole: 'שלם / כל', same: 'אותו',
    different: 'שונה', such: 'כזה', own: 'של עצמו', every: 'כל', however: 'עם זאת',
    instead: 'במקום', because: 'כי', although: 'למרות ש־', while: 'בזמן ש־', during: 'במהלך',
    until: 'עד', since: 'מאז', without: 'בלי', within: 'בתוך', against: 'נגד',
    themselves: 'בעצמם', himself: 'בעצמו', herself: 'בעצמה', myself: 'בעצמי',
    yourself: 'בעצמך', ourselves: 'בעצמנו', together: 'ביחד', alone: 'לבד',
    cannot: 'לא יכול/ה', can: 'יכול/ה', could: 'יכל/ה', should: 'כדאי', must: 'חייב/ת',
    may: 'אולי / רשאי', might: 'אולי', would: 'היה / הייתה', will: 'יהיה / יעשה',

    /* ---------- people & family ---------- */
    person: 'אדם', people: 'אנשים', man: 'איש', woman: 'אישה', boy: 'ילד', girl: 'ילדה',
    child: 'ילד/ה', children: 'ילדים', kid: 'ילד/ה', kids: 'ילדים', baby: 'תינוק/ת',
    family: 'משפחה', mother: 'אמא', mom: 'אמא', father: 'אבא', dad: 'אבא',
    parents: 'הורים', sister: 'אחות', brother: 'אח', grandmother: 'סבתא', grandfather: 'סבא',
    son: 'בן', daughter: 'בת', aunt: 'דודה', uncle: 'דוד', cousin: 'בן/בת דוד',
    husband: 'בעל', wife: 'אישה (בת זוג)', friend: 'חבר/ה', friends: 'חברים',
    neighbor: 'שכן/ה', teacher: 'מורה', student: 'תלמיד/ה', students: 'תלמידים',
    team: 'קבוצה', group: 'קבוצה', crowd: 'קהל', participants: 'משתתפים',
    visitors: 'מבקרים', travelers: 'מטיילים', vendors: 'מוכרים', guide: 'מדריך',
    engineer: 'מהנדס/ת', doctor: 'רופא/ה', nurse: 'אח/ות', driver: 'נהג/ת',
    artist: 'אמן/ית', dancer: 'רקדן/ית', singer: 'זמר/ת', cook: 'טבח/ית',

    /* ---------- names in the built-in stories ---------- */
    lily: 'לילי', dana: 'דנה', maya: 'מאיה', tom: 'טום', amir: 'אמיר',
    nzambi: 'נזמבי', matee: 'מאטי', taipei: 'טאיפיי', 'o\'clock': 'בשעה',

    /* ---------- time ---------- */
    time: 'זמן', times: 'פעמים', hour: 'שעה', hours: 'שעות', minute: 'דקה', minutes: 'דקות',
    moment: 'רגע', day: 'יום', days: 'ימים', week: 'שבוע', weeks: 'שבועות',
    month: 'חודש', months: 'חודשים', year: 'שנה', years: 'שנים', morning: 'בוקר',
    afternoon: 'אחר הצהריים', evening: 'ערב', night: 'לילה', midnight: 'חצות',
    noon: 'צהריים', weekday: 'יום חול', weekend: 'סוף שבוע', date: 'תאריך',
    clock: 'שעון', calendar: 'לוח שנה', schedule: 'לוח זמנים', early: 'מוקדם',
    late: 'מאוחר', quick: 'מהיר', quicky: 'במהירות', slowly: 'לאט', suddenly: 'פתאום',
    monday: 'יום שני', tuesday: 'יום שלישי', wednesday: 'יום רביעי', thursday: 'יום חמישי',
    friday: 'יום שישי', saturday: 'יום שבת', sunday: 'יום ראשון',
    january: 'ינואר', february: 'פברואר', march: 'מרץ', april: 'אפריל', maymonth: 'מאי',
    june: 'יוני', july: 'יולי', august: 'אוגוסט', september: 'ספטמבר',
    october: 'אוקטובר', november: 'נובמבר', december: 'דצמבר',

    /* ---------- numbers ---------- */
    one: 'אחד', two: 'שניים', three: 'שלושה', four: 'ארבעה', five: 'חמישה', six: 'שישה',
    seven: 'שבעה', eight: 'שמונה', nine: 'תשעה', ten: 'עשרה', eleven: 'אחד עשר',
    twelve: 'שנים עשר', thirteen: 'שלושה עשר', fourteen: 'ארבעה עשר', fifteen: 'חמישה עשר',
    sixteen: 'שישה עשר', seventeen: 'שבעה עשר', eighteen: 'שמונה עשר', nineteen: 'תשעה עשר',
    twenty: 'עשרים', thirty: 'שלושים', forty: 'ארבעים', fifty: 'חמישים',
    sixty: 'שישים', seventy: 'שבעים', eighty: 'שמונים', ninety: 'תשעים', hundred: 'מאה',
    hundreds: 'מאות', thousand: 'אלף', million: 'מיליון', 'twenty-four': 'עשרים וארבע',
    'forty-eight': 'ארבעים ושמונה', 'eighth-grade': 'כיתה ח׳',

    /* ---------- place & home ---------- */
    house: 'בית', home: 'בית', room: 'חדר', kitchen: 'מטבח', bedroom: 'חדר שינה',
    bathroom: 'חדר אמבטיה', door: 'דלת', window: 'חלון', floor: 'רצפה / קומה',
    wall: 'קיר', roof: 'גג', garden: 'גן', yard: 'חצר', backyard: 'חצר אחורית',
    garage: 'מוסך', stairs: 'מדרגות', key: 'מפתח', bed: 'מיטה', beds: 'מיטות',
    pillow: 'כרית', pillows: 'כריות', blanket: 'שמיכה', table: 'שולחן', chair: 'כיסא',
    lamp: 'מנורה', light: 'אור', mirror: 'מראה', shelf: 'מדף', box: 'קופסה',
    bag: 'תיק', bags: 'תיקים', backpack: 'תיק גב', pocket: 'כיס', pockets: 'כיסים',
    city: 'עיר', town: 'עיירה', village: 'כפר', street: 'רחוב', road: 'כביש',
    way: 'דרך', path: 'שביל', park: 'פארק', square: 'כיכר', bridge: 'גשר',
    building: 'בניין', shop: 'חנות', store: 'חנות', market: 'שוק', markets: 'שווקים',
    mall: 'קניון', bakery: 'מאפייה', restaurant: 'מסעדה', cafe: 'בית קפה',
    museum: 'מוזיאון', library: 'ספרייה', hospital: 'בית חולים', school: 'בית ספר',
    university: 'אוניברסיטה', office: 'משרד', station: 'תחנה', airport: 'שדה תעופה',
    hotel: 'מלון', beach: 'חוף', sea: 'ים', river: 'נהר', lake: 'אגם', mountain: 'הר',
    forest: 'יער', field: 'שדה', island: 'אי', farm: 'חווה', zoo: 'גן חיות',

    /* ---------- travel & transport ---------- */
    travel: 'לטייל / טיול', trip: 'טיול', journey: 'מסע', vacation: 'חופשה',
    holiday: 'חג / חופשה', tour: 'סיור', ticket: 'כרטיס', tickets: 'כרטיסים',
    passport: 'דרכון', luggage: 'מזוודה', map: 'מפה', car: 'מכונית', bus: 'אוטובוס',
    train: 'רכבת', plane: 'מטוס', bike: 'אופניים', bicycle: 'אופניים', ride: 'רכיבה / לנסוע',
    riding: 'רכיבה', rides: 'רוכב/ת', drive: 'לנהוג', driver: 'נהג/ת', walk: 'ללכת', helmet: 'קסדה', bell: 'פעמון', wheel: 'גלגל', postcard: 'גלויה', postcards: 'גלויות',
    international: 'בינלאומי', airporttaxi: 'מונית משדה התעופה',

    /* ---------- food & drink ---------- */
    food: 'אוכל', meal: 'ארוחה', breakfast: 'ארוחת בוקר', lunch: 'ארוחת צהריים',
    dinner: 'ארוחת ערב', snack: 'חטיף', dish: 'מנה', dishes: 'מנות', plate: 'צלחת',
    plates: 'צלחות', bowl: 'קערה', cup: 'כוס', glass: 'כוס', bottle: 'בקבוק',
    bottles: 'בקבוקים', menu: 'תפריט', recipe: 'מתכון', ingredients: 'מצרכים',
    taste: 'טעם / לטעום', smell: 'ריח', fresh: 'טרי', cooked: 'מבושל', grilled: 'צלוי',
    melted: 'נמס', mixes: 'מערבב/ת', presses: 'לוחץ/ת', corn: 'תירס', mango: 'מנגו',
    dumplings: 'כיסונים', rice: 'אורז', bread: 'לחם', cheese: 'גבינה', egg: 'ביצה',
    eggs: 'ביצים', milk: 'חלב', water: 'מים', juice: 'מיץ', coffee: 'קפה', tea: 'תה',
    sugar: 'סוכר', salt: 'מלח', oil: 'שמן', fruit: 'פרי', vegetables: 'ירקות',
    salad: 'סלט', soup: 'מרק', cake: 'עוגה', chocolate: 'שוקולד', ice: 'קרח',
    icecream: 'גלידה', chicken: 'עוף', meat: 'בשר', fish: 'דג', sweets: 'ממתקים',

    /* ---------- clothes ---------- */
    clothes: 'בגדים', shirt: 'חולצה', dress: 'שמלה', skirt: 'חצאית', pants: 'מכנסיים',
    shoes: 'נעליים', socks: 'גרביים', hat: 'כובע', coat: 'מעיל', jacket: 'ז׳קט',
    scarf: 'צעיף', gloves: 'כפפות', glasses: 'משקפיים', watch: 'שעון יד', ring: 'טבעת',
    costume: 'תלבושת', uniform: 'מדים', bagpack: 'תיק גב',

    /* ---------- body & health ---------- */
    body: 'גוף', head: 'ראש', hair: 'שיער', eye: 'עין', eyes: 'עיניים', ear: 'אוזן',
    nose: 'אף', mouth: 'פה', tooth: 'שן', hand: 'יד', hands: 'ידיים', arm: 'זרוע',
    leg: 'רגל', foot: 'כף רגל', back: 'גב', heart: 'לב', face: 'פנים', smile: 'חיוך',
    masks: 'מסכות', health: 'בריאות', sick: 'חולה', tired: 'עייף/ה', awake: 'ער/ה',
    rest: 'לנוח / מנוחה', sleep: 'לישון', hungry: 'רעב/ה', thirsty: 'צמא/ה',

    /* ---------- school, work & money ---------- */
    book: 'ספר', books: 'ספרים', notebook: 'מחברת', pen: 'עט', pencil: 'עיפרון',
    paper: 'נייר', page: 'עמוד', lesson: 'שיעור', class: 'כיתה / שיעור', course: 'קורס',
    homework: 'שיעורי בית', test: 'מבחן', exam: 'מבחן', question: 'שאלה',
    questions: 'שאלות', answer: 'תשובה', answers: 'תשובות', exercise: 'תרגיל',
    subject: 'נושא', verb: 'פועל', word: 'מילה', words: 'מילים', sentence: 'משפט',
    story: 'סיפור', letter: 'אות / מכתב', number: 'מספר', language: 'שפה',
    english: 'אנגלית', hebrew: 'עברית', spanish: 'ספרדית', arabic: 'ערבית',
    work: 'עבודה / לעבוד', job: 'עבודה', office: 'משרד', meeting: 'פגישה',
    money: 'כסף', price: 'מחיר', cost: 'עלות / לעלות', cheap: 'זול', expensive: 'יקר',
    buy: 'לקנות', sell: 'למכור', pay: 'לשלם', shoping: 'קניות', gift: 'מתנה',

    /* ---------- nature, weather & animals ---------- */
    sun: 'שמש', sunrises: 'זריחות', moon: 'ירח', star: 'כוכב', stars: 'כוכבים',
    sky: 'שמיים', cloud: 'ענן', rain: 'גשם', snow: 'שלג', wind: 'רוח', weather: 'מזג אוויר',
    hot: 'חם', cold: 'קר', warm: 'חמים', cool: 'קריר / מגניב', sunny: 'שמשי',
    tree: 'עץ', trees: 'עצים', flower: 'פרח', flowers: 'פרחים', grass: 'דשא',
    plant: 'צמח', nature: 'טבע', animal: 'בעל חיים', animals: 'בעלי חיים',
    dog: 'כלב', cat: 'חתול', bird: 'ציפור', birds: 'ציפורים', horse: 'סוס',
    cow: 'פרה', sheep: 'כבשה', insect: 'חרק', sand: 'חול', stone: 'אבן',

    /* ---------- everyday objects & tech ---------- */
    computer: 'מחשב', phone: 'טלפון', screen: 'מסך', screens: 'מסכים', video: 'סרטון',
    videos: 'סרטונים', camera: 'מצלמה', picture: 'תמונה', pictures: 'תמונות',
    photo: 'תמונה', music: 'מוזיקה', song: 'שיר', movie: 'סרט', game: 'משחק',
    toy: 'צעצוע', robot: 'רובוט', machine: 'מכונה', tablets: 'טאבלטים',
    commands: 'פקודות', battery: 'סוללה', button: 'כפתור', internet: 'אינטרנט',
    website: 'אתר', email: 'דואר אלקטרוני', message: 'הודעה', news: 'חדשות',

    /* ---------- verbs ---------- */
    be: 'להיות', have: 'יש / להחזיק', do: 'לעשות', go: 'ללכת', come: 'לבוא',
    get: 'לקבל', give: 'לתת', take: 'לקחת', make: 'להכין / ליצור', see: 'לראות',
    look: 'להסתכל', watch: 'לצפות', hear: 'לשמוע', listen: 'להקשיב', speak: 'לדבר',
    talk: 'לדבר', say: 'לומר', tell: 'לספר', ask: 'לשאול', answerverb: 'לענות',
    know: 'לדעת', think: 'לחשוב', understand: 'להבין', learn: 'ללמוד', teach: 'ללמד',
    study: 'ללמוד', read: 'לקרוא', write: 'לכתוב', draw: 'לצייר', count: 'לספור',
    play: 'לשחק', run: 'לרוץ', jump: 'לקפוץ', swim: 'לשחות', dance: 'לרקוד',
    sing: 'לשיר', cook: 'לבשל', eat: 'לאכול', drink: 'לשתות', sit: 'לשבת',
    stand: 'לעמוד', open: 'לפתוח / פתוח', close: 'לסגור', start: 'להתחיל', finish: 'לסיים',
    begin: 'להתחיל', end: 'לסיים / סוף', stop: 'לעצור', wait: 'לחכות', help: 'לעזור',
    need: 'להזדקק', want: 'לרצות', like: 'לאהוב (במובן חיבה)', love: 'לאהוב',
    hate: 'לשנוא', feel: 'להרגיש', find: 'למצוא', lose: 'לאבד', win: 'לנצח',
    keep: 'לשמור', put: 'לשים', bring: 'להביא', carry: 'לשאת', hold: 'להחזיק',
    turn: 'לסובב', move: 'לזוז', stay: 'להישאר', leave: 'לעזוב', arrive: 'להגיע',
    return: 'לחזור', visit: 'לבקר', meet: 'לפגוש', invite: 'להזמין', join: 'להצטרף',
    try: 'לנסות', practice: 'לתרגל', repeat: 'לחזור על', remember: 'לזכור',
    forget: 'לשכוח', choose: 'לבחור', change: 'לשנות', grow: 'לגדול', build: 'לבנות',
    create: 'ליצור', invent: 'להמציא', test: 'לבדוק', solve: 'לפתור', explain: 'להסביר',
    follow: 'לעקוב', share: 'לשתף', collect: 'לאסוף', recycle: 'למחזר', protect: 'להגן',
    produce: 'לייצר', prove: 'להוכיח', float: 'לרחף', orbit: 'להקיף', zip: 'לרכוס',
    pick: 'להרים / לבחור', attach: 'לחבר', transform: 'לשנות / להפוך', shift: 'להשתנות',
    notice: 'לשים לב', admit: 'להודות', ignore: 'להתעלם', decide: 'להחליט', agree: 'להסכים',
    reach: 'להגיע ל־', ride: 'לרכוב', ring: 'לצלצל', fill: 'למלא', sellverb: 'למכור',

    /* ---------- adjectives & adverbs ---------- */
    big: 'גדול', small: 'קטן', long: 'ארוך', short: 'קצר', tall: 'גבוה', wide: 'רחב',
    narrow: 'צר', huge: 'ענק', giant: 'ענק', tiny: 'זעיר', heavy: 'כבד',
    lightweight: 'קל משקל', lighter: 'קל יותר', sturdy: 'חזק / איתן', compact: 'קומפקטי',
    beautiful: 'יפה', pretty: 'יפה', ugly: 'מכוער', clean: 'נקי', dirty: 'מלוכלך',
    new: 'חדש', old: 'ישן', young: 'צעיר', safe: 'בטוח', dangerous: 'מסוכן',
    easy: 'קל', difficult: 'קשה', hard: 'קשה', simple: 'פשוט', important: 'חשוב',
    interesting: 'מעניין', boring: 'משעמם', surprising: 'מפתיע', serious: 'רציני',
    funny: 'מצחיק', happy: 'שמח', sad: 'עצוב', angry: 'כועס', afraid: 'פוחד',
    excited: 'נרגש', proud: 'גאה', nervous: 'לחוץ', calm: 'רגוע', quiet: 'שקט',
    loud: 'רועש', bright: 'בהיר', dark: 'כהה', colorful: 'צבעוני', shiny: 'מבריק',
    special: 'מיוחד', regular: 'רגיל', strict: 'קפדני', creative: 'יצירתי',
    environmental: 'סביבתי', recycled: 'ממוחזר', discarded: 'נזרק', sturdyc: 'איתן',
    free: 'חופשי / בחינם', busy: 'עסוק', ready: 'מוכן', openadj: 'פתוח', complete: 'שלם', properly: 'כראוי', completely: 'לגמרי', actually: 'למעשה',
    probably: 'כנראה', finally: 'סוף סוף', especially: 'במיוחד', really: 'באמת',

    /* ---------- nature of things / abstract ---------- */
    thing: 'דבר', things: 'דברים', place: 'מקום', places: 'מקומות', part: 'חלק',
    piece: 'חתיכה', idea: 'רעיון', problem: 'בעיה', solution: 'פתרון', challenge: 'אתגר',
    result: 'תוצאה', reason: 'סיבה', choice: 'בחירה', chance: 'הזדמנות', habit: 'הרגל',
    mood: 'מצב רוח', error: 'טעות', trial: 'ניסיון', experiment: 'ניסוי', testing: 'בדיקה',
    waste: 'פסולת / לבזבז', plastic: 'פלסטיק', concrete: 'בטון', bricks: 'לבנים',
    paving: 'ריצוף', garbage: 'אשפה', rubbish: 'אשפה', community: 'קהילה',
    communities: 'קהילות', engineering: 'הנדסה', workshop: 'סדנה', tons: 'טונות',
    gravity: 'כבידה', objects: 'חפצים', cabin: 'תא / בקתה', orbit: 'מסלול הקפה',
    astronauts: 'אסטרונאוטים', space: 'חלל', rocket: 'רקטה', rockets: 'רקטות',
    model: 'דגם', 'half': 'חצי', weight: 'משקל', size: 'גודל', color: 'צבע',
    sounds: 'צלילים', 'sound': 'צליל', beat: 'קצב', laughter: 'צחוק',
    'eighth': 'שמיני', 'grade': 'כיתה / ציון', 'countryside': 'כפר / אזור כפרי',
    fun: 'כיף / מהנה',
    forward: 'קדימה', up: 'למעלה', down: 'למטה', stall: 'דוכן', stalls: 'דוכנים',
    lanterns: 'פנסים', several: 'כמה', admitted: 'הודה', basketball: 'כדורסל',
    named: 'בשם', spinning: 'מסתובב', pop: 'לקפוץ / פופ', impact: 'השפעה',

    /* ---------- animals & the natural world ---------- */
    adult: 'בוגר', attack: 'תקיפה / לתקוף', attacks: 'תוקף', away: 'משם / הרחק',
    bat: 'עטלף', bats: 'עטלפים', bone: 'עצם', bones: 'עצמות', branch: 'ענף',
    branches: 'ענפים', disappear: 'להיעלם', dive: 'לצלול', fat: 'שומן',
    firefly: 'גחלילית', fireflies: 'גחליליות', full: 'מלא', funny: 'מצחיק',
    funniest: 'המצחיק ביותר', hole: 'חור', jaguar: 'יגואר', kilometer: 'קילומטר',
    kilometers: 'קילומטרים', land: 'אדמה / יבשה', life: 'חיים', nectar: 'צוף',
    per: 'לכל / בשעה', present: 'הווה', rainforest: 'יער גשם', squeeze: 'להידחס',
    strange: 'מוזר', strangest: 'המוזר ביותר', surprise: 'הפתעה', surprises: 'הפתעות',
    sweet: 'מתוק', top: 'ראש / חלק עליון', trick: 'תעלול', wet: 'רטוב'
  };

  root.LAMDA_EN_HE_GLOSS = GLOSS;
})(typeof window !== 'undefined' ? window : globalThis);
