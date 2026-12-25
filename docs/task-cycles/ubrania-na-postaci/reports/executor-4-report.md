# Executor report — slice 4: the data name the layers, and one rule turns gear into a dress

**Status:** done

**Commit:** c1ac584f `feat: :sparkles: name the layers of the figures in the data and turn gear into a dress`

## Files

| File | + | - |
|---|---|---|
| `src/browser/sim/data/worn-things.ts` (new) | 102 | 0 |
| `src/browser/view/worn-layers.ts` (new) | 82 | 0 |
| `tests/view/worn-layers.test.mjs` (new) | 250 | 0 |
| `src/browser/sim/data/scene.ts` | 29 | 0 |
| `src/browser/view/scene-sprite.ts` | 3 | 0 |
| `src/browser/sim/data/movements-gathering.ts` | 1 | 1 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## Interfaces the later slices use

- `worn-things.ts`: `WORN_PLACES`, `WornPlace`, `ClothedPlace`, `LAYER_ORDER` (with the entry `"held"`), `LayerPictures {frames, parts}`, `ArchetypeLayers {body, start, worn}`, `DEPTHS`, `ARCHETYPE_LAYERS`.
- `scene.ts`: `ScenePicture.rows?`, `SceneLayerColumns {first, frames}`, `SCENE_LAYER_SHEETS[archetype].{idle,run,death}`.
- `worn-layers.ts`: `dressOf(archetype, gear | null, layers = ARCHETYPE_LAYERS): Dress`, where `Dress` is a list of `{pictures, parts, depths}` from back to front; `readyFrame(dress, column, mirrored): FigureLayer[]` with `cell = depth * frames.frames + column`.
- `scene-sprite.ts`: `SceneSprite.rows?`, copied by `spriteOf` only where the picture gives it.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/worn-layers.test.mjs`, written first, against `dressOf` and `readyFrame` returning `[]` | 1 (assertions failed: empty dress, empty frame) |
| `npm test -- tests/view/worn-layers.test.mjs` | 0 (14/14) |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 (6/6) |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 (14/14) |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 (6 tests) |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx eslint` on the four changed or new code and test files of the view and `worn-things.ts` | 0 |

Prettier was run with `--write` on the new files before the passing runs above.

Not run: the full gate (`npm test`), by the cycle's rule; so the size, format and quality tests of `tests/quality` were not run.

## Own-work check

Requirement judged most at risk: "no pixel of a layer outside the parts and depths of its place", with the craftsman's dying frames 7 and 8 covered. The test could pass without looking at depth 5. Check: the head's depths in `worn-things.ts` changed for a moment to `[4]`, then `npm test -- tests/view/worn-layers.test.mjs` gave exit 1, two failures: the laid frame differs at "death, frame 7", and `craftsman-start-head.png` has a pixel at column 16, depth 5. The file was restored from the index before the commit.

Today the only item is the fibre kaftan, so "all outfits" is two outfits for each character; Slices 7 to 9 add items and the test takes them from the data. The shield and the carrier are covered by made-up data only, as the plan says.

## Walk

No behaviour a user sees changes: no screen uses the module yet (the plan: the slice has no walk).

## Choices

- `dressOf` takes the layers as an optional third argument, so the test can give made-up data for the five places. Rejected: a second exported function. Cost if wrong: one signature.
- A dress layer does not say which entry of the order it is, and the held thing is no member of the dress. The slice that draws the held thing in `figureLayers` places it by `LAYER_ORDER` and may need to add that field. Rejected: adding it now with no reader.
- Names `SCENE_LAYER_SHEETS`, `ARCHETYPE_LAYERS`, `readyFrame`; the frames picture's column count is derived from `SCENE_LAYER_SHEETS` (end of dying), so it stands once. The 22 part cells and the sizes are written in the data.
- The box check of the test covers every layer on the drawings of the torso and the legs, the starting clothes included.

## Reaches beyond the dispatch

- `scripts/mage-materials.mjs` was not read; only `readFigure` is imported by the test, as `tests/mage-sprites.test.mjs` uses it.
- `tests/mage-sprites.test.mjs:280-520` and `src/browser/view/scene-figure.ts` (whole): for `FigureLayer`, which `readyFrame` returns, and the shape of the figure read by the script.
- `src/browser/sim/types.ts` (the `Gear` type, by search).
- `spec.md` was read whole, not only the three ranges the section names.

## Other places that state what changed

Searched with `rg` over the tracked files and over `foundations`, `README.md`, `.claude/skills`, `guidelines`, `src`, `tests` for the withdrawn rule (a movement of its own for each resource, in English and Polish words). The only statement of it was the head comment of `movements-gathering.ts`, changed. `.claude/skills/loop2-scene-art/SKILL.md:249` speaks of a prop no other resource has and does not say the movement is its own: left. The new files are named in the two tables of files of the guidelines; `README.md`, the skill and the style guide naming them belong to later slices.

No repeat taken over.

## Working copies

None made. `.runs/out.log`, a test output file, was written and removed.

## Unread material

- `scripts/mage-sprites.mjs`, `figures.ts`, `gear.ts`, `worn.ts`, `png-pixels.mjs`: read whole. `tests/mage-sprites.test.mjs:1-120`: read.
- `items.ts:555-800`: read.
- `guidelines/testing.md`: lines 1-157 read; 213-214 and 284-468 read.
- `foundations/part_map.md`, `invariants.md`, `glossary.md`, `decisions.md`: the given ranges read.

## Searches not found or unclear

none

## Problems as observed

- `guidelines/testing.md` has lines so long that printing a range of its table goes over the output limit of the shell tool.
- The test reads the committed pictures with `readPicture` of the scene-art skill, not with `tests/view/png-pixels.mjs` of the plan's reading list, since it compares raw bytes with what the script joins.
