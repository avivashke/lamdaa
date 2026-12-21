import fs from 'node:fs';
import { execSync } from 'node:child_process';
import https from 'node:https';

const missing = JSON.parse(fs.readFileSync('scripts/missing-arabic.json','utf8'));
const manifest = JSON.parse(fs.readFileSync('public/audio/ar-ps/manifest.json','utf8'));
const existing = new Set(Object.keys(manifest).filter(k => k !== 'version' && k !== 'dialect' && k !== 'note'));

// resume: skip already in manifest
const todo = missing.filter(t => !existing.has(t));
console.log('todo:', todo.length);

function slugify(t, idx) {
  return `${20 + idx}-${t.replace(/[^\w]/g,'').slice(0,12) || 'ar'}`;
}

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

async function synth(text) {
  // call gradio
  const body = JSON.stringify({ data: [text, 0.95] });
  const resp = await fetch('https://hamdallah-sofelia-tts.hf.space/gradio_api/call/synth', {
    method: 'POST', headers: {'Content-Type':'application/json'}, body
  });
  const j = await resp.json();
  const eid = j.event_id;
  if (!eid) throw new Error('no event_id: ' + JSON.stringify(j));
  // poll
  for (let i = 0; i < 30; i++) {
    const r = await fetch(`https://hamdallah-sofelia-tts.hf.space/gradio_api/call/synth/${eid}`);
    const txt = await r.text();
    if (txt.includes('event: complete')) {
      const m = txt.match(/https:\/\/[^\s"']*\.wav/);
      if (m) return m[0];
      throw new Error('no wav url');
    }
    await sleep(1000);
  }
  throw new Error('timeout polling');
}

let idx = 0;
const failures = [];
for (const text of todo) {
  idx++;
  const slug = slugify(text, idx);
  const outPath = `public/audio/ar-ps/${slug}.m4a`;
  if (fs.existsSync(outPath)) {
    console.log(`SKIP exists: ${slug}`);
    if (!manifest[text]) manifest[text] = `/audio/ar-ps/${slug}.m4a`;
    continue;
  }
  try {
    console.log(`[${idx}/${todo.length}] generating: ${text}`);
    const url = await synth(text);
    // download wav
    const wavPath = `/tmp/scratchpad/arps/${slug}.wav`;
    fs.mkdirSync('/tmp/scratchpad/arps', { recursive: true });
    const res = await fetch(url);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(wavPath, buf);
    // convert
    execSync(`ffmpeg -y -i "${wavPath}" -c:a aac -b:a 64k -ar 24000 -ac 1 "${outPath}"`, { stdio: 'ignore' });
    manifest[text] = `/audio/ar-ps/${slug}.m4a`;
    fs.writeFileSync('public/audio/ar-ps/manifest.json', JSON.stringify(manifest, null, 2));
    console.log(`   OK -> ${outPath}`);
  } catch (e) {
    console.log(`   FAIL: ${e.message}`);
    failures.push({ text, error: e.message });
  }
  await sleep(12000);
}
manifest.version = 4;
fs.writeFileSync('public/audio/ar-ps/manifest.json', JSON.stringify(manifest, null, 2));
fs.writeFileSync('scripts/tts-failures.json', JSON.stringify(failures, null, 2));
console.log('DONE. failures:', failures.length);
console.log('manifest entries:', Object.keys(manifest).filter(k=>!['version','dialect','note'].includes(k)).length);
