**State: draft** — waits for the result of CI; the items under *Fix or let through* wait for your answer.

## What you will see

Two new maps of the cook, the last two of the four.

**„Zbocze — chata”** opens once „Las — rozstaje” is solved. A grandfather, a mother and a daughter stand in front of a snowed hut at night. Keep them fed and your program unchanged for two game hours. Few berries grow there, so one dish is not enough. The window of the hut goes dark while any of them is hungry. The first completion by hand gives the recipe of „pemikan”.

**„Pustkowie — rozbity wóz”** opens once the hut is solved. Two hooded traders, one standing and one sitting, stay by a broken wagon at dawn. This is the only map with people to feed that lets ready dishes in from home. It takes six game hours, and no sticks grow, so fuel comes from home too. It gives the recipe of „polewka ziołowa”.

**„pemikan”** (2 meat, 3 berries) makes satiety fall much slower for eight game hours. **„polewka ziołowa”** (2 herbs, 1 mushroom) makes health come back five times as fast for four game hours. A running journey or map run ends once when the game updates, with the usual message; characters, chest and programs stay.

| | Fed | Hungry |
|---|---|---|
| Hut, computer | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-fed-computer.png?raw=true) | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-hungry-computer.png?raw=true) |
| Hut, phone | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-fed-phone.png?raw=true) | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-hungry-phone.png?raw=true) |
| Wagon, computer | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-fed-computer.png?raw=true) | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-hungry-computer.png?raw=true) |
| Wagon, phone | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-fed-phone.png?raw=true) | ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-hungry-phone.png?raw=true) |

Icons, in the chest: ![](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-chest-phone.png?raw=true)

### Underneath

Each group of people to feed now brings its own background pictures as data, and the balance instrument can now stock meat, which it brings out as whole carcasses.

## For you to decide

### Needed from you

none

### Fix or let through

1. A player cannot write the condition „Działanie potrawy” above 240 minutes, while „pemikan” works for 480. Someone who wants to react in the first half of pemikan's time cannot say so; eating the next one when the last one ends still works. Widening the range in this request costs a short correction with its review, and undoing it later means that programs using a high number would need care. A task of it costs nothing now. Letting it through costs nothing now. I recommend letting it through, since the plain rule covers the use. Weak point: it will look like an oversight to whoever tries it. Widen it here, make a task of it, or let it through? (Findings outside the task's scope, 1)
2. One trial on a phone failed once in a way nobody could repeat: on entering the wagon map, the page listed the lantern and two pemikans but not the twelve sticks that had been packed, and the map was not solved. The same steps then passed three times. If the fault is in the game, a player sets out without fuel they packed; if it is in how the trial moved the clock, nothing happens. Looking further in this request costs an agent's session with a browser, maybe with no result; undoing it, nothing. A task of it costs the same later. Letting it through costs nothing now. I recommend a task, since it could be a real loss of supplies. Weak point: with no way to repeat it the task may find nothing. Look now, make a task of it, or let it through? (Checks, 7)
3. Some things were never tried in a running game: eating another dish while the broth works, the broth running out, losing a run or dying on the new maps, a real phone, and a browser other than Chrome's engine. Automated tests cover the rules, not what you see. Trying them here costs one session with a browser; undoing it, nothing. A task of it leaves them unseen until then. I recommend letting it through and looking during your first play. Weak point: a wrong text would be seen by you first. Try them here, make a task of it, or let it through?
   1. Start the game and open „Martwa strefa” with a cook who carries polewka and another dish.
   2. Eat the polewka, then the other dish: the broth line under health should disappear.
   3. Eat a polewka again and wait four game hours: the line should disappear and health should return at the usual pace.
