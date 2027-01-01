---
title: "loop2: zapis podróży — trwająca podróż przechodzi przez zapis i wczytanie gry"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author"]
---

# loop2: zapis podróży — trwająca podróż przechodzi przez zapis i wczytanie gry

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — zapis-podrozy
Defect introduced by: none

## Description

### Need

- Po zadaniu przebieg-podrozy postać umie iść w podróż, ale zapis gry podróży nie obejmuje: po zamknięciu strony podróż by zniknęła, razem z rzeczami postaci.
- Podróż trwa 10–30 minut, a zamknięcie gry ma ją tylko zatrzymać. Zapis musi więc być gotowy, zanim gracz wyśle pierwszą postać (pierwsza-podroz).
- Gracz tej zmiany jeszcze nie widzi, bo nie może wyruszyć.

### To do

1. **Zapis obejmuje podróż**, trwającą, zatrzymaną i skończoną, która czeka na „Restart” albo „Zakończ”: cały jej stan razem ze światem, wersją programu z niezapisanymi zmianami, listą „Wynieś” i tym, co gra trzyma dla niej osobno od ręcznego przejścia mapy (liczniki reguł, pauza, nowe odkrycie, niepełna sekunda zegara). Zatrzymana podróż to w tym opisie podróż trwająca.
2. **Wczytanie.**
   - Trwająca podróż wraca w tej samej minucie, w pauzie, do „Wznów”. Czas między zapisem a wczytaniem jej nie posuwa.
   - Po „Wznów” biegnie minuta po minucie tak, jakby zapisu nie było.
   - Skończona wraca tak, jak się skończyła. Łup nie trafia do skrzynki drugi raz, a śmierć nie zabiera nic drugi raz.
   - Ręczne przejście mapy i pętle innych postaci wczytują się jak dziś, także obok podróży.
3. **Odmowa.** Wczytanie odmawia dokumentowi, w którym podróż jest źle zbudowana albo przeczy reszcie zapisu, tak jak przy ręcznym przejściu mapy. Odmawia między innymi, gdy:
   - postaci z podróży nie ma w drużynie albo jest naraz w przejściu mapy czy w pętli, także gdy podróż jest skończona i czeka na „Zakończ”;
   - kafelek świata jest odkryty dwa razy, brakuje odkrytego kafelka obozu albo brakujące sztuki należą do nieodkrytego kafelka lub do rzeczy, której na nim nie ma;
   - minuty czynności nie sumują się do minuty podróży.

   Odmową nie jest postać na nieodkrytym kafelku, bo na mapie też może tam stać, ani więcej brakujących sztuk, niż kafelek ma: rzeczy tam wtedy po prostu nie ma.
4. **Nowa wersja gry** kończy trwającą podróż tak, jakby postać bezpiecznie wróciła:
   - postać ma na sobie to, co miała w podróży, a cały plecak idzie do skrzynki, o ile jest miejsce, bez względu na listę „Wynieś”; co się nie zmieści, przepada i jest wymienione;
   - w skrzynce miejsce dostaje najpierw wyposażenie, które nie ma miejsca na postaci, jak dziś, potem plecak z ręcznego przejścia, z podróży i na końcu z pętli;
   - obóz przejmuje sytość i energię natury postaci z podróży;
   - niezapisane zmiany programu zostają jako nowy program „{nazwa} (z podróży)”;
   - wskrzeszenie się nie zużywa, a wprawy za powrót nie ma, bo do zadania rekordy-i-wprawa nie płaci jej żaden powrót; wprawa nabrana w drodze przepada.
