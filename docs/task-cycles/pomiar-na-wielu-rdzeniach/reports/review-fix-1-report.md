FAIL ce276c935756721be4e2692131040caf1f438d2d

# Review of the fix 1 — task `pomiar-na-wielu-rdzeniach`

Fix range `bb0f527ade42f156252767ab465e66159444dd94..ce276c935756721be4e2692131040caf1f438d2d`, three
commits (`3edbaa97`, `ebd0ae2f`, `ce276c93`). `git rev-parse HEAD` in the reviewed worktree is the head
given. Bounded by `reports/review-whole-findings.md` (I-1, M-1 to M-6), as `fix.md` gives.

The six Minor findings are fixed. I-1 remains: the acceptance criterion it names is still unmet, and
the author contests not that it is unmet but that it can be met. I keep it; what follows from it is
the human's decision, not a further fix.

## Findings of the findings file

### I-1 — remains; contested by the author, kept

- Status on the new head: the second acceptance criterion is still unmet. The author's own figures on
  the fixed head: full `progression` 230.3 s against the lone base 1330.5 s, **5.8 times**;
  `check-map` 55.8 s against the lone base 283.5 s, **5.1 times** (`author-fix-1-evidence/head-full.time`,
  `head-checkmap.time`). Both are consistent with my runs on `bb0f527a` (220.7 s and 59.3 s), and the
  code that measures did not change in the fix (below), so the ratios are the computer's spread
  around 6.0 and 4.8–5.1, under 8 either way.
- The author's contest: the threshold is out of reach on this computer, and the time does not go where
  a change of the split or of the heap could recover it. Its evidence holds up as far as I checked it:
  - the profile shares (`author-fix-1-evidence/profile-shares.txt`): over 19 workers, idle 11.7 s of
    about 1100 s (`check-map`) and 36.7 s of about 5130 s (full `progression`); garbage collection
    3.0 % and 1.4 % of busy time. So the pool is full and the collector is not where the time goes;
  - processor time 3824.6 s for the full run on threads against 1330.5 s on one thread, and 963.5 s
    against 283.5 s for `check-map`, the same slowdown of a thread under load that my probe of
    independent processes shows (19 copies of one sweep give 5.7 times the work of one,
    `review-whole-evidence/probe.txt`);
  - four heap settings of the workers, none faster than the default (`cm-*.time`).
- Why I keep it: the finding is that a requirement of the task is unmet, and it still is; evidence that
  no code in the task's bounds can meet it on this computer makes the finding one the code cannot
  close, not one that is closed. The review of the whole change said the same of the processor's
  ceiling. A review cannot pass an unmet acceptance criterion; the cycle needs the human's decision —
  accept 5.8 and 5.1 on this computer, or restate the threshold (for example as a share of the 5.7
  times that 19 independent copies give here). The numbers to put before the human are 5.8 and 5.1
  (or my 6.0 and 4.8 on the code before the fix), not 8.55.
- Contradiction: no

### M-1 — fixed

D-483's binding sentence, *Verification* and rationale now read "logical processors, as the operating
system reports them" / "20 logical processors" (`foundations/decisions.md:13373`, `:13378`, `:13381`);
the parameter is `processors`, passed `availableParallelism()`; the skill's "Threads" and the help say
the same. The *Rejected* keeps "every core but one" as the wording of a rejected way, which is
harmless. `foundation_check.py` exit 0.

### M-2 — fixed

The skill's Timing (both copies, byte-identical by `cmp`) now sets 56 s against the lone 284 s for
`check-map` and 230 s against the lone 1331 s for the full `progression`; each after-figure has its
file in `author-fix-1-evidence/` (55.8, 230.3, 190.5 and 9.1 s); the wall comparison has no
before-figure since none was measured alone, which is honest; the ceiling sentence gives my probe's
3.3 times and 5.7 times.

### M-3 — fixed

`balance/threads.mjs` (message handler of `startPool`): `if (piece === undefined) return;` before
anything is settled, so a late answer after the pool failed throws nothing. Not probed, for the reason
the finding gave; by reading, the line closes the path.

### M-4 — fixed

