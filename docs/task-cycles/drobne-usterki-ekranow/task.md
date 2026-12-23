---
title: "loop2: drobne usterki widoczne w grze — odmiana nazw, zakładki Wiedzy, limit kont, ramki samouczka, podgląd ulepszeń"
status: draft
created: 2026-12-22
updated: 2026-12-23
tags: [zadanie]
related: "the note of the Loop project"
---

## Po co to

- **Jak jest dziś:** gra pisze „Włócznia pękł”, kafle na Wiedzy zasłaniają zakładki, a podgląd ulepszenia obiecuje inną liczbę, niż da gra.
- **Kto to odczuwa:** każdy gracz.
- **Co jeśli nic:** błąd odmiany wróci przy każdej nowej rzeczy rodzaju żeńskiego, a rozjazd podglądu urośnie z każdą bronią i mapą.

# loop2: drobne usterki widoczne w grze

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/223 · https://github.com/mariusznazar/loop2/pull/226

## Description

### Need

- Gracz czyta „Włócznia pękł” i „Bierze włócznia z plecaka do ręki”, bo dane przedmiotu mają tylko mianownik, a wzory zdań są męskie.
- Na ekranie Wiedza kafle przy przewijaniu zasłaniają pasek zakładek.
- Osoba zatrzymana limitem zakładania kont czyta „za kilka minut”, a czeka do godziny.
- Na rysunku w pierwszym oknie samouczka dwa pola wyglądają jak przyciski, choć nic się w nich nie klika.
- Podgląd czterech gałęzi umiejętności pokazuje liczbę, której gra potem nie daje.
- Przy pełnej skrzynce rzecz z wyposażenia postaci w pętli przepada bez słowa: łup przejścia wchodzi pierwszy i zajmuje jej miejsce, a „Zdejmij” gra przepuszcza, choć poza pętlą odmawia. Decyzja mówi, że gracz dowie się o tym z kroniki, a pętla kroniki nie ma.
- Gracz, który ma „Drugą skórę”, kupuje „Dłuższą otulinę” albo „Trwałą otulinę” i nie dostaje nic, a ekran tego nie mówi.
- Osoba pracująca nad grą nie znajduje w rejestrze trzech testów, które padały losowo, a reguła testu celowo wprowadzonych błędów każe sprawdzać całe pliki, więc cykle ją pomijają.

### To do

1. Każdy przedmiot w danych gry ma rodzaj (męski, żeński, nijaki albo liczba mnoga), biernik i narzędnik nazwy. Narzędnika żadne zdanie jeszcze nie używa; czeka na niego the task of combat effects and spells in the author's backlog. Przedmiot, który jest zasobem, bierze je z wiersza zasobu, jak dziś nazwę (D-444). Wartości podaje tabela „Rodzaj, biernik i narzędnik” w *Context*.
2. Zdania, w które gra wstawia nazwę przedmiotu, korzystają z tych form:
   - pęknięcie w kronice i w opisie walki: „Patyk pękł”, „Włócznia pękła”, przy nijakim „pękło”, przy mnogiej „pękły”;
   - wzięcie z plecaka w kronice i w opisie walki: „Bierze włócznię z plecaka do ręki”, „Mag bierze włócznię z plecaka do ręki”; tak samo do kieszeni;
   - „Załóż” w wierszu „Teraz” i w kronice: „Zakłada włócznię”, „Zakłada czapkę z włókna”; w opisie walki: „Mag zakłada włócznię”.
3. Pasek zakładek na Wiedzy stoi nad przewijanymi kaflami, na komputerze i na telefonie. Paski na pozostałych ekranach zachowują się jak dziś.
4. Odmowa założenia konta z powodu limitu pięciu kont na godzinę z jednego adresu brzmi „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.” (Q4). Odmowa logowania i odmowa z powodu zajętego sprawdzania haseł, także przy rejestracji, zostają przy „Za dużo prób. Spróbuj ponownie za kilka minut.”. Kod odmowy i status 429 się nie zmieniają.
5. Rysunek w oknie „Jak myśli {imię}”: ramki dwóch pierwszych pól w `divider`, trzecie pole zostaje w `running` (Q2), a strzałki „↓” i „↑” stoją w `text-label` (Q1).
6. Podgląd „teraz → po kupnie” czterech gałęzi pokazuje samą zmianę (Q3), a to samo pokazują kafelki stopni tych gałęzi na Wiedzy. Skutek gałęzi w grze się nie zmienia. Przy pierwszym stopniu:
   - „Długi krok”: „teraz 0 min skrócenia → po kupnie 2 min skrócenia”;
   - „Wprawny krok”: „teraz 0 min skrócenia → po kupnie 3 min skrócenia”;
   - „Mocniejszy cios”: „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”, z odmianą „1 obrażenie więcej”, „5 obrażeń więcej”;
   - „Dłuższa otulina”: „teraz 0 min dłużej → po kupnie 20 min dłużej”.

   Gdy postać ma kupioną „Drugą skórę”, kafelki „Dłuższej otuliny” i „Trwałej otuliny” na ekranie Postać mają w miejscu „teraz → po kupnie” zdanie „Nic nie dodaje przy „Drugiej skórze””, na każdym stopniu. Cena, „Kup” i „Cofnij” zostają. Wiedza nie zna postaci, więc pokazuje samą zmianę. Opis „Dłuższej otuliny” brzmi „Otulina trwa dłużej niż zwykłe 60 min”.
