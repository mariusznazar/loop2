**State: ready** — the change is made, reviewed and merged with today's `main`; one item below waits for your answer and does not block the merge.

## What you will see

The full test command of the repository now also starts the built game with its server, over HTTPS and on a fresh database, and drives it in a real Chromium browser. It is a stage of its own, after the Node tests and before the Python tests, and a failure stops the whole run. It uses one browser at a time and downloads that browser itself where it is missing.

It holds:

- every kind of screen on a computer (1280 × 720) and on a phone (360 × 740): no sideways scroll, no text outside its frame on the phone, no touch area under 48 px on the phone;
- the tabs stay on top while a long screen scrolls;
- a rule dragged with the mouse or a finger lands where the line showed;
- the focus goes to the screen that opens;
- three ways a save can go wrong when the server's answer is lost;
- no error on the page that nothing handles.

On GitHub the browser stage, download included, took 39–48 seconds in ten runs of the same code, ten of ten green. The limit was 3 minutes.

A player sees no change: the game's own code is untouched.

### Underneath

The browser library is one exact version used only by tests; the screen measure is the same one the skill for playing the game uses, so there is no second copy of it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three small gaps were left unfixed. Third: the scroll test's name says each tab stays in sight, while a bar whose tabs do not fit may scroll some out of view, and the test asks for only one in sight. First: the scroll test moves the page by a command, so a game whose page a finger could not scroll at all would still pass it. A player would notice that at once, on any screen. Second: the instructions for playing the game by hand say that the hidden browser shows no scrollbar, but do not say that the permanent tests share that limit, so someone working on a screen may think a window with a scrollbar was checked. Ways: fix them in this request (one more round of correction and review, about half an hour; no risk left; nothing to undo); make a task of them (a later session; the gaps stay until then); let them through (costs nothing now; the first gap shows only if someone locks scrolling, the second only as a wrong assumption of the reader). I recommend letting them through, since a page that does not scroll is seen at first use; the weak point is that the test's name sounds like it covers scrolling by hand, and it does not. Fix them here, make a task of them, or let them through? (Minor findings, 1 and 2; Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. One set of ten runs was red, ten of ten, on a fault of the test and not of the game: after a correction from the review, the scroll test demanded a visible tab even while the tab bar was still below the edge of the window, which happens on Linux on the screen of a map run. The test now demands a tab only once the bar should be inside the window, and two further sets of ten runs were ten of ten green. That it still catches broken scrolling was checked by breaking it on purpose: a bar that does not stick, a clipping box around it, content cut at the window and tabs moved out of the bar all turn it red. The adviser of the day, a session answering in your name and not you, ruled that this red set does not hold the merge once ten of ten are green. (Checks, 2)
3. Choices the task did not settle: the screen measure now reports five new lists in place of the old ones, which mixed real faults with allowed things; it has two named exceptions, the tab bar and the strip of a region on the map screen; the tab test also demands that the bar stands exactly at the top, so a later screen meant to keep it lower would need a decision; the browser is installed without a windowed variant and old versions are not removed, so they pile up on disk until removed by hand; the lost-session case ends the session on the server, since clearing cookies in the page raced and failed at times; the new tests are filed with the build tools; no step was added to the GitHub workflow to install system libraries, since the runs showed none is missing. (Course of the cycle)
4. Entries of the foundation you have not seen at the task document: the decision on manual checks of player journeys now keeps only journeys outside the tested set manual, and a new browser scenario comes only with a fix of a fault that only a browser shows. The decision on test levels has a fourth level, the browser test. The decision on the order of the full test run has the new stage. A new decision names the browser library, its one exact version and how the browser is downloaded. A new decision says the screens are measured on a game where the character knows everything in the game's data and that tests name no content. Real events, focus and drawing are no longer manual for the four things the tests hold. Smaller matching edits: where tests may live, how an agent inspects the game, which test is the example of the new level, and three decisions whose wording still said browser tests were put off or listed checks the tests now hold. A new fact of the environment records that each version of the library needs its own browser. The map of parts gives the new test folder to the build tools and lists the browser download as untrusted input. Several of these carry new example pairs written by the agent, which later changes will be compared with. (Foundation entries)
5. The one existing test of a written rule that changed only quotes the new wording of the test order; what it checks is the same. The new browser tests each name the decision they hold. (Foundation entries)

## Cost

About two and a half hours. The orchestrator ran on Sonnet 5.6 and every agent of the change on Opus 5.6: about 41 million tokens, about 39 million of them read from cache, and 229 thousand written. Two rounds of correction, each with its review. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, since the link to the record of the cycle survives only then. The foundation has waited for a review through 124 merges since the last one; the task for that review already stands in your backlog, and nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona, sprawdzona przez osobnego recenzenta i scalona z dzisiejszym `main`; jedna pozycja niżej czeka na odpowiedź i nie wstrzymuje scalenia.

## Co zobaczysz

Pełne testy repozytorium uruchamiają teraz także zbudowaną grę z serwerem, po HTTPS i na świeżej bazie, i prowadzą ją w prawdziwej przeglądarce Chromium. To osobny krok, po testach Node i przed testami Pythona, a porażka zatrzymuje całość. Działa jedna przeglądarka naraz i brakującą pobiera sam przebieg.

Pilnuje:

- każdego rodzaju ekranu na komputerze (1280 × 720) i telefonie (360 × 740): bez przewijania w bok, na telefonie bez napisów poza ramką i bez pól dotyku mniejszych niż 48 px;
- zakładek, które zostają na górze przy przewijaniu długiego ekranu;
- reguły przeciąganej myszą albo palcem, która ląduje tam, gdzie pokazywała linia;
- fokusu, który trafia na otwierany ekran;
- trzech dróg zapisu, gdy odpowiedź serwera ginie;
- braku nieobsłużonych błędów na stronie.

Na GitHubie krok przeglądarki razem z pobraniem trwał 39–48 sekund w dziesięciu przebiegach na tym samym kodzie, 10 na 10 zielonych. Limit to 3 minuty.

Gracz nie widzi żadnej zmiany: kodu gry nie ruszono.

### Pod spodem

Biblioteka przeglądarki ma jedną dokładną wersję i służy tylko testom; pomiar ekranów jest ten sam, którego używa skill do grania, więc nie ma drugiej kopii.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić albo przepuścić

1. Zostały trzy drobne luki. Trzecia: nazwa testu przewijania mówi, że każda zakładka zostaje widoczna, a pasek, w którym zakładki się nie mieszczą, może część schować w bok i test żąda tylko jednej widocznej. Pierwsza: test przewijania przesuwa stronę poleceniem, więc gra, w której palcem nie dałoby się przewinąć strony, i tak by go przeszła. Gracz zauważyłby to od razu, na każdym ekranie. Druga: instrukcja ręcznego grania mówi, że ukryta przeglądarka nie pokazuje paska przewijania, ale nie mówi, że stałe testy mają to samo ograniczenie, więc ktoś pracujący nad ekranem może uznać okno z paskiem za sprawdzone. Drogi: poprawić je w tym PR (jeszcze jedna runda poprawki i przeglądu, około pół godziny; ryzyko znika; nie ma czego cofać); zrobić z nich zadanie (późniejsza sesja; luki zostają do tego czasu); przepuścić (dziś nic nie kosztuje; pierwsza wyjdzie tylko, gdy ktoś zablokuje przewijanie, druga tylko jako błędne założenie czytającego). Rekomenduję przepuścić, bo strona, której nie da się przewinąć, wychodzi przy pierwszym użyciu; słaby punkt: nazwa testu brzmi, jakby obejmował przewijanie palcem, a nie obejmuje. Poprawić je tutaj, zrobić zadanie czy przepuścić?

### Akceptujesz, scalając

Scalenie akceptuje te pozycje; jeśli któraś nie pasuje, powiedz która.

2. Jedna seria dziesięciu przebiegów była czerwona, 10 na 10, z winy testu, nie gry: po poprawce z przeglądu test przewijania żądał widocznej zakładki także wtedy, gdy pasek leżał jeszcze pod dolną krawędzią okna, co na Linuksie zdarza się na ekranie wyprawy. Teraz żąda jej dopiero, gdy pasek powinien mieścić się w oknie, a dwie kolejne serie były zielone 10 na 10. To, że dalej wykrywa zepsute przewijanie, sprawdzono, psując je celowo: pasek, który się nie przykleja, przycinające pudełko wokół, treść ucięta w oknie i zakładki poza paskiem dają czerwony wynik. Doradca dnia, sesja odpowiadająca w twoim imieniu, a nie ty, rozstrzygnął, że ta seria nie wstrzymuje scalenia przy 10 na 10 zielonych.
3. Wybory, których zadanie nie rozstrzygało: pomiar ekranów zwraca pięć nowych list zamiast starych, które mieszały usterki z rzeczami dozwolonymi; ma dwa nazwane wyjątki, pasek zakładek i pas krainy na ekranie map; test zakładek żąda też, by pasek stał dokładnie na górze, więc późniejszy ekran z paskiem niżej wymagałby decyzji; przeglądarka instaluje się bez wersji z oknem, a stare wersje nie są usuwane i zostają na dysku; przypadek wygasłej sesji kończy ją na serwerze, bo czyszczenie ciasteczek w stronie czasem zawodziło; nowe testy należą do części z narzędziami budowania; do przebiegu na GitHubie nie dodano instalacji bibliotek systemowych, bo przebiegi pokazały, że niczego nie brakuje.
4. Wpisy fundamentu, których nie widziałeś w dokumencie zadania: ręczne sprawdzanie ścieżek gracza obejmuje teraz tylko ścieżki spoza testowanego zestawu, a nowy scenariusz dochodzi tylko z naprawą usterki widocznej wyłącznie w przeglądarce. Poziomów testów są cztery, z testem w przeglądarce. Kolejność pełnych testów ma nowy krok. Nowa decyzja nazywa bibliotekę, jej dokładną wersję i sposób pobierania przeglądarki. Druga nowa mówi, że ekrany mierzy się na grze, w której postać zna wszystko z danych, a testy nie nazywają treści. Zdarzenia, fokus i rysowanie dla czterech rzeczy, których pilnują testy, przestają być ręczne. Drobne uzgodnienia: gdzie mogą leżeć testy, jak agent ogląda grę, który test jest wzorcem nowego poziomu i trzy decyzje, które dalej mówiły, że testy w przeglądarce są odłożone, albo wymieniały sprawdzenia, które teraz robią testy. Nowy fakt o środowisku: każda wersja biblioteki potrzebuje własnej przeglądarki. Mapa części przypisuje nowy katalog testów do narzędzi budowania, a pobieranie przeglądarki do niezaufanych wejść. Kilka wpisów dostało nowe pary przykładów napisane przez agenta, z którymi będą porównywane kolejne zmiany.
5. Jedyny zmieniony istniejący test zapisanej reguły zmienia tylko cytat o kolejności testów; sprawdza to samo. Nowe testy w przeglądarce nazywają decyzje, których pilnują.

## Koszt

Około dwóch i pół godziny. Prowadził Sonnet 5.6, a wszyscy agenci zmiany to Opus 5.6: około 41 mln tokenów, z tego około 39 mln z pamięci podręcznej, i 229 tys. napisanych. Dwie rundy poprawek, każda z przeglądem. Stoją katalogi wcześniejszych zadań, bo skrypt nie umiał uznać ich za niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem merge, bo tylko wtedy przeżyje link do zapisu cyklu. Fundament czeka na przegląd od 124 scaleń; zadanie na ten przegląd stoi już w twoim backlogu i nic tu na nie nie czeka.

</details>

## Technical changes

- `tests/browser/` (new): `local-game.mjs` starts the built game and one headless Chromium, `known-game.mjs` builds the measured state with the simulation's functions, `screens.mjs` lists the screens from `SCREEN_KINDS`, and `screen-layout.test.mjs`, `screen-acts.test.mjs`, `lost-answer.test.mjs` hold the measures and scenarios (32 tests).
- `scripts/test.py`: the browser stage after the Node tests, run one file at a time; it installs Chromium where missing and fails with one sentence where it cannot; a directory with no browser test passes.
- `package.json`, `package-lock.json`: `playwright-core` 1.66.0, development only, no install script.
- `.claude/skills/loop2-play/` and its copy under `.agents/`: `phone-measure.js` now measures the area that takes a touch and returns five lists; the skill says what the permanent tests hold and what an agent still looks at.
- `guidelines/testing.md`: the level "browser test" with its recipe; `guidelines/styleguide-browser-view.md` and `README.md`: texts made false by the change.
- `foundations/`: see Foundation entries. `tests/quality/`: the gate tests hold the order, the stop, the download and the one sentence.
- Corrections from the review: the scroll scenario holds the place of the tab bar; a failed start with no `openssl` names its cause; three dead paths in the guidelines mended; then the Linux fault of the scroll scenario mended.

## Checks

1. **Final gate:** the CI run on the request's last head; its result is added here when it ends.
2. **The browser step alone on GitHub** (side branch holding the head and one temporary workflow that runs only this step in 10 jobs; the branch is deleted and no commit of this request holds the workflow):
   - 7405ddd2: [run](https://github.com/mariusznazar/loop2/actions/runs/51365011606), 10 of 10 success, 32 of 32 tests each, step with the download 38–49 s;
   - 905abf80: [run](https://github.com/mariusznazar/loop2/actions/runs/51371275311), 10 of 10 failure, 31 of 32: the scroll scenario on Linux (item 2);
   - 5c158a3c: [run](https://github.com/mariusznazar/loop2/actions/runs/51374363359), 10 of 10 success, 37–48 s;
   - a1b81330, merged with `main` — the code of this request: [run](https://github.com/mariusznazar/loop2/actions/runs/51376383633), 10 of 10 success, 39–48 s.
3. **Seen failing:** each measure and each scenario was seen failing on a deliberately broken game before the commit (`reports/author-report.md` lists each break and message; the landing of a dragged rule in the phone layout by the author and in the computer layout by the reviewer).
4. **Base:** no gate on the base; the list of failing tests is taken from the merged request #237, whose CI `tests` passed (10m52s), so no test failed before the change.
5. **Not run by the cycle:** the full `npm test` on its own system (CI is the gate), the mutation tests (no simulation code changed).
6. **Reviews:** the whole change (FAIL, two Important and one Minor, all fixed), the fix (PASS), the fix of the red run (PASS), the return step with the merge of `main` (PASS: browser step 32 of 32, 343 focused Node tests, 8 Python test files, foundation and instruction checks).
7. **Own-work check:** each item 1–19 read against the diff by the author; the review found the scroll scenario hollow, which the own check had missed.
8. **Screen:** no screenshot and no walk, since no file of `src/` changed.
9. **Directories of earlier tasks that stay:** krajobrazy-map (task/krajobrazy-map, commits not on origin); serwer-i-kopie (task/serwer-i-kopie, no merge seen at the start); skutki-w-walce-i-czary, strona-przegladu-rysunkow, wlasny-mag-i-wilk (commits not on origin); testy-karty-i-python (uncommitted changes); base (a base copy named for no task); wytwarzanie-rzemieslnika (uncommitted changes, commits not on origin).
10. **Record checks:** `remarks_check.py` and `record_form_check.py` exit 0 on the original; the form and private paths checks of this description exit 0.

## Foundation entries

- **D-75** (the cycle's): permanent browser tests hold a chosen set; other journeys are checked by hand, a changed screen is still looked at, a new scenario comes with the fix of a fault only a browser shows.
  - complies: a changed player journey outside the set checked by hand in a browser; a changed screen looked at in a browser though every test of the set passed; the fix of a defect that only a browser shows coming with a scenario that fails without it
  - violates: a change of a screen merged unseen because the tests in the browser passed; a scenario in the browser added with no such defect behind it, or for what a lower level of tests shows; a change of a player journey outside the set merged with no manual check of that journey
- **D-81** (the cycle's): a fourth level, browser test, only for what no lower level shows.
  - complies: a test in `tests/view/` that starts child processes counted as an integration test; a test that starts the built application in a container and checks only that it answers, counted as a smoke test; a test that opens a screen in Chromium to measure whether its page scrolls sideways, counted as a browser test
  - violates: a test that reads files of test data, uses the network or starts a process counted as a unit test because it stands in `tests/sim/` or `tests/view/`; a smoke test presented as proof of a complete game journey; a browser test of a rule that a test on jsdom or of the simulation shows; a fifth level of tests added to `guidelines/testing.md`
- **D-405** (row 1, pair the cycle's): the browser tests are a stage after the Node tests and before the Python tests, and their failure stops the gate.
  - complies: the Node tests run to their end, then the browser tests to theirs, before the directories of Python tests start
  - violates: the Node tests or the browser tests started beside the directories of Python tests or beside one another; a later stage run after a build, a Node test or a Python test that failed
- **D-690** (row 2, pair the cycle's): `playwright-core` at one exact version drives its own Chromium in `node --test`; the run that needs the browser downloads it.
  - complies: a new version of the library named exactly in `package.json`; a step of CI that downloads the browser before the one command
  - violates: `playwright-core` declared with a range of versions; the browser tests started in the Chrome or the Edge installed on the machine; a second runner of tests, such as Playwright's own; a script of the package's installation that downloads a browser
- **D-691** (row 3, pair the cycle's): screens are measured on a state where the character knows everything in the data, and tests name no content.
  - complies: a new item of the data that joins the backpack of the measured state by itself; a measure that fails on a name of a new skill wider than its frame, mended in the screen
  - violates: a saved game kept in a file for the browser tests; a browser test that opens the page of a named map other than the first, or waits for a named item; an item left out of the measured state because its name does not fit
- **D-88** (the cycle's): the four things the tests hold leave the manual check; the wait for the craftsman's project is gone.
  - complies: a change of a click, a key or the focus of a screen checked by hand in a browser, its test on jsdom proving only the logic it runs; a test of a trust boundary kept whatever this exclusion leaves to a person
  - violates: a test on a hand-made document model or on jsdom presented as proof of a real event, of focus or of the drawing of SVG; an automated test of real browser events, focus or SVG added with no defect behind it that only a browser shows; a refusal test of a trust boundary left out on the ground of this exclusion
- **D-83** (the cycle's): browser tests may have a directory of their own; names and selection by `npm test` stay.
- **D-417** (the cycle's): an agent's inspection stays; a script of it left in the repository violates only outside the set of D-75.
  - complies: a changed screen operated once through Playwright CLI, the evidence in the request,
  - violates: a script of such an inspection left in the repository outside the set of browser tests that D-75 bounds; a request that drops the person's check
- **D-85** (the cycle's): the exemplar of the browser test level is the test of the open pick of an action in the phone layout.
- **D-264** (the cycle's): its rejected way no longer says D-75 and D-88 defer browser tests.
- **D-89** (the cycle's): one example matched to the new D-75.
- **D-396** (the cycle's): only the examples of its verification changed, to what the browser tests do not measure.
- **playwright-browser-version-match** (the cycle's, new environment fact): each version of Playwright needs its own browser binaries.
- **Part map** (the cycle's): `tests/browser/**` in build-tools; Playwright's browser downloads join the external context as untrusted.
- Settlements 6 and 7 are written in `guidelines/testing.md`, with no entry.
- **Invariant tests:** `tests/quality/test_node_test_selection.py` (`node-test-selection`) changes only its quotation of D-405.
- **Tests holding a sentence of a decision:** the new tests in `tests/browser/` name by a line `decision:` the sentences of D-75, D-88, D-396, D-276, D-297, D-209 and D-211 they hold.

## Minor findings

1. `.claude/skills/loop2-play/SKILL.md:13-19` and `:73-75` (same lines in `.agents/`), reviewer's words: "The browser tests of this branch have the same limit: playwright-core starts its headless Chromium with `--hide-scrollbars`, and `tests/browser/local-game.mjs` leaves that as it is. The passage that says what the permanent tests do not see names other states, motion and other acts, but not this."
2. `tests/browser/screen-acts.test.mjs:157`, reviewer's words: "the test name says a screen \"keeps each tab in sight\". D-276 lets a bar whose tabs do not fit scroll sideways, so a tab may be out of sight. The test itself allows this and asks for only one tab in sight, so only the name promises too much."

## Findings outside the task's scope

1. `tests/browser/screen-acts.test.mjs`, `tabsScrolled` and `barScrolled`, reviewer's words: "`scrollTo` moves a page whose root has `overflow: hidden`, though a finger or a wheel does not. A game whose page is locked so passes."

## Course of the cycle

- **Task and sources:** permanent tests of the game in a real browser; independent task, accepted 2026-12-23.
- **Process pin:** 49639a42, not moved.
- **Spec:** none; the task settled every design choice.
- **Route:** one author on Opus, without a plan.
- **Plan:** none.
- **Choices:** those of item 3 and the handling of the 10 runs on a side branch.
- **Blocking findings left:** none.
- **Record:** linked after it is committed.
