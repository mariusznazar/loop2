---
title: "loop2: przebieg podróży — postać wyrusza z obozu w nowy świat i wraca albo ginie"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the note (P) Loop", "the note plan_projektu_7_loop2", "the note definicja_projektu_7_loop2", "the note zadanie_loop2_zasady_z_kafelka", "the note zadanie_loop2_swiat_podrozy", "the note tusze_i_mieso_loop2"]
---

# loop2: przebieg podróży — postać wyrusza z obozu w nowy świat i wraca albo ginie

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — przebieg-podrozy
Defect introduced by: none

## Description

### Need

- Świat podróży jest w kodzie, ale nikt po nim jeszcze nie chodzi: gra zna tylko przejście mapy, które ma skończoną listę kafelków i warunek rozwiązania.
- To zadanie daje podróży zasady od wyruszenia do końca, żeby następne mogły ją zapisać (zapis-podrozy) i pokazać graczowi (pierwsza-podroz).
- Gracz tej zmiany jeszcze nie widzi i nie może wyruszyć.

### To do

1. **Wyruszenie.** Postać z obozu wyrusza w podróż z programem na mapę.
   - Każde wyruszenie losuje nowe ziarno, a z niego świat i wszystkie losowania podróży. Postać zaczyna na kafelku obozu.
   - Ciało zaczyna jak na mapie, a umiejętności i kupione gałęzie są te z chwili wyruszenia.
   - „Zabierz” przycina tylko zawartość skrzynki i pojemność plecaka: podróż nie ma limitu wejścia ani listy rzeczy zakazanych. Lista „Wynieś” jest ustalona na początku. Przy „Czekaj na komplet” i brakach w skrzynce postać nie rusza, a stan gry się nie zmienia.
   - Nie wyrusza postać, która jest w podróży, w ręcznym przejściu mapy (także skończonym, które czeka na „Restart” albo „Zakończ”) albo w pętli. Naraz trwa jedna podróż, a skończona, która czeka na „Restart” albo „Zakończ”, też się liczy. Obok niej może trwać jedno ręczne przejście mapy innej postaci.
   - Program, z którym postać wyrusza, staje się jej programem na mapę, jak przy wysłaniu na mapę.
2. **Minuta podróży** biegnie w tej samej kolejności co minuta mapy, a w miejscu sprawdzenia warunku rozwiązania gra sprawdza powrót do obozu.
   - Temperatura i wyciszone umiejętności pochodzą z kafelka, na którym stoi postać, przez wspólny punkt z zadania zasady-z-kafelka.
   - Zasoby odnawia świat podróży, każdy kafelek w swoim czasie.
   - Nikt nie napada, a „Czas do możliwej napaści” zachowuje się jak na mapie bez napaści.
   - Limitu czasu nie ma.
   - Odkrycia działają jak w ręcznym przejściu mapy: wchodzą do Zrozumienia i zatrzymują podróż.
   - „Pauza” i „Wznów” działają jak w ręcznym przejściu mapy.
   - Podróż liczy, ile razy ruszyła każda reguła, we własnych licznikach.
3. **Czynności na świecie bez granic.** Każda czynność z mapy działa w podróży według tych samych zasad.
   - „Wędruj” idzie na nieodkryty kafelek obok, a gdy wszystkie sześć jest odkrytych, na dowolny.
   - „Idź” z jedną, dwiema albo trzema rzeczami idzie do najbliższego odkrytego kafelka, na którym leżą wszystkie.
   - „Idź — ognisko” idzie do najbliższego ogniska tej podróży. „Idź — piec” i „Idź — wędrowcy” nie mają celu, jak na mapie bez pieca i bez wędrowców.
   - „Eksploruj” ze „Zwiadem”, „Wyczuj” i „Przywołaj” obejmują kafelki świata podróży. Remis między równie bliskimi kafelkami rozstrzygają współrzędne: najpierw mniejszy wiersz, potem mniejsza kolumna, tak jak w `journey-paths.ts`.
   - Droga „Idź” do rzeczy albo do ogniska omija kafelek obozu, gdy choć jedna równie krótka droga przez niego nie prowadzi; liczy się cała droga, nie tylko najbliższy krok. Gdy każda najkrótsza prowadzi przez obóz, postać wchodzi do obozu i podróż się kończy.
   - Z równie bliskich celów wygrywa ten, do którego da się dojść bez wchodzenia do obozu; dopiero potem rozstrzygają współrzędne.
