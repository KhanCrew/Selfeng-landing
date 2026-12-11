# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 + React islands (Tailwind 4, Base UI, Maskito), built by the Pages workflow and deployed from `main` (`selfeng.uz`). Lead proxy and visit counter are Cloudflare Workers (`lead-proxy/`, `visit-counter/`).
Decided 2026-12-07 by the owner: move to Astro with React islands so the shared UI libraries (shadcn registries, Motion, NumberFlow, animated icons) can be used while the page stays static-first. The Pages workflow gains a build step.

## Users

Young people aged 16–25 in Uzbekistan (students, school leavers), Uzbek-speaking, who arrive on a phone from Meta (Instagram / Facebook) ads. Most start English from zero or near zero. They decide in seconds whether the course looks worth their time.

## Product Purpose

SelfEng is a video course of General English from zero to B2 by teacher Bekzod Botirov. The landing turns an ad visitor into a lead: the main action is **BEPUL DARS** (name + phone, then the visitor is sent to the Telegram bot `@SelfEnguzbot` for the free lesson); the second is **Ma’lumot olish** (name + phone for a consultation). Success = free-lesson leads sent.

## Positioning

One teacher's complete, structured path (A1 → B2) in 680+ video lessons, for a year at a fixed price, learned at the student's own pace instead of a group course.

## Operating Context

Visitors come from an ad, on a phone, often on LTE, in the Uzbek language (Latin script with ‘ ’ in o‘, g‘). Skill names stay in English (Grammar, Speaking, Listening, Reading, Writing, Vocabulary, Phrasal verbs, Idioms, Collocations). Leads go through `CONFIG.leadEndpoint`; analytics are Meta Pixel `Lead`, Buzzi Stats form events and the visit counter, and must keep working.

## Capabilities and Constraints

- Facts the page states: 12 yil tajriba, 680+ videodars, A1 → B2 General English, 880 000 so‘m for 1 year, intro video 6:00 (YouTube `jkKgSbUv1E4`).
- 4 stages: Foundation (0 → A1), Building (A1 → A2), Fluency (A2 → B1), Confidence (B1 → B2).
- 9 skill areas listed above.
- Page structure to keep (owner, 2026-12-07): logo → headline with skill chips → intro video → stats + price + two CTAs → 4 stages → 9 skills → price + form.
- Must stay fast on a phone over LTE: the first viewport cannot wait on heavy JS.

## Brand Commitments

- Nunito is the binding typeface (owner, 2026-12-07). Everything else in the look (colors, button style, layout) may change.
- Name: SelfEng; teacher: Bekzod Botirov.

## Evidence on Hand

- Teacher photo `src/assets/bekzod.jpg`, intro poster `src/assets/intro-poster*.webp`, logo `src/assets/selfeng-logo-header.webp`; 3D emoji in `public/emoji/` (Fluent Emoji, MIT). Platform screenshots `assets/photos/Video screenshot 1–6.png` stay out of the page (owner, 2026-12-08).
- Robot images in `assets/photos/` carry stock watermarks: not usable.
- No testimonials, student counts, ratings or results data exist: never invent them.

## Product Principles

- The free lesson is the door: every screen leads to it in one tap.
- Show the path, not promises: stages, levels and lessons are visible facts.
- The teacher is the product: a real face and voice beat decoration.
- Respect the phone: fast, thumb-reachable, readable at a glance.

## Accessibility & Inclusion

Honor `prefers-reduced-motion`; keyboard focus and `Escape` on dialogs; readable contrast on low-brightness phone screens.
