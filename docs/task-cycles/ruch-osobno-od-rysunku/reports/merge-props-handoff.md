# Handoff — finish the merge of origin/main (task "rekwizyty", 1e83181b)

You are dispatched by the task cycle of the-way. Code variant: .the-way/task-cycle/change/SKILL.md (make-change), read whole.

- Worktree: ., branch task/ruch-osobno-od-rysunku. A merge of origin/main is in progress with conflicts in README.md, foundations/decisions.md, src/browser/view/scene-gathering.ts, src/browser/view/scene-picture.ts and tests/view/scene-picture.test.mjs. Resolve them keeping what both sides settle, repair what the merge breaks without a conflict marker, and commit the merge (git add explicit paths only). Do not push.
- Ours: the description of a character's movement apart from its drawing (task.md and spec.md in .runs/task-cycles/ruch-osobno-od-rysunku/). Theirs: each resource has its own thing and place in the scene and the character walks to the one it gathers from.
- Acceptance that must still hold: the game on this branch differs in no pixel from origin/main (now 1e83181b). Repeat the pixel comparison as .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-9-report.md and slice-16-report.md did (their scripts are kept beside them), with scenarios that reach the new things and the walks to them.
- Checks: npm run build, npm run typecheck, node --test --test-concurrency=3 over all tests/view/ files and tests/mage-sprites, tests/craftsman-sprites, tests/forest-scene; the tests the merge touched; python -B .the-way/elements/common/foundation_check.py. Not the full gate (CI).
- Memory is scarce: tests at most 3 processes; a browser one at a time with at least 6 GB free, closed at once. the three.js trial copy beside the repository is read only.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/merge-props-report.md. Temporary files under .runs/executor-merge/ only, removed at the end. Say there per conflicting file how it was resolved.
