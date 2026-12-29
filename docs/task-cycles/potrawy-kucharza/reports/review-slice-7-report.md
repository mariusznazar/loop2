PASS d2e0a6e9915bd4d638f6bf120f937e61b9977a54

# review-slice-7 — Slice 7, the drawings of the pot and the ladle (9654cbec0..d2e0a6e99)

Blocking: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical
none

### Important
none

### Minor

**M1. The slice leaves `tests/view/scene-pictures.test.mjs` red (10 of 14), and nothing records it.**
- Place: `assets/sprites/held-pot.png`, `assets/sprites/held-ladle.png` against `tests/view/scene-pictures.test.mjs:92-105` (`GAME_SET` takes every `held-*` file of `assets/sprites/` as one the scene loads).
- What is wrong: at d2e0a6e99 the two files are on disk, but no played movement holds them, so `picturesOfScene` (`src/browser/view/scene-pictures.ts:126-150`) does not ask for them.
- Evidence: `node --test --test-concurrency=1 tests/view/scene-pictures.test.mjs` gives exit 1, 4 pass, 10 fail; the first diff lacks exactly `/sprites/held-ladle.png` and `/sprites/held-pot.png` in the actual list (`reports/review-slice-7-scene-pictures.log`). A copy of `dist`, `tests`, `src`, `package.json` and `assets/sprites` with only these two files removed gives 14 of 14.
- Why it matters: the slice's own Checks do not run this file, the executor's report says nothing about it (its section "Other places that state what changed" says no text lists or counts the pictures, but this test enumerates them from the directory), and line 58 of the plan lists the tests left failing without it. Slice 8 names this file in its Checks and gives both cookings a play that holds the two pictures, which turns it green. No user sees an effect, hence Minor.
- What to do: record the red file as left failing until Slice 8, and see it pass there. If Slice 8 gives no play to both pictures, this becomes blocking. No change of this slice's files is needed.

**M2. The bail of the pot nearly disappears on the darker grounds.**
- Place: `assets/sprites/held-pot.png`, rows 0-3 (the handle, `#6c7482`, one pixel wide, with no dark outline; the rest of the picture has one).
- Evidence: `contrast.mjs` gives 1.58:1 on `dead-zone-scene.png@60,130` (#9b948f) and 1.33:1 on `wasteland-scene.png@60,135` (#a97f67), against 2.85:1 on forest snow; against #77706c, the executor's dead zone sample, it is about 1:1. My preview: `a screenshot of the pot on the scene, kept in the task's working directory` (the pot standing, right of the fire).
- Why it matters: the bail is what says the pot can hang, and its top pixel is the grip Slice 8 is to use. The body of the pot reads well everywhere, so the thing is still recognised. No threshold binds (D-415); the maker's judgement, a lighter or outlined bail if wanted.

## What was checked and holds
- Trust boundary (`assets/sprites/**`): both files are PNG with IHDR, IDAT and IEND only, nothing after IEND, CRCs right, the zlib stream consumed whole with exactly h*(4w+1) bytes, alpha only 0 or 255, no colour under transparent pixels. Crafted-input refusal is held by `tests/invariants/test_sprite_file_content.py` (passed).
- README.md point 2 and `PACK_OF_SPRITE` name both as own drawings (D-271). Changed invariant test: `tests/view/icons.test.mjs`, the test of `sprite-credits`, two rows of its table added, no assertion changed.
- The grips of the executor's report lie on drawn pixels (pot 7,0; ladle 6,1 and 2,2 of cell 1); the slanted ladle runs down and forward; each frame of 13 px lies within its cell.
- Scale, beside the standing mage (22 x 34): pot 15 x 13, ladle 5 x 15 and 12 x 14, campfire 31 x 23 to 27. On forest, dead zone, ravine, wasteland previews both read as a pot and a ladle.
- The judgement that no behaviour a user sees changes agrees with the change: no data names the pictures.
- D-711 holds: no row of the data yet, pictures of their own, no drawing of an arm changed.

## Declined to judge
- Where the pot stands or hangs at the campfire and how much of the flame it covers there: left to Slices 8 and 22.
- The turned drawings of the ladle in a stirring movement: no movement exists yet (Slice 8).

## Checks
- `python the shared test queue script -- npm run build` — exit 0; `cmp` of both files with `dist/public/sprites/` equal.
- `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/scene-pictures.test.mjs tests/view/held-things.test.mjs` — exit 1 (77 tests, 67 pass, 10 fail, all in scene-pictures, M1).
- `node --test --test-concurrency=1 tests/view/scene-pictures.test.mjs` — exit 1 (M1).
- `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-figure.test.mjs tests/view/region-strips.test.mjs tests/view/forest-variants.test.mjs` — exit 0, 153 of 153.
- `python -B tests/invariants/test_sprite_file_content.py` — exit 0, 6 tests.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `npx prettier --check tests/view/icons.test.mjs README.md` — exit 0; `npx eslint tests/view/icons.test.mjs` — exit 0.
- `sheet-frames.mjs measure`, `grid.mjs to-grid`, `preview.mjs` on six kinds of place (four looked at), `contrast.mjs` on the bail colour; a chunk and zlib probe of both files (results above).
- Not run: the full gate (forbidden on this computer by the handoff); `tests/invariants/test_application_build_drawings.py` (read at its sprite comparison: it copies every file and needs none to be named by data).

## Reaches beyond the dispatch
- `.runs/task-cycles/potrawy-kucharza/plan.md`: Slices 8 and 22 and line 58, to learn whether the red test is planned and which slice clears it.
- `tests/view/scene-pictures.test.mjs`, `src/browser/view/scene-pictures.ts`: tests and loader that enumerate the sprites.
- `src/browser/sim/data/scene.ts`, `things-doings.ts`, `figures.ts`, `tests/invariants/test_application_build_drawings.py`: placing the previews and the callers.
- `.claude/skills/loop2-scene-art/SKILL.md`: the steps and checks the section names.

## Working copies
`.runs/review-slice-7/` (PNG copies, grids, previews, logs, probe scripts, the probe tree) — removed. Kept in `reports/`: `review-slice-7-scene-pictures.log`, `a screenshot of the pot on the scene, kept in the task's working directory`. `dist/` was rebuilt by the product's own build (ignored output).

## Unread material
none

## Searches not found or unclear
- The handoff's selection names no test that enumerates `assets/sprites/` beside `icons.test.mjs`; `scene-pictures.test.mjs` does.
- No row of the task's *Settlements to record* or of the plan's *Foundation entries* is named by the section.
