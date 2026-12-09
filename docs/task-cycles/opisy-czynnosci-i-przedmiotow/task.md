---
title: "loop2: opisy czynności i przedmiotów — co robi czynność, czym jest przedmiot i skąd się go bierze, na ekranie Wiedza i przy wyborze w edytorze programu"
status: draft
created: 2026-12-08T21:19
updated: 2026-12-08
tags: [zadanie]
related: "the author's note of the project Loop"
---

# loop2: opisy czynności i przedmiotów — co robi czynność, czym jest przedmiot i skąd się go bierze, na ekranie Wiedza i przy wyborze w edytorze programu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz nie wie, co robi czynność ani czym jest przedmiot i skąd się go bierze: w grze rzecz ma tylko nazwę i ikonę.
- Mariusz w uwadze 8 z przejścia gry 6.12.2026 nazwał przykłady: co robi eksploracja, czym jest obchód, co robi „Otul”, czym jest suszona jagoda i jak ją zrobić, skoro umie tylko zbierać jagody.
- Odczuwa to każdy nowy gracz przy pierwszym zetknięciu z czynnością albo przedmiotem, a także gracz z wprawą, gdy do gry dochodzą nowe przedmioty i czary.
- Bez opisów gracz zgaduje, co robi czynność, wpisując ją do programu i patrząc, co się stanie, a przedmiotów, o których nie wie, skąd się biorą, nie wykorzystuje; każdy nowy przedmiot powiększa tę lukę.

### To do

1. Każda czynność, każdy przedmiot, ognisko, każde stworzenie i każdy warunek mają w danych gry opis: jedno krótkie zdanie o tym, czym rzecz jest i do czego służy, część wiersza danych tej rzeczy, tak że nowa rzecz przychodzi z opisem; przedmiot będący zasobem ma opis w swoim wierszu zasobu i bierze go stamtąd jak pozostałe słowa (odpowiedź 8). Test przerywa przebieg testów, gdy któraś rzecz danych nie ma opisu albo ma pusty po obcięciu spacji.
2. Ekran Wiedza pokazuje zawsze, bez klikania, pod nazwą każdej odkrytej czynności, przedmiotu, ogniska i stworzenia jej opis.
3. Ekran Wiedza pokazuje pod opisem każdego odkrytego przedmiotu i ogniska, skąd się go bierze, wyliczone z danych gry, nie z tekstu opisu: przy zasobie — że gracz zbiera go z kafelków mapy czynnością „Zbierz”; przy przedmiocie z przepisem — że wytwarza się go czynnością „Wytwórz” i z czego, z liczbą sztuk z przepisu, na przykład suszona jagoda z 3 jagód; przy łupie — które stworzenie zostawia go po pokonanym ataku; przy ognisku — że stawia go „Wytwórz — ognisko” i z czego. Nazwy czynności, przedmiotów i stworzeń w tej linii idą z danych i stoją także wtedy, gdy gracz jeszcze ich nie odkrył.
3a. Ekran Wiedza pokazuje też przy każdym odkrytym przedmiocie i ognisku jego bazowe wartości, wyliczone z danych gry, nie z tekstu opisu — każdą liczbę, którą dane trzymają dla tej rzeczy i którą gracz odczuwa w grze, na przykład ile głodu syci jagoda, a ile suszona jagoda, ile minut domyślnie pali się ognisko. Wartość jest bazowa, bez wpływu wprawy i umiejętności, i napis to mówi. Które pola danych się liczą i jak je nazwać, wybiera cykl; pole, którego gracz w grze nie odczuwa, nie wchodzi. Źródło: Mariusz, 2026-12-09, przekazane przez doradcę dnia: „czy w opisie jest też jakaś informacja o tym np. co robi dany przedmiot? np. jagoda - ile głodu napełnia, a ile suszona jagoda, albo ile domyślnie pali się ognisko, z ilu się robi patyków itp. wprawa trochę to zmienia, ale wydaje mi się, że warto by było bazowe wartości właśnie opisać”.
4. Okno reguły i okno grupy w edytorze programu mają przełącznik „Opisy”; włączony stawia w każdej komórce wyboru czynności, warunku i przedmiotu (także przedmiotu jako celu czynności albo warunku) jej opis z danych pod nazwą, wyłączony zostawia komórki takie jak dziś. Przełącznik jest domyślnie włączony i ma jedno ustawienie dla obu okien, które pamięta przeglądarka, także po przeładowaniu strony. Działa tak samo w układzie komputera i w układzie telefonu.
5. Styleguide (`guidelines/styleguide-browser-view.md`) opisuje nowe miejsca opisu w regułach, które dziś wyliczają, co na nich stoi: „The screen Wiedza” (opis pod nazwą rzeczy i linia pochodzenia przedmiotu), „The window of a rule and of a rule group” (przełącznik „Opisy”) i „States of shared controls” (opis w komórce wyboru), oraz dodaje przełącznik do strony wszystkich stanów, jeśli powstaje jako nowa kontrolka albo nowy stan kontrolki.

