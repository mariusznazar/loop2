# Findings of the review of the whole change

The blocking finding first, then the Minor findings within the task, in the words of the reviewer. Range reviewed: 56dd272bfa7a8735c68e6b9489e27baba26a82b4..6f960394caee705ade567610a971dc7addb6dc14. The scripts and logs of the finding: `review-whole-mutations.mjs`, `.log`, `review-whole-probe.mjs`, `.log` beside this file.

## Important

### I1. Parts of D-952's binding sentences have no test and no mention that they are unchecked — blocking

Place: `foundations/decisions.md:15161` (D-952, first and second paragraph, *Verification*);
`balance/stock.mjs:150-156`, `:266-269`, `:290`, `:419`; `tests/balance/progression-feed.test.mjs`. From no slice.

I broke `balance/stock.mjs` one part at a time and ran `progression-feed.test.mjs` against each break
(`review-whole-mutations.mjs`, `.log`). Every test passed with each of the first four parts below broken, and the
probe (`review-whole-probe.mjs`, `.log`) shows that each of those breaks changes a stock:

| Part of D-952 with no test | Head | Broken |
|---|---|---|
| a. "each run of a fed attempt" brings only what the chest lacks: the runs of the **candidate** (only the supplier's runs are held by a test) | 21 runs, list whole, `{berry 5, stone 20}` | 88 runs, list **not** whole, `{berry 4, stick 48, stone 8}`: 60 pieces, a full chest |
| b. the list „Zabierz” of the supplier's program counts in a fed attempt | chest `{stick 4, berry 7, stone 2}` | `{berry 6, stone 2}` |
| c. the program's own list „Zabierz” counts in a second attempt | chest `{stick 4, berry 40}` | `{berry 40}` |
| d. a second attempt is made only "where no first attempt from an empty chest holds the whole list" | 20 runs | 7 runs, another stock |
| e. "the fed attempts come only after these" (the second ones) | not probed | the one test that reaches a second attempt has a single candidate with no feed |

Why it matters: (a) is the very defect the task mends, a chest full of what no list asks, and it could come back
on the candidate's side with every test of the feed passing. WAY-419 asks of each part of a binding sentence an
invariant, a test or a mention in *Verification*. *Verification* names three other parts only: no second attempt
where the chest did not come to be full, a „Zabierz” counted as written, and the first attempt bringing all. The
author's report names the full-chest break as surviving and none of a to e.

Way out: tests for a to d, for which the cases of the probe can serve, and a test or a mention in *Verification*
for e. For a, a mention alone would be a weak answer, since it is the point of the change.

## Minor

- **M1.** `balance/stock.mjs:331` (`fedAttempts`), `:153-155` (`stockAttempts` with `lackedOnly`), within the task: a
  chunk still holds all lists of a group, but each list now has a whole line of runs of its own, so one thread
  makes one after another what several could make side by side. CPU time is the same; the wall time of a map with many
  lists can grow. Read from the code, not measured.
- **M2.** `.claude/skills/loop2-balance/SKILL.md:347` and its twin in `.agents/`, within the task: the changed
  sentence leaves a line far longer than the text around it.

Blocking: 1. Minor: 2. Out of scope: 0.
