# Handoff: executor of slice 1

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-1/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-1-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 1 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- The foundation step is committed (D-492 to D-498, the term `tier`, and changes of D-144, D-199, D-200, D-287, D-379, D-416, D-440, D-441, D-463). Quotations of the curves of practice now go to **D-495**, whose opening sentence keeps today's words. The level of each branch's tier is in **D-496**: your new test writes the levels out from it.
- `tests/view/spell-trees.test.mjs` also quotes (about line 123) the whole D-379 paragraph that now gives „Zwinny odskok” one rank at price 2. Update that quotation here — the quotation only; the data of the branch changes in Slice 5.
- Your Change alters what a user sees: walk it, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives.
- `foundation_check.py` will still report quotations in test files that later slices change; name them, do not change them.

## Your section of the plan (word for word)

### Slice 1 — the new thresholds, the tiers of today's branches and the refusal of a purchase

- **Goal:** The fourteen trees the task deepens have the thresholds of To do 1 (the tree „Wytwarzanie
  prostych narzędzi” keeps 5, 15, 35). Every branch in the data holds the skill level of its tier, the
  first tier included, as a field `tier`; today's branches take the level To do 1 gives each (To do 2,
  toolmaking included), and the branches of a tree stand by tier and within a tier in today's order, so
  „Ucisk” moves before „Szybkie gojenie”. One function `tierReached` in `src/browser/sim/skills.ts`
  answers from a character's skills and a branch whether the level of the skill reaches the tier;
  `buyBranch` refuses a branch whose tier is not reached, as it refuses one the points do not pay
  (spec, decision 4). The level comes from practice, never from spent points (Foundation entries, row 3).
  Not in this slice: new branches (Slices 2-5) and „Zwinny odskok”, which keeps two ranks at 1 point
  (Slice 5). The test written first is the new `tests/sim/tiers.test.mjs` (refusal below the tier,
  purchase at it; the level of each branch is written out in the test from the foundation entries, not
  read back from the data). Tests that the new numbers break are
  followed in this slice: the curves in `tests/sim/skills.test.mjs`, `tests/sim/spells-data.test.mjs`,
  `tests/sim/tending.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs`;
  „Zwiad” now needs 200 practice of Eksploracja in `tests/view/character-screen.test.mjs`; „Zawierucha”
  needs 55 practice of Podmuch in `tests/sim/saved-game-spells-cast.test.mjs`. Quotations of the curves
  that the foundation step moved out of D-379 are moved in these files. The foundation check may still
  report quotations in test files that Slices 7, 9, 11, 12, 13 and 15 change; those are theirs. The screen
  Postać still offers „Kup” as active at a tier not reached, and the press buys nothing; Slice 11 greys
  it. Walk in the running game: the new thresholds in the lines of the trees on Postać, and a press of
  „Kup” at a tier not reached buying nothing.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/skills.ts` · `tests/sim/tiers.test.mjs` ·
  `tests/sim/skills.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/tending.test.mjs` ·
  `tests/sim/saved-game-spells-cast.test.mjs` · `tests/view/character-skills.test.mjs` ·
  `tests/view/spell-trees.test.mjs` · `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-88` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:82-96` The word is tier; Units ·
  Foundation entries, row 3 · Foundation entries, row 4 · Foundation entries, row 5 ·
  `foundations/decisions.md:7683-7703` D-191 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/glossary.md:5-11` character skill ·
  `foundations/glossary.md:186-191` practice · `foundations/part_map.md:35-66` simulation ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/sim/skills.test.mjs:1-200` ·
  `tests/sim/skills.test.mjs:810-963` · `tests/view/character-screen.test.mjs:1-60` ·
  `tests/view/character-screen.test.mjs:300-520` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/tiers.test.mjs` first · `npm test -- tests/sim/tiers.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells-cast.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/invariants/test_simulation_inputs.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 3 · Foundation entries, row 5

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo jest głębsze przez rzędy otwierane poziomem umiejętności — gałąź wyższego rzędu da się kupić dopiero od poziomu, który podaje jej rząd — a punkty ze wszystkich poziomów kupują około dwóch trzecich drzewa. — entries: D-494 (tiers), D-493 (share)
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-191: `foundations/decisions.md:7693-7713`
- D-200: `foundations/decisions.md:7903-7925`
- D-379: `foundations/decisions.md:7992-8054`
- D-494: `foundations/decisions.md:8156-8172`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`
- glossary „character skill”: `foundations/glossary.md:5-11`
- glossary „practice”: `foundations/glossary.md:186-191`
- glossary „tier”: `foundations/glossary.md:350-355`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 3: D-494 (new, which branches may be bought)
- Foundation entries, row 4: glossary term `tier` (new)
- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-88`

