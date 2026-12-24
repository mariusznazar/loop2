# Plan — loop2: krótszy pomiar trudności map

- Task: `.runs/task-cycles/krotszy-pomiar-map/task.md`
- Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`
- Base: f25affc445191827fe01390a04cce76c086fc857

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. The quick and the full measurement of `progression` (D-980), under "Balance measurement" of the log | new decision | Settlements to record, row 1; spec, *Foundation entries* | Slices 4, 5, 6 |
| 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 | new decision | Settlements to record, row 2; spec, *Foundation entries* | Slices 2, 3, 5, 6 |
| 3. esbuild's metafile lists the input files of a bundle | new environment fact, written before the entry numbered 2 | spec, *Foundation entries* | Slice 2 |
| 4. The sentence of D-477 on a manual-run attempt given up once it needs more runs than the best complete one, the stock staying the same | changed decision | Settlements to record, row 4; spec, *Foundation entries* | Slice 7, which writes it itself in its own commits; the foundation step before Slice 1 leaves it out |

Settlements to record, row 3, goes to instruction files and is no entry: Slice 6 writes it.

The foundation step writes the first three entries before Slice 1. Their sentences that a test of a
later slice will hold are named as unchecked for now, with a pair of examples, and the run of the
foundation check right after them takes `--skip-test-citations`.

## Slices

### Slice 1 — the texts and the programs' needs in files of their own, and a chunk given all it reads

- **Goal:** Nothing the instrument prints or measures changes. Three things stand elsewhere than today.
  (1) The tables, sentences and lines of the result of `progression` stand in a new file,
  `balance/progression-text.mjs`, moved out of `balance/progression.mjs`, which is near the limit of 800
  lines of code and grows in Slice 4. The choice this rests on: "`renderProgression`, the one function that
  puts the parts of the text together, stays in `balance/progression.mjs` and imports the parts; all the
  functions it calls move." The new file imports nothing from `balance/progression.mjs`.
  (2) What reads `tests/sim/reference-programs.mjs` leaves `balance/character.mjs` for a new file,
  `balance/program-needs.mjs`, which the functions that count chunks (`runSeeds` in `balance/engine.mjs`,
  `stockAttempts` and `fedAttempts` in `balance/stock.mjs`) do not load, neither directly nor through
  another file. Moved are `needsOf`, `checkNeeds` and the checks only they use; no file re-exports what
  another defines, and the two files do not use each other's definitions in both directions.
  (3) Whether the craftsman's things stand on a candidate's map is settled where the candidates are built,
  in `balance/progression.mjs`, by the function that knows the order of the maps today, and goes to the
  chunk as plain data of the candidate; `withThings` and what a chunk calls read no order of the maps and
  no figure any more. `stockAttempts` is given of the candidate only its map, its program and its passive
  branches; `fedAttempts` is given the candidate's gear, enchantments and standing things and its feed too.
  A candidate with no standing things given counts as one that has none. The two tests that call
  `withThings` with a map on and after the meeting map keep what they prove, through the function that
  settles which things stand. The table "Files of this kind" of
  `guidelines/coding-balance-instrument.md` gets a line for each new file.
- **Change:** `balance/progression-text.mjs` · `balance/program-needs.mjs` · `balance/progression.mjs` ·
  `balance/character.mjs` · `balance/stock.mjs` · `tests/balance/progression-character.test.mjs` ·
  `guidelines/coding-balance-instrument.md`
- **Read:** `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-30` Constraints ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:58-98` 3. What the key covers, 4. Map data that lives in code, 5. What a run reads of other maps ·
  `foundations/decisions.md:6863-6883` D-438 · `foundations/decisions.md:15173-15215` D-477 ·
  `foundations/decisions.md:15246-15264` D-794 · `foundations/decisions.md:919-937` D-425 ·
  `foundations/invariants.md:1487-1536` function-and-file-size, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `foundations/part_map.md:131-142` balance-tools ·
  `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — raised by the orchestrator: its own class is the middle one, so `cheaper` would give the smallest model a slice that reads about as much as one agent holds or runs long measurements and writes binding rules.
- **Risk:** none
- **Checks:** once in the worktree, before the first build, `npm ci` through the shared queue; `npm run build`;
  `node --test --test-concurrency=2 tests/balance/progression.test.mjs tests/balance/progression-character.test.mjs tests/balance/progression-feed.test.mjs tests/balance/threads.test.mjs tests/balance/pieces.test.mjs tests/balance/cli.test.mjs`;
  `node tests/quality/eslint-size-rules.mjs` through the shared queue, printing nothing;
  `npx eslint balance tests/balance`; `npx prettier --check balance tests/balance`;
  `python -B .the-way/elements/common/foundation_check.py`. No new test: behaviour does not change.
- **Depends on:** none

### Slice 2 — the fingerprint

- **Goal:** A new file, `balance/fingerprint.mjs`, says what a result was counted from, and nothing uses it
  yet. It gives: the key of one line — all that one start gives: one kind of chunk with one set of
  arguments less its seeds or take lists — or, in its place, that the line has no key and why; the
  fingerprint of the game; and the fingerprint of the instrument. What each covers, and when there is none,
  is spec sections 3, 4, 6, 7 and 10, whole. It takes the root of the tree to read, so a test can give it a
  changed copy. It is asked after the overlays are laid. Slice 1 has moved the reading of the reference
  programs out of what the chunk functions load, so the list of loaded files of the finished tree holds the
  built simulation and the instrument alone; the case in which `tests/sim/reference-programs.mjs` stands in
  the list is still served, by hashing it whole as code.
  Which names an importer takes from `data/maps.js` is learned from esbuild too, not from an expression of
  our own over the text, and whatever cannot be told counts as another name, so that the file is hashed as code.
  The digest rests on this choice: "SHA-256 by `createHash` of `node:crypto`. The test of the invariant
  balance-instrument-repeatability, which today flags every import of that module, lets through exactly one
  form, an import of the one name `createHash` from it; every other import of it stays flagged, and the
  invariant's sentence does not change." Its controls gain that form as clean, and as flagged: `createHash`
  beside another name, a renaming of another name to `createHash`, a namespace import and a dynamic import.
  A test reads the loaded files of the game and fails when code computes a value from `MAPS` while it loads
  and keeps it, or reads only the list or the number of the maps on the way of a run. The recipe
  "integration test" of `guidelines/testing.md` names the new test file among its files, and the table of
  `guidelines/coding-balance-instrument.md` the new file.
- **Change:** `balance/fingerprint.mjs` · `tests/balance/fingerprint.test.mjs` ·
  `tests/invariants/test_balance_instrument_repeatability.py` ·
  `guidelines/coding-balance-instrument.md` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-30` Constraints ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:58-86` 3. What the key covers, 4. Map data that lives in code ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:100-115` 6. What the fingerprint cannot cover, 7. Comments ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:137-147` 10. What is printed ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:169-191` 13. Units, 14. Checks the change must pass ·
  `.runs/task-cycles/krotszy-pomiar-map/task.md:42-47` Acceptance criteria ·
  Foundation entries, rows 2 and 3 ·
  `foundations/decisions.md:388-407` D-263 · `foundations/decisions.md:798-847` D-351 ·
  `foundations/invariants.md:1287-1296` cross-part-imports ·
  `foundations/invariants.md:1507-1526` balance-instrument-file-writes, balance-instrument-repeatability ·
  `foundations/glossary.md:298-303` overlay · `foundations/part_map.md:131-142` balance-tools ·
  `balance/overlay.mjs` · `balance/engine.mjs` · `balance/stock.mjs` · `balance/character.mjs` ·
  `balance/craftwork.mjs` · `scripts/build.mjs` · `tests/invariants/balance_source_scan.py` ·
  `guidelines/coding.md`
