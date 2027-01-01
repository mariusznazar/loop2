**State: ready** — three items under "Fix or let through" and "Make a task of it?" questions wait for your answer; merging lets them through.

## What you will see

Characters on a journey are now attacked. Each land has its own opponents: in the forest the fox from the camp, the wolf from 10 tiles and the bear from 25; in the wasteland the wolf from the camp and the bear from 20; in the dead zone the wolf. The farther from the camp, the more health they have and the harder they hit (2 % of the map numbers per tile, without end), and the quiet between attacks gets shorter, down to 40 minutes. The fight looks and reads as on a map, with the true numbers. The page of a journey says who attacks in each land, and the card of a creature names the lands where it attacks. A fight on a journey survives saving and loading. The maps play exactly as before.

The journey page on a computer:

![journey page](https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-journey-page.png?raw=true)

A fight won, and a fight against a bear far from the camp:

![fight won](https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-fight-won.png?raw=true)
![fight with a bear](https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-fight-bear.png?raw=true)

On a phone (360 × 740): a fight won and the window after a death:

<img src="https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/phone-fight-won.png?raw=true" width="300" alt="fight won on a phone"> <img src="https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/phone-death-window.png?raw=true" width="300" alt="window after a death on a phone">

After the journey started to run in the background (merged in while this change was made): an unknown creature that attacks while you are elsewhere stops the journey and the menu says so.

