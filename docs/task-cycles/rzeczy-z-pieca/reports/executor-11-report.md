# Slice 11 — report of the executor

**Status:** done

## Commits and files

- `9d980493` test: :white_check_mark: hold the breastplate and the iron pickaxe in the view tests of picks and credits
- `tests/view/action-suggestion.test.mjs` +3 -0
- `tests/view/gear-editor.test.mjs` +6 -2
- `tests/view/gear-rule-panel.test.mjs` +3 -1
- `tests/view/icons.test.mjs` +5 -1
- `tests/view/program-editor.test.mjs` +8 -0
- `tests/view/judging-cache.test.mjs`, `tests/view/repair-pick.test.mjs`: passed before any edit, unchanged.

The cause of every changed expectation is the data: slice 3 added the items `ironPickaxe` and
`breastplate` to the game, so the lists of picks, of credits and of icon titles hold two more rows.
No check was weakened; each list stays an equality in the order of the data.

## Checks

Before editing, `npm test -- tests/view/<file>`:

- icons exit 1 (58 tests, 14 failed)
- gear-editor exit 1 (1 failed)
- program-editor exit 1 (3 failed)
- action-suggestion exit 1 (1 failed)
- gear-rule-panel exit 1 (1 failed)
- judging-cache exit 0 (118 passed)
- repair-pick exit 0 (5 passed)

After the first edit: program-editor, action-suggestion and gear-rule-panel exit 0; icons exit 1
(the `TITLES` map lacked the two icons) and gear-editor exit 1 (the list of `chosen` lacked two
`false`). After the second edit: icons exit 0, gear-editor exit 0. No test failed and then passed
on a rerun without an edit between.

- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- Prettier `--check` and ESLint on the five changed files: exit 0.
- Not run: the full suite (the cycle's).

## Own-work check

Requirement: every test of `tests/view/` that the new items left failing passes, those outside the
list of the Change included. Check: `node --test --test-concurrency=2 "tests/view/*.test.mjs"`, on
the build made by the runs above, after the last edit. Result: 4365 tests, 4363 pass, 2 fail, both
in `tests/view/worn-coverage.test.mjs` ("breastplate has no layer on the elementalMage" and "… on the
craftsman"). The handoff announces them as failing until slice 12; this slice changes test files that
file does not import, so they were not measured again on the base. No other view test outside the
list failed, so none was added to the Change.

## Walk

The slice alters no behaviour a user sees: it changes expectations of tests only.

## Choices

- `edit` of the comments beside the changed lists (icons, gear-editor, gear-rule-panel) so that they
  name the breastplate among the items; rejected: leaving them, at the cost of a comment that no
  longer describes its list.

## Reach beyond the dispatch

- `.runs/heavy/heavy.py` (top of the file): how the queue takes a command.
- `src/browser/sim/data/items.ts:595-809`: the range of the sword and, past it, the data of the iron
  pickaxe, for its place in the order.
- `tests/view/*.test.mjs` as a whole, run once as the own-work check above.

## Other places that state what changed

Searched in the files of the Change for the lists of items (`Miecz`, `Kilof`, `sword`, `pickaxe`,
`hideShield` and the comments beside them); changed each list and the three comments named above.
Only named, in `tests/view/program-editor.test.mjs`, test "the pick of the target of „Wytwórz” and
„Opatrz” …": the comment says "the four made items of the catalog", a count that the data had
outgrown before this task; not altered by this slice. No search outside the Change: the slice alters
no rule, name or path.

## Working copies

No copy of the tree. `.runs/executor-11/` held two edit scripts, a run script and the logs of the
test runs; it is removed before return. No queued or running command of this executor is left.

## Unread material

none

## Searches not found or unclear

none
