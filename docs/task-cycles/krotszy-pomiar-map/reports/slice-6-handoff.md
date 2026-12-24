# Handoff — executor of Slice 6

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-6-report.md`. Working copies directory: `.runs/slice-6/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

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

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Szybki pomiar `progression` przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, więc najlepszy program, jego udział i oceny map są takie same jak w pełnym, a pierwsza tabela pokazuje tylko najlepszy program każdej mapy; pełny pomiar liczy wszystko, nie bierze zapisów i niczego do nich nie wpisuje. — D-980
- Settlements to record, row 2 — Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. — D-981
- Settlements to record, row 3 — Przed scaleniem wystarcza szybki pomiar; pełny uruchamia w nocy doradca dnia, gdy od ostatniego weszło scalenie wymagające pomiaru, a projektu nie zamyka się bez pełnego pomiaru; przebudowa bez zmiany gry dalej wymaga identycznych pełnych pomiarów przed i po, a za „przed” może służyć zapisany pełny pomiar o tym samym odcisku gry i przyrządu. — no entry: this slice writes it

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. The quick and the full measurement of `progression` (D-980), under "Balance measurement" of the log — D-980
- Foundation entries, row 2 — 2. When a saved result may be taken (D-981), under "Balance measurement" of the log; based on the entry this table numbers 3 — D-981


## The measurements are done: your work is the texts

The orchestrator ran the five measurements of your *Goal* itself, since each full one runs past the 30 minutes after which an agent stops a run. Run none of them. Results (files in `.runs/orch/m/`, each `<name>.txt`, `<name>-time.txt`, `<name>-log.txt`):

- Conditions: 2026-12-24, one after another through the shared queue, `--jobs 8`, a computer with 20 logical processors, lowest free memory 10-19 GB, beside other agent sessions with a load that was not measured. All 29 maps, 45 programs, seeds 1-500. Clock and processor time of the whole process tree, build included.
- The instrument before the change (commit f25affc4): 1445 s clock, 11488 s processor.
- Quick without records (0af24ea2): 730 s, 5835 s. That is 51 % of the processor time and 51 % of the clock of the instrument before. The 60 % is met.
- Quick with an empty directory of records: 800 s, 6212 s; 341870 map runs and 7111 stock attempts counted, none unsaved. The directory holds 56 MB in 3407 files afterwards.
- The same again, with complete records: 15 s, 22 s; nothing counted.
- Full (`--full`, 0af24ea2): 2085 s, 14801 s. Its text is the old instrument's to the character plus the two fingerprint lines. It took more time than the old one; the load beside the runs varied (an earlier run of the old instrument the same day took 15287 s of processor time on 8 threads), so the pair does not show why.
- The quick tables: second table, sentence on the stocks, line of the rules and every best row are the same as in the full one; the three quick files are identical.
- The full result is already kept at `<main checkout>/.runs/pomiary/full/progression-0af24ea2.txt`.

## What earlier agents found

- `progression` alone now makes the quick measurement; `--full` the full one; `--saved <dir>` the saved results; the two fingerprint lines stand under the full tables and, for the quick one, on standard error before it counts; with `--saved` one line on standard error says what was taken and counted. Refusals of `--full --saved` and of a bad `--saved` path come after the line of the threads. The directory holds `<key>.record` files and `last-best.json`; a failed write leaves a `.tmp` file.
- The commands of the skill that must be full ones now run the quick measurement (lines near 34, 183, 360, 433, 446, 469, 484, 531, 556 of `.claude/skills/loop2-balance/SKILL.md`); `AGENTS.md` says "full `progression` measurement" without naming `--full`.
- Base of this slice: 0af24ea2.
