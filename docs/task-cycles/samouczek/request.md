**State: ready** — the change is ready for review; two items under *Fix or let through* wait for your answer, and what stands under *You accept by merging* waits for nothing.

## What you will see

A new player now gets eight short hints at the places they speak of: on the card of a map before the first „Wejdź”, under the header of a map run (the streak), under „Teraz” (waiting with no rule), under the body cells (cold), and in the column of the program (a discovery, the campfire, the second rule, the first change of the copy). Each stands in a frame laid over the screen, moves nothing, keeps what lies under it out of the reach of the keyboard and the mouse, and closes with „✕”. Once shown, or closed, it does not come back in that game, on any device. The menu „Konto” has „Pokaż podpowiedzi od nowa”, which brings them all back; the menu then stays open with „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” The campfire hint, once brought back, also stands in the window of a rule at a pick of making, lighting or feeding the campfire.

Where „Dodaj regułę z tym” is disabled, a reason now stands at it, in the band of a discovery and in the end-of-run window. The health cell of the body row is now a button whose click explains what lowers health, how fast, and how fast it comes back for this character.

Every saved game made before this change is refused as a game of another version, and the player starts anew (the task accepted this).

![The first hint on the card of a map](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-hint1-card-1280.png?raw=true)

![Three hints on the screen of a map run, on a phone](https://github.com/mariusznazar/screenshots/blob/27bd44e099b396c5677464808789a6856f5671d4/loop2/samouczek/slice10-phone-three-hints.png?raw=true)

![The frame of the streak hint after its contrast was fixed](https://github.com/mariusznazar/screenshots/blob/f1d09ebaa6ebf35d335fe7c17a85158da71f21f2/loop2/samouczek/fix-hint2-frame-after-1280.png?raw=true)

![Several hints stacked over the tabs under the program, on a phone](https://github.com/mariusznazar/screenshots/blob/1e7181baa0f7d92e7d3dcedadc99ad34f78ad175/loop2/samouczek/slice12-phone-stack-over-the-tabs.png?raw=true)

![The campfire hint in the window of a rule](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-campfire-window-1280.png?raw=true)

![The reason at the disabled button in the end-of-run window, on a phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-end-reason-360.png?raw=true)

![The explanation of health, on a phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-health-open-360.png?raw=true)

### Underneath

The words and moments of the hints are data of the game; the saved game gains the hints shown and whether they were brought back, and a memory of the page keeps which hints have stood and which moments still last.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some things were not tried in a real browser: the game on a real phone, in Firefox or in Edge; the campfire hint at the band of the first stick and in the window of a rule on the computer layout after the last two fixes; its end at a death and at the window's own „Usuń”; a hint a window covers whole not counting as shown; and the row of warnings under a tall stack of hints. If one of these is wrong, a player would meet it on the first day, mostly as a hint in a wrong place or one that comes back or never comes back. Trying them now costs a session at the keyboard and a round of review if something fails; undoing it, nothing. Making a task of it leaves them untried until then; undoing it, nothing. Letting it through costs nothing now, since automated tests hold most of these cases; undoing it, a later correction. I recommend letting it through and glancing at it on your own phone, because the common paths were walked on both layouts. Its weak point: a real phone differs from a narrowed browser, and nothing here saw one. Try them in this request, make a task of it, or let it through?
   The steps of a check by hand on your phone, whose result you write down as a remark:
   1. Make a new account, create a character in the headquarters and open the card of the first map.
   2. The first hint should stand above the program list, with „Wejdź” reachable; close it with „✕”.
   3. Enter the map; the streak and waiting hints should stand without hiding each other, and nothing should scroll to the side.
   4. Open the menu of your account and choose the item that shows the hints again; the sentence should stand under it.

   (Checks, 4)
2. A few small things were noticed and left: with no earning loop the first hint reaches a few pixels over the lower edge of the heading above the list of who goes; a window of a rule that covers only part of a hint also takes its „✕” out of reach while part of it shows; a hint drawn in a hidden browser tab might count as shown unseen (not verified); and on a phone, on the screen of a map run, the scene is a little wider than its area and the damage text sits one pixel over the health bar (not compared with the version before this change). Some test headers also still say their cases fail. A player would feel these as cosmetic glitches, if at all. Fixing them now costs one more correction with its review; undoing it, nothing. Making a task of them costs a later session; undoing it, nothing. Letting them through costs nothing now. I recommend letting them through. Its weak point: the hidden-tab case could lose a hint for good if it is real. Fix them in this request, make a task of them, or let them through?

   (Minor findings, 1 and 2; Findings outside the task's scope, 1 to 5)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The streak hint has new words, because on some maps a full streak alone does not solve the map: „Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.” in place of „… Pełna passa rozwiązuje mapę, …”.
4. Where each hint lies: the first over the first character's name and lines, so that „Wejdź” stays free; the streak hint over the top of the scene; the discovery and campfire hints under the heading of the program copy rather than right under the band, where they would cover „Zapisz w programie”; hints of one area in one stack; a window of a rule over that stack. The reason at the disabled button stands under the row of buttons.
5. On a phone, a stack of several hints can be taller than the program area; it then covers the tabs under it, which wait for „✕”. The other way, growing the area, would move the screen, which you ruled out.
6. When a window or a list action would put the keyboard focus on something a hint covers, the focus goes to that hint's „✕” instead.
7. The frame got a thin band of the panel colour outside its line, because over the scene its lower edge was barely visible when measured; it applies to every hint.
8. Moments the task did not spell out: „Restart” ends the moments of the run; the waiting hint starts only while the character waits and lasts until the first rule; after bringing hints back, a hint begun in a run stands again at once; a reload forgets which moments had begun, so a hint not yet counted comes again later. The explanation of health also respects a map that suppresses the skill that speeds healing.
9. The record of decisions gets one new entry on teaching a new player, in a new section, and changes of the entries on: what the browser page remembers, when the game saves, the meanings of the window frame and its contrast, the shared controls, the menu „Konto” and its behaviour, the reason at the disabled button, the body row and its explanations, and how shared memory of screens is read. The new entry says: short hints at their places from the game's data, never advising; each once per game, counted only once it stood; they return when brought back; they lie over the screen and move nothing, and what they cover is out of reach (except under a rule window); a change that makes a hint untrue corrects it. Several of these entries carry new pairs of examples that later changes will be compared with (Foundation entries).
10. A rule that protects the contrast of colours now names the frame of a hint, and its test changed only in its description. Many tests that quote decisions were added or changed with this change (Foundation entries).

## Cost

About 6 hours of working time of the agents (4 h 18 min without waiting for tools), 631 million tokens, 618 million of them read from cache, and 2.4 million written: sonnet-5-5 422 M, opus-5-5 113 M, haiku-5-5 97 M. Two rounds of fixes after reviews, each reviewed again. Logs of two agents' checks stayed in the ignored working directory of the task; nothing waits for them, and they go when the directory goes. The table of stages is in the record (added by the commit of the record).

## How to merge

Merge with a merge commit that keeps the commits, so the link to the record stays. The foundation has waited for a review through 80 merges since the tag of the last review (foundation-review/2026-11-13); the review is the skill `the-way-review-foundation`, started in a session in this repository, and it is already on your backlog as „Przegląd fundamentu loop2”. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe do przeglądu** — dwie pozycje w *Poprawić czy przepuścić* czekają na Twoją odpowiedź; to, co stoi w *Przyjmujesz scaleniem*, nie czeka na nic.

## Co zobaczysz

Nowy gracz dostaje osiem krótkich podpowiedzi w miejscach, których dotyczą: na karcie mapy przed pierwszym „Wejdź”, pod nagłówkiem przejścia (passa), pod „Teraz” (czekanie bez reguły), pod komórkami ciała (zimno) i w kolumnie programu (odkrycie, ognisko, druga reguła, pierwsza zmiana kopii). Każda leży w ramce nad ekranem, niczego nie przesuwa, trzyma to, co pod nią, poza zasięgiem klawiatury i myszy, i zamyka się „✕”. Pokazana albo zamknięta nie wraca w tej grze na żadnym urządzeniu. Menu „Konto” ma „Pokaż podpowiedzi od nowa”, które przywraca wszystkie; menu zostaje otwarte ze zdaniem „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” Przywrócona podpowiedź o ognisku staje też w oknie reguły przy wyborze wytwarzania, zapalania albo zasilania ogniska.

Przy wyłączonym „Dodaj regułę z tym” stoi teraz powód, w pasku odkrycia i w oknie końca przejścia. Komórka zdrowia jest przyciskiem: po kliknięciu mówi, co obniża zdrowie, jak szybko i jak szybko wraca u tej postaci.

Każdy zapis gry sprzed tej zmiany jest odrzucany jako zapis innej wersji i gracz zaczyna od nowa (zadanie to przyjęło). Zrzuty ekranu stoją w części angielskiej.

### Pod spodem

Treści i chwile podpowiedzi są danymi gry; zapis gry pamięta pokazane podpowiedzi i to, czy zostały przywrócone, a strona pamięta, które już stały i które chwile jeszcze trwają.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Części rzeczy nie sprawdzono w prawdziwej przeglądarce: na prawdziwym telefonie, w Firefoksie i Edge; podpowiedzi o ognisku przy pasku pierwszego patyka i w oknie reguły w układzie komputera po ostatnich dwóch poprawkach; jej końca przy śmierci i przy „Usuń” w oknie; tego, że podpowiedź zakryta w całości oknem nie liczy się jako pokazana; wiersza ostrzeżeń pod wysokim stosem. Jeśli coś z tego nie działa, gracz zobaczy to od razu, zwykle jako podpowiedź w złym miejscu albo taką, która wraca lub nie wraca. Sprawdzenie teraz to sesja przy klawiaturze i ewentualna runda poprawki. Zadanie na później zostawia to niesprawdzone. Przepuszczenie nic dziś nie kosztuje, bo większość tych przypadków trzymają testy. Polecam przepuścić i rzucić okiem na swoim telefonie; słaby punkt: prawdziwy telefon różni się od zwężonej przeglądarki, a nikt tu żadnego nie widział. Sprawdzić w tym PR, zrobić zadanie czy przepuścić?
   Kroki sprawdzenia ręcznie na telefonie (wynik zapisz jako uwagę):
   1. Załóż nowe konto, utwórz postać w Siedzibie i otwórz kartę pierwszej mapy.
   2. Pierwsza podpowiedź powinna stać nad listą programu, a „Wejdź” być dostępne; zamknij ją „✕”.
   3. Wejdź na mapę; podpowiedzi o passie i o czekaniu powinny stać, nie zasłaniając się, bez przewijania w bok.
   4. Otwórz menu konta i wybierz pozycję przywracającą podpowiedzi; pod nią powinno stanąć zdanie.
2. Zostawiono kilka drobiazgów: bez pętli zarobkowej pierwsza podpowiedź zachodzi kilka pikseli na dolną krawędź nagłówka nad listą „Kto idzie”; okno reguły zakrywające tylko część podpowiedzi wyłącza też jej „✕”, choć go częściowo widać; podpowiedź narysowana w ukrytej karcie przeglądarki mogłaby się liczyć jako pokazana (niesprawdzone); na telefonie na ekranie przejścia scena jest trochę szersza niż jej obszar, a napis obrażeń o piksel nachodzi na pasek zdrowia (nieporównane z wersją sprzed zmiany). Kilka nagłówków testów dalej mówi, że ich przypadki nie przechodzą. Gracz odczuje to najwyżej jako kosmetykę. Poprawka teraz to jeszcze jedna runda z przeglądem; zadanie to późniejsza sesja; przepuszczenie nic dziś nie kosztuje. Polecam przepuścić; słaby punkt: przypadek ukrytej karty, jeśli jest prawdziwy, mógłby stracić podpowiedź na dobre. Poprawić w tym PR, zrobić zadanie czy przepuścić?

### Przyjmujesz scaleniem

Scalenie przyjmuje poniższe; jeśli coś Ci nie pasuje, powiedz co.

3. Podpowiedź o passie ma nową treść, bo na niektórych mapach sama pełna passa nie rozwiązuje mapy: „Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.” zamiast „… Pełna passa rozwiązuje mapę, …”.
4. Miejsca podpowiedzi: pierwsza nad imieniem i wierszami pierwszej postaci, żeby „Wejdź” było wolne; o passie na górze sceny; o odkryciu i ognisku pod nagłówkiem kopii programu, a nie tuż pod paskiem, gdzie zakryłyby „Zapisz w programie”; podpowiedzi jednego obszaru w jednym stosie; okno reguły leży nad tym stosem. Powód przy wyłączonym przycisku stoi pod rzędem przycisków.
5. Na telefonie stos kilku podpowiedzi bywa wyższy niż obszar programu; zakrywa wtedy zakładki pod nim, które czekają na „✕”. Druga droga, powiększanie obszaru, przesuwałaby ekran, a to odrzuciłeś.
6. Gdy okno albo akcja listy miałaby oddać fokus klawiatury czemuś zakrytemu podpowiedzią, fokus idzie na jej „✕”.
7. Ramka dostała cienki pasek koloru panelu na zewnątrz linii, bo nad sceną jej dolna krawędź w pomiarze prawie ginęła; dotyczy każdej podpowiedzi.
8. Chwile, których zadanie nie dopowiada: „Restart” kończy chwile przejścia; podpowiedź o czekaniu zaczyna się tylko, gdy postać czeka, i trwa do pierwszej reguły; po przywróceniu podpowiedź z chwilą trwającą w przejściu staje od razu; odświeżenie strony zapomina rozpoczęte chwile, więc podpowiedź jeszcze nieodhaczona wróci później. Objaśnienie zdrowia uwzględnia też mapę, która wygasza umiejętność przyspieszającą leczenie.
9. Dziennik decyzji dostaje nowy wpis o uczeniu nowego gracza, w nowej sekcji, i zmiany wpisów o: tym, co pamięta strona, momentach zapisu, znaczeniach ramki okna i jej kontraście, wspólnych kontrolkach, menu „Konto” i jego zachowaniu, powodzie przy wyłączonym przycisku, wierszu ciała i objaśnieniach oraz o tym, jak ekrany czytają wspólną pamięć. Nowy wpis mówi: krótkie podpowiedzi w ich miejscach, z danych gry, bez rad; każda raz na grę, liczy się dopiero, gdy stała; wracają po przywróceniu; leżą nad ekranem i niczego nie przesuwają, a to, co zakrywają, jest poza zasięgiem (poza oknem reguły); zmiana, która czyni podpowiedź nieprawdą, ją poprawia. Kilka z tych wpisów niesie nowe pary przykładów, z którymi będą porównywane późniejsze zmiany.
10. Niezmiennik pilnujący kontrastu kolorów nazywa teraz też ramkę podpowiedzi, a jego test zmienił się tylko w opisie. Z tą zmianą doszło albo zmieniło się wiele testów cytujących decyzje.

## Koszt

Około 6 godzin pracy agentów (4 h 18 min bez czekania na narzędzia), 631 mln tokenów, z czego 618 mln z pamięci podręcznej, i 2,4 mln wygenerowanych: sonnet-5-5 422 mln, opus-5-5 113 mln, haiku-5-5 97 mln. Dwie rundy poprawek po przeglądach, każda przejrzana ponownie. W ignorowanym katalogu zadania zostały logi dwóch agentów; nic na nie nie czeka. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Scal z commitem scalającym, który zachowuje commity, żeby link do zapisu został. Fundament czeka na przegląd przez 80 scaleń od tagu ostatniego przeglądu (foundation-review/2026-11-13); to skill `the-way-review-foundation`, który masz już w backlogu jako „Przegląd fundamentu loop2”. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

1. The data of the hints and the saved game: what the player is told and what the game remembers of it. `src/browser/sim/data/hints.ts` holds the eight hints, their places, moments and the two reasons; the saved game goes to version 18 with `hints: { shown, restored }`, read strictly at the load; `src/browser/sim/hints.ts` marks and brings back (11e6cd9c, 6a64482a, 785639ae, 86bc0dcf, b9a8db6d).
2. The styleguide and the shared frame: how a hint looks and what it covers. A new rule „Hints of the tutorial”, the shared control `src/browser/view/controls/react-hint.tsx`, its kitchen-sink samples (5e10126b, 847b2628, 24db0b79, 370a94db, c7f379ed, 38388bb2).
3. The moments and the screens: when each hint stands. `hint-moments.ts`, `hint-tracker.ts`, `hint-reading.ts`; the screens of a map run, the column of the program, the window of a rule, Mapy and the menu „Konto” (a04ff6e0, 0a0e347a, fa3c1495, 34f18dea, 9559077d, 90fde20c, d8f981ff, ffd174d8, c94cb09b, 20883870, 9e390e87, a0dc9cf8, 1fb26865, b64d8373, 86a04611, 79de8d87, e3dd5099).
4. The reason and the health cell: why a button is greyed and what lowers health (0ad21310, 62b3a3db, 88896d74, 17e6e416, 48fc57e4).
5. The fix of the review of the whole change: the control no longer imports the window of a rule, the screens read the memory of the hints through `useSyncExternalStore`, the frame got a band of `panel`, and the tests and *Verification* fields were completed (73e0f88b, 7142f4e4, 837c6b08, 7bc85fb4, 4b1f5cb8, 26fa1f6f, 432dc99b, d256dbb8, d98dd7da).
6. The return step and its fix: the decision on teaching now says what a frame keeps out of reach, and hint 1 on Mapy no longer leaves the controls above it in reach (b7be8262, b6fd0e7d, 61a25ecc, 4a4a861b). The foundation entries are f698edb4 and 8cec8673.

## Checks

1. Final gate: the CI run on the request's last head; its result is added here when it ends. No full run of the gate was made on this computer.
2. The list of tests failing before the change is empty: it comes from *Checks* of the description of the merged request 195, its CI run https://github.com/mariusznazar/loop2/actions/runs/47394566107 on f130c92f, whose tree is the tree of the base 3c011282 (node tests 4189 of 4189, Python directories OK, foundation check 0 errors, instruction check 0 errors and 1 warning).
3. Focused checks of every part passed on the last head: the view test files that draw hints and the screens changed, the invariant and quality tests, and the foundation check without `--skip-test-citations` (0 errors, no `listed:` line). The reviewer of the whole change ran 17 focused test files and a mutation run of the changed simulation lines (15 of 15 killed). Not run: the whole suite on this computer; mutation testing of the view, which the guidelines do not ask.
4. Walks in the running game (Windows, Chromium, local start, made-up accounts, 1280 px and 360 px with touch) were made for the screen of a map run, the column of the program and the window of a rule, the card of a map, the menu „Konto”, the band and end-of-run window and the body row. Not checked in a browser: a real phone, Firefox, Edge; hint 7 at the band of the first stick and in the window on the computer layout after the last fixes; hint 7 ending at a death and by the bar's „Usuń” of its window; a frame covered whole at a draw not counted; the row of warnings under a tall stack; the kitchen-sink page after the frame's band.
5. Own-work checks: each author report holds one; the gaps they found were closed in later slices or in the fixes.
6. The review of the whole change read, of its selection, 24 decisions whole, the other listed ones by their binding sentences, and the guideline files whole; it named no unread decision bearing on the change.
7. Form check of this description and its check of private paths: `python -B .the-way/task-cycle/request_check.py` and `private_paths_check.py` on this file, exit 0.
8. The four checks on the copy of the record: added with the link to the record.
9. Working copies left in the task's worktree: `.runs/executor-3/` (logs of the executor of slice 3), `.runs/executor-17/` and `.runs/executor-17-fc.txt` (outputs of the checks of the executor of slice 17). No directory of an earlier task stays.

## Foundation entries

1. D-482 (new, section „Tutorial” — „How the game teaches a new player.”), the cycle's (the projected entry whole with settlement rows 1, 2, 7, 8, 9, 11; *Scope* `browser-view · simulation`; *Relations* and *Verification* by the cycle; the reach under a frame by the return step): the game teaches with short hints at their places, from the data, advising nothing, once per game, over the screen moving nothing, keeping what they cover out of reach. Pair added by the cycle, for what no test holds — complies: „a changed sentence of a hint that says what is on the screen and how the game works there; a change that adds a source of warmth correcting in the same change the hint that says what warms; a hint on the cold standing in a frame over the screen at the cell of temperature in the browser, nothing under it moving”; violates: „a hint that reads „Dodaj pierwszą regułę: Zawsze → Eksploruj”, its words and the test that writes them out changed together; the words of a hint written in the code of a screen; a next hint standing only once the player did what the one before told; a change that makes a hint's sentence untrue and leaves it; a hint set in the flow of the page, pushing down the body row”.
2. D-04, the cycle's: the view also draws from a page memory of which hints stood without counting and which moments still last.
3. D-207, the cycle's: the game also saves right after a hint comes to count as shown.
4. D-40, the cycle's: `window-frame` also frames a hint. Pair — complies: „a hint of the tutorial lying over the screen with its frame in `window-frame`.”; violates: „a hint of the tutorial framed in `divider`, so that it reads as a part of what lies under it, or in the colour of its text.”
5. D-42, the cycle's: that frame keeps a 3:1 contrast too. Invariant `design-token-contrast`, the cycle's: its sentence names the frame of a hint.
6. D-44, the cycle's: the health cell is of the kind of the cell button and every hint is drawn from the shared hint frame. Pair — complies: „the health cell made with the shared button of a cell of the body row; every hint of the tutorial drawn with the shared control of the hint”; violates: „the health cell made as a frame or a button of the screen's own; a screen that draws a hint of the tutorial in a frame of its own.”
7. D-280, row 3 with the cycle's wording: the menu „Konto” holds „Pokaż podpowiedzi od nowa”, which brings back every hint.
8. D-285, the cycle's (row 10): after that click the menu stays open with the sentence. Pair — complies: „the sentence under „Pokaż podpowiedzi od nowa” in `text-secondary`”; violates: „the sentence under „Pokaż podpowiedzi od nowa” in `text`, as the address of the menu is”.
9. D-313, the cycle's (row 4): a reason from the data stands at the disabled button. Pair — complies: „the reason of the band and that of the end-of-run window read from the game's data”; violates: „the words of the reason written in the code of a screen”.
10. D-337, the cycle's: the health cell is a button and still shows the blow.
11. D-450, the cycle's (row 5): a click on the health cell opens the explanation of health, with the regain of the run's character.
12. D-407, the cycle's (*Verification* only): the tests name the screens drawing a change of the memory of the hints.
13. Row 6 of the settlements stands in the data of the game with `tests/sim/hints.test.mjs`.
14. Changed invariant tests: `tests/invariants/test_design_token_contrast.py` (docstring only); cases of `save-version` in `tests/sim/saved-game.test.mjs` and of `previous-save-programs-reader` in `tests/sim/previous-programs.test.mjs`, raised with the version to 18, no assertion weakened. No surface altered and no *Violated* mark set or cleared.
15. Tests that hold decision sentences by `decision:` lines, added or altered: `tests/sim/hints.test.mjs`, `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, `previous-programs.test.mjs`; `tests/view/hint-frame.test.mjs`, `hint-moments.test.mjs`, `hint-tracker.test.mjs`, `hints-run-screen.test.mjs`, `hints-program-panel.test.mjs`, `hints-maps-screen.test.mjs`, `menu-hints.test.mjs`, `menu-bar.test.mjs`, `add-rule-reason.test.mjs`, `body-row.test.mjs`, `body-row-explanation.test.mjs`, `body-row-cells.test.mjs`, `shared-controls.test.mjs`, `state-store.test.mjs`, `account-screen.test.mjs`, `end-question.test.mjs`.

## Minor findings

1. Some test files still say their cases fail until a part of the plan that is now in the branch. Review of the fix of the whole change: „N-1. Three test headers still say their cases fail until a slice now in the branch.” `tests/view/hints-program-panel.test.mjs:6-7`, `tests/view/hints-maps-screen.test.mjs:5-6`, `tests/view/add-rule-reason.test.mjs:7`; the return step also named the comment of `tests/view/shared-controls.test.mjs:2275-2276`.
2. The list of what tests hold in the new entry names only one kind of window. Review of the return step: „M-1. D-482's clause `tests:` names the exception for "a window of a rule" only, while the sentence names "a window of a program rule or of a rule group".” `foundations/decisions.md`, D-482 *Verification*.

## Findings outside the task's scope

1. With no earning loop the first hint reaches over the lower edge of the heading above the list of who goes (4.4 px at 1280, 6.4 px at 360). Fix of the return step, *Defects left uncorrected*: `src/browser/maps-screen.css`, rule `.maps-who-program > .hint-place`.
2. A hint's „✕” partly under a rule window is out of reach while still visible. Review of the return step, declined to judge: „A „✕” of a frame that the window of a rule overlaps only in part is made `inert` while still visible” (`react-hint.tsx`).
3. A hint drawn in a hidden browser tab might count as shown. Review of the whole change, declined to judge: „A frame drawn while the browser tab is hidden calling `onShown` from a layout effect — whether a hidden tab draws and takes results is a matter of D-207 and the clock, which the task does not settle.” Not verified.
4. On a phone the scene is wider than its area and the damage text sits 1 px over the health bar. Walk of slice 19: „At 360 px the measurement lists `div.world-area` content 330 > box 318 … on the screen of a map run”; „the box of the blow text starts 1 px above the lower edge of the box of the health bar”. Not compared with the base.
5. The words of the streak hint differ from the ones accepted with the task. Review of the whole change, declined to judge: the request must put the new words to the human (You accept by merging, 3).

## Course of the cycle

- **Task and sources:** the task „loop2: samouczek — krótkie podpowiedzi …” of plan 2 of loop2, item 22, accepted 2026-11-29, definition approved 2026-11-25 (fingerprint 23150d4e); its dependencies (items 3, 18, 19) merged; the base is main at 3c011282, after tasks 9–13 and 26 had changed what the task's facts named.
- **Process pin:** `a1037baf8e346d9c380299f8d77023628953950d`, not moved.
- **Spec:** none; the task carries every entry and left no open design choice.
- **Route:** planned slices; the change is more than one agent can hold.
- **Plan:** `plan.md` in the record: foundation entries and 20 slices (1–12, 13a, 13b, 14–19), repaired once after the orchestrator's review and amended through the cycle where slices asked.
- **Choices:** 21 choices of the planner and 39 questions and answers of the cycle, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added with the commit of the record.
