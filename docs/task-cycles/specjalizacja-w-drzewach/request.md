**State: ready** — the items under „Fix or let through” wait for your answer; the rest you accept by merging.

## What you will see

The mage's skill trees are deeper, and you can no longer buy a whole tree.

- Fourteen trees have more thresholds of practice and fourteen new branches. All the points of a skill buy about two thirds of its tree. Toolmaking stays as it was and is already tighter than that.
- Branches stand in rows opened by the level of the skill („od poziomu {n}”). The game refuses to sell a branch above your level.
- „Cofnij” takes back the last bought rank of a branch and returns its points, for free, whenever the game lets you buy. It acts from the next map run and erases the remembered program judgings of that character.
- New effects: cheaper spells, shorter actions, richer meals, a longer Otulina, two blows that weaken the creature's next strike („Parowanie”, „Podcięcie”), and a dodge that hurts the creature when the character holds no shield („Kontra”).
- The screen Postać shows an open tree as tiles in rows; the screen Wiedza says from which level a branch opens; the account of a fight gives the creature's health after a dodge that hurt it.
- A saved game from before this change starts anew once the change is deployed.

Before and after, computer (1280 px) and phone (360 px), the same practice and bought ranks on both sides (a made-up character):

| Before | After |
|---|---|
| ![before, computer](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-1280.png?raw=true) | ![after, computer](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-after-1280.png?raw=true) |
| ![before, phone](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-360.png?raw=true) | ![after, phone](https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-after-360.png?raw=true) |

Practice and ranks of the pictures: „Eksploracja” 340 practice, „Wprawny krok” 3 of 3, „Długi krok” 1 of 3, „Zwiad” not bought; „Zbieranie małych przedmiotów” 280 practice, „Wprawne oko” 1 of 3, „Pełna garść” not bought, „Obchód” bought. For the same state the old screen reads level 5 with no point left, the new one level 6 with 1 point.

### Underneath

