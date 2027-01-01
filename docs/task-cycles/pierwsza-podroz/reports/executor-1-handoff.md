# Handoff — foundation entries (slice 1 of the plan)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- Your stage: the foundation entries of the plan (the table *Foundation entries* in the plan, copied below). You make no code.
- Read also, whole: .the-way/task-cycle/skill/foundation_step.md, and docs/task-cycles/pierwsza-podroz/task.md (the sources of the entries).
- Worktree (work from its root and commit there, on its branch): .runs/slice-1
- Base of the slice: cfd1bea365aacb6d822787e4643f59c9f342be5d
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-1-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-1/.runs/executor-1/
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

### Slice 1 — The foundation says what a journey looks like to the player

- **Goal:** Write the entries of the table *Foundation entries*, each through the method file of its element under `.the-way/elements/`, before the code that follows them. D-1470 and D-1471 are new and stand in the section "Journeys" of the log; every other row adds a sentence to a standing entry or narrows one. A test quotes many of the standing sentences in its `decision:` line, so a row **adds** a sentence and leaves each quoted sentence word for word as it stands; search `tests/` for `decision: D-<number>` before changing one. Rows 12 and 14 also bring the invariants `design-token-contrast` and `page-address-fragment` in line. An entry names where it is checked only by a test that stands; the tests that cite the new sentences come with the slices of the code.
- **Change:** `foundations/decisions.md` ·
  `foundations/glossary.md` ·
  `foundations/invariants.md`
