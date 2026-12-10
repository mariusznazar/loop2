# Handoff: executor of slice 5

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-5/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 5 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step (D-492 to D-498, the term `tier`) and slices 1-4 (tiers and thresholds, cheaper spells, six branches outside combat, „Parowanie” and „Podcięcie” with the waiting reduction and its source; head `85e488d9`).
- „Kontra” is in D-498, „Zwinny odskok” (one rank at price 2) in D-379, the thresholds of „Unik przed ciosem” in D-495, the condition of the shield in D-144.
- Your computation of the numbers (task, *To do* 14) is part of what the request shows the human: keep the script and its output in `.runs/task-cycles/specjalizacja-w-drzewach/reports/` as `executor-5-computation.mjs` and `executor-5-computation.txt`, and give in your report the table, the command and a few lines in Polish saying what the table shows, for the request's description.
- Your Change alters what a user sees: walk it, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state as `.claude/skills/loop2-play/SKILL.md`, section „Compose a game state”, gives. An earlier walk's composed character froze before the wolf came: compose a state in which a fight comes early (a warm character, a map and a tile where the wolf is near).

## Your section of the plan (word for word)

### Slice 5 — „Kontra”, the new numbers of „Zwinny odskok” and the computation of their numbers

- **Goal:** „Kontra” stands in the data (id `counter`) with a new kind of effect `dodgeDamage`, and
  „Zwinny odskok” has one rank, as Choice „numbers of Kontra” gives, copied: „„Zwinny odskok” one rank at
  price 2; „Kontra” two ranks at prices 2 and 2, from level 4, 2 damage for each rank; thresholds of „Unik
  przed ciosem” 4, 15, 35, 65”. „Odskocz” with a bought „Kontra” also takes that damage from the creature
  at the moment of the dodge, only where the character holds no shield in the second hand then, read as
  `shieldReduction` of `src/browser/sim/worn.ts` reads it; the damage ends a fight as a blow does, wears
  no weapon, gives no practice beyond today's and counts in the damage a judging remembers. The
  description of the branch states the condition of the shield. The three profiles of players buy „Zwinny
  odskok” once. Written first: the new `tests/sim/counter.test.mjs`; it also holds the test of To do 3,
  that in every tree of the data the points of all thresholds are fewer than the cost of the whole tree.
  Then run the computation of To do 14 with the game's own `resolveCombat`, by a script kept under
  `.runs/` (in your reports directory), never a test of the repository: for every creature of the data
  and every number of ranks the „Odskocz” side can buy, the condition of *Acceptance criteria*. Put the
  table (creature × ranks × weapon, health lost on both sides) and the command into your report. Where the
  condition fails with the numbers above, change nothing further, and report the computation and the
  numbers that would hold within To do 14, so that the entry is rewritten first. Walk in the running
  game: „Kontra” and „Zwinny odskok” on Postać and Wiedza, and a fight with „Odskocz” in which the
  creature loses health; the words of that turn in the paragraph of the encounter are Slice 6.
  The table of tiers in `tests/sim/tiers.test.mjs` gains your branch.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/combat.ts` · `tests/sim/counter.test.mjs` ·
  `tests/sim/combat-spells.test.mjs` · `tests/sim/shield.test.mjs` · `tests/sim/skills.test.mjs` ·
  `tests/view/character-skills.test.mjs` · `balance/players/edge-daily-best.json` ·
  `balance/players/edge-daily-decent.json` · `balance/players/edge-daily-decent-stock.json`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:56-60` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-96` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:107-113` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:117-117` Acceptance criteria ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-226` Context ·
  Foundation entries, row 5 · Foundation entries, row 6 · `foundations/decisions.md:7129-7183` D-140 ·
  `foundations/decisions.md:7264-7321` D-144 · `foundations/decisions.md:7391-7415` D-146 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `src/browser/sim/worn.ts` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/items.ts` ·
  `tests/sim/skills.test.mjs:1-95` · `tests/sim/skills.test.mjs:600-660` ·
  `.claude/skills/loop2-play/SKILL.md` ·
  `foundations/decisions.md:7322-7390` D-145
- **Model:** same — it settles by computation numbers that bind the foundation's entry and the balance, across data, the fight and the players' profiles
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/counter.test.mjs` first · `npm test -- tests/sim/counter.test.mjs` ·
  `npm test -- tests/sim/weakening.test.mjs` · `npm test -- tests/sim/combat.test.mjs` ·
  `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/shield.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/judging.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/balance/campaign.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, row 5 · Foundation entries, row 6

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498
- row 14 — „Uderz” z kupionym „Parowaniem” i „Kopnij” z kupionym „Podcięciem” ustawiają osłabienie następnego ciosu stworzenia, które nie daje wprawy Uniku, a „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu obrażenia. — entry: D-144
- row 16 — „Kontra” działa tylko u postaci bez tarczy w drugiej ręce: z tarczą „Odskocz” nie zadaje obrażeń, a gracz wybiera między tarczą a „Kontrą”. — entry: D-144

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-140: `foundations/decisions.md:7137-7191`
- D-144: `foundations/decisions.md:7272-7331`
- D-146: `foundations/decisions.md:7401-7425`
- D-379: `foundations/decisions.md:7992-8054`
- D-145: `foundations/decisions.md:7332-7400`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)
- Foundation entries, row 6: D-144 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:56-60`

   - **Unik przed ciosem** — progi 4, 15; 35, 65 → 4 punkty, drzewo 6 → 67 %.
     - od poziomu 1: „Zwinny odskok” (dziś, ze zmianą: dziś dwa stopnie po 1 punkcie, po zmianie jeden stopień) — cena 2 — unik zdejmuje 1 obrażenie więcej z kolejnego ciosu; przy cenie 2 punktów starcza na niego od poziomu 3 (15 wprawy), dziś od poziomu 2 (4 wprawy).
     - od poziomu 4 (35 wprawy): „Kontra” (nowa) — ceny 2, 2 — „Odskocz” postaci bez tarczy w drugiej ręce zadaje też stworzeniu 2 obrażenia na stopień (Q13 b); opis „Odskok bez tarczy rani stworzenie”; podgląd „0 → 2 obrażenia”; rodzaj skutku „obrażenia przy odskoku”.
     - Wszystkie 4 punkty da się wydać przy każdym wyborze: „Zwinny odskok” z jednym stopniem „Kontry” albo dwa stopnie „Kontry”; postać kupuje w tym drzewie najwyżej 2 stopnie.
     - Liczby „Zwinnego odskoku” i „Kontry” wyżej to punkt wyjścia, przykład drogi b z Q14, przy którym warunek z *Acceptance criteria* trzyma się w modelu walki przy 1 do 5 obrażeniach „Kontry” na stopień (*Context*); przyjęte w Q11 liczby — „Zwinny odskok” w dwóch stopniach po 1 punkcie — warunku nie spełniały. Cykl dobiera je według punktu 14 i może zmienić obrażenia „Kontry” na stopień, ceny i liczbę stopni obu gałęzi i nowe progi Uniku (35 i 65), a podstawy „Odskocz” (5 obrażeń, D-144) nie zmienia (Q14 b).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-96`

     - „obrażenia przy odskoku”: „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu liczbę gałęzi obrażeń za każdy kupiony stopień (11.3 a), w chwili odskoku; te obrażenia mogą skończyć walkę jak cios (D-146), nie zużywają broni (D-145: „with each strike it deals”), nie dają wprawy poza tą, którą „Odskocz” daje dziś, i liczą się w obrażeniach zadanych stworzeniu, które zapamiętuje ocena. Akapit walki (D-147: „each action and its outcome in order”) pisze po „Odskocz” z „Kontrą” zdrowie stworzenia, jak po ciosie — „Mag odskakuje: wilk 20/24” — a bez „Kontry” zostaje „Mag odskakuje” (`characterTurnWords` w `src/browser/view/combat-line.ts`, z testem w `tests/view/combat-line.test.mjs`); gdy obrażenia „Kontry” kończą walkę, po nich stoi wynik walki, jak po ciosie, który ją kończy: „Mag odskakuje: wilk 0/24 · Wilk pokonany.”. Komentarz pola `damage` w `src/browser/sim/types.ts` („0 for one that deals none, „Odskocz”, „Ucisk” and „Załóż””) mówi, że „Odskocz” z kupioną „Kontrą” zadaje obrażenia. „Kontra” rani tylko wtedy, gdy postać nie ma tarczy w drugiej ręce w chwili odskoku (Q13 b) — tarczę czyta się tak, jak czyta ją dziś `shieldReduction` w `src/browser/sim/worn.ts`: tarcza w plecaku się nie liczy, a tarcza, która pękła wcześniej w tej walce, nie stoi już w drugiej ręce; z tarczą „Odskocz” działa jak dziś, bez obrażeń, a akapit walki pisze „Mag odskakuje”. Warunek stoi w opisie gałęzi, którą gracz czyta na ekranach Postać i Wiedza.
     - Podglądy nowych gałęzi walki odmieniają jednostkę po wartości, jak każda jednostka, która się odmienia (D-199): „Kontra” bierze formy obrażeń, które gra już ma (`DAMAGE_UNIT` w `src/browser/sim/data/skills.ts`), a „Parowanie” i „Podcięcie” — trzy formy z „mniej” („1 obrażenie mniej”, „2 obrażenia mniej”, „5 obrażeń mniej”). Linię „Zwinnego odskoku”, którą trzyma `tests/view/character-skills.test.mjs` („Zwinny odskok 0/2 — Większa redukcja obrażeń kolejnego ciosu · teraz 5 obrażeń → po kupnie 6 obrażeń · cena 1”), zmieniają liczba stopni i cena tej gałęzi — przy punkcie wyjścia „0/1” i „cena 2” — a „teraz → po kupnie” tylko podstawa albo krok jego podglądu. Testy, które dają postaci dwa stopnie „Zwinnego odskoku” (`tests/sim/combat-spells.test.mjs`, `tests/sim/shield.test.mjs`, `tests/sim/skills.test.mjs`), cykl zmienia razem z liczbą stopni tej gałęzi.
2. Każda gałąź każdego drzewa gry, także „Wytwarzania prostych narzędzi”, stoi w rzędzie, który ma poziom umiejętności „od poziomu {n}”; gra odmawia kupna stopnia gałęzi, której rząd stoi wyżej niż poziom umiejętności postaci, tak jak odmawia kupna bez punktów, a poziom bierze się z wprawy, nie z wydanych punktów, więc cofnięcie stopnia nigdy nie zamyka innej gałęzi (Q1). Przyrząd balansu kupuje postaci budowanej dla mapy gałęzie przez tę samą funkcję gry, więc reguła działa w pomiarze bez zmiany przyrządu. W danych gałęzie każdego drzewa stoją rzędami od najniższego, a w rzędzie w dzisiejszej kolejności, z nową gałęzią za dzisiejszymi; ekrany Postać i Wiedza i przyrząd czytają gałęzie w tej kolejności, a z dzisiejszych przesuwa się tylko „Ucisk” przed „Szybkie gojenie”, co nie zmienia zakupów przyrządu (żaden program wzorcowy nie potrzebuje dwóch gałęzi „Opatrywania”). Gałąź, która działa na czynność innej gałęzi tego drzewa — „Tańsza zawierucha” na „Zawieruchę”, „Trwała otulina” przy „Drugiej skórze” — da się kupić bez tamtej, jak każdą gałąź jej rzędu: „Kup” jest czynny, podgląd bierze się z danych, a kupiony stopień nic nie daje, dopóki postać nie ma tamtej gałęzi.
3. W każdym drzewie gry punkty ze wszystkich jego poziomów kupują mniej niż całe drzewo (wpis rzutowany „Do the points of a character skill buy its whole tree?”), także w drzewie, którego zadanie nie pogłębia; test sprawdza to dla każdego drzewa w danych gry, więc drzewo dołożone później przez zadania 5, 7, 8 i 9 spełnia regułę albo test pada.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:107-113`

