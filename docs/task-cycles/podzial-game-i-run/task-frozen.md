---
title: "loop2: zaprojektować podział game.ts i run.ts po częściach, które zmieniają się osobno, zanim limit długości wymusi cięcie"
status: draft
created: 2026-12-13T15:55
updated: 2026-12-20
tags: [zadanie]
related: "the project's index note"
---

# loop2: podział game.ts i run.ts po częściach, które zmieniają się osobno, zanim limit długości wymusi cięcie (grupa C porządków z audytu)

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Dwa główne pliki logiki gry stoją tuż pod limitem 800 linii kodu na plik (D-425): `src/browser/sim/game.ts` ma 785 linii kodu, `src/browser/sim/run.ts` 769 (`main` `be1c3c1c`), a zadanie 7 projektu 4 (Wiedza, gałąź `task/wiedza` przy `ff5ecc5d`) dokłada do `game.ts` dwie.
- Pierwsze zadanie, które dopisze do nich kilka linii, będzie musiało coś wydzielić — pod presją, w środku innej pracy, tak jak wcześniej pocięto edytor programów według długości zamiast według sensu (commit `7dd290d5`, jedyne potwierdzone złe cięcie z 17 przenosin z powodu rozmiaru w 25 dni).
- Odczuwa to agent najbliższego zadania, które dotknie tych plików, i Mariusz: `game.ts` jest wzorcem modułu symulacji (D-35), który agenci kopiują przy nowych modułach, więc przypadkowe cięcie wzorca rozchodzi się dalej.
- `game.ts` miesza trzy części, które zmieniają się osobno (audyt, recenzent A, znalezisko 8): zegar wskrzeszenia, modele odczytu dla ekranów i komendy cyklu życia gry.
- `advanceMinutes` w `game.ts` robi w jednym ciele pętlę minut, dwukrotne łączenie odkryć na minutę, wpisanie reguły pierwszego chłodu i rozliczenie ukończenia; ostateczny wynik zależy od kolejności nadpisań `team` (`team` w zwracanym stanie rozwija `current.team`, które już niesie wpłatę do skrzyni i zwrot wyposażenia) — to funkcja, której dotyka każda nowa mechanika „przy ukończeniu” albo „przy odkryciu” (audyt, znalezisko 2).
- `minuteBeforePick` w `run.ts` trzyma dwie kopie `character` i `natureEnergy` (lokalną i w `landed`), a która wygrywa, zależy od gałęzi; dziś działa poprawnie, ale następna czynność, która zmienia postać i kosztuje energię, łatwo zaktualizuje złą kopię (audyt, znalezisko 4).

### To do

