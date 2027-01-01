---
title: "loop2: podróż w tle — idzie dalej, gdy gracz robi w grze coś innego"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: the project note, its plan, its definition and the task before, in the author's backlog
---

# loop2: podróż w tle — idzie dalej, gdy gracz robi w grze coś innego

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — podroz-w-tle
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz podróż idzie tylko na swoim ekranie, a wyjście z niego ją zatrzymuje, więc podróż na 10–30 minut blokuje resztę gry.
- To zadanie pozwala w tym czasie zajmować się obozem albo grać inną postacią na mapie, a znak mówi, kiedy podróż czeka na gracza.

### To do

1. **Podróż idzie na każdym ekranie otwartej gry**, także obok przejścia mapy innej postaci, które też idzie.
   - Wyjście z ekranu podróży jej nie zatrzymuje, a wejście na niego jej nie wznawia. Zatrzymują ją tylko „Pauza”, nowe odkrycie i zamknięcie gry, a na swoim ekranie także to, co zatrzymuje ją dziś: pytanie „Zapisać, odrzucić, wrócić?” i animacja pokazująca, jak postać wybiera regułę.
   - Przejście mapy dalej zatrzymuje się po wyjściu z jego ekranu.
   - Gdy karty przeglądarki z grą nie widać, czas podróży się liczy, tak jak dziś czas przejścia mapy.
   - Po wczytaniu gry trwająca podróż stoi w pauzie do „Wznów”, na którymkolwiek ekranie gra się otworzy.
2. **Podróż w tle idzie tak samo jak na swoim ekranie.** Ma własne tempo 1× albo 2×, niezależne od tempa mapy, i tak samo zwalnia w walce. Koniec rozlicza się od razu: powrót oddaje łup do skrzynki, a śmierć kosztuje to, co na ekranie podróży, także wskrzeszenie.
   - To, co przychodzi w jednym odczycie zegara gry (co 200 ms, a po ukryciu karty nawet za wiele minut naraz), rozlicza się w stałej kolejności: pętle zarobkowe, przejście mapy, podróż. W tej kolejności postacie biorą ostatnie wskrzeszenie, wskrzeszenie zwrócone przez rozwiązanie mapy chroni już postać w podróży, a rzecz, którą mogły odkryć obie, odkrywa mapa.
   - Kronika podróży zapisuje także to, co stało się poza jej ekranem.
3. **Odkrycie zatrzymuje tylko to, w czym padło**: w podróży podróż, na mapie przejście mapy.
4. **Wyjście z ekranu podróży w trakcie pytania „Zapisać, odrzucić, wrócić?” albo animacji wyboru reguły** zamyka jedno i drugie, a podróż idzie dalej, jeśli to one ją zatrzymały. Tak samo jest, gdy gracz zamknął już animację przyciskiem „Rozumiem”, a nie nacisnął „Wznów”. Niezapisane zmiany programu zostają. Podróż, która stała już wcześniej, stoi dalej.
5. **Znak na każdym ekranie poza ekranem podróży.** Odnośnik do podróży w górnym pasku mówi, co się z nią dzieje, i zawsze prowadzi na jej ekran:

   | Podróż | Napis | Kolor |
   |---|---|---|
   | idzie | „Wróć do podróży · Las · minuta 213” | jak dziś |
   | stoi w pauzie | „Wróć do podróży · Las · minuta 213 (pauza)” | jak dziś |
   | czeka po odkryciu | „Podróż: nowe odkrycie →” | `discovery` |
   | skończona powrotem | „Podróż: postać wróciła →” | `positive` |
   | skończona śmiercią | „Podróż: postać zginęła →” | `danger` |

   - Trzy ostatnie napisy stoją, aż gracz naciśnie na ekranie podróży „Wznów”, „Restart” albo „Zakończ”; samo zajrzenie tam ich nie gasi. Po wczytaniu gry stoją dalej, gdy podróż dalej czeka.
   - Gdy odkrycie pada w minucie powrotu albo śmierci, znak mówi o powrocie albo o śmierci.
   - Te trzy napisy po przewinięciu strony stoją przy górnej krawędzi okna, na komputerze i na telefonie. Nie zasłaniają niczego, co już się tam przykleja, na przykład paska zakładek ekranu przejścia na telefonie: taki pasek staje pod znakiem. Przy samouczku znak zachowuje się jak górny pasek (D-529). Dwa pierwsze napisy przewijają się razem z paskiem.
   - Znak nie mówi, co odkryto ani co postać przyniosła.
