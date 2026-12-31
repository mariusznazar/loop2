# Findings of the review of the whole change (PASS ab27a0f58): Minor within the task

In the reviewer's words.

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
