# Handoff — slice 7 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 7.
- Worktree (work from its root and commit there, on its branch): .runs/slice-7
- Base of the slice: 680ec3bee03b7b1b0b930ac598b0f48df1a29296
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-7-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-7/.runs/executor-7/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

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

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
