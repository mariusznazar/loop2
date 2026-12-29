PASS 7a4ee254ef73f2d0a29658eb759470aa3c667b14

# review-slice-10 — Slice 10, range 4256dab94..7a4ee254e

Blocking: 0. Minor: 2. Out of scope: 0.

The slice does what its section says. The new fields are read strictly, slice 9's defaults are gone, and crafted input is refused without a throw. No unannounced test failure comes from this range in the files run.

## Critical

None.

## Important

None.

## Minor

1. `src/browser/sim/carried-save.ts:731-741` (`carriedCamp`): the docstring is out of date after this change.
   - What: it lists what the reader passes over at the camp ("The work under way, why it stood, the camp seed with its generators and the report"). The camp now also holds the embers, `embersUsed` and each character's `dish`. The reader drops all three and the comment names none of them.
   - Effect: a damaged document of version 39 that goes to the reader loses a working dish and the camp's embers, with `rescued: true` and `lost: []`. D-206 lists what is carried and these are not on it, so the behaviour is consistent with the foundation. Only the comment, and the decision "carried or passed over" that `guidelines/coding-saved-game.md` step 2 asks for, are not written down. `tests/sim/carried-fields-fixture.mjs` belongs to the later document slices.
   - Evidence: last two lines of the output of `reports/review-slice-10-probe.mjs`: `intact loads true`, then `carried true 0 false null []`.
2. `guidelines/coding-saved-game.md:106`: the list of agreements between a document's own fields names the furnace's embers alone. `embers()` in `src/browser/sim/saved-game.ts` now also refuses embers under a burning campfire, on a map and at the camp. The general sentence of D-213 covers the refusal, so the code does not depart from the foundation. The guideline's list is incomplete. The executor names it and changed nothing.

## Checked and found sound

- **Slice 9's change against the guideline:** the reader takes `emberMinutesLeft` and `embersUsed` from the document and fills in nothing.
- **Game writes against the new refusal:** every place that lights, feeds or ticks a map campfire leaves 0 embers while it burns (`landing.ts`, `world.ts` `campfireMinute`). Nothing in this range or before it gives the camp embers above 0, so the game writes no save that its own load refuses. The executor's note for the later slice that gives the camp embers (zero them on lighting and feeding) is correct.
- **Crafted input:** 22 cases (prototype keys as `item`, inherited object, throwing getter, non-finite and unsafe numbers, extra `__proto__` key, wrong kinds). None was admitted and none threw, in the load or in the reader.
- **D-1005:** `newMapRun` is the constructor of a map run and sets `dish: null`.
- **Randomness:** the constant of the `cooking` stream is distinct from the other streams' constants.
- **Changed existing tests:** version literal 38 to 39, 38 added to the refused versions, new fields in hand-built camps. No assertion was weakened; the cause is the requirement.

## Declined to judge

- The campfire cases that fail in `completion`, `saved-game-admitted` and `saved-game-suppression`, `data`, and the word "kucharz" in `carried-save`: the handoff gives them to slice 10b.
- Documents of the current version and `carried-fields-fixture.mjs`: left to later slices.
- The effect of a dish and of the camp's embers, and how the camp keeps embers on lighting and feeding: later slices.
- Mutation testing: `guidelines/testing.md` gives it to the reviewer of the whole change.

## Checks

| Command or method | Result |
|---|---|
| `npm run build`, in a worktree of the head | exit 0 |
| `node --test --test-concurrency=2` on `saved-game-dish`, `random`, `simulation-randomness`, `map-run-repeatability`, `camp-return`, `camp-minutes`, `completed-understanding`, `carried-save` | 148 tests, 147 pass, 1 fails (`carried-save`, the known one) |
| the same on 72 further files of `tests/sim/` that load, save or hand-build a saved game or a camp, through `heavy.py`; the announced files and the files above left out | 1208 tests, 1204 pass, 4 fail: `completion` 1, `saved-game-admitted` 1, `saved-game-suppression` 2, all named by the executor |
| `node .runs/review-slice-10/probe-hostile.mjs` (kept as `reports/review-slice-10-probe.mjs`; its imports resolve from `.runs/review-slice-10/` with a built worktree in `head/`) | 22 cases, 0 unexpected |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 3 errors at `tests/sim/campfire-embers.test.mjs:90,103,113`; a file this range does not change |
| `npx prettier --check`, `npx eslint` on the changed files | pass |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, nothing over a threshold |

Not run: `npm test` (forbidden on this computer); the walk in a browser was not repeated (the executor's cases follow from the requirements, and the slice changes no screen).

## Reaches beyond the dispatch

- D-1024 (searched by identifier) and D-213, each whole: the refusal of embers under a burning fire rests on them.
- `landing.ts`, `world.ts`, `camp-landing.ts`, `camp-minutes.ts`, `camp-state.ts`, `carried-save.ts`, `reset-scope.ts`: passages found by searching the writers of the new fields and of the campfires.
- `task.md` past the named lines (to about line 120), read in the same output; `tests/quality/eslint-size-rules.mjs`.

No row of the plan was missing its words.

## Working copies

`.runs/review-slice-10/` held a worktree of the head (`head/`, with a junction to `node_modules`), the probe and the logs. The junction was removed first, then the worktree (pruned) and the directory. `node_modules` of the task's worktree is still there.

## Unread material

None.

## Searches not found or unclear

None.
