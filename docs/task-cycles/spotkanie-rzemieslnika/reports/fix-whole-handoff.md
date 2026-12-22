# Handoff: fix of the review of the whole change (make-change, the fix of a review's findings)

You work for the orchestrator of a the-way task cycle. You are a fresh agent: the findings concern several slices.

- Worktree (your repository): the task worktree - branch task/spotkanie-rzemieslnika. Every file you read, write or edit lies under it: begin every path with that whole prefix. A path beginning  outside `.runs/worktrees/` is the wrong checkout; earlier agents edited it by mistake.
- Method: `.the-way/task-cycle/change/SKILL.md` and the file it names for the fix of a review's findings; read them.
- The findings: `.runs/task-cycles/spotkanie-rzemieslnika/reports/whole-findings.md`. The task: `.runs/task-cycles/spotkanie-rzemieslnika/task.md` (frozen). Spec: `spec.md` beside it.
- Order: first the 3 blocking findings, each with a test that fails before the fix; commit. Then the Minor findings, in one or more commits. A Minor you hold wrong, or whose fix needs a choice of the human or more than a small change, leave and say why with evidence in the report.
- A Minor that needs a foundation entry: write it as the matching project skill gives (`.claude/skills/the-way-record-decision/SKILL.md` and the like; read the file, you have no skill tool).
- Read before changing: `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `guidelines/coding-browser-module.md`, and for view files `guidelines/styleguide-browser-view.md`.
- Commit by explicit paths, English messages in the repository's form; do not push.
- After your last edit run, reading each exit code directly: the test files you touched and those of the code you changed (`npm test -- <file>`), `npm run build`, `npx prettier --check` and `npx eslint` on the changed files, `python -B .the-way/elements/common/foundation_check.py`, `npm test -- tests/invariants/test_cross_part_imports.py`, `npm test -- tests/quality/test_quality_invariants.py`, `npm test -- tests/quality/test_function_and_file_size.py`.
- Where a change alters what a player sees, walk it through as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`: here the craftsman's action pick with a partial Understanding.
- Never run the full gate (`npm test` with no file) or a `progression` measurement.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/fix-whole-report.md` under the worktree, finding by finding: fixed (commit) or left (why).
