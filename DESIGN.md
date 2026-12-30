# Moss: design and validation

## Overview

Moss is a calm 3D game that lasts one six-minute day. You are a patch of moss on an old dry-stone wall, from dawn to dusk. The wall fills the view and the interface stays at its edges: one line saying what to do, two bars, four small figures, an arc for the day, the five aims, and up to three round signs for what is near.

### The day

| Thing to do | What it takes | What it feeds |
| --- | --- | --- |
| Creep and drink | moving; touching a drip, dew or the toad's pool | water, and green that is quicker to creep over |
| Tend | holding Tend on moss, and water | spore stalks; two spores from each |
| Spores | one spore a press | a new cushion on bare stone, marked by a ring before it is sent |
| Bloom | water, or rain | buds, which open in rain, at the bee's visit, or in the evening dew |
| Line a hollow | holding Tend at it, or two spores into it | a guest: the bee opens buds in the dry, the wren carries spores, the toad keeps a pool |
| Shelter the snail | holding Tend beside it at noon, in the heavy rain and at dusk | score; as it follows, its trail thickens the moss |

The bee also needs five flowers open round its hollow. The toad comes with the afternoon rain or at dusk.

The five aims are in `GOALS` in `guide.ts`: 5 of 7 drips, 200 flowers, 3 guests, 2 of 3 shelters, 60% green. None is required. `DAY` in `index.ts` is 360 seconds and nothing changes it.

| Hours | Light and weather | What is about |
| --- | --- | --- |
| Dawn, 6:00 | low orange sun, mist in the lane, dew | birdsong; the morning's six lessons |
| Morning, 9:20 | first shower, then a rainbow | butterflies once it is dry |
| Noon, 11:40 | high white sun | a lizard on the coping; the snail wants shade |
| Afternoon, 14:30 | seed fluff, then heavy rain | the toad; the snail wants cover |
| Evening, 17:30 | gold light, a last light shower | swallows |
| Dusk, 19:30 | stars, half moon, lit cottage window | glowing petals, fireflies on the flowers, crickets; the view draws back |

Two systems meet on screen:

- **The kit's screens and read-outs** (title, pause, settings, controls, end, touch buttons) are in the protected `src/platform/shell.css` and `src/platform/kit/kit.ts`. The game only gives them words and three theme colours.
- **The world and its overlay** are in `src/game`. The overlay is drawn in `src/game/overlay.ts`.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | the rules of the day, camera, read-outs, `gameDefinition` |
| `guide.ts` | the aims, the lessons and objective line, the queue of notices |
| `spores.ts` | stalks, gathering, the target ring, spores in flight |
| `hollows.ts`, `guests.ts` | the three hollows and their lining; the bee, the wren and the toad |
| `hours.ts` | mist, lizard, fluff, swallows, and the clock |
| `wall.ts` | the wall's shape and stones, and the `(x, v)` places everything uses |
| `moss.ts` | the growth field, the wall shader, the tufts, the rings of light (`Ripples`) |
| `heart.ts`, `snail.ts`, `flowers.ts`, `life.ts` | the player, the snail and its shelter, flowers, butterflies, fireflies and old things to find |
| `water.ts`, `sky.ts`, `garden.ts` | drips, dew, rain and sparks; the day's light; everything around the wall |
| `textures.ts`, `sound.ts`, `util.ts` | painted textures, all sound, shared maths |

## Colors

Theme colours, set in `gameDefinition.theme` (`src/game/index.ts`):

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#c3dc6e` | meter bars, objective rule, tagline dot, Bloom button edge |
| `--ink` | `#f4f1e2` | read-out text over the world |
| `--surface` | `#141c12` | kit surface tint |

Panel colours belong to the kit (`src/platform/shell.css`): text `--t-ink` #232220, quiet text `--t-mute` #6b6862, button fill `--t-card` #f8f7f4, line `--t-line` #dcdad4.

Overlay colours (`overlay.ts`): backing `DARK` `rgba(14, 24, 12, 0.72)`, met aim, active sign and tending ring `LIME` `#d8f08a`, aim text `#f4f1e2`, hollow `#e8d6a6`, spores `#ffd27a`, flower `#f6c6dc`, drip `#a9dcf5`, snail `#f0c98c`, sun `#ffe39a` turning `#ffb27a` near dusk, showers `rgba(150, 205, 240, 0.95)`.

