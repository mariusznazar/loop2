PASS c1172ff4c58899479b2c4dea3fee386aeaa83153

Range d85b5b56..c1172ff4, the fix of the two findings of `review-return-report.md`. HEAD is the head of the range.

## Findings

1. **Important, no test holds the tree a carried game gains (D-118, D-195, D-548): fixed.** The new case in `tests/sim/carried-save.test.mjs` carries a document that holds „Zbierz” and no tree, with no practice, and expects the tree `smallItemGathering` and a count of 0 seen trees. With the call of `completedUnderstanding` in the built `carried-save.js` replaced as in the first review, this case alone fails, at the assertion on the tree (38 pass, 1 fail); on the unchanged build it passes. The three `decision:` lines quote their entries, and the foundation check passes. The `tests:` clauses of the three entries are now true.
2. **Minor, places that list the sentences of a loss without that of a reset: fixed.** `src/browser/styles.css:218-221` and `guidelines/coding-browser-module.md:415-416` name it. A search of `src/` and `guidelines/` for the list found no other place that leaves it out.

## New findings

- Critical, Important, Minor: none. The product's code did not change; the rest of the diff is one comment and one guideline sentence.

## Declined to judge

none

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test tests/sim/carried-save.test.mjs` | 0 | 39 pass |
| the same file on the changed build | 1 | 38 pass, the new case fails, as it should |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, the same two `listed` lines |
| `prettier --check` on the three changed files | 0 | |

A first run on the changed build is not counted: I started deleting its directory while it ran. The result above is from a clean second run. Not run: `npm test`, the cycle's own run.

## Reaches beyond the dispatch

none

## Working copies

One, `.runs/review-fix-copy` in the worktree; removed.

**Unread material:** no fix report was in `reports/`; I judged from the commit and its message.

**Searches not found or unclear:** the fix report, as above.
