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
| Dawn, 6:00 | low peach sun, mist in the lane, then shafts of light as it lifts | birdsong; the morning's six lessons |
| Morning, 9:20 | first shower, then a rainbow | butterflies once it is dry |
| Noon, 11:40 | high white sun | a lizard on the coping; the snail wants shade |
| Afternoon, 14:30 | seed fluff, then heavy rain and far thunder | the toad; the snail wants cover |
| Evening, 17:30 | gold light and shafts, a last light shower | swallows, seen and heard; this hour is behind the title |
| Dusk, 19:30 | stars, half moon, lit cottage window | glowing petals, fireflies on the flowers, crickets, an owl; the view draws back |

Two systems meet on screen:

- **The kit's screens and read-outs** (title, pause, settings, controls, end, touch buttons) are in the protected `src/platform/shell.css` and `src/platform/kit/kit.ts`. The game only gives them words and three theme colours.
- **The world and its overlay** are in `src/game`. The overlay is drawn in `src/game/overlay.ts`.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | the rules of the day, camera, read-outs, `gameDefinition` |
| `guide.ts` | the aims, the lessons and objective line, the queue of notices |
| `spores.ts` | stalks, gathering, the target ring, spores in flight |
| `hollows.ts`, `guests.ts` | the three hollows and their lining; the bee, the wren and the toad |
| `hours.ts` | mist, shafts of light, lizard, motes and fluff, swallows, and the clock |
| `wall.ts` | the wall's shape and stones, and the `(x, v)` places everything uses |
| `moss.ts` | the growth field, the wall shader, the tufts, the rings of light (`Ripples`) |
| `heart.ts`, `snail.ts`, `flowers.ts`, `life.ts` | the player, the snail and its shelter, flowers, butterflies, fireflies and old things to find |
| `water.ts`, `sky.ts`, `garden.ts` | drips and their roots, dew, rain and sparks; the day's light and what surfaces reflect (`Surroundings`); everything around the wall |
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

World light comes from the `HOURS` table in `sky.ts`: seven keyed hours of zenith, horizon, sun and fill colour. Change the mood there and not in single materials. Zenith and horizon are deepened a little in `deepen`, because film tone mapping pales them. The moss runs from olive (thin) to deep green (lush) to lime (new growth), in broad drifts that lean to gold or to blue (`patchTone` in `moss.ts`); lime is kept for what is new and for the player. Warm gold is kept for spores and for thanks: gathering, landing, guests and aims all spark gold.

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

Depth is real. In order of what does the work:

- **One sun** with a shadow map (2048 at High, 1024 at Medium, none at Low), drawn every other frame, and a sky fill that rises in rain and at dusk so that nothing goes black.
- **Reflections of the hour**: `Surroundings` photographs the game's own sky into `scene.environment` every 6 seconds (16 at Low) and whenever the cloud changes, so water, shell and puddles turn gold and then blue with the evening.
- **Air**: fog that thickens at dawn and in rain, mist sprites in the colour of the fog, and shafts of light when the sun is low but not on the horizon.
- **Contact**: the ground darkens where it meets the wall, and soft patches lie under hedges, trees, ferns and the cottage, which are outside the shadow map or thin in it.
- **Finish**, off at Low: bloom (strength 0.26, threshold 1.05), then one grading pass with a light vignette, a cooler tone in rain and at dusk, and fine grain against banding.

Overlay signs are flat with a dark backing. The kit's panel has its own shadow.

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
- **Stone** is painted from three sides in the wall shader, so it never smears down a deep joint.
- **Tuft** (`tuftGeometry`): narrow four-point leaves, two triangles each; 14 to a tuft on the wall, 11 on the player.
- **Coat** (`coat` in `guests.ts`): short fur for the bee, feathers for the wren.
- **Leaves** use `LEAF_NORMAL` from `moss.ts`, so they are lit alike on both sides.

Actions are Bloom (`primary`), Spores (`secondary`) and Tend (`use`), named the same in buttons, prompts and help.

## Sound

All of it is made in `sound.ts` and meets in one soft limiter before the kit's output.

| Layer | What changes it |
| --- | --- |
| Air, leaves, rain (high and low bands), patter on stone | the weather |
| Running water, placed left or right | how near the closest drip or the toad's pool is; louder once a drip has been reached |
| Birds, swallows, crickets, owl, thunder, the bee's hum | the hour, the rain, the guests |
| Four-voice pad | one round of chords for fair weather, one for rain, one for evening; opens as the wall greens |
| Plucked tune | a phrase of four to six notes said two or three times, then a rest; a second voice joins at 30% green |
| Twenty short notes (`Note`) | one for every event of play |

## Do's and Don'ts

- Place things on the wall by `(x, v)` through `Wall.stoneAt` or `Wall.restAt`, never by world position.
- Keep every surface lit, textured and rough in its own way.
- Keep moving effects behind `kit.reducedMotion`, and counts behind `DENSITY` in `util.ts`.
- Do not add a way to fail, a countdown, or a warning sound.
- To add a thing to do: give it a place in `(x, v)`, a sign kind if it must be found, one notice, one sound, and one key in `snapshot().stats`.

