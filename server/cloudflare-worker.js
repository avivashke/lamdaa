import serverless from 'serverless-http';
import express from 'express';
import cors from 'cors';
import { createApp, runAutoProgressSweep, runNewsRefreshSweep } from './app.js';
import { setCloudflareD1 } from './storage.js';

let app = null;
let serverlessHandler = null;

function getHandler() {
  if (!app) {
    app = createApp({ serveStatic: false }, express, cors);
    serverlessHandler = serverless(app);
  }
  return serverlessHandler;
}

export default {
  async fetch(request, env, ctx) {
    if (env) {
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
      if (env.DB) {
        setCloudflareD1(env.DB);
      }
    }

    const url = new URL(request.url);

    // Route API calls to express app via serverless bridge
    if (url.pathname.startsWith('/api/')) {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': request.headers.get('Origin') || '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            'Access-Control-Max-Age': '86400',
          },
        });
      }

      const handler = getHandler();
      const headers = {};
      for (const [k, v] of request.headers.entries()) {
        headers[k.toLowerCase()] = v;
      }

      let body = null;
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        body = await request.text();
      }

      const queryParams = {};
      for (const [k, v] of url.searchParams.entries()) {
        queryParams[k] = v;
      }

      const event = {
        httpMethod: request.method,
        path: url.pathname,
        headers,
        queryStringParameters: Object.keys(queryParams).length ? queryParams : null,
        body,
        isBase64Encoded: false,
      };

      const lambdaResult = await handler(event, ctx || {});
      const responseHeaders = new Headers();
      if (lambdaResult.headers) {
        for (const [k, v] of Object.entries(lambdaResult.headers)) {
          responseHeaders.set(k, v);
        }
      }

      try {
        const sweep = runAutoProgressSweep({ ai: false, maxStudents: 25 }).catch((error) => console.warn('[auto-progress] sweep failed:', error.message));
        if (ctx?.waitUntil) ctx.waitUntil(sweep);
      } catch {}
      try {
        const ns = runNewsRefreshSweep().catch((error) => console.warn('[news-refresh-sweep] failed:', error.message));
        if (ctx?.waitUntil) ctx.waitUntil(ns);
      } catch {}
      return new Response(lambdaResult.body, {
        status: lambdaResult.statusCode,
        headers: responseHeaders,
      });
    }

    // Static assets fallback if deployed as Worker with Assets
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  },
};
