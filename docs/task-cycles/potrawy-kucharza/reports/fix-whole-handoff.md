# Handoff — fix of the findings of the review of the whole change

Stage: the fix of a review's findings (.the-way/task-cycle/change/SKILL.md, the variant for the fix).
Findings file: .runs/task-cycles/potrawy-kucharza/reports/review-whole-findings.md. The whole report, with its probes: .runs/task-cycles/potrawy-kucharza/reports/review-whole-report.md and .runs/task-cycles/potrawy-kucharza/reports/review-whole-*.mjs.
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Task: .runs/task-cycles/potrawy-kucharza/task.md.
Your part: the blocking finding F1 and the Minor findings 1 to 9. Minor finding 10 is made by the return step of this cycle, after you: change no foundation entry.
The fix range runs from bb366ff5e. Do not merge main.
For Minor 1: show for each new case that it fails with its fault put in (review-whole-mutants.mjs).
Run the affected checks again, npm run build first, the tests through the shared queue in 2 processes, and foundation_check.py after your commit; give each its real exit code.
Report path: .runs/task-cycles/potrawy-kucharza/reports/fix-whole-report.md — write it as a file. Commit by path.
