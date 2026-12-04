/**
 * Lamdaa AI Pool — Cloudflare Worker Proxy Template
 * -------------------------------------------------
 * Connects Z.AI (GLM-4.7-Flash / GLM-4.5-Flash), Groq (Llama 3.3 / 3.1),
 * OpenRouter (openrouter/free), or Google Gemini to the Lamdaa AI Pool.
 *
 * Configure in Cloudflare Dashboard → Worker → Settings → Variables and Secrets:
 *   UPSTREAM_API_KEY (Secret) : Your API key from Z.AI / Groq / OpenRouter / Gemini
 *   UPSTREAM_URL     (Text)   : e.g. https://api.z.ai/api/paas/v4/chat/completions
 *                               or   https://api.groq.com/openai/v1/chat/completions
 *                               or   https://openrouter.ai/api/v1/chat/completions
 *   UPSTREAM_MODEL   (Text)   : e.g. glm-4.7-flash  |  llama-3.3-70b-versatile  |  openrouter/free
 *   ALLOWED_ORIGINS  (Text)   : Optional comma-separated list (default allows lamdaa.org)
 */

const DEFAULT_ALLOWED = [
  'https://lamdaa.org',
  'https://www.lamdaa.org',
  'https://wonderful-squirrel-816721.netlify.app',
];

function corsHeaders(origin, allowedList) {
  const allowOrigin = !origin || allowedList.includes('*') || allowedList.includes(origin)
    ? (origin || '*')
    : allowedList[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const allowedList = String(env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const origins = allowedList.length ? allowedList : DEFAULT_ALLOWED;
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, origins);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return new Response(JSON.stringify({
        ok: true,
        service: 'lamda-ai-proxy-worker',
        configured: Boolean(env.UPSTREAM_API_KEY && env.UPSTREAM_URL),
        model: env.UPSTREAM_MODEL || 'auto',
      }), {
        status: 200,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (request.method !== 'POST' || !['/chat', '/v1/chat/completions', '/chat/completions'].includes(url.pathname)) {
      return new Response(JSON.stringify({ error: 'Use POST /chat' }), {
        status: 404,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const upstreamUrl = String(env.UPSTREAM_URL || 'https://api.z.ai/api/paas/v4/chat/completions').trim();
    const apiKey = String(env.UPSTREAM_API_KEY || '').trim();
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'UPSTREAM_API_KEY secret is not configured in Cloudflare Worker' }), {
        status: 503,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const payload = {
      model: String(env.UPSTREAM_MODEL || body.model || 'glm-4.7-flash').trim(),
      messages: Array.isArray(body.messages) ? body.messages : [],
      temperature: typeof body.temperature === 'number' ? body.temperature : 0.7,
      max_tokens: typeof body.max_tokens === 'number' ? Math.min(6000, Math.max(16, body.max_tokens)) : 1200,
      ...(body.stream ? { stream: true } : {}),
    };

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    };
    if (upstreamUrl.includes('openrouter.ai')) {
      headers['HTTP-Referer'] = 'https://lamdaa.org';
      headers['X-Title'] = 'Lamdaa Language Coach';
    }

    const upstream = await fetch(upstreamUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    const contentType = upstream.headers.get('content-type') || 'application/json';
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...cors,
        'Content-Type': contentType,
        'Cache-Control': 'no-store',
      },
    });
  },
};
