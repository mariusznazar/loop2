# Handoff: executor of slice 18

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-18
Method: .runs/wt-18/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-18/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-18.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.
Read docs/task-cycles/kolejne-mapy-kucharza/reports/executor-17.md, section 'Other places': settle each of them (they are in your Change now), saved-game.test.mjs's helper withCatalogItems (lacks pemmican and herbBroth) included. guidelines/testing.md: only the sentence about versions that could hold a journey.

## Your slice (copied from the plan)

### Slice 18 — the tests of the saved game know version 53

- **Goal:** The tests that name the version of the saved game by its number, or hold the whole document of a version no longer current, know 53 and the version 52 among the carried ones, as the guideline of the saved game says. The helper `withCatalogItems` of `saved-game.test.mjs` gives the two new dishes too. No assertion about what is carried is weakened; the large file is read by search. Slice 17 raised the version and made the document of 52: To do, 13.
- **Change:** `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-fight.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-journey.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md:136-298` Wersja podnoszona razem z kształtem · `tests/sim/saved-game.test.mjs:300-350` the current version · `docs/task-cycles/kolejne-mapy-kucharza/task.md:61-61` To do, 13 · `foundations/invariants.md:1088-1096` save-version · `foundations/part_map.md:37-57` simulation
- **Model:** same — more than 100 000 tokens of tests in which a weakened assertion is the risk
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/carried-versions.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/saved-game-pieces.test.mjs`; `npm test -- tests/sim/saved-game-spells.test.mjs`; `npm test -- tests/sim/saved-game-fight.test.mjs`; `npm test -- tests/sim/carried-save.test.mjs`; `git grep -n '\b52\b' -- tests/sim` leaves no line that calls 52 the current version; `npm test -- tests/sim/carried-journey.test.mjs`
- **Depends on:** Slice 17

## Foundation entries of your Read, ranges as they stand now


