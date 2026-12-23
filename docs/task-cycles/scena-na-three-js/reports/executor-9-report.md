# Report: executor of slice 9 — the scene's memory keeps when things started

## Status

done

## Commit and files

Commit `3d76c9da` on `task/scena-na-three-js` (slice base 770f3d86).

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-memory.ts` | 129 | 54 |
| `src/browser/view/scene.tsx` | 35 | 35 |
| `tests/view/scene-memory.test.mjs` (new) | 283 | 0 |
| `tests/view/scene-archetype.test.mjs` | 46 | 22 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## What the memory exposes now (for later slices)

- `advanceMemory(memory, state, drawing, events, reached: () => number, times: SceneTimes)`, with `export type SceneTimes = { scene: number; moment: number }`. Walks start inside the advance; `walkStarted` is gone.
- `runsEnded(memory): SceneMemory` ends all that runs at once.
- Starts kept: `shown.start`, `effects.start`, `creatureEffects.start`, `figureEffects.start`, `tint.start` (scene time), `moment.start` (moment time).

## Checks

Failing run of the new tests, before the code (with an empty `runsEnded` stub):

- `npm test -- tests/view/scene-memory.test.mjs` — exit 1, 2 pass, 11 fail. Ten failed on assertions. One ("an action that leads nowhere…") failed with a `TypeError` from a fixture of mine (an `eat` action with no item); I fixed the fixture before writing the code, so that case was not seen failing on its assertion.
- The two that passed on the old code, "keeps the walk and its start" and "changes nothing where nothing runs", guard behaviour that already held.

After the code:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-memory.test.mjs` (last run, after the last edit) | 0 | 13/13 |
| `npm test -- tests/view/scene-archetype.test.mjs` | 0 | 8/8 |
| `npm test -- tests/view/scene.test.mjs` | 0 | 75/75 |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view` | 0 | |
| `npx prettier --check` on the four code and test files | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py`, first run | 1 | `Scene` had 201 lines, limit 200 |
| the same, after the advance moved into `memoryAfter` | 0 | |
| `npm test -- tests/view/scene-archetype-figure.test.mjs` (extra, reduced motion) | 0 | 3/3 |
| `npm test -- tests/view/world-area.test.mjs` (extra) | 0 | 20/20 |
| `npm test -- tests/view/scene-otulina.test.mjs` (extra) | 0 | 5/5 |
| `npm test -- tests/view/run-screen-state.test.mjs` (extra) | 0 | 18/18 |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 1 | 9 errors, one mine: a `decision:` quotation for D-367 that did not begin a sentence |
| the same after the fix | 1 | 8 errors |
| the same on the base 770f3d86 | 1 | 8 errors |

`prettier --check` on `guidelines/coding-browser-module.md` was not run.

The 8 foundation-check errors are not this slice's: they are `decision:` quotations of D-271 and D-315 in `tests/view/scene-frost-contrast.test.mjs` (1) and `tests/view/scene.test.mjs` (7), and the base shows the same count.

Not run: the full gate and `progression` (handoff forbids them). Nothing was checked in a real browser.

## Own-work check

Requirement most likely unmet: "The old scene in `scene.tsx` … goes on working", in particular reduced motion, since ending the walk there moved from the layout effect into the render. Check: `tests/view/scene-archetype-figure.test.mjs` (reduced motion case) and `tests/view/scene.test.mjs` (walk cut by an action that leads nowhere). Both passed. jsdom runs no animation, so the offset read from a real running walk during render is not proven by a test.

## Walk in the running product

None: the change is meant to alter no behaviour a user sees. The old scene draws as before.

## Choices

- `reached` stays `() => number`, as `placeOf` takes it, and is read at most once per advance. Rejected: passing the kept `Shown` to it. Cost if wrong: one signature change in the memory and its two callers.
- The old scene now starts the walk during render instead of in a layout effect. It reads the same element of the previous commit. Cost if wrong: a turn in a real browser starts from a place off by the time between render and commit, until Slice 20 deletes this scene.
- A mage placed by the reading (first draw, map run started) starts no walk and does not read `reached`.
- Under reduced motion the old scene ends only the new walk (`walkEnded`), as before, and does not call `runsEnded`, which would also drop effects that today appear still.
- `tint.start` is held in a type local to the memory (`TintKept`), so `scene-picture.ts`, outside my *Change*, is untouched.
- `Scene` crossed the size threshold by one line, so the advance with the browser's reading moved into `memoryAfter` in `scene.tsx`. Rejected: trimming lines of `Scene`. No move was made ahead of the threshold.
- In `scene-archetype.test.mjs` the `walkStarted` calls became a local helper `walkingTo` or a plain reading of the stop; every expected value is unchanged.
- `guidelines/coding-browser-module.md`: the plan's *Change* lists it and the *Goal* says nothing of it. I added the table row for `scene-memory.ts` (status `copy`), as earlier slices added rows for their scene files.

## Reaches beyond the dispatch

- `scene-picture.ts` (`tintShown`, `tintOf`, the drawing type), `scene-actions.ts` (`goalOf`), `scene-archetype.ts` (`metFigure`), `scene-gathering.ts`, `scene-fight.ts`, `scene-moments.ts`, parts read: the data the advance and its tests depend on.
- Parts of `tests/view/scene.test.mjs`: fixtures and the reduced-motion and cut-walk cases.
- `tests/quality/eslint-size-rules.mjs`: what the size check counts.
- A search of `plan.md` for `coding-browser-module|Files of this kind|scene-memory`, to learn why that file is in *Change*. It printed the *Change* and *Read* lines of other slices too.

## Working copies

- `.runs/executor-9/base` (detached worktree of 770f3d86): removed with `git worktree remove --force`, then pruned.
- `.runs/executor-9/` (edit scripts and check outputs): removed.

## Other places that state what changed

Searched the files git tracks, without `.the-way`, for `walkStarted|walkBegun|placeOf\(drawing|scene-memory`. The hits are the files of my *Change*, the header comment of `scene.tsx` naming `scene-memory.ts`, and a type import in `src/browser/view/scene-archetype-figure.tsx`; none states anything now untrue. The header of `scene-memory.ts` was updated. No repeat of taken-over code.

## Unread material

- `guidelines/styleguide-browser-view.md`: only its headings and the section "The screen of a map run". The change alters no look.

## Searches not found or unclear

- The plan's section lists `guidelines/coding-browser-module.md` in *Change* with no word in *Goal* of what to change there.

## Observed problems

- The foundation check fails on the slice's base with 8 errors in `tests/view/scene-frost-contrast.test.mjs` and `tests/view/scene.test.mjs` (quotations of D-271 and D-315 that stand in no binding sentence). Cause not checked.
