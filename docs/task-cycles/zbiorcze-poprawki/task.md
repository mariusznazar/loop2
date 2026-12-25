---
title: "loop2: zbiorcze poprawki sceny, ekranów i narzędzi z 24 i 25 grudnia"
status: draft
created: 2026-12-25
updated: 2026-12-25
tags: [zadanie]
related: "a note of the author's backlog"
---

## Po co to

- **Jak jest dziś:** po zmianach sceny i mapach zamówień została lista drobnych usterek: postać wychodzi za brzeg sceny, znak i kurz stoją w złym miejscu, zwierzę wzdryga się przed trafieniem, na małym telefonie zostaje mało miejsca na raport, a ubranie rozpada się bez słowa w kronice. Do tego Mariusz wybrał nowe rysunki włókna i zioła i chce nowego ogniska na obrazie logowania.
- **Kto to odczuwa:** gracz w scenie i na telefonie.
- **Co jeśli nic:** nic nie ginie i da się grać, ale każda z tych rzeczy wróci w następnym przeglądzie.

Naprawa pomiaru map (dawne punkty 15 i 16) ma osobną notatkę: a note of the author's backlog.

# loop2: zbiorcze poprawki sceny i ekranów z 24 i 25 grudnia

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/50 · https://github.com/mariusznazar/loop2/pull/64 · https://github.com/mariusznazar/loop2/pull/214 · https://github.com/mariusznazar/loop2/pull/223 · https://github.com/mariusznazar/loop2/pull/237 · https://github.com/mariusznazar/loop2/pull/245 · https://github.com/mariusznazar/loop2/pull/249 · https://github.com/mariusznazar/loop2/pull/252 · https://github.com/mariusznazar/loop2/pull/256 · https://github.com/mariusznazar/loop2/pull/258 · https://github.com/mariusznazar/loop2/pull/260 · https://github.com/mariusznazar/loop2/pull/261

## Description

### Need

- W scenie gracz widzi rzeczy, które przeczą temu, co się dzieje: mag wychodzi za brzeg, znak zranionej łapy wisi w powietrzu, zwierzę wzdryga się przed trafieniem, kurz chowa się za postacią, a z dalekiej ściany jaru zostaje blady skrawek na niebie.
- Na telefonie część tekstów jest ściśnięta albo zasłonięta, a dwa miejsca zapisują to samo inaczej niż reszta gry.
- Gdy rozpada się ubranie, gracz nie dowiaduje się o tym nigdzie, a na „Zbocze — przełęcz” spada przy tym licznik zamówienia.
- Test lokalnego startu pada czasem bez winy zmiany, a kilka zapisów w repozytorium mówi nieprawdę.

### To do

**Rysunki**

1. Włókno dostaje rysunek 2 (`assets/sprite-variants/things/fiber/2/picture.png`, 18 × 24 px), a zioło rysunek 3 (`assets/sprite-variants/things/herb/3/picture.png`, 18 × 21 px). Zastępują `dry-grass.png` i `herb.png` w `assets/sprites/`, a rozmiary w `SCENE_PROPS` (`src/browser/sim/data/scene.ts`) idą za nimi. Niewybrane warianty włókna i zioła znikają z repozytorium, jak każe D-601.
2. Na obrazie za kartą logowania (`assets/sprites/login-backdrop.png`) w miejscu starego ogniska stoi to, które scena gry rysuje jako duże (`SCENE_FIRE` w `scene.ts`). Kamienie i iskry starego ogniska znikają razem z nim. Reszta obrazu i jego rozmiar 480 × 270 px zostają. `README.md` mówi dziś, że obraz złożono z grafik paczki Pixel Crawler; po zmianie wymienia też ognisko, własny rysunek gry.

**Scena**

