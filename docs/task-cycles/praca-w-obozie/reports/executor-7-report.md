# Executor 7 report: one game minute of the camp, and the counts of its report

- **Status:** done with concerns (the four under "Concerns")
- **Commit:** 3835a648 on task/praca-w-obozie

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/body.ts` | 6 | 4 |
| `src/browser/sim/camp-minutes.ts` (new) | 282 | 0 |
| `tests/sim/camp-minutes.test.mjs` (new, 22 tests) | 621 | 0 |

## What slice 8 needs to know

- **The functions return the next frame; they do not write into the one given.** Write `frame = campMinuteStarts(frame)` and `frame = campCharacterMinute(frame, index, counted)`. A forgotten assignment loses the minute with no error.
- `campFrame` cuts each camp program once at opening. The cut depends on bought ranks and the Understanding, not on practice, so it holds for a pass as long as the player buys nothing in it.
- The frame has the fields `state`, `store` (chest, pieces, campfire, numbers to leave), `members` (in the team's order) and `report`. There is no function that puts the state of an ended loop back into an open frame. Closing and opening the frame anew gives the same result, since the first minute of a pass always picks; it costs one more pick for each standing character.
- `campCharacterMinute` does not check that the character is at the camp. The caller passes only those that are. A character with no minute in the pass gets no entry written.

## Checks

Tests, stryker and nothing else ran through `heavy.py`.

| Command | Exit code |
|---|---|
| `npm test -- tests/sim/camp-minutes.test.mjs`, on functions that returned the frame unchanged | 1: 22 of 22 failed |
| the same after the first implementation | 1: 20 passed, 2 failed (below) |
| the same on the committed code | 0 |
| `npm test -- tests/sim/body.test.mjs` | 0 |
| `npm test -- tests/sim/map-run-repeatability.test.mjs` | 0 |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | 0 |
| `npm test -- tests/sim/camp-pick.test.mjs` and `camp-landing.test.mjs`, before the last small edit of `camp-minutes.ts`, which neither imports | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0 (0 errors) |
| `npm run typecheck` | 0 |
| `npx eslint` and `prettier --check` on the three files | 0 (eslint failed once before, on an unused variable of the test, corrected) |

- Of the 22 failures of the first run, 19 failed on their assertion for the expected reason. Two stopped with a TypeError, because the report had no line to read: "an action begun before the absence..." and "standing with no reason...". One, "the camp after an absence loads...", failed on its assertion, but because of its fixture, as the next point says.
- The two failures after the first implementation were faults of my test, not of the code. The load refuses a game with no save time, so the test now stamps one with `withSaveTime`. The scenario of the comparison did not let its fire go out, so its starting fire and its length changed. No expected value was changed to fit a result.
- The case "no state and no frame given is changed" carries the line `invariant: simulation-inputs`. It was seen failing in the first run, on its result and not on a changed value: I did not break the code to write into a frame. The existing `simulation-inputs.test.mjs` calls the new exports too.
- Not run: the full `npm test` (left to CI), `tests/quality` (so the size rule was not run; the longest function has 29 lines and the file 282, against 200 and 800) and `sweep` (see "Concerns").
- No check ran longer than 15 minutes.

### Mutation test of `camp-minutes.ts`

It ran with a temporary config that held only `camp-minutes.test.mjs` as test file, 2 processes and a 20-second limit. Lines 1-56 (imports and types) were in no range.

| Lines | Mutants | Survived |
|---|---|---|
| 57-109 | 23 | 2 |
| 112-131 | 13 | 2 |
| 133-155 | 22 | 4 |
| 162-173 | 18 | 1 |
| 176-206 | **35** | 3 |
| 215-236 | **28** | 1 |
| 238-282 | **41** | 0 |
| again after the corrections: 103-108, 175-187, 191-205, 214-224, 225-235 | 7, 9, 24, 11, 15 | 0, 2, 0, 0, 0 |

- Real gaps, closed with a case each: two stops "leave at least N" of different items were not told apart by any test; a loaded entry with both an action and a reason could have been counted as a stop.
- Two survivors stood on a doubled lower bound of the campfire. I removed the second one (`Math.max`).
- Left as equivalent: seven in the guard. They make it pick more often, which gives the same result and only costs time, or they count the numbers from the other side. That group includes both survivors on the comparison of the list of pieces: every change of that list that can matter to a pick comes with a new chest object. The plan names the list, so the comparison stays.
- Left as equivalent: the two on `case "full"`, where `undefined` compares like `null`.

## Own-work check

- **Requirement most likely unmet:** a pass of many minutes gives the same game as the open game, that is, the guard of a standing character leaves nothing out.
- **Check:** a throwaway script made 600 random games of 1 to 5 characters of both archetypes, with random programs (all five camp conditions, the opposite direction, nested lists, 13 actions), stocks, fires and numbers to leave. It compared one pass of 700 minutes with 700 passes of one minute, and checked that no line stands longer than its minutes.
- **Result:** 0 differences. 713 lines held practice and 996 held a stop. It ran on the committed code; it does not cover a loaded action under way or loops.
- **Time**, in Node on this computer, 6 characters over 60 days (518 400 character minutes, all counted): 0.1 s standing, 1.0 s eating without a break.

## Walk

The change alters nothing a user sees: no code of the game calls the module yet, and the fall of satiety in `body.ts` is the same expression in a function.

## Concerns

1. **I broke the limit of 25 mutants at once.** Three ranges held 35, 28 and 41, because I sized them by eye. Each run ended in under 30 seconds with 2 processes and nothing failed. The later runs hold at most 24.
2. **The frame is returned and not written into**, unlike the wording of the plan. The invariant `simulation-inputs` says no exported function changes a value passed to it, and the frame is such a value. Rejected: a frame changed in place, which breaks the invariant. Cost if wrong: one small copy for each minute of a character, inside the times above.
3. **The proof of `guidelines/coding-simulation-module.md` for a change that is not to alter the play, an identical `sweep` before and after, was not run.** The slice's *Checks* do not name it. What stands in its place: the expression moved unchanged, and `body.test.mjs` passes. Neither is that proof.
4. **The reason of an action that ended in nothing does not always reach the card.** `camp.stop` holds what the pick after it gives. Where another action starts at once, or no rule holds, the card shows that and the reason stands in the report alone. To do 6 says "karta i raport podają to jako powód". The usual case, the same rule refused again, does show it.

## Choices

- **Which minute belongs to what.** A counted minute belongs to what the character does after its pick. So an action holds exactly its length, from the minute it starts to the one before it lands, and the minute it lands in belongs to what follows. Rejected: giving the minute to what stood before the pick, which would leave the first minute of a character back from a map out of its stop, so an absence spent wholly standing would not read as such. Cost if wrong: a minute's difference in the report.
- **The limit of a failed action.** The stop of the current minute is added first, then the length of the failed action, up to the minutes not yet counted. Where nothing is left, no entry is added.
- **What makes reasons equal:** the kind together with its cause, its item or its lack of energy. "The campfire went out" and "went out, no nature energy" stay two entries.
- **Satiety or energy above the cap** is not cut at the start of a minute; it falls from where it stands, as on a map (D-386).

## Foundation parts that a test now holds

*Verification* of D-1004 and D-1007 says no test checks any part. `camp-minutes.test.mjs` now holds, by `decision:` lines:

- D-1004 "A character at the camp works by a camp program of its own, and its satiety falls there as on a map while it eats from the chest." (the fall of satiety)
- D-1004 "No character dies at the camp."
- D-1004 "Neither hunger nor an extinguished campfire breaks off an action under way: the character only starts no next one."
- D-1004 "A character with a camp program eats by the rule of that program, and one with none eats by itself."
- D-1007 "Nature energy comes back at the camp as on a map, from 60 satiety (D-377), and where its lack stops the work, that lack is named as the reason of the stop (D-447, D-1009)." (the return of energy)

D-1002 stays without a test here: this module knows no clock and no pace. Its test belongs where real time is turned into minutes.

## Other places that state what changed

- Searched `satietyLossPerMinute` and the names of the camp modules in the repository. No text states the moved expression.
- `guidelines/coding-simulation-module.md`, table "Files of this kind" (outside my *Change*, not changed): no row for `camp-minutes.ts`, nor for `camp-state.ts`, `camp-pick.ts` and `camp-landing.ts`.
- Repeats, named and not merged, since their other files are outside my *Change*: the deep-freeze helper `frozen` of my test stands in like form in `camp-landing.test.mjs` and `camp-pick.test.mjs`, and under a like name in 15 more files of `tests/sim/`, which I did not compare. The short constants for actions and stops (`EAT_BERRY`, `MISSING`, `FIRE`) repeat those of the two camp tests.

## Reaches beyond the dispatch

- `camp-pick.ts`, `camp-landing.ts`, `camp-state.ts`, `data/camp.ts`, `data/camp-programs.ts`: the functions the slice joins.
- `program.ts`, `understanding.ts`, `programs.ts` (passages): whether a pick or the cut of a program reads something the guard does not.
- `saved-game.ts` (passages): what the load takes of an entry and of a line, and why the test's game was refused.
- `foundations/`: `simulation-inputs`; D-377, D-386 and D-425 in part.
- Task lines 20, 21, 45, 48, 53, 56, 116-136, 216, 238 and 240, found by the word "karta": what the card shows after an action that ended in nothing.
- The tests and fixtures of slices 5 and 6, and the head of `simulation-inputs.test.mjs`.

## Working copies

`.runs/executor-7/` held scripts, logs and the temporary Stryker config; removed. Two logs directly under `.runs/`, `ex7-red.txt` and `ex7-green.txt`, stood outside my directory by mistake; removed too.

## Unread material

none

## Searches not found or unclear

- The plan asks for a frame changed by its functions, while the invariant `simulation-inputs` forbids an exported function to change a value passed to it; the handoff does not name that invariant.

## Problems

none beyond the concerns above
