**State: ready** — every step of the cycle ran; items 1 to 3 below wait for your answer.

## What you will see

The cook has a second map of their own, "Las — wykrot", opened by solving "Las — wataha". A lynx and its kitten lie there and eat only meat, raw or dried. The goal is six hours with an unchanged program and six hours in a row with neither lynx hungry. Wolves attack, so the meat comes from dressing them, and a carcass reaches the backpack only when it is on the list "Wynieś".

- The first solving gives the recipe of "gulasz": 2 meat and 1 mushroom, 60 satiety, and for 180 minutes "Uderz" deals 4 more damage.
- The action and the condition now speak of "podopieczni" on both maps. Each map still names who is on it: wanderers on "Las — rozstaje", lynxes on the new one. Saved programs keep working.
- A character that cannot dress a carcass is warned on the card before being sent, and can be sent all the same.
- Three new icons (the stew, the head of a lynx, a bowl with an arrow) and drawings of both lynxes, fed and hungry.
- A game saved before this change loads with nothing lost.

Measured over 100 runs each: the cook's best program solves "Las — wykrot" in 57, and with the character built for "Las — wataha" in 4, against 95 on "Las — wataha" itself. So the new map is solvable and harder than the one that opens it.

![The page of the new map before it is solved](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-page-before-solving.png?raw=true)
![Both lynxes fed at the end of a run](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-layout-lynxes-fed.png?raw=true)
![Both lynxes hungry](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-lynxes-hungry.png?raw=true)
![The stew under health in a fight](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-stew-in-fight.png?raw=true)
![The warning for a mage on a phone](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-mage-warning-phone.png?raw=true)
![The end window with the recipe](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-recipe-learned.png?raw=true)

### Underneath

Who is fed, what they eat and what they are called now stand in the data of the game, so a later map with other animals needs no new words in the program editor. The saved game moves to version 51.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some things of the new map were seen only partly in a running game. On a phone nobody played the new map from the first minute to the end, edited rules on "Las — rozstaje" or cooked the stew; nobody saw the stew eaten at the camp on a screen (a test holds it); and the words "Idzie do podopiecznych" appeared on no screen, which shows "Idź — podopieczni" instead. If one of these looks wrong, a player is the first to see it. Checking them now costs a browser session and, if something is found, a round of correction with its review; undoing it, nothing. A task for a later check costs a later session; undoing it, nothing. Letting it through costs nothing today; undoing it, a correction once a player reports it. I recommend letting it through, since the same screens were seen on a computer. Its weak point: the phone is where long words break first. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Open the game on a phone, or in a narrow browser window, with a cook who has solved "Las — wataha".
   2. Send the cook to "Las — wykrot" and watch the run; the cards should show their words whole.
   3. Cook a stew at the camp and eat it there; satiety should rise by 60.

   (Checks, 2)

2. Three small things a player can notice. The card that warns a mage still says that the first solving of the map gives practice. On a phone the bottom bar says only that some rules will not run, not that the map cannot be solved; the card above it says so. On a computer a rule row cuts the longer reason to "już przy podopieczny…", while the editor shows it whole. Fixing them now costs a round of correction with its review; undoing it, nothing. Making a task of it leaves them until then; undoing it, nothing. Letting them through costs nothing; undoing it, a later correction. I recommend letting them through, since the warning itself is there and readable and the cut follows the rule for narrow rows. Its weak point: the mage's card says two things that do not fit together. Fix them in this request, make a task of it, or let it through? (Findings outside the task's scope, 1 and 3)

