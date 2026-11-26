import serverless from 'serverless-http';
import express from 'express';
import cors from 'cors';
import { createApp } from '../../server/app.js';
import { setCloudflareKvStore, setCloudflareD1 } from '../../server/storage.js';

let app = null;
let serverlessHandler = null;

function getHandler() {
  if (!app) {
    app = createApp({ serveStatic: false }, express, cors);
    serverlessHandler = serverless(app);
  }
  return serverlessHandler;
}

export async function onRequest(context) {
  const { request, env, waitUntil } = context;

  // Sync Cloudflare environment and KV/D1 bindings to process.env and storage layer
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
    if (env.GEFEN_KV) {
      setCloudflareKvStore(env.GEFEN_KV);
    } else if (env.KV) {
      setCloudflareKvStore(env.KV);
    }
    if (env.DB) {
      setCloudflareD1(env.DB);
    }
  }

  // Handle CORS preflight options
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
  const url = new URL(request.url);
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

  const lambdaResult = await handler(event, { waitUntil });
  const responseHeaders = new Headers();
  if (lambdaResult.headers) {
    for (const [k, v] of Object.entries(lambdaResult.headers)) {
      responseHeaders.set(k, v);
    }
  }

  return new Response(lambdaResult.body, {
    status: lambdaResult.statusCode,
    headers: responseHeaders,
  });
}
