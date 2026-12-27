# Handoff: the frost colours of the two ore maps (rest of slice 32)

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`). Edit only files under it; never the main checkout.

**Situation.** `tests/view/scene-frost-contrast.test.mjs` needs, in `WORST_GROUND`, the measured colours of the maps `slopeGully` and `slopeGully2`, four states each. It is the one test of slice 32 still failing; the other four files are done (`66c31d41`, see `reports/executor-32-report.md`).

**The method** stands in the comment above `STATES` in that test: screenshots of the built game at density 1, the clock held, at both sizes of the scene, with the drawing of the frost taken out of the page so the ground under it is seen; for each map and state the one colour, of every pixel within the outer 16 pixels of the scene, at which the better of the outline and the fill is lowest; with the shadow, the fog, the falling snow or dust, without a campfire and with one in full flame. To take the frost drawing out, find in the scene's code what draws it; change only the running page or a copy of the build, never a tracked product file. To run the game and drive a browser read `.claude/skills/loop2-play/SKILL.md`. Compose the states with the game's own functions, checked by `loadSavedGame` (a save it refuses with `shape` usually has chest counts that disagree with the pieces, or `ruleCounts` that do not match the program).

**Check of the method first:** measure one map whose colours already stand in the table (`slopePass` or `forestPack3`, the newest) with your script and compare; say in your report how close it comes. A large difference means the script is wrong, not the table.

**Then** add the eight colours with the date in the comment, run the test. If a colour does not reach 3:1 against the better of outline and fill, do not change tokens or the landscape: report it with the colour and ratio.

Limits: at least 5 GB free before builds and tests, at least 6 GB before the browser; one browser at a time, headless; heavy runs through `python .runs/heavy/heavy.py -- <command>`; no full gate. Your scripts and screenshots go to `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-32b-evidence/`. Do not install or delete `node_modules`, and delete no directory you did not make.

Commit the test by path, message in English. Report to `reports/executor-32b-report.md`. Return status, commit, the eight colours with their ratios and the check result. Wait for your runs before you return.
