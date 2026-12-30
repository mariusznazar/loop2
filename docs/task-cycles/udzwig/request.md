**State: ready** — one question under "Fix or let through" waits for your answer.

## What you will see

Every character can now buy room in the backpack in the tree of gathering small items. The new branch, „Mocne plecy”, opens at level 5 of that tree and has 8 steps, each giving one more place: 15 → 23 pieces, 28 with the carrier worn on the back. The steps cost 1, 1, 1, 1, 1, 2, 2 and 3 points, and the tree has eight further thresholds, up to 7800 practice, so the last places take clearly more gathering than the first. A character that already has practice above the new thresholds gets the points when the game loads. A bought or taken-back step works from the next map run, and at once at a character waiting for its whole set. The tile on the Postać and Wiedza screens reads „Więcej miejsca w plecaku, a nosidło dodaje swoje osobno” and shows the whole backpack without the carrier.

![Postać screen, computer layout](https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/postac-1280.png?raw=true)
![Postać screen, phone layout](https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/postac-360.png?raw=true)
![Wiedza screen, computer layout](https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/wiedza-1280.png?raw=true)
![Wiedza screen, phone layout](https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/wiedza-360.png?raw=true)

### Underneath

The height of the backpack is now read from the character's bought steps, so every place that asks how much the backpack holds passes the character's skills and the map. A character without the new branch plays the same map run from the same seed as before.

## For you to decide

### Needed from you

none

### Fix or let through

