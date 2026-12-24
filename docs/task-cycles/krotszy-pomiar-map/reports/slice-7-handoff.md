# Handoff — executor of Slice 7

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-7-report.md`. Working copies directory: `.runs/slice-7/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. — D-981
- Settlements to record, row 4 — Zbieranie zapasów przerywa próbę na mapie, która potrzebuje już więcej wypraw niż najlepsza kompletna; wybrany zapas się nie zmienia. — sentence of D-477: this slice writes it

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 — D-981
- Foundation entries, row 4 — 4. The sentence of D-477 on a manual-run attempt given up once it needs more runs than the best complete one, the stock staying the same — D-477: this slice writes it


## The measurements are the orchestrator's

Run no measurement of the real maps: a full one runs past the 30 minutes after which an agent stops a run. The orchestrator runs the quick one without records, the quick one with records twice and the full one after you return, on your head, and compares them with the file Slice 6 kept. Your own checks are the tests on overlay maps and the rest of your *Checks*.

## What earlier agents found (from their reports)

- Slice 6 is done (9e2ff63d) and the 60 % is met: quick without records 5835 s of processor time against 11488 s before.
- `balance/progression.mjs` holds about 770 lines of code of the 800 allowed.
- A chunk of its own needs a row in `LINES` of `balance/fingerprint.mjs` and in `KINDS` of `balance/lines.mjs`; a change of `balance/fingerprint.mjs` is then part of your *Change*, say so in your report. `tests/balance/fingerprint.test.mjs` judges four uses of the whole table `MAPS`.
- `withThreads` gives `count(name, args, { rank, played })`; `held(items)`, `results(items, { rank })` and `save()` of a line stand in `balance/lines.mjs`; one call of `results` counts what it lacks in one chunk. `write` of a record should be synchronous. The quick measurement is `quickCounting`, the full one `fullCounting` in `balance/progression.mjs`; the full one uses no lines today.
- `quick-progression.test.mjs` takes 60-70 s alone.
- Base of this slice: 9e2ff63d.
