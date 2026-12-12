# SelfEng landing (selfeng.uz)

Static Astro 7 site with React islands. Product context and audience: `PRODUCT.md`.

## Run

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # static output in dist/
bun run test     # node --test tests/*.test.mjs
```

Deploy: selfeng.uz runs in Coolify (app `selfeng-landing`), which redeploys on every push to `main`. The app must use the **Dockerfile** build pack: `Dockerfile` runs the tests and the build, `nginx.conf` serves `dist/`. With the old static build pack (repo root as the site) this branch has no `index.html` to serve, so switch the build pack before merging to `main`.

Try the production image: `docker build -t selfeng-landing . && docker run --rm -p 8080:80 selfeng-landing`.

## Where things live

| Path | What |
| --- | --- |
| `src/pages/index.astro` | Page: Hero → Path (4 stages) → Final (9 skills + lead form), sticky bar, form sheet, snow |
| `src/data/content.js` | All copy for stages and skills: edit text here, not in components |
| `src/lib/lead.js` | Lead endpoint, Telegram links, analytics (Meta Pixel, Buzzi Stats, visit counter) |
| `src/components/*.astro` | Static sections; `*.jsx` are interactive islands |
| `src/components/ui/`, `kokonutui/` | Components copied from shadcn registries (magicui, cult-ui, kokonutui), lightly adapted |
| `src/styles/global.css` | Tailwind 4 theme tokens (brand colours, shadcn token mapping) and the few keyframes |
| `public/icons/` | Microsoft Fluent Emoji 3D icons (MIT, see its README) |
| `lead-proxy/`, `visit-counter/` | Cloudflare Workers used by the page |

## Libraries doing the heavy lifting

Motion (stage animations), Base UI (tabs, drawer), Maskito (phone mask), canvas-confetti (after a lead), rough-notation via magicui Highlighter, `@wojcieh/snow-drift` (falling snow that settles on the skill icons).

Snow: `src/components/Snow.jsx` mounts `<snow-drift>` once for the page. Snow settles only on elements marked `data-snow-surface`: in `Skills.jsx` each icon has one sized to its top face (`SHELF`, in % of the icon). A tap on a skill calls `triggerAvalanche` for that icon. Remove `<Snow />` from `index.astro` to switch the season off.

## Careful

- The forms post **real leads** to `CONFIG.leadEndpoint`. In local tests, mock that request and block analytics.
- Check 390 / 768 / 1440 px widths and `prefers-reduced-motion` before shipping visual changes; most visitors come from Instagram on Android.
