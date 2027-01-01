# Handoff — slice 2 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 2.
- Worktree (work from its root and commit there, on its branch): .runs/slice-2
- Base of the slice: cfd1bea365aacb6d822787e4643f59c9f342be5d
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-2-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-2/.runs/executor-2/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- This worktree has no `node_modules` of its own: Node finds the ones of the task worktree above it. Do not run `npm ci`.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 2 — The simulation shows a journey as the run of a game state

- **Goal:** Give the new module `outing.ts` what the screens of a journey read and act through. The type `ShownRun` is a map run or a journey. `shownRun(state)` gives the run a shown state holds, typed `ShownRun | null`, and `mapRun(state)` gives it only where it is a map run. `journeyShown(state)` gives a game state with the journey in the place of the map run, with the journey's own counts of its rules, pause and discovery, no program of counts and no marks at its rules, or null where no journey stands; the same state gives the same object (a WeakMap by state), so that the caches keyed by the state go on working. `inJourney(state, act)` carries out an act of the simulation on that shown state and gives the whole game back with the map run of the other character untouched and the journey changed: with it „Zapisz w programie”, „Zapisz jako nowy program”, „Porzuć zmiany”, an edit of the copy, an edit of a function in the copy and the switch to another program work on the journey's copy. A change of the program in a journey tells of no lost streak. What a save changes in the saved programs the map run's screen sees as it sees a change from Programy today. `deleteRefusal` and `deleteFunction` refuse a function that only the copy of a journey uses, as they do for a map run. „Teraz” of a journey that came back says „Postać wróciła do obozu”, and the reading of „Teraz / Potem”, of the turns of a fight and of the signs at the rules works for a journey. The tests cite only sentences that stand already, since this slice may run beside Slice 1.
- **Change:** `src/browser/sim/outing.ts` ·
  `src/browser/sim/types.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/run-readouts.ts` ·
  `src/browser/sim/now-next.ts` ·
  `src/browser/sim/function-acts.ts` ·
  `src/browser/sim/programs.ts` ·
  `tests/sim/outing.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  `docs/task-cycles/pierwsza-podroz/task.md:175-175` Context, PR 331 ·
  `docs/task-cycles/pierwsza-podroz/task.md:250-266` Settlements to record, rows 9 and 17 ·
  `foundations/decisions.md:17410-17424` D-1160 ·
  `foundations/decisions.md:17426-17442` D-1161 ·
  `tests/sim/journey-fixture.mjs` ·
  `src/browser/sim/game.ts:60-400` setProgram, newGame ·
  `src/browser/sim/game.ts:780-900` passMinutes ·
  `foundations/invariants.md:908-917` copy-save ·
  `foundations/invariants.md:898-907` saved-program-edit
- **Model:** strongest — the one way a journey is read and changed is designed here, and every later slice rests on it
- **Risk:** none
- **Checks:** `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/journey-beside.test.mjs` ·
  `npm test -- tests/sim/function-acts.test.mjs` ·
  `npm test -- tests/sim/rule-signs.test.mjs` ·
  `npm test -- tests/invariants/test_simulation_type_check.py`
- **Depends on:** none
- **Can run beside:** Slices 1, 5

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. — no entry
- Settlements to record, row 17 — Powrót do obozu daje w kronice wpis „Postać wróciła do obozu”, tymi samymi słowami co „Teraz”. — no entry

## Passages of the task that your section names

task.md lines 63-63:

8. **Zmiana programu w podróży** działa jak w przejściu mapy i nie wpływa na łup ani na koniec podróży. Wolno ją robić zawsze, także gdy obok czeka niezakończone przejście mapy innej postaci: każdy ekran zmienia swoją wersję programu, z własnymi niezapisanymi zmianami i własnym pytaniem o nie przy „Zakończ”. Zapis z jednego ekranu drugi pokazuje tak, jak dziś zmianę programu z ekranu Programy.
task.md lines 175-175:

- Z PR 331 (przebieg podróży): funkcję, której używa już tylko kopia programu w trwającej podróży, da się dziś skasować (`deleteRefusal` i `deleteFunction` w `src/browser/sim/function-acts.ts`). To zadanie daje graczowi podróż, więc tu dostaje ona tę samą odmowę co przy przejściu mapy. Słownik mówi o kopii programu, planie wyprawy i programie obozowym tylko przy przejściu mapy (`foundations/glossary.md`, D-164); dopisać podróż.
task.md lines 250-266:

| 1 | Nad krainami ekranu Mapy stoi pas „Podróż” z obrazkami trzech krain, który prowadzi na stronę podróży z kartą „Wyślij w podróż”, a gdy podróż trwa, na jej ekran; karta nie ma oceny programu, pętli, linii o wprawie ani listy reguł, których postać nie wykona. | decision | definicja, punkt 30; pytanie 11 | kartę taką samą jak przy mapie |
| 2 | Ekran podróży jest ekranem przejścia mapy, a w miejscu paska warunku stoją kraina i odległość od obozu. | sentence of D-311 | definicja, punkty 19 i 35 | osobny ekran o innym układzie |
| 3 | Okno końca podróży mówi po powrocie i po śmierci, jak daleko od obozu postać zaszła, a po śmierci także, gdzie zginęła. | sentence of D-368 | pytanie 4 | samą przyczynę śmierci albo sam łup |
| 4 | Do podróży prowadzi z każdego ekranu własny odnośnik w górnym pasku, obok odnośnika do przejścia mapy, a linia postaci mówi krainę i minutę podróży. | sentence of D-280 i D-447 | pytanie 5 | jeden odnośnik do tego, co trwa |
| 5 | Okno po rozwiązaniu „Las — głębiej” ma pierwszy przycisk „Otwarte: podróż →”. | sentence of D-368 | pytanie 6 | brak ogłoszenia albo okno samouczka |
| 6 | Po wczytaniu gry otwiera się przejście mapy, jeśli jest, a sama podróż otwiera swój ekran. | sentence of D-96 | pytanie 7 | podróż przed przejściem mapy |
| 7 | W podróży znak reguły, która na pewno nie ruszy, ma tylko dwa powody: sprzeczne warunki i zasłaniające „Wędruj”. | sentence of D-305 | pytanie 8 | wszystkie trzy powody albo brak znaku |
| 8 | Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. | sentence of D-130 | definicja, punkt 35; pytanie 9 | powrót do „1×” po wczytaniu |
| 9 | Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. | sentence of D-171 | pytanie 10 | blokadę zmian w podróży, gdy czeka przejście |
| 10 | Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. | sentence of D-310 | pytanie 11 | słowa mapy bez zmian |
| 11 | Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”. | sentence of D-118 | definicja, punkt 29; pytanie 12 | po wyzerowaniu „Odkryć” podróż bez czynności powrotu |
| 12 | Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. | sentence of D-41 i D-42 | uwaga doradcy do pytania 2 | szare kafelki albo kolory bez progu |
| 13 | Gra zapisuje się w podróży w tych samych chwilach co w przejściu mapy. | sentence of D-207 | dziennik zmian planu; „To do” 12 | zapis tylko przy wyruszeniu i końcu |
| 14 | Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. | sentence of D-281 | „To do” 3 i 4 | inne adresy |
| 15 | Do zadania podroz-w-tle wyjście z ekranu podróży zatrzymuje ją jak „Pauza”. | sentence of D-283 | pytanie 11 | podróż idącą w tle |
| 16 | Podróż ma własną kronikę, osobną od kroniki przejścia mapy, w pamięci strony i poza zapisem. | sentence of D-338 i D-339, glossary term „chronicle” | definicja, punkt 21; „To do” 4 | jedną wspólną kronikę albo podróż bez kroniki |
| 17 | Powrót do obozu daje w kronice wpis „Postać wróciła do obozu”, tymi samymi słowami co „Teraz”. | sentence of D-344 | „To do” 10 | brak wpisu o powrocie |

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-1160: foundations/decisions.md:17410-17424
- D-1161: foundations/decisions.md:17426-17442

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
