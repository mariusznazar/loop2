# Handoff: executor of slice 1

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-1
Method: .runs/wt-1/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-1/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-1.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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
- Packages are installed in the worktree ; a directory nested below it resolves them from there. Do not run npm ci unless a command fails for a missing package (then through the queue).
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.


## Your slice (copied from the plan)

### Slice 1 — the choices of weapon and clothing of the page of drawings stand in a file of their own

- **Goal:** The choices of the weapon and of the clothing for all characters — `OutfitGear`, `WeaponChoice`, `weaponsOf`, `Outfit`, the starting clothes and `outfitsOf` — move out of `src/browser/drawings/drawings-list.ts` into `src/browser/drawings/outfit-choices.ts`, with no change of behaviour: the page shows what it showed. `drawings-list.ts` holds about 796 of the 800 lines of code D-425 allows, and Slice 3 adds to it. Neither file re-exports what the other defines or imports from the other: the new file names the fields of the data it needs in a type of its own, and the helper `own`, which both use, may go into a third file. The imports of `drawing-unit.ts`, `drawings-page.tsx` and of the test point at the new place.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/outfit-choices.ts` · `src/browser/drawings/drawing-unit.ts` · `src/browser/drawings/drawings-page.tsx` · `tests/view/drawings-list.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/drawings-list.test.mjs:1-30` the imports · `tests/view/drawings-list.test.mjs:1144-1180` the outfits · `foundations/decisions.md:902-919` D-425 · `foundations/invariants.md:1498-1506` function-and-file-size · `foundations/part_map.md:3-35` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/view/drawings-page.test.mjs`; `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py`, in the background
- **Depends on:** none

## Foundation entries of your Read, ranges as they stand now

- D-425: foundations/decisions.md:902-920
