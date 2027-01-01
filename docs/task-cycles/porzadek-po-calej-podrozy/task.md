---
title: "loop2: porządek po całej podróży — naprawy z przeglądu kodu"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: "the author's notes on the project, its plan, its definition, its review task and the frame of its mechanics"
---

## Po co to

- **Jak jest dziś:** podróż działa, ale przegląd jej kodu znalazł kilka zasad zapisanych w dwóch albo trzech miejscach i kilkanaście drobnych usterek. Gracz widzi z nich dwie: plakietka nad głową postaci nie mówi, że ta wędruje dalej od obozu, a tabela kafelków ucieka spod kursora.
- **Kto to odczuwa:** agent, który w następnym zadaniu ustawia siłę przeciwników podróży, i gracz na komputerze.
- **Co jeśli nic:** poprawka zasady w jednym miejscu nie zmieni drugiego, a zadanie z próbami podróży dalej czeka, bo przegląd kończy się dopiero po tych naprawach.

# loop2: porządek po całej podróży — naprawy z przeglądu kodu

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/343

## Description

### Need

- Zanim zadanie proby-podrozy ustawi liczby przeciwników, zasady podróży, które przegląd znalazł w kilku miejscach, stoją każda w jednym, a drobne usterki z przeglądu są naprawione.

### To do

Kody w nawiasach (T1, D5) to pozycje z wyniku przeglądu, wskazanego w „Context”.

**Jedno miejsce na zasadę; gracz nie widzi zmiany**

1. (T1) Ile kafelków do obozu ma wyprawa i jak daleko była, razem z kafelkiem, na którym postać stoi, mówi plik kafelków podróży, `src/browser/sim/journey-tiles.ts`. Warunki „Odległość od obozu” i „Najdalej w tej podróży” w `src/browser/sim/program.ts` tylko go pytają, a zapis „najdalej” po każdej minucie bierze liczbę z tego samego miejsca. Na mapie oba warunki dalej nie są spełnione w żadnym kierunku.
2. (T2) To, czy podróż danej postaci trwa, także w pauzie, mówi jedna funkcja obok `isOnJourney` w `src/browser/sim/loop-state.ts`. Pytają ją kupno stopnia, cofnięcie stopnia i zdanie na karcie „Umiejętności”.
3. (T3) To, czy odkrycie przyniosły podróże i co dodają one do czynności, którą gracz już znał, mówi `src/browser/sim/journey-opening.ts`. Pasek odkryć w `src/browser/view/status-row.ts` nie rozpoznaje tego po czynności „Idź — obóz”. Tekst paska się nie zmienia.
4. (T4) Komentarz na początku `src/browser/sim/journey-records.ts` mówi, że „Najdalej z powrotem” zeruje śmierć, która zabiera postaci wprawę, i że robi to `teamAfterDeath` w `src/browser/sim/resurrection.ts`. Kod zostaje.
5. (T6) To, czy zdarzenia mówią o starcie przejścia mapy albo podróży, mówi jedna funkcja w pliku wspólnym dla sceny i panelu programu. Dziś `startsRun` stoi w `src/browser/view/scene-fight.ts`, a `src/browser/view/program-panel.tsx` powtarza jej warunek dwa razy.
6. (D24) Minutę na zegarze przejścia mapy albo podróży, które się skończyło, liczy jedna funkcja. Dziś `clockMinute` stoi w `src/browser/view/screen-address.ts`, a `statusLine` w `src/browser/view/character-status.ts` liczy to samo dwa razy.

**Co widzi gracz**

7. (D5) Plakietka nad głową postaci pisze „Wędruj · dalej od obozu”, gdy reguła każe wędrować dalej od obozu, na mapie i w podróży. Przy kierunku „Gdziekolwiek” zostaje samo „Wędruj”. Kierunek jest ten, w którym postać właśnie idzie, także gdy gracz zmienił regułę w trakcie kroku.
8. (D9) W układzie komputera wskazanie innego kafelka nie zmienia wysokości karty z rysunkiem i nie przesuwa tabeli kafelków pod nią: pod rysunkiem stale jest tyle miejsca, ile zajmuje najdłuższy opis kafelka na tej mapie albo w tej podróży, także gdy pokazany opis jest krótszy. W podróży najdłuższy opis liczy się ze wszystkich krain, a nie z odkrytych dotąd kafelków, więc karta nie rośnie w trakcie drogi. Opis stoi zawsze cały. Dotyczy karty „Rysunek mapy” na mapie i „Okolica” w podróży. Telefon bez zmiany.

**Testy**

9. (D18) Test sprawdza warunki „Odległość od obozu”, „Najdalej w tej podróży” i „Jestem w” w regule walki, w podróży.
10. (D15) Test „a change of the program on the way changes neither the records, the practice nor the loot” w `tests/sim/journey-practice.test.mjs` zaczyna od postaci, która ma oba rekordy większe od zera, więc wykryje zmianę, która by je zerowała.
11. (D12) Test „an attack interrupts the action, and the quiet is counted again from the end of the fight” w `tests/sim/journey-attacks.test.mjs` dostaje linię `decision: D-142` ze zdaniem o przerwie liczonej w podróży tak jak na mapie.
12. (D13) Jeden z testów, które trzymają liczbę rekordu stwora przy D-440 albo D-441, dostaje linię `decision: D-532`.
13. (D16) Test, w którym krok „Wędruj” na kafelek obozu kończy podróż, dostaje linię `decision: D-1530` i nazywa to w swoim tytule albo sprawdzeniu. Z *Verification* D-1530 znika wtedy zdanie, że nic tego nie sprawdza, razem z przykładami do niego.

