# Handoff: executor of slice 17

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-17
Method: .runs/wt-17/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-17/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-17.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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
The newest main (PR 335, the journey screen, saved-game version 52) is merged into your base. This change takes version 53. The ordered CI run before the merge failed, among the expected saved-game cases, also in tests/sim/carried-fields.test.mjs, enchanted-piece.test.mjs and furnace-walk.test.mjs: they are in your Checks; repair them or say why a later slice (18) does.

## Your slice (copied from the plan)

### Slice 17 — the saved game is raised to version 53

- **Goal:** The orchestrator has merged `main`, where the version is 52, before this slice; where it finds another, the slice stops and says so. The version of the saved game is 53: the things „pemikan” and „polewka ziołowa” with their working minutes, their recipes and the two maps are a new shape to an older server and client. A game saved at 52 is carried whole, with nothing lost and nothing added but what the rules of a journey of another version do (`guidelines/coding-saved-game.md`, „Podróż po wczytaniu”). The full document of 52 as `main` holds it becomes `tests/sim/carried-document-52.mjs`, with the test of its fields after the pattern of the version before; the document of the current version gains both dishes in the backpack, in the chest and as known recipes, one of them working, and the two solved maps. The guideline of the saved game gives the steps. The cases of `tests/sim/saved-game-*.test.mjs` and `tests/sim/carried-*.test.mjs` that fail since Slices 5 and 7 pass again by the fixture; one that fails for another reason goes back to the orchestrator. This slice leaves failing, until Slice 18, the tests that name the current version by its number: `carried-versions`, `saved-game-pieces`, `saved-game-spells`, `saved-game-fight`, `carried-save` and `saved-game`, as far as they fail: To do, 13.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-52.mjs` · `tests/sim/carried-fields-52.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-fed.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/carried-save.ts:78-90` the version limits · `docs/task-cycles/kolejne-mapy-kucharza/task.md:61-61` To do, 13 · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/part_map.md:37-57` simulation
- **Model:** same — a document of players is carried over, and the steps cross the reader, the fixture and the register
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** written first, failing: `tests/sim/carried-fields-52.test.mjs` and the cases of a working „pemikan” and „polewka ziołowa” in `saved-game-dish.test.mjs`; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/carried-fields-52.test.mjs`; `npm test -- tests/sim/carried-fields-versions.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/carried-version-groups.test.mjs`; `npm test -- tests/sim/saved-game-dish.test.mjs`; `npm test -- tests/sim/saved-game-fed.test.mjs`; `npm test -- tests/sim/saved-game-camp.test.mjs`; `npm test -- tests/sim/saved-game-journey.test.mjs`; `npm test -- tests/sim/saved-game-functions.test.mjs`; `npm test -- tests/sim/saved-game-meal.test.mjs`; `npm test -- tests/sim/carried-journey.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; `npm test -- tests/sim/enchanted-piece.test.mjs`; `npm test -- tests/sim/furnace-walk.test.mjs` (both fail in the ordered run on a document of the current version; find out why)
- **Depends on:** Slices 5 and 7

## Foundation entries of your Read, ranges as they stand now


