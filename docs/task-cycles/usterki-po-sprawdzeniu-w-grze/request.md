**State: ready** — the two items under "Fix or let through" wait for your answer; neither blocks the merge.

## What you will see

- **The "start anew" window fits the screen** on a computer and on a phone. Its title, the red sentences and both buttons stay in place; only the tick boxes and their explanations scroll. Its words did not change.
- **A sentence about a loss stays bright beside a tutorial hint**, and its "Zamknij" works by mouse, touch and keyboard. It closes only that sentence. The hint does not cover it, and the tutorial window stands below it.
- **The keyboard ring on the joined buttons** (the pace and the connector of a condition) has a dark strip under it, so it stands apart from the selected button.
- **After "Spróbuj ponownie" in the owner panel** the screen takes the focus with no ring around it.

Reset window, computer, before and after:

![reset window before, computer](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-reset-computer.png?raw=true)
![reset window after, computer](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-reset-computer.png?raw=true)

Reset window, phone, before and after:

![reset window before, phone](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-reset-phone.png?raw=true)
![reset window after, phone](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-reset-phone.png?raw=true)

Loss sentence beside a hint, phone, before and after:

![loss sentence beside a hint before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-step-loss-phone.png?raw=true)
![loss sentence beside a hint after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-step-loss-phone.png?raw=true)

Ring on the pace, before and after (the "before" picture was made on the new code with the strip switched off):

