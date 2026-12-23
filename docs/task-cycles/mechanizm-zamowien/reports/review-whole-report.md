FAIL 32239d8644c8d1e24a2519136e009142090e092b

# Review of the whole change (bf4a94ca..32239d86)

One blocking finding: the nine new test files of the simulation are not registered in the configuration of the mutation tool, so a test of the gate fails. The behaviour of the game holds: I found no defect in the product code.

## Findings

### Critical

None.

### Important

1. **`stryker.config.json`, `tap.testFiles` — none of the nine new files `tests/sim/*.test.mjs` is listed.** Missing: `order-data`, `kept-out-items`, `saved-game-made-here`, `made-here`, `made-here-kept`, `made-here-reset`, `made-here-leaves`, `order-run`, `order-making`.
   - Why it matters: the invariant says the configuration lists every such file except `rules.test.mjs`. The test that holds it fails, so the full `npm test`, which the repository requires before a merge, cannot pass. A run of the tool with the committed configuration would also leave out exactly the tests that hold this change and report its new code as unprotected.
   - Evidence: `npm test -- tests/quality/test_mutation_test_selection.py` at the head ends with exit 1 and names these nine files. `git diff bf4a94ca..32239d86 -- stryker.config.json` is empty. No executor report names the test or the file.
   - The same failure names `flint.test.mjs` and `mending.test.mjs`. They were missing at the base already and come from task 5 (see *Outside the task*). Adding the nine lines alone leaves the test red until task 5 adds its two.
   - Contradiction: yes — invariant `mutation-test-selection` and D-94 ("The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`").
   - Slices: 1 (eeef40b9, `order-data`), 2 (37a61926, `kept-out-items`), 4 (f78dae27, `saved-game-made-here`), 5 (f200aad6, `made-here`), 6 (8de7113b, `made-here-kept`), 7 (7669b61e, `made-here-reset`), 8 (0670fbfa, `made-here-leaves`), 9 (cf56318e, `order-run`), 12 (91b1ec35, `order-making`). One edit of one file fixes all.

### Minor

2. `guidelines/coding-saved-game.md:91-105, 161-180` — the guideline of the strict load does not name what slice 4 added: the counts of `madeHereCounts` no larger than the backpack holds and of counted items alone, and the optional key `madeHere` allowed only on the pieces of a map run. Its sentence "każdy klucz obecny i żaden obcy" now has an exception it does not say. The code and its tests are right; the next author of the load reads an incomplete rule. (Slice 4, f78dae27; Minor 1 of the review of slice 4, still standing.)
3. `tests/sim/carried-fields.test.mjs:349-352` — the comment says "only a carrying of version 26 shows that the reader carries a field of that version", while the function runs for versions 26 and 27. (Slice 14, 32239d86; Minor 1 of its review, graded the same.)
4. `tests/sim/carried-fields.test.mjs:371-375` — the case of version 27 roughly doubles the time of the file (161 s here), and every raise of the version adds as much again. The plan asks for the check, so nothing needs a fix now. (Slice 14; Minor 2 of its review, graded the same.)
5. `tests/sim/made-here-reset.test.mjs:177-219` — the last test swaps `MAPS.forest` by hand with `try`/`finally`, though `withLaidMap` of `tests/sim/laid-map.mjs`, made in slice 1 for this, does the same and the other tests of the change use it. (Slice 7, 7669b61e.)
6. `src/browser/view/run-header.tsx:263-271` and `src/browser/view/end-window.tsx:95-104` — the block of warnings beside „Restart” stands twice with the same markup and nearly the same comment, and `send-card.tsx:228-232` repeats its inner list. A change of the look of these lines has three places to remember. (Slice 11, ab3f554a and 3fa3d58f.)
7. `tests/sim/order-run.test.mjs:27-51` — `hatchets` and `KIT` repeat those of `tests/view/map-page-setup.mjs`, and the helper `runWith` is written anew in `made-here.test.mjs`, `made-here-kept.test.mjs` and `order-run.test.mjs`. The first repetition has a reason (a test of the simulation cannot import a module that loads jsdom); a small file without jsdom under `tests/sim/` would serve both. (Slices 5, 6, 9 and 10.)
8. `foundations/decisions.md:10304` (D-187, *Rejected*) — a doubled space and a loose join where a rejected way was cut out: "no loot;  no cap of a map at all". (Foundation commit 29afff4a.)
9. `foundations/decisions.md`, lines 12342 and 12423 (D-311), 12884 and 12899 (D-368), and the sentence of the menu „⋯” in D-515 — they still name beside „Restart” only "the warning of a cut trip plan", while the sentence of the kept-out items stands there too. D-188 says it, so nothing contradicts; a reader of those entries alone misses the second line. (Foundation commit 29afff4a.)
10. `src/browser/sim/landing.ts:36-42` — the comment of `dropped` holds a line far longer than the rest and tells more what the function does than why. (Slice 6, 8de7113b.)