7. Decyzje D-75, D-88, D-94, D-102, D-199, D-334, D-340, D-432, D-444, D-460 i D-461 dostają zmiany z *Decisions in play*, także w polu *Verification*, a linie `decision:` testów, które cytują zmienione zdania, nowe brzmienie. W `guidelines/testing.md` wiersz zaczynający się od „Odwiedzający przekraczający próg prób” podaje dwa zdania, a w `guidelines/styleguide-browser-view.md` wiersz roli `running` wymienia ramkę czynności na rysunku samouczka.
8. Testy: rodzaj żeński w kronice, w opisie walki i w „Teraz”; warstwa paska zakładek na Wiedzy; zdanie limitu kont i zdanie zajętego sprawdzania haseł przy rejestracji; podgląd czterech gałęzi na ekranie Postać i na Wiedzy; „Dłuższa otulina” i „Trwała otulina” przy kupionej „Drugiej skórze”; pełna skrzynka z punktu 10, z obiema odmowami „Zdejmij”. Test „taking off in an earning loop the piece the map run going on holds…” w `tests/sim/gear-acts.test.mjs` trzyma dzisiejsze „Zdejmij” przy pełnej skrzynce i dostaje nowe zachowanie. Test „Teraz writes „Zakłada {rzecz}”…” w `tests/view/gear-words.test.mjs` dostaje linię `decision:` do D-334.
9. Opis prośby o scalenie pokazuje zrzut okna „Jak myśli {imię}” przed zmianą i po niej, w układzie komputera i telefonu (doradca dnia, 2026-12-22: „Mariusz ma to zobaczyć”).
10. Po udanym przejściu pętli do skrzynki najpierw wchodzi rzecz, którą przejście zostawiło w miejscu wyposażenia zmienionym przez gracza, a łup dostaje miejsce, które zostało. „Zdejmij” u postaci w pętli przy pełnej skrzynce odmawia słowami „skrzynka pełna”, jak poza pętlą. Liczy też rzeczy tej postaci, które gracz już zdjął albo zamienił i które czekają na koniec przejścia (Q6): gdy skrzynka ma wolne miejsce, ale zajmą je te rzeczy, odmowa brzmi „wolne miejsce w skrzynce zajmą rzeczy już zdjęte”. Założenie innej sztuki ze skrzynki dalej działa przy pełnej skrzynce. Zapis i raport gry się nie zmieniają. Zanim autor zmieni kod, odtwarza testem obie straty: rzecz przepadłą, bo łup wszedł pierwszy, i drugą z dwóch rzeczy zdjętych przy jednym wolnym miejscu.
11. `tests/flaky-tests.md` dostaje trzy wpisy w formie, którą podaje D-432:
    - `tests/transport.test.mjs`, „refused state-changing requests change no account or session and do no password work”;
    - `tests/http.test.mjs`, „malformed fields and out-of-shape credentials are refused before password work or writes”;
    - `tests/invariants/test_local_start_access.py`, `test_a_start_on_its_way_up_is_not_taken_for_ended`.

    D-432 i „Register of flaky tests” w `guidelines/testing.md` mówią, że wpis dopisuje autor zmiany w tej prośbie o scalenie, w której test padł i przeszedł ponownie bez znanej przyczyny.
