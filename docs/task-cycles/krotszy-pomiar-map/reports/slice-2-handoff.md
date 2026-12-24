# Handoff — executor of Slice 2

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-2-report.md`. Working copies directory: `.runs/slice-2/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. — D-981

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 — D-981
- Foundation entries, row 3 — 3. esbuild's metafile lists the input files of a bundle — esbuild-metafile-inputs


## What earlier agents found (from their reports)

- esbuild's metafile does not list an external import (such as `node:fs`) among `inputs`; it stands only in the importing file's `imports`, marked `external: true`, so a check for packages has to look there too.
- `balance/worker.mjs` still loads `tests/sim/reference-programs.mjs` through `threads.mjs` and `progression.mjs`. The list of loaded files of a key starts from the files that define `runSeeds`, `stockAttempts` and `fedAttempts`, not from the worker (spec, decision 3, item 1).
- `stockAttempts` now receives of the candidate `mapId`, `program`, `branches`; a candidate carries `standing` for the fed attempts.
- Base of this slice: 00ef12c6.