### Acceptance criteria

- Ręcznie pisany opis nie podaje liczby ani pochodzenia rzeczy, które dane gry trzymają w innych polach, tak że zmiana tych pól nie robi opisu nieprawdziwym.
- W układzie telefonu gracz czyta opis czynności, warunku i przedmiotu w oknie reguły przed wyborem, bez najechania kursorem i bez zmieniania reguły.

### Questions to settle

- 1. Gdzie i kiedy opis czynności i przedmiotu stoi w oknie reguły, tak żeby gracz na telefonie przeczytał go przed wyborem?
  - Answer: Przełącznik „Opisy” w oknie reguły, który włączony wstawia opis do każdej komórki wyboru pod nazwą; domyślnie włączony, ustawienie zapamiętane w przeglądarce; opis krótki, jedno zdanie, żeby okno nie puchło bardziej niż trzeba.
  - Not chosen:
    - a) linia pod siatką wyboru z opisem komórki pod kursorem albo fokusem, bez kursora opisem wybranej wartości — mały koszt, ale na telefonie opis dopiero po wyborze, który od razu zmienia regułę (D-306), a w przejściu zeruje passę (D-131)
    - b) opis zawsze w każdej komórce, bez przełącznika — siatka czynności kilka razy wyższa, na telefonie zdanie w 3–4 liniach, a gracz z wprawą nie ma jak się pozbyć opisów
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „pytanie 1 — c. Opisy domyślnie włączone, przełącznik „Opisy” zapamiętany w przeglądarce. Opis ma być krótki, jedno zdanie, żeby okno nie puchło bardziej niż trzeba.”
- 2. Jak ekran Wiedza pokazuje opis odkrytej rzeczy: zawsze pod nazwą czy po kliknięciu w rzecz?
  - Answer: Zawsze pod nazwą, bez klikania.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „Wiedza: opis zawsze pod nazwą, bez klikania, bo miejsce jest, a wiedza nie może być ukryta za dotknięciem.”
- 3. Czy gracz czyta, skąd się bierze przedmiot, i czy ta wiadomość idzie z ręcznie pisanego opisu, czy z danych gry?
  - Answer: Gracz czyta, skąd się bierze przedmiot, a ta wiadomość idzie z danych gry (przepis, zasób na mapie, łup ze stworzenia, koszt ogniska); ręczny opis mówi tylko, czym rzecz jest i do czego służy.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „Tak, gracz czyta, skąd się bierze przedmiot, i ta wiadomość idzie z danych gry (przepis, zasób na mapie, łup ze stworzenia, koszt ogniska). Wtedy zostaje prawdziwa po zmianie danych, a ręczny opis mówi tylko, czym rzecz jest i do czego służy.”
- 4. Czy linia pochodzenia nazywa rzecz, której gracz jeszcze nie odkrył — na przykład „Wytwórz” przy suszonej jagodzie, zanim gracz odkrył tę czynność?
  - Answer: Tak: linia pochodzenia pokazuje to, co podają dane gry, niezależnie od tego, co gracz odkrył, a Zrozumienie się przez to nie zmienia i edytor programu dalej nie oferuje rzeczy nieodkrytej, tak jak karta mapy (D-328).
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08, przekazał rozstrzygnięcie agentowi: „Jak pokazać pochodzenie rzeczy, której sposobu zrobienia gracz jeszcze nie odkrył (suszona jagoda przed „Wytwórz”), rozstrzygnij sam według D-328 (karta mapy pokazuje wszystko z danych) i zapisz.”; D-328 w `foundations/decisions.md` na `f38cb91e`: „The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it: the program editor still offers no action or condition that the player has not discovered.”
- 5. Czy opisy dostają też stworzenia i warunki?
  - Answer: Tak, bo to ten sam mechanizm: stworzenia (`src/browser/sim/data/creatures.ts`) i warunki (`src/browser/sim/data/conditions.ts`) mają w danych katalog wierszy jak czynności i przedmioty, więc dostają pole opisu w wierszu; stworzenia pokazuje z opisem ekran Wiedza, warunki — wybór w oknie reguły i w oknie grupy.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „Tak dla stworzeń i warunków, jeśli to ten sam mechanizm (pole opisu w danych plus wyświetlenie), bez osobnej konstrukcji. Jeśli wychodzi drogo, tylko czynności i przedmioty, a reszta do Out of scope.”; `src/browser/sim/data/creatures.ts` i `src/browser/sim/data/conditions.ts` na `f38cb91e`: `CREATURES` i `CONDITIONS` to katalogi wierszy sprawdzane przez `satisfies`.
