# Handoff: the merge of main

You are the author of the change, resumed. `origin/main` moved (PR 330: the rules of the carcass, the
defence turn and the map recipe). The orchestrator started `git merge --no-commit --no-ff origin/main`
in the worktree; one file conflicts, `src/browser/sim/game.ts`.

- Resolve it so that both sides hold, check that the files git merged by itself still hold together with
  the journey (a rule PR 330 moved must hold for a journey as for a game map), run the test files the
  merged code affects, and commit the merge.
- The saved game's version 49 stays this task's.
- **Report path:** `.runs/task-cycles/przebieg-podrozy/reports/author-merge-report.md`, written as a file:
  what conflicted, how it was resolved, what else needed a change, the checks with command and exit code.
- Your directory `.runs/author/`, the limits on this computer and git are those of
  `reports/author-handoff.md`. Do not push.
