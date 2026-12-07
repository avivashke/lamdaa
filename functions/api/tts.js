// Cloudflare Pages Function: /api/tts?lang=ar&text=...
// Streams crisp audio/mpeg TTS for Arabic (and other languages) so pronunciation works
// reliably on every browser/device even when no OS Arabic speech voice is installed.

const ALLOWED_LANGS = new Set(['ar', 'en', 'es', 'fr', 'he', 'ru']);

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const rawLang = String(url.searchParams.get('lang') || 'ar').toLowerCase().split('-')[0];
  const lang = ALLOWED_LANGS.has(rawLang) ? rawLang : 'ar';
  const text = String(url.searchParams.get('text') || '').trim().slice(0, 220);

  if (!text) {
    return new Response('Missing text', { status: 400 });
  }

  try {
    const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(lang)}&q=${encodeURIComponent(text)}`;
    const upstream = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; LamdaCoach/1.0)',
        Referer: 'https://translate.google.com/',
      },
    });
    if (!upstream.ok) {
      return new Response('TTS upstream error', { status: 502 });
    }
    return new Response(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (e) {
    return new Response(`TTS failed: ${e.message}`, { status: 502 });
  }
}
