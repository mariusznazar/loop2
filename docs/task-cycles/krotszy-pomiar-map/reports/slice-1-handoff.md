# Handoff — executor of Slice 1

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-1-report.md`. Working copies directory: `.runs/slice-1/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