New case of `tests/balance/threads.test.mjs`, "the check-map command gives the same table on one thread
and on two with two overlays, the second changing a number of the map the first adds", citing
`balance-instrument-threads`, through `runCommand` with two overlay files. My probe of the original
finding, `balance/cli.mjs` handing the workers `overlays.slice(1)`
(`review-fix-1-evidence/probe-slice.diff`), now fails the file: 9 pass, 1 fail, the new case
(`probe-slice-result.txt`); restored, the file passes, 10 pass (`threads-clean-result.txt`). The
author's three breaks of `balance/worker.mjs` (first overlay dropped, last dropped, order reversed)
fail too, by its logs `t-break-*.log`.

### M-5 — fixed

`BUDGET_TEXT` in `balance/threads.mjs` is made from `MEMORY_RESERVE_BYTES` and `THREAD_BYTES`; the
warning and the help take it. The changed words of the warning ("at 300 MB a thread") changed with it in
the test and in both skill copies.

### M-6 — fixed

`guidelines/testing.md:375` leaves `tests/balance/threads.test.mjs` out of the unit-test files and
`:387` names it among the integration tests. (`tests/balance/campaign.test.mjs` stays as O-1 said,
outside the task.)

## What the fix diff itself does

- The measuring code did not change: `git diff bb0f527a..ce276c93 -- balance` touches only text
  (comments, help, warning via `BUDGET_TEXT`), the rename `cores` → `processors`, and the early return
  of M-3, which runs only after the pool failed. So the identity of the results, checked on `bb0f527a`
  by me (base against head, `progression` and the wall comparison on seeds 1-100, `check-map` on the
  example overlay), carries over; the author also compared `check-map` and `progression --maps
  forestDeep --seeds 1-100` on the fixed head against the fork point.
- New Minor (blocks nothing): the new M-4 case lays `FIRST_OVERLAY` and `SECOND_OVERLAY` on the game's
  data for its precondition and restores them in straight-line code, not in `finally`
  (`tests/balance/threads.test.mjs`, the lines from `const restoreFirst = applyOverlay(FIRST_OVERLAY)`
  to `restoreFirst();`). If `measureRow` throws there, the made-up map stays in `MAPS` for the later
  cases of the file, against "Sprzątaj zasoby także po porażce" of the integration recipe
  (`guidelines/testing.md`). A `try`/`finally` around the two measurements fixes it. Within the task.
- No new Critical or Important finding in the fix diff. No invariant test weakened: the default and
  `--jobs` cases changed the argument's name and the comments only; the warning's expected literal
  changed with the product's words.

## Declined to judge

- Further removal of repeated work in `progression` to reach 8 times — optimisation beyond the task's
  requirement; the author found none that keeps the results identical, and I did not search further.

## Checks run

| Check | Where | Result |
|---|---|---|
| `npm test -- tests/balance/threads.test.mjs` | worktree of `ce276c93` | exit 0, 10 pass |
| the same with `balance/cli.mjs` handing `overlays.slice(1)` (probe of M-4) | same, undone after | exit 1, 9 pass 1 fail (the new case) |
| `npm test -- tests/balance/cli.test.mjs` | same | exit 0, 31 pass |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | same | exit 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | same | exit 0, 8 tests |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | exit 0; 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | exit 0; 0 errors |
| `cmp` of the two skill copies | reviewed worktree | identical |
| reading of the author's evidence: `profile-shares.txt`, the `*.time` files, `t-break-*.log` | reports | as above |

Not run: the full gate (`npm test` with no file), as the handoff binds; no new timing runs of mine on
the fixed head (the measuring code is unchanged, and the author's figures agree with mine); no new
identity run of mine against the fork point (same reason). Nothing but the cycle and CI runs the
tests before the request.

## Reaches beyond the dispatch

- `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-fix-1-evidence/` — to check the
  figures of the fix report.

## Working copies

- `.runs/review-whole/head`, a worktree of
  `ce276c93` with `.the-way` initialised and `npm ci`: removed with `git worktree remove --force` and
  `git worktree prune`; the directory `.runs/review-whole/` removed after it.
- Kept: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-fix-1-evidence/` — the probe's
  diff and the pass/fail lines of the clean and the probe runs.
- The reviewed worktree, its index and branch are unchanged (`git status --short` empty).

## Unread material

none — the findings file, the fix report, the fix diff whole and the evidence files cited above were
read.

## Searches not found or unclear

none
