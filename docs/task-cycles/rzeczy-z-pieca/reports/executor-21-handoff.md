# Handoff — executor of slice 21 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 21 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-21-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 21 — the cook wears the breastplate and holds the iron pickaxe, and the craftsman's maps still measure

- **Goal:** The cook (added to main by PR 287) has a drawing of the breastplate in variant 1, the human's choice, on every movement and fitted to the cook's wider figure, and holds the iron pickaxe (variant 1) correctly in every movement, with own poses in `ready-hands.ts` where the shared ones put it over the face. The six tests that fail for want of the drawing pass; `README.md` lists the breastplate in the cook's paragraph and file list. How to draw it: `.runs/project-refinement/rzeczy-z-pieca/rysunki/NOWA-POSTAC.txt of the main checkout` and the variant files beside it. Walk in the running game: the cook in the breastplate and with the iron pickaxe; one screenshot of it is pushed for the request as `.claude/skills/loop2-play/SKILL.md` and the earlier slices with screenshots do (the drawings may be public). Then run the short check of the balance skill for the maps of this task that a craftsman measures (at least `slopeLong`, `slopeForge`, `slopeFurnace`) on the merged tree: they read as before the merge (reports of slices 19 and 20); where one reads otherwise, return with the measurement and tune nothing.
- **Change:** `assets/sprite-sources/cook/` · `assets/sprites/` · `src/browser/sim/data/ready-hands.ts` · the cook's parts and sprite script · tests of the drawings · `README.md`
- **Read:** `.claude/skills/loop2-scene-art/SKILL.md` A new worn thing, A thing in a hand · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-balance/SKILL.md` The short check · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md`
- **Model:** same
- **Risk:** none
- **Checks:** `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/view/worn-coverage.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/ready-hands.test.mjs` · the short check · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** the merge of PRs 287 and 288

## Current ranges of the foundation entries of your Read (these hold over the plan's)

none

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): .claude/skills/loop2-balance/SKILL.md, .claude/skills/loop2-scene-art/SKILL.md, README.md, guidelines/coding-content-data.md, guidelines/styleguide-browser-view.md, guidelines/testing.md, src/browser/sim/data/ready-hands.ts, tests/mage-sprites.test.mjs, tests/ready-hands.test.mjs, tests/view/scene-picture.test.mjs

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

Your directory: .runs/executor-21/
