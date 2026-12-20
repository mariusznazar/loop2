**State: ready** — three items wait for your answer (an unchecked walk, unfixed small findings, a slow test run); none of them blocks the merge.

## What you will see

The screen „Wiedza” is rebuilt as the mockup draws it. Under the title stands one sentence: „Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.” Under it stands one bar of tabs: „Czynności”, „Przedmioty”, „Stworzenia” and „Umiejętności”, each with a counter under its name (the number of its things, or „{n} drzew” for the skills). A tab with nothing to show does not stand at all, so a new game shows the one tab „Czynności” with the counter „1”. The bar sticks to the top of the window while the page scrolls, and where the four tabs do not fit, as on a phone, it scrolls sideways.

In a tab of things each thing is a tile with its icon and its name, in the order the player found them, the newest last (the campfire stands among the items, the wolf has its own icon). Pressing a tile shows its card: on a computer the card stands beside the grid, the first tile is picked at each entering of a tab, and the card stays under the bar while a long grid scrolls; on a phone the card slides in from the bottom as a sheet with „✕”, closed by „✕”, by Escape or by touching the screen beside it. The card has the icon, the name, the description and the facts the game's data hold: for an action its time and what it uses up, for an item and for the campfire where it comes from and its base values, for a creature the open maps it attacks on and what it leaves. Under the facts a card whose facts hold numbers says „Liczby bazowe, bez wprawy i umiejętności.”, since no practice and no skill is counted in them.

The tab „Umiejętności” keeps the trees as folded rows, each opened by a click anywhere on the row; an open tree shows each branch with its description and its prices, and under it the steps as small tiles with the price and the value of each step.

A thing the player learned since the last visit to the screen carries the plaque „nowe” on its tile and in its card, a new tree carries it beside its name, and a tab that holds something new has a small dot beside its name („Coś nowego”). The screen opens on the first tab in which something new waits, and on „Czynności” when nothing does. The game now remembers, in the saved game, how many things of each kind the player had seen at the last visit; the plaques stay through the whole visit and go at the next one.

Two small defects of the tutorial that the last request left are also fixed: bringing the hints back no longer leaves the first-run window waiting on the same expedition after a reload, and on a phone a later step of the tutorial now scrolls the page when its element is only a sliver inside the window.

The screenshots of the trees after the rebuild, from the place the product keeps screenshots, on a computer and on a phone:

