**State: draft** — the times on GitHub are being measured by the first CI run.

## What you will see

The checks of old saved games should take much less time on GitHub, and a new version of the saved game should add only a little to them. The longest single check is split into four that run side by side. They detect the same damage as before, with one narrow limit named below (item 3). The times on GitHub are measured by the CI run of this request.

The four small items of the earlier request are fixed: a renamed weapon that counts its blows keeps its wear; the two commands that show a page now say when the browser did not open; seven commands work when started through a linked directory, instead of silently doing nothing; the notes of three tests quote only what the tests check. The project's rule now says that the run on GitHub is the full run of the tests before a merge.

### Underneath

A test of an older version now reads only the places of a saved game that the game's reader looks at, and takes many of them out in one reading.

## For you to decide

### Needed from you

none

### Fix or let through

1. Nobody saw by hand that a browser which does open stays silent. If this is wrong, the person working on the project sees a needless message when showing the page of screen parts or of drawings. Trying it now costs you a minute; undoing it, nothing. Making a task of it leaves it unseen until the next such use; undoing it, nothing. Letting it through costs nothing today, since an automated check covers it; undoing it, a small correction. I recommend letting it through. Its weak point: the automated check uses a stand-in, not a real browser. Try it, make a task of it, or let it through? To check by hand:
   1. In the repository, run `npm run kitchen-sink`.
   2. Your browser should open the page.
   3. The terminal should show no message that the browser did not open.

   (Checks, 4)
