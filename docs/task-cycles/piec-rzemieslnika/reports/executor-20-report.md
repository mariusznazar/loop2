# Report: executor of slice 20 — the furnace on the running scene

**Status:** done with concerns

## Commits and files

Base 749a5af2be2702931e8564fe1b6c68c2bc40e459. Commit 82b358c8c4911c49a54b76ef639b4bfaa09ed2b9
`feat: :sparkles: show the furnace on the running scene, cold and burning, with a light of its own`.

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/scene-picture.ts` | 17 | 0 |
| `src/browser/view/scene-pictures.ts` | 2 | 0 |
| `src/browser/view/scene-thing.ts` | 3 | 1 |
| `src/browser/view/scene-timeline.ts` | 14 | 0 |
| `src/browser/view/stage-light.ts` | 44 | 23 |
| `tests/view/scene-furnace.test.mjs` (new) | 122 | 0 |
| `tests/view/scene-pictures.test.mjs` | 2 | 1 |

## Checks

- Failing first run, before the code: `npm test -- tests/view/scene-furnace.test.mjs`, all 5 cases failed
  on assertions or on the missing furnace thing (`drawing.furnace` undefined; 1 point light, not 2). The
  output was piped through `tail`, so the exit code of that run is not recorded.
- After the code, each `npm test -- tests/view/<name>.test.mjs`, all exit 0: scene-furnace (5),
  scene-picture (88), scene-pictures (14), scene-timeline (37), scene-marks (10), scene-stage-landscape
  (20), drawings-list (35), drawings-unit (30), scene-stage-figure (25), scene-props (13),
  scene-timeline-view (11), scene-timeline-moments (26), scene-host (55).
- `npx eslint` on the changed source and test files: exit 0. `node tests/quality/eslint-size-rules.mjs`:
  exit 0, 0 over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1
  (`tests/view/scene-furnace.test.mjs:64: the quotation does not begin a sentence of D-316`); I replaced
  the quotation with the whole sentence; second run exit 0, `scene-furnace.test.mjs` run again after it,
  exit 0, and `prettier --check` on it passed.
- Not run: the full gate and `tests/quality` (the cycle's run). No browser walk: slice 27 walks it.

## Own-work check

Requirement most likely unmet: that the stage, not only the drawing, shows the cold and the burning
frame of the furnace as a solid thing. A probe fed the timeline's furnace thing to `addThings`: with 0
minutes the card's texture spans u 0 to 0.5 (cold frame), with 5 minutes u 0.5 to 1 (burning frame), and
`castShadow` is true in both. Exit 0.

## Walk through the running product

None. No map holds a furnace before slice 27, so the running product does not show this change; the
section leaves the walk (requirements To do, items 3 and 8) to slice 27. Slice 27 should also look at
how the burning furnace reads by night: its picture carries no embers light of its own (below).

## Choices

- A burning furnace is told to the light by a new field `ownLight` of `SceneThing`, not by a new
  `SceneMark`. Rejected: a mark, which `stage-things.ts` (outside my *Change*) would read as "throws no
  shadow". Cost if wrong: one more field on the type; and the furnace picture gets no ember light on its
  flame pixels, as the campfire's flames do, so its fire is lit only by the scene's lights.
- The furnace's light has the colour, full strength, height, range and decay of the campfire's light; no
  new token or value. Cost if wrong: a later tuning of the values.
- The two point lights are added as (furnace, campfire). `tests/view/scene-marks.test.mjs` (outside my
  *Change*) reads the intensity of the last point light it meets as the campfire's; the order between the
  two has no other meaning. Cost if wrong: none in the product.
- `SCENE_FURNACE` joins `PLACED` in `stage-light.ts`, so the picture of the shadows and the fog hold the
  furnace as they hold props and the fire.
- The furnace is drawn after the props and before the campfire.

## Reach beyond the dispatch

- `src/browser/sim/furnace.ts` (`furnaceHere`) and the `Furnace` type in `sim/types.ts`: to read the tile
  rule once, not to copy it.
- `tests/view/scene-timeline-fixture.mjs`, `scene-marks.test.mjs`, parts of `scene-picture.test.mjs`,
  `scene-stage-landscape.test.mjs`, `scene-timeline.test.mjs`: fixtures and the tests of the light.
- `src/browser/view/stage-things.ts` (lines 260-359): how a mark decides shadow and embers.
- `foundations/decisions.md` D-425: the size thresholds.

## Working copies

`.runs/executor-20/` (edit script, probe, test logs) under the worktree; removed. The probe that backs
the own-work check: build one scene with `sceneOf(withRun(sent(), { furnace }))`, hand the thing of
`/sprites/furnace.png` to `addThings`, read the mesh's `castShadow` and `uv`.

## Other places that state what changed

Searched: phrases joining the props and the campfire in a list, in both languages
(`props, the campfire`, `rekwizyty, ognisko`, `rekwizytów i ogniska`, `prop or the fire`,
`ognisko, stworzenie`), over the tracked files without `.the-way` and `decisions.md`; and the phrases of
the light (`light of the burning campfire`, `light of the fire`, `both flames`). Changed in my files: the
module comment of `stage-light.ts`, the comments of `PLACED` and the line behind the shadows there, the
comment of `SceneThing`, the header comment of `scene-pictures.test.mjs`. Named only, all outside my
*Change*:

- `foundations/decisions.md`, D-316 *Verification*: "No invariant and no test checks ... or the furnace
  in the scene." `tests/view/scene-furnace.test.mjs` now holds it, with `decision:` lines.
- `guidelines/styleguide-browser-view.md:1269`, the layers of the scene from the bottom: "rekwizyty,
  ognisko, stworzenie" omits the furnace, which lies between the props and the campfire.
- `src/browser/view/stage-things.ts:2`: the module comment lists what stands in the scene without the
  furnace.
- `src/browser/view/scene-depth.ts:3`: "Props, the campfire and figures do not pass through" the depth of
  the landscape; the furnace does not either.
- `src/browser/drawings/drawings-list.ts:567-590` (`furnaceGroup`) with
  `src/browser/drawings/drawing-unit.ts`: see the concern.

Also named: `guidelines/styleguide-browser-view.md:1278` lists what the still pictures of the places leave
out ("rekwizytów i ogniska"); they hold no furnace either.

## Concern

The drawings page builds the burning furnace's row without `ownLight`, so there the burning furnace
casts no light, while in the game it does; the campfire's rows light up there through their mark
(D-600: the page draws as the game does). The fix is `ownLight: true` on the burning sprite of
`furnaceGroup` in `src/browser/drawings/drawings-list.ts`, and a check that the path through `clip`
drawings in `drawing-unit.ts` keeps the field (it spreads the sprite). Both files are outside my *Change*;
I did not change them.

## Unread material

none (`guidelines/styleguide-browser-view.md` was read whole, in several ranges).

## Searches not found or unclear

none
