# Executor report — Slice 19: the tests of the suggestions and of the pick of a thing know the stew

**Status:** done

## Commits and files

- Commit `77c308779` on `task/mapa-z-miesem`, on the slice base `8526bcf07`.
- `tests/view/action-suggestion.test.mjs`: +2 / -1. The food expectation of the first case of „Zapas” gains `"stew"` after `"mushroomsWithBerries"`. The food expectation of the opposite-direction case gains `"stew"` between `"mushroomsWithBerries"` and `"driedMeat"`. The `-1` is the replaced food line of the first case.
- `tests/view/thing-pick.test.mjs`: +1. The „Jedzenie” list of the case „a click on the name of a kind shows its things and changes no rule” gains `"Gulasz"` after `"Grzyby z jagodami"`.
- The id of the stew in the data is `stew`; its name is `gulasz` (`src/browser/sim/data/item-rows-dishes.ts`).

## Cause of the change to existing expectations

The stew entered the food group of the data in the earlier feature commit `1c4bc5b71`. The two expectations were written before that and did not list it. The change follows the data, and no assertion was weakened, removed or skipped. The expected values are hand-written literals; the lists were confirmed by a probe that reads the same dist modules the test reads.

## Checks

- Base, before the change (`npm test -- tests/view/action-suggestion.test.mjs`): exit 1, 14 of 15 pass. Failing case: „Zapas” writes the gathering… (line 76). Its message shows the food list missing `stew`.
- Base, before the change (`npm test -- tests/view/thing-pick.test.mjs`): exit 1, 11 of 12 pass. Failing case: „a click on the name of a kind shows its things…” (line 161). Its message shows `Gulasz` present in the result and missing from the expectation.
- After the change, `npm test -- tests/view/action-suggestion.test.mjs`: exit 0, 15 of 15 pass.
- After the change, `npm test -- tests/view/thing-pick.test.mjs`: exit 0, 12 of 12 pass. Rerun exit 0 after a whitespace fix in the same file.
- Both runs of each file were in separate processes, in parallel where the pair ran together.
- Memory before the runs: about 11.9 GB free.
- Not run: the full suite, `npm test` with no file, and the directories `tests/sim` and `tests/view`, as the cycle's rules forbid. Not run: the foundation check and the instruction check, which the focused checks do not name.

## Own-work check

- Requirement: the two cases expect the stew where the data lists it in the food group, and the other assertions stay as they were.
- Check: the two focused runs above, and the diff, which holds only the added lines and the one line replaced in the first case.
- Result: both files pass. The diff shows no assertion removed or weakened.
- Probe: `.runs/task-cycles/mapa-z-miesem/reports/executor-19-probe.mjs` is a script that prints the suggested-item lists for both conditions. Run it from the worktree root with `node`. It shows `stew` in `food` for both directions. It is kept here as the evidence for the lists. It is not a working copy.

## Working copies

- The scratch probe `.runs/executor-19/probe.mjs` was moved to the `reports/` path above and removed from `.runs/executor-19/`.
- The logs `.runs/executor-19/*.log` stay in the ignored `.runs/` folder; they are test output, not working copies.
- No worktree or clone was made.

## Other places that state what changed

- Search: the words `Gulasz`, `gulasz`, `stew`, and the expectation lists of the two files. The stew is also listed in `tests/view/program-editor.test.mjs` from commit `8526bcf07`; that file is not in this slice and was not changed.
- Result: no other place in the slice's `Change` states what changed. `none` beyond the two files.

## Unread material

- `guidelines/coding.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`: named by the plan's *Read* line. Not read. The change is test-only in `tests/view/` and touches no product code, so none of them bound it.
- `guidelines/testing.md`: read whole up to the section "Trust boundaries". The rest, the long section list of the trust boundaries, was not read whole, as its output was too large. I read the rules that bind a changed existing test (the section "Changing an existing test") and the section on expected values.
- `.runs/task-cycles/mapa-z-miesem/plan.md`: only my section was used, as the handoff gives it.

## Searches not found or unclear

- None.

## Reaches beyond the dispatch

- None beyond reading `guidelines/testing.md` above.

## Defects left uncorrected

- None observed in this slice.