1. `src/browser/sim/game.ts` dzieli się na pliki po częściach, które mogą zmieniać się osobno. Punkt wyjścia granic: z `game.ts` wychodzą, każda do własnego pliku, zegar wskrzeszenia (`usesAt`, `momentAfter`, `resurrectionHasUse`, `resurrectionAt`) i odczyty dla ekranów (`ruleSigns`, `nowAndNext` z `nextLine` i `pickedLine`); w `game.ts` zostają komendy gry, które biorą jawny stan i zwracają stan i zdarzenia (`newGame`, `setProgram`, `createCharacter`, `send`, `restart`, `end`, `setPaused`, `setPace`, `advanceMinutes` i pozostałe), bo `game.ts` zostaje wzorcem modułu symulacji (D-35). Z rozliczeń w czasie rzeczywistym liczących na zegarze: `teamAfterDeath` idzie do pliku zegara; `settleDeath` i `settleCompletion` zostają w `game.ts` jako komendy; `withSaveTime` się dzieli — część, która aktualizuje użycia wskrzeszenia na daną chwilę, idzie do pliku zegara jako jego funkcja, a wpisanie chwili zapisu (D-248) zostaje poza plikiem zegara i woła tamtą funkcję. Plik zegara nie wystawia `usesAt`, `momentAfter` ani `renewalMs`.
2. `src/browser/sim/run.ts` dzieli się według tej samej zasady. Punkt wyjścia granic: z `run.ts` wychodzą do własnego pliku skutki zakończonej czynności (`landUse`, `finishUse` i ich pomocnicy `dropped` i `without`) — to, co się zmienia przy nowym przedmiocie albo nowej czynności; minuta (`minuteBeforePick`, `pickActivity`, `stepMinute`, `finishMinute`) i start wyprawy (`newMapRun`, `startActivity`) zostają w `run.ts`.
3. Granice z punktów 1 i 2 ustalono na `main` `be1c3c1c`; cykl sprawdza je na `main` po scaleniu grup A (uodparnia symulację na stan ponad limitami) i B (przenosi testy symulacji do Node), a granicę, którą zmienia albo dodaje, uzasadnia w PR.
4. Zasada cięcia, wspólna dla punktów 1 i 2: wydzielana jest część, która może zmieniać się sama; każda przeniesiona funkcja trafia do pliku z tym, z czym zmienia się razem; importy w kodzie, w przyrządzie balansu i w testach są przepięte w tym samym kroku co przenosiny. Żaden z plików — `game.ts`, `run.ts` i tych, które z nich powstają — nie re-eksportuje innego pliku: znikają także re-eksporty, które stoją tam dziś (w `game.ts` blok „export { mapRunEnded }; export type { GameEvent }; export type { NextLine, NowAndNext, NowLine } from "./now-next.js";”, w `run.ts` linie „export { meetsSolving, solvingRequirements } from "./solving.js";” i „export type { SolvingRequirement, SolvingRequirementKind } from "./solving.js";”), a każdy importujący sięga do pliku, w którym rzecz leży.
5. `advanceMinutes` jest przebudowany w nazwane etapy — wpływ odkrycia na kopię, program i Zrozumienie oraz rozliczenie ukończenia (wpłata do skrzyni, zwrot wyposażenia, mapa rozwiązana, zapłata wprawy) — wykonywane po kolei na jednej wartości stanu, tak że wynik nie zależy od kolejności nadpisań pól w zwracanym obiekcie. `minuteBeforePick` trzyma jeden stan tego, co czynność zostawia (postać, energia natury, ciało, pola, wprawa, generator zbierania), który każda gałąź zwraca w nowej wersji, zamiast dwóch kopii `character` i `natureEnergy`; „Wyczuj” dalej płaci energią od razu, także bez znaleziska (D-25), a nie przez `finishUse`.
6. Komentarze `src/browser/sim/game.ts`, które przycięcie z PR https://github.com/mariusznazar/loop2/pull/218 zubożyło („Minor findings” korekty 1), znów mówią:
   - nad `teamAfterDeath` (komentarz „What a death of `died` at the real moment `nowMs` does to the team”, ok. linii 662): że wyposażenie i liczniki ciosów wracają do postaci także przy śmierci, która wydaje ostatnie użycie wskrzeszenia („given back otherwise, the death that spends the last use included”), i dwa szczegóły zegara z D-190;
   - nad `restart` (komentarz „Ends the map run and starts a new one of the same map”, ok. linii 584): przypadek ogólny — nowe przejście bierze umiejętności i repertuar zastępowanego, a po śmierci, która zabrała wszystko, to, co postaci zostało;
   - nad `setProgram` (komentarz „Within a map run, replaces the copy the map run carries out”, ok. linii 451) i nad `end` (komentarz „Ends the map run and drops its copy”, ok. linii 607): co znaczy „różni się” i „ta sama tożsamość” — sama zmiana liczników tożsamości zeruje serię;
   - nad `advanceMinutes` (komentarz „A span of game minutes: the minute of D-71 repeated”, ok. linii 844): „and no other program” przy regule pierwszego chłodu;
   - nad `resurrectionHasUse` (komentarz „Whether the team's resurrection has a use left at `nowMs`”, ok. linii 117): granica — użycia, których moment nadszedł, liczą się jako zwrócone, ten moment włącznie.
   Komentarze idą za funkcjami do plików, do których te trafią, i spełniają regułę „Comments” z `guidelines/coding.md`.
7. Nagłówek `src/browser/sim/now-next.ts` („The function that names „Potem” needs the span of the game (`advanceMinutes`), so it stays in `game.ts`, which re-exports these types.”) mówi, gdzie po podziale stoi funkcja nazywająca „Potem” i skąd importujący biorą typy wierszy, bez re-eksportu.
8. Tabela „Files of this kind” w `guidelines/coding-simulation-module.md` wymienia każdy nowy plik symulacji ze statusem; `src/browser/sim/game.ts` zostaje w niej wzorcem (`exemplar`, D-35).
9. Przed przenosinami StrykerJS przechodzi po `src/browser/sim/game.ts` i `src/browser/sim/run.ts` z testami Node, w tym z 23 testami przeniesionymi z Pythona w PR https://github.com/mariusznazar/loop2/pull/228 (ich przeniesienie miało dać narzędziu wgląd, a PR #228 go nie uruchomił — „Fix or let through” 1); test, który przepuszcza mutanta w kodzie przenoszonym przez to zadanie, jest wzmocniony przed cięciem, a wynik przebiegu stoi w PR (dopisane przez doradcę dnia 2026-12-20).

### Acceptance criteria

- Żaden test nie zmienia oczekiwania ani sprawdzenia; zmieniają się tylko ścieżki importów.
- Pełny pomiar `progression` przyrządu balansu (wszystkie mapy, ziarna i programy wzorcowe jak domyślnie) daje przed zmianą i po niej identyczny wynik. Najpierw dwa przebiegi na tym samym kodzie sprzed zmiany; gdy nie dają identycznego wyniku, PR nazywa źródło niedeterminizmu, zamiast porównywać przybliżenia, i:
  - gdy źródło leży w przyrządzie balansu i usuwa je mała zmiana w tym samym cyklu (np. nieposortowana kolejność, ziarno), cykl je usuwa, sprawdza dwa identyczne przebiegi i idzie dalej, opisując to w PR;
  - w każdym innym przypadku cykl staje w zablokowanej prośbie o scalenie i pyta Mariusza, zanim zacznie przebudowę.

### Questions to settle

- 1. Czy zadanie tylko przenosi funkcje między plikami, czy także przebudowuje dwie długie funkcje: `advanceMinutes` w nazwane etapy (odkrycie, rozliczenie ukończenia) i `minuteBeforePick` na jeden stan zamiast dwóch kopii?
  - Answer: b) — przenosiny i przebudowa: `advanceMinutes` dostaje nazwane etapy, a `minuteBeforePick` jeden stan zamiast dwóch kopii; „Wyczuj” dalej płaci energią także bez znaleziska (D-25).
  - Not chosen:
    - a) tylko przenosiny — obie kruche funkcje zostają, następna mechanika „przy ukończeniu” dopisuje się do tej samej funkcji zależnej od kolejności; daje mniej, niż chce notatka, a przebudowa później to osobny pełny cykl.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „1 b, 2 c, 3 b, 4 a, 5 b.”; materiał: notatka zadania (sekcja „Co zmienić”, wersja z 2026-12-13) i `zadanie_loop2_testy_karty_i_python.md`, „Out of scope”: „Podział `src/browser/sim/game.ts` i `src/browser/sim/run.ts` oraz `advanceMinutes` — zadanie `zadanie_loop2_podzial_game_i_run.md`.”
