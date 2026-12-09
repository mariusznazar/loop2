PASS 36bfc84a5deb85caf00e85c88f3ade903cc9766c

# Review of correction 1 — task `przyspieszyc-pomiar-balansu`

Range `004e4a7d..36bfc84a` (`git rev-parse HEAD` = `36bfc84a5deb85caf00e85c88f3ade903cc9766c`, the head given), one commit `36bfc84a`. Read: `.the-way/task-cycle/review/SKILL.md` and `fix.md` (review of a correction), the human's remarks `reports/correction-1-remarks.md`, the author's report `reports/author-correction-report.md`, and the full diff `git diff 004e4a7d..36bfc84a` (`balance/progression.mjs` +1 −1, `balance/threads.mjs` +8 −5).

No finding: every remark the correction was to make is made, and the diff brings nothing new.

## Each remark

| Remark | Made? | Evidence |
|---|---|---|
| 1 — repeat the full measurement on the final head | made | `reports/author-evidence/finalrun.log`: start 16:42:31 "head 36bfc84a", end 16:48:53, exit 0, 382 s (6 min 22 s); `36bfc84a` was committed at 16:42:26, and `dist/browser/sim/skills.js` of the worktree was rebuilt at 16:42:32, so the run measured the final code. Standard error: `balance: counting on 19 threads` and the line of the file written. `diff` of the pattern (`git show ec943c0f2b34740eff916efe1e2d652bae04c290:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`) against `reports/after-progression-final.md`: exit 1, the only difference `1254a1255,1256` — an empty line and `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.`; `cmp` with the earlier run b (`reports/after-progression.md`): exit 0. The request still has to carry the time and the comparison in *Checks* and *What you will see*, as the remark asks. |
| 2, 3 — let through | nothing to make | No change for them in the diff. |
| 4a — the doc of the thread-pool function says exactly when it gives the same as the plain function (my N-1) | made | `balance/threads.mjs:226-236`: the one case named — on more than one thread `measureProgram` takes the stock only from the measurement's `stock` and, without it, gives a rejected promise where the plain function brings the stock out itself. My probe in a worktree of `36bfc84a` (the pool on 2 threads, `forestBest` on Las, seeds 1–4): with the stock, the row equals the plain `measureProgram`'s (`JSON.stringify` equal: true); without it, the promise rejects with a `TypeError`. `programStocks` and `measureRow` give the same as their plain functions on threads, as the unchanged invariant test `balance-instrument-threads` holds. N-1 is fixed. |
| 4b — stop exporting the stock function nothing imports | made | `balance/progression.mjs:155`, `export` dropped from `programStock`. `git grep -n -w programStock 36bfc84a -- . ':!.the-way'` (the whole tree, tests, skills and docs included): four hits, all in `balance/progression.mjs` (lines 139, 143, 155, 189 — the definition, `measureProgram`'s fallback and two doc comments); no file imports it. The balance tests pass (202). |
| 4c — full measurement after a change of the instrument | made | Remark 1's run is on `36bfc84a`, after this commit. |
| 5–10 — accepted | nothing to make | — |

## Nothing else moved

`git diff --stat 60bc339d 004e4a7d` is empty: `004e4a7d` has the tree of the code I reviewed at `60bc339d` (the two commits between only add and remove the cycle's record). `git diff 004e4a7d..36bfc84a` changes only the doc of `withThreads` and the word `export` of `programStock`.

## Findings

none

## Declined to judge

none

## Checks run

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` in the reviewed worktree | `36bfc84a…`, the head given |
| Tree between the reviews | `git diff --stat 60bc339d 004e4a7d` | empty |
| Final run against the pattern | `diff` of the pattern against `after-progression-final.md`; `cmp` with `after-progression.md` | only the two added lines; byte-identical to run b |
| Final run's commit | `git log -1 --format='%ci' 36bfc84a` against `finalrun.log` | committed 16:42:26, run 16:42:31–16:48:53 on `36bfc84a` |
| Imports of `programStock` | `git grep -n -w programStock 36bfc84a -- . ':!.the-way'` | only `balance/progression.mjs` |
| Working copy | `git worktree add --detach …/.runs/review-whole/head 36bfc84a`, `git submodule update --init -- .the-way`, `npm ci`, `npm run build` | exit 0 |
| Doc of `withThreads` | probe (a one-off script in that worktree, removed with it): the pool's `measureProgram` on 2 threads with and without a stock | with: same row as the plain function; without: rejected, `TypeError` |
| Balance tests (head) | `node --test tests/balance/*.test.mjs` | exit 0; 202 pass, 0 fail |
| Lint and format (head) | `npx eslint balance tests/balance`; `npx prettier --check balance` | exit 0; clean |
| Instruction files (head) | `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| Foundation (head) | `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the full `npm test` (the cycle's run) and any full `progression` (the one the human signalled is the author's, above). No check of mine ran longer than 15 minutes.

## Reach beyond the dispatch

none

## Working copies

- `.runs/review-whole/head` — a detached worktree of `36bfc84a` with `.the-way`, `npm ci` and build, used for the probe and the checks; `git status --short` empty before removal (the probe file removed). Removed with `git worktree remove --force` (exit 0) and `git worktree prune` (exit 0); `git worktree list` names it no more.
- `.runs/review-whole/` — removed (exit 0).
- The reviewed worktree: no file of the repository changed (`git status --short` empty).

## Unread material

none

## Searches not found or unclear

none
