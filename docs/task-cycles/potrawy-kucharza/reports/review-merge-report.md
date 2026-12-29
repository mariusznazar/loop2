PASS 29a439ce605ea00383ce3a699180ed67540f1d67

# Review of the merge of main: d85dfcaaf, d24ded8c6, 29a439ce6

The two sides hold together. No finding: 0 Critical, 0 Important, 0 Minor, 0 out of scope. I found no failure that the merge brought.

## What was verified

- **Renumbering (d85dfcaaf).** Over the 1402 text files outside `.the-way` and `.runs`, the commit equals its parent with D-1019..D-1024 replaced by D-1023..D-1027 in one pass, and nothing else.
- **Merge as text (d24ded8c6).** For the 27 files both sides changed, token counts of the merge equal ours + theirs - base. The exceptions are the raise to version 40 with its refused versions 38 and 39, one comment in `tests/sim/data.test.mjs`, and `foundations/decisions.md`, which I compared entry by entry. There D-58, D-376, D-450 and D-479 changed on both sides and keep both meanings. Every other entry equals the side that changed it. Files changed by one side equal that side, except `tests/sim/saved-game-dish.test.mjs` (version 40).
- **Foundation.** D-376 drops main's "checked by nothing" clause about „Czas palenia pieca” and keeps ours about „Działanie potrawy”. I found no contradiction between D-1019, D-1020, D-1021, D-956 and D-1023..D-1027. `foundation_check.py` reports 0 errors, so the merged `icon-credits` row resolves, and the two icon view tests pass.
- **PR 289's card meeting the cook's actions.** A probe called `unusableRules` with „Ugotuj” and „Ugotuj garnek” rules on two maps. The mage and the craftsman get „robi to kucharz” for both. The cook gets „gałąź niewykupiona” for the pot alone. The missing campfire, a lack that can pass, is not counted. The reasons equal those of the map run (D-310, D-1020).
- **29a439ce6.** `passedOverWords` still gives „mag” and „rzemieślnik” with the merged data. The sentence added to `guidelines/coding-saved-game.md` matches `saved-game.ts`, which refuses embers beside a burning campfire on a map and at the camp.

## Failures that remain, and why none is the merge's

With the version 40 fields added at their empty values to `DOCUMENT` and `HEADQUARTERS`, 26 files gave 531 tests, 511 pass and 20 fail:

- version itself: `carried-fields`, `carried-fields-versions` (no `carried-fields-39` yet), the version 39 case of `saved-game-dish` (my patch turned its source into version 40);
- cook's actions and dishes missing from expected lists: 4 in `view/program-editor`, 1 in `view/thing-pick`, 1 in `view/action-suggestion`;
- `saved-game.test.mjs` and `saved-game-camp.test.mjs` (11): their documents of `saved-game-documents.mjs`, hand-built camp, backpack and minute counts lack the new fields. With the documents and the camp filled, 5 of 113 still failed: 2 expected values without the new camp fields, and 3 on the run record or a hand-built backpack. With the two cookings added to `MINUTES_BY_ACTION` and the two dishes to that backpack, those 3 pass (4 of 4 tests matching the name pattern).

So the later slice of the documents must also update `saved-game-documents.mjs`, the `CAMP` of `saved-game-camp.test.mjs`, `MINUTES_BY_ACTION` and the hand-built backpack of the gear-edges test.

## Declined to judge

- The sentences that the cook does not cook yet (`archetypes.ts` `note`, `cookWindow` in `hints.ts`): excluded by the handoff. D-1019 *Verification* asks that the change which gives the dishes correct the window's point, so it is owed before the request.
- Version 40 documents, `carried-fields-39`, effects of dishes, the camp, the views and „Działanie potrawy” (no condition exists yet): later slices.

## Checks

| Check | Result |
|---|---|
| `npm run build` (worktree of the head) | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `npx prettier --check`, `npx eslint` on the two changed source files and the tests of the two later commits | exit 0, exit 0 |
| `node --test --test-concurrency=2`, 26 files, fixtures patched, through `heavy.py` | 531 tests, 20 fail as above; 4 min |
| the same, `saved-game` and `saved-game-camp` with documents and camp filled | 113 tests, 5 fail as above |
| the same, the three record and gear-edge cases patched | 4 of 4 pass |
| the same, 12 files unpatched: `campfire-embers`, `completion`, `data`, `saved-game-admitted`, `saved-game-suppression`, `breastplate`, `furnace-things`, `content-identifiers`, `former-names`, `view/carried-notice`, `view/held-things`, `view/drawings-list` | 238 of 238 pass |
| probes of the card and the maker word | as above |

Not run: `npm test` (forbidden on this computer; CI on the pull request is the gate), `tests/quality`, the whole of `tests/sim`, `tests/view` and `tests/balance` (of balance only `craftwork`, `pieces`, `measured-archetype`), a walk in a browser. The merger's comparison of failing names over all of `tests/sim` and `tests/view` is his claim, which I did not repeat.

## Reaches beyond the dispatch

- `unusable-rules.ts` whole, `carried-programs.ts` (lines 40-135), `saved-game.ts` (lines on embers, by search), the start of `tests/sim/unusable-rules.test.mjs` and parts of the saved-game tests, to run the probes and attribute the failures.
- The diff of the sentence in `guidelines/coding-saved-game.md`.

## Working copies

`.runs/review-merge/` held a worktree of 29a439ce6 (`head/`, with its `.the-way` and a junction to `node_modules`), probe scripts and logs. All removed; `node_modules` of the task's worktree is in place and `git status` is clean.

## Unread material

The remerge diff was read for its first 120 lines (the conflicts of `README.md`, `decisions.md`, `invariants.md` and the start of `coding-simulation-module.md`); the other conflicts and the rest of the merge were judged by the script comparisons above. No guideline file was named by the handoff, and none was read whole.

## Searches not found or unclear

None.
