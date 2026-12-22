# Booking deploy checklist — local only, not deployed

Branch: `feature/booking-routes-local`
Commit: `efcaa52` (server/app.js only, +680 lines)

## 1. Production status (read-only, 2026-12-22)
- Production URL: https://gefen-ai-app.pages.dev
- `GET /api/health` -> 200 (storage cloudflare-d1)
- `GET /api/admin/lesson-booking` (no token) -> 404 (route missing in prod)
- `GET /api/booking/invite/:token` -> 404
- `GET /api/automation/booking-replies` -> 404
- D1 `setting:lesson-booking`: rev 54, status open, updated 2026-12-21T06:00:02.523Z#54
- Counts: 16 invites, 0 bookings, 0 responses, 0 decisions, 0 notifications, 0 reminder batches, 0 archives
- 15 invites have phone + sentAt 2026-12-20T19:03:43-49Z. 1 invite (Sela/MIA) has no phone and no sentAt.
- sends=0 proof: 0 notifications, 0 reminder batches, 0 responses; no WhatsApp send action run.

## 2. Files to deploy (Aviv approves first)
- `server/app.js` (commit efcaa52) only.
- No other files changed by this fix.

## 3. Deploy order (Aviv runs)
1. Review diff: `git show efcaa52 --stat` and `git diff main..feature/booking-routes-local`.
2. Approve deploy of commit efcaa52 to Cloudflare Pages (project gefen-ai-app).
3. Do NOT merge the branch into main until smoke tests pass.

## 4. Smoke tests after deploy (read-only + one auth check)
- `GET /api/health` -> 200, storage cloudflare-d1.
- `GET /api/admin/lesson-booking` without token -> 401.
- `GET /api/admin/lesson-booking` with admin token -> 200, board present.
- `GET /api/booking/invite/<known-token>` -> 200.
- `GET /api/booking/invite/doesnotexist` -> 404.
- `GET /api/automation/booking-replies` without key -> 401.
- Confirm `node scripts/test-booking.mjs` still 43/43 (local).

## 5. Rollback
- Redeploy previous Cloudflare Pages deployment (before efcaa52) if smoke tests fail.
- No D1 writes were made by this fix; data stays at rev 54.

## 6. Blockers waiting on Aviv
- Google Calendar OAuth not configured (no calendar events in production).
- Sela has no phone number (no WhatsApp notice).
- Priority window ends 2026-12-22 20:42 Israel.
- Reminder draft is UNSENT; decision needed before 20:42.

## 7. Local test evidence
- `node --check server/app.js` passed.
- `node scripts/test-booking.mjs` -> 43 checks passed (full).
- Fixed-hour wording verified per family type (see test section 259-310).