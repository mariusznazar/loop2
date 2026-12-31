PASS ab27a0f58b6b9ba9dd727fb2b5434b910abd8ffd

Review of the whole change, range `41339c38bb9069d641334a831165bf981af6c45c..ab27a0f58b6b9ba9dd727fb2b5434b910abd8ffd`. Critical: 0. Important: 0. Minor: 12 within the task, 1 outside it. The worktree stands at the head, clean, with `.the-way` at the pinned commit.

No full run of the tests exists for this head. The last one, https://github.com/mariusznazar/loop2/actions/runs/53002363678, ran on `2a8acf257` and failed (9 of 7848); `ab27a0f58` fixes those nine. CI has to pass on the request before the merge.

## Critical

none

## Important

none

## Minor

1. **For the human: the mark at „Opraw” stays when the player writes the carcass on the list in Programy.** Slice 16 (`4d79a390f..d7fe94448`) and D-1315.
   - The task says: „Znak patrzy na listę w programie, więc po dopisaniu tuszy znika od razu”. The code reads the copy the map run carries out, as D-1315 says ("of the program that the map run carries out"), and the screen of a map run has no editor of the lists.
   - So a player who does what the explanation asks still sees the mark until he switches the character to that program or starts the next map run. The walk of Slice 18 shows it (`executor-18-report.md`, Observations 1).
   - Not blocking: the explanation itself says it works from the next map run, the mark is right for the copy, and the choice is recorded. It was made in the author's name and he has not confirmed it, so he should hear of it.

2. **No test holds that the mark needs a creature that leaves that very carcass.** `src/browser/sim/rule-faults.ts:233`, Slice 16.
   - With `piece.item === item` replaced by `true`, `rule-faults`, `fault-marks`, `fault-marks-kept` and `rule-faults-reference` all pass. The one case of the condition uses Skraj lasu, which has no creature at all.
   - Consequence: a later break would put the mark, with an untrue explanation, on „Opraw — Tusza niedźwiedzia” on a map with wolves alone. The code of today is right.
   - Fix: a case in `tests/sim/rule-faults.test.mjs` with the carcass of the bear on `forestPack`, expecting no fault.

