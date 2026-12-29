# Handoff: review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md` (review-change), the review of the whole change. Read it whole. You made none of this change; read-only on the product.
- Range: the task's own changes are `git diff 090605bd1..776a52327` (090605bd1 is origin/main, merged into the branch in 29f8cbe07). The branch started at e78eadf3c and merged main three times (86c589d41, cc8946c91, 29f8cbe07), none with a conflict: judge also whether the two sides still hold together, with the foundation entries the merges brought in that bear on the parts this change touches.
- Frozen task, read whole: `.runs/task-cycles/testy-po-przegladzie/task.md`. Plan: `.runs/task-cycles/testy-po-przegladzie/plan.md`. No spec.
- Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: none.
- Slices and their ranges: 1 (ecce0ee51..ff75ddf8a), 2 (ff75ddf8a..3b68e917b), 3, 4, 5, 12 (3b68e917b..3d9982952, commits 5b2b60ff1, 00335f67d, 7ba758240, 3d9982952), 6-10 (86c589d41..9f76c4738), 13 (cc8946c91..0650a6921), 15 (0650a6921..cbd2fa1e5), 16 (cbd2fa1e5..43baa054a), 14 (29f8cbe07..776a52327); foundation entries e78eadf3c..ecce0ee51. Slice 11 was folded into the foundation entries. Only slices 4 and 5 had a review of their own; judge all others. Name for each blocking finding the slice it comes from, or that it comes from none.
- Scope beyond the frozen task, asked by the day advisor on Mariusz's behalf and not confirmed by him: slice 16 (balance of the four parts of CI; a time of CI can be measured only by the request's run) and two additions of slice 14, each its own commit (30fa26254: four source-reading simulation tests counted as integration tests; 776a52327: a sentence in guidelines/coding-simulation-module.md). Judge them like any other; say for each of the two additions whether it passes, since one that fails its first review is left out and not fixed.
- Executors' reports of slices with no review of their own: reports/executor-1-report.md, executor-2-report.md, executor-3-report.md (slices 3 and 12), executor-6-report.md, executor-13-report.md, executor-16-report.md, executor-14-report.md (all in `.runs/task-cycles/testy-po-przegladzie/reports/`); reports/foundation-report.md for the entries. reports/executor-3-report.md holds the walk over slices 4-5, executor-13-report.md the walk over slice 15.
- Minor and out-of-scope findings of the slice review (slices 4-5): reports/review-4-5-report.md. List among your Minor findings those of them you hold within the task.
- Mechanical notes: slice 2 changed tests/view/page-saved-game.test.mjs and tests/sim/carried-team.test.mjs outside its *Change*; slice 8 has no test failing on the `[tabindex="-1"]` part of the closeSentence selector (the executor shows no page of the game can tell it apart); runs of three and four files in slices 1, 2 and 6-10 went outside the shared queue; the balance command with 2 or more threads crashes on Windows in 1-3 of 100 runs, also with the code before this change.
- Defect in the game found while breaking code: the reading gap of `wearOf` named in executor-2-report.md (no test, no fix, as the task orders).
- Mutation testing (D-94): the change alters no rule of the game, so no run is expected; say so if you find otherwise.
- Working copies directory: `.runs/review-whole/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/review-whole-report.md`. That file is the input of the cycle's scripts.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- The reviewer of the whole change selects its own foundation and guidelines by the parts of the change.

## Working copies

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

## Limits of this computer (the user's words bind every agent)

Several sessions work on this computer at once.
- Before every test run or build, check that at least 5 GB of memory is free.
- Tests always run in 2 processes. Never use `--free 10` and never 6 processes.
- Run single test files first. Every larger batch of tests, `tests/quality`, `npm ci` and every longer
  measurement goes in the background through the shared queue:
  `python .runs/heavy/heavy.py of the main checkout -- <command>`
- Wait for a background result with a loop that checks for it, never with one fixed sleep.
- Never run the full gate (`npm test` with no file) on this computer; CI on the request is the gate.
- At most one browser at a time, only with at least 6 GB free, headless.
