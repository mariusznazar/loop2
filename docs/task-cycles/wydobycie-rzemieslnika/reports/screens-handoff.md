# Handoff — pictures for the request

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`). **You change no tracked file and commit nothing here**; another agent is editing documents at the same time. Never write in the main checkout.

**What the human asked:** the request's description shows the stand-in drawings to choose from, and tells in plain words how to enter the gully in the game and what to look at. You make the pictures and the short facts; the orchestrator writes the description.

**Make, and publish to the screenshots repository** as `.the-way/task-cycle/change/ui_check.md` and `.claude/skills/loop2-play/SKILL.md` (section on showing a screenshot to the human) give; branch `loop2/wydobycie-rzemieslnika` exists there already, add to it:
1. One sheet per choice, each picture enlarged enough to judge, labelled in Polish with „w grze” (stands in the game) and „druga propozycja”: (a) the held pickaxe, `held-pickaxe` against its variant `B`; (b) the other drawn stand-ins of this change that have a second proposal (see the reports of slices 7, 17 and 23 and the drawings page, `npm run drawings`); (c) the icons: for ore, pickaxe, whetstone, „Odłup” and „Rozłup”, the icon in the game beside the second proposal in `.runs/task-cycles/wydobycie-rzemieslnika/icons/` (say which second proposal belongs to which, from `reports/executor-21-report.md` and `executor-22-report.md`). Where a drawing has no second proposal, show it alone and say so.
2. The gully in the game, computer layout (1280×720) and phone (360×740, touch): the map's page, a running craftsman at the ore with the pickaxe (a frame of the chipping), and for „Zbocze — żleb II” the scene once. Compose states with the game's own functions, checked by `loadSavedGame`.
3. In your report: the shortest path a player takes from the current game to the gully (which maps must be solved, which item the craftsman needs, which branches, what a save from before this change still lacks — read the data, do not guess), and the program to write to chip ore there, as the pick of rules shows it, in Polish.

Look at each picture you publish. Limits: at least 6 GB of memory free before the browser, one browser at a time, headless; builds and heavy runs through `python .runs/heavy/heavy.py -- …`. Your working directory: `.runs/screens/` (remove what you make there except what the report needs, which goes to `reports/screens-evidence/`); delete no directory you did not make, never `node_modules`.

Report to `reports/screens-report.md`: each published picture with its full URL (by commit SHA) and one line of what it shows, then point 3. Return the same list briefly.