- 2. Kto ustala mapę plików — które pliki powstają i co do nich trafia: to doprecyzowanie, na kodzie z `main` `be1c3c1c`, czy spec cyklu, na kodzie z `main` po scaleniu Wiedzy i grup A i B, pod zasadą z punktu 4?
  - Answer: c) — doprecyzowanie ustala granice części jako punkt wyjścia (punkty 1 i 2 *To do*), a funkcje po scaleniu rozpisuje cykl; cykl sprawdza granice na `main` po scaleniu grup A i B i zmienia je z powodem w PR (punkt 3 *To do*).
  - Not chosen:
    - a) pełna mapa plików teraz — projektowana na kodzie sprzed grup A i B, które zmieniają oba pliki, więc może się zestarzeć, zanim ruszy cykl.
    - b) wszystko w specu cyklu — podział widać dopiero w PR, a poprawka po scaleniu jest droga (273 pliki importują `game.js`).
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „2 c […] Do 2: granice części zapisz jako punkt wyjścia, a w dokumencie jedno zdanie, że cykl sprawdza je na main po scaleniu grup A i B (A uodparnia symulację na stan ponad limitami, B przenosi testy symulacji do Node) i zmienia z powodem w PR.”
- 3. Czy zasada „żaden plik nie re-eksportuje drugiego” obejmuje też re-eksporty, które pliki mają dziś — w `game.ts` `export { mapRunEnded }`, `export type { GameEvent }` i typy z `now-next.ts`, w `run.ts` `meetsSolving`, `solvingRequirements` i ich typy z `solving.ts`?
  - Answer: b) — tak, dzisiejsze re-eksporty też znikają, a importy są przepięte (ok. 40–50 plików więcej w diffie, głównie testów).
  - Not chosen:
    - a) tylko nowe cięcia bez re-eksportów — mniejszy diff, ale wzorzec `game.ts` dalej pokazuje re-eksport, który agenci skopiują.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „3 b”; miejsca: `src/browser/sim/game.ts:65-67` i `src/browser/sim/run.ts:519-520` przy `be1c3c1c`.
