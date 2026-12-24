# Handoff — executor of Slice 5

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-5-report.md`. Working copies directory: `.runs/slice-5/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

### Slice 5 — the command: quick by default, `--full` and `--saved`

- **Goal:** `progression` makes the quick measurement by default, through the option Slice 4 gave
  `measureProgression`. `--full` makes the full one, with today's text and, under all of it, the two lines
  (put into words in `balance/progression-text.mjs`, added by the command) with the fingerprints of the game and of the instrument that `balance/fingerprint.mjs`, made in Slice 2,
  gives; where one cannot be made its line says so in words, with the reason and that the file cannot serve as
  the "before" of a rebuild, and the tables stand. The quick measurement writes the same two lines on
  standard error before it counts. `--saved <dir>` gives the quick one the directory of saved results:
  records are taken from it and written to it, each whole beside its place and then renamed onto it, as
  the measurement hands it over (Slice 4 made `measureProgression` take where records are read, the function given
  each record to write and the last best programs, and give back the best programs and the numbers); the best
  program of each map is kept there as a hint; one line on standard error says how many map runs and
  stock attempts were taken, how many counted, and how many of the counted could not be saved. Both flags
  belong to `progression` alone; both together, and a path that is a file or cannot be made a directory, are
  refused with a sentence before anything is counted. A write that fails ends the command with its error.
  `--full`, and a run without `--saved`, touch no directory. Only `balance/cli.mjs` writes and makes
  directories. The help names both flags. Tests that expect a row for every program ask for `--full`: the changed
  requirement is D-980, not a weakened check. `balance/cli.mjs` stays under 800 lines of code: 652 now and an
  estimated 100 added.
  The lists of test files by level in `guidelines/testing.md` (the recipes of the unit and the integration
  test) name `tests/balance/quick-progression.test.mjs`, which Slice 4 made, among the integration tests.
- **Change:** `balance/cli.mjs` · `balance/progression-text.mjs` · `tests/balance/cli.test.mjs` · `tests/balance/threads.test.mjs` ·
  `tests/balance/saved-progression.test.mjs` · `guidelines/testing.md`
- **Read:** `balance/fingerprint.mjs`, whole, which Slice 2 makes ·
  `balance/progression.mjs:679-818` measureProgression, as Slice 4 leaves it ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-38` Constraints, 1. Flags ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:137-157` 10. What is printed, 11. The directory of saved results ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:181-191` 14. Checks the change must pass ·
  `.runs/task-cycles/krotszy-pomiar-map/task.md:42-47` Acceptance criteria ·
  Foundation entries, rows 1 and 2 ·
  `foundations/decisions.md:15134-15148` D-429 · `foundations/decisions.md:15216-15228` D-483 ·
  `foundations/invariants.md:1507-1536` balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `foundations/part_map.md:131-142` balance-tools ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md`
- **Model:** same — raised by the orchestrator: its own class is the middle one, so `cheaper` would give the smallest model a slice that reads about as much as one agent holds or runs long measurements and writes binding rules.
- **Risk:** none
- **Checks:** first the failing test `tests/balance/saved-progression.test.mjs`, in a temporary directory: a second
  measurement with records counts nothing and prints the same text, also where the first ran on one thread and
  the second on three; a measurement stopped by a failed write leaves the records written before it; the
  refusals; `--full` and a run without `--saved` leave no file; a full measurement whose game fingerprint
  cannot be made prints its tables and says so. Then `npm run build`;
  `node --test --test-concurrency=2 tests/balance/saved-progression.test.mjs tests/balance/cli.test.mjs tests/balance/threads.test.mjs tests/balance/quick-progression.test.mjs`;
  `npm test -- tests/invariants/test_balance_instrument_file_writes.py`;
  `npm test -- tests/invariants/test_balance_instrument_repeatability.py`;
  `node tests/quality/eslint-size-rules.mjs` through the shared queue, printing nothing;
  `npx eslint balance tests/balance`; `npx prettier --check balance tests/balance`;
  `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 4 · Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Szybki pomiar `progression` przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, więc najlepszy program, jego udział i oceny map są takie same jak w pełnym, a pierwsza tabela pokazuje tylko najlepszy program każdej mapy; pełny pomiar liczy wszystko, nie bierze zapisów i niczego do nich nie wpisuje. — D-980
- Settlements to record, row 2 — Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. — D-981

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. The quick and the full measurement of `progression` (D-980), under "Balance measurement" of the log — D-980
- Foundation entries, row 2 — 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 — D-981


## Current ranges and what earlier agents found (from their reports)

- `measureProgression` now starts at `balance/progression.mjs:921`, `renderProgression` at `:1060` (not the range your *Read* gives). `balance/progression.mjs` holds about 770 lines of code of the 800 allowed: add nothing to it you can put elsewhere.
- `measureProgression({ ..., atOnce, quick: { count, keyOf, read, write, lastBest } })`. `count` is that of `withThreads`, `keyOf` that of `takeFingerprint()` called after the overlays are laid; both are required. `read`, `write`, `lastBest` (`{ mapId: programId }`) are optional; unknown names in `lastBest` are passed over.
- The result has `bestPrograms` (`{ mapId: programId }`, also for the maps before the requested ones) and `numbers` (from `lines.numbers()`: `{ runs, attempts }`, each `{ taken, counted, unsaved }`). `numbers` depends on the number of threads, so a file of the result must not hold it.
- `write` should be synchronous: one record may be handed over twice in a short time.
- The hints come only at the end of a finished measurement.
- `savedRecords(directory)` of `balance/lines.mjs` makes `read` for a directory; `write(name, text)` is given the file's name and whole text.
- `tests/balance/quick-progression.test.mjs` takes 60-70 s alone.
- Base of this slice: 65a2fe3e.
