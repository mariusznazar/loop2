**State: ready** — corrected for your remarks and your answers to items of this request; nothing waits for your answer.

## What you will see

The mage's skill trees are deeper, and you can no longer buy a whole tree.

- Fourteen trees have more thresholds of practice and fourteen new branches. All the points of a skill buy about two thirds of its tree. Toolmaking stays as it was and is already tighter than that.
- Branches stand in rows opened by the level of the skill („od poziomu {n}”). The game refuses to sell a branch above your level.
- „Cofnij” takes back the last bought rank of a branch and returns its points, for free, whenever the game lets you buy. It acts from the next map run and erases the remembered program judgings of that character.
- New effects: cheaper spells, shorter actions, richer meals, a longer Otulina, two blows that weaken the creature's next strike („Parowanie”, „Podcięcie”), and a dodge that hurts the creature when the character holds no shield („Kontra”).
- „Długi krok” has two ranks instead of three, at 1 and 2 points, and a bite that takes no health reads „cios zablokowany” instead of „−0”.
- The screen Postać shows an open tree as tiles in rows; the screen Wiedza says from which level a branch opens; the account of a fight gives the creature's health after a dodge that hurt it.
- A saved game from before this change starts anew once the change is deployed.

Before and after, computer (1280 px) and phone (360 px), the same practice and bought ranks on both sides (a made-up character):

