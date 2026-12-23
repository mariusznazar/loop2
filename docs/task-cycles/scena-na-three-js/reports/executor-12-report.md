# Report: slice 12 — moments, tint, frost, cold layer and the glow of Otulina

- **Status:** done
- **Commit:** 22f15f85 on task/scena-na-three-js (base 8cb9651d)

## Files changed (added/removed)

- `src/browser/view/scene-timeline.ts` 250/15
- `tests/view/scene-timeline-fixture.mjs` 14/7 (a scene is asked at a scene time and a moment time; `cut()` runs `runsEnded`)
- `tests/view/scene-timeline-moments.test.mjs` 531/0 (new, 25 cases)
- `guidelines/coding-browser-module.md` is in *Change* and needed no change: its table already lists `scene-timeline.ts`, and no file was added.

## What the description gives now (for the slices that draw it)

- `strengths.tint` 0..1 (even return over 2000 ms of scene time), `strengths.cold` 0..1, `strengths.frost` in scene pixels.
- `glow: { x, y, width, height, lying } | null` — `x` left edge, `y` the line the box ends on. A field of its own, not an entry of `things`; it is drawn right under the character.
- `specks: { x, y, shade }[]` — one-pixel squares, `x` left, `y` top.
- `elements.plaques` — `{ href, x, y, opacity }`, `x`, `y` the middle of the plaque.
- `momentEnds` — moment time of the end while an effect plays, else null.
- `walkSettled` now also ends a return of the tint that has run out (or under reduced motion). The host calls it before each `advanceMemory`, as for the walk.

## Checks

- First run of the new tests, before the code (empty `glow` and `specks` fields added so that they reach assertions): `npm test -- tests/view/scene-timeline-moments.test.mjs` exit 1, 23 fail, 2 pass. The 2 that passed already (no plaque without icons; no plaque in the minute of a death or a completion) hold because the old stub showed no plaque at all.
- Second run, with the code: same command exit 1, 23 pass, 2 fail (the two glow cases). Cause: an error in the test data, verified from `scene-actions.ts` `goalOf` — a first draw on a death or completion stands the character in the clearing, not where its action led. The tests now read the end after a going state; the expected values stayed.
- `npm test -- tests/view/scene-timeline-moments.test.mjs` exit 0 (25/25)
- `npm test -- tests/view/scene-timeline-effects.test.mjs` exit 0 (33/33)
- `npm test -- tests/view/scene-timeline.test.mjs` exit 0 (30/30)
- `npm run typecheck` exit 0
- `npx eslint src/browser/view` exit 0
- `npx prettier --check` over the files of *Change* exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 1, 8 errors, all quotations of D-271 and D-315 in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs`, files this slice does not change (the plan expects them until slices 18 and 33). None names a file of this slice. Not run on the slice's base.
- Not run: the full gate and `progression`, as the handoff forbids.

## Own-work check

The requirement most likely to be missed: "true while a short effect stands under reduced motion, and false otherwise" — a host that stops drawing would never drop the effect. Check: the case "under reduced motion the scene moves while a short effect stands…", over flight, dust, creature fall, creature run off and the met figure's run off, at 1000, 1299 and 1300 ms. It passed.

## Old cases with the fate "Slice 12"

Rewritten in words of the description in the new test file (lines of `scene.test.mjs` 354 grey of the dead, 700 the tint held at a stop, 1584, 1602, 1637, 1664, 1715, 1747, 1874, 1895, 1926, 1985 the description's part, 2074, 2091, 2142, 2155, 2191, 2225, 2249, 2287, 2319, 2332; `scene-otulina.test.mjs` 112–160). The old cases stay where they are: they still test `scene.tsx`, and their files are not in *Change*.

## Walk

The slice alters no behaviour a user sees: no screen reads the timeline yet.

## Choices (way rejected, cost if wrong)

- The glow is a field, not an entry of `things` (rejected: a union in the list, which gives a thing without a picture to every reader). Cost: the drawing side knows that it lies under the character.
- Otulina is read from `memory.lastState.run` with `wrapLeft` (rejected: a flag in `SceneDrawing`, in `scene-picture.ts`, outside *Change*). Cost: a small move.
- The glow follows the way the character is drawn facing, bending included (today's CSS follows the walk's facing even when the bend sheet is turned). Cost: one pixel while bending against its way.
- `walkSettled` settles the tint too, under its old name, which the plan of slice 15 uses (rejected: a second function the host must remember). Without it a loss after a finished return would start no new return.
- A discovery whose things have no icon plays no effect: `momentEnds` null, nothing moves. Today's stylesheet gives the empty layer an animation of 450 ms that shows nothing.
- `moves` under reduced motion is true for a held short effect only while the scene goes on: at a stop the scene time stands, so nothing can change.
- A creature that attacks does not count as a still short effect under reduced motion: it looks the same when its time ends.
- A plaque before its turn is listed with opacity 0 where it comes from, so the number of plaques is the same through the effect.

## Reaches beyond the dispatch

- `spec.md`, by search: the order of the layers and where specks and glow lie, because the plan's section points at "group 2" of the order.
- `scene-memory.ts`, `scene-picture.ts`, `scene-moments.ts`, `scene-timeline-effects.test.mjs`, parts of `scene.tsx`, `data/scene.ts`, `scene-actions.ts`: the code the timeline reads and the geometry of today's scene.
- `run-screen.css` 1553–1720 (the glow's boxes), the tint's and specks' rules: today's look of what the slice describes.

## Working copies

None. A one-off edit script and logs stood directly under `.runs/` as `executor-12-impl.py` and `executor-12-*.log`; removed.

## Other places that state what changed

Searched `walkSettled` and "walk ended that is over" over `src`, `tests`, `scripts`, `guidelines`, `foundations`: only `scene-timeline.ts` (its doc comment changed) and the call in the fixture. Repeats: the fall toward the middle of the frame and the lengths of the moments stand also in `scene.tsx` (`fallFacing`) and `run-screen.css`, the old scene that a later slice removes; named, not merged.

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1–905 of 1765; the rest was not read.

## Searches not found or unclear

none

## Problems observed

none
