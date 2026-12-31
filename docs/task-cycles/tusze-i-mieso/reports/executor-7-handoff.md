# Handoff — executor of Slice 7

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 7 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-7-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-7/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 7 — the saved game is raised to version 48

- **Goal:** The version of the saved game is 48, and a game saved at 47 is carried to it whole, with nothing lost and nothing new yet: the things, the tree and the generator come into the same unreleased version in Slices 9, 11, 12, 13 and 16, which the guidelines of the saved game allow while no saved game of it exists on any server, and the comment over the document of the current version in the test says so. The full document of 47 as it stands on the base becomes `tests/sim/carried-document-47.mjs`, with the test of its fields beside it after the pattern of 46. This slice leaves failing the tests that name the current version by its number, until Slice 8: `tests/sim/carried-versions.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/carried-save.test.mjs`, as far as they fail.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-47.mjs` · `tests/sim/carried-fields-47.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-fight.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/carried-fields-46.test.mjs` · `src/browser/sim/carried-save.ts:660-686` the versions the reader carries · `docs/task-cycles/tusze-i-mieso/task.md:64-64` To do, 12 · `foundations/decisions.md:4128-4178` D-206 · `foundations/decisions.md:707-779` D-213 · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/part_map.md:37-58` simulation
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** written first, failing: `tests/sim/carried-fields-47.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/carried-fields-47.test.mjs`; `npm test -- tests/sim/carried-fields-versions.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/saved-game-dish.test.mjs`; `npm test -- tests/sim/saved-game-fight.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

## Rows of the plan's *Foundation entries* that your section names

none

## Passages of the task that your *Read* names

### task.md:64-64 To do, 12

12. **Zapis gry i numery.** Nowe rzeczy, umiejętność i generator wchodzą do nowej wersji zapisu: pierwszej wolnej na `main`, a walka bierze 47. Nowe decyzje biorą numery od D-1310 do D-1329.

## Since the plan was written (from the orchestrator)

`main` was merged into the branch after Slice 6 (commit 74400c7b9). It changed how the tests of the saved game are laid out (`guidelines/coding-saved-game.md`, `tests/sim/carried-fields-fixture.mjs` with `GROUPS_FROM`, `tests/sim/carried-version-groups.test.mjs`). Where your section of the plan differs from the guideline as it stands now, follow the guideline and name the difference in your report. The code ranges of your *Read* may have moved.

## Copied word for word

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
