# Handoff — slice 7 (reviewer)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval. Read-only: commit nothing, push nothing.

- You make: the review of one slice — Slice 7, whose *Risk* names a trust boundary.
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`). Read it whole.
- Range: base 680ec3bee, head be2294c9c. Read it with `git diff 680ec3bee..be2294c9c`. The task worktree (the task's worktree) has moved on by later merges, so the head you were given is in its history and is not its HEAD; this is expected, ask nothing about it. To run a check on the reviewed state, make a detached worktree at the head in .runs/review-7/ with a `node_modules` junction to the task worktree's `node_modules`, and remove the junction with `cmd /c rmdir` before the worktree; never delete recursively through it.
- Executor's report (claims to verify): docs/task-cycles/pierwsza-podroz/reports/executor-7-report.md
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. Plan: docs/task-cycles/pierwsza-podroz/plan.md.
- Also: the executor widened one check of the test of the fields of older versions (its report, *Choices*); judge whether the widened check can still fail for a field the reader neither carries nor skips.
- Report: docs/task-cycles/pierwsza-podroz/reports/review-7-report.md; its first line is PASS or FAIL.
- Limits of this computer: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view`; 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); larger packs only through `python .runs/heavy/heavy.py -- <command>`. No browser.

The selection below is the one the executor got; lines about its own worktree and commits do not apply to you.

## Your section of the plan

### Slice 7 — An older saved game gets its pace and knows the way to the camp

- **Goal:** A carried game of an older version gets the journey's pace „1×”; one of the new version, rescued, keeps its own. Where „Las — głębiej” is solved, by the rule of `journey-opening.ts`, the carried game knows „Idź — obóz”. A journey in an older save ends as it does today. The version that stops being the current one leaves its document, its row in the test of the versions and its own file of the test of the fields, by steps 1, 2 and 4 of "Wersja podnoszona razem z kształtem".
- **Change:** `src/browser/sim/carried-save.ts` ·
  `tests/sim/saved-game.test.mjs` ·
  `tests/sim/carried-fields-fixture.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-document-50.mjs` ·
  `tests/sim/carried-fields-50.test.mjs` ·
  `tests/sim/carried-journey.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/sim/saved-game.test.mjs:95-400` the documents of the versions ·
  `tests/sim/saved-game.test.mjs:855-880` the version another one stands for ·
  `tests/sim/carried-fields-49.test.mjs` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:78-78` To do 14 ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  Foundation entries, rows 8 and 11 ·
  `foundations/invariants.md:1088-1097` save-version ·
  `foundations/invariants.md:1438-1447` saved-game-reader
- **Model:** same — the reader of older versions is checked field by field
- **Risk:** trust boundary — the saved game of an older version
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` ·
  `npm test -- tests/sim/carried-fields-50.test.mjs` ·
  `npm test -- tests/sim/carried-fields.test.mjs` ·
  `npm test -- tests/sim/carried-fields-versions.test.mjs` ·
  `npm test -- tests/sim/carried-version-groups.test.mjs` ·
  `npm test -- tests/sim/carried-versions.test.mjs` ·
  `npm test -- tests/sim/carried-journey.test.mjs` ·
  `npm test -- tests/sim/carried-save.test.mjs`
- **Depends on:** Slice 6 · row 11 (Slice 1)
- **Can run beside:** Slices 5, 8–21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. — D-130 (entry)
- Settlements to record, row 11 — Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”. — D-118, D-402, D-548 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-130 — D-130 — D-130 (entry)
- Foundation entries, row 11 — D-118, D-402, D-548 — D-118 — D-118, D-402, D-548 (entry)

## Passages of the task that your section names

task.md lines 25-29:

1. **Otwarcie podróży.** Podróże otwiera rozwiązanie mapy „Las — głębiej”, dla całej drużyny.
   - W tej samej chwili gracz poznaje czynność „Idź — obóz”; okno po rozwiązaniu mapy wymienia ją jak każde odkrycie z tej minuty. Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry.
   - Kto ma tę mapę rozwiązaną, ten czynność zna, także po wyzerowaniu samych „Odkryć”. Wyzerowanie „Map” zamyka podróże do ponownego rozwiązania mapy, a czynność zostaje poznana.
   - Okno po rozwiązaniu „Las — głębiej” ma przycisk „Otwarte: podróż →”, pierwszy przed przyciskami otwartych map. Prowadzi na stronę podróży i o niezapisane zmiany programu pyta tak jak tamte. Stoi tylko po rozwiązaniu, które podróże otworzyło.
   - Osobnego okna samouczka nie ma.
task.md lines 78-78:

14. **Numer wersji zapisu** rośnie do następnego, bo dochodzą tempo podróży, „Najdalej” i znaki przy jej regułach. Starszy zapis dostaje tempo „1×”; podróż w nim kończy się tak, jak ustala zadanie zapis-podrozy.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-118: foundations/decisions.md:9342-9377
- D-130: foundations/decisions.md:6474-6494
- D-402: foundations/decisions.md:4569-4588
- D-548: foundations/decisions.md:4659-4683
