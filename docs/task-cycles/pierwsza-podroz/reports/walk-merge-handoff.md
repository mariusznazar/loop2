# Walk of the built game after the merge of main

Worktree: `the task's worktree`, head eab630da1 (main is joined in 051a51407; nobody has looked at the running game since). Your task is a short walk in a real browser. **Change no code, no test, no tracked file; commit nothing.** Fault found: report it with steps, do not mend it.

Read `.claude/skills/loop2-play/SKILL.md`. Build first (`npm run build`; `dist/` there is older than the merge). Start the local game, one browser at a time, headless, only with at least 6 GB of memory free; run heavy commands through `python .runs/heavy/heavy.py --free 6 -- <command>`. Before any build check at least 5 GB free. You may compose states with the simulation's functions and send them by the ordinary save request (see `reports/executor-25-report.md` and `reports/fix-whole-report.md` beside this file for how this was done); keep scripts under `.runs/walk-merge/` in the worktree.

Both layouts, computer 1280x720 and phone 360x740 with touch:
1. Send a character on a journey from the screen Mapy.
2. The drawing of the map after a few steps.
3. The rules panel.
4. The table of tiles (phone tab „Teren”).
5. Return with loot, and the end window.
6. „Nakarm” on the map „Las — wykrot”: the satiety row of the fed and the card of sending.

For each item and layout look at a screenshot and give a verdict (pass / fault). Note console errors and any sideways scroll or text over its frame. Keep no screenshot in the record directory. Stop the local game and remove your scripts at the end.

Write the report to `docs/task-cycles/pierwsza-podroz/reports/walk-merge-report.md`: verdict per case, faults with steps, what was not checked, **Unread material**, **Searches not found or unclear**.