![ring on the pace before](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/before-pace-neighbour.png?raw=true)
![ring on the pace after](https://github.com/mariusznazar/screenshots/blob/cb9065d54fd1027f5e79ac393e77dff364e5d85a/loop2/usterki-po-sprawdzeniu-w-grze/after-pace-neighbour.png?raw=true)

**Ring around the whole screen on keyboard entry** (looked at, nothing changed): entering from the menu bar shows none; entering from the content of a screen (from Siedziba to Mapy, and from a link to a character's page) does show it.

**The seven behaviours of pull request 235** were all seen in the running game, and no defect was found: "Zakłada włócznię" in the "Teraz" line and in the chronicle; "Włócznia pękła" in the chronicle; "Bierze włócznię z plecaka do ręki" in the chronicle; taken-off things reach the chest before the loot after a loop; "Zdejmij" in a loop with a full chest is refused with "skrzynka pełna"; the login limit sentence appears at the sixth wrong attempt; the "Konto" menu over Siedziba and Mapy has all four items clickable, on both sizes.

### Underneath

Screen layout, focus and the reach of tutorial hints in the browser view; three decisions gained the exception for "Zamknij". The branch holds the current main, the fix of saving after a lost answer included.

## For you to decide

### Needed from you

none

### Fix or let through

1. A tutorial step has a fault like the one fixed for the tutorial window. A player who uses the keyboard, has a very long loss sentence on a phone and scrolls away from the step can have a focused button of the step out of view until the focus reaches "Zamknij". Fixing it in this request costs one round of correction with its review and changes a rule that a step scrolls only once; undoing it, a small correction. Making a task of it costs a later session; undoing it, nothing. Letting it through costs nothing now; undoing it, nothing. I recommend letting it through, since it needs a very long sentence and a player who scrolls away. Its weak point: a keyboard player who does meet it sees no focus for a few presses. Fix it here, make a task of it, or let it through? (Findings outside the task's scope, 1)
2. The change was not tried on a real phone, only in an emulated one. The address bar of a phone browser changes the visible height, so the reset window could stand differently there; you would see it at the next reset on the phone. Make a task of it? (Checks, 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. While a loss sentence stands beside a hint, the game itself moves Tab round the buttons of the hint and "Zamknij"; at every other hint the browser's own order stays, so the keyboard does not change there.
4. With a very long loss sentence the tutorial window stands below it and is small or out of sight until the page is scrolled or the sentence closed. Covering the sentence was the other way, and you asked for it to stay uncovered.
5. The reset window scrolls itself into view when it opens and after a tick, rather than moving to the middle of the screen, which you had turned down.
6. A new rule of the game's look, written by the cycle: when a long loss sentence leaves the tutorial window too little room, a button that takes the focus from the keyboard scrolls the page until the window stands whole; a click and the opening scroll nothing.
7. The tests that hold sentences of the game's decisions were changed: they now name the exception for "Zamknij" and cover the new switch look and the window beside a loss sentence.

## Cost

About 1 hour of agents' working time. The author, the reviewers and the return step ran on Claude Opus 5.6 (30.0 million tokens), the orchestration on Claude Sonnet 5.6 (6.3 million); nearly all of it was read from the cache. One fix round after the review of the whole change. Table of stages: see the record linked below. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record survives. The foundation has waited for a review through 120 merges since the tag of the last review; the backlog already holds the task "Przegląd fundamentu loop2", the skill the-way-review-foundation started in a session in this repository, and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — dwie pozycje w „Naprawić czy przepuścić” czekają na odpowiedź; żadna nie blokuje scalenia.

## Co zobaczysz

- **Okno „Zacznij od nowa” mieści się na ekranie** na komputerze i telefonie. Tytuł, czerwone zdania i oba przyciski stoją w miejscu; przewijają się tylko pola z objaśnieniami. Słowa się nie zmieniły.
- **Zdanie o stracie stoi jasne przy podpowiedzi samouczka**, a jego „Zamknij” działa myszą, dotykiem i klawiaturą. Zamyka tylko to zdanie. Podpowiedź go nie zasłania, a okno samouczka staje pod nim.
- **Obwódka klawiatury na złączonych przyciskach** (tempo i łącznik warunku) ma pod sobą ciemny pasek, więc odcina się od wybranego przycisku.
- **Po „Spróbuj ponownie” w panelu właściciela** ekran dostaje fokus bez obwódki.

Zrzuty przed i po są wyżej, w części angielskiej.

**Obwódka wokół całego ekranu przy wejściu klawiaturą** (tylko sprawdzone): po wejściu z paska menu jej nie ma; po wejściu z treści ekranu (z Siedziby na Mapy i z linku na stronę postaci) się pojawia.

**Siedem zachowań z prośby #235** widziano w uruchomionej grze, bez usterek: „Zakłada włócznię” w wierszu „Teraz” i w kronice; „Włócznia pękła” w kronice; „Bierze włócznię z plecaka do ręki” w kronice; po pętli rzeczy zdjęte wchodzą do skrzynki przed łupem; „Zdejmij” w pętli przy pełnej skrzynce odmawia słowami „skrzynka pełna”; zdanie limitu logowania pojawia się przy szóstej błędnej próbie; menu „Konto” nad Siedzibą i Mapami ma wszystkie cztery pozycje do kliknięcia, na obu rozmiarach.

### Pod spodem

Układ ekranów, fokus i zasięg podpowiedzi w przeglądarce; trzy decyzje dostały wyjątek dla „Zamknij”. Gałąź zawiera aktualny main, razem z poprawką zapisu po zgubionej odpowiedzi.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Naprawić czy przepuścić

1. Krok samouczka ma usterkę podobną do tej naprawionej w oknie. Gracz z klawiaturą, z bardzo długim zdaniem o stracie na telefonie, który odwinie stronę od kroku, może mieć przycisk z fokusem poza widokiem, dopóki fokus nie dojdzie do „Zamknij”. Naprawa tutaj kosztuje jedną rundę poprawki z przeglądem i zmienia regułę, że krok przewija tylko raz; cofnięcie to mała poprawka. Zadanie na później kosztuje osobną sesję; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje; cofnięcie nic. Radzę przepuścić, bo trzeba bardzo długiego zdania i odwinięcia strony. Słaba strona: kto na to trafi, przez kilka naciśnięć nie widzi fokusu. Naprawić tutaj, zrobić z tego zadanie, czy przepuścić?
2. Zmiany nie sprawdzono na prawdziwym telefonie, tylko w emulacji. Pasek adresu przeglądarki zmienia widoczną wysokość, więc okno resetu może tam stać inaczej; zobaczysz to przy najbliższym resecie na telefonie. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś ci nie pasuje, wskaż ją.

3. Gdy przy podpowiedzi stoi zdanie o stracie, gra sama prowadzi Tab w kółko po przyciskach podpowiedzi i „Zamknij”; przy innych podpowiedziach zostaje kolejność przeglądarki.
4. Przy bardzo długim zdaniu o stracie okno samouczka stoi pod nim i jest małe albo poza widokiem, dopóki nie przewiniesz strony albo nie zamkniesz zdania. Drugim wyjściem było zasłonięcie zdania, a ma ono zostać odsłonięte.
5. Okno resetu samo przewija się do widoku po otwarciu i po zaznaczeniu pola, zamiast przenosić się na środek ekranu, co odrzuciłeś.
6. Nowa reguła wyglądu, zapisana przez cykl: gdy długie zdanie o stracie zostawia oknu samouczka za mało miejsca, przycisk z fokusem z klawiatury przewija stronę, aż okno stoi całe; kliknięcie i otwarcie nie przewijają.
7. Zmieniły się testy trzymające zdania decyzji gry: nazywają teraz wyjątek dla „Zamknij” i obejmują nowy wygląd przełącznika oraz okno przy zdaniu o stracie.

## Koszt

Około godziny pracy agentów. Autor, recenzenci i krok domykający pracowali na Claude Opus 5.6 (30,0 mln tokenów), prowadzenie na Claude Sonnet 5.6 (6,3 mln); prawie wszystko z pamięci podręcznej. Jedna runda poprawki po przeglądzie całości. Tabela etapów jest w zapisie cyklu. Stoją jeszcze katalogi wcześniejszych zadań; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, żeby odnośnik do zapisu cyklu przetrwał. Fundament czeka na przegląd od 120 scaleń; w backlogu jest już zadanie „Przegląd fundamentu loop2” (skill the-way-review-foundation, w sesji w tym repozytorium). Ta prośba na nie nie czeka.

</details>

## Technical changes

- The reset window: the red sentences, title and buttons are fixed and the fields scroll between them; on the phone at 360 x 740 the worst set keeps 416 px for the fields and the tallest field takes 143 px, so one layout serves both sizes.
- The loss sentence: its layer is above the hint's dimming, the reach of a hint excepts its "Zamknij", the frame of a step keeps off it and the window stands below it; the "Konto" menu was raised one layer so that the sentence does not cover it.
- The strip under the ring is a shadow in the colour of the page, also on the kitchen-sink sample.
- "Spróbuj ponownie" focuses the panel without a visible focus.
- The fix of the review's one Minor finding: a button of the tutorial window focused from the keyboard scrolls the page when there is less room than it needs.
- The return step: one styleguide point and three comments.

## Checks

1. The final gate is the CI run on the last head; its result is added here when it ends. The full `npm test` was not run on this computer. The list of tests failing before the change is empty, taken from request #235 (the tree of the base `31fa7b98` equals the tree of its merged head).
2. A real phone, Firefox, Edge and a screen reader were not checked; they matter for the reset window's height and the focus ring.
3. Node tests of the browser view on the merged tree: `npm run build`, `node --test tests/view/*.test.mjs`, exit 0, 3147 pass; `foundation_check.py` and `check_instructions.py` exit 0. The author saw the new tests fail before the code.
4. Own-work check: the author named "Zamknij" by keyboard as the likeliest miss, found that the browser's own Tab never reached it on the base, and checked the change at both sizes.
5. Reviews: the whole change PASS with one Minor, the fix PASS, the return step PASS. One of four trial breakages in the fix review survived the tests (see Minor findings, 1). The return step's reviewer read the styleguide and three decisions only in the passages it judged; the review of the whole change read them whole. The review of the whole change read ten decisions concerning the change only in part at first; it then read them whole, with no change of verdict.
6. Screenshots: both sizes, computer and phone, of every changed screen; the "before" of the pace was made on the new code with the strip off.
7. Form and privacy checks of this description, and the checks of the record copy: added with the record's link.
8. Working copies left: none. Directories of earlier tasks kept: `scena-na-three-js` (branch `task/scena-na-three-js`, commits not on origin, not merged), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task), `zapis-po-zgubionej-odpowiedzi` (branch `task/zapis-po-zgubionej-odpowiedzi`, not merged when the script ran).

## Foundation entries

- D-482 (row 2): while a hint of a first visit or a window stands, everything under it is out of reach save its own buttons and what D-529 excepts.
- D-529 (row 2): a sentence of a loss stays light and its "Zamknij" works by mouse, touch and keyboard; a window stands below it, and Tab goes round the hint's buttons and "Zamknij".
- D-536 (row 2): the frame of a step keeps off each sentence of a loss that stands.
- A styleguide rule with *Decision* none, the cycle's: where a long loss sentence leaves the tutorial window less room than a button needs, a button that takes the focus from the keyboard scrolls the page until the window stands whole; a click and the opening do not.
- Tests whose `decision:` lines changed: `tests/view/tutorial-step-reach.test.mjs`, `tests/view/tutorial-step.test.mjs`, `tests/view/tutorial-window.test.mjs`, `tests/view/shared-controls.test.mjs`. No invariant test changed.

## Minor findings

1. No test holds that a click or a tap on the tutorial window scrolls nothing; the behaviour is right in the browser. `makeRoomFor` in `src/browser/view/controls/react-tutorial-window.tsx`.
2. The strip under the focus ring uses the colour role `page` for something its table of roles does not name; nothing visible is wrong. The rule of `.joined-switch > .button.pace:focus-visible` in `src/browser/styles.css` and the row `page` in `guidelines/styleguide-browser-view.md`.
3. The new styleguide point says the page scrolls until the window stands whole, while a window taller than the screen scrolls inside instead. `guidelines/styleguide-browser-view.md`, "Hints of the tutorial".
4. Three comments still give the reach without the exception for "Zamknij": `src/browser/view/tutorial-tracker.ts` line 249, `src/browser/view/page-places.ts` line 216, `src/browser/view/tutorial-layer.tsx` line 11.

## Findings outside the task's scope

1. A tutorial step can leave a focused button out of view after the player scrolls away, with a very long loss sentence on a phone. `goRound` in `src/browser/view/controls/tutorial-reach.ts` with `react-tutorial-step.tsx`; a fix would touch D-536.

## Course of the cycle

- **Task and sources:** four defects confirmed in the running game (reset window, "Zamknij" beside a hint, two keyboard rings); an independent task.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none; the questions of the task settled every open choice.
- **Route:** one author without a plan, four small changes in one part.
- **Plan:** none.
- **Choices:** 2, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** added with the next push.