12. D-94 i „Mutation testing” w `guidelines/testing.md` mówią o teście celowo wprowadzonych błędów (StrykerJS):
    - uruchamia go recenzent całej zmiany, na całych funkcjach, w których są zmienione linie, poza funkcją na całej instrukcji, a nowy plik bierze w całości;
    - zakres zapisuje zawsze jako `od-do`, także dla jednej linii;
    - gdy zmiana przenosi albo osłabia testy, zakresem jest też kod, który te testy trzymają;
    - pominąć go wolno tylko wtedy, gdy zmieniły się same dane bez logiki albo człowiek zgodził się na to w tej prośbie.
13. `.gitattributes` dostaje linię `.github/workflows/** text eol=lf`.
14. Pomiar układu z sekcji „Measure” skilla `loop2-play` leży w pliku `phone-measure.js` w obu kopiach skilla (`.claude/skills/loop2-play/` i `.agents/skills/loop2-play/`), a skill uruchamia ten plik, zamiast kazać wklejać kod. Skill mówi, że do czasu stałych testów w przeglądarce agent uruchamia pomiar na każdym zmienionym ekranie. Lista `FILES` w `tests/agent_workflow/test_loop2_play_skill.py` dostaje nowy plik.
15. D-75 i D-88 mówią, że powrót do stałych testów w prawdziwej przeglądarce czeka na koniec projektu 3 także wtedy, gdy warunek powrotu jest już spełniony. Same warunki zostają. Projekt stoi tam z nazwy i zakresu (rzemieślnik: wytwarzanie, zaklinanie i nowe mapy), bo jego numeru repozytorium nie zna.

### Questions to settle

- Q1. Jaki kolor mają strzałki na rysunku w pierwszym oknie samouczka?
  - Answer: a — szare, w roli `text-label`, którą D-40 daje już znakowi „→”.
  - Not chosen:
    - b) zostają bursztynowe, a D-499 dostaje zdanie o tym rysunku — wyjątek dla jednego miejsca w decyzji, która ma trzymać krótką listę.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a, 4 a”
- Q2. Czy trzecie pole rysunku, czynność, zachowuje niebieską ramkę?
  - Answer: a — tak; D-334 wymienia to użycie `running`, a gracz widzi ten sam kolor na rysunku i przy „Teraz”.
  - Not chosen:
    - b) wszystkie trzy ramki w `divider` — bez zmiany w D-334, ale znika związek z „Teraz”.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a, 4 a”
- Q3. Jakimi słowami podgląd czterech gałęzi pokazuje samą zmianę?
  - Answer: a — słowami, których gra używa przy podobnych gałęziach; brzmienie w punkcie 6 *To do*. Słaba strona: na mapach z krokiem 5 minut znika poprawne dziś „5 → 3 min”.
  - Not chosen:
    - b) inne słowa — żadnych nie podano.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a, 4 a”
- Q4. Jakie zdanie czyta osoba zatrzymana limitem zakładania kont?
  - Answer: a — „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.” Słaba strona: zdradza, że ktoś w tej sieci ma konta, a czekać trzeba najwyżej godzinę.
  - Not chosen:
    - b) „Za dużo nowych kont. Spróbuj ponownie za godzinę.” — osoba, która próbuje pierwszy raz, nie wie, czemu to jej dotyczy.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a, 2 a, 3 a, 4 a”
- Q5. Czy podgląd „Zwinnych palców” też ma pokazywać samą zmianę?
  - Answer: nie, gałąź zostaje poza zadaniem. Doradca dołączał ją tylko wtedy, gdy sama zmiana jest prawdziwa z toporkiem i bez niego. Nie jest: czynność trwa co najmniej minutę, więc przy lepszym toporku stopień skraca zbieranie patyka o mniej niż 2 minuty.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „Gdy zmiana zależy od narzędzia i takie zdanie dalej by myliło, zostaw ją poza zadaniem”; fakt: `actionMinutes` w `src/browser/sim/skills.ts:166-181` i wiersz `stoneHatchet` w `src/browser/sim/data/items.ts`, 312462eb
- Q6. Czy „Zdejmij” w pętli liczy też rzeczy, które ta postać już zdjęła albo zamieniła i które czekają na koniec przejścia?
  - Answer: a — tak; odmowa mówi wtedy „wolne miejsce w skrzynce zajmą rzeczy już zdjęte”. Słaba strona: licznik skrzynki pokazuje wolne miejsce, na przykład 59/60, a inna pętla nadal może zająć je wcześniej.
  - Not chosen:
    - b) liczyć tylko obecny stan skrzynki — najmniej kodu, ale druga zdjęta rzecz przepada bez słowa, choć gra pozwoliła ją zdjąć.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „1 a. „Zdejmij” w pętli liczy też rzeczy tej postaci, które czekają na koniec przejścia”; o odmowie: „jej zdanie w tym przypadku ma mówić, że wolne miejsce zajmą rzeczy już zdjęte”. Dokładne brzmienie zaproponował agent, przyjmuje je akceptacja dokumentu.
