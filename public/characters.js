// Lamdaa characters — restored 2026-12-27.
// public/app.js expects window.LOMDA_CHARACTERS with:
//   CHARACTERS.foxy (object with .emoji), charName(id, lang), charLine(id, key, lang).
// This file was referenced by index.html but never committed; the joke
// exercise header silently fell back to plain text on every load.
(function () {
  'use strict';
  var CHARACTERS = {
    foxy: {
      emoji: '🦊',
      names: { en: 'Foxy', he: 'פוקסי', fr: 'Foxy', es: 'Foxy', ar: 'فوكسي' },
      lines: {
        jokeIntro: {
          en: 'Foxy loves a good joke — can you guess the funny ending?',
          he: 'פוקסי אוהב בדיחה טובה — תצליחו לנחש את הסוף המצחיק?',
          fr: 'Foxy adore les bonnes blagues — devine la chute drôle !',
          es: 'A Foxy le encantan los chistes — ¿puedes adivinar el final gracioso?',
          ar: 'فوكسي بحب النكتة الحلوة — بتقدر تخمّن النهاية المضحكة؟',
        },
      },
    },
  };
  function charName(id, lang) {
    var c = CHARACTERS[id];
    if (!c) return id;
    return c.names[lang] || c.names.en || id;
  }
  function charLine(id, key, lang) {
    var c = CHARACTERS[id];
    if (!c || !c.lines || !c.lines[key]) return '';
    return c.lines[key][lang] || c.lines[key].en || '';
  }
  window.LOMDA_CHARACTERS = { CHARACTERS: CHARACTERS, charName: charName, charLine: charLine };
})();
