import express from 'express';
import cors from 'cors';
import { createApp, runAutoProgressSweep, runNewsRefreshSweep } from '../../server/app.js';
import { setCloudflareD1 } from '../../server/storage.js';
import { callApp } from './_express-adapter.js';

let app = null;

function getApp() {
  if (!app) {
    app = createApp({ serveStatic: false }, express, cors);
  }
  return app;
}

export async function onRequest(context) {
  const { request, env, waitUntil } = context;

  // Sync Cloudflare environment and KV/D1 bindings to process.env and storage layer.
  // Values are always overwritten: a warm isolate keeps its process.env between
  // requests, so guarding with `!process.env[key]` froze the first snapshot it
  // saw and made later secret changes (ADMIN_PASSWORD, ADMIN_USERNAME, …) invisible.
  if (env) {
    if (typeof process === 'undefined') {
      globalThis.process = { env: {} };
    } else if (!process.env) {
      process.env = {};
    }
    for (const [key, val] of Object.entries(env)) {
      if (typeof val === 'string') {
        process.env[key] = val;
      }
    }
    if (env.DB) {
      setCloudflareD1(env.DB);
    }
    if (env.AI) {
      globalThis.__CF_AI = env.AI;
    }
  }

  const response = await callApp(getApp(), request, env, { waitUntil });

  // Automatically open the next stage with level-adapted AI content for every
  // learner who is ready. Runs after the response is sent, with a short
  // cooldown lock in storage, so no teacher click or student action is needed.
  // Skip the sweep on the heavy AI optimize endpoints to avoid CPU/contention.
  const url = new URL(request.url);
  const skipSweep = /\/optimize(\/|$)/.test(url.pathname);
  if (!skipSweep) {
    try {
      const sweep = runAutoProgressSweep({ ai: false, maxStudents: 25 }).catch((error) => console.warn('[auto-progress] sweep failed:', error.message));
      if (typeof waitUntil === 'function') waitUntil(sweep);
    } catch {}
    try {
      const ns = runNewsRefreshSweep().catch((error) => console.warn('[news-refresh-sweep] failed:', error.message));
      if (typeof waitUntil === 'function') waitUntil(ns);
    } catch {}
  }

  return response;
}
