/*
   Lamdaa — Módulo de lectura (alef-bet)
   Ruta aparte (#/alefbet) para aprender a leer hebreo desde cero:
   letras, letras finales, sílabas y primeras palabras, con transliteración
   en español y audio. Pensado para Yuli, que aprende hebreo con interfaz
   en español y todavía no lee letras hebreas.
*/
(function (global) {
  'use strict';

  const LESSONS = [
    {
      id: 'l1',
      icon: '🌱',
      title: 'Las primeras letras',
      subtitle: 'א · ב · ג · ד · ה · ו',
      goal: 'Reconocer las seis primeras letras y su sonido.',
      letters: [
        { ch: 'א', name: 'álef', sound: 'a (o muda)', ex: { he: 'אַבָּא', lat: 'abá', es: 'papá' } },
        { ch: 'ב', name: 'bet', sound: 'b', ex: { he: 'בַּיִת', lat: 'báyit', es: 'casa' } },
        { ch: 'ג', name: 'guímel', sound: 'g (como en «gato»)', ex: { he: 'גָּדוֹל', lat: 'gadól', es: 'grande' } },
        { ch: 'ד', name: 'dálet', sound: 'd', ex: { he: 'דֶּלֶת', lat: 'délet', es: 'puerta' } },
        { ch: 'ה', name: 'he', sound: 'h suave / a al final', ex: { he: 'הַיּוֹם', lat: 'hayom', es: 'hoy' } },
        { ch: 'ו', name: 'vav', sound: 'v · o · u', ex: { he: 'וֶרֶד', lat: 'véred', es: 'rosa (flor)' } }
      ],
      questions: [
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «b»?', options: ['ב', 'א', 'ג', 'ד'], answer: 'ב', why: 'ב (bet) suena como la b de «barca».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ב?', options: ['bet', 'álef', 'guímel', 'dálet'], answer: 'bet', why: 'ב = bet. Se escribe de derecha a izquierda.' },
        { kind: 'mcq', ask: '¿Qué sonido tiene ג?', options: ['g (como en «gato»)', 'j', 'tz', 'sh'], answer: 'g (como en «gato»)', why: 'ג (guímel) suena como la g de «gato».' },
        { kind: 'mcq', ask: '¿Qué letra no tiene sonido propio (es muda)?', options: ['א', 'ב', 'ו', 'ד'], answer: 'א', why: 'א (álef) es muda: solo lleva la vocal que la acompaña.' },
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «d»?', options: ['ד', 'ה', 'ו', 'א'], answer: 'ד', why: 'ד (dálet) suena como la d de «dedo».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ה?', options: ['he', 'vav', 'bet', 'guímel'], answer: 'he', why: 'ה = he. Suena como una h muy suave y al final de palabra suele sonar «a».' }
      ]
    },
    {
      id: 'l2',
      icon: '🔥',
      title: 'Letras con carácter',
      subtitle: 'ז · ח · ט · י · כ · ל',
      goal: 'Sonidos nuevos: la j española, la z y la y.',
      letters: [
        { ch: 'ז', name: 'záyin', sound: 'z', ex: { he: 'זֶה', lat: 'ze', es: 'esto' } },
        { ch: 'ח', name: 'jet', sound: 'j (como la j española)', ex: { he: 'חָבֵר', lat: 'jáver', es: 'amigo' } },
        { ch: 'ט', name: 'tet', sound: 't', ex: { he: 'טוֹב', lat: 'tov', es: 'bueno' } },
        { ch: 'י', name: 'yod', sound: 'y · i', ex: { he: 'יַיִן', lat: 'yáyin', es: 'vino' } },
        { ch: 'כ', name: 'kaf', sound: 'k', ex: { he: 'כֶּלֶב', lat: 'kélev', es: 'perro' } },
        { ch: 'ל', name: 'lámed', sound: 'l', ex: { he: 'לֶחֶם', lat: 'léjem', es: 'pan' } }
      ],
      questions: [
        { kind: 'mcq', ask: '¿Qué letra suena como la «j» española?', options: ['ח', 'ז', 'ט', 'ל'], answer: 'ח', why: 'ח (jet) suena como la j de «jarabe».' },
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «l»?', options: ['ל', 'י', 'כ', 'ח'], answer: 'ל', why: 'ל (lámed) suena como la l de «luna».' },
        { kind: 'mcq', ask: '¿Qué letra suena «z»?', options: ['ז', 'ט', 'ח', 'כ'], answer: 'ז', why: 'ז (záyin) suena como la z de «zapato».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ט?', options: ['tet', 'kaf', 'yod', 'lámed'], answer: 'tet', why: 'ט = tet, suena como una t normal.' },
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «y» o «i»?', options: ['י', 'ז', 'ח', 'ל'], answer: 'י', why: 'י (yod) suena y cuando va al principio e i cuando cierra la sílaba.' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra כ?', options: ['kaf', 'jet', 'tet', 'bet'], answer: 'kaf', why: 'כ = kaf, suena como la k de «kilo».' }
      ]
    },
    {
      id: 'l3',
      icon: '💧',
      title: 'Mem, nun y letras redondas',
      subtitle: 'מ · נ · ס · ע · פ · צ',
      goal: 'Letras de uso diario y el sonido «tz» (como en «pizza»).',
      letters: [
        { ch: 'מ', name: 'mem', sound: 'm', ex: { he: 'מַיִם', lat: 'máyim', es: 'agua' } },
        { ch: 'נ', name: 'nun', sound: 'n', ex: { he: 'נָהָר', lat: 'nahár', es: 'río' } },
        { ch: 'ס', name: 'sámej', sound: 's', ex: { he: 'סֵפֶר', lat: 'séfer', es: 'libro' } },
        { ch: 'ע', name: 'áyin', sound: 'muda (garganta)', ex: { he: 'עִיר', lat: 'ir', es: 'ciudad' } },
        { ch: 'פ', name: 'pe', sound: 'p', ex: { he: 'פֶּה', lat: 'pe', es: 'boca' } },
        { ch: 'צ', name: 'tzadi', sound: 'tz (como en «pizza»)', ex: { he: 'צָהֹב', lat: 'tsahóv', es: 'amarillo' } }
      ],
      questions: [
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «m»?', options: ['מ', 'נ', 'ס', 'פ'], answer: 'מ', why: 'מ (mem) suena como la m de «mesa».' },
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «n»?', options: ['נ', 'מ', 'ס', 'צ'], answer: 'נ', why: 'נ (nun) suena como la n de «nube».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ס?', options: ['sámej', 'mem', 'áyin', 'pe'], answer: 'sámej', why: 'ס = sámej, suena como la s de «sol».' },
        { kind: 'mcq', ask: '¿Qué letra suena «tz» (como en «pizza»)?', options: ['צ', 'ס', 'ע', 'פ'], answer: 'צ', why: 'צ (tzadi) es el sonido tz de «pizza».' },
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «p»?', options: ['פ', 'צ', 'מ', 'נ'], answer: 'פ', why: 'פ (pe) suena como la p de «pan».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ע?', options: ['áyin', 'sámej', 'tzadi', 'mem'], answer: 'áyin', why: 'ע = áyin. Es muda en hebreo moderno: se pronuncia solo la vocal.' }
      ]
    },
    {
      id: 'l4',
      icon: '🏁',
      title: 'El final del alfabeto',
      subtitle: 'ק · ר · ש · ת + letras finales',
      goal: 'Cerrar el alfabeto y reconocer las cinco letras finales.',
      letters: [
        { ch: 'ק', name: 'kof', sound: 'k', ex: { he: 'קָפֶה', lat: 'kafé', es: 'café' } },
        { ch: 'ר', name: 'resh', sound: 'r', ex: { he: 'רֶגֶל', lat: 'régel', es: 'pierna' } },
        { ch: 'ש', name: 'shin', sound: 'sh · s', ex: { he: 'שָׁלוֹם', lat: 'shalom', es: 'hola' } },
        { ch: 'ת', name: 'tav', sound: 't', ex: { he: 'תּוֹדָה', lat: 'todá', es: 'gracias' } },
        { ch: 'ך', name: 'kaf sofít', sound: 'k (al final)', ex: { he: 'דֶּרֶךְ', lat: 'dérej', es: 'camino' } },
        { ch: 'ם', name: 'mem sofít', sound: 'm (al final)', ex: { he: 'שָׁלוֹם', lat: 'shalom', es: 'paz' } },
        { ch: 'ן', name: 'nun sofít', sound: 'n (al final)', ex: { he: 'יַיִן', lat: 'yáyin', es: 'vino' } },
        { ch: 'ף', name: 'pe sofít', sound: 'f (al final)', ex: { he: 'סֵפֶר', lat: 'séfer', es: 'libro' } },
        { ch: 'ץ', name: 'tzadi sofít', sound: 'tz (al final)', ex: { he: 'עֵץ', lat: 'etz', es: 'árbol' } }
      ],
      questions: [
        { kind: 'mcq', ask: '¿Qué letra hace el sonido «r»?', options: ['ר', 'ק', 'ת', 'ש'], answer: 'ר', why: 'ר (resh) suena como una r suave.' },
        { kind: 'mcq', ask: '¿Qué letra suena «sh»?', options: ['ש', 'ס', 'צ', 'ת'], answer: 'ש', why: 'ש (shin) suena sh, como en «shalom».' },
        { kind: 'mcq', ask: '¿Cómo se llama la letra ת?', options: ['tav', 'kof', 'resh', 'shin'], answer: 'tav', why: 'ת = tav, suena como la t de «taza».' },
        { kind: 'mcq', ask: '¿Cuál es la forma final de מ?', options: ['ם', 'ן', 'ף', 'ץ'], answer: 'ם', why: 'Cuando מ aparece al final de la palabra se escribe ם (mem sofít).' },
        { kind: 'mcq', ask: '¿Cuál es la forma final de פ?', options: ['ף', 'ך', 'ץ', 'ן'], answer: 'ף', why: 'Al final de palabra, פ se escribe ף y suena «f».' },
        { kind: 'mcq', ask: '¿Qué letra suena «k» y se usa al final de palabra?', options: ['ך', 'ק', 'כ', 'ח'], answer: 'ך', why: 'ך (kaf sofít) es la k final: כ se escribe ך al cerrar la palabra.' }
      ]
    },
    {
      id: 'l5',
      icon: '🔤',
      title: 'Sílabas y primeras palabras',
      subtitle: 'בָּ · שָׁ · תָּ + palabras reales',
      goal: 'Unir letra + vocal y leer tus primeras palabras completas.',
      letters: [],
      syllables: [
        { he: 'בָּ', lat: 'ba' },
        { he: 'בֶּ', lat: 'be' },
        { he: 'בִּ', lat: 'bi' },
        { he: 'בֹּ', lat: 'bo' },
        { he: 'בּוּ', lat: 'bu' },
        { he: 'שָׁ', lat: 'sha' },
        { he: 'מָ', lat: 'ma' },
        { he: 'תָּ', lat: 'ta' }
      ],
      words: [
        { he: 'שָׁלוֹם', lat: 'shalom', es: 'hola / paz' },
        { he: 'תּוֹדָה', lat: 'todá', es: 'gracias' },
        { he: 'אַבָּא', lat: 'abá', es: 'papá' },
        { he: 'אִמָּא', lat: 'imá', es: 'mamá' },
        { he: 'מַיִם', lat: 'máyim', es: 'agua' },
        { he: 'לֶחֶם', lat: 'léjem', es: 'pan' },
        { he: 'קָפֶה', lat: 'kafé', es: 'café' },
        { he: 'סַבָּא', lat: 'sabá', es: 'abuelo' }
      ],
      questions: [
        { kind: 'mcq', ask: '¿Cómo se lee esta sílaba?', prompt: 'בָּ', options: ['ba', 'be', 'bi', 'bo'], answer: 'ba', why: 'ב + la vocal «a» (pataj) = ba.' },
        { kind: 'mcq', ask: '¿Cómo se lee esta sílaba?', prompt: 'שָׁ', options: ['sha', 'sa', 'ta', 'ma'], answer: 'sha', why: 'ש suena sh + «a» = sha.' },
        { kind: 'mcq', ask: '¿Cómo se lee esta sílaba?', prompt: 'מָ', options: ['ma', 'mi', 'me', 'mo'], answer: 'ma', why: 'מ + «a» = ma.' },
        { kind: 'mcq', ask: '¿Qué palabra es?', prompt: 'שָׁלוֹם', options: ['shalom (hola / paz)', 'todá (gracias)', 'léjem (pan)', 'kafé (café)'], answer: 'shalom (hola / paz)', why: 'שָׁלוֹם = shalom, el saludo más conocido en hebreo.' },
        { kind: 'mcq', ask: '¿Qué palabra es?', prompt: 'תּוֹדָה', options: ['todá (gracias)', 'abá (papá)', 'máyim (agua)', 'sabá (abuelo)'], answer: 'todá (gracias)', why: 'תּוֹדָה = todá, «gracias».' },
        { kind: 'mcq', ask: '¿Qué palabra es?', prompt: 'אַבָּא', options: ['abá (papá)', 'imá (mamá)', 'kafé (café)', 'shalom (hola)'], answer: 'abá (papá)', why: 'אַבָּא = abá, «papá».' },
        { kind: 'type', ask: 'Escribe la palabra en letras latinas', prompt: 'מַיִם', answer: ['mayim', 'máyim'], why: 'מַיִם se lee «máyim» y significa agua.' }
      ]
    }
  ];

  const AB = { lessonId: '', idx: 0, chosen: null, correct: 0, finished: false, typed: '' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function state() {
    const S = global.getLearnerState && global.getLearnerState();
    if (!S) return { lessons: {} };
    if (!S.alefbet || typeof S.alefbet !== 'object') S.alefbet = { lessons: {} };
    if (!S.alefbet.lessons) S.alefbet.lessons = {};
    return S.alefbet;
  }
  function lessonRecord(id) {
    return state().lessons[id] || { best: 0, correct: 0, total: 0, done: false };
  }
  function completedLessons() {
    return LESSONS.filter((lesson) => lessonRecord(lesson.id).done).length;
  }
  function saveProgress() {
    if (typeof global.save === 'function') global.save();
  }
  function totalQuestions() {
    return LESSONS.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  }
  function lessonById(id) {
    return LESSONS.find((lesson) => lesson.id === id) || null;
  }
  function nextLessonId(id) {
    const index = LESSONS.findIndex((lesson) => lesson.id === id);
    return index >= 0 && index + 1 < LESSONS.length ? LESSONS[index + 1].id : '';
  }

  /* ---------------- hub ---------------- */
  function hubHTML() {
    const done = completedLessons();
    const pct = Math.round((done / LESSONS.length) * 100);
    return `<div class="page ab-page" lang="es" dir="ltr">
      <div class="page-head">
        <div>
          <div class="unit-kicker">Lectura · hebreo desde cero</div>
          <h1 class="page-title">🔤 Aprende a leer en hebreo</h1>
          <p class="page-sub">Cinco pasos cortos: letras, letras finales, sílabas y tus primeras palabras. Cada letra viene con su sonido en español y una palabra de ejemplo con audio.</p>
        </div>
        <span class="tag lime" style="margin-inline-start:auto">${done}/${LESSONS.length} pasos</span>
      </div>

      <div class="card flat" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;align-items:center">
          <b class="small">Tu progreso en lectura: ${pct}%</b>
          <span class="tiny muted">${totalQuestions()} preguntas en total</span>
        </div>
        <div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div>
        <p class="tiny muted" style="margin-top:10px">Mientras tanto, el curso de hebreo te muestra cada palabra en hebreo con su transliteración en español (por ejemplo <b>שלום</b> · shalom), así puedes seguir aprendiendo aunque todavía no leas las letras.</p>
      </div>

      <div class="ab-lessons">
        ${LESSONS.map((lesson, index) => {
          const record = lessonRecord(lesson.id);
          const preview = lesson.letters.length
            ? lesson.letters.slice(0, 6).map((letter) => `<span class="ab-mini">${esc(letter.ch)}</span>`).join('')
            : lesson.words.slice(0, 4).map((word) => `<span class="ab-mini">${esc(word.he)}</span>`).join('');
          return `<article class="ab-card ${record.done ? 'done' : ''}">
            <div class="row" style="justify-content:space-between">
              <span class="tag ${record.done ? 'lime' : ''}">${lesson.icon} Paso ${index + 1}</span>
              <span class="tiny muted">${record.done ? '✓ completado' : record.total ? `${record.correct}/${record.total}` : 'sin empezar'}</span>
            </div>
            <div>
              <div class="ab-card-title">${esc(lesson.title)}</div>
              <div class="ab-card-sub" dir="rtl">${lesson.subtitle}</div>
            </div>
            <p class="small muted" style="margin:0">${esc(lesson.goal)}</p>
            <div class="ab-mini-row" dir="rtl">${preview}</div>
            <button class="btn ${record.done ? 'ghost' : 'primary'} sm" data-go="#/alefbet/${lesson.id}">
              ${record.done ? 'Repasar' : 'Empezar'} →
            </button>
          </article>`;
        }).join('')}
      </div>
    </div>`;
  }

  /* ---------------- lesson ---------------- */
  function lettersHTML(lesson) {
    if (lesson.letters.length) {
      return `<div class="ab-letters" dir="rtl">
        ${lesson.letters.map((letter) => `<div class="ab-letter" dir="rtl">
          <div class="ab-char">${esc(letter.ch)}</div>
          <div class="ab-name" dir="ltr">${esc(letter.name)}</div>
          <div class="ab-sound" dir="ltr">${esc(letter.sound)}</div>
          <div class="ab-ex" dir="ltr">
            <button type="button" class="ab-say" data-say="${esc(letter.ex.he)}" aria-label="Escuchar ${esc(letter.ex.lat)}">🔊</button>
            <span class="ab-ex-he" dir="rtl">${esc(letter.ex.he)}</span>
            <span class="ab-ex-lat">${esc(letter.ex.lat)}</span>
            <span class="ab-ex-es">${esc(letter.ex.es)}</span>
          </div>
        </div>`).join('')}
      </div>`;
    }
    return `<div class="card flat">
      <div class="section-head"><h2>🫧 Sílabas: letra + vocal</h2></div>
      <div class="ab-syllables" dir="rtl">
        ${lesson.syllables.map((syl) => `<button type="button" class="ab-syllable" data-say="${esc(syl.he)}">
          <span class="ab-syl-he">${esc(syl.he)}</span><span class="ab-syl-lat" dir="ltr">${esc(syl.lat)}</span>
        </button>`).join('')}
      </div>
      <div class="section-head" style="margin-top:16px"><h2>📚 Primeras palabras</h2></div>
      <div class="ab-words" dir="ltr">
        ${lesson.words.map((word) => `<button type="button" class="ab-word" data-say="${esc(word.he)}">
          <span class="ab-word-he" dir="rtl">${esc(word.he)}</span>
          <span class="ab-word-lat">${esc(word.lat)}</span>
          <span class="ab-word-es">${esc(word.es)}</span>
        </button>`).join('')}
      </div>
      <p class="tiny muted" style="margin-top:8px">Toca una sílaba o una palabra para escucharla.</p>
    </div>`;
  }

  function questionBody(question) {
    const prompt = question.prompt
      ? `<div class="ab-q-prompt" dir="rtl">${esc(question.prompt)}</div>`
      : '';
    if (question.kind === 'type') {
      const answered = AB.chosen !== null;
      return `${prompt}
        <input class="txt ab-input" id="ab-input" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false"
          placeholder="Escribe aquí…" value="${esc(AB.typed || '')}" ${answered ? 'disabled' : ''}>
        ${answered ? '' : '<button type="button" class="btn primary" data-ab-check>✔ Comprobar</button>'}`;
    }
    return `${prompt}
      <div class="ab-options">
        ${question.options.map((option) => {
          let cls = '';
          if (AB.chosen !== null) {
            if (option === question.answer) cls = 'correct';
            else if (option === AB.chosen) cls = 'wrong';
          }
          return `<button type="button" class="ab-opt ${cls}" data-ab-opt="${esc(option)}" ${AB.chosen !== null ? 'disabled' : ''} ${/[א-ת]/.test(option) ? 'dir="rtl"' : ''}>${esc(option)}</button>`;
        }).join('')}
      </div>`;
  }

  function quizHTML(lesson) {
    const total = lesson.questions.length;
    const finished = AB.finished;
    if (finished) {
      const pct = Math.round((AB.correct / total) * 100);
      const nextId = nextLessonId(lesson.id);
      return `<div class="card ab-quiz">
        <div class="ab-finish">
          <div class="ab-finish-emoji">${pct >= 80 ? '🎉' : '💪'}</div>
          <h2 style="margin:4px 0">${AB.correct} de ${total} correctas (${pct}%)</h2>
          <p class="small muted">${pct >= 80 ? '¡Excelente! Ya reconoces estas letras.' : 'Buen intento. Repite el paso y verás cómo se queda.'}</p>
          <div class="row" style="justify-content:center;margin-top:12px;gap:8px">
            <button class="btn ghost" data-ab-restart>↻ Repetir</button>
            ${nextId ? `<button class="btn primary" data-go="#/alefbet/${nextId}">Siguiente paso →</button>` : `<button class="btn primary" data-go="#/alefbet">Volver al módulo</button>`}
          </div>
        </div>
      </div>`;
    }
    const question = lesson.questions[AB.idx];
    if (!question) return '';
    const answered = AB.chosen !== null;
    const isRight = answered && (Array.isArray(question.answer)
      ? question.answer.map(normalize).includes(normalize(AB.chosen))
      : String(AB.chosen).toLowerCase() === String(question.answer).toLowerCase());
    return `<div class="card ab-quiz">
      <div class="row" style="justify-content:space-between;align-items:center">
        <b class="small">Practica: pregunta ${AB.idx + 1} de ${total}</b>
        <span class="tag lime">${AB.correct} correctas</span>
      </div>
      <div class="bar" style="margin:8px 0 14px"><i style="width:${Math.round((AB.idx / total) * 100)}%"></i></div>
      <div class="ab-question" dir="ltr">${esc(question.ask)}</div>
      ${questionBody(question)}
      ${answered ? `<div class="ab-feedback ${isRight ? 'ok' : 'no'}" role="status">
        <b>${isRight ? '✓ ¡Correcto!' : '✗ Casi…'}</b> ${esc(question.why)}
      </div>
      <button class="btn primary" data-ab-next>${AB.idx + 1 < total ? 'Siguiente →' : 'Ver resultado →'}</button>` : ''}
    </div>`;
  }

  function lessonHTML(lesson) {
    const record = lessonRecord(lesson.id);
    return `<div class="page ab-page" lang="es" dir="ltr">
      <div class="page-head">
        <button class="back" data-go="#/alefbet" aria-label="Volver al módulo de lectura">→</button>
        <div>
          <div class="unit-kicker">Lectura · paso ${LESSONS.indexOf(lesson) + 1}</div>
          <h1 class="page-title">${lesson.icon} ${esc(lesson.title)}</h1>
          <div class="page-sub" style="margin:0">${esc(lesson.goal)}</div>
        </div>
        <span class="tag lime" style="margin-inline-start:auto">${record.done ? '✓ ' + record.best + '%' : 'nuevo'}</span>
      </div>
      ${lettersHTML(lesson)}
      <div id="ab-quiz">${quizHTML(lesson)}</div>
    </div>`;
  }

  function renderAlefBetPage(sub) {
    const lesson = sub ? lessonById(sub) : null;
    if (sub && !lesson) return hubHTML();
    if (!lesson) return hubHTML();
    if (AB.lessonId !== lesson.id) {
      AB.lessonId = lesson.id;
      AB.idx = 0;
      AB.chosen = null;
      AB.correct = 0;
      AB.finished = false;
      AB.typed = '';
    }
    return lessonHTML(lesson);
  }

  function refreshQuiz() {
    const host = document.getElementById('ab-quiz');
    const lesson = lessonById(AB.lessonId);
    if (!host || !lesson) return;
    host.innerHTML = quizHTML(lesson);
    if (AB.chosen === null && !AB.finished) {
      const input = document.getElementById('ab-input');
      if (input) {
        input.addEventListener('input', (event) => { AB.typed = event.target.value; });
        input.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') { event.preventDefault(); checkTypedAnswer(); }
        });
        if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
          setTimeout(() => { if (document.activeElement !== input) input.focus(); }, 40);
        }
      }
    }
  }

  function normalize(value) {
    return String(value || '').trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[.,!?;:'"()\-–—]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function answerQuestion(value, correct) {
    if (AB.chosen !== null) return;
    AB.chosen = value;
    if (correct) {
      AB.correct += 1;
      if (typeof global.addXP === 'function') {
        try { global.addXP(2); } catch (error) { /* la XP es opcional */ }
      }
      if (typeof global.markActive === 'function') {
        try { global.markActive(); } catch (error) { /* opcional */ }
      }
    }
    refreshQuiz();
  }

  function checkTypedAnswer() {
    const lesson = lessonById(AB.lessonId);
    const question = lesson && lesson.questions[AB.idx];
    if (!question || question.kind !== 'type' || AB.chosen !== null) return;
    const input = document.getElementById('ab-input');
    const value = input ? input.value : AB.typed;
    AB.typed = value || '';
    const accepted = (question.answer || []).map(normalize);
    answerQuestion(value || '—', accepted.includes(normalize(value)));
  }

  function nextQuestion() {
    const lesson = lessonById(AB.lessonId);
    if (!lesson) return;
    if (AB.idx + 1 < lesson.questions.length) {
      AB.idx += 1;
      AB.chosen = null;
      AB.typed = '';
      refreshQuiz();
      return;
    }
    AB.finished = true;
    const record = lessonRecord(lesson.id);
    const total = lesson.questions.length;
    const best = Math.max(record.best || 0, Math.round((AB.correct / total) * 100));
    state().lessons[lesson.id] = {
      best,
      correct: AB.correct,
      total,
      done: true,
      updatedAt: new Date().toISOString()
    };
    saveProgress();
    refreshQuiz();
    if (typeof global.toast === 'function') global.toast('🎉 Paso completado — ' + AB.correct + '/' + total);
  }

  function restartLesson() {
    AB.idx = 0;
    AB.chosen = null;
    AB.correct = 0;
    AB.finished = false;
    AB.typed = '';
    refreshQuiz();
  }

  function mountAlefBet() {
    if (mountAlefBet.installed) return;
    mountAlefBet.installed = true;
    document.addEventListener('click', (event) => {
      const option = event.target.closest('[data-ab-opt]');
      if (option) {
        const lesson = lessonById(AB.lessonId);
        const question = lesson && lesson.questions[AB.idx];
        if (!question) return;
        const value = option.getAttribute('data-ab-opt');
        answerQuestion(value, value === question.answer);
        return;
      }
      const check = event.target.closest('[data-ab-check]');
      if (check) { checkTypedAnswer(); return; }
      const next = event.target.closest('[data-ab-next]');
      if (next) { nextQuestion(); return; }
      const restart = event.target.closest('[data-ab-restart]');
      if (restart) { restartLesson(); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      if (!location.hash.startsWith('#/alefbet/')) return;
      const input = document.getElementById('ab-input');
      if (input && document.activeElement === input) return; // lo maneja el propio input
      const next = document.querySelector('[data-ab-next]');
      if (next) { event.preventDefault(); nextQuestion(); }
    });
  }

  global.renderAlefBetPage = renderAlefBetPage;
  global.mountAlefBet = mountAlefBet;
  global.LAMDA_ALEFBET = { lessons: LESSONS };
})(typeof window !== 'undefined' ? window : globalThis);
