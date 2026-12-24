# Reminder decision pack — DRAFT/UNSENT, sends=0

Created 2026-12-22 (local only). Reminder has NOT been sent. Decision needed before 2026-12-22 20:42 IST (priority window end).

## 1. Recipient list logic (16 invites, Sela excluded)
- 16 invites in D1 (rev 54).
- 15 have phone + sentAt (2026-12-20T19:03:43-49Z). These are reminder candidates.
- 1 excluded: Sela / MIA (no phone, no sentAt) — reconnect tone, no WhatsApp send possible until a phone is provided.
- No booking, no view, no response from any recipient yet.

## 2. Fixed-hour checklist (verified in draft wording)
Fixed-hour families are told up front that their hour is already reserved. The link is only for keep/change/add. No other family's closed hour is offered.

- Nurit (Hadar, Maayan): Mon 17:00-19:00 (family window) — already reserved.
- Shiri (parent, invite recipient) / Mila (student, key MILA): Wed 16:30-17:30 (hold) — already reserved. (Source: D1 hold-MILA-3-1630 Wed 16:30-17:30; server/booking.js DEFAULT_HOLDS line 28; server/students.js MILA=מילא. "Shir" is only a test name in scripts/test-booking.mjs, not prod data.)
- Shiran (parent, invite recipient) / Mia Sh. (student, key MIA_SHIRAN, מיה ש.): Thu 16:30-17:30 (hold) — already reserved. (Source: D1 hold-MIA_SHIRAN-4-1630 Thu 16:30-17:30; server/booking.js DEFAULT_HOLDS line 29.)
- Hofit (Gefen, Barry, Shaked): Fri 10:00-13:00 (family window) — already reserved.
- Sela (MIA): reconnect, no fixed hour, no phone — not reminded until phone provided.

Draft wording (Hebrew, fixed-hour family):
"היי [שם], תזכורת עדינה לגבי השיעור של [תלמיד/ה].
יש לכם כבר שעה קבועה: [יום] [שעה].
היא שמורה לכם. הקישור הזה הוא רק אם תרצו לשנות שעה השבוע או להוסיף שיעור.
אפשר: להשאיר כמו שהוא / לשנות השבוע / להוסיף שיעור.
בלי לחץ. ברגע ששעה נבחרת, היא נתפסת."

Rules used:
- Hour is told as already reserved (up front).
- Link is only for keep/change/add.
- No other family's closed hour is offered.

## 3. What must happen before reminders can work
- Deploy commit efcaa52 (server/app.js only) to Cloudflare Pages so booking links (confirm/book/cancel) respond instead of 404.
- Set env WHATSAPP_AUTOSEND_SECRET (name only; value set by Aviv) and complete QR pairing.
- Approve reminder send decision (channel: WhatsApp, 15 contacts).
- Provide Sela phone number if she should be reminded.

## 4. Approval needed from Aviv
1. Deploy efcaa52 (yes/no).
2. Send reminders to 15 phone contacts before 20:42 today (yes/no + channel).
3. Sela contact path (phone or skip).
4. Calendar OAuth (needed for calendar events; not blocking reminders).

## 5. Proof sends=0
- D1: 0 bookings, 0 responses, 0 notifications, 0 reminder batches, 0 views.
- No WhatsApp send action run. Reminder is DRAFT only in this file. No deploy/push/merge.