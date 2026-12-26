---
title: "loop2: skrócić reguły ogólne przewodnika wyglądu"
status: draft
created: 2026-12-22
updated: 2026-12-26
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** przewodnik wyglądu ma ok. 94 tys. tokenów, z tego ok. 73 tys. to reguły ogólne. Czyta go w całości każdy agent, który zmienia ekran, razem z czterema innymi plikami wytycznych, a całość przekracza limit lektury.
- **Kto to odczuwa:** agenci, którym zostaje coraz mniej miejsca na zadanie i kod.
- **Co jeśli nic:** przewodnik rośnie dalej i wymusza dzielenie zmian ekranów na mniejsze kawałki.

# loop2: skrócić reguły ogólne przewodnika wyglądu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Agent, który zmienia ekran gry, czyta przewodnik wyglądu w całości, a przewodnik i cztery inne pliki wytycznych tej części mają dziś razem 197 tys. tokenów liczonych jak w `.the-way/task-cycle/slice_size.py`, przy limicie 150 tys. na całą lekturę jednego kawałka pracy.
- Reguły ogólne przewodnika urosły w osiem dni po ostatnim skracaniu (17.12, #217) o 27 %, bo nic nie zatrzymuje ich wzrostu.

### To do

1. Usunąć spacje, które wyrównują kolumny tabel, ze wszystkich plików `guidelines/*.md`: między treścią komórki a znakiem `|` stoi jedna spacja, a wiersz pod nagłówkiem ma w każdej kolumnie `---`. Treść komórek się nie zmienia.
2. Sprawić, by Prettier nie wyrównywał tych tabel z powrotem: dodać w korzeniu repozytorium plik `.prettierignore` z jednym wpisem `guidelines/` i dopisać go do plików części `build-tools` w `foundations/part_map.md`, obok `prettier.config.mjs`.
3. Dodać do `npm test` test, który nie przechodzi, gdy w tabeli pliku `guidelines/*.md`, poza blokami kodu, wróci wyrównanie. Komunikat nazywa plik i linię i mówi, że wytycznych nie formatuje się Prettierem.
4. Skrócić reguły ogólne w `guidelines/styleguide-browser-view.md`, zaczynając od „States of shared controls”. Reguły ogólne to cały plik poza sekcjami, których nagłówek zaczyna się od „The screen ” albo „The list of accounts”.
   - Zdanie wolno usunąć, gdy stoi gdzie indziej: w zdaniu wiążącym decyzji, w niezmienniku, w innej regule przewodnika albo w teście z `npm test`, który nie przechodzi, gdy ktoś je złamie. Tamto miejsce musi obejmować co najmniej te same przypadki: reguła w sekcji jednego ekranu nie zastępuje zdania o wszystkich ekranach. Dla samego powodu, że stan nie dotyczy kontrolki, wystarcza strona wszystkich stanów (D-45).
   - Zdanie wolno też usunąć, gdy tylko spisuje stan kodu, np. w którym pliku stoi czas której animacji. Jeśli zmiana kodu wbrew zdaniu byłaby błędem, zdanie jest wymaganiem i zostaje.
   - Sam kod, arkusz stylów ani komentarz nie liczą się jako „gdzie indziej”. Odstępstwo kontrolki od listy stanów, które widać tylko w kodzie, zostaje ze ścieżką i powodem.
   - Zdanie, dla którego miejsca nie znaleziono, zostaje.
   - Zdanie, które zostaje, wolno zapisać krócej, jeśli zachowuje każde wymaganie, każdy przypadek i powód. Skrócenie nie zastępuje opisu praktyki jej nazwą i nie usuwa przypadku, który wynika z celu reguły (WAY-312).
5. Dopisać do przewodnika, po regułach wymaganych przez szablon, regułę ogólną „What a general rule holds”: kiedy zdanie wolno usunąć, tak jak w punkcie 4, i co wolno dopisać do reguł ogólnych.
   - Dopisać wolno tylko wymaganie, które nie stoi jeszcze w żadnym miejscu z punktu 4 i nie spisuje stanu kodu; reguła, którą dostaje drugi ekran, dalej przechodzi do ogólnych (WAY-422).
   - W *Decision* stoi D-931, w *Invariant* `none`; liczby limitu reguła nie powtarza, tylko odsyła do D-931.
6. Zapisać decyzję D-931 z limitem długości całego przewodnika i dodać do `npm test` test, który go trzyma.
   - Długość to liczba znaków Unicode całego pliku, z końcem linii liczonym jako jeden znak.
   - Limit wynosi 170 000 znaków. Gdy po skróceniu do limitu zostaje mniej niż 7000 znaków, limitem jest długość po skróceniu plus 7000. Długość liczy się na końcowym pliku zgłoszenia, z nową regułą i poprawkami po przeglądzie.
   - Test wskazuje zdanie D-931 linią `decision:`; osobnego niezmiennika nie ma.
   - Komunikat testu podaje długość i limit i mówi, co zrobić: najpierw usunąć to, co się powtarza, według reguły z punktu 5, a dopiero gdy powtórzeń nie ma, podnieść limit zmianą D-931, z powodem. Komunikat zabrania wynosić reguły poza repozytorium.
7. Poprawić komentarze w `src/browser/kitchen-sink/`, które mówią, że powody stoją „in the words of the styleguide's rule”, tam, gdzie po skróceniu powód stoi tylko na stronie: komentarz przestaje powoływać się na przewodnik, a powody i numery decyzji zostają.
8. Podać w opisie zgłoszenia:
   - każdą usuniętą regułę albo zdanie i miejsce, w którym stoi teraz, albo że spisywało tylko stan kodu;
   - długość reguł ogólnych, całego przewodnika i pięciu plików wytycznych przed zmianą i po niej.

### Acceptance criteria

- Gra wygląda i działa jak przed zmianą: w `src/` zmieniają się tylko komentarze.
- Reguły ogólne mają orientacyjnie najwyżej 110 000 znaków; gdy punkt 4 na to nie pozwala, zadanie kończy się z większą liczbą, podaną w opisie zgłoszenia, i nie staje z tego powodu.
- Nagłówki reguł, na które wskazują komentarze w kodzie i testach, inne reguły, skill `loop2-scene-art` w obu kopiach albo decyzje, zostają bez zmiany.

### Questions to settle

- Gdzie znikają spacje wyrównujące tabele?
  - Answer: we wszystkich plikach `guidelines/`, a test pilnuje, żeby nie wróciły. Zadanie ma też rozwiązać to, że formater wyrównuje tabele z powrotem.
  - Not chosen:
    - tylko w przewodniku — pięć plików ma dalej ok. 182 tys. tokenów, ponad limitem; cofnięcie: żaden koszt
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „1 b”, „sprawdź, czy Prettier albo inny formater nie wyrównuje tabel w plikach .md z powrotem. Jeśli tak, zadanie ma to rozwiązać, inaczej nowy test i formater będą się wykluczać.”
- Które zdanie wolno usunąć, czyli co liczy się jako „stoi gdzie indziej”?
  - Answer: zdanie wiążące decyzji, niezmiennik, inna reguła i test w `npm test`, a dla powodów „ten stan nie dotyczy” także strona wszystkich stanów; sam kod się nie liczy. Zdania, dla którego miejsca nie znaleziono, się nie usuwa.
  - Not chosen:
    - tylko zdanie wiążące decyzji, niezmiennik albo inna reguła — zostaje więcej tekstu, 106–113 tys. znaków; cofnięcie tanie
    - także sam kod, jak przy gotowych ekranach (WAY-422) — 101–108 tys. znaków, ale szczegół, który stoi tylko w kodzie, przestaje wiązać; cofnięcie drogie
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „2 b”, „opis PR-a ma podać każdą usuniętą regułę i miejsce, w którym stoi teraz. Zdania, dla którego miejsca nie znaleziono, nie usuwać.”
- Jak głęboko sięga skrócenie?
  - Answer: wszystkie reguły ogólne, od „States of shared controls”, z celem orientacyjnym 110 tys. znaków.
  - Not chosen:
    - tylko „States of shared controls” — najtaniej, ale powtórzenia w innych regułach zostają; cofnięcie tanie
    - twarda liczba, bez której cykl staje na pytaniu — możliwy dodatkowy postój; cofnięcie tanie
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „3 b”
- Co powstrzymuje dalszy wzrost przewodnika?
  - Answer: zdanie w przewodniku i test: cały przewodnik ma najwyżej 170 tys. znaków, a gdy zapas wyjdzie mniejszy niż 7 tys., długość plus 7 tys.; podniesienie limitu to zmiana decyzji.
  - Not chosen:
    - tylko zdanie w przewodniku — sumy dalej nikt nie pilnuje; cofnięcie: żaden koszt
    - limit 120 tys. znaków samych reguł ogólnych — wymagane przeniesienie reguły z sekcji ekranu do ogólnych (WAY-422) mogłoby wywrócić test, a limit da się obejść tekstem w sekcji ekranu; cofnięcie tanie
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „4 c”, „komunikat testu ma mówić, co zrobić: najpierw usunąć powtórzenia, a dopiero gdy ich nie ma, podnieść limit zmianą decyzji, z powodem. Zabroń w nim wynoszenia reguł poza repozytorium, żeby nie powtórzył się 17.12. Limit liczyć po długości, która wyjdzie: 170 tys., a gdy zapas wyjdzie mniejszy niż 7 tys. znaków, długość plus 7 tys.”

## Context

- Zadanie i jego miejsce, przed zadaniami 12, 13 i 10 projektu 3, wybrał Mariusz 2026-12-22 po przeglądzie fundamentu the-way (propozycja N1, wariant b). Zadania, na które czekało, zaklinanie (#259) i mapy rzemieślnika (#265), są scalone. Main: 238c6ce5.
- Pomiar na 238c6ce5 (znaki ÷ 2,5): przewodnik 93,7 tys. tokenów, reguły ogólne 73,5 tys. Bez spacji wyrównujących 78,4 i 58,6 tys. (196 043 i 146 418 znaków). Liczby z 22.12 (66,4 i 51,6 tys.) są nieaktualne.
- Pięć plików wytycznych części `browser-view`: przewodnik, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md` i `guidelines/coding-browser-api-client.md`. Razem 197,3 tys. tokenów, bez spacji wyrównujących 131,2 tys.; sam `guidelines/testing.md` 77,2 i 28,8 tys.
- Największe reguły ogólne bez spacji wyrównujących: „States of shared controls” 30,1 tys. znaków, „Main button, secondary action and tab” 12,5 tys., „Program editor and the editing of a rule” 9,5 tys., „No value in place of a design token” 7,6 tys., „Contrast of every pair” 7,4 tys. Edytor programu i styl maga i wilka stoją prawie w całości tylko w przewodniku, więc dadzą mało.
- Cel 110 tys. to szacunek z próbki 31 zdań.
- Prettier domyślnie wyrównuje tabele Markdown. Bramka nie obejmuje plików `.md`, ale agenci uruchamiali `prettier --check` na plikach `guidelines/`, a edytor Mariusza formatuje pliki przy zapisie.
- Próba 2026-12-26: z `.prettierignore` o wpisie `guidelines/` zwykłe `prettier --check` pomija plik, a z flagami bramki (`--ignore-path .gitignore`) nie, więc plik nie wpływa na bramkę, a powrót spacji po takim wywołaniu łapie test z punktu 3.
- WAY-168 i WAY-312 już zabraniają regule spisywać stan kodu i powtarzać decyzję albo wartość; wzrostu to nie zatrzymało.
- W #217 cykl, żeby zmieścić się w limicie 120 tys. tokenów na pięć plików, zdjął 64 reguły przebudowywanych ekranów do notatki poza repozytorium.
- Podział przewodnika na pliki odrzuciła WAY-422; nowego powodu, by do niego wracać, nie ma („doradca dnia”, 2026-12-26: zgoda).
- Audytu ekranów zadanie nie robi, bo nie zmienia ekranów, wartości ani znaczeń („doradca dnia”, 2026-12-26: zgoda).
- Wzorem limitu z testem jest D-425 i `tests/quality/test_function_and_file_size.py`.
- Numery nowych decyzji: D-931 do D-949.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-38: „Loop2 adopts the styleguide template of its pinned the-way, with no departure, for the user interface the part browser-view draws: its styleguide holds every rule and example the template requires, in the template's order, and drops none.” Bez zmiany.
- D-45: „The page shows every shared control in each of its states or the reason a state does not apply, every role, and samples of tiles in each state drawn with the roles, never a drawing of the game from a game state.” Bez zmiany; na niej stoi wyjątek dla powodów „nie dotyczy”.
- D-32: „All application, script and test TypeScript and JavaScript in browser-view, simulation, account-server, build-tools, balance-tools and deployment and browser HTML and CSS pass `--check` of local pinned Prettier 3.9.10 run with `--no-config --no-editorconfig --ignore-path .gitignore`: its default nonexperimental options […] with no ignore file of its own able to hide a file; Markdown, icons, generated files, dependencies, the submodule and temporary work results are excluded.” Bez zmiany: `.prettierignore` nazywa tylko `guidelines/`, a bramka go nie czyta, więc nie ukrywa żadnego pliku, który ona sprawdza.
- D-425: „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it.” Bez zmiany; wzór limitu.
- Decyzje, które nazywają skracane reguły w polu *Decision*, na przykład D-40, D-44, D-274, D-276, D-499, D-500 i D-501: bez zmiany. Zdania się do nich nie przenosi.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Cały przewodnik wyglądu ma najwyżej 170 000 znaków, a gdy zapas po skróceniu jest mniejszy niż 7000, długość po skróceniu plus 7000; limit podnosi tylko zmiana tej decyzji, z powodem, gdy nie ma już czego się pozbyć z powtórzeń, a reguł nie wynosi się poza repozytorium. | decision | Questions to settle, „Co powstrzymuje dalszy wzrost przewodnika?” | Czy limit obejmuje cały plik, ile wynosi i co robi zmiana, która go przekracza. |
| 2 | Zdanie reguły ogólnej znika z przewodnika tylko wtedy, gdy stoi w zdaniu wiążącym decyzji, niezmienniku, innej regule albo teście, a powód „stan nie dotyczy” także na stronie wszystkich stanów, albo gdy spisuje stan kodu; sam kod się nie liczy. Dopisać wolno tylko wymaganie, które nie stoi w żadnym z tych miejsc. | guidelines: styleguide | Questions to settle, „Które zdanie wolno usunąć…” | Usunąłby odstępstwa, które widać tylko w arkuszu stylów. |
| 3 | Tabele w `guidelines/` stoją bez spacji wyrównujących kolumny, a Prettier tych plików nie formatuje. | data or code: `.prettierignore` i test w `tests/quality/` | Questions to settle, „Gdzie znikają spacje…” | Test i formater wykluczałyby się nawzajem. |

## Out of scope

- Skracanie sekcji ekranów przewodnika i treści pozostałych plików wytycznych.
- Zmiana znaczenia ról, wartości tokenów i decyzji o wyglądzie.
