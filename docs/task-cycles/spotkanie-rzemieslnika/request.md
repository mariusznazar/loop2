**State: ready** — the cap colour and three smaller points wait for your answer.

## What you will see

The game gets a second kind of character, the craftsman. Exploring the entrance tile of the map Zbocze in a run you lead yourself shows him: the game stops, the band says „Poznano: rzemieślnik.”, he stands beside the mage and runs off when you press „Wznów”. From then on a new character can be a craftsman. He has no nature energy, so his body row has three cards; spells he cannot do stay visible, greyed, with „robi to mag”; texts of fights and death start with „Rzemieślnik”. A saved game made before this change is not loaded (the game keeps it as the previous save).

![The stop at the meeting](https://github.com/mariusznazar/screenshots/blob/ea79dc3e52af29e37697a88c0931c23558592bc6/loop2/spotkanie-rzemieslnika/slice-22-meeting-plaques.png?raw=true)

![The craftsman beside the mage](https://github.com/mariusznazar/screenshots/blob/04279c97577749274d28185f0cb531ba6d314ffa/loop2/spotkanie-rzemieslnika/slice-23-craftsman-stands.png?raw=true)

![Choosing the archetype of a new character](https://github.com/mariusznazar/screenshots/blob/74b620fa5afe4d258736b0fde77b644118c0f259/loop2/spotkanie-rzemieslnika/choice-craftsman-desktop.png?raw=true)

![The craftsman after a death of cold](https://github.com/mariusznazar/screenshots/blob/74b620fa5afe4d258736b0fde77b644118c0f259/loop2/spotkanie-rzemieslnika/craftsman-fall-desktop.jpeg?raw=true)

![The cap: brown (now), green, dark brown](https://github.com/mariusznazar/screenshots/blob/fe4d4bc5030be101621937633177497f31a81320/loop2/spotkanie-rzemieslnika/cap-brown-green-dark.png?raw=true)

### Underneath

The save format changes (version 25), the decisions of the product record how the craftsman enters the game, and two kinds of scripts get their rules.

## For you to decide

### Needed from you

none

### Fix or let through

1. From afar the craftsman’s brown cap reads as a bald head; every player who meets him sees it (last picture above: top row brown, middle green, bottom dark brown). Changing the colour now costs one short round with a review, and going back costs the same; a task of its own costs a later session; merging as it is costs nothing today and the colour can be changed later the same way. I recommend green, since it reads best as a cap. Weak point: it is the same green as his tunic, so cap and body merge into one colour. Green, dark brown, keep brown, or make a task of it?
2. Some cases were never seen in a running game: how long the craftsman’s fall takes; the meeting with the system’s reduced motion on; that the icon is gone from the tile in the next run of Zbocze; the rows of a fight of a craftsman; the greyed „Tłuk” and „Napraw” and the corrected action list; the body cards after their last fix; touch, Firefox and Edge. If one is wrong, a player finds it first. Checking them now costs a session with a browser and a round of review; a task costs a later session; merging leaves them covered by automated tests only, or not at all for the timing and the reduced motion. I recommend letting it through, since the meeting, the choice and the death were walked. Weak point: reduced motion was changed and nobody has seen it. Check now, make a task, or let it through?
   The check by hand:
   1. Play with a new account until Zbocze opens, turn on reduced motion in the system, start a run you lead yourself and explore its entrance.
   2. The craftsman should stand beside the mage, not apart from where the mage is drawn.
   3. Press „Wznów”, end the run, start Zbocze again: the entrance tile should carry no craftsman icon.
3. On a computer the health card of a craftsman is 4 pixels wider than the two beside it. A player can see it only by comparing closely. Fixing costs a short round with a review; a task, a later session; merging, nothing. I recommend letting it through. Weak point: it stays until somebody touches that row. Fix now, make a task, or let it through?
4. The review of the whole change did not index the product’s decisions: it read 6 of the changed or related ones whole and the others only as changed lines. A contradiction with a decision the change does not touch could have been missed. Having them read now costs one more review session; a task, a later one; merging accepts the risk. I recommend letting it through, since the build, 5630 tests and the foundation check pass. Weak point: tests do not check what decisions say. Read them now, make a task, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. The 24 unchanged body frames of the bought-free pack Pixel Crawler are now in the public repository. That is your decision of 2026-12-22, passed on by the day advisor. The pack’s terms say nothing about handing its pictures on, and the history of a public repository keeps them.
6. One exception to the process was decided by the day advisor on your behalf, not by you: after the one allowed fix, the review still found one outdated sentence in a code comment; instead of opening a blocked request, it was corrected and confirmed once more.
7. Choices the task left open: the craftsman’s icon is an anvil; his work frames are the first six of the pack’s gathering sheet; his fall takes 1.28 s; where several archetypes can do an action yours cannot, the first one is named; several archetypes met at once would share one sentence; the first known archetype is picked for a new character.
8. New or changed rule of the product: The scripts `.mjs` directly in `scripts/` are one kind of code, with `scripts/measure-passwords.mjs` as the file to follow. It carries an example pair of what complies and what violates, listed under Foundation entries.
9. New or changed rule of the product: The Python scripts in `scripts/` are one kind of code, with `scripts/test.py` as the file to follow. It carries an example pair of what complies and what violates, listed under Foundation entries.
10. New or changed rule of the product: The deferral of exemplars for building, deployment and entry points no longer covers `scripts/`. It carries an example pair of what complies and what violates, listed under Foundation entries.
11. New or changed rule of the product: The hand-drawn outfit and the unchanged body strips of the pack are both in the repository, and a script run before the commit joins them. It carries an example pair of what complies and what violates, listed under Foundation entries.
12. New or changed rule of the product: The craftsman is the pack's base character with an outfit drawn by hand, joined before the game takes it; a figure of a character comes from the idle sheet of its archetype. It carries an example pair of what complies and what violates, listed under Foundation entries.
13. New or changed rule of the product: The build tools join the craftsman's sprite files with the skill's picture code, so they may depend on agent-workflow.
14. New or changed rule of the product: The scene draws a character in the frames of its archetype, and what the decisions say of the mage's figure holds for every archetype. It carries an example pair of what complies and what violates, listed under Foundation entries.
15. New or changed rule of the product: For a character without nature energy „Energia natury poniżej” never holds, and it stays in its repertoire. It carries an example pair of what complies and what violates, listed under Foundation entries.
16. New or changed rule of the product: The cell „Energia natury” stands only for a character whose archetype has that energy. It carries an example pair of what complies and what violates, listed under Foundation entries.
17. New or changed rule of the product: Outside a map run the editor offers what any known archetype can do. It carries an example pair of what complies and what violates, listed under Foundation entries.
18. New or changed rule of the product: In a map run what the archetype does not teach stands greyed with „robi to {archetyp}”, before every other reason. It carries an example pair of what complies and what violates, listed under Foundation entries.
19. New or changed rule of the product: The band and the chronicle say „Poznano: {archetyp}.” at a meeting, between the two sentences of other discoveries.
20. New or changed rule of the product: The mage is known from the start; another archetype is met where exploring reveals its tile, and can be picked from then on. It carries an example pair of what complies and what violates, listed under Foundation entries.
21. New or changed rule of the product: An archetype whose work a wall asks for is met on a map before that wall. It carries an example pair of what complies and what violates, listed under Foundation entries.
22. New or changed rule of the product: The mage is in the Understanding from the start, other archetypes are discovered; what reveals one stands in the data of its map.
23. New or changed rule of the product: Archetypes keep the order of discovery but have no count for the screen Wiedza. It carries an example pair of what complies and what violates, listed under Foundation entries.
24. New or changed rule of the product: The rule on the order covers six lists, archetypes included.
25. New or changed rule of the product: The tile shows the archetype's icon in the map run of the meeting only, also after a load. It carries an example pair of what complies and what violates, listed under Foundation entries.
26. New or changed rule of the product: At the meeting the icon comes out on a plaque and the figure already stands beside the character; the frames of a death are those of each archetype's sheet. It carries an example pair of what complies and what violates, listed under Foundation entries.
27. New or changed rule of the product: The met figure stands beside the character, face to face, and at „Wznów” runs off to the right edge. It carries an example pair of what complies and what violates, listed under Foundation entries.
28. New or changed rule of the product: With more than one archetype known the player picks one by cells with icon and name, the first picked at the start. It carries an example pair of what complies and what violates, listed under Foundation entries.
29. New or changed rule of the product: No harder version of a map carries the figure of an archetype.
30. Checks that hold the product’s rules changed: the rule that the screen code may not spell an archetype’s word, and the rule on the order of what was discovered, now cover archetypes; two new checks for the scripts are recorded as not yet met; the saved-game, icon and sprite tables follow the new content.

## Cost

About 6 and a half hours. 41 agent runs; tokens, mostly read from cache: haiku 181 million, sonnet 112 million, opus 48 million. Review rounds: 8, of which 4 with a fix. The table of stages is in the record (link under Course of the cycle).

## How to merge

Merge with a merge commit, keeping the commits, so that the link to the record survives. The foundation has waited for a review through 115 merges since the tag of its last review; the review is the skill `the-way-review-foundation`, started in a session in this repository; your backlog already holds it as the line „Przegląd fundamentu loop2”. Nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czekają kolor czapki i trzy mniejsze sprawy.

## Co zobaczysz

W grze pojawia się drugi rodzaj postaci: rzemieślnik. Gdy w prowadzonej przez siebie wyprawie odkryjesz wejściowy kafelek mapy Zbocze, gra staje, pasek mówi „Poznano: rzemieślnik.”, rzemieślnik stoi obok maga, a po „Wznów” odbiega. Od tej chwili nowa postać może być rzemieślnikiem. Nie ma energii natury, więc jego wiersz ciała ma trzy karty; czary, których nie umie, są widoczne, wyszarzone, z „robi to mag”; teksty walki i śmierci zaczynają się od „Rzemieślnik”. Zapis gry sprzed tej zmiany nie zostanie wczytany (gra trzyma go jako poprzedni zapis).

### Pod spodem

Zmienia się format zapisu (wersja 25), decyzje produktu opisują, jak rzemieślnik wchodzi do gry, a dwa rodzaje skryptów dostają swoje reguły.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Brązowa czapka rzemieślnika czyta się z daleka jak łysina; zobaczy to każdy gracz (ostatni obrazek wyżej: góra brązowa, środek zielona, dół ciemnobrązowa). Zmiana koloru teraz to jedna krótka runda z przeglądem, powrót kosztuje tyle samo; osobne zadanie to późniejsza sesja; scalenie bez zmian nic dziś nie kosztuje, a kolor można zmienić później. Rekomenduję zieloną, bo najlepiej czyta się jako czapka. Słaby punkt: to ten sam zielony co tunika. Zielona, ciemnobrązowa, zostaje brązowa czy osobne zadanie?
2. Kilku rzeczy nikt nie widział w działającej grze: czasu upadku rzemieślnika; spotkania przy ograniczonym ruchu w systemie; tego, że w następnej wyprawie na Zbocze ikona znika z kafelka; wierszy walki rzemieślnika; wyszarzonych „Tłuk” i „Napraw” oraz poprawionej listy akcji; kart ciała po ostatniej poprawce; dotyku, Firefoksa i Edge. Jeśli coś z tego jest złe, pierwszy zobaczy to gracz. Sprawdzenie teraz to sesja z przeglądarką i runda przeglądu; zadanie to późniejsza sesja; scalenie zostawia je pod samymi testami, a czas upadku i ograniczony ruch bez sprawdzenia. Rekomenduję przepuścić, bo spotkanie, wybór i śmierć były przejrzane. Słaby punkt: obsługa ograniczonego ruchu była zmieniana i nikt jej nie widział. Sprawdzić teraz, zadanie czy przepuścić?
   Sprawdzenie ręczne:
   1. Na nowym koncie dojdź do otwarcia Zbocza, włącz w systemie ograniczony ruch, zacznij prowadzoną przez siebie wyprawę i odkryj wejście.
   2. Rzemieślnik powinien stać tuż obok maga.
   3. Naciśnij „Wznów”, zakończ wyprawę i zacznij Zbocze jeszcze raz: na kafelku wejścia nie powinno być ikony rzemieślnika.
3. Na komputerze karta zdrowia rzemieślnika jest o 4 piksele szersza od dwóch obok. Widać to tylko przy porównaniu. Poprawka to krótka runda z przeglądem; zadanie to późniejsza sesja; scalenie nic nie kosztuje. Rekomenduję przepuścić. Słaby punkt: zostanie, aż ktoś ruszy ten wiersz. Poprawić, zadanie czy przepuścić?
4. Przegląd całości nie zrobił spisu decyzji produktu: 6 zmienionych lub powiązanych przeczytał w całości, resztę tylko jako zmienione linie. Mógł przeoczyć sprzeczność z decyzją, której zmiana nie dotyka. Doczytanie teraz to jeszcze jedna sesja przeglądu; zadanie to późniejsza; scalenie przyjmuje to ryzyko. Rekomenduję przepuścić, bo budowanie, 5630 testów i sprawdzenie dokumentów przechodzą. Słaby punkt: testy nie sprawdzają treści decyzji. Doczytać, zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

5. 24 niezmienione klatki ciała z paczki Pixel Crawler są teraz w publicznym repozytorium. To Twoja decyzja z 2026-12-22, przekazana przez doradcę dnia. Warunki paczki nic nie mówią o przekazywaniu jej obrazków, a historia publicznego repozytorium je zachowa.
6. Jeden wyjątek od procesu rozstrzygnął doradca dnia w Twoim imieniu, nie Ty: po jednej dozwolonej poprawce przegląd znalazł jeszcze nieaktualne zdanie w komentarzu; zamiast zablokowanej prośby zostało poprawione i potwierdzone jeszcze raz.
7. Wybory, których zadanie nie rozstrzygało: ikoną rzemieślnika jest kowadło; klatki pracy to pierwszych sześć z arkusza zbierania w paczce; upadek trwa 1,28 s; gdy akcję umie kilka archetypów, a Twój nie, nazwany jest pierwszy; kilka archetypów poznanych naraz dostałoby jedno zdanie; dla nowej postaci wybrany jest na start pierwszy znany.
8. Nowy lub zmieniony zapis produktu: Pliki `.mjs` leżące wprost w `scripts/` to jeden rodzaj kodu, z plikiem-wzorcem `scripts/measure-passwords.mjs`. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
9. Nowy lub zmieniony zapis produktu: Skrypty w Pythonie w `scripts/` to jeden rodzaj kodu, z plikiem-wzorcem `scripts/test.py`. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
10. Nowy lub zmieniony zapis produktu: Odłożenie wzorców budowania, wdrożenia i punktów uruchomienia nie obejmuje już `scripts/`. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
11. Nowy lub zmieniony zapis produktu: Narysowany strój i niezmienione paski ciała z paczki leżą w repozytorium, a skrypt uruchamiany przed commitem je skleja. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
12. Nowy lub zmieniony zapis produktu: Rzemieślnik to postać bazowa z paczki z ręcznie narysowanym strojem, sklejona, zanim weźmie ją gra; figura postaci pochodzi z arkusza stania jej archetypu. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
13. Nowy lub zmieniony zapis produktu: Narzędzia budowania sklejają obrazki rzemieślnika kodem skilla, więc mogą zależeć od agent-workflow.
14. Nowy lub zmieniony zapis produktu: Scena rysuje postać klatkami jej archetypu, a to, co decyzje mówią o figurze maga, dotyczy każdego archetypu. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
15. Nowy lub zmieniony zapis produktu: U postaci bez energii natury warunek „Energia natury poniżej” nigdy nie jest spełniony, a zostaje w repertuarze. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
16. Nowy lub zmieniony zapis produktu: Komórka „Energia natury” stoi tylko u postaci, której archetyp ma tę energię. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
17. Nowy lub zmieniony zapis produktu: Poza przejściem edytor proponuje to, co umie którykolwiek znany archetyp. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
18. Nowy lub zmieniony zapis produktu: W przejściu to, czego archetyp nie uczy, stoi wyszarzone z „robi to {archetyp}”, przed każdym innym powodem. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
19. Nowy lub zmieniony zapis produktu: Pasek i kronika mówią przy spotkaniu „Poznano: {archetyp}.”, między dwoma zdaniami o innych odkryciach.
20. Nowy lub zmieniony zapis produktu: Mag jest znany od początku, inny archetyp poznaje się, gdy odsłoni się jego kafelek, i od tej chwili można go wybrać. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
21. Nowy lub zmieniony zapis produktu: Archetyp, o którego wyrób pyta ściana, spotyka się na mapie przed tą ścianą. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
22. Nowy lub zmieniony zapis produktu: Mag jest w Zrozumieniu od początku, inne archetypy się odkrywa; to, co odsłania archetyp, stoi w danych jego mapy.
23. Nowy lub zmieniony zapis produktu: Archetypy trzymają kolejność poznania, ale nie mają licznika dla ekranu Wiedza. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
24. Nowy lub zmieniony zapis produktu: Reguła o kolejności obejmuje sześć list, z archetypami.
25. Nowy lub zmieniony zapis produktu: Kafelek pokazuje ikonę archetypu tylko w przejściu, w którym go poznano, także po wczytaniu. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
26. Nowy lub zmieniony zapis produktu: Przy spotkaniu ikona wychodzi na plakietce, a figura już stoi obok postaci; klatki śmierci są z arkusza danego archetypu. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
27. Nowy lub zmieniony zapis produktu: Spotkana figura stoi obok postaci, zwrócona do niej, a po „Wznów” odbiega do prawej krawędzi. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
28. Nowy lub zmieniony zapis produktu: Gdy gracz zna więcej niż jeden archetyp, wybiera go polem z ikoną i nazwą, a na start wybrany jest pierwszy. Ma parę przykładów (co jest zgodne, co łamie), wypisaną w części Foundation entries.
29. Nowy lub zmieniony zapis produktu: Żadna trudniejsza wersja mapy nie przenosi figurki archetypu.
30. Zmieniły się testy pilnujące reguł produktu: zakaz wpisywania w kodzie ekranu słowa archetypu i reguła o kolejności odkryć obejmują teraz archetypy; dwa nowe testy skryptów są zapisane jako jeszcze niespełnione; tabele zapisu, ikon i obrazków idą za nową treścią.

## Koszt

Około 6,5 godziny. 41 uruchomień agentów; tokeny, w większości z pamięci podręcznej: haiku 181 mln, sonnet 112 mln, opus 48 mln. Rund przeglądu: 8, z czego 4 z poprawką. Tabela etapów jest w zapisie cyklu (link w Course of the cycle).

## Jak scalić

Scal zwykłym commitem scalającym, z zachowaniem commitów, żeby link do zapisu przetrwał. Dokumenty podstawowe czekają na przegląd przez 115 scaleń od ostatniego tagu; przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium; masz go już w zadaniach jako „Przegląd fundamentu loop2”. Nic tutaj na niego nie czeka.

</details>

## Technical changes

Each item: what it concerns, then the places.

- The craftsman's data, icon (`anvil`, credited) and four sprite sheets joined by `scripts/craftsman-sprites.mjs` from a hand-drawn outfit and the pack's body strips.
- One change of the save shape, version 25: known archetypes, whether a map run has nature energy, the met figure (`src/browser/sim/saved-game.ts`); the load refuses an Understanding with no archetype and a character of an unknown one. This is a trust boundary; its slices had their own reviews.
- The action pick, texts, body row, discovery band, tile icon, scene figure and the choice on „+ nowa postać” (`src/browser/view/`).
- Two new kinds of code for `scripts/`, with guidelines and invariant tests marked violated.
- Fixes after reviews: the action pick (`290d27cd`), small points (`2920304c`, `c92969e3`), the body row (`973b8a3e`), comments (`453adf54`), the return step (`c908292a`, `01c62c42`, `3ad09c9a`, `0e211f32`). `01c62c42` adds five tests to the mutation run's list, without which the gate would have failed.

## Checks

The final gate is the CI run on the last head; its result is added here when it ends.

- Before the push, on this computer: build and all Node tests of `tests/`, `tests/sim/`, `tests/view/`, `tests/balance/` at `453adf54`, exit 0, 5630 passed. Not the full gate: docker, invariant and quality tests were run only one by one by agents.
- `foundation_check.py` at `0e211f32`: exit 0, 0 errors, no listed line.
- No gate on the base: the tree of the base equals that of PR 230's head, whose CI passed; no failing test taken from it.
- Not run: full `progression` measurement (no change needs one), the mutation tool to a result.
- Own-work checks: each agent's report names the requirement it checked.
- Screenshots: `mariusznazar/screenshots`; the branch `loop2-spotkanie-slice-23` holds images of one step and must stay for their links.
- Directories of earlier tasks kept: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (a base copy inside it).
- Agents first edited files of the main checkout by a wrong path in several slices; each reverted, the main checkout is clean.
- Review reminder script: tag `foundation-review/2026-11-13`, merges 115, threshold 60.

## Foundation entries

The environment fact `game-icons-anvil-title` (the title of the anvil icon) and the glossary's „rung” also changed.

- D-537, new — The scripts `.mjs` directly in `scripts/` are one kind of code, with `scripts/measure-passwords.mjs` as the file to follow. (the cycle's)
  - complies: node-script guidelines that name the exemplar, list each `.mjs` file directly in `scripts/` with its status and with whether it is a command or a module, and draw the boundary of the kind; a new script that joins sprite files, standing in that table and written after the frame of the exemplar
  - violates: a second exemplar for the kind; a `.mjs` file added directly in `scripts/` with no row in the table of the kind; a kind of its own for the scripts that build the application
- D-538, new — The Python scripts in `scripts/` are one kind of code, with `scripts/test.py` as the file to follow. (the cycle's)
  - complies: python-script guidelines that name the exemplar, list each Python script in `scripts/` with its status and with whether it is a command or a module, and draw the boundary of the kind; a new command in Python that refuses an unknown argument with a sentence saying what is wrong and no line of its usage
  - violates: a second exemplar for the kind; a Python script added in `scripts/` with no row in the table of the kind; the guidelines of the kind asking for a line of the usage that the exemplar does not write
- D-28 — The deferral of exemplars for building, deployment and entry points no longer covers `scripts/`. (the cycle's)
  - complies: general and kind guidelines follow the pinned templates, retain the stated deferrals, give the scripts of `scripts/` their two kinds and direct test authors to the testing guidelines, with no transitional per-file no-regression invariant beside the full-compliance source invariants
  - violates: a script of `scripts/` left with no kind because building, deployment and entry points are deferred
- node-script-rules, new, violated — An import of a `.mjs` script does nothing; an unknown argument is refused with code 2 and a `usage:` line; nothing in the copy changes. (row 18)
- python-script-rules, new, violated — The same for Python scripts, with any message in place of the `usage:` line. (row 19)
- D-539, new — The hand-drawn outfit and the unchanged body strips of the pack are both in the repository, and a script run before the commit joins them. (the cycle's)
  - complies: the outfit layers of the craftsman and the strips of its body committed in `assets/sprite-sources/craftsman/` with the finished files in `assets/sprites/`; `README.md` saying whose the strips are, how they are cut and how the script is run
  - violates: a strip of the body or an outfit layer in `assets/sprites/`, from which the build copies every picture; the script run by the build of the application; a second reader of PNG files written for the script, or a library installed for it
- D-271 — The craftsman is the pack's base character with an outfit drawn by hand, joined before the game takes it; a figure of a character comes from the idle sheet of its archetype. (the cycle's)
  - complies: the mage of the scene drawn from a sprite file made from the pack's mage; the craftsman of the scene drawn from sprite files that hold the pack's base character and its outfit already joined, each frame moved so that its feet stand on the line the mage's stand on
  - violates: a picture drawn from a pack other than the four named, or an outfit drawn over no figure of a pack; the craftsman drawn by the game as a body with a layer of clothing over it; a frame of the craftsman standing above or below the mage's line of feet; an outfit in a colour no picture of a pack holds; the hooded figure of loop as the mage of the scene
- part map, build-tools — The build tools join the craftsman's sprite files with the skill's picture code, so they may depend on agent-workflow. (the cycle's)
- D-540, new — The scene draws a character in the frames of its archetype, and what the decisions say of the mage's figure holds for every archetype. (the cycle's)
  - complies: a craftsman that goes to the bush for „Zbierz — Jagoda” at the walk of the mage, bends there in the frames of its own sheet and has the badge of its action over its head; a craftsman in the picture band of Siedziba standing in the frames of its own idle sheet; the sheets of a new archetype named in the data, with no change of the code of the scene
  - violates: a craftsman drawn in a sheet of the mage at its death; a craftsman with no badge over its head because the decision on the badge speaks of the mage; the file of the craftsman's sheet named in the code of the browser view
- D-213 — A saved game that knows no archetype is refused, as one the game cannot go on with; one with the craftsman alone loads. (row 20)
- D-175 — For a character without nature energy „Energia natury poniżej” never holds, and it stays in its repertoire. (the cycle's)
  - complies: a craftsman with „Energia natury poniżej 30 → Zjedz — Jagoda” at the top of its program never eating by that rule, also where a saved program holds the number 101
  - violates: the condition „Energia natury poniżej” read against a number its map run happens to hold; a rule with that condition passed over as a rule outside the repertoire
- D-178 — The cell „Energia natury” stands only for a character whose archetype has that energy. (the cycle's)
  - complies: an archetype added to the data with no nature energy, whose characters have a body row of three values with no change of the code of the row
  - violates: „Energia natury 0” or „Energia natury 100” in the body row of a craftsman; the cell left out where the number of the energy is zero, or by the name of an archetype in the code
- D-337, D-311, D-450 — The body row has a card for each value the character has, and no fixed four. (row 10)
- D-196 — Outside a map run the editor offers what any known archetype can do. (the cycle's)
  - complies: „Otul” offered in Programy outside a map run where the Understanding holds the mage and the craftsman, though the program is meant for a craftsman
  - violates: the copy editor of an ended map run turning to the offer outside a map run; an action offered outside a map run whose character skill no archetype in the Understanding predisposes; a switch in the editor that says for which archetype the program is written
- D-310, *Verification* of D-120 — A rule whose action the archetype does not teach says „robi to {archetyp}”, right after „jeszcze nieodkryte”. (row 13)
- D-289 — In a map run what the archetype does not teach stands greyed with „robi to {archetyp}”, before every other reason. (the cycle's)
  - complies: „Otul” greyed with „robi to mag” in the map run of a craftsman on a map that suppresses its skill too; the same „Otul” open in the pick outside a map run
  - violates: the spells of the mage missing from the pick in the map run of a craftsman; „Wytwórz” greyed whole though the craftsman makes a torch; „robi to mag żywiołów”, the name of the archetype in place of its word
- D-334, D-368, D-344, D-147 — The words of a death begin with the word of the archetype that died; the mage's stay as they were. (row 16)
- content-identifiers — The code of the view may not hold an archetype's word either, also with a capital letter. (row 15)
- D-122, D-345 — The band and the chronicle say „Poznano: {archetyp}.” at a meeting, between the two sentences of other discoveries. (the cycle's)
- D-541, new — The mage is known from the start; another archetype is met where exploring reveals its tile, and can be picked from then on. (the cycle's)
  - complies: a further archetype met through the data of a map that place its figure, with no change of the code that reads the discovery; the craftsman free to pick for every later character of the account, whichever character met it
  - violates: an archetype that enters the Understanding at the completion of a map or with the entry on it; the craftsman met in a map run of an earning loop or in a judging, which discover nothing (D-249); an archetype offered at the creation of a character that the Understanding does not hold
- D-542, new — An archetype whose work a wall asks for is met on a map before that wall. (the cycle's)
  - complies: the craftsman moved from Zbocze to „Las — głębiej”, whose row stands before that of Zbocze — grań too; a rung of Zbocze that takes the rest of its map from Zbocze and leaves its figure out
  - violates: the craftsman met on Zbocze — grań, on the rung after it or at the end of the mage's way; a new archetype whose work a wall asks for, met on a map whose row stands after that wall
- D-118, D-128 — The mage is in the Understanding from the start, other archetypes are discovered; what reveals one stands in the data of its map. (the cycle's)
- D-531 — Archetypes keep the order of discovery but have no count for the screen Wiedza. (the cycle's)
  - violates: a sixth count, of the archetypes, in the game state; a dot at a tab of the screen after the meeting of an archetype alone
- understanding-order — The rule on the order covers six lists, archetypes included. (the cycle's)
- glossary, Understanding — The Understanding records archetypes too and holds the mage from the start. (projected)
- D-543, new — The tile shows the archetype's icon in the map run of the meeting only, also after a load. (the cycle's)
  - complies: the icon of the craftsman after the icons of the items on its tile, in `text-strong` and never dimmed
  - violates: a pixel picture of the craftsman on the tile; the icon standing on the tile of the entrance of Zbocze in every later map run; the icon gone from the tile after a reload in the map run of the meeting; a mark on a tile not yet revealed that tells where the craftsman stands
- D-322 — At the meeting the icon comes out on a plaque and the figure already stands beside the character; the frames of a death are those of each archetype's sheet. (the cycle's)
  - violates: a craftsman that runs in at the stop of its meeting, or a meeting that shows its plaque alone
- D-316 — The met figure stands beside the character, face to face, and at „Wznów” runs off to the right edge. (the cycle's)
  - complies: the craftsman of a meeting at its place beside the mage that has not begun to walk to its next action
  - violates: the craftsman of a meeting left in the scene after „Wznów”, or standing at the place the next action leads the mage to while the mage still stands elsewhere
- D-52 — With more than one archetype known the player picks one by cells with icon and name, the first picked at the start. (the cycle's)
  - complies: a loaded game whose Understanding names the craftsman first showing the craftsman first and picked
  - violates: the archetypes in the order of the data in place of the order of their discovery; a list that unfolds at a click in place of the cells; the pick shown with one cell where the Understanding holds one archetype
- D-464 — No harder version of a map carries the figure of an archetype. (the cycle's)

Changed invariant tests: `content-identifiers`, `understanding-order`, `save-version` cases, icon and sprite credit tables; new, marked violated: `node-script-rules`, `python-script-rules`.

## Minor findings

What the reviews noted as small and was left, in the reviewers' words. It breaks nothing; the health card is item 3 above.

**From the review of the whole change** (of its 18, the fixes and the return step closed 1, 4, 8, 16, 17 and 18, left out here):

Own:

2. `src/browser/view/scene-memory.ts:173`, `figureEffectsAfter`: `sceneDrawing(lastState)` is built again at every new state while the scene goes on, only to learn whether the previous state was a meeting. Testing that first avoids it.
3. `prefersReducedMotion` stands twice: `src/browser/view/scene.tsx:649` and `game-view.ts:163`.
5. `src/browser/sim/judging.ts`: no test holds that a judged run gets the archetype's `hasNatureEnergy`. My judging probe gave the same twelve results in all four variants, so it proves nothing either way.

Carried from the slice reviews and still standing at the head:

6. Slice 3: which work frames were chosen has no reason in the foundation (row 9 of *Settlements to record*); D-271 names no frames.
7. Slice 4: `tests/sim/archetypes.test.mjs:9,16`: the decision quotations do not carry the values expected („mag”, „Rzemieślnik”).
9. Slice 4: no test holds the frame counts and sizes of the craftsman in `SCENE_MAGES`.
10. Slice 4: the icon check stands twice, in `tests/sim/archetypes.test.mjs` and `tests/view/icons.test.mjs:570`.
11. Slice 10: D-128 and the field `revealedBy` in `src/browser/sim/data/archetypes.ts` can be read against each other.
12. Slice 10: two of its four unprotected behaviours still are. Against `archetype-meeting.test.mjs` alone the mutations "share the caller's figure instead of copying it" (`newMapRun`) and "do not compare the archetype" (`sameRevelation`) survive. The other two are now killed. With two archetypes the second changes nothing a player sees; a third would need it.
13. Slice 11: `tests/sim/previous-programs.test.mjs:398-405`: `knowledgeSeen` has a sixth key, `archetypes`, which the game does not write.
14. Slice 11: `tests/sim/saved-game-archetypes.test.mjs:52,97,112`: D-206 is quoted over cases it does not rule.
15. Slice 11: some cases of that file repeat cases of `saved-game.test.mjs`.

**From the review of its fix:**

1. `src/browser/run-screen.css:949`: the three cards are not quite equal on the computer; health is 4 px wider, since the first pair also holds a gap. The styleguide (line 1707) says "po równo". The rule before this fix gave the same widths. `flex: 2 1 var(--space-s)` makes them equal.
2. No test holds the class `three` or its rule; the header of `body-row-archetype.test.mjs` leaves the layout to the browser.
3. `tests/view/archetype-picks.test.mjs`: the comments of the three new tests begin "Finding N of the review", a history `guidelines/coding.md` ("Comments") keeps out of comments.

**From the confirmation** (the wrong source it named was corrected by the return step):

1. The same docstring has one line far longer than those round it ("action of a skill the map of the map run suppresses…").

The other Minor findings stand as `review-whole-fix-report.md` lists them; this commit touches none of them.

**From the review of the return step:**

1. `src/browser/run-screen.css:1306-1310` ("stands on its first frame, a bend, where the frames are left out") and `guidelines/styleguide-browser-view.md:1704` ("pierwsza klatka to pełne schylenie. Powód: na niej mag stoi pod ograniczeniem ruchu"). Read for every archetype, as D-540 has it, they are false for the craftsman: its first bend frame is standing (figure rows 34-63, as in its idle frame 1; the mage's first bend frame is 36-63 against 32-63). D-271, *Rationale*, accepts this. The report's "Changed only the one that was false for the craftsman" is therefore not right. Minor because both sentences name the mage, for which they hold; a line on the craftsman would keep a later author from reordering its frames against row 9 of the settlements.
2. `src/browser/view/body-row-cells.tsx:3`: the edited comment line is 165 characters long; the block around it wraps at about 110. Prettier does not wrap comments.
3. `src/browser/sim/game.ts:331-332`, docstring of `createCharacter`: "the one a new character makes where none is given" does not read; `CREATED_ARCHETYPE` is meant.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the meeting of the craftsman, plan item `spotkanie-rzemieslnika` of the plan of project 3; the frozen task of 2026-12-22.
- **Process pin:** `52807c1de54ade1e5e255c543d21555fb4b7aa81`, not moved.
- **Spec:** written, for where the sprite inputs lie and how the script reads PNG; reviewed, PASS.
- **Route:** planned slices, the work spanning data, simulation, save, view, assets, scripts and foundation.
- **Plan:** 25 slices and one added for the body strips.
- **Choices:** the questions table of the record, Q1–Q22.
- **Blocking findings left:** none.
- **Record:** linked after its commit.
