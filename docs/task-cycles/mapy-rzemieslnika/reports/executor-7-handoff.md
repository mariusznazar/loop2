# Handoff: executor-7

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-7-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-7/`.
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

### Slice 7 — The four base order maps stand in the game with pictures of their own

- **Goal:** After `slope3` and before `forestLair` the game holds „Las — polana” (`forestGlade`), „Zbocze — rumowisko” (`slopeScree`), „Zbocze — przełęcz”
  (`slopePass`) and „Las — wilczy trop” (`forestWolfTrail`), in this order, all opened by Zbocze, with the numbers, resources and texts of To do, item 2, as
  the start of tuning, each with `measuredBy` the craftsman and the list of what the character does not bring (`keepsOut`), „Zbocze — przełęcz” with its `kit`. No
  rung stands yet. Their data stand in a new file, `src/browser/sim/data/map-rows-orders.ts`, plain data that only `maps.ts` loads: with them `maps.ts`
  (715 lines counted by the rule of size) would pass 800, and Slice 2 keeps such a file out of the fingerprint of the code. `maps.ts` spreads them in and keeps every function that
  composes a map or a name. The comment above `wasteland` no longer says that stone lies on Zbocze alone. Each map has a layout of its own, made only from pictures its kind of place already
  has, with no new drawing: polana of the kind `forest`, rumowisko `slope`, przełęcz `ridge`, wilczy trop `packGround`; and a time of day and a weather
  that no map of its kind has together (taken: forest noon/clear; slope morning/lightSnow, afternoon/overcast, noon/heavySnow; ridge dawn/clear, noon/blizzard,
  night/blizzard; packGround dusk/clear, sunset/fog, night/clear) and, in the forest, one that leaves another free for its rung. Snow falls only at 7 °C or less. The table of
  `guidelines/coding-content-data.md` names the new file. The slice walks its change in the built game: the four maps on the screen Mapy and on
  their pages, with their texts, and the scene of each, on the computer and on the phone. The walk of the orders in play, To do, item 4, and the acceptance criteria is left to
  Slice 13, which sees them with the final numbers of Slice 9. The slice leaves failing: `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`,
  `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs`, which Slice 10 makes pass; `tests/view/catalog-lines.test.mjs`,
  `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/region-strips.test.mjs`,
  `tests/view/strip-lines.test.mjs` and `tests/view/end-window-lines.test.mjs`, which Slice 11 makes pass; `tests/view/scene-frost-contrast.test.mjs`,
  `tests/view/scene-look.test.mjs` and `tests/view/drawings-list.test.mjs`, which Slice 12 makes pass.
  From Slice 2: `map-rows-orders.ts` stays out of the fingerprint only while it holds written literals alone: a `+`, a template literal, a spread, a shared constant, `undefined` or an import other than `import type` turns it back into code, with no message.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-words.ts` ·
  `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-ridge.ts` ·
  `src/browser/sim/data/landscape-pack.ts` · `guidelines/coding-content-data.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:35-69` To do, item 2, to its texts · `.runs/task-cycles/mapy-rzemieslnika/task.md:78-78` To do, item 3 · `.runs/task-cycles/mapy-rzemieslnika/task.md:109-110` To do, item 9 · `.runs/task-cycles/mapy-rzemieslnika/task.md:473-493` Settlements to record · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:47-55` Map data and tests · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `foundations/decisions.md:6273-6317 D-24` · `foundations/decisions.md:10734-10759 D-187` · `foundations/decisions.md:14167-14180 D-314` · `foundations/decisions.md:6869-6884 D-464` · `foundations/decisions.md:6886-6899 D-465` · `foundations/decisions.md:6901-6914 D-466` · `foundations/decisions.md:14785-14796 D-621` · `foundations/decisions.md:14798-14815 D-622` · Foundation entries, rows 1 and 7 ·
  `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:396-405` map-run-layout · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:418-423` order map, glossary ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `src/browser/sim/data/map-defs.ts` · `tests/view/layout-rules.mjs` · `tests/view/scene-landscape.test.mjs:196-310` the rules the layouts of the data keep
- **Model:** strongest — four new layouts are designed by eye within the rules of a layout
- **Risk:** none
- **Checks:** `npm run typecheck`, `npm run build`,
  `npm test --` with each of `tests/sim/order-data.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/view/scene-landscape.test.mjs`,
  `tests/view/maps-record.test.mjs`, `tests/balance/fingerprint.test.mjs`; the walk in the built game
