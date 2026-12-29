PASS 8a809712699dea15e0a6f81de5294a548855ca68

Review of the reconciliation with the target branch: the renumbering `55aac2e80` and the merge `8a8097126` (parents `55aac2e80`, `e31111dfa`; merge base `a763c3742`).

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## What was looked at

- **Renumbering.** For every file that held D-1018 or D-1019 at `4ea2c9ea3` (25 files), the map D-1019 -> D-1020, D-1018 -> D-1019 applied to the old content gives exactly the blob of `55aac2e80`. The commit changes those 25 files and no other. The range `D-1018`, `D-1019`, `D-1020` after the merge was read place by place: each D-1018 is main's pick of a thing, each D-1019 the window of an archetype, each D-1020 the rules a character will not carry out. Each of the three has one heading in `foundations/decisions.md`.
- **Merge.** It repeats as an automatic merge with no conflict and no hand edit (`git show --remerge-diff` and `--cc` are empty). Three files changed on both sides, each in separate places: `foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `src/browser/maps-screen.css`.
- **Code where the two sides meet.**
  - This change removed `undiscoveredConditionPart` and altered the parameter of `understoodRepertoire`; no file main brought in uses either in the old form.
  - `thing-pick.tsx` and `pick-grid.tsx` take `RulePickCell` from `rule-picks.ts`, where this change altered one call only, not the type or the cells.
  - Main's `group` field and the move of the clothing rows leave alone what `unusable-rules.ts` and `unusable-rule-words.ts` read of an item (`name`, `gender`, the tool kind, `needsInBackpack` of the action).
  - Main moved the look of the search field out of `maps-screen.css` to `search-field.css`; this change's rules there (`.send-card-unusable`, `.maps-phone-bar-unusable`) share no selector with it.
- **Foundation.** D-1018, D-299 and D-325 as main changed them, and D-1019, D-1020 and D-329, do not contradict one another. The card of D-1020 names actions by the sentence of the rule, which main did not change. The style guide's lists of decisions name all three.

## Declined to judge

Nothing set aside.

## Checks

- `git -C .the-way rev-parse HEAD` equals the pinned commit `bc3ad67ed`: yes.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npm run build` through the shared queue: exit 0.
- `node --test --test-concurrency=2` through the shared queue, on the files of `tests/view` and `tests/sim` (227) listed in `reports/review-merge-tests.txt`: exit 0, 3434 tests, 3434 passed, 0 skipped. It took under 7 minutes. The list was picked by name around both sides: every test file either side changed in these two directories, and those of the rule panel, picks, tutorial, card, maps, conditions, understanding, saved game and items.
- Script that compares the renumbering with its map: no differing file.

Not run:

- The other files of `tests/view` and `tests/sim`, and every other test, the quality checks among them: they belong to the cycle's own full run.
- The merged screens in a real browser: no screen has its look or behaviour altered by both sides, judged from the diff.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-1018, D-299, D-325, D-329, D-1019, D-1020, whole, since the handoff names the first three and the others are this change's.
- `src/browser/sim/unusable-rules.ts`, `src/browser/view/unusable-rule-words.ts` whole, for the fields of an item and an action they read.
- `reports/review-return-handoff.md`, for the entries the previous review was given.

## Working copies

`.runs/review-merge/` held the logs and the list of tests; removed, the list kept as `reports/review-merge-tests.txt`. No worktree was made. `npm run build` rewrote the ignored `dist/` of the worktree. A diff file `.runs/ours.diff` was made directly under `.runs/`, outside the named directory, by mistake, and removed.

## Unread material

`guidelines/testing.md` was read in part, to "Trust boundaries"; the handoff names no guideline. Of the diff of main, `rule-pick.tsx`, `item-rows-clothing.ts` and main's tests were not read; the build and the tests covered them.

## Searches not found or unclear

none
