# Deploy checklist — weekly lesson booking (Lamdaa)

## Current state (read-only verification, 2026-12-22)

- Workspace HEAD: `4a612d8c1ab43b70afa76dc3c51514233983429e` (Arabic coach bubble validation + v31).
- Commit `7c795cb` (Antigravity "booking-404 fix") is **not present** in this repository. It is not in local history, `origin/main`, or any remote branch. `git cat-file -t 7c795cb` returns "Not a valid object name". I could not read its diff; I verified the symptom instead.
- Consequence: `server/app.js` does **not** register `/api/booking/*` or `/api/admin/lesson-booking`. `createApp()` ends with `app.use('/api', (req,res)=>res.status(404))`. So every booking call returns 404 in production. This matches "production still 404 until deploy".
- Local proof: `node scripts/test-booking.mjs` failed at line 154: `GET /api/admin/lesson-booking` returned 404 instead of the expected 401 (auth gate). Test did not reach the fixed-hour wording assertions.
- D1 counts re-checked read-only (2026-12-21 22:37 UTC / 2026-12-22 00:37 IST): rev 54, updated 2026-12-21T06:00:02.523Z#54, 16 invited, 0 booked, 0 replied, 16 pending, 15 sent, 1 not-sent (MIA student, recipient "Sela", no phone), 1 link opened (MIA student), 0 decisions, 0 notifications, 0 reminders sent, 0 calendar events. Holds: MILA Wed 16:30, MIA_SHIRAN Thu 16:30. Priority window ends 2026-12-22 18:42 UTC. WhatsApp inbox: 1 outgoing queued message, 0 delivered, 0 incoming. Sends = 0 confirmed.

## Prerequisite before deploy

Obtain the booking-route wiring from commit `7c795cb` (or re-implement it) and merge it into this workspace. Do not blindly cherry-pick; verify the diff first. The fix must register the booking endpoints in `server/app.js` (the file `createApp()` builds), not only in `server/booking.js` logic. Until that merge lands and tests pass, do not deploy.

## Files involved in a booking deploy

- `server/app.js` — route registration (missing today).
- `server/booking.js` — booking logic (present).
- `server/storage.js` — D1 get/set (present).
- `functions/api/[[catchall]].js` — Cloudflare Pages entry (present).
- `server/cloudflare-worker.js` — Worker entry (present).
- `public/booking.js`, `public/booking-admin.js`, `public/booking.html`, `public/booking-admin.html`, `public/booking.css` — client (present).
- `scripts/test-booking.mjs` — end-to-end test (present, currently fails at 404).

## Deploy order (do not skip steps)

1. Merge the booking-route fix into `main` locally. Review the diff; do not cherry-pick blindly.
2. Run `node scripts/test-booking.mjs`. It must pass fully (admin auth 401, defaults, wording, booking, cancel, inbound, reminders, admin book/cancel, new week, daily report, automation feed). Record the pass count.
3. Run a focused 404/auth regression check: `GET /api/admin/lesson-booking` without token → 401; with admin token → 200; `GET /api/booking/invite/<bad-token>` → 404 (not crash); `GET /api/health` → 200.
4. Re-run a read-only D1 scan to confirm counts unchanged (16/0/0/16) and sends = 0.
5. Commit locally only. Do not push until the gates below are met.
6. Deploy to Cloudflare Pages: push to `main` triggers `.github/workflows/deploy.yml` (`wrangler pages deploy`). Or run `wrangler pages deploy public/` manually with the existing auth.
7. Smoke-test production after deploy:
   - `GET https://lamdaa.org/api/health` → 200.
   - `GET https://lamdaa.org/api/admin/lesson-booking` without token → 401 (not 404).
   - `GET https://lamdaa.org/api/admin/lesson-booking` with admin token → 200, state.status open, rev 54, counts 16/0/0/16.
   - `GET https://lamdaa.org/booking.html?t=<real-token>` loads and shows the board.
   - Re-run read-only D1 scan: counts unchanged, sends still 0.
8. Only after steps 1-7 pass and gates are met, consider autosend enablement (separate decision).

## Rollback

- If production smoke tests fail: revert the merge commit (`git revert <merge-sha>`), push to `main`, redeploy. Cloudflare Pages keeps the previous deployment; you can also roll back from the Cloudflare dashboard.
- D1 data is untouched by deploy (routes only read/write via the app; no schema migration). Counts should remain 16/0/0/16. If they changed, stop and investigate before retrying.
- Do not roll back by deleting D1 rows or sending messages.

## Gates (all must be true before deploy + autosend)

1. Aviv deploy approval (explicit yes).
2. Booking route fix merged and `scripts/test-booking.mjs` fully green.
3. `WHATSAPP_AUTOSEND_SECRET` set in Cloudflare + GitHub Actions secret; WhatsApp sender QR paired and reachable.
4. Sela phone number collected (currently missing; not-sent invite).
5. Google Calendar OAuth credentials set (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`); dry-run `node scripts/check-gcal-env.mjs --dry-run` creates and deletes one `[טסט]` event.
6. Reminder decision: whether to send the first reminder batch, and to whom (Aviv approves per recipient; no auto-send).

## Hard limits (always)

- No deploy, no push to protected branches, no WhatsApp/email/reminder sends, no messages to parents or students, no autosend enablement without the gates above.
- Read-only D1 scans only; never write to production D1 from this checklist.
- Secret names only in docs and chat; never values. Do not print phone numbers.

## Evidence summary

- HEAD: `4a612d8c1ab43b70afa76dc3c51514233983429e`.
- `7c795cb` absent (not a valid object).
- Test failure: `scripts/test-booking.mjs` line 154, 404 !== 401.
- D1: rev 54, 16 invited / 0 booked / 0 replied / 16 pending / 15 sent / 1 not-sent / 1 opened / 0 decisions / 0 notifications / 0 reminders / 0 calendar events.
- Inbox: 1 queued outgoing, 0 delivered, 0 incoming. Sends = 0.