- 6. Kto pisze teksty opisów i co pilnuje, żeby zostały prawdziwe po zmianie danych?
  - Answer: Teksty pisze agent w cyklu zadania; test pilnuje, że żadnej rzeczy z danych nie brakuje opisu; prawdziwość po zmianie danych zapewnia to, że pochodzenie liczy się z danych, a nie stoi w tekście.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „Teksty pisze agent w cyklu. Test pilnuje, że żadnej rzeczy z danych nie brakuje opisu. Prawdziwość po zmianie danych zapewnia to, że pochodzenie liczy się z danych, a nie stoi w tekście.”
- 7. Co sprawdza test opisów w danych?
  - Answer: Tylko to, że opis jest niepusty po obcięciu spacji; kryterium akceptacji o liczbach i pochodzeniu w opisie pilnuje przegląd requestu.
  - Not chosen:
    - b) test dodatkowo odrzuca cyfry w opisie — „test cyfr dawałby fałszywe alarmy i przepuszczał liczby słowem, więc nie chroniłby tam, gdzie ma chronić”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1 a” oraz „1: test cyfr dawałby fałszywe alarmy i przepuszczał liczby słowem, więc nie chroniłby tam, gdzie ma chronić. Kryterium pilnuje przegląd.”
- 8. Gdzie w danych stoi opis przedmiotu, który jest zasobem (patyk, jagoda, mech, włókno, kamień, grzyb, zioło)?
  - Answer: W wierszu zasobu w `src/browser/sim/data/resources.ts`, czytany przez przedmiot tak jak pozostałe słowa rzeczy (`wordsOf` w `items.ts`); D-444 dostaje zdanie, że opis jest słowem rzeczy.
  - Not chosen:
    - a) opis w wierszu przedmiotu, jak u każdego innego przedmiotu, D-444 bez zmian — „Przy a nazwa zasobu stoi w wierszu zasobu, a jego opis w wierszu przedmiotu, czyli teksty jednej rzeczy w dwóch miejscach.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „2 b” oraz „2: b, wbrew rekomendacji. Sens D-444 to „wszystkie słowa rzeczy w jednym miejscu”. Przy a nazwa zasobu stoi w wierszu zasobu, a jego opis w wierszu przedmiotu, czyli teksty jednej rzeczy w dwóch miejscach. Przy b opis to kolejne słowo rzeczy, czytane przez wordsOf. D-444 dostaje zdanie, że opis jest słowem rzeczy.”

## Context