2. The kept wear of a renamed weapon was not seen in the running game, because no weapon has been renamed yet. If it were wrong, a player would get a like-new weapon after the first rename. Making a task of a check costs a later session and can only be done once a weapon is renamed; undoing it, nothing. Letting it through relies on the automated check; undoing it, a correction, and wear already lost stays lost. I recommend letting it through. Its weak point: the automated check uses a made-up rename. Make a task of it? (Checks, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. A check of an older version can miss one kind of damage: the reader fails when one piece of a saved game is missing, but not when a second, different piece is missing in the same reading. Reading every piece alone would close it, at about three times the time per version, over the goal of 15 seconds.
4. The instructions for agents still say to run every test with the one command before a merge, without saying that the run on GitHub is that run. You chose to leave them and to correct the-way instead, in the task "the-way: blok w AGENTS.md mówi, że w repozytorium z CI pełnym przebiegiem testów przed scaleniem jest przebieg w CI". Until then an agent may still run all the tests on your computer.
5. Entries of the project's foundation written by the cycle itself: the entry on former names now names which of its parts no test checks; the map of the project's parts lists the new test of opening the browser.
6. Changed checks: the check of the rules of commands is stricter and takes every command by itself; three notes that tie a test to a decision were removed or shortened and two added. No test lost the last check of a decision.

## Cost

About 1 hour of agents' working time (38 minutes of it waiting for tools), 29.8 million tokens of which 28.1 million cached (claude-opus-5-6 for the author and the reviews, claude-sonnet-5-6 for the orchestrator); one fix round. Table of stages: in the record.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: szkic** — czasy na GitHubie zmierzy pierwszy przebieg CI.

## Co zobaczysz

Sprawdzanie starych zapisów gry powinno trwać na GitHubie dużo krócej, a nowa wersja zapisu powinna dokładać do niego niewiele. Najdłuższy pojedynczy test jest podzielony na cztery, które idą obok siebie. Wykrywają te same zepsucia co dotąd, z jednym wąskim wyjątkiem (punkt 3). Czasy na GitHubie zmierzy przebieg CI tej prośby.

Cztery drobiazgi z poprzedniej prośby są poprawione: broń licząca ciosy zachowuje zużycie po zmianie nazwy; dwa polecenia pokazujące stronę mówią, że przeglądarka się nie otworzyła; siedem poleceń działa po uruchomieniu przez dowiązanie do katalogu, zamiast po cichu nic nie robić; dopiski trzech testów cytują tylko to, co testy sprawdzają. Zasada projektu mówi teraz, że pełnym przebiegiem testów przed scaleniem jest przebieg na GitHubie.

### Pod spodem

Test starszej wersji czyta tylko te miejsca zapisu, na które patrzy czytnik gry, i wyjmuje wiele z nich w jednym czytaniu.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Nikt nie sprawdził ręcznie, że przeglądarka, która się otwiera, nie daje komunikatu. Gdyby tak było, osoba pracująca nad projektem zobaczy zbędny komunikat przy pokazywaniu strony. Sprawdzenie teraz kosztuje Cię minutę; cofnięcie nic. Zadanie zostawia to niesprawdzone do następnego użycia; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje, bo pilnuje tego test automatyczny; cofnięcie to drobna poprawka. Polecam przepuścić. Słaby punkt: test używa zastępnika, nie prawdziwej przeglądarki. Sprawdzić, zrobić zadanie czy przepuścić? Sprawdzenie ręczne:
   1. W repozytorium uruchom `npm run kitchen-sink`.
   2. Przeglądarka powinna otworzyć stronę.
   3. W terminalu nie powinno być komunikatu, że przeglądarka się nie otworzyła.

   (Checks, 4)
2. Zachowania zużycia po zmianie nazwy broni nikt nie widział w działającej grze, bo żadna broń nie zmieniła jeszcze nazwy. Gdyby było błędne, gracz dostałby po pierwszej zmianie nazwy broń jak nową. Zadanie na sprawdzenie kosztuje sesję i da się je zrobić dopiero po zmianie nazwy; cofnięcie nic. Przepuszczenie opiera się na teście automatycznym; cofnięcie to poprawka, a utraconego zużycia nie da się przywrócić. Polecam przepuścić. Słaby punkt: test używa wymyślonej zmiany nazwy. Zrobić z tego zadanie? (Checks, 4)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; powiedz, który nie pasuje.

3. Test starszej wersji może przeoczyć jeden rodzaj zepsucia: czytnik pada, gdy brakuje jednego kawałka zapisu, ale nie, gdy w tym samym czytaniu brakuje drugiego, innego. Czytanie każdego kawałka osobno by to domknęło, za około trzy razy dłuższy czas na wersję, powyżej celu 15 sekund.
4. Instrukcje dla agentów nadal każą przed scaleniem puścić wszystkie testy jednym poleceniem i nie mówią, że tym przebiegiem jest przebieg na GitHubie. Wybrałeś, żeby ich nie zmieniać i poprawić the-way, w zadaniu „the-way: blok w AGENTS.md mówi, że w repozytorium z CI pełnym przebiegiem testów przed scaleniem jest przebieg w CI”. Do tego czasu agent może puścić wszystkie testy na Twoim komputerze.
5. Wpisy fundamentu projektu napisane przez sam cykl: wpis o dawnych nazwach wskazuje teraz, których jego części nie sprawdza żaden test; mapa części projektu wymienia nowy test otwierania przeglądarki.
6. Zmienione sprawdzenia: test reguł poleceń jest surowszy i sam bierze każde polecenie; trzy dopiski wiążące test z decyzją usunięto albo skrócono, dwa dodano. Żadna decyzja nie straciła ostatniego sprawdzenia.

## Koszt

Około godziny pracy agentów (z tego 38 minut czekania na narzędzia), 29,8 mln tokenów, w tym 28,1 mln z pamięci podręcznej (claude-opus-5-6: autor i przeglądy, claude-sonnet-5-6: prowadzący); jedna runda poprawek. Tabela etapów: w zapisie cyklu.

## Jak scalić

Scalić commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- **Tests of older saved versions** (`tests/sim/carried-fields-fixture.mjs`, new `tests/sim/carried-reading.mjs`): each full document is carried once through a recording proxy; an older version takes out only the places the reader looks at, stops a field at its first changed outcome and takes later places out in groups, never two places of one field in one carrying. The current version keeps the full walk. About 1,200 single and 1,300 grouped readings per older version instead of about 18,000.
- **The longest sweep** is shared out over `tests/sim/carried-sweep-1..4.test.mjs`; `PARTS` in `scripts/test.py` is weighed anew.
- **Wear** (`src/browser/sim/carried-team.ts`): the wear of a weapon is taken under its identifier today, else the first former one (D-549).
- **Commands**: `scripts/open-in-browser.mjs` says why the browser did not open; every command of `scripts/` has the guard by real path, and `tests/invariants/test_node_script_rules.py` takes every command by itself.
- **Docs**: D-77, D-549, `README.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-node-script.md`.
- A detection gap that existed before stays: `skipped-read-beside-38` (a skipped field read in version 38 alone, of a value its frozen document lacks) is detected neither before nor after.

## Checks

- **Final gate:** the CI run on the request's last head (result below once it ends). The full gate was not run on the author's computer, by the user's rule.
- Focused checks after the merge of `main`: build, 569 Node tests (all `tests/sim/carried-*` and `saved-game*`), 8 Python test files, `foundation_check.py` and `check_instructions.py`: passed.
- Own-work check of item 1: 25 deliberate breakages on the tests before and after; 23 detected before and after with the same field names or better, 2 detected in neither.
- Walk: not done for a browser that does open (it would open the human's browser; covered by a test with a stand-in command) and for the renamed weapon (no weapon has been renamed; covered by its test).

## Foundation entries

- D-77, row 1: the full gate before a merge is its run on GitHub Actions, so no full run on one's own computer is required.
- D-549, row 2: of two keys of the wear of one weapon the one under today's identifier stays, else the first.
- D-549, the cycle's: *Verification* names the parts no test or invariant holds.
- Part map, the cycle's: `tests/open-in-browser.test.mjs` belongs to `build-tools`.
- Changed test of an invariant: `tests/invariants/test_node_script_rules.py` (`node-script-rules`), stricter.
- Changed `decision:` lines: removed for D-27 and D-479 (craftsman) and shortened for D-479 (cook) in `tests/sim/archetypes.test.mjs`; added in `tests/sim/cooking-tree.test.mjs` and `tests/sim/carried-team.test.mjs`.

## Minor findings

- F1, review of the fix, `tests/sim/carried-reading.mjs` (`watchedCarrying`, `withoutPlaces`): "The check that the reader writes nothing covers only the whole documents." A reader writing to its document only where something is missing would change the shared document for later readings; no such writing exists today.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** independent task of shorter tests of old saved games and the small items of request 299; frozen copy in the record.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`.
- **Spec:** none; the task left only how to make what it settles.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** see the questions table of the record.
- **Blocking findings left:** none.
- **Record:** TBD