Fourteen branches with four new kinds of effect, a take-back, a new version of the saved game, and a refusal of saved games that hold what the rules cannot make.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some of the new effects were never seen in the running game, only in tests: the weaker blow after „Parowanie” or „Podcięcie”, the richer meal of „Pożywny posiłek”, the shorter actions of the new branches, the longer Otulina, and „Restart” after a take-back. If one of them is wrong on screen, you meet it in the first map run that uses it. Doing it in this request costs one session that plays them and a round of review; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through accepts that risk; undoing it, a correction after you have met the fault. I recommend letting it through, since each effect is held by a test of the game's rules. Its weak point: a test of the rules does not see the words on the screen. Walk them in this request, make a task of it, or let it through? (Checks, walks)
2. The review of the whole change read 18 of the 84 decisions it had selected whole; of eleven decisions that bear on the change it read only the binding sentences or the changed parts, not their reasons. A conflict with the reasoning behind an older decision could pass unnoticed, and you would meet it only when a later task trips on it. Having a fresh reviewer read the rest costs about 20 minutes and nothing to undo. Making a task of it costs a later session; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since the binding sentences are what a change must keep. Its weak point: the reasons are where a rejected way is written, and a change can walk back into one unnoticed. Read the rest in this request, make a task of it, or let it through? (Checks, reading)
3. Two small faults that were there before this change, which you may now feel more. First: on the maps where a step takes 5 minutes, the third rank of „Długi krok” gives nothing, since two ranks already reach the shortest step of 1 minute; it costs 2 points, and points are now scarce. Second: a bite that a shield takes whole is written as „Wilk gryzie: −0”. Fixing them here costs a decision on the third rank, a correction and a round of review, and for a change of a price one full measurement of 7 minutes; undoing it, the same. Making a task of them leaves them until then; undoing it, nothing. Letting them through keeps both; undoing it, nothing. I recommend a task, since neither belongs to this change. Its weak point: until it is done a player can spend 2 points on nothing. Fix them in this request, make a task of them, or let them through? (Findings outside the task's scope, 1 and 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. Every saved game starts anew after the deploy: the shape of the saved game changed, and an old one could hold two ranks of „Zwinny odskok”, which no longer exist. The server keeps the old one as the previous save. No migration was written, because the project excludes migrations.
5. The numbers of the dodge: „Zwinny odskok” is now one rank for 2 points (it was two ranks for 1 point each, so the best dodge takes 6 damage off a blow, not 7), „Kontra” has two ranks for 2 points each from level 4, each dealing 2 damage, and the new thresholds of the dodge are 35 and 65. The calculation on the game's own combat shows that dodging alone never beats a creature more cheaply than the best weapon; the closest case is the wolf at two ranks, 15 health lost against 7 with the spear. These are the numbers the task proposed as a start; none had to change.
6. The new look departs from your answer where the screen asked for it: in a row you have not reached, the description and price stay readable and are not greyed; below a window width of 1280 px the tiles stand one under another, not only at 360 px; one tile alone in a row does not stretch across; the dots are read aloud as „stopnie {r} z {m}”. Most rows hold one branch, so on a computer an open tree is mostly one column and clearly taller than the old list: judge on the pictures whether it reads better, which is what the task asked of it.
7. A keyboard player's focus moves to the other button of the tile when „Kup” or „Cofnij” switches itself off, instead of dropping to the top of the page.
8. The game refuses a saved game that holds a branch above the character's level, or a dodge that hurt a creature without „Kontra”. It does not check the shield of such a fight, because the saved fight does not record it turn by turn.
9. One count at each character now says when its remembered judgings go stale: it counts both changes of equipment and take-backs. A second count would have shown you nothing different.
10. Rules written into the project's foundation that you did not see in the task, in plain words:
    - a branch that acts on another branch's action can be bought without it, and gives nothing until then; a skill below its first threshold is level 1;
    - one weakening of a creature's blow waits at a time and the newest replaces it; the damage of „Kontra” can end a fight, wears no weapon and gives no practice;
    - on the screen Postać the tiles stand one under another in the phone layout and „Kup” is off above your level;
    - the one count of item 9, in the rules on stored judgings;
    - the rule on buying no longer says that a purchase cannot be undone;
    - a take-back, like a purchase and creating a character, does not add the game time that has passed;
    - the style guide of the screens now says where the focus goes after a button switches itself off;
    - five pairs of examples of what complies and what does not, for parts no test holds: that points buy about two thirds of a tree, that a branch may be bought without the one it acts on, that a price never falls below 0, how the tiles lie in a row, and which food „Pożywny posiłek” acts on.

## Cost

About 6 hours of work (3 h 13 min without waiting for commands), 508.8 million tokens, almost all read from cache (496.4 million cached, 1.96 million written): Sonnet 263.7 million, Haiku 170.2 million, Opus 74.9 million. Four reviews found something and each got one fix (the design note, two of the 16 steps, the whole change); the last review passed. The table of stages stands in the record.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record. The foundation has waited for a review through 96 merges since the last one (the threshold is 60); the open line „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” stands in your backlog, and nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — pozycje z „Poprawić czy przepuścić” czekają na Twoją odpowiedź; resztę przyjmujesz przez scalenie.

## Co zobaczysz

Drzewa maga są głębsze i nie da się już kupić całego drzewa.

- Czternaście drzew ma więcej progów wprawy i czternaście nowych gałęzi. Wszystkie punkty umiejętności kupują około dwóch trzecich jej drzewa. Wytwarzanie narzędzi zostaje, jak było, i jest już ciaśniejsze.
- Gałęzie stoją w rzędach otwieranych poziomem umiejętności („od poziomu {n}”). Gra nie sprzeda gałęzi powyżej Twojego poziomu.
- „Cofnij” zdejmuje ostatni kupiony stopień gałęzi i oddaje punkty, za darmo, zawsze gdy gra pozwala kupować. Działa od następnego przejścia mapy i kasuje zapamiętane oceny programów tej postaci.
- Nowe skutki: tańsze czary, krótsze czynności, sytsze posiłki, dłuższa Otulina, dwa ciosy osłabiające następny cios stworzenia („Parowanie”, „Podcięcie”) i odskok, który rani stworzenie, gdy postać nie ma tarczy („Kontra”).
- Ekran Postać pokazuje rozwinięte drzewo jako kafelki w rzędach; ekran Wiedza mówi, od którego poziomu otwiera się gałąź; opis walki podaje zdrowie stworzenia po odskoku, który je zranił.
- Zapis gry sprzed tej zmiany po wdrożeniu startuje od nowa.

Zrzuty przed i po stoją wyżej, w „What you will see”. Wprawa i stopnie na zrzutach: „Eksploracja” 340 wprawy, „Wprawny krok” 3 z 3, „Długi krok” 1 z 3, „Zwiad” niekupiony; „Zbieranie małych przedmiotów” 280 wprawy, „Wprawne oko” 1 z 3, „Pełna garść” niekupiona, „Obchód” kupiony. Dla tego samego stanu stary ekran pokazuje poziom 5 bez wolnego punktu, nowy poziom 6 z 1 punktem.

### Pod spodem

Czternaście gałęzi z czterema nowymi rodzajami skutku, cofanie stopnia, nowa wersja zapisu gry i odrzucanie zapisów ze stanem, którego reguły nie mogłyby stworzyć.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Części nowych skutków nikt nie widział w uruchomionej grze, tylko w testach: słabszego ciosu po „Parowaniu” albo „Podcięciu”, sytszego posiłku z „Pożywnym posiłkiem”, krótszych czynności nowych gałęzi, dłuższej Otuliny i „Restart” po cofnięciu. Jeśli któryś źle wygląda na ekranie, trafisz na to w pierwszym przejściu, które go użyje. Zrobienie tego w tej prośbie kosztuje jedną sesję, która je rozegra, i rundę przeglądu; cofnięcie nic. Zadanie na później zostawia je nieobejrzane do tego czasu; cofnięcie nic. Przepuszczenie przyjmuje to ryzyko; cofnięcie to poprawka po tym, jak trafisz na błąd. Rekomenduję przepuścić, bo każdy skutek trzyma test reguł gry. Słaby punkt: test reguł nie widzi słów na ekranie. Przejść je w tej prośbie, zrobić z tego zadanie czy przepuścić?
2. Przegląd całej zmiany przeczytał w całości 18 z 84 wybranych decyzji; z jedenastu decyzji, które dotyczą zmiany, tylko zdania wiążące albo zmienione fragmenty, bez uzasadnień. Sprzeczność z uzasadnieniem starszej decyzji mogłaby przejść niezauważona i wyjść dopiero w późniejszym zadaniu. Doczytanie przez świeżego recenzenta kosztuje około 20 minut; cofnięcie nic. Zadanie to osobna sesja; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje. Rekomenduję przepuścić, bo zmiana ma trzymać zdania wiążące. Słaby punkt: odrzucone drogi są zapisane w uzasadnieniach, więc można niepostrzeżenie wrócić do jednej z nich. Doczytać w tej prośbie, zrobić zadanie czy przepuścić?
3. Dwie drobne usterki sprzed tej zmiany, które teraz możesz mocniej odczuć. Pierwsza: na mapach, gdzie krok trwa 5 minut, trzeci stopień „Długiego kroku” nic nie daje, bo dwa stopnie schodzą już do najkrótszego kroku 1 minuty; kosztuje 2 punkty, a punktów jest teraz mało. Druga: ugryzienie, które tarcza zdejmuje w całości, pisze się „Wilk gryzie: −0”. Naprawa tutaj kosztuje decyzję o trzecim stopniu, poprawkę i rundę przeglądu, a przy zmianie ceny jeden pełny pomiar (7 minut); cofnięcie tyle samo. Zadanie zostawia je do tego czasu; cofnięcie nic. Przepuszczenie zostawia obie; cofnięcie nic. Rekomenduję zadanie, bo żadna nie należy do tej zmiany. Słaby punkt: do tego czasu gracz może wydać 2 punkty na nic. Naprawić w tej prośbie, zrobić zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, napisz która.

4. Po wdrożeniu każdy zapis gry startuje od nowa: zmienił się kształt zapisu, a stary mógłby mieć dwa stopnie „Zwinnego odskoku”, których już nie ma. Serwer trzyma stary jako poprzedni zapis. Migracji nie ma, bo projekt ją wyklucza.
5. Liczby odskoku: „Zwinny odskok” to teraz jeden stopień za 2 punkty (były dwa po 1, więc najlepszy odskok zdejmuje z ciosu 6 obrażeń, nie 7), „Kontra” ma dwa stopnie po 2 punkty od poziomu 4, każdy zadaje 2 obrażenia, a nowe progi Uniku to 35 i 65. Rachunek na kodzie walki gry pokazuje, że sam odskok nigdy nie pokonuje stworzenia taniej niż najlepsza broń; najbliżej jest na wilku przy dwóch stopniach: 15 utraconego zdrowia wobec 7 włócznią. To liczby, które zadanie podało na start; żadnej nie trzeba było zmieniać.
6. Nowy wygląd odchodzi od Twojej odpowiedzi tam, gdzie wymagał tego ekran: w rzędzie, do którego nie doszedłeś, opis i cena zostają czytelne, nie wyszarzone; poniżej 1280 px szerokości kafelki stoją jeden pod drugim, nie tylko przy 360 px; samotny kafelek w rzędzie nie rozciąga się na całość; kropki czytnik ekranu czyta jako „stopnie {r} z {m}”. Większość rzędów ma jedną gałąź, więc na komputerze rozwinięte drzewo to głównie jedna kolumna i jest wyraźnie wyższe niż dawna lista: oceń na zrzutach, czy czyta się lepiej, bo tego zadanie od niego chciało.
7. Gdy „Kup” albo „Cofnij” wyłącza się po wciśnięciu z klawiatury, fokus przechodzi na drugi przycisk kafelka, a nie spada na górę strony.
8. Gra odrzuca zapis z gałęzią powyżej poziomu postaci albo z odskokiem, który zranił stworzenie bez „Kontry”. Tarczy w takiej walce nie sprawdza, bo zapis walki nie trzyma jej tura po turze.
9. Jeden licznik przy postaci mówi teraz, kiedy jej zapamiętane oceny są nieaktualne: liczy zmiany wyposażenia i cofnięcia. Drugi licznik niczego by Ci nie pokazał inaczej.
10. Reguły zapisane w fundamencie projektu, których nie widziałeś w zadaniu:
    - gałąź działającą na czynność innej gałęzi można kupić bez tamtej i do tego czasu nic nie daje; umiejętność poniżej pierwszego progu ma poziom 1;
    - czeka jedno osłabienie ciosu stworzenia naraz i nowsze je zastępuje; obrażenia „Kontry” mogą skończyć walkę, nie zużywają broni i nie dają wprawy;
    - na ekranie Postać w układzie telefonu kafelki stoją jeden pod drugim, a „Kup” jest wyłączone powyżej Twojego poziomu;
    - jeden licznik z pozycji 9, w regułach o zapamiętanych ocenach;
    - reguła o kupowaniu nie mówi już, że zakupu nie da się cofnąć;
    - cofnięcie, jak kupno i utworzenie postaci, nie dolicza czasu gry, który minął;
    - przewodnik stylu ekranów mówi teraz, gdzie idzie fokus po wyłączeniu się przycisku;
    - pięć par przykładów „zgodne / niezgodne” dla części, których żaden test nie trzyma: że punkty kupują około dwóch trzecich drzewa, że gałąź można kupić bez tej, na którą działa, że cena nie spada poniżej 0, jak kafelki leżą w rzędzie i na jakie jedzenie działa „Pożywny posiłek”.

## Koszt

Około 6 godzin pracy (3 h 13 min bez czekania na polecenia), 508,8 mln tokenów, prawie wszystkie z pamięci podręcznej (496,4 mln z niej, 1,96 mln wygenerowanych): Sonnet 263,7 mln, Haiku 170,2 mln, Opus 74,9 mln. Cztery przeglądy coś znalazły i każdy dostał jedną poprawkę (notatka projektowa, dwa z 16 kroków, cała zmiana); ostatni przegląd przeszedł. Tabela etapów jest w zapisie cyklu.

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

## Checks

- **Final gate:** the CI run on the last head of this request. Result: not run yet; the cycle waits for a start signal before it opens the run.
- **Failing tests before the change:** none, from the CI result of request #211 (head 7c56fb7b), whose tree the base aaa97ac4 holds; no gate was run on the base.
- **Focused checks on the head** (00a0ec18): nine test files of the return step's review pass; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors; the whole-change review ran 254 focused simulation tests and 423 view and load tests at 8c35e670 and 299 at aba08caa, all passing; its mutation run on the changed simulation lines: 125 mutants, 112 killed, 13 survived, of which two real gaps closed by the fix and the rest equivalent or not worth pinning. No gate was run on this computer.
- **Full `progression` measurement** (all 29 maps, seeds 1-500, 6 min 37 s): every map passes; no number changed. It does not check the numbers of „Parowanie”, „Podcięcie” and „Kontra”: the character the instrument builds does not reach their rows, and the reference programs do not dodge and kick only at the end of a fight. „Las — matecznik” passes with its best program solving 0 % with the opener's character, the dependence on „Ucisk” the base already had. The first table (every program of every map, 1219 lines) does not fit a description and stands in the record, in `reports/executor-16-progression.md`; the second:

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

- **Walks in the running game:** the screens Postać and Wiedza in both layouts, a fight with „Kontra” with and without a shield, the sentence at a waiting and an ended run, the judging badge gone after a take-back, the keyboard focus. Not walked: a weakened blow after „Parowanie” or „Podcięcie” (the wolf did not attack before the composed character froze; held by `tests/sim/weakening.test.mjs`), the satiety of „Pożywny posiłek” and the shortened minutes in a map run, „Trwała otulina” under „Druga skóra”, „Restart” after a take-back (held by tests), a refusal while a map run goes on (the screen is not reachable then), Firefox, Edge and a real phone.
- **Own-work checks:** every executor named the requirement it was most likely to miss and checked it; the whole-change review judged three weak, one of which had missed the gap its fix closed (the waiting reduction).
- **Reading of the foundation by the whole-change review:** 84 decisions selected whole in its index and 373 by heading; 18 read whole; D-287, D-440, D-441, D-463, D-481, D-191, D-206, D-438, D-448, D-449 and D-488 bear on the change and were read in their binding sentences or changed parts only.
- **Screenshots:** on the branch `loop2/specjalizacja-w-drzewach` of `mariusznazar/screenshots`; only a made-up character, no personal datum.
- **Form check and private paths of this description:** exit 0. The checks of the record's copy are filled in when it is committed.
- **Working copies left:** none. **Directories of earlier tasks left standing:** none.

## Foundation entries

Written or changed, each with its meaning:

- D-492 (new), projected: the player takes back the last bought rank on the screen Postać whenever a purchase is allowed, at no cost, and it stops acting from the next map run.
- D-493 (new), projected, row 1: the points of a skill's levels buy less than its whole tree; the aim is about two thirds. Pair kept for what no test holds — complies: „a tree whose branches cost 11 points in all getting 7 points over all its levels”; violates: „a new tree whose branches cost 9 points in all getting 2 points over all its levels”.
- D-494 (new), row 1 and the cycle's: a branch is bought only from the level of its tier, which comes from practice; a branch that acts on another branch's action is bought without it and gives nothing until then. Pair — complies: „„Tańsza zawierucha” bought by a character without „Zawierucha””; violates: „„Tańsza zawierucha” refused to a character without „Zawierucha””.
- D-495 (new), row 8: the thresholds of practice of the fifteen skills. D-496 (new), row 8: the tier of every branch. D-497 (new), row 8: the five branches that make a spell cheaper, never below 0; pair — complies: „a spell whose price the ranks of a branch would take below 0 costing 0”; violates: „a spell whose price falls below 0”. D-498 (new), row 8: „Parowanie”, „Podcięcie” and „Kontra”.
- D-379 (changed), row 8: the effects and prices of today's branches, „Zwinny odskok” in one rank at 2 points, and six new branches; its pair keeps, for what no test holds, among others — „„Pożywny posiłek” raising the satiety of the berry alone” as a violation.
- D-199 (changed), rows 3 and 5 and the cycle's: the screen Postać shows tiles in tiers, a tier not reached greyed, dots of the ranks, „Cofnij” beside „Kup”. Pair — complies: „the three tiles of a tier standing side by side in a wide window and one under another in the phone layout”; violates: „the tiles of a tier standing side by side in the phone layout, or the screen scrolling to the side there”.
- D-144 (changed), rows 14 and 16, the cycle's: the weakening after a hit, one waiting reduction with its source, the damage of „Kontra” with no shield.
- D-200 (changed), the cycle's: no sentence that a purchase cannot be undone. D-287 (changed), row 6: the sentence at „Umiejętności”. D-416 (changed), row 4: „od poziomu {n}” on Wiedza.
- D-440 (changed), row 2: a take-back erases every judging of the character. D-463 and D-441 (changed), the cycle's: one count of the acts that erase judgings. D-409 (changed), the cycle's: a take-back catches up no time.
- Glossary term `tier` (new), the cycle's: the branches of a tree that one level of the skill opens.
- Invariant tests under `tests/invariants/`: none changed. Tests that hold a sentence of a decision by a `decision:` line were added or moved with the sentences across `tests/sim/`, `tests/view/` and `tests/balance/`. New cases marked `invariant: save-version` stand in `tests/sim/saved-game-tiers.test.mjs` and `tests/sim/saved-game.test.mjs`.

## Minor findings

1. D-379's checks have an example of a violation for „Pożywny posiłek” on every food, and none of compliance. (Review of the return step; `foundations/decisions.md`, D-379, *Verification*: „„Pożywny posiłek” on every food beyond the berry has an example of a violation and none of compliance”.)
2. An example of D-199 speaks of „the three tiles of a tier”, but no tier of today's data holds more than two. (Review of the fix; `foundations/decisions.md`, D-199: „D-199's new example names "three tiles of a tier", but no tier in today's data holds more than two”.)
3. The title of one test claims that „Tańsza zawierucha” is bought without „Zawierucha”, which the test does not buy. (Review of the fix and the fix; `tests/sim/cheaper-spells.test.mjs:203`: „has a title claiming the purchase of „Tańsza zawierucha” without „Zawierucha”, which no test holds”.)

## Findings outside the task's scope

1. On the maps where a step takes 5 minutes, the third rank of „Długi krok” gives nothing, as the data stood before this change. (Walk of slice 14: „„Długi krok” at rank 2 reads „teraz 1 min → po kupnie 1 min” (the data's floor; the old list read the same)”.)
2. A bite that a shield takes whole is written „Wilk gryzie: −0”. (Whole-change review: „`src/browser/view/combat-line.ts` (`creatureTurnWords`) writes a bite a shield takes whole as „Wilk gryzie: −0”. This stood before the change”.)
3. The rule of the shield says it is taken „after the reduction of a dodge”, while the code takes it after any waiting reduction; the damage is the same. (Return step and its review; D-144, third paragraph.)
4. A test quotes the warming half of a decision for the cap of satiety. (Return step's review: „`tests/sim/deeper-branches.test.mjs:274`: the `decision:` line for the satiety cap quotes the warming half of D-59”.)
5. Two comments cite D-04 for a take-back and a purchase not catching up time, where D-409 now names them. (Return step's review: `src/browser/view/character-entry.ts:40,46`.)
6. Two entries list the branches with no number and leave out „Naprawa”, as before this change. (Return step: D-199 and D-416.)
7. An example in the guideline of the browser's code leaves out two actions of the screen Postać. (Slice 14: `guidelines/coding-browser-module.md`, `createCharacterScreen` „leave out `onPutOn` and `onTakeOff`”.)
8. Four surviving mutants of the take-back, judged not worth pinning. (Fix of slice 9: „Four StrykerJS survivors the reviewer judged not worth pinning (`events: []` turned into a non-empty list)”.)

## Course of the cycle

- **Task and sources:** deeper trees of the mage, points for part of a tree, taking back a rank, and the new look of the trees; item 2 of the third project's plan. The task document accepted 2026-12-10; written against 432adf8d, reconciled with the base after requests #210 and #211.
- **Process pin:** c81d2fa3fe762e2ae70ba583d6997a361b1c0e72, unchanged.
- **Spec:** written, since the task left open how a take-back erases judgings, what the load refuses and the word for a row of branches; one finding, fixed. 
- **Route:** planned, 16 slices: too large for one agent.
- **Plan:** 16 slices, in the record.
- **Choices:** 10 rows of the questions table beyond the spec's.
- **Blocking findings left:** none.
- **Record:** added when the record is committed.