**Zapisy i komentarze**

14. (D1) W *Rejected* D-128 człon, który zaczyna się od „for an action or a condition that no event reveals and the journeys teach, a mark in its row of the data”, mówi, że nie wiadomo, co rozważano.
15. (D11) D-1476 mówi jednym zdaniem, że obwódka strzałki do obozu bierze kolor roli `tile-hidden` dla kontrastu, a nie w znaczeniu „tego miejsca jeszcze nie znasz”. *Relations* D-1476 dostaje „narrows D-41”, a jej *Rejected* mówi, że dla koloru obwódki nie wiadomo, co rozważano: pytanie 5 dotyczy tylko tego, czy zdanie zapisać.
16. (D14) Komentarz na początku `src/browser/view/scene-readings.ts` jest złamany jak sąsiednie.
17. (D17) Komentarze przy `teamCarriedHome` i `closedOutings` w `src/browser/sim/closed-outings.ts` dodają, że podróż bez zapisanej odległości nie podnosi żadnego rekordu.
18. (D4) Instrukcja grania `loop2-play`, obie kopie (`.claude/skills/` i `.agents/skills/`): krok „Watch the border of two lands” bierze obraz `.journey-screen .scene`, a sekcja „Hold the clock” mówi, że jej skrypt zaczyna się na ekranie przejścia mapy.

### Acceptance criteria

- To samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży co przed zmianą.
- Kształt zapisu i numer jego wersji się nie zmieniają.
- Poza punktami 7 i 8 żaden napis ani wygląd gry się nie zmienia.
- Punkt 8 jest obejrzany w uruchomionej grze na komputerze, na mapie i w podróży, także na kafelku z najdłuższym opisem.
- Prośba o scalenie pokazuje zrzuty karty z najkrótszym i z najdłuższym opisem, na mapie i w podróży, żeby Mariusz mógł ocenić puste miejsce.

### Questions to settle

- 1. Co z opisem czynności „Wędruj” (D6)?
  - Answer: Zostaje bez zmiany: „Przechodzi na sąsiedni kafelek, najchętniej jeszcze nieodkryty.” Jest prawdziwy dla obu kierunków, bo „Dalej od obozu” też wybiera najpierw kafelki nieodkryte, tylko spośród dalszych. Przyjęty koszt: pod wybranym „Wędruj — dalej od obozu” opis nie wspomina o obozie; mówi o nim opis kierunku w drugim kroku.
  - Not chosen:
    - „…dokąd, wybierasz niżej”, jak proponował przegląd — fałszywe na karcie czynności w Wiedzy i przed otwarciem podróży, bo niczego niżej się tam nie wybiera
    - skrócić do „Przechodzi na sąsiedni kafelek.” — przed podróżami gracz traci wiadomość, że postać woli kafelki nieodkryte
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a, 2 a”.
- 2. Co ze zdaniem o podróży w oknie „{imię} nabiera wprawy” (D8)?
  - Answer: Nie dochodzi. Okno pokazuje się zwykle przed otwarciem podróży, a zasadę mówią trzy miejsca w samej podróży: jej strona, jej ekran i okno końca. Przyjęty koszt: kto czyta samo okno, o podróży się nie dowie.
  - Not chosen:
    - zdanie tylko przy otwartych podróżach — nowy rodzaj warunku na tekst okna dla zdania, które zobaczy mało kto
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a, 2 a”.
- 3. Które pozycje przeglądu naprawia ta zmiana?
  - Answer: Jedna zmiana naprawia T1–T4, T6 oraz D1, D4, D5, D9, D11–D18 i D24, według propozycji z wyniku przeglądu. D6 i D8 wypadły, zob. pytania 1 i 2. T5 i T7 czekają na zadanie, które doda drugi taki przypadek. Reszta jest poza zakresem.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01, w poleceniu założenia zadania; D6 i D8 zmienione odpowiedzią „1 a, 2 a”.
- 4. Ile miejsca ma opis kafelka na karcie z rysunkiem (D9)?
  - Answer: Stale tyle, ile zajmuje najdłuższy opis na tej mapie albo w tej podróży, w podróży liczony ze wszystkich krain. Przyjęty koszt: pod krótkim opisem zostaje puste miejsce, z rachunku do około 60 px, także na mapach.
  - Not chosen:
    - dwa wiersze, jak proponował przegląd — przy dłuższych opisach, z rachunku 3–4 wiersze w podróży, tabela dalej ucieka spod kursora
    - zostawić, jak jest — tabela dalej skacze
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a, 2 a, opis przyjęty za Mariusza”.
- 5. Czy zdanie o kolorze obwódki strzałki do obozu wchodzi do dziennika decyzji (D11)?
  - Answer: Tak, do D-1476. Przyjęty koszt: wyjątek dla szczegółu, który styleguide już opisuje.
  - Not chosen:
    - nie zapisywać — następny agent może uznać kolor obwódki za błąd
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a, 2 a, opis przyjęty za Mariusza”.