World light comes from the `HOURS` table in `sky.ts`: seven keyed hours of zenith, horizon, sun and fill colour. Change the mood there and not in single materials. The moss runs from olive (thin) to deep green (lush) to lime (new growth); lime is kept for what is new and for the player. Warm gold is kept for spores and for thanks: gathering, landing, guests and aims all spark gold.

## Typography

The game adds no type. The kit uses Rubik, carried inside its own stylesheet, with a system sans-serif fallback. Panels: title `clamp(34px, 5.4vw, 58px)` at 800, headings `clamp(26px, 3.4vw, 34px)` at 800, body 15px at 1.5 with a 46ch measure, labels 13px. Counter figures are 26px with tabular numbers. The overlay uses the same face: the aims are 14px at 500 in a wide view, and one 13px line on a phone.

## Layout

The overlay takes every position from `kit.hud.layout()`, each frame.

| Shape | When | Day arc | Aims | Camera |
| --- | --- | --- | --- | --- |
| `wide` | desktop, tablet | centre of the top row, left of the aims, moved under a long objective | a list with words and counts, top right | 48 degree view, 7.4 back |
| `upright` | 600 wide or less, taller than wide | top of the free area | five rounds under the arc | 62 degree view, 8.4 back |
| `short` | landscape, 500 tall or less | top of the free area | five rounds under the arc | 48 degree view, 7.4 back |

Signs are kept 32px inside the free area and below the day arc. One that is off screen moves to the edge with an arrow. Two signs never share a place or cover the aims: one with no room waits. If the free area is under 80 by 60, nothing is drawn. Behind menus on a view wider than 1.1 to 1, the camera slides so that the panel does not cover the player.

## Elevation & Depth

Depth is real: one sun with shadows, a sky fill, fog, one generated environment, and a light bloom (off at Low). Overlay signs are flat with a dark backing. The kit's panel has its own shadow.

## Shapes

Signs are 15px circles with a 2px ring, and the shape inside (drop or spiral) carries the meaning, not the colour alone. In the world, edges are round and worn; the only hard shapes are the piers, the cottage and the key.

## Components

- **Sign** (`drawSign`): kinds `drip`, `hollow`, `stalk` and `snail`, at most three; `strong` marks what the objective line is about.
- **Aim** (`drawAim`): a picture in a ring that fills, then a tick on lime. On a phone the words appear for four seconds when a count changes.
- **Ring of light** (`Ripples`): every action sends one out through the leaves. Faint with reduced motion.
- **Spring and glow** (`Heart.kick`): the player squashes, springs back and gives a breath of light; a refused action is a small shake.
- **Target ring** (`Spores.seek`): bare stone ahead and in view, or a hollow that wants lining.
- **Day arc** (`drawDay`): the sun's place, with coming showers in blue.
- **Tending ring** (`OverlayState.ring`): fills while a shelter grows, a hollow is lined or a stalk rises.
- **Notice** (`Voice.say`): one short sentence, 4 to 7 seconds, and each waits for the one before. Use it in place of `kit.hud.say`.
- **Water bead** (`waterBead` in `textures.ts`): the one material for dew, pools and held water.
- **Leaves** use `LEAF_NORMAL` from `moss.ts`, so they are lit alike on both sides.

Actions are Bloom (`primary`), Spores (`secondary`) and Tend (`use`), named the same in buttons, prompts and help.

## Do's and Don'ts

- Place things on the wall by `(x, v)` through `Wall.stoneAt` or `Wall.restAt`, never by world position.
- Keep every surface lit, textured and rough in its own way.
- Keep moving effects behind `kit.reducedMotion`, and counts behind `DENSITY` in `util.ts`.
- Do not add a way to fail, a countdown, or a warning sound.
- To add a thing to do: give it a place in `(x, v)`, a sign kind if it must be found, one notice, one sound, and one key in `snapshot().stats`.

---

## Validation

### Scope and choices

Stage 2 of 3: depth. Reviewed: title, play, pause, controls and end screens.

