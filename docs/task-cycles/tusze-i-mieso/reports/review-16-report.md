PASS d7fe94448b3253b7656f082d78b9f8173ab12774

Review of Slice 16, range `4d79a390f..d7fe94448`. Blocking: 0. Minor: 2. Out of scope: 0.

## Critical

none

## Important

none

## Minor

1. **The reason of an entry can be wrong while a carcass is held, and its count then starts again.** `src/browser/sim/fault-marks.ts:175` (`withBegun`), with `faultSearch` at `:107-130`.
   - What is wrong: the search judges the faults with an empty backpack, so for an unlisted „Opraw” it always finds `notBrought`. `faultInSight` judges with the real backpack. With a carcass held and a threshold in sight, the entry begins as `notBrought` though the fault is `threshold`. At the next change of the program `stillFaulty` sees another reason and drops an entry below 15 seconds, so the count starts again, though D-305 says that a change that leaves the cause leaves the mark.
   - Evidence: `reports/review-16-probe.mjs`. „held + threshold in sight” gives `{"2":{"reason":"notBrought","waitedMs":0}}`, „7 min” gives `waitedMs` 6000, and „after unrelated edit” (only the group renamed) gives `{}`.
   - Why Minor: a carcass is held by a program that names it on neither list only after the player takes it off a list during the run, and the rule must have a threshold fault too. No wrong explanation is shown, since `standingMarks` judges the fault anew, and a mark that already stands is kept with its reason replaced. The executor named the first half of this as unreproduced; the lost count is the consequence it did not name.
   - The comment at `:107` („an empty backpack and gear, which silence none of them”) stays true but no longer says enough: the empty backpack now also decides the reason. Taking the reason from the fault judged in sight would close it.

2. **Doc comments left unwrapped.** `src/browser/sim/rule-faults.ts`, the comment of `faultInSight` (its second line) and the one-line comment of `ruleFaults` run past the width of the text around them. Prettier does not wrap comments, so no check reports it.

## What was checked against the requirements

- The mark needs all of: the carcass on neither list, none in the backpack, a creature of the map that leaves it. Each has a test that fails when the condition is taken out (below).
- It is in sight at the send and at the change that makes it so, and goes when either list names the carcass: tested, and seen to fail when broken.
- It reads the program's lists as they stand now, not the frozen list, as D-1315 gives.
- A rule that has dressed once in the run gets no entry (probe, „dressed once”).
- D-1315, *Verification*: the parts whose examples the change removes are held by the two new tests, which I opened. The explanation stays named as unchecked, with its pair of examples. No binding sentence was altered.
- Save version: `SAVED_GAME_VERSION` is 48 here and 47 on `origin/main`, so no raise is due.
- `putsIn` for „Opraw”: I agree with the executor. `comesAnotherWay`, its one caller, runs only where `supplyOf` finds a rule that gathers the item. The gathered resources are stick, berry, moss, fiber, stone, mushroom, herb and ore, and neither meat nor a carcass is among them. No program reaches it, so no change is right by the *Goal*.
- `ruleFaultWords` throws for `notBrought` until Slice 17. The plan states this for this slice; the branch must not be merged without Slice 17.
- Reserved choice: none. Code made to pass a test: none found. Changed invariant test: none.
- Trust boundary, `saved-game.ts`: the load takes `notBrought` and refuses as `shape` the reasons `NotBrought`, `toString`, `__proto__`, `constructor`, an empty text, null, a number, a list and an object. A crafted `notBrought` mark at a rule „Wędruj” loads, as a crafted reason at any rule did before, shows no mark, and goes in the next minutes.
- The author's own-work check fits the weakest place (the mark going at the listing). Leaving the walk to Slice 18 agrees with the plan.
- Search for other places repeated (`"contradictory"`, `RuleFaultReason`, `FAULT_REASONS`, „nie ruszy”): the only stale one is the comment of `causeOf` in `src/browser/view/rule-fault.tsx`, which the executor names for Slice 17.

## Declined to judge

- The words and the look of the mark: Slice 17.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/sim/rule-faults.test.mjs` | exit 0, 66 of 66 |
| `npm test -- tests/sim/fault-marks.test.mjs` | exit 0, 17 of 17 |
| `npm test -- tests/sim/fault-marks-kept.test.mjs` | exit 0, 18 of 18 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | exit 0, 76 of 76 |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 107 of 107 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx eslint` on `src/browser/sim` and the three changed test files | exit 0 |

Trial breaks, on a copy of the built game, with `rule-faults.test.mjs` and `fault-marks.test.mjs` (unbroken copy: exit 0). Each of the eight made a new test fail: „Wynieś” ignored; „Zabierz” ignored; any listed item counted; the backpack ignored; the map ignored; not in sight at once; not begun at the change; the load refusing the reason.

Probe: `reports/review-16-probe.mjs`. To run it, copy it into `tests/sim/` after a build and run `node tests/sim/review-16-probe.mjs`.

Not run: the full gate, Prettier and the size test (by the handoff, or left on the executor's word: the size test and Prettier exit 0). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/view/rule-fault-words.ts`, `rule-fault.tsx`: what the view does with a reason without words.
- `src/browser/sim/dressing.ts`, `data/resources.ts`, `data/maps.ts`: the carcass of a dressing, what is gathered, which maps have a wolf.
- `.the-way/elements/decisions/template.md`, passages on *Verification*: the form of the changed field.
- `origin/main`, the constant `SAVED_GAME_VERSION`: whether version 48 is out.

## Working copies

`.runs/review-16/` held the copy of the built game and the simulation tests, the trial-break script and the test logs. Removed. No worktree was made.

## Unread material

none

## Searches not found or unclear

none
