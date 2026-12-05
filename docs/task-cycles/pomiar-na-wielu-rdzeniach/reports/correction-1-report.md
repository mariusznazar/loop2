# Report of correction 1 — task `pomiar-na-wielu-rdzeniach`

**Status:** `done`

## Commits

None. No remark asked for a change in the repository: each is made outside it or by the runs the
orchestrator made, and the evidence holds, as judged below. The head stays at `4f548578`.

## Remarks, each as made

### Remark 1 — the requirement changed to "at least 4.5 times faster on this computer"; run the three steps the cycle did not run

The human wrote:

> keep the code and change the requirement to "at least 4.5 times faster on this computer" for both
> measurements. … Write in the task's settled answer and in the request that the requirement was
> changed after the measurement, with the reason … Run the three steps the cycle did not run.

What was done, and by whom:

- **Made by the orchestrator, outside the repository.** The task document, which stands outside the
  repository, now holds the new requirement, with the note that it was set after the measurement and
  why. The request's description is the orchestrator's to write.
- **Kept: the code.** No commit.
- **No file of the repository states the threshold**, so none needs the new figure (the search
  stands under "Other places that state what changed").
- **The three steps not run:**
  - the return step has run and passed its review (`reports/author-return-report.md`, then fix 2);
  - nothing to merge, since the target branch has not moved from the base;
  - the automatic checks run after the push, which is not mine.
- **Measured against the new requirement, by the orchestrator's runs:**
  - full `progression` on the default threads: 209 s, against the fork point's 1330.5 s run alone,
    is 6.4×. The fork point's run here, 1688 s, ran beside two other single-thread runs, so it is
    not the denominator.
  - `check-map`: the earlier figure is 5.1× (fix 1).
  - Both meet 4.5×.

### Remark 2 — the wall comparison and the full measurement on a single thread, all 500 seeds, to the character against `main`

Made by the orchestrator's runs. I judged the evidence:

- **Checkouts.** Both were worktrees of this repository, clean (`git status` empty), with `.the-way`
  at the pinned `a1037baf8e346d9c380299f8d77023628953950d`:
  - `.runs/correction-1/base` stood at `4d28da905c078481ee6f51b88bc92d1b9442435f`, the fork point;
  - `.runs/correction-1/head` stood at `02c95a8c8130e5a49ca81a7661633791afee0add`.
- **The game both measured is the same build:**
  - `src/` of `head` equals `src/` of the fork point;
  - each checkout's `dist/browser/sim/game.js` was built before its runs (17:13:40 and 17:19:06);
  - the two built files are byte for byte the same (`cmp`).
- **Commands, exit codes and seeds**, from the time and error files (copies in
  `reports/correction-1-evidence/`):

  | Run | Checkout | Command | Exit | Standard error | Seconds |
  |---|---|---|---|---|---|
  | `base-wall` | base | `progression --maps forestRavine --thing-program ravineClub` | 0 | empty (the fork point writes no thread line) | 1420 |
  | `base-full` | base | `progression` | 0 | empty | 1688 |
  | `head-full-jobs1` | head | `progression --jobs 1` | 0 | `balance: counting on 1 thread` | 1609 |
  | `head-wall-default` | head | `progression --maps forestRavine --thing-program ravineClub` | 0 | `balance: counting on 19 threads` | 173 |
  | `head-full-default` | head | `progression` | 0 | `balance: counting on 19 threads` | 209 |

  - Every output names `seeds 1-500` in its table headers: the wall outputs three times, the full
    ones twice. That is the default of `progression`, so all 500 seeds were measured.
  - The three single-thread runs ran side by side, as the day advisor allowed. The runs on 19
    threads ran alone after them (`compare.sh`, `followup.sh`).
