# Handoff — executor of slice 20 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 20 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-20-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 20 — the instrument brings the craftsman what the map asks him to bring from home

- **Goal:** A measurement of a map that asks the craftsman for materials brought from home (the 12 ore of `slopeForge`) gives him them, within his backpack and only where they can be had from an earlier map, as D-956 does for the mage today. Measurements of maps that ask for nothing brought from home give the same results as before, held by a test or shown by a short check before and after. The entry D-956 in `foundations/decisions.md` is rewritten to say so, following `.claude/skills/the-way-record-decision/SKILL.md` (read it and the files it names; you have no skill tool). Then the short check of the balance skill runs again only for the maps this changes (at least `slopeForge`), through the shared queue; `slopeForge` is not tuned if it reads about 39 % against its opener's 35 %: both numbers go into the report. Where the check reads it as not solvable or far from that, return with the measurement and a question.
- **Change:** `balance/` · a test under `tests/` for the instrument · `foundations/decisions.md` (D-956)
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/reports/executor-19-report.md` · `foundations/decisions.md` D-956, D-477, D-438 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md`
- **Model:** same
- **Risk:** none
- **Checks:** `npm test -- <file>` for the tests of the instrument that read the changed code · the short check of the changed maps · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19

## Current ranges of the foundation entries of your Read (these hold over the plan's)

none

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): .claude/skills/loop2-balance/SKILL.md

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

Your directory: .runs/executor-20/
