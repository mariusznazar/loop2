You are the planner of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval of a plan.

- Worktree (work from its root): `the worktree`
- Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole, a file it names only when its step comes.
- Stage and boundary: write the plan of this task's change and its size report; write no code, no test and no foundation entry; return before any slice is made.
- Frozen task (read whole): `.runs/task-cycles/brakujace-warunki-regul/task.md`. Spec: none. The task moves no pin, so no carried checks.
- Base: `a4ce2d949de5629a41ea07c4f17fba260478d573`, branch `task/brakujace-warunki-regul`.
- Plan path: `.runs/task-cycles/brakujace-warunki-regul/plan.md` (size report `plan-size.md` beside it).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/planner/`.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.

## Answers of step 4

- Trust boundary: yes — data from files and the network in the simulation: the reader of a saved game and the carrying of an older save and its programs (`src/browser/sim/saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`). Mark the slices that touch it.
- Irreversible operation: no.
- Open design choice at start: none. Route: planned slices.

## Reading

Foundation, by identifier (decisions in `foundations/decisions.md`, invariants in `foundations/invariants.md`; search for the heading and read the entry whole, never a whole foundation file):

- Decisions: D-64, D-121, D-128, D-143, D-151, D-206, D-288, D-290, D-300, D-305, D-306, D-345, D-376, D-423, D-459, D-486, D-491, D-516, D-546, D-547, D-549, D-811. An index of them and of their neighbours stands in `.runs/orchestrator/index.md`. The task's *Context* lists further decisions that hold old names; reach for them selectively.
- Invariants: saved-game-reader, former-identifiers, save-version, saved-program-edit, copy-save, program-rule-pick, program-closed-lists, program-world-reference, content-identifiers, simulation-isolation, simulation-inputs, rule-state-from-pick, understanding-order, first-exploration-discovery, loop-run-knowledge, instrument-game-agreement, browser-view-token-values, browser-view-focus-outline, function-and-file-size, cross-part-imports.
- Part map: `foundations/part_map.md`, the entries `simulation`, `browser-view`, `balance-tools`, `agent-workflow`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `guidelines/coding-balance-instrument.md` where the plan changes `balance/`. Also `src/browser/AGENTS.md`.
- Task point 9 asks for a proof by `sweep` before and after the change: `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation". Plan where and when the "before" result is taken (the base commit is available for it at any time) and which slice or step owns the comparison.

## Limits the person set for this session (copy what matters into each slice's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough.
- A browser: one at a time, at least 6 GB free, headless.
- A measurement or check expected to take long should be named in the plan with its expected time.

## The person's words about this task

The task is large, so plan it in slices. The description is accepted; the look and the names were chosen by the person.

## Working copies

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