14. Liczby „Kontry” i „Zwinnego odskoku” cykl dobiera rachunkiem walki tak, żeby trzymał się warunek z *Acceptance criteria* — liczby z punktu 1 są punktem wyjścia — i pokazuje ten rachunek w opisie prośby o scalenie (Q11, wymaganie człowieka dopisane po 11.3 a). Rachunek liczy walkę według reguł gry, nie pomiarem przyrządu balansu, który do tych gałęzi nie dochodzi (punkt 12): skrypt poza plikami, które śledzi git (w `.runs/`), wywołuje kod walki gry (`resolveCombat` w `src/browser/sim/combat.ts`) dla każdego stworzenia z danych gry (`src/browser/sim/data/creatures.ts`), przy pełnym zdrowiu postaci, i dla każdej liczby stopni od 1 do największej, jaką strona „Odskocz” kupi punktami drzewa Uniku.
    - Strona „Odskocz” to program „Zawsze → Odskocz” z układem stopni „Zwinnego odskoku” i „Kontry”, na jaki starcza punktów, który traci najmniej zdrowia. Strona broni to program „Zawsze → Uderz — {broń}” z tą samą liczbą stopni, w dowolnym podziale między „Mocniejszy cios” i „Parowanie”, bez względu na ich cenę; bogatszy program z bronią tylko obniża swoją stratę, więc porównanie z samym „Uderz” jest ostrzejsze, a „Rozbłysk”, leczenie i czary nie stoją po żadnej stronie. Broń liczy się obrażeniami z danych gry (`src/browser/sim/data/items.ts`).
    - Sam „Odskocz” porównuje się z najlepszą bronią gry: dla każdego stworzenia i każdej liczby stopni ta broń z danych gry, z którą program traci najmniej. Remis łamie warunek: sam „Odskocz” musi stracić więcej zdrowia niż ona (Q12 a′). Stworzenie, którego żaden program z bronią nie pokonuje, a sam „Odskocz” pokonuje, łamie warunek.
    - Obie strony liczy się bez tarczy w drugiej ręce. Z tarczą „Kontra” nie działa (Q13 b), więc sam „Odskocz” nie pokonuje żadnego stworzenia, a tarcza po stronie broni tylko obniża jej stratę; rachunek bez tarczy jest więc najostrzejszy.
    - Opis prośby pokazuje tabelę: stworzenie × liczba stopni × broń, strata zdrowia obu stron; liczby, które cykl dobrał, stoją w części opisu o decyzjach człowieka, a przyjmuje je scalenie (WAY-287). Rachunek powtarza się po ostatniej zmianie liczb „Walki bronią jednoręczną”, „Unik przed ciosem” albo stworzeń w cyklu.
    - Cykl może zmienić obrażenia „Kontry” na stopień, ceny i liczbę stopni „Kontry” i „Zwinnego odskoku” i nowe progi Uniku (35 i 65), tak żeby punkty ze wszystkich poziomów kupowały od 63 do 71 % drzewa (Q2); dzisiejszych progów Uniku (4 i 15) i podstawy „Odskocz” (5 obrażeń, D-144) nie zmienia (Q14 b). Trzy profile graczy przyrządu balansu (`balance/players/edge-daily-best.json`, `edge-daily-decent.json`, `edge-daily-decent-stock.json`) kupują dziś „Zwinny odskok” dwa razy; cykl zmienia ich zakupy na stopnie, które gałąź ma po zmianie, a pełny pomiar z punktu 12 pokazuje skutek. Gdy żadne liczby, które cykl może zmienić, nie spełniają warunku, cykl zatrzymuje się w zablokowanej prośbie z rachunkiem i pyta człowieka, tak jak przy porażce pomiaru (punkt 12, Q9).
    - Rachunek nie zostaje w repozytorium jako test, a warunek nie trafia do fundamentu: to miarka liczb „Kontry” w tym cyklu, a jej wynik stoi w opisie prośby o scalenie (wiersz 15 *Settlements to record* odrzucony przez człowieka; *Acceptance criteria*).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:117-117`

- Program złożony z samego „Odskocz” nie pokonuje żadnego stworzenia taniej — z mniejszą stratą zdrowia — niż najlepszy program z bronią przy tej samej liczbie wykupionych stopni (Q11, słowa człowieka). „Najlepszy program z bronią” to program z tą bronią gry, z którą traci najmniej, a remis też łamie warunek (Q12 a′); obie strony liczy się bez tarczy, bo z tarczą w drugiej ręce „Kontra” nie działa (Q13 b); sposób sprawdzenia — punkt 14. Warunek wiąże tylko cykl tego zadania; nie trafia do fundamentu ani do testów repozytorium (wiersz 15 odrzucony, słowa człowieka: „kryterium to moja doraźna miarka dla liczb Kontry w tym cyklu, nie zasada gry — stały wpis z testem dla każdego stworzenia i broni związałby przyszłe zadania walki (np. 7) regułą, której Mariusz nie ustanawiał, a szczegółowość fundamentu rosłaby z każdym stworzeniem. Wynik rachunku zostaje w opisie PR-a.”).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-226`

