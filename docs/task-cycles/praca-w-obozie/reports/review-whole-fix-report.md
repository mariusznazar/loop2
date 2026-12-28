PASS c0d4f3ed5f4bc881ae5492928a70c612d1c086e7

Range reviewed: cc456451..c0d4f3ed, the fix of the findings of the review of the whole change.

## Findings of the findings file

1. **Fixed** (e38892d5). The variable is now `struck`; the code no longer names the item. `tests/sim/content-identifiers.test.mjs` passes at the head, and so the gate's red test is gone.
2. **Fixed** (345bb7fd). The new case with the entry under "01" does fail when the check is gone: with `String(id) !== key` replaced by `false`, "the reader passes over an entry of the camp under a number written another way" fails and the other 12 tests of the file pass. This closes the concern of the fix report, that the test was never seen failing.
3. **Fixed** (345bb7fd). `carriedReturn` brings back the character of a completed manual run with the run's satiety and nature energy, settled or not, as `end` in `game.ts` does at „Zakończ”. With the condition on the kind of end weakened, its test fails, so a run that goes on and a death are held too. The three rows taken from the skipped fields of the manual run are now true: the reader carries those values. A document with no camp stays with everyone full.
4. **Fixed** (c0d4f3ed). The row of `src/browser/sim/data/camp.ts` stands in the table.
5. **Fixed** (c0d4f3ed). `chest` calls `byItem` with `count`; what it accepts and refuses is the same.
6. **Fixed** (c0d4f3ed). The comment stands over its test again.
7. **Fixed** (345bb7fd). The quotation ends where the case ends.
8. **Fixed** (5836a56c). `wheel` and `touchmove` are stopped on the window while the notice stands and given back after it. With the two events left out of the list, the new test fails. The executor also saw it in a browser, before and after the fix; I did not repeat that walk.
9. **Fixed** (f3066b4f). The four camp test files share `tests/sim/camp-fixture.mjs`. I read their diffs whole: every case and every expected value is as before; only the helpers' names and the way the flint's numbers are given changed.
10. **Fixed** for line 98 (c0d4f3ed). **Contested for line 100, and I withdraw that part:** the line is the comment of `flintItem`, and `CAMP_ACTIONS` in `src/browser/sim/data/camp-programs.ts` does not hold it (D-992), so only the flint of the backpack serves it and the comment is true.
11. **Fixed** (353c48f8). D-250 names the work at the camp, and the quoting test now holds a character at the camp through a pause, in the open game and in the catch-up. As the fix report says, the human accepts this changed decision at the merge.

## New findings in the fix diff

Critical: none. Important: none. Minor: none. Outside the task: none.

I looked for places that still state what the fix altered. D-206, the comments of `carried-save.ts`, `types.ts` and `camp-state.ts`, and every other mention of D-250 are true as they stand.

## Declined to judge

- The choice to stop a pinch zoom while the notice stands: a matter of how the screen should feel, named with its cost in the fix report.

## Checks

In a copy of the head, with 13 GB free or more before the runs I measured.

| Check | Result |
|---|---|
| `node --test --test-concurrency=2`, 44 files: content-identifiers, camp-\*, carried\*, saved-game\*, catch-up, reset-scope, catching-up, page-saved-game (through `heavy.py`) | 608 pass, 0 fail |
| Three one-place breaks of the built code (findings 2, 3, 8), one at a time, each process capped at 3 GB by the operating system | each caught by its test; peak 272 MB |
| Cap tried first on a test that takes memory without end | stopped at 2984 MB |
| 540 damaged documents (run, its body, end, character, camp, team) through the carrying reader, then the load | no exception, every result loads |
| `node scripts/build.mjs` and `--check` | exit 0 |
| ESLint on the changed code files; Prettier on the changed files but `foundations/decisions.md` | exit 0 |
| `tests/quality`: `test_guideline_tables`, `test_function_and_file_size` | 4 tests OK |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors, 0 warnings |

**Not run:** the full gate (the limits of this computer; CI runs it), Stryker, a browser, and the whole of `tests/sim` and `tests/view`. The executor's whole batch ran before the last change of `carried-fields-fixture.mjs`; the tests that use that fixture are among the 44 files above.

No check ran over 15 minutes.

## Reach beyond the dispatch

None. No tracked file was changed and nothing was committed. One working copy, `.runs/review-fix/head`, removed.

## Unread material:

none

## Searches not found or unclear:

none