- 4. Który plik jest wzorcem modułu symulacji (D-35) po podziale?
  - Answer: a) — `game.ts` zostaje wzorcem; po podziale trzyma komendy gry, które biorą jawny stan i zwracają stan i zdarzenia, więc D-35 zostaje bez zmian, a podział trzyma komendy w `game.ts`.
  - Not chosen:
    - b) wzorzec wybiera cykl po podziale i proponuje zmianę D-35 w PR — kolejna decyzja przy PR oraz zmiana D-35 i tabeli w wytycznych.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „4 a”; materiał: notatka zadania, sekcja „Co zmienić”: „`game.ts` jest wzorcem modułu symulacji (D-35) — po podziale sprawdzić, czy decyzja nadal wskazuje właściwy plik.”
- 5. Czym poza testami cykl dowodzi, że zachowanie gry się nie zmieniło?
  - Answer: b) — testy i pełny pomiar `progression` przed zmianą i po niej z identycznym wynikiem; najpierw dwa przebiegi na tym samym kodzie, a gdy nie dają identycznego wyniku, PR nazywa źródło niedeterminizmu zamiast porównywać przybliżenia.
  - Not chosen:
    - a) same testy — nic nie kosztuje, ale błąd kolejności z przebudowy może przejść, jeśli żaden test nie trafi w ten przypadek.
    - c) testy i kilka porównanych rozgrywek `trace` albo `campaign` — taniej, mniejsze pokrycie.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „5 b. […] Do 5: jeśli dwa przebiegi pomiaru na tym samym kodzie nie dają identycznego wyniku, cykl nazywa źródło niedeterminizmu w PR zamiast porównywać przybliżenia.”; materiał: notatka zadania, sekcja „Podjęcie”: „Bez zmiany zachowania gry; testy symulacji i pomiar balansu jak przy każdej zmianie `sim/`.”
- 6. Dokąd trafiają `teamAfterDeath` i `withSaveTime`, skoro `settleDeath` i `settleCompletion` jako komendy zostają w `game.ts` (pytanie 4)?
  - Answer: a) z rozdzieleniem — `teamAfterDeath` idzie do pliku zegara; `withSaveTime` się dzieli: aktualizacja użyć wskrzeszenia na daną chwilę idzie do pliku zegara jako jego funkcja, a wpisanie chwili zapisu (D-248) zostaje poza plikiem zegara i woła tamtą funkcję; plik zegara nie wystawia `usesAt`, `momentAfter` ani `renewalMs`.
  - Not chosen:
    - b) obie zostają w `game.ts` — plik zegara wystawia trzy wewnętrzne funkcje (`usesAt`, `momentAfter`, `renewalMs`), a zmiana zasad wskrzeszenia dotyka dwóch plików.
    - c) zostawić cyklowi — reguła, którą przyjąłby wykonawca, niczego tu nie rozróżnia, więc wynik byłby przypadkowy i widoczny dopiero w PR.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „6 a z rozdzieleniem […] Do 6: teamAfterDeath idzie do pliku zegara. withSaveTime dzielisz: część, która aktualizuje użycia wskrzeszenia na daną chwilę, idzie do pliku zegara jako jego funkcja; wpisanie chwili zapisu (D-248) zostaje poza plikiem zegara i woła tamtą funkcję. Plik zegara nie wystawia usesAt, momentAfter ani renewalMs.”; materiał: `.runs/decisions-list/zadanie_loop2_podzial_game_i_run.md`, pozycja 2 (krytyka listy decyzji wykonawcy).