- Wprawę „Unik przed ciosem” daje dziś każdy cios stworzenia zmniejszony czekającym osłabieniem, niezależnie od tego, co je ustawiło: `const dodged = Math.min(fight.pendingReduction, creature.strikeDamage) > 0;` i `practice: dodged ? practiced(fight.practice, "dodge") : fight.practice` (`src/browser/sim/combat.ts`, przy 432adf8d); cios zeruje czekające osłabienie, ale unik stworzenia i tura, którą stworzenie traci przez „Zawieruchę”, zostawiają je czekające, więc przed jednym ciosem mogą stanąć dwie czynności, które ustawiają osłabienie — wtedy działa reguła jednego osłabienia z punktu 1 *To do*. Stworzenia mają dziś ciosy po 7, 8 i 12 obrażeń i 24, 36 i 70 zdrowia, a wilk przy zdrowiu poniżej 8 odskakuje zamiast uderzyć (`src/browser/sim/data/creatures.ts`); postać zaczyna ze 100 zdrowia (`src/browser/sim/data/balance.ts`).
- Rachunek „Kontry” przy liczbach przyjętych w Q11 — „Zwinny odskok” w dwóch stopniach po 1 punkcie, „Kontra” w dwóch po 2, 2 obrażenia na stopień — nie pomiar (krytyka listy decyzji, sprawdzony na liczbach stworzeń): przy 65 wprawy Uniku postać ma 4 punkty; „Zwinny odskok” ×2 i „Kontra” ×1 (3 stopnie) dają „Odskocz”, który zdejmuje 7 obrażeń, cały cios wilka, i zadaje 2. Program „Zawsze → Odskocz” pokonuje wtedy wilka w 12 turach, tracąc tylko jego pierwszy cios (7 zdrowia), bez broni i bez energii natury; lisa w 18 turach za około 25 zdrowia; niedźwiedzia nie. Dziś ten sam program nie rani wilka wcale, a walka trwa stałą liczbę minut gry, niezależnie od liczby tur (D-140). Ten rachunek jest powodem wymagania człowieka z punktu 14.
- Ten sam rachunek dla programu z bronią przy 3 stopniach „Mocniejszego ciosu” (+6 obrażeń), na wilku, który uderza pierwszy: „Zawsze → Uderz — kij” (kij 6 obrażeń) bije za 12 i pokonuje wilka w dwóch turach, tracąc 14 zdrowia; „Uderz — włócznia” (14 obrażeń) bije za 20, a wilk z 4 zdrowia odskakuje zamiast uderzyć, więc program traci 7 — tyle co sam „Odskocz” przy liczbach przyjętych w Q11, czyli remis, który według Q12 a′ łamie warunek z *Acceptance criteria*. Liczby broni (kij 6, tłuk 12, kamienny nóż 8, włócznia 14, nóż z kła 10, a wytwarzane sztuki z losowaną premią obrażeń) stoją w `src/browser/sim/data/items.ts`, wilk przy zdrowiu poniżej 8 odskakuje (`src/browser/sim/data/creatures.ts`), walka ma limit 40 tur (`BALANCE.combatTurns`, `src/browser/sim/data/balance.ts`), a stworzenie działa w turze pierwsze, chyba że postać ma „Rozbłysk” (`resolveCombat` i `combatTurn` w `src/browser/sim/combat.ts`) — przy 432adf8d.
- Rachunek obu stron w modelu walki zgodnym z kodem walki gry przy 432adf8d we wszystkich przypadkach, które gra dziś ma (krytyka drugiej listy decyzji, `.runs/decisions-list/specjalizacja-w-drzewach.md`, *Critique 2*; nie pomiar), strata zdrowia, bez tarczy; strona broni dzieli stopnie między „Mocniejszy cios” i „Parowanie” w podziale, który traci najmniej, więc kij traci tu przy 3 stopniach na wilku 12, a nie 14 jak wyżej. Model liczy tylko „Uderz” i „Odskocz” i nie liczy zużycia tarczy.
  - Przy liczbach przyjętych w Q11, 2 obrażenia „Kontry” na stopień: przy 1 stopniu sam „Odskocz” traci na wilku 23, najlepsza broń 12, kij 17; przy 2 stopniach 15 wobec 7 i 13; przy 3 stopniach 7 wobec włóczni i tłuka 7, noży 10 i kija 12; na lisie przy 3 stopniach 25 wobec 14 i 24; z niedźwiedziem sam „Odskocz” ginie. Remis z włócznią na wilku przy 3 stopniach zostaje przy każdych obrażeniach „Kontry” od 1 do 6, bo sam „Odskocz” nie traci nigdy mniej niż pierwsze ugryzienie (7), więc te liczby warunku z Q12 a′ nie spełniają.
  - Przy punkcie wyjścia z punktu 1 („Zwinny odskok” jeden stopień za 2, „Kontra” dwa stopnie po 2) postać kupuje najwyżej 2 stopnie. Przy 2 obrażeniach „Kontry” na stopień sam „Odskocz” traci na wilku 23 przy 1 stopniu i 15 przy 2 (najlepsza broń 12 i 7, kij 17 i 13), na lisie 59 i 32 (najlepsza broń 20 i 16), a z niedźwiedziem nie wygrywa. Przy 5 traci na wilku 13 i 9, na lisie 29 i 17, a niedźwiedzia przy 2 stopniach pokonuje za 54 (włócznia 44, kij 84). Warunek trzyma się przy 1 do 5 obrażeniach na stopień; przy 6 nie (wilk, 1 stopień: 11 wobec 12; lis, 2 stopnie: 14 wobec 16).
  - Przebiegi: `refiner37.mjs` i `refiner37.txt` (agent doprecyzowujący, na modelu krytyki `kontra_model2.mjs`, sprawdzonym `kontra_validate.mjs` — „mismatches 0”), poza repozytorium; cykl liczy od nowa kodem walki gry (punkt 14).
