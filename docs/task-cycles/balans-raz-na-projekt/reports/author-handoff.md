# Handoff — the one author

## Delegation
The person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator, never to a human.

## Working copies (word for word from the cycle's skill)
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

Your directory: `.runs/author/`.

## What you make
The whole change as the one author (`make-change`). Method: `.the-way/task-cycle/change/SKILL.md`, read whole.
The foundation step goes with your change: `.the-way/task-cycle/skill/foundation_step.md`, read whole. Read an element's `SKILL.md` when you write its entry. No entry skill is callable; read the files.

- Worktree (work from its root): `<task worktree>/`, branch `task/balans-raz-na-projekt`, base `03cca193d85759c23aee4541970af6eb86e33ea5` (current origin/main: everything the task's *Context* waits for is merged, PR 271 and 273-275).
- Frozen task, read whole: `.runs/task-cycles/balans-raz-na-projekt/task.md`
- No spec, no plan.
- Report path: `.runs/task-cycles/balans-raz-na-projekt/reports/author-report.md`
- Other files of the record directory are not yours to read. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.

## Two questions at start
Trust boundary: no. Irreversible operation: no.

## Read
- Decisions, each whole: D-427, D-429, D-438, D-448, D-449, D-488, D-980, D-981.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md` (you also change it), `guidelines/coding-balance-instrument.md`.
- `AGENTS.md`, and `.claude/skills/loop2-balance/SKILL.md` whole. Its copy `.agents/skills/loop2-balance/SKILL.md` must stay byte-identical (`tests/agent_workflow/test_loop2_balance_skill.py`).

## Notes on running
- The task asks that each command the instructions newly give be run once on a small case. Never run a measurement of all maps and never `--full` over all maps. Use early maps and `--jobs 2`. Another full measurement is running on this computer in another worktree: do not touch `.runs/worktrees/trudniejsza-martwa-strefa`, do not run `remove_merged_worktrees`, keep your load small.
- Before any tests or build check that at least 5 GB of memory is free. `npm ci`, the quality tests and larger test packs run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; tests run with 6 processes when `heavy.py --free 10` is used, else with 2. Wait with a loop on the result, not a fixed sleep. Do not run the full gate of the repository locally; CI is the gate. `npm ci` in this worktree is being run by the orchestrator (log `.runs/npm-ci.log`, last line `exit N`): wait for it instead of starting your own.
- Commit messages in English, in the repository's existing style (`type: :emoji: text`); stage by explicit paths.
- Existing files keep their line endings. Polish files stay Polish, English files English.
