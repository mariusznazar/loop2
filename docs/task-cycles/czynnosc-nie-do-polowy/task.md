---
title: "loop2: nowej czynności nie da się dodać do gry do połowy"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** nowa czynność ma wpisy w kilkunastu wspólnych miejscach zasad gry, a kompilator wymaga tylko jednego. Na próbnej kopii czynność bez reszty wpisów się zbudowała: w obozie postać pracowała 40 minut i nic nie dostała, bez podanego powodu, a na mapie czynność była darmowa i trwała 1 minutę zamiast 40.
- **Kto to odczuwa:** agent, który dodaje mechanikę, i gracz, gdy taka pomyłka trafi do gry.
- **Co jeśli nic:** gra działa, ale każda następna mechanika może po cichu wejść do połowy.

## Słowa Mariusza

2026-12-29, o tym, od czego zależy start następnego etapu: „moja gra tu nie ma znaczenia, znaczenie ma porządek w kodzie”.

# loop2: nowej czynności nie da się dodać do gry do połowy

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Agent, który dodaje czynność albo warunek programu, potrzebuje błędu kompilacji przy każdym pominiętym wpisie, bo dziś pominięcie daje grę, która się buduje i po cichu działa źle.

### To do

1. Usunąć ciche zachowanie domyślne dla nieobsłużonej czynności z miejsc w `src/browser/sim/`, które dziś wymieniają czynności z nazwy. Po zmianie nowa czynność w każdym z tych miejsc albo daje błąd typów, dopóki nie ma wpisu, albo dostaje właściwą odpowiedź odczytaną z danych gry lub z kształtu czynności. Gdzie da się ją odczytać, wybrać odczyt, a nie wpis „nic” powtórzony dla wielu czynności. Odczyt opiera się na tym, co czynność i tak musi mieć, albo na wymaganym polu danych; pole, które wolno pominąć, byłoby znowu ciszą. Czynność spoza obozu nie potrzebuje wpisów w miejscach obozu. Miejsca:
   1. `program.ts`: cena (`actionPrice`); odmowa (`worldRefusal`) jest już wymuszona i ma taka zostać;
   2. `program-check.ts`: sprawdzenie reguły (`checkAction`);
   3. `activity-start.ts`: start i czas (`startActivity`);
   4. `landing.ts`: skutek (`landUse`, `campfireUse`, `furnaceUse`), a w `run.ts` wybór skutku na kafelku (`actionLanded`);
   5. `camp-pick.ts`: start w obozie (`refusalOf`) i czynności, których koszt energii budzi stojącą postać (`campPickReads`);
   6. `camp-landing.ts`: koniec w obozie (`endRefusal`), rzecz, którą raport wymienia jako zrobioną (`made` w `campLanded`), ogień po czynności (`campfireAfter`), miejsce na wynik w skrzynce (`landedUse`) i zużycie latarenki (`carrier` w `campLanded`);
   7. `camp-minutes.ts`: użycie żaru na starcie gotowania (`pickedNext`);
   8. `waited-things.ts`: rzeczy zabierane ze skrzynki (`takenBy`), kto robi rzecz, na którą czeka pętla (`makersOf`), i pominięcie gotowania, którego postać nie umie (`atCamp`);
   9. `revealing-events.ts`: co gracz odkrywa po czynności;
   10. `understanding.ts`: czynność, której celem jest zasób (`actionHeld`, `actionInRepertoire`, `undiscoveredActionPart`);
   11. `saved-game.ts`: czynności, które przesuwają postać (`MOVES`);
   12. `skills.ts`: cel, dla którego liczy się narzędzie (`actionTarget`), i `rule-faults.ts`: ile sztuk daje zbieranie (`supplyOf`).
2. Tak samo usunąć ciche zachowanie domyślne dla nieobsłużonego warunku programu z dwóch miejsc: `campPickReads` w `camp-pick.ts` (liczby, które budzą w obozie stojącą postać) oraz `conditionInRepertoire` i `lackedByCondition` w `understanding.ts` (warunek, który wskazuje rzecz albo zasób).
3. Dodać stały test, który do tymczasowej kopii gry dodaje zmyśloną czynność i zmyślony warunek bez wpisów, uruchamia kompilator i oblewa się, gdy ten nie zgłosi któregoś miejsca z listy miejsc wymagających wpisu. Zmyślone czynności i warunki mają tyle kształtów (bez celu, z rzeczą, z zasobem; na mapie i dopuszczone do obozu), żeby każde miejsce z listy miało się czym zgłosić.
4. Trzymać tę listę raz, przy regule o miejscu nowej mechaniki w `guidelines/coding-simulation-module.md`, którą dopisuje `loop2-koliste-zaleznosci`:
   1. test bierze listę stamtąd i nie ma własnej;
   2. pozycją listy jest plik z nazwą funkcji albo tabeli, a test sprawdza każdą osobno;
   3. lista zastępuje w tej regule wyliczenie miejsc na odmowę, cenę, sprawdzenie, start i skutek i obejmuje też miejsca obozu; wskazówki o kształcie czynności w `types.ts` i o danych w `data/` zostają obok niej;
   4. miejsca, w których odpowiedź wynika z danych albo z kształtu czynności, na listę nie wchodzą.
