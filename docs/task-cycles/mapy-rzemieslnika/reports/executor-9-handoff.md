# Handoff: executor-9

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-9-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-9/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- Never run a test or a build while a measurement runs in the same worktree, or the other way round: their builds remove each other's `dist`.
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

### Slice 9 — The four orders have programs of their own, and their numbers pass the measurement

- **Goal:** Each of `forestGlade`, `slopeScree`, `slopePass` and `forestWolfTrail` has a craftsman's reference program, appended at the end of the file, that brings no ready piece of the item ordered; together the
  programs use „i”, „lub” and the condition „Mam co najmniej”. No program names an enchanted thing, and one uses a branch of the new trees only where the craftsman built for that map has the practice for it. The numbers of the four maps are tuned, in the order of
  the data, by the rules of To do, item 2, until one quick `progression` of every map passes: too easy is a share not below that of Zbocze by the same craftsman, too hard is fewer than 25 of the seeds 1-500; the condition's sentence, the short sentence and the texts follow the numbers, and a time and
  weather with snow stay on a map of 7 °C or less. While tuning, single maps are measured with `--maps`. The report numbers every quick measurement of every map from the first that holds an order map. When the sixth fails, not counting one that only „Las — wyręb II”, „Las — wataha II” or „Las — wataha III” failed, all rungs are left out: the orchestrator does not dispatch
  Slices 14 to 17, and tuning goes on with the base maps alone. A base map that cannot be set stops the slice with a question. No map already in the game changes, and the mage's maps give the base's results to the digit; where one differs, or where „Las — wyręb II” or „Las — wataha II” fails its condition, the slice tunes nothing for it and returns
  the figures, since the fault then stands in the instrument. The changed texts and numbers are seen in the built game in Slice 13, whose walk covers To do, item 4; the failing tests named in Slice 7 stay for Slices 10, 11 and 12.
  From Slice 8: the craftsman solves Zbocze 22 times of 100 with no gear; Las — polana, measured with the Zbocze program that was not written for it, is solved 0 times of 500.
