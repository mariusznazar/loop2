Status: done

# Executor report, Slice 5a

Commit: `757aaa0f` (base `bfd0667b`).

## What was done
- New `src/browser/sim/program-check.ts` (437 lines) holds, moved word for word: `ProgramCheckError`, `shown`, `allowedResources`, the checks of resource/item/target/place/number, `ConditionReading`, `editorReading`, `checkCondition`, `CONDITION_DEPTH_BOUND`, `checkPart`, `checkConditionList`, `checkTopCondition`, `checkJoinedCondition`, `checkAction`, identity and trip-list checks, `checkProgram`, `checkProgramBy`. `programs.ts` fell from 1042 to 613 lines (the file-size test passes).
- `programs.ts` imports only `checkProgram` from the new file and re-exports nothing; the new file imports nothing from `programs.ts`.
- Importers repointed: `src/browser/sim/{game,previous-programs,saved-game}.ts`, `src/browser/view/condition-edits.ts`, `balance/{cli,campaign}.mjs`, `tests/sim/{action-targets,actions,combat,condition-tree,drop,gear-condition,gear-wear,joined-program,pressure,saved-game-admitted,spells-actions,trip}.test.mjs`, `tests/balance/agreement.test.mjs`.
- Text: `guidelines/coding-saved-game.md` (two mentions of `programs.ts` -> `program-check.ts`), `guidelines/coding-simulation-module.md` (row added to the files table, status copy), comment in `tests/sim/saved-game.test.mjs`.

## Checks (command, exit)
- `npm test -- tests/quality/test_function_and_file_size.py` 0
- `npm test -- tests/sim/previous-programs.test.mjs` 0; `document-checks.test.mjs` 0; `tests/invariants/test_cross_part_imports.py` 0
- importer tests, one at a time: drop, condition-tree, gear-condition, actions, combat, action-targets, gear-wear, joined-program, spells-actions, trip, `tests/balance/agreement.test.mjs`: all 0
- `tests/sim/pressure.test.mjs` 1 ("a turn of Ucisk dealing 3"); `tests/sim/saved-game.test.mjs` 1 ("uses spent above the data's count", "a chest one piece beyond its capacity"). Both fail identically on the base `bfd0667b` (measured in a worktree of it), so not this slice's.
- `tests/sim/saved-game-admitted.test.mjs` 1: the two tests left failing on purpose (80 is not a number from 0 to 50), as the slice says.
- `npm run typecheck` 0; `npx eslint` on `src/browser/sim`, `condition-edits.ts`, `balance`, `tests/sim`, `tests/balance` clean; prettier clean.
- `python -B .the-way/elements/common/foundation_check.py`: 7 errors, all the expected ones (D-399 quotes in account-storage/http tests, D-386 in team test, `over-limit-game-state` uncited, `previous-save-slot` note); none from this slice.

## Own-work check
Requirement: no change of what any function checks or throws. Check: the moved text is the original lines 28-445 verbatim (prettier changed nothing in them), typecheck passes, and every importer test passes except the failures that also fail on the base. Shown: no behaviour change.

## Choices
- Name `program-check.ts`.
- `isObject` (3 lines) is needed by both files (`sameData` in `programs.ts`). Neither file may use the other's definitions, so `programs.ts` keeps its own copy. Rejected: a third file for a three-line guard; moving `sameData` (about 5 view files would change). Cost if wrong: a three-line repeat; `document-checks.ts` `isPlainObject` was not used, as its semantics differ (not verified in detail).
- Part map: `foundations/part_map.md` already claims `src/browser/sim/**` for `simulation`, and the new file is no trust boundary the map names, so no entry changed and `the-way-update-part-map` was not run. `guidelines/testing.md` trust-boundary table untouched for the same reason.

## Other places that state what changed
Searched (whole repo outside `.the-way`, `.runs`) for the eight moved names and for `programs.ts` / `sim/programs`. Changed: the files above. Named, not changed: `guidelines/coding.md:341` mentions `previous-programs.ts` only (unaffected); Python invariant tests mention `dist/browser/sim/programs.js` for functions that stayed. `foundations/decisions.md` D-401 text names `previous-programs.ts` (unaffected). No decision/invariant text names `programs.ts` as the check's place.

## Working copies
`.runs/executor-5a/base` (worktree of the base, with a node_modules junction) was made to measure failures and removed with `.runs/executor-5a/`.

## Unread material
`foundations/invariants.md:1438-1447`, `executor-5-fix2-report.md`, `review-slice-5-fix-report.md` not read (the move needed only the size result; the file-size test passes). `foundations/part_map.md` read lines 35-70.

## Searches not found or unclear
none