4. **„Idź — obóz”**, nowa czynność w grupie „Ruch”, zaraz po „Idź — wędrowcy”, ze wspólną ikoną „Idź”.
   - W podróży postać robi krok w stronę obozu, także przez nieodkryte kafelki. „Długi krok” skraca ten krok tak jak inne.
   - Reguła jest pomijana na kafelku obozu z powodem „już w obozie”, a na każdej mapie z powodem „nie ma tu obozu”. Znaku reguły, która nie ruszy, na mapie nie dostaje, tak jak „Idź — piec” na mapie bez pieca.
   - Opis: „Idzie do obozu, z którego postać wyruszyła w podróż.” Status: „Idzie do obozu”.
   - Jej minuty liczą się w podsumowaniu przejścia do „W drodze”.
   - Do programu obozowego nie wchodzi. Gracz jej jeszcze nie poznaje, więc nie widzi jej w wyborze czynności, a reguła z nią jest pomijana jak każda spoza umiejętności postaci (D-126); poznawanie dodaje zadanie pierwsza-podroz. Test dopisuje ją do Zrozumienia sam.
5. **Powrót.** Każde wejście na kafelek obozu, także przypadkowe, kończy podróż w tej samej minucie.
   - Rzeczy z ustalonej listy „Wynieś” trafiają do skrzynki, o ile jest miejsce, bez limitu wyjścia; reszta plecaka przepada. Wyposażenie zostaje przy postaci.
   - Powrót nie rozwiązuje żadnej mapy, nie oddaje wskrzeszenia i do zadania rekordy-i-wprawa nie płaci wprawy.
   - Po powrocie i „Zakończ” obóz przejmuje sytość i energię natury postaci, jak po rozwiązaniu mapy. Po śmierci i po „Zakończ” w środku podróży postać ma w obozie te, z którymi wyruszyła (D-1010).
6. **Śmierć** kosztuje tyle co na mapie: przepadają plecak i wprawa z tej podróży i zużywa się jedno wskrzeszenie, a bez wskrzeszenia postać traci całą wprawę, kupione gałęzie i to, co ma na sobie.
7. **„Zakończ” i „Restart”.**
   - W środku podróży przepada plecak, wprawy nie ma, wskrzeszenie się nie zużywa, a wyposażenie wraca do postaci.
   - „Restart”, w środku i po końcu podróży, zaczyna od obozu w nowo wylosowanym świecie, z tą samą wersją programu, także z niezapisanymi zmianami. Przy „Czekaj na komplet” i brakach w skrzynce nie rusza.
8. **Postać w podróży nie jest w obozie**, od wyruszenia do „Zakończ”: nie pracuje tam, nie je ze skrzynki, nie da się jej wysłać na mapę ani do pętli.
   - Jej wyposażenia nie da się zmienić do „Zakończ”, a rangę gałęzi kupuje się tylko w pauzie i po końcu podróży, jak w ręcznym przejściu mapy. Kupiona ranga działa od następnego wyruszenia, a „Restart” bierze umiejętności podróży, którą zastępuje, albo, po śmierci bez wskrzeszenia, te, z którymi postać została (D-200).
9. **Podróż i przejście mapy nie dotykają się nawzajem.** Podróż jednej postaci nie zmienia ręcznego przejścia ani pętli innej: ani ich przebiegu, ani liczników i znaków przy regułach.
10. **Zapis gry** dostaje następny wolny numer wersji, bo ręczne przejście zapisuje minuty każdego rodzaju czynności, a dochodzi „Idź — obóz”. Samej podróży jeszcze nie zapisuje.

### Acceptance criteria