- **Change:** `tests/sim/reference-programs.mjs` · `src/browser/sim/data/map-rows-orders.ts`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:35-77` To do, item 2 · `.runs/task-cycles/mapy-rzemieslnika/task.md:85-94` To do, item 5 · `.runs/task-cycles/mapy-rzemieslnika/task.md:102-103` To do, item 7 · `.runs/task-cycles/mapy-rzemieslnika/task.md:104-108` To do, item 8 · `.runs/task-cycles/mapy-rzemieslnika/task.md:288-308` Context, the trial · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:65-70` Enchanted things · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6273-6317 D-24` · `foundations/decisions.md:6629-6659 D-136` · `foundations/decisions.md:10100-10129 D-376` · `foundations/decisions.md:6811-6832 D-438` · `foundations/decisions.md:6833-6852 D-448` · `foundations/decisions.md:6854-6867 D-449` · `foundations/decisions.md:6901-6914 D-466` · `foundations/decisions.md:15126-15141 D-488` · Foundation entries, rows 1, 2, 3 and 7 · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:418-422` order map, glossary ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — four programs and the numbers of four maps are designed against each other by measures
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm test --` with each of `tests/sim/order-data.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/rule-faults-reference.test.mjs`, `tests/balance/progression.test.mjs`; through the shared queue, in the background,
  `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>` passes every condition of every map, and its lines of the 29 older maps equal the base's
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Mapę zamówienia i mapę, która ją otwiera, porównuje się rzemieślnikiem na obu. Wybór człowieka. — D-448
- Settlements to record, row 19 — Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. — D-448, D-982
- Settlements to record, row 21 — Mapa jest trudniejsza od mapy, która ją otwiera, przy dowolnej różnicy w pomiarze 500 przejść, bez progu. Wybór człowieka. — D-448

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-136, the *complies* example of a map whose data name the archetype that measures it — D-136
- Foundation entries, row 2 — 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* — D-438
- Foundation entries, row 3 — 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough — D-448
- Foundation entries, row 7 — 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed — D-466

## Passages your section names, word for word


### task.md:35-77

2. W katalogu map stają cztery mapy zamówień i po jednym szczeblu każdej, razem 8 map (Q5 b, Q10). Wszystkie podstawowe otwiera Zbocze, na którym gracz spotyka rzemieślnika. „Las — polana” i „Las — wilczy trop” należą do okolicy lasu, dwie pozostałe do okolicy Zbocza (Q11, Q13). Szczebel prosi o te same przedmioty co mapa, z której wyrasta, i zmienia tylko liczby (D-464).

   | Mapa | Zamówienie na start strojenia | Szczebel na start |
   |---|---|---|
   | „Las — polana” | 8 sznurów, 12 °C | 9 sznurów |
   | „Zbocze — rumowisko” | 4 toporki, 7 °C | 5 toporków |
   | „Zbocze — przełęcz” | czapka, kaftan i nogawice z włókna, 0 °C | ten sam komplet, −10 °C |
   | „Las — wilczy trop” | 5 noży z kła, 7 °C, wilk 0,025 na minutę z przerwą 55 minut | 6 noży z kła, wilk 0,02 z przerwą 60 minut |

   Rozmiary zakładają mapę ubogą, taką jak Zbocze: kamień 0,3 (zapas 15), patyk 0,5 (8, odrasta co 40 minut), jagoda 0,4 (6, co 50), włókno 0,4 (6, co 60). Na mapach bogatych z próby cztery zamówienia podstawowe były łatwiejsze od Zbocza.

   - Reszta danych na start, dla mapy i jej szczebla tak samo:
     - Siatka 5 × 5 i wejście losowe, jak na Lesie — głębiej i na Zboczu. Krok 5 minut na mapach lasu i 8 minut na mapach Zbocza, jak u sąsiadów (`src/browser/sim/data/maps.ts`, 6f6a61a5). Próba szła z krokiem 5; z krokiem 8 toporki i komplet wychodziły tak samo, z różnicą do 2 na 100.
     - Wilk napada na każdej z czterech map. Na polanie, rumowisku i przełęczy tak rzadko jak na Zboczu: 0,004 na minutę z przerwą 240 minut. Tak szła próba.
     - Patyk, jagoda i włókno leżą na każdej mapie, kamień tylko na „Zbocze — rumowisko”. Grzybów i ziół nie ma. Tak też szła próba.
   - W danych mapy stoją po Zboczu III w kolejności tabeli, każdy szczebel zaraz za swoją mapą: polana, polana II, rumowisko, rumowisko II, przełęcz, przełęcz II, wilczy trop, wilczy trop II (D-466). Wcześniejsze zamówienie daje więc wprawę i zapas późniejszemu, a usunięcie szczebla zmienia wynik map za nim.
   - Teksty map na wzór dzisiejszych; liczby idą za strojeniem. Przy komplecie dane mapy niosą też jego nazwę „komplet” i formę „ubrań z włókna” do ostrzeżenia przy wysyłaniu (`kit`):

     | Mapa | Zdanie warunku | Krótkie zdanie | Po rozwiązaniu |
     |---|---|---|---|
     | „Las — polana” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i osiem sznurów zrobionych na miejscu.” | „Las — polana rozwiązany” |
     | „Zbocze — rumowisko” | to samo o passie „oraz 4 toporki zrobione na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i cztery toporki zrobione na miejscu.” | „Zbocze — rumowisko rozwiązane” |
     | „Zbocze — przełęcz” | to samo o passie „oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.” | „Zbocze — przełęcz rozwiązane” |
     | „Las — wilczy trop” | to samo o passie „oraz 5 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i pięć noży z kłów wilka zrobionych na miejscu.” | „Las — wilczy trop rozwiązany” |

     Teksty szczebli. Żadne zdanie nie powtarza zdania mapy, z której szczebel wyrasta; pilnuje tego `tests/sim/data.test.mjs` (test o szczeblach, 6f6a61a5), a cykl dopisuje cztery szczeble do jego listy:

     | Szczebel | Zdanie warunku | Krótkie zdanie | Po rozwiązaniu |
     |---|---|---|---|
     | „Las — polana II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i dziewięć sznurów zrobionych na miejscu.” | „Las — polana II rozwiązany” |
     | „Zbocze — rumowisko II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 toporków zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i pięć toporków zrobionych na miejscu.” | „Zbocze — rumowisko II rozwiązane” |
     | „Zbocze — przełęcz II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, w otoczeniu −10 °C, które postać ma w chwili rozwiązania” | „Cztery godziny na mrozie bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.” | „Zbocze — przełęcz II rozwiązane” |
     | „Las — wilczy trop II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i sześć noży z kłów wilka zrobionych na miejscu.” | „Las — wilczy trop II rozwiązany” |

     „Zbocze — przełęcz II” różni się od swojej mapy samą temperaturą, więc zdanie warunku podaje temperaturę otoczenia. Liczba idzie za strojeniem, a słowa „na mrozie” zostają tylko przy temperaturze poniżej 0 °C; inaczej krótkie zdanie mówi „w chłodzie”.
   - Osiem map idzie w jednym cyklu. Cztery mapy podstawowe i ich liczniki powstają i stroją się najpierw, szczeble na końcu; szczeble są w tym zadaniu dodatkiem (Q16).
   - **Gdy strojenie się przeciąga**, cykl oddaje cztery mapy podstawowe, a wszystkie szczeble pomija bez pytania i mówi o tym w opisie prośby (Q16). Znak: cykl liczy pełne pomiary `progression` od pierwszego, w którym stoi któraś mapa zamówienia, i szósty z nich nie jest zdany (punkt 8). Potem stroi już tylko mapy podstawowe. Szybkie sprawdzenia pojedynczej mapy się nie liczą. Nie liczą się też pełne pomiary, których nie zdała tylko „Las — wyręb II”, „Las — wataha II” albo „Las — wataha III”; strojenie z punktu 5 ma własną granicę. Sześć jest wartością początkową tego cyklu, nie wymaganiem gry.
   - **Gdy zmiana jest za duża**, pierwszy wypada szczebel sznurów, bo różni się od swojej mapy jednym sznurem (Q16).
   - **Gdy jednej mapy nie da się ustawić**, szczebel wypada bez pytania: także ten, który psuje pomiar innej mapy, i ten, który zostaje za trudny. Mapa podstawowa zatrzymuje cykl z pytaniem do człowieka. Gdy toporki nie dają się ustawić, wypada najpierw ich szczebel, a dopiero potem sama mapa, z pytaniem do człowieka (Q10).
   - Liczby z tabeli są punktem wyjścia, nie wymaganiem (D-449). Skąd się wzięły, mówi próba w *Context*.
   - Gdy zamówienie wychodzi za łatwe, czyli rzemieślnik rozwiązuje je nie rzadziej niż Zbocze (D-448), cykl zmienia po kolei: gęstość i odrastanie materiału, jagód i patyków, przy nożach najpierw częstość wilków, przy komplecie najpierw temperaturę, a potem wielkość zamówienia. Oba wyniki liczy tą samą postacią w tym samym wyposażeniu.
   - Gdy zamówienie wychodzi za trudne, cykl zmienia te same liczby w drugą stronę, w tej samej kolejności, a passę dopiero na końcu. Za trudne znaczy: najlepszy program wzorcowy rozwiązuje je mniej niż 5 razy na 100, czyli mniej niż 25 z 500 ziaren (Q14). Liczy się to postacią zbudowaną dla tej mapy, tą samą, którą sprawdza się D-438. Gdy zmiany nie pomagają, szczebel wypada bez pytania, a przy mapie podstawowej cykl staje i pyta. Próg jest wartością początkową tego cyklu, nie wymaganiem gry (D-449).
   - Noże: jeden wilk zostawia jeden kieł, więc liczba noży jest liczbą wilków do pokonania, a częstość napaści decyduje, ile mapa trwa.

### task.md:85-94

5. „Las — wyręb II” i „Las — wataha II” zostają z dzisiejszymi liczbami (Q22). Cykl rusza którąś tylko wtedy, gdy nie spełni ona warunku w jego pełnym pomiarze.
   - Ten sam program (`forestClearcut2Bandages`) tą samą postacią na ziarnach 1–500 przechodzi „Las — wyręb” 88,8 % i „Las — wyręb II” 83,2 %, czyli o 28 przejść na 500 mniej, a „Las — wataha” 76,4 % i „Las — wataha II” 44 %, czyli o 162 mniej. Warunek pomiaru trzyma się mimo to o włos, 83,6 wobec 83,2 % i 46,6 wobec 44 %, bo D-448 porównuje najlepszy program każdej mapy i na mapie otwierającej nie liczy programu napisanego dla późniejszej.
   - Gdy w pełnym pomiarze tego cyklu któraś z nich nie jest trudniejsza od mapy, która ją otwiera, na ziarnach 1–500, cykl najpierw mierzy obie mapy tej pary tą samą postacią na ziarnach 501–1500:
     - tam jest trudniejsza — cykl jej nie stroi, staje, zostawia prośbę zablokowaną, podaje w niej oba wyniki i pyta;
     - tam też nie jest trudniejsza — cykl stroi tę mapę najmniejszą zmianą, przy której jest trudniejsza na ziarnach 1–500.
   - Strojąc, cykl zmienia najpierw wilka: jak często napada i jak długa jest przerwa. Potem passę i liczbę pokonanych napaści, razem ze zdaniem warunku i krótkim zdaniem. Surowców nie zmienia. Punkt wyjścia to dzisiejsze liczby: wyręb II — wilk 0,014 na minutę z przerwą 38 minut, passa 840, 7 napaści; wataha II — 0,017 z przerwą 80, passa 570, 7 napaści. Liczby watahy II zostają łagodniejsze niż watahy III (0,025, 55, 630, 10), która ma być dalej trudniejsza od niej.
   - Kolejność, gdy stroi obie: najpierw wyręb II, bo daje wprawę i zapas wszystkim mapom za sobą, a wataha II na końcu, bo stoi za nią tylko wataha III.
   - Zmiana jednej liczby albo jednego wiersza programu na wczesnej mapie mocno przesuwa dalsze: jeden patyk w programie wyrębu II przestawił „Las — matecznik” z 56 % na 77,2 %, a „Martwa strefa III” z 26,4 % na 12,6 %. Po zmianie wyrębu II cykl mierzy więc wszystkie mapy za nim od nowa. Najpierw patrzy na „Zbocze — grań”: więcej wprawy w „Otul” z linii wyrębu już raz zbiło jej przewagę do 1 przejścia.
   - Strojenie trwa najwyżej trzy pełne pomiary. Gdy po trzecim warunek dalej nie jest spełniony, cykl staje, zostawia prośbę zablokowaną i pyta. Innych map stojących już w grze nie zmienia (D-449).
   - „Szron” zostaje przy 2 turach (Q21).

### task.md:102-103

7. Każda mapa zamówienia dostaje program wzorcowy rzemieślnika. Zestaw tych programów używa łączników „i”, „lub” oraz warunku „Mam co najmniej”, których zadanie 6 nie pokazało na żadnej mapie i zostawiło zadaniom 9 i 10 (`warunki_i_laczniki_regul_loop2.md`, *Out of scope*). Definicja uznaje cel „więcej kombinowania” za chybiony, gdy najlepsze programy nowych map nie używają niczego nowego z projektu.
   - Zamówienia nie pytają o czynności i warunki z gałęzi zadania 11: żaden warunek mapy ich nie wymaga i żaden tekst mapy o nich nie mówi. Program wzorcowy może użyć takiej gałęzi tylko wtedy, gdy rzemieślnik zbudowany dla tej mapy ma na nią wprawę; inaczej mapa nie przechodzi pomiaru (D-488).

### task.md:104-108

8. Przed scaleniem idzie jeden pełny pomiar `progression`, w którym każda mapa gry spełnia każdy warunek. Mapy zamówień mierzy się **bez zaklętych rzeczy**. Mapa, która obala wynik mapy już stojącej w grze, dostaje inne liczby albo krótszą linię szczebli (D-449). Ostatni pełny pomiar idzie na dokładnie tych danych map i programach, które wchodzą do gry.
   - Gdy w końcowym pełnym pomiarze mapa wypada trudniej od mapy, która ją otwiera, o mniej niż 20 przejść na 500, cykl mierzy tę parę drugi raz na ziarnach 501–1000. Dotyczy to każdej takiej pary, także map stojących już w grze. Służy do tego `progression --maps {mapy} --tuning-seeds 501-1000`: mapę i mapę ją otwierającą mierzy na nowych ziarnach, a postać buduje dalej z ziaren 1–500.
   - Drugi pomiar niczego nie blokuje: o wyniku decydują ziarna 1–500 i wystarcza różnica jednego przejścia (D-448). Nie jest też pełnym pomiarem, więc nie liczy się do sześciu z punktu 2.
   - Cykl porównuje przewagi map stojących już w grze z pomiarem sprzed zmiany. Przewaga to liczba przejść na 500, o którą mapa wypada trudniej od mapy, która ją otwiera. Pomiarem sprzed zmiany są tabele z opisu albo z zapisu cyklu ostatniej scalonej prośby z pełnym pomiarem; gdy od niej zmieniły się na `main` symulacja, dane gry, programy wzorcowe albo przyrząd balansu, cykl mierzy `main` sam, zanim doda mapy.
   - Obie zasady cykl dopisuje do instrukcji przyrządu balansu, w `.claude/skills/loop2-balance/SKILL.md` i w kopii w `.agents/skills/`, bo obowiązują każdą następną zmianę, która dodaje mapę (Q17 a, Q18 a). Instrukcja dostaje też nowe mapy na liście map i mówi, skąd wziąć pomiar sprzed zmiany, i że granicę 20 policzono na mapach sprzed zamówień, a gdy pomiar pokaże, że jest za niska albo za wysoka, opis prośby to mówi.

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
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough | decision, changed | rows 8, 19 and 21 of *Settlements to record* | Slices 1, 6, 18 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
