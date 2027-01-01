PASS c9e3e560c192c7682e671adf2bc2fd7d81ff5008

# Review of the two assertions

Range: `e12b95b2c..c9e3e560c`, commit `7c8290b80` and its merge; one file, `tests/balance/meat-stock.test.mjs`, +7 -3.

## Findings

- **1. One part of D-1352's new sentence had no test: fixed.** The case "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes" now has a supplier played by the mage and one on „Las — głębiej”, which has no wolves. Each is to get no carcass. The line `decision:` with that sentence stands above the case, so *Verification* `none` is right for this part.
- New findings in the fix: none, blocking or Minor.

The Minor finding of the last review (`balance/character.mjs:187`, looser words than the entry) was left as it is, as the fix report says it was told to.

## Checks run, at `c9e3e560c`

| Check | Result |
| --- | --- |
| `npm test -- tests/balance/meat-stock.test.mjs` | exit 0, 10 of 10 |
| The same file, with `triedFor` taking every supplier as the cook | exit 1, fails at line 225, the assertion on the mage |
| The same file, with `triedFor` taking every supplier's map as „Las — wataha” | exit 1, fails at line 226, the assertion on „Las — głębiej” |
| ESLint and `prettier --check` on the file | exit 0 each |

Not run: the full tests, which are due on GitHub before the merge. No check took over 15 minutes.

## Declined to judge: 1

The return step (`9f0751928..e12b95b2c`, `foundations/decisions.md`) lies outside this range. I have not reviewed it.

## Reaches beyond the dispatch

None.

## Working copies

A git worktree at `.runs/review-whole/head` and scratch files beside it. Both were removed and `git worktree prune` was run.

## Unread material

None.

## Searches not found or unclear

None.