- 7. Co robi cykl, gdy dwa przebiegi pomiaru `progression` na tym samym kodzie nie dają identycznego wyniku?
  - Answer: a) z wyjątkiem — cykl staje w zablokowanej prośbie o scalenie i pyta; wyjątek: gdy źródło leży w przyrządzie balansu i usuwa je mała zmiana w tym samym cyklu (np. nieposortowana kolejność, ziarno), cykl je usuwa, sprawdza dwa identyczne przebiegi i idzie dalej, opisując to w PR.
  - Not chosen:
    - b) cykl idzie dalej, a PR pisze, że kryterium zostało niespełnione — przebudowa oceniana przy scaleniu bez dowodu wybranego w pytaniu 5.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-20, w tej rozmowie: „7 a z wyjątkiem […] Do 7: jeśli źródło różnicy leży w przyrządzie balansu i usuwa je mała zmiana w tym samym cyklu (np. nieposortowana kolejność, ziarno), cykl je usuwa, sprawdza dwa identyczne przebiegi i idzie dalej, opisując to w PR. W każdym innym przypadku — a): staje i pyta.”; materiał: `.claude/skills/loop2-balance/SKILL.md`, sekcja „Threads”: „The result is the same on any number of threads, to the character.” (przy `be1c3c1c`).

## Context