- **Depends on:** Slice 2 · Slice 4 · Foundation entries, rows 1 and 7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-136, the *complies* example of a map whose data name the archetype that measures it — D-136
- Foundation entries, row 7 — 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed — D-466

## Passages your section names, word for word


### task.md:28-34

1. Mapy zamówień korzystają z mechanizmu zadania 14 i niczego w nim nie zmieniają: warunek prosi o sztuki zrobione na tej mapie w tym przejściu (`solving.madeHere`), a rzeczy, których postać nie wniesie, wymienia `keepsOut` (`src/browser/sim/data/maps.ts`). Jak gra liczy te sztuki, zeruje licznik i go pokazuje, mówią D-136, D-131, D-133, D-187 i D-327.
   - Każde zamówienie prosi też o passę, kilka godzin bez utraty zdrowia od zimna i głodu (Q6 b). Mapa jest rozwiązana w minucie, w której passa i zamówienie są spełnione razem. Rana od wilka passy nie zeruje (D-136). Passa startowa: 240 minut na każdej z tych map; to liczba do strojenia.
   - Program wzorcowy nie wnosi gotowych sztuk przedmiotu, o który mapa prosi: „Mam co najmniej” liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy (D-376), więc program skończyłby robotę za wcześnie.
   - Każda z czterech map ma listę rzeczy, których postać nie wniesie na nią ze skrzynki (Q12), a szczebel bierze ją z mapy, z której wyrasta.
     - Stoi na niej cały ich materiał razem z półproduktami: sznury — włókno; toporki — kamień, patyk, sznur, włókno; komplet — włókno; noże — kieł wilka. Jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą; gotowe się nie liczą.
     - Test danych rozwija przepisy rzeczy z zamówienia aż do surowców i sprawdza na tych czterech mapach i ich szczeblach, że na liście stoi każdy składnik. Mapy z zadań 12 i 13 mogą mieć listę niepełną celowo, więc test wymienia mapy, których pilnuje.
   - Test trzyma, że nóż zrobiony na miejscu i rzucony czynnością „Rzuć” z zadania 11 przestaje się liczyć, a licznik spada. Zadanie 14 nie mogło tego sprawdzić, bo „Rzuć” jeszcze nie było.

### task.md:35-69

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

### task.md:78-78

3. Przedmiot z zamówienia jest już w grze i umie go zrobić tylko rzemieślnik: broń, narzędzie, sznur albo ubranie. Mechanizm przyjmuje tylko rzeczy trzymane po egzemplarzu i sznur, więc nosidło, suszona jagoda, opatrunek, okład, szczapa i pochodnia odpadają. Zadanie nie dodaje przedmiotów, umiejętności ani gałęzi.

### task.md:109-110

9. Zapis gry się nie zmienia: znak przy sztuce i liczbę zrobionych sznurów niesie już zadanie 14, a to zadanie dokłada tylko dane map, więc wersji zapisu nie podnosi.
   - Otwarcie mapy gra liczy z listy rozwiązanych map (`canSendMap`, `src/browser/sim/game.ts`), więc kto rozwiązał już Zbocze, ma cztery mapy podstawowe otwarte od razu. Rzemieślnika może wtedy jeszcze nie znać: poznaje go w następnym ręcznym przejściu Zbocza. Opis prośby mówi o tym Mariuszowi.

### task.md:473-493

## Settlements to record

Candidates: 13 shown, 13 accepted — 2026-12-23

