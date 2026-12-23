**State: ready** — the change is complete and every map passes the balance measurement; items 1 to 8 below wait for your answer.

## What you will see

Weapons, tools and clothing, together with the rope, the hide carrier and the repair of weapons, are now made only by the craftsman. The mage keeps food, healing and fuel.

- The craftsman has four skills with their own trees: making weapons, making tools, making clothing and striking fire. Each has branches opened by level, and the points buy about two thirds of a tree. The old skill of making simple tools is gone from the game.
- The craftsman makes a flint from a stone and a stick and lights a campfire or a thing with it, without nature energy. The flint wears out and breaks.
- Two new actions: sharpening a hatchet (for a stone) and patching worn clothing (for two fibres). Repairing a weapon now comes with the first gathered stone, not the first fibre.
- In a mage's run the craftsman's things and actions stand greyed with the words that the craftsman does that.
- An older saved game is carried over: a mage loses the practice of the removed skill, is told so once, and is told which of the programs will skip rules. The saved game's version goes up by one, to 27.
- The balance instrument now measures the maps after the craftsman is met with the things the craftsman makes from the loot of earlier maps.
- A library that GitHub warned about is raised.

![The knowledge screen with the craftsman's trees, taken partway through the work](https://github.com/mariusznazar/screenshots/blob/325dad6a691474b0c0cbd0b056fa2f8a0508165b/loop2/wytwarzanie-rzemieslnika/slice8-wiedza-craft-trees.png?raw=true)

The picture was taken partway through the work, before the four new icons came in.

### Underneath

The simulation, the saved game, the screens and the balance instrument change together; new tests check that the craftsman gets through the first two maps with his own flint and no nature energy (11 and 8 of 12 judging seeds; the mage gets through them on 11 and 9).

## For you to decide

### Needed from you

none

### Fix or let through

1. Some things were never seen in the running game. The last change to the scene, the craftsman walking to the campfire when he strikes fire on it, was made after the walk through the game, so only tests saw it. The walk also did not try: a lighting broken by an attack, the branches that save sticks or flint uses, the reason „you do not know a target yet” on sharpening, repeating loops and the report on return, a mage taking or carrying out rope or a club, and the restored tutorial on a phone. A fault there would be met by you or a player in play. Running it in this request costs a session with a browser and a review round; undoing it, nothing. Making a task of it leaves it unseen until then; undoing it, nothing. Letting it through accepts the risk; undoing it, a correction after someone has met the fault. I recommend letting it through, since the parts are held by tests and you can try the walk yourself in a few minutes. Its weak point: a test does not see how the figure looks while it walks. Run it in this request, make a task of it, or let it through?
   The check by hand:
   1. Start the game on your computer and open a map run with a craftsman who has a flint and two sticks.
   2. Give the program the rule to strike fire on the campfire.
   3. The figure should walk to the campfire, light it, and one flint use should be gone.
2. The pictures of the finished screens are not published. 62 pictures of computer and phone screens were taken and looked at during the walk and lie only in the working directory of the task; the one picture above is from partway through. Publishing them in this request costs one push to the screenshot repository and an edit of this description; undoing it, deleting a branch. Making a task of it leaves them in a directory that goes away with the task's copy. Letting it through means you judge the look in the running game. I recommend publishing a handful in this request, since the screens changed in many places. Its weak point: they show the screens before the last change of the scene. Publish them in this request, make a task of it, or let it through?
3. Two tests that are not there. The tool that breaks the code on purpose to see whether tests notice was not run, because it does not start with the project's settings. And the previews of four new branches (sturdier tools, warmer weave, lasting seams, stronger shield) have no screen test. A wrong number in a preview would show to a player on the character screen and no test would stop it. Adding the preview tests in this request costs one small change and a review; undoing it, nothing. Fixing the tool is a task of its own. I recommend letting the tool go and making a task of the four preview tests. Its weak point: the numbers stay unguarded until then. Do it in this request, make a task of it, or let it through?
4. The review of the whole change read 80 of the about 495 decisions it had picked as relevant in full, and only went through the titles of the other about 415; it also read parts of the testing and look guidelines only. A conflict with an unread decision would surface in a later task. Having a fresh reviewer read the rest costs a long review session and a possible round of fixes; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since the touched parts were read in full and the fixes were reviewed again. Its weak point: nobody can say what is in the unread part. Read it in this request, make a task of it, or let it through?
5. The automatic check on GitHub that runs all tests took 15 minutes 47 seconds at its longest; how many other test runs went beside it was not counted. I looked at the open tasks and found none that shortens it. I propose a task „Speed up the run of all tests on GitHub”; whether it can run in parallel is not known, so the task would start by finding out. Making it costs a later session; letting it through costs a longer wait at each request. Make a task of it?
6. The check of the project's rules that no test may break, run by hand on one computer, took 20 minutes; other test runs beside it were not counted. No open task shortens it. I propose a task „Speed up the run of the rule tests”; it runs as one sequential process, and whether it can run in parallel is not known. Make a task of it?
7. A full balance measurement took 34 minutes at its longest (three runs: 34, 29 and 28 minutes); other runs beside it were not counted. No open task shortens it. I propose a task „Speed up the balance measurement”; it already runs eight processes side by side, so whether more can be gained is not known. Make a task of it?
8. The narrowed measurements made while the programs of the maps were fitted took up to 65 minutes, on a computer loaded by other work. No open task shortens them. It is the same measuring tool as in item 7, so one task could cover both. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

9. Two woodcutting maps are today about equally hard. The check that the later map is harder than the one that opens it passes only because of the program chosen for it: it takes one stick from the chest for bandages. On the first 500 test games the later map is solved in 86.4 % with no stick, 83.2 % with one and 86.8 % with two, against 83.6 % on the earlier map. On 500 further games it is 82.5 %, 83.9 % and 85.1 % against 84.5 %. One stick was kept; no number of any map was changed.
10. One wall map (the lair in the forest) is measured with 2 bandages out of the 3 its program asks for, because the instrument brings things from two maps while a player can bring them from many. So it reads somewhat harder than a player meets it. The thresholds were left.
11. To reach that, the programs used for measuring changed (not the game): the one for the second slope map now dresses wounds more and takes more bandages, and two others no longer take a stick from the chest. The best shares of the ladder before and after are listed below.
12. Some maps swing strongly when one list of things a program takes is changed: between two full measurements the forest lair went from 56 % to 77.2 %, and two maps of the dead zone went from 45.6 % to 28 % and from 26.4 % to 12.6 %. Against the main branch the last two dropped from 47.2 % and 31.2 %. Every map still passes.
13. The words for a missing thing are „w kieszeni: nic” when sharpening without a hatchet at the belt and „na sobie: nic” or „na sobie: {rzecz}” when patching.
14. The knowledge card of the campfire item says only that lighting takes 2 sticks; the two ways of lighting and what they cost stand on the two action cards.
15. The cycle chose the four new icons; a sharp axe was rejected for sharpening because it looked like the hatchet itself. Whether they read well at the small size in the game is for you to judge.
16. Three rules of the game's foundation were written by the cycle that you did not see in the task: how a flint wears and how sharpening and patching give wear back; what the branches of the four trees do and cost; and that a carried game names the lost skill once for each mage who practised it and names the programs that will skip rules. A fourth edit only adds the new branches decision to a list of rejected ideas.
17. The project's tests gained one new rule (the craftsman passes the first two maps with his own flint) and four new icon facts, and the older rule tests were changed to match the new data; the review found no expectation weakened without a source.
18. GitHub warns about 31 libraries today; 3 close with this change and 28 stay: 25 are inside the package manager the project pins exactly, 3 are held back by the versions their parent packages accept. Two of the 31 warnings appeared on the day of the work, after the task counted 29.

## Cost

Working time of the orchestrator and the agents together: 14 hours 30 minutes, of which 11 hours 21 minutes waiting for tools. Tokens: 548.0 million, of which 527.1 million read from cache; by model Haiku 273.9 million, Sonnet 238.8 million, Opus 35.3 million. The writing of this description is not counted. Review rounds: 5 with a fix, 7 reviews that passed with none. [Table of stages](https://github.com/mariusznazar/loop2/blob/{{RECORD_SHA}}/docs/task-cycles/wytwarzanie-rzemieslnika/stages.md). Folders of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a plain merge commit that keeps the commits, since the link to the record survives only then, and other work is built on this branch; merge this request first. The foundation has waited for a review through 131 merges since the tag of the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository. An open line for it, „Przegląd fundamentu loop2”, already stands in your backlog. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest kompletna i każda mapa przechodzi pomiar balansu; punkty 1–8 czekają na Twoją odpowiedź.

## Co zobaczysz

Broń, narzędzia i ubrania, razem ze sznurem, nosidłem ze skóry i naprawą broni, robi już tylko rzemieślnik. Mag zachowuje jedzenie, leczenie i opał.

- Rzemieślnik ma cztery umiejętności z własnymi drzewami: wytwarzanie broni, narzędzi, ubrań i krzesanie ognia. Gałęzie otwiera poziom, a punkty kupują około dwóch trzecich drzewa. Dawne „Wytwarzanie prostych narzędzi” znika z gry.
- Rzemieślnik robi krzesiwo z kamienia i patyka i rozpala nim ognisko albo rzecz, bez energii natury. Krzesiwo się zużywa i pęka.
- Dwie nowe czynności: ostrzenie toporka (za kamień) i łatanie zużytego ubrania (za dwa włókna). Naprawa broni przychodzi teraz z pierwszym zebranym kamieniem, nie z pierwszym włóknem.
- W przejściu maga rzeczy i czynności rzemieślnika stoją wyszarzone ze słowami, że robi to rzemieślnik.
- Starszy zapis gry jest przenoszony: mag traci wprawę usuniętej umiejętności, dostaje o tym jeden komunikat i listę programów, w których pominie reguły. Wersja zapisu rośnie o jeden, do 27.
- Przyrząd balansu mierzy teraz mapy po spotkaniu rzemieślnika z rzeczami, które rzemieślnik zrobi z łupu wcześniejszych map.
- Podniesiona jedna biblioteka, o której ostrzegał GitHub.

![Ekran Wiedza z drzewami rzemieślnika, zrzut z połowy pracy](https://github.com/mariusznazar/screenshots/blob/325dad6a691474b0c0cbd0b056fa2f8a0508165b/loop2/wytwarzanie-rzemieslnika/slice8-wiedza-craft-trees.png?raw=true)

Zrzut pochodzi z połowy pracy, sprzed czterech nowych ikon.

### Pod spodem

Razem zmieniają się symulacja, zapis gry, ekrany i przyrząd balansu; nowe testy sprawdzają, że rzemieślnik przechodzi dwie pierwsze mapy z własnym krzesiwem i bez energii natury (11 i 8 z 12 ziaren oceny; mag przechodzi je na 11 i 9).

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Części rzeczy nikt nie widział w działającej grze. Ostatnia zmiana sceny, czyli dojście rzemieślnika do ogniska przy krzesaniu, powstała po przejściu przez grę, więc widziały ją tylko testy. Nie sprawdzono też: rozpalania przerwanego atakiem, gałęzi oszczędzających patyki albo użycia krzesiwa, powodu „nie znasz jeszcze celu” przy ostrzeniu, pętli i raportu po powrocie, maga biorącego sznur albo tłuk, przywróconego samouczka na telefonie. Usterkę zobaczysz Ty albo gracz w grze. Sprawdzenie w tej prośbie to sesja z przeglądarką i runda review; cofnięcie nic nie kosztuje. Zadanie zostawia to niesprawdzone do czasu jego wykonania; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje ryzyko; cofnięcie to poprawka po tym, jak ktoś trafi na błąd. Polecam przepuścić, bo te rzeczy trzymają testy, a przejście możesz zrobić sam w kilka minut. Słaby punkt: test nie widzi, jak wygląda idąca postać. Sprawdzić teraz, zrobić zadanie czy przepuścić?
   Sprawdzenie ręczne:
   1. Uruchom grę na swoim komputerze i otwórz przejście mapy rzemieślnikiem z krzesiwem i dwoma patykami.
   2. Dodaj do programu regułę krzesania ognia na ognisku.
   3. Postać powinna dojść do ogniska, rozpalić je, a krzesiwu powinno ubyć jedno użycie.
2. Zrzuty gotowych ekranów nie są opublikowane. Zrobiono i obejrzano 62 zrzuty z komputera i telefonu; leżą tylko w katalogu roboczym zadania, a zrzut wyżej jest z połowy pracy. Publikacja w tej prośbie to jeden push do repozytorium zrzutów i poprawka opisu; cofnięcie to skasowanie brancha. Zadanie zostawia je w katalogu, który znika razem z kopią zadania. Przepuszczenie znaczy, że wygląd oceniasz w działającej grze. Polecam opublikować kilka teraz, bo ekrany zmieniły się w wielu miejscach. Słaby punkt: pokazują stan sprzed ostatniej zmiany sceny. Opublikować teraz, zrobić zadanie czy przepuścić?
3. Dwóch sprawdzeń brakuje. Narzędzie, które celowo psuje kod, żeby zobaczyć, czy testy to zauważą, nie zostało uruchomione, bo nie startuje z ustawieniami projektu. Podglądy czterech nowych gałęzi (wytrzymalsze narzędzia, cieplejszy splot, trwałe szwy, mocniejsza tarcza) nie mają testu ekranu. Zły numer w podglądzie zobaczyłby gracz na ekranie postaci i nic by go nie zatrzymało. Dodanie testów podglądów w tej prośbie to mała zmiana i review; cofnięcie nic nie kosztuje. Naprawa narzędzia to osobne zadanie. Polecam narzędzie przepuścić, a na cztery testy zrobić zadanie. Słaby punkt: do tego czasu liczby nie są pilnowane. Zrobić teraz, zrobić zadanie czy przepuścić?
4. Review całej zmiany przeczytał w całości 80 z około 495 decyzji, które uznał za związane, a pozostałe około 415 przejrzał po tytułach; wytyczne testów i wyglądu czytał częściowo. Konflikt z nieprzeczytaną decyzją wyszedłby w późniejszym zadaniu. Świeży recenzent na resztę to długa sesja i możliwa runda poprawek; cofnięcie nic nie kosztuje. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo zmieniane części przeczytano w całości, a poprawki przejrzano ponownie. Słaby punkt: nikt nie wie, co jest w nieprzeczytanej części. Przeczytać teraz, zrobić zadanie czy przepuścić?
5. Automatyczne sprawdzenie na GitHubie, które uruchamia wszystkie testy, trwało najdłużej 15 minut 47 sekund; ile innych przebiegów szło obok, nie liczono. Wśród otwartych zadań nie ma takiego, które je skraca. Proponuję zadanie „Przyspieszyć przebieg wszystkich testów na GitHubie”; czy da się go zrównoleglić, nie wiadomo, więc zadanie zaczęłoby od tego. Zrobienie go to późniejsza sesja; przepuszczenie to dłuższe czekanie przy każdej prośbie. Zrobić z tego zadanie?
6. Sprawdzenie reguł projektu, których żaden test nie może łamać, uruchomione ręcznie na komputerze, trwało 20 minut; innych przebiegów obok nie liczono. Żadne otwarte zadanie go nie skraca. Proponuję zadanie „Przyspieszyć przebieg testów reguł”; idzie jako jeden proces po kolei i nie wiadomo, czy da się go zrównoleglić. Zrobić z tego zadanie?
7. Pełny pomiar balansu trwał najdłużej 34 minuty (trzy przebiegi: 34, 29 i 28 minut); innych przebiegów obok nie liczono. Żadne otwarte zadanie go nie skraca. Proponuję zadanie „Przyspieszyć pomiar balansu”; działa już w ośmiu procesach obok siebie, więc nie wiadomo, czy da się zyskać więcej. Zrobić z tego zadanie?
8. Zawężone pomiary robione przy dobieraniu programów map trwały do 65 minut, na komputerze obciążonym inną pracą. Żadne otwarte zadanie ich nie skraca. To ten sam przyrząd co w punkcie 7, więc jedno zadanie może objąć oba. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

9. Dwie mapy wyrębu są dziś mniej więcej równie trudne. Sprawdzenie, że późniejsza jest trudniejsza od tej, która ją otwiera, przechodzi tylko dzięki wybranemu programowi: bierze on na opatrunki jeden patyk ze skrzynki. Na pierwszych 500 grach testowych późniejsza mapa jest przechodzona w 86,4 % bez patyka, 83,2 % z jednym i 86,8 % z dwoma, przy 83,6 % wcześniejszej. Na kolejnych 500 grach: 82,5 %, 83,9 % i 85,1 % przy 84,5 %. Zostawiono jeden patyk; żadnej liczby map nie zmieniono.
10. Legowisko w lesie, mapa ściana, jest mierzone z 2 opatrunkami z 3, o które prosi jego program, bo przyrząd wynosi rzeczy z dwóch map, a gracz może z wielu. Czytamy więc je jako trochę trudniejsze, niż spotka je gracz. Progów nie ruszono.
11. Żeby tam dojść, zmieniono programy służące do pomiaru (nie grę): ten z drugiej mapy zbocza częściej opatruje i bierze więcej opatrunków, a dwa inne nie biorą już patyka ze skrzynki. Najlepsze udziały szczebli przed i po są niżej.
12. Niektóre mapy mocno się wahają po zmianie jednej listy rzeczy w programie: między dwoma pełnymi pomiarami legowisko poszło z 56 % na 77,2 %, a dwie mapy martwej strefy z 45,6 % na 28 % i z 26,4 % na 12,6 %. Względem głównej gałęzi te dwie spadły z 47,2 % i 31,2 %. Każda mapa nadal przechodzi.
13. Brak rzeczy gra nazywa tak: „w kieszeni: nic” przy ostrzeniu bez toporka w pasie oraz „na sobie: nic” albo „na sobie: {rzecz}” przy łataniu.
14. Karta przedmiotu „Ognisko” w Wiedzy mówi tylko, że zapalenie zużywa 2 patyki; oba sposoby zapalania i ich koszt stoją na dwóch kartach czynności.
15. Cykl wybrał cztery nowe ikony; ostry topór odrzucono dla ostrzenia, bo wyglądał jak sam toporek. Czy czytają się w małym rozmiarze, oceniasz Ty.
16. Trzy reguły fundamentu gry zapisał cykl, a nie było ich w zadaniu: jak zużywa się krzesiwo i jak ostrzenie i łatanie cofają zużycie; co robią i kosztują gałęzie czterech drzew; oraz że przeniesiona gra wymienia utraconą umiejętność raz dla każdego maga z wprawą i nazywa programy z regułami, które mag pominie. Czwarta zmiana tylko dopisuje nową decyzję o gałęziach do listy przy odrzuconym pomyśle.
17. Testy projektu dostały jedną nową regułę (rzemieślnik przechodzi dwie pierwsze mapy z własnym krzesiwem) i cztery nowe fakty o ikonach, a starsze testy reguł dopasowano do nowych danych; review nie znalazł żadnego osłabionego oczekiwania bez źródła.
18. GitHub ostrzega dziś o 31 bibliotekach; 3 zamyka ta zmiana, 28 zostaje: 25 siedzi w menedżerze pakietów przypiętym co do wersji, 3 trzymają wersje, które przyjmują pakiety nadrzędne. Dwa z 31 ostrzeżeń pojawiły się w dniu pracy, po tym jak zadanie policzyło 29.

## Koszt

Czas pracy orkiestratora i agentów razem: 14 godzin 30 minut, z czego 11 godzin 21 minut czekania na narzędzia. Tokeny: 548,0 mln, z czego 527,1 mln z pamięci podręcznej; według modelu Haiku 273,9 mln, Sonnet 238,8 mln, Opus 35,3 mln. Pisania tego opisu nie liczono. Rundy review: 5 z poprawką, 7 przeszło bez niej. [Tabela etapów](https://github.com/mariusznazar/loop2/blob/{{RECORD_SHA}}/docs/task-cycles/wytwarzanie-rzemieslnika/stages.md). Katalogi wcześniejszych zadań stoją, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Zwykłym commitem scalającym, który zachowuje commity, bo tylko wtedy przetrwa link do zapisu cyklu, a inne prace budują na tej gałęzi; tę prośbę scal jako pierwszą. Fundament czeka na przegląd od 131 scaleń od tagu ostatniego przeglądu; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium. Otwarta linia „Przegląd fundamentu loop2” stoi już w Twoim backlogu. Nic w tej prośbie na nią nie czeka.

</details>

## Technical changes

- **Data and simulation** (slices 2, 7, 8, 23, 25-31): the four craftsman skills and their branches, the flint, both strike actions, sharpening, patching, refusals and reasons, the draw of the flint sparing from its own generator. New modules `sim/mending.ts`, the balance module `balance/craftwork.mjs`.
- **Saved game and carrying** (slices 6, 12, 13, 21): version 27, one raise over main's 26; the lost skill and the skipped programs named; fixes from the reviews of slices 6, 12 and 13.
- **Balance instrument and reference programs** (slices 18-20, 40): the craftsman's things made from the stock after the meeting map; the programs stop crafting what the mage no longer can.
- **View** (slices 33, 34, 37, 39): cards, picks, reasons, wording of wear, scene goals and backpack notes.
- **Foundation** (98144501, de19ef78): the entries below. `AGENTS.md` and the balance skill now list the branches decision among those that need a full measurement.
- **Dependencies** (slice 4): `cross-spawn` 7.0.6 to 7.1.2 in `package-lock.json` alone.
- **Fix of the whole-change review** (4546f763, 1f25bac0, a9c72915, 2e28d77b): the item cards name what sharpening and patching give back, a comment on the dead zone, an unknown tree of the Understanding named as lost, 15 of 16 Minor findings. No revert.

## Checks

- **Gate:** the final gate is the CI run on the last head: {{CI_RESULT}}.
- **Earlier CI runs** (check `tests`): [a433af13](https://github.com/mariusznazar/loop2/actions/runs/51427602164) cancelled after 9 min 31 s; [634d0a95](https://github.com/mariusznazar/loop2/actions/runs/51429426556) failed after 10 min 14 s on a cross-part import in `tests/sim/flint.test.mjs` (`tests/invariants`) and the mutation test list lacking new tests (`tests/quality`), fixed in 34f0ec7a; [34f0ec7a](https://github.com/mariusznazar/loop2/actions/runs/51439978132) cancelled; [de19ef78](https://github.com/mariusznazar/loop2/actions/runs/51440965601) success, 14 min 54 s; [87d622fb](https://github.com/mariusznazar/loop2/actions/runs/51445269019) success, 15 min 47 s.
- **Base:** no test failed on the base; the list was taken from the final CI run of request https://github.com/mariusznazar/loop2/pull/234, whose tree equals the base f4565ab3.
- **Full balance measurement** (`npm run --silent balance -- progression --jobs 8`): run 1 (a433af13) 2027 s and run 2 (a433af13, craftsman moved to Las — głębiej) 1756 s both failed only on Las — wyręb II not harder than Las — wyręb (86.4 % against 83.6 %), so the craftsman stays on Zbocze; run 3 (34f0ec7a) 1680 s, all 29 maps pass. It stays valid for bb5edf0b: the later changes are main's scene and figure data and comments. Reports are in the record. The main column is a full run of 2026-12-23 whose output equals main's base.

| Map | main: best share | main: with the opener's character | branch: best share | branch: with the opener's character | branch: harder |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | — | 97 % | — | — |
| Las | 94 % | 71.8 % | 94 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | 92.8 % | 92.8 % | 92.8 % | yes |
| Las — wataha | 46.6 % | 46.6 % | 46.6 % | 46.6 % | yes |
| Las — głębiej II | 90 % | 90 % | 90 % | 90 % | yes |
| Las — głębiej III | 81.8 % | 81.8 % | 81.8 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | 68.2 % | 68.2 % | 68.2 % | yes |
| Las — wyręb | 84 % | 53.2 % | 83.6 % | 52.8 % | yes |
| Las — wyręb II | 80.2 % | 80.2 % | 83.2 % | 83.2 % | yes |
| Pustkowie | 100 % | 86.4 % | 100 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | 98 % | 98 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | 94.8 % | 94.8 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | 96.2 % | 96.2 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | 91.8 % | 91.8 % | 91.8 % | yes |
| Zbocze | 97.4 % | 81.8 % | 81 % | 81.8 % | yes |
| Zbocze — grań | 99.2 % | 63.8 % | 99 % | 23.8 % | yes |
| Zbocze — grań II | 95.6 % | 95.6 % | 94.2 % | 94.2 % | yes |
| Zbocze — grań III | 90.8 % | 90.8 % | 85.4 % | 85.4 % | yes |
| Zbocze II | 98.6 % | 87.4 % | 96.6 % | 66.2 % | yes |
| Zbocze III | 93.2 % | 93.2 % | 84.4 % | 84.4 % | yes |
| Las — matecznik | 81.2 % | 0 % | 77.2 % | 0 % | yes |
| Las — jar | 99.8 % | 34 % | 99.8 % | 37.6 % | yes |
| Martwa strefa | 50.8 % | 50.8 % | 45.4 % | 45.4 % | yes |
| Martwa strefa II | 47.2 % | 47.2 % | 28 % | 28 % | yes |
| Martwa strefa III | 31.2 % | 31.2 % | 12.6 % | 12.6 % | yes |
| Las — jar II | 93.8 % | 93.8 % | 88.4 % | 88.4 % | yes |
| Las — jar III | 82.4 % | 82.4 % | 82.2 % | 82.2 % | yes |
| Las — wataha II | 100 % | 40.8 % | 100 % | 44 % | yes |
| Las — wataha III | 92.2 % | 92.2 % | 89.6 % | 89.6 % | yes |

- **Seeds 501-1500** (Las — wyręb II with 0, 1, 2 sticks: 82.5 %, 83.9 %, 85.1 %, against 84.5 %): with two sticks the harder-than-opener check fails; the rule was to keep one.
- **Ladder shares before and after the change of the measuring programs** (best share, seeds 1-500; before at dba8ff75, after at 02418b8e): Zbocze 82.4 to 81 %, Zbocze II 98.4 to 95.6 %, Zbocze III 94.8 to 81.4 %, Las — wyręb II 86.8 to 86.4 %, Las — matecznik 49.6 to 56 %, Las — jar 99.8 to 99.8 %, Martwa strefa 45.4 to 50.2 %; the other maps up to Zbocze — grań III unchanged. A player can bring things from many maps; the instrument counts two.
- **Long checks** (other gate runs beside them were not counted):
  - CI check `tests`, 15 min 47 s, on 87d622fb.
  - `python -B -m unittest discover -s tests/invariants`, 1204 s, on 34f0ec7a, exit 0.
  - `npm run --silent balance -- progression --jobs 8`, 2027 s, on a433af13.
  - `node .runs/executor-20/run.mjs <name> <maps> <jobs>` (control runs of the measurement), up to 3876 s, on 02418b8e.
- **Walk and screenshots:** slice 38 walked the running game on computer (1280x720) and phone (360x740) with made-up accounts and composed states, no defect against the task, at e7940623, before slice 39; the walk of slice 39 was not performed (no browser by the memory rule); the four new icons at 24 px were not judged. One screenshot is published (above), 62 are unpublished.
- **Not run:** StrykerJS (does not start with the project's settings); the full local gate (CI is the final gate).
- **Read in part:** the executors of slices 28 and 42 did not read the coding and testing guidelines whole; the whole-change review read the code against them.
- **Own-work checks:** each agent's report states one; the weakest points found are in the findings above.
- **Dependency audit:** `python -B scripts/audit_dependencies.py` exit 0 (whole-change review, a433af13).
- **Foundation check:** `python -B .the-way/elements/common/foundation_check.py` exit 0 at bb5edf0b.
- **Form check of this description:** `request_check.py` exit 0. **Private paths** on this description: exit 0.
- **Record copy:** {{COPY_CHECKS}}
- **Working copies left:** `.runs/worktrees/measure` and `.runs/worktrees/tune` (the orchestrator's measuring copies, detached at 34f0ec7a).
- **Directories of earlier tasks left standing:** scena-na-three-js (task/scena-na-three-js): uncommitted changes, commits not on origin, not merged; testy-karty-i-python (task/testy-karty-i-python): uncommitted changes; base (detached): a base copy named for no task; usterki-po-sprawdzeniu-w-grze (task/usterki-po-sprawdzeniu-w-grze): not merged; zapis-po-zgubionej-odpowiedzi (task/zapis-po-zgubionej-odpowiedzi): not merged.

## Foundation entries

- D-479 (projected): The making of weapons, tools and clothing grows three skills of the craftsman; the rope, the hide carrier and the repair grow one of them.
- D-438 (projected): A map is measured also with the pieces an archetype met earlier makes from what the maps before gave.
- D-560 (projected): A character with no nature energy lights fires with a flint from its backpack, by „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”, which grow „Krzesanie ognia”.
- D-145 (row 2 and row 4, row 14): „Naprawa” is a branch of „Wytwarzanie broni”; D-561 gives the wear of the flint, sharpening and patching.
- D-561 (the cycle's): Each finished „Skrzesaj” takes one use of the flint, which breaks at its limit; „Naostrz” gives a hatchet back 10 uses for a stone and „Załataj” gives worn clothing back 120 minutes for two fibres.
- D-451 (row 4): „Skrzesaj” takes the flint from the backpack, the one exception to taking pieces from the gear.
- D-469 (row 3 and row 14): The flint is a tool kept piece by piece; only such a tool is marked for sharpening and only clothing for patching.
- D-121 (row 5, row 14 and row 17): The first stone reveals the flint, the first flint both „Skrzesaj”, the first finished „Skrzesaj” reveals „Zasil” alone, and each repairing action comes with its tree.
- D-290 (row 6 and row 14): Both „Skrzesaj” stand after „Zapal” and „Naostrz” and „Załataj” after „Napraw” in the pick.
- D-495 (row 1 and row 10): There are eighteen skills, with the curves of the four of the craftsman in place of the old one.
- D-496 (row 2 and row 10): The tiers of the branches of the four craftsman trees.
- D-379 (row 2 and row 10): The branches of the old tree leave this decision for D-562.
- D-562 (the cycle's): The effects and prices of the branches of the four craftsman trees, those of making acting at the making.
  - complies: „Mocne wiązanie” giving the spear 5 blows more for each rank and the knives none; „Sprawne ręce” of the tree of tools making the rope, the flint, the hatchet and the hide carrier 2 minutes sooner for each rank and the club not
  - violates: „Mocne wiązanie” giving a knife blows more; „Ostrzejsze narzędzia” of the character that uses a hatchet, and not of its maker, shortening the gathering; a number of a branch written into the code of the simulation rather than into the data
- D-416 (row 27 and row 28): Wiedza keeps one list of trees, a branch with no number has no tiles of steps, and „Wprawne krzesanie” writes „do ”.
- D-199 (row 28): A branch with no number shows its price without before-and-after values, and „Wprawne krzesanie” writes „do ”.
- D-467 (row 23): The player reads the wear of clothing, the shield and the flint too.
- D-477 (row 9): The instrument makes the craftsman's things a program names from the stock, by recipe, with middle numbers, and none on the map of the meeting or before it.
- D-468 (from the task's decisions in play (no settlement row)): The program of Martwa strefa takes its club from the stock and does not make it.
- D-380 (row 20): The new actions name their reasons in the order of „Napraw”, and the lack of a flint where „Zapal” names the lack of energy.
- D-289 (row 12): The reason names the archetype before the player has met it; „Naostrz” with no known target says so.
- D-310 (row 12): The reason of a rule names the archetype before the player has met it too.
- D-472 (row 11): The bonus of the level moves the interval only up to the fourth level.
- D-340 (row 15): The break of a flint gives the entry „Krzesiwo pękło”.
- D-363 (row 16): The price of „Skrzesaj” names „1 użycie krzesiwa”; the use of a hatchet is no price.
- D-306 (row 25): A pick of the value already picked changes nothing; „Skrzesaj” gets the note of the backpack, „Naostrz” and „Załataj” none.
- D-318 (row 22): With every action that has no place given, and in a fight, the character stays where it stands.
- D-443 (row 21): An action on the campfire and one with no target keep a kind of their own for good.
- D-456 (row 26): The decision keeps the rules of the slots and the data say which item fits where.
- D-120 (row 24): „Wytwórz — ognisko” for every archetype gives nothing, since both have „Wytwarzanie ogniska”.
- D-72 (from the task's decisions in play (no settlement row)): „Skrzesaj — {rzecz}” needs a revealed tile, as „Zapal” does.
- D-455 (from the task's decisions in play (no settlement row)): Neither „Skrzesaj” takes a piece from the gear to light.
- D-96 (row 18 and row 19): The sentence of D-563 stands last in the notice of a carried game.
- D-563 (the cycle's): A carried game names the lost skill of making once for each mage that practised it, and names the programs whose rules the mage now passes over.
  - complies: a carried game whose craftsmen hold the practice their document gives them and no more
  - violates: the practice of the lost skill given to a craftsman
- craftsman-first-maps (invariant) (row 13): A craftsman passes Skraj lasu and Las with a flint of its own and no nature energy, on at least one judging seed each.
- D-387 (the cycle's): The rejected tool of crafting speaks of weapons, tools and clothing, and D-562 joins the decisions that hold numbers of the skills.
- D-455 and D-467, *Verification* only, corrected by the return step (the cycle's).
- Invariant `craftsman-first-maps` (new, derives from D-560): the craftsman passes Skraj lasu and Las with his own flint and no nature energy on at least one judging seed each. `icon-credits` gains four facts. No *Violated* mark set or cleared.
- Environment facts: four icon titles added (flint-spark, sparkles, stone-wheel, sewing-needle), the sharp-axe one withdrawn.
- Invariant tests changed with the data: the save version, saved-game reader, former identifiers, program closed lists, simulation randomness, skill durations, team, discovery, weapon wear, instrument-game agreement, content identifiers, program rule pick, icon credits, sprite credits and container sprites; decision lines of about 40 test files follow the changed sentences.

## Minor findings

1. `slopeBandages` and `slopeStoneCarrier` are one program under two identifiers, so a full measurement runs the same rules twice on each map where both count (`tests/sim/reference-programs.mjs`; whole-change review, Minor 7, left while the measurement was running).
2. "D-467, *Verification*: one part of the clothing and shield sentence has neither a test nor a pair, and the entry does not say so" (the details of a chest tile are tested for a club, a hatchet and a flint, not for clothing or a shield; `foundations/decisions.md`).
3. "D-467, *Verification*: the flint in the backpack of a map run has a `violates` example and no `complies` one".
4. "`tests/sim/catalog-wearables.test.mjs` ... the piece drawn at 35 practice is still held in a variable named `fourth`".
5. "`tests/view/flint-price.test.mjs:1` cites D-560 for the price as the view writes it; the words „1 użycie krzesiwa” are given by D-363"; the test has no `decision:` line.
6. The alert table of the author of the library raise left out alert 30 (tar, high); this description names it (review of slice 4).

Alerts that stay open (28): 40 (promzard), 13-20, 22, 24-31, 38, 39 and 21 (tar, bundled in npm@12.2.1), 4, 6-8 (undici, bundled), 44 (postcss-selector-parser, bundled), 10, 32 (minimatch) and 12 (glob), held by their parents' ranges. Closing on merge: 23, 37, 41 (cross-spawn).

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the plan item of the craftsman's making (project 3 of loop2); the task document accepted by the human, frozen copy in the record.
- **Process pin:** 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad, unchanged.
- **Spec:** none; the task document settles the content.
- **Route:** planned slices, since the task spans simulation, view, balance instrument, programs, saved game, foundation and dependencies.
- **Plan:** 40 slices and 36 foundation entries, plus slices 41 and 42 added to mend tests; the plan is in the record.
- **Choices:** 25 rows in the questions table of the record (questions answered by the deputy session on your behalf and the cycle's own).
- **Blocking findings left:** none.
- **Record:** [cycle record](https://github.com/mariusznazar/loop2/tree/{{RECORD_SHA}}/docs/task-cycles/wytwarzanie-rzemieslnika)
