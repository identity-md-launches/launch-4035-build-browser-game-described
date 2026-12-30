# Moss: design and validation

## Overview

Moss is a calm, five-minute 3D game. You are a patch of moss on an old dry-stone wall, from dawn to dusk. The wall fills the view and the interface stays at its edges: one line saying what to do, one bar, two numbers, an arc for the day, and small round signs for the next drip and the snail.

Two systems meet on screen:

- **The kit's screens and read-outs** (title, pause, settings, controls, end, touch buttons) are in the protected `src/platform/shell.css` and `src/platform/kit/kit.ts`. The game only gives them words and three theme colours.
- **The world and its overlay** are in `src/game`. The overlay is drawn in `src/game/overlay.ts`.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | the rules of the day, camera, read-outs, `gameDefinition` |
| `wall.ts` | the wall's shape and stones, and the `(x, v)` places everything uses |
| `moss.ts` | the growth field, the wall shader, the tufts |
| `heart.ts`, `snail.ts`, `flowers.ts`, `life.ts` | the player, the snail and its shelter, flowers, butterflies, fireflies and old things to find |
| `water.ts`, `sky.ts`, `garden.ts` | drips, dew, rain and sparks; the day's light; everything around the wall |
| `textures.ts`, `sound.ts`, `util.ts` | painted textures, all sound, shared maths |

## Colors

Theme colours, set in `gameDefinition.theme` (`src/game/index.ts`):

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#c3dc6e` | water bar, objective rule, tagline dot, Bloom button edge |
| `--ink` | `#f4f1e2` | read-out text over the world |
| `--surface` | `#141c12` | kit surface tint |

Panel colours belong to the kit (`src/platform/shell.css`): text `--t-ink` #232220, quiet text `--t-mute` #6b6862, button fill `--t-card` #f8f7f4, line `--t-line` #dcdad4.

Overlay colours (`overlay.ts`): sign backing `rgba(14, 24, 12, 0.72)`, active sign and tending ring `#d8f08a`, drip `#a9dcf5`, snail `#f0c98c`, sun `#ffe39a` turning `#ffb27a` near dusk, showers `rgba(150, 205, 240, 0.95)`.

World light comes from the `HOURS` table in `sky.ts`: seven keyed hours of zenith, horizon, sun and fill colour. Change the mood there and not in single materials. The moss runs from olive (thin) to deep green (lush) to lime (new growth); lime is kept for what is new and for the player.

## Typography

The game adds no type. The kit uses Rubik, carried inside its own stylesheet, with a system sans-serif fallback. Panels: title `clamp(34px, 5.4vw, 58px)` at 800, headings `clamp(26px, 3.4vw, 34px)` at 800, body 15px at 1.5 with a 46ch measure, labels 13px. Counter figures are 26px with tabular numbers. The overlay draws signs, never words.

## Layout

The overlay takes every position from `kit.hud.layout()`, each frame.

| Shape | When | Day arc | Camera |
| --- | --- | --- | --- |
| `wide` | desktop, tablet | centre of the top row, moved under a long objective | 48 degree view, 7.4 back |
| `upright` | 600 wide or less, taller than wide | top of the free area | 62 degree view, 8.4 back |
| `short` | landscape, 500 tall or less | top of the free area | 48 degree view, 7.4 back |

Signs are kept 32px inside the free area and below the day arc. One that is off screen moves to the edge with an arrow. Two signs never share a place. If the free area is under 80 by 60, nothing is drawn. Behind menus on a view wider than 1.1 to 1, the camera slides so that the panel does not cover the player.

## Elevation & Depth

Depth is real: one sun with shadows, a sky fill, fog, one generated environment, and a light bloom (off at Low). Overlay signs are flat with a dark backing. The kit's panel has its own shadow.

## Shapes

Signs are 15px circles with a 2px ring, and the shape inside (drop or spiral) carries the meaning, not the colour alone. In the world, edges are round and worn; the only hard shapes are the piers, the cottage and the key.

## Components

- **Sign** (`drawSign`): kinds `drip` and `snail`; `strong` marks what matters now.
- **Day arc** (`drawDay`): the sun's place, with coming showers in blue.
- **Tending ring** (`OverlayState.ring`): fills over two seconds while a shelter grows.
- **Notice** (`kit.hud.say`): one short sentence, 4 to 7 seconds.
- **Water bead** (`waterBead` in `textures.ts`): the one material for dew, pools and held water.
- **Leaves** use `LEAF_NORMAL` from `moss.ts`, so they are lit alike on both sides.

