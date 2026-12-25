FAIL 6f960394caee705ade567610a971dc7addb6dc14

Review of the whole change, `56dd272bfa7a8735c68e6b9489e27baba26a82b4`..`6f960394caee705ade567610a971dc7addb6dc14`
(two commits, one author, no plan). The code does what the task asks in every case I ran. It fails on one
thing: binding sentences of the new D-952 that no test holds and *Verification* does not name.

## Critical

None.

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

## The task, item by item

| Item | Result |
|---|---|
| To do 1 | met in the code; a and b of I1 untested |
| To do 2 | met: the first attempt is unchanged, the second comes on a full chest, before the fed ones; c, d and e of I1 untested |
| To do 3 | met: summed, counted at each run after the program took its things (a break of this fails a test), „full” read by the game's `chestRoom` |
| To do 4 | met and tested both ways; the bound of 100 stays |
| To do 5 | shown by the author's probe log for all four programs on both maps; not repeated by me, since the boundaries forbid long measurements |
| To do 6 | met by D-952 with a pointer in D-477, by both copies of the skill and by the comments. The split is justified: D-477 stands at 597 of at most 600 words of binding sentences |
| To do 7 | met: both cases are there |
| To do 8 | the orchestrator's, in the request |
| Stock never holds what no run brought out; the chest stays within its capacity | met by the code: the deposit is the game's own, and the cut only shortens the bring list |
| Every map meets every condition; at most 10 % more CPU time | unverified: the orchestrator's measurement was running when this was written |
| Numbers of the game and the reference programs unchanged | met: neither is in the diff |
| Settlements 1 to 4 | all four written, in D-952 instead of D-477 (above) |

The author's concern 2, the whole list counted before the closing fill where the prototype counted the
candidate's own items alone, follows *To do* 1 and 3 and is right. Its cost, concern 1, is for the measurement.

Own-work check of the author: the requirement it names, CPU time, fits, but its check of the tests missed the parts
in I1. The walk's judgment, that what `progression` prints changes, agrees with the change, and its unchecked cases
give reasons. No invariant test is changed. The two changed expectations follow from the requirement. No
reserved choice, no trust boundary, and no code made for the input of a test.

## Structure of the code

`change_file_sizes.py`: `balance/stock.mjs` 441 to 551 lines, `tests/balance/progression-feed.test.mjs` 798 to 888,
`balance/lines.mjs` 195 to 196, `balance/progression.mjs` 1042 to 1043, `decisions.md` 16271 to 16290, each skill copy
764 to 776. The size run on the head names nothing over a threshold (984 files), so none was made on the base.
The growth of `stock.mjs` stands in functions of its own (`emptyChestSteps`, `fedAttempt`, `lineOfRuns`,
`bringingLacked`, `needOf`). No dead code or repeated code found. The key of a line in the quick measurement
takes in `lackedOnly`, so first and second attempts do not share saved results.

## Declined to judge

- Las — matecznik solved in 0 % by `ravineClub` and `deadZoneClubAndBandages` with a full stock: the task asks for the
  stock, not the share.
- A list, fill target and „Zabierz” that together ask more than the 60 pieces of the chest: the task settles the sum.
- The difficulty of Martwa strefa after its result rises: out of scope by the task.

## Parts neither checked nor named

The five parts a to e of I1.

## Checks

| Command or method | Result |
|---|---|
| `node --test --test-concurrency=2` on `progression-feed.test.mjs`, in a worktree of the head | exit 0, 21 pass |
| the same on `lines`, `quick-progression`, `progression` and `fingerprint` (`tests/balance/`) | 80 pass, 0 fail, 253 s |
| `node review-whole-mutations.mjs <worktree>` | exit 0; 13 breaks, 6 caught, 7 not |
| `node review-whole-probe.mjs <worktree>` | ran to its end; table in I1 |
| `npx eslint`, `npx prettier --check` on the four changed `.mjs` files | exit 0, exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, nothing over a threshold |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `cmp` of the two copies of the balance skill | identical |

Of the 7 breaks not caught, four are a to d of I1. Two are parts D-952 names as unchecked: the full chest and the
first attempt bringing all. The seventh, fed attempts asked for though a second one completes, changes nothing, since a
whole list lacks no own item.

A first run of the breaks over three test files I stopped after about 6 minutes, two breaks in, as too slow, and
repeated it over `progression-feed.test.mjs` alone. So a break listed as not caught is not caught by that file; I
did not run the breaks against the other files.

Not run: the full gate (CI), the measurement of all maps and its time (orchestrator), the author's stock probe. No
check ran longer than 15 minutes.

## An error of mine during this review

Before the head was corrected, my `npm ci` ran in the root of the reviewed worktree instead of my own copy and
removed a part of its `node_modules` at 22:26, while the measurement of the head was running from there. I copied
the missing files back from `.runs/base/node_modules` by 22:28:12, and `diff -rq` then found the two directories
identical. No tracked file changed. Both measurement processes were still running at the end of this review, with
8118 s and 8124 s of CPU time. Whether their results are sound I have not verified: check that both end with exit code 0.
My tests also ran beside them, so a CPU time near the 10 % limit is worth measuring again.

## Reaches beyond the dispatch

None beyond my own selection, but for comments in `tests/sim/reference-programs.mjs` and `src/browser/sim/trip.ts`, read
for what the stock runs and the bring list do.

## Working copies

`.runs/review-whole/`, with a worktree of the head in `wt/`, the index and a log: removed, and `git worktree prune` run.
Kept beside this report: `review-whole-mutations.mjs`, `review-whole-mutations.log`, `review-whole-probe.mjs`,
`review-whole-probe.log`.

## Unread material

8 of the 14 decisions the index lists in full were read whole: D-477, D-952, D-438, D-982, D-794, D-981, D-980 and
D-189. D-427, D-428, D-429, D-468, D-483 and D-488 were read as binding sentences only; D-468 and D-483 bear on
the change. The three guideline files (`coding.md`, `coding-balance-instrument.md`, `testing.md`) were read whole. Of
the invariants of the parts, I read the 14 that the change can reach and not the entries of the account server, the
browser view and the hosting. Of the glossary I looked only at the headings about map runs.

## Searches not found or unclear

- The head first given in the handoff named no commit; the orchestrator corrected it.
- The search for other places that state the old rule (`closing fill`, `line of runs`, `brought out together`, `own
  items`, `D-477`) found none left stale.