- **Model:** strongest — a fault here lets a stale result be taken with no symptom, and the reading of the
  importers has to be designed so that every doubt ends in counting.
- **Risk:** none
- **Checks:** first the failing test `tests/balance/fingerprint.test.mjs`: a changed byte in a loaded file of the
  game changes every key and one in a file no run loads changes none; a changed number of a map, of a
  program and of a starting character changes exactly the keys of the lines that use it; an importer of
  `data/maps.js` with another name, a namespace import or a re-export makes that file count as code; a
  file of another kind in the list, a warning of the listing and a value that is no plain data each leave no
  key, with the reason. Then `npm run build`;
  `node --test --test-concurrency=2 tests/balance/fingerprint.test.mjs`;
  `npm test -- tests/invariants/test_balance_instrument_repeatability.py`;
  `npm test -- tests/invariants/test_balance_instrument_file_writes.py`;
  `npm test -- tests/invariants/test_cross_part_imports.py`; `npm test -- tests/quality/test_quality_invariants.py`
  through the shared queue; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 1 · Foundation entries, rows 2 and 3

### Slice 3 — the watch over the maps and the lines with their records

- **Goal:** Two new units stand and are tested, and no mode uses them yet. The **watch**,
  `balance/map-watch.mjs`, counts a chunk with every map that is not played watched, says whether the chunk
  read anything of them that the key does not cover, gives the true values all the same, and leaves the
  table of the maps as it was, also after an error (spec section 5). It works after the overlays are laid,
  in a worker and in the calling thread. The **lines**, `balance/lines.mjs`, hold the results of lines: one
  line is all that one start gives, with one entry per seed or per take list, under the key that
  `balance/fingerprint.mjs`, made in Slice 2, gives it. A line says which entries it already holds, counting
  nothing; gives its results for some seeds or lists from this measurement, from the records or by counting; waits
  for an entry already being counted instead of counting it twice; cuts a map run, when it is counted, to its
  outcome, minute, cause and practice; and keeps the numbers of taken, counted and unsaved map runs and
  stock attempts. Two starts with the same key are one line; a line with no key is counted anew and shares
  nothing. A marked result is used in this measurement and never saved. The unit reads records and hands what is to
  be written to a function it is given; it writes no file itself. A record that is damaged, cut, renamed or
  foreign counts as absent (spec section 11).
  `withThreads` of `balance/threads.mjs` gives its caller, beside what it gives today, one way to count a
  chunk, by name and rank and on request under the watch, the same on one thread and on several; the
  measurements of today do not go through the watch. The names the scan of the invariant
  balance-instrument-file-writes looks for, `rename` and `link` among them, stand in neither new file as
  identifiers. The recipe "integration test" of `guidelines/testing.md` names the new test file that reads
  records from disk, and the table of `guidelines/coding-balance-instrument.md` the two new files.
