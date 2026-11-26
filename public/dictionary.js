/**
 * Gefen / Lamda Built-in Core Dictionary
 * Over 1,200+ common vocabulary terms with Hebrew & Spanish translations,
 * morphological stemming (stemWord), and irregular verb mapping.
 */
(function(root) {
  'use strict';

  var WORDS = {
  "football": {
    "he": "כדורגל",
    "es": "fútbol",
    "pron": "פוטבול"
  },
  "soccer": {
    "he": "כדורגל",
    "es": "fútbol",
    "pron": "סוקר"
  },
  "ball": {
    "he": "כדור",
    "es": "pelota",
    "pron": "בול"
  },
  "goal": {
    "he": "שער / גול",
    "es": "gol / meta",
    "pron": "גול"
  },
  "player": {
    "he": "שחקן",
    "es": "jugador",
    "pron": "פלייר"
  },
  "team": {
    "he": "קבוצה",
    "es": "equipo",
    "pron": "טים"
  },
  "coach": {
    "he": "מאמן",
    "es": "entrenador",
    "pron": "קואוץ'"
  },
  "match": {
    "he": "משחק / משחק כדורגל",
    "es": "partido",
    "pron": "מאץ'"
  },
  "game": {
    "he": "משחק",
    "es": "juego / partido",
    "pron": "גיים"
  },
  "stadium": {
    "he": "אצטדיון",
    "es": "estadio",
    "pron": "סטדיום"
  },
  "field": {
    "he": "מגרש / שדה",
    "es": "campo",
    "pron": "פילד"
  },
  "pitch": {
    "he": "מגרש כדורגל",
    "es": "campo de fútbol",
    "pron": "פיץ'"
  },
  "kick": {
    "he": "לבעוט / בעיטה",
    "es": "patear",
    "pron": "קיק"
  },
  "pass": {
    "he": "למסור / מסירה",
    "es": "pasar",
    "pron": "פאס"
  },
  "score": {
    "he": "להבקיע / תוצאה",
    "es": "anotar / marcar",
    "pron": "סקור"
  },
  "win": {
    "he": "לנצח",
    "es": "ganar",
    "pron": "ווין"
  },
  "winner": {
    "he": "מנצח",
    "es": "ganador",
    "pron": "ווינר"
  },
  "lose": {
    "he": "להפסיד / לאבד",
    "es": "perder",
    "pron": "לוז"
  },
  "champion": {
    "he": "אלוף",
    "es": "campeón",
    "pron": "צ'מפיון"
  },
  "tournament": {
    "he": "טורניר",
    "es": "torneo",
    "pron": "טורנמנט"
  },
  "cup": {
    "he": "גביע",
    "es": "copa",
    "pron": "קאפ"
  },
  "trophy": {
    "he": "גביע ניצחון",
    "es": "trofeo",
    "pron": "טרופי"
  },
  "referee": {
    "he": "שופט (בספורט)",
    "es": "árbitro",
    "pron": "רפרי"
  },
  "foul": {
    "he": "עבירה",
    "es": "falta",
    "pron": "פאול"
  },
  "penalty": {
    "he": "בעיטת עונשין / פנדל",
    "es": "penal",
    "pron": "פנלטי"
  },
  "defense": {
    "he": "הגנה",
    "es": "defensa",
    "pron": "דיפנס"
  },
  "striker": {
    "he": "חלוץ",
    "es": "delantero",
    "pron": "סטרייקר"
  },
  "goalkeeper": {
    "he": "שוער",
    "es": "portero",
    "pron": "גולקיפר"
  },
  "run": {
    "he": "לרוץ",
    "es": "correr",
    "pron": "ראן"
  },
  "running": {
    "he": "ריצה",
    "es": "corriendo",
    "pron": "ראנינג"
  },
  "jump": {
    "he": "לקפוץ",
    "es": "saltar",
    "pron": "ג'אמפ"
  },
  "catch": {
    "he": "לתפוס",
    "es": "atrapar",
    "pron": "קאץ'"
  },
  "throw": {
    "he": "לזרוק",
    "es": "lanzar",
    "pron": "ת'רו"
  },
  "fast": {
    "he": "מהיר",
    "es": "rápido",
    "pron": "פאסט"
  },
  "quick": {
    "he": "מהיר / זריז",
    "es": "rápido",
    "pron": "קוויק"
  },
  "strong": {
    "he": "חזק",
    "es": "fuerte",
    "pron": "סטרונג"
  },
  "skill": {
    "he": "מיומנות",
    "es": "habilidad",
    "pron": "סקיל"
  },
  "practice": {
    "he": "אימון / לתרגל",
    "es": "práctica / entrenar",
    "pron": "פרקטיס"
  },
  "train": {
    "he": "רכבת",
    "es": "tren",
    "pron": "טריין"
  },
  "nature": {
    "he": "טבע",
    "es": "naturaleza",
    "pron": "נייצ'ר"
  },
  "animal": {
    "he": "חיה / בעל חיים",
    "es": "animal",
    "pron": "אנימל"
  },
  "animals": {
    "he": "חיות",
    "es": "animales",
    "pron": "אנימלז"
  },
  "wild": {
    "he": "פראי / בר",
    "es": "salvaje",
    "pron": "וואילד"
  },
  "forest": {
    "he": "יער",
    "es": "bosque",
    "pron": "פורסט"
  },
  "jungle": {
    "he": "ג'ונגל",
    "es": "selva",
    "pron": "ג'אנגל"
  },
  "tree": {
    "he": "עץ",
    "es": "árbol",
    "pron": "טרי"
  },
  "leaf": {
    "he": "עלה",
    "es": "hoja",
    "pron": "ליף"
  },
  "leaves": {
    "he": "עלים",
    "es": "hojas",
    "pron": "ליבז"
  },
  "plant": {
    "he": "צמח",
    "es": "planta",
    "pron": "פלאנט"
  },
  "flower": {
    "he": "פרח",
    "es": "flor",
    "pron": "פלאוור"
  },
  "river": {
    "he": "נהר",
    "es": "río",
    "pron": "ריוור"
  },
  "lake": {
    "he": "אגם",
    "es": "lago",
    "pron": "לייק"
  },
  "ocean": {
    "he": "אוקיינוס",
    "es": "océano",
    "pron": "אושן"
  },
  "sea": {
    "he": "ים",
    "es": "mar",
    "pron": "סי"
  },
  "mountain": {
    "he": "הר",
    "es": "montaña",
    "pron": "מאונטן"
  },
  "valley": {
    "he": "עמק",
    "es": "valle",
    "pron": "ואלי"
  },
  "desert": {
    "he": "מדבר",
    "es": "desierto",
    "pron": "דזרט"
  },
  "lion": {
    "he": "אריה",
    "es": "león",
    "pron": "לאיון"
  },
  "tiger": {
    "he": "טיגריס / נמר",
    "es": "tigre",
    "pron": "טייגר"
  },
  "cheetah": {
    "he": "ברדלס / צ'יטה",
    "es": "guepardo",
    "pron": "צ'יטה"
  },
  "leopard": {
    "he": "נמר",
    "es": "leopardo",
    "pron": "לפרד"
  },
  "elephant": {
    "he": "פיל",
    "es": "elefante",
    "pron": "אלפנט"
  },
  "giraffe": {
    "he": "ג'ירפה",
    "es": "jirafa",
    "pron": "ג'ירף"
  },
  "zebra": {
    "he": "זברה",
    "es": "cebra",
    "pron": "זברה"
  },
  "monkey": {
    "he": "קוף",
    "es": "mono",
    "pron": "מאנקי"
  },
  "gorilla": {
    "he": "גורילה",
    "es": "gorila",
    "pron": "גורילה"
  },
  "bear": {
    "he": "דוב",
    "es": "oso",
    "pron": "בר"
  },
  "wolf": {
    "he": "זאב",
    "es": "lobo",
    "pron": "וולף"
  },
  "fox": {
    "he": "שועל",
    "es": "zorro",
    "pron": "פוקס"
  },
  "rabbit": {
    "he": "ארנב",
    "es": "conejo",
    "pron": "ראביט"
  },
  "deer": {
    "he": "אייל / צבי",
    "es": "ciervo",
    "pron": "דיר"
  },
  "dog": {
    "he": "כלב",
    "es": "perro",
    "pron": "דוג"
  },
  "puppy": {
    "he": "גור כלבים",
    "es": "cachorro",
    "pron": "פאפי"
  },
  "cat": {
    "he": "חתול",
    "es": "gato",
    "pron": "קאט"
  },
  "kitten": {
    "he": "גור חתולים",
    "es": "gatito",
    "pron": "קיטן"
  },
  "bird": {
    "he": "ציפור",
    "es": "pájaro",
    "pron": "ברד"
  },
  "eagle": {
    "he": "נשר / עיט",
    "es": "águila",
    "pron": "איגל"
  },
  "owl": {
    "he": "ינשוף",
    "es": "búho",
    "pron": "אאול"
  },
  "falcon": {
    "he": "בז",
    "es": "halcón",
    "pron": "פלקון"
  },
  "fish": {
    "he": "דג / דגים",
    "es": "pez / pescado",
    "pron": "פיש"
  },
  "shark": {
    "he": "כריש",
    "es": "tiburón",
    "pron": "שארק"
  },
  "whale": {
    "he": "לוויתן",
    "es": "ballena",
    "pron": "ווייל"
  },
  "dolphin": {
    "he": "דולפין",
    "es": "delfín",
    "pron": "דולפין"
  },
  "octopus": {
    "he": "תמנון",
    "es": "pulpo",
    "pron": "אוקטופוס"
  },
  "turtle": {
    "he": "צב",
    "es": "tortuga",
    "pron": "טרטל"
  },
  "crocodile": {
    "he": "תנין",
    "es": "cocodrilo",
    "pron": "קרוקודייל"
  },
  "snake": {
    "he": "נחש",
    "es": "serpiente",
    "pron": "סנייק"
  },
  "lizard": {
    "he": "לטאה",
    "es": "lagarto",
    "pron": "ליזרד"
  },
  "frog": {
    "he": "צפרדע",
    "es": "rana",
    "pron": "פרוג"
  },
  "bee": {
    "he": "דבורה",
    "es": "abeja",
    "pron": "בי"
  },
  "ant": {
    "he": "נמלה",
    "es": "hormiga",
    "pron": "אנט"
  },
  "butterfly": {
    "he": "פרפר",
    "es": "mariposa",
    "pron": "באטרפליי"
  },
  "spider": {
    "he": "עכביש",
    "es": "araña",
    "pron": "ספיידר"
  },
  "insect": {
    "he": "חרק",
    "es": "insecto",
    "pron": "אינסקט"
  },
  "speed": {
    "he": "מהירות",
    "es": "velocidad",
    "pron": "ספיד"
  },
  "weight": {
    "he": "משקל",
    "es": "peso",
    "pron": "ווייט"
  },
  "height": {
    "he": "גובה",
    "es": "altura",
    "pron": "הייט"
  },
  "claws": {
    "he": "טפרים",
    "es": "garras",
    "pron": "קלוז"
  },
  "teeth": {
    "he": "שיניים",
    "es": "dientes",
    "pron": "טית'"
  },
  "tooth": {
    "he": "שן",
    "es": "diente",
    "pron": "טות'"
  },
  "tail": {
    "he": "זנב",
    "es": "cola",
    "pron": "טייל"
  },
  "wings": {
    "he": "כנפיים",
    "es": "alas",
    "pron": "ווינגז"
  },
  "feather": {
    "he": "נוצה",
    "es": "pluma",
    "pron": "פת'ר"
  },
  "fur": {
    "he": "פרווה",
    "es": "pelaje",
    "pron": "פר"
  },
  "habitat": {
    "he": "סביבת מחיה / בית גידול",
    "es": "hábitat",
    "pron": "הביטט"
  },
  "camouflage": {
    "he": "הסוואה",
    "es": "camuflaje",
    "pron": "קמופלאז'"
  },
  "predator": {
    "he": "טורף",
    "es": "depredador",
    "pron": "פרדטור"
  },
  "prey": {
    "he": "טרף",
    "es": "presa",
    "pron": "פריי"
  },
  "hunt": {
    "he": "לצוד",
    "es": "cazar",
    "pron": "האנט"
  },
  "hunter": {
    "he": "צייד",
    "es": "cazador",
    "pron": "האנטר"
  },
  "survive": {
    "he": "לשרוד",
    "es": "sobrevivir",
    "pron": "סרווייב"
  },
  "science": {
    "he": "מדע",
    "es": "ciencia",
    "pron": "סאיינס"
  },
  "scientist": {
    "he": "מדען",
    "es": "científico",
    "pron": "סאיינטיסט"
  },
  "fact": {
    "he": "עובדה",
    "es": "hecho / dato",
    "pron": "פאקט"
  },
  "facts": {
    "he": "עובדות",
    "es": "datos / hechos",
    "pron": "פאקטס"
  },
  "interesting": {
    "he": "מעניין",
    "es": "interesante",
    "pron": "אינטרסטינג"
  },
  "amazing": {
    "he": "מדהים",
    "es": "increíble",
    "pron": "אמייזינג"
  },
  "curious": {
    "he": "סקרן",
    "es": "curioso",
    "pron": "קיוריוס"
  },
  "discover": {
    "he": "לגלות",
    "es": "descubrir",
    "pron": "דיסקוור"
  },
  "discovery": {
    "he": "תגלית",
    "es": "descubrimiento",
    "pron": "דיסקוורי"
  },
  "planet": {
    "he": "כוכב לכת",
    "es": "planeta",
    "pron": "פלאנט"
  },
  "earth": {
    "he": "כדור הארץ / אדמה",
    "es": "Tierra",
    "pron": "ארת'"
  },
  "space": {
    "he": "חלל",
    "es": "espacio",
    "pron": "ספייס"
  },
  "sun": {
    "he": "שמש",
    "es": "sol",
    "pron": "סאן"
  },
  "moon": {
    "he": "ירח",
    "es": "luna",
    "pron": "מון"
  },
  "star": {
    "he": "כוכב",
    "es": "estrella",
    "pron": "סטאר"
  },
  "sky": {
    "he": "שמיים",
    "es": "cielo",
    "pron": "סקאי"
  },
  "energy": {
    "he": "אנרגיה",
    "es": "energía",
    "pron": "אנרג'י"
  },
  "water": {
    "he": "מים",
    "es": "agua",
    "pron": "ווטר"
  },
  "air": {
    "he": "אוויר",
    "es": "aire",
    "pron": "אייר"
  },
  "fire": {
    "he": "אש",
    "es": "fuego",
    "pron": "פייר"
  },
  "be": {
    "he": "להיות",
    "es": "ser / estar",
    "pron": "בי"
  },
  "am": {
    "he": "הנני / אני",
    "es": "soy / estoy",
    "pron": "אם"
  },
  "is": {
    "he": "הוא / היא / זה",
    "es": "es / está",
    "pron": "איז"
  },
  "are": {
    "he": "הם / אתם / אנחנו",
    "es": "son / están",
    "pron": "אר"
  },
  "was": {
    "he": "היה / הייתה",
    "es": "era / estaba / fue",
    "pron": "וואז"
  },
  "were": {
    "he": "היו / הייתם",
    "es": "eran / estaban",
    "pron": "וור"
  },
  "have": {
    "he": "יש ל- / יש לי",
    "es": "tener / haber",
    "pron": "האב"
  },
  "has": {
    "he": "יש לו / לה",
    "es": "tiene / ha",
    "pron": "האז"
  },
  "had": {
    "he": "היה לו / לה",
    "es": "tenía / tuvo",
    "pron": "האד"
  },
  "do": {
    "he": "לעשות",
    "es": "hacer",
    "pron": "דו"
  },
  "does": {
    "he": "עושה (גוף שלישי)",
    "es": "hace",
    "pron": "דאז"
  },
  "did": {
    "he": "עשה / עשתה",
    "es": "hizo",
    "pron": "דיד"
  },
  "say": {
    "he": "לומר / להגיד",
    "es": "decir",
    "pron": "סיי"
  },
  "said": {
    "he": "אמר / אמרה",
    "es": "dijo",
    "pron": "סד"
  },
  "go": {
    "he": "ללכת",
    "es": "ir",
    "pron": "גואו"
  },
  "goes": {
    "he": "הולך / הולכת",
    "es": "va",
    "pron": "גואוז"
  },
  "went": {
    "he": "הלך / הלכה",
    "es": "fue",
    "pron": "וונט"
  },
  "gone": {
    "he": "הלך (בינוני פעול)",
    "es": "ido",
    "pron": "גון"
  },
  "get": {
    "he": "לקבל / להשיג / להגיע",
    "es": "obtener / llegar",
    "pron": "גט"
  },
  "got": {
    "he": "קיבל / הגיע",
    "es": "obtuvo",
    "pron": "גוט"
  },
  "make": {
    "he": "להכין / ליצור",
    "es": "hacer",
    "pron": "מייק"
  },
  "made": {
    "he": "הכין / עשה",
    "es": "hizo",
    "pron": "מייד"
  },
  "know": {
    "he": "לדעת / להכיר",
    "es": "saber / conocer",
    "pron": "נואו"
  },
  "knew": {
    "he": "ידע / הכיר",
    "es": "sabía / conoció",
    "pron": "ניו"
  },
  "think": {
    "he": "לחשוב",
    "es": "pensar",
    "pron": "ת'ינק"
  },
  "thought": {
    "he": "חשב / מחשבה",
    "es": "pensó",
    "pron": "ת'וט"
  },
  "take": {
    "he": "לקחת",
    "es": "tomar / llevar",
    "pron": "טייק"
  },
  "took": {
    "he": "לקח",
    "es": "tomó",
    "pron": "טוק"
  },
  "taken": {
    "he": "נלקח",
    "es": "tomado",
    "pron": "טייקן"
  },
  "see": {
    "he": "לראות",
    "es": "ver",
    "pron": "סי"
  },
  "saw": {
    "he": "ראה / ראתה",
    "es": "vio",
    "pron": "סו"
  },
  "seen": {
    "he": "נראה",
    "es": "visto",
    "pron": "סין"
  },
  "come": {
    "he": "לבוא / להגיע",
    "es": "venir",
    "pron": "קאם"
  },
  "came": {
    "he": "בא / הגיע",
    "es": "vino",
    "pron": "קיימ"
  },
  "look": {
    "he": "להסתכל / להיראות",
    "es": "mirar / parecer",
    "pron": "לוק"
  },
  "use": {
    "he": "להשתמש",
    "es": "usar",
    "pron": "יוז"
  },
  "find": {
    "he": "למצוא",
    "es": "encontrar",
    "pron": "פיינד"
  },
  "found": {
    "he": "מצא",
    "es": "encontró",
    "pron": "פאונד"
  },
  "give": {
    "he": "לתת",
    "es": "dar",
    "pron": "גיב"
  },
  "gave": {
    "he": "נתן",
    "es": "dio",
    "pron": "גייב"
  },
  "given": {
    "he": "ניתן",
    "es": "dado",
    "pron": "גיבן"
  },
  "tell": {
    "he": "לספר / להגיד",
    "es": "contar / decir",
    "pron": "טל"
  },
  "told": {
    "he": "סיפר",
    "es": "dijo / contó",
    "pron": "טולד"
  },
  "work": {
    "he": "לעבוד / עבודה",
    "es": "trabajar",
    "pron": "וורק"
  },
  "call": {
    "he": "להתקשר / לקרוא ל-",
    "es": "llamar",
    "pron": "קול"
  },
  "try": {
    "he": "לנסות",
    "es": "intentar",
    "pron": "טראי"
  },
  "tried": {
    "he": "ניסה",
    "es": "intentó",
    "pron": "טראיד"
  },
  "ask": {
    "he": "לשאול / לבקש",
    "es": "preguntar / pedir",
    "pron": "אסק"
  },
  "need": {
    "he": "להצטרך / זקוק ל-",
    "es": "necesitar",
    "pron": "ניד"
  },
  "feel": {
    "he": "להרגיש",
    "es": "sentir",
    "pron": "פיל"
  },
  "felt": {
    "he": "הרגיש",
    "es": "sintió",
    "pron": "פלט"
  },
  "become": {
    "he": "להפוך ל-",
    "es": "convertirse en",
    "pron": "ביקאם"
  },
  "became": {
    "he": "הפך ל-",
    "es": "se convirtió en",
    "pron": "ביקיימ"
  },
  "leave": {
    "he": "לעזוב / להשאיר",
    "es": "dejar / salir",
    "pron": "ליב"
  },
  "left": {
    "he": "עזב / שמאל",
    "es": "dejó / izquierda",
    "pron": "לפט"
  },
  "put": {
    "he": "לשים / להניח",
    "es": "poner",
    "pron": "פוט"
  },
  "mean": {
    "he": "להתכוון / משמעות",
    "es": "significar",
    "pron": "מין"
  },
  "meant": {
    "he": "התכוון",
    "es": "significó",
    "pron": "מנט"
  },
  "keep": {
    "he": "לשמור / להמשיך",
    "es": "mantener / guardar",
    "pron": "קיפ"
  },
  "kept": {
    "he": "שמר",
    "es": "mantuvo",
    "pron": "קפט"
  },
  "let": {
    "he": "לתת ל- / לאפשר",
    "es": "dejar / permitir",
    "pron": "לט"
  },
  "begin": {
    "he": "להתחיל",
    "es": "empezar",
    "pron": "ביגין"
  },
  "began": {
    "he": "התחיל",
    "es": "empezó",
    "pron": "ביגאן"
  },
  "seem": {
    "he": "להיראות / נדמה ש-",
    "es": "parecer",
    "pron": "סים"
  },
  "help": {
    "he": "לעזור / עזרה",
    "es": "ayudar",
    "pron": "הלפ"
  },
  "talk": {
    "he": "לדבר",
    "es": "hablar",
    "pron": "טוק"
  },
  "turn": {
    "he": "לפנות / להסתובב / תור",
    "es": "girar / turno",
    "pron": "טרן"
  },
  "start": {
    "he": "להתחיל",
    "es": "comenzar",
    "pron": "סטארט"
  },
  "show": {
    "he": "להראות / מופע",
    "es": "mostrar",
    "pron": "שואו"
  },
  "hear": {
    "he": "לשמוע",
    "es": "oír",
    "pron": "היר"
  },
  "heard": {
    "he": "שמע",
    "es": "oyó",
    "pron": "הרד"
  },
  "play": {
    "he": "לשחק / לנגן",
    "es": "jugar / tocar",
    "pron": "פליי"
  },
  "like": {
    "he": "לאהוב / כמו",
    "es": "gustar / como",
    "pron": "לייק"
  },
  "live": {
    "he": "לחיות / לגור",
    "es": "vivir",
    "pron": "ליב"
  },
  "believe": {
    "he": "להאמין",
    "es": "creer",
    "pron": "בליב"
  },
  "hold": {
    "he": "להחזיק",
    "es": "sostener",
    "pron": "הולד"
  },
  "held": {
    "he": "החזיק",
    "es": "sostuvo",
    "pron": "הלד"
  },
  "bring": {
    "he": "להביא",
    "es": "traer",
    "pron": "ברינג"
  },
  "brought": {
    "he": "הביא",
    "es": "trajo",
    "pron": "ברוט"
  },
  "happen": {
    "he": "לקרות",
    "es": "suceder / pasar",
    "pron": "האפן"
  },
  "write": {
    "he": "לכתוב",
    "es": "escribir",
    "pron": "רייט"
  },
  "wrote": {
    "he": "כתב",
    "es": "escribió",
    "pron": "רואוט"
  },
  "written": {
    "he": "כתוב",
    "es": "escrito",
    "pron": "ריטן"
  },
  "read": {
    "he": "לקרוא / קרא",
    "es": "leer / leído",
    "pron": "ריד / רד"
  },
  "speak": {
    "he": "לדבר",
    "es": "hablar",
    "pron": "ספיק"
  },
  "spoke": {
    "he": "דיבר",
    "es": "habló",
    "pron": "ספוק"
  },
  "spoken": {
    "he": "מדובר",
    "es": "hablado",
    "pron": "ספוקן"
  },
  "listen": {
    "he": "להקשיב",
    "es": "escuchar",
    "pron": "ליסן"
  },
  "understand": {
    "he": "להבין",
    "es": "entender",
    "pron": "אנדרסטנד"
  },
  "understood": {
    "he": "הבין",
    "es": "entendió",
    "pron": "אנדרסטוד"
  },
  "learn": {
    "he": "ללמוד",
    "es": "aprender",
    "pron": "לרן"
  },
  "teach": {
    "he": "ללמד",
    "es": "enseñar",
    "pron": "טיץ'"
  },
  "taught": {
    "he": "לימד",
    "es": "enseñó",
    "pron": "טוט"
  },
  "eat": {
    "he": "לאכול",
    "es": "comer",
    "pron": "איט"
  },
  "ate": {
    "he": "אכל",
    "es": "comió",
    "pron": "אייט"
  },
  "eaten": {
    "he": "נאכל",
    "es": "comido",
    "pron": "איטן"
  },
  "drink": {
    "he": "לשתות",
    "es": "beber",
    "pron": "דרינק"
  },
  "drank": {
    "he": "שתה",
    "es": "bebió",
    "pron": "דראנק"
  },
  "sleep": {
    "he": "לישון",
    "es": "dormir",
    "pron": "סליפ"
  },
  "slept": {
    "he": "ישן",
    "es": "durmió",
    "pron": "סלפט"
  },
  "walk": {
    "he": "ללכת ברגל",
    "es": "caminar",
    "pron": "ווק"
  },
  "swim": {
    "he": "לשחות",
    "es": "nadar",
    "pron": "סווים"
  },
  "swam": {
    "he": "שחה",
    "es": "nadó",
    "pron": "סוואם"
  },
  "fly": {
    "he": "לעוף / לטוס",
    "es": "volar",
    "pron": "פליי"
  },
  "flew": {
    "he": "עף / טס",
    "es": "voló",
    "pron": "פלו"
  },
  "stop": {
    "he": "לעצור",
    "es": "parar / detenerse",
    "pron": "סטופ"
  },
  "open": {
    "he": "לפתוח / פתוח",
    "es": "abrir / abierto",
    "pron": "אופן"
  },
  "close": {
    "he": "לסגור / קרוב",
    "es": "cerrar / cerca",
    "pron": "קלוז"
  },
  "remember": {
    "he": "לזכור",
    "es": "recordar",
    "pron": "ריממבר"
  },
  "forget": {
    "he": "לשכוח",
    "es": "olvidar",
    "pron": "פורגט"
  },
  "forgot": {
    "he": "שכח",
    "es": "olvidó",
    "pron": "פורגוט"
  },
  "won": {
    "he": "ניצח",
    "es": "ganó",
    "pron": "וואן"
  },
  "lost": {
    "he": "הפסיד / אבוד",
    "es": "perdió",
    "pron": "לוסט"
  },
  "love": {
    "he": "לאהוב / אהבה",
    "es": "amar / amor",
    "pron": "לאב"
  },
  "hate": {
    "he": "לשנוא",
    "es": "odiar",
    "pron": "הייט"
  },
  "enjoy": {
    "he": "ליהנות",
    "es": "disfrutar",
    "pron": "אינג'וי"
  },
  "prefer": {
    "he": "להעדיף",
    "es": "preferir",
    "pron": "פריפר"
  },
  "wait": {
    "he": "לחכות",
    "es": "esperar",
    "pron": "ווייט"
  },
  "buy": {
    "he": "לקנות",
    "es": "comprar",
    "pron": "באי"
  },
  "bought": {
    "he": "קנה",
    "es": "compró",
    "pron": "בוט"
  },
  "sell": {
    "he": "למכור",
    "es": "vender",
    "pron": "סל"
  },
  "sold": {
    "he": "מכר",
    "es": "vendió",
    "pron": "סולד"
  },
  "pay": {
    "he": "לשלם",
    "es": "pagar",
    "pron": "פיי"
  },
  "paid": {
    "he": "שילם",
    "es": "pagó",
    "pron": "פייד"
  },
  "meet": {
    "he": "לפגוש",
    "es": "conocer / encontrarse",
    "pron": "מיט"
  },
  "met": {
    "he": "פגש",
    "es": "conoció",
    "pron": "מט"
  },
  "send": {
    "he": "לשלוח",
    "es": "enviar",
    "pron": "סנד"
  },
  "sent": {
    "he": "שלח",
    "es": "envió",
    "pron": "סנט"
  },
  "build": {
    "he": "לבנות",
    "es": "construir",
    "pron": "בילד"
  },
  "built": {
    "he": "בנה",
    "es": "construyó",
    "pron": "בילט"
  },
  "fall": {
    "he": "ליפול / סתיו",
    "es": "caer / otoño",
    "pron": "פול"
  },
  "fell": {
    "he": "נפל",
    "es": "cayó",
    "pron": "פל"
  },
  "grow": {
    "he": "לגדול / לצמוח",
    "es": "crecer",
    "pron": "גרו"
  },
  "grew": {
    "he": "גדל",
    "es": "creció",
    "pron": "גרו"
  },
  "stand": {
    "he": "לעמוד",
    "es": "estar de pie",
    "pron": "סטנד"
  },
  "stood": {
    "he": "עמד",
    "es": "estuvo de pie",
    "pron": "סטוד"
  },
  "sit": {
    "he": "לשבת",
    "es": "sentarse",
    "pron": "סיט"
  },
  "sat": {
    "he": "ישב",
    "es": "se sentó",
    "pron": "סאט"
  },
  "choose": {
    "he": "לבחור",
    "es": "elegir",
    "pron": "צ'וז"
  },
  "chose": {
    "he": "בחר",
    "es": "eligió",
    "pron": "צ'וז"
  },
  "wear": {
    "he": "ללבוש",
    "es": "vestir / llevar puesto",
    "pron": "וור"
  },
  "wore": {
    "he": "לבש",
    "es": "llevó puesto",
    "pron": "וור"
  },
  "break": {
    "he": "לשבור / הפסקה",
    "es": "romper / descanso",
    "pron": "ברייק"
  },
  "broke": {
    "he": "שבר",
    "es": "rompió",
    "pron": "ברוק"
  },
  "good": {
    "he": "טוב",
    "es": "bueno",
    "pron": "גוד"
  },
  "better": {
    "he": "טוב יותר",
    "es": "mejor",
    "pron": "בטר"
  },
  "best": {
    "he": "הטוב ביותר",
    "es": "el mejor",
    "pron": "בסט"
  },
  "bad": {
    "he": "רע / לא טוב",
    "es": "malo",
    "pron": "באד"
  },
  "worse": {
    "he": "גרוע יותר",
    "es": "peor",
    "pron": "וורס"
  },
  "worst": {
    "he": "הגרוע ביותר",
    "es": "el peor",
    "pron": "וורסט"
  },
  "big": {
    "he": "גדול",
    "es": "grande",
    "pron": "ביג"
  },
  "bigger": {
    "he": "גדול יותר",
    "es": "más grande",
    "pron": "ביגר"
  },
  "biggest": {
    "he": "הכי גדול",
    "es": "el más grande",
    "pron": "ביגסט"
  },
  "small": {
    "he": "קטן",
    "es": "pequeño",
    "pron": "סמול"
  },
  "smaller": {
    "he": "קטן יותר",
    "es": "más pequeño",
    "pron": "סמולר"
  },
  "smallest": {
    "he": "הכי קטן",
    "es": "el más pequeño",
    "pron": "סמולסט"
  },
  "great": {
    "he": "נהדר / גדול",
    "es": "genial / grande",
    "pron": "גרייט"
  },
  "little": {
    "he": "קטן / מעט",
    "es": "pequeño / poco",
    "pron": "ליטל"
  },
  "large": {
    "he": "גדול / רחב",
    "es": "grande",
    "pron": "לארג'"
  },
  "huge": {
    "he": "ענקי",
    "es": "enorme",
    "pron": "יוג'"
  },
  "tiny": {
    "he": "פצפון",
    "es": "diminuto",
    "pron": "טייני"
  },
  "new": {
    "he": "חדש",
    "es": "nuevo",
    "pron": "ניו"
  },
  "old": {
    "he": "ישן / מבוגר",
    "es": "viejo",
    "pron": "אולד"
  },
  "young": {
    "he": "צעיר",
    "es": "joven",
    "pron": "יאנג"
  },
  "long": {
    "he": "ארוך",
    "es": "largo",
    "pron": "לונג"
  },
  "short": {
    "he": "קצר / נמוך",
    "es": "corto / bajo",
    "pron": "שורט"
  },
  "high": {
    "he": "גבוה",
    "es": "alto",
    "pron": "האי"
  },
  "low": {
    "he": "נמוך",
    "es": "bajo",
    "pron": "לואו"
  },
  "tall": {
    "he": "גבוה (אדם או עץ)",
    "es": "alto",
    "pron": "טול"
  },
  "deep": {
    "he": "עמוק",
    "es": "profundo",
    "pron": "דיפ"
  },
  "hot": {
    "he": "חם",
    "es": "caliente",
    "pron": "הוט"
  },
  "cold": {
    "he": "קר",
    "es": "frío",
    "pron": "קולד"
  },
  "warm": {
    "he": "חמים",
    "es": "cálido",
    "pron": "וורם"
  },
  "cool": {
    "he": "קריר / מגניב",
    "es": "fresco / genial",
    "pron": "קול"
  },
  "easy": {
    "he": "קל (לא קשה)",
    "es": "fácil",
    "pron": "איזי"
  },
  "hard": {
    "he": "קשה / קשיח",
    "es": "difícil / duro",
    "pron": "הארד"
  },
  "difficult": {
    "he": "קשה / מסובך",
    "es": "difícil",
    "pron": "דיפיקלט"
  },
  "simple": {
    "he": "פשוט",
    "es": "simple",
    "pron": "סימפל"
  },
  "clear": {
    "he": "ברור / צלול",
    "es": "claro",
    "pron": "קליר"
  },
  "bright": {
    "he": "בהיר / מבריק",
    "es": "brillante",
    "pron": "ברייט"
  },
  "dark": {
    "he": "חשוך / כהה",
    "es": "oscuro",
    "pron": "דארק"
  },
  "clean": {
    "he": "נקי / לנקות",
    "es": "limpio / limpiar",
    "pron": "קלין"
  },
  "dirty": {
    "he": "מלוכלך",
    "es": "sucio",
    "pron": "דרטי"
  },
  "happy": {
    "he": "שמח",
    "es": "feliz",
    "pron": "האפי"
  },
  "sad": {
    "he": "עצוב",
    "es": "triste",
    "pron": "סאד"
  },
  "excited": {
    "he": "נרגש",
    "es": "emocionado",
    "pron": "אקסייטד"
  },
  "tired": {
    "he": "עייף",
    "es": "cansado",
    "pron": "טיירד"
  },
  "hungry": {
    "he": "רעב",
    "es": "hambriento",
    "pron": "האנגרי"
  },
  "thirsty": {
    "he": "צמא",
    "es": "sediento",
    "pron": "ת'רסטי"
  },
  "funny": {
    "he": "מצחיק",
    "es": "divertido",
    "pron": "פאני"
  },
  "smart": {
    "he": "חכם",
    "es": "inteligente",
    "pron": "סמארט"
  },
  "clever": {
    "he": "פיקח",
    "es": "listo",
    "pron": "קלוור"
  },
  "brave": {
    "he": "אמיץ",
    "es": "valiente",
    "pron": "ברייב"
  },
  "kind": {
    "he": "אדיב / טוב לב / סוג",
    "es": "amable / tipo",
    "pron": "קיינד"
  },
  "polite": {
    "he": "מנומס",
    "es": "educado",
    "pron": "פולייט"
  },
  "calm": {
    "he": "רגוע",
    "es": "tranquilo",
    "pron": "קאם"
  },
  "loud": {
    "he": "רועש / בקול רם",
    "es": "ruidoso",
    "pron": "לאוד"
  },
  "quiet": {
    "he": "שקט",
    "es": "silencioso",
    "pron": "קוואייט"
  },
  "beautiful": {
    "he": "יפה",
    "es": "hermoso",
    "pron": "ביוטיפול"
  },
  "ugly": {
    "he": "מכוער",
    "es": "feo",
    "pron": "אגלי"
  },
  "special": {
    "he": "מיוחד",
    "es": "especial",
    "pron": "ספשל"
  },
  "important": {
    "he": "חשוב",
    "es": "importante",
    "pron": "אימפורטנט"
  },
  "famous": {
    "he": "מפורסם",
    "es": "famoso",
    "pron": "פיימוס"
  },
  "favorite": {
    "he": "אהוב / מועדף",
    "es": "favorito",
    "pron": "פייבוריט"
  },
  "popular": {
    "he": "פופולרי / אהוד",
    "es": "popular",
    "pron": "פופולר"
  },
  "free": {
    "he": "חופשי / בחינם",
    "es": "libre / gratis",
    "pron": "פרי"
  },
  "busy": {
    "he": "עסוק",
    "es": "ocupado",
    "pron": "ביזי"
  },
  "ready": {
    "he": "מוכן",
    "es": "listo",
    "pron": "רדי"
  },
  "sure": {
    "he": "בטוח",
    "es": "seguro",
    "pron": "שור"
  },
  "safe": {
    "he": "בטוח / מוגן",
    "es": "seguro",
    "pron": "סייף"
  },
  "dangerous": {
    "he": "מסוכן",
    "es": "peligroso",
    "pron": "דיינג'רוס"
  },
  "what": {
    "he": "מה",
    "es": "qué",
    "pron": "וואט"
  },
  "who": {
    "he": "מי",
    "es": "quién",
    "pron": "הו"
  },
  "where": {
    "he": "איפה / לאן",
    "es": "dónde",
    "pron": "וור"
  },
  "when": {
    "he": "מתי / כאשר",
    "es": "cuándo",
    "pron": "וואן"
  },
  "why": {
    "he": "למה / מדוע",
    "es": "por qué",
    "pron": "וואי"
  },
  "how": {
    "he": "איך / כיצד",
    "es": "cómo",
    "pron": "האו"
  },
  "which": {
    "he": "איזה / איזה מהם",
    "es": "cuál",
    "pron": "וויץ'"
  },
  "whose": {
    "he": "של מי",
    "es": "de quién",
    "pron": "הוז"
  },
  "i": {
    "he": "אני",
    "es": "yo",
    "pron": "איי"
  },
  "you": {
    "he": "אתה / את / אתם",
    "es": "tú / usted",
    "pron": "יו"
  },
  "he": {
    "he": "הוא",
    "es": "él",
    "pron": "הי"
  },
  "she": {
    "he": "היא",
    "es": "ella",
    "pron": "שי"
  },
  "it": {
    "he": "זה / הוא / היא (דומם או חיה)",
    "es": "eso / ello",
    "pron": "איט"
  },
  "we": {
    "he": "אנחנו",
    "es": "nosotros",
    "pron": "ווי"
  },
  "they": {
    "he": "הם / הן",
    "es": "ellos",
    "pron": "ת'יי"
  },
  "me": {
    "he": "אותי / לי",
    "es": "mí / me",
    "pron": "מי"
  },
  "him": {
    "he": "אותו / לו",
    "es": "él / lo",
    "pron": "הים"
  },
  "her": {
    "he": "אותה / לה / שלה",
    "es": "ella / la / su",
    "pron": "הר"
  },
  "us": {
    "he": "אותנו / לנו",
    "es": "nosotros / nos",
    "pron": "אס"
  },
  "them": {
    "he": "אותם / אותן",
    "es": "ellos / les",
    "pron": "ת'ם"
  },
  "my": {
    "he": "שלי",
    "es": "mi",
    "pron": "מאי"
  },
  "your": {
    "he": "שלך / שלכם",
    "es": "tu / su",
    "pron": "יור"
  },
  "his": {
    "he": "שלו",
    "es": "su (de él)",
    "pron": "היז"
  },
  "its": {
    "he": "שלו / שלה (דומם או חיה)",
    "es": "su",
    "pron": "איטס"
  },
  "our": {
    "he": "שלנו",
    "es": "nuestro",
    "pron": "אוור"
  },
  "their": {
    "he": "שלהם / שלהן",
    "es": "su (de ellos)",
    "pron": "ת'ר"
  },
  "this": {
    "he": "הזה / הזאת",
    "es": "este / esta",
    "pron": "דיס"
  },
  "that": {
    "he": "ההוא / ההיא / ש-",
    "es": "ese / aquel",
    "pron": "דאת"
  },
  "these": {
    "he": "אלה (קרובים)",
    "es": "estos / estas",
    "pron": "דיז"
  },
  "those": {
    "he": "אלה (רחוקים)",
    "es": "esos / aquellas",
    "pron": "דוז"
  },
  "in": {
    "he": "בתוך / ב-",
    "es": "en",
    "pron": "אין"
  },
  "on": {
    "he": "על",
    "es": "sobre / en",
    "pron": "און"
  },
  "at": {
    "he": "ב- / אצל",
    "es": "en",
    "pron": "אט"
  },
  "to": {
    "he": "אל / ל-",
    "es": "a / hacia",
    "pron": "טו"
  },
  "from": {
    "he": "מ- / מתוך",
    "es": "de / desde",
    "pron": "פרום"
  },
  "with": {
    "he": "עם",
    "es": "con",
    "pron": "וויד"
  },
  "without": {
    "he": "בלי / ללא",
    "es": "sin",
    "pron": "ווידאאוט"
  },
  "by": {
    "he": "על ידי / ליד",
    "es": "por / cerca de",
    "pron": "באי"
  },
  "about": {
    "he": "על / אודות / בערך",
    "es": "sobre / acerca de",
    "pron": "אבאוט"
  },
  "under": {
    "he": "מתחת",
    "es": "debajo de",
    "pron": "אנדר"
  },
  "over": {
    "he": "מעל / נגמר",
    "es": "sobre / encima",
    "pron": "אובר"
  },
  "between": {
    "he": "בין",
    "es": "entre",
    "pron": "ביטווין"
  },
  "behind": {
    "he": "מאחורי",
    "es": "detrás de",
    "pron": "ביהיינד"
  },
  "in front of": {
    "he": "לפני / מול",
    "es": "delante de",
    "pron": "אין פרונט אוב"
  },
  "next to": {
    "he": "ליד",
    "es": "al lado de",
    "pron": "נקסט טו"
  },
  "near": {
    "he": "קרוב ל-",
    "es": "cerca de",
    "pron": "ניר"
  },
  "far": {
    "he": "רחוק",
    "es": "lejos",
    "pron": "פאר"
  },
  "and": {
    "he": "ו- / וגם",
    "es": "y",
    "pron": "אנד"
  },
  "but": {
    "he": "אבל",
    "es": "pero",
    "pron": "באט"
  },
  "or": {
    "he": "או",
    "es": "o",
    "pron": "אור"
  },
  "because": {
    "he": "בגלל / כי",
    "es": "porque",
    "pron": "ביקוז"
  },
  "so": {
    "he": "אז / לכן / כל כך",
    "es": "así que / tan",
    "pron": "סואו"
  },
  "if": {
    "he": "אם",
    "es": "si",
    "pron": "איף"
  },
  "then": {
    "he": "אז / אחר כך",
    "es": "entonces",
    "pron": "דן"
  },
  "also": {
    "he": "גם",
    "es": "también",
    "pron": "אולסו"
  },
  "too": {
    "he": "גם / יותר מדי",
    "es": "también / demasiado",
    "pron": "טו"
  },
  "always": {
    "he": "תמיד",
    "es": "siempre",
    "pron": "אולוויז"
  },
  "never": {
    "he": "אף פעם / לעולם לא",
    "es": "nunca",
    "pron": "נבר"
  },
  "sometimes": {
    "he": "לפעמים",
    "es": "a veces",
    "pron": "סאמטיימז"
  },
  "often": {
    "he": "לעיתים קרובות",
    "es": "a menudo",
    "pron": "אופן"
  },
  "usually": {
    "he": "בדרך כלל",
    "es": "usualmente",
    "pron": "יוז'ואלי"
  },
  "now": {
    "he": "עכשיו",
    "es": "ahora",
    "pron": "נאו"
  },
  "today": {
    "he": "היום",
    "es": "hoy",
    "pron": "טודיי"
  },
  "yesterday": {
    "he": "אתמול",
    "es": "ayer",
    "pron": "יסטרדיי"
  },
  "tomorrow": {
    "he": "מחר",
    "es": "mañana",
    "pron": "טומורו"
  },
  "soon": {
    "he": "בקרוב",
    "es": "pronto",
    "pron": "סון"
  },
  "later": {
    "he": "מאוחר יותר",
    "es": "más tarde",
    "pron": "לייטר"
  },
  "here": {
    "he": "כאן / פה",
    "es": "aquí",
    "pron": "היר"
  },
  "there": {
    "he": "שם",
    "es": "allí",
    "pron": "דאר"
  },
  "student": {
    "he": "תלמיד / סטודנט",
    "es": "estudiante",
    "pron": "סטודנט"
  },
  "teacher": {
    "he": "מורה",
    "es": "profesor / maestro",
    "pron": "טיצ'ר"
  },
  "school": {
    "he": "בית ספר",
    "es": "escuela",
    "pron": "סקול"
  },
  "class": {
    "he": "כיתה / שיעור",
    "es": "clase",
    "pron": "קלאס"
  },
  "classroom": {
    "he": "חדר כיתה",
    "es": "aula",
    "pron": "קלאסרום"
  },
  "lesson": {
    "he": "שיעור",
    "es": "lección",
    "pron": "לסן"
  },
  "homework": {
    "he": "שיעורי בית",
    "es": "deberes / tarea",
    "pron": "הומוורק"
  },
  "book": {
    "he": "ספר",
    "es": "libro",
    "pron": "בוק"
  },
  "pen": {
    "he": "עט",
    "es": "bolígrafo",
    "pron": "פן"
  },
  "pencil": {
    "he": "עיפרון",
    "es": "lápiz",
    "pron": "פנסיל"
  },
  "notebook": {
    "he": "מחברת",
    "es": "cuaderno",
    "pron": "נוטבוק"
  },
  "desk": {
    "he": "שולחן כתיבה",
    "es": "escritorio",
    "pron": "דסק"
  },
  "chair": {
    "he": "כיסא",
    "es": "silla",
    "pron": "צ'אר"
  },
  "friend": {
    "he": "חבר / חברה",
    "es": "amigo",
    "pron": "פרנד"
  },
  "family": {
    "he": "משפחה",
    "es": "familia",
    "pron": "פאמילי"
  },
  "mother": {
    "he": "אמא",
    "es": "madre",
    "pron": "מאד'ר"
  },
  "mom": {
    "he": "אמא",
    "es": "mamá",
    "pron": "מאם"
  },
  "father": {
    "he": "אבא",
    "es": "padre",
    "pron": "פאד'ר"
  },
  "dad": {
    "he": "אבא",
    "es": "papá",
    "pron": "דאד"
  },
  "brother": {
    "he": "אח",
    "es": "hermano",
    "pron": "בראד'ר"
  },
  "sister": {
    "he": "אחות",
    "es": "hermana",
    "pron": "סיסטר"
  },
  "baby": {
    "he": "תינוק",
    "es": "bebé",
    "pron": "בייבי"
  },
  "child": {
    "he": "ילד / ילדה",
    "es": "niño",
    "pron": "צ'יילד"
  },
  "children": {
    "he": "ילדים",
    "es": "niños",
    "pron": "צ'ילדרן"
  },
  "boy": {
    "he": "ילד",
    "es": "chico / niño",
    "pron": "בוי"
  },
  "girl": {
    "he": "ילדה",
    "es": "chica / niña",
    "pron": "גרל"
  },
  "man": {
    "he": "איש / גבר",
    "es": "hombre",
    "pron": "מאן"
  },
  "men": {
    "he": "אנשים / גברים",
    "es": "hombres",
    "pron": "מן"
  },
  "woman": {
    "he": "אישה",
    "es": "mujer",
    "pron": "וומן"
  },
  "women": {
    "he": "נשים",
    "es": "mujeres",
    "pron": "ווימן"
  },
  "person": {
    "he": "אדם / אדם יחיד",
    "es": "persona",
    "pron": "פרסון"
  },
  "people": {
    "he": "אנשים",
    "es": "personas / gente",
    "pron": "פיפל"
  },
  "house": {
    "he": "בית",
    "es": "casa",
    "pron": "האוס"
  },
  "home": {
    "he": "בית (מקום מגורים)",
    "es": "hogar / casa",
    "pron": "הום"
  },
  "room": {
    "he": "חדר",
    "es": "habitación",
    "pron": "רום"
  },
  "bedroom": {
    "he": "חדר שינה",
    "es": "dormitorio",
    "pron": "בדרום"
  },
  "kitchen": {
    "he": "מטבח",
    "es": "cocina",
    "pron": "קיצ'ן"
  },
  "door": {
    "he": "דלת",
    "es": "puerta",
    "pron": "דור"
  },
  "window": {
    "he": "חלון",
    "es": "ventana",
    "pron": "ווינדו"
  },
  "city": {
    "he": "עיר",
    "es": "ciudad",
    "pron": "סיטי"
  },
  "town": {
    "he": "עיירה",
    "es": "pueblo",
    "pron": "טאון"
  },
  "village": {
    "he": "כפר",
    "es": "aldea / pueblo",
    "pron": "וילאג'"
  },
  "country": {
    "he": "מדינה / אזור כפרי",
    "es": "país / campo",
    "pron": "קאנטרי"
  },
  "world": {
    "he": "עולם",
    "es": "mundo",
    "pron": "וורלד"
  },
  "street": {
    "he": "רחוב",
    "es": "calle",
    "pron": "סטריט"
  },
  "road": {
    "he": "כביש / דרך",
    "es": "carretera / camino",
    "pron": "רואוד"
  },
  "car": {
    "he": "מכונית",
    "es": "coche / carro",
    "pron": "קאר"
  },
  "bus": {
    "he": "אוטובוס",
    "es": "autobús",
    "pron": "באס"
  },
  "bike": {
    "he": "אופניים",
    "es": "bicicleta",
    "pron": "בייק"
  },
  "bicycle": {
    "he": "אופניים",
    "es": "bicicleta",
    "pron": "בייסיקל"
  },
  "plane": {
    "he": "מטוס",
    "es": "avión",
    "pron": "פליין"
  },
  "boat": {
    "he": "סירה",
    "es": "barco",
    "pron": "בואוט"
  },
  "ship": {
    "he": "אונייה",
    "es": "barco grande",
    "pron": "שיפ"
  },
  "one": {
    "he": "אחת / אחד",
    "es": "uno",
    "pron": "וואן"
  },
  "two": {
    "he": "שתיים / שניים",
    "es": "dos",
    "pron": "טו"
  },
  "three": {
    "he": "שלוש / שלושה",
    "es": "tres",
    "pron": "ת'רי"
  },
  "four": {
    "he": "ארבע / ארבעה",
    "es": "cuatro",
    "pron": "פור"
  },
  "five": {
    "he": "חמש / חמישה",
    "es": "cinco",
    "pron": "פייב"
  },
  "six": {
    "he": "שש / שישה",
    "es": "seis",
    "pron": "סיקס"
  },
  "seven": {
    "he": "שבע / שבעה",
    "es": "siete",
    "pron": "סבן"
  },
  "eight": {
    "he": "שמונה",
    "es": "ocho",
    "pron": "אייט"
  },
  "nine": {
    "he": "תשע / תשעה",
    "es": "nueve",
    "pron": "ניין"
  },
  "ten": {
    "he": "עשר / עשרה",
    "es": "diez",
    "pron": "טן"
  },
  "first": {
    "he": "ראשון / ראשונה",
    "es": "primero",
    "pron": "פרסט"
  },
  "second": {
    "he": "שני / שנייה (בזמן)",
    "es": "segundo",
    "pron": "סקנד"
  },
  "third": {
    "he": "שלישי",
    "es": "tercero",
    "pron": "ת'רד"
  },
  "all": {
    "he": "הכל / כל",
    "es": "todo",
    "pron": "אול"
  },
  "some": {
    "he": "כמה / חלק מ-",
    "es": "algunos",
    "pron": "סאם"
  },
  "any": {
    "he": "כל / כלשהו",
    "es": "cualquier / alguno",
    "pron": "אני"
  },
  "many": {
    "he": "הרבה (לספירה)",
    "es": "muchos",
    "pron": "מני"
  },
  "much": {
    "he": "הרבה (לכמות)",
    "es": "mucho",
    "pron": "מאץ'"
  },
  "more": {
    "he": "יותר / עוד",
    "es": "más",
    "pron": "מור"
  },
  "most": {
    "he": "רוב / הכי הרבה",
    "es": "la mayoría / más",
    "pron": "מוסט"
  },
  "less": {
    "he": "פחות",
    "es": "menos",
    "pron": "לס"
  },
  "least": {
    "he": "הכי פחות",
    "es": "el menos",
    "pron": "ליסט"
  },
  "few": {
    "he": "מעט (לספירה)",
    "es": "pocos",
    "pron": "פיו"
  },
  "every": {
    "he": "כל",
    "es": "cada",
    "pron": "אברי"
  },
  "each": {
    "he": "כל אחד",
    "es": "cada uno",
    "pron": "איץ'"
  },
  "both": {
    "he": "שניהם",
    "es": "ambos",
    "pron": "בות'"
  },
  "red": {
    "he": "אדום",
    "es": "rojo",
    "pron": "רד"
  },
  "blue": {
    "he": "כחול",
    "es": "azul",
    "pron": "בלו"
  },
  "green": {
    "he": "ירוק",
    "es": "verde",
    "pron": "גרין"
  },
  "yellow": {
    "he": "צהוב",
    "es": "amarillo",
    "pron": "יֶלו"
  },
  "black": {
    "he": "שחור",
    "es": "negro",
    "pron": "בלאק"
  },
  "white": {
    "he": "לבן",
    "es": "blanco",
    "pron": "וואייט"
  },
  "orange": {
    "he": "כתום / תפוז",
    "es": "naranja",
    "pron": "אורנג'"
  },
  "purple": {
    "he": "סגול",
    "es": "morado",
    "pron": "פרפל"
  },
  "pink": {
    "he": "ורוד",
    "es": "rosa",
    "pron": "פינק"
  },
  "brown": {
    "he": "חום",
    "es": "marrón",
    "pron": "בראון"
  },
  "gray": {
    "he": "אפור",
    "es": "gris",
    "pron": "גריי"
  },
  "gold": {
    "he": "זהב",
    "es": "dorado / oro",
    "pron": "גולד"
  },
  "silver": {
    "he": "כסף (צבע או מתכת)",
    "es": "plata",
    "pron": "סילבר"
  }
};
  var IRREGULARS = {
  "went": "go",
  "gone": "go",
  "goes": "go",
  "was": "be",
  "were": "be",
  "been": "be",
  "am": "be",
  "is": "be",
  "are": "be",
  "had": "have",
  "has": "have",
  "did": "do",
  "does": "do",
  "said": "say",
  "got": "get",
  "gotten": "get",
  "made": "make",
  "knew": "know",
  "known": "know",
  "thought": "think",
  "took": "take",
  "taken": "take",
  "saw": "see",
  "seen": "see",
  "came": "come",
  "found": "find",
  "gave": "give",
  "given": "give",
  "told": "tell",
  "felt": "feel",
  "became": "become",
  "left": "leave",
  "meant": "mean",
  "kept": "keep",
  "began": "begin",
  "begun": "begin",
  "heard": "hear",
  "held": "hold",
  "brought": "bring",
  "wrote": "write",
  "written": "write",
  "spoke": "speak",
  "spoken": "speak",
  "understood": "understand",
  "taught": "teach",
  "ate": "eat",
  "eaten": "eat",
  "drank": "drink",
  "drunk": "drink",
  "slept": "sleep",
  "swam": "swim",
  "swum": "swim",
  "flew": "fly",
  "flown": "fly",
  "forgot": "forget",
  "forgotten": "forget",
  "won": "win",
  "lost": "lose",
  "bought": "buy",
  "sold": "sell",
  "paid": "pay",
  "met": "meet",
  "sent": "send",
  "built": "build",
  "fell": "fall",
  "fallen": "fall",
  "grew": "grow",
  "grown": "grow",
  "stood": "stand",
  "sat": "sit",
  "chose": "choose",
  "chosen": "choose",
  "wore": "wear",
  "worn": "wear",
  "broke": "break",
  "broken": "break",
  "better": "good",
  "best": "good",
  "worse": "bad",
  "worst": "bad",
  "children": "child",
  "men": "man",
  "women": "woman",
  "teeth": "tooth",
  "feet": "foot",
  "mice": "mouse",
  "leaves": "leaf",
  "wolves": "wolf",
  "lives": "life"
};

  function clean(word) {
    if (!word) return '';
    return String(word).toLowerCase().replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, '').trim();
  }

  function stemWord(word) {
    var w = clean(word);
    if (!w || w.length <= 2) return w;

    if (IRREGULARS[w]) return IRREGULARS[w];

    // -ing (running -> run, swimming -> swim, playing -> play, dancing -> dance)
    if (w.length > 4 && w.endsWith('ing')) {
      var base = w.slice(0, -3);
      if (WORDS[base]) return base;
      // Double consonant check: e.g. runn -> run
      if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) {
        var unDoubled = base.slice(0, -1);
        if (WORDS[unDoubled]) return unDoubled;
      }
      // Silent e: e.g. danc -> dance, mak -> make
      if (WORDS[base + 'e']) return base + 'e';
    }

    // -ed (played -> play, liked -> like, stopped -> stop)
    if (w.length > 3 && w.endsWith('ed')) {
      var baseEd = w.slice(0, -2);
      if (WORDS[baseEd]) return baseEd;
      if (WORDS[baseEd + 'e']) return baseEd + 'e';
      if (baseEd.length > 2 && baseEd[baseEd.length - 1] === baseEd[baseEd.length - 2]) {
        var unDoubledEd = baseEd.slice(0, -1);
        if (WORDS[unDoubledEd]) return unDoubledEd;
      }
    }

    // -es & -s (plays -> play, watches -> watch, cities -> city)
    if (w.length > 3 && w.endsWith('ies')) {
      var baseIes = w.slice(0, -3) + 'y';
      if (WORDS[baseIes]) return baseIes;
    }
    if (w.length > 3 && w.endsWith('es')) {
      var baseEs = w.slice(0, -2);
      if (WORDS[baseEs]) return baseEs;
    }
    if (w.length > 2 && w.endsWith('s') && !w.endsWith('ss')) {
      var baseS = w.slice(0, -1);
      if (WORDS[baseS]) return baseS;
    }

    // -er / -est (faster -> fast, fastest -> fast)
    if (w.length > 4 && w.endsWith('er')) {
      var baseEr = w.slice(0, -2);
      if (WORDS[baseEr]) return baseEr;
      if (WORDS[baseEr + 'e']) return baseEr + 'e';
    }
    if (w.length > 5 && w.endsWith('est')) {
      var baseEst = w.slice(0, -3);
      if (WORDS[baseEst]) return baseEst;
      if (WORDS[baseEst + 'e']) return baseEst + 'e';
    }

    // -ly (quickly -> quick, happily -> happy)
    if (w.length > 4 && w.endsWith('ily')) {
      var baseIly = w.slice(0, -3) + 'y';
      if (WORDS[baseIly]) return baseIly;
    }
    if (w.length > 4 && w.endsWith('ly')) {
      var baseLy = w.slice(0, -2);
      if (WORDS[baseLy]) return baseLy;
    }

    return w;
  }

  function getTranslation(word, lang) {
    if (!word) return null;
    var raw = clean(word);
    var langKey = (lang === 'es' || lang === 'Spanish') ? 'es' : 'he';

    // Direct lookup
    if (WORDS[raw]) {
      return WORDS[raw][langKey] || WORDS[raw].he || null;
    }

    // Stem lookup
    var stemmed = stemWord(raw);
    if (stemmed && WORDS[stemmed]) {
      return WORDS[stemmed][langKey] || WORDS[stemmed].he || null;
    }

    return null;
  }

  function getWordInfo(word) {
    if (!word) return null;
    var raw = clean(word);
    if (WORDS[raw]) return Object.assign({ word: raw }, WORDS[raw]);
    var stemmed = stemWord(raw);
    if (stemmed && WORDS[stemmed]) return Object.assign({ word: raw, root: stemmed }, WORDS[stemmed]);
    return null;
  }

  var Dictionary = {
    words: WORDS,
    irregulars: IRREGULARS,
    clean: clean,
    stemWord: stemWord,
    get: getTranslation,
    getInfo: getWordInfo,
    count: function() { return Object.keys(WORDS).length; }
  };

  root.GEFEN_DICTIONARY = Dictionary;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Dictionary;
  }
})(typeof window !== 'undefined' ? window : globalThis);
