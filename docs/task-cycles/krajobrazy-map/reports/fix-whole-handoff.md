# Handoff — fix of the findings of the review of the whole change, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, as the agent fixing a review's findings. Questions go to the orchestrator.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map, head 97afd0d5)
- Findings file: `.runs/task-cycles/krajobrazy-map/reports/review-whole-findings.md` — fix the blocking finding and every Minor one; run the affected checks again; answer with evidence a finding you hold wrong. The findings concern several slices, so the files they name are yours.
- The whole report of the review (context): `reports/review-whole-report.md`. Task, spec, plan: `task.md`, `spec.md`, `plan.md` beside it. The executors' reports of the slices a finding names: `reports/executor-N-report.md`.
- A change of the decision log follows `.claude/skills/the-way-record-decision/SKILL.md` (read and follow it; you have no skill tool).
- A change of a picture follows `.claude/skills/loop2-scene-art/SKILL.md`; a change of the look is seen in the running game on the graphics card (`.claude/skills/loop2-play/SKILL.md`), one browser at a time across this computer, with at least 6 GB free, closed right after; if another session holds a browser longer than ten minutes, return as blocked with its process number.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/fix-whole-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text). Name under **Defects left uncorrected** any defect you saw and did not fix.
- Your directory for working copies: `.runs/fix-whole/`
- Never push.
- The line ranges of `foundations/decisions.md` given anywhere may be stale: read decisions by identifier.

- Light comes from the right: do not mirror a picture that carries its own light (a review found mirrored strips and trees).
- Heavy commands go through the shared queue `python the shared queue script of the main checkout -- <command> <args>` in the background, as the next line says.
- The shared queue for heavy commands now runs three at once, in the order of arrival. `npm run build` and `npm run typecheck` run outside it when at least 5 GB are free; through it still go `tests/quality`, `npm ci`, Stryker and larger batches of tests. A command of yours that has waited long to start in the old queue: stop and start it again; never stop a running one.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.
- Heavy commands (`npm test -- tests/quality/...` since eslint takes 2 GB, typecheck, build, `npm ci`, larger batches of tests) go through the shared queue of this computer, in the background: `python the shared queue script of the main checkout -- <command> <args>` — it waits for its turn and for 5 GB free, then returns the command's exit code (on Windows name `npm.cmd`/`npx.cmd` if a bare name is not found). A single test file and the browser do not go through it. Do not stop what already runs.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.