- Outside `src/game`, only this file and `dist/` changed. `README.md` already covers install, preview (`npm run dev`) and rebuild (`npm run build`), and the job allows no other edits.
- The root `index.html` is protected and has only a placeholder title. The title, favicon, description and `og:` tags were added to `dist/index.html` after the build. **A rebuild removes them.** `og:image` is an inline SVG because the job allows no image files; most link previews ignore inline images.

### Checks run

Browser checks used Chromium headless with software WebGL (no graphics card).

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passed, 20 files clean |
| `npx tsc --noEmit` | no errors |
| Full day, player who follows the aims | ends at 360 s, `won: true`; 5 of 5 aims, met at 65, 86, 106, 219 and 220 s; three guests; 3 of 3 shelters |
| Full day, random wanderer | ends at 360 s, `won: true`; 2 or 3 of 5 aims |
| Full day, no input | ends at 360 s, `won: true`; 0 of 5 aims, 30 flowers opened by themselves |
| In all of those | progress and score never fell; health stayed 1 |
| Play again | starts from zero |
| Keyboard | D, E, G, F, P and Resume each did what they say |
| Touch, 390x844 and 740x360 | stick, Tend, Spores and Bloom each did what they say; no sideways scroll |
| Sound | six hours of the day with all guests: level measured at the output, no errors; nobody listened |
| Finished export under a subpath, reduced motion on | plays, pauses, shows controls, returns to title; no console errors or failed requests |
| Design probe (`taste.mjs`) on the finished export | 15 of 16; `chrome` fails on the kit panel's border and shadow |

The full days, input and sound checks used a scratch build with a hook that steps time by hand; the game code was otherwise the same. The full days ran before one last change, to the backing colour of the aims. The probe and the export check silenced WebGL drawing, because software drawing is too slow for them. Pictures were checked separately at 390x844, 740x360, 800x450, 900x560 and 1280x720, from dawn to dusk, most of them at Low.

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked | Kit controls are real buttons with labels; notices use `role="status"`; aims are told apart by picture, tick and count, not colour alone; reduced motion fades the rings and stops the bobbing. No screen reader was used, and the aims drawn on the canvas are not exposed to one (their total is, as a counter). |
| Layout | Checked | Three shapes seen in pictures; 320, 390 and 1440 measured by the probe. |
| Writing | Checked | One name per action in buttons, prompts and help; prompts name the key or button of the device in use. |
| Typography | Checked | Two overlay sizes. The aims list keeps room for its largest figures, so it does not shift. |
| Colors | Partly checked | Aim text on its backing over pure white, the worst case, computes to 6.4:1, and 5.8:1 once met. Kit read-outs over the moving world were not measured. |
| UI | Checked | Signs, ring, arc and aims keep clear of the kit's pieces in the pictures taken. |

Findings fixed:

- **Medium**, `src/game/overlay.ts:276`: on a phone on its side, a sign that stepped away from another landed on the aim's words.
- **Medium**, `src/game/overlay.ts:144`: at 900 wide the day arc ran under the list of aims.
- **Medium**, `src/game/spores.ts:169`: on an upright phone a spore could be aimed at stone outside the view.
- **Medium**, `src/game/guide.ts:24`: four of the five aims could be met in the first quarter of the day.
- **Low**, `src/game/guide.ts:56`: a new notice wiped out the one before it.
- **Low**, `src/game/guide.ts:137`: long objective lines wrapped on phones.
- **Low**, `src/game/overlay.ts:105`: the first backing for the aims was too thin over a bright sky.

Left open, both in protected kit files: the panel's border with shadow, and `user-scalable=no` in the root `index.html`, which limits page zoom.

### Limits

- **Frame rate on a real graphics card was not measured.** The scene draws about 0.8 to 1.2 million triangles and 215 to 345 calls at Medium and High, shadows included. A step of play takes 1 to 3 ms of script here. The 30 frames a second target still needs a check on a laptop.
- The day is six minutes of play. The kit counts at most a twentieth of a second a frame, so below 20 frames a second it lasts longer by the clock.
- No physical phone or screen reader was used, and the controller was not tested in this stage.
