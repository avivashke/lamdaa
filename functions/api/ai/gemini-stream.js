import { resolveGeminiStreamRequest, streamGeminiTokens } from '../../../server/app.js';
import { setCloudflareKvStore, setCloudflareD1 } from '../../../server/storage.js';

function syncEnv(env) {
  if (!env) return;
  if (typeof process === 'undefined') {
    globalThis.process = { env: {} };
  } else if (!process.env) {
    process.env = {};
  }
  for (const [key, val] of Object.entries(env)) {
    if (typeof val === 'string' && !process.env[key]) {
      process.env[key] = val;
    }
  }
  if (env.GEFEN_KV) setCloudflareKvStore(env.GEFEN_KV);
  else if (env.KV) setCloudflareKvStore(env.KV);
  if (env.DB) setCloudflareD1(env.DB);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  syncEnv(env);

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const resolved = await resolveGeminiStreamRequest(request.headers.get('authorization'), body);
  if (resolved.error) {
    return new Response(JSON.stringify({ error: resolved.error.message }), {
      status: resolved.error.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      };
      try {
        const result = await streamGeminiTokens(
          resolved.systemPrompt,
          resolved.messages,
          { temperature: resolved.temperature, max_tokens: resolved.max_tokens },
          (delta) => send({ delta })
        );
        send({ done: true, provider: result.provider });
      } catch (err) {
        send({ error: err?.message || 'שגיאה בסטרימינג של ג׳מיני' });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
}