1. On a phone, the Wiedza screen lists the eight prices of the new branch in a column on the right, so its name and description wrap into about half the width. A player on a phone sees it when reading that tree; everything is readable and nothing leaves its frame (see the last picture). Fixing it here changes the layout that every branch on that screen shares, at the cost of one correction with its review; undoing it, one revert. A task of its own costs a later session and leaves the narrow text until then; undoing it, nothing. Letting it through costs nothing now, and the text stays narrow for long price lists. I recommend letting it through, since the text reads fine. Its weak point: a later branch with many steps will look the same. Fix it in this request, make a task of it, or let it through? (Findings outside the task's scope, 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The version of the saved game is not raised. An older save loads as it is and gets its points by itself, so nothing new would be missing from it. The one cost: a browser tab opened before the update refuses a newer save that already holds a bought step, until the page is reloaded; the server keeps the previous save. Raising the version was the other way, and it would have sent every existing save through the slower carrying of old saves for nothing.
3. The written rule about what sets the height of the backpack now says that a new character holds 15 pieces and each step of the new branch adds one, up to 23. The pair of examples under it was added by the cycle and is the standard later changes are compared with: thresholds and prices under which the eighth step takes many times the practice of the first comply, those under which it takes about as much as the first do not. (Foundation entries)
4. Tests now quote the new wording of that rule, and new tests hold sentences on when a bought step acts, on the price and level of the new branch, on the new thresholds and on a map that switches the tree off. (Foundation entries)

## Cost

About 1 h 26 min of working time and 50 million tokens, 48 million of them read from the cache: one author, one review of the whole change, one fix for one minor finding and its review. Table of stages: in the record.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na odpowiedź czeka jedno pytanie w części „Poprawić czy przepuścić”.

## Co zobaczysz

Każda postać może teraz kupić miejsca w plecaku w drzewie zbierania małych przedmiotów. Nowa gałąź „Mocne plecy” jest dostępna od poziomu 5 tego drzewa i ma 8 stopni po jednym miejscu: 15 → 23 sztuki, z nosidłem na plecach 28. Stopnie kosztują 1, 1, 1, 1, 1, 2, 2 i 3 punkty, a drzewo dostało osiem dalszych progów, do 7800 wprawy, więc ostatnie miejsca wymagają wyraźnie więcej zbierania niż pierwsze. Postać, która ma już wprawę powyżej nowych progów, dostaje punkty przy wczytaniu gry. Kupiony albo cofnięty stopień działa od następnego przejścia, a u postaci czekającej na komplet od razu. Kafelek na ekranach Postać i Wiedza ma opis „Więcej miejsca w plecaku, a nosidło dodaje swoje osobno” i pokazuje cały plecak bez nosidła. Zrzuty są wyżej.

### Pod spodem

Wysokość plecaka czyta teraz kupione stopnie, więc każde miejsce, które pyta, ile mieści plecak, podaje umiejętności postaci i mapę. Postać bez nowej gałęzi przechodzi mapę z tego samego ziarna tak samo jak przedtem.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Na telefonie ekran Wiedza wypisuje osiem cen nowej gałęzi w kolumnie po prawej, więc jej nazwa i opis łamią się na mniej więcej połowie szerokości. Gracz na telefonie widzi to, czytając to drzewo; wszystko da się przeczytać i nic nie wychodzi poza ramkę (ostatni zrzut). Poprawka tutaj zmienia układ wspólny dla wszystkich gałęzi tego ekranu i kosztuje jedną korektę z przeglądem; cofnięcie to jeden revert. Osobne zadanie kosztuje późniejszą sesję, a do tego czasu tekst zostaje wąski; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje, a przy długich listach cen tekst zostaje wąski. Polecam przepuścić, bo tekst czyta się dobrze. Słaby punkt: następna gałąź z wieloma stopniami będzie wyglądać tak samo. Poprawić w tym PR, założyć zadanie czy przepuścić?

### Przyjmujesz, scalając

Scalenie przyjmuje poniższe; jeśli któreś Ci nie pasuje, napisz które.

2. Wersja zapisu gry nie została podniesiona. Starszy zapis wczytuje się bez zmian i sam dostaje punkty, więc niczego by mu nie brakowało. Jedyny koszt: karta przeglądarki otwarta przed aktualizacją odrzuci nowszy zapis z kupionym stopniem, dopóki nie odświeżysz strony; serwer trzyma poprzedni zapis. Drugą drogą było podniesienie wersji, przez co każdy istniejący zapis przechodziłby wolniejszym przenoszeniem starych zapisów bez żadnego zysku.
3. Zapisana reguła o tym, co ustala wysokość plecaka, mówi teraz, że nowa postać mieści 15 sztuk, a każdy stopień nowej gałęzi dodaje jedną, do 23. Parę przykładów pod nią dopisał cykl i z nią będą porównywane późniejsze zmiany: progi i ceny, przy których ósmy stopień wymaga wielokrotnie więcej wprawy niż pierwszy, są zgodne, a takie, przy których wymaga mniej więcej tyle samo, już nie.
4. Testy cytują nowe brzmienie tej reguły, a nowe testy pilnują zdań o tym, kiedy działa kupiony stopień, o cenie i poziomie nowej gałęzi, o nowych progach i o mapie, która wyłącza to drzewo.

## Koszt

Około 1 godz. 26 min pracy i 50 milionów tokenów, z czego 48 milionów z pamięci podręcznej: jeden autor, jeden przegląd całej zmiany, jedna poprawka jednej drobnej uwagi i jej przegląd.

## Jak scalić

Zwykłym commitem scalającym, który zachowuje commity i link do zapisu przebiegu.

</details>

## Technical changes

- `2cadd6782`: the branch `strongBack` and the eight thresholds in the game's data; `backpackCap(character, mapId)` reads the bought ranks the map lets act, and every caller passes the skills and the map; „Restart” measures the whole set with the skills the new run takes; `suppressedOn`, `skillsWithout` and `skillsOn` moved from `sim/understanding.ts` to `sim/skills.ts` to keep the imports free of a new cycle; `balance/engine.mjs` passes the skills.
- `b9c62cf1a`: D-492 tied to the test that now holds it.
- `88582d11c`: the fix for the review's one Minor finding, a test of the height at „Restart” after a death that took the ranks; no product code changed.

## Checks

- The final gate is the CI run on the last head of this request; its result is filled in here.
- The full `npm test` was not run on the computer of the cycle. The author ran the 514 test files of the changed code: 7397 of 7397 passed. An earlier run of the same command ended with exit 1, no summary and no failing test named; the cause is unknown.
- `tests/quality`: 128 tests, passed. The reviewer ran 873 focused tests (passed), the foundation and instruction checks, typecheck, lint, a mutation run (7 survivors, two of them the fixed finding) and the same sweep on base and head for seven map and program pairs, with the same bytes.
- Own-work check of the author: the weakest point was that not every reader of the height had a case; a case for „Rozłup” and „Przekuj” was added and passed.
- The walk: Windows, headless Chrome, 1280×720 and 360×740 with touch; nine cases passed. Not walked: the condition „Wolne miejsca w plecaku”, extraction, the furnace, loot and program judging (held by tests), the tile below level 5 and a map that suppresses gathering (none in the data).
- Directories of earlier tasks still standing: `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes); `base` inside it (detached, a base copy named for no task); `walka-z-zapowiedzia` (`task/walka-z-zapowiedzia`, commits not on origin); `zmienne-w-funkcjach` (`task/zmienne-w-funkcjach`, commits not on origin).
- Form check, private paths, image files and remarks checks of the record: filled in with the link to the record.

## Foundation entries

- D-64, projected: the backpack's height is the carrying capacity plus what the item on „Plecy” adds; a new character holds 15 pieces and each rank of „Mocne plecy” adds 1, over 8 ranks up to 23, the last ranks taking clearly more practice. Marked `the cycle's` for the added pair, word for word:
  - complies: a character wearing the item of „Plecy” gathering until its backpack holds its carrying capacity and the pieces that item adds; thresholds and prices under which the eighth rank of „Mocne plecy” takes many times the practice of the first
  - violates: a gathering stopped at the carrying capacity while the item is worn; thresholds and prices under which the eighth rank takes about as much practice as the first
- D-379, row 1: „Mocne plecy” gives 1 more piece of carrying capacity a rank, at prices 1, 1, 1, 1, 1, 2, 2 and 3.
- D-495, row 2: the gathering tree gives a level and a point also at 1350, 1800, 2350, 3000, 3900, 5000, 6300 and 7800.
- D-496, row 3: „Mocne plecy” stands at level 5.
- D-200 and D-492: only *Verification* changed, since a new test holds what was unchecked.
- Tests that hold a sentence by a `decision:` line: quotations of D-64 follow its new sentences; new lines for D-120, D-200, D-379, D-492, D-495 and D-496.

## Minor findings

none

## Findings outside the task's scope

1. A sentence of the rule on the condition „Wolne miejsca w plecaku” still says that the cap is raised by what is worn on the back; true, but no longer the only thing that raises it. `foundations/decisions.md`, D-376: „its cap, which what the character wears on the back raises (D-64)”. The task says D-376 stays.
2. On the screen Wiedza at 360 px the eight prices of „Mocne plecy” take the right column, so its description wraps in about half the width; readable, nothing overflows; the cause is the existing shared layout (D-416). The reviewer names no place in code.

## Course of the cycle

- **Task and sources:** room in the backpack bought in the gathering tree, plan item `udzwig` of project 6; task document accepted 2026-12-30, definition of the project for the wording of D-64.
- **Process pin:** `d1746f451396b8a38e49c22eb75156fcd703d8ed`, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, since the change fits one agent.
- **Plan:** none
- **Choices:** the choices of the author (the map as a required argument of the height, the helpers moved, the branch's place in the data) are in the author's report.
- **Blocking findings left:** none
- **Record:** added with the next edit.
