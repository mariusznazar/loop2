PASS 73dd123c6fdff0d9c1798327ddfcc71555280a64

# Review of the fix of the Important finding — `zasady-z-kafelka`

Range `74547aedb..73dd123c6`, one commit, `foundations/decisions.md` alone: the field *Verification* of D-58 and of D-120.

## Finding of `review-whole-2-findings.md`

1. **D-58 and D-120 do not say that nothing checks the step onto another tile: fixed.**
   - D-58 now says that no invariant and no test checks "that in a journey going on the cooling changes with the step onto another tile".
   - D-120, which had `none`, now says that none checks "that in a journey going on what is suppressed changes with the step into another land, before the next program pick".
   - Both statements are true: on `68c9f7d20` the only test that asks a rule about a tile of a journey is `tests/sim/surroundings.test.mjs`, which moves no character, and neither the first fix nor this commit adds a test of a step.
   - The rest of each new sentence, what one given tile answers, is held by tests with a line `decision:` in that same file, so nothing more had to be named.
   - The form is the one `elements/decisions/template.md`, "Verification", gives: the unchecked part in an ordinary sentence. A pair of examples is due only where the boundary of the part is unclear, and here it is clear.
   - The pair of D-58 about the furnace stays word for word, and "the part of the furnace" now says which part it belongs to. No check and no pair is lost.

I raised this finding after the commit was made; nothing was contested.

## New findings

- Critical: none.
- Important: none.
- Minor: none.
- Out of scope: none new. D-387, finding 4 of `review-whole-report.md`, stays as it was, outside the task.

**Declined to judge:** none.

## Checks

- `git log` and `git diff 74547aedb..73dd123c6`: one commit, no binding sentence, *Rationale* or *Rejected* altered, no code and no test.
- `git merge-base --is-ancestor 73dd123c6 HEAD`: the commit is on the branch, whose head is `092ce3bf2`; both statements still stand there.
- `python -B .the-way/elements/common/foundation_check.py .runs/review-whole/head`, on a worktree of `73dd123c6`: exit 0, 0 errors. The same on the reviewed worktree at `092ce3bf2`: exit 0, 0 errors.

**Not run:** tests, a build and mutation testing, since no code and no test changes; the full `npm test` (CI's); the check of the instruction files, since none is changed.

**Commands over 15 minutes:** none.

**Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md`, "Verification", to judge the form of the two entries.

**Working copies:** `.runs/review-whole/head`, a worktree of `73dd123c6`, and two outputs of the check beside it; removed with `git worktree remove --force`, `git worktree prune` and the deletion of `.runs/review-whole`.

**Unread material:** none. The fix's report, `reports/author-return-report.md`, was read after I had judged the commit.

**Searches not found or unclear:** none.
