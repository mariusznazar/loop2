# Executor report — slice 23, the reset by scope in the simulation

**Status:** done with concerns (see "Choices" and "Checks"; the foundation check exits 1 on files outside this slice's *Change*).

**Worktree:** `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`. Not pushed.

**Commit:** `3e8ac6d9` — `feat: :sparkles: reset a saved game by the fields of its scope`.

## Files changed

| File | Change | Lines |
|---|---|---|
| `src/browser/sim/reset-scope.ts` | new | +160 |
| `tests/sim/reset-scope.test.mjs` | new | +205 |
| `stryker.config.json` | `tests/sim/reset-scope.test.mjs` added to `tap.testFiles`, between `repertoire` and `restart-seed` | +1 |
| `tests/view/page-screens-by-address.test.mjs` | the carried-game case rewritten (see "Choices", item 6) | 42 lines changed |

Scratch: `.runs/executor-23/` held my probes and run logs; I removed it. No worktree or clone was made. The one probe that shows a finding is kept beside this report: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-23-probe-programy-reset.mjs` (run with `node`, after `npm run build`). It shows that the strict load refuses a Programy reset whose window's counts are null while a run goes on, and takes it once they are kept.

## What the module does

`src/browser/sim/reset-scope.ts` exports:

- `ResetScope` — the five fields: `characters`, `chest`, `maps`, `discoveries`, `programs`.
- `effectiveScope(scope)` — ticks `characters` when `discoveries` is ticked (Odkrycia adds Postacie).
- `isWholeScope(scope)` — true when all five are ticked.
- `resetByScope(state, scope, nowMs)` → `{ state, lost, keptName }`. Throws `resetByScope: no field of the scope is ticked` when nothing is ticked. The whole scope returns `newGame(nowMs)`.

Order, as the spec gives it: closing of the outings for `maps` without `characters` (via `closedOutings`, `lost` returned), then the kept copy (via `keepCopy`) when the run is dropped and `programs` is not ticked, then the fields: characters, maps, chest, programs, and last the run and the counts.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Focused test, final | `npm test -- tests/sim/reset-scope.test.mjs` | 0 | 8 pass, 0 fail |
| Mutation selection | `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK (1 test) |
| Function and file size | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK (2 tests) |
| Page test | `npm test -- tests/view/page-screens-by-address.test.mjs` | 0 | 23 pass, 0 fail (run before a final formatting-only `prettier --write`; not rerun after it) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 31 errors, **none names a file of this slice's *Change*** (see below) |
| Prettier | `npx prettier --check` on the four files | 0 | clean |
| ESLint | `npx eslint` on the three source and test files | 0 | clean |

Runs that failed before they passed, as the report must show them:

- `reset-scope.test.mjs`, first run: 2 of 8 failed. Every strict load answered `shape`: `loadSavedGame` needs a save time (`withSaveTime`), which the save gives; the test helper now sets it. Those failures came from the fixture, not from the module.
- Second run: the combinations failed on `send: a map run is in progress` (a run that stays is now ended before the send), then on the whole-scope equality (`Odkrycia` locks `Postacie`, so four fields plus Odkrycia are all five ticked and the result is a new game; the test now expects that).
- Probe after the first design: the strict load refused the Programy reset because the counts were null while a run went on. Fixed in the module: the counts of a run that stays belong to its copy and stay (see "Choices", item 4).
- Page test, first run after the rewrite: the case then asserted a second save and a „Załóż” act; a carried game with a character has no „Imię nowej postaci” field, so the act could not be made. Removed the act and its save; the notice assertions stay.

Foundation check, errors not in this slice's *Change* (not measured on the base; I did not check whether they stand there): `guidelines/coding-saved-game.md:72,98` and `guidelines/styleguide-browser-view.md:316,1652`, `guidelines/testing.md:157,158,238`, `src/server/account-routes.ts:585` (withdrawn decisions and a withdrawn invariant reference); `tests/sim/carried-trees.test.mjs:69`, `tests/view/gone-part-editing.test.mjs:115`, `tests/view/gone-part-trip.test.mjs:68,97,98,132,154,198` (quotes that do not begin a sentence or are not in a binding sentence of D-545, D-547, D-181); `tests/view/previous-save.test.mjs` (10 lines) and `tests/view/saved-game-controls.test.mjs:63,77,79,106,131` (quotes not in binding sentences of D-402 or D-507); `foundations/invariants.md:987,1187` (invariants whose sentences change without the citing test changing). These are the state the cycle inherits; the slice's own quotes (D-402, D-173, D-96, D-286, D-156) are not among them.

Unchecked by me: the full gate (`npm test` with no file), per the handoff; the Stryker mutation run (reviewer's, per testing guidelines); no `progression` measurement (not needed for this slice's files).

## Own-work check (section 3)

- Requirement: the first case — „Skrzynka” alone empties the chest and leaves the run and the loops as they were. Check: `Skrzynka alone empties the chest and leaves the run and the loops as they were` asserts the chest, `chestPieces`, `run`, `loops` and `characters` against the state before. Passed.
- Requirement: every combination loads strictly, a character can be made where none is left, and one can be sent to a map. Check: the combination loop over all 31 non-empty scopes. Passed.
- Requirement: nothing ticked throws. Check: a test asserts the throw. Passed.
- Requirement: Odkrycia adds Postacie, the Understanding goes back to a new game's. Check: a test. Passed.
- Requirement: the copy of a closed run kept as a program, not kept under Programy. Check: a test with an edited copy (`nextRuleId` changed) that asserts the name `Program (z wyprawy)`. Passed.

## Choices (the orchestrator should read these)

1. **Return shape** `{ state, lost, keptName }`. The spec asks the window to name what is lost and the name of a kept program; the page needs both. `lost` is what the closing could not put into the chest. With Mapy and Skrzynka together the closing still runs, the chest is then emptied, and `lost` does not count the backpacks, which the window text covers from the scope. Rejected: returning the list of lost items per scope, since the window's sentence depends only on the scope.
2. **Kept copy only when the run is dropped** (Mapy or Postacie, or Odkrycia) and Programy is not ticked. Rejected: keeping the copy whenever Programy is not ticked, which would copy a run's unsaved changes while the run itself stays with the same copy, and would change the list under Skrzynka alone, which the spec says leaves the run as it was.
3. **Odkrycia sets `discovery` to null.** The spec does not say; `discovery` holds the discovery of the last minute, and its Understanding would no longer match. A reset counts as moving on. Cost if wrong: a discovery band could show once after a reset that the player expects gone; none of the loader's checks refuse either way.
4. **Programy keeps the counts (`ruleCounts`, `countsProgram`) while a run goes on.** The spec says „the counts by rule go as after the deletion of every other program”. The loader refuses a run going on with null counts (probe). The counts during a run belong to the copy, which the spec says keeps its run. Counts beside a program after „Zakończ” are cleared under Programy and whenever a run they counted is dropped. Cost if wrong: if the planner meant the counts to go during a run too, the loader must change first; that is a decision for the cycle.
5. **Postacie leaves `lastEnteredProgram`**; Programy sets it to null. The loader accepts both (probe). The spec's „no program choices” under Postacie is read as `pickedPrograms` and `lastUsedPrograms`.
6. **Page test rewritten** (`tests/view/page-screens-by-address.test.mjs`): the case now opens a carried game (an older-version save) and expects the notice „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.” above the game, beside the address sentence. The address sentence leaves at the change of screen; the notice stays through „#/programy” and back to the headquarters, as D-286 now states. The discarded-save assertion is gone from this case, since the older version is carried now. Removed the imports `OTHER_VERSION`, `typeInto`, `inputLabelled`, which lost their last use.
7. **Decision lines.** Test quotes brought to the current decisions: D-96 now quotes the carried-notice sentence (`Above a carried game (D-206) stands once a notice that begins …`) instead of the discard sentence, which D-96 has rewritten; D-286 is quoted as its current first sentence. D-402 is quoted twice (the Mapy-before-Skrzynka sentence on the combination test) and D-173 once (the closed run's copy on the keep test). Each quote starts a sentence of its decision and is not among the foundation errors above.
8. **Loader's save time in the test.** The test's `loads` helper saves with `withSaveTime(state, T1)`, as the save does; the strict load needs it. The loaded state carries that save time, so the whole-scope equality compares the raw reset result, not the loaded one.
9. **`Everything`** is `newGame(nowMs)`, so its hints, pace and moment of making are the new game's, as the spec says for the whole game.

## Reaches beyond the dispatch (section 1)

- `src/browser/sim/closed-outings.ts`, `src/browser/sim/kept-copy.ts` — read whole, as the dispatch's *Read* names them via the slice's *Depends on*; used as they stand.
- `src/browser/sim/carried-save.ts` lines 430–490 — how the carrying calls `closedOutings` and `keepCopy`, to mirror it.
- `src/browser/sim/game.ts` lines 240–300 (`newGame`), 76–120 (`canSendMap`), 336–350 (`createCharacter`), and `end`, `withSaveTime`; `src/browser/sim/programs.ts` lines 60–90 and 310–350 (`deleteProgram`, `programById`), 150–175 (names).
- `src/browser/sim/saved-game.ts` — the loader's entry (around line 1881), `copy` (around 1113), the `lastEnteredProgram` and `countsProgram` reads (around 1741–1797). Used to find why probes were refused; not changed.
- `tests/sim/closed-outings.test.mjs` lines 1–100 and `tests/sim/understanding-fixture.mjs` lines 1–60 — the fixture pattern (`completedByAll`, `newKnowingGame`, `send`, `startLoop`).
- `src/browser/view/carried-notice.ts` lines 1–60 — the sentences of the carried notice, for the page test.
- `foundations/decisions.md`: D-402 (4413–4435), D-173 (9853–9888), D-96 (line 3140–3142, the current carried-notice sentence), D-286 (4905–4909).
- `.the-way/elements/decisions/template.md` lines 304–312 — the `decision:` line format.
- `package.json` — the build script (`npm run build`, run once before the probe).

## Working copies (section 3 and the dispatch's paragraph on them)

- No worktree, clone or copy of the base was made. The probes ran against the built `dist/` of this worktree.
- `.runs/executor-23/` (probes and run logs) was removed with `rm -r` on its full path. The probe kept beside this report is named above.

## Other places that state what changed (section 1)

- Not searched repository-wide. This slice adds a module and a test and changes no count, name, list or path that an existing file states, so no existing text needed a search. The window text (Slice 26) is not in this slice's *Change*. Changed: only the four files above.
- The page test's sentence list states the carried notice as shown today; it now matches `src/browser/view/carried-notice.ts`.

## Defects left uncorrected

- None found in this slice's files. The foundation errors listed under "Checks" are outside the slice's *Change* and are reported, not fixed.

## Unread material

- `foundations/decisions.md` D-173's full paragraph and D-402's full paragraph: read in full (the ranges given). D-546 and D-544 are named by them and were not read.
- `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`: not read (the slice changes no file of those parts; `browser-view` part files are not in the *Change*, and the page test is a test file).

## Searches not found or unclear

- The spec's "the counters" for `Everything` was read as the counts by rule and the moments; „the counters of numbers” in D-402 was not resolved further. Not found: a definition of the counters beyond the spec text.
- „the choices” under Programy: read as `pickedPrograms` and `lastUsedPrograms`; the spec does not list them by name. See Choice 5.

## Questions for the orchestrator

None blocks the commit. Choice 4 (counts during a run under Programy) is the one that could change the module's behaviour, if the spec means otherwise; I kept what the loader accepts.