3. One batch of tests that a reviewer ran on this computer took 16 minutes, longer than half of the usual limit. It slows later work on saved games and nothing a player sees. Making a task of speeding it up (running those test files side by side) costs one later session; undoing it, nothing. Nobody counted what else ran beside it. Letting it through costs nothing today. I recommend making the task only if it comes up again; the weak point is that the wait is paid by every change to the saved game. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The cook's result on "Las — rozstaje" moved: 84 of 100 runs (83 before), and the median time of a solving 1775 game minutes (2148 before). The measuring tool gives the cook the practice of "Las — wataha" as well, since the cook now solves it on the way. The results of the other characters do not move. The day's adviser chose this over a special exception in the tool.
5. The saved game is version 51, not 50: another change took 50 while this one was made.
6. The mage and the craftsman are also not offered the new map as one that gives practice on the screen of maps, because both screens follow the same warning.
7. The description of the stew in the book of knowledge now says that "Uderz" deals more damage, not that the character hits harder.
8. At the camp the stew gives satiety alone, while its minutes pass and show as for any dish.
9. One map cannot hold fed people of two kinds at once, such as people and animals; no map does.
10. New or changed entries of the game's foundation that you did not see in the task:
    - "Las — wykrot" stands in the list of maps right after the third "Las — wataha".
    - The reason "they do not eat this here" comes after "nobody to feed here" and before "the portion is missing".
    - The icon and the name on the drawing of a map follow who is fed there.
    - The stew stands under health, and the explanation of health says it adds 4 damage.
    - The action and the condition have one word for everyone fed, and the words of one map name those on it.
    - The card warns a character that cannot dress a carcass, and sending stays allowed.
    - "Those fed" in the glossary are now people or animals.
11. Tests that hold sentences of decisions and two rules about saved games were added or changed along with the code; no rule was marked as broken.
12. The review of the whole change read 17 decisions in full, most of the others it touched only in their binding sentences, and did not go through the titles of some sections of the decision log.

## Cost

About 7.5 hours of work, of which 5.6 waiting for tests and tools. 233.5 million tokens, 223 million of them read from cache: Sonnet 194 million, Opus 32 million, Haiku 7 million. Reviews: two parts reviewed on their own (one with a fix), the whole change once with one fix, the final update of the foundation once with one fix. The table of stages is in the record linked at the end.

## How to merge

Merge with a merge commit that keeps the commits, not squashed and not rebased: the link to the record works only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — wszystkie kroki cyklu przeszły; punkty 1–3 niżej czekają na Twoją odpowiedź.

## Co zobaczysz

Kucharz ma drugą własną mapę „Las — wykrot”, którą otwiera rozwiązanie „Las — wataha”. Leżą tam rysica z rysiątkiem i jedzą tylko mięso, surowe albo suszone. Cel to sześć godzin bez zmiany programu i sześć godzin z rzędu, przez które żaden ryś nie jest głodny. Wilki napadają, więc mięso bierze się z ich oprawiania, a tusza trafia do plecaka tylko z listy „Wynieś”.

- Pierwsze rozwiązanie daje przepis na gulasz: 2 mięsa i 1 grzyb, 60 sytości, a przez 180 minut „Uderz” zadaje 4 obrażenia więcej.
- Czynność i warunek mówią teraz o „podopiecznych” na obu mapach. Każda mapa dalej nazywa tych, którzy na niej są: na „Las — rozstaje” wędrowców, na nowej rysie. Zapisane programy działają.
- Postać, która nie umie oprawiać, dostaje przed wysłaniem ostrzeżenie na karcie i może mimo to pójść.
- Trzy nowe ikony (gulasz, głowa rysia, miska ze strzałką) i rysunki obu rysiów, najedzonych i głodnych.
- Gra zapisana przed zmianą wczytuje się bez strat.

Pomiar po 100 przebiegów: najlepszy program kucharza rozwiązuje „Las — wykrot” w 57, z postacią zbudowaną pod „Las — wataha” w 4, wobec 95 na samej watasze. Nowa mapa da się więc rozwiązać i jest trudniejsza od tej, która ją otwiera. Zrzuty ekranu stoją w części angielskiej wyżej.

### Pod spodem

To, kto jest karmiony, co je i jak się nazywa, stoi teraz w danych gry, więc następna mapa z innymi zwierzętami nie wymaga nowych słów w edytorze programów. Zapis gry przechodzi na wersję 51.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić albo przepuścić

