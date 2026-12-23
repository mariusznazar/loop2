# Executor report — slice 4: the former names of the data and the register that demands them

**Status:** done with concerns (the foundation check shows 38 errors, none in this slice's files; see *Checks*)

**Commit:** `75edb237` on `task/zapisy-miedzy-wersjami`, one commit, not pushed.

## Files changed

| File | Added | Removed | What |
|---|---|---|---|
| `src/browser/sim/data/former-names.ts` | 37 | 0 | New. The `FormerEntry` type (`removed` or `became`), the `FormerCatalogue` union of the ten catalogues, and `FORMER_NAMES`, one empty table per catalogue. |
| `src/browser/sim/former-names-lookup.ts` | 78 | 0 | New. `formerIdentifier(catalogue, id, source?)` answers `{kind:"today", id}` or `{kind:"gone", name}`. |
| `tests/sim/former-names.test.mjs` | 520 | 0 | New. The register (every identifier of each catalogue, written out), the four-case check `problemsOf`, the controls, and the lookup tests. |
| `stryker.config.json` | 1 | 0 | `tests/sim/former-names.test.mjs` added to the `tap.testFiles` list, between `flow` and `fox`. |
| `guidelines/coding-content-data.md` | 10 | 0 | Table row for `former-names.ts` (status copy, decision D-549) and a Polish paragraph on what an author writes there. |

Total: 5 files, 646 lines added, 0 removed.

## Choices made

- **Source argument of the lookup.** `formerIdentifier` takes an optional `source` with `today` (the identifiers per catalogue) and `former` (the tables). The default is the game's data and `FORMER_NAMES`. The spec only says "takes another set of tables"; giving the lookup the identifiers of today as well was needed so that the made-up-catalogue controls can say what the data holds. Cost if wrong: low, the signature can be narrowed later.
- **Circle answer.** A chain of `became` rows that circles answers `gone` with the identifier where the circle closes. The spec does not say what the answer is; the register test is what fails such a chain. Cost if wrong: low.
- **Register check lives in the test file.** `problemsOf` is a pure function inside `tests/sim/former-names.test.mjs`, so the four controls run on made-up catalogues without touching the data. The chain walk is written again in the test, not imported from the lookup, so the test does not check the lookup with the lookup.
- **Register contents.** Written out by hand from the built data: actions 26, conditions 12, connectives 2, gear places 7, items 28, skills 15, branches 44, maps 29, creatures 3, archetypes 2. Since no identifier has left the data since version 24, the register equals today's data. The register test confirms it against the data.
- **`FORMER_ACTION_ITEMS`** was already removed by slice 3 (commit history); nothing in `src/` mentions it now.
- **Prettier.** `former-names-lookup.ts` was reformatted by `prettier --write` before the commit (one union type collapsed onto one line). Formatter-only; the focused test was rerun after it and passed.
- **Mutation tool.** Not run. The guideline leaves the run to the reviewer; the file is in `stryker.config.json` and `tests/quality/test_mutation_test_selection.py` passes.

## Checks

Each command was run from the worktree root. Test runs build the game first.

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/sim/former-names.test.mjs` (first run, lookup still a stub that answered "today") | 1 | Failing run of the lookup tests: `the lookup answers a removed identifier...`, `...follows became rows...`, `...own keys only...`, `...keeps the catalogues apart`, and the others on the stub. Output in `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-logs/run-first.txt`. The register and control tests passed in this run. |
| `npm test -- tests/sim/former-names.test.mjs` (after the lookup) | 1 | Two test-side bugs found and fixed: `madeUp` filled the register with `{}` (not iterable), and a control's chain passed through `c` which the register lacked. Both were fixed in the test; the lookup was not changed. |
| `npm test -- tests/sim/former-names.test.mjs` (break: `"pebble"` added to the items register, not in the data or a row) | 1 | Invariant seen failing. `the register, the data and the former names agree` fails with `items pebble: registered, but neither in the data nor in former-names.ts; write a row for it there...`. Output in `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-logs/run-break.txt`. |
| `npm test -- tests/sim/former-names.test.mjs` (break removed again) | 0 | 16 tests pass. Output in `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-logs/run-clean.txt`. |
| `npm test -- tests/sim/former-names.test.mjs` (after Prettier) | 0 | 16 pass. Output in `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-logs/run-final.txt`. |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | Checks that `stryker.config.json` lists exactly the `tests/sim` files. |
| `node_modules/.bin/prettier --check` on the four new or changed TS/JSON files | 0 | After the one `--write` above, all matched. |
| `node_modules/.bin/eslint` on the three new TS/MJS files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 38 errors. None names `former-names`, `former-names-lookup`, `coding-content-data.md`, `stryker.config.json` or D-549. Two are at `foundations/invariants.md:987` (`trip-run-end`) and `:1187` (`understanding-order`), about tests not touched by this slice. I did not check these two against the base commit, so I cannot say whether they predate this slice. Output in `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-logs/run-fc.txt`. |

Not run: the whole gate (`npm test` with no file), a full `progression` measurement, the Stryker run, and `tests/quality` beyond the mutation selection test. These were excluded by the handoff or by the slice's *Checks*.

## Own-work check

- **Requirement:** the register equals the data; a removal without a row fails naming the identifier; the four cases each fail on made-up catalogues; the lookup answers today, gone with a name, or gone with the raw identifier, follows `became`, reads own keys only, and ends on a circle.
- **Check:** the register test on the real data (passes); the break run (fails, names the identifier); the controls for the four cases and the passing chain controls (all pass); the lookup tests for each answer (all pass).
- **Result:** as stated. The register check is only as good as the register, which I wrote by hand from the built data. The test confirms the register against the data both ways, so a missed identifier would fail the test.

## Reaches beyond the dispatch

- `the author's private rule file scripts` and `the author's private rule file git`, read because the user's rules require it before a script (`node -e` to list identifiers) and before the commit. The first Bash call was stopped by a hook until I read them.
- `guidelines/coding-content-data.md` was read whole before the edit; no other guideline was read beyond the handoff list.

## Unread material

- `src/browser/sim/data/actions.ts`, `conditions.ts`, `items.ts`, `skills.ts`: read by grep and by the built data (`dist/`), not whole. The register uses the keys the built data gives, and the test compares them with the data.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`, `task.md`: read in the parts the handoff copies, not whole. I did not open the plan.
- `foundations/decisions.md` D-549 and `foundations/invariants.md` former-identifiers: read at the ranges the handoff gives.

## Other places that state what changed

- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -l "data/traits\.ts|data/creatures\.ts"`. Found only `guidelines/coding-content-data.md`, which I changed as the slice requires. No other file lists the data files.
- The part map (`foundations/part_map.md`) covers `src/browser/sim/**` already; the new files need no entry.

## Searches not found or unclear

- None.

## Defects left uncorrected

- None observed in this slice's files.

## Working copies

- No git worktree was made. The one working copy, a copy of the lookup module before Prettier, was removed with `rm -f`; nothing of it remains.
- The run logs cited above stay in `.runs\task-cycles\zapisy-miedzy-wersjami\reports\executor-4-logs\`, beside this report, because the report cites them as evidence.
- The empty scratch directory `.runs/executor-4/` was removed.