3. **No test refuses a badly formed `dressingRandom`.** `tests/sim/saved-game-dish.test.mjs:142`, Slice 11 (its review's finding, still open).
   - With `uint32(...)` taken off both places of `saved-game.ts` (2025, 2412), `saved-game-dish`, `saved-game-camp` and `carried-fields` still pass. The code refuses such values today (probe of the review of Slice 11).
   - Fix: run the two loops over `WRONG_STREAMS` for `dressingRandom` too.

4. **An entry of a mark can begin with the wrong reason while a carcass is held off both lists.** `src/browser/sim/fault-marks.ts`, `withBegun` with `faultSearch`, Slice 16 (its review's finding, still open).
   - I ran `review-16-probe.mjs` on the head: the entry begins as `notBrought` though the fault in sight is a threshold, and an unrelated edit of the program then drops its count (`waitedMs` 6000, then no entry).
   - No wrong explanation is shown; the mark only comes later. It needs a carcass taken off the list during the map run and a threshold fault at the same rule.

5. **Two *Verification* fields call unchecked what a test holds.** `foundations/decisions.md`.
   - D-1312 names as unchecked what „Dokładne cięcie” gives at the camp. `tests/sim/camp-dressing.test.mjs:130` ("the piece more of „Dokładne cięcie” finds its place in the chest, not in a backpack") holds it: the extra piece, the draw, and the piece lost in a full chest. Slice 14.
   - D-121 names as unchecked what a first beaten wolf brings of its carcass and of meat. `tests/sim/discovery.test.mjs` (`WOLF_ITEMS`) holds the list for a beaten wolf, with room and without, and `tests/sim/data.test.mjs` (`ROWS`) holds the events of the data for both animals. Slice 9.
   - Consequence: a reader checks by hand what a test holds. The tests also lack the matching `decision:` lines.

6. **Two new files are missing from the tables "Files of this kind".** `src/browser/sim/dressing.ts` in `guidelines/coding-simulation-module.md` (Slice 12) and `src/browser/sim/data/item-rows-meat.ts` in `guidelines/coding-content-data.md` (Slice 9). The siblings `places.ts`, `map-food.ts` and `branches-of-dressing.ts` were added. Some older files are unlisted too, so the tables were not complete before.

7. **Comments in tests that the change made untrue.** `tests/sim/places.test.mjs:2` and `tests/balance/stock-places.test.mjs:2` say that no thing of the data takes more than one place; since Slice 9 two carcasses take 5. `tests/sim/saved-game-fixture.mjs:80` and `tests/sim/saved-game.test.mjs:113` list the generators of the full document without that of the dressing (Slice 11, still open). `tests/sim/free-places.test.mjs:1`, `gather.test.mjs:20`, `loot.test.mjs:3` and `traits.test.mjs:24` still say that the backpack counts pieces (Slice 4).

8. **The skill of the balance instrument states the old rule of a full chest.** `.claude/skills/loop2-balance/SKILL.md:401` and its copy in `.agents/`: "holding as many pieces as the game's chest takes". By the changed D-952 it is a chest with no free place. Slice 4; Slice 5 named it and nobody changed it.

9. **A citation of the wrong source.** `tests/sim/saved-game-fixture.mjs:84-86` cites D-206 for rewriting the document without another raise of the version; only `guidelines/coding-saved-game.md` says that. Slice 7 (its review's finding, still open).

10. **Repeats that can be one.** Whether a thing is a carcass is asked by a private `isCarcass` in `src/browser/sim/loot.ts:75` and again in `src/browser/view/chronicle-entries.ts:659` (Slice 15): export the first. "Draw only where the chance is above 0, move the state, compare" stands in `cooking.ts:177`, `dressing.ts:72` and `landing.ts:96` (Slice 13); a small shared function would hold D-22's order in one place. The camp helpers of `camp-dressing.test.mjs` repeat those of `camp-cooking`, `camp-minutes` and `camp-energy` tests (Slice 14). None changes behaviour.

11. **Doc comments run past the width of the text around them.** `rule-faults.ts` (`faultInSight`, `ruleFaults`), `types.ts` (`RuleFaultReason`), `camp-pick.ts` (`chestRefusal`), `cooking.ts`, `data/maps.ts` (`composeMaps`), `view/knowledge-facts.ts`. Prettier does not wrap comments. Slices 2, 4, 15, 16.

12. **The table of the walk gives "not walked" with no reason.** `executor-18-report.md`, 11 cells and the section "What I did not check". Tests hold the behaviour of these cells, but nobody has seen on the screen: a bear's carcass taken or dressed, „Zostaw co najmniej” at a carcass, an earning loop with a carcass, and the mark going after a change of the list on a phone. Slice 18.

Outside the task:

- At 360 px the row of tabs of Wiedza is wider than its frame (516 against 352 px) and scrolls sideways (`executor-18-report.md`). Nobody compared it with the base, and the shared tab bar is made to scroll, so it may be as intended.

Closed since the slice reviews:

- Slice 11, the generator lost at the end of an action on the map: `tests/sim/dressing-tree.test.mjs` now catches it (exit 1 with `run.cookingRandom` put in its place in `run.ts`).
- Slice 12, D-1312's *Verification*: rewritten in Slice 13; only the part in finding 5 remains.

## What was judged

- **Places** (Slices 1, 4, 5): every question of room reads `places.ts`; the lists, the caps, the chest, the loot, the camp and the screens count places; „Zapas” counts pieces. What still counts pieces is in the reports of the balance instrument.
- **The food kept out of the chest, on the maps as `main` has them:** I printed `keepsOut` of every map from the built game. Las — rozstaje keeps out every food, dishes included, the carcasses and meat. Las — młodnik and Zbocze — hala keep out the same without the three dishes, beside their own fibre, and stick and fibre. No other map asks for those fed, and the order of the old entries is kept.
- **The merge** (`74400c7b9`): its four conflicts are resolved rightly; the counters in places stand together with what `main` brought to the same screen.
- **Carcass, dressing, tree, camp, chronicle, mark, icons, save version 48:** agree with D-1310 to D-1315 and the changed decisions. `main` still has version 47, so 48 is free.
- **`ab27a0f58`** (the fix of the nine tests): no assertion is weakened; the expected lists grew, or the case got what the new things need.
- **Changed invariant tests:** no file of `tests/invariants/` changed. `kept-out-items` (`trip-transfer`) got longer expected lists, from D-1092 and D-1290; `agreement` (`instrument-game-agreement`) got one case more; the tests of `save-version` know version 48. Each has its source in the task.
- **Trust boundary:** the load reads `dressingRandom` as a 32-bit whole number and the reason of a mark from a closed list; the probe refused `NotBrought` as `shape`. The five icons are plain paths (review of Slice 6).

## Declined to judge

- D-1315 gives the mark only on a map one of whose creatures leaves the carcass; the task does not say so. The narrowing keeps the explanation true. Whether the player should also hear of it elsewhere is the author's to say.
- How the drawings and the movement of the cook look: seen by the reviewer of Slice 6 and in the walk, not by me.
- „Czeka na 3 mięsa” in the mark of a threshold, a counted form of a mass noun: correct by the data's forms, awkward to read.

**Parts neither checked nor named:** none.

**Checks the product gives this review:** the mutation run by StrykerJS on the changed rules of the simulation (`guidelines/testing.md`, "Mutation testing"): **run**, exit 0, 1 minute 18 seconds. 261 mutants in 8 files, 10 test files found: 226 killed, 23 survived, 8 not covered, 4 did not compile. Output: `reports/review-whole-stryker.log`.

- Ranges: `dressing.ts`, `places.ts` and `data/map-food.ts` whole; `loot.ts:38-77`; `rule-faults.ts:230-251`, `318-321`, `452-460`; `trip.ts:41-90`; `camp-pick.ts:277-285`; `completed-understanding.ts:64-77`. Tests: `dressing`, `dressing-tree`, `camp-dressing`, `loot`, `places`, `rule-faults`, `fault-marks`, `completed-understanding`, `trip`, `kept-out-items`.
- Not covered by the run: the changed lines of `gathering.ts`, `cooking.ts`, `branch-actions.ts`, `extraction.ts`, `furnace.ts`, `waited-things.ts`, `camp-landing.ts`, `landing.ts`, `character.ts`, `game.ts` and `run.ts`.
- `loot.ts` and `places.ts`: nothing survived.
- `rule-faults.ts:233`: a real gap, finding 2.
- `rule-faults.ts:242`: caught by `rule-faults-reference`, which the run did not take (tried by hand, exit 1).
- `rule-faults.ts:455-460` (3): lines of `main`, where the change touched only the comment.
- `dressing.ts:20, 36-39` (7 and 1 not covered): the bare verb and `madeBy`, read by the price, the waiting lines and the camp card, whose tests were not given to the run.
- `dressing.ts:61` (4): the carcass gone at the end. On the map no other action runs beside a dressing, and at the camp the refusal at the end catches it first; not reachable, not worth holding.
- `dressing.ts:74` (`<=` for `<`): one value of 2^32; not worth holding.
- `camp-pick.ts:284`: a carcass frees 5 places and gives at most 5 meat, so its meat finds no room only in a chest over its cap; not worth holding.
- `completed-understanding.ts:71, 73` (3) and `map-food.ts:21, 22` (2): equal results on the game's data.
- `trip.ts:76-77` (7 not covered): `letsIn`, not changed here.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 41339c38… ab27a0f58…` | 0 | read; no file jumps |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| the mutation run above | 0 | classified above |
| `node --test` on the built game, unbroken: `rule-faults`, `fault-marks`, `fault-marks-kept`, `rule-faults-reference` | 0 | each file |
| the same four, `leftOnMap` true for any loot | 0 | finding 2 |
| the same four, the test for a dressing taken off | 1 | `rule-faults-reference` catches it |
| `dressing-tree`, `run.ts` landing `cookingRandom` as `dressingRandom` | 1 | caught |
| `saved-game-dish`, `saved-game-camp`, `carried-fields`, `uint32` taken off `dressingRandom` | 0 | finding 3 |
| `review-16-probe.mjs` on the head | not recorded (piped) | finding 4 |

Not run: the full gate (CI runs it on the request); the tests the run on `2a8acf257` gave green; the nine repaired tests (their agent's report gives them green, I read the diff only); a browser (the walk is Slice 18's); the sweep of the 74 programs (done by the orchestrator, taken over as given). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- The other slice executors' reports (6, 7, 11, 12, 16), searched for concerns only.
- `main`, the constant `SAVED_GAME_VERSION`; the state of the CI run through `gh run view`.
- `foundations/invariants.md`, eight entries by name; `foundations/glossary.md`, searched.

## Working copies

`.runs/review-whole/copy` (a worktree of the head, with `.the-way` populated and `npm ci`) and the logs and index beside it in `.runs/review-whole/`: removed with `git worktree remove --force`, `git worktree prune` and the removal of the directory. Kept in `reports/`: this report and `review-whole-stryker.log`.

**Unread material:** Of the 225 decisions of my index, 22 were read whole or up to their *Rationale*; the others of the index only as shortened openings, and not all of those.

- Decisions bearing on the change and read only in part, by their changed sentences and *Verification*: D-187, D-188, D-184, D-290, D-311, D-340, D-376, D-416, D-447, D-479, D-495, D-503, D-548, D-952, D-992, D-1024.
- Guidelines not read whole: `styleguide-browser-view.md` (by search), `coding-simulation-module.md` and `coding-browser-module.md` (the rules and examples, not the whole tables), `coding-balance-instrument.md` (the rules and examples). Read whole: `coding.md`, `testing.md`, `coding-content-data.md`, `coding-saved-game.md`.
- Code outside the diff: only the functions the diff calls.

**Searches not found or unclear:** none.
