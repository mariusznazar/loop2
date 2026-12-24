---
title: "Ruchy pozostałych czynności — każda czynność poza walką i zbieraniem ma w scenie własny ruch i rzecz"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie, loop2]
related: the notes of the project and its plan, in the author's backlog
---

# Ruchy pozostałych czynności — każda czynność poza walką i zbieraniem ma w scenie własny ruch i rzecz

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — ruchy-pozostalych-czynnosci
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 8): „Każda czynność poza walką i zbieraniem, którą zadanie zastanie w grze — droga, ognisko, jedzenie, opatrywanie, wytwarzanie, naprawa, zakładanie, wyrzucanie i czary — ma w scenie własny ruch i rekwizyt, po którym gracz ją rozpoznaje; dzisiejsze ognisko zostaje.”
- Dziś „Eksploruj”, „Wędruj”, „Idź” i „Idź — ognisko” to ten sam bieg do prawego brzegu, po którym postać stoi. Przy pozostałych siedemnastu czynnościach postać tylko stoi, przy ognisku albo tam, gdzie była. Gracz nie widzi więc, co robi jego program.

### To do

1. Każda z 21 czynności z tabeli niżej ma własny ruch i własną rzecz w ręce.
   - Ruchy działają na magu i na rzemieślniku, zwróconych w obie strony.
   - Tabela mówi, po czym gracz ma poznać czynność. Dokładne pozy, rytm i wygląd rzeczy dobiera wykonawca.
   - Pozy składają się z rysunków części, które obie postacie już mają: siad, kucanie i klęczenie z nogi `bent`, wyciągnięta noga z `ahead`.
   - „W drodze” znaczy: zanim postać dojdzie na miejsce, przez 640 ms. „Na miejscu” znaczy: przez resztę czynności. Gdzie tabela nie mówi o drodze, postać biegnie jak dziś.

   | Czynność | Co robi postać | Co trzyma | Gdzie |
   |---|---|---|---|
   | „Eksploruj” | w drodze biegnie jak dziś; na miejscu patrzy przez lunetę, opuszcza ją i pochyla się nad ziemią | luneta | prawy brzeg |
   | „Wędruj” | równy, spokojny krok z podpieraniem się, w drodze i na miejscu | kostur | prawy brzeg |
   | „Idź” | szybki krok z ręką wyciągniętą przed siebie, w drodze i na miejscu | pusty kosz | prawy brzeg |
   | „Idź — ognisko” | pochylony, ciężki krok, w drodze i na miejscu | wiązka chrustu na ramieniu | prawy brzeg |
   | „Wyrzuć” | odwraca worek do góry dnem i wytrząsa | worek | gdzie stoi |
   | „Wytwórz — ognisko” | klęczy i układa krąg przed sobą | kamień paleniska | ognisko |
   | „Zapal — ognisko” | stoi pochylona, wyciąga nad palenisko rękę | płomyk nad dłonią | ognisko |
   | „Skrzesaj — ognisko” | klęczy i uderza rzeczą o rzecz tuż nad paleniskiem | krzesiwo i snopek suchej trawy | ognisko |
   | „Zasil” | schyla się, wkłada drewno do ognia, prostuje się po następne | szczapa | ognisko |
   | „Zapal” (rzecz) | stoi prosto, zbliża dłoń do końca gałęzi i unosi zapaloną | gałąź z płonącym końcem | gdzie stoi |
   | „Skrzesaj” (rzecz) | kuca i krzesze na trzymaną przed sobą gałąź | krzesiwo i gałąź owinięta hubką | gdzie stoi |
   | „Zjedz” | siedzi, ręka wędruje od miski do ust | miska | gdzie stoi |
   | „Opatrz” | siedzi z wyciągniętą nogą i owija ją | opatrunek albo okład, zależnie od celu | gdzie stoi |
   | „Załóż” | stoi, przeciąga pas wokół siebie i zapina | pas z klamrą | gdzie stoi |
   | „Wytwórz” | klęczy na jednym kolanie i uderza z góry w trzymany kawałek | młotek i klocek | gdzie stoi |
   | „Napraw” | siedzi i okręca ręką trzonek | trzonek ze sznurem | gdzie stoi |
   | „Naostrz” | klęczy i przesuwa ostrze tam i z powrotem | toporek i osełka | gdzie stoi |
   | „Załataj” | siedzi, ręka z igłą idzie wysoko w górę i wraca | igła z nicią i płat ubrania | gdzie stoi |
   | „Otul” | stoi, rozkłada ręce i krzyżuje je na piersi | wstęga ciepłego światła | gdzie stoi |
   | „Wyczuj” | stoi nieruchomo z ręką poziomo przed sobą, rzecz drga | rozwidlona różdżka | gdzie stoi |
   | „Odnów” | stoi, trzyma trzonek pionowo i przesuwa wzdłuż niego dłoń | świetlista kula i trzonek | gdzie stoi |

