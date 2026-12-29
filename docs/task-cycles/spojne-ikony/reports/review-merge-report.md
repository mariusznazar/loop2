PASS 5635a059b0ecf76f6482eb8c3ae687abc6ee0e2f

# Review of the merge of origin/main into the task branch

Merge `5635a059b`, parents `b6e1171e8` (task) and `090605bd1` (origin/main), merge base `5bf7a58e5`.
`git show --cc` is empty: the merge holds nothing that is in neither parent.

The two sides hold together. Main moved functions between files of the simulation and redirected
their imports; the task changed icons, names and their data. No product source file was changed by
both. The eight files changed by both are `foundations/decisions.md`, `foundations/invariants.md`,
four files of `tests/sim` and two of `tests/view`, and their edits do not touch each other. The code
that came with main names nothing the task removed (`sim/data/icon-credits`, the simulation's
`iconTitle`), and no import the task added takes a moved function from its old file.

## Foundation entries the merge brought in that bear on the change

- D-1040: no files of the simulation, game data among them, depend on each other in a circle;
  imports of types alone do not count. It bears on the part `simulation`, where the task changes
  `src/browser/sim/data/actions.ts` and other data files. The merged code keeps it.
- Invariant simulation-import-cycles (derives from D-1040, parts simulation and build-tools), tested
  by `tests/sim/import-cycles.test.mjs`, which passes on the merged tree.
- With them, a rule in `guidelines/coding-simulation-module.md`, "Gdzie dochodzi nowa mechanika". The
  task adds no mechanic, so it asks nothing of this change.

No identifier of a decision or an invariant is given twice after the merge.

## Findings

- Critical: none
- Important: none
- Minor: none in the merge. The two Minor findings of the earlier fix reviews were not judged again.
- Out of scope: none

## Declined to judge

None.

## Checks run

All on a clean copy of `5635a059b`, with at least 14 GB of memory free.

- `npm ci`: exit 0
- `node scripts/build.mjs`, which checks the types: exit 0
- `node --test --test-concurrency=2` on the 111 test files of `tests/sim` and `tests/view` that either
  side changed: exit 0, 2360 tests pass, 0 fail, 0 skipped
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings
- ESLint and Prettier on the source, test and script files changed since the merge base: exit 0, no fault
- `tests/quality/test_function_and_file_size.py`: exit 0, 2 tests pass
- Not run: the full suite, the browser tests, the other quality tests and the tests neither side
  changed; the dispatch leaves the full suite to CI.
- No check took more than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

One, `.runs/review-whole/head`, removed; nothing in the reviewed worktree changed but this report.

## Unread material

The bodies of main's test files were read as a list of changed files, not line by line, except
`tests/sim/import-cycles.test.mjs`, read whole. The function bodies moved to `branch-ranks.ts` were
not compared with their old text; that was the matter of the review of main's own request.

## Searches not found or unclear

None. The session's start warned that `.the-way` stands off its pinned commit; in this worktree and in
the copy it stands on the pinned `9614d4fdd5249fff1970fb3b9b08330b78cdff22`.