1. Część rzeczy na nowej mapie widziano w działającej grze tylko częściowo. Na telefonie nikt nie przeszedł nowej mapy od pierwszej minuty do końca, nie edytował reguł na „Las — rozstaje” i nie gotował gulaszu; jedzenia gulaszu w obozie nikt nie widział na ekranie (pilnuje go test); napis „Idzie do podopiecznych” nie pojawił się na żadnym ekranie, który pokazuje „Idź — podopieczni”. Jeśli coś z tego wygląda źle, pierwszy zobaczy to gracz. Sprawdzenie teraz to sesja w przeglądarce i w razie znaleziska poprawka z przeglądem; cofnięcie nic nie kosztuje. Zadanie na później to późniejsza sesja; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie to poprawka po zgłoszeniu gracza. Polecam przepuścić, bo te same ekrany widziano na komputerze. Słaby punkt: na telefonie długie słowa łamią się najpierw. Sprawdzić w tej prośbie, zrobić zadanie czy przepuścić?
   Kroki sprawdzenia ręcznego, którego wynik wpisujesz jako uwagę:
   1. Otwórz grę na telefonie albo w wąskim oknie przeglądarki, z kucharzem po rozwiązaniu „Las — wataha”.
   2. Wyślij kucharza na „Las — wykrot” i obserwuj przebieg; karty powinny pokazywać napisy w całości.
   3. Ugotuj gulasz w obozie i zjedz go tam; sytość powinna wzrosnąć o 60.

   (Checks, 2)

