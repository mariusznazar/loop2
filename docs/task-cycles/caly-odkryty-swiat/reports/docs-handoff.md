# Handoff: the writer of the styleguide and of the skill loop2-play

Read `reports/common-handoff.md` beside this file first; it binds you. Your worktree for this part is `.runs/docs/wt/` inside the task's worktree (branch `task/caly-odkryty-swiat-docs`, from the same base; run `git submodule update --init -- .the-way` there if you need it). Commit there.

- Method: `.the-way/task-cycle/change/SKILL.md`, as the part of the change that holds item 5 of *To do* of the task and nothing else. No foundation entries: the other agent writes them.
- Frozen task: `.runs/task-cycles/caly-odkryty-swiat/task.md` (in the task's worktree), whole.
- Your files, and no other: `guidelines/styleguide-browser-view.md` and `.claude/skills/loop2-play/**`. Another agent writes the code, the tests and the foundation at the same time.
- The contract with that agent: the element of the phone layout that scrolls the world of the journey is a `div` with the class `journey-world-frame`; it is the only new frame that may scroll to the side in the phone layout. The measure `phone-measure.js` and its description have to allow it and nothing else new.
- Decisions: D-19, D-396, D-1100, D-1476 as they stand; the task's rows of *Settlements to record* change them, and the new decision is D-1595. Also D-41, D-42 for the colours of the arrow.
- Guidelines: `guidelines/styleguide-browser-view.md` whole; `.claude/skills/loop2-play/SKILL.md` whole. Use the `maintain-instruction-files` measure of brevity: say only what a later agent needs.
- Report: `.runs/task-cycles/caly-odkryty-swiat/reports/docs-report.md` (in the task's worktree; input of the cycle's scripts). Directory for working copies: `.runs/docs/` (your worktree `wt/` there stays; the orchestrator removes it after taking your commits).
