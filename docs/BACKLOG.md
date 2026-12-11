# Backlog: funnel and attribution

Found in the 2026-12-08 funnel research. Parked by the owner (2026-12-08): the redesign does UI/UX first; these come after. Ordered by impact.

| # | Item | Why | Needs |
| --- | --- | --- | --- |
| 1 | Replace the JS auto-redirect to `t.me` after the free-lesson submit with a "Qabul qilindi" screen and a tapped "Telegramda ochish" button (`start=<lead id>`, Android `intent://` link, iOS hint "⋯ → Brauzerda ochish"). | In Instagram's in-app browser on iPhone a script redirect never opens the Telegram app; the visitor lands on the t.me web page and the Pixel `Lead` request can be cut off. | Post-lead promise copy from the owner (call or bot, how fast). |
| 2 | Send `utm_*`, `fbclid` → `fbc`, `_fbp` → `fbp` and `event_id` (= `submissionId`) with every lead; fire `fbq('track','Lead',{}, {eventID})` with the same id. | Meta cannot see which ad brought a real lead, so it optimises for cheap clicks. | `selfeng.uz/landing-leads` must store the new fields. |
| 3 | Server-side Conversions API `Lead` (deduplicated by `event_id`), later a CRM "Purchase" event. | Browser-only Pixel loses events (ITP, in-app browsers, blockers). | Meta access token set by the owner; owner of the lead server. |
| 4 | Bot reads `start=<lead id>` (click data stored server-side under a short token: `fbclid` is longer than the 64-char `start` limit). | The bot knows who arrived and from which ad. | Bot code owner. |
| 5 | Price framing "oyiga ~73 300 so'm (yiliga 880 000)". | Offline competitors charge 700 000–1 140 000 so'm per month. | Owner approval of the copy. |
| 6 | A/B tests: phone-only form, "Telegram bilan davom etish" (Telegram Login with `phone` scope), 3-question level quiz. | Competitors open with a free test; quiz forms convert better in published tests (not verified locally). | Traffic; real-device test of Telegram Login inside Instagram. |
| 7 | For the ads team: website + "Higher intent" Instant Form in one campaign. | Meta reports 14–24% lower CPL for the mix (2025). | Targetologist. |

Unverified: Telegram hand-off inside Instagram on a real iPhone and Android. Two-minute owner test: send yourself the selfeng.uz link in an Instagram DM, open it, sign up as "TEST", see whether the Telegram app opens.
