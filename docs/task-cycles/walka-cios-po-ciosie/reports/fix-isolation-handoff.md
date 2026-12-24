# Handoff - fix of a defect of slice 3

The user who requested this cycle delegated intermediate choices to the orchestrator.

- Worktree: `the worktree`, branch `task/walka-cios-po-ciosie`, head a969e063.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "the fix of a review's findings".
- The finding: `tests/invariants/test_simulation_isolation.py` fails with "src/browser/sim/data/movements.ts names the host global Image", because of the name of the type parameter `TimedMovement<Image ...>` (slice 3, commit 072606f8). Rename the parameter (for example `Step`) wherever it stands in `movements.ts` and, for the same reason of consistency, in `scene-movement.ts`; no behaviour changes. Commit by path, message in English.
- Checks: `npm run typecheck`, `npm run build` (in the background, outside the queue, with 5 GB free), then `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` and `python -B .the-way/elements/common/foundation_check.py`. Never the full gate. Read `guidelines/coding.md` first.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/fix-isolation-report.md`, with "Unread material", "Searches not found or unclear" and each check with its exit code.
- Your directory for working copies: `.runs/fix-isolation/`; remove any copy before you return. `cycle.md` is not yours to read.