6. **Wejście na ekran podróży**, w której coś stało się pod nieobecność gracza, pokazuje jej obecną minutę. Po odkryciu stoi wstęga odkrycia z „Wznów”, a po powrocie albo śmierci otwiera się okno „Koniec podróży”; scena stoi od razu na ostatnim obrazie, bez odtwarzania efektu. Podpowiedzi samouczka o podróży stają tylko na jej ekranie, więc te z chwili odkrycia czekają, aż gracz na niego wejdzie.
7. **Zapis co 30 sekund** działa, gdy idzie podróż, przejście mapy albo obie rzeczy, na każdym ekranie. Gra zapisuje się po powrocie i śmierci także wtedy, gdy przyszły w tle.
8. **Skill `loop2-play`** mówi, że podróż idzie także poza swoim ekranem, i opisuje znak.

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, podróż idzie, gdy gracz jest w Siedzibie, zmienia program na ekranie Programy i gra inną postacią na mapie w tempie 16×, a gra nadąża za jednym i drugim.
- PR pokazuje zrzuty przyklejonego znaku z komputera i z telefonu, żeby Mariusz ocenił jego wygląd. Nie blokuje to zadania.
- Przejście mapy z tego samego ziarna daje ten sam wynik z podróżą w tle i bez niej, dopóki nie łączy ich wspólna skrzynka, wskrzeszenie albo odkrycia.

### Questions to settle

- 1. Gdzie stoi znak o odkryciu, powrocie i śmierci, gdy gracz przewinął ekran w dół?
  - Answer: Przykleja się do górnej krawędzi okna, dopóki podróż czeka na gracza. Przyjęty koszt: zasłania wąski pasek ekranu, na telefonie około 44 pikseli. Wygląd pokaże Mariuszowi zrzut w PR-ze, a powrót do znaku w samym pasku jest tani.
  - Not chosen:
    - znak tylko w górnym pasku — kto przewinął ekran, nie zobaczy go, a podróż po odkryciu może stać wiele minut
    - osobne okienko na środku albo w rogu — nowy element, który przerywa grę na mapie, na przykład w walce
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 b”.
- 2. Co dzieje się z podróżą, gdy karty przeglądarki z grą nie widać?
  - Answer: Czas się liczy, tak jak dziś w przejściu mapy. Przyjęty koszt: po powrocie gracza postać może już nie żyć; chroni ją „Pauza”.
  - Not chosen:
    - podróż stoi, gdy karty nie widać — działa inaczej niż mapa, a gracz nie może w tym czasie zajrzeć do poczty
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a”.
- 3. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: a) „(pauza)” w odnośniku, bez koloru i przyklejania; b) po wczytaniu gry podróż stoi do „Wznów”; c) w tle idzie tak samo jak na ekranie, a koniec rozlicza się od razu; d) po wyjściu w trakcie pytania albo animacji rusza dalej; e) odkrycie zatrzymuje tylko to, w czym padło; f) przy śmierci dwóch postaci w tej samej chwili ostatnie wskrzeszenie bierze postać z mapy (punkt 2 w „To do” rozciąga to na stałą kolejność pętle, mapa, podróż); g) znak nie mówi, co odkryto ani co przyniesiono, i nie ma dźwięku, powiadomień przeglądarki ani zmiany tytułu karty.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 tak dla wszystkich liter”.