2. Ruchy stoją we własnym pliku danych, `src/browser/sim/data/movements-doings.ts`, który `movements.ts` dołącza do `MOVEMENTS` i `PLAYS` po jednej linii.
   - Czynność, którą cykl zastanie w grze ponad te z tabeli, a która jest poza walką i zbieraniem, dostaje ruch i rzecz tak samo.
   - Ruchy się powtarzają, dopóki czynność trwa. Wyjątkiem jest „Załóż”: gra raz i trwa najwyżej sekundę, bo tyle ma przy 1×, a w walce ten sam ruch bierze zadanie 6. Ruch „Wyrzuć” też mieści się w sekundzie.
   - W walce „Załóż” wygląda jak dziś, dopóki nie pokaże go zadanie 6.
   - Każdy ruch wskazuje obraz, na którym stoi przy ograniczonym ruchu, i na tym obrazie widać trzymaną rzecz.
3. Rzeczy z tabeli dostają własne rysunki w duchu Pixel Crawler, nieprzerysowane z żadnej paczki.
   - Różnią się kształtem, nie samym kolorem.
   - Rysunki opatrunku i okładu są zrobione tak, żeby zadanie 6 wzięło je bez zmiany do „Ucisku”.
   - Toporek jest tu narzędziem „Naostrz”. Rysunki broni robi zadanie 6, a to zadanie żadnej nie rysuje ani na nie nie czeka.
   - Iskry i płomienie w ręce nie błyskają częściej niż trzy razy na sekundę.
   - Płomyk, wstęga, kula i płonąca gałąź same nie świecą: scena rysuje je jak każdą rzecz w ręce i nocą przyciemnia razem z postacią.
   - Przy prawym brzegu sceny rzecz potrzebna do rozpoznania czynności mieści się w kadrze: od środka postaci do brzegu jest tam 29 pikseli sceny.
4. Postać robi swoje zwrócona we właściwą stronę.
   - Przy czterech czynnościach na ognisku jest zwrócona do ogniska. Dziś zostaje zwrócona tak, jak szła, więc gdy przychodzi z prawej, stoi do ognia plecami.
   - Przy czterech czynnościach drogi jest na miejscu zwrócona w prawo, także po walce, w której odwróciła się w lewo.
   - Strona wynika z danych miejsca, a nie z listy nazw czynności w kodzie sceny. Kształt tych danych ustala zadanie 7, a to zadanie go rozszerza, z gałęzi zadania 7 albo z `main`. Gdy to zadanie scala się pierwsze, ustala kształt samo, a zadanie 7 go przejmuje.
5. Miejsca, do których postać idzie, i obrazki ogniska się nie zmieniają.
6. Test pilnuje, że każda czynność w danych gry, która nie jest czynnością walki ani „Zbierz” i „Obchód”, ma ruch, którego nie ma żadna inna czynność, i co najmniej jedną rzecz, której nie ma żadna inna z tej grupy.
   - Listę czynności bierze z danych gry, bez listy wyjątków.
   - Nowa czynność bez ruchu albo rzeczy nie przechodzi. Komunikat podaje jej nazwę i odsyła do rozdziału „Movements” skilla `loop2-scene-art`, bo kto ją dodaje w innym projekcie, tego dokumentu nie zna.
   - Test stoi w osobnym pliku. Sprawdza też, że ruchy tej grupy przesuwają postać o całe piksele i że „Załóż” i „Wyrzuć” mieszczą się w sekundzie.
7. Ruch próbny i jego rzecz znikają ze strony przeglądu rysunków, jeśli nie usunęło ich wcześniej zadanie 6 albo 7. Co usunąć, wylicza skill `loop2-scene-art`, „A drawing that is missing, and the page”.
8. Nowe rysunki stoją w spisie obrazków w `README.md` i w tabeli `PACK_OF_SPRITE` w `tests/view/icons.test.mjs`.

### Acceptance criteria

