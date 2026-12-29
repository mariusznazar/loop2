# Handoff — fix of the findings of the return step's review

Stage: the fix of a review's findings (.the-way/task-cycle/change/SKILL.md, the variant for the fix).
Findings file: .runs/task-cycles/potrawy-kucharza/reports/review-return-findings.md. The whole report and the mutants: .runs/task-cycles/potrawy-kucharza/reports/review-return-report.md, .runs/task-cycles/potrawy-kucharza/reports/review-return-mutants.mjs.
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Fix all three, the Minor among them. The fix range runs from 54e9afc19. For a test you add, show that it fails with the reviewer's mutant.
Run the affected checks, npm run build first where code under test needs it, foundation_check.py after your commit; give each its real exit code.
Report path: .runs/task-cycles/potrawy-kucharza/reports/fix-return-report.md — write it as a file. Commit by path.
