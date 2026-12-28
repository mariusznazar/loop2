PASS b71a96ced1e4e1d3a5dae7d66f2c06149a1639ee

# Review of slice 11 — „Idź — piec” walks to the furnace (58b6e0fd..b71a96ce)

Blocking: 0. Minor: 1. Out of scope: 2 (lines of Declined to judge).

## Findings

### Critical

None.

### Important

None.

### Minor

1. `tests/sim/furnace-walk.test.mjs:79` asserts the exact reason „już przy piecu”. No foundation entry fixes
   this wording: a search for it in `foundations/` finds nothing, and the plan's goal asks only for a reason
   „in the way „Idź — ognisko” gives one there”. `guidelines/testing.md`, „Behaviour, not implementation”, says
   not to pin the exact text of a refusal without a requirement that fixes it. A correct rewording of the
   reason would turn this test red. Asserting that the reason is not null would hold the required behaviour.

## What was verified

- The walk targets the furnace tile revealed or not (D-993); minutes are counted as for the other walks, and
  `longStep` now lists `walkToFurnace` (D-379: each step between tiles). `run.ts` picks `furnaceTarget` for
  the new kind; refusals are „nie ma tu pieca” without a furnace and „już przy piecu” on its tile.
- Refactor `walkingTiles` to `nearestByWalking`: the behaviour of `walkTarget` and `campfireTarget` is the
  same (walk-target, walk-feasibility and campfire tests pass).
- Trust boundary (`saved-game.ts`, `MOVES`): crafted documents with a walk to the furnace are refused as
  `shape` for a null, far, off-map or non-object step and for an extra key in the action. A neighbouring step
  on a map without a furnace loads and finishes without a throw (D-213: the activity is not compared with the
  map's data). Probe: `reports/review-11-probe.mjs`.
- `SAVED_GAME_VERSION` not raised: the document's shape is unchanged; before this commit the walk never
  started, and version 35 is introduced on this branch.
- The author's claim that a user sees no change: no view reads `effect.actions` of a branch; no map in the
  data of the game is given a furnace by this range.
- Foundation: D-993 agrees with what the code does. No foundation entry or invariant test is changed by the
  range. Its quotations in the new test pass the foundation check.

## Declined to judge

- `src/browser/view/end-window-lines.ts:49` `ON_THE_WAY` does not list `walkToFurnace` — outside the slice;
  the plan's slice 24 changes the file and counts „Idź — piec” among „W drodze”.
- `src/browser/view/scene-actions.ts` and `src/browser/sim/data/movements-doings.ts` have no case for
  `walkToFurnace` — outside the slice; the plan's slice 21 changes both.

## Checks

| Command or method | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/sim/furnace-walk.test.mjs` | 0 | 4 pass |
| `npm test -- tests/sim/walk-feasibility.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/walk-target.test.mjs` | 0 | 2 pass |
| `npm test -- tests/sim/campfire.test.mjs` | 0 | 36 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 91 pass |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 28 pass |
| `npm test -- tests/sim/furnace.test.mjs` | 0 | 8 pass |
| `npm test -- tests/sim/repertoire.test.mjs` | 1 | 34 pass, 1 fail: „Wytwórz and Opatrz with the bandage…”, `craft` stays open. The plan (in slice 13's section) records it as left failing by slice 7 until slice 13; not this slice's |
| `python -B -m unittest tests.quality.test_function_and_file_size` (through the queue) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint` on the five changed files | 0 | clean |
| `npx prettier --check` on the five changed files | 0 | clean |
| `node docs/task-cycles/piec-rzemieslnika/reports/review-11-probe.mjs` | 0 | as under „What was verified” |

Not run: the full suite (the cycle's run); mutation testing (the review of the whole change).

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-993 and D-425 whole; passages found by search on „Długi krok”, „Idź — piec”,
  „nie ma tu pieca”, and the passages on the end window and the scene's movements — to judge the refusals and
  the view places the author named.
- `plan.md`: searches for the headings of the slices and for the files the author named, and line 171 — to
  see which later slice holds them and the failing repertoire test.
- `task.md` lines 20-45: item 2 and its neighbours.
- `src/browser/sim/hex.ts` `nearestTile`, `skills.ts`, and the view files the author named.

## Working copies

- `.runs/review-11/` in the task worktree held only the logs of the checks; removed. No worktree or clone
  was made. The tests ran in the task worktree and wrote only ignored build output; `git status` was clean.
- A first empty `.runs/review-11/` made by mistake under the main checkout's `.runs/` was removed at once.
- The probe is kept beside this report: `reports/review-11-probe.mjs`.

## Unread material

None of the dispatch's guideline files and foundation entries. The plan was not read beyond the slice's
section and the searches named above.

## Searches not found or unclear

- No foundation entry gives the wording „już przy piecu” (or „już przy ognisku”).