- Agent obejrzał każdy ruch na stronie przeglądu i w działającej grze, na magu i na rzemieślniku, w obu wielkościach sceny i przy ograniczonym ruchu. Prośba o scalenie pokazuje każdy ruch w ruchu, bo obie postacie wybrał Mariusz. Może je obejrzeć, ale scalenie na jego słowo nie czeka: ruch da się poprawić później.
- Agent, który tych ruchów nie robił, obejrzał je w wielkości telefonu, bez napisów, jako kolejne klatki w ruchu. Najpierw nazwał każdy własnymi słowami, a dopiero potem dostał listę czynności i dopasował do niej ruchy. Prośba o scalenie podaje oba wyniki. Pary, które pomylił, są poprawione albo wymienione w prośbie o scalenie.
- Agent ocenił w przeglądarce, czy chodzenie w miejscu przy prawym brzegu nie wygląda dziwnie, a prośba o scalenie pokazuje je Mariuszowi w ruchu, z tym pytaniem. Gdy wygląda dziwnie, cykl sam wybiera spokojniejszą drogę: postać dochodzi do brzegu i tam staje. Prośba pokazuje wtedy obie drogi na nagraniu, a D-720 mówi o tej, która weszła. Scalenia to nie wstrzymuje.
- Rzeczy, które mają wyglądać na świecące, są rozpoznawalne także nocą. Sprawdza to wykonawca, gdy na `main` są już krajobrazy z zadania 3; gdy to zadanie scala się wcześniej, sprawdza to zadanie 3 po dołączeniu `main`.
- W żadnym ruchu ręka ani rzecz nie zasłania całej twarzy przez cały ruch, chyba że tak ma być, jak przy lunecie.

### Questions to settle

Drogi przyjęte tymczasowo nie są decyzjami Mariusza.

- Q1. Po czym gracz poznaje każdą z 21 czynności?
  - Answer: po ruchu i rzeczy z tabeli w *To do* 1. Wszystkie rzeczy postać trzyma w rękach, a obok niej nic nowego nie staje.
  - Not chosen:
    - rzeczy stojące obok postaci, na przykład pniak albo koło szlifierskie — czytelniejszy warsztat, ale postać robi te czynności tam, gdzie akurat stoi, więc rzecz stawałaby na rekwizytach zasobów i na ognisku, a scena potrzebowałaby nowego kodu
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q2. Co robi postać przy prawym brzegu przez resztę „Wędruj”, „Idź” i „Idź — ognisko”?
  - Answer: idzie dalej w miejscu, swoim krokiem. Przy kilku takich czynnościach z rzędu postać już stoi przy brzegu i drogi nie ma, więc tylko ten ruch mówi, że idzie. Wątpliwość zapisana w D-445, przy innym ekranie: „a mage walking in place with no background moving behind it may look strange, which nobody checked”. Sprawdza ją dopiero ten cykl.
  - Not chosen:
    - stoi, jak dziś — nic nie przebiera nogami w miejscu, ale przez większość drogi nie widać, że postać idzie
    - wraca na lewo i przechodzi scenę od nowa — widać prawdziwą drogę, ale zmienia to, dokąd postać idzie (D-318 w definicji), i miesza się z podchodzeniem do rekwizytów
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q3. Czy rzecz w ręce zależy od tego, co postać je, wytwarza, zakłada, zapala albo wyrzuca?
  - Answer: nie, czynność ma jedną rzecz. Wyjątkiem jest „Opatrz”, bo opatrunek i okład i tak są potrzebne zadaniu 6 do „Ucisku”.
  - Not chosen:
    - osobny rysunek dla każdego przedmiotu — widać, co postać je albo robi, ale to kilkadziesiąt rysunków, a każdy nowy przedmiot dokłada następny
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q4. Jak wpisać do spisu decyzji zdanie o rytmie ruchu poza walką? Definicja mówi: „Outside a fight a movement keeps its own beat at every pace, so at a faster pace a movement may be cut short, show as a glimpse or not show at all.” Scalona później decyzja D-710 mówi, że ruch, który się nie powtarza, przyspiesza i mieści się w krótszym czasie. Dotyczy to „Załóż”. Oba zdania naraz sobie przeczą.
  - Answer: „Outside a fight a movement that repeats keeps its own beat at every pace, so at a faster pace it may be cut short, show as a glimpse or not show at all.” Definicja przejmie to zdanie przy najbliższej zmianie, najpóźniej przed dokumentem zadania 16.
  - Not chosen:
    - brzmienie z definicji bez zmiany i „Załóż” jako ruch powtarzany — definicja zostaje, ale w turze walki krótszej niż ruch „Załóż” urwałoby się w połowie, a zdanie i tak przeczyłoby D-710 przy każdym późniejszym ruchu, który się nie powtarza
  - Source: doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „4 a”

## Context

