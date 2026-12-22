# Handoff: executor of slice 8 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 6a7993356d06a77c6d535d831497c4da7e15de65
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-8/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 8 — the view's tests stop writing the lists of the Understanding out (first part)

- **Goal:** The six tests named in *Change* use the two helpers of slice 6 in `tests/sim/understanding-fixture.mjs`, one that completes an Understanding a character holds and one that completes what a discovery revealed, instead of writing the lists by hand, so that the sixth list of slice 10 changes the fixture alone. No behaviour and no expected value changes; the tests pass before and after.
- **Change:** `tests/view/discovery-band.test.mjs` · `tests/view/end-window-lines.test.mjs` · `tests/view/end-window.test.mjs` · `tests/view/status-row.test.mjs` · `tests/view/scene-otulina.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `tests/sim/understanding-fixture.mjs` · `tests/view/program-editor.test.mjs:1-60` imports and setup · `tests/view/program-editor.test.mjs:755-830` AFTER_FIRST_CHILL, gameKnowing
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/discovery-band.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/status-row.test.mjs` · `npm test -- tests/view/scene-otulina.test.mjs` · `npm test -- tests/view/program-editor.test.mjs`
- **Depends on:** Slice 6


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