- **Change:** `balance/map-watch.mjs` · `balance/lines.mjs` · `balance/threads.mjs` · `balance/worker.mjs` ·
  `tests/balance/map-watch.test.mjs` · `tests/balance/lines.test.mjs` ·
  `guidelines/coding-balance-instrument.md` · `guidelines/testing.md`
- **Read:** `balance/fingerprint.mjs`, whole, which Slice 2 makes ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-30` Constraints ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:40-78` 2. The unit of counting and saving is a line, 3. What the key covers ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:88-111` 5. What a run reads of other maps, 6. What the fingerprint cannot cover ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:117-119` 8. The comparison with the opener shares lines ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:149-157` 11. The directory of saved results ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:169-191` 13. Units, 14. Checks the change must pass ·
  Foundation entries, row 2 ·
  `foundations/decisions.md:15134-15148` D-429 · `foundations/decisions.md:15216-15228` D-483 ·
  `foundations/invariants.md:1497-1536` instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `foundations/environment_facts.md:996-1001` node-worker-threads · `foundations/part_map.md:131-142` balance-tools ·
  `balance/engine.mjs` · `balance/stock.mjs` · `balance/overlay.mjs` ·
  `tests/balance/threads.test.mjs` · `guidelines/coding.md`
- **Model:** strongest — the watch and the waiting for entries under way need design, and their faults are silent.
- **Risk:** none
- **Checks:** first the failing tests: a chunk that reads a field of a map not played is marked, not saved, and right,
  while one that reads only the identifiers of its resources or its opener is not marked; the table of the maps
  is the same after a chunk and after a chunk that throws; a line gives the same results from records as by
  counting and asks for nothing it holds; a seed asked for twice at once is counted once; each kind of bad
  record counts as absent. Then `npm run build`;
  `node --test --test-concurrency=2 tests/balance/map-watch.test.mjs tests/balance/lines.test.mjs tests/balance/threads.test.mjs`;
  `npm test -- tests/invariants/test_balance_instrument_file_writes.py`;
  `npm test -- tests/invariants/test_balance_instrument_repeatability.py`;
  `npx eslint balance tests/balance`; `npx prettier --check balance tests/balance`;
  `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, row 2

### Slice 4 — the contest and the quick measurement

- **Goal:** `measureProgression` can make the quick measurement, and its second table, sentence on the
  stocks, line of the rules and each best program's figures are those of the full one, on any number of
  threads. The choice this rests on: "`measureProgression` takes an option for the quick measurement and
  makes the full one where the option is not given; the command alone turns the quick one on, in Slice 5."
  So the existing tests of the measurement stay as they are, and the command still prints today's text
  after this slice. In the quick measurement: a program stops only when the rounded share it would have
  after solving every seed left is smaller than the best one's share already, so one that can draw plays
  on; the best is chosen by today's `bestOf` among the programs with every seed counted; with a thing program there
  are the two contests of spec section 9 and the thing program is counted on every seed; programs written for a later
  map do not play; the stocks of a map are brought out together for the programs that play on it and those
  that play on a requested map it opens. Each contest first takes in every entry its lines already hold and only
  then chooses what to count; the order of play is that of spec section 9, the name of the last
  best program being given by the caller where it has one and passed over where unknown. The contest is grown
  from `balance/best-share.mjs`, which keeps serving the comparison with the opener by today's rule. The
  results come through the lines of `balance/lines.mjs`, made in Slice 3, which share equal starts between the
  main table and the comparison with the opener and count under the watch. The first table of a quick result has one row per
  map, the best program's; the two of each wall stand in the third table alone, and the line of the enchanted
  things names those shown in the first and the third table, each once. The full measurement counts as
  today: no lines, no watch, nothing shared.
  For Slice 5, which gives the command its directory of saved results and changes nothing here, the quick
  measurement also takes from its caller where records are read, the function that is given each record to write
  and the best program of each map last time, and gives back the best programs and the numbers of what was
  taken, counted and unsaved: a line is handed over when the map or the comparison that asked for it is done, and
  again when a later asker added to it. None of these given, it reads and hands over nothing. `balance/progression.mjs` stays under 800 lines of code; the
  estimate is about 700 after Slice 1 took out about 150 and this slice adds about 130. The comments of
  `balance/progression.mjs` that say every program is measured on every map, at the head of the file and of
  `measureProgression`, say what D-980 says.
- **Change:** `balance/best-share.mjs` · `balance/progression.mjs` · `balance/progression-text.mjs` ·
  `balance/threads.mjs` · `tests/balance/best-share.test.mjs` · `tests/balance/quick-progression.test.mjs`
- **Read:** `balance/lines.mjs`, whole, which Slice 3 makes ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-30` Constraints ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:117-147` 8. The comparison with the opener shares lines, 9. Choosing the best program, 10. What is printed ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:169-191` 13. Units, 14. Checks the change must pass ·
  Foundation entries, row 1 ·
  `foundations/decisions.md:6863-6883` D-438 · `foundations/decisions.md:6884-6902` D-448 ·
  `foundations/decisions.md:15149-15172` D-468 · `foundations/decisions.md:15229-15245` D-488 ·
  `foundations/decisions.md:919-937` D-425 · `foundations/invariants.md:1527-1536` balance-instrument-threads ·
  `foundations/part_map.md:131-142` balance-tools ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md`
- **Model:** strongest — two contests over shared lines, with answers in any order, must give one result.
- **Risk:** none
- **Checks:** first the failing test `tests/balance/quick-progression.test.mjs`, on maps of an overlay: quick and full
  agree on everything but the first table, on one thread and on three, with a draw on the share, with shares
  that round alike on more than 1000 seeds, with a map nobody solves, and with a wall and its thing;
  one changed number of a map, of a program and of the starting character makes a second measurement count
  exactly the lines that use it, those of later maps whose character changed included, and a changed
  program of a supplier or changed gear of a candidate leaves its stock runs from an empty chest in use. And in
  `tests/balance/best-share.test.mjs`: a contest over the entries of a finished one asks for nothing, with
  answers that came in another order. With records kept in memory by the test, a second measurement counts
  nothing and gives the same result, and one stopped midway has handed over the lines of the maps done. Then `npm run build`;
  `node --test --test-concurrency=2 tests/balance/best-share.test.mjs tests/balance/quick-progression.test.mjs tests/balance/progression.test.mjs tests/balance/progression-character.test.mjs tests/balance/progression-feed.test.mjs tests/balance/threads.test.mjs`;
  `node tests/quality/eslint-size-rules.mjs` through the shared queue, printing nothing;
  `npx eslint balance tests/balance`; `npx prettier --check balance tests/balance`;
  `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 3 · Foundation entries, row 1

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

