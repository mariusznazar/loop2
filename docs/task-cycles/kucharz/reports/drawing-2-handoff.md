# Handoff — changes to the drawings after the human saw the sheet (stage `drawing-2`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. You are the drawings agent again; method as before.

The human saw `arkusz-kucharza.png` (answer relayed by the day's advisor session, 2026-12-28, "wszystkie tak jak rekomendujesz jeśli chodzi o kucharza"):

1. The cook stays as he is (figure, movements, clothes). The hand or tool over his face in some movements is accepted.
2. The lantern is to be made smaller and drawn so that a lamp with a handle is seen. Today it is as big as a drum, covers half of the torso and, tilted, looks like a small cannon. This holds for both figures that hold it.
3. The scarf is to be mended in the frames with the head tilted back: it must cover the forehead as in the other frames. Today it slides to the back of the head and looks like blond hair (the first frame of falling, „owija”, „rzuca podmuch”, „rzuca wichurę”, „rzuca bronią” and others with the same head — go through every movement).

Work in a worktree at `.runs/drawing-2/wt` on a new local branch `task/kucharz-drawings-2` made from commit 198624f2 (`--no-track`); commit there, never push; remove the worktree before you return. Another agent is changing data files on task/kucharz meanwhile (not your materials or sprites). Where the lantern's cell size changes, say what the lantern's row in `reports/drawing-figure-data.ts.txt` must then read, and rewrite that file's row.

Also save a small before-and-after sheet at `.runs/show/kucharz-przed-po.png`, labelled in Polish: the lantern held by the cook and by the craftsman, both in the size of the game and enlarged, before and after; and the mended frames of the scarf before and after. Nothing is published.

Run the focused tests of the sprites you changed. Report path: `docs/task-cycles/kucharz/reports/drawing-2-report.md`. Return status, commits, one-line check result, report path and the sheet's path.