- 4. W jakiej kolejności gra rozlicza to, co przyszło w jednym odczycie zegara?
  - Answer: Pętle zarobkowe, przejście mapy, podróż. Przyjęty koszt: po długim ukryciu karty postać w podróży może stracić wprawę, choć zginęła wcześniej niż postać na mapie.
  - Not chosen:
    - prawdziwa kolejność — mapę i podróż trzeba by przeliczać minuta po minucie na przemian, dużo pracy dla rzadkiego przypadku
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „opis przyjęty, razem z punktami 1 i 2 oraz sześcioma ustaleniami”.
- 5. Czy podróż rusza po wyjściu z ekranu, gdy gracz zamknął animację wyboru reguły przyciskiem „Rozumiem”, a nie nacisnął „Wznów”?
  - Answer: Tak. Przyjęty koszt: postać idzie dalej, choć gracz widział ją przed chwilą zatrzymaną.
  - Not chosen:
    - stoi dalej — gracz widzi „(pauza)”, której sam nie włączył
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01, ta sama odpowiedź.

## Context

- Cel w planie: „Podróż idzie dalej, gdy gracz jest w obozie albo gra inną postacią na mapie, a znak na każdym ekranie mówi o odkryciu, powrocie i śmierci.”
- Definicja projektu, „In scope”, punkt 24: „Podróż idzie dalej w tle, gdy gracz jest w obozie albo gra inną postacią na mapie, w otwartej grze. Naraz trwa jedna podróż i jedno ręczne przejście mapy. Podróż zatrzymują „Pauza”, zamknięcie gry i nowe odkrycie, które czeka na gracza ze znakiem widocznym na każdym ekranie; znak mówi też o powrocie i o śmierci.”
- Zadanie pierwsza-podroz dało już osobną wersję programu, tempo, kronikę i znaki reguł podróży, odnośnik w górnym pasku i zmianę jej programu obok przejścia mapy.
- Kod odczytany 2027-01-01 na `origin/task/pierwsza-podroz`, commit `300cfd0d3`; zadanie 6 (porządek) może te miejsca przesunąć, więc cykl szuka ich po zachowaniu:
  - zegar przepuszcza w jednym odczycie albo przejście mapy, albo podróż, zależnie od tego, czy widać ekran podróży (`clock.ts`), i tak samo rozlicza śmierć;
  - wyjście z ekranu podróży wstawia pauzę (`journey-store.ts`, `left`), a pytanie i animacja zatrzymują ją przez zwykłą pauzę (`run-entry.ts`, `pick-pause.ts`);
  - rytm 30 sekund pyta tylko o to, czyj ekran widać (`state-store.ts`, `runPasses`);
  - odnośnik składa `returnToJourneyEntry` w `screen-address.ts`, a rysuje `menu-bar.tsx`; górny pasek nie jest dziś przyklejony.