### Slice 6 — the measurements on the real maps and the instruction files

- **Goal:** First the numbers, then the texts. Measured one after another with the same `--jobs` for all, each through the
  shared queue in the background, with the clock and the processor time of the whole process tree taken by
  `<main checkout>/.runs/pomiary/measure.py` (its head says how it is called), every map, seeds 1-500:
  the instrument of the commit f25affc445191827fe01390a04cce76c086fc857, in a worktree of its own under the
  working-copies directory; the quick one without records; the quick one with an empty directory of records; the same
  again; the full one. They show: the full one's tables identical to the character with the old
  instrument's; the second table, the sentence on the stocks, the line of the rules and each best program's
  row the same in all; the second one with records with nothing counted and nothing unsaved; and the quick one without
  records at no more than 60 % of the old instrument's processor time. Where a result differs or the 60 % is
  not met, the slice changes no text and returns with the numbers: the cycle then stops at a draft request
  with both times, and Slice 7 is not made. The full result is kept, named with its commit, in
  `<main checkout>/.runs/pomiary/full/`.
  Then both copies of the skill `loop2-balance`, byte for byte alike, `AGENTS.md` and
  `guidelines/coding-simulation-module.md` give the rules of item 7 of *To do* and Settlements to record, row 3:
  the two kinds of measurement, the two flags and what each prints; which one suffices before a merge and for a new rung;
  who makes the full one and when; the comparison of both and what follows a difference; the rebuild that needs
  identical full ones before and after, and when a kept file serves as the "before"; that two lines saying
  there is no fingerprint are no agreement; the four things the fingerprint cannot cover; and the shared
  places, `.runs/pomiary/saved/` and `.runs/pomiary/full/` of the main checkout, with how to find it from a
  worktree. "Timing" gives the clock and processor time of the quick one without records, with complete records and of
  the full one, with their conditions and the commit they were measured on. No text says that stock runs are cut
  short.
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `AGENTS.md` ·
  `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/krotszy-pomiar-map/task.md:24-47` To do, Acceptance criteria ·
  `.runs/task-cycles/krotszy-pomiar-map/task.md:135-144` Settlements to record ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:32-38` 1. Flags ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:100-157` 6. What the fingerprint cannot cover, 7. Comments, 8. The comparison with the opener shares lines, 9. Choosing the best program, 10. What is printed, 11. The directory of saved results ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:181-191` 14. Checks the change must pass ·
  Foundation entries, rows 1 and 2 ·
  `foundations/decisions.md:15134-15148` D-429 · `foundations/decisions.md:15216-15228` D-483 ·
  `foundations/part_map.md:131-161` balance-tools, agent-workflow ·
  `.the-way/instruction-files/SKILL.md` · `.the-way/instruction-files/changing.md` · `.the-way/instruction-files/writing.md` ·
  `.the-way/product-guidelines/coding/SKILL.md` · `balance/cli.mjs` ·
  <main checkout>/.runs/pomiary/measure.py, outside the worktree, read where it lies ·
  `guidelines/coding.md`
- **Model:** same — raised by the orchestrator: its own class is the middle one, so `cheaper` would give the smallest model a slice that reads about as much as one agent holds or runs long measurements and writes binding rules.
- **Risk:** none
- **Checks:** the comparisons above, by a comparison of the files; `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`;
  `python -B .the-way/instruction-files/check_instructions.py`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "full\s+(\x60progression\x60\s+)?(measurement|run)|pełn\w+\s+pomiar"`,
  read match by match for a sentence that still states the old rule.
