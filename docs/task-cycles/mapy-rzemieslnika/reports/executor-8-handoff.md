# Handoff: executor-8

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-8-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-8/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 8 — The craftsman has a program for Zbocze, and his measured start is known

- **Goal:** `tests/sim/reference-programs.mjs` holds, appended at the end so that the labels of the mage's programs stay, a craftsman's program written for Zbocze (its data's identifier `slope`)
  that lives without „Otul” by a flint and a campfire and names no clothing in the first measurement. Zbocze is measured with the craftsman because it opens the
  four order maps of Slice 7; Slice 6 made the mode `progression` do so, and his share on Zbocze stands in the column „Opener's best share” at an order map. Where he solves it
  fewer than 20 times of 100, the slice goes on in this order without a question: (1) the program names clothes he makes from the stock of the maps before; (2) programs of the craftsman for Skraj lasu, Las
  and Las — głębiej, at most three new ones, which by the rule of Slice 6 bring those maps into his measurement and give him their practice; (3) it stops and returns the question with the figures of every step. The report gives
  the share after each step done and the clothes he entered with. The number 20 is a starting value of this cycle and no requirement of the game. No data of a map change. Every program names its archetype and its map; a program that uses the
  condition of the branch „Czujność” names that branch among its needs. Nothing a user sees changes.
  From Slice 7: `tests/balance/progression-archetype.test.mjs:541` fails since the order maps stand, because Zbocze is measured with the craftsman and he has no program yet, so `progression` over the whole game refuses to run; this slice's program makes it pass, and the slice runs that file as one of its checks.
- **Change:** `tests/sim/reference-programs.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/task.md:288-308` Context, the trial · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:71-80` Instrument · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6811-6832 D-438` · `foundations/decisions.md:15126-15141 D-488` · `foundations/decisions.md:15023-15040 D-427` · Foundation entries, rows 2, 4 and 8 · `foundations/invariants.md:1587-1595` craftsman-first-maps · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:187-191` practice, glossary ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `tests/sim/craftsman-first-maps.test.mjs` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/balance.ts` · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — a program is designed against the simulation, by measures
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; through the shared queue, in the background,
  `npm run --silent balance -- progression --maps forestGlade --saved .runs/pomiary/saved --out <file in the executor's directory>`; the shares of Zbocze and of every map before it for the mage equal those of the base
- **Depends on:** Slice 6 · Slice 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Zapas z mapy mierzonej tylko innym archetypem niż mag nie wchodzi do pomiaru map maga. Wybór człowieka. — D-982, D-468
- Settlements to record, row 19 — Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. — D-448, D-982

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* — D-438
- Foundation entries, row 4 — 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map
- Foundation entries, row 8 — 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype — D-427

## Passages your section names, word for word


### task.md:95-101

6. Przyrząd balansu uczy się mierzyć mapę rzemieślnikiem, a dane mapy mówią, osobno od warunku, którą postacią się ją mierzy (D-136, *Verification*, *complies*). Mapy zamówień mierzy rzemieślnik, także na mapie, która taką mapę otwiera (Q4 a). Dla tego pomiaru (Q9):
   - Rzemieślnik ma wprawę tylko z tych map stojących wcześniej w danych, które zmierzono rzemieślnikiem: ze Zbocza i wcześniejszych zamówień. Na Zbocze wchodzi bez wprawy, od pierwszego pomiaru z jednym kamieniem na krzesiwo, bo żadna wcześniejsza mapa kamienia nie daje (D-438). Cykl pisze mu na Zbocze program wzorcowy, który w pierwszym pomiarze nie nazywa ubrań.
   - Najlepszy program mapy mierzonej dwiema postaciami wybiera się dla każdej osobno: na Zboczu osobno dla maga i dla rzemieślnika. Wspólny wybór wziąłby program maga z „Otul”, którego rzemieślnik nie wykona.
   - Zapas bierze ze wszystkich map przed swoją. Zapas z mapy, którą mierzy się tylko innym archetypem niż mag, nie wchodzi do pomiaru map maga (zmiana D-477). Zbocze mierzą obaj, więc jego zapas dalej do maga wchodzi.
   - Dane Zbocza nie wymieniają rzemieślnika. Przyrząd mierzy je nim dlatego, że Zbocze otwiera zamówienia, i bierze z tego wynik do porównania, wprawę i zapas dla rzemieślnika. Warunki D-438 i D-448 dla samego Zbocza sprawdza dalej mag. Tak samo jest z mapami z kroku 2.
   - Gdy rzemieślnik rozwiązuje Zbocze mniej niż 20 razy na 100, cykl idzie dalej po kolei, bez pytania: (1) daje mu na Zboczu ubrania, które sam zrobi z zapasu wcześniejszych map; (2) mierzy rzemieślnikiem całą drogę — Skraj lasu, Las, Las — głębiej i Zbocze — i daje mu z niej wprawę, a to do trzech nowych programów wzorcowych; (3) staje i pyta. Próg 20 na 100 jest wartością początkową tego cyklu, nie wymaganiem gry i nie częścią decyzji (D-438 i D-449 nie żądają udziału). Kroki 1 i 2 stoją na ostatnim zdaniu czwartego akapitu D-438 (*Decisions in play*).
   - Pozostałe tryby przyrządu: `sweep`, `trace`, `loop` i `check-map` budują na mapie postać, którą wymieniają dane mapy, także gdy mapę dokłada nakładka; bez takiego wpisu maga, jak dziś. `campaign` gra jednym magiem przez całą drogę, więc opis gracza, który wymienia mapę rzemieślnika, odrzuca od razu, zdaniem z nazwą mapy. Dzisiejsze opisy w `balance/players/` żadnej takiej mapy nie mają.

### task.md:288-308

- **Zgrubna próba na zbudowanej symulacji** (100 ziaren, własne mapy próbne 5 × 5 z gęstym materiałem i rzadkim wilkiem, mag bez wprawy w miejsce rzemieślnika; to nie jest pomiar przyrządem ani wymaganie):
  - Z pustym plecakiem proste programy rzadko kończyły zamówienie: moje 0–6 razy na 100. To wynik tych programów, nie granica.
  - Zamówienie bez wnoszenia materiału, ze sztukami przy postaci na koniec i z passą 240 minut, 200 ziaren, limit 4000 minut jak w przyrządzie. Postać siedzi przy ognisku, je, zanim zgłodnieje, i wnosi 7–9 suszonych jagód, a poza toporkami także 8 patyków na ogień. Ostatnia kolumna to ten sam program na prawdziwym Zboczu, w tym samym stroju, z passą 480 i 10 kamieniami. Rozwiązane na 100:

    | Zamówienie | Bogata | Średnia | Uboga | Zbocze |
    |---|---|---|---|---|
    | 7 / 8 / 9 sznurów, 12 °C, ubranie z włókna | 68 / 29 / 14 | 56 / 22 / 10 | 34 / 10 / 3 | 16 |
    | 3 / 4 / 5 toporków, 7 °C, ubranie z włókna | 68 / 44 / 24 | 34 / 24 / 13 | 10 / 8 / 4 | 16 |
    | komplet przy 7 / 0 / −5 / −10 °C, kaftan ze skóry | 46 / 36 / 31 / — | 38 / 29 / 25 / — | 18 / 15 / 14 / 10 | 18 |
    | 5 / 6 noży, wilk 0,015 / 90 minut, ubranie z włókna, tłuk, 3 opatrunki | 56 / 20 | 50 / 16 | 37 / 12 | 23 |
    | 4 / 5 / 6 noży, wilk 0,02 / 60, tak samo | 66 / 30 / 8 | 66 / 30 / 7 | 50 / 22 / 5 | 23 |
    | 5 / 6 noży, wilk 0,025 / 55, tak samo | — | — | 20 / 2 | 23 |

    Bogata: kamień 0,6 (zapas 15), patyk 0,8 (12, odrasta co 30 minut), jagoda 0,8 (10, co 30), włókno 0,8 (15, co 25). Średnia: 0,45 (15); 0,65 (10, co 35); 0,6 (8, co 40); 0,6 (10, co 40). Uboga: liczby z punktu 2 *To do*. Goła postać przechodzi Zbocze 12 razy na 100. Mediana rozwiązanych na mapie ubogiej: 8 sznurów 1410 minut, 4 toporki 1413, komplet przy 0 °C 1233, 5 noży 740.
  - O wyniku decyduje najbardziej bogactwo mapy, przy nożach częstość wilków. Wilk 0,015 z przerwą 90 minut to wilk z „Las — wataha”, która żąda sześciu napaści, więc noże zaczynają od częstszego.
  - Passa mało zmienia: przy 480 minutach zamiast 240 wyniki spadały o 0–5 na 100, a przy komplecie więcej: na mapie ubogiej z 15 na 12 przy 0 °C, z 14 na 7 przy −5 °C i z 10 na 4 przy −10 °C. Mediana czekania na passę po skończonym zamówieniu to 0 minut.
  - Jedzenie z domu decyduje: na mapie bogatej przy 7 °C 6 sznurów wychodziło 7 razy na 100 bez jagód i 43 z trzema, a 3 toporki 7 i 61 (100 ziaren, limit 1800 minut).
  - Krzesiwa i wprawy w próbie nie ma, więc cykl dobiera liczby od nowa.
- **Ubranie z włókna.** Przy 7 °C postać bez ognia zaczyna marznąć w 34. minucie, w kaftanie w 40., w komplecie (36 % ocieplenia) w 53.; przy 25 °C w 84. i w komplecie w 131. Toporek w kieszeni skraca zebranie patyka średnio o 4 minuty z 10.
- **Zbocze bez czaru „Otul”.** Rzemieślnik go nie ma. Programy maga na Zbocze bez tego czaru, bez wprawy i z zapasem z list „Zabierz”, rozwiązały je 0, 0 i 1 raz na 200 ziaren; ten sam program z „Otul” 156 razy. To pomiar sprzed zadania 5. Czy rzemieślnik z własnym programem i ubraniem przejdzie Zbocze, nie wiadomo (Q9). Przyrząd mierzy dziś mapę spotkania i mapy przed nią bez wyrobów rzemieślnika (`existsOnMap`, `balance/craftwork.mjs`), więc na Zboczu nie daje jego ubrań. Daje je dopiero to zadanie, gdy Zbocze mierzy sam rzemieślnik (D-438, czwarty akapit).
- **Wzór na krok 2 z punktu 6.** `tests/sim/craftsman-first-maps.test.mjs` ma program rzemieślnika na Skraj lasu i Las: `forestBest` z krzesiwem zamiast „Płomyka” i jednym kamieniem w planie wyprawy. Na 12 ziarnach oceny rozwiązuje je 11 i 8 razy (opis prośby 245).

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map | decision, new | rows 9 and 19 of *Settlements to record*; the split of D-477 in *Decisions in play* | Slices 5, 6 |
| 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype | decision, changed | choice 3 of the day's advisor | Slices 5, 6 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
