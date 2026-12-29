# Handoff — executor of slice 10 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca; the slice's base is HEAD at your start; task base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole), your row "a slice, or the retry of a slice" (then slice.md beside it).
Stage and boundary: slice 10 only; commit it on the branch; do not push.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/executor-10-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read, this handoff excepted.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.
Task numbers: the task was written before task 13 merged: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The new breastplate decision is D-1021. main (with the work of the camp, PR 284) is merged into the branch at 6f7afe13; the saved game version is 38.

## Your section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md)

### Slice 10 — the iron pickaxe is a drawn thing of the hand

- **Goal:** The iron pickaxe shows in the hand standing, walking and fighting, posed as the pickaxe is through its held thing, without copying those poses. Its picture is `assets/sprites/held-iron-pickaxe.png`, taken from `.runs\project-refinement\rzeczy-z-pieca\rysunki\kilof-1\ of the main checkout` (read its README.txt whole), so that another variant is a swap of that one file. The README says that with the poses of the pickaxe the iron one covers the face in a few frames (elementalMage columns 8 and 13, craftsman column 13 of `READY_HANDS`) and gives own poses for those: take them, so that `ready-hands` passes. README.md names the picture. Left to slice 10b: „Odłup”, „Rozłup” and „Naostrz”. Walk the change in the running product.
- **Change:** `assets/sprites/held-iron-pickaxe.png` · `src/browser/sim/data/held-things.ts` · `src/browser/sim/data/ready-hands.ts` · `README.md` · `tests/view/held-things.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:39-39` To do, item 9 · `foundations/decisions.md:14266-14286` D-540 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md:313-341` A thing in a hand and the weapon hand · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/held-things.test.mjs` (written first, failing) · `npm test -- tests/ready-hands.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

## Current ranges of the foundation entries of your Read (these hold over the plan's)

- D-540: foundations/decisions.md:14408-14428

Files of your section changed by earlier slices, so their ranges may have moved (find the passage by its words): guidelines/coding-content-data.md

## Passages of the task your Read names, word for word

From .runs/task-cycles/rzeczy-z-pieca/task.md:39-39:

9. **Rysunki.** Ikona napierśnika i ikona żelaznego kilofa wybrane przez Mariusza: `.runs\project-refinement\piec\ic\lorc_breastplate.svg of the main checkout` i `.runs\project-refinement\piec\ic\delapouite_war-pick.svg of the main checkout`. Warianty napierśnika na obu postaciach i żelaznego kilofa w ręce powstają na początku cyklu i od razu idą do Mariusza do wyboru, żeby jego wybór nie wstrzymał scalenia.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through the common queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests always in 2 processes (`--test-concurrency=2`) with the default threshold, never `--free 10`. Before you return, leave no queued or running command of yours. Wait for a result with a loop, not a fixed sleep. Never run the whole gate (CI runs it). A script that mutates code to check tests runs alone, through the queue, with a memory limit. A fresh worktree may lack node_modules: install with `npm ci` through the queue. One browser at a time, headless, only with at least 6 GB free.

Your Goal asks for a walk through the running product: run it as .the-way/task-cycle/change/walkthrough.md gives.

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

Your directory: .runs/executor-10/
