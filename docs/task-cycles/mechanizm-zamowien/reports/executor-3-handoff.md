# Handoff: executor of slice 3

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 37a61926
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-3/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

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

## Your slice

### Slice 3 — a test holds that a judging takes a craftsman without nature energy

- **Goal:** `tests/sim/judging.test.mjs` gets a test that judges a craftsman with a program holding a rule of „Energia natury poniżej” chosen so that the result would be another one if the judging gave the character nature energy, and that the judging must give the result of a character without it (D-175, D-439). Nature energy stands at its cap of 100 for a character that casts no spell and the editor's number ends at 100, so the rule needs a number above 100, stored in the state without the program check, as `tests/sim/craftsman-run.test.mjs` does and says why. The code does this right today (`hasNatureEnergy` in `src/browser/sim/judging.ts`), so the test passes at once; the agent proves it by breaking that line for one run, seeing the test fail, and putting the line back, and says so in the report. No product code changes.
- **Change:** `tests/sim/judging.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `docs/task-cycles/mechanizm-zamowien/task.md:56-56` To do, point 7 · `docs/task-cycles/mechanizm-zamowien/task.md:350-350` Settlements to record, the test of the judging · `foundations/decisions.md:8037-8059` D-175 · `foundations/decisions.md:14385-14422` D-439 · `foundations/decisions.md:8819-8860` D-120 · `src/browser/sim/judging.ts` · `tests/sim/craftsman-run.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/judging.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-439: a judging's take list is cut by the map's list too — D-439

## Current ranges of the foundation entries

- D-175: `foundations/decisions.md:8055-8078`
- D-439: `foundations/decisions.md:14407-14445`
- D-120: `foundations/decisions.md:8837-8879`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:56-56 — To do, point 7

7. Dochodzi test, którego dziś brakuje: ocena na 12 ziarnach bierze rzemieślnika bez energii natury (D-175, D-439). Test ocenia rzemieślnika programem z regułą „Energia natury poniżej”, dobranym tak, że wynik byłby inny, gdyby ocena dała mu energię natury. Dziś robi to dobrze kod (`hasNatureEnergy` w `src/browser/sim/judging.ts`), ale żaden test tego nie trzyma.
### docs/task-cycles/mechanizm-zamowien/task.md:350-350 — Settlements to record, the test of the judging

| 13 (25) | Test trzyma, że ocena na 12 ziarnach bierze rzemieślnika bez energii natury. | data or code: `tests/sim/judging.test.mjs` | uwaga loop2#231-6; punkt 7 *To do* | że wystarczą dzisiejsze testy |
