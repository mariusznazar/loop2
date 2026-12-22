# Handoff: executor of slice 6 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 78693a286d0f0b0c8510fe60aa1e3d5079568a13
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-6/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 6 — the simulation's tests stop writing the lists of the Understanding out (first half)

- **Goal:** `tests/sim/understanding-fixture.mjs` gains two helpers: one completes an Understanding a character holds, one completes what a discovery revealed, each filling the lists the caller leaves out with empty ones. The nine tests named in *Change* that write all five lists by hand use them, so that slice 10, which gives the Understanding its sixth list, changes the fixture alone. No behaviour and no expected value changes; the tests pass before and after.
- **Change:** `tests/sim/understanding-fixture.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/completion.test.mjs` · `tests/sim/condition-tree.test.mjs` · `tests/sim/craft-and-tend.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/item-at-least.test.mjs` · `tests/sim/sense-renew.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/sim/understanding.ts:1-140` newUnderstanding, the lists of the Understanding
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/catalog-loot-weapons.test.mjs` · `npm test -- tests/sim/completion.test.mjs` · `npm test -- tests/sim/condition-tree.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/fox.test.mjs` · `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/sim/item-at-least.test.mjs` · `npm test -- tests/sim/sense-renew.test.mjs`
- **Depends on:** none


## Foundation entries, current ranges

none

## Passages of the task and the spec your Read names, word for word

none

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
