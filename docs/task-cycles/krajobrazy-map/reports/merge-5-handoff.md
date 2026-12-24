# Handoff — fifth merge of main, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md` for commits, checks and report (no row of its table of variants applies). Questions go to the orchestrator.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map, head 27a96cca). A merge of `origin/main` (b2e70fd8: PR 250, 252, 255 among others — tests on several machines, gathering every resource, small faults of screens) is under way with conflicts: `git status`. Resolve so that both sides hold together and commit it as a merge commit. Do not abort, rebase or push.
- Task and plan: `.runs/task-cycles/krajobrazy-map/task.md`, `plan.md`. Earlier merges: `reports/merge-3-report.md`, `reports/merge-4-report.md`. The props' places: `reports/merge-2-report.md` — say whether they still hold, and if main moved them, mend what a layout now covers.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/merge-5-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/merge-5/`
- Other files of the record directory are not yours to read.
- If a decision number of main now equals one of this task's new ones (D-620 to D-622), report it and stop.
- Heavy commands go through the shared queue in the background: `python the shared queue script of the main checkout -- <command> <args>` (tests/quality, npm ci, larger batches of tests); `npm run build` and `npm run typecheck` run outside it when 5 GB are free; a single test file and the browser never go through it.

## Checks after the merge

Run `npm ci` if `package-lock.json` changed, then, in the background, one run at a time, at most three test processes: `npm run build`, `node --test --test-concurrency=3` over `tests/view`, `tests/sim` and `tests/*.test.mjs`, `npm run typecheck`, `npx eslint src tests scripts`, `npx prettier --check src tests scripts`, the function-size test, the Python tests of `tests/invariants/` that read the merged files, and `python -B .the-way/elements/common/foundation_check.py`. Expected red: `tests/view/drawings-unit.test.mjs` and `tests/view/drawings-page.test.mjs` until Slice 25. Name every other failure and whether it fails on origin/main; fix what the merge broke. Do not run `npm test` whole.

Then run the size script on the plan again and name every slice from 16 on that is now too large. Say in your report, for the review of the whole change, which files both sides changed and how you joined them. If 6 GB of memory is free and no other automated browser is open, look on the graphics card that one map of a new landscape still draws with its character and props.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.
