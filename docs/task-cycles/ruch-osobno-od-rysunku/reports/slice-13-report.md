# Report — slice 13

**Status:** done with concerns (one file outside *Change*, below)

## Commits and files (base d9e8e0d9)

- `73ed6812` fix: the mage's far hand and the bent elbow — `assets/sprites/mage-arms.png` (binary, 2 pixels), `src/browser/sim/data/figures.ts` (+3 −2)
- `ba8c4f88` feat: the trial — `src/browser/drawings/trial-movement.ts` (+200), `trial-thing.png` (new, 219 B, 40 × 20 px), `drawings-page.tsx` (+5 −1), `movement-rows.ts` (+22 −11, **outside *Change***), `tests/view/drawings-page.test.mjs` (+46)

## Adaptation: `src/browser/drawings/movement-rows.ts`

The plan expected the list to be able to name a picture of the page's own directory. It could not: each picture of a movement cell was loaded from `/sprites/…`, while the command puts `trial-thing.png` at `pictures/` (report of Slice 10). I taught the row of the trial to load its own things from the address their picture names as its file, as the backgrounds of a variant already do. Judged small: no other shape of the list or of the trial. Rejected: a file name `../pictures/…` that only the browser would resolve — a trick no reader would expect. Cost if wrong: these lines go with the trial.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/drawings-page.test.mjs`, before the code | 1 | the new case alone fails: "no row named ruch próbny" |
| the same, after | 0 | 12 pass |
| `npm test -- tests/view/scene-figure.test.mjs`, also after the last edit | 0 | 30 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 | 23 pass |
| `npm test --` drawings-unit, drawings-motion, scene-movement, icons (`tests/view/`) | 0 | 26, 16, 21, 51 pass |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 | 14 pass, 192 s |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npm run drawings -- --build-only` | 0 | `dist/drawings/pictures/trial-thing.png` is there |
| `slice-13-uses.mjs`, the one-time list of decision 8 | 0 | every drawing, turn and field used, 0 missing |
| `npx eslint`, `npx prettier --check` on the changed code · `npm run typecheck` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `git status --short assets/sprite-variants` | 0 | empty |
| `checkPng` on both changed pictures | 0 | pixels alone |
| search of `dist/public` and `dist/browser` for the trial | 1 | no hit in 389 files |

Not run: the full suite (CI). The last edit after most of these runs changed one comment in `figures.ts`; scene-figure and typecheck were run again after it.

**Own-work check.** Most likely unmet: "the thing is in the hand, and the pixels are equal, in every image". `slice-13-measure.mjs` reads the page's own canvases and compares each pixel of figure and thing with the drawing the image asks for. Result below. As a control, the expected places moved by one pixel gave 17–32 % misplaced pixels, so the check can fail.

## Walk

The change alters what the developer sees on the drawings page, and nothing in the game. Where: Windows 11, headless Chromium through playwright-cli, drawn by the graphics card (ANGLE, NVIDIA RTX 3070 Ti, D3D11), `http://127.0.0.1:<port>/rysunki/`. The page was built by the command and served by the command's own `serveDrawings`; the command without `--build-only` was not run, since it opens the default browser of the person at this computer. 11.7–12.2 GB of memory were free before each of the two browsers.

| Case | By what | Verdict |
|---|---|---|
| A row "ruch próbny" last at the mage and at the craftsman, both sizes | the page's document | passed; two such rows, none at an animal |
| A variant without part pictures has a labelled gap | the page built with a made-up variant "proba" of both characters | passed: "Brakuje: mage-bodies.png, mage-arms.png", the craftsman's likewise, in both sizes |
| Each of 13 images, facing right and left, thing in the near hand, gone in one | canvases read with the clock held at the middle of each image | passed: every expected pixel in place, 0 misplaced |
| Equal pixels of figure and thing | the same canvases | passed: spread 0 within every 2 × 2 block at the double size; both sizes hold the same colours |
| No painted arm beside a new one; far arm in place | my eye, enlarged and on the page | passed after the two mends below |
| Feet on the ground; the hop stands 5 px up | pixels compared with the place on the line; my eye | passed |
| Shadow in its place | my eye | passed: it falls from the ground under the figure, stays there in the hop, and holds the thing and the raised arm |
| It plays, rests, starts again | real clock, 9 s per row | passed: 13 distinct images in order, about 1.2 s on the last, then the first; both sizes in step |
| Reduced motion | emulated setting, two readings 1.8 s apart | passed: stands on image 1 (counted from 0), unchanged |
| Item 2: today's movements keep today's sheets | rows "postój", "bieg", "schylanie", "śmierć" present and drawn | present; their pixels were not compared here |
| Side observation | — | the browser asks for `favicon.ico` and gets 404; not from this change |

