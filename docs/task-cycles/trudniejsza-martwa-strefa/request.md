**State: ready** — three questions and a proposed task or two wait for your answer in *Fix or let through*; nothing blocks the merge.

## What you will see

The three maps of Martwa strefa now also ask for bandages in the backpack at the moment of solving: 6 on the first, 7 on the second, 8 on the third. A bandage, moss, a poultice and herbs stay in the chest on a run there, while bandages and poultices in the belt pockets still go in and do not count toward the goal. So each bandage made on the map is either used on a wound or kept for the goal.

How often the best program solves each map (share of 500 runs). You chose 84.6 / 70.2 / 52.8 %.

| Map | Without poultices, at 6 / 7 / 8 (what this request holds) | Trial with three poultices in the pockets, at 6 / 7 / 8 | Without poultices, at the raised counts 6 / 8 / 9 (not applied) |
| --- | --- | --- | --- |
| Martwa strefa | 84.6 % (6) | 89.6 % | 84.6 % (6) |
| Martwa strefa II | 70.2 % (7) | 82.2 % | 50.4 % (8) |
| Martwa strefa III | 52.8 % (8) | 78.2 % | 35.8 % (9) |

The trial assumes a player who already has poultices; no reference program makes them. It changes nothing by itself: you decide after the merge whether to raise the counts.

The header of a map run also got narrower gaps between its parts on a computer, so that the third goal bar does not push the end button to a second line on a pause.