- Cykl rusza od `main` 6f6a61a5 albo późniejszego. Krajobrazy czytane na gałęzi `task/krajobrazy-map` f1462047. Żadna otwarta prośba nie musi się scalić wcześniej.
- Może iść obok zadań 6, 7 i 15 oraz obok zadania 3, które trwa. Kto scala jako drugi, dołącza `main`, łączy obie zmiany i powtarza testy.
- Miejsca wspólne z innymi zadaniami:
  - 7: `movements.ts` (po jednej linii), usunięcie ruchu próbnego, D-720, D-317, `scene-picture-coverage` i strona, w którą patrzy postać: `propSide` w `scene-gathering.ts`, `facingAfter` w `scene-memory.ts`, `characterThing` w `scene-timeline.ts`;
  - 6: `movements.ts`, `THINGS` w `figures.ts`, te same wpisy; bierze stąd ruch „Załóż” i rysunki opatrunku i okładu;
  - 9: ubrania na postaci. Kto scala jako drugi, sprawdza je na ruchach, które są wtedy w grze, przede wszystkim siedząc, klęcząc i kucając, i poprawia kolejność warstw tam, gdzie ubranie jest zasłonięte albo leży nie na swoim miejscu;
  - 15: podmienia obrazek ogniska, więc drugie z nich ogląda ruchy przy wybranym ognisku;
  - 3: `scene.ts` i `scene-timeline.ts`, w innych miejscach. Gdy scali się wcześniej, ruchy ogląda się także na nowych krajobrazach i nocą.
- Obowiązek własnego obrazu dla czynności poza walką i zbieraniem zaczyna się od scalenia tego zadania, jeśli wejdzie ono przed 6 (dziennik planu, 2026-12-23). Projekt 3 dołoży takie czynności: zaklinanie i piec, a wydobycie zatrzyma ten sam test, jeśli nie będzie zwykłym „Zbierz”. Każda wnosi swój ruch i rzecz sama.
- „Skrzesaj — ognisko”, „Skrzesaj”, „Naostrz” i „Załataj” weszły bez własnego ruchu (prośba 245). Dziennik planu przypisuje te zaległości temu zadaniu.
- Czynności są w `src/browser/sim/data/actions.ts`. Czynność walki ma tam pole `combat`; „Załóż” ma zamiast niego `alsoInCombat`. W walce scena nie dostaje dziś żadnej czynności (`doing` w `scene-picture.ts`), więc ruch dodany samymi danymi tam nie zagra.
- Sposób dodania ruchu i rzeczy opisuje skill `loop2-scene-art`, „Movements”. Obie postacie mają wszystkie rysunki części, a `THINGS` jest dziś puste.
- Dokąd idzie postać, mówi `goalOf` w `src/browser/view/scene-actions.ts`, a w którą stronę patrzy, `facingAfter` w `scene-memory.ts`. Zwrot do rekwizytu (`propSide` w `scene-gathering.ts`) zna dziś tylko zasoby.
- Minuta gry to przy 1× sekunda. „Wyrzuć” i „Załóż” trwają więc sekundę, „Eksploruj” dwadzieścia.
- Rysunku postaci, który wybrał Mariusz, nie zmienia się bez niego; nowy ruch wolno dodać bez pytania (D-415).
- Nowe decyzje tego cyklu dostają numery od D-870 do D-889.
- Każde scalenie do `main` od razu aktualizuje grę na serwerze.
- Wytyczne: `coding.md`, `coding-content-data.md` (nowy plik danych dostaje wiersz w jej tabeli), `coding-browser-module.md`, `testing.md` i `styleguide-browser-view.md` w `guidelines/` oraz `src/browser/AGENTS.md`.

## Questions carried to cycle

- Którym obrazom ruchu trzeba innej kolejności rysowania ręki, rzeczy i głowy. W ruchu próbnym patyk zasłaniał twarz (uwaga z prośby 246).
- Jak podać w danych stronę, w którą postać jest zwrócona przy ognisku i przy prawym brzegu, jeśli nie ustaliło tego zadanie 7.
- Czy rzeczy stoją w osobnych plikach, czy w jednym arkuszu.

## Human actions

none

## Decisions in play

Obecne brzmienia są z `foundations/decisions.md` i `foundations/invariants.md` na `main` 6f6a61a5, a brzmienia z definicji z *Projected foundation changes*, odcisk 6bef9e63.

### Co to zadanie wpisuje

Każde angielskie brzmienie niżej mówi tylko to, co jest prawdą przy scaleniu tego zadania. Rozszerzają je zadania, które wchodzą po nim.