- Źródło zadania: uwaga 8 Mariusza z przejścia gry 6.12.2026, dosłownie: „W czynnościach i przedmiotach na ekranie wiedzy wydaje mi się, że brakuje jakiegoś opisu, który by tłumaczył co robi eksploracja na przykład, czym jest obchód itp. wydaje mi się też, że coś takiego też powinno być gdzieś dostępne w programie. Albo co robi otul. Albo czym jest suszona jagoda, bo mogę zbierać jagody, a nie wiem jak je można suszyć przy pierwszym zetknięciu.”
- „Eksploracja” z uwagi to czynność „Eksploruj” w danych gry.
- Stan kodu na `main`, commit `f38cb91e`: typy `ActionDef` w `src/browser/sim/data/actions.ts`, `ItemDef` w `src/browser/sim/data/items.ts`, wiersze `src/browser/sim/data/creatures.ts`, `src/browser/sim/data/conditions.ts` i ognisko w `src/browser/sim/data/campfire.ts` nie mają pola opisu; opis z danych ma dziś tylko gałąź drzewa umiejętności (`description` w `src/browser/sim/data/skills.ts`), którą ekran Wiedza pokazuje pod nazwą gałęzi.
- Przedmiot będący zasobem bierze słowa ze swojego wiersza zasobu (`wordsOf` w `items.ts`, D-444), żeby żadne słowo nie stało dwa razy.
- Ekran Wiedza buduje listę odkrytych rzeczy w funkcji `knownGroups` w `src/browser/view/knowledge-lines.ts`, a rysuje ją `src/browser/view/knowledge-screen.tsx`; rzeczy grupy stoją w kolumnach o szerokości co najmniej 12em (`src/browser/knowledge-screen.css`, reguła `.knowledge-things`).
- Wybór w oknie reguły rysuje `PickGrid` w `src/browser/view/rule-panel.tsx` z komórek wspólnej kontrolki `src/browser/view/controls/react-pick-cell.tsx`; komórka mieści dziś nazwę, ikonę i, gdy jest wyszarzona, powód. Tych samych komórek używa wybór wyposażenia na ekranie Postać.
- W układzie telefonu wybór stoi w dwóch kolumnach (styleguide, reguła „Program editor”).
- Wybór w oknie reguły od razu zmienia regułę i przechodzi do następnego pola (D-306), a zmiana kopii w trakcie przejścia zeruje passę (D-131), stąd odpowiedź 1 i drugie kryterium akceptacji.
- Pochodzenie każdego przedmiotu stoi już w danych gry, każdego w jednym miejscu: zasób ma wiersz w `src/browser/sim/data/resources.ts` i leży na kafelkach map, przedmiot wytwarzany ma przepis (`recipe` w `items.ts`), a skóra wilka, kieł wilka i futro niedźwiedzia są łupem stworzenia (`loot` w `creatures.ts`); ognisko ma swój koszt (`craft` w `campfire.ts`).
- Suszoną jagodę gracz odkrywa przy pierwszej zebranej jagodzie, a czynność „Wytwórz” dziś dopiero przy pierwszym zebranym mchu (D-121); doprecyzowywane równolegle zadanie the author's note of the task on the small readability fixes for a new player przesuwa odsłonięcie „Wytwórz” na pierwszy zebrany składnik dowolnego przepisu. Odpowiedź 4 obowiązuje w obu stanach.
- Styleguide przewiduje dla opisu rolę `text-secondary` („Opis, wyjaśnienie albo dopisek”) i w regule „Everything is done by touch…” wymaga, żeby „to, co gracz ma wiedzieć przed dotknięciem, stoi w spoczynku”.
- Niezmiennik `content-identifiers` zabrania plikom `src/browser/` spoza `src/browser/sim/data/` wpisywać nazwę mapy, zasobu, przedmiotu albo archetypu, więc teksty opisów stoją w danych gry, a linia pochodzenia bierze nazwy z danych.
- Część widoku trzyma już swój stan w trwałej pamięci przeglądarki: wpis `browser-view` w `foundations/part_map.md` wylicza, co tam trzyma (ostatnią ocenę programu i zapis stworzenia mapy), a najbliższym wzorem zapisu jest `src/browser/view/judging-cache.ts`; ustawienie przełącznika „Opisy” dopisuje się do tego wyliczenia.
- Testy widoku szukają komórki wyboru po jej tekście bez powodu (funkcja `nameOf` w `tests/view/rule-editor.test.mjs`, `tests/view/item-verb-panel.test.mjs` i `tests/view/gear-rule-panel.test.mjs` usuwa tylko `.pick-cell-reason`), więc opis w komórce zmienia to, co te funkcje porównują.
- Uwaga doradcy dnia z 8.12.2026: zasada „stara gra jako minimum” przestała obowiązywać, więc odwołanie D-416 do poprzedniej gry, loop, nie wiąże tego zadania.
- Zamknięte zadania o ekranie Wiedza: the author's note of the closed task on the screen Wiedza i the author's note of the closed task on the look of the screen Wiedza.

## Questions carried to cycle

- Gdzie w oknie reguły i w oknie grupy stoi przełącznik „Opisy” i jak wygląda.
- Brzmienie linii pochodzenia przedmiotu i ogniska na ekranie Wiedza.
- Rola i wielkość tekstu opisu i linii pochodzenia na ekranie Wiedza i w komórce wyboru (styleguide podaje dla opisu `text-secondary`; mapa ma precedens w `text` i w `text-secondary` w rozmiarze szczegółu), a w wyszarzonej komórce kolejność i kolor nazwy, opisu i powodu, które stoją w niej razem.
- Czy opis w komórce wyboru należy do dostępnej nazwy przycisku, czy jest jego opisem (`aria-describedby`); dziś powód należy do nazwy.

## Human actions

none

## Decisions in play

