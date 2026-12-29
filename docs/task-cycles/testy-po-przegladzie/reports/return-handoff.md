# Handoff: return step

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Stage: the return step. Read whole `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`; `.the-way/task-cycle/change/SKILL.md` for commits and report where it applies. Read an element's SKILL.md when you write an entry of that element.
- The change: `git diff 4fe09c524..5b53584cd` (4fe09c524 is origin/main as merged). Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md`. No spec. Reports of the cycle's agents stand in `.runs/task-cycles/testy-po-przegladzie/reports/` (executor-*, foundation, fix); read the parts you need, among them their **Other places that state what changed**.
- Also part of the change, asked by the day advisor on Mariusz's behalf and not confirmed by him: the split of the gate into four parts (scripts/test.py), and two additions to guidelines.
- A new decision, if any, is numbered from D-1050.
- Commit only files of `foundations/` (and README or guidelines where the return step corrects them), by path; do not push. Where nothing needs writing, commit nothing and say so. Another agent reviews a commit range in parallel and reads only.
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/return-report.md`, with what the record's section "Return step" asks: the entries compared with code and corrections; decisions, invariants, facts, glossary terms, part-map changes, projected entries, rows of Settlements to record written (rows 1-5). That file is the input of the cycle's scripts.
- Working copies directory: `.runs/return/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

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
