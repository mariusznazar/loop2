PASS 4f548578331e59ff6955e9210e2d6a3c50aa33fc

# Review of correction 1 — task `pomiar-na-wielu-rdzeniach`

The correction made no commit; its range is empty and `git rev-parse HEAD` in the reviewed worktree is
`4f548578331e59ff6955e9210e2d6a3c50aa33fc`, the head given. Bounded by the human's remarks
(`reports/correction-1-remarks.md`), as `fix.md` gives. The commits since my last review (the return
step `afd98ae6..02c95a8c` and its fix `02c95a8c..4f548578`) were reviewed by another reviewer and are
not judged here, except where a remark reaches them.

## Remarks, each as made or not

### Remark 1 — requirement changed to "at least 4.5 times faster on this computer" for both measurements, recorded as changed after the measurement with its reason; the three steps the cycle did not run — made

- The task document outside the repository
  (the task's note in the author's backlog,
  read, not changed): the acceptance criterion (its line 43) now reads "co najmniej 4,5 raza krócej …
  Dla `check-map` ten sam próg na jednej nakładce. Próg zmieniony po pomiarze: pierwotnie było „co
  najmniej 8 razy”", and question 4 keeps its original answer with a new bullet "Zmiana po pomiarze
  (2026-12-05)" (line 70) that says 4.5 was set after seeing the results (5.8–6.0 and 4.8–5.1), gives
  the reason (the processor counted as 20 cores, 14 physical, 8 of them slower) and the purpose met
  at about 4 minutes, with its source quoted word for word (line 71). So the record does not read as
  if 4.5 was chosen beforehand, as the remark asks.
- The request's description, which the remark also names, is written after this review (handoff);
  not judged.
- The code is kept: no commit. No file of the repository states the threshold — my `git grep` for
  "8 times / 8× / eight times / 8 razy / 4.5 times / 4,5 raz" outside `.the-way`, leaving out the
  pace entries of the decision log, the tests of `tests/sim/` and `tests/view/` and the styleguide
  (the hits the author names as the pace of a map run), found none; D-483 names no threshold.
- The new requirement is met on the head's measuring code: full `progression` 209 s on 19 threads
  (`correction-1-evidence/head-full-default.time`) against the fork point's 1330.5 s measured alone,
  6.4 times; `check-map` 283.5 s alone on the fork point against 59.3 s (my run on `bb0f527a`) and
  55.8 s (the author's on `ebd0ae2f`), 4.8 to 5.1 times. Both above 4.5. The fork point's 1688 s of
  this correction ran beside two other runs and is rightly not used as the denominator.
- The three steps: the report names them as the return step (made: `f3ff290d`, `02c95a8c` and the
  fix `4f548578`, reviewed by another reviewer), the reconciliation with the target branch (nothing to
  reconcile: `origin/main` and `main` stand at `4d28da90`, the base, and `git merge-base HEAD
  origin/main` is the base) and the automatic checks after the push (outside this review). I have not
  seen the text of the request that lists the three steps, so I cannot confirm that these are the
  three it names (below, *Searches*).

### Remark 2 — the wall comparison and the full measurement on a single thread, all 500 seeds, to the character against `main` — made

- Evidence (`reports/correction-1-evidence/`): `compare.txt` — `cmp base-wall.out head-wall-default.out`
  exit 0 and `cmp base-full.out head-full-jobs1.out` exit 0, each pair with the same SHA-256 (wall
  `55a05bbc…85a3a0`, 45 lines, 3345 bytes; full `56a3a12e…321aa1`, 379 lines, 24053 bytes);
  `compare-default.txt` — the full run on 19 threads equal too. The time files: every run exit 0, the
  head's standard error "counting on 1 thread" for `--jobs 1` and "19 threads" for the default runs,
  the fork point's empty; the commands carry no `--seeds`, so the default 1-500 applies.
- The runs were on `02c95a8c`, one commit before the head. `git diff 02c95a8c 4f548578` (read by me
  whole) changes only the help text of `--jobs` in `balance/cli.mjs` and a docstring of `threadPlan` in
  `balance/threads.mjs`: no line that computes, no game data, no test. So the identity holds for
  `4f548578`. The compared commit includes the return step's refactor of the work units (chunks), so
  that refactor is covered by these comparisons too.
- "One after another": the three single-thread runs started together at 17:19:10 and the runs on 19
  threads after them, which the handoff records as allowed by the day advisor's start signal. The
  remark's ground for the order — no full gate beside the runs — rests on the orchestrator's account;
  the evidence does not record what else ran (*Searches*).
- I could not re-run the comparisons (the handoff forbids a full measurement) nor recompute the hashes
  (the outputs are not kept, D-429); the verdict rests on the `cmp` exit codes and hashes the
  evidence holds.

### Remark 3 — the run with little free memory — let through by the human; nothing to do

Made by doing nothing, as the remark says.

## The correction's diff

Empty: no commit, so no code to review and no new finding from it.

## Findings

None blocking, none Minor, none out of scope.

## Declined to judge

- The request's description — written after this review (handoff).
- The return step and its fix (`afd98ae6..4f548578`) beyond what remark 2 reaches — reviewed by
  another reviewer.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` (reviewed worktree) | `4f548578…`, clean |
| `git log --oneline ce276c93..HEAD` | `6c3995bd`, `afd98ae6`, `f3ff290d`, `02c95a8c`, `4f548578` |
| `git diff 02c95a8c 4f548578` | two files, help text and a docstring only |
| `git rev-parse main origin/main`, `git merge-base HEAD origin/main` | all `4d28da90…`, the base |
| reading of `correction-1-evidence/*.time`, `*.err`, `compare.txt`, `compare-default.txt` | as above |
| `git grep` for the old and new threshold (outside `.the-way`) | no file states it |
| reading of the task document's criterion and question 4 (outside the repository) | as above |

Not run: any measurement or test — the handoff forbids a full measurement and the correction changes
no file; the full gate is the cycle's.

## Reaches beyond the dispatch

- The task document outside the repository, as the handoff names it, read only.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

- The text of the request that lists "the three steps the cycle did not run" — not seen; the
  correction report's three (return step, reconciliation, checks after the push) are taken from it.
- What else ran on the computer during the comparisons of remark 2 — not recorded in the evidence;
  rests on the orchestrator's account.
