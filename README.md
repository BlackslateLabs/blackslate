# blackslate

The site at [blackslate.me](https://blackslate.me): Blackslate Labs' work, drawn on a chalkboard.

Vite + React + TypeScript + Tailwind v4, GSAP (ScrollTrigger, DrawSVG) and Lenis for motion. Sound is generated in the browser with Web Audio; there are no audio files.

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # typecheck + production build
npm run lint     # oxlint
```

Deployed on Vercel. `vercel.json` rewrites every path to `index.html` so client routes (`/projects/ldgb`, `/about`) load directly.

## Adding a project

1. Add an entry to `src/data/projects.ts`: tagline, links, highlights, stack, demo video id, gallery screenshots. The project page at `/projects/<slug>` is built from it.
2. For a scroll scene on the home page, add a component in `src/components/scenes/` (copy `CgsScene.tsx` as a starting point) and register it in `SCENES` in `src/pages/Home.tsx`. A project with no scene still gets its page.
3. Put media in `public/projects/<slug>/`.

## Where things are

| | |
|---|---|
| `src/components/Hero.tsx` | the gate, the logo-draw intro, the drawable board |
| `src/components/scenes/` | pinned scroll scenes; `useScene` scrubs a timeline and scratches while it draws |
| `src/lib/chalkAudio.ts` | scratch, tap and eraser sounds, plus the persisted mute |
| `src/lib/dust.ts` | the full-screen chalk dust canvas |
| `src/lib/intro.ts` | intro phase and "wipe clean, start again" replay |
| `src/components/ChalkFilter.tsx` | the SVG filter behind the `.chalk` class |
| `src/index.css` | colours, fonts, grain |

## Notes

- The intro plays on every load of the home page. Browsers only allow sound after a click or tap, so the intro waits behind "click to begin".
- With `prefers-reduced-motion`, the intro and scenes skip straight to their finished state.
- On touch devices, drawing on the hero is behind a "draw" toggle so the page can still scroll.
