PASS 5fc474a418a1e8a0a9bbd2b7459b1083a96667c7

Review of the fix of the finding of the review of the merge, range 0f3a5934..5fc474a4: one commit, one file, `tests/view/gone-part-lines.test.mjs`, 14 lines added and 2 removed.

## Findings of the findings file

**1. `tests/view/gone-part-lines.test.mjs` is red — fixed.**

- On the new head all 13 tests of the file pass; before it 4 threw.
- `partsWith` now gives every field the task added to `ListParts` (`program`, `faults`, `name`, `openFault`, `toggleFault`, `apart`, `showBoth`, `openGroupFault`), with the empty values the list has where no rule has a fault.
- No assertion, test name or expected value changed, and no product code changed, so nothing was made to pass a test.
- The tests hold their requirement again. In a working copy whose built `rule-row.js` had the class `rule-gone` renamed, 5 tests failed, three of them among the four that used to throw. The fourth, "a rule of a group that holds, which has no gone part, …", checks the reason beside the action and not that class, so it rightly passed.

## New findings in the fix diff

### Critical

none

### Important

none

### Minor

**1. The option `program` of `partsWith` is used by no call.** `tests/view/gone-part-lines.test.mjs:57`: all four calls take its default. A plain `program: { groups: [] }` in the returned object would say the same with less. No effect on what the tests hold.

## Declined to judge

- Finding 2 of the review of the merge, the list of browser tests in the play skill: Minor, not in the findings file and so outside this fix; it still stands.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test tests/view/gone-part-lines.test.mjs` | exit 0; 13 of 13 |
| `npx eslint tests/view/gone-part-lines.test.mjs` | exit 0 |
| `npx prettier --check tests/view/gone-part-lines.test.mjs` | exit 0 |
| the same test in the working copy, unchanged | 13 of 13 |
| the same test in the working copy with `rule-gone` renamed in the built `rule-row.js` | 5 of 13 fail, as they should |

I ran the build directly and not through the queue the handoff asks for heavy commands.

Not repeated: the other checks of the review of the merge. The fix touches one test file that no other file imports, so their results on 0f3a5934 hold. The whole gate is left to CI.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-merge-fix/` in this worktree held copies of `dist`, `src`, `tests/view` and `tests/sim`. Removed.

## Unread material

none

## Searches not found or unclear

none
