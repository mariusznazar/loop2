# Report — executor of slice 12, task mapy-maga

## Status

done with concerns

Concerns, for the orchestrator:

1. D-468, field *Verification* (`foundations/decisions.md:13021-13023`), says "For the programs the caller names as holding the thing, an agent compares a change with the part no test holds". A test now holds the binding sentence about those programs and carries its `decision:` line (`tests/balance/progression.test.mjs`, "a program named as holding the thing is left out of the row without it ..."). The foundation check gives 0 errors. I changed no foundation file: it is outside the slice's *Change*. Recommended: the foundation step moves that part of the *Verification* to the tests.
2. The skill `loop2-balance` (`.claude/skills/loop2-balance/SKILL.md:73-76` and `:208-231`, and its copy under `.agents/`) does not describe `--holder-programs`. Not in this slice's *Change*; I take it to be another slice's (a grep hit of the spec at line 341 names the skill), which I did not verify against the plan.

## Names this slice introduces (for later slices)

- Flag of `progression`: `--holder-programs <id,id>`.
- Parameter of `measureProgression`: `holderProgramIds` (default `[]`); option key of the command: `holderPrograms`.
- Result: each comparison holds `holderLabels`.
- New export of `balance/progression.mjs`: `programsWithoutThing(programIds, thingProgramId, holderProgramIds)`, used by `comparisonOf`, by the measurement's refusal and by the command's.
- Sentence under the comparison with holders: "... first with its best program other than P29 and the programs named with it (P26, P24) and then with P29, ...". Without holders the template is unchanged.

## Files changed (base 91726531d94da143181983ccd650a46b7f2484e3, head 3b5f41ce61ba1a7ebc1268ccae4911a97aae2d82)

| File | Added | Removed |
|---|---|---|
| `balance/cli.mjs` | 61 | 17 |
| `balance/progression.mjs` | 86 | 21 |
| `tests/balance/cli.test.mjs` | 91 | 0 |
| `tests/balance/progression.test.mjs` | 108 | 0 |
| `tests/sim/dead-zone-program.test.mjs` | 60 | 19 |

Commits:

- `026601df` test: the failing tests of the holders, measurement and command
- `9cf34868` feat: the holders in the measurement and the command; the holder case's program list reordered so that either holder alone would take the row without the thing
- `3b5f41ce` test: the Martwa strefa program test plays through the game's `send` and `advanceMinutes`

## Checks

On the slice's base, before any change:

- `npm test -- tests/sim/dead-zone-program.test.mjs` — exit 0, 2 pass.
- `npm test -- tests/invariants/test_cross_part_imports.py` — exit 1, 1 of 10 fails (`test_every_import_of_the_repository_stays_within_the_part_map`: `tests/sim/dead-zone-program.test.mjs:3` imports `balance/engine.mjs`). This is the failure the slice's *Goal* announces; it fails on the base and passes after.

Tests written first, run on the base's product code:

- `npm test -- tests/balance/progression.test.mjs` — exit 1, 22 pass, 3 fail, each on an assertion: the holder left out of the row; the sentence naming the holders (no `P4`); the refusals of the measurement (a `TypeError` from the begun measurement where the refusal was expected). These three tests do not exist on the base.
- `npm test -- tests/balance/cli.test.mjs` — exit 1, 28 pass, 3 fail, each on an assertion: the flag read; the command's output with a holder; the refusals ("Missing expected exception"). Run with only the name `holder-programs` added to the command's list of flags, as the empty skeleton, so that the cases reach their assertions. These three tests do not exist on the base.

Final, on the committed content:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression.test.mjs` | 0 | 25 pass |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 31 pass |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 | 13 pass |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | 3 tests OK |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | 2 pass |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | 10 tests OK (run again after the commits: OK) |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` (beyond the slice's list) | 0 | 2 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` (beyond the slice's list) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on the five changed files | 0 | clean |

Not run: the full `npm test` (the rule of this session in the handoff); nothing of the full gate was checked by me beyond the files above.

## Own-work check

Requirement most likely to be missed: the holders "stay among the programs of the check and of every measurement of a candidate and are left out only of the pool" of the row without the thing, each of them. Check: break the behaviour in `balance/progression.mjs` three ways and run `node --test --test-name-pattern="program named as holding the thing" tests/balance/progression.test.mjs`; the file was restored after each.

| Break | Exit | Where it failed |
|---|---|---|
| holders filtered out of the measurement of every map that is not requested (chain and widened maps) | 1 | the summaries of the maps differ |
| only the first holder left out of the row | 1 | row without the thing is `forestBest`, expected `emptyProgram` |
| only the last holder left out of the row | 1 | row without the thing is `forestDeepSettledPatrol`, expected `emptyProgram` |

Second check, that the rewritten Martwa strefa cases still catch their break (`node --test tests/sim/dead-zone-program.test.mjs`, `tests/sim/reference-programs.mjs` restored after each; both cases pass on the base and on the head):

| Break in `deadZoneClubAndBandages` | Exit | Result |
|---|---|---|
| both rules of gathering and walking to moss removed | 1 | the bandage case fails, the club case passes |
| the rule that crafts the club removed | 1 | the club case fails, the bandage case passes |

No check failed and then passed on a rerun without a change.

## Walk of the running product

The change alters what a user of the terminal sees: a flag of the `progression` command, its help, its refusals and the sentence under its comparison table. Way: `npm run --silent balance -- ...` (the skill `loop2-balance`), Windows 11, Git Bash, in the worktree. No screen changes, so no browser and no screenshot.