- Te same przejścia map dają przed zmianą i po niej ten sam wynik. Dowodzi tego porównanie z zadania zasady-z-kafelka: cały stan na końcu każdego przejścia, każdy program wzorcowy na ziarnach 1–500. Porównuje się stan przejścia, a nie całej gry, więc miejsce na podróż w stanie gry różnicą nie jest. Jedyna dozwolona różnica to nowy licznik „Idź — obóz” równy 0. Gdy zmiana rusza kod zaklętych rzeczy, obowiązuje też reguła o dwóch pełnych pomiarach z `guidelines/coding-simulation-module.md`.
- Test prowadzi postać z jednym programem od wyruszenia przez granicę krain do obozu i pokazuje łup w skrzynce, a drugi do śmierci.
- Test pokazuje przejście przez granicę krain: w minucie wejścia ciało stygnie jeszcze według poprzedniego kafelka, a czynność postać wybiera już według nowego, także gdy nowa kraina wycisza jej umiejętność.
- Dwie podróże z jednego stanu, z tym samym ziarnem i programem, przebiegają tak samo minuta po minucie.

### Questions to settle

- 1. Czy program, z którym postać wyrusza w podróż, staje się jej programem na mapę?
  - Answer: Tak, jak przy wysłaniu na mapę.
  - Not chosen: osobny program przypisany do podróży — karta zawsze podpowiada właściwy, ale dochodzi trzeci przypisany program na ekranie Postać i w zapisie gry.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „1 a”.
- 2. Którędy prowadzi „Idź — jagoda”, gdy najkrótsza droga przechodzi przez obóz, a wejście do obozu kończy podróż?
  - Answer: Droga omija obóz, gdy jest inna równie krótka; gdy jedyna najkrótsza prowadzi prosto przez obóz, podróż się kończy.
  - Not chosen: droga nie zwraca uwagi na obóz — najprościej, ale przypadkowych końców podróży blisko obozu jest najwięcej; droga zawsze omija obóz, najwyżej o krok dłuższa — „Idź” po rzecz nigdy nie kończy podróży, ale dla rzadkiego przypadku zmienia zasadę najkrótszej drogi (D-1166).
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a”.
- 3. Czy w trakcie podróży wolno zmieniać tej postaci wyposażenie i kupować jej gałęzie?
  - Answer: Jak w ręcznym przejściu mapy: wyposażenia nie rusza się do „Zakończ”, a gałęzie kupuje się w pauzie albo po końcu.
  - Not chosen: jak w pętli, od następnej podróży — wygodniej, gdy podróż idzie w tle, ale na końcu trzeba scalać wyposażenie miejsce po miejscu, a rzecz, na którą brak miejsca w skrzynce, może przepaść.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”.
- 4. Czy zadanie podnosi numer wersji zapisu gry, choć plan go wśród takich nie wymienia?
  - Answer: Tak, a plan dostaje o tym linię w dzienniku zmian.
  - Not chosen: zostawić plan bez zmiany — dwie gałęzie mogłyby dać ten sam numer dwóm różnym zapisom.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „4 tak”.
- 5. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: obóz przejmuje po powrocie sytość i energię natury; powrót nie rozwiązuje mapy i nie oddaje wskrzeszenia; śmierć z zimna albo głodu w minucie wejścia do obozu jest śmiercią; „Restart” zachowuje program z niezapisanymi zmianami; „Idź — obóz” ma powody pominięcia „już w obozie” i „nie ma tu obozu”, stoi w „Ruch” po „Idź — wędrowcy”, skraca ją „Długi krok”, a gracz nie widzi jej do zadania pierwsza-podroz; podróż nie zmienia przejścia ani pętli innej postaci; dowodem dla map jest porównanie przejść.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „5 tak” i „porównanie przejść bez pełnych pomiarów, chyba że zmiana dotknie zaklętych rzeczy, wtedy tak jak w zadaniu 1”.

- 6. Do której jagody idzie postać, gdy dwie są równie blisko, a droga do jednej prowadzi tylko przez obóz?
  - Answer: Do tej, do której da się dojść bez wchodzenia do obozu.
  - Not chosen: do tej, którą wskazują współrzędne — prościej, ale podróż czasem kończy się bez potrzeby.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „6 a”.