- Zadanie wynika z audytu jakości kodu loop2 z 2026-12-13: `Notes/Projects/(P) Loop/audyt_jakosci_kodu_2026_12_13/` — `raport_a_sim_core.md` (znaleziska 2, 4, 8), `raport_verify_ac.md` („A2”, „A4”, „A8”), `raport_critique.md` („P3”, lista 17 przenosin z powodu rozmiaru i złe cięcie `7dd290d5`).
- Liczby linii kodu policzone regułą `max-lines` ESLint z pominięciem komentarzy i pustych linii, tak jak liczy je `tests/quality/eslint-size-rules.mjs`; notatka z 2026-12-13 podawała 796 dla `game.ts` przy `dd0cc826`, przed przycięciem komentarzy w PR #218.
- Brzmienie komentarzy sprzed przycięcia (punkt 6 *To do*) pokazuje `git show 2807feea -- src/browser/sim/game.ts` (commit przycięcia z PR #218, 2026-12-17); część tekstu wróciła już w `562d7c7d` i `1f083e49`; dwa szczegóły zegara stoją w D-190 (`foundations/decisions.md`, „### D-190 — What does a character's death take?”). Dawny tekst zawiera nieaktualne nazwy (np. `withFirstChillRule`, dziś `withFirstRuleWritten`), więc treść bierze się z niego, a brzmienie pisze się od nowa.
- Wzór dobrego cięcia z tego repozytorium: `src/browser/sim/solving.ts` (recenzent A).
- Płacenie energią w „Wyczuj” od razu w `minuteBeforePick`, a nie przez `finishUse`, jest celowe: `finishUse` płaci tylko tam, gdzie skutek zadziałał, a „Wyczuj” płaci także wtedy, gdy nic nie znalazło (D-25); recenzent A proponował przeniesienie do `finishUse`, weryfikacja to obaliła — wprowadziłoby błąd.
- `nowAndNext` stoi w `game.ts`, bo potrzebuje `advanceMinutes`, a `game.ts` importuje `now-next.ts` (nagłówek `src/browser/sim/now-next.ts`: „The function that names „Potem” needs the span of the game (`advanceMinutes`), so it stays in `game.ts`”); plik, który importuje `game.ts`, a nie jest przez niego importowany, cyklu nie tworzy.
- `game.js` importuje 273 pliki (8 w `src/browser/sim`, 38 w `src/browser/view`, 3 w `balance`, reszta to testy), `run.js` 77; najwięcej importerów mają komendy (`createCharacter` ok. 214, `send` ok. 208, `newGame` ok. 156), modele odczytu i zegar wskrzeszenia po kilka–kilkanaście (`ruleSigns` 16, `resurrectionAt` 6, `teamAfterDeath` 4) — przy `be1c3c1c`.
- Grupa B (`zadanie_loop2_testy_karty_i_python.md`, gotowe do cyklu) zmienia w tych plikach, ale ich nie dzieli: przenosi test końca przebiegu `mapRunEnded` w jedno miejsce (punkt 11), robi ze strażnika bezpiecznej liczby całkowitej w `game.ts` jedną funkcję (punkt 12), daje `newMapRun` obiekt opcji zamiast siedmiu parametrów pozycyjnych (punkt 13) i usuwa zbędne sprawdzenie w kroku minuty (punkt 14).
- Kolejność (decyzja Mariusza 2026-12-20, „1a”: porządki z audytu idą trzema zadaniami zbiorczymi, to jest grupa C i nie wchłania innych): cykl startuje po zadaniu 7 projektu 4 (Wiedza), po grupie A (`zadanie_loop2_odrzucony_zapis_bez_utraty.md`) i po grupie B; obie grupy ruszają kod i testy symulacji, które ten podział przecina.
- Samouczek projektu 4 (zadanie 6), który zmieniał `run.ts`, jest scalony (PR #223), więc kolizji z nim nie ma.
- Zasada cięcia jest tą samą, którą proponuje zadanie the way `zadanie_the_way_ciecie_plikow_po_sensie`; na nie się nie czeka.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-35** — „The exemplar for kind `simulation-module` is `src/browser/sim/game.ts`, and its kind guidelines are read before adding or changing a file of that kind. Explicit inputs and a result consisting of state and events illustrate the existing simulation-isolation and simulation-inputs rules, without requiring every helper to return `GameResult`.” — bez zmiany (pytanie 4); ogranicza punkt 1 *To do*: komendy gry zostają w `game.ts`.
- **D-425** — „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it.” — bez zmiany; to próg, przed którym zadanie robi zapas.
- **D-248** — „The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was.” — bez zmiany; wpisanie chwili zapisu zostaje poza plikiem zegara (pytanie 6).
- **D-25** — „„Wyczuj — {rzecz}” […] is carried out where any unrevealed tile lies within those 2 steps, and one that found nothing takes the energy and gives no practice.” — bez zmiany; ogranicza każdą przebudowę `minuteBeforePick`: „Wyczuj” płaci energią także bez znaleziska.

## Settlements to record

Candidates: 5 shown, 3 accepted — 2026-12-20

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pliki symulacji nie re-eksportują innych plików: importujący sięga do pliku, w którym rzecz leży. | guidelines: coding | pytanie 3 (wybór dotyczył `game.ts`, `run.ts` i plików z nich; uogólnienie na całą symulację wyprowadzone z jego powodu: wzorzec jest kopiowany razem z tym, co pokazuje); wiersz przyjęty przez doradcę dnia w imieniu Mariusza, 2026-12-20: „8: 1 2 3” | czy następny plik symulacji może znów udostępniać dalej funkcję innego pliku — dziś żadna wytyczna tego nie zabrania |
| 2 | Plik, który trzeba podzielić, bo zbliża się do progu D-425, dzieli się po częściach, które zmieniają się osobno: przeniesiona funkcja trafia do pliku z tym, z czym zmienia się razem, a importy i testy są przepięte w tym samym kroku. | guidelines: coding | punkt 4 *To do*; notatka zadania, sekcja „Co zmienić”; wiersz przyjęty przez doradcę dnia w imieniu Mariusza, 2026-12-20: „8: 1 2 3” | czy kolejny plik pod progiem ciąć według długości, jak w `7dd290d5` — reguła „Size of a function and a file” w `guidelines/coding.md` mówi tylko, że przeniesienie ma być bez zmiany zachowania |
| 3 | Zmiana symulacji, która nie ma zmieniać zachowania gry, dowodzi tego identycznym wynikiem pełnego pomiaru `progression` przed nią i po niej. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` | pytanie 5 (wybór dla tego zadania; uogólnienie na każdą taką zmianę wyprowadzone); wiersz przyjęty przez doradcę dnia w imieniu Mariusza, 2026-12-20: „8: 1 2 3” | czy następna przebudowa symulacji bez zmiany zachowania kończy się na testach |

## Out of scope

- Zdublowany test końca przebiegu `mapRunEnded`, strażnik bezpiecznej liczby całkowitej, parametry `newMapRun` i zbędne sprawdzenie w kroku minuty — zadanie grupy B (`zadanie_loop2_testy_karty_i_python.md`, punkty 11–14).
- Zmiana reguł the way o cięciu plików — zadanie `zadanie_the_way_ciecie_plikow_po_sensie`.