- Znak wynika z tego, co gra już trzyma o podróży, więc zadanie nie dodaje pola do zapisu i nie podnosi numeru jego wersji.
- Zadanie zmienia te same pliki co zadanie 8 (walka w podróży) i zadanie 9 (wypłata przy końcu podróży), więc idące później dołącza zmiany wcześniejszego. Gdy zadanie 9 jest już scalone, wprawa i rekordy też rozliczają się w tle od razu.
- Bez przeciwników w podróży (przed zadaniem 8) zwolnienia w walce nie da się zobaczyć w grze.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Zdania o czasie podróży stoją dziś w D-21, której pytanie dotyczy przejścia mapy; to zadanie przenosi je stamtąd do swojej decyzji o tempie podróży (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1550 do D-1569.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpis przypisany przez plan, zapisuje go w całości to zadanie:

- „How fast does a journey go, and when does it stand still?”: „A journey goes at one game minute per real second, which the player may only double, by a setting of its own apart from the pace of a game map. It goes on while the player is on another screen of the open game or plays a game map with another character, one journey and one manual map run at a time. It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on, and a sign seen on every screen tells of a discovery, a return and a death.”

Obecne decyzje, w brzmieniu z `origin/task/pierwsza-podroz`:

- D-283: „Leaving the screen of a journey pauses it the same way.” Zmiana: podróż idzie dalej; zdanie o przejściu mapy zostaje.
- D-1472: „Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280).” Zmiana: wiersze 1 i 2 w *Settlements to record*.
- D-118: „When something is discovered, game time stops by itself.” Zmiana: wiersz 6.
- D-250: „A pause of a manual map run, its stop at a discovery and the screen after its end hold that map run, and the earning loops of other characters and the work at the camp go on through them.” Zmiana: wiersz 6.
- D-529: „the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse”. Bez zmiany; przyklejony znak tak samo.
- D-122: „When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza””. Bez zmiany; podróż zatrzymuje się tak samo, a obok idzie przejście mapy.
- D-173: „with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?””. Bez zmiany dla map; w podróży wiersz 3.
- D-518: „While it plays the map run stands in the same pause as after „Pauza”, which lasts after it until „Wznów”.” Zmiana w podróży: wiersz 3.
- D-207: „The game saves in a journey at the same moments as in a manual map run, its return, the character's death and every 30 real seconds while it passes among them.” Bez zmiany; to zadanie czyni je prawdziwym na każdym ekranie.
- D-212: „one that goes on stands paused at the game minute of the save until the player resumes it with „Wznów””. Bez zmiany.
- D-242: „so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it”. Zmiana: wiersz 4.
- D-190: „A character's death takes what it carried and pays nothing of its map run”. Bez zmiany.
- D-322: „a scene drawn again on the same moment, after a return to the screen, a reload or a load, shows the last image of the effect at once”. Bez zmiany.
- D-339: „The chronicle of a journey lives and stands after a load as that of a map run does.” Bez zmiany.
- D-368: „the window opens again at every entry on the screen of an ended map run”. Bez zmiany; w podróży tak samo.
- D-482: „at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of”. Bez zmiany.
- D-830: „The clock on the screen slows where the turns need more time than the minutes of the fight give”. Bez zmiany; w tle tak samo.

## Settlements to record

Candidates: 6 shown, 6 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Znakiem podróży jest jej odnośnik w górnym pasku: mówi o pauzie, nowym odkryciu, powrocie i śmierci, a trzy ostatnie stoją, aż gracz naciśnie „Wznów”, „Restart” albo „Zakończ”. | sentence of D-1472 | pytanie 3 a i g; definicja, punkt 24 | znak, który gaśnie po zajrzeniu, albo osobny element |
| 2 | Gdy podróż czeka na gracza po odkryciu, powrocie albo śmierci, jej znak stoi po przewinięciu przy górnej krawędzi okna. | sentence of D-1472 | pytanie 1 | znak, który znika po przewinięciu |
| 3 | Wyjście z ekranu podróży w trakcie pytania o niezapisane zmiany albo animacji wyboru reguły puszcza ją dalej, jeśli to one ją zatrzymały. | sentence of D-283 | pytania 3 d i 5 | podróż stojącą w pauzie, której gracz nie nacisnął |
| 4 | Jeden odczyt zegara gry rozlicza po kolei pętle zarobkowe, przejście mapy i podróż, więc w tej kolejności postacie biorą ostatnie wskrzeszenie. | sentence of D-242 | pytanie 4 | odwrotną kolejność albo przeplatanie obu |
| 5 | Czas podróży liczy się także wtedy, gdy karty przeglądarki z grą nie widać. | decision (wpis „How fast does a journey go, and when does it stand still?”) | pytanie 2 | podróż stojącą w ukrytej karcie |
| 6 | Pauza, odkrycie i koniec przejścia mapy nie zatrzymują podróży, a podróży nie zatrzymują przejścia mapy. | sentence of D-250 | pytanie 3 e | odkrycie, które zatrzymuje jedno i drugie |

## Out of scope

- Dźwięk, powiadomienia przeglądarki i tytuł karty.
- Podróż, która idzie po zamknięciu gry, i więcej niż jedna podróż naraz.
- Przeciwnicy — zadanie 8; rekordy i wprawa — zadanie 9; okolica postaci i cały świat na rysunku — zadanie 11.
