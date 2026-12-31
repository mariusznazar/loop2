PASS 707d02dc6305b5706c86ad63c8efe90abd26e300

Review of the reconciliation with the target branch: merge commit `707d02dc6`, parents `73ad44650` (task) and `47a900b30` (`origin/main`), merge base `fb2698582`. The two sides hold together.

## Findings

Critical: none. Important: none. Minor: none.

## What was judged

- The merge commit holds no hand edit: `git merge-tree --write-tree 73ad44650 47a900b30` gives the tree of the commit, `43a632ee32fc5b8bb3b49b7dc9681c4c6dc7f746`.
- Only two files were changed on both sides.
  - `foundations/decisions.md`: main changed D-213, D-466 and a rationale sentence on the balance instrument's enchanting and added D-1340; the task changed the example of the decision on areas (D-282), D-276 and D-515 and added D-1420. The entries are different, the numbers do not collide, and no sentence of one side speaks of what the other changed.
  - `tests/view/map-catalog.test.mjs`: main moved the counts of maps to 50; the task added one `decision:` line of D-276 to another case.
- Source: main changed in the browser view `combat-line.ts`, `rule-pick.tsx` and `rule-row.tsx`, and in the simulation the rules of a fight, the reader of saved games and the map data; the task changed the screen of a map run, its tabs and the hint of a discovery. No file is shared. Neither side changes a function, a type or a class the other uses; the one import the task adds, `TERRAIN_TAB_NAME` from `sim/data/hints.ts`, makes no import cycle with main's new `combat-rules.ts`.
- The five new maps are 5 x 5 or 6 x 6, sizes the game already had, so the drawing under "Teren" meets no new shape. They add no sentence, tab or hint that names the phone's tabs.
- Remaining places that name the three old phone tabs, searched by "Plecak", "Teren", `phoneTab` and `PhoneTab` in the whole merged tree: main brought none.
- `guidelines/testing.md`, new text: groups of versions of the saved game, and Node test files dealt to the parts of the gate by the checksum of their names. The task adds no test file and touches no test of the saved game, so neither reaches it. `guidelines/coding-content-data.md`: main adds the row of `map-rows-mage.ts`; the task's data file, `hints.ts`, already has its row and stays a constant with no clock or environment.
- D-1340 and D-466 bear on the map data alone, D-213 on the load of a saved game; the task touches neither. The pick of a phone tab is not in the save, as D-515 says.

No invariant test was changed by the task side of the merge.

## Declined to judge

- The content of main's own commits (the maps, the rules of a fight, the groups of versions, the shares of the gate): reviewed in their own requests; judged here only where they meet the task's change.
- The task's own change apart from the merge: reviewed earlier in the cycle.

## Checks run

- `git merge-tree --write-tree 73ad44650 47a900b30`: exit 0, tree equal to the commit's.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B reports/review-merge-quotes.py` (kept beside this report): each one-line `decision:` quote of the tests looked up in its entry of the merged `foundations/decisions.md`: 9284 quotes, 0 not found.
- In the working copy: `npm ci` through `heavy.py`, exit 0; `npm run build`, exit 0.
- In the working copy, `node --test --test-concurrency=2` on 20 named files: exit 0, 350 tests, 350 pass, 0 fail, 0 skipped, 66 s. The files: in `tests/view/` map-catalog, run-screen-phone, run-screen-phone-acts, run-screen-phone-look, chronicle-picks, world-goods, world-goods-look, world-area, tabs-area, map-window, map-page, headquarters-screen, fed-row, fed-terrain, maps-screen, rule-panel-descriptions; in `tests/sim/` hints, import-cycles, land-bounds, data. Run by `node --test` directly after one build, not through `npm test -- <file>`, which builds anew for each file.

Not run: the whole gate, `tests/quality` and `tests/browser/`, held back for CI by the handoff. The screen was not opened in a browser for this review, so the layout of the four tabs at 360 px on the merged tree is unverified here; no stylesheet was changed by main.

No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/data/map-rows-mage.ts`: the sizes of the new maps, for the drawing under "Teren".
- The diffs of `scripts/test.py`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md` and the skills `loop2-balance` and `loop2-scene-art`: whether main's text reaches the task's files.

## Working copies

- `.runs/review-merge/wt`, a detached worktree of `707d02dc6`: removed, `git worktree prune` run; its directory `.runs/review-merge/` removed too.

## Unread material

none of what the dispatch names. The diffs of main's simulation code and of its tests outside the view were read by their list of files and not whole.

## Searches not found or unclear

none
