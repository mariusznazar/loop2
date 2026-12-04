# Handoff — executor of slice 30 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `c9a49db0`; the head now: `c9a49db001620212c2a3acdc95f1d5e220cf2744`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 30 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 30 — Every map measured after the change, and the material of the request

- **Goal:** The balance instrument's mode `progression` measures every map of the game after the change, on its default seeds 1–500, with every reference program (`npm run --silent balance -- progression --out .runs/<the slice's directory>/progression.md`, about 4.5 minutes or more), and its tables, with no content of a program, stand in `.runs/task-cycles/katalog-przedmiotow/request-material.md`, a file outside `reports/`. Where a map can no longer be solved with what the maps before it gave (D-438) or is no longer harder than the map that opens it (D-448), the slice changes first the numbers of the items of this change (task points 2 and 8 — the loot itself is fixed), then, where that is not enough, the free numbers of that map, Las — wataha first, by the smallest change, measuring again each time, and names each change; where that is not enough either, or the map is Skraj lasu, Las or Las — głębiej, it stops and reports, for the orchestrator to open a blocked request and ask the human. Where the best program solves one seed of Las — matecznik, it reports that for the human and changes nothing of D-438. The same file holds, for each of the eighteen items, what it gives and what it costs, read from the data (its numbers, its recipe and minutes, where it lies or what leaves it), the three forms of its name, the words of the entry of the loot of Slice 25 quoted, and the result of a search of `src/browser/sim/data/` for tutorial hints (task point 12; none stood at the base). A change of numbers keeps the gains Slices 14, 17, 21, 22 and 23 test (Foundation entries row 9).
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/maps.ts`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-balance/SKILL.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:41-41` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:50-51` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:91-97` Questions to settle · Foundation entries, row 9 · `foundations/decisions.md:6233-6283` D-438, D-448, D-449 · `foundations/decisions.md:12952-12983` D-427, D-428 · `foundations/invariants.md:1438-1467` instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability · `foundations/invariants.md:1358-1367` first-map-balance · `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:128-138` balance-tools
- **Model:** same — it judges a measurement and, where a map fails, which number to change
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression --out .runs/<the slice's directory>/progression.md` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/sim/catalog-food-fire.test.mjs` · `npm test -- tests/sim/catalog-loot-weapons.test.mjs` · `npm test -- tests/sim/catalog-wearables.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/balance/agreement.test.mjs`
- **Depends on:** Slice 29

Rows of the task's *Settlements to record* that the section above names:
- row 9 — „Szybki posiłek” i „Szybka ręka” działają na każdy cel swojej czynności: „Szybki posiłek” na „Zjedz” z każdym jedzeniem, a „Szybka ręka” na „Zapal — ognisko” i na „Zapal” z każdą rzeczą do zapalenia.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 9. What each item of the catalog gives over what the game gave in its role without it: dried berries satiety per piece of the backpack against the berry; mushrooms the minutes of eating against the berry; firewood minutes of burning per piece of the backpack against the stick; the torch minutes of burning and warmth against the stick; the poultice healing against the bandage; the stone knife slower wear against the club; the spear damage against the club; the fang knife its numbers against the stone knife; each piece of clothing slower cooling against the body without it, the leather tunic also against the fibre one and the fur tunic also against the leather one; the shield the damage of a blow against a second hand without it; the numbers themselves free | decision (new) | task point 2 and Q3 (a) — beyond the rows of *Settlements to record*, recorded in this cycle (orchestrator's answer); Choice C19 | Slices 14, 17, 21, 22, 23 (the tests of the gains) |
  - written as: D-478 (new)

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:41-41` To do

2. Liczby każdego nowego przedmiotu — sytość, minuty palenia i ciepło, leczenie, obrażenia, wytrzymałość (u odzieży w minutach noszenia, u tarczy w przyjętych ciosach, punkt 7), przepisy z minutami — ustala cykl jako wstępne, tak że skutek każdego przedmiotu jest zyskiem wobec tego, co gra dawała bez niego (pytanie Q3); testy symulacji sprawdzają ten skutek, a opis prośby o scalenie wypisuje przy każdym przedmiocie, co daje i co kosztuje. Zysk mierzy się cechą, którą nazywa linia przedmiotu w punkcie 1, wobec tego, co gra dawała w tej roli bez niego: suszone jagody — sytość na miejsce w plecaku wobec jagody; grzyby — czas jedzenia wobec jagody („je się je krócej”); szczapy — minuty palenia na miejsce w plecaku wobec patyka; pochodnia — minuty palenia i ciepło wobec patyka; okład — leczenie wobec opatrunku; kamienny nóż — wolniejsze zużycie wobec tłuka; włócznia — obrażenia wobec tłuka; nóż z kła — liczby wobec kamiennego noża; odzież — wolniejsze wychładzanie wobec ciała bez niej, kaftan ze skóry także wobec kaftana z włókna, a kaftan z futra także wobec kaftana ze skóry; tarcza — obrażenia od ciosu wobec ręki bez tarczy. Jak sumują się kawałki odzieży i czy tarcza zdejmuje stałą liczbę, czy część ciosu, to liczby tego punktu. Próg naprawy włóczni nie jest liczbą tego punktu: włócznia ma ten sam próg co tłuk, 10 straconych ciosów (punkt 6).

