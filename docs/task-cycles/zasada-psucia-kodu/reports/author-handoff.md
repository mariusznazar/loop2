# Handoff: the one author — zasada-psucia-kodu

The person who requested this cycle delegated intermediate choices to the orchestrator. Never
label an answer as that person's approval.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

- Worktree (your root, work only here): `the task's worktree`, branch `task/zasada-psucia-kodu`, base `aa9dd939f637ae0971ecff8e305572c20b257370`. Use absolute paths or `cd` there in every command.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree; your variant: "the whole change as the one author". You also do the foundation step: read `.the-way/task-cycle/skill/foundation_step.md` for the change of D-94.
- Frozen task, read whole: `.runs/task-cycles/zasada-psucia-kodu/task.md` (approved 2026-12-29).
- Your directory for working copies: `.runs/author/`. Report: `.runs/task-cycles/zasada-psucia-kodu/reports/author-report.md` — it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and other files of the record directory are not yours to read.

## Answers at start

- Trust boundary: no. Irreversible operation: no. No open design choice; no spec; no plan.
- Product code of the game does not change. No map measurement.

## Reading

- `guidelines/coding.md`, `guidelines/testing.md` (whole).
- `foundations/decisions.md`: D-94, D-95, D-73, D-83. `foundations/invariants.md`: `mutation-test-selection`. `foundations/environment_facts.md`: the six `stryker-*` facts D-94 rests on, and `typescript-nocheck-support`. In `.the-way/foundations/decisions.md`: WAY-253.
- `README.md` around line 111 states the old rule. Search the whole product for other sentences that say otherwise (task point 4).

## Choices made by the cycle

- Task point 1 drops today's sentence "where the change moves or weakens tests the ranges take in the code those tests hold as well": the new rule names only game rules and moving such code. Settled by the day's advisor, to whom the human directed the cycle's questions (not the human's own decision). The request will name the effect: a weakened test is then caught by the review itself, and the reviewer may break the guarded code by hand.

## The command of task point 3

StrykerJS 10.0.0 has `-t, --testFiles` and `-m, --mutate`. Verify empirically that the given test files are really the only ones run with this repository's runner (`scripts/stryker/parallel-tap-runner.mjs`); if not, find another way that leaves the default configuration and the invariant as they are. Where a claim about the tool goes into the foundation, it rests on an environment fact.

## Task point 5

Each new test must be seen to fail when its place in the code is broken (by the tool with the command of point 3, or by hand), then the code restored. Check the command of point 3 on `src/browser/sim/waited-things.ts`, on narrow ranges.

## This computer (binding)

Several sessions work at once.
- Before each test run or build, check that at least 5 GB of memory is free.
- Tests always in 2 processes, also the mutation tool: give `--concurrency 2`. Never use `heavy.py --free 10`.
- `npm ci`, `tests/quality` and larger batches of tests (every mutation run included) go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for the result with a loop or the completion notification, not a fixed sleep.
- Never run the full gate (`npm test` with no argument) locally; CI on the request does.
- `npm ci` for this worktree is already running, started by the orchestrator with its output in `.runs/npm-ci.log`, whose end gets the line `EXIT <code>` only in the task notification; wait until `node_modules/.package-lock.json` exists and that log stops growing before using it.
- If you ever need a browser (not expected): one at a time, headless, with at least 6 GB free.

## Commits

Commit messages in English, the repository's style (`git log`), `git add` by paths.
