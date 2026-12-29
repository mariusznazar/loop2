# Handoff — executor of slice 1 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 1 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-1-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021 (provisional).

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 1 — move the worn things out of items.ts

- **Goal:** The data of the clothing and of the shield (fiberCap, fiberTunic, fiberLeggings, leatherTunic, furTunic, hideShield) stand in a new file `src/browser/sim/data/items-worn.ts` as plain written literals `as const`, without any import from `items.ts`; `items.ts` spreads them at the same place, so the order of the items and every value are unchanged, and its `satisfies` still covers them. Nothing is re-exported. The content-data guideline's table of files names the new file. No behaviour changes. The reason: `items.ts` holds 742 counted lines of the 800 of D-425 and two new items would pass it.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/items-worn.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `foundations/decisions.md:898-916` D-425 · `foundations/decisions.md:299-329` D-18 · `foundations/part_map.md:37-54` simulation · `src/browser/sim/data/branches-of-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-425: foundations/decisions.md:898-916
- D-18: foundations/decisions.md:299-329

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; when at least 10 GB are free tests may use 6 processes (`heavy.py --free 10`), otherwise 2. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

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

Your directory: .runs/executor-1/