### `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do

8. Pobita napaść zostawia łup, który przychodzi sam, przy pobiciu, bez nowej czynności (pytanie Q1), i trafia do plecaka: z każdego pobitego wilka 1 skóra i 1 kieł, z pobitego niedźwiedzia 1 futro, zawsze; czego plecak nie zmieści (D-64), przepada, tak jak przepada to, czego nie zmieści skrzynka (D-460); kronika podaje łup i to, co przepadło, własnym wpisem, tak jak podaje uzupełnienie pustej ręki (D-340) (pytanie Q8). Słowa tego wpisu wybiera cykl wzorem wpisu uzupełnienia z D-340 — bez nazwy wykonawcy — a opis prośby o scalenie je cytuje. Programy wzorcowe łupu nie przerabiają, więc gdy pomiar z punktu 11 pokaże mapę, która przez łup przestaje się rozwiązywać, żadna liczba łupu tego nie naprawi: cykl zmienia wtedy wolne liczby mapy, najpierw watahy, a gdy to nie wystarcza, zatrzymuje się i pyta Mariusza (pytania Q8 i Q6).

### `.runs/task-cycles/katalog-przedmiotow/task.md:50-51` To do

11. Po zmianie cykl mierzy trybem `progression` przyrządu balansu wszystkie mapy gry i pokazuje wynik w opisie prośby o scalenie jako tabelę bez treści programów. Gdy któraś mapa przestanie dawać się rozwiązać tym, co dały mapy przed nią, albo być trudniejsza od mapy, która ją otwiera (D-438, D-448), cykl zmienia najpierw liczby nowych przedmiotów tego zadania, a gdy to nie wystarcza — liczby tej mapy, których nie trzyma żadna decyzja, najmniejszą zmianą, i mówi o tym w opisie; gdy i to nie wystarcza, zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza. Gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, cykl mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438 (pytanie Q6).
12. Gdy w produkcie stoją już podpowiedzi samouczka (zadanie 22 planu), cykl poprawia w danych gry treść każdej podpowiedzi, która podaje jako fakt gry coś, co przedmioty tego zadania zmieniają, tak żeby po zmianie dalej mówiła prawdę o grze, najmniejszą zmianą słów; opis prośby o scalenie cytuje każdą taką podpowiedź przed zmianą i po niej. Cykl sprawdza tekst, który stoi w danych gry, nie propozycję. Najbliżej przedmiotów tego zadania stoją podpowiedzi przyjęte w zadaniu 22 (`.runs/project-refinement/samouczek.md`, pytanie Q1, wiersze 6 i 7; Mariusz 2026-11-29: „35 a, wszystkie linie bez poprawek”): przy marznięciu „Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.” i przy odkryciu ogniska „Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.” W tym brzmieniu obie zostają prawdą przy nowym opale, nowej rzeczy do zapalenia i odzieży, która spowalnia wychładzanie, bo mówią „na przykład” i odsyłają do ceny w panelu reguły. Przywrócona podpowiedź 7 staje też w oknie reguły, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska, „jakkolwiek nazywa się jej cel” (zadanie 22, `.runs/project-refinement/samouczek.md` Q8 b; Mariusz 2026-11-29, drugi pakiet: „15 b”): gdy ten warunek stoi już w produkcie, cykl przenosi go z „Zasil — ognisko” na przepisaną czynność „Zasil” z każdym jej celem. Gdy zadanie 22 nie jest jeszcze scalone, ten punkt niczego nie zmienia.

### `.runs/task-cycles/katalog-przedmiotow/task.md:91-97` Questions to settle