5. **Skończona podróż przy nowej wersji gry** nie oddaje niczego drugi raz. Śmierć, której gra jeszcze nie rozliczyła, rozlicza się najpierw. Po powrocie obóz przejmuje sytość i energię natury postaci, a po śmierci postać ma te, z którymi wyruszyła. Niezapisane zmiany programu zostają jak w punkcie 4.
6. **Uszkodzona podróż** kończy się tak samo, z tym, co da się z niej odczytać:
   - gdy nie da się odczytać, czy się skończyła, nic nie oddaje, a rzeczy, których postać nie ma na sobie, są wymienione jako stracone; w obozie postać ma wtedy sytość i energię natury sprzed wyruszenia, a zdania o bezpiecznym powrocie nie ma;
   - gdy przepadła sama postać, jej wyposażenie i plecak idą do skrzynki;
   - część, której nie da się odczytać, nazywa się w komunikacie „Podróż”;
   - czytnik nigdy nie rzuca błędem i zawsze daje grę, którą wczytanie przyjmuje.
7. **Wyzerowanie gry** zamyka podróż jak ręczne przejście mapy, bez wprawy:
   - „Mapy” — wyposażenie zostaje przy postaci, plecak idzie do skrzynki, a sytość i energia natury są te sprzed wyruszenia, chyba że postać zdążyła wrócić;
   - „Postacie” i „Odkrycia” zabierają podróż razem z postacią i plecakiem;
   - przy tych polach niezapisane zmiany programu zostają jak w punkcie 4, chyba że zaznaczone są też „Programy”;
   - „Programy” i „Skrzynka” same zostawiają podróż w toku; po „Programy” idzie dalej ze swoją wersją programu;
   - „Wszystko” daje nową grę bez podróży.
8. **Napisy**, wszystkie widoczne tylko wtedy, gdy zapis obejmuje podróż; poza nimi żaden napis się nie zmienia:
   - zapis za duży: „Nie udało się zapisać postępu: stan gry jest za duży. Zakończ podróż, zatrzymaj pętle albo usuń niepotrzebne programy.”, także gdy podróż jest skończona i czeka na „Zakończ”;
   - komunikat po nowej wersji gry albo po uszkodzonym zapisie, gdy podróż trwała: „Podróż zakończyła się bezpiecznym powrotem do obozu.”, zaraz po zdaniu „Trwające wyprawy i pętle zostały zakończone.”, które stoi dalej tylko wtedy, gdy trwało przejście mapy albo pętla;
   - komunikat o zachowanym programie: „Niezapisane zmiany z podróży zapisano jako program „{nazwa}”.”, osobno od takiego zdania o wyprawie;
   - okno „Zacznij od nowa” przy „Mapy”, „Postacie” albo „Odkrycia”: „Trwająca podróż się zakończy.”, tylko gdy trwa, a o jej niezapisanych zmianach te same zdania co dziś, ze słowem „podróży” w miejscu „wyprawy”, także gdy jest już skończona; dzisiejsze zdania o plecakach i skrzynce zostają;
   - zdanie po wyzerowaniu: „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z podróży zapisano jako program „{nazwa}”.”, a gdy zachowane są dwa programy: „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany zapisano jako programy „{nazwa z wyprawy}” i „{nazwa z podróży}”.”
9. **Numer wersji zapisu** rośnie do następnego po tym z zadania przebieg-podrozy. Zapis starszej wersji nie ma podróży i przechodzi do nowej bez zdania o niej.

### Acceptance criteria

- Test przerywa podróż zapisem i wczytaniem w kilku miejscach: w środku czynności, z płonącym ogniskiem i z brakującymi sztukami na kafelkach. Po „Wznów” przebiega ona dalej tak samo jak podróż bez przerwy.
- Test rozmiaru dowodzi, że cały zapis zajmuje najwyżej 56 KB (57 344 bajty), czyli mieści się w 64 KB z zapasem 8 KB: pełny dokument z testów, z ręcznym przejściem i pętlami, a do niego podróż w najgorszym wypadku po 1800 minutach. To samo dla typowej podróży po 3600 minutach. Test podaje zmierzone bajty.
- Test wczytuje podróż skończoną śmiercią i skończoną powrotem i pokazuje, że skrzynka, wskrzeszenia i postać zostają takie, jakie były.
- Test prowadzi przez nową wersję gry zapis z ręcznym przejściem, podróżą i pętlą trzech postaci, przy skrzynce prawie pełnej i z niezapisanymi zmianami w obu programach.
- Istniejące testy, które psują każde pole i każdą wartość zapisu, obejmują też pola podróży.

