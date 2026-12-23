# Report: executor of slice 11

**Status:** done

## Commit and files

Commit `8cb9651d` "feat: :sparkles: describe the short effects of the scene over time" on `task/scena-na-three-js`, on the slice base `b47d7316`.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-timeline.ts` | 228 | 20 |
| `tests/view/scene-timeline-effects.test.mjs` (new) | 623 | 0 |
| `tests/view/scene-timeline-fixture.mjs` (new) | 93 | 0 |
| `tests/view/scene-timeline.test.mjs` | 11 | 85 |

`scene-timeline.ts` is far under 800 lines, so the effects stay in it. `guidelines/coding-browser-module.md` (in *Change*) needed no edit: its table already lists `scene-timeline.ts` and no new file of the view was made.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/scene-timeline-effects.test.mjs` | exit 0, 33 of 33 |
| `npm test -- tests/view/scene-timeline.test.mjs` | exit 0, 30 of 30 |
| `npm run typecheck` | exit 0 |
| `npx eslint src/browser/view tests/view/scene-timeline*` | exit 0 |
| `npx prettier --check` over the changed files | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 of 2 |
| `python -B .the-way/elements/common/foundation_check.py` (not in *Checks*) | exit 1, 8 errors, none in a file of this commit |

The 8 foundation errors are quotations in `tests/view/scene.test.mjs` (lines 1491, 1492, 1717, 2251, 2289, 2290, 2824, of D-315 and D-271) and `tests/view/scene-frost-contrast.test.mjs:41` (D-271). Neither these files nor the decisions are changed by this slice; I did not run the check on the base.

Runs that failed on the way:
- **Test order:** the code was written before the tests, not after them as the *Goal* asks. So no test of this slice was seen failing against code that lacked the behaviour.
- **First run of the new tests:** 3 of 33 failed, all on faults of the tests (the helper `characterOf` picked the craftsman's figure as the character; the resume was read at a later scene time although scene time does not pass at a stop). Fixed in the tests; no expected place changed.
- **Old timeline test after moving the helpers:** failed to parse (`image` declared twice), then 6 of 30 failed (`waiting` had moved out with the block). `waiting` now stands in the fixture.
- **Foundation check:** two quotations of D-317 in the new file did not begin a sentence; they now do.

The full gate and `progression` were not run (handoff).

## Own-work check

Requirement most likely not met: "under reduced motion it stands still at its place for its 300 ms". The description drops the effect when asked at 300 ms, but a host that draws only while something moves would not ask. Probe (a hit at the sticks under reduced motion, read at 1000, asked at 1000): `flight true moves false`, exit 0. So `moves` is still false while a short effect stands under reduced motion. The plan gives that rule of `moves` to Slice 12 ("while a short effect stands under reduced motion"), so I left it. Slice 12 has to cover every effect added here: flight, dust, creature fall and run off, and the met figure's run off. A creature's run in needs no frame there, since under reduced motion the creature stands at once.

## Walk

None: the timeline is not yet drawn by anything, so no behaviour a user sees changes.

## Old cases moved

"Slice 11" cases of `scene.test.mjs` (984, 1036, 1053, 1081, 1109, 1132, 1146, 1195, 1243, 1272, 1295, 1316, 1490, 2450, 2509, 2537, 2571, 2620, 2649, 2691, 2738, 2822, 2858, 2919) and figure cases 107, 127, 146 have counterparts in the new file. The old cases stay in place for Slice 18's deletion.

Changes against the old cases, each from the requirement:
- Ends by animation events became ends by time (spec: "A walk or a short effect ends by its time").
- The lines `decision:` of D-315 and D-372 of case 1490, and of D-315 of case 2822, are not carried over: the new cases check only the order of the things, not the tint or the frost (Slice 12, Slice 17).
- The `decision:` line of D-43 of case 984 (colour of the icon on its plaque) and that of D-365 on `text-strong` are not carried over: they belong to the plaque (Slice 17). Slice 18 should check that they arrive there.
- 2738 is split into three cases (fall, run off, no effect). 2649's holding of bite and cloud frames at a stop is held by scene time and has no case of its own beyond the pause cases.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| Bite and cloud frames loop from the attack the memory keeps, else from scene time 0 | always from 0 as the fire: the bite would not start on its first frame after the run in | frame phase only; one line |
| The mage turns to a met figure by the figure the timeline places, not by `shown.facing` | the memory's facing: under reduced motion it is computed from the start of a walk that is already over, so the mage turned away from the figure | the memory keeps the other facing until Slice 23 touches it |
| Easing of the flight computed as CSS's `ease-out` and `ease-in` by bisection | linear arc: not today's stylesheet | a few lines |
| The flying icon's opacity is 1 throughout | a fade: the stylesheet has none | one value |
| Under reduced motion the fallen creature shows its last frame, the run off its first | first frame for both: today's stylesheet shows the fallen one lying | one value |

## Other places that state what changed

Searched for the moved helpers (`sent`, `withRun`, `doing`, `sceneOf`) and the table of files. Nothing states what changed outside the files changed.

Repeats, named and not merged:
- The side a creature faces (`place.side === "right" ? "left" : "right"`) now stands in `scene-timeline.ts`, in `creatureEffect` of `src/browser/view/scene-fight.ts` (outside *Change*) and in `creatureFaces` of `src/browser/view/scene.tsx` (outside *Change*, deleted by Slice 20). A merge would export one function from `scene-fight.ts`.
- `carrying`, `ended`, `inCombat`, `afterCombat` of the new test repeat those of `tests/view/scene.test.mjs` (deleted by Slice 18), so they end up in one place.

## Beyond the dispatch

- Read `src/browser/view/scene-memory.ts`, `scene-picture.ts`, `scene-sprite.ts`, `scene-gathering.ts`, `scene-fight.ts`, `scene.tsx` and `scene-archetype-figure.tsx`: the data the timeline reads and today's drawing of it.
- Read `SCENE_*` data in `src/browser/sim/data/scene.ts` (values of the tests) and the frame rules of `src/browser/styles.css` (whether the standing met figure animates: it does not).
- Read `spec.md` lines 51-140 (order, ends by time) and searched `plan.md` for the slices that own `moves` and the plaque.

## Working copies

`.runs/executor-11/` held edit scripts and one probe; removed. The probe, run from that directory: build a gathering of sticks with `doing`, give one stick with `withRun`, `sceneOf(state, { reducedMotion: true }).read(1000, hit, [activityFinished])`, print `at(1000).elements.flight !== null` and `at(1000).moves`.

## Unread material

- `guidelines/styleguide-browser-view.md` (176 KB): read only "No value in place of a design token", "The screen of a map run", the start of "Visible focus" and "Every value with its source", plus the list of headings.
- `.runs/task-cycles/scena-na-three-js/plan.md`: read of it the passages of the handoff and search hits.

## Searches not found or unclear

none
