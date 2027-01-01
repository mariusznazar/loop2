# Executor report: slice 4

**Status:** done with concerns (the concerns: stale *Verification* sentences in the foundation, outside my *Change*; seven foundation-check quotation errors that are not this slice's to fix).

## Commit and files
Branch `slice/rekordy-4`, base `0c5b56a1c`: `03362e17231b0147869d4f0700fff283cc881339`.

| File | + | - |
|---|---|---|
| `src/browser/sim/journey-records.ts` (new) | 59 | 0 |
| `src/browser/sim/game.ts` | 2 | 1 |
| `src/browser/sim/journey.ts` | 15 | 22 |
| `src/browser/sim/resurrection.ts` | 3 | 3 |
| `src/browser/sim/revealing-events.ts` | 32 | 21 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `tests/sim/journey-practice.test.mjs` (new) | 334 | 0 |
| `tests/sim/journey-discoveries.test.mjs` (new) | 81 | 0 |
| `tests/sim/journey-run.test.mjs` | 29 | 4 |

## Checks
- `npm ci` through the shared queue: exit 0.
- Failing first: `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/journey-discoveries.test.mjs` before the code: exit 1. Some cases of that first run failed also through mistakes of my new tests (the camp tile already revealed, `toItsEnd` read wrongly), which I fixed, so the invariant's proof is the next line.
- Invariant `journey-practice` seen failing: with `withPracticeCounted` broken for a moment (`!("practiceFrom" in after)` negated), `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs`: exit 1 (3 cases); restored: exit 0.
- Lighting, failing first: after the threshold rule and before the change of `revealing-events.ts`, `node --test --test-concurrency=2 tests/sim/journey-discoveries.test.mjs` with the direct `happened` assertion: exit 1 (5 of 5); after: exit 0.
- `npm run build`, then `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/journey-discoveries.test.mjs tests/sim/journey-run.test.mjs tests/sim/journey-pace.test.mjs tests/sim/death.test.mjs`: exit 0, 77 pass. After a Prettier rewrap of the practice test, that file again: exit 0, 10 pass.
- `node --test --test-concurrency=2 tests/sim/loop.test.mjs tests/sim/skills.test.mjs tests/sim/furnace-discovery.test.mjs tests/sim/mushrooms-with-berries.test.mjs tests/sim/import-cycles.test.mjs` (shared queue): exit 0, 94 pass.
- `npm run typecheck`: exit 0. `npx eslint` on the changed code and test files: exit 0.
- `npx prettier --check`: exit 1 once (practice test), fixed with `--write`, then exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 7 errors, all "quotation stands in no binding sentence": D-546 in `tests/sim/carried-journey.test.mjs` (79, 103, 362), `carried-versions.test.mjs:1446`, `closed-outings.test.mjs:303`; D-200 in `journey-beside.test.mjs:195` and `journey-run.test.mjs:536`. None is a quotation I wrote; the plan and handoff expect the ones Slice 1 left (D-200 of journey-run goes to Slice 9). I did not run the check on the base.
- `python -B -m unittest tests.quality.test_function_and_file_size` (shared queue): exit 0.
- Not run: the full suite and the directories `tests/sim`, `tests/view` (limits of the user; CI runs them). `tests/sim/journey-beside.test.mjs` and the view tests of a journey are not in my *Checks* and were not run.
- No long measurement; no command over 15 minutes.

## Own-work check
Requirement (task, To do 3, last point): an action nearer than the threshold discovers things and trees as before. Check: the five lightings in `journey-discoveries.test.mjs` compare discovery and Understanding at threshold 0 and 1; the only other place that read practice for a discovery was `practised`, now gone, and a search for `run.practice` / `after.practice` shows no other reader in the rules of discovery. Result: pass.

Note on that test: with the rule placed at the end of the minute, `discover` still sees the practice the effect added, so the threshold comparison alone would also pass with the old `practised`. The direct `happened` assertion (practice unchanged, fire started) is what holds "read the effect itself".

## Walk
This slice alters what a journey pays and zeroes, which a player sees on the character's screens. My section of the plan names no screen and no walk, and I made none in a browser: the screens of the records and of practice are other slices' work. Left to the slice or step that walks them: practice paid after a return, nothing paid after a death or „Zakończ", „Najdalej z powrotem" at 0 after a death that takes all. Simulation-level cases are covered by the tests above.

## Reaches beyond the dispatch
- `guidelines/coding-simulation-module.md` read whole (the file I changed).
- `src/browser/sim/landing.ts` (lighting effects), `data/skills.ts`, `data/campfire.ts`, parts of `data/items.ts`, `program.ts` refusals: to define "a fire started" and build the lighting states.
- Parts of `tests/sim/loop.test.mjs`: how an earning loop's death is driven.

## Working copies
`.runs/executor-4/` inside the side worktree (logs and one backup of `journey-records.ts`); removed with `rm -rf` after the commit.

## Other places that state what changed
Searched the tracked files (without `.the-way` and the carried documents) for journey with practice in Polish and English, "pays no practice", `practised(`, "practice gathered on a journey".
- Changed: the doc comments of `advanceJourney` and `withReturnSettled` (`journey.ts`) and of `teamAfterDeath` (`resurrection.ts`).
- Named only, outside my *Change*:
  - `foundations/decisions.md`, D-190 *Verification* (about line 7340): "No invariant and no test checks what a death does to the records of journeys." The three death cases of `journey-practice.test.mjs` now do.
  - `foundations/decisions.md`, D-1531 *Verification* (about line 18024) and D-1532 *Verification* (about line 18039): "No invariant and no test checks any part of this decision." Parts are now tested (records after a death and a return; a changed program).
  - `foundations/decisions.md`, D-1530 *Verification* (line 18004): "what a death, „Zakończ” or „Restart” costs" unchecked; their paying no practice is now tested.
  - `src/browser/view/world-area.tsx:179`: "A journey has no line of the practice." Still true until the slice of the screen.
- D-546 sentences "no practice paid" in the carried tests belong to the carrying, not to this slice.

Code taken over: none. `teamHavingBeen` moved from `journey.ts` to `journey-records.ts` and now shares `withTraveller` with the payment.

## Choices
- The rule is a call `run = withPracticeCounted(run, finished.run)` replacing `run = finished.run` in `passMinutes`, beside the count of `farthest`. Rejected: filtering inside `run.ts` at each landing and in the fight (many places). Cost if wrong: small, one line.
- Payment and `teamHavingBeen` stand in `journey-records.ts` with the practice rule. Rejected: leaving them in `journey.ts`. Cost: a move to undo.
- A lit thing is recognised by a burning item with all its minutes left; a campfire by burning after on a tile where none burned before. Rejected: comparing the count of burning items (a thing burning out in the same minute hides the new one).
- The journey-practice test covers the ends by return, death, „Zakończ” and „Restart”; the end by the carrying of the saved game, which the invariant also names, is not covered here (not in my section).
- In `journey-run.test.mjs` two cases changed because the requirement changed (D-1530, D-1531): the return now expects the practice paid and both records, the death expects „Najdalej” raised.

## Unread material
`tests/sim/journey-fixture.mjs`, `guidelines/coding.md`, `guidelines/testing.md`, `furnace-discovery.test.mjs`: read whole. Others named in *Read*: the named ranges. none unread.

## Searches not found or unclear
none

## Problems observed
- A `Bash` call was stopped once by the guard hook for `rm` with a glob after `cd`; repeated as `rm -rf` of the directory by full path.
