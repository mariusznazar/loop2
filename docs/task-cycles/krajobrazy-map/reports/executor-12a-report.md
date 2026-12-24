# Report — executor of slice 12a, task krajobrazy-map

## Status

done

## What was made

- `SceneShown` has a new field `weatherTime` (real milliseconds): the scene time of the instant, and 0 under reduced motion. `moves` and `momentEnds` are untouched, so the scene asks for no frame it did not ask for before. Nothing draws from the field yet (Slice 12b).
- `scene-timeline.ts` exports `shownAtRest(things: SceneThing[], streakShare: number): SceneShown`: the things given, the share of the streak as the tint, no cold, no frost, no glow, no specks, no page elements, `moves: false`, `momentEnds: null`, `weatherTime: 0`.
- `drawing-unit.ts` builds what it gives the stage with `shownAtRest`.

## Files and commit

Commit `65a1f7b2` (base `f701107e`), not pushed; author address is the repository's personal one.

| File | + | - |
|---|---|---|
| `src/browser/view/scene-timeline.ts` | 27 | 0 |
| `src/browser/drawings/drawing-unit.ts` | 5 | 12 |
| `tests/view/scene-timeline.test.mjs` | 28 | 0 |
| `tests/view/drawings-unit.test.mjs` | 1 | 0 |

## Checks

Written first and failing, before any product code:

- `npm test -- tests/view/scene-timeline.test.mjs` — exit 1: the two new cases, `weatherTime` undefined (31 pass, 2 fail).
- `npm test -- tests/view/drawings-unit.test.mjs` — exit 1: the case of what the stage gets, `weatherTime: 0` missing.

After the change:

- `npm test -- tests/view/scene-timeline.test.mjs` — exit 0 (33/33), run again after the last edit of the test.
- `npm test -- tests/view/drawings-unit.test.mjs` — exit 0 (23/23)
- `npm test -- tests/view/scene-timeline-moments.test.mjs` — exit 0 (26/26)
- `npm test -- tests/view/scene-timeline-effects.test.mjs` — exit 0 (33/33)
- `npm test -- tests/view/drawings-page.test.mjs` — exit 0 (12/12)
- `npm test -- tests/view/scene-host.test.mjs` — exit 0 (55/55)
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `npm run typecheck` — exit 0
- `npx eslint` on the four files — exit 0. `npx prettier --check` first warned on `scene-timeline.test.mjs`; fixed with `--write`, then clean.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 13 errors, all "quotation stands in no binding sentence of `D-316`", in `tests/view/scene-host.test.mjs`, `scene-memory.test.mjs`, `scene-picture.test.mjs`, `scene-timeline-moments.test.mjs`. I changed none of those lines nor the foundation, so they stand on the base too (by construction; not run on a copy of the base). The plan gives the tests of the tint to Slice 13 — that they are all covered there is my inference. An earlier run also reported my own new `decision:` line (quotation not beginning a sentence of D-317); fixed to quote the whole sentence.

Not run: `npm test` whole (handoff and method forbid it; CI is the gate). No mutation run (`browser-view` has no adopted mutation tool).

## Own-work check

Requirement most likely unmet: task item 13 and the slice's *Goal*, the weather time *standing* in the player's pause. The timeline only passes on the scene time; holding it is the scene host's work, which my timeline test takes as given. Probe: a case appended for one run to `tests/view/scene-host.test.mjs` (then restored with `git checkout`), reading `weatherTime` of the frames the host drew. Result: `[[1000],[1000],[1000],[1000,1500]]` — 1000 while going, 1000 in the pause, 1000 after 5000 ms more of pause, and on to 1500 after „Wznów”. The three moments go through the same branch of the host (`standing !== "going"`); they were not probed one by one. The first form of the probe failed (exit 1) because it asserted exactly one drawn frame through the helper `only`; it was rewritten to read all drawn frames.

## Walk

Alters no behaviour a user sees: nothing reads `weatherTime` yet, and the drawings page gets the same values as before plus that field. The slice leaves the walk of items 7 and 13 to Slice 12b.

## Choices

- Field name `weatherTime`, at the top level of `SceneShown`, not in `strengths`: it is a time, and Slice 13 compares the strengths by name. Rejected: a member of `strengths`. Cost if wrong: a rename in Slice 12b.
- Function name `shownAtRest`, second argument named `streakShare` rather than `tint`, so that Slice 13 can give it as the warmth without renaming the parameter.
- No hold of its own for the time in the timeline: the caller holds the scene time (D-322, spec section 8 "with no code of its own").
- The `decision:` line stands on the reduced-motion case only (D-317). The sentence about standing in the pause and the three moments is in D-620's *Verification*, not in its body, so no line quotes it.

## Reach beyond the dispatch

- `src/browser/view/scene-host.ts`, `createReadings`: read to see who holds the scene time at a stop.
- `foundations/decisions.md`, D-620 and D-425, each whole: D-620 to see whether a binding sentence covers the weather standing; D-425 while checking file size.
- `tests/view/scene-host.test.mjs`: the probe above.

## Working copies

`.runs/executor-12a/` (the probe's text, a copy of the host test, run output) — removed with its directory. Temporary `.runs/out.txt` and `.runs/fc.txt` removed. The probe's edit of `tests/view/scene-host.test.mjs` was restored; `git status` is clean.

## Other places that state what changed

Searched `momentEnds:\s+null,`, `shownOf` and `no\s+cold,\s+no\s+frost` over the tracked files outside `.the-way`: the only other literal of what the scene shows was the one in `drawing-unit.ts`, now merged into `shownAtRest`; its test literal follows. The `shownOf` hits in the tutorial tests are unrelated. Nothing else named.

## Unread material

- `.the-way/task-cycle/change/slice.md`: its first part (reading, a failing test) read; the section on plan/code disagreement was not needed and was read only in part.
- `guidelines/testing.md`: read in two passes, lines 1–593.
- Everything else the slice names was read.

## Searches not found or unclear

none
