# Handoff: return, the return step

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval.

- Tree: `the task's worktree`, head 7fc95db4. Nobody else writes to it while you do.
- Method: `.the-way/task-cycle/skill/return_step.md`, and `.the-way/task-cycle/change/SKILL.md`
  where it points there. Read both.
- Frozen task: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md`. Plan with its *Foundation entries*: `plan.md`. Spec: none.
- The change: `git diff 2b5ba7a0..7fc95db4` without the commits of the other task that the merge
  977b3bb6 brought in (that task returns its own entries). This is phase 1 of the task: variants of
  drawings, the script that joins a craftsman's variants and its test. Rows 2 to 6 of the plan's
  *Foundation entries* belong to phase 2, after the human's choice: write none of them.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/return-report.md`.
- Commit what you correct (English, conventional with the repository's emoji, `git add` by path, no
  push). Run the two checks (`check_instructions.py`, `foundation_check.py`) after a change.
