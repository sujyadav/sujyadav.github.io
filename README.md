# Sujeet Yadav — portfolio

A one-page portfolio built around one idea: **I break in with permission, then I build what catches me.**

- **Hero:** a 3D clear cutaway pin-tumbler lock. It sways on its own and picks itself when idle. Hover the pins and the pick sets them one by one; when all five are set the plug turns and a detection log line fires (`ALERT T1110 …`). Tap or the "pick it for me" button does the same on touch and keyboard.
- **Case files:** each project shows its summary, result and evidence without a click (OWASP-mapped findings, a simplified Splunk rule with its validation log, a kill chain, research threads). "How I did it" expands the method.
- **Finale:** the ID badge on the yellow lanyard ("If found, hire me."), drag it and click to flip it. Small email with a copy button.
- **Palette:** gunmetal bench, ivory type, brass for the attack side and actions, oxidised teal for detection. Yellow only on the strap and badge.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
npm run type-check
```

Needs Node 20 or newer.

## Where to edit things

| You want to change… | Edit |
|---|---|
| Any text, project, date, link | `src/content.ts` (all content lives here) |
| GitHub, write-ups, résumé buttons | `src/content.ts` → `profile.links.github`, `profile.links.writeups`, `profile.resume`. Buttons appear only once you fill them in. |
| Colours, fonts, spacing tokens | `src/app/globals.css` (`@theme` block) |
| Page layout and section order | `src/app/page.tsx` |
| The 3D lock | `src/components/LockScene.tsx` |
| The badge artwork | `design/badge/*.html` → re-screenshot into `public/badge-*.webp` (see `design/badge/README.md`) |
| Design rules for future changes | `DESIGN.md`, `PRODUCT.md` |

## Before you deploy

1. Confirm the `TODO` in `src/content.ts` (company spelling) and set your real domain in `src/app/layout.tsx`, `robots.ts` and `sitemap.ts`.
2. Add `public/resume.pdf` and set `resume: '/resume.pdf'`; add your GitHub and write-up links.
3. Deploy on Vercel: import the folder, no settings needed.
4. Check speed in your own Chrome (DevTools → Lighthouse). Headless test machines draw 3D on the CPU and report it as much slower than a real GPU does.

## Impeccable

The Impeccable design skill is installed in `.claude/skills/impeccable` with its agents in `.claude/agents`. In Claude Code you can run `/impeccable critique`, `/impeccable audit`, `/impeccable polish` and the rest. Reports from this redesign are in `.impeccable/` (critique, audit, the direction brief in `surfaces/`, and review screenshots).

## Stack

Next.js 16, React 19, Tailwind CSS 4, three.js. Fonts are Archivo (variable width) and JetBrains Mono, self-hosted from `src/fonts` under the SIL Open Font License.

## How the 3D behaves

- Both 3D scenes load after the page is ready (three.js stays out of the first load), pause when off-screen or in a background tab, and turn into still images under reduced motion. The lock throttles its idle sway to ~30 fps; the badge stops rendering once it stops swinging.
- Without WebGL, the lock becomes a line drawing and the badge a still image.
- Both are hidden from screen readers; everything they show is also in the page text.

## Credits

Badge physics adapted from [React Bits](https://reactbits.dev) Lanyard by David Haz (MIT + Commons Clause: fine to use in this site, don't resell the component). Impeccable by Paul Bakaus (Apache 2.0).