3. Plakietka nad głową postaci zatrzymuje się w małym odstępie od lewego i prawego brzegu sceny, zamiast go dotykać (`inwardShift` w `src/browser/view/scene-view.tsx`). Odstęp to 4 px (`--space-xs`).
4. Przy „Obchodzie” po włókno postać stoi cała w kadrze po obu stronach kępy, w obu rozmiarach sceny. Zmienia się miejsce postaci (`mageAt`), a nie kępy, i część kępy dalej widać, jak wymaga `tests/view/scene-props.test.mjs`. To samo sprawdzić przy mchu.
5. Znak po „Kopnij w łapę” stoi przy przedniej łapie lisa także wtedy, gdy lis skacze do ugryzienia. Na wilku i niedźwiedziu zostaje jak dziś.
6. Na „Las — jar” i „Las — jar III” we mgle po dalekiej ścianie nie zostaje oderwany skrawek na niebie: ściana łączy się z ziemią, a mgła u jej dołu jest słabsza (Q7). „Las — jar II” i inne krajobrazy wyglądają jak dziś.
7. Wzdrygnięcie zwierzęcia rusza w chwili trafienia przy ciosie, kopnięciu i rzucie. Długość tury się nie zmienia: czas na wzdrygnięcie bierze się najpierw z grożenia obu stron na początku tury. Gdy to nie wystarcza, wzdrygnięcie jest krótsze; gdy i to nie wystarcza, ten ruch zostaje jak dziś, a opis prośby go wymienia. Przy „Kopnij” chwilą trafienia jest wyciągnięta noga, czyli 100 ms od początku ruchu; `blowLands` daje dziś 0 ms, bo nieruchomym obrazem tego ruchu jest pierwszy. Upadek pokonanego zwierzęcia zostaje osobnym krokiem po wzdrygnięciu, a strata tury zaczyna się po ciosie, jak dziś.
8. Kurz po chybionym zbieraniu jest widoczny przed postacią.

**Ekrany**

9. W szczegółach rzeczy w skrzyni na telefonie 360 px wartości nie łamią się prawie po słowie; długa nazwa, jak „Bazowo, bez wprawy i umiejętności”, nie zabiera im miejsca. W układzie telefonu wartość stoi pod swoją nazwą, na całą szerokość (Q8); na komputerze nic się nie zmienia (`.item-details-facts` w `src/browser/item-details.css`).
10. Objaśnienie, że reguły nie da się osiągnąć, zapisuje warunek tak jak wiersz reguły: samo „A lub B” bez nawiasów, a z nawiasami tylko wtedy, gdy obok stoi drugi warunek połączony przez „i” (`joinedSentence` w `src/browser/view/rule-fault-words.ts`).
11. Element, który samouczek podświetla w trakcie wyprawy na telefonie, nie leży pod przyklejonym paskiem zakładek. Wysokość paska mierzy już `stuckBarBottom` w `src/browser/view/rule-list.tsx`.
12. Na telefonie okno końca wyprawy może zająć całe miejsce pod paskiem menu i pod wierszem ostrzeżeń, gdy ten stoi, z odstępem 16 px od dołu ekranu (Q9). Arkusz stylów nie zna wysokości paska menu, więc sama zmiana liczby 220 px nie wystarczy na oba przypadki. Przyciski i ostrzeżenie obok „Restart” zostają w oknie na widoku. Układ komputera się nie zmienia.
13. Ujemna temperatura ma znak minus (−), nie łącznik: w tabeli „Teren” (`terrainRows` w `src/browser/view/map-lines.ts`) i w zdaniu „Otoczenie … °C” (`src/browser/view/body-row.ts`).
14. Gdy rozpada się ubranie, kronika dostaje jeden wpis bez nazwy postaci, na wzór pękniętej broni: „{Przedmiot} pękł” w rodzaju nazwy, w minucie rozpadnięcia. Symulacja daje na to zdarzenie, które już ma dla toporka i krzesiwa (`pieceBroke` w `src/browser/sim/run.ts`). Każda sztuka ma własny wpis, w kolejności miejsc wyposażenia. Wpis stoi po tym, co się w tej minucie skończyło, a przed początkiem następnej czynności i przed śmiercią. Tarcza zostaje bez wpisu.

**Testy i zapisy w repozytorium**

15. Testy lokalnego startu (`tests/invariants/test_local_start_access.py`) uruchamiają start ponownie tylko wtedy, gdy jego wyjście mówi o zajętym porcie (`EADDRINUSE`), najwyżej trzy próby razem. Każdy inny błąd od razu kończy test. Każda próba dostaje od startu nowy port, a test zajętego portu, który tego błędu oczekuje (`wait=False`), nie ponawia. Sam start się nie zmienia (D-431).
16. D-379, *Verification*: „the six spell trees” zmienia się na prawdziwą liczbę, osiem; obok sprawdzić „twenty-one character skills”.
17. Klasa `drawings-foot` bez stylu znika z `src/browser/drawings/drawings-foot.tsx`.
18. W `tests/view/scene-fight-frame.test.mjs` linia D-832 „Under reduced motion the one still picture…” schodzi z testu o locie rzuconej broni, który jej nie trzyma. W D-311, *Verification*, z przykładu „violates” schodzi „or drawn as the main button”, bo trzyma to `tests/view/run-header.test.mjs`; cykl potwierdza to przed zmianą.
19. Zmiany decyzji z *Decisions in play* wchodzą razem z kodem; testy, które trzymają zmieniane zdania, idą za nową treścią.

### Acceptance criteria

