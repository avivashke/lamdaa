/* ============================================================
   Lamda — Chat avatars
   - A cute SVG teacher avatar that talks (mouth + sound waves animate)
     while the teacher's voice is playing in the chat.
   - A cute learner avatar that the student can design: skin, hair,
     eyes, shirt, accessory and background. Saved in S.avatar.
   ============================================================ */
(function (global) {
  'use strict';

  const SKINS = {
    porcelain: { base: '#ffe4d3', shade: '#f2c8b1' },
    light:     { base: '#f9d3b4', shade: '#e8b591' },
    tan:       { base: '#e6ae80', shade: '#cf9263' },
    brown:     { base: '#b97f57', shade: '#9f6843' },
    deep:      { base: '#8a573a', shade: '#70442c' },
  };
  const HAIR = {
    black:  { base: '#2b2838', shade: '#1d1b28' },
    brown:  { base: '#6b4226', shade: '#54321c' },
    blonde: { base: '#e6b75c', shade: '#c99a41' },
    ginger: { base: '#c9562f', shade: '#a8421f' },
    pink:   { base: '#e37fb4', shade: '#c46197' },
    blue:   { base: '#5570d6', shade: '#4159b8' },
  };
  const EYES = {
    brown:  { c: '#5a3a24' },
    blue:   { c: '#3d7fc4' },
    green:  { c: '#3f9460' },
    purple: { c: '#8055b5' },
  };
  const SHIRTS = {
    teal:   { base: '#2fa4a0', dark: '#1f7d7a' },
    violet: { base: '#8a6be0', dark: '#6b4fc2' },
    coral:  { base: '#ef7d73', dark: '#cc5f56' },
    sunny:  { base: '#f2b84b', dark: '#cf982f' },
    mint:   { base: '#5cc79a', dark: '#3fa57b' },
    rose:   { base: '#e77fa6', dark: '#c76185' },
  };
  const BGS = {
    mint:     { a: '#e4fbf1', b: '#b9eedb', ring: '#38b48a' },
    sunset:   { a: '#ffe9dd', b: '#ffc7b3', ring: '#f08a5d' },
    lavender: { a: '#efe8ff', b: '#d6c9ff', ring: '#8a6be0' },
    ocean:    { a: '#e2f3ff', b: '#b9defa', ring: '#3d8fd1' },
    peach:    { a: '#fff0e2', b: '#ffd3b0', ring: '#e79a4f' },
    night:    { a: '#243449', b: '#33496a', ring: '#7c9cff' },
  };

  const DEFAULT_AVATAR = {
    skin: 'light', hair: 'long', hairColor: 'brown', eyes: 'brown',
    shirt: 'teal', accessory: 'none', bg: 'mint',
  };

  const TEACHER_VARIANTS = [
    { skin: 'light', hair: 'bun', hairColor: 'brown', eyes: 'brown', shirt: 'teal', accessory: 'flower', bg: 'mint' },
    { skin: 'tan', hair: 'long', hairColor: 'black', eyes: 'brown', shirt: 'violet', accessory: 'star', bg: 'lavender' },
    { skin: 'porcelain', hair: 'bob', hairColor: 'blonde', eyes: 'blue', shirt: 'coral', accessory: 'glasses', bg: 'sunset' },
    { skin: 'brown', hair: 'ponytail', hairColor: 'black', eyes: 'brown', shirt: 'mint', accessory: 'headphones', bg: 'ocean' },
  ];

  const DESIGN_GROUPS = [
    { key: 'skin', label: 'גוון עור', options: [['porcelain', 'בהיר'], ['light', 'חמים'], ['tan', 'שזוף'], ['brown', 'חום'], ['deep', 'כהה']], swatch: (v) => SKINS[v].base },
    { key: 'hair', label: 'תסרוקת', options: [['long', 'ארוך'], ['bob', 'קארה'], ['ponytail', 'קוקו'], ['bun', 'לאסוף'], ['short', 'קצר'], ['curly', 'מתולתל']] },
    { key: 'hairColor', label: 'צבע שיער', options: [['black', 'שחור'], ['brown', 'חום'], ['blonde', 'בלונד'], ['ginger', 'ג׳ינג׳י'], ['pink', 'ורוד'], ['blue', 'כחול']], swatch: (v) => HAIR[v].base },
    { key: 'eyes', label: 'צבע עיניים', options: [['brown', 'חום'], ['blue', 'כחול'], ['green', 'ירוק'], ['purple', 'סגול']], swatch: (v) => EYES[v].c },
    { key: 'shirt', label: 'צבע חולצה', options: [['teal', 'טורקיז'], ['violet', 'סגול'], ['coral', 'אדמדם'], ['sunny', 'צהוב'], ['mint', 'מנטה'], ['rose', 'ורוד']], swatch: (v) => SHIRTS[v].base },
    { key: 'accessory', label: 'אביזר', options: [['none', 'בלי'], ['glasses', 'משקפיים'], ['headphones', 'אוזניות'], ['flower', 'פרח'], ['crown', 'כתר'], ['cat', 'אוזני חתול'], ['star', 'ניצוץ']] },
    { key: 'bg', label: 'רקע', options: [['mint', 'מנטה'], ['sunset', 'שקיעה'], ['lavender', 'לבנדר'], ['ocean', 'ים'], ['peach', 'אפרסק'], ['night', 'לילה']], swatch: (v) => `linear-gradient(135deg,${BGS[v].a},${BGS[v].b})` },
  ];

  let ID = 0;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalize(cfg) {
    const out = Object.assign({}, DEFAULT_AVATAR, cfg && typeof cfg === 'object' ? cfg : {});
    if (!SKINS[out.skin]) out.skin = DEFAULT_AVATAR.skin;
    if (!['long', 'bob', 'ponytail', 'bun', 'short', 'curly'].includes(out.hair)) out.hair = DEFAULT_AVATAR.hair;
    if (!HAIR[out.hairColor]) out.hairColor = DEFAULT_AVATAR.hairColor;
    if (!EYES[out.eyes]) out.eyes = DEFAULT_AVATAR.eyes;
    if (!SHIRTS[out.shirt]) out.shirt = DEFAULT_AVATAR.shirt;
    if (!['none', 'glasses', 'headphones', 'flower', 'crown', 'cat', 'star'].includes(out.accessory)) out.accessory = DEFAULT_AVATAR.accessory;
    if (!BGS[out.bg]) out.bg = DEFAULT_AVATAR.bg;
    return out;
  }

  function hairBack(style, hair) {
    const c = hair.base;
    switch (style) {
      case 'bob':
        return `<path d="M24 64C20 34 34 16 60 16C86 16 100 34 96 64L94 82C92 88 86 88 84 82L84 62L36 62L36 82C34 88 28 88 26 82Z" fill="${c}"/>`;
      case 'ponytail':
        return `<path d="M24 60C22 32 36 16 60 16C84 16 98 32 96 60L94 76L26 76Z" fill="${c}"/><ellipse cx="97" cy="64" rx="12" ry="16" fill="${c}"/><path d="M97 74C112 84 108 100 100 106C100 94 94 86 89 82Z" fill="${c}"/>`;
      case 'bun':
        return `<path d="M26 62C24 32 36 16 60 16C84 16 96 32 94 62L92 78L28 78Z" fill="${c}"/><circle cx="60" cy="15" r="13" fill="${c}"/>`;
      case 'short':
        return `<path d="M26 62C24 32 36 16 60 16C84 16 96 32 94 62L92 74L28 74Z" fill="${c}"/>`;
      case 'curly':
        return `<circle cx="34" cy="34" r="15" fill="${c}"/><circle cx="54" cy="22" r="17" fill="${c}"/><circle cx="76" cy="26" r="16" fill="${c}"/><circle cx="92" cy="46" r="13" fill="${c}"/><circle cx="26" cy="52" r="12" fill="${c}"/><circle cx="94" cy="68" r="11" fill="${c}"/><circle cx="26" cy="70" r="10" fill="${c}"/>`;
      case 'long':
      default:
        return `<path d="M22 64C18 32 34 16 60 16C86 16 102 32 98 64L100 100C98 108 90 108 86 100L82 76L38 76L34 100C30 108 22 108 20 100Z" fill="${c}"/>`;
    }
  }

  function hairFront(style, hair) {
    const c = hair.base;
    switch (style) {
      case 'bob':
        return `<path d="M31 54C31 28 42 21 60 21C78 21 89 28 89 54L82 54C82 42 74 41 60 41C46 41 38 42 38 54Z" fill="${c}"/><rect x="27" y="42" width="10" height="36" rx="5" fill="${c}"/><rect x="83" y="42" width="10" height="36" rx="5" fill="${c}"/>`;
      case 'curly':
        return `<circle cx="40" cy="40" r="11" fill="${c}"/><circle cx="52" cy="31" r="12" fill="${c}"/><circle cx="66" cy="31" r="12" fill="${c}"/><circle cx="78" cy="40" r="11" fill="${c}"/><circle cx="31" cy="52" r="8" fill="${c}"/><circle cx="89" cy="52" r="8" fill="${c}"/>`;
      case 'short':
        return `<path d="M32 54C30 28 42 21 60 21C78 21 90 28 88 54C84 38 74 35 62 36C50 35 38 38 32 54Z" fill="${c}"/><path d="M32 50C30 58 31 64 34 68C34 60 35 55 37 51Z" fill="${c}"/><path d="M88 50C90 58 89 64 86 68C86 60 85 55 83 51Z" fill="${c}"/>`;
      case 'long':
        return `<path d="M32 56C30 26 42 21 60 21C78 21 90 26 88 56C84 40 74 35 62 37C54 46 46 44 42 37C37 40 34 47 32 56Z" fill="${c}"/><path d="M31 50C27 70 29 88 34 100C35 82 36 64 37 52Z" fill="${c}"/><path d="M89 50C93 70 91 88 86 100C85 82 84 64 83 52Z" fill="${c}"/>`;
      case 'ponytail':
      case 'bun':
      default:
        return `<path d="M32 54C30 28 42 21 60 21C78 21 90 28 88 54C84 38 72 34 60 37C48 38 38 40 32 54Z" fill="${c}"/>`;
    }
  }

  function accessory(style, hair) {
    switch (style) {
      case 'glasses':
        return `<g fill="rgba(255,255,255,.14)" stroke="#26324a" stroke-width="2.4"><circle cx="49" cy="60" r="8.6"/><circle cx="71" cy="60" r="8.6"/><path d="M57.6 60H62.4" fill="none"/></g>`;
      case 'headphones':
        return `<path d="M27 58C27 24 44 18 60 18C76 18 93 24 93 58" fill="none" stroke="#2e3a52" stroke-width="5.5" stroke-linecap="round"/><rect x="20" y="52" width="13" height="21" rx="6.5" fill="#3d8fd1"/><rect x="87" y="52" width="13" height="21" rx="6.5" fill="#3d8fd1"/>`;
      case 'flower':
        return `<g transform="translate(84 37)"><circle cx="0" cy="-6" r="4.6" fill="#ff9eb8"/><circle cx="5.7" cy="-1.8" r="4.6" fill="#ff9eb8"/><circle cx="3.5" cy="4.8" r="4.6" fill="#ff9eb8"/><circle cx="-3.5" cy="4.8" r="4.6" fill="#ff9eb8"/><circle cx="-5.7" cy="-1.8" r="4.6" fill="#ff9eb8"/><circle cx="0" cy="0" r="3.6" fill="#ffd166"/></g>`;
      case 'crown':
        return `<path d="M43 25L47 11L53.5 20L60 8L66.5 20L73 11L77 25Z" fill="#ffd166" stroke="#e0a92e" stroke-width="1.4" stroke-linejoin="round"/><circle cx="60" cy="19" r="2" fill="#ff8fa3"/>`;
      case 'cat':
        return `<path d="M33 34L32 11L51 24Z" fill="${hair.base}"/><path d="M87 34L88 11L69 24Z" fill="${hair.base}"/><path d="M37 28L36.5 17L46 24Z" fill="#ff9eb8"/><path d="M83 28L83.5 17L74 24Z" fill="#ff9eb8"/>`;
      case 'star':
        return `<path d="M95 22l2.3 4.8 5.2.8-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.8z" fill="#ffd166"/><circle cx="20" cy="34" r="2.2" fill="#ffd166"/><circle cx="14" cy="48" r="1.5" fill="#ffd166"/>`;
      default:
        return '';
    }
  }

  function avatarHTML(cfgInput, opts) {
    opts = opts || {};
    const c = normalize(cfgInput);
    const skin = SKINS[c.skin];
    const hair = HAIR[c.hairColor];
    const eyes = EYES[c.eyes];
    const shirt = SHIRTS[c.shirt];
    const bg = BGS[c.bg];
    const id = 'avclip' + (++ID);
    const size = Number(opts.size) || 44;
    const label = esc(opts.label || 'אווטאר');
    const circle = Boolean(opts.circle);
    const clipRx = circle ? 60 : 32;
    const ringRx = circle ? 58 : 30;
    const speakAttr = (opts.speakIndex !== undefined && opts.speakIndex !== null)
      ? ` data-speak-index="${Number(opts.speakIndex)}"` : '';
    const circleCls = circle ? ' lama-avatar-circle' : '';
    const extraCls = opts.cls ? ' ' + opts.cls : '';
    return `<span class="lama-avatar${circleCls}${extraCls}" style="--av-size:${size}px"${speakAttr} role="img" aria-label="${label}">` +
      `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
      `<defs><clipPath id="${id}"><rect x="1" y="1" width="118" height="118" rx="${clipRx}"/></clipPath></defs>` +
      `<g clip-path="url(#${id})">` +
      `<rect x="1" y="1" width="118" height="118" rx="${clipRx}" fill="${bg.a}"/>` +
      `<circle cx="94" cy="24" r="30" fill="${bg.b}" opacity=".7"/>` +
      `<circle cx="20" cy="100" r="28" fill="${bg.b}" opacity=".55"/>` +
      `<circle cx="20" cy="22" r="2.4" fill="${bg.ring}" opacity=".45"/>` +
      `<circle cx="102" cy="94" r="3" fill="${bg.ring}" opacity=".38"/>` +
      `<circle cx="15" cy="84" r="1.7" fill="${bg.ring}" opacity=".4"/>` +
      hairBack(c.hair, hair) +
      `<path d="M26 122C26 100 42 94 60 94C78 94 94 100 94 122Z" fill="${shirt.base}"/>` +
      `<path d="M52 95C54 102 66 102 68 95" fill="none" stroke="${shirt.dark}" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="51" y="80" width="18" height="15" rx="8" fill="${skin.shade}"/>` +
      `<circle cx="33" cy="62" r="5.5" fill="${skin.shade}"/>` +
      `<circle cx="87" cy="62" r="5.5" fill="${skin.shade}"/>` +
      `<ellipse cx="60" cy="59" rx="27" ry="28" fill="${skin.base}"/>` +
      hairFront(c.hair, hair) +
      `<path d="M41 32C47 26 55 24 64 25" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M42 49C47 45.5 52 46 55 48" fill="none" stroke="${hair.shade}" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M78 49C73 45.5 68 46 65 48" fill="none" stroke="${hair.shade}" stroke-width="2" stroke-linecap="round"/>` +
      `<g class="av-eyes">` +
      `<ellipse cx="49" cy="60" rx="5" ry="6.2" fill="${eyes.c}"/>` +
      `<ellipse cx="71" cy="60" rx="5" ry="6.2" fill="${eyes.c}"/>` +
      `<circle cx="47.4" cy="57.8" r="1.9" fill="#fff"/>` +
      `<circle cx="69.4" cy="57.8" r="1.9" fill="#fff"/>` +
      `<circle cx="50.8" cy="62.4" r="1" fill="#fff" opacity=".85"/>` +
      `<circle cx="72.8" cy="62.4" r="1" fill="#fff" opacity=".85"/>` +
      `</g>` +
      `<ellipse cx="40" cy="70" rx="6" ry="3.2" fill="#ff7f9c" opacity=".42"/>` +
      `<ellipse cx="80" cy="70" rx="6" ry="3.2" fill="#ff7f9c" opacity=".42"/>` +
      `<path class="mouth-idle" d="M53.5 75C56 80.5 64 80.5 66.5 75" fill="none" stroke="#9c5050" stroke-width="2.2" stroke-linecap="round"/>` +
      `<g class="av-mouth-open">` +
      `<ellipse class="mouth-open" cx="60" cy="76.8" rx="4.6" ry="3.6" fill="#7d3b3b"/>` +
      `<ellipse class="mouth-teeth" cx="60" cy="75.1" rx="3.2" ry="1.05" fill="#fff"/>` +
      `<ellipse class="mouth-tongue" cx="60" cy="78.9" rx="2.5" ry="1.3" fill="#ff8fa3"/>` +
      `</g>` +
      accessory(c.accessory, hair) +
      `<g class="av-waves" fill="none" stroke="${bg.ring}" stroke-width="3" stroke-linecap="round">` +
      `<path class="av-wave w1" d="M101 34C106 40 106 48 101 54"/>` +
      `<path class="av-wave w2" d="M108 28C116 40 116 56 108 68"/>` +
      `<path class="av-wave w3" d="M115 22C126 40 126 60 115 78"/>` +
      `</g>` +
      `<rect class="av-ring" x="2.5" y="2.5" width="115" height="115" rx="${ringRx}" fill="none" stroke="${bg.ring}" stroke-width="3"/>` +
      `</g></svg></span>`;
  }

  function studentHTML(cfg, opts) {
    return avatarHTML(cfg, Object.assign({ label: 'האווטאר שלי' }, opts || {}));
  }

  function teacherConfig(sc) {
    if (sc && sc.teacherAvatar && typeof sc.teacherAvatar === 'object') return normalize(sc.teacherAvatar);
    const key = String((sc && (sc.id || sc.who)) || 'teacher');
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return normalize(TEACHER_VARIANTS[sum % TEACHER_VARIANTS.length]);
  }

  function teacherHTML(sc, opts) {
    return avatarHTML(teacherConfig(sc), Object.assign({ label: 'המורה' }, opts || {}));
  }

  function randomConfig() {
    const out = {};
    DESIGN_GROUPS.forEach((g) => {
      const opt = g.options[Math.floor(Math.random() * g.options.length)];
      out[g.key] = opt[0];
    });
    return normalize(out);
  }

  function designerHTML(cfg, name) {
    const c = normalize(cfg);
    const groups = DESIGN_GROUPS.map((g) => {
      const chips = g.options.map(([val, label]) => {
        const active = c[g.key] === val;
        const sw = g.swatch ? `<i class="av-swatch" style="background:${g.swatch(val)}"></i>` : '';
        return `<button type="button" class="av-chip${active ? ' active' : ''}" data-av-pick="${g.key}" data-av-val="${val}" aria-pressed="${active}">${sw}${label}</button>`;
      }).join('');
      return `<div class="av-group"><span class="av-group-label">${g.label}</span><div class="av-opts">${chips}</div></div>`;
    }).join('');
    const hello = name ? `שלום ${esc(name)}! ` : '';
    return `<button class="x" data-close aria-label="סגור">✕</button>
      <div class="center"><span class="tag lime">🎨 האווטאר שלי</span></div>
      <h3 style="text-align:center;margin-top:6px">${hello}עצב/י את האווטאר שלך</h3>
      <p class="small muted" style="text-align:center;margin-top:2px">האווטאר יופיע ליד ההודעות שלך בצ׳אט. כל שינוי נשמר מיד.</p>
      <div class="av-designer">
        <div class="av-preview">
          ${avatarHTML(c, { size: 118, label: 'האווטאר שלי' })}
          <div class="tiny muted">התצוגה שלך</div>
        </div>
        <div class="av-controls">${groups}</div>
      </div>
      <div class="row" style="margin-top:14px">
        <button type="button" class="btn ghost" data-act="avatar-random">🎲 הפתיעו אותי</button>
        <button type="button" class="btn primary" data-av-done style="flex:1">שמור ✓</button>
      </div>`;
  }

  const LIP_TIMERS = new WeakMap();

  function setMouth(el, open, wide) {
    if (!el) return;
    el.style.setProperty('--av-mouth-open', Number(open).toFixed(2));
    el.style.setProperty('--av-mouth-wide', Number(wide).toFixed(2));
  }

  function stopLipSync(el) {
    if (!el) return;
    const timer = LIP_TIMERS.get(el);
    if (timer) { clearInterval(timer); LIP_TIMERS.delete(el); }
    el.classList.remove('is-speaking', 'is-lip-sync', 'is-thinking');
    el.style.removeProperty('--av-mouth-open');
    el.style.removeProperty('--av-mouth-wide');
  }

  /* Lip-sync: mouth opens and closes in step with the spoken text.
     The caller starts it when speech starts and stops it when speech ends. */
  function startLipSync(el, text) {
    if (!el) return () => {};
    stopLipSync(el);
    const chars = Array.from(String(text || '').replace(/\s+/g, ' '));
    if (!chars.length) return () => {};
    el.classList.add('is-speaking', 'is-lip-sync');
    let i = 0;
    let pauseTicks = 0;
    const tick = () => {
      if (pauseTicks > 0) {
        pauseTicks--;
        setMouth(el, 0.05, 0.72);
        return;
      }
      const ch = chars[i % chars.length];
      i++;
      if (/\s/.test(ch)) {
        setMouth(el, 0.12 + Math.random() * 0.12, 0.78);
      } else if (/[.,!?;:…]/.test(ch)) {
        setMouth(el, 0.05, 0.7);
        pauseTicks = 1;
      } else if (/[aeàâäéèêëiouyîïôöùûüœæ]/i.test(ch)) {
        const rounded = /[ouyôöùûüœ]/i.test(ch);
        setMouth(el, 0.62 + Math.random() * 0.38, rounded ? 0.72 + Math.random() * 0.16 : 0.96 + Math.random() * 0.28);
      } else if (/[mnbp]/i.test(ch)) {
        setMouth(el, 0.08 + Math.random() * 0.1, 0.86);
      } else {
        setMouth(el, 0.24 + Math.random() * 0.24, 0.82 + Math.random() * 0.24);
      }
    };
    tick();
    const timer = setInterval(tick, 82);
    LIP_TIMERS.set(el, timer);
    return () => stopLipSync(el);
  }

  global.LamdaAvatar = {
    DEFAULT: DEFAULT_AVATAR,
    normalize,
    avatarHTML,
    studentHTML,
    teacherHTML,
    designerHTML,
    randomConfig,
    setMouth,
    startLipSync,
    stopLipSync,
  };
})(typeof window !== 'undefined' ? window : globalThis);