**Mended after the look** (the weak spots of the earlier art reviews):

- White specks between the mage's arms (near arm bent and turned once, far arm level): two outline pixels added at the elbow of the near bent arm. Gone.
- The mage's far arm hanging beside an upright body was hardly seen: that arm's shoulder point moved by one pixel, so sleeve and hand show. No test added: a look, which only the eye judges.

The craftsman needed no mending.

**Weak spots left:** the lying mage touches the ground with the brim of his hat, so his body lies a few pixels above it, and his robe has no outline at the hem, as in today's sheets. Before the face, the thing hides the eyes in the first and last image; the parts' usual order gives that. The mage's `neck` in `stooped` lies behind the far shoulder (review of Slice 3); nothing reads it, so I left it.

**Not checked:** other browsers, a phone, a fractional screen density, another map or streak under the trial. The pixel comparison of the whole scene before and after belongs to another slice. No requirement is left by me to a later slice.

## Screenshots (looked at; made-up content only)

In `github.com/mariusznazar/screenshots`, branch `loop2/ruch-osobno-od-rysunku`, commit `6869eb9b01dc8c8ea2f04f2445eff35a799d3357`. The two "every image" pictures are put together from the page's own canvases at the double size: the 13 images in order, the rest on the last, then reduced motion.

- ![Ruch próbny maga: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-mage-every-image.png?raw=true)
- ![Ruch próbny rzemieślnika: każdy obraz, w obie strony](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-craftsman-every-image.png?raw=true)
- ![Rząd maga w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-mage-row-in-motion.png?raw=true)
- ![Rząd rzemieślnika w ruchu, obie wielkości, z luką przy zmyślonej wersji](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-in-motion.png?raw=true)
- ![Rząd maga przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-mage-row-reduced-motion.png?raw=true)
- ![Rząd rzemieślnika przy ograniczonym ruchu](https://github.com/mariusznazar/screenshots/blob/6869eb9b01dc8c8ea2f04f2445eff35a799d3357/loop2/ruch-osobno-od-rysunku/trial-craftsman-row-reduced-motion.png?raw=true)

## Choices

- The trial is handed over in `createDrawingsPage`, as *Change* names. Rejected: `GAME_DRAWINGS`, the game's data, which many tests of the list use. Cost: the command does not check that the trial's picture exists under its name, since it checks `GAME_DRAWINGS` alone; the new test checks it.
- The comment there names "the change that first gives both characters a real movement, for an action, a resource or a turn of a fight" in place of the task numbers 6, 7 and 8, which a reader of the code cannot look up.
- The movement leaves the near hand open and its play fills it, as five weapons with one strike will. Rejected: a thing of the movement's own, which only that field would then use. The field for a movement's own thing is therefore not shown.
- One image lies on its back, so that turned torso, head and legs are used too.
- The still image is the first step of the walk: both arms, the hand and both ends of the thing are clear of the body.

## Other sections

**Reaches beyond the dispatch:** `src/browser/view/scene-figure.ts`, `scene-movement.ts`, `scene-sprite.ts` (how a figure is put together); `scripts/drawings.mjs`, `static-files.mjs`, `png-check.mjs` (what the command takes); the other files of `src/browser/drawings/`; tests of the list and the figure; reports of Slices 3, 4, 7 and 10–12 by search or in part; `foundations/decisions.md` D-710 and D-711 whole.

**Other places that state what changed:** searched `mage-arms`, `ruch próbny` and `src/browser/drawings` over the files git tracks. The README and the table of `icons.test.mjs` name `mage-arms.png` and stay true. The comment on the mage's arm points in `figures.ts` was changed. No code taken over.

**Working copies:** `.runs/executor-13`, removed; the clone `.runs/screenshots` and `.playwright-cli/` in the worktree, removed. The made-up variants in `assets/sprite-variants/characters/` were removed before the commits. Kept beside this report: `slice-13-uses.mjs`, `-measure.mjs`, `-walk.js`, `-real.js`, `-thing.mjs`, `-sheet.mjs`, `-serve.mjs`; to run them, put them back into `.runs/executor-13/` without the prefix, with the page's modules compiled into its `m/`.

**Unread material:** `guidelines/testing.md` — read *When to read*, *Levels*, the rules from *Choosing the level* to *Behaviour*, *Tests on a document imitation* and *Test files in the gate*; the rest, *Trust boundaries* among it, not whole.

**Searches not found or unclear:** the ranges of the styleguide in the handoff pointed at other sections; "The screen of a map run" was found by its name.
