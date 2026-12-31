# Handoff — the fix of the Minor findings of the whole-change review

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso, head ab27a0f58. Do not push.
- Findings file: `reports/findings-whole.md` of the record, at `docs/task-cycles/tusze-i-mieso/reports/findings-whole.md`. Fix each; answer with evidence one you hold wrong.
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md`. Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. The review's full report, for its evidence: `docs/task-cycles/tusze-i-mieso/reports/review-whole-report.md`.
- Report: `docs/task-cycles/tusze-i-mieso/reports/fix-whole-report.md`.
- Your directory for working copies: `.runs/fix-whole/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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


## What is already settled

- Finding 1 is a settled choice, not to be changed in the code: D-1315 reads the program the map run carries out, and the adviser of the author chose to keep it, in his name and unconfirmed. It goes to the description of the request. Answer it so.
- Finding 12: walk the cells it names (a bear carcass taken or dressed, „Zostaw co najmniej” at a carcass, an earning loop with a carcass, the mark going after a switch on a phone), following `.the-way/task-cycle/change/walkthrough.md` and `.claude/skills/loop2-play/SKILL.md`; report what you saw, and a fault you find rather than fixing it outside these findings. The walk of Slice 18 is in `docs/task-cycles/tusze-i-mieso/reports/executor-18-report.md`.
- Finding 7: the comments of tests named there, all of them.
- The two skill copies under `.claude/` and `.agents/` stay identical.

## Checks

At least 5 GB of memory free before a test run; tests in 2 processes; wait by a loop, no fixed long sleep; `tests/quality`, `npm ci` and larger batches in the background through `python <the shared queue script of the main checkout> -- <command>`; a trial break of code only with the test meant to catch it; one headless browser at a time, only with at least 6 GB free, closed at the end; no full gate (CI runs it on the request). Run each test file you touch, the foundation check, `python -B .the-way/instruction-files/check_instructions.py`, the type check, ESLint and Prettier on the changed files.
