# Handoff — slice 21 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 21.
- Worktree (work from its root and commit there, on its branch): .runs/slice-21
- Base of the slice: 680ec3bee03b7b1b0b930ac598b0f48df1a29296
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-21-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-21/.runs/executor-21/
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

### Slice 21 — The clock and the saving of a journey

- **Goal:** The store starts a journey and gives its screen a store of its own in the new `journey-store.ts`: it reads `journeyShown` and takes acts through `inJourney`. The clock passes a journey only while its screen shows, at the journey's pace and with the slow-down of a fight, and settles its return and its death; the map run passes only on its own screen. The game saves at the start, at each act that saves a map run today, at a change of the journey's pace, at a return and a death and every 30 real seconds while a journey passes. The hints, the loops and the camp go on as today. The tracker of the hints learns from the store when the shown outing is a journey. Slice 25 walks it in the running game. A result of the simulation given to a chronicle never joins a result of the map run with one of the journey (Slice 17 tells them apart by the states). A change of the pace of a journey calls `setJourneyPace` of `journey.ts` (Slice 3), never `setPace`: on a shown state `pace` holds the journey’s pace.
- **Change:** `src/browser/view/state-store.ts` ·
  `src/browser/view/clock.ts` ·
  `src/browser/view/game-saver.ts` ·
  `src/browser/view/journey-store.ts` ·
  `tests/view/journey-clock.test.mjs` ·
  `tests/view/journey-saving.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:76-76` To do 12 ·
  `docs/task-cycles/pierwsza-podroz/task.md:258-264` Settlements to record, rows 8, 13 and 15 ·
  Foundation entries, rows 8, 13 and 15 ·
  `src/browser/view/game-saver.ts:40-70` runPasses ·
  `src/browser/view/game-saver.ts:340-380` the rhythm of the saves ·
  `src/browser/sim/journey.ts:1-120` startJourney ·
  `foundations/invariants.md:1118-1127` death-settled-once
- **Model:** strongest — two outings share one clock and one save
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-clock.test.mjs` ·
  `npm test -- tests/view/journey-saving.test.mjs` ·
  `npm test -- tests/view/clock.test.mjs` ·
  `npm test -- tests/view/fight-clock.test.mjs` ·
  `npm test -- tests/view/state-store.test.mjs` ·
  `npm test -- tests/view/game-saver.test.mjs`
- **Depends on:** Slices 3, 4, 6 · rows 8, 13, 15 (Slice 1)
- **Can run beside:** Slices 5, 7–19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. — D-130 (entry)
- Settlements to record, row 13 — Gra zapisuje się w podróży w tych samych chwilach co w przejściu mapy. — D-207 (entry)
- Settlements to record, row 15 — Do zadania podroz-w-tle wyjście z ekranu podróży zatrzymuje ją jak „Pauza”. — D-283 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-130 — D-130 — D-130 (entry)
- Foundation entries, row 13 — D-207 — D-207 — D-207 (entry)
- Foundation entries, row 15 — D-283 — D-283 — D-283 (entry)

## Passages of the task that your section names

task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 76-76:

12. **Zegar i zapis.** Podróż idzie tylko na swoim ekranie; wyjście z niego zatrzymuje ją jak „Pauza”. Gra zapisuje się po wyruszeniu, przy każdym działaniu gracza, które dziś zapisuje przejście mapy, przy zmianie tempa podróży, po powrocie i śmierci oraz co 30 sekund, gdy podróż biegnie.
task.md lines 258-264:

| 9 | Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. | sentence of D-171 | pytanie 10 | blokadę zmian w podróży, gdy czeka przejście |
| 10 | Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. | sentence of D-310 | pytanie 11 | słowa mapy bez zmian |
| 11 | Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”. | sentence of D-118 | definicja, punkt 29; pytanie 12 | po wyzerowaniu „Odkryć” podróż bez czynności powrotu |
| 12 | Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. | sentence of D-41 i D-42 | uwaga doradcy do pytania 2 | szare kafelki albo kolory bez progu |
| 13 | Gra zapisuje się w podróży w tych samych chwilach co w przejściu mapy. | sentence of D-207 | dziennik zmian planu; „To do” 12 | zapis tylko przy wyruszeniu i końcu |
| 14 | Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. | sentence of D-281 | „To do” 3 i 4 | inne adresy |
| 15 | Do zadania podroz-w-tle wyjście z ekranu podróży zatrzymuje ją jak „Pauza”. | sentence of D-283 | pytanie 11 | podróż idącą w tle |

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-130: foundations/decisions.md:6474-6494
- D-207: foundations/decisions.md:4180-4252
- D-283: foundations/decisions.md:13717-13733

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