![The trees of the tab Umiejętności on a computer](https://github.com/mariusznazar/screenshots/blob/3021ff5296074f988553f766a760d426eed2d0e7/loop2/wiedza/trees-desktop-1280x720.png?raw=true)

![The trees of the tab Umiejętności on a phone](https://github.com/mariusznazar/screenshots/blob/3021ff5296074f988553f766a760d426eed2d0e7/loop2/wiedza/trees-phone-360x740.png?raw=true)

### Underneath

The saved game gets a new field with five counts and its version rises to 24, so once this is deployed the server discards every saved game of version 23 and players start anew; the screen draws a thing as new when its place in the list of its kind lies beyond the count kept for that kind.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some parts of the new screen were never walked through in a running copy of the game: pressing Enter to fold a tree, tapping the fold control of a tree on a phone, the phone colours of the step tiles, and the look of the tutorial window after the fix that brings the hints back (no screenshot of it was taken). If one of them is wrong, a player finds it when they first use that part, probably on a phone. Checking them in this request costs one more session in a running game and a round of review; undoing it costs nothing. Making a task of it leaves them unchecked until someone opens the screen on a phone; undoing it costs nothing. Letting it through accepts that risk; undoing it later is a correction after a player meets the fault. I recommend letting it through, since each of these parts is built from the shared controls that other screens already use and their tests pass. Its weak point: the phone is where the screen is most used and the least walked. Run the checks in this request, make a task of them, or let it through? The steps to check by hand, whose result you write down as a remark: 1. Start the game on a computer and open „Wiedza”, then switch the window to a phone width. 2. In „Umiejętności”, tab to the fold control of a tree and press Enter; the tree should fold and unfold. 3. On the phone width, tap the fold control of a tree with a finger; it should fold and unfold, and the step tiles should stand on the panel colour, readable. (Checks, 1)
2. A few small findings were left unfixed because they bring no wrong behaviour today: one part of the code that builds a tab with its card is used only by its own tests, the screen finds the kind of a thing from its name in three lists of the data and works only because those lists share no name, and three remarks of the last review about a comment, a reference in a comment and a word in an older decision. If a later change adds a name to two lists, the card of a thing could be drawn with the wrong kind and nobody would see why. Fixing them in this request costs a round of correction and a review; undoing it costs nothing. Making a task of them costs a later session; undoing it nothing. Letting them through accepts the small risk of the shared name. I recommend making a task of the shared-name one and letting the rest through, since the rest are words. Its weak point: nothing checks the shared-name assumption today. Fix them in this request, make a task of them, or let them through? (Minor findings, 1 to 6)
3. The full test run took 26 minutes on this computer, with no other test run beside it, and no open task in the backlog speeds the tests up. If it stays that long, every later change waits half an hour for its result, and a run stopped after 30 minutes loses its result. A task could speed it up: most of the time sits in two groups of tests, and whether they can run side by side is not known, so the task would start by finding out. Making that task costs a later session; undoing it nothing. Letting it through accepts the wait. I recommend making a task of it, since the run is already close to the 30-minute limit. Its weak point: the saving is unknown until the groups are measured. Make a task of it? (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The cycle changed the wording of one decision on how long the tutorial's pause mark lasts: bringing the hints back now also takes the mark off while the pause stays, because the task asks for exactly that behaviour and names that decision. It did not ask you first. The other way was reverting the fix and asking you.
5. The cycle also left one sentence of the decision on what the accent means differ from the wording of the approved definition: its list of tests no longer says „on the screens Wiedza and Mapy” but „on the screen Mapy”, because the rebuilt Wiedza has no section headings. The definition in your notes still has the old words; if it is to stay the source of truth, the same correction belongs there.
6. To keep the four style and testing guideline files within the 127 000-token limit the task set, eleven nearly identical sentences about saved-game versions in the testing guidelines became one sentence, and some padded table rows of the styleguide were compacted; no rule was dropped. One sentence of the styleguide about the width of the card was edited directly in the last round, not through the styleguide method that leads a refinement with you.
7. The shared part that draws the details of an item was widened to take a thing of any kind (an action, a creature, the campfire), so the chest and the new card draw from one part; this was not in the plan, and a plan slice was added for it. The chest's text for the number of pieces keeps ordinary spaces; only the new card's facts keep a number and its unit together, since the task asked this of the card.
8. The names of the four new samples on the page of all states are „Kafel rzeczy”, „Kafel rzeczy otwarty”, „Kafel rzeczy nowe” and „Kafel rzeczy nowe otwarty”, because „Kafel przedmiotu” is already the chest's.
9. Two screenshots of the rebuilt screen and one of the first set were pushed to the public repository where the product keeps screenshots, on the branch for this task, by the agents that walked the screen, as the product's rules say; the commits carry your private address. If you do not want them there, remove that branch by hand.
10. Test lines that quote a sentence of a decision were re-pointed in many tests (where the sentences moved to new decisions), and one new test holds the rule that the five lists of what the game knows change only by a discovery, which the counts depend on.

## Cost

The cycle ran about 7 hours of working time, joined across the orchestrator and 34 subagent turns, and used about 489 million tokens (nearly all of them read from cache). The models: the planner, the reviewers and the model probe on the strongest one, most executors on the cheapest, the rest on the model of the orchestrator. Review rounds: slice 1 one fix, slice 4 one fix, the whole change one fix, the return step one fix. The table of stages is in the committed record. Two clones of the product's screenshots, local game starts and agents' scratch directories were removed; nothing waits for them.

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then. The foundation has waited for a review through 110 merges since the last one; the review is the skill that reviews the foundation, started in a session in this repository, and nothing in this request waits for it; the backlog already holds the line of that review.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — trzy pozycje czekają na Twoją odpowiedź (nieprzejrzana ścieżka, niepoprawione drobne uwagi, wolny przebieg testów); żadna nie blokuje scalenia.

## Co zobaczysz

Ekran „Wiedza” jest przebudowany tak, jak rysuje go makieta: tytuł, jedno zdanie pod nim, pasek zakładek „Czynności”, „Przedmioty”, „Stworzenia” i „Umiejętności” z licznikami, kafle rzeczy z ikoną i nazwą w kolejności odkrycia, karta wybranej rzeczy obok siatki na komputerze i wysuwana od dołu na telefonie, zakładka „Umiejętności” z drzewami jako zwiniętymi wierszami i stopniami jako małymi kafelkami. Rzecz poznana od ostatniej wizyty ma plakietkę „nowe”, zakładka z czymś nowym kropkę „Coś nowego”, a ekran otwiera się na pierwszej zakładce z czymś nowym. Gra zapamiętuje w zapisie, ile rzeczy każdego rodzaju gracz widział przy ostatniej wizycie, więc wersja zapisu rośnie do 24 i po wdrożeniu serwer odrzuci zapisy wersji 23. Przy okazji poprawione są dwie drobne wady samouczka z poprzedniego zgłoszenia.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Część nowego ekranu nie była przejrzana w działającej grze: Enter zwijający drzewo, dotyk zwijaka drzewa na telefonie, kolory kafelków stopni na telefonie i wygląd okna samouczka po poprawce; to ryzyko dotyczy głównie telefonu. Polecam przepuścić, bo te części budują się z kontrolek, których używają inne ekrany, a ich testy przechodzą. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić? (Checks, 1)
2. Kilka drobnych uwag zostało niepoprawionych: kod zakładki z kartą, który używają tylko jego testy, rozpoznawanie rodzaju rzeczy po nazwie w trzech listach (działa, bo listy nie dzielą nazw) i trzy uwagi o komentarzach i słowie w starszej decyzji. Polecam zadanie na rozpoznawanie rodzaju po nazwie i przepuszczenie reszty. Poprawić teraz, zrobić zadanie czy przepuścić? (Minor findings, 1 do 6)
3. Pełny przebieg testów trwał 26 minut i żadne otwarte zadanie w backlogu go nie przyspiesza; limit, po którym agent traci wynik, to 30 minut. Polecam zadanie, które zacznie od sprawdzenia, czy dwie najwolniejsze grupy testów mogą iść równolegle. Zrobić z tego zadanie? (Checks, 4)

### Akceptujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, napisz która.

4. Cykl zmienił brzmienie decyzji o czasie trwania znacznika pauzy samouczka (przywrócenie podpowiedzi też go zdejmuje, pauza zostaje), bo zadanie wprost prosi o to zachowanie i wskazuje tę decyzję; nie pytał Cię wcześniej.
5. Zdanie decyzji o znaczeniu akcentu odbiega od brzmienia zatwierdzonej definicji: lista testów nie mówi już „na ekranach Wiedza i Mapy”, tylko „na ekranie Mapy”, bo przebudowana Wiedza nie ma nagłówków sekcji; definicja w Twoich notatkach ma jeszcze stary człon.
6. Żeby cztery pliki wytycznych mieściły się w 127 000 tokenów, jedenaście niemal identycznych zdań o wersjach zapisu w wytycznych testów połączono w jedno, a puste wypełnienia tabeli ról w przewodniku stylu zagęszczono; jedno zdanie przewodnika o szerokości karty poprawiono bezpośrednio.
7. Wspólną część szczegółów rzeczy rozszerzono tak, by obsługiwała rzecz dowolnego rodzaju (czynność, stworzenie, ognisko); dodano plaster planu. Tekst o liczbie sztuk w skrzynce zostaje ze zwykłymi spacjami, a twardą spację mają tylko fakty nowej karty.
8. Cztery nowe próbki na stronie wszystkich stanów nazwano „Kafel rzeczy…”, bo „Kafel przedmiotu” należy do skrzynki.
9. Zrzuty ekranu przebudowanego ekranu wypchnięto do publicznego repozytorium, w którym produkt trzyma zrzuty (gałąź zadania), z Twoim prywatnym adresem w commitach; jeśli nie chcesz ich tam, usuń gałąź ręcznie.
10. W wielu testach przepięto linie cytujące zdania decyzji, a jeden nowy test pilnuje, że pięć list tego, co gra zna, zmienia się tylko przez odkrycie.

## Koszt

Około 7 godzin czasu pracy i około 489 milionów tokenów (prawie wszystkie z pamięci podręcznej); tabela etapów jest w zatwierdzonym rekordzie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity. Fundament czeka na przegląd po 110 scaleniach; zadanie przeglądu już stoi w backlogu i nic w tym zgłoszeniu na nie nie czeka.

</details>

## Technical changes

- Simulation and saved game: the five counts `knowledgeSeen` and `enterKnowledge` (new module `src/browser/sim/knowledge-seen.ts`), `src/browser/sim/saved-game.ts` at version 24 with a strict load of the counts, the tests of version 23 and of the crafted counts, the other saved-game tests at 24, the order test `tests/sim/understanding-order.test.mjs` and its entry in the mutation runner config; `restoreHints` takes the pause mark off (point 14 (a)).
- Shared controls: the kind `thing-tile` of `ReactButton`, the dot `fresh` of a tab, the plaque class `plaque-new`, 17 tokens, the look in `src/browser/styles.css`, the samples of the page of all states moved to `tile-kind-samples.tsx` and `sample-parts.tsx` with four tile samples and two tab samples.
- The screen: `knowledge-view.tsx`, `knowledge-kind-tab.tsx`, `knowledge-card.tsx`, `knowledge-card-facts.ts`, `knowledge-trees.tsx`, `knowledge-lines.ts`, the entering in `knowledge-entry.ts`, the widened `ThingDetails` in `item-details.tsx`, the old areas and their test removed; a step of the tutorial scrolls where its element is only a sliver in the window (`react-tutorial-step.tsx`); the dead selector for the old columns removed.
- Guidelines: the section „The screen Wiedza” and the general rules of `guidelines/styleguide-browser-view.md`, the kinds of the button in `guidelines/coding-browser-module.md`, the trust-boundary rule of `guidelines/testing.md`.
- The fix of the whole-change review: one commit per finding group (`9fb90b67` to `ff5ecc5d`): the mutation runner entry, one `itemFacts` for the chest and the card, the creature's open maps only, the tile's padding and gap from the mockup, D-421 and D-499 and D-535 corrections, and the Minor findings; one commit of the return step and one of its fix (`bbe2bb7b`, `fc120320`).

## Checks

1. The gate: `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/wiedza/gate_times.md -- npm test` on the head `48ed059e` on the cycle's own system (started 2026-12-20 02:11 UTC after the start signal), exit code 0, 1569 seconds; the same gate runs in CI on the request, whose result is below; no other gate run beside it. The gate on the base was not run: the head's gate is green, so no failing test has to be told from a failure already on the base. The gate includes the foundation check and the instruction check, both with 0 errors.
2. Walks and screenshots: the executors of slices 4, 18, 19, 20 and 22 walked the changed parts in a running game on a computer (1280×720) and on a phone (360 px with touch). Not walked: Enter that folds a tree, a tap on the fold control on a phone, the phone colours of the step tiles (slice 20), and no screenshot of the tutorial window after the fix that brings the hints back (slice 4). Screenshots of slices 18 and 20 are in the screenshots repository, branch `loop2/wiedza`, commits `626be5f7` and `3021ff52`.
3. Own-work checks: each executor's report states its own-work check; the slices' focused tests and the mutation checks they ran are in their reports in the record.
4. Long runs: the gate on the cycle's own system, 26 minutes (1569 s), no other gate run beside it (column "Other gate runs at the same time" of the gate's times file reads 0); by directory: invariants 1329 s, deploy 936 s, quality 206 s, agent workflow 49 s.
5. The form check of this description, the check of private paths, the remarks check (original and copy), the check of the form of the rounds (original and copy), the check of private paths and of image files on the copy: the last runs are named below.
6. Failing in the cycle and passing again: `tests/quality/test_mutation_test_selection.py` failed at the heads of slice 1 and of slice 3 (the new tests were missing from the runner's list) and passed after their fixes; `tests/quality/test_quality_invariants.py::test_prettier_source_format` failed at the end of the cycle on two files of the change and passed after formatting; the foundation check failed with expected errors between slices 6 and 20 and with 0 errors at the end.
7. CI: (filled in after the push).

## Foundation entries

- D-416 (projected): what the screen Wiedza shows. D-531 (projected): how the game tells what is new on the screen. D-532 (projected): the memories outside the game state the view draws from. D-533 (projected): the accent line at the top of the phone bar on a page of a map. D-534 (from rows 1, 2 and 5 of the settlements): the plaque beside a new tree, the dot at „Umiejętności” and the first tab at each entering. D-535 (from rows 4 and 5): the tile of a thing as a kind of shared button.
- D-04, D-276, D-499, D-184, D-327, D-331 (projected, the last three gain `narrows D-499`).
- The invariant `understanding-order` (from row 6): the five lists of the Understanding change only by a discovery, which adds after the last of its kind; check: `tests/sim/understanding-order.test.mjs`.
- D-519: its second paragraph and *Verification* now say that bringing the hints back takes the mark off while the pause stays (the cycle's, from the task's point 14 (a)); D-421 corrected for the removed Wiedza columns; D-499 *Verification* without „Wiedza and” (the cycle's); D-535 *Verification* corrected.
- Tests that hold a decision sentence by a `decision:` line were added, dropped or re-pointed in about twenty test files (see the diff of `tests/`).

## Minor findings

1. `createKnowledgeKindTab` (src/browser/view/knowledge-kind-tab.tsx): the review's words: a React root boundary of its own with no user in the product, only its own test calls it; the fixer held it to be the module the tab is built from.
2. The tab infers the kind of a thing from its key across the three lists of the data and resets the pick by the kind of the first tile; it works because the lists share no key (src/browser/view/knowledge-kind-tab.tsx).
3. `src/browser/view/knowledge-screen.tsx:15`: a comment says only the Understanding is read, while the screen also reads the solved maps.
4. `src/browser/view/controls/react-tab-bar.tsx:15-17`: the comment of the field `fresh` cites D-276 for the dot of a tab; D-276 does not mention the dot.
5. D-291 says an action's icon stands beside its name on Wiedza; on a tile it stands above the name.
6. The comment at `tests/sim/saved-game-pieces.test.mjs:279-283` chains each earlier version; withdrawn Minor 15 of the whole-change review stays withdrawn.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the Wiedza screen as the mockup draws it; plan item 7 of the plan of project 4, the definition's fingerprint ad7c9e91, accepted 2026-12-19.
- **Process pin:** `fad4c659`, not moved by the task.
- **Spec:** none; no open design choice (the four questions carried to the cycle were choices of how to make what the task settles).
- **Route:** planned slices (the guidelines of the view and of the simulation with the saved game do not fit one slice's reading).
- **Plan:** 24 slices (23 planned, 1 added for the repeat of the plaque word and the dead selector), the plan and its size report in the record.
- **Choices:** 9 other choices in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** (link by the SHA of the commit that adds it, added after the commit)