## Context

- Wynik przeglądu, z którego to wynika: `.runs/przeglad-porzadku-podrozy/wynik.md`, części A i E. Kod czytany na `origin/main` 99facb883; numery linii w wyniku są z tego commita.
- Zadanie przeglądu: the author's note of the review task. Kończy się dopiero po scaleniu tej zmiany, a na nie czeka zadanie 15 planu (proby-podrozy).
- Punkt 2: test `tests/sim/import-cycles.test.mjs` pilnuje, żeby nowe wywołanie nie zrobiło kółka między plikami zasad.
- Punkt 7: reguła w programie pisze już „Wędruj — dalej od obozu” (`actionSentence` w `src/browser/view/rule-sentence.ts`); plakietkę składa `badgeWords` w `src/browser/view/scene-picture.ts`, a jej słowa trzyma `tests/view/scene-badge-words.test.mjs`.
- Punkt 8: kartę rysuje `MapCard` w `src/browser/view/map-card.tsx`, a wiersz `.tile-line` w `src/browser/run-screen.css`. Opis wymienia każdą rzecz mapy albo krainy, także tę, której na kafelku nie ma, a kafelek nieodkryty ma samą nazwę, stąd różna długość. Okno dużej mapy trzyma już wysokość tego wiersza. Ucieczkę tabeli widziano w podróży; na mapie wynika ona tylko z lektury kodu.
- Punkt 15: styleguide opisuje tę obwódkę już dziś, w zdaniu od „Strzałka do obozu wychodzi od kafelka postaci”.
- Punkt 18: dwa obrazy `.scene` są na stronie, gdy inna postać gra mapę w czasie podróży.
- „Defect introduced by” wskazuje PR 343, bo plakietka z punktu 7 nie podaje kierunku, choć D-320 każe podać czynność z celem. Pozostałe pozycje to porządek, luki w testach i zapisach albo sprawy, których wcześniejsze zadania nie przewidziały.
- Opis przyjął doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a, 2 a, opis przyjęty za Mariusza”.
- Nowej decyzji zadanie nie potrzebuje. Gdyby cykl ją pisał, bierze numery od D-1660.
- Dowód, że przebieg gry się nie zmienia: sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`.
- Pliki zapisu, w tym `closed-outings.ts`, mają wytyczne w `guidelines/coding-saved-game.md`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-320: „holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, in `text-strong`”. Bez zmiany; punkt 7 ją spełnia.
- D-118: „The whole of „Wędruj” and the conditions „Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” enter and stay as „Idź — obóz” does.” Bez zmiany.
- D-128: „An action or a condition that no event reveals and the journeys teach has none there either: it stands on the list of what the journeys teach, and the Understanding of a new game does not hold it.” Zmienia się tylko *Rejected*, punkt 14.
- D-142: „The quiet is counted as on a map, and an attack interrupts, reveals and gives way to the return to the camp as one on a map does to completion.” Bez zmiany; dochodzi linia w teście.
- D-200: „A character on a journey gets a branch rank bought at any moment of the journey, paused or not, and after its end, save while a manual map run goes on”. Bez zmiany.
- D-532: „for the mark beside the list „Program” and the number of a creature's record, the judgings and the record the browser remembers in its lasting storage for the signed-in account and the game (D-441)”. Bez zmiany; dochodzi linia w teście.
- D-1476: „with an arrow to the camp and the distance”. Dochodzi zdanie z wiersza 1 w „Settlements to record”.
- D-41: „`tile-hidden` means a place not yet known”. Bez zmiany; zdanie w D-1476 jest od niej wyjątkiem.
- D-1530: „A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it”. Zmienia się tylko *Verification*, punkt 13.
- D-1531: „A death that takes all the practice of the character sets „Najdalej z powrotem” to zero and leaves „Najdalej”.” Bez zmiany.
- D-1532: „the change alters neither the records nor the practice nor the loot of the journey”. Bez zmiany.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Obwódka strzałki do obozu bierze kolor roli `tile-hidden` dla kontrastu, a nie w znaczeniu „tego miejsca jeszcze nie znasz”. | sentence of D-1476 | pytanie 5 | zmianę znaczenia roli w D-41 albo nowy kolor dla obwódki |

## Out of scope

- T5, znak „dwie krainy naraz”, i T7, krok samouczka przy wierszu czekającej podróży: czekają na zadanie, które doda drugi taki przypadek; stoją w tabeli „Znane powtórzenia” w the author's note on the frame of mechanics.
- D6, opis czynności „Wędruj”, i D8, zdanie o podróży w oknie wprawy: zostają, jak są, z powodów z pytań 1 i 2.
- D2, D22 i D23: osobne zadania.
- D3, D7, D10, D19, D20 i D21: odrzucone.
- Liczby przeciwników i próby podróży w grze: zadanie 15 planu.