2. Trzy drobiazgi, które gracz może zauważyć. Karta ostrzegająca maga dalej mówi, że pierwsze rozwiązanie mapy daje wprawę. Na telefonie dolny pasek mówi tylko, że część reguł się nie wykona, a nie że mapy nie da się rozwiązać; mówi to karta nad nim. Na komputerze wiersz reguły ucina dłuższy powód do „już przy podopieczny…”, a edytor pokazuje go w całości. Naprawa teraz to poprawka z przeglądem; cofnięcie nic. Zadanie zostawia je do tego czasu; cofnięcie nic. Przepuszczenie nic nie kosztuje; cofnięcie to późniejsza poprawka. Polecam przepuścić, bo samo ostrzeżenie jest i da się przeczytać, a ucięcie wynika z zasady wąskich wierszy. Słaby punkt: karta maga mówi dwie rzeczy, które do siebie nie pasują. Naprawić w tej prośbie, zrobić zadanie czy przepuścić? (Findings outside the task's scope, 1 i 3)

3. Jedna paczka testów puszczona przez recenzenta na tym komputerze trwała 16 minut, dłużej niż połowa zwykłego limitu. Spowalnia późniejsze prace przy zapisie gry i niczego, co widzi gracz. Zadanie na przyspieszenie (puszczanie tych plików obok siebie) to jedna późniejsza sesja; cofnięcie nic. Nikt nie liczył, co działało obok. Przepuszczenie dziś nic nie kosztuje. Polecam założyć zadanie dopiero, gdy to się powtórzy; słaby punkt: czekanie płaci każda zmiana zapisu gry. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, powiedz który.

4. Wynik kucharza na „Las — rozstaje” się przesunął: 84 na 100 przebiegów (przedtem 83), a mediana czasu rozwiązania 1775 minut gry (przedtem 2148). Przyrząd liczy kucharzowi także wprawę z „Las — wataha”, bo kucharz rozwiązuje ją teraz po drodze. Wyniki innych postaci się nie zmieniają. Doradca dnia wybrał to zamiast wyjątku w przyrządzie.
5. Zapis gry ma wersję 51, nie 50: w czasie tej pracy 50 zajęła inna zmiana.
6. Magowi i rzemieślnikowi ekran map nie pokazuje nowej mapy jako dającej wprawę, bo oba ekrany idą za tym samym ostrzeżeniem.
7. Opis gulaszu w wiedzy mówi teraz, że „Uderz” zadaje więcej obrażeń, a nie że postać mocniej uderza.
8. W obozie gulasz daje samą sytość, a jego minuty płyną i pokazują się jak przy każdej potrawie.
9. Jedna mapa nie może mieć naraz karmionych dwóch rodzajów, np. ludzi i zwierząt; żadna mapa tak nie ma.
10. Nowe albo zmienione wpisy fundamentu gry, których nie było w zadaniu:
    - „Las — wykrot” stoi na liście map zaraz po trzeciej „Las — wataha”.
    - Powód „tego tu nie jedzą” stoi po „nie ma tu podopiecznych”, a przed brakiem porcji.
    - Ikona i nazwa na rysunku mapy zależą od tego, kto jest tam karmiony.
    - Gulasz stoi pod zdrowiem, a objaśnienie zdrowia mówi o 4 obrażeniach więcej.
    - Czynność i warunek mają jedno słowo na wszystkich karmionych, a napisy mapy nazywają tych, którzy na niej są.
    - Karta ostrzega postać, która nie umie oprawiać, a wysłać można.
    - „Karmieni” w słowniku to teraz ludzie albo zwierzęta.
11. Testy pilnujące zdań decyzji i dwóch zasad zapisu gry dodano albo zmieniono razem z kodem; żadnej zasady nie oznaczono jako złamanej.
12. Przegląd całej zmiany przeczytał w całości 17 decyzji, z większości pozostałych dotkniętych tylko zdania wiążące, a tytułów części sekcji dziennika decyzji nie przejrzał.

## Koszt

Około 7,5 godziny pracy, w tym 5,6 czekania na testy i narzędzia. 233,5 mln tokenów, z czego 223 mln z pamięci podręcznej: Sonnet 194 mln, Opus 32 mln, Haiku 7 mln. Przeglądy: dwie części osobno (jedna z poprawką), cała zmiana raz z jedną poprawką, końcowe uzupełnienie fundamentu raz z jedną poprawką. Tabela etapów jest w zapisie przebiegu, link na końcu.

## Jak scalić

Scal commitem scalającym, który zachowuje commity (bez spłaszczania i rebase): tylko wtedy link do zapisu przebiegu działa.

</details>

## Technical changes

- The map and its fed. Data and rules for `forestUprooted`, the group of those fed read from the map (`fed-people.ts`, `fed.ts`), raw meat as a target of „Nakarm” and the reason „tego tu nie jedzą”; new layout `lair3`, lynx sprites and three icons; the scene draws no log for the lynxes. Commits 7ad03a3a2 to a8b3aeb3a.
- The stew. Dish with a third kind of effect (`strengthens`) added to „Uderz” in `combat.ts`; its row under health and its texts (8c4faf775, 1c4bc5b71).
- The words and the warning on screens (34448f63d, 93ba0a217, 3f8d4b4b9, 1c4bc5b71).
- Measuring: two reference programs of the cook, `forestPackCook` and `forestUprootedMeat` (22d58befa), and both copies of the skills.
- Saved game version 51, version 50 carried (1e530a7af, a3ac6e7eb); tests of version 51 (28b63ade8, c59f9109f).
- `main` merged twice (af77faf8b: PR 331; fd07acd53: PR 332).
- Fix for the Minor findings of the review of the whole change with its blocking one: 9e2313743, 4d9df24aa, 9e5f0b2d2, 35a2a7c4b.
- Final update of the foundation and its tests: b0c9a3fc9, fb663a5bc, f02166c6f, 80b76f74e.

## Checks

1. The final gate is the run of CI on the head pushed last; its result is written here after the request opens. Earlier full runs: green on c59f9109f (https://github.com/mariusznazar/loop2/actions/runs/53089685978), which does not cover the commits after it.
2. Walk of the running game (headless Chromium, computer 1280x720 and phone 360x740): no fault of a part of the change. Not checked: phone editing on „Las — rozstaje”, a whole solving and cooking on a phone, the stew eaten at the camp on a screen, „Idzie do podopiecznych” (seen nowhere), other browsers, a real phone, a screen reader.
3. Map measurement on 22d58befa (https://github.com/mariusznazar/loop2/actions/runs/53080730621): „Las — wykrot” 57 % over 100 seeds, median 653 minutes, harder than its opener; „Las — rozstaje” 84 %, median 1775. Before the change, on 396d8ab68: 83 %, 2148 (https://github.com/mariusznazar/loop2/actions/runs/53049379939). The program without „Opraw” solves 0 of 500 runs.
4. Mutation testing of the changed rules by the reviewer of the whole change: 121 mutants, 87 killed, 21 survived, none calling for a new test.
5. Long check: `node --test --test-concurrency=2` on 56 test files of the saved game, run by the reviewer of Slice 15 on 1e530a7af, 979 s; other runs beside it were not counted.
6. Own-work checks of the authors are in their reports in the record; none was left failing.

## Foundation entries

- New decisions: D-1330 (the opener and goal of „Las — wykrot”; rows 3 and 4), D-1331 (the warning of the card; the cycle's).
- Changed, from the settlements of the task: D-1090 (row 1), D-1091 (row 2), D-1023 (rows 6, 7), D-144 (row 6), D-1006 (row 9), D-1028 (row 10), D-136 (projected).
- Changed, words following the map (row 5): D-1095, D-1094, D-133, D-302, D-290, D-376, D-988, D-318, D-720, D-443, D-368.
- The cycle's: D-466 (order of the maps), D-380 (order of the reasons), D-19 (icon and name follow the map), D-1027 (the stew under health), the glossary term „those fed”, D-1290 (an example corrected, no binding sentence).
- D-1093 is the cycle's for its pair: complies „„Las — wykrot” reading „Idź — podopieczni” as „Las — rozstaje” does”; violates „an action „Idź — rysie” of its own”.
- D-1331 pair: complies „a warning worked out from whether the character could ever dress a carcass, the mage still sent to „Las — wykrot””; violates „the code of the card naming the mage as the one to warn; a send to „Las — wykrot” refused to a mage”.
- Tests with `decision:` lines added or changed across the views and the simulation; invariant tests `save-version` and `saved-game-reader` changed with version 51. No surface changed, no *Violated* mark set or cleared.

## Minor findings

1. No test fails if the wanderers stop eating the stew (review of the final foundation update), `tests/sim/feed.test.mjs` near line 169; the code is right.
2. One of the two maps of the cook is still called „the cook's map” in both copies of the balance skill, near line 78 (same review).
3. A needless spread in the new test of the card, `tests/view/order-maker-warning.test.mjs` (review of its fix).
4. One comment line longer than its neighbours in `src/browser/view/catalog-lines.ts` (review of the fix of the whole-change review).

## Findings outside the task's scope

1. The card that warns the mage still shows that the first solving gives practice; older warnings behave the same way (review of the whole change).
2. A comment of `tests/sim/saved-game.test.mjs` says the run holds 8 places beside its sticks while the fixture holds 9, stale from before this change (final foundation update).
3. Seen on the walk, not judged faults: a narrow column on the card of an item in the chest on a computer; the phone's bottom bar naming only the rules that will not run; the cut reason in a rule row.

## Course of the cycle

- **Task and sources:** the second map of the cook, a plan item of the sixth project of the game. Its answers to questions 2, 3, 4, 9, 10 and 11 were given by the day's adviser on your behalf and are marked in the task as not confirmed by you.
- **Process pin:** 05c7b2724, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** planned parts; the change crosses data, rules, pictures, screens, the measuring tool and the foundation.
- **Plan:** 21 parts and the foundation entries; in the record.
- **Choices:** in the questions table of the record (Q1 to Q9).
- **Blocking findings left:** none.
- **Record:** added after the request opens.
