# Handoff — the two sides after the merge (stage `after-merge`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. The task is `docs/task-cycles/kucharz/task.md`; method of code changes: `.the-way/task-cycle/change/SKILL.md`. Work in this task worktree only.

`origin/main` (7c87b2e14) was merged into task/kucharz in d03911724. It brought PR 285 (the scene shows only what lies on the character's tile, its props appear and vanish; `src/browser/view/scene-props.ts`) and PR 286 (the screen Mapy has a switch of characters; `src/browser/view/maps-who.tsx`, decisions D-1013 to D-1015). The task's own decisions are now D-1016 and D-1017. The merge base of the task was e3bcef95.

Goal: the two sides hold together.
1. `npm run typecheck` and `python -B .the-way/elements/common/foundation_check.py`.
2. Every `tests/view/*.test.mjs` and `tests/sim/*.test.mjs` file, after a build, in 2 processes through the queue, in the background (not `npm test` whole). Repair what fails and is caused by the two sides meeting; a failure that stands on origin/main alone is reported, not repaired.
3. In the browser (walk as `.the-way/task-cycle/change/walkthrough.md`, headless, at least 6 GB free): (a) with a team that has the cook, the switch of characters on the screen Mapy shows a picture for the cook; (b) with the cook picked, a map the cook cannot solve (read in the code and D-1013, D-1014 which maps those are) carries no label „da wprawę” — if D-1014 says otherwise than this expectation, report that and change nothing; (c) the lighting with the lantern still shows the lantern in hand and the campfire with the scene of PR 285, and the meeting of the cook on Las — głębiej still shows the cook.
Screenshots go to `.runs/show/` with names starting `after-merge-`.

Report: `docs/task-cycles/kucharz/reports/after-merge-report.md`; your working directory `.runs/after-merge/`. Commit repairs by path; do not push.