| Before | After |
|---|---|
| ![before, computer](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-1280.png?raw=true) | ![after, computer](https://github.com/mariusznazar/screenshots/blob/272ecfa389b4fa7bfca91544ceeebe88bae4a8ab/loop2/specjalizacja-w-drzewach/trees-after-two-ranks-1280.png?raw=true) |
| ![before, phone](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-360.png?raw=true) | ![after, phone](https://github.com/mariusznazar/screenshots/blob/272ecfa389b4fa7bfca91544ceeebe88bae4a8ab/loop2/specjalizacja-w-drzewach/trees-after-two-ranks-360.png?raw=true) |

Practice and ranks of the pictures: „Eksploracja” 340 practice, „Wprawny krok” 3 of 3, „Długi krok” 1 (of 3 before, of 2 after), „Zwiad” not bought; „Zbieranie małych przedmiotów” 280 practice, „Wprawne oko” 1 of 3, „Pełna garść” not bought, „Obchód” bought. For the same state the old screen reads level 5 with no point left, the new one level 6 with 1 point, which does not pay the second rank of „Długi krok”.

### Underneath

Fourteen branches with four new kinds of effect, a take-back, a new version of the saved game, and a refusal of saved games that hold what the rules cannot make.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. „Długi krok” lost its third rank: two ranks at 1 and 2 points (before, three at 1, 1 and 2). Two ranks already reach the shortest step of 1 minute on a map whose step takes 5 minutes, so the third gave nothing there. The cost: on the maps whose step takes 8 minutes (Zbocze, Zbocze — grań and their harder rungs) the third rank took a step from 4 to 2 minutes, and that is gone. Two ranks of 3 minutes would keep it; the cycle did not take that way because it also changes the step, not only the ranks.
2. Buying „Parowanie” or „Podcięcie” can make a character fight worse: its smaller weakening replaces a bigger one left by „Odskocz” (in a trial, 83 health left instead of 84), and buying does not erase the remembered program result. This is now written down as accepted. The other way, a weaker weakening never replacing a stronger one, changes what you accepted in the task; say if you want it.
3. A bite that takes no health reads „Wilk gryzie: cios zablokowany”, whatever stopped it, since a saved fight does not record the cause.
4. Every saved game starts anew after the deploy: the shape of the saved game changed, and an old one could hold two ranks of „Zwinny odskok”, which no longer exist. The server keeps the old one as the previous save. No migration was written, because the project excludes migrations. The project asks to look at this choice again once others than you keep saved games on the server; the last count, 13 November, was 5 accounts, all yours, and the cycle did not check the server now.
5. The numbers of the dodge: „Zwinny odskok” is one rank for 2 points (it was two ranks for 1 point each, so the best dodge takes 6 damage off a blow, not 7), „Kontra” has two ranks for 2 points each from level 4, each dealing 2 damage, and the new thresholds of the dodge are 35 and 65. The calculation on the game's own combat shows that dodging alone never beats a creature more cheaply than the best weapon; the closest case is the wolf at two ranks, 15 health lost against 7 with the spear.
6. The new look departs from your answer where the screen asked for it: in a row you have not reached, the description and price stay readable and are not greyed; below a window width of 1280 px the tiles stand one under another, not only at 360 px; one tile alone in a row does not stretch across; the dots are read aloud as „stopnie {r} z {m}”. Most rows hold one branch, so on a computer an open tree is mostly one column and clearly taller than the old list.
7. A keyboard player's focus moves to the other button of the tile when „Kup” or „Cofnij” switches itself off.
8. The game refuses a saved game that holds a branch above the character's level, or a dodge that hurt a creature without „Kontra”. It does not check the shield of such a fight, which the saved fight does not record turn by turn.
9. One count at each character says when its remembered judgings go stale: it counts changes of equipment and take-backs. The judgings remembered before this change stay in the browser's storage, unread.
10. Rules written into the project's foundation that you did not see in the task, in plain words:
    - a branch that acts on another branch's action can be bought without it, and gives nothing until then; a skill below its first threshold is level 1;
    - one weakening of a creature's blow waits at a time and the newest replaces it; the damage of „Kontra” can end a fight, wears no weapon and gives no practice; a shield takes its number after any waiting weakening;
    - a bite that takes no health reads as a blocked blow;
    - on the screen Postać the tiles stand one under another in the phone layout and „Kup” is off above your level;
    - the one count of item 9, in the rules on stored judgings, and the two accepted costs of items 2 and 9;
    - the rule on buying no longer says that a purchase cannot be undone;
    - a take-back, like a purchase and creating a character, does not add the game time that has passed;
    - the style guide of the screens says where the focus goes after a button switches itself off;
    - four pairs of examples of what complies and what does not, for parts no test holds: that points buy about two thirds of a tree, that a price never falls below 0, how the tiles lie in a row, and which food „Pożywny posiłek” acts on.
11. This correction answered your answers to items of the request and your remarks. The cycle judged that the task or the foundation required part of what they asked to change (the clashes found in the older decisions, the shield rule, the citations, the title of one test), and did not require the rest (the two faults that were there before, and „Naprawa” in two lists).

## Cost

About 7 hours of work in all (3 h 50 min without waiting for commands), 602.1 million tokens, almost all read from cache (588.0 million cached, 2.25 million written): Sonnet 339.2 million, Haiku 170.2 million, Opus 92.7 million. In the first run four reviews found something and each got one fix; the correction passed its review without a fix. [The table of stages](STAGES_LINK).

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record. The foundation has waited for a review through 96 merges since the last one (the threshold is 60); the open line „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” stands in your backlog, and nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — poprawione po Twoich uwagach i odpowiedziach na pozycje; nic nie czeka na odpowiedź.

## Co zobaczysz

Drzewa maga są głębsze i nie da się już kupić całego drzewa.

- Czternaście drzew ma więcej progów wprawy i czternaście nowych gałęzi. Wszystkie punkty umiejętności kupują około dwóch trzecich jej drzewa. Wytwarzanie narzędzi zostaje, jak było, i jest już ciaśniejsze.
- Gałęzie stoją w rzędach otwieranych poziomem umiejętności („od poziomu {n}”). Gra nie sprzeda gałęzi powyżej Twojego poziomu.
- „Cofnij” zdejmuje ostatni kupiony stopień gałęzi i oddaje punkty, za darmo, zawsze gdy gra pozwala kupować. Działa od następnego przejścia mapy i kasuje zapamiętane oceny programów tej postaci.
- Nowe skutki: tańsze czary, krótsze czynności, sytsze posiłki, dłuższa Otulina, dwa ciosy osłabiające następny cios stworzenia („Parowanie”, „Podcięcie”) i odskok, który rani stworzenie, gdy postać nie ma tarczy („Kontra”).
- „Długi krok” ma dwa stopnie zamiast trzech, za 1 i 2 punkty, a ugryzienie, które nie zabiera zdrowia, pisze się „cios zablokowany” zamiast „−0”.
- Ekran Postać pokazuje rozwinięte drzewo jako kafelki w rzędach; ekran Wiedza mówi, od którego poziomu otwiera się gałąź; opis walki podaje zdrowie stworzenia po odskoku, który je zranił.
- Zapis gry sprzed tej zmiany po wdrożeniu startuje od nowa.

Zrzuty przed i po stoją wyżej, w „What you will see”. Wprawa i stopnie: „Eksploracja” 340 wprawy, „Wprawny krok” 3 z 3, „Długi krok” 1 (przed z 3, po z 2), „Zwiad” niekupiony; „Zbieranie małych przedmiotów” 280 wprawy, „Wprawne oko” 1 z 3, „Pełna garść” niekupiona, „Obchód” kupiony. Dla tego samego stanu stary ekran pokazuje poziom 5 bez wolnego punktu, nowy poziom 6 z 1 punktem, który nie wystarcza na drugi stopień „Długiego kroku”.

### Pod spodem

Czternaście gałęzi z czterema nowymi rodzajami skutku, cofanie stopnia, nowa wersja zapisu gry i odrzucanie zapisów ze stanem, którego reguły nie mogłyby stworzyć.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

none

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, napisz która.

1. „Długi krok” stracił trzeci stopień: dwa stopnie za 1 i 2 punkty (było trzy za 1, 1 i 2). Dwa stopnie schodzą już do najkrótszego kroku 1 minuty na mapie, gdzie krok trwa 5 minut, więc trzeci nic tam nie dawał. Koszt: na mapach, gdzie krok trwa 8 minut (Zbocze, Zbocze — grań i ich trudniejsze szczeble), trzeci stopień skracał krok z 4 do 2 minut i tego już nie ma. Dwa stopnie po 3 minuty by to zachowały; cykl tej drogi nie wziął, bo zmienia też krok, nie tylko stopnie.
2. Kupno „Parowania” albo „Podcięcia” potrafi pogorszyć walkę: jego słabsze osłabienie zastępuje mocniejsze po „Odskocz” (w próbie zostaje 83 zdrowia zamiast 84), a kupno nie kasuje zapamiętanej oceny programu. Zapisane jako przyjęte. Druga droga — słabsze osłabienie nigdy nie zastępuje mocniejszego — zmienia to, co przyjąłeś w zadaniu; napisz, jeśli jej chcesz.
3. Ugryzienie, które nie zabiera zdrowia, pisze się „Wilk gryzie: cios zablokowany”, cokolwiek je zatrzymało, bo zapis walki nie trzyma przyczyny.
4. Po wdrożeniu każdy zapis gry startuje od nowa: zmienił się kształt zapisu, a stary mógłby mieć dwa stopnie „Zwinnego odskoku”, których już nie ma. Serwer trzyma stary jako poprzedni zapis. Migracji nie ma, bo projekt ją wyklucza. Projekt każe wrócić do tego wyboru, gdy zapisy na serwerze mają inni niż Ty; ostatnie liczenie, 13 listopada, to 5 kont, wszystkie Twoje, a cykl serwera teraz nie sprawdzał.
5. Liczby odskoku: „Zwinny odskok” to jeden stopień za 2 punkty (były dwa po 1, więc najlepszy odskok zdejmuje z ciosu 6 obrażeń, nie 7), „Kontra” ma dwa stopnie po 2 punkty od poziomu 4, każdy zadaje 2 obrażenia, a nowe progi Uniku to 35 i 65. Rachunek na kodzie walki gry pokazuje, że sam odskok nigdy nie pokonuje stworzenia taniej niż najlepsza broń; najbliżej jest na wilku przy dwóch stopniach: 15 utraconego zdrowia wobec 7 włócznią.
6. Nowy wygląd odchodzi od Twojej odpowiedzi tam, gdzie wymagał tego ekran: w rzędzie, do którego nie doszedłeś, opis i cena zostają czytelne; poniżej 1280 px szerokości kafelki stoją jeden pod drugim, nie tylko przy 360 px; samotny kafelek nie rozciąga się na całość; kropki czytnik ekranu czyta jako „stopnie {r} z {m}”. Większość rzędów ma jedną gałąź, więc na komputerze rozwinięte drzewo to głównie jedna kolumna i jest wyraźnie wyższe niż dawna lista.
7. Gdy „Kup” albo „Cofnij” wyłącza się po wciśnięciu z klawiatury, fokus przechodzi na drugi przycisk kafelka.
8. Gra odrzuca zapis z gałęzią powyżej poziomu postaci albo z odskokiem, który zranił stworzenie bez „Kontry”. Tarczy w takiej walce nie sprawdza, bo zapis walki nie trzyma jej tura po turze.
9. Jeden licznik przy postaci mówi, kiedy jej zapamiętane oceny są nieaktualne: liczy zmiany wyposażenia i cofnięcia. Oceny zapamiętane przed tą zmianą zostają w pamięci przeglądarki, nieczytane.
10. Reguły zapisane w fundamencie projektu, których nie widziałeś w zadaniu:
    - gałąź działającą na czynność innej gałęzi można kupić bez tamtej i do tego czasu nic nie daje; umiejętność poniżej pierwszego progu ma poziom 1;
    - czeka jedno osłabienie ciosu stworzenia naraz i nowsze je zastępuje; obrażenia „Kontry” mogą skończyć walkę, nie zużywają broni i nie dają wprawy; tarcza odejmuje swoją liczbę po każdym czekającym osłabieniu;
    - ugryzienie, które nie zabiera zdrowia, czyta się jako zablokowany cios;
    - na ekranie Postać w układzie telefonu kafelki stoją jeden pod drugim, a „Kup” jest wyłączone powyżej Twojego poziomu;
    - jeden licznik z pozycji 9 w regułach o zapamiętanych ocenach i dwa przyjęte koszty z pozycji 2 i 9;
    - reguła o kupowaniu nie mówi już, że zakupu nie da się cofnąć;
    - cofnięcie, jak kupno i utworzenie postaci, nie dolicza czasu gry, który minął;
    - przewodnik stylu ekranów mówi, gdzie idzie fokus po wyłączeniu się przycisku;
    - cztery pary przykładów „zgodne / niezgodne” dla części, których żaden test nie trzyma: że punkty kupują około dwóch trzecich drzewa, że cena nie spada poniżej 0, jak kafelki leżą w rzędzie i na jakie jedzenie działa „Pożywny posiłek”.
11. Ta poprawka odpowiedziała na Twoje odpowiedzi na pozycje prośby i na Twoje uwagi. Cykl ocenił, że zadanie albo fundament wymagały części tego, o co prosiłeś (sprzeczności w starszych decyzjach, reguła tarczy, cytaty, tytuł jednego testu), a reszty nie wymagały (dwie usterki sprzed zmiany i „Naprawa” w dwóch listach).

## Koszt

Około 7 godzin pracy łącznie (3 h 50 min bez czekania na polecenia), 602,1 mln tokenów, prawie wszystkie z pamięci podręcznej (588,0 mln z niej, 2,25 mln wygenerowanych): Sonnet 339,2 mln, Haiku 170,2 mln, Opus 92,7 mln. W pierwszym przebiegu cztery przeglądy coś znalazły i każdy dostał jedną poprawkę; poprawka po uwagach przeszła przegląd bez poprawiania. [Tabela etapów](STAGES_LINK).

## Jak scalić

Scal commitem scalającym, który zachowuje commity i odnośnik do zapisu. Fundament czeka na przegląd od 96 scaleń (próg to 60); otwarta linia „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” stoi na Twojej liście zadań i nic w tej prośbie na nią nie czeka.

</details>

## Technical changes

What changed, by group; the fix of the review's findings is in the last group.

- **Rules and data of the trees** (`src/browser/sim/data/skills.ts`, `skills.ts`, `program.ts`, `run.ts`, `combat.ts`, `combat-spells.ts`): new thresholds of fourteen trees; a `tier` at every branch and one `tierReached` asked by the purchase, the load and the screen; five branches that make a spell cheaper (one price function); six other branches (one new kind, richer food); „Parowanie” and „Podcięcie” (a waiting reduction that knows whether „Odskocz” set it); „Kontra” (damage at a dodge without a shield) and „Zwinny odskok” in one rank; three players' profiles of the balance instrument buy it once.
- **Take-back, saved game, judgings** (`skills.ts`, `saved-game.ts`, `types.ts`, `judging-cache.ts`): `takeBackBranch`; the count of gear changes widened to `judgingResets`; saved-game version 22; stored judging version 4; two new refusals of the load.
- **Screens** (`character-trees.tsx`, `character-skills.ts`, `character-screen.css`, `knowledge-screen.tsx`, `knowledge-lines.ts`, `combat-line.ts`): tiles in tiers, „Cofnij”, the sentence at „Umiejętności” beside a waiting run, „od poziomu {n}” on Wiedza, the creature's health after a dodge of „Kontra”, the focus hand-over.
- **Foundation and instructions:** the entries below; the rule for a map that fails the full measurement in both copies of the balance skill and the sentence of `AGENTS.md` that sends to it; the style guide of the screens Postać and Wiedza.
- **The fix of the whole-change review's findings** (`c389d43b`..`aba08caa`): tests that hold the waiting reduction and the unworn shield and a take-back across map runs, D-199 stated once, the tests named in the changed entries, the focus hand-over.
- **Correction 1, for your answers and remarks** (`b9bc2d96`): „Długi krok” in two ranks at 1 and 2 points; a strike of 0 damage written „cios zablokowany”; the five clashes found by reading eleven older decisions whole (accepted costs written into D-440 and D-441, a narrowed sentence of D-438, the shield checks of D-481, a clause of D-287); the shield sentence of D-144; a test's cited sentence; two comments citing D-409; „Naprawa” in D-199 and D-416; a test that buys „Tańsza zawierucha” without „Zawierucha”.

## Checks

- **Final gate:** the CI run on the last head of this request. Result: [the run](https://github.com/mariusznazar/loop2/actions/runs/48675553055/job/149612550340) on the head a25a672d, which removes the record's copy: check `tests`, success, 8 min 33 s.
- **Failing tests before the change:** none, from the CI result of request #211 (head 7c56fb7b), whose tree the base aaa97ac4 holds; no gate was run on the base.
- **Focused checks on the head** (00a0ec18): nine test files of the return step's review pass; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors; the whole-change review ran 254 focused simulation tests and 423 view and load tests at 8c35e670 and 299 at aba08caa, all passing; its mutation run on the changed simulation lines: 125 mutants, 112 killed, 13 survived, of which two real gaps closed by the fix and the rest equivalent or not worth pinning. No gate was run on this computer.
- **Full `progression` measurement after the correction** (all 29 maps, seeds 1-500, 7 min 30 s): every map passes; the correction changed one price („Długi krok”) and no number of a map. It does not check the numbers of „Parowanie”, „Podcięcie” and „Kontra”: the character the instrument builds does not reach their rows, and the reference programs do not dodge and kick only at the end of a fight. „Las — matecznik” passes with its best program solving 0 % with the opener's character, the dependence on „Ucisk” the base already had. The first table (every program of every map) does not fit a description and stands in the record, in `reports/correction-1-progression.md`; the second:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 84 % | yes | Las — głębiej IV | 68.2 % | 53.2 % | yes |
| Las — wyręb II | 80.2 % | yes | Las — wyręb | 84 % | 80.2 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 97.4 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99.2 % | yes | Zbocze | 97.4 % | 63.8 % | yes |
| Zbocze — grań II | 95.6 % | yes | Zbocze — grań | 99.2 % | 95.6 % | yes |
| Zbocze — grań III | 90.8 % | yes | Zbocze — grań II | 95.6 % | 90.8 % | yes |
| Zbocze II | 98.6 % | yes | Zbocze | 97.4 % | 87.4 % | yes |
| Zbocze III | 93.2 % | yes | Zbocze II | 98.6 % | 93.2 % | yes |
| Las — matecznik | 81.2 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 34 % | yes |
| Martwa strefa | 50.8 % | yes | Las — jar | 99.8 % | 50.8 % | yes |
| Martwa strefa II | 47.2 % | yes | Martwa strefa | 50.8 % | 47.2 % | yes |
| Martwa strefa III | 31.2 % | yes | Martwa strefa II | 47.2 % | 31.2 % | yes |
| Las — jar II | 93.8 % | yes | Las — jar | 99.8 % | 93.8 % | yes |
| Las — jar III | 82.4 % | yes | Las — jar II | 93.8 % | 82.4 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 40.8 % | yes |
| Las — wataha III | 92.2 % | yes | Las — wataha II | 100 % | 92.2 % | yes |

Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.

- **Calculation of „Kontra” and „Zwinny odskok”** (the game's own combat, full health of 100, no shield; health lost; „dodge” = the best layout of the two dodge branches, „weapon” = the best weapon of the game with the best split of „Mocniejszy cios” and „Parowanie”):

| Creature | Ranks | Dodge alone | Best weapon | Holds |
|---|---|---|---|---|
| wolf | 1 | 23 (or does not beat it) | club 12 | yes |
| wolf | 2 | 15 | spear 7 | yes |
| bear | 1 | dies | spear 52 | yes |
| bear | 2 | dies | spear 44 | yes |
| fox | 1 | 59 (or does not beat it) | club 20 | yes |
| fox | 2 | 32 | club 16 | yes |

- **Walks in the running game:** the screens Postać and Wiedza in both layouts, a fight with „Kontra” with and without a shield, the sentence at a waiting and an ended run, the judging badge gone after a take-back, the keyboard focus. Not walked: a weakened blow after „Parowanie” or „Podcięcie” (the wolf did not attack before the composed character froze; held by `tests/sim/weakening.test.mjs`), the satiety of „Pożywny posiłek” and the shortened minutes in a map run, „Trwała otulina” under „Druga skóra”, „Restart” after a take-back (held by tests), a refusal while a map run goes on (the screen is not reachable then), Firefox, Edge and a real phone; you let this through. The correction walked „Długi krok” on Postać and Wiedza and the blocked bite in a fight, at 1280 px and a 360 px window.
- **Own-work checks:** every executor named the requirement it was most likely to miss and checked it; the whole-change review judged three weak, one of which had missed the gap its fix closed (the waiting reduction).
- **Reading of the foundation by the whole-change review:** 84 decisions selected whole in its index and 373 by heading; 18 read whole; D-287, D-440, D-441, D-463, D-481, D-191, D-206, D-438, D-448, D-449 and D-488 were then read whole by a fresh reviewer in the correction: no binding sentence broken, five clashes with reasons or checks, all fixed.
- **Correction 1:** its return step changed nothing; its review passed with 0 blocking and 2 Minor; its focused tests 195 pass; five mutation probes each caught, StrykerJS 26 of 30 mutants killed, the four survivors equivalent.
- **Screenshots:** on the branch `loop2/specjalizacja-w-drzewach` of `mariusznazar/screenshots`; only a made-up character, no personal datum.
- **Form check and private paths of this description:** exit 0. On the copy of the record: `private_paths_check.py` 0 listed after cleaning (99 listed before it), `image_files_check.py`, `remarks_check.py` and `record_form_check.py` exit 0.
- **Working copies left:** none. **Directories of earlier tasks left standing:** none.

## Foundation entries

Written or changed, each with its meaning:

- D-492 (new), projected: the player takes back the last bought rank on the screen Postać whenever a purchase is allowed, at no cost, and it stops acting from the next map run.
- D-493 (new), projected, row 1: the points of a skill's levels buy less than its whole tree; the aim is about two thirds. Pair kept for what no test holds — complies: „a tree whose branches cost 11 points in all getting 7 points over all its levels”; violates: „a new tree whose branches cost 9 points in all getting 2 points over all its levels”.
- D-494 (new), row 1 and the cycle's: a branch is bought only from the level of its tier, which comes from practice; a branch that acts on another branch's action is bought without it and gives nothing until then.
- D-495 (new), row 8: the thresholds of practice of the fifteen skills. D-496 (new), row 8: the tier of every branch. D-497 (new), row 8: the five branches that make a spell cheaper, never below 0; pair — complies: „a spell whose price the ranks of a branch would take below 0 costing 0”; violates: „a spell whose price falls below 0”. D-498 (new), row 8: „Parowanie”, „Podcięcie” and „Kontra”.
- D-379 (changed), row 8 and the cycle's: the effects and prices of today's branches, „Zwinny odskok” in one rank at 2 points, „Długi krok” in two ranks at 1 and 2, and six new branches; its pair keeps, for what no test holds, among others — „„Pożywny posiłek” raising the satiety of the berry alone” as a violation.
- D-199 (changed), rows 3 and 5 and the cycle's: the screen Postać shows tiles in tiers, a tier not reached greyed, dots of the ranks, „Cofnij” beside „Kup”. Pair — complies: „the three tiles of a tier standing side by side in a wide window and one under another in the phone layout”; violates: „the tiles of a tier standing side by side in the phone layout, or the screen scrolling to the side there”.
- D-144 (changed), rows 14 and 16, the cycle's: the weakening after a hit, one waiting reduction with its source, the damage of „Kontra” with no shield.
- D-200 (changed), the cycle's: no sentence that a purchase cannot be undone. D-287 (changed), row 6: the sentence at „Umiejętności”. D-416 (changed), row 4: „od poziomu {n}” on Wiedza.
- D-440 (changed), row 2: a take-back erases every judging of the character. D-463 and D-441 (changed), the cycle's: one count of the acts that erase judgings. D-409 (changed), the cycle's: a take-back catches up no time.
- Changed by correction 1, the cycle's: D-147 (a bite that takes no health reads as a blocked blow, a new paragraph); D-144 and D-481 (the shield after any waiting reduction); D-440 (a purchase of „Parowanie” or „Podcięcie” may leave a judging too good, accepted); D-441 and D-206 (judgings of a former stored form stay unread); D-438 (many maps buy almost everything a reference program needs); D-374 (why the one-minute floor is needed); D-287 (a take-back as a purchase for another character); D-199 and D-416 („Naprawa” among the branches with no number).
- Glossary term `tier` (new), the cycle's: the branches of a tree that one level of the skill opens.
- Invariant tests under `tests/invariants/`: none changed. Tests that hold a sentence of a decision by a `decision:` line were added or moved with the sentences across `tests/sim/`, `tests/view/` and `tests/balance/`. New cases marked `invariant: save-version` stand in `tests/sim/saved-game-tiers.test.mjs` and `tests/sim/saved-game.test.mjs`.

## Minor findings

1. D-379's checks have an example of a violation for „Pożywny posiłek” on every food, and none of compliance. (Review of the return step; `foundations/decisions.md`, D-379, *Verification*: „„Pożywny posiłek” on every food beyond the berry has an example of a violation and none of compliance”.)
2. An example of D-199 speaks of „the three tiles of a tier”, but no tier of today's data holds more than two. (Review of the fix; D-199: „D-199's new example names "three tiles of a tier", but no tier in today's data holds more than two”.)
3. A reason of D-379 says a bigger step per rank of „Długi krok” costs the product nothing, while it would leave the third rank dead, and it leaves out the way of two ranks of 3 minutes. (Review of the correction, m1; `foundations/decisions.md:8069`: „no cost to the product known”.)
4. The header comment of a shield test breaks its lines short. (Review of the correction, m2; `tests/sim/shield.test.mjs:2-5`.)

## Findings outside the task's scope

1. An example in the guideline of the browser's code leaves out two actions of the screen Postać. (Slice 14: `guidelines/coding-browser-module.md`, `createCharacterScreen` „leave out `onPutOn` and `onTakeOff`”.)
2. Four surviving mutants of the take-back, judged not worth pinning. (Fix of slice 9: „Four StrykerJS survivors the reviewer judged not worth pinning (`events: []` turned into a non-empty list)”.)
3. The third rank of „Szybki posiłek” gives nothing on a mushroom, which takes 3 minutes to eat, while it gives a minute on a food that takes 5. (Correction 1: „only the third rank of „Szybki posiłek” gives nothing on a mushroom (3 minutes)”.)

## Course of the cycle

- **Task and sources:** deeper trees of the mage, points for part of a tree, taking back a rank, and the new look of the trees; item 2 of the third project's plan. The task document accepted 2026-12-10; written against 432adf8d, reconciled with the base after requests #210 and #211.
- **Process pin:** c81d2fa3fe762e2ae70ba583d6997a361b1c0e72, unchanged.
- **Spec:** written, since the task left open how a take-back erases judgings, what the load refuses and the word for a row of branches; one finding, fixed. [Spec](https://github.com/mariusznazar/loop2/blob/648395f5bc2cc533a5b6553c9fd6cb09187248e5/docs/task-cycles/specjalizacja-w-drzewach/spec.md).
- **Route:** planned, 16 slices: too large for one agent.
- **Plan:** 16 slices, [the plan](https://github.com/mariusznazar/loop2/blob/648395f5bc2cc533a5b6553c9fd6cb09187248e5/docs/task-cycles/specjalizacja-w-drzewach/plan.md).
- **Choices:** 12 rows of [the questions table](https://github.com/mariusznazar/loop2/blob/648395f5bc2cc533a5b6553c9fd6cb09187248e5/docs/task-cycles/specjalizacja-w-drzewach/cycle.md#questions-and-autonomous-choices).
- **Blocking findings left:** none.
- **Correction 1:** [your remarks](REMARKS_LINK); no discarded attempt, no reset base.
- **Record:** [the cycle record](https://github.com/mariusznazar/loop2/blob/648395f5bc2cc533a5b6553c9fd6cb09187248e5/docs/task-cycles/specjalizacja-w-drzewach/cycle.md).
