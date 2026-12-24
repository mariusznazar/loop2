# Handoff — executor of Slice 4

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-4-report.md`. Working copies directory: `.runs/slice-4/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Szybki pomiar `progression` przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, więc najlepszy program, jego udział i oceny map są takie same jak w pełnym, a pierwsza tabela pokazuje tylko najlepszy program każdej mapy; pełny pomiar liczy wszystko, nie bierze zapisów i niczego do nich nie wpisuje. — D-980

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. The quick and the full measurement of `progression` (D-980), under "Balance measurement" of the log — D-980


## What earlier agents found (from their reports)

- `withThreads` gives its `work`, beside the three measurements, `count(name, args, { rank, played })`. With `played`, the maps the runs are made on, the chunk is counted under the watch and gives `{ result, marked }`; without it, the bare result.
- `openLines({ keyOf, count, read, write })` of `balance/lines.mjs`: `keyOf` from `takeFingerprint()` (called after the overlays are laid; it uses esbuild and reads the built tree), `count` from `withThreads`. `read(name)` gives the text of a record or undefined; `savedRecords(directory)` makes it for a directory. `write(name, text)` is given the file's name and its whole text, may be asynchronous, and its error reaches who saves. A test can keep records in a `Map`.
- `lines.of(name, args)` gives the line. `held(items)` gives the results already there, undefined for the others; `results(items, { rank })` a promise of all; `save()` a promise that hands the record over where something was added. The items are the seeds, the take lists, or for a fed attempt its entries. `lines.numbers()` gives `{ runs, attempts }`, each `{ taken, counted, unsaved }`.
- One call of `results` counts what it lacks in one chunk: the caller cuts long lists of seeds itself.
- A line with no key is a new line at every `of`, so a contest keeps the line it opened.
- `held` counts an entry of a record as taken, since the caller uses it. The entries are shared objects, not copies: a reader changes none.
- Base of this slice: 9edd3952.