- W uruchomionej grze, na komputerze 1280 × 720 i telefonie 360 × 740, punkty 3–8 widać poprawione na klatkach, a opis prośby pokazuje zrzuty przed i po.
- Opis prośby mówi wprost, że samego ucięcia plakietki „Eksploruj” nie odtworzono.
- Na 360 × 640, z ostrzeżeniem obok „Restart”, opis prośby podaje wysokość raportu przed i po. Dziś jest to 159 px bez przycisków „Otwarte”, a pod oknem zostaje 80 px pustego miejsca. Przyciski są całe na ekranie, także z wierszem ostrzeżeń pod menu.
- Zapisy gry sprzed zmiany się wczytują, a wyniki pomiaru map są takie same jak przed zmianą.
- Wyprawa, w której rozpada się ubranie, daje w kronice dokładnie jeden wpis; rozpadnięta tarcza żadnego.

### Questions to settle

Na wszystkie pytania odpowiedział doradca dnia, 2026-12-25, w trybie samodzielnym; Mariusz tych odpowiedzi nie potwierdził.

- Q1. Jeden cykl czy osobny na naprawę pomiaru map?
  - Answer: Osobny. Zmienia decyzję i wyniki pomiaru, a poprawki nie mają na niego czekać.
  - Not chosen: jeden cykl — drobne poprawki czekałyby na pomiar
  - Source: „1 b”
- Q2. Kiedy zwierzę się wzdryga?
  - Answer: W chwili trafienia przy ciosie, kopnięciu i rzucie, bez zmiany długości tury.
  - Not chosen: tylko przy rzucie — przy ciosie zostaje wyprzedzenie; zostawić — skutek widać przed przyczyną
  - Source: „3 a”
- Q3. Co z plakietką „Eksploruj”, której ucięcia nie odtworzono?
  - Answer: Mały odstęp od obu brzegów. Słaby punkt: prawdziwego ucięcia, jeśli gdzieś jest, odstęp nie naprawi.
  - Not chosen: wykreślić — zgłoszenie pewnie wróci
  - Source: „4 a”
- Q4. Skąd raport końca wyprawy bierze miejsce na małym telefonie?
  - Answer: Okno może zająć całą wysokość pod paskiem menu. Pytanie podawało 80 % wysokości ekranu; na telefonie obowiązuje wysokość ekranu mniej 220 px, a pod oknem zostaje 80 px do wzięcia (zob. Q9).
  - Not chosen: ostrzeżenie w przewijanej części — gracz może nacisnąć „Restart”, nie widząc go; zostawić — wąski pasek raportu
  - Source: „5 b”
- Q5. Kto radzi sobie z zajętym portem?
  - Answer: Test, najwyżej trzy próby i tylko przy komunikacie o zajętym porcie.
  - Not chosen: sam start bierze inny port — odwraca D-431; zostawić — test pada bez powodu
  - Source: „6 a”
- Q6. Czy kronika mówi o rozpadnięciu ubrania?
  - Answer: Tak, zawsze, jednym zdaniem jak o pękniętej broni. Tarcza bez zmian. Słaby punkt: w długiej wyprawie wpisów przybędzie, a tarcza dalej znika po cichu.
  - Not chosen: tylko gdy spada licznik zamówienia — dwa zachowania do zapamiętania; zostawić — D-481 nie podaje powodu milczenia
  - Source: „7 a”

Q7–Q9 wyszły przy sprawdzaniu gotowego dokumentu. Doradca dnia przyjął je razem z całym dokumentem.

- Q7. Co robi daleka ściana jaru we mgle?
  - Answer: Łączy się z ziemią. Słaby punkt: mgła wygląda na rzadszą niż na innych mapach.
  - Not chosen: ginie cała — jar traci dalszy plan i wygląda jak pusta polana między ścianami
  - Source: „Q7 a”
- Q8. Gdzie na telefonie stoi wartość w szczegółach rzeczy?
  - Answer: Pod nazwą, na całą szerokość. Słaby punkt: arkusz jest dłuższy.
  - Not chosen: obok nazwy zawijanej do połowy szerokości — wartości dalej łamią się w wąskiej kolumnie
  - Source: „Q8 a”
- Q9. Czy okno końca wyprawy sięga do samego dołu ekranu telefonu?
  - Answer: Nie, zostaje 16 px. Zysk na raport to ok. 64 px. Słaby punkt: 16 px raportu mniej.
  - Not chosen: do samego brzegu — przyciski stykają się z krawędzią ekranu
  - Source: „Q9 a”

## Context

