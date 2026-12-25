# Handoff: executor-14

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-14-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-14/`.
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

### Slice 14 — The rungs that pass the measurement stand in the data

- **Goal:** Each of the four orders gets one rung right after it in `src/browser/sim/data/map-rows-orders.ts`, where it passes: „Las — polana II” (`forestGlade2`), „Zbocze — rumowisko II” (`slopeScree2`), „Zbocze — przełęcz II” (`slopePass2`), „Las — wilczy trop II” (`forestWolfTrail2`), from the numbers and texts of To do, item 2, shifted by as much as Slice 9 shifted the map it grows from, with
  a time and a weather free in its kind. Until its own layout comes in Slice 15 a rung names the layout of its opener; a layout changes no map run. Programs for the rungs are appended to the reference programs. A rung that cannot be set, stays under 25 of 500 or overturns the measurement of another map is taken out without a question, the rung of the ropes first where the change is too large, and the maps
  behind it are measured again. The count of the quick measurements of every map goes on from Slice 9, and at the sixth failed one all rungs go out. No base map and no older map changes its numbers. With the project skill for decisions the slice writes into D-466, into the list of the maps of Las and the order in *Verification*, the rungs that stayed. The slice commits only rungs that passed, so a
  dropped one leaves nothing behind; with none left it commits nothing, and Slices 15 to 17 are not dispatched. The rungs are seen in the built game in Slice 15, whose walk covers their texts of To do, item 2, and their look. The slice leaves failing, for the rungs that stayed: `tests/view/scene-landscape.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/scene-look.test.mjs` and `tests/view/drawings-list.test.mjs`, which
  Slice 15 makes pass; `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs`, which Slice 16 makes pass; and `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/region-strips.test.mjs`, `tests/view/strip-lines.test.mjs` and
  `tests/view/end-window-lines.test.mjs`, which Slice 17 makes pass.
  From the foundation step: D-466 no longer lists the maps in its *Verification*, and its binding list holds the maps of Las alone, so the slice writes there only a passed rung of a map of Las („Las — polana II”, „Las — wilczy trop II”); a rung of Zbocze changes nothing in D-466.
  From Slice 6: the *Verification* of D-427, D-438, D-448, D-468 and D-982 says that no test checks sentences that `tests/balance/progression-archetype.test.mjs` now holds; with the project skill for decisions the slice brings them to the code, also where no rung stays.
  From Slice 9: the wolf of „Las — wilczy trop” now attacks at 0.05 a minute with a pause of 40, so the planned wolf of its rung (0.02, 60) would make the rung easier than its map; the rung starts from 0.05 and 40.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `tests/sim/reference-programs.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:35-77` To do, item 2 · `.runs/task-cycles/mapy-rzemieslnika/task.md:104-108` To do, item 8 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6811-6832 D-438` · `foundations/decisions.md:6833-6852 D-448` · `foundations/decisions.md:6854-6867 D-449` · `foundations/decisions.md:6869-6884 D-464` · `foundations/decisions.md:6886-6899 D-465` · `foundations/decisions.md:6901-6914 D-466` · `foundations/decisions.md:6916-6933 D-485` · `foundations/decisions.md:15126-15141 D-488` · `foundations/decisions.md:14785-14796 D-621` · Foundation entries, rows 2, 3 and 7 · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:346-350` rung, glossary · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — numbers and programs are tuned by measures, and rungs are dropped by rule
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm test -- tests/sim/map-landscapes.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; `npm test -- tests/balance/progression.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; through the shared queue, in the background,
  `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>` passes every condition of every map, and its lines of the 29 older maps equal the base's
- **Depends on:** Slice 13 · Foundation entries, row 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Mapę zamówienia i mapę, która ją otwiera, porównuje się rzemieślnikiem na obu. Wybór człowieka. — D-448
- Settlements to record, row 19 — Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. — D-448, D-982
- Settlements to record, row 21 — Mapa jest trudniejsza od mapy, która ją otwiera, przy dowolnej różnicy w pomiarze 500 przejść, bez progu. Wybór człowieka. — D-448

Rows of the plan's *Foundation entries* that the section above names:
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

### task.md:104-108

8. Przed scaleniem idzie jeden pełny pomiar `progression`, w którym każda mapa gry spełnia każdy warunek. Mapy zamówień mierzy się **bez zaklętych rzeczy**. Mapa, która obala wynik mapy już stojącej w grze, dostaje inne liczby albo krótszą linię szczebli (D-449). Ostatni pełny pomiar idzie na dokładnie tych danych map i programach, które wchodzą do gry.
   - Gdy w końcowym pełnym pomiarze mapa wypada trudniej od mapy, która ją otwiera, o mniej niż 20 przejść na 500, cykl mierzy tę parę drugi raz na ziarnach 501–1000. Dotyczy to każdej takiej pary, także map stojących już w grze. Służy do tego `progression --maps {mapy} --tuning-seeds 501-1000`: mapę i mapę ją otwierającą mierzy na nowych ziarnach, a postać buduje dalej z ziaren 1–500.
   - Drugi pomiar niczego nie blokuje: o wyniku decydują ziarna 1–500 i wystarcza różnica jednego przejścia (D-448). Nie jest też pełnym pomiarem, więc nie liczy się do sześciu z punktu 2.
   - Cykl porównuje przewagi map stojących już w grze z pomiarem sprzed zmiany. Przewaga to liczba przejść na 500, o którą mapa wypada trudniej od mapy, która ją otwiera. Pomiarem sprzed zmiany są tabele z opisu albo z zapisu cyklu ostatniej scalonej prośby z pełnym pomiarem; gdy od niej zmieniły się na `main` symulacja, dane gry, programy wzorcowe albo przyrząd balansu, cykl mierzy `main` sam, zanim doda mapy.
   - Obie zasady cykl dopisuje do instrukcji przyrządu balansu, w `.claude/skills/loop2-balance/SKILL.md` i w kopii w `.agents/skills/`, bo obowiązują każdą następną zmianę, która dodaje mapę (Q17 a, Q18 a). Instrukcja dostaje też nowe mapy na liście map i mówi, skąd wziąć pomiar sprzed zmiany, i że granicę 20 policzono na mapach sprzed zamówień, a gdy pomiar pokaże, że jest za niska albo za wysoka, opis prośby to mówi.

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough | decision, changed | rows 8, 19 and 21 of *Settlements to record* | Slices 1, 6, 18 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