- Q7. Które małe usterki potwierdzone w the task of checking suspicions in the game in the author's backlog dołączają do tego zadania?
  - Answer: żadne. Usterki potwierdzone w tamtym sprawdzeniu trafiają do osobnego, późniejszego zadania, bo na to zadanie czekają the task of the craftsman's crafting in the author's backlog i the task of combat effects and spells in the author's backlog.
  - Not chosen:
    - dołączyć małe potwierdzone usterki jako kolejne punkty *To do* — start tego zadania czekałby na koniec sprawdzenia, a z nim wytwarzanie i czary rzemieślnika.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „żadne; usterki potwierdzone w sprawdzeniu w grze trafią do osobnego, późniejszego zadania, bo na ten dokument czeka wytwarzanie i czary rzemieślnika”

## Context

### Równoległe cykle

- Zadanie rusza od razu, obok dwóch trwających cykli: the task of the lost answer to a save in the author's backlog (gałąź `task/zapis-po-zgubionej-odpowiedzi`) i the task of the new scene in the author's backlog (gałąź `task/scena-na-three-js`). Kto scala później, dołącza przed scaleniem `main` do swojej gałęzi i uruchamia testy na połączonym stanie.
- Powodu, żeby któryś z nich czekał, nie ma: żaden nie zmienia zachowania, które zmienia to zadanie. Wspólne są pliki, nie zasady:
  - zgubiona odpowiedź: `foundations/decisions.md`, ale inne decyzje (D-97, D-208, D-209, D-211, D-248). Jej gałąź nie ma jeszcze zmian w kodzie, więc to wynika z jej dokumentu. Gdyby zmieniła `refusal` w `src/browser/account-api.ts`, zdanie limitu kont z serwera ma dalej docierać do gracza (punkt 4 *To do*);
  - nowa scena: `foundations/decisions.md`, ale inne decyzje, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` i `tests/view/gear-words.test.mjs`, gdzie zmienia tylko import;
  - nowa scena ma też w planie obie kopie `SKILL.md` skilla `loop2-play` (zegar i karta graficzna), a to zadanie zmienia w nich „Measure”. Po połączeniu zostają obie zmiany, a kopie są identyczne.

### Porównanie ze scalonymi zapisami między wersjami

Stan `main` c7bb6455. Żadna różnica nie zmienia *To do*.

- Wszystkie 16 decyzji z *Decisions in play* ma to samo brzmienie, z którego pochodzą cytaty. Nie zmieniły się też pliki danych, symulacji i widoku, które wymienia „Fakty i ustawienia domyślne”, poza `src/browser/styles.css` i `src/server/account-routes.ts`; reguła `.tab-bar` i funkcja `limited` są w nich takie same.
- W `guidelines/testing.md` i `guidelines/styleguide-browser-view.md` wiersze z punktu 7 *To do* zmieniły tylko szerokość kolumn.
- Nazwa rzeczy, której gra już nie zna, dalej nie trafia do zdań z punktu 2: przeniesienie starszego zapisu kończy wyprawę i pętle (D-546), reguła z nieznaną rzeczą nie wygrywa (`holdsActionOfToday`), a czynność z zapisu czyta `checkAction`.
- `takeEnd` w `src/browser/sim/loop.ts` dalej wkłada łup przed wyposażeniem, więc punkt 10 jest aktualny.
- Zamknięcie pętli przy przeniesieniu zapisu i przy resecie ma własny kod (`closedOutings` w `src/browser/sim/closed-outings.ts`) i już wkłada wyposażenie przed plecakami, a stratę nazywa graczowi (D-546). Punkt 10 go nie zmienia, ale ten kod używa tej samej funkcji `teamAtRunEnd` z `src/browser/sim/gear.ts`, z pustą skrzynką.

### Rodzaj, biernik i narzędnik

| Przedmiot | Rodzaj | Biernik | Narzędnik |
|---|---|---|---|
| patyk | męski | patyk | patykiem |
| jagoda | żeński | jagodę | jagodą |
| mech | męski | mech | mchem |
| włókno | nijaki | włókno | włóknem |
| kamień | męski | kamień | kamieniem |
| grzyb | męski | grzyba | grzybem |
| zioło | nijaki | zioło | ziołem |
| sznur | męski | sznur | sznurem |
| tłuk | męski | tłuk | tłukiem |
| opatrunek | męski | opatrunek | opatrunkiem |
| suszona jagoda | żeński | suszoną jagodę | suszoną jagodą |
| szczapa | żeński | szczapę | szczapą |
| pochodnia | żeński | pochodnię | pochodnią |
| okład z ziół | męski | okład z ziół | okładem z ziół |
| skóra wilka | żeński | skórę wilka | skórą wilka |
| kieł wilka | męski | kieł wilka | kłem wilka |
| futro niedźwiedzia | nijaki | futro niedźwiedzia | futrem niedźwiedzia |
| kamienny nóż | męski | kamienny nóż | kamiennym nożem |
| włócznia | żeński | włócznię | włócznią |
| nóż z kła | męski | nóż z kła | nożem z kła |
| czapka z włókna | żeński | czapkę z włókna | czapką z włókna |
| kaftan z włókna | męski | kaftan z włókna | kaftanem z włókna |
| nogawice z włókna | liczba mnoga | nogawice z włókna | nogawicami z włókna |
| kaftan ze skóry | męski | kaftan ze skóry | kaftanem ze skóry |
| kaftan z futra | męski | kaftan z futra | kaftanem z futra |
| tarcza ze skóry | żeński | tarczę ze skóry | tarczą ze skóry |
| toporek | męski | toporek | toporkiem |
| nosidło ze skóry | nijaki | nosidło ze skóry | nosidłem ze skóry |

### Fakty i ustawienia domyślne

- Zakres wybrał Mariusz 2026-12-22. Dowody: the note of the foundation review of 2026-12-22 in the author's backlog, pozycje F-3, F-4, F-5, F-6, F-8 i F-10 oraz uwaga loop2#214-9 w grupie R-1. Usterki odczytano z kodu, bez uruchamiania gry; pasek zakładek i rysunek samouczka cykl ogląda w przeglądarce.
- `Defect introduced by` wymienia prośbę z rysunkiem samouczka (#223, wbrew D-40 i D-499) i prośbę z ekranem Wiedza (#226, wbrew D-276). Pozostałe punkty to luki decyzji: gra robi w nich to, co decyzja mówi albo o czym milczy.
- Punkty 10–15, narzędnik i zdania o „Drugiej skórze” pochodzą z krytyki decyzji, którą Mariusz przyjął 2026-12-22: the note of the critique of decisions of 2026-12-22 in the author's notes, „Poprawki do dokumentów zadań w doprecyzowaniu”; uzasadnienia w punktach 6, 7, 22, 23, 24 i 25.
- Pełna skrzynka: kolejność ustala `takeEnd` w `src/browser/sim/loop.ts` („The loot first, then the gear's merge into the room the loot left (D-460)”), a „Zdejmij” `takeOffPiece` i `gearPick` w `src/browser/sim/gear.ts`. Dzisiejszą stratę krytyk uruchomił na kopii gry; nowej kolejności nikt nie uruchamiał. Strata drugiej z dwóch zdjętych rzeczy (Q6) wynika na razie tylko z lektury kodu: `chestFull` liczy to, co już leży w skrzynce.
- Słowa odmów stoją w `GEAR_REFUSAL_WORDS` w `src/browser/sim/gear.ts`; nowa odmowa ma formę sąsiedniej „skrzynka pełna”: małą literą i bez kropki.
- Po śmierci w pętli i po zatrzymaniu pętli łup nie wchodzi do skrzynki, więc kolejność z punktu 10 dotyczy tylko udanego przejścia.
- „Druga skóra”: `castWrap` w `src/browser/sim/spells.ts` daje przy niej 3 ciosy i pomija minuty.
- Losowe porażki: miejsca, koszty i numery przebiegów podaje tabela w punkcie 25 krytyki. Dwa pierwsze testy padły lokalnie w #159, pierwszy także w #182; trzeci w CI w #166 i #173.
- Komunikaty do wpisów. Logi CI wygasają, więc przepisać je stąd:
  - transport, #159: „HTTP deadline exceeded: POST /api/session”, 9152 ms; #182: przerwany po limicie 20 s;
  - http, #159: „HTTP deadline exceeded”, 14641 ms; oba z #159 w `git show 68aaae4c:docs/task-cycles/dwie-komendy-wlasciciela/reports/gate-run-2.log`;
  - lokalny start: „Error: listen EADDRINUSE: address already in use 127.0.0.1:34623” (#166, przebieg 44833191338, próba 1) i to samo z portem 44769 (#173, przebieg 45012140443, próba 1).
- Próby odtworzenia: plik `http` raz osobno w #159 (95 z 95), plik `transport` raz osobno w #159 i raz w #182 (za każdym razem 13 z 13). Serii prób nie robiono i wpis mówi to wprost.
- Test celowo wprowadzonych błędów: pojedyncza linia bez zakresu nie trafia w żaden plik i nic nie sprawdza (#223), a narzędzie psuje tylko fragment, który w całości mieści się w zakresie (punkt 22 krytyki).
- Końcówki CRLF w `deploy.yml` wywróciły test wdrożenia w #170 (punkt 24 krytyki).
- Stałe testy w przeglądarce ma the task of the browser tests in the author's backlog.
- Miejsca zdań z nazwą przedmiotu: `refillWords`, `breakWords` i `characterTurnWords` w `src/browser/view/combat-line.ts`, przypadek `pieceBroke` w `eventEntry` w `src/browser/view/chronicle-entries.ts`, `startWords` w `src/browser/view/now-lines.ts`, a wzór „bierze … z plecaka” w `GEAR_PLACES` w `src/browser/sim/data/gear.ts`.
- Pasek zakładek: wspólna reguła `.tab-bar` w `src/browser/styles.css` nie ma warstwy, a kafle (`.button.thing-tile`) są pozycjonowane. Siedziba i Postać mają `z-index: 1` we własnych arkuszach (`headquarters.css`, `character-screen.css`). Czy dać warstwę wspólnej regule, wybiera cykl; menu „⋯” wyprawy ma dalej leżeć nad paskiem.
- Limit kont: `limited` w `src/server/account-routes.ts` odpowiada na wszystkie odmowy 429. Przeglądarka pokazuje zdanie serwera, gdy zna kod odmowy (`refusal` w `src/browser/account-api.ts`).
- Podgląd: pole `preview` gałęzi w `src/browser/sim/data/skills.ts`; czytają je `rankValue` w `src/browser/view/character-skills.ts` i `stepValues` w `src/browser/view/knowledge-lines.ts`.
- `divider` (#30281f) prawie zlewa się z tłem rysunku `highlight` (#29221c); pola odróżnia ciemniejsze wypełnienie `panel`. Doradca dnia wie o tym i dlatego chce zrzutów z punktu 9.
- Ustawienie domyślne: rodzaj, biernik i narzędnik ma każdy przedmiot, bo krzesiwo z the task of the craftsman's crafting in the author's backlog leży w plecaku, a też pęka (przyjął doradca dnia, 2026-12-22).
- Ustawienie domyślne: lista łupu („Bierze łup: skóra wilka”) zostaje w mianowniku, bo to wyliczenie po dwukropku (przyjął doradca dnia, 2026-12-22).

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-340** — „The start of each action of the character gives an entry of the chronicle in the words in which „Teraz” names the action, those of the row of its program rule”; „„Bierze {przedmiot} z plecaka do ręki” for the main hand, such as „Bierze tłuk z plecaka do ręki””; „The break of a weapon (D-145) gives one entry of its own, „{Przedmiot} pękł”, such as „Patyk pękł” and „Tłuk pękł””
  - Zmiana: {przedmiot} przy wzięciu stoi w bierniku, a „pękł” przyjmuje rodzaj przedmiotu, jak „Włócznia pękła”; słowa wiersza reguły mają wyjątek „Zakłada {rzecz}” z D-334.
- **D-334** — „While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk””; „`running` is a role of the kind text, which stands as text on the backgrounds […] and also as the fill of the progress bar of „Teraz” and as the bar of the running rule (D-308)”
  - Zmiana: wyjątkiem jest „Załóż”, które brzmi „Zakłada {rzecz}”, z rzeczą w bierniku; `running` stoi też jako ramka czynności na rysunku w oknie pierwszej wyprawy (D-482).
- **D-444** — „Every item of the game has a row in the items' data, which holds its properties and its words — its name, the plural forms of its name, its icon, the title of its icon and its description”
  - Zmiana: do słów dochodzą rodzaj, biernik i narzędnik nazwy.
- **D-102** — „A limited player sees „Za dużo prób. Spróbuj ponownie za kilka minut.””
  - Zmiana: to zdanie zostaje przy limitach logowania, a limit zakładania kont ma własne: „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.” Niezmiennik `account-attempt-limits` bez zmian.
- **D-199** — „A numerical branch gives „teraz {wartość} → po kupnie {wartość}””; w uzasadnieniu: „„do” keeps the preview from promising a number the game does not give”
  - Zmiana: „Długi krok”, „Wprawny krok”, „Mocniejszy cios” i „Dłuższa otulina” podają samą zmianę, bo końcowa liczba zależy od mapy, broni albo drugiej gałęzi. Przy kupionej „Drugiej skórze” „Dłuższa otulina” i „Trwała otulina” mówią zamiast liczb, że nic nie dodają.
- **D-460** — „the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is”; „the piece that map run holds in a slot the player has not yet changed goes into no chest, and needs no room in it, until this merge”; w uzasadnieniu: „the player learns of a piece lost with a full chest only from the chronicle”
  - Zmiana: wyposażenie wchodzi do skrzynki przed łupem; „Zdejmij” przy pełnej skrzynce odmawia także rzeczy, którą trzyma trwające przejście, i liczy rzeczy tej postaci czekające na jego koniec, a założenie innej sztuki dalej nie wymaga miejsca. Strata każdej rzeczy z wyposażenia zostaje możliwa, gdy miejsce zajmie wcześniej coś innego, na przykład inna pętla, i dzieje się bez słowa, bo pętla nie ma kroniki.
- **D-461** — „Where the slot holds a piece that the map run going on of an earning loop holds, that piece goes into no chest by this choice: the merge at the end of that map run (D-460) settles where it goes.”; w *Verification*: „a piece the map run going on of an earning loop holds going into no chest by the choice and needing no room in it”
  - Zmiana: w *Verification* miejsca nie wymaga tylko założenie innej sztuki, a „Zdejmij” odmawia, gdy skrzynka jest pełna albo wolne miejsce zajmą rzeczy już zdjęte. Część wiążąca bez zmian.
- **D-379** — „„Trwała otulina” +30 minutes of Otulina, which adds nothing under „Druga skóra”, price 2”
  - Bez zmiany.
- **D-432** — „A test that fails at random, with no change of the code behind the failure and with no cause found, has an entry in the register `tests/flaky-tests.md`, written in Polish.”
  - Zmiana: dochodzi zdanie, kto i kiedy dopisuje wpis (punkt 11).
- **D-94** — „Loop2 adopts StrykerJS for simulation, without a type-checking plugin, and the reviewer runs it on the changed files of that part.”
  - Zmiana: zakres, jego zapis i powody pominięcia według punktu 12. Niezmiennik `mutation-test-selection` bez zmian.
- **D-75** — „Automation is reconsidered when a critical-journey defect escapes smaller tests or repeated manual checking becomes a significant task cost; that task settles the tool and scope.”
  - Zmiana: powrót czeka na koniec projektu 3, także gdy warunek jest spełniony; warunki zostają (punkt 15).
- **D-88** — „Automation is reconsidered on a defect that such a test missed or together with the player-journey automation of D-75, and this exclusion never covers a trust boundary.”
  - Zmiana: jak w D-75.
- **D-40** — „`divider` means that one section ends and the next begins, `control-border` that something can be clicked or typed into”; „`text-label` the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→””; w uzasadnieniu: „a thing that takes no click has the line of `divider` the mockups draw, or no frame”
  - Bez zmiany.
- **D-499** — „`accent`, amber, means that here the player acts or the game leads the player's eye, and it stands only in the uses this decision names”
  - Bez zmiany: strzałki przestają go używać.
- **D-276** — „The bar of tabs stays at the top of the window while the content under it scrolls.”
  - Bez zmiany.
- **D-416** — „taken from the same data of the game from which the screen Postać writes „teraz → po kupnie””
  - Bez zmiany.

## Settlements to record

Candidates: 13 shown, 13 accepted — 2026-12-22

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Nazwa przedmiotu wstawiona w zdanie stoi w bierniku, a „pękł” przyjmuje jej rodzaj. | sentence of D-340 | wybór Mariusza z 2026-12-22 w F-3, wariant a; nie wybrano: b) słowa niezależne od rodzaju — biernik i tak będzie potrzebny przy każdej kolejnej broni i ubraniu | czy przerobić zdania na niezależne od rodzaju |
| 2 | Każdy przedmiot ma w danych rodzaj, biernik i narzędnik nazwy, zasób w swoim wierszu. | sentence of D-444 | „To do”, punkt 1; doradca dnia, 2026-12-22: „Trzy założenia bez pytania przyjęte”; narzędnik: poprawka 3 krytyki, przyjęta przez Mariusza 2026-12-22 | czy dać formy tylko broni, przez co krzesiwo ich nie ma |
| 3 | „Teraz” i kronika piszą przy „Załóż” „Zakłada {rzecz}”, a nie słowa wiersza reguły. | sentence of D-334 i D-340 | wybór Mariusza z 2026-12-22 w F-8, wariant a; nie wybrano: b) „Załóż — Patyk” jak w regule — prostsza zasada, ale cofa świadome ustalenie | czy uznać „Zakłada” za błąd i je usunąć |
| 4 | Kolor `running` stoi też jako ramka czynności na rysunku w oknie pierwszej wyprawy. | sentence of D-334 | Q2 | czy zmienić trzecią ramkę na `divider` |
| 5 | Limit zakładania kont ma własne zdanie i mówi o godzinie. | sentence of D-102 | Q4 | jakie zdanie napisać i czy objąć nim zajęte sprawdzanie haseł |
| 6 | „Długi krok”, „Wprawny krok”, „Mocniejszy cios” i „Dłuższa otulina” pokazują w podglądzie samą zmianę, bo końcowa liczba zależy od mapy, broni albo drugiej gałęzi. | sentence of D-199 | wybór Mariusza z 2026-12-22 w F-5, wariant a, i Q3; nie wybrano: b) liczyć z gałęzi postaci — mapy i broni ekran nadal nie zna; c) zostawić i opisać w decyzji — rozjazd rośnie z każdą bronią i mapą | czy liczyć wartość końcową z gałęzi postaci |
| 7 | Po udanym przejściu pętli wyposażenie wchodzi do skrzynki przed łupem, a „Zdejmij” w pętli odmawia przy pełnej skrzynce i liczy też rzeczy tej postaci, które czekają na koniec przejścia. | sentence of D-460 i D-461 | Q6; poprawka 1 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”); nie wybrano: a) wiersz raportu o utraconej rzeczy — zdarzenie w symulacji i nowa wersja zapisu gry; b) zostawić stratę i tylko ją opisać — przy zamianie przepada kaftan, żeby weszła jagoda | czy zostawić łup przed wyposażeniem i czy liczyć tylko obecny stan skrzynki |
| 8 | Strata rzeczy z wyposażenia zostaje możliwa, gdy miejsce w skrzynce zajmie wcześniej coś innego, na przykład inna pętla, i dzieje się bez słowa. | sentence of D-460 | poprawka 1 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”) | czy dodać komunikat o stracie albo rezerwować miejsce |
| 9 | Przy kupionej „Drugiej skórze” „Dłuższa otulina” i „Trwała otulina” mówią, że nic nie dodają. | sentence of D-199 | poprawka 2 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”) | czy pokazać tam „20 min dłużej” |
| 10 | Wpis w rejestrze losowych porażek dopisuje autor zmiany w tej prośbie, w której test padł i przeszedł ponownie bez znanej przyczyny. | sentence of D-432 | poprawka 4 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”); brzmienie z F-24 przeglądu | kto i kiedy dopisuje wpis |
| 11 | Recenzent całej zmiany uruchamia StrykerJS na całych zmienionych funkcjach, z zakresem i powodami pominięcia z punktu 12. | sentence of D-94 | poprawka 5 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”) | czy sprawdzać całe pliki i jaki powód pominięcia wystarcza |
| 12 | Powrót do stałych testów w prawdziwej przeglądarce czeka na koniec projektu 3. | sentence of D-75 i D-88 | poprawka 7 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”) | czy zgłosić brak tych testów od nowa |
| 13 | Do czasu stałych testów w przeglądarce agent uruchamia `phone-measure.js` na każdym zmienionym ekranie. | skill or instruction file: `loop2-play` | poprawka 7 krytyki, przyjęta przez Mariusza 2026-12-22 („tak jak rekomendujesz po krytyce”) | czy uruchamiać pomiar i na których ekranach |

## Out of scope

- „Zwinne palce” (Q5): podgląd mówi 10 → 8 min także wtedy, gdy toporek w kieszeni skraca zbieranie patyka bardziej.
- Nazwa broni przy ciosie („uderza włócznią”); to zadanie daje tylko narzędnik w danych.
- Wiersz raportu o rzeczy, która przepadła przy pełnej skrzynce.
- Szukanie przyczyn trzech losowych porażek z punktu 11.
