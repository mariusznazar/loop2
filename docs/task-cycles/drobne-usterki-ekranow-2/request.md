**State: ready** — one item below waits for your answer: whether to make anything of two cases that were not walked in the running game.

## What you will see

The line that says what your character does now stops speaking of a fight in the minute the fight is decided. From that minute it names what the character has started to do, or says that it waits, so at the pause on a discovery after a beaten wolf the text no longer contradicts the picture. The line about what comes next follows the same rule.

In the window with the authors of the graphics, the heading and the close button now stay in place and only the list scrolls under them, on the computer and on the phone, so the button no longer covers the text.

The line about now, computer, before and after:

![before](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-teraz-computer.png?raw=true)
![after](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-teraz-computer.png?raw=true)

The same on the phone, before and after:

![before](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-teraz-phone.png?raw=true)
![after](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-teraz-phone.png?raw=true)

The scrolled window of authors, computer, before and after:

![before](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-autorzy-computer.png?raw=true)
![after](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-autorzy-computer.png?raw=true)

The same on the phone, before and after:

![before](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/before-autorzy-phone.png?raw=true)
![after](https://github.com/mariusznazar/screenshots/blob/0a09bbe745d60cd42e794e527c7deea27cca6e79/loop2/drobne-usterki-ekranow-2/after-autorzy-phone.png?raw=true)

### Underneath

Two special cases for the minute a fight is decided were removed from the game's code, and the window of authors got its own layout with one new test in a real browser.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two cases were not walked in the running game: a character dying in the very minute a fight is decided, and a map being finished in that minute. If one of them showed the wrong text, a player would see it on the screen of that expedition. Both are held by automatic tests of the game's logic, which pass. Walking them now costs another browser session with prepared game states and a round of review; undoing it, nothing. Making a task of it leaves them to the tests until then; undoing it, nothing. Letting it through accepts that; undoing it, a later correction if a wrong text shows. I recommend letting it through, since the change does not touch how death and finishing are read, and the tests hold them. The weak point: nobody has looked at those two screens after this change. Walk them in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The list of authors starts a little lower under the heading than before, by the ordinary large gap, so that it never runs under the close button. A computed height of the heading would have saved a few pixels at the price of more styling; the new browser test reports an overlap if the sizes change.
3. One record of the project's decisions gained a note the task did not ask for: the decision about the window of authors now says that a test checks that its list scrolls inside the window.
4. Automatic tests that hold sentences of the project's decisions were changed to follow the new sentences, and one new browser test was added for the window of authors.

## Cost

About 1 hour 5 minutes of agent work up to this description, about 50 minutes of it waiting for tools. 32.9 million tokens, 31.5 million of them read from the cache: 25.7 million on Sonnet (orchestrator and author), 7.1 million on Opus (reviews). One round of fix and review. The table of stages is in the record of the cycle, linked below.

Directories of earlier tasks still stand, because this cycle was told only to read other worktrees or because the work in them is not merged; nothing in this request waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record of the cycle survives.

The foundation of the project has waited for a review through 136 merges since the last one. The review is the skill `the-way-review-foundation`, started in a session in this repository, and its task already stands in your backlog as "Przegląd fundamentu loop2". Nothing in this request waits for it.

<details>
<summary>W twoim języku</summary>

**Stan: gotowe** — jeden punkt poniżej czeka na twoją odpowiedź: czy coś zrobić z dwoma przypadkami, których nie przeklikano w działającej grze.

## Co zobaczysz

Wiersz o tym, co postać robi teraz, przestaje mówić o walce w minucie, w której walka się rozstrzyga. Od tej minuty nazywa to, co postać zaczęła robić, albo mówi, że czeka, więc na pauzie odkrycia po pokonanym wilku tekst nie przeczy już obrazowi. Wiersz o tym, co będzie potem, idzie tą samą zasadą.

W oknie autorów grafiki nagłówek i krzyżyk zamykania stoją w miejscu, a przewija się tylko lista pod nimi, na komputerze i na telefonie, więc krzyżyk nie zasłania tekstu. Zrzuty przed i po stoją wyżej.

### Pod spodem

Z kodu gry zniknęły dwa wyjątki dla minuty rozstrzygnięcia walki, a okno autorów dostało własny układ i jeden nowy test w prawdziwej przeglądarce.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić albo przepuścić

1. W działającej grze nie przeklikano dwóch przypadków: śmierci postaci w tej samej minucie, w której rozstrzyga się walka, i ukończenia mapy w tej minucie. Gdyby któryś pokazywał zły tekst, gracz zobaczyłby go na ekranie tej wyprawy. Oba trzymają automatyczne testy logiki gry i przechodzą. Przeklikanie teraz to kolejna sesja w przeglądarce z przygotowanymi stanami gry i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na później zostawia je do tego czasu testom; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje ten stan; cofnięcie to późniejsza poprawka, jeśli zły tekst wyjdzie. Rekomenduję przepuścić, bo zmiana nie rusza odczytu śmierci ani ukończenia, a testy je trzymają. Słaby punkt: nikt nie obejrzał tych dwóch ekranów po zmianie. Przeklikać w tej prośbie, założyć zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

2. Lista autorów zaczyna się trochę niżej pod nagłówkiem niż dotąd, o zwykły duży odstęp, żeby nigdy nie wchodziła pod krzyżyk. Wyliczona wysokość nagłówka oszczędziłaby kilka pikseli kosztem większej ilości stylów; nowy test w przeglądarce zgłosi nakładanie, jeśli rozmiary się zmienią.
3. Jeden wpis o decyzjach projektu dostał dopisek, o który zadanie nie prosiło: decyzja o oknie autorów mówi teraz, że test sprawdza przewijanie listy wewnątrz okna.
4. Automatyczne testy trzymające zdania decyzji projektu poszły za nową treścią, a dla okna autorów doszedł jeden nowy test w przeglądarce.

## Koszt

Około 1 godziny 5 minut pracy agentów do tego opisu, z czego około 50 minut czekania na narzędzia. 32,9 mln tokenów, w tym 31,5 mln z pamięci podręcznej: 25,7 mln na Sonnecie (prowadzący i autor), 7,1 mln na Opusie (przeglądy). Jedna runda poprawki i przeglądu. Tabela etapów jest w zapisie cyklu, z linkiem niżej.

Katalogi wcześniejszych zadań nadal stoją, bo ten cykl miał cudze worktree tylko czytać albo praca w nich nie jest scalona; nic w tej prośbie na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, żeby link do zapisu cyklu przetrwał.

Fundament projektu czeka na przegląd od 136 scaleń. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium, a jego zadanie stoi już w twoim backlogu jako „Przegląd fundamentu loop2”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- The fight stops being named in the resolution minute: `nowLine` in `src/browser/sim/now-next.ts` names it only while the encounter is active, and `nextLine` in `src/browser/sim/run-readouts.ts` loses its special branch (b6a3eac8).
- The close button stays clear of the list: the list scrolls inside the window instead of the whole block (`src/browser/credits.css`, `src/browser/view/credits-section.tsx`), with a new test `tests/browser/credits-window.test.mjs` and a sentence in the styleguide (fdfdae84).
- The fix of the review's one Minor finding: the browser test fails on any overlap and reports the measured rectangles (3648af4d).
- The return step: D-27's verification and the skill `loop2-play` in its two copies (1938ba82).

## Checks

- The final gate is the CI run on the last head of the request; its result is written here once it ends.
- Focused runs on the agents' side passed: build, simulation and view tests, `tests/quality`, the new browser test (2 of 2; 2 of 2 fail with the old styles), the simulation-isolation invariant, foundation and instruction checks.
- One rate-limit test in `tests/http.test.mjs` failed once in a large batch under load (4006 of 4007) and passed alone (101 of 101): one failing run, one passing run. The change does not touch the account server.
- The full `npm test` was not run on this computer, for lack of memory.
- Two early screenshot sessions of the author ran with 5.6 to 5.8 GB free, under the 6 GB floor set for this computer; their screenshots were discarded.
- Tests failing before the change: none (the `tests` check of request 252, whose tree the base holds).
- Own-work check of the author: the discovery pause in the resolution minute is held by a simulation test and was walked; an overlap of the close button is held by the browser test in both layouts.
- Walked in the running game, computer 1280×720 and phone 360×740: before the resolution, the resolution minute with and without a discovery, waiting, the program's marks, and the window of authors at several scroll positions, by keyboard and by closing it. Death and completion in the resolution minute were not walked.
- Checks of the form of this description and of its private paths: exit 0.
- Directories of earlier tasks left standing, since this cycle was told only to read other worktrees or they are not finished: ruch-osobno-od-rysunku, skutki-w-walce-i-czary, strona-przegladu-rysunkow, testy-na-kilku-maszynach, testy-w-przegladarce, wlasny-mag-i-wilk, wlasny-rzemieslnik-niedzwiedz-i-lis, wytwarzanie-rzemieslnika, zbieranie-kazdego-zasobu (merged, removable); galezie-nie-liczbowe, krajobrazy-map, nastepcy-dzisiejszych-rzeczy, podpowiedzi-bledow-programu, ruchy-pozostalych-czynnosci, szybsze-sprawdzenia, testy-karty-i-python (with its base copy), walka-cios-po-ciosie, zaklinanie (not merged or uncommitted).

## Foundation entries

- D-147, „Teraz” speaks of the fight only up to the minute before its resolution: `row 1`.
- D-334, the resolution minute is not among the minutes in which „Teraz” reads „Walczy z …”: `row 2`.
- D-335, „Potem” has no exception in the resolution minute: `row 3`.
- The styleguide rule "A block over the screen closes where the click lands" gains that „✕” lies on no text scrolling under it: `row 4`.
- D-27, its verification names the test that the list scrolls in the window: `the cycle's`.
- Invariant tests, surfaces and Violated marks: none changed. Tests that hold sentences of decisions, changed or added: `tests/sim/encounters.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/view/now-frame.test.mjs` (D-147, D-334), `tests/browser/credits-window.test.mjs` (D-27, new).

## Minor findings

- The list of what the permanent browser tests hold does not name the new scenario, so a reader could check it by hand without need: D-75, and `guidelines/testing.md` which points to that list. Found by the review of the whole change (marked outside the task's scope) and by the review of the return step (Minor).
- The browser test points to a decision that says the list scrolls, while the requirement that the close button covers no text stands only in the styleguide, as the task settled: `tests/browser/credits-window.test.mjs`, line `decision: D-27`. A matter of reference; found by the review of the whole change when it read the rest of the decision index.

## Findings outside the task's scope

- The list of permanent browser tests in D-75 does not name the new scenario (the first item above).

## Course of the cycle

- **Task and sources:** two screen faults found on 23 and 24 December; an independent task, approved on 2026-12-24.
- **Process pin:** 49639a42, not moved.
- **Spec:** none; the task's answered questions and settlement rows left no design choice open.
- **Route:** one author without a plan, on Sonnet, then a review of the whole change and of the return step on Opus.
- **Plan:** none.
- **Choices:** two of the orchestrator's (other worktrees not removed; an incomplete reading of the review closed later), in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** linked here after it is committed.