| Case | By what | Verdict |
|---|---|---|
| The help lists the flag and says what it does | `help` | pass: `--holder-programs` in the flags of `progression`, with its own two lines |
| A holder leaves the row without the thing and is named in the sentence by its label; the first two tables stay | `progression --seeds 1-4 --maps forest --programs forestBest,forestLoopWithStock,emptyProgram --thing-program forestLoopWithStock`, without and with `--holder-programs forestBest` | pass: first eleven lines identical; first row of the comparison P4 without, P16 with; the sentence says "other than P6 and the programs named with it (P4)" |
| Without the flag the sentence reads as before | the run without the flag | pass: "first with its best program other than P6 and then with P6" |
| Each refusal ends with one sentence, exit 1, nothing on standard output | the command with: holders without `--thing-program`; an unknown holder; a holder `--programs` leaves out; the thing program as a holder; no program left; the flag with no value | pass for all six; the first sentence was reworded after the walk and rerun: pass |
| The shape of the spec's Martwa strefa command, two holders kept in the check and left out of the row | `progression --seeds 1-2 --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages --out ...` (144 s) | pass: P26 and P24 stand among the 29 rows of the check; the row without the thing is P9; the sentence names P26 and P24 |
| Side observation | the same run | in this narrow run on seeds 1-2 the thing program's stock on Martwa strefa reads "100 manual runs, the stock not gathered in full"; no verdict on the real measurement, which uses seeds 1-500 and which I did not run; worth reading in the slice that measures |

What I did not check: no measurement on seeds 1-500 and none of the other commands of the spec (Pustkowie, Las — jar); `--holder-programs` together with `--out` was walked only in the Martwa strefa case; the same holder given twice (not refused, as `--programs` refuses no repeat; its label would stand twice in the sentence).

## Choices

- The Martwa strefa test sends each map run with `send` from a game whose `lastSeed` is the case's seed 1 to 500 and a fixed real moment, then steps `advanceMinutes` a minute at a time to see the minutes spent on moss. So the layouts differ from those `runOnce` made from the same numbers: "seed" in the two titles is now the game's last seed, as in the manual runs of the progression's stock. Both cases and their expectations stand. Rejected: `newMapRun` and `stepMinute` on layout seeds 1 to 500, which keeps the same map runs but rebuilds in the test the trip's equipment and the reduced program that `send` makes. Cost if wrong: one test file rewritten.
- The rewritten test opens Martwa strefa by its opener alone (`MAPS.deadZone.opensAfter`), where `runOnce` counted the whole chain as solved; a send asks only for the opener.
- A failing case of that test takes 14 to 22 s (all 500 seeds); a passing one under 0.2 s.
- The refusals of the measurement are tested with `seeds: null`, so that a refusal moved behind the measurement ends in another error. Rejected: patterns alone, which would not hold "before any measurement".
- The refusals of the command are told apart from the measurement's by the flag names in their sentences.
- A repeated holder is not refused (see above). Cost if wrong: one refusal to add.

## Reaches beyond the dispatch

- `.runs/task-cycles/mapy-maga/spec.md`: a search for `holder|--thing|thingProgram` and `loop2-balance`, matching lines only, to see whether the spec names the flag (it does not, in the lines found).
- A search of the repository for `thing-program|comparisonOf`; `tests/balance/progression-feed.test.mjs` searched for `renderProgression` (whether any test builds comparisons by hand).
- `balance/engine.mjs` whole: what `runOnce` does, to rewrite the test without it.
- `src/browser/sim/game.ts` (`newGame`, `setProgram`, `createCharacter`, `send`, `end`, `advanceMinutes`, `startRun`, `canSendMap`), `src/browser/sim/random.ts` (`mixSeed`), `src/browser/sim/run-record.ts` (`minuteKind`), the opener of Martwa strefa in `src/browser/sim/data/maps.ts`, `tests/sim/understanding-fixture.mjs`, `tests/sim/suppression.test.mjs:60-140`, `tests/sim/reference-programs.mjs` (its head, `deadZoneClubAndBandages`, the names of programs): for the same rewrite and the walk. `src/browser/AGENTS.md` printed; no file under `src/browser/` changed.
- `tests/invariants/test_cross_part_imports.py` (its head), `foundations/invariants.md` (`cross-part-imports`), `foundations/part_map.md` (searched lines): the failing invariant.
- `tests/quality/eslint-size-rules.mjs`: whether `balance/progression.mjs` (over 800 raw lines) stands over the size threshold; the size test passes.
- `.claude/skills/loop2-balance/SKILL.md` whole and `.the-way/task-cycle/change/walkthrough.md`: the walk.

## Working copies

`.runs/executor-12/` held exploration scripts of the made-up maps, scripts and kept copies for the temporary breaks, logs and the walk's outputs. No worktree or clone was made. The directory is removed. The temporary breaks of `balance/progression.mjs` and `tests/sim/reference-programs.mjs` were restored before the commits. No background process was started.

## Unread material

none. The plan's "Foundation entries row D-468", which *Read* and *Depends on* name, is not copied as text of its own in the handoff; I read D-468 whole at the range the handoff gives for it.

## Searches not found or unclear

- The spec and the slice name no name for the flag or the parameter; I chose them (above).
- The range the plan's *Read* gives for D-468, D-428 and D-429 differs from the handoff's current ranges; the current ones hold.