4. The measurement of the later cook's map „Las — wykrot” takes over half an hour on GitHub, which slows every change of a map. Make a task of speeding it up?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. **The wagon map is not harder than the hut that opens it.** In the measurement, 28% of tries solved the hut and 45% the wagon. The task allows two tries with one resource number; the numbers of berries on a wasteland are fixed for all of that land, so neither try could be kept. The final numbers come with the measurement at the end of the project.
6. **The result of „Las — wykrot” moved from 57% to 61%**, because the instrument now lets the cook practise on the two new maps too. The day's adviser approved this for you, without your confirmation.
7. The traders are named „Handlarz stojący” and „Handlarz siedzący”; both names fit on a small phone. Approved the same way, without your confirmation.
8. **One fix round more than the process allows.** After the one fix, the review found one more blocking gap: no test held one sentence about the measuring instrument. The day's adviser allowed one more round for two test lines, without your confirmation; its review passed.
9. The hut's and the wagon's sample programs used by the instrument cook soup with mushrooms and berries, and bring pemikan; neither takes the carrier.
10. New or changed rules written down by the cycle, which you did not see in the task:
    - the order of the two maps and which recipe each gives;
    - the broth multiplies only the basic return of health, and the healing branch adds its own part;
    - each group of people to feed has its own background or none, and the hut's window is dark while anyone is hungry;
    - what the line and explanation of each new dish say;
    - the hut needs two dishes (its examples: slightly denser berries are fine if one soup is still far from enough; berries so dense that soup alone feeds all are not);
    - meat for the instrument's stock is brought out as carcasses, also on the map that only supplies it;
    - three short pointers in older rules to the new ones.
11. Tests that hold written rules were added for the new rules, and the test of the saved game version moved to the new version.

## Cost

About 220 million tokens, most of them read again from cache: the orchestrating model (Sonnet) and Opus about half each; 20 slices, one review of the whole change with two fix rounds, and reviews of the return step and of the merge with main. Table of stages: https://github.com/mariusznazar/loop2/blob/36eb8f4d74c5f1a4d2e0c390a6f267b7975f252a/docs/task-cycles/kolejne-mapy-kucharza/stages.md

## How to merge

Merge with a merge commit, so that the commits and the link to the record survive. Wait for CI first.

The foundation has waited for a review through 221 merges since the last one. The review is the skill `the-way-review-foundation`, started in a session in this repository; a line for it already stands in the backlog. Nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: szkic** — czeka na wynik CI; pozycje „Poprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Dwie ostatnie mapy kucharza.

**„Zbocze — chata”** otwiera się po „Las — rozstaje”. Dziadek, matka i córka stoją nocą przed chatą pod śniegiem. Trzeba ich karmić i nie zmieniać programu przez dwie godziny gry. Jagód jest mało, więc jedna potrawa nie wystarcza. Okno chaty gaśnie, gdy ktoś z nich jest głodny. Pierwsze ręczne rozwiązanie daje przepis na „pemikan”.

**„Pustkowie — rozbity wóz”** otwiera się po chacie. Dwaj handlarze w kapturach, jeden stoi, drugi siedzi, przy rozbitym wozie o świcie. To jedyna mapa z karmieniem, na którą wnosi się gotowe potrawy z domu. Trwa sześć godzin gry i nie rosną tam patyki, więc opał też bierze się z domu. Daje przepis na „polewkę ziołową”.

**„pemikan”** (2 mięsa, 3 jagody) przez osiem godzin gry mocno spowalnia głód. **„polewka ziołowa”** (2 zioła, 1 grzyb) przez cztery godziny gry pięć razy przyspiesza powrót zdrowia. Trwająca wyprawa albo przejście mapy kończy się raz przy aktualizacji gry, ze zwykłym komunikatem; postacie, skrzynka i programy zostają. Zrzuty są wyżej.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Warunek „Działanie potrawy” pozwala wpisać najwyżej 240 minut, a „pemikan” działa 480. Nie da się więc zareagować w pierwszej połowie jego działania; zasada „zjedz następny, gdy poprzedni się skończy” działa. Poszerzenie w tej prośbie to krótka poprawka z przeglądem, a cofnięcie jej później wymagałoby uwagi na programy z wysoką liczbą. Zadanie i przepuszczenie nic teraz nie kosztują. Polecam przepuścić, bo prosta zasada wystarcza. Słaby punkt: wygląda na przeoczenie. Poprawić tutaj, zrobić z tego zadanie czy przepuścić?
2. Jedna próba na telefonie nie powiodła się w sposób, którego nie udało się powtórzyć: przy wejściu na mapę z wozem strona wymieniła latarenkę i dwa pemikany, a nie wymieniła dwunastu spakowanych patyków, i mapa nie została rozwiązana. Te same kroki przeszły potem trzy razy. Jeśli błąd jest w grze, gracz rusza bez opału, który spakował. Szukanie tutaj to sesja agenta z przeglądarką, być może bez wyniku; zadanie to to samo później; przepuszczenie nic teraz nie kosztuje. Polecam zadanie, bo to może być prawdziwa utrata zapasów. Słaby punkt: bez powtórzenia może nic nie znaleźć. Szukać teraz, zadanie czy przepuścić?
3. Nie sprawdzono w działającej grze: zjedzenia innej potrawy w trakcie działania polewki, końca jej działania, przegranej i śmierci na nowych mapach, prawdziwego telefonu i przeglądarki innej niż na silniku Chrome. Reguły pilnują testy, wyglądu nikt nie widział. Sprawdzenie tutaj to jedna sesja z przeglądarką. Polecam przepuścić i zobaczyć przy pierwszej grze. Słaby punkt: błędny napis zobaczysz jako pierwszy. Sprawdzić tutaj, zadanie czy przepuścić?
   1. Uruchom grę i wejdź na „Martwa strefa” kucharzem, który niesie polewkę i drugą potrawę.
   2. Zjedz polewkę, potem drugą potrawę: wiersz polewki pod zdrowiem powinien zniknąć.
   3. Zjedz polewkę jeszcze raz i odczekaj cztery godziny gry: wiersz powinien zniknąć, a zdrowie wracać zwykłym tempem.