- 7. Czy reguła w podróży dostaje znak, że na pewno nie ruszy?
  - Answer: Na razie nie; rozstrzyga zadanie pierwsza-podroz, które pokazuje ekran podróży.
  - Not chosen: tak, już w tym zadaniu — ocena reguł czyta dziś dane mapy, a w podróży wyciszone umiejętności zmieniają się z krainą, więc zadanie rośnie.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „7 a”.

## Context

- Cel w planie: „W zasadach gry postać wyrusza z obozu w nowy świat, idzie przez krainy i wraca czynnością „Idź — obóz” z łupem do skrzynki albo ginie.”
- Definicja projektu, „In scope”, punkty 1, 2, 3, 4, 5, 6, 8, 9, 12, 23, 28, 31 i 32.
- Kod odczytany 2026-12-31 na `fb2698582`, z różnicami do `origin/main` `41339c38b`.
- Pięć odpowiedzi, których wymagają ramy mechanik (`ramy_mechanik_loop2.md`): podróż jest nowym rodzajem mechaniki, poza siedmioma; w danych są krainy i opis czynności, a w kodzie przebieg podróży; do programu dochodzi jedna czynność, „Idź — obóz”; nie uczy jej żadna mapa, poznawanie daje zadanie pierwsza-podroz; niczego nie zastępuje.
- Świat podróży jest gotowy w `src/browser/sim/`: `journey-world.ts`, `journey-tiles.ts`, `journey-paths.ts` i `data/lands.ts`.
- `wayToResource` w `journey-paths.ts` zna jedną rzecz, a „Idź” bierze do trzech (D-1230). `wayTo` bierze pierwszy sąsiedni kafelek bliżej celu, także kafelek obozu.
- Przebieg mapy prowadzą `run.ts` (`newMapRun`, `minuteBeforePick`, `finishMinute`), `game.ts` (`startRun`, `restart`, `end`, `settleDeath`, `settleCompletion`, `passMinutes`), `activity-start.ts`, `walk-targets.ts`, `trip.ts`, `solving.ts` i `program.ts` (`worldRefusal`, w nim powody w rodzaju „nie ma tu pieca”). `MapRun` w `types.ts` ma nazwę mapy i skończoną listę kafelków, a `hex.ts` szuka po takiej liście.
- To, czy postać jest poza obozem, sprawdzają między innymi `gear.ts`, `skills.ts` (`purchaseOpen`), `loop.ts`, `loop-state.ts`, `camp-state.ts`, `understanding.ts` i `programs.ts`.
- `isAtCamp` w `loop-state.ts` patrzy dziś tylko na ręczne przejście i pętlę. Praca w obozie i pętle idą z zegara rzeczywistego, a nie z minut przejścia, i minuty podróży ich nie posuwają.
- `ruleCounts`, `ruleFaults`, `paused` i `discovery` są dziś pojedynczymi polami stanu gry i należą do ręcznego przejścia, a podróż trwa obok niego.
- Czynność bez zdarzenia, które ją odsłania (`revealedBy`), gra zna od początku, więc „Idź — obóz” potrzebuje oznaczenia, że nic jej jeszcze nie odsłania.
- Czynności, które skraca „Długi krok”, wymienia `data/skills.ts`.
- `SAVED_GAME_VERSION` w `saved-game.ts`: „a new action or a removed one changes those keys”, czyli klucze `minutesByAction`. Każdy podniesiony numer wymaga też przeniesienia starszego zapisu (D-206).
- Nowa mechanika ma własny plik, a wspólne pliki tylko ją wołają (`guidelines/coding-simulation-module.md`). Test `content-identifiers` zabrania nazywać mapy i rzeczy poza `data/`.
- Porównanie przejść opisuje sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`.
- Do sprawdzenia po scaleniu zadania zasady-z-kafelka: jak nazywa się i gdzie leży wspólny punkt od temperatury i wyciszonych umiejętności, czy przyjmuje kafelek podróży i czy listę reguł liczy się od nowa po zmianie miejsca.
- Do sprawdzenia po scaleniu tuszy (`task/tusze-i-mieso`): liczenie miejsc zamiast sztuk w `trip.ts`, `loot.ts`, plecaku i skrzynce; lista „Wynieś” czytana już w trakcie przejścia, od której zależy, czy tusza wpada do plecaka; czynność „Opraw” w podróży; numer wersji zapisu, bo tusze biorą 48.
- Zadanie nie idzie naraz z tuszami, z naprawami po ich przeglądzie (`przeglad_porzadku_po_tuszach_loop2.md`) ani z zadaniem, które podnosi numer wersji zapisu.
- Nowe decyzje tego zadania biorą numery od D-1430 do D-1449.

## Questions carried to cycle

- Gdzie stan gry trzyma podróż, skoro zapis jej jeszcze nie obejmuje, a wczytanie odmawia dokumentowi z obcym kluczem? Zapis podróży dodaje zadanie zapis-podrozy.

## Human actions

none

## Decisions in play

Z definicji projektu, wpisy przypisane przez plan:

- D-1160, w całości zapisuje to zadanie: „The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way. Every start of a journey draws a new world, a „Restart” included.”
- Słownik, „at the camp”, w całości zapisuje to zadanie: „A character is at the camp when it is on no journey, in no manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, and in no map run of an earning loop, a character whose earning loop waits for the things of its list „Zabierz” included.”
- „By what does a program steer a journey?”, zapisuje zadanie 7. To zadanie czyni prawdziwym: „„Idź” takes the camp as its target”, „Turning back is no state of a journey, so a character that went toward the camp may go out again.” i „On a game map „Idź” to the camp is not feasible”.
- „What does a journey pay, and what does its end cost?”, zapisuje zadanie 9. To zadanie czyni prawdziwym: „A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it, and each such return brings its loot to the chest.”, „A death on a journey costs what a death on a game map costs (D-190), a use of the resurrection included. „Zakończ” and „Restart” cost what they cost on a game map (D-183).”
- „When can a character go on a journey, and which lands stand in it?”, zapisuje zadanie 4. To zadanie czyni prawdziwym: „every land stands in the world from the first journey” i „The character may take along all that its backpack holds, and the trip plan works as on a game map.”

Obecne decyzje:

- D-22: „A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed”. Dla map bez zmiany; podróż losuje według D-1160.
- D-26: „An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else”. Bez zmiany; obóz jest znany od początku podróży.
- D-55: „The game holds one manual map run at a time”. Bez zmiany; podróż nie jest ręcznym przejściem mapy.
- D-71: „otherwise burning loses a minute, tiles renew, the ending action takes effect, completion is checked, and a continuing run tries an eligible attack before the ordinary program pick”. Zmiana: wiersz 5 w *Settlements to record*.
- D-118: „every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play”. Bez zmiany.
- D-122: „When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza””. Bez zmiany; podróż działa tak samo.
- D-126: „The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule”. Bez zmiany.
- D-170: „The map program of a character becomes also the one with which it starts a manual map run or an earning loop”. Zmiana: wiersz 1.
- D-179: „Reality cuts the trip plan down and never up”, „The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero”. Bez zmiany; podróż własnego limitu nie dodaje.
- D-183: „When „Zakończ” or „Restart” ends a map run before completion […] that map run's carried items — brought in, gathered or left by a beaten attack — are lost.” Bez zmiany.
- D-190: „A character's death takes what it carried and pays nothing of its map run”. Bez zmiany.
- D-200: „The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ””. Zmiana: wiersz 4.
- D-290: „„Idź — wędrowcy” stands right after „Idź — piec” in Ruch”. Zmiana: wiersz 7.
- D-305: „the condition „Zapas co najmniej” or the action asks for more pieces of an item than the character has or can gather”. Bez zmiany; „Idź — obóz” na mapie nie dostaje znaku.
- D-368: „where „Idź”, „Idź — ognisko”, „Idź — piec”, „Idź — wędrowcy” and „Wędruj” join as „W drodze””. Zmiana: „Idź — obóz” dołącza do „W drodze”, wiersz 8.
- D-375: „onto one of the neighbours not yet revealed where the character's tile has any, and onto any neighbour otherwise”. Bez zmiany.
- D-453: „The player changes a character's gear on the screen Postać outside an unfinished manual map run of that character, one that has ended counting as a map run until „Restart” or „Zakończ””. Zmiana: wiersz 3.
- D-775: „of tiles equally near from the one earlier in the list of the map's tiles”. Bez zmiany dla map; podróż nie ma listy kafelków, więc rozstrzygają współrzędne.
- D-1010: „A character comes back from a manual map run that is closed as completed […] with the satiety and nature energy at the end of that run”. Zmiana: wiersz 6.
- D-1166: „The distance between two tiles of a journey's world is the fewest steps between them, and a way on a journey leads over unrevealed tiles too.” Zmiana: wiersze 2 i 9.
- D-1230: „„Idź” takes one to three things and leads to the nearest known tile, by game minutes of walking, on which at least one piece of each of them lies.” Bez zmiany.

## Settlements to record

Candidates: 9 shown, 9 accepted — 2026-12-31

Wiersze 1–4 i 9 to wybory doradcy dnia między wariantami, 5–8 rzeczy, na które się zgodził; wszystkie w imieniu Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Program, z którym postać wyrusza w podróż, staje się jej programem na mapę. | sentence of D-170 | pytanie 1 | osobny program podróży albo brak przypisania |
| 2 | Droga po rzecz omija obóz, gdy jest inna równie krótka; gdy każda najkrótsza prowadzi przez obóz, podróż się kończy. | sentence of D-1166 | pytanie 2 | pierwszy sąsiedni kafelek bliżej celu, także obóz |
| 3 | Wyposażenia postaci w podróży nie da się zmienić do „Zakończ”. | sentence of D-453 | pytanie 3 | zmianę od następnej podróży, jak w pętli |
| 4 | W podróży rangę gałęzi kupuje się w pauzie albo po końcu, jak w ręcznym przejściu mapy. | sentence of D-200 | pytanie 3 | zakup w każdej chwili, jak w pętli |
| 5 | W minucie podróży powrót do obozu sprawdza się tam, gdzie na mapie rozwiązanie, więc śmierć z zimna albo głodu w tej samej minucie jest śmiercią. | sentence of D-71 | pytanie 5 | powrót sprawdzany przed ciałem, który ratuje postać |
| 6 | Po powrocie z podróży i „Zakończ” obóz przejmuje sytość i energię natury postaci, jak po rozwiązaniu mapy. | sentence of D-1010 | pytanie 5 | stan sprzed wyruszenia, jak po „Zakończ” w środku |
| 7 | „Idź — obóz” stoi w grupie „Ruch” zaraz po „Idź — wędrowcy”. | sentence of D-290 | pytanie 5 | inne miejsce w grupie |
| 8 | Czas „Idź — obóz” liczy się w podsumowaniu do „W drodze”. | sentence of D-368 | „To do” 4; „Idź — obóz” jest krokiem jak inne, pytanie 5 | osobny kawałek paska albo „reszta” |
| 9 | Z równie bliskich celów postać w podróży wybiera ten, do którego da się dojść bez wchodzenia do obozu. | sentence of D-1166 | pytanie 6 | wybór po współrzędnych, który czasem kończy podróż |

## Out of scope

- Zapis trwającej podróży, przeniesienie i wyzerowanie gry w jej trakcie — zadanie 3 planu.
- Ekran podróży, wysyłanie, wskazówki i poznawanie „Idź — obóz” — zadanie 4 planu.
- „Wędruj” dalej od obozu, warunki „Odległość od obozu” i „Jestem w” — zadanie 7 planu.
- Przeciwnicy podróży — zadanie 8 planu.
- Rekordy i wprawa za powrót — zadanie 9 planu.
- Znak przy regule podróży, która na pewno nie ruszy — zadanie 4 planu.
- Zmiana programu w trakcie podróży — zadanie 4 planu, a druga kopia programu obok przejścia mapy — zadanie 10.
- Tempo podróży, działanie w tle i znak na każdym ekranie — zadanie 10 planu.
- Pętla, ocena programu i przyrząd do balansu: podróży nie obejmują.