Actions are Bloom (`primary`) and Tend (`use`), named the same in buttons, prompts and help.

## Do's and Don'ts

- Place things on the wall by `(x, v)` through `Wall.stoneAt` or `Wall.restAt`, never by world position.
- Keep every surface lit, textured and rough in its own way.
- Keep moving effects behind `kit.reducedMotion`, and counts behind `DENSITY` in `util.ts`.
- Do not add a way to fail, a countdown, or a warning sound.
- To add a thing to do: give it a place in `(x, v)`, a sign kind if it must be found, one notice, one sound, and one key in `snapshot().stats`.

---

## Validation

### Scope and choices

Stage 1 of 3: the world and the core loop. Reviewed: title, play, pause, settings, controls and end screens.

- Outside `src/game`, only this file and `dist/` were added. `README.md` and the root `index.html` are unchanged: the job allows no other edits, and the README already covers install, preview (`npm run dev`) and rebuild (`npm run build`).
- The root `index.html` has only a placeholder title. The favicon, description and `og:` tags were therefore added to `dist/index.html` after the build. **A rebuild removes them.** `og:image` is an inline SVG because the job allows no image files; most link previews ignore inline images, so a real preview card needs a hosted picture.

### Checks run

Browser checks used Chromium headless with software WebGL (no graphics card).

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passed, 15 files clean |
| `npx tsc --noEmit` | no errors |
| Full day, scripted keys | ends at dusk on the end screen; 7 of 7 drips, 3 of 3 shelters, 5 of 5 old things; progress and score never fell; health 1 throughout; Play again starts from zero |
| Full day, no input | ends the same way, `won: true`; 48 flowers opened by themselves |
| Touch at 390 by 844 | stick moves, drag turns, Bloom sets buds, pause and resume work, no sideways scroll |
| Controller (simulated) | stick moves, right stick turns, right trigger blooms, X tends |
| Production bundle, real time | plays, pauses, returns to title; sound measured at the output; no console errors or failed requests |
| Design probe (`taste.mjs`) | 15 of 16; `chrome` fails on the kit panel's border and shadow |

Full-day, touch and controller runs used a scratch build with a hook that steps time faster; the game code was otherwise the same. The production run and the probe used the real bundle with WebGL draw calls silenced, because software drawing was too slow for them. Pictures were checked separately on the scratch build at 390x844, 640x360, 800x450, 900x520 and 960x540, at dawn, rain, noon, afternoon and dusk.

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked | Kit controls are real buttons with labels and focus rings; notices use `role="status"`; reduced motion is honoured. No screen reader was used. |
| Layout | Checked | Three shapes seen in pictures; 320, 390 and 1440 measured by the probe. |
| Writing | Checked | One name per action; prompts name the key or button of the device in use. |
| Typography | Checked | Kit type only; end-screen lines shortened to stop wrapping. |
| Colors | Partly checked | Panel text passed the probe. Read-outs over the moving world were not measured. |
| UI | Checked | Signs, ring and arc keep clear of kit pieces in the pictures taken. |

Findings fixed:

- **High**, `src/game/index.ts:388`: turning the camera far round beside the slump put the wall in front of the player. The view now lifts and turns back.
- **Medium**, `src/game/index.ts:206`: the player always moved at moss speed, so the wall was crossed in under a minute.
- **Medium**, `src/game/index.ts:178`: switching to Low did not thin grass or moss. It now does at the start of a day.
- **Low**, `src/game/index.ts:441`: long result lines wrapped on small screens.
- **Low**, `src/game/index.ts:544`: the menu panel covered the player.

Left open, both in protected kit files: the panel's border with shadow, and `user-scalable=no` in the root `index.html`, which limits page zoom.

### Limits

- **Frame rate on a real graphics card was not measured.** The scene draws about 0.9 to 1.2 million triangles and 175 to 300 calls at Medium and High, shadows included. The 30 frames a second target still needs a check on a laptop.
- No physical phone, controller or screen reader was used, and nobody listened to the sound.
- A player who heads straight for every drip finishes them in the first quarter of the day. The later stages can add more to do in the afternoon.