- Q6. Co robi cykl z mapami, które już są w grze: czy mierzy je po zmianie przyrządem balansu i co zmienia, gdy któraś przestanie dawać się rozwiązać albo być trudniejsza od mapy, która ją otwiera? Pytanie zadano raz dla zadań 9, 10, 11 i 12 jako pytanie kanoniczne `.runs/project-refinement/kamien-i-tluk.md` Q7.
  - Answer: droga a dla wszystkich czterech zadań, „jak przy stopniach w zadaniu 4: najpierw nowe liczby zadania, potem wolne liczby mapy, na końcu zablokowana prośba” — cykl mierzy po zmianie trybem `progression` wszystkie mapy gry i pokazuje tabele bez treści programów w opisie prośby o scalenie; gdy któraś mapa straci kolejność albo rozwiązywalność, zmienia najpierw liczby nowych przedmiotów tego zadania, a gdy to nie wystarcza — liczby tej mapy, których nie trzyma żadna decyzja, najmniejszą zmianą, i mówi o tym w opisie; gdy i to nie wystarcza — bo mapa, która traci, to Skraj lasu, Las albo Las — głębiej, albo żadna zmiana wolnych liczb nie pomaga — zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza; gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438. Droga obejmuje samą kolejność i rozwiązywalność: Mariusz odpowiedział na wspólne pytanie trzech nowych ścian (`.runs/project-refinement/mapy-maga.md` Q6) „D-449 bez zmian i bez strojenia liczb pod porównanie”, więc porównanie z rzeczą i bez niej nie jest wymaganiem gry i ta część pytania odpadła. Słaby punkt, który pytanie podało: „cykl sam wybiera, którą liczbę ruszyć — gracz dostaje stopnie, watahę albo jar z innymi liczbami, niż przyjęło zadanie, które je wniosło, a widzisz to dopiero w opisie prośby”. Koszt: pełny pomiar (około 4,5 minuty), może kilka; cofnięcie tanie. Część rozstrzyga cytat z fundamentu: kolejność i rozwiązywalność wiążą każdą mapę w grze, a liczby trzech pierwszych map zostają — D-449: „A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map, the order of maps that the decision on how a map may differ from the map that opens it gives and the solving that D-438 gives included.”; D-448, drugi akapit: „A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it.”; D-438, pierwszy akapit: „[…] each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.”; D-398 i D-388: „These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.”; Skraj lasu pilnuje dodatkowo test niezmiennika `first-map-balance`.
  - Not chosen:
    - b) jak a, ale cykl zmienia tylko nowe liczby swojego zadania, a map nie rusza; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie o scalenie — „możliwa dodatkowa runda pytań w cyklu”; cofnięcie tanie.
    - c) cykl nie mierzy map, które już są w grze; pilnują ich tylko testy, które dziś stoją — „D-448 i D-438 wiążą każdą mapę w grze […] — nic nie pokaże, że któraś mapa przestała je spełniać; mapa za Lasem — głębiej wejdzie tak do gry i wyjdzie to dopiero przy następnym pomiarze”; cofnięcie zerowe.
    - d) tylko dla zadania 9: patyk się nie zużywa — tego zadania nie dotyczyła.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, pakiet rundy, część 3, pozycja 26 (`katalog-przedmiotow.md`, tura 18): „26 a dla wszystkich czterech zadań (jak przy stopniach w zadaniu 4: najpierw nowe liczby zadania, potem wolne liczby mapy, na końcu zablokowana prośba)”; część 1, pozycja 5 (tura 16): „5 — wariant spoza listy: D-449 bez zmian i bez strojenia liczb pod porównanie. […]”; cytaty: `foundations/decisions.md` przy 71cb1f1c (sha256 d200a20685e0), D-449 pierwszy akapit, D-448 drugi akapit, D-438 pierwszy akapit, D-398 i D-388 pierwszy akapit; `foundations/invariants.md` przy 71cb1f1c, `first-map-balance`.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-438: `foundations/decisions.md:6233-6250`
- D-448: `foundations/decisions.md:6252-6267`
- D-449: `foundations/decisions.md:6269-6282`
- D-427: `foundations/decisions.md:13175-13188`
- D-428: `foundations/decisions.md:13190-13205`
- instrument-game-agreement: `foundations/invariants.md:1438-1446`
- balance-instrument-file-writes: `foundations/invariants.md:1448-1456`
- balance-instrument-repeatability: `foundations/invariants.md:1458-1466`
- first-map-balance: `foundations/invariants.md:1358-1366`
- simulation: `foundations/part_map.md:34-65`
- balance-tools: `foundations/part_map.md:128-138`
- D-478 (written for row 9): `foundations/decisions.md:13804-13848`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `.claude/skills/loop2-balance/SKILL.md` (whole)

## State at the dispatch

- Every item, rule and screen of the catalog is made (slices 1–29). What remains after you: three tests of the gear and of the lists in the simulation, three view test files, and the formatting of nine test files; four of those test files fail Prettier today.
- Run the measurement in the foreground, with the longest time limit your tool gives; this computer is short of memory, and a background run may be stopped. Where the measurement takes longer than one call allows, split it by the instrument's own flags without changing its seeds or programs, and say how.
- The tables go into `.runs/task-cycles/katalog-przedmiotow/request-material.md`, with no content of any program.
- Where your section says to stop and report, return with that and change nothing further.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-30/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-30-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