- **Read:** `docs/task-cycles/pierwsza-podroz/task.md` ·
  `.the-way/guidelines/prose.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` ·
  `.the-way/elements/invariants/template.md` ·
  `.the-way/elements/glossary/skill/SKILL.md` ·
  `.the-way/elements/glossary/template.md` ·
  `foundations/decisions.md:5775-5867` D-272 ·
  `foundations/decisions.md:13134-13156` D-325 ·
  `foundations/decisions.md:13221-13243` D-329 ·
  `foundations/decisions.md:13794-13910` D-311 ·
  `foundations/decisions.md:14291-14312` D-368 ·
  `foundations/decisions.md:4860-4956` D-280 ·
  `foundations/decisions.md:5270-5292` D-447 ·
  `foundations/decisions.md:13461-13472` D-505 ·
  `foundations/decisions.md:13110-13132` D-53 ·
  `foundations/decisions.md:3287-3311` D-96 ·
  `foundations/decisions.md:12389-12459` D-305 ·
  `foundations/decisions.md:6462-6480` D-130 ·
  `foundations/decisions.md:10571-10595` D-171 ·
  `foundations/decisions.md:12902-12943` D-310 ·
  `foundations/decisions.md:10597-10613` D-172 ·
  `foundations/decisions.md:13729-13792` D-287 ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:4567-4586` D-402 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  `foundations/decisions.md:5484-5497` D-41 ·
  `foundations/decisions.md:5499-5520` D-42 ·
  `foundations/decisions.md:4180-4250` D-207 ·
  `foundations/decisions.md:4958-4996` D-281 ·
  `foundations/decisions.md:13687-13703` D-283 ·
  `foundations/decisions.md:14632-14657` D-338 ·
  `foundations/decisions.md:14659-14705` D-339 ·
  `foundations/decisions.md:14888-14923` D-344 ·
  `foundations/decisions.md:10446-10463` D-164 ·
  `foundations/decisions.md:17406-17623` section Journeys ·
  `foundations/glossary.md:32-37` camp program ·
  `foundations/glossary.md:205-210` copy ·
  `foundations/glossary.md:230-235` trip plan ·
  `foundations/glossary.md:292-297` chronicle ·
  `foundations/glossary.md:461-470` journey ·
  `foundations/invariants.md:508-517` design-token-contrast ·
  `foundations/invariants.md:1478-1487` page-address-fragment
- **Model:** same — some thirty entries are brought in line with each other and with the sentences the tests quote
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and then the same command without the flag: no quotation of a test is reported as standing in no entry
- **Depends on:** none
- **Can run beside:** Slice 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. — no entry
- Settlements to record, row 14 — Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. — no entry

## Passages of the task that your section names

none

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-41: foundations/decisions.md:5484-5497
- D-42: foundations/decisions.md:5499-5520
- D-53: foundations/decisions.md:13110-13132
- D-96: foundations/decisions.md:3287-3311
- D-118: foundations/decisions.md:9328-9361
- D-130: foundations/decisions.md:6462-6480
- D-164: foundations/decisions.md:10446-10463
- D-171: foundations/decisions.md:10571-10595
- D-172: foundations/decisions.md:10597-10613
- D-207: foundations/decisions.md:4180-4250
- D-272: foundations/decisions.md:5775-5867
- D-280: foundations/decisions.md:4860-4956
- D-281: foundations/decisions.md:4958-4996
- D-283: foundations/decisions.md:13687-13703
- D-287: foundations/decisions.md:13729-13792
- D-305: foundations/decisions.md:12389-12459
- D-310: foundations/decisions.md:12902-12943
- D-311: foundations/decisions.md:13794-13910
- D-325: foundations/decisions.md:13134-13156
- D-329: foundations/decisions.md:13221-13243
- D-338: foundations/decisions.md:14632-14657
- D-339: foundations/decisions.md:14659-14705
- D-344: foundations/decisions.md:14888-14923
- D-368: foundations/decisions.md:14291-14312
- D-402: foundations/decisions.md:4567-4586
- D-447: foundations/decisions.md:5270-5292
- D-505: foundations/decisions.md:13461-13472
- D-548: foundations/decisions.md:4657-4679
- D-1470: no entry in the log of this worktree yet
- D-1471: no entry in the log of this worktree yet

## Foundation entries of the plan

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-1470, strip, page and card of the journey, with D-272, D-325 and D-329 | decision, new and changed | row 1 of *Settlements to record* | Slice 20 |
| D-311 | decision, changed | row 2 of *Settlements to record* | Slice 22 |
| D-368 | decision, changed | row 3 of *Settlements to record* | Slices 3, 18 |
| D-280, D-447, D-505 | decision, changed | row 4 of *Settlements to record* | Slices 10, 19 |
| D-368, D-53 | decision, changed | row 5 of *Settlements to record* | Slice 18 |
| D-96 | decision, changed | row 6 of *Settlements to record* | Slices 9, 22 |
| D-305 | decision, changed | row 7 of *Settlements to record* | Slice 3 |
| D-130 | decision, changed | row 8 of *Settlements to record* | Slices 3, 6, 21, 22 |
| D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey | decision and glossary, changed | row 9 of *Settlements to record* | Slices 2, 16, 22 |
| D-310, D-172, D-287 | decision, changed | row 10 of *Settlements to record* | Slices 4, 15, 16, 19 |
| D-118, D-402, D-548 | decision, changed | row 11 of *Settlements to record* | Slices 4, 7 |
| D-41, D-42, invariant design-token-contrast | decision and invariant, changed | row 12 of *Settlements to record* | Slices 5, 11 |
| D-207 | decision, changed | row 13 of *Settlements to record* | Slice 21 |
| D-281, invariant page-address-fragment | decision and invariant, changed | row 14 of *Settlements to record* | Slices 9, 20 |
| D-283 | decision, changed | row 15 of *Settlements to record* | Slices 21, 22 |
| D-338, D-339, term „chronicle” | decision and glossary, changed | row 16 of *Settlements to record* | Slice 17 |
| D-344 | decision, changed | row 17 of *Settlements to record* | Slice 17 |
| D-1471, "When can a character go on a journey, and which lands stand in it?" | decision, new | the project's decision, whole | Slices 4, 20, 24 |

## The settlements of the task

## Settlements to record

Candidates: 17 shown, 17 accepted — 2026-12-31

Pas z wiersza 1 pojawia się dopiero po rozwiązaniu „Las — głębiej” (pytanie 1). Wiersze 2–9, 12 i część 10 to wybory doradcy dnia między wariantami albo jego uwagi, pozostałe to rzeczy, na które się zgodził albo które wynikają z „To do”; wszystkie w imieniu Mariusza, niepotwierdzone przez niego. Wiersze 16 i 17 dopisał agent po krytyce zmienionej definicji, 2026-12-31; wiersz 16 mówi to, co „To do” 4, a wiersz 17 przenosi na kronikę słowa „Teraz” z „To do” 10; doradca dnia pozwolił nanosić bez pytania poprawki, które nie zmieniają zakresu.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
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