- Stan `main` b4980988. Ustalenia o każdej pozycji: `.runs\project-refinement\zbiorcze-poprawki.md`.
- Wykreślone, bo usterki nie ma: „Potem” na starcie wstrzymanej wyprawy (na prawdziwym starcie wiersz jest właściwy, a w stanie złożonym do próby mówi to, co gra potem robi; D-335) i komentarz w `movements-gathering.ts:2-3` (już poprawiony).
- Punkty 4, 5 i 6 potwierdzono w grze, kroki i zrzuty: a note of the author's backlog (U2, U1, U3). Punkty 7, 8, 10 i 13 potwierdzono w kodzie. Punkty 9 i 11 znane są ze zgłoszeń w prośbach 259 i 256 i z kodu; w przeglądarce ich nie odtwarzano, więc cykl najpierw robi to sam.
- Przyczyny:
  - 4: `SCENE_PROPS.fiber.across.mageAt` równa się −17, a mchu −5.
  - 5: znak idzie za przesunięciem klatki (`signThings` w `scene-fight-shown.ts`), ale według kodu przy skoku lisa łapy unoszą się w samym rysunku.
  - 6: mgła przy dole dalekiego pasa dochodzi do pełnej (`FOOT` i `footHazeOf` w `stage-landscape.ts`).
  - 7: `stepFrame` w `scene-fight-frame.ts` zaczyna ruch „hurt” razem z krokiem; chwilę trafienia liczy tam już `blowLands`. Rzucona broń dolatuje po 350 ms.
  - 8: `scene-timeline.ts` kładzie `dustThings` przed postacią na liście, a scena rysuje w kolejności listy.
  - 11: `react-tutorial-step.tsx` omija nagłówek i strefy oznaczone `data-tutorial-clear`; paska zakładek wśród nich nie ma.
  - 12: `max-height: calc(100svh - 220px)` w `src/browser/run-screen.css` rezerwuje ok. 48 px na wiersz ostrzeżeń, także gdy go nie ma.
  - 14: ubranie zużywa `wornMinute` w `src/browser/sim/worn.ts`, wołane z `minuteBeforePick`, także w minucie śmierci.
- Wytyczne: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`; przy 1–8 `.claude/skills/loop2-scene-art/SKILL.md`.
- Pomiar `progression` przed scaleniem nie jest wymagany: krzywe, leczenie i programy porównawcze się nie zmieniają. Że wyniki są te same, wystarczy pokazać szybkim pomiarem albo testem.
- Numery nowych decyzji, gdyby były potrzebne: D-931 do D-949.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-481, zmienia się: „The break of a piece of clothing or of a shield gives no event of the simulation and no entry of the chronicle” zostaje tylko dla tarczy; rozpadnięcie ubrania daje zdarzenie i wpis. Także *Verification*, *Rationale* i *Rejected*.
- D-340, zmienia się: dochodzi zdanie o wpisie rozpadniętego ubrania, obok zdań o toporku i krzesiwie, a w *Rejected* „as at clothing and a shield” zostaje „as at a shield”.
- D-831, zmienia się: odpowiedź zwierzęcia na cios, kopnięcie i rzut zaczyna się, gdy trafiają. Zostaje: „no movement goes slower than its own length”.
- D-370, zmienia się: „as tall as its content up to a part of the height of the browser window” — w układzie telefonu do całego miejsca pod paskiem menu i wierszem ostrzeżeń.
- D-379 i D-311, zmienia się samo *Verification* (punkty 16 i 18).
- Bez zmian, obowiązują: D-288 (nawias tylko w środku warunku), D-317 (błyski i ograniczony ruch), D-320 (plakietka), D-349 (rozmiary sceny), D-365 (co leci po zbieraniu), D-431 (start nie próbuje innego portu), D-482 i D-529 (samouczek), D-601 (warianty rysunków), D-833 (znaki na zwierzęciu).

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-25

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Rozpadnięcie ubrania daje zdarzenie i jeden wpis kroniki; tarcza nie | D-481, D-340 | Q6 | czy pisać też o tarczy i jakimi słowami |
| 2 | Wzdrygnięcie rusza w chwili trafienia, bez wydłużania tury | D-831 | Q2 | czy wolno wydłużyć turę |
| 3 | Na telefonie okno końca sięga do całego miejsca pod paskiem menu | D-370 | Q4 | czy ruszyć ostrzeżenie albo układ komputera |
| 4 | Test lokalnego startu powtarza tylko przy zajętym porcie, najwyżej trzy próby | komentarz w teście, bez wpisu w dzienniku decyzji | Q5 | ile prób i przy jakich błędach |

## Out of scope

- Naprawa pomiaru map i zapasu programów porównawczych: a note of the author's backlog.
- Tarcza słabo widoczna w kopnięciach i nogawice przy szyciu: najpierw ocena Mariusza w grze.
- Nowe zasady i liczby gry, wpis kroniki o rozpadnięciu tarczy.