Wiersze zachowują numery z dokumentu przyjętego w wersji sha256 310695ff4304, gdzie człowiek przyjął wszystkie 25; doradca dnia dla Mariusza, 2026-12-22: „Z9-PRZYJĘCIE a, zadanie 9 przyjęte w wersji sha256 b481efdf89a4, z 38 ustaleniami.” Wiersze 21–25 doszły 2026-12-23 z uwag przeglądu fundamentu, które przyjął Mariusz, i z Q17 i Q18. Wiersze 1, 3–7, 11–13, 16, 17 i 24 i połowę wiersza 25 wpisało zadanie 14. Tego, co mówią już D-136 i D-438 w brzmieniu z definicji, tabela nie powtarza. Progi 20 i 5 na 100, sześć pomiarów z punktu 2 i trzy z punktu 5 są wartościami jednego cyklu, więc wiersza nie mają.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 2 | Na liście czterech pierwszych zamówień i ich szczebli stoi cały materiał razem z półproduktami; jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą. Wybór człowieka. | data or code: `src/browser/sim/data/maps.ts` | Q12, z *Not chosen* | listę bez sznura albo z krzesiwem |
| 8 | Mapę zamówienia i mapę, która ją otwiera, porównuje się rzemieślnikiem na obu. Wybór człowieka. | sentence of D-448 | Q4 (a), z *Not chosen* | porównanie z wynikiem maga na Zboczu |
| 9 | Zapas z mapy mierzonej tylko innym archetypem niż mag nie wchodzi do pomiaru map maga. Wybór człowieka. | sentence of D-477 i D-468 | Q9 (9.2 a), z *Not chosen* | zapas ze wszystkich map dla obu postaci |
| 10 | Cztery zamówienia — „Las — polana”, „Zbocze — rumowisko”, „Zbocze — przełęcz”, „Las — wilczy trop” — otwiera Zbocze; każde prosi też o passę i ma po jednym szczeblu, o ile wejdzie. Wybór człowieka. | data or code: `src/browser/sim/data/maps.ts` | Q5 (b), Q6 (b), Q10, Q11 (11.4), Q13 (a) i Q16 (a), z *Not chosen* | inne nazwy, łańcuch zamówień albo mapy bez passy |
| 14 | Zamówienie prosi tylko o rzecz, którą umie zrobić sam rzemieślnik; jedzenie, opał i opatrunki odpadają. | data or code: `src/browser/sim/data/maps.ts` | punkt 3 *To do*; Q3 (b) | zamówienie na suszone jagody, które zrobi też mag |
| 15 | Test danych rozwija przepisy rzeczy z zamówienia do surowców i pilnuje listy tylko na mapach, które sam wymienia. | data or code: test danych map | Q12, wskazówka; punkt 1 *To do* | test, który każe zadaniom 12 i 13 zakazać półproduktów |
| 18 | Skill przyrządu balansu mówi, że mapę mierzy archetyp z jej danych, skąd rzemieślnik ma wprawę i zapas, że zamówienia mierzy się bez zaklętych rzeczy i co robią pozostałe tryby. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | punkty 6 i 8 *To do* | pomiar następnej mapy rzemieślnika magiem |
| 19 | Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. | sentence of D-448 i D-477 | Q4 (a) i Q9 (9.1 a); punkt 6 *To do* | program maga z „Otul” jako najlepszy program rzemieślnika na Zboczu |
| 20 | Kamień na krzesiwo jest jedyną rzeczą, którą przyrząd daje postaci z góry. | sentence of D-477 i D-468, *Rationale* | D-438 w definicji; punkt 6 *To do* | sprzeczność z zasadą, że zapas pochodzi tylko z przejść |
| 21 | Mapa jest trudniejsza od mapy, która ją otwiera, przy dowolnej różnicy w pomiarze 500 przejść, bez progu. Wybór człowieka. | sentence of D-448 | przegląd fundamentu, F-31, wariant b; nie wybrano: a) próg nie wyższy niż 6 przejść | różnicę 1–3 przejść jako obalony warunek i krótszą linię map |
| 22 | Parę map z różnicą mniejszą niż 20 przejść na 500 mierzy się drugi raz na ziarnach 501–1000, a opis prośby podaje obie liczby; o wyniku decydują ziarna 1–500. Wybór człowieka. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | Q17 (a), z *Not chosen* | drugi pomiar tylko w tym cyklu albo jako warunek, który blokuje mapę |
| 23 | Opis prośby mówi, gdy przewaga mapy stojącej już w grze spadła co najmniej o połowę, a przy przewadze mniejszej niż 20 dodaje, że to może być przypadek. Wybór człowieka. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | Q18 (a), z *Not chosen* | milczenie, bo pomiar dalej mówi „yes” |
| 25 | Test trzyma, że porównanie map bierze wprawę mapy otwierającej, a nie większą wprawę samej mapy. | data or code: `tests/balance/progression.test.mjs` | uwaga loop2#184-1; punkt 13 *To do* | że wystarczą dzisiejsze testy |

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
