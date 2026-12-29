# Handoff — executor of slice 16 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 16 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-16-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 16 — the other view tests hold the two maps

- **Goal:** The tests of `tests/view/` of the Change, of the end window, the strips and the scene, the contrast of the frost on the new times and weathers included, pass with the maps `slopeLong` and `slopeForge` (added by slice 13). Change only what the maps make false; a passing file stays unchanged; a failing test outside the list caused by them is fixed and named in the report.
- **Change:** `tests/view/end-window-lines.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/strip-lines.test.mjs`
- **Added after slice 13:** the texts that list the maps and their times of day are stale after slice 13: `.claude/skills/loop2-scene-art/SKILL.md` around lines 594-600 and `.claude/skills/loop2-balance/SKILL.md` around lines 47-70 and 830, each with its `.agents/skills/` copy; correct them (they are outside *Change*; name them in the report).
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-rows-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

## Current ranges of the foundation entries of your Read (these hold over the plan's)

none

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): src/browser/sim/data/map-rows-furnace.ts, tests/view/end-window-lines.test.mjs, tests/view/region-strips.test.mjs, tests/view/scene-look.test.mjs, tests/view/strip-lines.test.mjs

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests always in 2 processes (`--test-concurrency=2`) with the default threshold, never `--free 10`. Before you return, leave no queued or running command of yours. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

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

Your directory: .runs/executor-16/
