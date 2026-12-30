# Handoff: one walk the cycle still lacks

Current directory: .runs/worktrees/zmienne-w-funkcjach (branch task/zmienne-w-funkcjach, head 4002faf0b). Change no tracked file and commit nothing. Read .claude/skills/loop2-play/SKILL.md and .the-way/task-cycle/change/walkthrough.md, and walk in the game the case nobody has watched on a screen:

1. A group with a rule that gathers a thing, turned into a function with that thing as a variable; a map run with the program until the row of the function shows „Wykonano” above zero.
2. In that rule change the value under „Zmienne” to another thing: by D-93 and D-131 the count of this row and the progress of the map run start from zero (read both entries in foundations/decisions.md for what exactly is reset).
3. „Porzuć zmiany”: the old value comes back.
4. After the count has grown again, add a variable with „+ zmienna” (the function needs a second thing or number to choose): the count and the progress stay.

Report each step with what you saw, pass or fail, in reports/walk-counts-report.md (in .runs/task-cycles/zmienne-w-funkcjach/). A fail: report it, fix nothing. Limits: npm run build first, with 5 GB free checked; one browser on this computer at a time (check before the start), headless, at least 6 GB free; wait with a loop, not a fixed sleep. Stop the local game and close the browser at the end.
