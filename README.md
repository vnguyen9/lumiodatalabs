# Lumio Data Labs

A single-page holding site. Next.js 16 (App Router) + TypeScript, no CSS framework —
the page is bespoke enough that plain CSS Modules were less friction than utilities.

## The idea

A field of data marks fills the screen, but it sits in the dark. The cursor is a
tungsten lamp: only what falls inside its throw becomes legible, and marks lit at
the same moment wire themselves together into a small graph. Stealth is the
mechanic, not just the copy.

The whole effect is one `<canvas>` in [`src/components/LightField.tsx`](src/components/LightField.tsx) —
no animation library, no WebGL.

## Run it

```bash
npm run dev
```

## Deploy to Vercel

Push to GitHub, then import the repo at [vercel.com/new](https://vercel.com/new).
Vercel detects Next.js on its own — no build configuration and no environment
variables are needed.

After adding the domain, update `SITE` in [`src/app/layout.tsx`](src/app/layout.tsx)
if it is anything other than `https://lumiodatalabs.com`. That constant is what
the Open Graph tags and the share-card URL resolve against.

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | All the copy on the site |
| `src/app/page.module.css` | Layout, type scale, load sequence |
| `src/components/LightField.tsx` | The cursor lamp and the data field |
| `src/app/globals.css` | Palette and shared tokens |
| `src/app/layout.tsx` | Fonts and metadata |
| `src/app/opengraph-image.tsx` | Generated 1200×630 share card |
| `src/app/icon.tsx` | Generated favicon |

## Tuning the effect

The knobs are all at the top of `LightField.tsx` and in the `draw` loop:

- `GAP` — spacing of the data field. Lower is denser and costs more per frame.
- `radius` — how far the lamp throws. Set in `measure()`, relative to viewport.
- `LINK_DIST_SQ` — how close two lit marks must be before they wire together.
- The `glow` gradient stops — the colour and falloff of the light itself.

## Accessibility and fallbacks

- `prefers-reduced-motion` removes the load sequence, the idle drift and the
  easing; the lamp still follows the pointer directly.
- Touch devices and any pointer-less visit get a slow idle drift instead, and
  keep their native cursor.
- Rendering pauses while the tab is hidden.

## Typefaces

Newsreader (display), IBM Plex Sans (body), IBM Plex Mono (labels), all
self-hosted at build time by `next/font`.