- **Depends on:** Slice 5 · Foundation entries, rows 1 and 2

### Slice 7 — stock runs cut short, revertible alone

- **Goal:** Bringing out a stock makes no run on a candidate for a list that can no longer win there, and every
  stock stays what it is. A line of stock runs of a candidate is counted in short steps, its state handed back
  as data between them, with the mark of the watch where a step or one before it was marked. Before the first
  step every saved entry of all the candidates is taken in; before each step the line learns the fewest runs of a
  complete attempt found so far for each list. A list is given up on a candidate once as many runs are made
  and the chest does not hold it, so a draw is never cut, and while no candidate completes a list nothing is cut. A
  given-up list is saved as "not within so many runs" and used only where the limit now is no larger. No entry
  that ends in a marked step or after it is saved. The rule serves the quick and the full measurement alike.
  The *Verification* field of D-981 in `foundations/decisions.md` still says that no test checks any part of
  it, while tests of `tests/balance/lines.test.mjs` hold its sentence "What the fingerprint does not cover is
  counted anew."; the field names the tests that stand and only the part left unchecked.
  In the same commits D-477 gets Foundation entries, row 4: one sentence that a manual-run attempt is given up
  once it needs more runs than the best complete one, the stock staying the same. The slice is one commit or
  an unbroken run of commits after everything else, touches no instruction file, and undoing it leaves the
  rest whole. The measurements of Slice 6, which left the times of the instrument before this slice in the
  skill, are repeated here for the quick one without records, the quick one with records twice and the full one:
  the tables of the full one are identical to those of the file Slice 6 kept in
  `<main checkout>/.runs/pomiary/full/`, its game fingerprint is the same and its instrument
  fingerprint another; the times go into the report. The new full result is kept in the same directory, named
  with its commit.