![sign of a discovery](https://github.com/mariusznazar/screenshots/blob/935b5013eb2c9ff1801588dce88e201fdca52390/loop2/przeciwnicy-krain/desktop-away-discovery-sign.png?raw=true)

### Underneath

One place in the game's rules now gives an opponent's health and blows for every fight, and the saved game moves to version 55.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some situations were not seen in the running game: reduced motion on a computer (it was checked on a phone), a fight at double speed, fleeing with the spell "Podmuch", a program rule that reads "time to a possible attack" during a journey, a fight reached by playing rather than by preparing a saved game, and the creature card after the other changes were merged in. Tests cover the rules behind the flight and the condition. A mistake in any of these would show to a player. Checking them now costs a browser session and a round of review; a task costs a later session; merging now costs nothing today; undoing each, nothing. I recommend letting them through, since the fight itself was watched on a computer and a phone. The weak point: preparing a saved game skips the way a player really gets there. Check them in this request, make a task of it, or let it through?

   Steps of a check by hand:
   1. Send a character on a journey with a program that keeps walking away from the camp, and set the speed to 2×.
   2. Wait for an attack and watch the fight: the turns, the health bar and the chronicle should agree.
   3. Give the program the spell "Podmuch" and a rule that casts it in a fight; after a flight the next attack may come sooner than usual.
   4. Open the screen of knowledge, then the wolf: "Skąd" should list the maps and then the three lands.

   (Checks, 4)

2. One tool that breaks the code on purpose to see whether tests notice was stopped after about 14 minutes with no result on the saving and fighting code; the reviewer broke four places by hand instead and each was caught. A weak test could stay unnoticed there until a later change. Running it again costs about a quarter of an hour of machine time and may stop again; a task costs a later session; undoing either, nothing. An agent that runs it again stops it at the same limit unless it ends sooner. I recommend letting it through, since the four hand checks covered the new guards. The weak point: one place in the fight code was read, not broken. Run it in this request, make a task of it, or let it through? (Checks, 5)

3. The full test run on GitHub took up to 16 minutes in its slowest part, and no open task speeds it up. A proposed task: "Shorten the slowest part of the test run on GitHub"; whether it can be split further is not known, so the task would first find that out. Make a task of it? (Checks, 6)

4. The run of the tests of saved games and old versions took 25 minutes on this computer, limited to two processes, and no open task speeds it up. A proposed task: "Shorten the tests of saved games and old versions"; it can run in more processes on a computer with more free memory, which is not a change to the tests themselves. Make a task of it? (Checks, 6)

5. Seen during the walk and not caused by this change, as far as the author saw: a hint window such as "the character is freezing" covers much of the scene on a computer, the character included, while a fight goes on; during a fight the program's rules read "done 0×" until the fight ends; several "New character" windows stacked up on the first load of a prepared saved game (probably because it was prepared). Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The saved game takes version 55 as you reserved it, although version 54 (another task, not yet merged) is not there. If this request is merged first, that task must take a number above 55.

7. A character standing on the camp tile during a journey can be attacked once the quiet is over (the task says "from distance 0"); a character walking back into the camp is not, since the journey ends there. Excluding the camp tile would be a one-line change.

8. That maps play as before is held in the repository by a test of the draw of attacks only; whole map runs were compared once with the code before the change (424 runs, all equal). A test that pins whole runs would break with every later change of balance.

9. The attack decision of the log now says that what it states about a map run's data and seed holds for map runs alone, and that a flight halves the quiet even below the shortest one.

10. A new entry: the condition on a possible attack reads only the opponents of the tile the character stands on, the soonest of them.

11. A new entry: the record of a journey fight gives the health of the distance where the fight began.

12. A new entry: a creature's card names, after the maps, the lands of a journey where it attacks.

13. Three of your settlements became new entries (items 10 to 12) instead of added sentences, because the existing entries are at their length limit.

14. Tests that quote the attack decision now quote its new wording; some tests of journey mechanics run with nobody attacking, and one test of a death now expects a fight instead of hunger as its cause.

## Cost

About 4 hours of work of the agents (3 h 27 min of it waiting for tools), 76.8 million tokens, mostly read from cache: Claude Sonnet 5.6 67.7 million (the author), Claude Opus 5.6 9.1 million (the reviews). One round of corrections. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand. The table of stages is in the record (link under Course of the cycle).

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only then. Merge this before or after the task that takes version 54 as you like, but see item 6.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czekają punkty z części „Naprawić czy przepuścić”; scalenie je przepuszcza.

## Co zobaczysz

Postacie w podróży są teraz napadane. Każda kraina ma swoich przeciwników: w Lesie lis od obozu, wilk od 10 kafelków, niedźwiedź od 25; na Pustkowiu wilk od obozu i niedźwiedź od 20; w Martwej strefie wilk. Im dalej od obozu, tym mają więcej zdrowia i biją mocniej (2 % liczb z map na kafelek, bez górnej granicy), a spokój między napaściami się skraca, najniżej do 40 minut. Walka wygląda i czyta się jak na mapie, z prawdziwymi liczbami. Strona podróży mówi, kto napada w każdej krainie, a karta zwierzęcia wymienia krainy, w których napada. Walka w podróży przetrwa zapis i wczytanie. Mapy grają dokładnie jak dotąd. Zrzuty z komputera i telefonu są wyżej.

### Pod spodem

Zdrowie i ciosy przeciwnika dla każdej walki podaje teraz jedno miejsce w zasadach gry, a zapis gry przechodzi na wersję 55.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

nic

### Naprawić czy przepuścić

1. Nie wszystko obejrzano w działającej grze: ograniczony ruch na komputerze (sprawdzony na telefonie), walka w tempie 2×, ucieczka czarem „Podmuch”, reguła „Czas do możliwej napaści” w podróży, walka osiągnięta graniem zamiast przygotowanym zapisem i karta zwierzęcia po dołączeniu cudzych zmian. Ucieczkę i warunek trzymają testy zasad. Błąd w którejkolwiek z tych rzeczy zobaczy gracz. Sprawdzenie teraz to sesja w przeglądarce i runda przeglądu; zadanie to późniejsza sesja; scalenie teraz nic dziś nie kosztuje; cofnięcie każdej z dróg — nic. Polecam przepuścić, bo samą walkę obejrzano na komputerze i telefonie. Słabość: przygotowany zapis omija drogę, którą naprawdę idzie gracz. Sprawdzić w tej prośbie, zrobić z tego zadanie czy przepuścić?

   Kroki sprawdzenia ręcznego:
   1. Wyślij postać w podróż z programem, który idzie stale od obozu, i ustaw tempo 2×.
   2. Poczekaj na napaść i obejrzyj walkę: tury, pasek zdrowia i kronika powinny się zgadzać.
   3. Daj programowi czar „Podmuch” i regułę, która rzuca go w walce; po ucieczce następna napaść może przyjść szybciej niż zwykle.
   4. Otwórz ekran Wiedza i wilka: „Skąd” powinno wymieniać mapy, a po nich trzy krainy.

2. Narzędzie, które celowo psuje kod i sprawdza, czy testy to zauważą, zatrzymano po około 14 minutach bez wyniku dla kodu zapisu i walki; recenzent zepsuł ręcznie cztery miejsca i każde wykryto. Słaby test mógłby zostać tam niezauważony. Powtórka to około kwadransa pracy komputera i może znów nie skończyć; zadanie to późniejsza sesja. Polecam przepuścić, bo cztery ręczne próby objęły nowe zabezpieczenia. Słabość: jedno miejsce w kodzie walki tylko przeczytano. Uruchomić w tej prośbie, zrobić zadanie czy przepuścić?

3. Komplet testów na GitHubie trwa w najwolniejszej części do 16 minut i żadne otwarte zadanie go nie przyspiesza. Propozycja zadania: „Skrócić najwolniejszą część testów na GitHubie”; nie wiadomo, czy da się ją dalej podzielić. Zrobić z tego zadanie?

4. Testy zapisu gry i starych wersji trwały na tym komputerze 25 minut przy dwóch procesach i żadne otwarte zadanie ich nie przyspiesza. Propozycja: „Skrócić testy zapisu i starych wersji”. Zrobić z tego zadanie?

5. Zauważone przy przejściu, o ile widać nie z tej zmiany: okno podpowiedzi (np. „Postać marznie”) zasłania na komputerze dużą część sceny z postacią w czasie walki; w czasie walki reguły mówią „Wykonano 0×” aż do jej końca; przy pierwszym wczytaniu przygotowanego zapisu nakładało się kilka okien „Nowa postać” (pewnie przez przygotowanie). Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

6. Zapis ma wersję 55, jak rozdzieliłeś, choć wersji 54 (inne zadanie, jeszcze nie scalone) tu nie ma. Jeśli ta prośba wejdzie pierwsza, tamto zadanie musi wziąć numer wyższy niż 55.

7. Postać stojąca na kafelku obozu w czasie podróży może zostać napadnięta po upływie spokoju (zadanie mówi „od odległości 0”); wracająca do obozu nie, bo tam podróż się kończy. Wyłączenie kafelka obozu to jedna linia.

8. To, że mapy grają jak dotąd, trzyma w repozytorium test samego losowania napaści; całe przejścia map porównano raz z kodem sprzed zmiany (424 przebiegi, wszystkie równe). Test przypinający całe przejścia psułby się przy każdej zmianie balansu.

9. Decyzja o napaściach mówi teraz, że to, co stwierdza o danych mapy i ziarnie, dotyczy tylko map, a ucieczka skraca spokój o połowę także poniżej najkrótszego.

10. Nowy wpis: warunek możliwej napaści czyta tylko przeciwników kafelka, na którym stoi postać, tego najwcześniejszego.

11. Nowy wpis: zapis walki w podróży podaje zdrowie z odległości, na której się zaczęła.

12. Nowy wpis: karta zwierzęcia wymienia po mapach krainy podróży, w których ono napada.

13. Trzy Twoje ustalenia weszły jako nowe wpisy (punkty 10–12), a nie dopisane zdania, bo istniejące wpisy mają limit długości.

14. Testy cytujące decyzję o napaściach cytują jej nowe brzmienie; część testów mechaniki podróży działa bez napaści, a jeden test śmierci oczekuje teraz walki zamiast głodu jako przyczyny.

## Koszt

Około 4 godzin pracy agentów (z czego 3 godz. 27 min czekania na narzędzia), 76,8 mln tokenów, głównie z pamięci podręcznej: Sonnet 5.6 67,7 mln (autor), Opus 5.6 9,1 mln (przeglądy). Jedna runda poprawek. Stoją jeszcze katalogi wcześniejszych zadań, których skrypt nie uznał za zbędne.

## Jak scalić

Zwykłym commitem scalającym, który zachowuje commity (tylko wtedy przetrwa link do zapisu przebiegu). Kolejność względem zadania z wersją 54 dowolna, ale zob. punkt 6.

</details>

## Technical changes

- **Rules of the game.** The lands carry their opponents and the start numbers (`src/browser/sim/data/lands.ts`); `src/browser/sim/opponent.ts` alone gives a creature's health and blows for a distance; the attack draw and the quiet are in `src/browser/sim/attack-cooldown.ts` and `run.ts`; commit `865726354`, and `a1289b0ec` for a draw that read the attackers of a map from the data table instead of the map it was given.
- **Saved game.** Version 55; a fight on a journey keeps the distance of its start; the load refuses a distance that does not fit (`src/browser/sim/saved-game.ts`). Versions 52 and 53 are carried with their frozen documents.
- **Screens.** Opponent row, fight text and rule signs read the one function; the journey page lines and the lands in „Skąd”.
- **Fix of the review's findings** (`1930389db`): the attack decision limited to map runs where it should be, a test for "no words of the distance", the load refuses two distances for one fight, a test comment.
- **Return step** (`d3edc4c9f`): one test that an attack interrupts the action and the quiet counts again after a fight.
- **Merges of main** (`e3dab1961`, `713b1bea3`): PRs 337 to 340; four view tests now run with nobody attacking.
- **Skill** `loop2-play`, both copies, says how journey attacks happen and how to watch a fight.

## Checks

1. **Gate.** The final gate is the CI run on the last head of this request; its result is written here after the run. Earlier runs on the branch: 53127282030 failed (6 tests) and 53130303998 failed (1 test), both fixed; 53132210715, 53138397040 and 53144628130 passed, the last on `713b1bea3` with the merged main. No full gate ran on this computer, by the rules given for it.
2. **Reviews.** Whole change: FAIL at `fefebd3df` on two findings in the decision log, fixed; the review of the fix PASS at `1930389db`; return step and merges PASS at `713b1bea3`.
3. **Own-work check.** Every item of the task has its test or a case of the walk; each guard of the load was broken by hand and its test failed.
4. **Screens.** Journey page, fight won, death, reload in a fight and reduced motion (phone) on desktop and phone 360 × 740, headless, before and after the merge of main; not checked: the cases of item 1 of "Fix or let through". Screenshots in `mariusznazar/screenshots`, branch `loop2/przeciwnicy-krain`.
5. **Mutation testing.** First run: 98 changes, 93 caught, the 5 left are not gaps. Second run, over the save and fight code: stopped after about 14 minutes with no result.
6. **Long runs.** The CI job "tests, part 3": up to 16 min 43 s (run 53144628130); other gate runs beside it were not counted. The author's batch `tests/sim/saved-game*.test.mjs tests/sim/carried-*.test.mjs` with `--test-concurrency=2`: 25 min (1504 s), on the change before `865726354`.
7. **Checks of the record and the description:** filled in with the record's link.

## Foundation entries

- D-142 (row 4, and the cycle's): an attack of a map run uses its map's data; on a journey the land and distance of the tile; after a flight the quiet halves below the shortest too.
- D-1161 (projected): a land also holds its opponents of a journey, and adding one is a change of data alone.
- D-1162 (projected): the opponents of a journey grow with the distance without end and keep their numbers for a fight.
- D-1264 (row 5): the fight row on a journey shows the numbers of the start distance and no words of it.
- D-1470 (row 2): the journey page says who attacks in each land and that farther is stronger and more often.
- D-1510 (row 1, new): the chances of several opponents add, and at most one attacks, in proportion.
- D-1511 (the cycle's, carries row 3): the condition reads only the opponents of the character's tile, the soonest of them.
- D-1512 (the cycle's, part of row 5): the record of a journey fight gives the health of the distance where it began.
- D-1513 (the cycle's, carries row 6): a creature's card names after the maps the lands of a journey where it attacks.
- D-22: one clause of the rationale now says "of a map"; no mark.
- Tests that hold decision sentences: the `decision:` lines of D-142 in `tests/sim/encounters.test.mjs`, `tests/sim/data.test.mjs` and `tests/sim/map-card.test.mjs` follow the new wording; the tests of the save version moved to 55.

## Minor findings

- The test "an attack interrupts the action, and the quiet is counted again from the end of the fight" (`tests/sim/journey-attacks.test.mjs:186`) has no `decision:` line, so a later change of D-142 that looks for its tests does not find it; the test itself is sound. In the reviewer's words: "has no `// decision: D-142 "…"` line, while the author's table names it as what holds two parts of D-142".

## Findings outside the task's scope

1. Seen in the walk, not corrected: "A hint window such as „Postać marznie” covers much of the scene on desktop, including the character's figure, while the fight goes on"; "During a fight the rules read „Wykonano 0×”; the counts appear once the fight resolves"; "Several „Nowa postać” windows stack up on the first load of a composed state (likely an artefact of composing)".
2. A crafted saved game whose two records of one fight name different creatures or minutes still loads, as before this change; only the display differs until the fight ends (`src/browser/sim/saved-game.ts`). The distance is now compared.

## Course of the cycle

- **Task and sources:** the plan item "przeciwnicy-krain" of the project of the long journey; the task document accepted on 2027-01-01.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none; the task settled every open choice.
- **Route:** one author without a plan; the change held together and the view parts stood on the same new data as the rules.
- **Plan:** none.
- **Choices:** in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after this description is opened.
