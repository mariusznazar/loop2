You are the fresh agent that takes the return step of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`, branch `task/brakujace-warunki-regul`, HEAD `8ba5ba8356c85428666530124b14fce26495837f`. The change is `a4ce2d949de5629a41ea07c4f17fba260478d573..HEAD`.
- Your stage: the return step. Read whole `.the-way/task-cycle/skill/return_step.md`, and with it `.the-way/task-cycle/skill/foundation_step.md`, since the return step writes as that step writes. Read the `SKILL.md` of an element only when you write an entry of it. The sections of `.the-way/task-cycle/change/SKILL.md` that `return_step.md` names apply.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md`. No spec. Plan: `.runs/task-cycles/brakujace-warunki-regul/plan.md`. Reports you may read: `.runs/task-cycles/brakujace-warunki-regul/reports/foundation-1-report.md`, `reports/fix-whole-report.md` in the same directory.
- Answers of step 4: trust boundary - data from files and the network in the simulation. No operation that cannot be undone.
- Commits: by path, English, Conventional Commits with an emoji; do not push. Where nothing needs a change, commit nothing.
- Run the foundation check and the checks your edits affect. The full gate is not yours.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/return-report.md`. It holds, for each line of the record's *Return step*, its answer: foundation compared with code; decisions, invariants, environment facts, glossary terms and part-map changes written or changed; projected entries written; rows of *Settlements to record* written; and **Parts and their checks:**.
- Your directory for working copies: `.runs/return/`.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Limits the person set for this session

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough.
- A browser: one at a time, at least 6 GB free, headless.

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