### Outside the task

11. Important, not of this change: `tests/invariants/test_cross_part_imports.py` fails at the head: `tests/sim/flint.test.mjs:32` imports `dist/browser/view/item-target-pick.js`, and the part simulation may not depend on browser-view. The line is the same at the base bf4a94ca (task 5).
12. Important, not of this change: `flint.test.mjs` (a8eddb77) and `mending.test.mjs` (399478c7) are missing in `stryker.config.json` at the base already (task 5).
13. Important, not of this change: `foundation_check.py` reports `craftsman-first-maps` (`foundations/invariants.md:1551`) with no test that cites it. The executors report the same on the base; the change does not touch the entry.

Until task 5 fixes 11, 12 and 13, the full gate stays red on this branch even after finding 1 is fixed.

## What was judged

- **Walk of a made piece:** made by „Wytwórz” → marked or counted → kept through copies, equipping, wear and combat → thrown away or used, the uncounted first → count ended by a change of the program or a switch, not by the trip plan → requirement met and the map solved → mark taken off at each of the ways out: the chest at completion, the gear at the end, the merge of a loop, the reader of older documents. No way found by which a mark reaches the team.
- **Walk of a kept-out item:** it stays in the chest at a send, a restart, a loop's next run and a judging, and takes no place in the entry cap; the sentence stands in „Odbiera”, the card, the header, the menu „⋯” and the end-of-run window.
- **Trust boundary, `saved-game.ts`:** 11 crafted documents (`__proto__`, `constructor` and `toString` as keys of the counts, a negative and a huge count, a string, a foreign key on a marked piece, an own `__proto__` on a piece, a mark in the chest, versions 27 and 29) are all refused, none throws, and the untouched document loads.
- **Changed invariants:** `trip-transfer` and `trip-plan-progress`; their tests gained cases and lost no assertion. `save-version`, `saved-game-reader`, `content-identifiers` and `simulation-inputs` hold with their tests.
- **Changed tests:** no expectation was weakened; the changed quotations follow the changed decisions, and `tripWarning` to `tripWarnings` keeps the same cases.
- **Structure and size:** no function or file crosses a threshold of D-425. Growth: `data/maps.ts` 823→879 lines, `landing.ts` 336→364, `saved-game.ts` 1894→1932 (exempt in D-425), `solving.ts` 71→115, `understanding.ts` 1008→1023, `map-lines.ts` 292→340, `end-window.tsx` 282→309, `rule-panel.tsx` 635→641, `run.ts` 763→768, `send-lines.ts` 149→174, `made-here.ts` new with 98.
- **Move because of the threshold (3fa3d58f), compared with WAY-365 read whole up to its examples:** `EndWindowButtons` can change on its own, stands with the data only it reads and changes no behaviour (16 cases of `entry-warnings` pass). It complies.
- **Mutation testing (D-94):** 864 mutants of the whole changed functions in 11 files. `made-here.ts`, `solving.ts` and `couldEverMake` of `understanding.ts` have no survivor. Of all survivors three lie on changed lines: `landing.ts:50` (`>= 0` to `> 0`) and `landing.ts:360` (a cost of 0 paid) are equivalent, and `data/maps.ts:229` alters a word of an error not worth holding. The other 85 lie on unchanged lines; those of `gear.ts` that only change whether the same team object is returned, and `trip.ts:155`, are equivalent. For the rest see *Checks not run*.

## Declined to judge

