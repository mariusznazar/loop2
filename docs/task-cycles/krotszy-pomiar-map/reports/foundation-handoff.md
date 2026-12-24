# Handoff — the agent of the plan's *Foundation entries*

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Stage: the foundation step of a planned change, before Slice 1 (none of the method's variants). Read also `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; read the `SKILL.md` of an element, at the path it gives, when you write an entry of that element.

Write the entries of rows 1, 2 and 3 of the plan's table below (row 3 before row 2). Leave out row 4: Slice 7 writes it in its own commits. New decisions are numbered from D-980. Commit your entries, adding files by path, with English commit messages in the form of the repository's history.

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md` (passages below). Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`, its sections *Foundation entries* and *Slices* — read for what each entry's later tests will hold.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/foundation-report.md`. Working copies directory: `.runs/foundation/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you.

## Plan, *Foundation entries* (word for word)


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

## Task, *Settlements to record* (word for word, task.md)


Candidates: 4 shown, 4 accepted — 2026-12-24

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Szybki pomiar `progression` przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, więc najlepszy program, jego udział i oceny map są takie same jak w pełnym, a pierwsza tabela pokazuje tylko najlepszy program każdej mapy; pełny pomiar liczy wszystko, nie bierze zapisów i niczego do nich nie wpisuje. | decision | pytania 1, 2 i 6 | próbę 50 ziaren z kilkoma finalistami albo wiersze z wynikiem częściowym |
| 2 | Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. | decision | pytanie 3 | ważność zapisu według deklaracji autora, daty albo commita |
| 3 | Przed scaleniem wystarcza szybki pomiar; pełny uruchamia w nocy doradca dnia, gdy od ostatniego weszło scalenie wymagające pomiaru, a projektu nie zamyka się bez pełnego pomiaru; przebudowa bez zmiany gry dalej wymaga identycznych pełnych pomiarów przed i po, a za „przed” może służyć zapisany pełny pomiar o tym samym odcisku gry i przyrządu. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`, `AGENTS.md`, `guidelines/coding-simulation-module.md` | pytania 4 i 7 | kto i kiedy robi pełny pomiar i czy przebudowie wystarcza szybki |
| 4 | Zbieranie zapasów przerywa próbę na mapie, która potrzebuje już więcej wypraw niż najlepsza kompletna; wybrany zapas się nie zmienia. | sentence of D-477 | pytanie 5 | czy skrócenie prób łamie D-477 |

Numery nowych decyzji: od D-980.

## Spec

Read spec.md whole: its *Decisions* 1 to 11 are what the entries state, and its *Foundation entries* what else bears on them.

## Foundation to read

- `foundations/decisions.md`: D-438, D-448, D-468, D-477, D-483, D-488, D-429, D-427, D-263, D-794 (whole entries). Make your own index with `elements/common/decision_index.py` as the element's skill gives.
- `foundations/invariants.md`: `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`.
- `foundations/part_map.md`: `balance-tools`.

## Guidelines, each whole

`guidelines/coding.md` where the entries' tests are concerned; `guidelines/coding-balance-instrument.md`.
