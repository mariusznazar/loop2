**State: ready** — the change is made and reviewed; items 1, 2 and 3 below wait for your answer, and the rest you accept by merging.

## What you will see

When you meet the cook or the craftsman, a window now introduces the new character: its picture with no gear, the heading „Nowa postać”, what only it can do, what it cannot do, and how to add it in Siedziba. It stands at the meeting, or, if you did not see it then (you already knew the character, or you brought the hints back), at your next entry to Siedziba. Each window shows once.

The card „Wyślij na wyprawę” now says before you enter which rules of the chosen program the picked character will not carry out on this map, with the same reasons the map run shows, and for lighting a fire what the character does instead. On a phone the bottom bar adds how many rules that is.

![The craftsman's window at the meeting, computer](https://github.com/mariusznazar/screenshots/blob/d5acff8af5c089aa34a3c13fac6066c258ada3b1/loop2/nowa-postac-sie-przedstawia/okno-spotkanie-komputer.png?raw=true)

![The craftsman's window at the meeting, phone](https://github.com/mariusznazar/screenshots/blob/d5acff8af5c089aa34a3c13fac6066c258ada3b1/loop2/nowa-postac-sie-przedstawia/okno-spotkanie-telefon.png?raw=true)

![The cook's window in Siedziba, phone](https://github.com/mariusznazar/screenshots/blob/d5acff8af5c089aa34a3c13fac6066c258ada3b1/loop2/nowa-postac-sie-przedstawia/okno-kucharz-telefon.png?raw=true)

![The card with the rules Ala will not carry out, computer](https://github.com/mariusznazar/screenshots/blob/d5acff8af5c089aa34a3c13fac6066c258ada3b1/loop2/nowa-postac-sie-przedstawia/karta-komputer.png?raw=true)

![The card and the phone bar with the number of rules](https://github.com/mariusznazar/screenshots/blob/d5acff8af5c089aa34a3c13fac6066c258ada3b1/loop2/nowa-postac-sie-przedstawia/karta-i-pasek-telefon.png?raw=true)

### Underneath

The game is played exactly as before: all 60 reference programs run on 500 random seeds gave identical results before and after.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some situations were never seen in a running game: meeting the cook (only the craftsman's meeting was played), a card with a grouped rule line, a map that lets nothing in, starting an earning loop from such a card, and the window after you bring the hints back and reload the page (that last one was fixed after the walk and is held by a test alone). If one is wrong, you would see it the first time you get there. Checking them in this request costs a session in a running game and possibly a round of review; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through costs nothing today, and each case is held by a test. I recommend letting it through, since tests hold each case and the main path was walked on computer and phone. Its weak point: a test does not show how a line looks on the screen. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game, meet the craftsman and close his window with „Rozumiem”.
   2. While the band „Poznano: rzemieślnik.” still stands, bring the hints back in the account menu and reload the page; no window should stand until you enter Siedziba.
   3. Choose a map that lets nothing in, pick the craftsman with a program that lights a fire; the card should give only the reason, with no flint or lantern offered.
   4. Start an earning loop from a card that lists such rules; the loop should start.

   (Checks, 3)
2. On a computer screen of 1280 × 720 with three characters, the button „Wejdź jako …” starts below the window until you scroll. Without the new list it ends one pixel above the bottom edge; the sentence „… nie wykona” alone already pushes it out. Showing two rules and „jeszcze N” was measured and does not bring it back, so it was not made. Rebuilding the card (for example smaller character tiles, or the list under the button, which goes against the task) costs a round of design and review; undoing it, a correction. Making a task of it costs a later session; undoing it, nothing. Letting it through costs a scroll; undoing it, nothing. I recommend a task of it, since the card grows with each new character. Its weak point: the card already fits after one scroll, so the task may not be worth its cost. Rebuild it in this request, make a task of it, or let it through?
3. One check, the run that deliberately breaks the changed game code to see whether the tests notice, took 26 minutes, which is long enough to risk losing its result. The number of other test runs beside it was not counted; it ran in 2 processes because other sessions worked on this computer. A task such as „speed up the mutation check of a change in the simulation” would be a change of its own; an earlier task that sped this check up is already done. Whether it can run further in parallel is known only in part: the tool has its own switch for processes, set to 4, and this cycle allowed 2. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. If you bring the hints back, then meet a new character and reload the page before closing its window, the window waits until your next entry to Siedziba instead of standing at the meeting again. The other way was showing it on top of an old meeting, which the task forbids.
5. The picture in the window is the figure from the equipment tab, not the small portrait; and two rule groups with the same name and reason show as one line, while the count still counts every rule.
6. The cycle wrote foundation texts you have not seen at the task: the wording of the practice line of the card moved to another decision and the sentence on brought-back hints moved to another one, both to stay within the length limit of a decision; and examples of what follows and what breaks the new rules were added or rewritten for the window, the card's list and the card (Foundation entries).
7. Several tests that quote a sentence of a decision were changed or added: those of the hints, the window, the card and its new list, because sentences moved between decisions or are new (Foundation entries).

## Cost

About 2 hours of working time. The one author and all reviews ran on the strongest model, the orchestration on a smaller one; about 50 million tokens, almost all from cache. Review rounds: one review of the whole change with one fix and its review, one review of the added final step, one of the merge with the target branch. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand. The table of stages is in the record.

## How to merge

Merge with a merge commit (not squash or rebase), so the link to the record stays valid.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i sprawdzona; punkty 1, 2 i 3 czekają na Twoją odpowiedź, resztę przyjmujesz scaleniem.

## Co zobaczysz

Po spotkaniu kucharza albo rzemieślnika nową postać przedstawia okno: obrazek bez założonych rzeczy, nagłówek „Nowa postać”, co umie tylko ona, czego nie umie i jak ją założyć w Siedzibie. Stoi przy spotkaniu, a gdy go wtedy nie zobaczysz (znałeś już tę postać albo przywróciłeś podpowiedzi) — przy następnym wejściu do Siedziby. Każde okno pojawia się raz.

Karta „Wyślij na wyprawę” mówi przed wejściem, których reguł wybranego programu wybrana postać nie wykona na tej mapie, z tymi samymi powodami co w przejściu, a przy rozpalaniu ognia — co postać robi zamiast tego. Na telefonie pasek na dole dopisuje, ilu reguł to dotyczy.

Zrzuty ekranu są wyżej, w części angielskiej.

### Pod spodem

Przebieg gry się nie zmienił: wszystkie 60 programów wzorcowych na 500 ziarnach dało identyczne wyniki przed i po.

## Do Twojej decyzji

### Czego potrzebuję od Ciebie

none

### Poprawić albo przepuścić

1. Części sytuacji nikt nie widział w działającej grze: spotkania kucharza (rozegrano tylko rzemieślnika), wiersza grupy reguł na karcie, mapy, na którą nie da się nic wnieść, startu pętli z takiej karty oraz okna po przywróceniu podpowiedzi i przeładowaniu strony (to poprawiono po przejściu w przeglądarce, trzyma je tylko test). Błąd zobaczyłbyś przy pierwszym takim przypadku. Sprawdzenie tu kosztuje sesję w grze i ewentualnie rundę przeglądu; cofnięcie nic. Zadanie zostawia je niesprawdzone do tego czasu; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje, każdy przypadek trzyma test. Rekomenduję przepuścić, bo testy trzymają każdy przypadek, a główną ścieżkę przeszło się na komputerze i telefonie. Słaby punkt: test nie pokaże, jak wiersz wygląda na ekranie. Sprawdzić tu, zrobić z tego zadanie, czy przepuścić?
   Kroki sprawdzenia ręcznego (wynik wpisz jako uwagę):
   1. Uruchom grę, spotkaj rzemieślnika i zamknij jego okno przyciskiem „Rozumiem”.
   2. Gdy pasek „Poznano: rzemieślnik.” jeszcze stoi, przywróć podpowiedzi w menu konta i przeładuj stronę; okno nie powinno stanąć aż do wejścia do Siedziby.
   3. Wybierz mapę, na którą nie da się nic wnieść, i rzemieślnika z programem rozpalającym ogień; karta powinna podać sam powód, bez krzesiwa ani latarenki.
   4. Uruchom pętlę z karty z takimi regułami; pętla powinna ruszyć.

   (Checks, 3)
2. Na ekranie 1280 × 720 przy trzech postaciach przycisk „Wejdź jako …” jest poniżej okna, dopóki nie przewiniesz. Bez nowej listy kończy się piksel nad dolną krawędzią; samo zdanie „… nie wykona” już go wypycha. Dwa wiersze i „jeszcze N” zmierzono — nie przywracają przycisku, więc tego nie zrobiono. Przebudowa karty (np. mniejsze kafle postaci albo lista pod przyciskiem, co kłóci się z opisem zadania) to runda projektu i przeglądu; cofnięcie to poprawka. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie kosztuje przewinięcie; cofnięcie nic. Rekomenduję zrobić z tego zadanie, bo karta rośnie z każdą nową postacią. Słaby punkt: po jednym przewinięciu karta się mieści, więc zadanie może nie być warte kosztu. Przebudować tu, zrobić z tego zadanie, czy przepuścić?
3. Jedno sprawdzenie — celowe psucie zmienionego kodu gry, żeby zobaczyć, czy testy to zauważą — trwało 26 minut, czyli dość długo, żeby ryzykować utratę wyniku. Liczby innych przebiegów testów obok nie liczono; szło w 2 procesach, bo na komputerze pracowały inne sesje. Zadanie w rodzaju „przyspieszyć psucie kodu przy zmianie w symulacji” to osobna zmiana; wcześniejsze przyspieszenie tego sprawdzenia jest już zrobione. Czy da się bardziej zrównoleglić, wiadomo tylko częściowo: narzędzie ma własny przełącznik liczby procesów, ustawiony na 4, a w tym cyklu dozwolono 2. Zrobić z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

4. Gdy przywrócisz podpowiedzi, potem poznasz nową postać i przeładujesz stronę przed zamknięciem jej okna, okno poczeka do następnego wejścia do Siedziby, zamiast stanąć znowu przy spotkaniu. Inaczej stawałoby na starym spotkaniu, czego zadanie zabrania.
5. W oknie stoi postać z zakładki wyposażenia, nie mały portret; dwie grupy reguł o tej samej nazwie i powodzie pokazują się jednym wierszem, a licznik liczy każdą regułę.
6. Cykl napisał teksty fundamentu, których nie widziałeś przy zadaniu: brzmienie wiersza o wprawie na karcie i zdanie o przywróconych podpowiedziach przeniósł do innych decyzji (limit długości decyzji), a przy oknie, liście na karcie i karcie dopisał lub przerobił przykłady tego, co spełnia i łamie nowe reguły (Foundation entries).
7. Zmieniono albo dodano testy cytujące zdania decyzji: testy podpowiedzi, okna, karty i nowej listy, bo zdania przeszły między decyzjami albo są nowe (Foundation entries).

## Koszt

Około 2 godzin pracy. Autor i wszystkie przeglądy na najmocniejszym modelu, prowadzenie na mniejszym; około 50 mln tokenów, prawie wszystkie z pamięci podręcznej. Rundy przeglądu: przegląd całej zmiany z jedną poprawką i jej przeglądem, przegląd kroku końcowego, przegląd scalenia z gałęzią docelową. Katalogi wcześniejszych zadań zostały, bo skrypt nie umiał ustalić, że są zbędne; nic w tym PR-ze na nie nie czeka, możesz je usunąć ręcznie. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Scal commitem scalającym (nie squash ani rebase), żeby link do zapisu cyklu działał.

</details>

## Technical changes

The windows: `src/browser/sim/data/hints.ts` (`cookWindow`, `craftsmanWindow`, moment `archetypeMet`), `tutorial-tracker.ts` (when and in which order), `tutorial-layer.tsx`, `archetype-picture.tsx`. The card's list: `src/browser/sim/unusable-rules.ts`, judged by the same function as the map run (`outsideRule` in `understanding.ts`), words in `view/unusable-rule-words.ts`, drawn in `send-card.tsx` and `maps-phone-bar.tsx`. The fix of the review's findings (`8e3ac742e`): a window brought back does not stand at an old band after a reload, equal rule groups give one line, tests for the order of causes. The return step (`4ea2c9ea3`) corrected the verification of D-329 and added one test. The decisions were renumbered to D-1019 and D-1020 (`55aac2e80`) and the target branch merged (`8a8097126`).

## Checks

1. The final gate is the CI run on the request's last head; its result is added here when it ends. No full gate ran on this computer.
2. Runs on this computer: build, ESLint and Prettier on changed files, affected test files, all 3434 tests of `tests/view` and `tests/sim` on the merged tree, the foundation check (0 errors), the instruction check, StrykerJS on the changed simulation functions, the proof that no play changed (60 of 60 sweep files identical). `tests/view/*` once failed in 4 tests of one file whose hand-made data lacked a field; the fixture was corrected and the file passes. The function-size test failed once (`createTutorialTracker` 204 of 200 lines) and passed after a move.
3. Not walked in a browser: the cook's meeting, a grouped line on the card, a map that lets nothing in, an earning loop from such a card, the reload fix; the walk was made before the last edit of the first commit. Screen readers and browsers other than Chromium were not tried. Not run locally: server, deploy, Docker, account and browser tests; CI holds them.
4. Own-work check of the author: the requirement most likely to be missed was not named in advance; each requirement was checked by a test or a walk, and the review found two misses that the fix closed.
5. Long run: the second StrykerJS run of the whole-change review, 26 min 7 s on `18dff0c49`, other runs beside it not counted.
6. Record checks: added after the record is committed.
7. Directories of earlier tasks left standing: `rzeczy-z-pieca` (`task/rzeczy-z-pieca`, commits not on origin), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), `base` (detached base copy of no task), `wybor-rzeczy-w-regule` (`task/wybor-rzeczy-w-regule`, commits not on origin at the start of the cycle).

## Foundation entries

- D-1019 (new, row 1; the cycle's for its pair of examples): each archetype met on a map has its own window, at the meeting or else at the next entry to Siedziba. Complies: "a change that gives the cook its dishes correcting in the same change the point that says they are still to come". Violates: "an archetype that gains a spell while its window says it casts none".
- D-1020 (new, rows 3 and 4; the cycle's for its pair of examples): the card lists before the entry every rule the character will certainly not carry out; only lighting a fire gets another action. Complies: "at a page area 360 px wide a long line breaking inside the card". Violates: "a line cut at the edge of the card, or one that widens it".
- D-272 (row 2): the window has the figure of the archetype at its top, with no gear.
- D-329 (row 5; the cycle's for its rewritten pair): the list stands after the warnings and the phone bar counts the rules; its practice line moved to D-489. Complies: "in a window of 1280 × 720 px the card beside „Cel”, staying in the window while the page scrolls on from the moment the page has scrolled it to the top of the window (D-504); at a page area 360 px wide the bar at the bottom of the window while the card lies below it". Violates: "at a page area 360 px wide no bar at the bottom while the card lies below the window; the card under the left column at 1280 px".
- D-489 (the cycle's): holds the two wordings of the practice line, moved unchanged from D-329.
- D-482 (row 1): names the archetype's window among the windows; its sentence on brought-back hints moved to D-528.
- D-528 (row 1; the cycle's for the moved sentence): when hints return, with the exception that the archetype's window returns at the next entry to Siedziba.
- Tests that hold a sentence of a decision: new in `tests/sim/hints.test.mjs`, `tests/sim/unusable-rules.test.mjs`, `tests/view/tutorial-archetype-window.test.mjs`, `tests/view/unusable-rules-card.test.mjs`; quotations moved to D-489 and D-528 and the sentences of D-329 updated in `send-card` and the tutorial tests of `tests/view`.

## Minor findings

Two comments in `src/browser/view/tutorial-tracker.ts` no longer tell the whole of `spent`: "the comment over `createTutorialTracker` says "the memory starts empty", and the one over `spent` says "The occasions that went on at a restore", while `spent` now also starts with the meetings of `spentAtLoad`" (review of the fix).

## Findings outside the task's scope

Double spaces in the prose of D-121 ("teaches;  the flint made of what lies on") and D-581 (after "violates:") of the decision log, both older than this task; the author's report names them as left uncorrected.

## Course of the cycle

- **Task and sources:** „loop2: nowa postać się przedstawia, a karta wysyłania mówi, których reguł programu nie wykona”, an independent task, accepted 2026-12-28; base main with the cook.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`.
- **Spec:** none; the task and its five settlements leave no open design choice.
- **Route:** one author without a plan: two connected features of the view and the simulation that one agent can hold.
- **Plan:** none.
- **Choices:** 4, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
