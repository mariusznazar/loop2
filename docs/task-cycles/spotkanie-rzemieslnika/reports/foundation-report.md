# Report: the foundation step of spotkanie-rzemieslnika

**Status:** done with concerns — every row of this step is written. The concern is the time limit chosen for rows 4 and 5.

## Commits and files

- `7c35b341` — the part map (row 8)
- `550c2b37` — the decisions, invariants, the glossary term and the moved test quotations
- `1017f479` — one sentence of the *Rationale* of D-128 moved to its end
- `102c5ba2` — the *Rationale* of D-195 and of D-534, changed outside this step's rows on the orchestrator's word

Against the base 6dfcbd7e (added / removed): `foundations/decisions.md` 257 / 139, `foundations/invariants.md` 22 / 3, `foundations/glossary.md` 3 / 2, `foundations/part_map.md` 2 / 2, and 20 test files with 54 / 54 lines, each a `decision:` line: `tests/sim/` data, discovery, encounters, knowledge-seen, repertoire, rule-signs, skills, suppression-reasons; `tests/view/` body-row-cells, body-row-clothing, body-row-explanation, body-row, character-screen, knowledge-lines, now-lines, program-editor, program-panel, run-screen-phone-look, world-area, world-goods-look (each `.test.mjs`).

## Entries, with their meaning