### Questions to settle

- 1. Czy trwająca podróż po ponownym otwarciu gry czeka na „Wznów”?
  - Answer: Tak, stoi w tej samej minucie, jak dziś ręczne przejście mapy. Przyjęty koszt: do zadania 10 planu łatwo nie zauważyć, że podróż stoi.
  - Not chosen: rusza sama — bez klikania, ale postać może zginąć, zanim gracz znajdzie jej ekran, i gra robi co innego niż przy mapie.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „1 a”.
- 2. Jak nazywa się program zachowany z przerwanej podróży?
  - Answer: „{nazwa} (z podróży)”. Przyjęty koszt: drugi dopisek w grze.
  - Not chosen: „(z wyprawy)”, jak przy mapie — nic nowego, ale dwóch zachowanych naraz programów gracz nie odróżni.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a”.
- 3. Czyje rzeczy dostają miejsce w prawie pełnej skrzynce, gdy nowa wersja gry kończy naraz wyprawę na mapę, podróż i pętle?
  - Answer: Najpierw plecak z wyprawy na mapę, potem z podróży, na końcu z pętli. Przyjęty koszt: łup z długiej podróży może przepaść przez drobiazgi z mapy.
  - Not chosen: najpierw podróż — jej łup jest najbezpieczniejszy, ale zmienia się dzisiejsza zasada dla map.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”.
- 4. Czy pasują napisy z punktu 8?
  - Answer: Tak.
  - Not chosen: dodać napisy dopiero w zadaniu 4 planu — to zadanie jest mniejsze, ale komunikat o za dużym zapisie definicja daje właśnie tutaj.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „4 tak”.
- 5. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: po nowej wersji gry postać ma w obozie sytość i energię natury z podróży, a po wyzerowaniu te sprzed wyruszenia; podróż, o której nie wiadomo, czy się skończyła, nic nie oddaje; skończona wraca skończona i nic nie dzieje się drugi raz; nadmiar brakujących sztuk się wczytuje, a brakujące sztuki rzeczy, której na kafelku nie ma, to uszkodzony zapis; test pilnuje 56 z 64 KB; wprawa i rekordy należą do zadania 9, a chwile zapisu i ekran po wczytaniu do zadania 4.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „5 tak”.

## Context

- Cel w planie: „Trwająca podróż przechodzi przez zapis i wczytanie gry, nowa wersja gry kończy ją jak bezpieczny powrót, wyzerowanie gry jak przejście mapy, a cały zapis mieści się w limicie.”
- Definicja projektu, „In scope”, punkty 7, 33 i 35 (z ostatniego tylko komunikat o za dużym zapisie), oraz rachunek rozmiaru w „Inputs and constraints”.
- Kod odczytany 2026-12-31 na `origin/main` `47a900b30`, przed scaleniem tuszy i zadań 1 i 2 planu.
- Pliki w `src/browser/sim/`:
  - `saved-game.ts` (`game`, `mapRun`, `plainMapRun`, `record`, `GAME_KEYS`); obcy albo brakujący klucz to odmowa;
  - `journey-world.ts` (`saveJourneyWorld` i `readJourneyWorld`); komentarz mówi „a form from elsewhere is not checked here”, więc sprawdzenie świata jest do dopisania;
  - `closed-outings.ts` (`closedOutings`), `carried-outings.ts`, `carried-closing.ts` (`runFate`, `readOutings`, `teamBesideOutings`, `closed`);
  - `carried-save.ts` (`PART_NAMES`, `carriedReturn`, `CarryingReport` z jednym `keptProgram`), `reset-scope.ts` (`resetByScope`, jedno `keptName`) i `kept-copy.ts` (przyrostek „(z wyprawy)”).
