import fs from 'node:fs';
const s = fs.readFileSync('public/language-modules.js','utf8');
const re = /["`']([\u0600-\u06FF][\u0600-\u06FF\s،؟!.,:'"()\-]{2,120}?)[ "`']/g;
const set = new Set();
let m;
while ((m = re.exec(s))) {
  const t = m[1].trim();
  if (t.length > 3 && !t.includes('=') && !/^[\u0600-\u06FF]$/.test(t)) set.add(t);
}
const manifest = JSON.parse(fs.readFileSync('public/audio/ar-ps/manifest.json','utf8'));
const existing = new Set(Object.keys(manifest).filter(k => k !== 'version' && k !== 'dialect' && k !== 'note'));
const missing = [...set].filter(t => !existing.has(t));
console.log('extracted:', set.size);
console.log('existing:', existing.size);
console.log('missing:', missing.length);
fs.writeFileSync('scripts/missing-arabic.json', JSON.stringify(missing, null, 2));
fs.writeFileSync('scripts/all-arabic.json', JSON.stringify([...set], null, 2));
