PASS 35c41d83ff277506318d0ca83c48c823273b33a4

# Review of the fix after the review of the merge

Range: `12991df4..35c41d83`, one commit, one comment in one file.

## Findings of `review-merge-report.md`

1. **Fixed** (Important, the header of `src/browser/sim/data/movements-doings.ts`). It now says that the plays give each action its own movement "but for the four „Zaklnij”, which repeat those of „Otul”", and that each other action differs from every other. This agrees with D-720 and with the rows at the end of the file.
2. **Remains, not in the scope of this fix** (Minor, the *Origin* of D-720). It blocks nothing.

New findings in the fix: none. The diff changes a comment alone, so no behaviour changes.

## Declined to judge

None.

## Checks

| Command | Result |
|---|---|
| `npx prettier --check src/browser/sim/data/movements-doings.ts` | exit 0 |
| `npx eslint src/browser/sim/data/movements-doings.ts` | exit 0 |
| `git grep` for "each action its own", "differs from every other" and the Polish wording of the styleguide | no place left that states the rule without the exception |

No test was run: the diff holds no code. No check ran longer than 15 minutes.

Reaches beyond the dispatch: none. Working copies: none made.

**Unread material:** none.

**Searches not found or unclear:** no report of the fix stands in `reports/`, and the message names none; the commit was judged by its diff and message.