- **Identity, to the character:**
  - `cmp base-wall.out head-wall-default.out` exits 0. Both are 45 lines and 3345 bytes, and the same
    SHA-256, `55a05bbc…a3a0`.
  - `cmp base-full.out head-full-jobs1.out` exits 0. Both are 379 lines and 24053 bytes, and the same
    SHA-256, `56a3a12e…aa1`.
  - `cmp base-full.out head-full-default.out` exits 0, same hash.
  - The compared files are the results the runs wrote. Each table begins with the header of
    `progression` and its rows. The wall outputs end in the comparison's table and its sentence,
    naming programs by labels only (D-428).
- **Speaks for `4f548578`.** The only commit after `02c95a8c` is my fix 2. `git diff 02c95a8c
  4f548578` changes the wording of the help of `--jobs` in `balance/cli.mjs` and of a docstring in
  `balance/threads.mjs`, three lines in all. No line that measures, no game data and no test changed,
  so the results and the identity hold for the head as they stand.
- **Not verified by me:** that no full gate of loop2 ran beside the runs, which the remark forbids.
  Nothing in the evidence records what else ran on the computer; this rests on the orchestrator's
  account.

### Remark 3 — the run with little free memory

The human lets it through, with no task. Nothing to do.

## Own-work check

The part of the remarks this correction most likely does not meet is remark 2's demand that the
results be identical "in this request", that is, for the head the request carries, `4f548578`. The
comparisons were run on `02c95a8c`, one commit earlier.

The check that would catch it: list what changed between the compared commit and the head, and look
for any line that measures — code of `balance/` that computes, data of the game, the build.

- `git diff --stat 02c95a8c 4f548578` exited 0. It shows two files, `balance/cli.mjs` (4 lines) and
  `balance/threads.mjs` (2 lines), and nothing else.
- `git diff 02c95a8c 4f548578` showed what those lines are: three replaced lines in all, the wording
  of the help text of `--jobs` and of a docstring. No line that computes changed, no `src/` and no
  data.
- `node balance/cli.mjs help` exited 0: the changed help text still builds and prints.

So the identity the comparisons showed holds for `4f548578`.

The other part that could be unmet, that no full gate ran beside the runs, has no check I can make
from the evidence. It stays named under "Searches not found or unclear".

## Other places that state what changed

What changed is the requirement of speed, from at least 8 times to at least 4.5 times faster on
this computer.

- Searched the repository, `.the-way` left out, with `git grep -n -i "8 times\|8×\|eight times"`.
- Every hit is the pace of a map run, not this task's threshold:
  - `foundations/decisions.md` (D-21, D-130, D-317, D-450 and the entries near them);
  - `guidelines/styleguide-browser-view.md:2049`;
  - the tests in `tests/sim/` and `tests/view/` that quote D-21, D-130 and D-450.
- No file states the old threshold, so nothing in the repository says the old thing.
- The task document and the request's description, the two places that do state it, stand outside
  the repository and are the orchestrator's (remark 1).

## Checks run

- `git diff --stat 02c95a8c 4f548578` and `git diff 02c95a8c 4f548578`: exit 0 (own-work check).
- `node balance/cli.mjs help`: exit 0.
- `git grep` for the old threshold, as above.
- `git worktree list` before and after the removal; `git status` of the worktree is clean.
- No test and no measurement was run: the correction changes no file of the repository.

## Defects left uncorrected

none

## Working copies

- Removed with `git worktree remove --force`, then `git worktree prune`:
  - `.runs/correction-1/base`, a worktree at the fork point, made by the orchestrator;
  - `.runs/correction-1/head`, a worktree at `02c95a8c`, made by the orchestrator.
- `.runs/correction-1/` itself, with `results/` (the outputs `*.out`) and the two scripts: removed by
  its full path.
- The copies the report needs stand in `reports/correction-1-evidence/`: the time and error files,
  `compare.txt` and `compare-default.txt` with the `cmp` exit codes and the hashes, and `compare.sh`
  and `followup.sh`.
- The result tables themselves were not kept (D-429). Their hashes stand in the comparison files.

## Unread material

none

## Searches not found or unclear

- The evidence does not show what else ran on the computer during the comparisons; remark 2 asks
  that no full gate run beside them.