4. Pomiar mapy „Las — wykrot” trwa na GitHubie ponad pół godziny i spowalnia każdą zmianę map. Zrobić zadanie z przyspieszenia?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; napisz, która nie pasuje.

5. **Mapa z wozem nie jest trudniejsza od chaty.** W pomiarze chatę rozwiązało 28% prób, a wóz 45%. Liczby jagód na pustkowiu są stałe dla całej krainy, więc żadnej z dwóch dozwolonych prób nie dało się zostawić. Ostateczne liczby da pomiar na koniec projektu.
6. **Wynik „Las — wykrot” zmienił się z 57% na 61%**, bo przyrząd ćwiczy kucharza także na nowych mapach. Zgodził się na to w Twoim imieniu doradca dnia, bez Twojego potwierdzenia.
7. Handlarze nazywają się „Handlarz stojący” i „Handlarz siedzący”; nazwy mieszczą się na małym telefonie. Tak samo bez Twojego potwierdzenia.
8. **Jedna runda poprawek ponad regułę.** Po poprawce przegląd znalazł jeszcze jedną lukę blokującą: żaden test nie pilnował jednego zdania o przyrządzie pomiarowym. Doradca dnia pozwolił na dodatkową rundę z dwiema liniami testu, bez Twojego potwierdzenia; przegląd przeszedł.
9. Programy wzorcowe obu map gotują zupę i grzyby z jagodami oraz noszą pemikan; żaden nie bierze nosidła.
10. Reguły dopisane przez cykl, których nie było w zadaniu:
    - kolejność obu map i który przepis która daje;
    - polewka mnoży tylko podstawowy powrót zdrowia, a gałąź leczenia dodaje swoje;
    - każda grupa karmionych ma własne tło albo żadnego, a okno chaty gaśnie, gdy ktoś jest głodny;
    - co mówią wiersz i objaśnienie każdej nowej potrawy;
    - chata wymaga dwóch potraw (przykłady: trochę gęstsze jagody są w porządku, jeśli sama zupa nadal daleko nie wystarcza; tyle jagód, że sama zupa karmi wszystkich, nie);
    - mięso do zapasu przyrządu wynosi się w tuszach, także na mapie, która tylko zaopatruje;
    - trzy krótkie odesłania w starszych regułach.
11. Doszły testy pilnujące nowych reguł, a test wersji zapisu przeszedł na nową wersję.

## Koszt

Około 220 milionów tokenów, w większości czytanych ponownie z pamięci podręcznej; 20 części, przegląd całości z dwiema rundami poprawek, przeglądy porządków w dokumentach i scalenia z main.

## Jak scalić

Scal commitem scalającym, żeby zostały commity i link do zapisu. Poczekaj na CI. Fundament czeka na przegląd od 221 scaleń; zadanie przeglądu stoi już w backlogu i nic tu na nie nie czeka.

</details>

## Technical changes

- Data of those fed: backgrounds per group (`SCENE_FED`), residents and traders, the mark that keeps a resource off the tile of those fed and lets dishes alone in (`layout.ts`, `map-checks.ts`).
- Maps `slopeHut` and `wastelandWreck` (`map-rows-cook.ts`), dishes `pemmican` and `herbBroth` (`items.ts`, `body.ts`), their pictures, icons and texts, a word-break fix of the camp and fed lines on the phone.
- Saved game version 53.
- Balance instrument: a meat stock is brought out as carcasses (`balance/stock.mjs`, `craftwork.mjs`, `character.mjs`); reference programs `slopeHutTwoDishes` and `wastelandWreckPemmican`; a crash of the measurement fixed.
- Skills `loop2-balance` and `loop2-scene-art`, foundation entries.