- D-416 — What does the screen Wiedza show? Brzmienie dziś: „Each thing of the Understanding on the screen stands with its icon from the game's data and its name, and a creature has its icon in the data, the wolf the icon `wolf-head` from game-icons.net, as in loop.” Zadanie zmienia to zdanie (odpowiedzi 2–4): każda rzecz stoi z ikoną, nazwą i pod nazwą swoim opisem z danych, a przedmiot i ognisko także z linią pochodzenia wyliczoną z danych.
- D-18 — Where does the game's content live? „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files. A game map, an item or a creature of a kind the simulation already handles is added by a change of data alone.” Zadanie go trzyma: opisy stoją w danych.
- D-306 — How does the rule panel take the player through a rule? „each pick changes the rule at once and moves to the next field, a pick of the value already picked included” Zadanie go nie zmienia; opis czyta się przed wyborem dzięki przełącznikowi.
- D-288 — How does the player write a program rule? „conditions, actions and targets stand as cells in groups that the keyboard can reach, the conditions in two columns, and what the player may not pick stands greyed with its reason.” Zadanie dodaje do okna przełącznik „Opisy” i opis w komórce.
- D-289 — What does the rule panel show greyed, and with which reason? „The pick of the rule panel holds nothing undiscovered” Zadanie go nie zmienia; linia pochodzenia na ekranie Wiedza niczego nie oferuje do wyboru.
- D-293 i D-363 — czas i cena czynności w komórce wyboru, na przykład „Wytwórz — ognisko (6 patyków)”. Zadanie ich nie zmienia; opis staje obok nich.
- D-328 — Does the card of a map show what the player has not discovered? „The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it: the program editor still offers no action or condition that the player has not discovered.” Wzór odpowiedzi 4.
- D-44 — Which controls do the screens of the browser view build on? „The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`” Przełącznik i opis w komórce budują się ze wspólnych kontrolek.
- D-396 — In which browsers and from which window size does the game have to work? „Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide” Dotyczy przełącznika.
- D-444 — How do the game's data tell an item from a resource? „Every item of the game has a row in the items' data, which holds its properties and its words — its name, the plural forms of its name, its icon and the title of its icon — […] An item that is a resource takes its words from its resource row, so that no word stands twice” Zadanie zmienia ją (odpowiedź 8): opis rzeczy jest jednym z jej słów, więc przedmiot będący zasobem bierze opis ze swojego wiersza zasobu.
- D-121 — What brings each action, item and condition of the first maps into the Understanding? „the first gathered berry brings the dried berry” oraz „the first gathered moss brings the bandage and „Wytwórz”” Zadanie go nie zmienia (zmienia go zadanie drobiazgów czytelności).

## Settlements to record

Candidates: 7 shown, 5 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Ekran Wiedza pokazuje zawsze, bez klikania, pod nazwą każdej odkrytej rzeczy jej opis z danych, a przy przedmiocie i ognisku także, skąd się go bierze. | sentence of D-416 | odpowiedzi 2 i 3 | czy opis stoi stale, czy po kliknięciu, i czy pochodzenie w ogóle stoi na ekranie |
| 2 | Okno reguły i okno grupy mają przełącznik „Opisy”, jeden dla obu okien, domyślnie włączony i zapamiętany w przeglądarce, który stawia opis z danych w każdej komórce wyboru czynności, warunku i przedmiotu. | decision | odpowiedź 1 (z *Not chosen*) | linię pod siatką na kursor albo opis zawsze w komórce |
| 3 | To, skąd się bierze przedmiot, gra wylicza z danych (przepis, zasób na mapie, łup ze stworzenia, koszt ogniska), a ręczny opis rzeczy jest jednym krótkim zdaniem o tym, czym rzecz jest i do czego służy, bez liczb i pochodzenia, które dane trzymają w innych polach. | decision | odpowiedzi 1, 3 i 6 | opis z przepisem i liczbami wpisanymi w tekst, który rozjedzie się z danymi |
| 4 | Linia pochodzenia nazywa czynność, przedmiot i stworzenie z danych także wtedy, gdy gracz ich nie odkrył; Zrozumienie się przez to nie zmienia. | sentence of the decision of row 3 | odpowiedź 4; doradca dnia w imieniu Mariusza, 2026-12-08: „3 przyjmuję” oraz „3: ustalenie przyjęte, zgodne z D-328.” | ukrycie nieodkrytej nazwy albo napis „jeszcze nieodkryte” zamiast „Wytwórz” |
| 5 | Opis rzeczy jest jednym z jej słów, więc przedmiot będący zasobem bierze opis ze swojego wiersza zasobu, jak nazwę i ikonę. | sentence of D-444 | odpowiedź 8 (z *Not chosen*) | opis zasobu w wierszu przedmiotu, a nazwa w wierszu zasobu |

## Out of scope

- Opis w wyborze wyposażenia na ekranie Postać, który używa tych samych komórek wyboru.
- Lista map, na których leży zasób, w linii pochodzenia.
- Opisy warunków na ekranie Wiedza, którego lewa część nie pokazuje warunków (D-416).
- Opisy miejsc wyposażenia, które warunek „Puste” oferuje jako cel (`placePick` w `src/browser/view/program-editor.ts`).