![Header of a paused run on a computer](https://github.com/mariusznazar/screenshots/blob/3c24447d64ba294628d8ab664a24e739b2627fce/loop2/trudniejsza-martwa-strefa/run-desktop.png?raw=true)

![Header of a run on a phone](https://github.com/mariusznazar/screenshots/blob/3c24447d64ba294628d8ab664a24e739b2627fce/loop2/trudniejsza-martwa-strefa/run-phone.png?raw=true)

![Page of a map on a phone](https://github.com/mariusznazar/screenshots/blob/1798613760d6ae12445952723dc3515f47f1c748/loop2/trudniejsza-martwa-strefa/map-phone.png?raw=true)

### Underneath

The change is data of three maps and two new reference programs of the mage that hold up to 7 and up to 10 bandages. The guide of the balance instrument now says that its rule on the order of program groups binds only programs written to compare a map with and without a thing.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some cases were not looked at in the running game: the goal being met, the rows of the second and third map in the map list, the header after a run has ended, the belt pockets on the run screen and windows wider than 1280 pixels. If one is wrong, the player sees it first. Looking at them in this request costs a session with the game running; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through costs nothing today, and a fault found later is a small correction. I recommend letting it through, since tests of the simulation cover the meeting of the goal and the list of the chest. Its weak point: tests do not show how a screen looks. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game with `npm run local` with a character that reached Martwa strefa and open the map list.
   2. The rows of the second and third map should show 7 and 8 bandages.
   3. Start a run on Martwa strefa with bandages in the belt pockets; the goal bar of the bandages should read zero.
   4. End the run and widen the window; nothing in the header should overlap or be cut.
2. A player who already has poultices solves the second map in 82.2 % of trial runs and the third in 78.2 %, against your 70.2 and 52.8 %. Raising the two counts to 8 and 9 costs a round of correction with its review and makes both maps harder than you chose for a player without poultices (50.4 and 35.8 %); undoing it, another round. Making a task of it lets you look at poultices themselves later; undoing it, nothing. Letting it through keeps your numbers; undoing it, a two-number change. I recommend letting it through, since 6 / 7 / 8 are the numbers you chose and the raised ones are the ones you turned down. Its weak point: a player who brings poultices meets two maps clearly easier than you wanted. Raise the counts in this request, make a task of it, or let it through?
3. With a nine-letter character name, such as „Magdalena”, on a computer window of 1280 by 720, a pause still breaks the header into two lines on Martwa strefa II, Martwa strefa III and Zbocze — rumowisko II, and the screen below jumps down. Nothing is hidden. Mending it needs a choice of layout: the words over the bars in two lines, or room kept for the pause mark in the clock; either costs a round of correction with its review, and undoing it, another. Making a task of it costs a later session; undoing it, nothing. Letting it through costs nothing; undoing it, nothing. I recommend letting it through, since the name has no length limit and a long header may break by an earlier decision. Its weak point: a player with a long name sees the jump at every pause. Fix it in this request, make a task of it, or let it through?
4. On the phone, the page of the third map holds a link inside a sentence, which the layout measure flags; this change did not touch it. Make a task of it?
5. The quick measurement of all maps lasted about 27 minutes in this cycle. A task „loop2: speed up the quick measurement of all maps” could shorten it; whether it can run faster in parallel is not known beyond the fact that the instrument takes a number of threads, so the task would start by finding out. An open task about measuring the maps once at the end of a project may already cover it. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The gap between the parts of the run header on a computer is narrower on every map, as it already was on the phone. The other way was a change of layout, which the task did not ask for.
7. The trial with poultices raises no number. The day's advisor decided this for you during the cycle, after the trial would have raised the second and third map to the counts you turned down; you have not confirmed it.

## Cost

About 1 hour 25 minutes of work, mostly waiting for measurements and tests, and about 45 million tokens, 43 million of them read from a cache, on Sonnet 5.6 and, for the reviews, Opus 5.6. One fix round. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand. The table of stages is in the record linked below.

## How to merge

Merge with a merge commit, which keeps the commits; only then does the link to the record survive.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — w sekcji „Poprawić czy przepuścić” czeka kilka pytań do ciebie; nic nie blokuje scalenia.

## Co zobaczysz

Trzy mapy Martwej strefy proszą teraz także o opatrunki w plecaku w chwili rozwiązania: 6 na pierwszej, 7 na drugiej, 8 na trzeciej. Opatrunek, mech, okład z ziół i zioła zostają w skrzyni przy wyprawie na te mapy, a opatrunki i okłady w kieszeniach pasa wchodzą jak dotąd i do celu się nie liczą. Każdy zrobiony opatrunek idzie więc albo na ranę, albo na cel.

Jak często najlepszy program rozwiązuje mapę (udział z 500 prób). Wybrałeś 84,6 / 70,2 / 52,8 %.

| Mapa | Bez okładów, przy 6 / 7 / 8 (to jest w tej prośbie) | Próba z trzema okładami w kieszeniach, przy 6 / 7 / 8 | Bez okładów, przy podniesionych 6 / 8 / 9 (nie zastosowane) |
| --- | --- | --- | --- |
| Martwa strefa | 84,6 % (6) | 89,6 % | 84,6 % (6) |
| Martwa strefa II | 70,2 % (7) | 82,2 % | 50,4 % (8) |
| Martwa strefa III | 52,8 % (8) | 78,2 % | 35,8 % (9) |

Próba zakłada gracza, który już ma okłady; żaden program wzorcowy ich nie robi. Sama niczego nie zmienia: o podniesieniu liczb decydujesz po scaleniu.

Nagłówek wyprawy ma też na komputerze węższe odstępy między częściami, żeby trzeci pasek celu nie spychał przy pauzie przycisku zakończenia do drugiej linii. Zrzuty stoją w części angielskiej wyżej.

### Pod spodem

Zmiana to dane trzech map i dwa nowe programy wzorcowe maga, które trzymają do 7 i do 10 opatrunków. Instrukcja pomiaru balansu mówi teraz, że jej reguła o kolejności grup programu obowiązuje tylko programy pisane do porównania mapy z rzeczą i bez niej.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić czy przepuścić

1. Kilku rzeczy nikt nie obejrzał w uruchomionej grze: spełnienia celu, wierszy drugiej i trzeciej mapy w spisie map, nagłówka po zakończeniu wyprawy, kieszeni pasa na ekranie wyprawy i okien szerszych niż 1280 pikseli. Jeśli coś jest źle, pierwszy zobaczy to gracz. Obejrzenie w tej prośbie kosztuje sesję z uruchomioną grą; cofnięcie nic. Zadanie na to zostawia rzeczy nieobejrzane do tego czasu; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje, a błąd znaleziony później to mała poprawka. Polecam przepuścić, bo testy symulacji pokrywają spełnienie celu i listę ze skrzyni. Słaby punkt: testy nie pokazują, jak wygląda ekran. Sprawdzić w tej prośbie, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik wpisujesz jako uwagę:
   1. Uruchom grę poleceniem `npm run local` postacią, która doszła do Martwej strefy, i otwórz spis map.
   2. Wiersze drugiej i trzeciej mapy powinny pokazywać 7 i 8 opatrunków.
   3. Zacznij wyprawę na Martwą strefę z opatrunkami w kieszeniach pasa; pasek celu z opatrunkami powinien pokazywać zero.
   4. Zakończ wyprawę i poszerz okno; nic w nagłówku nie powinno się nakładać ani być ucięte.
2. Gracz, który ma już okłady, rozwiązuje w próbie drugą mapę w 82,2 % prób, a trzecią w 78,2 %, wobec twoich 70,2 i 52,8 %. Podniesienie liczb do 8 i 9 kosztuje rundę poprawki z przeglądem i czyni obie mapy trudniejszymi od wyboru dla gracza bez okładów (50,4 i 35,8 %); cofnięcie to kolejna runda. Zadanie na to pozwala później przyjrzeć się samym okładom; cofnięcie nic. Przepuszczenie zostawia twoje liczby; cofnięcie to zmiana dwóch liczb. Polecam przepuścić, bo 6 / 7 / 8 to liczby, które wybrałeś, a podniesione to te, które odrzuciłeś. Słaby punkt: gracz z okładami dostaje dwie mapy wyraźnie łatwiejsze, niż chciałeś. Podnieść w tej prośbie, zrobić z tego zadanie czy przepuścić?
3. Przy dziewięcioliterowym imieniu postaci, np. „Magdalena”, w oknie komputera 1280 na 720, pauza dalej łamie nagłówek na dwie linie na Martwej strefie II, III i na Zboczu — rumowisku II, a ekran pod nim przeskakuje w dół. Nic nie znika. Naprawa wymaga wyboru układu: napisy nad paskami w dwóch liniach albo stałe miejsce na znak pauzy w zegarze; każda droga kosztuje rundę poprawki z przeglądem, a cofnięcie kolejną. Zadanie na to kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie nic nie kosztuje; cofnięcie nic. Polecam przepuścić, bo imię nie ma limitu długości, a długi nagłówek może się łamać według wcześniejszej decyzji. Słaby punkt: gracz z długim imieniem widzi skok przy każdej pauzie. Naprawić w tej prośbie, zrobić z tego zadanie czy przepuścić?
4. Na telefonie strona trzeciej mapy ma odnośnik w środku zdania, który zgłasza pomiar układu; ta zmiana go nie dotykała. Zrobić z tego zadanie?
5. Szybki pomiar wszystkich map trwał w tym cyklu około 27 minut. Zadanie „loop2: przyspieszyć szybki pomiar wszystkich map” mogłoby to skrócić; czy da się go bardziej zrównoleglić, nie wiadomo poza tym, że przyrząd przyjmuje liczbę wątków, więc zadanie zaczęłoby od sprawdzenia. Może to już pokrywać otwarte zadanie o mierzeniu map raz na koniec projektu. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś ci nie odpowiada, powiedz który.

6. Odstęp między częściami nagłówka wyprawy na komputerze jest węższy na każdej mapie, taki jak już był na telefonie. Inną drogą była zmiana układu, o którą zadanie nie prosiło.
7. Próba z okładami nie podnosi żadnej liczby. Zdecydował o tym za ciebie doradca dnia w trakcie cyklu, gdy próba podniosłaby drugą i trzecią mapę do liczb, które odrzuciłeś; tego nie potwierdziłeś.

## Koszt

Około 1 godziny 25 minut pracy, głównie czekania na pomiary i testy, i około 45 milionów tokenów, z czego 43 miliony odczytane z pamięci podręcznej, na Sonnet 5.6, a w przeglądach na Opus 5.6. Jedna runda poprawek. Zostały katalogi wcześniejszych zadań, bo skrypt nie umiał stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie. Tabela etapów jest w zapisie cyklu, do którego prowadzi odnośnik niżej.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy odnośnik do zapisu cyklu przetrwa.

</details>

## Technical changes

- The maps ask for bandages and keep the healing things in the chest: `38f8873e`, `b0966fa4` (`src/browser/sim/data/maps.ts`, three tests of views and of the save).
- Two reference programs hold bandages for the goal, and the balance skill narrows its rule on group order: `9139a9c7` (`tests/sim/reference-programs.mjs`, both copies of the skill).
- Fix of the Minor findings of the review of the whole change: `fadb5457` (narrower gap of the run header, `src/browser/run-screen.css`), `4c4f8094` (two comments of tests).
- The points 8 and 9 of the task first raised the second and third map to 8 and 9 because of the trial; the day's advisor changed point 9 during the cycle and `b0966fa4` returns 7 and 8.

## Checks

- The final gate is the CI run on the last head of this request; its result is written here once it ends.
- The full `npm test` and `progression --full` did not run on this computer: the full gate is left to CI, and the full measurement is made at night by the day's advisor.
- Sim, view and balance tests at `9139a9c7` with the counts 8 and 9: 7564 pass, 0 fail; after the return to 7 and 8, the 364 tests of the files that name the three maps pass, exit 0; after the fix, the view tests with the save test, 4194 pass, and the screen-layout browser test, 28 pass.
- Quick `progression` of every map, base and change: exit 0; all 39 maps pass every condition. The base and the change at 6/7/8 ran at the same time, about 27 minutes; other runs beside them were not counted.
- Own-work checks: the author showed in the running game that the four kept-out things do not enter the backpack, that the programs reproduce the trial numbers, and that the paused header keeps one line for the names tried, save the three maps named above.
- UI states: map pages, the map list row of the first map, the run header paused on a computer and on a phone, and entry into the map; screenshots above.
- Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes) and `base` inside it (detached, a base copy named for no task).

## Foundation entries

none

## Minor findings

- The paused header at 1280 x 720 still breaks with a nine-letter name on three maps (item 3): "Header of a map run wraps on pause — remains in part (Minor, blocks nothing)", `src/browser/run-screen.css`.
- A reader may take two lines of the phone style for a difference between layouts that no longer exists: "`src/browser/run-screen.css:420-424`: two declarations without effect."
- A report of the fix said two maps still break where its data show three: "`reports/fix-report.md`, not the code: it says that „Magdalena” breaks the header only on Martwa strefa II and III."

## Findings outside the task's scope

- A link stands inside a sentence on the phone page of a map (item 4): "on the phone map page of III the link „Wróć do niego i je zakończ…” of the send card stands inside a sentence (flagged by `phone-measure.js`)".

## Balance measurement

Differences over 5 points from the chosen 84.6 / 70.2 / 52.8 %: on the base only the third map, 38 % (-14.8); with the change none.

<details>
<summary>Base, main at e5d4158a</summary>

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — wyręb | P36 | 83 % | 780 | combat 82, hunger 3 | 0 |
| Las — wyręb II | P43 | 80.8 % | 840 | cold 78, combat 18 | 0 |
| Pustkowie | P33 | 100 % | 227 | none | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie II | P33 | 96.2 % | 259 | cold 14, hunger 5 | 0 |
| Pustkowie III | P22 | 91.8 % | 312 | cold 41 | 0 |
| Zbocze | P37 | 80.6 % | 926 | combat 2, cold 17, hunger 2 | 76 |
| Zbocze — grań | P39 | 99 % | 571 | combat 1, cold 3, hunger 1 | 0 |
| Zbocze — grań II | P39 | 94.2 % | 630 | hunger 14, cold 13, combat 2 | 0 |
| Zbocze — grań III | P39 | 85.4 % | 731 | hunger 39, combat 16, cold 18 | 0 |
| Zbocze II | P37 | 99.4 % | 540 | combat 2, hunger 1 | 0 |
| Zbocze III | P37 | 95.8 % | 570 | combat 7, hunger 14 | 0 |
| Las — polana | P49 | 43.2 % | 1591 | combat 94, cold 186, hunger 4 | 0 |
| Las — polana II | P53 | 49.8 % | 1591 | combat 88, cold 163 | 0 |
| Zbocze — rumowisko | P50 | 21.8 % | 1421 | combat 173, cold 218 | 0 |
| Zbocze — rumowisko II | P54 | 13.8 % | 1495 | cold 249, combat 182 | 0 |
| Zbocze — przełęcz | P51 | 25.4 % | 1255 | combat 112, cold 260, hunger 1 | 0 |
| Zbocze — przełęcz II | P51 | 21.8 % | 1337 | combat 116, cold 275 | 0 |
| Las — wilczy trop | P52 | 23 % | 336 | cold 53, combat 331, hunger 1 | 0 |
| Las — wilczy trop II | P55 | 17.8 % | 407 | cold 53, combat 357, hunger 1 | 0 |
| Zbocze — żleb | P56 | 43.4 % | 690 | combat 96, cold 186, hunger 1 | 0 |
| Zbocze — żleb II | P57 | 40 % | 751 | combat 101, cold 198, hunger 1 | 0 |
| Las — matecznik | P42 | 79 % | 600 | combat 53, hunger 52 | 0 |
| Las — jar | P37 | 99.8 % | 540 | combat 1 | 0 |
| Martwa strefa | P24 | 80.4 % | 540 | combat 82, hunger 16 | 0 |
| Martwa strefa II | P24 | 71 % | 570 | hunger 28, combat 117 | 0 |
| Martwa strefa III | P24 | 38 % | 600 | combat 271, hunger 39 | 0 |
| Las — jar II | P37 | 94 % | 570 | combat 25, cold 5 | 0 |
| Las — jar III | P37 | 83.6 % | 600 | cold 16, combat 66 | 0 |
| Las — wataha II | P31 | 100 % | 993 | none | 0 |
| Las — wataha III | P37 | 93 % | 999 | combat 35 | 0 |

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 83 % | yes | Las — głębiej IV | 68.2 % | 51 % | yes |
| Las — wyręb II | 80.8 % | yes | Las — wyręb | 83 % | 80.8 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 80.6 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99 % | yes | Zbocze | 80.6 % | 23.8 % | yes |
| Zbocze — grań II | 94.2 % | yes | Zbocze — grań | 99 % | 94.2 % | yes |
| Zbocze — grań III | 85.4 % | yes | Zbocze — grań II | 94.2 % | 85.4 % | yes |
| Zbocze II | 99.4 % | yes | Zbocze | 80.6 % | 64.8 % | yes |
| Zbocze III | 95.8 % | yes | Zbocze II | 99.4 % | 95.8 % | yes |
| Las — polana | 43.2 % | yes | Zbocze | 22 % | 9.6 % | yes |
| Las — polana II | 49.8 % | yes | Las — polana | 43.2 % | 31 % | yes |
| Zbocze — rumowisko | 21.8 % | yes | Zbocze | 22 % | 1.4 % | yes |
| Zbocze — rumowisko II | 13.8 % | yes | Zbocze — rumowisko | 21.8 % | 11.2 % | yes |
| Zbocze — przełęcz | 25.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — przełęcz II | 21.8 % | yes | Zbocze — przełęcz | 25.4 % | 11.2 % | yes |
| Las — wilczy trop | 23 % | yes | Zbocze | 22 % | 12 % | yes |
| Las — wilczy trop II | 17.8 % | yes | Las — wilczy trop | 23 % | 14 % | yes |
| Zbocze — żleb | 43.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — żleb II | 40 % | yes | Zbocze — żleb | 43.4 % | 40 % | yes |
| Las — matecznik | 79 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 37.6 % | yes |
| Martwa strefa | 80.4 % | yes | Las — jar | 99.8 % | 80.4 % | yes |
| Martwa strefa II | 71 % | yes | Martwa strefa | 80.4 % | 71 % | yes |
| Martwa strefa III | 38 % | yes | Martwa strefa II | 71 % | 38 % | yes |
| Las — jar II | 94 % | yes | Las — jar | 99.8 % | 94 % | yes |
| Las — jar III | 83.6 % | yes | Las — jar II | 94 % | 83.6 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 42 % | yes |
| Las — wataha III | 93 % | yes | Las — wataha II | 100 % | 93 % | yes |

</details>

<details>
<summary>With the change, counts 6 / 7 / 8</summary>

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — wyręb | P36 | 83 % | 780 | combat 82, hunger 3 | 0 |
| Las — wyręb II | P43 | 80.8 % | 840 | cold 78, combat 18 | 0 |
| Pustkowie | P33 | 100 % | 227 | none | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie II | P33 | 96.2 % | 259 | cold 14, hunger 5 | 0 |
| Pustkowie III | P22 | 91.8 % | 312 | cold 41 | 0 |
| Zbocze | P37 | 80.6 % | 926 | combat 2, cold 17, hunger 2 | 76 |
| Zbocze — grań | P39 | 99 % | 571 | combat 1, cold 3, hunger 1 | 0 |
| Zbocze — grań II | P39 | 94.2 % | 630 | hunger 14, cold 13, combat 2 | 0 |
| Zbocze — grań III | P39 | 85.4 % | 731 | hunger 39, combat 16, cold 18 | 0 |
| Zbocze II | P37 | 99.4 % | 540 | combat 2, hunger 1 | 0 |
| Zbocze III | P37 | 95.8 % | 570 | combat 7, hunger 14 | 0 |
| Las — polana | P49 | 43.2 % | 1591 | combat 94, cold 186, hunger 4 | 0 |
| Las — polana II | P53 | 49.8 % | 1591 | combat 88, cold 163 | 0 |
| Zbocze — rumowisko | P50 | 21.8 % | 1421 | combat 173, cold 218 | 0 |
| Zbocze — rumowisko II | P54 | 13.8 % | 1495 | cold 249, combat 182 | 0 |
| Zbocze — przełęcz | P51 | 25.4 % | 1255 | combat 112, cold 260, hunger 1 | 0 |
| Zbocze — przełęcz II | P51 | 21.8 % | 1337 | combat 116, cold 275 | 0 |
| Las — wilczy trop | P52 | 23 % | 336 | cold 53, combat 331, hunger 1 | 0 |
| Las — wilczy trop II | P55 | 17.8 % | 407 | cold 53, combat 357, hunger 1 | 0 |
| Zbocze — żleb | P56 | 43.4 % | 690 | combat 96, cold 186, hunger 1 | 0 |
| Zbocze — żleb II | P57 | 40 % | 751 | combat 101, cold 198, hunger 1 | 0 |
| Las — matecznik | P42 | 79 % | 600 | combat 53, hunger 52 | 0 |
| Las — jar | P37 | 99.8 % | 540 | combat 1 | 0 |
| Martwa strefa | P58 | 84.6 % | 540 | combat 63, hunger 14 | 0 |
| Martwa strefa II | P59 | 70.2 % | 573 | combat 116, hunger 33 | 0 |
| Martwa strefa III | P59 | 52.8 % | 670 | combat 212, hunger 20 | 4 |
| Las — jar II | P37 | 94 % | 570 | combat 25, cold 5 | 0 |
| Las — jar III | P37 | 83.6 % | 600 | cold 16, combat 66 | 0 |
| Las — wataha II | P31 | 100 % | 993 | none | 0 |
| Las — wataha III | P37 | 93 % | 999 | combat 35 | 0 |

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 83 % | yes | Las — głębiej IV | 68.2 % | 51 % | yes |
| Las — wyręb II | 80.8 % | yes | Las — wyręb | 83 % | 80.8 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 80.6 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99 % | yes | Zbocze | 80.6 % | 23.8 % | yes |
| Zbocze — grań II | 94.2 % | yes | Zbocze — grań | 99 % | 94.2 % | yes |
| Zbocze — grań III | 85.4 % | yes | Zbocze — grań II | 94.2 % | 85.4 % | yes |
| Zbocze II | 99.4 % | yes | Zbocze | 80.6 % | 64.8 % | yes |
| Zbocze III | 95.8 % | yes | Zbocze II | 99.4 % | 95.8 % | yes |
| Las — polana | 43.2 % | yes | Zbocze | 22 % | 9.6 % | yes |
| Las — polana II | 49.8 % | yes | Las — polana | 43.2 % | 31 % | yes |
| Zbocze — rumowisko | 21.8 % | yes | Zbocze | 22 % | 1.4 % | yes |
| Zbocze — rumowisko II | 13.8 % | yes | Zbocze — rumowisko | 21.8 % | 11.2 % | yes |
| Zbocze — przełęcz | 25.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — przełęcz II | 21.8 % | yes | Zbocze — przełęcz | 25.4 % | 11.2 % | yes |
| Las — wilczy trop | 23 % | yes | Zbocze | 22 % | 12 % | yes |
| Las — wilczy trop II | 17.8 % | yes | Las — wilczy trop | 23 % | 14 % | yes |
| Zbocze — żleb | 43.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — żleb II | 40 % | yes | Zbocze — żleb | 43.4 % | 40 % | yes |
| Las — matecznik | 79 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 37.6 % | yes |
| Martwa strefa | 84.6 % | yes | Las — jar | 99.8 % | 84.6 % | yes |
| Martwa strefa II | 70.2 % | yes | Martwa strefa | 84.6 % | 69.4 % | yes |
| Martwa strefa III | 52.8 % | yes | Martwa strefa II | 70.2 % | 36.2 % | yes |
| Las — jar II | 94 % | yes | Las — jar | 99.8 % | 94 % | yes |
| Las — jar III | 83.6 % | yes | Las — jar II | 94 % | 83.6 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 42 % | yes |
| Las — wataha III | 93 % | yes | Las — wataha II | 100 % | 93 % | yes |

</details>

## Course of the cycle

- **Task and sources:** make the three maps of Martwa strefa harder; independent task, the task document accepted 2026-12-26 and changed by the day's advisor on 2026-12-27.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`.
- **Spec:** none, no open design choice.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** the header gap and the trial rule, items 6 and 7.
- **Blocking findings left:** none.
- **Record:** linked below once committed.
