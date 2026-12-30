# Merge report — main into task/pierwsza-mapa-kucharza

**Status:** done

**Commit:** `b242e9e3f` (parents `773cc66c8` and `438d77006`), "Merge remote-tracking branch 'origin/main' into task/pierwsza-mapa-kucharza". Not pushed.

**Second commit:** `6215d0a32`, "test: :white_check_mark: expect the accusative of one portion in the row of mushrooms with berries", sent back by the orchestrator: `tests/sim/dishes-data.test.mjs`, 1 line added. After it, `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs` → 0 (11 of 11) and `npx prettier --check` on the file → 0.

No conflicting decision had two meanings that cannot both stand.

## Conflicts and resolutions

`foundations/decisions.md`, 6 places:

1. D-71 (order of a game minute): main's text, which drops the minute of the lantern and the relation to D-1016, plus the branch's sentences on those fed (relation D-1090, the unchecked "step of the satiety of those fed", its complies and violates examples, the Rationale sentence and the Rejected clause). The branch's lantern sentences there are gone, as main removed them.
2. D-121, last sentence: "What extraction, a furnace, the cook, the craftsman and those fed bring, D-958, D-998, D-1017, D-1110 and D-1093 give."
3. D-1006, Verification: main's new example (the first bandage and „Opatrz”, in place of flint and „Skrzesaj”) plus the branch's recipe examples in complies and violates.
4. Two new decisions at one place: D-1093 (branch) and D-1110 (main), both kept whole, in that order.
5. D-344, Rationale: main's text without the lantern sentences, plus the branch's sentences on a portion given, a hunger and the names „Starzec” and „Dziewczynka”.
6. D-344, Rejected: main's text plus the branch's clauses on the names of those fed and on the entries of a portion and of a hunger.

`src/browser/sim/run.ts`, `minuteBeforePick`:

- The doc comment keeps the branch's sentence on those fed and drops the sentences on the lanterns burning.
- The event lists of the four returns keep `fed.events` in the branch's places and drop `lampEvents`, which main removed with `burning-pieces.ts`.

## Other fixes

None. The build and the typecheck passed on the merged tree with no further change.

## Checks

Memory free before the runs: about 17 GB. Test batches ran in 2 processes through the shared queue.

- `npm run typecheck` → 0; `npm run build` → 0.
- `npx prettier --check src/browser/sim/run.ts` → 0; `npx eslint src/browser/sim/run.ts` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1: only the 2 expected errors (quotations of D-466 in `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`).
- `PYTHONPATH=tests/invariants python -B -m unittest tests.quality.test_function_and_file_size tests.invariants.test_simulation_isolation` → 0 (8 tests). Run directly, not through the queue.
- Batch 1, `node --test` of sim `fed`, `mushrooms-with-berries`, `cooking-run`, `camp-cooking`, `dish-effect`, `dishes-data`, `cooking-start`, `first-tools`, `lantern`, `lantern-fire`, `camp-lantern`, `hints`, `loop`, `camp-landing`, `knowledge-seen`, `run-record`; view `mushrooms-dish`, `rule-running-reason`, `body-row-dish`, `counted-name`, `body-row-clothing`, `body-row-explanation`, `rule-fault-words`, `thing-pick`, `knowledge-facts`, `chronicle-entries`, `chronicle`, `map-window`, `lantern-words`; balance `dishes-unmeasured` → 1: 418 pass, 1 fail (`dishes-data`, see Defects).
- Batch 2, sim `minute-span-split`, `action-in-progress`, `encounters`, `catch-up`, `waiting-minutes`, `camp-minutes`, `former-names`, `content-identifiers`, `data`, `carried-versions`, `carried-fields-41`, `carried-save`, `saved-game-made-here`, `saved-game-pieces`, `simulation-randomness`, `pieces`; view `gear-lines`, `lantern-pick` → 1: 446 pass, 9 fail. `content-identifiers` 1, `data` 4 and `former-names` 1 are lists without the new dish (expected); `saved-game-made-here` 3 load the current document (expected, shown by the probe).
- Batch 3, sim `carried-sweep-1..4`, `carried-fields`, `carried-fields-41`, `saved-game`, `saved-game-pieces` → 1: 119 pass, 36 fail: `saved-game` 35 and `carried-fields` 1, the counts executor 7 reported before the merge.
- Probe: `reports/merge-probe-fixture.py` adds `mushroomsWithBerries`, `fed`, `fedStreak` and `longestFedStreak` to `tests/sim/saved-game-fixture.mjs` for a moment (run from the worktree root); then `node --test` of `saved-game`, `saved-game-made-here`, `saved-game-dish` → 122 pass, 1 fail. The one left is "a document at the edges of what the gear admits loads", whose case "a combat result whose backpack holds the whole carrying capacity" builds a backpack from a hand list without the new dish. The fixture was restored with `git checkout --`.
- Not run: `npm test`, the rest of `tests/sim`, `tests/view`, `tests/balance`, `tests/invariants` and `tests/quality`.

## Own-work check

Requirement most likely missed: the events of those fed keep their places in all four returns of `minuteBeforePick` after the lantern's events left. Check: `fed.test.mjs`, `minute-span-split.test.mjs` and the chronicle tests, all passing.

## Defects left uncorrected

`none`. The `dishes-data` failure of batch 1 (the expected `plural` lacked `oneAccusative`, which the branch added in `cc1bc32ee`; not caused by the merge) is corrected in the second commit.

## Walk

No walk: conflict resolution only.

## Other places that state what changed

`none`: the merge resolves the two sides and alters nothing further that a file states. No repository-wide search was made beyond a read of the branch's added decision lines for the lantern, where only the places resolved above stated the removed behaviour.

## Working copies

`.runs/merge/` (under the worktree) held the two resolution scripts, a copy of the base `decisions.md` and test logs; removed. The probe script is kept as `reports/merge-probe-fixture.py`. The build output `dist/` was patched once for a first probe and rebuilt from source right after.

## Reaches beyond the dispatch

`reports/executor-7-report.md`, for the failures measured before the merge.

## Unread material

`foundations/decisions.md` was read by the conflicting ranges and by search, `.the-way/elements/decisions/skill/SKILL.md` was not read: no entry was written or reworded beyond joining the two sides. `executor-1-report.md` to `executor-6-report.md` were not read.

## Searches not found or unclear

none
