import fs from 'node:fs';
const s = fs.readFileSync('public/language-modules.js','utf8');
const re = /["`']([\u0600-\u06FF][\u0600-\u06FF\s،؟!.,:'"()\-]{2,120}?)[ "`']/g;
const set = new Set();
let m;
while ((m = re.exec(s))) {
  const t = m[1].trim();
  if (t.length >= 3 && !t.includes('=')) set.add(t);
}
console.log('all (>=3 chars):', set.size);
fs.writeFileSync('scripts/all-arabic3.json', JSON.stringify([...set], null, 2));