- Tarcza ze skóry w drugiej ręce zdejmuje z każdego ciosu stworzenia 2 obrażenia, a wytworzona przez postać na wyższym poziomie więcej, po osłabieniu z odskoku (D-144, drugi akapit; `src/browser/sim/data/items.ts`, `hideShield`; `src/browser/sim/pieces.ts`, `drawPiece`). Gdyby „Kontra” działała z tarczą, sam „Odskocz” z „Kontrą” i tarczą 2 po obu stronach zdejmowałby całe ugryzienie wilka bez „Zwinnego odskoku” i pokonywał go przy 1 stopniu, tracąc 5, wobec 8 najlepszego programu z bronią z tą samą tarczą, a lisa przy 2 i 3 stopniach za 6 wobec 10; przy tarczy 1 albo 3 też łamałby warunek, a przy tarczy 2 albo 3 przy każdych liczbach drzewa Uniku (ten sam model). Dlatego „Kontra” działa tylko bez tarczy (Q13 b). W tym samym modelu, przy punkcie wyjścia z punktu 1 i tarczy 1, 2 albo 3, sam „Odskocz” z tarczą nie pokonuje żadnego stworzenia, a tarcza po stronie broni nigdy nie podnosi jej straty. Otulina obrażeń ciosu nie zdejmuje (`src/browser/sim/combat-spells.ts`, `struckWrap`), więc z wyposażenia robi to tylko tarcza.

## Working copies (word for word from the cycle)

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