| Row | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| 1 | D-537, new | the cycle's | The scripts `.mjs` directly in `scripts/` are one kind of code, with `scripts/measure-passwords.mjs` as the file to follow. | Pliki `.mjs` leżące wprost w `scripts/` to jeden rodzaj kodu, z plikiem-wzorcem `scripts/measure-passwords.mjs`. |
| 2 | D-538, new | the cycle's | The Python scripts in `scripts/` are one kind of code, with `scripts/test.py` as the file to follow. | Skrypty w Pythonie w `scripts/` to jeden rodzaj kodu, z plikiem-wzorcem `scripts/test.py`. |
| 3 | D-28 | the cycle's | The deferral of exemplars for building, deployment and entry points no longer covers `scripts/`. | Odłożenie wzorców budowania, wdrożenia i punktów uruchomienia nie obejmuje już `scripts/`. |
| 4 | `node-script-rules`, new, violated | row 18 | An import of a `.mjs` script does nothing; an unknown argument is refused with code 2 and a `usage:` line; nothing in the copy changes. | Import skryptu `.mjs` nic nie robi, nieznany argument kończy się kodem 2 i linią `usage:`, a kopia zostaje bez zmian. |
| 5 | `python-script-rules`, new, violated | row 19 | The same for Python scripts, with any message in place of the `usage:` line. | To samo dla skryptów w Pythonie, z dowolnym komunikatem zamiast linii `usage:`. |
| 6 | D-539, new | the cycle's | The hand-drawn outfit is in the repository, the body strips of the pack never are, and a script run before the commit joins them. | Narysowany strój leży w repozytorium, paski ciała z paczki nigdy, a skrypt uruchamiany przed commitem je skleja. |
| 7 | D-271 | the cycle's | The craftsman is the pack's base character with an outfit drawn by hand, joined before the game takes it; a figure of a character comes from the idle sheet of its archetype. | Rzemieślnik to postać bazowa z paczki z ręcznie narysowanym strojem, sklejona, zanim weźmie ją gra; figura postaci pochodzi z arkusza stania jej archetypu. |
| 8 | part map, `build-tools` | the cycle's | The build tools join the craftsman's sprite files with the skill's picture code, so they may depend on agent-workflow. | Narzędzia budowania sklejają obrazki rzemieślnika kodem skilla, więc mogą zależeć od agent-workflow. |
| 15 | D-540, new | the cycle's | The scene draws a character in the frames of its archetype, and what the decisions say of the mage's figure holds for every archetype. | Scena rysuje postać klatkami jej archetypu, a to, co decyzje mówią o figurze maga, dotyczy każdego archetypu. |
| 17 | D-213 | row 20 | A saved game that knows no archetype is refused, as one the game cannot go on with; one with the craftsman alone loads. | Zapis bez żadnego archetypu jest odrzucany, bo gra nie może iść dalej; zapis z samym rzemieślnikiem się wczytuje. |
| 18 | D-175 | the cycle's | For a character without nature energy „Energia natury poniżej” never holds, and it stays in its repertoire. | U postaci bez energii natury warunek „Energia natury poniżej” nigdy nie jest spełniony, a zostaje w repertuarze. |
| 19 | D-178 | the cycle's | The cell „Energia natury” stands only for a character whose archetype has that energy. | Komórka „Energia natury” stoi tylko u postaci, której archetyp ma tę energię. |
| 20 | D-337, D-311, D-450 | row 10 | The body row has a card for each value the character has, and no fixed four. | Wiersz ciała ma kartę dla każdej wartości, którą postać ma, a nie zawsze cztery. |
| 21 | D-196 | the cycle's | Outside a map run the editor offers what any known archetype can do. | Poza przejściem edytor proponuje to, co umie którykolwiek znany archetyp. |
| 22 | D-310, *Verification* of D-120 | row 13 | A rule whose action the archetype does not teach says „robi to {archetyp}”, right after „jeszcze nieodkryte”. | Reguła z czynnością, której archetyp nie uczy, podaje „robi to {archetyp}”, zaraz po „jeszcze nieodkryte”. |
| 23 | D-289 | the cycle's | In a map run what the archetype does not teach stands greyed with „robi to {archetyp}”, before every other reason. | W przejściu to, czego archetyp nie uczy, stoi wyszarzone z „robi to {archetyp}”, przed każdym innym powodem. |
| 24 | D-334, D-368, D-344, D-147 | row 16 | The words of a death begin with the word of the archetype that died; the mage's stay as they were. | Tekst śmierci zaczyna się od słowa archetypu, który zginął; teksty maga się nie zmieniają. |
| 26 | `content-identifiers` | row 15 | The code of the view may not hold an archetype's word either, also with a capital letter. | Kod widoku nie może mieć wpisanego także słowa archetypu, również z wielką literą. |
| 27 | D-122, D-345 | the cycle's | The band and the chronicle say „Poznano: {archetyp}.” at a meeting, between the two sentences of other discoveries. | Pasek i kronika mówią przy spotkaniu „Poznano: {archetyp}.”, między dwoma zdaniami o innych odkryciach. |
| 28 | D-541, new | the cycle's | The mage is known from the start; another archetype is met where exploring reveals its tile, and can be picked from then on. | Mag jest znany od początku, inny archetyp poznaje się, gdy odsłoni się jego kafelek, i od tej chwili można go wybrać. |
| 29 | D-542, new | the cycle's | An archetype whose work a wall asks for is met on a map before that wall. | Archetyp, o którego wyrób pyta ściana, spotyka się na mapie przed tą ścianą. |
| 30 | D-118, D-128 | the cycle's | The mage is in the Understanding from the start, other archetypes are discovered; what reveals one stands in the data of its map. | Mag jest w Zrozumieniu od początku, inne archetypy się odkrywa; to, co odsłania archetyp, stoi w danych jego mapy. |
| 31 | D-531 | the cycle's | Archetypes keep the order of discovery but have no count for the screen Wiedza. | Archetypy trzymają kolejność poznania, ale nie mają licznika dla ekranu Wiedza. |
| 32 | `understanding-order` | the cycle's | The rule on the order covers six lists, archetypes included. | Reguła o kolejności obejmuje sześć list, z archetypami. |
| 33 | glossary, Understanding | projected | The Understanding records archetypes too and holds the mage from the start. | Zrozumienie zapisuje też archetypy i ma maga od początku gry. |
| 34 | D-543, new | the cycle's | The tile shows the archetype's icon in the map run of the meeting only, also after a load. | Kafelek pokazuje ikonę archetypu tylko w przejściu, w którym go poznano, także po wczytaniu. |
| 36 | D-322 | the cycle's | At the meeting the icon comes out on a plaque and the figure already stands beside the character; the frames of a death are those of each archetype's sheet. | Przy spotkaniu ikona wychodzi na plakietce, a figura już stoi obok postaci; klatki śmierci są z arkusza danego archetypu. |
| 37 | D-316 | the cycle's | The met figure stands beside the character, face to face, and at „Wznów” runs off to the right edge. | Spotkana figura stoi obok postaci, zwrócona do niej, a po „Wznów” odbiega do prawej krawędzi. |
| 38 | D-52 | the cycle's | With more than one archetype known the player picks one by cells with icon and name, the first picked at the start. | Gdy gracz zna więcej niż jeden archetyp, wybiera go polem z ikoną i nazwą, a na start wybrany jest pierwszy. |