- The card saying „nie rozwiąże” on a map already solved: it follows D-327 as written; a change of the text is a product decision.
- The size of the button „Zwiń grupę” (40×40 px against the 48 px of D-396): it stood before the change.
- The page that sends again after a 409 with a made-up revision (observed by executor 14): the saver is not changed here.
- Equal widths of the bars in the header at 1280 px after 46a81f11: a matter of look; I opened no browser.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | **exit 1**, one error, finding 13 |
| `python -B .the-way/task-cycle/change_file_sizes.py bf4a94ca 32239d86` | exit 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | **exit 1**, finding 1 |
| `npm test -- tests/invariants/test_cross_part_imports.py` | **exit 1**, 1 of 10 fails, finding 11 |
| `npm test -- <file>`, one at a time: `test_function_and_file_size`, `test_node_test_selection`, `test_quality_invariants`, `test_source_tool_scope`, `test_simulation_isolation`, `test_simulation_type_check`, `test_browser_view_token_values`, `test_design_token_sources`, `test_browser_view_framework`, `test_loop2_balance_skill`, `test_tracked_file_private_paths` | each exit 0 |
| `npm test -- <file>` for each of the 32 changed or new `*.test.mjs` files of the range (21 in `tests/sim`, 11 in `tests/view`) | each exit 0, no failing case |
| `node .runs/review-whole/probe.mjs` (crafted documents) | exit 0, results above |
| StrykerJS part A: `data/maps.ts`, `gear.ts`, `landing.ts` without `landUse`, `made-here.ts`, `pieces.ts`, `programs.ts`, `solving.ts`, `trip.ts`, `understanding.ts` | exit 0, 396 mutants: 355 killed or timed out, 25 survived or uncovered, 16 errors; 8 min 46 s |
| StrykerJS part B: `landUse`, `run.ts`, `saved-game.ts` | exit 0, 468 mutants: 405 killed or timed out, 63 survived or uncovered; 5 min 57 s |
| StrykerJS part C: those survivors against the tests left out of A and B | **stopped at the limit of 30 minutes, no result** |

StrykerJS ran in a copy with a changed configuration: 3 processes in place of 4, the nine missing files added, and 66 of the test files, without the slowest.

Over 15 minutes: part C of StrykerJS, 30 min.

### Checks not run

- The full `npm test`: the handoff forbids it. It cannot pass at this head (findings 1, 11, 12 and 13).
- The survivors of part B on unchanged lines (campfire, eating, patrol, regain of health, older checks of the load) stay unclassified, since part C gave no result. They come from the shortened list of tests and touch no line of this change.
- `foundation_check.py` and the size test on the base: not run; for findings 11 and 12 I read the base's files instead.
- A look in a real browser: not run by me; the executors of slices 9 to 13 report theirs.
- The balance measurement `progression`: not due, no curve, price, healing or reference program changes.

## Reaches beyond the dispatch

None. I changed no tracked file. The tests rebuilt the ignored `dist/` of the reviewed worktree.

## Working copies

- `.runs/review-whole/head` — a worktree of the head with its own `node_modules`, for StrykerJS. Removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole` — the index, logs and probes. Removed. No probe shows a finding, so none is kept.

## Unread material

Of the 84 decisions the index of my selection lists in full I read all 84 as the index gives them, that is their statement and scope, without *Verification*, *Rationale* and *Rejected*; those parts I read only where the change alters them, and in D-94. The 377 listed by heading alone I read by heading.

Decisions bearing on the change left unread in the log beyond a heading or a mention: D-120, D-206, D-213, D-302, D-368, D-425, D-484 and D-515, of which I read what the change alters, the guidelines repeat or the task quotes.

Guideline files not read whole:

- `guidelines/testing.md` — read lines 1-154 and 282-563; the rest unread.
- `guidelines/styleguide-browser-view.md` — read lines 1-104 (the end of the table of roles cut off), 1517-1542, 1631-1674 and 1715-1757; the rest unread.

## Searches not found or unclear

- Places that state the changed sentences („zeruje passę”, „przycięt…”, "clipped plan", "cut trip plan") in `src`, `guidelines`, the skills and the foundation: all agree with the change except those of finding 9.
- Screenshots or other files committed by mistake: none.
- A mention of `stryker.config.json` or of `mutation-test-selection` in the reports of the cycle: not found, which fits finding 1.
