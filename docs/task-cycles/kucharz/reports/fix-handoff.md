# Handoff — the fix of the review of the whole change (stage `fix-whole`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/change/SKILL.md`, the fix of a review's findings. You work on task/kucharz at 8e2ba6ed4; `origin/main` is already merged.

Findings file: `docs/task-cycles/kucharz/reports/review-whole-findings.md` (the reviewer's evidence is in `review-whole-report.md`). The frozen task: `docs/task-cycles/kucharz/task.md`; the plan: `plan.md`.

Fix I1 and every Minor 1–11. Minor 12 and 13 belong to the return step, which follows you: leave them. Minor 14 is the look of the drawing: the human accepted the lantern's drawing and has not seen it slanted; change the grip only where another filled pixel of the handle keeps the lantern off the ground without repainting, else answer with evidence and leave it. A finding you hold wrong you answer with evidence.

Before you commit, run Prettier and ESLint on every `.ts`, `.tsx`, `.mjs` file of `git diff --name-only 7c87b2e14...HEAD`, and `test_quality_invariants` of `tests/quality` whole, through the queue. A changed expectation or new test is seen failing against a break of the code where the testing guidelines ask it. Keep what the game does and what a picture shows unchanged; a repeated-code finding is fixed only where it leaves every produced picture byte-identical.

Foundation entries: change `foundations/` and `guidelines/` only where a finding names the line. Report: `docs/task-cycles/kucharz/reports/fix-report.md`; your directory for working copies `.runs/fix-whole/`.
