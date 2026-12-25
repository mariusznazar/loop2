# Handoff: fix of the red CI (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, the variant of fixing findings (change/fix.md).
Findings: .runs/task-cycles/ubrania-na-postaci/reports/fix-ci-findings.md. Head: db701af3.
Task: task.md, its two acceptance criteria on equal pixels (lines 66 to 68), which worn-layers.test.mjs holds; keep what it holds. The part map: foundations/part_map.md, and the invariant cross-part-imports in foundations/invariants.md. Prefer arranging the tests so that every import stays within the map as it stands (see how other tests under tests/ reach scripts and the image reader); a change of the part map only where no arrangement of the tests can hold the criteria, by the skill .claude/skills/the-way-update-part-map/SKILL.md, and say why.
Checks: the focused tests you change, tests/invariants/test_cross_part_imports.py, and, so that nothing else of this kind reaches CI again, the whole of tests/invariants through the shared queue (common.md), reporting every failure and whether it also fails on main 8f9d9abf (tests that need Docker may be skipped here). Also the foundation check and prettier and eslint on changed files.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/fix-ci-report.md
Working copies: .runs/fix-ci/
