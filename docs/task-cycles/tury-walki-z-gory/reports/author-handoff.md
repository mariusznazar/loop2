# Handoff — the one author of the task tury-walki-z-gory

The person who requested this cycle has delegated intermediate choices to the orchestrator; answers you get are not that person's approval. You are dispatched as the one author: under `make-change` your variant is "the whole change as the one author".

- Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/tury-walki-z-gory`, base 80866e7c (= `origin/main`). `npm ci` is done.
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole.
- Frozen task, read whole: `docs/task-cycles/tury-walki-z-gory/task.md`. No spec, no plan. The task carries no foundation entry and changes none (*Settlements to record*: none).
- Start answers: no trust boundary, no irreversible operation.
- Report path: `docs/task-cycles/tury-walki-z-gory/reports/author-report.md`. It is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the record directory, apart from those named here, are not yours to read.

## What to read

- Foundation, by identifier, in `foundations/decisions.md`: D-04, D-71, D-126, D-131, D-141 (and what of D-335 the existing read-ahead in `run-readouts.ts` shows you need); in `foundations/invariants.md`: `simulation-isolation`, `simulation-inputs`, `simulation-randomness`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`.
- `src/browser/AGENTS.md`.

## Boundaries of this cycle

- Do not change `src/browser/sim/combat.ts`, `resolveCombat`, or the shape of a turn (`CombatExchange`) or anything of it in `src/browser/sim/types.ts`: a concurrent cycle is changing them. Call the existing game code. If the task cannot be done without such a change, stop and return `blocked` with the reason.
- Add the function; do not move or restructure existing simulation functions. A restructuring would require a full `progression` measurement (`guidelines/coding-simulation-module.md`), which this cycle may not start. Never run `progression`. If you find restructuring unavoidable, return `questions`.
- The two carried questions of the task (which file and what shape of answer; whether the function remembers its last answer) are yours to settle as choices of how; name them in the report.
- Tests: focused Node test files only, one run at a time (you may run it in the background). Do not run the full gate (`npm test`); CI runs it on the request. No browser is needed.
- Seven other cycles run in parallel on this computer in other worktrees; touch only this one.

## Working copies (word for word from the cycle's method)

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
