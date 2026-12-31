# Handoff — executor of Slice 8

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 8 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-8-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-8/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 8 — the tests of the saved game know version 48

- **Goal:** The tests that name the version of the saved game by its number, or hold the whole document of a version that is no longer current, know 48 and the version 47 among the carried ones: the version 47 stands whole in `tests/sim/carried-versions.test.mjs`, with what is to be left of it, as step 4 of the guidelines of the saved game says. No assertion about what is carried is weakened. Slice 7 raised the version in `src/browser/sim/saved-game.ts` and made the document `tests/sim/carried-document-47.mjs`.
- **Change:** `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:300-350` the current version is the one the document of the current version is written with · `tests/sim/saved-game.test.mjs:840-860` a document of another version is refused · `tests/sim/saved-game.test.mjs:1005-1025` the versions the reader carries · `docs/task-cycles/tusze-i-mieso/task.md:64-64` To do, 12 · `foundations/decisions.md:4128-4178` D-206 · `foundations/invariants.md:1088-1096` save-version
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory free; `npm test -- tests/sim/carried-versions.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/saved-game-pieces.test.mjs`; `npm test -- tests/sim/saved-game-spells.test.mjs`; `npm test -- tests/sim/carried-save.test.mjs`; `git ls-files -z -- tests/sim | xargs -0 rg -n '\b47\b'` leaves no line that calls 47 the current version
- **Depends on:** Slice 7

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