- **Change:** `balance/stock.mjs` · `balance/lines.mjs` · `balance/progression.mjs` · `balance/threads.mjs` ·
  `tests/balance/stock-cut.test.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/krotszy-pomiar-map/spec.md:22-30` Constraints ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:88-94` 5. What a run reads of other maps ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:159-167` 12. Stock runs cut short — the last piece, revertible alone ·
  `.runs/task-cycles/krotszy-pomiar-map/spec.md:181-202` 14. Checks the change must pass, Foundation entries ·
  Foundation entries, rows 2 and 4 ·
  `foundations/decisions.md:15173-15215` D-477 ·
  `foundations/invariants.md:1497-1536` instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `foundations/part_map.md:131-142` balance-tools ·
  `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/common/way_of_working.md` ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md`
- **Model:** strongest — steps with a state, marks and limits that depend on the order of the answers must leave every stock the same.
- **Risk:** none
- **Checks:** first the failing test `tests/balance/stock-cut.test.mjs`, on maps of an overlay: a candidate that cannot
  win makes no more runs than the best complete attempt; the stock is the one of uncut runs with a draw, with
  answers in another order, with a list nobody completes and with a fed attempt; a given-up entry is not used
  under a larger limit; a line whose first step is marked and later ones are not saves nothing from that step
  on; a stock measured again from complete records counts nothing. The test that holds the new sentence quotes it
  in a line `decision: D-477`. Then `npm run build`;
  `node --test --test-concurrency=2 tests/balance/stock-cut.test.mjs tests/balance/progression-feed.test.mjs tests/balance/progression.test.mjs tests/balance/lines.test.mjs tests/balance/threads.test.mjs tests/balance/quick-progression.test.mjs tests/balance/saved-progression.test.mjs`;
  `node tests/quality/eslint-size-rules.mjs` through the shared queue, printing nothing;
  `npx eslint balance tests/balance`; `npx prettier --check balance tests/balance`;
  `python -B .the-way/elements/common/foundation_check.py`; the measurements above, one at a time through the
  shared queue.
- **Depends on:** Slice 6, its 60 % met · Foundation entries, rows 2 and 4

### Slice 8 — the test of the cut stock runs in the lists of tests

- **Goal:** The two lists of test files by level in `guidelines/testing.md` (the recipes of the unit test, as its
  exceptions, and of the integration test) name `tests/balance/stock-cut.test.mjs`, which Slice 7 made and which
  starts worker threads, among the integration tests. Nothing else changes.
- **Change:** `guidelines/testing.md`
- **Read:** `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npx prettier --check balance tests/balance`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 7

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: quick by default, programs stop when they cannot match | Slices 4, 5; Foundation entries, row 1 |
| To do 2: who plays first | Slices 4 (the order), 5 (the best of the last measurement, kept and read) |
| To do 3: first table, both rows of a wall on every seed | Slice 4 |
| To do 4: the full measurement, refused with the records | Slice 5; Foundation entries, row 1 |
| To do 5: saved results and their fingerprint, the line on standard error | Slices 1, 2, 3, 4, 5; Foundation entries, rows 2 and 3 |
| To do 6: two fingerprints under the full tables | Slices 2, 5 |
| To do 7: the rules in the instruction files | Slice 6 |
| To do 8: "Timing" | Slice 6 |
| To do 9: stock runs cut short, last | Slice 7; Foundation entries, row 4 |
| Acceptance: the three kinds agree to the character | Slices 4, 5 on overlay maps; Slices 6, 7 on the real maps |
| Acceptance: full before and after identical | Slices 6, 7 |
| Acceptance: at most 60 % of processor time, without item 9, else a stop with both times | Slice 6 |
| Acceptance: tests of what one changed number and changed code invalidate | Slices 2, 4 |
| Questions carried to cycle | settled by the spec, sections 1, 2, 7 and 8; made in Slices 2, 3, 5 |
| Settlements to record, row 1 | Foundation entries, row 1 |
| Settlements to record, row 2 | Foundation entries, row 2 |
| Settlements to record, row 3 | Slice 6 |
| Settlements to record, row 4 | Foundation entries, row 4, written in Slice 7 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `renderProgression`, the one function that puts the parts of the text together, stays in `balance/progression.mjs` and imports the parts; all the functions it calls move. | Moving it too, as the spec's table of units reads: five test files would need a new import in the same slice, which no agent can hold beside the testing guidelines, and a re-export is refused | One small function to move later |
| A move ahead of the growth of `balance/progression.mjs`: 722 lines of code now, about 130 to be added in Slice 4, so about 850 against the limit of 800; about 150 leave in Slice 1 | Growing the file first and splitting it when the test of size fails | Slice 4 returns as too large |
| No move ahead for `balance/cli.mjs`: 652 lines of code now, about 100 to be added | A file for the flags first | Slice 5 has to move a part out before it adds |
| SHA-256 by `createHash` of `node:crypto`. The test of the invariant balance-instrument-repeatability, which today flags every import of that module, lets through exactly one form, an import of the one name `createHash` from it; every other import of it stays flagged, and the invariant's sentence does not change. | A digest written by hand in `balance/`: the test stays untouched, but some 60 lines of cryptography are ours to keep; a call of another program for the digest | A review that wants the test untouched takes the digest written by hand, checked against `node:crypto` in a test: one file of Slice 2 |
| `measureProgression` takes an option for the quick measurement and makes the full one where the option is not given; the command alone turns the quick one on, in Slice 5. | Quick by default in the function too: some thirty tests in five files would have to ask for the full one, with nothing more proved | A caller other than the command that forgets the option counts more than it needs, and its result is right |
| The sentence of D-477 is written in Slice 7, not in the foundation step, so that one revert takes back both | Written before Slice 1 with the others | A revert of the last piece leaves a decision that says what the code does not do |
| "Timing" keeps the times measured before Slice 7, naming their commit; the times after it go into the request | Slice 7 changing the skill: it would no longer fit one agent, and its revert would touch the instruction files | The times in the skill are somewhat too long until somebody measures again |
| Slice 4 gives the measurement every hook the saved results need, tested with records in memory, and Slice 5 changes the command alone | Slice 5 changing the measurement too: with what Slices 2 and 3 add, its reading would pass the limit | A hook that does not fit the directory is changed in Slice 5 |
| The measurements and the instruction files are one slice | A slice of measurements alone, which changes no file | The agent waits long between two short pieces of work |
