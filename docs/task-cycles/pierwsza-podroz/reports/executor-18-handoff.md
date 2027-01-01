# Handoff — slice 18 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 18.
- Worktree (work from its root and commit there, on its branch): .runs/slice-18
- Base of the slice: 680ec3bee03b7b1b0b930ac598b0f48df1a29296
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-18-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-18/.runs/executor-18/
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

### Slice 18 — The window at the end of a journey

- **Goal:** The end window of a journey: „Koniec podróży” over the title; after a return „Postać wróciła do obozu” in `positive`, „Najdalej w tej podróży: 14 kafelków od obozu” and „Do skrzynki: …”; after a death its cause, the place „Pustkowie, 16 kafelków od obozu, minuta 213”, „Najdalej w tej podróży: …” and the sentence of the resurrection with the word „podróży”. The section „Podróż i teren” has „odsłonięto {n} kafelków”, inflected and with no „z {m}”; there is no longest streak. „Restart” and „Zakończ” stand. The window of a map run gets „Otwarte: podróż →”, first before the buttons of the opened maps, only after the solving that opened the journeys; its control joins the controls of the window, which may be left out until Slice 22 leads it to the page; left out, the button does not stand. A helper gives the words „{n} kafelków od obozu” in every number, for the header too. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/end-window.tsx` ·
  `src/browser/view/end-window-lines.ts` ·
  `src/browser/view/journey-words.ts` ·
  `tests/view/journey-end-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:250-266` Settlements to record ·
  `foundations/decisions.md:14291-14312` D-368 ·
  `foundations/decisions.md:13110-13132` D-53 ·
  Foundation entries, rows 3 and 5
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-end-window.test.mjs` ·
  `npm test -- tests/view/end-window.test.mjs` ·
  `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/view/end-window-game.test.mjs`
- **Depends on:** Slices 3, 4 · rows 3, 5 (Slice 1)
- **Can run beside:** Slices 5–17, 19–21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Okno końca podróży mówi po powrocie i po śmierci, jak daleko od obozu postać zaszła, a po śmierci także, gdzie zginęła. — D-368 (entry)
- Settlements to record, row 5 — Okno po rozwiązaniu „Las — głębiej” ma pierwszy przycisk „Otwarte: podróż →”. — D-368, D-53 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-368 — D-368 — D-368 (entry)
- Foundation entries, row 5 — D-368, D-53 — D-368 — D-368, D-53 (entry)

## Passages of the task that your section names

task.md lines 25-29:

1. **Otwarcie podróży.** Podróże otwiera rozwiązanie mapy „Las — głębiej”, dla całej drużyny.
   - W tej samej chwili gracz poznaje czynność „Idź — obóz”; okno po rozwiązaniu mapy wymienia ją jak każde odkrycie z tej minuty. Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry.
   - Kto ma tę mapę rozwiązaną, ten czynność zna, także po wyzerowaniu samych „Odkryć”. Wyzerowanie „Map” zamyka podróże do ponownego rozwiązania mapy, a czynność zostaje poznana.
   - Okno po rozwiązaniu „Las — głębiej” ma przycisk „Otwarte: podróż →”, pierwszy przed przyciskami otwartych map. Prowadzi na stronę podróży i o niezapisane zmiany programu pyta tak jak tamte. Stoi tylko po rozwiązaniu, które podróże otworzyło.
   - Osobnego okna samouczka nie ma.
task.md lines 65-71:

10. **Koniec podróży** otwiera okno takie jak po przejściu mapy, bez najdłuższej passy:
    - nad tytułem „Koniec podróży”, a przycisk w nagłówku, który otwiera okno ponownie, też nazywa się „Koniec podróży”;
    - po powrocie tytuł „Postać wróciła do obozu” w roli `positive`, pod nim „Najdalej w tej podróży: 14 kafelków od obozu” i „Do skrzynki: …”;
    - po śmierci przyczyna jak dziś, pod nią miejsce „Pustkowie, 16 kafelków od obozu, minuta 213”, potem „Najdalej w tej podróży: …” i zdanie o wskrzeszeniu ze słowem „podróży”;
    - „Najdalej” to największa odległość od obozu kafelka, na którym postać stała w tej podróży; gra trzyma ją w zapisie razem z podróżą;
    - sekcja „Podróż i teren” z linią „odsłonięto {n} kafelków”, bez „z {m}” i z odmianą liczby; „Teraz” po powrocie mówi „Postać wróciła do obozu”;
    - „Restart” i „Zakończ”; „Zakończ” prowadzi na ekran Postać.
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

- D-53: foundations/decisions.md:13136-13160
- D-368: foundations/decisions.md:14323-14346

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
