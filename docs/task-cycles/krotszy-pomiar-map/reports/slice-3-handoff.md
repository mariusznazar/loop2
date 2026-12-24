# Handoff — executor of Slice 3

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-3-report.md`. Working copies directory: `.runs/slice-3/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. — D-981

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 — D-981


## What earlier agents found (from their reports)

- `balance/fingerprint.mjs`: call `takeFingerprint()` after the overlays are laid; it gives `{ instrument, keyOf(name, args), gameOf(choice) }`, each answer `{ digest }` or `{ reason }`. `keyOf` takes the chunk's arguments whole and leaves out the seeds or take lists itself; a start that holds an `undefined` value gets no key. It reads code, tables and maps once, when called, so a later watch over the maps does not reach the keys.
- `loadedFiles(root)` and `CHUNK_FILES` are exported for its test; `tests/balance/fingerprint.test.mjs` judges four uses of the whole table `MAPS` in the loaded files, and fails on a new one until it is judged.
- `stockAttempts` receives of the candidate `mapId`, `program`, `branches`; a candidate carries `standing` for the fed attempts.
- Base of this slice: 1a07d417.