5. Dopisać zwierzęta, z identyfikatorem i nazwą z `src/browser/sim/data/creatures.ts`, do istniejącego testu `tests/sim/content-identifiers.test.mjs`, także do jego sprawdzenia, że lista testu nadąża za danymi, i do niezmiennika `content-identifiers`.

### Acceptance criteria

- Gra działa tak samo jak przed zmianą:
  - `sweep` przed zmianą i po niej, według sekcji „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`, daje identyczne pliki wyników dla każdego programu wzorcowego na ziarnach 1–500;
  - jednorazowe porównanie obozu daje identyczne wyniki startu (razem z użyciem żaru), końca, liczb, które budzą stojącą postać (`campPickReads`), i całego `waitedThings`, gdy stara i nowa wersja dostają te same stany i każdą z 8 czynności obozu z każdym celem, który obóz dopuszcza; stany wywołują każdy powód odmowy startu i końca, a opis prośby o scalenie podaje, jakie stany porównano, a skrypt nie wchodzi do repozytorium;
  - gdy pomiar map na GitHubie jest już w `main`, dwa pełne pomiary `progression --full` policzone tam, przed zmianą i po niej, są identyczne poza dwiema liniami odcisków; gdy go tam nie ma, opis prośby o scalenie to podaje.
- Zapis gry zrobiony w trakcie każdej czynności, która przesuwa postać („Wędruj”, „Idź” do zasobu, do ogniska i do pieca), wczytuje się; trzyma to test.
- Każdy kawałek zmiany zostawia grę bez zmian i da się scalić osobno.

### Questions to settle

1. Które miejsca mają wymuszać wpis nowej czynności?
   - Answer: wszystkie miejsca w plikach zasad, w których pominięta czynność po cichu dostaje zachowanie domyślne. Gdzie odpowiedź da się odczytać z danych albo z kształtu czynności, wybrać to zamiast wpisu „nic”. Z pliku przy limicie wierszy wydzielić spójny kawałek, nie ściskać kodu.
   - Not chosen:
     - tylko 11 miejsc z pierwszej listy — zostaje kilka cichych, w tym odrzucony zapis gry
   - Source: doradca dnia, 2026-12-29, „1 b” i „pusty wpis powtórzony dla 40 czynności to nowy bałagan”; odpowiedź za Mariusza, niepotwierdzona przez niego
2. Czy zadanie obejmuje warunki programu?
   - Answer: tak, oba ciche miejsca: `campPickReads` i rozpoznanie rzeczy albo zasobu, które warunek wskazuje, w `understanding.ts`.
   - Not chosen:
     - tylko `campPickReads` — drugie miejsce zostaje ciche
     - żadne — etap walki dodaje warunek „Przeciwnik szykuje” bez tej ochrony
   - Source: doradca dnia, 2026-12-29, „2 a”; odpowiedź za Mariusza, niepotwierdzona przez niego
3. Co z testem, że żaden plik zasad nie wymienia rzeczy z nazwy, skoro taki test już istnieje?
   - Answer: dopisać do niego i do jego niezmiennika zwierzęta, bez nowego testu.
   - Not chosen:
     - skreślić ten punkt — zwierzęta zostają bez pilnowania, a etap walki dotyka właśnie ich
   - Source: doradca dnia, 2026-12-29, „3 a”; odpowiedź za Mariusza, niepotwierdzona przez niego
4. Co pilnuje, żeby ciche zachowanie domyślne nie wróciło?
   - Answer: stały test ze zmyśloną czynnością i zmyślonym warunkiem; lista miejsc stoi raz, razem z zasadą, gdzie dochodzi nowa mechanika.
   - Not chosen:
     - same typy i jednorazowa próba w opisie prośby o scalenie — później dopisanej gałęzi „pozostałe” nic nie zgłosi
   - Source: doradca dnia, 2026-12-29, „4 b” i „żeby nie było dwóch list”; odpowiedź za Mariusza, niepotwierdzona przez niego
5. Czym dowieść, że gra się nie zmieniła?
   - Answer: `sweep`, zwykłe testy i jednorazowe porównanie obozu; pełne pomiary dodatkowo tylko na GitHubie, jeśli pomiar będzie już w `main`.
   - Not chosen:
     - `sweep` i zwykłe testy — `sweep` gra same mapy, a dużo zmian jest w obozie
     - dwa pełne pomiary także na komputerze Mariusza — godziny pracy komputera
   - Source: doradca dnia, 2026-12-29, „5 b, a pełne pomiary dodatkowo tylko na GitHubie, jeśli będzie już w main”; odpowiedź za Mariusza, niepotwierdzona przez niego

## Context

- Zadanie wchodzi po `loop2-koliste-zaleznosci`, które przenosi `buyBranch`, `takeBackBranch`, `programById`, `sameData`, `isObject` i `keptPieceByPiece` do innych plików, dodaje test kółek i regułę „zasady mechaniki w jej pliku, w plikach wspólnych tylko wpis”. Żadna z tych funkcji nie jest miejscem z punktów 1 i 2, ale zmienią się importy, a nowe pliki tego zadania podlegają testowi kółek.
- Miejsca sprawdzono na `task/potrawy-kucharza`, commit `54e9afc19`. Miejsce wymieniające czynności z nazwy, które dojdzie do startu zadania, należy do punktu 1.
- Próba na kopii tego commita, z trzema rodzajami zmyślonej czynności (bez celu, z rzeczą jako celem w obozie, z zasobem jako celem): w zasadach kompilator zgłosił za każdym razem tylko `worldRefusal`, a na ekranach `DOING_NOUN` w `view/rule-fault-words.ts`. Skrypt próby: `.runs\project-refinement\czynnosc-nie-do-polowy\proba.py`.
- `checkAction` i `checkKind` odrzucają nieznany rodzaj głośno, ale dopiero w działającej grze. Czytają wartość spoza typów, na przykład z zapisu, więc ta odmowa zostaje.
- Bez wpisu w `MOVES` wczytanie odrzuca zapis zrobiony w trakcie nowego ruchu, bo porównuje tę listę z celem kroku.
- Limit pliku to 800 wierszy kodu bez komentarzy, a funkcji 200. Orientacyjnie: `understanding.ts` ma 779 wierszy, `program.ts` 755, `worldRefusal` 153, `landUse` 130, `actionPrice` 111.
- Sprawdzenie typów części przeglądarkowej trwało na komputerze Mariusza 6 s. Test, który robi próby na tymczasowym katalogu i uruchamia kompilator, już jest: `tests/invariants/test_simulation_type_check.py`.
- `sweep` nie gra obozu ani zaklętych rzeczy. Obóz trzymają zwykłe testy, m.in. `tests/sim/camp-*.test.mjs` i `tests/sim/waited-things.test.mjs`, a zaklinanie `tests/sim/enchanting*.test.mjs`.
- Żaden plik `src/browser/` poza danymi nie nazywa dziś zwierzęcia w kodzie; nazwy ikon, takie jak `wolf-head`, test pomija. Odmiany („wilka”) test nie złapie, tak samo jak dziś przy rzeczach.
- Ciężkie polecenia na komputerze Mariusza idą przez kolejkę: `python .runs/heavy/heavy.py -- <polecenie>`, w 2 procesach.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-18:** „A game map, an item or a creature of a kind the simulation already handles is added by a change of data alone.” Bez zmiany; niezmiennik `content-identifiers`, który z niej wynika, obejmie też zwierzęta.
- **D-28:** „The general coding quality checks cover all code, tests included”. Bez zmiany.
- **D-35:** „The exemplar for kind `simulation-module` is `src/browser/sim/game.ts`, and its kind guidelines are read before adding or changing a file of that kind.” Bez zmiany.
- **D-83:** „A test that runs the built game, whether it checks what the game computes or what it draws, is a Node test named `*.test.mjs`”; „the Python tests are the tests of files, configuration, git, processes and containers”. Bez zmiany; dotyczy wyboru rodzaju nowego testu.
- **D-94:** „runs it where a change alters a rule of the game there, that is a condition, a threshold or a calculation, and, on code with such rules, before that code is moved”; „A run takes at most 15 minutes, its initial test run included”. Bez zmiany.
- **D-213:** „it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing.” Bez zmiany; dotyczy `MOVES`.
- **D-393:** „the compiler, which type-checks the simulation's files under a configuration of their own that covers every file of the simulation”. Bez zmiany.
- **D-425:** „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it.” Bez zmiany.
- **D-443:** „An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data.” Bez zmiany.
- **D-992:** „A camp program (D-991) holds only the actions”, dalej wymienione z nazwy; dziś jest ich osiem. Bez zmiany.
- **D-1004:** „Where something that a making or a lighting with a lantern takes is lacking as it ends, nothing comes of it and nothing is taken.” Bez zmiany.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Nowa czynność albo nowy warunek bez wpisu w miejscu z listy wspólnych miejsc zasad gry nie przechodzi kompilacji | invariant | pytania 1, 2 i 4 | czy wystarczą typy bez stałego testu i czy objąć warunki |
| 2 | Lista miejsc wymagających wpisu stoi raz, przy regule o nowej mechanice, a odpowiedź, którą da się odczytać z danych albo z kształtu czynności, nie dostaje wpisu „nic” | guidelines: coding | pytania 1 i 4 | czy trzymać listę w teście i czy wyliczać wszystkie czynności w każdym miejscu |
| 3 | Żaden plik `src/browser/` poza danymi gry nie wymienia z nazwy także zwierzęcia | invariant | pytanie 3 | czy pisać osobny test dla samych plików zasad |

## Out of scope

- Jedno wspólne miejsce na całą czynność i łączenie czynności.
- Ciche zachowania domyślne na ekranach: `goalOf` w `view/scene-actions.ts` celowo zostawia postać w miejscu.
- Usuwanie powtórzonych zasad obozu: listy zabieranych rzeczy i sprawdzenia miejsca w skrzynce.
