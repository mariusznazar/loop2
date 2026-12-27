# Fix of the failed CI check (step 12)

Method: `.the-way/task-cycle/change/SKILL.md` (make-change), as the agent fixing a finding.

Worktree (the only place to edit): the task's worktree `.runs/worktrees/wydobycie-rzemieslnika`, branch `task/wydobycie-rzemieslnika`, head `3983c524`, base `51590dde`.

Finding (CI run 52049270813, part 3): the test "the TypeScript files of src/browser outside the data name no content" (`tests/sim/content-identifiers.test.mjs`, invariant `content-identifiers`) fails: `src/browser/drawings/clip-rows.ts` names content by name ("kamień", "szczapa", "toporek", "krzesiwo"). The words stand in the table `HELD_LABELS` this task added there.

Way taken: move the table into the game's data (`src/browser/sim/data/held-things.ts`, beside the things it names), and import it. No word, label or behaviour of the drawings page changes. Do not change or exempt the test.

Check before reporting: at least 5 GB free; `npm run build` if needed, then `tests/sim/content-identifiers.test.mjs`, the tests that read the drawings page or held things, `tests/sim/rules.test.mjs`, Prettier and the type check, run in the background through `python .runs/heavy/heavy.py -- <command>`, at most 6 test processes. Also run every other test file of `tests/sim` and `tests/view` once (6 processes with at least 10 GB free, else 2), since no full gate ran locally and CI must not fail a second time. Do not delete `node_modules` or any directory you did not make. Commit by explicit paths, English message; do not push.

Report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/fix-ci-report.md`.