---

## Validation

### Scope and choices

Stage 3 of 3: finish. Reviewed: title, play, pause, settings, controls and end screens.

- Outside `src/game`, only this file and `dist/` changed. `README.md` already covers install (`npm install`), preview (`npm run dev`) and rebuild (`npm run build`), and the job allows no other edits, so results are recorded here.
- The root `index.html` is protected and has only a placeholder title. The title, favicon, description and `og:` tags were added to `dist/index.html` after the build. **A rebuild removes them.** `og:image` is an inline SVG because the job allows no image files; most link previews ignore inline images.

### Checks run

Chromium 131, headless, with software WebGL (no graphics card), on the finished export. A scratch script, not delivered, stepped the page's own frames at 50 ms, so a day could be played quickly; the game code was not altered. For Low, Medium and reduced motion the saved default was changed as the page loaded.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passed, 20 files clean; a second build gave identical assets |
| `npx tsc --noEmit` | no errors |
| Full days, scripted keyboard player, at High, Medium and Low | all end at 21:00 with `won: true`; 4 or 5 of 5 aims; in the days where it was watched, score and progress never fell |
| Sheltering the snail at noon, in the heavy rain and at bedtime | 3 of 3; that day met all 5 aims |
| Play again | starts from zero |
| Mouse | left button sets buds, drag turns the view |
| Touch, 390x844 | stick, Tend and Bloom act. Spores was pressed with none in hand, so sending one by touch was not seen in this stage. Pause, Quit to title, Settings, Controls and a change of quality in both directions work |
| Controller, simulated through the browser's gamepad interface | left stick, X, both triggers and Start did what the controls screen says |
| Network | only the page's own script and stylesheet; no console errors |
| Text shown to the player | no price, shop, link or "coming soon" wording |
| Sound | sound at the output throughout, loudest level 0.24 RMS; nobody listened to it |
| Design probe (`taste.mjs`), WebGL drawing silenced | 15 of 16; `chrome` fails on the border and shadow of the kit's own panel. Run one build before the last, which changed only the light behind the title and one texture |

Pictures were looked at from dawn to dusk at 1280x720 and 844x390 (High and Low) and 390x844 (Medium and High).

### Better Interface review

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked | Kit controls are real buttons with labels; notices use `role="status"`; aims are told apart by picture, tick and count, not colour alone; reduced motion stills the shafts of light and the bobbing, and fades the rings. No screen reader was used, and the aims drawn on the canvas are not exposed to one (their total is, as a counter). |
| Layout | Checked | Three shapes seen in pictures; 320, 390 and 1440 measured by the probe. Panels fit 390 wide with no sideways scroll. |
| Writing | Checked | The briefing now says who you are and names all that the day asks. One name per action in buttons, prompts and help. |
| Typography | Checked | Two overlay sizes; the aims list keeps room for its largest figures. |
| Colors | Partly checked | The probe's contrast check passes on the menus. Aim text on its backing over pure white was computed at 6.4:1 in stage 2 and is unchanged. Kit read-outs over the moving world were not measured. |
| UI | Checked | Signs, ring, arc and aims keep clear of the kit's pieces in every picture taken. |

Findings fixed:

- **High**, `src/game/sky.ts:155`: every surface reflected one fixed noon sky all day, which left puddles black at dusk.
- **High**, `src/game/sky.ts:19`: dusk and the end screen were too dark and brown to read.
- **Medium**, `src/game/moss.ts:253`: stone texture smeared down the sides of deep joints.
- **Medium**, `src/game/moss.ts:293`: tufts were broad and star-shaped, and read as succulents, not moss.
- **Medium**, `src/game/hours.ts:159`: evening mist crossed the view as a hard white band.
- **Medium**, `src/game/water.ts:113`: roots at the drips stood off the wall like spider legs.
- **Medium**, `src/game/index.ts:810`: the briefing did not say that you are the moss, or mention the snail.
- **Low**, `src/game/sky.ts:64`: the sky had different colours at Low, because its shader skipped tone mapping.
- **Low**, `src/game/guests.ts:38`: the bee and wren had smooth, plastic surfaces.
- **Low**, `src/game/garden.ts:142`: the ground texture was stretched, and the wall met it with no shade.
- **Low**, `src/game/sound.ts:31`: many notes at once had nothing to hold their level.

Left open, both in protected kit files: the panel's border with shadow, and `user-scalable=no` in the root `index.html`, which limits page zoom.

### Limits

- **Frame rate on a real graphics card was not measured**, so the target of 30 frames a second at 1280 by 720 is not confirmed. In the pictures at that size and High, a frame drew 0.9 to 1.4 million triangles in 155 to 370 calls; 0.5 to 0.6 million at Low. A frame takes about 3.5 ms of script here. To keep the cost down, shadows are drawn every other frame, grass is cut into lengths that can be skipped, and distant hedges are simpler. The kit also lowers the resolution by itself if a machine falls behind.
- The day is six minutes of play. The kit counts at most a twentieth of a second a frame, so below 20 frames a second it lasts longer by the clock.
- No physical phone, controller or screen reader was used.
