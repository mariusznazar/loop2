# Handoff — slice 22 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 22.
- Worktree (work from its root and commit there, on its branch): .runs/slice-22
- Base of the slice: be85a2b1b8c3d232784d84478a6071b90b6a2458
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-22-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-22/.runs/executor-22/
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

### Slice 22 — The screen of the journey stands

- **Goal:** The entry of the run screen is made from a description of its outing, so that Przejście and the journey share one: the kind of screen, the store it reads, how „Restart”, „Zakończ”, the pause and the pace act, its state of the screen and its chronicle. The screen of the journey has the header „← {imię}”, „Podróż”, the minute and, in the place of the bar of the solving condition, „Las · 4 kafelki od obozu”; on a phone that line has a row of its own. The switch of the pace has „1×” and „2×” and does not touch the pace of the maps. „Restart” gives no warning. „Koniec podróży” opens the window again. Leaving the screen pauses the journey as „Pauza” does; „Zakończ” asks of the journey's own unsaved changes and leads to Postać. The first journey starts at once. After a load a journey that went on stands paused and one that ended shows its window. „Otwarte: podróż →” asks as the buttons of the maps do and leads to the page of the journey. Slice 25 walks it in the running game. `sceneOfRun.stillPicture` of `run-entry.ts` takes `sceneMapOf(run)` (Slice 12) in place of `MAPS[run.mapId]`. The journey's chronicle is made with `createChronicle(state, "journey")` (Slice 17), and `game-view.ts` feeds both memories every result with `record(result, before, act)`. The switch of the pace calls `setJourneyPace` through the journey’s store, never `setPace`. From Slice 18: pass `openJourney` in the controls of the end window (`EndWindowControls`), take the name of the header button that opens it from `endName(run)` of `end-window-lines.ts`, and take what „Restart” of a journey misses from `journeyRestartMissing` — `restartMissing` of `run-header.tsx` throws on a journey. From Slice 16: the program panel of the screen of a journey gets `journeyShown(state)` with the events of every result, the start of a journey included, and its edits go through `inJourney`. From Slice 21: the screen takes the journey through `store.journey` of `journey-store.ts` (`entered`, `left`, `act`, `setPace`, `restart`, `end`, never `endJourney` or `restartJourney` through `act`); `onTaken` of `game-view.ts` gives every entry the events of both outings, so each entry leaves aside the results of the other; `RunScreenState.taken` reads `endedJourney` beside `endedRun`. From Slice 23: the hint animation „pick” reads the map run (`screenState` of `game-view.ts`), so the screen of a journey gives a play of its own; it carries the `data-tutorial` marks of the later hints and `data-tutorial-window` for the archetype windows, as the run screen does. Read in the code by Slice 23, not tested — check each against its decision and fix what contradicts it: a later hint that stood on one outing counts as shown when the screen of the other takes the view; „Pokaż podpowiedzi od nowa” on the screen of a journey does not take `pausedForTutorial` off a map run left standing (D-519); after a restore and a reload `spentAtLoad` does not see an archetype meeting that stands on a journey (D-528).
- **Change:** `src/browser/view/run-entry.ts` ·
  `src/browser/view/run-header.tsx` ·
  `src/browser/view/run-screen.tsx` ·
  `src/browser/view/run-screen-state.ts` ·
  `src/browser/view/game-view.ts` ·
  `src/browser/view/journey-entry.ts` ·
  `src/browser/journey-run.css` ·
  `tests/view/journey-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/run-screen.tsx:60-240` the controls of the screen ·
  `src/browser/view/run-screen.tsx:370-530` RunScreenView ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  Foundation entries, rows 2, 6, 8, 9 and 15
- **Model:** strongest — the run screen is opened to a second outing without a change for the first
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-screen.test.mjs` ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/run-header.test.mjs` ·
  `npm test -- tests/view/run-header-phone.test.mjs` ·
  `npm test -- tests/view/run-screen-state.test.mjs` ·
  `npm test -- tests/view/run-screen-phone.test.mjs` ·
  `npm test -- tests/view/page-screens-by-address.test.mjs` ·
  `npm test -- tests/view/page-saved-game.test.mjs`
- **Depends on:** Slices 7, 9, 11, 13, 14, 15, 16, 17, 18, 21 · rows 2, 6, 9, 15 (Slice 1)
- **Can run beside:** Slices 8, 10, 19, 20, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Ekran podróży jest ekranem przejścia mapy, a w miejscu paska warunku stoją kraina i odległość od obozu. — D-1473, with D-311 (entry)
- Settlements to record, row 6 — Po wczytaniu gry otwiera się przejście mapy, jeśli jest, a sama podróż otwiera swój ekran. — D-1474, with D-96 (entry)
- Settlements to record, row 8 — Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. — D-130 (entry)
- Settlements to record, row 9 — Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey (entry)
- Settlements to record, row 15 — Do zadania podroz-w-tle wyjście z ekranu podróży zatrzymuje ją jak „Pauza”. — D-283 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-1473, with D-311 — D-1473 — D-1473, with D-311 (entry)
- Foundation entries, row 6 — D-1474, with D-96 — D-1474 — D-1474, with D-96 (entry)
- Foundation entries, row 8 — D-130 — D-130 — D-130 (entry)
- Foundation entries, row 9 — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey — D-171 — D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey (entry)
- Foundation entries, row 15 — D-283 — D-283 — D-283 (entry)

## Passages of the task that your section names

task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 63-63:

8. **Zmiana programu w podróży** działa jak w przejściu mapy i nie wpływa na łup ani na koniec podróży. Wolno ją robić zawsze, także gdy obok czeka niezakończone przejście mapy innej postaci: każdy ekran zmienia swoją wersję programu, z własnymi niezapisanymi zmianami i własnym pytaniem o nie przy „Zakończ”. Zapis z jednego ekranu drugi pokazuje tak, jak dziś zmianę programu z ekranu Programy.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-96: foundations/decisions.md:3287-3311
- D-130: foundations/decisions.md:6473-6493
- D-164: foundations/decisions.md:10461-10480
- D-171: foundations/decisions.md:10588-10614
- D-283: foundations/decisions.md:13716-13732
- D-311: foundations/decisions.md:13825-13941
- D-519: foundations/decisions.md:17099-17112
- D-528: foundations/decisions.md:17222-17236
- D-1473: foundations/decisions.md:17708-17722
- D-1474: foundations/decisions.md:17724-17738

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
