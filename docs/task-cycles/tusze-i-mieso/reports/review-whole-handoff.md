# Handoff — reviewer of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are a fresh reviewer that made none of the change. Review the whole change of this task.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso.
- Method: `.the-way/task-cycle/review/SKILL.md`, read-only on tracked files.
- Range: 41339c38bb9069d641334a831165bf981af6c45c..ab27a0f58b6b9ba9dd727fb2b5434b910abd8ffd (the task's base to the head). The range holds a merge of `main` (74400c7b9: PR 324, 325, 326); what `main` brought is not the task's change, but the resolution of its conflicts is, and check that the computed list of food kept out of the chest (D-1092, D-1290) is right for the maps as `main` now has them.
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md`. Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec. The task took numbers D-1310..D-1329 and save version 48.
- Trust boundary: saved game files and `assets/icons/**`.
- Judge every slice with no review of its own, and name for each blocking finding the slice it comes from, or that it comes from none. You select your own foundation and guidelines.
- Report: `docs/task-cycles/tusze-i-mieso/reports/review-whole-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/review-whole/`. `cycle.md` and the other files of the record are not yours unless named here.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Slices and their ranges

| Slice | Range | Review |
|---|---|---|
| Foundation entries | 41339c38b..14227a1ff | no review of its own |
| 1 | 14227a1ff..46358e34e | no review of its own |
| 2 | 46358e34e..3b7b6b2ff | no review of its own |
| 3 | 3b7b6b2ff..0362fce80 | no review of its own |
| 4 | 0362fce80..0d2f73cde | no review of its own |
| 5 | 0d2f73cde..ac2173278 | no review of its own |
| 6 | ac2173278..5f6cf1983 | own review |
| 7 | 74400c7b9..01d25ceb4 | own review |
| 8 | 76b5bf7b8..c26f81600 | no review of its own |
| 9 | c26f81600..38307e277 | no review of its own |
| 10 | 38307e277..9c3e1366e | no review of its own |
| 11 | 9c3e1366e..ecea58770 | own review |
| 12 | ecea58770..44769eb78 | own review |
| 13 | 44769eb78..e228e18d6 | no review of its own |
| 14 | e228e18d6..46ca65f58 | no review of its own |
| 15 | 46ca65f58..4d79a390f | no review of its own |
| 16 | 4d79a390f..d7fe94448 | own review |
| 17 | d7fe94448..f4fd687bf | no review of its own |
| 18 | f4fd687bf..2a8acf257 | no review of its own |

Also: the fix of a red CI test, 01d25ceb4..76b5bf7b8 (no review of its own; report: `docs/task-cycles/tusze-i-mieso/reports/executor-4-report.md`), and the merge 74400c7b9.

## Reports to read

Executors of slices with no review of their own: `docs/task-cycles/tusze-i-mieso/reports/executor-1-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-2-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-3-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-4-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-5-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-8-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-9-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-10-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-13-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-14-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-15-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-17-report.md`, `docs/task-cycles/tusze-i-mieso/reports/executor-18-report.md`. The walks are in the reports of Slices 3, 5 and 18.

Mismatches the mechanical checks passed on: files changed outside a slice's *Change* (Slices 2, 4, 5, 9, 10, 13, 15, 17, 18, named in their reports). Repeats named and left to a later step, not to be passed over: the chance draw in `cooking.ts`, `dressing.ts` and `landing.ts`; `isCarcass` of `loot.ts` and `chronicle-entries.ts`; helpers of the camp tests. Material unread by executors and bearing on behaviour: Slice 10 did not read `catch-up-state`, `rule-state-from-pick`, `understanding-order` and D-388.

A choice made during the cycle: the mark at „Opraw” in a manual map run reads the program the run carries out, so it goes when the character is switched to the saved program or at the next run; the adviser of the author chose this, in his name and unconfirmed.

## Minor and out-of-scope findings of the slice reviews

- Slice 7: `tests/sim/saved-game-fixture.mjs:84-85` cites D-206 for what only `guidelines/coding-saved-game.md` says.
- Slice 11: no test refuses a malformed `dressingRandom`; the comment over the full document (`tests/sim/saved-game-fixture.mjs:80`) still names only the generators of the cooking, though the executor's report says it was changed; no test notices the value lost at the end of an action on the map (`run.ts`).
- Slice 12: the *Verification* of D-1312 says no test checks it, while `tests/sim/dressing.test.mjs` holds a part (check whether later slices corrected it).
- Slice 16: while a carcass is held off both lists, a new fault entry can carry the wrong reason; two unwrapped doc comments in `src/browser/sim/rule-faults.ts`.

Reports of the slice reviews: `docs/task-cycles/tusze-i-mieso/reports/review-6-report.md`, `review-7-report.md`, `review-11-report.md`, `review-12-report.md`, `review-16-report.md`.

## Checks

At least 5 GB of memory free before a test run; tests in 2 processes; wait by a loop; `tests/quality`, `npm ci` and larger batches in the background through `python <the shared queue script of the main checkout> -- <command>`; a trial break of code only with the test meant to catch it; one headless browser at a time with at least 6 GB free. No full gate: CI ran all the tests on the head (result below) and runs them again on the request.

Run 2 of all the tests: https://github.com/mariusznazar/loop2/actions/runs/53002363678 on 2a8acf257, failure, 9 tests of 7848. One agent fixed them after that run (2a8acf257..ab27a0f58, report `docs/task-cycles/tusze-i-mieso/reports/fix-ci-2-report.md`; tests and fixtures only, no review of its own): judge that no assertion was weakened, and repeat no test the run gave green on the same files. The sweep of the 74 reference programs on 2a8acf257 gives the results of the base, apart from the zero counts of the four new things.