The heading of D-52 changed from „How is a character named?” to „What name and what archetype does the player give a character?”, since the entry now holds both.

## Row 16: each decision read

Written after row 15, whose decision D-540 reads „the mage” as the figure of every archetype.

- Not changed, since every sentence reads for each archetype: D-04 (the place of the walk is kept by the view), D-39, D-40 and D-43 (roles of colours and the badge over the head), D-291 (one icon for each action over the head), D-318 (where an action leads the figure), D-349 (the two sizes of the scene), D-366 (the words of a gathering with no piece), D-389 (the picture band), D-445 (the figure among the slots, drawn from the idle sheet) and D-446 (the picture and the icon, which it already takes from the archetype's data). „in the header card alone” in D-446 speaks of the screen Postać and the card on Siedziba, not of the tile, the plaque or the pick.
- D-322 changed: „the six frames of its death sheet” cannot be read for the craftsman, whose sheet has eight, so it says „the frames of its death sheet”; row 36 changes it further.
- D-316 needed nothing for this reason; only row 37 changes it.

D-272 stays. D-51 (row 30) stays: a new game starts with an empty team whatever archetypes there are.

## The added pairs, word for word

For the entries marked `the cycle's`. D-122, D-345, D-118 and the invariants got no pair: their quotations or tests hold them.

- **D-28**
  - complies: general and kind guidelines follow the pinned templates, retain the stated deferrals, give the scripts of `scripts/` their two kinds and direct test authors to the testing guidelines, with no transitional per-file no-regression invariant beside the full-compliance source invariants
  - violates: a script of `scripts/` left with no kind because building, deployment and entry points are deferred

- **D-537**
  - complies: node-script guidelines that name the exemplar, list each `.mjs` file directly in `scripts/` with its status and with whether it is a command or a module, and draw the boundary of the kind; a new script that joins sprite files, standing in that table and written after the frame of the exemplar
  - violates: a second exemplar for the kind; a `.mjs` file added directly in `scripts/` with no row in the table of the kind; a kind of its own for the scripts that build the application

- **D-538**
  - complies: python-script guidelines that name the exemplar, list each Python script in `scripts/` with its status and with whether it is a command or a module, and draw the boundary of the kind; a new command in Python that refuses an unknown argument with a sentence saying what is wrong and no line of its usage
  - violates: a second exemplar for the kind; a Python script added in `scripts/` with no row in the table of the kind; the guidelines of the kind asking for a line of the usage that the exemplar does not write

- **D-539**
  - complies: the outfit layers of the craftsman committed in `assets/sprite-sources/craftsman/` with the finished files in `assets/sprites/`; the strips of the body cut from the pack into a directory git ignores and named to the script on its command line; `README.md` saying how the strips are cut and how the script is run
  - violates: a strip of the body committed anywhere in the repository, in a commit a later one takes back included; an outfit layer in `assets/sprites/`, from which the build copies every picture; the script run by the build of the application; a second reader of PNG files written for the script, or a library installed for it

- **D-271**
  - complies: the mage of the scene drawn from a sprite file made from the pack's mage; the craftsman of the scene drawn from sprite files that hold the pack's base character and its outfit already joined, each frame moved so that its feet stand on the line the mage's stand on
  - violates: a picture drawn from a pack other than the four named, or an outfit drawn over no figure of a pack; the craftsman drawn by the game as a body with a layer of clothing over it; a frame of the craftsman standing above or below the mage's line of feet; an outfit in a colour no picture of a pack holds; the hooded figure of loop as the mage of the scene

- **D-540**
  - complies: a craftsman that goes to the bush for „Zbierz — Jagoda” at the walk of the mage, bends there in the frames of its own sheet and has the badge of its action over its head; a craftsman in the picture band of Siedziba standing in the frames of its own idle sheet; the sheets of a new archetype named in the data, with no change of the code of the scene
  - violates: a craftsman drawn in a sheet of the mage at its death; a craftsman with no badge over its head because the decision on the badge speaks of the mage; the file of the craftsman's sheet named in the code of the browser view

- **D-175**
  - complies: a craftsman with „Energia natury poniżej 30 → Zjedz — Jagoda” at the top of its program never eating by that rule, also where a saved program holds the number 101
  - violates: the condition „Energia natury poniżej” read against a number its map run happens to hold; a rule with that condition passed over as a rule outside the repertoire

- **D-178**
  - complies: an archetype added to the data with no nature energy, whose characters have a body row of three values with no change of the code of the row
  - violates: „Energia natury 0” or „Energia natury 100” in the body row of a craftsman; the cell left out where the number of the energy is zero, or by the name of an archetype in the code

- **D-196**
  - complies: „Otul” offered in Programy outside a map run where the Understanding holds the mage and the craftsman, though the program is meant for a craftsman
  - violates: the copy editor of an ended map run turning to the offer outside a map run; an action offered outside a map run whose character skill no archetype in the Understanding predisposes; a switch in the editor that says for which archetype the program is written

- **D-289**
  - complies: „Otul” greyed with „robi to mag” in the map run of a craftsman on a map that suppresses its skill too; the same „Otul” open in the pick outside a map run
  - violates: the spells of the mage missing from the pick in the map run of a craftsman; „Wytwórz” greyed whole though the craftsman makes a torch; „robi to mag żywiołów”, the name of the archetype in place of its word

- **D-52**
  - complies: a loaded game whose Understanding names the craftsman first showing the craftsman first and picked
  - violates: the archetypes in the order of the data in place of the order of their discovery; a list that unfolds at a click in place of the cells; the pick shown with one cell where the Understanding holds one archetype

- **D-128**
  - complies: the craftsman moved from Zbocze to another map by a change of the rows of the two maps alone
  - violates: the name of the map on which the craftsman is met standing in the simulation's code

- **D-531**
  - violates: a sixth count, of the archetypes, in the game state; a dot at a tab of the screen after the meeting of an archetype alone

- **D-541**
  - complies: a further archetype met through the data of a map that place its figure, with no change of the code that reads the discovery; the craftsman free to pick for every later character of the account, whichever character met it
  - violates: an archetype that enters the Understanding at the completion of a map or with the entry on it; the craftsman met in a map run of an earning loop or in a judging, which discover nothing (D-249); an archetype offered at the creation of a character that the Understanding does not hold

- **D-542**
  - complies: the craftsman moved from Zbocze to „Las — głębiej”, whose row stands before that of Zbocze — grań too; a rung of Zbocze that takes the rest of its map from Zbocze and leaves its figure out
  - violates: the craftsman met on Zbocze — grań, on the rung after it or at the end of the mage's way; a new archetype whose work a wall asks for, met on a map whose row stands after that wall

- **D-543**
  - complies: the icon of the craftsman after the icons of the items on its tile, in `text-strong` and never dimmed
  - violates: a pixel picture of the craftsman on the tile; the icon standing on the tile of the entrance of Zbocze in every later map run; the icon gone from the tile after a reload in the map run of the meeting; a mark on a tile not yet revealed that tells where the craftsman stands

- **D-316**
  - complies: the craftsman of a meeting at its place beside the mage that has not begun to walk to its next action
  - violates: the craftsman of a meeting left in the scene after „Wznów”, or standing at the place the next action leads the mage to while the mage still stands elsewhere

- **D-322**
  - violates: a craftsman that runs in at the stop of its meeting, or a meeting that shows its plaque alone

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors, two listed lines: `content-identifiers` and `understanding-order` have a changed sentence and a test that did not change yet (slices 18 and 20).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- `node --check` on each of the 20 changed test files — exit 0; `npx prettier --check` on them — exit 0.
- Not run: the tests that cite `node-script-rules` and `python-script-rules` (slice 1 writes them, so the check without the switch fails until then); `npm test` and any `progression` measurement, by the handoff; the changed test files themselves, since only comment lines changed.
- No check ran longer than 15 minutes.

## Own-work check

Requirement: every row of the handoff has its entry with the row's meaning, inside the limits of a decision. Checked by comparing each changed entry with the row, the task and the projected text, and by counting words with the check's own functions: the largest are D-337 and D-311 with 598 of 600 words and D-316 with 592. Nothing had to be split off. The longest paragraph holds 256 of 300 words, that of D-322.

No behaviour a user sees changes in this step, since it writes the foundation and comments of tests alone, so there is no walk.

## Choices

- **The time limit of rows 4 and 5 is 60 seconds.** The rows say „w limicie czasu” with no number, and an invariant has to state one; 60 seconds is the limit most runs in `tests/invariants/` already take. Three of the scripts, imported here, took under 0.1 s each. Rejected: a shorter limit, which a loaded computer could break. Cost if wrong: one number in two sentences and in the tests of slice 1.
- The identifiers `node-script-rules` and `python-script-rules`. Cost if wrong: a rename before slice 1.
- The ways not chosen for 9.2 of Q9 stand in no decision: they answer how the two invariants treat files that break them, and an invariant has no field for them.
- The ways not chosen of Q13 stand in D-538, whose rationale says why Python asks for no `usage:` line.
- D-543 leaves out of its binding sentences that the icon comes after the others and is never dimmed; that stands in its pair of examples. Cost if wrong: one sentence.
- Sentences with no source for ways weighed say `unknown`: the place of „Poznano: …” in the band (D-122), the place of what reveals an archetype (D-128), the place of the met figure beside an attacker (D-316).
- From the projected rationale of D-271 the check of three trial frames and the knight standing in for a failed check are left out: the human accepted the trial in Q2, and the knight stands among the rejected ways.

**Reaches beyond the dispatch:** none of this step's own; the rationales of D-195 and D-534 were changed because the orchestrator sent them back.

**Working copies:** `.runs/foundation`, helper scripts and lists, removed.

**Other places that state what changed:**

Searched the foundation, `guidelines/`, `README.md` and `.claude/skills` for „Mag zamarzł” and its like, the four cells and cards, the five kinds and lists, „only archetype”, „from the start”, the deferred kinds and „Eksploruj” (D-403). Changed in the rows' own entries and, outside them, sent back by the orchestrator, in two places:

- `foundations/decisions.md`, D-195, *Rationale*, changed outside this step's rows: the Understanding holds from the start only „Zawsze”, „Eksploruj” and the archetype of the mage.
- `foundations/decisions.md`, D-534, *Rationale*, changed outside this step's rows: the count of five kinds is gone; the Understanding records skill trees as it records actions and items, and a new tree counts as new as they do (D-531).

Named, not changed:

- `foundations/decisions.md`, D-404, *Rationale*: „nothing discovered but „Zawsze” and „Eksploruj”” — still true of what a program is written with.
- `foundations/decisions.md`, D-509, *Verification*: „the four cells” — true for a mage.
- `guidelines/coding.md:484`, the deferred kinds — slice 1.
- `guidelines/coding-saved-game.md:97`, the one exception — slice 11.
- `guidelines/styleguide-browser-view.md:1640` („mag zamarzł”) and `:1705` (the pairs of cards) — outside this step; *To do* 13 of the task gives them to the slices.

**Unread material:** of the entries of the-way's own foundation that the examples files name, only some were read; the rest of what the handoff names was read whole.

**Searches not found or unclear:** none
