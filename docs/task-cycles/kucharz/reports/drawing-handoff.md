# Handoff — the drawings of the cook (stage `drawing`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; your slice is this handoff. There is no plan yet: this work is made ahead of it, so that the human sees the drawings early.

## Where you work

Make a git worktree of the task branch's head on a new local branch `task/kucharz-drawings` (with `--no-track`) at `.runs/drawing/wt` of the task worktree, populate its `.the-way`, commit there, never push. Before you return, remove the worktree (the branch and its commits stay). Name the commits in your report. A planned slice takes them into task/kucharz later.

## What to make

Items 3, 10 and the drawing half of 4 and 6 of "To do" of the frozen task: the cook's own drawing in every layer and body part the mage and the craftsman have, in every clothing, shield and carrier the game has on the base commit, the same frame and feet line, a put-on cap replacing the scarf, and the cook's own drawing of the lantern in the hand (used with the existing movement of striking with the flint). Follow the look the human chose: sketch A (stocky, yellow scarf and apron) — `.runs/project-refinement/kucharz/postac-do-wyboru.png`, `kucharz-A.png`, and its grids in `cooks.py` beside them (read them; do not run that file).

Pattern to follow: `assets/sprite-sources/craftsman/`, `scripts/craftsman-sprites.mjs`, `tests/craftsman-sprites.test.mjs`. Read `.claude/skills/loop2-scene-art/SKILL.md`, `guidelines/coding.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (the parts on sprites and pictures of the scene), `src/browser/AGENTS.md`.

Make the sources, the script and the generated sprite files, and their test. Do not wire the cook into the simulation or the screens beyond what the script and its test need: the archetype does not exist yet and a later slice adds it.

## Two things of the other branch

The session on task/rzeczy-z-pieca adds a breastplate and an iron pickaxe; they are not on main yet. Read `.runs/project-refinement/rzeczy-z-pieca/rysunki/NOWA-POSTAC.txt`: draw the cook's breastplate (variant 1) as it says, and check the shared iron pickaxe on the cook's poses. Read their files, in `.../rysunki/` or in `.runs/worktrees/rzeczy-z-pieca/`, without changing anything there. Keep what belongs to those two things in a commit of its own, outside the commits that must work on the base commit (on the base the ids `breastplate` and `ironPickaxe` do not exist), and say in the report what of it must wait for that branch to merge.

## The sheet for the human

Save a sheet PNG, large enough to judge by eye, at `.runs/show/arkusz-kucharza.png` (outside your sub-worktree; it stays): the cook standing beside the mage and the craftsman, the cook in each movement (all frames), each clothing, shield, carrier and held thing on the cook, the breastplate and iron pickaxe included, and the lantern in the hand. Label the rows in Polish. Nothing of it is published anywhere.

Look at the sheet yourself before you return and correct what looks wrong. If the walk in a browser is not possible because the archetype is not in the game yet, say so.

Report path: `docs/task-cycles/kucharz/reports/drawing-report.md` (write it in the task worktree). Return: status, commits, one-line check result, report path, and the sheet's path.
