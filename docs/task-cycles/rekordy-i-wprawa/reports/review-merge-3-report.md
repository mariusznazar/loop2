PASS 71e99b97a793c3f42a1bc5dd0bb825dcb96d118f

# Review of the merge of main (3b3b8d345) into the task branch (be956b653)

The two sides hold together. Blocking findings: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical, Important
None.

### Minor
- `src/browser/sim/types.ts`, type `GameJourney`, just before the comment of `practiceFrom` (about line 971): the resolution left a doubled comment opener, `/**` on two lines in a row. It is what remains of main's removal of the field `farthest` and its comment. It changes nothing at run time or for the types. Delete one line. Evidence: `git show 71e99b97a:src/browser/sim/types.ts`.

## How the two sides meet
- `farthest` of a journey starts at 0 in `newJourneyRun` and is raised only by `reached`, once a game minute in `passMinutes`, right after `withPracticeCounted`. The span-level `farthest` of `Span` is gone. No second counting is left.
- `teamHavingBeen` and `teamAfterReturn` read `journey.farthest`, so the records read what `reached` counts. The threshold of practice is `practiceFrom` against the tile of the minute, as before the merge; it needs no distance of the journey.
- A journey that sets off anew by „Restart” goes through `departed` and gets `farthest: 0`, `practiceFrom` and `farthestBefore`.
- The condition „Najdalej w tej podróży” of main reads `max(run.farthest, distance of the tile)`, which agrees with `reached`.
- The foundation, the saved-game guideline and the two copies of the skill `loop2-play` (equal byte for byte): no contradiction between the two sides seen.
- The version of the save stands at 56 with the branch's new shape. Slices 12 and 13 set 57: no finding.

## Declined to judge
- The journeys of the documents of versions 53 and 55 are not in the test of payment and records of `carried-journey.test.mjs` (they are in the test that such a journey ends as one of the current version does): the documents of 53 to 56 and the number 57 are slice 12's work.
- The comment of `saved-game-fixture.mjs` says no server holds a save of version 56, which main may by now: slice 12 rewrites these documents.

## Checks
All in a detached worktree of the head commit, with `.the-way` copied in and a junction to `node_modules`.

- `npm run build`: exit 0. `npm run typecheck`: exit 0. (A first try without the junction failed for a missing module; that was the copy, not the change.)
- `npx eslint` on the files of `src` and `tests` that the merge brought: exit 0. `npx prettier --check` on the same files: all pass.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, no function and no file over a threshold (1473 files).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 1170 warnings, 179 notes.
- `cmp` of the two copies of `loop2-play/SKILL.md`: exit 0.
- Through `heavy.py`, `node --test --test-concurrency=2`: exit 0, 310 tests, 310 passed, 182 s. Files in `tests/sim`: journey-practice, journey-signposts, journey-discoveries, saved-game-records, carried-journey, carried-fields, carried-fields-55, carried-fields-versions, carried-versions, journey-run, journey-pace, journey-opening, journey-purchases, journey-size, carried-team, reset-scope, import-cycles. Files in `tests/view`: journey-signposts, journey-end-window, journey-practice-line.
- Not run: the full set of tests (it runs on GitHub on this head) and no walk in a browser (the merge review has only the focused tests).

## Reach beyond the dispatch
- `tests/quality/eslint-size-rules.mjs`, run directly, to check that the merged files stay within the size limits.

## Working copies
- A worktree at `.runs/review-merge-3/wt` with a junction to `node_modules`, and four log files beside it: all removed. The empty directory `.runs/review-merge-3/` remains.

## Unread material
- The method, the task and the plan were read whole. Of the incoming range, the simulation files that meet the journey, the decisions (long lines cut), the saved-game guideline and the changed lines of the shared tests were read. Not read: main's own view files except `status-row.ts`, its new tests, the body of `carried-document-55.mjs`, `data/conditions.ts` and the program-checking files; they came reviewed from main and none holds a conflict resolution.

## Searches not found or unclear
- None.