## Checks

- The full tests run in CI on this request; the result is added here. Before it, run 53128598179 (main with the branch before the last test-only fix) was green.
- Measurement, seeds 1-100 (run 53124112423): hut 28% (opener 84%), wagon 45% at the final numbers (run 53116324520), not harder than its opener; „Las — wykrot” 61% (57% on main, run 53118870633). Both new maps can be solved.
- `foundation_check.py`: 0 errors; instruction files: 0 errors.
- Reviews: slice 4 PASS; whole change FAIL then fix FAIL then second fix PASS c9e3e560c; return step PASS e12b95b2c; merge with main PASS 971dc630a.
- Walk in the running game, computer and phone: every case passed; not checked as item 3 says.
- The unexplained run: one phone run on the wagon did not list „patyk 12” among what enters, though the save held 18 sticks; three repeats of the same sequence passed.
- Form check `request_check.py`: exit 0. Private paths, description and record copy: exit 0 (0 listed). Image check on the copy: exit 0. Remarks check: original (`--apply`, 14 added) and copy (0 missing), exit 0. Unread material check: exit 0.
- Long runs: the measurement runs on GitHub, about 31 to 36 minutes.

## Foundation entries

- D-1350 `the cycle's`: the hut needs two dishes. Complies: the berries of the map made a little denser because no program solves it, a program that cooks the soup alone still solving far fewer map runs than one that cooks both dishes. Violates: berries so many that the soup alone feeds the residents.
- D-1351 `the cycle's`: order and recipes of the two maps. Complies: the first completion of „Zbocze — chata” by hand bringing „pemikan”. Violates: „Zbocze — chata” giving the recipe of „polewka ziołowa”.
- D-1352 `the cycle's`: meat of a stock as carcasses (narrows D-952).
- D-1027 `the cycle's`: lines and explanations of the dishes. Complies: the data making the broth return health three times as fast and the sentence of the explanation then adding 0,1 a minute. Violates: „0,2” written as text in the view, so that it stays when the numbers of the broth in the data change.
- D-1097 `the cycle's`: backgrounds of those fed. Complies: the window of the hut dark in the picture for any of them hungry. Violates: the two pictures of the hut swapped, so that its window shines while a resident is hungry.
- D-387 `the cycle's`: the broth multiplies the base return of health. D-466, D-450, D-477 `the cycle's`: pointers to the new entries.
- D-136 (row 2), D-1006 (row 3), D-1023 (rows 4, 5), D-1090 (row 7), D-1092 (row 2).
- Parts named unchecked in *Verification*: dishes from home (D-136), one dish not enough (D-1350), which window picture is lit (D-1097), the number of the broth following the data (D-1027), the recipe per map (D-1351), no other map keeping a resource off the fed tile (D-1090).

## Minor findings

- `balance/character.mjs:187`: the comment says "meat as the carcasses it is dressed from (D-1352)", looser than the entry.
- D-1351 and D-136: parts are named unchecked only because a test lacks a line `decision:` (`tests/sim/hut-and-wreck-maps.test.mjs`, `tests/balance/craftwork.test.mjs`).
- "the cook's second map" for „Las — wykrot” (D-1090, D-1330, `maps.ts:882`) now reads in two ways.

## Findings outside the task's scope

1. The condition „Działanie potrawy” ends at 240 minutes (D-376) while „pemikan” works 480.
- `tests/sim/data.test.mjs`, the rows of recipes, lacks the older stew recipe.

## Course of the cycle

- **Task and sources:** the last two maps of the cook with „pemikan” and „polewka ziołowa”; plan item `kolejne-mapy-kucharza`, task accepted 2026-12-31.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- **Spec:** none; no design choice was open.
- **Route:** planned slices, since more than one agent holds the change.
- **Plan:** https://github.com/mariusznazar/loop2/blob/36eb8f4d74c5f1a4d2e0c390a6f267b7975f252a/docs/task-cycles/kolejne-mapy-kucharza/plan.md, 20 slices, independent ones side by side.
- **Choices:** 10, in https://github.com/mariusznazar/loop2/blob/36eb8f4d74c5f1a4d2e0c390a6f267b7975f252a/docs/task-cycles/kolejne-mapy-kucharza/cycle.md.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/36eb8f4d74c5f1a4d2e0c390a6f267b7975f252a/docs/task-cycles/kolejne-mapy-kucharza