- Napisy w `src/browser/view/`: `save-failures.ts` (`TOO_LARGE`), `carried-notice.ts`, `start-anew-lines.ts` (`startAnewConsequences`), `previous-save-lines.ts` (`partResetSentence`). Objaśnienia pól okna „Zacznij od nowa” są stałe i zostają, bo gracz nie zna jeszcze podróży.
- `plainMapRun` czyta `mapId` i skończoną listę kafelków, a miejsca sprawdza po tej liście; podróż ma tam świat bez granic.
- Rozmiar świata mierzy już `tests/sim/journey-size.test.mjs`, a pełny dokument daje `DOCUMENT` w `tests/sim/saved-game-fixture.mjs`. Rachunek z planu: 30 KB pełnego zapisu, 9 KB stanu podróży i 11 KB świata, razem około 50 KB.
- Podróż w tym zadaniu nie ma jeszcze przeciwników, więc zapis walki w podróży dokłada zadanie 8 planu.
- Czego wymaga podniesiony numer wersji w testach i w kodzie, mówi `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”. Testy starszych wersji zmieniły się w https://github.com/mariusznazar/loop2/pull/323.
- Do sprawdzenia po scaleniu zadania przebieg-podrozy, przed początkiem pracy:
  - gdzie stan gry trzyma podróż i jakie ma pola: liczniki reguł, pauza, odkrycie, niepełna sekunda, kształt skończonej podróży i jej rozliczenia;
  - czy śmierć i powrót rozliczają się w tej samej minucie, czy czekają na odczyt zegara, jak pierwsze rozwiązanie mapy;
  - co gra robi z podróżą przy zapisie, skoro ten jej nie obejmuje; to zachowanie znika;
  - jaki numer wersji zapisu zadanie wzięło i jak gra rozpoznaje, że postać nie jest w obozie (`isAtCamp`);
  - czy części wspólne przejścia mapy i podróży mają już wspólny typ, który zapis może czytać jednym sprawdzeniem.
- Do sprawdzenia po scaleniu zadania zasady-z-kafelka: czy lista reguł postaci albo wynik szukania znaków reguł nie weszły do stanu gry; do zapisu nie należą.
- Do sprawdzenia po scaleniu tuszy: skrzynka i plecak liczone w miejscach, a więc „co się nie zmieści” (`clipTrip`, `chestRoom`); nowe pola przejścia, które podróż dziedziczy; numer wersji 48.
- Zadanie nie idzie naraz z tuszami ani z żadnym zadaniem, które podnosi numer wersji zapisu.
- Nowe decyzje tego zadania biorą numery od D-1450 do D-1469, gdy zdanie nie mieści się w istniejącej.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpisy przypisane przez plan:

- „What does a journey pay, and what does its end cost?”, zapisuje zadanie 9. To zadanie czyni prawdziwym: „A journey going on when a saved game state is carried to a new version (D-206) ends as if the character had returned: with its loot” i „A reset (D-402) closes a journey as it closes a manual map run, with no practice”. Wprawę i rekordy dokłada zadanie 9.
- „Which records of its journeys does a character keep?”, zapisuje zadanie 9. Rekordów to zadanie nie dodaje; przygotowuje tylko to, że podróż zakończona nową wersją gry liczy się jak powrót: „one ended by a new version of the saved game state included (D-206)”.

Obecne decyzje:

- D-96: „After it stand, in this order, only those sentences that are true: „Trwające wyprawy i pętle zostały zakończone.””. Zmiana: wiersz 5 w *Settlements to record*.
- D-104: „the server stores at most 64 KiB of each player's saved game state”. Bez zmiany.
- D-169: „A program kept from the copy of a map run that the game closes (D-546) is named „{name} (z wyprawy)””. Zmiana: wiersz 2.
- D-206: „A bad or unknown value takes with it only the thing it belongs to”, „The version rises with every change of the shape”. Bez zmiany.
- D-207: „The game saves the game state on the server by itself right after each change of it the player makes”. Bez zmiany; chwile zapisu w trakcie podróży dodaje zadanie 4 planu, bo dopiero ono puszcza jej zegar.
- D-208: „the same line reads „Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.””. Zmiana: wiersz 4.
- D-212: „A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów””. Zmiana: wiersz 1.
- D-213: „The load refuses a document only where it is badly formed”, „The agreement of fields of the same document with each other that reads no game data belongs to the build of the document”. Bez zmiany.
- D-339: „The chronicle lives in the memory of the page and enters neither the game state nor the save”. Bez zmiany; kroniki podróży w zapisie też nie ma.
- D-386: „The load of a saved game state admits every game state the game's own functions make”. Bez zmiany.
- D-402: „„Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack”, „closes the map run and the loops as D-546 gives”, „„Programy” leaves one empty map program, the map run and the loops going on with their copies”. Zmiana: wiersz 6.
- D-546: „The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then those of the loops in the order of the characters”, „A manual map run whose end cannot be read is the exception: it gives nothing back”. Zmiana: wiersze 3 i 8.
- D-1010: „A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run”. Zmiana: wiersz 7.
- D-1168: „The saved form of a journey's world holds its seed, its revealed tiles and the state of those alone from which something is missing, and the rest is made again from the seed.” Bez zmiany.

## Settlements to record

Candidates: 8 shown, 8 accepted — 2026-12-31

Wiersze 1–4 to wybory doradcy dnia między wariantami, 5–8 rzeczy, na które się zgodził; wszystkie w imieniu Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Trwająca podróż z wczytanego zapisu wraca w tej samej minucie, w pauzie, do „Wznów”, a skończona tak, jak się skończyła. | sentence of D-212 | pytanie 1 | podróż, która po wczytaniu rusza sama |
| 2 | Program zachowany z podróży, którą gra zamknęła, nazywa się „{nazwa} (z podróży)”. | sentence of D-169 | pytanie 2 | „(z wyprawy)”, jak przy mapie |
| 3 | Plecak z podróży dostaje miejsce w skrzynce po plecaku z ręcznego przejścia, a przed plecakami z pętli. | sentence of D-546 | pytanie 3 | podróż na początku albo na końcu |
| 4 | Gdy zapis jest za duży i obejmuje podróż, także skończoną, komunikat radzi ją zakończyć: „Zakończ podróż, zatrzymaj pętle albo usuń niepotrzebne programy.” | sentence of D-208 | pytanie 4 | radę tylko przy trwającej podróży albo inne brzmienie |
| 5 | Komunikat o przeniesionej grze mówi o podróży, która trwała: „Podróż zakończyła się bezpiecznym powrotem do obozu.”, a zachowany z niej program wymienia osobnym zdaniem. | sentence of D-96 | pytanie 4 | jedno zdanie o wyprawach także dla podróży |
| 6 | Okno „Zacznij od nowa” mówi przed potwierdzeniem, że trwająca podróż się zakończy i co się stanie z jej niezapisanymi zmianami, a zdanie po wyzerowaniu wymienia programy zachowane z wyprawy i z podróży. | sentence of D-402 | pytanie 4 | okno, które o podróży milczy |
| 7 | Gdy nowa wersja gry kończy podróż, obóz przejmuje sytość i energię natury postaci z podróży, a wyzerowanie gry zostawia te sprzed wyruszenia, chyba że postać wróciła. | sentence of D-1010 | pytanie 5 | stan sprzed wyruszenia, jak przy przerwanym przejściu mapy |
| 8 | Podróż, o której nie da się odczytać, czy się skończyła, nic nie oddaje, a jej rzeczy są wymienione jako stracone. | sentence of D-546 | pytanie 5 | łup oddany drugi raz |

## Out of scope

- Wysyłanie w podróż, jej ekran, to, który ekran otwiera się po wczytaniu, i chwile zapisu w trakcie podróży — zadanie 4 planu.
- Wprawa i rekordy za podróż zakończoną nową wersją gry — zadanie 9 planu.
- Znak na każdym ekranie, że podróż czeka — zadanie 10 planu.
- Streszczenie i kronika podróży w zapisie — poza projektem 7.
