// Lamdaa jokes bank — restored 2026-12-27.
// public/app.js expects window.LOMDA_JOKES.pickJoke(lang) -> {setup, punch, lang}.
// This file was referenced by index.html but never committed; every page load
// produced a strict-MIME console error and the joke cards/exercises silently
// rendered nothing. Kid-safe jokes in the five languages jokeLang() can return.
(function () {
  'use strict';
  var JOKES = {
    en: [
      { setup: 'Why did the student eat his homework?', punch: 'Because the teacher said it was a piece of cake!' },
      { setup: 'What do you call a bear with no teeth?', punch: 'A gummy bear!' },
      { setup: 'Why did the bicycle fall over?', punch: 'Because it was two-tired!' },
      { setup: 'What do you call cheese that is not yours?', punch: 'Nacho cheese!' },
      { setup: 'Why did the math book look so sad?', punch: 'Because it had too many problems.' },
      { setup: 'What room has no doors?', punch: 'A mushroom!' },
      { setup: 'Why did the scarecrow win an award?', punch: 'Because he was outstanding in his field!' },
      { setup: 'What do you call a sleeping bull?', punch: 'A bulldozer!' },
      { setup: 'Why do cows have bells?', punch: 'Because their horns do not work!' },
      { setup: 'What did the ocean say to the beach?', punch: 'Nothing — it just waved!' },
      { setup: 'Why did the cookie go to the doctor?', punch: 'Because it was feeling crumby!' },
      { setup: 'What do you call a fish without eyes?', punch: 'A fsh!' },
    ],
    he: [
      { setup: 'למה הספר במתמטיקה היה עצוב?', punch: 'כי היו לו יותר מדי בעיות!' },
      { setup: 'מה אמר האוקיינוס לחוף?', punch: 'כלום — הוא רק נופף!' },
      { setup: 'למה האופניים נפלו?', punch: 'כי הם היו עם שני גלגלים עייפים!' },
      { setup: 'איזה חדר אין לו דלתות?', punch: 'חדר פטריות — פטרייה!' },
      { setup: 'למה העוגייה הלכה לרופא?', punch: 'כי היא הרגישה פירורית!' },
      { setup: 'מה קוראים לדוב בלי שיניים?', punch: 'דוב גומי!' },
      { setup: 'למה לפרות יש פעמונים?', punch: 'כי הקרניים שלהן לא עובדות!' },
      { setup: 'מה אמרה העגבנייה למלפפון?', punch: 'אתה חמוץ מדי היום!' },
      { setup: 'למה התלמיד אכל את שיעורי הבית?', punch: 'כי המורה אמרה שזה קלי קלות — כמו עוגה!' },
      { setup: 'איזו חיה הכי טובה במחבואים?', punch: 'הזיקית — היא תמיד נעלמת!' },
    ],
    fr: [
      { setup: 'Pourquoi les plongeurs plongent-ils toujours en arrière ?', punch: 'Parce que sinon, ils tombent dans le bateau !' },
      { setup: 'Que dit un escargot quand il monte sur une tortue ?', punch: 'Youhou, ça va vite !' },
      { setup: 'Pourquoi le livre de maths est-il triste ?', punch: 'Parce qu\u2019il a trop de problèmes !' },
      { setup: 'Qu\u2019est-ce qui court mais ne marche jamais ?', punch: 'L\u2019eau de la rivière !' },
    ],
    es: [
      { setup: '¿Por qué el libro de matemáticas estaba triste?', punch: '¡Porque tenía demasiados problemas!' },
      { setup: '¿Qué le dijo el océano a la playa?', punch: '¡Nada, solo saludó con la mano!' },
      { setup: '¿Por qué la bicicleta se cayó?', punch: '¡Porque estaba muy cansada, con dos ruedas!' },
      { setup: '¿Qué hace una abeja en el gimnasio?', punch: '¡Zum-ba!' },
    ],
    ar: [
      { setup: 'ليش كتاب الرياضيات كان زعلان؟', punch: 'لأنه عنده مشاكل كتير!' },
      { setup: 'شو قال البحر للشط؟', punch: 'ولا إشي — بس لوّح بإيده!' },
      { setup: 'ليش البسكوتة راحت عند الدكتور؟', punch: 'لأنها كانت حاسة حالها مفتفتة!' },
      { setup: 'شو اسم سمكة بلا عيون؟', punch: 'سمكة نايمة!' },
    ],
  };
  var lastPunch = '';
  function pickJoke(lang) {
    var pool = JOKES[lang] && JOKES[lang].length ? JOKES[lang] : JOKES.en;
    var joke = pool[Math.floor(Math.random() * pool.length)];
    // Avoid serving the same punchline twice in a row (the exercise builder
    // calls pickJoke several times to gather distractors).
    for (var i = 0; i < 4 && pool.length > 1 && joke.punch === lastPunch; i++) {
      joke = pool[Math.floor(Math.random() * pool.length)];
    }
    lastPunch = joke.punch;
    return { setup: joke.setup, punch: joke.punch, lang: JOKES[lang] && JOKES[lang].length ? lang : 'en' };
  }
  window.LOMDA_JOKES = { JOKES: JOKES, pickJoke: pickJoke };
})();
