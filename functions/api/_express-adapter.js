// Minimal bridge between a fetch Request and the Express app used by the site.
// serverless-http builds a Node http.ServerResponse mock, whose `end()` never
// reports completion inside workerd, so requests hang. This adapter feeds the
// app a plain request object and collects the response itself.

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function splitSetCookie(headers) {
  const cookies = [];
  const rest = {};
  for (const [key, value] of headers) {
    if (key.toLowerCase() === 'set-cookie') {
      if (Array.isArray(value)) cookies.push(...value);
      else cookies.push(value);
    } else {
      rest[key] = value;
    }
  }
  return { cookies, headers: rest };
}

export async function callApp(app, request, env, context) {
  const url = new URL(request.url);
  const method = request.method;

  const headers = {};
  for (const [key, value] of request.headers.entries()) {
    headers[key.toLowerCase()] = value;
  }
  headers.cookie = headers.cookie || '';

  const rawBody = method === 'GET' || method === 'HEAD' ? '' : await request.text();

  const req = {
    method,
    url: url.pathname + url.search,
    originalUrl: url.pathname + url.search,
    path: url.pathname,
    headers,
    httpVersion: '1.1',
    cookies: parseCookies(headers.cookie),
    query: Object.fromEntries(url.searchParams.entries()),
    // Body is parsed here, so body-parser skips reading a stream that does not
    // exist in this environment.
    body: undefined,
    _body: false,
    complete: true,
    socket: { remoteAddress: headers['cf-connecting-ip'] || '127.0.0.1' },
    get(name) {
      return headers[String(name).toLowerCase()];
    },
  };
  req.connection = req.socket;

  // express.json() only skips its own stream read when `req._body` is set, and
  // it decides to read based on Content-Length rather than on the body content.
  // A browser POST with `Content-Type: application/json` and an empty body
  // (e.g. the admin "impersonate" / "reset code" buttons) therefore reached the
  // parser with no stream to consume and crashed the Worker. Always mark the
  // body as consumed and parse what is there.
  const contentType = (headers['content-type'] || '').toLowerCase();
  if (contentType.includes('application/json')) {
    try {
      req.body = rawBody.length ? JSON.parse(rawBody) : {};
    } catch {
      req.body = {};
    }
  } else if (contentType.includes('application/x-www-form-urlencoded')) {
    req.body = Object.fromEntries(new URLSearchParams(rawBody).entries());
  } else {
    req.body = {};
  }
  req._body = true;

  let settle;
  const done = new Promise((resolve) => { settle = resolve; });
  // Safety: if the handler never calls res.end (e.g. unhandled async rejection),
  // settle with a 500 so Cloudflare doesn't return a raw 1101/502.
  const safetyTimer = setTimeout(() => {
    if (!res.finished) {
      console.error('[api] handler did not finish in time');
      settle(new Response(JSON.stringify({ error: 'Internal error (timeout)' }), {
        status: 500,
        headers: { 'content-type': 'application/json' },
      }));
    }
  }, 25000);

  const chunks = [];
  const outHeaders = new Map();
  const listeners = new Map();
  const emit = (event) => {
    for (const fn of listeners.get(event) || []) fn();
  };
  const addListener = (event, fn) => {
    if (!listeners.has(event)) listeners.set(event, []);
    listeners.get(event).push(fn);
    return res;
  };

  const res = {
    statusCode: 200,
    statusMessage: '',
    headersSent: false,
    finished: false,
    locals: {},
    setHeader(name, value) {
      outHeaders.set(String(name).toLowerCase(), value);
      return res;
    },
    getHeader(name) {
      return outHeaders.get(String(name).toLowerCase());
    },
    getHeaders() {
      return Object.fromEntries(outHeaders);
    },
    hasHeader(name) {
      return outHeaders.has(String(name).toLowerCase());
    },
    removeHeader(name) {
      outHeaders.delete(String(name).toLowerCase());
    },
    writeHead(code, statusMessage, extraHeaders) {
      const more = typeof statusMessage === 'object' && statusMessage !== null ? statusMessage : extraHeaders;
      res.statusCode = code;
      if (typeof statusMessage === 'string') res.statusMessage = statusMessage;
      if (more) {
        for (const [key, value] of Object.entries(more)) res.setHeader(key, value);
      }
      return res;
    },
    write(chunk, encoding) {
      if (chunk === undefined || chunk === null) return true;
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk, encoding || 'utf8') : Buffer.from(chunk));
      return true;
    },
    end(chunk, encoding, callback) {
      const done2 = typeof encoding === 'function' ? encoding : callback;
      if (chunk !== undefined && chunk !== null && chunk !== '') res.write(chunk, typeof encoding === 'string' ? encoding : undefined);
      if (res.finished) return res;
      res.finished = true;
      res.headersSent = true;
      if (typeof done2 === 'function') done2();
      const { cookies, headers: plain } = splitSetCookie(outHeaders);
      const responseHeaders = new Headers();
      for (const [key, value] of Object.entries(plain)) {
        if (Array.isArray(value)) value.forEach((v) => responseHeaders.append(key, String(v)));
        else if (value !== undefined) responseHeaders.set(key, String(value));
      }
      for (const cookie of cookies) responseHeaders.append('set-cookie', String(cookie));
      const body = chunks.length ? Buffer.concat(chunks) : null;
      clearTimeout(safetyTimer);
      settle(new Response(method === 'HEAD' || res.statusCode === 204 || res.statusCode === 304 ? null : body, {
        status: res.statusCode,
        headers: responseHeaders,
      }));
      emit('finish');
      emit('close');
      return res;
    },
    on: addListener,
    once(event, fn) {
      const wrapper = (...args) => {
        listeners.set(event, (listeners.get(event) || []).filter((f) => f !== wrapper));
        fn(...args);
      };
      return addListener(event, wrapper);
    },
    removeListener(event, fn) {
      listeners.set(event, (listeners.get(event) || []).filter((f) => f !== fn));
      return res;
    },
    emit,
    flushHeaders() {},
    setTimeout() {},
    destroy(error) {
      clearTimeout(safetyTimer);
      settle(new Response(JSON.stringify({ error: error?.message || 'Request failed' }), {
        status: 500,
        headers: { 'content-type': 'application/json' },
      }));
      return res;
    },
    get socket() {
      return undefined;
    },
    get writableEnded() {
      return res.finished;
    },
  };

  try {
    await Promise.resolve(app(req, res));
  } catch (error) {
    console.error('[api] unhandled error', error);
    if (res.finished) return done;
    return new Response(JSON.stringify({ error: 'Internal error' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    });
  }

  return done;
}