- D-720, „How does the scene show what the character does?”. Na `main` jest tylko zdanie o rekwizycie zasobu i ono zostaje. To zadanie dopisuje część z definicji o czynnościach poza walką i zbieraniem oraz trzy przyjęte zdania z *Settlements to record*. Walkę dopisuje zadanie 6, zbieranie 7, rzeczy noszone 9, a wpis kończy 16.

  > Outside a fight the scene shows every action but „Zbierz” and „Obchód” by a movement and a prop of its own, so that a player who reads no word tells one of them from another at 1×. The game's data name the movement and the prop of each of these actions, and both enter the game together with the action.
  >
  > The prop is held in the hand and tells which action the character does, not which item is its target; only at „Opatrz” does it differ with the item. At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge, where at the last three it walks on in place for as long as the action lasts.
  >
  > Outside a fight a movement that repeats keeps its own beat at every pace, so at a faster pace it may be cut short, show as a glimpse or not show at all.

  Ostatni akapit (Q4) wpisuje to z zadań 7 i 8, które scala się pierwsze.
- `scene-picture-coverage`. Zdanie z `main` o zasobach rozszerza się o czynności tej grupy:

  > Every resource, and every action other than the actions of a fight, „Zbierz” and „Obchód”, that the game's data hold names in those data a picture for the scene that no other of them names.
- D-317, jeśli zadanie 7 nie wpisało wcześniej zdania o ruchach czynności. Zdanie o pogodzie wpisuje zadanie 3, a o walce 6:

  > Under the setting for reduced motion the movements of the actions outside a fight stand still as pictures.
- D-318: reguła i testy się nie zmieniają. W *Rationale* przestają być prawdą słowa „the scene holds no picture of either” o „Wytwórz” i „Opatrz”, a w *Rejected* słowa „that no source asks for” o obrazie opatrywania. Cykl poprawia tylko te dwa miejsca.
- D-373, z definicji, jeśli nie wpisało tego zadanie 15: „the same flame on the same stones, made from the frames of the full flame in its colours, in the same number of frames and at the same beat, from a sprite file of its own”. Dzisiejsze ognisko już to spełnia, więc kod się nie zmienia.

### Czego to zadanie się trzyma

- D-18: „A new movement of a character is added by a change of data alone, with no exception for one action in the code of the scene.”
- D-271: „The game's own drawings are the source of its pictures: the characters, the creatures, the plants and the things, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack.” i „a character, a creature or a thing comes from a file”, więc płomyk, wstęga i kula w ręce też są plikami.
- D-318: „with „Wytwórz — ognisko”, „Zapal — ognisko”, „Skrzesaj — ognisko” and „Zasil” with every fuel to the place of the campfire, with „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” to the right edge of the scene […] At every other action, and in a fight, it stays where it stands.”
- D-319: „The walk of the mage to its place lasts 640 ms […] at every pace”.
- D-349: postacie i rekwizyty mają równe piksele.
- D-415: „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human” i „A movement drawn for a character or a creature whose drawing the human chose enters the game without asking the human again; the request of the change shows it in motion”.
- D-600: „The page shows everything the game's data give the scene to draw”.
- D-710: „Given less time than its length, the whole movement goes faster, and given more it goes no slower; one that does not repeat stands on its last image for as long as what the character does goes on.”
- D-711: „moved by whole pixels and turned by quarter turns alone” i „A held thing is a picture of its own, held by its grip at the hand.”

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-24

Wszystkie trzy to propozycje agenta, które przyjął doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „5 a, przyjmuję wszystkie siedem zdań”. Angielskie brzmienie stoi w *Decisions in play*, D-720.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przy czynności na ognisku postać jest zwrócona do ogniska, a przy czynności drogi, na miejscu, w prawo. | sentence of D-720 | To do 4 | Zostawiłby zwrot z drogi, więc postać przychodząca z prawej klęczałaby plecami do ognia. |
| 2 | Przy „Wędruj”, „Idź” i „Idź — ognisko” postać przy prawym brzegu idzie dalej w miejscu, dopóki czynność trwa. | sentence of D-720 | Q2 | Zagrałby krok tylko w drodze, a potem postać by stała. |
| 3 | Rzecz w ręce mówi, jaką czynność robi postać, a nie jaki przedmiot jest jej celem; różni się tylko przy „Opatrz”. | sentence of D-720 | Q3 | Następne zadanie rysowałoby osobną rzecz dla każdego nowego przedmiotu. |

## Out of scope

- Ruchy walki, „Ucisk” i broń: zadanie 6. Ruchy „Zbierz” i „Obchód”: zadanie 7. Rzeczy widoczne na postaci po „Załóż”: ubrania zadanie 9, broń zadanie 16. Następca ogniska: zadanie 15.
- Czary „Żar” i „Szron”: zadanie 6.
