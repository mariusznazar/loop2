# Handoff — fix of the Minor findings of the whole-change review

You are dispatched by the task cycle of the-way. Method: .the-way/task-cycle/change/SKILL.md (make-change), the variant of the fix of a review's findings (.the-way/task-cycle/change/fix.md).

- Worktree: ., branch task/ruch-osobno-od-rysunku, base b97a905c.
- Findings file: .runs/task-cycles/ruch-osobno-od-rysunku/reports/review-whole-findings.md. Fix findings 1, 2, 3, 4 and 7. Leave 5 (AGENTS.md waits for the human) and 6 (the return step takes it).
- Finding 7 changes foundations/part_map.md: a foundation entry is written as .the-way/task-cycle/skill/foundation_step.md and the part-map element's SKILL.md under .the-way/elements/ give; read them.
- The task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md. The reviewer's report: .runs/task-cycles/ruch-osobno-od-rysunku/reports/review-whole-report.md.
- Run the affected checks, python -B .the-way/elements/common/foundation_check.py among them; not the full gate. Tests at most 3 processes. No browser needed.
- Stage explicit paths only, never `git add -A`; do not push. Temporary files under .runs/executor-fix/ only, removed at the end.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/fix-whole-report.md.
