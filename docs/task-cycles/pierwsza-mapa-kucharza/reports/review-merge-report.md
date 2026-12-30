PASS 6215d0a32a857dbc75e9670beeed492ff7232a16

# Review of the reconciliation with main (b242e9e3f and 6215d0a32)

The two sides hold together. No finding.

## Findings

- Critical: none.
- Important: none.
- Minor: none.

## What was checked

- **Conflicts.** The combined diff of `b242e9e3f` in `foundations/decisions.md`, `sim/run.ts`, `sim/data/items.ts` and `view/knowledge-facts.ts` keeps both sides.
  - D-71 drops the lantern's minute and keeps the step of those fed.
  - The list in D-121 matches each decision to its subject (D-1017, D-1110, D-1093).
  - D-1093 and D-1110 both stand.
  - D-344 loses „Latarenka zgasła” and keeps the entries of a portion and of a hunger.
  - The returns of `minuteBeforePick` keep `fed.events` in the branch's places without `lampEvents`.
- **Semantic overlaps read in the diffs of both sides.**
  - `revealedBy` may now be a list (main), and the branch's new dish row with `recipeGiven` fits it.
  - Camp lighting with the lantern, now a tool of uses, against the branch's refactor to `chestRefusal`: the two change different functions of `camp-pick.ts`.
  - `toolsLeftBy` in `game.ts`, the reset and the saved game do not touch the fields of those fed.
  - No removed name (`burning-pieces`, `lanternWentOut`, `burnedFirstLantern`, `lanternMinutes`) remains in `src`, `tests` or `scripts`.
- **6215d0a32.** One line in a test. It expects the `oneAccusative` that the row holds (`item-rows-dishes.ts:55`), which the branch added on purpose.

## Checks

- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: the 2 announced errors only (quotations of D-466).
- `node --test --test-concurrency=2`, through the shared queue, on 18 files, most of them main's changed tests that the merger did not run: exit 1, 293 tests, 286 pass, 7 fail. Log: `reports/review-merge-tests.log`.
  - Files: view `lantern-words`, `tutorial-archetype-window`, `map-window`, `program-editor`, `rule-pick-view`, `world-area`, `world-goods`, `world-goods-look`; sim `first-tools`, `lantern`, `camp-lantern`, `archetypes`, `cooking-tree`, `completed-understanding`, `saved-game-camp`, `saved-game-spells`, `carried-team`, `flint`.
  - 2 fails in `program-editor` (lines 1418 and 2103) are hand lists without „Grzyby z jagodami”. Announced.
  - 5 fails in `saved-game-camp` load the current document. Announced.
- The same 5 confirmed: in a copy of `tests` and `dist`, `reports/merge-probe-fixture.py` added the branch's fields to the fixture, then `saved-game-camp` and `saved-game-spells` gave 32 of 32, exit 0.
- The tests ran on the `dist/` of the worktree, built at 23:53; no file of `src` is newer.
- Not run: `npm test`, `npm run build`, the rest of the sim, view, balance, invariants and quality tests.
- No check ran longer than 15 minutes.

## Declined to judge

- D-1098 (the balance instrument makes the cook's lantern from stock) says nothing of the first lantern a met cook now leaves in the chest (main). Its sentences stay true; whether the instrument should count that lantern is a matter of measurement, outside this merge.

## Reaches beyond the dispatch

- `reports/merge-probe-fixture.py`: read and run on a copy, to confirm the announced failures of `saved-game-camp`.
- `foundations/decisions.md`: D-1098 whole, and searches for the lantern's removed behaviour.

## Working copies

`.runs/review-merge/` (a copy of `tests`, `dist` and `package.json`, and the test log) and two diff files, `.runs/rm-cc.diff` and `.runs/rm-branch.stat`: all removed. The tracked tree is unchanged.

## Unread material

The diffs of the two sides were read for the source files named above and the common files, not for all 102 files of the merge. `foundations/decisions.md` was read by the merge's conflict ranges and by search. The combined diff was read whole. `map-defs.ts`, `map-checks.ts`, `maps.ts` and `camp-minutes.ts` of the branch's side were seen only in part or not at all.

## Searches not found or unclear

none