1. Czternaście drzew gry — wszystkie poza „Wytwarzaniem prostych narzędzi” (Q4) — dostaje nowe progi wprawy po dzisiejszych, rzędy i nowe gałęzie-liczby (Q1, Q3), tak że punkty ze wszystkich poziomów kupują od 63 do 71 % drzewa, około dwóch trzecich (Q2), a skutki i ceny dzisiejszych gałęzi zostają, jakie są (Q5), poza „Zwinnym odskokiem”, którego liczby, razem z liczbami „Kontry”, dobiera cykl według punktu 14. Treść drzew, przyjęta przez człowieka (Q11: 11.1 a, 11.2 b, 11.3 a), stoi niżej. Jak czytać: „progi” to wprawa, przy której postać dostaje poziom i punkt, najpierw dzisiejsze, po średniku nowe; „od poziomu n (x wprawy)” to rząd gałęzi i wprawa, od której postać ma ten poziom (poziom to liczba przekroczonych progów + 1); ceny to ceny kolejnych stopni; „(dziś)” oznacza gałąź, która jest w grze, ze skutkiem i cenami bez zmiany, a „dziś od poziomu n” — poziom, od którego dziś starcza na nią punktów; „opis” i „podgląd” nowej gałęzi to jej opis z danych i jej linia „teraz → po kupnie” (D-199).
   - **Eksploracja** — progi 15, 45, 100, 200; 340, 540, 820 → 7 punktów, drzewo kosztuje 11 → 64 %.
     - od poziomu 1: „Wprawny krok” (dziś) — ceny 1, 1, 1 — −3 min eksploracji na stopień.
     - od poziomu 2 (15 wprawy): „Długi krok” (dziś) — ceny 1, 1, 2 — −2 min każdego kroku między polami na stopień.
     - od poziomu 5 (200 wprawy): „Zwiad” (dziś, dziś od poziomu 4) — cena 3 — odkrywa też sąsiednie pola.
     - od poziomu 7 (540 wprawy): „Czujny krok” (nowa) — cena 1 — −4 min eksploracji; opis „Jeszcze krótsza eksploracja”; podgląd „0 → 4 min skrócenia”.
   - **Zbieranie małych przedmiotów** — progi 30, 80, 160, 280, 450; 680, 980 → 7 punktów, drzewo 11 → 64 %.
     - od poziomu 1: „Wprawne oko” (dziś) — ceny 1, 1, 1 — +5 punktów procentowych szansy zebrania.
     - od poziomu 4 (160 wprawy): „Pełna garść” (dziś) — cena 3 — 2 sztuki zamiast 1; „Obchód” (dziś) — cena 3.
     - od poziomu 6 (450 wprawy): „Zwinne palce” (nowa) — ceny 1, 1 — −2 min „Zbierz” na stopień (10 → 8 → 6 min); opis „Krótsze zbieranie”; podgląd „10 min → 8 min”.
   - **Wytwarzanie ogniska** — progi 20, 55, 110, 190; 300, 450, 650 → 7 punktów, drzewo 11 → 64 %.
     - od poziomu 1: „Oszczędne dorzucanie” (dziś) — ceny 1, 1, 2 — +5 min palenia każdej dorzuconej sztuki.
     - od poziomu 2 (20 wprawy): „Zgrabna konstrukcja” (dziś) — ceny 1, 2, 2 — −5 min wytwarzania ogniska.
     - od poziomu 6 (300 wprawy): „Szybkie dorzucanie” (nowa) — ceny 1, 1 — −2 min „Zasil” na stopień (5 → 3 → 1 min); opis „Krótsze dorzucanie do ogniska”; podgląd „5 min → 3 min”.
   - **Jedzenie** — progi 15, 40, 80; 140, 230 → 5 punktów, drzewo 7 → 71 %.
     - od poziomu 1: „Szybki posiłek” (dziś) — ceny 1, 1, 1 — −1 min „Zjedz”.
     - od poziomu 4 (80 wprawy): „Pożywny posiłek” (nowa) — ceny 2, 2 — +5 punktów procentowych sytości z każdego zjedzonego jedzenia na stopień (jagoda 25 → 30 → 35 %); opis „Jedzenie syci bardziej”; podgląd „0 → 5 % sytości więcej”; rodzaj skutku „pożywniejsze jedzenie” (niżej).
   - **Rzucanie czaru Płomyk** — progi 2, 6, 14; 30, 60 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Szybka ręka” (dziś) — ceny 1, 1, 1 — −1 min każdego „Zapal”.
     - od poziomu 4 (14 wprawy): „Czysty płomień” (dziś) — cena 3.
     - od poziomu 5 (30 wprawy): „Tańszy płomyk” (nowa) — ceny 1, 1 — −3 energii natury „Zapal — ognisko” i każdego „Zapal — {rzecz}” na stopień (10 → 7 → 4); opis „Zapalanie kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.
   - **Walka bronią jednoręczną** — progi 15, 40, 100, 300; 550, 870 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Mocniejszy cios” (dziś) — ceny 1, 1, 1, 1 — +2 obrażenia ciosu bronią.
     - od poziomu 5 (300 wprawy): „Parowanie” (nowa) — ceny 2, 3 — po ciosie bronią następny cios stworzenia zadaje 2 obrażenia mniej na stopień; opis „Cios bronią osłabia następny cios stworzenia”; podgląd „0 → 2 obrażenia mniej”; rodzaj skutku „osłabienie po trafieniu”.
   - **Kopanie** — progi 10, 30; 60, 105 → 4 punkty, drzewo 6 → 67 %.
     - od poziomu 1: „Cięższy kop” (dziś) — ceny 1, 1 — +1 obrażenie kopnięcia.
     - od poziomu 4 (60 wprawy): „Podcięcie” (nowa) — ceny 2, 2 — po kopnięciu następny cios stworzenia zadaje 2 obrażenia mniej na stopień; opis „Kopnięcie osłabia następny cios stworzenia”; podgląd „0 → 2 obrażenia mniej”; rodzaj skutku „osłabienie po trafieniu”.
   - **Unik przed ciosem** — progi 4, 15; 35, 65 → 4 punkty, drzewo 6 → 67 %.
     - od poziomu 1: „Zwinny odskok” (dziś, ze zmianą: dziś dwa stopnie po 1 punkcie, po zmianie jeden stopień) — cena 2 — unik zdejmuje 1 obrażenie więcej z kolejnego ciosu; przy cenie 2 punktów starcza na niego od poziomu 3 (15 wprawy), dziś od poziomu 2 (4 wprawy).
     - od poziomu 4 (35 wprawy): „Kontra” (nowa) — ceny 2, 2 — „Odskocz” postaci bez tarczy w drugiej ręce zadaje też stworzeniu 2 obrażenia na stopień (Q13 b); opis „Odskok bez tarczy rani stworzenie”; podgląd „0 → 2 obrażenia”; rodzaj skutku „obrażenia przy odskoku”.
     - Wszystkie 4 punkty da się wydać przy każdym wyborze: „Zwinny odskok” z jednym stopniem „Kontry” albo dwa stopnie „Kontry”; postać kupuje w tym drzewie najwyżej 2 stopnie.
     - Liczby „Zwinnego odskoku” i „Kontry” wyżej to punkt wyjścia, przykład drogi b z Q14, przy którym warunek z *Acceptance criteria* trzyma się w modelu walki przy 1 do 5 obrażeniach „Kontry” na stopień (*Context*); przyjęte w Q11 liczby — „Zwinny odskok” w dwóch stopniach po 1 punkcie — warunku nie spełniały. Cykl dobiera je według punktu 14 i może zmienić obrażenia „Kontry” na stopień, ceny i liczbę stopni obu gałęzi i nowe progi Uniku (35 i 65), a podstawy „Odskocz” (5 obrażeń, D-144) nie zmienia (Q14 b).
   - **Opatrywanie małych ran** — progi 10, 28, 60, 110; 180, 275, 400, 560, 760 → 9 punktów, drzewo 14 → 64 %.
     - od poziomu 1: „Mocniejszy zwój” (dziś) — ceny 1, 1, 2 — +5 zdrowia z każdego przedmiotu, który leczy; „Wprawna dłoń” (dziś) — ceny 1, 1, 2 — −2 min „Opatrz”.
     - od poziomu 2 (10 wprawy): „Ucisk” (dziś) — cena 1.
     - od poziomu 4 (60 wprawy): „Szybkie gojenie” (dziś, dziś od poziomu 3) — ceny 2, 3 — +0,05 zdrowia na minutę.
     - Bez nowej gałęzi: to drzewo jest dziś najszersze (14 punktów), więc dwie trzecie wymagają pięciu nowych progów.
   - **Rzucanie czaru Otulina** — progi 5, 15, 35; 80, 140, 220 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Dłuższa otulina” (dziś) — ceny 1, 1 — +20 min Otuliny.
     - od poziomu 2 (5 wprawy): „Tańsza otulina” (dziś) — ceny 1, 1 — −5 energii natury „Otul”.
     - od poziomu 4 (35 wprawy): „Druga skóra” (dziś) — cena 3.
     - od poziomu 6 (140 wprawy): „Trwała otulina” (nowa) — cena 2 — +30 min Otuliny; opis „Otulina trwa jeszcze dłużej”; podgląd „0 → 30 min dłużej”. Przy „Drugiej skórze”, przy której Otulina nie mija z czasem, nic nie daje — to wybór między dwiema drogami w drzewie.
   - **Rzucanie czaru Iskra** — progi 10, 30, 70; 130, 220 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Mocniejsza iskra” (dziś) — ceny 1, 1, 1 — +2 obrażenia Iskrą.
     - od poziomu 4 (70 wprawy): „Tańsza iskra” (nowa) — ceny 1, 1 — −3 energii natury „Iskra” na stopień (10 → 7 → 4); opis „Iskra kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.
     - od poziomu 5 (130 wprawy): „Rozbłysk” (dziś, dziś od poziomu 4) — cena 3.
   - **Rzucanie czaru Podmuch** — progi 5, 15, 30; 55, 90 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Tańszy podmuch” (nowa) — ceny 1, 1 — −5 energii natury „Podmuch” na stopień (20 → 15 → 10); opis „Podmuch kosztuje mniej energii natury”; podgląd „20 energii natury → 15 energii natury”; rodzaj skutku „tańszy czar”.
     - od poziomu 5 (55 wprawy): „Zawierucha” (dziś, dziś od poziomu 4) — cena 3.
     - od poziomu 6 (90 wprawy): „Tańsza zawierucha” (nowa) — ceny 1, 2 — −5 energii natury „Zawierucha” na stopień (30 → 25 → 20); opis „Zawierucha kosztuje mniej energii natury”; podgląd „30 energii natury → 25 energii natury”; rodzaj skutku „tańszy czar”.
   - **Rzucanie czaru Wyczucie** — progi 10, 30, 70; 130, 220, 340 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Dalsze wyczucie” (dziś) — ceny 1, 2 — +1 krok promienia.
     - od poziomu 3 (30 wprawy): „Szersze wyczucie” (dziś, dziś od poziomu 2) — ceny 1, 2 — +1 pole odsłonięte naraz.
     - od poziomu 6 (220 wprawy): „Tańsze wyczucie” (nowa) — ceny 1, 2 — −3 energii natury „Wyczuj” na stopień (10 → 7 → 4); opis „Wyczucie kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.
   - **Rzucanie czaru Odnowa** — progi 5, 15, 35; 80, 140 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Głębsza odnowa” (dziś) — ceny 1, 1, 1 — +2 ciosy cofnięte.
     - od poziomu 5 (80 wprawy): „Szybka odnowa” (nowa) — ceny 2, 3 — −3 min „Odnów” na stopień (10 → 7 → 4 min); opis „Krótsze rzucanie Odnowy”; podgląd „10 min → 7 min”; skutek, który gra ma (skraca czynność, jak „Szybka ręka” skraca „Zapal”).
   - **Wytwarzanie prostych narzędzi** (nie pogłębiane, Q4) — progi bez zmiany, 5, 15, 35 → 3 punkty, drzewo 10 → 30 %; dostaje tylko rzędy (punkt 2).
     - od poziomu 1: „Mocne wiązanie” — ceny 1, 1, 2; „Sprawne ręce” — ceny 1, 2.
     - od poziomu 4 (35 wprawy): „Naprawa” — cena 3.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96`

2. Każda gałąź każdego drzewa gry, także „Wytwarzania prostych narzędzi”, stoi w rzędzie, który ma poziom umiejętności „od poziomu {n}”; gra odmawia kupna stopnia gałęzi, której rząd stoi wyżej niż poziom umiejętności postaci, tak jak odmawia kupna bez punktów, a poziom bierze się z wprawy, nie z wydanych punktów, więc cofnięcie stopnia nigdy nie zamyka innej gałęzi (Q1). Przyrząd balansu kupuje postaci budowanej dla mapy gałęzie przez tę samą funkcję gry, więc reguła działa w pomiarze bez zmiany przyrządu. W danych gałęzie każdego drzewa stoją rzędami od najniższego, a w rzędzie w dzisiejszej kolejności, z nową gałęzią za dzisiejszymi; ekrany Postać i Wiedza i przyrząd czytają gałęzie w tej kolejności, a z dzisiejszych przesuwa się tylko „Ucisk” przed „Szybkie gojenie”, co nie zmienia zakupów przyrządu (żaden program wzorcowy nie potrzebuje dwóch gałęzi „Opatrywania”). Gałąź, która działa na czynność innej gałęzi tego drzewa — „Tańsza zawierucha” na „Zawieruchę”, „Trwała otulina” przy „Drugiej skórze” — da się kupić bez tamtej, jak każdą gałąź jej rzędu: „Kup” jest czynny, podgląd bierze się z danych, a kupiony stopień nic nie daje, dopóki postać nie ma tamtej gałęzi.
3. W każdym drzewie gry punkty ze wszystkich jego poziomów kupują mniej niż całe drzewo (wpis rzutowany „Do the points of a character skill buy its whole tree?”), także w drzewie, którego zadanie nie pogłębia; test sprawdza to dla każdego drzewa w danych gry, więc drzewo dołożone później przez zadania 5, 7, 8 i 9 spełnia regułę albo test pada.

### `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:82-96`

### 3. The word is „tier”

A tier of a character skill's tree is the branches of the tree that a character may buy from the same level of the skill. The foundation, identifiers and comments use „tier”; the player sees no Polish noun for it on the screens, which write „od poziomu {n}”. The word stands for no other thing in the foundation, the guidelines or the product code today.

Rejected: „rank row”, since a rank is a bought step of a branch and a row is the row of a tree on the screen Postać (D-199); „row” or „level row”, one word with two meanings in the same entries; „band”, which says nothing of an order that opens step by step; „level”, which the skill's level takes.

Cost if wrong: a rename of the term and of identifiers. The tier is data, in no saved state.

### 4. Units

- **The data of the branches.** Each branch holds the skill level of its tier, the first tier included, none implied. The branches of a tree stand by tier, and within a tier in today's order, the new branch after them (task, *To do* 2). Rejected: a list of tiers at each skill naming its branches, which says a second time which branches a tree holds.
- **Whether a tier is reached.** The simulation answers in one place whether a character's level of a skill reaches the tier of a branch, from the character's skills and the branch. The purchase, the load and the screen Postać ask there.
- **The purchase.** It refuses a branch whose tier is not reached, as it refuses one the points do not pay.
- **The take-back.** A new operation of the simulation beside the purchase, used the same way: it takes the game state, a character and a branch and gives the game state after. It changes nothing where a purchase is closed (D-200), where the character or the branch is unknown to the game, or where no rank is bought. Otherwise it removes the last rank, the points returning because the points spent are counted from the ranks held, and raises the count of decision 1. A branch left with no rank has no entry among the ranks, since the load admits a rank from 1 alone. The screen sends it as it sends a purchase.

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
