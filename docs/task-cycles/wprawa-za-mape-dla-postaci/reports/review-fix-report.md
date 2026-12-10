PASS b824c7d1a8c88edbffe61483e4bd9b9261c78b2c

# Review of the fix — wprawa-za-mape-dla-postaci

Fix range `a95bc638..b824c7d1a8c88edbffe61483e4bd9b9261c78b2c` (two commits, `f5d5c1e2` and `b824c7d1`,
23 files). `git rev-parse HEAD` in the reviewed worktree is the head given. Bounded by
`reports/review-whole-findings.md`: I-1 (blocking), M-1, M-2 and M-3 (Minor, within the task).

## The findings

**I-1 — fixed.** `tests/view/world-area.test.mjs` adds „a manual run of a map another character completed
shows the plain line of its practice in text, and no sentence that it pays none”. It sends a run on Las
that the account solved and the character has not completed, with a precondition that this is so. It
asserts the words „Wprawa w tym przejściu: Eksploracja +12”, the class `run-practice` with no `unpaid`,
the colour `var(--text)` through the real stylesheet, and no sentence of a run that pays none.
Evidence: on a worktree of `b824c7d1`, my probe from the first review, adapted to the renamed key
(`reports/review-fix-probe-practice-line.diff`, both reads in `world-area.tsx` switched to
`run.solvedMapRun`), built and run with `node --test "tests/view/*.test.mjs"`: exit 1, 2241 of 2242 pass,
and the one that fails is the new case (`reports/review-fix-probe-practice-line-result.txt`). Without the
probe, all pass (below).

**M-1 — fixed.** `Character.solvedMaps` is now `Character.completedMaps` and `characterSolvedMapRun` is
now `characterCompletedMap`, in `types.ts`, `game.ts`, `loop.ts`, `saved-game.ts` (keys of the document
included), `trip.ts`, `maps-screen.tsx`, `trip-lines.ts`, `world-area.tsx`, `balance/engine.mjs`, both
copies of the play skill, the trust-boundary row of `guidelines/testing.md` and every test. My search
of the repository outside `.the-way` finds no `characterSolvedMapRun`, and no `solvedMaps` read from a
character; every `solvedMaps` left is the game's own. `GameState.solvedMaps` and `solvedMapRun` keep
their names and meaning.

**M-2 — fixed.** The word diff of `foundations/decisions.md` over the range removes exactly the
sentence „What decides that a map run is a manual map run of a solved map … and the map is then
solved.” from D-189's *Rationale* and changes nothing else.

**M-3 — fixed.** `game.team.characters.0.completedMaps.0` and `game.run.characterCompletedMap` are in the
precondition list of „no value a document can hold, at any place of it, throws out of the load”, and the
case passes, so the sweep reaches both.

No finding is contested.

## The fix diff

The rename touches every reader and writer of the two keys, and the loads and refusals are unchanged
apart from the names. The fix leaves no file larger: `change_file_sizes.py` shows +0 on every source and
balance file. No code branch, value or comparison is made for a test. No new Critical or Important
finding.

### Minor

**N-1 (within the task, new in the fix). The rewritten version-20 test document has no comment that it
was rewritten without a raise.**
Place: `tests/sim/saved-game.test.mjs`, the comment over `DOCUMENT = inShapeOf20(…)` and over
`inShapeOf20`.
What is wrong: the fix renames two keys of the document of version 20 and keeps the version at 20. My
M-1 pointed to that route. The rule „Wersja podnoszona razem z kształtem” of
`guidelines/coding-saved-game.md` allows it only while no saved game of the current version exists on
any server. It adds that „komentarz nad dokumentem w teście mówi o tym wyjątku”. The comment over the
document does not say so.
Why it matters: low. The condition holds: version 20 has reached no server, and only a save in the
author's local-start database on this computer, if one exists, would now be refused as damaged and
start anew. The comment would tell a later reviewer why the shape changed within one version. Left as
is, nothing breaks.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| Worktree of `b824c7d1`, `node scripts/build.mjs`, then `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` | exit 0; 4123 of 4123 pass |
| Probe of I-1 on that worktree (`reports/review-fix-probe-practice-line.diff`), rebuild, `node --test "tests/view/*.test.mjs"` | exit 1; the new case alone fails — the fix holds |
| `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree | exit 0; 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | exit 0; 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py a95bc638 b824c7d1` | exit 0; +0 on every source and balance file |
| `cmp` of the two copies of `loop2-play/SKILL.md` | identical |
| `git grep` for `characterSolvedMapRun` and for `solvedMaps` read from a character, outside `.the-way` | none left |

Not run: `npm test` whole and a full `progression` measurement (the handoff leaves both to the cycle);
StrykerJS (the fix renames keys and adds no logic; my first run killed every mutant of the same lines);
the Python tests of `tests/invariants/` (the author ran the files the rename touches).

## Reach beyond the dispatch

`guidelines/coding-saved-game.md`, rule „Wersja podnoszona razem z kształtem” (read whole in the first
review): to judge keeping version 20 through the rename — N-1.

## Working copies

`.runs\review-whole\head` (worktree of
`b824c7d1`, with a junction to the reviewed worktree's `node_modules`): junction removed first, then
`git worktree remove --force` and `git worktree prune`. The directory `.runs\review-whole\` is removed
too. The probe and its result are kept in `reports/` as `review-fix-probe-practice-line.diff` and
`review-fix-probe-practice-line-result.txt`. No remainder.

## Unread material

The findings file, the fix report and `fix.md` were read whole. Of the fix diff I read every changed
line of the source, foundation, guideline, skill and balance files and the new test whole. Of the
renamed test files (`saved-game`, `character-maps`, `team`, `trip`, `loop` and `maps-screen` tests,
`program_fixture.py`) I read the changed lines through the repository search; my test run covers them.

## Searches not found or unclear

none
