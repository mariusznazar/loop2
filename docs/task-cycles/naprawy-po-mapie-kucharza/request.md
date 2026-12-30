**State: ready** — the change is made and reviewed; four short questions below wait for your answer.

## What you will see

- **A long program name on a phone** no longer makes the screen wider than the window. On a map run and on the screen Programy the clock and the „⋯” button stay on screen.
- **A tutorial hint on a phone** no longer closes the sheet you have open. It did happen: with the sheet „Autorzy grafiki” open, the first step of the tutorial on Siedziba scrolled the page and the sheet closed. Your own scroll still closes it. Of the other sheets, the one with an item of the chest met no hint, and the card in Wiedza met none either.
- **On the map „Las — rozstaje”** the rule panel now says „Zmiana zeruje passę i czas najedzonych wędrowców.”. Other maps keep their sentences.

![The rule panel with the new sentence, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-rule-panel-new-sentence.png?raw=true)
![A map run with a long program name, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-run-long-program-name.png?raw=true)
![The sheet with the authors of the graphics still open, 360 px](https://github.com/mariusznazar/screenshots/blob/b2772fecd5afc53b3c49997bfc7ff5160e6eb86e/loop2/naprawy-po-mapie-kucharza/phone-siedziba-autorzy-grafiki.png?raw=true)

### Underneath

The rules of feeding the wanderers now stand with the rest of feeding, one place clears the counts of a map when the program changes, and two bits of repeated or dead code are gone. The game plays the same: 65 sample programs over 500 runs each gave identical results before and after, and the version of the saved game is unchanged.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some touches were never tried on the phone fix for hints: swiping the page with a finger while a hint stands, tapping outside the sheet while a hint stands, and the third step of the tutorial. Nothing was tried on a real phone or in Firefox. If one of them is wrong, a phone player sees a sheet that will not close by scrolling, or one that closes by itself. Trying the emulated cases now costs about a quarter of an hour of an agent and a review round; undoing it, nothing. A task for them costs a later session; undoing it, nothing. Letting it through costs nothing today, and the fault would show only to a player; undoing it, a correction. I recommend letting it through and trying it once on your own phone after it reaches the test server. Its weak point: a finger swipe is the usual way to scroll, and only a test without a browser checks it. Try them in this request, make a task, or let it through?
   1. Open the game on your phone and start a new character.
   2. On Siedziba open „Autorzy grafiki” while a character is away, and wait for a tutorial step.
   3. The sheet should stay open when the step appears.
   4. Swipe the page with a finger; the sheet should close. (Technical changes, 4)
2. A tutorial window, unlike a tutorial step, can still close an open sheet by scrolling the page. It takes a phone-width window used with a keyboard and several rare things at once, and was found by reading the code, not seen. Fixing it now is a one-line change with a review round; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through leaves the rare case; undoing it, nothing. I recommend letting it through, since it is close to unreachable on a phone. Its weak point: the written rule of looks now says a hint never does this, so it promises slightly more than the code does. Fix it in this request, make a task, or let it through? (Minor findings, 1)
3. During one walk in the browser the pace buttons of a map run on a phone measured about 48 by 24 px, smaller than a finger needs. The standing test of that screen passes, so this may be an error of the measurement; it was not checked further. Make a task of it? (Findings outside the task's scope, 2)
4. One check took about 20 minutes: the comparison of the game before and after, run on 65 sample programs. No open task makes it faster, and near 30 minutes an agent loses its result. A task would find whether it can run in more parts at once. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. Because a sheet now stays open under a hint, the dimming of the tutorial step lies over part of it, and the sheet covers part of the lit list. The look of hints was left alone, since the task leaves it out.
6. During the first visit, a sheet left open under a tutorial step can still be touched, though the rest of the screen cannot. This was already so where the step did not scroll the page; it now happens more often.
7. The written record of decisions about the rule panel now lists the new sentence: on a map that asks for fed wanderers, the panel says that a change clears the streak and the time of the fed wanderers. You saw the sentence in the task.
8. The tests that quote that decision now quote its new wording, and two more tests are tied to decisions: one for clearing the time of the fed when you discard changes, one for frames that do not scroll sideways.

## Cost

About 2 hours 10 minutes of agent working time, of which about 1 hour 30 minutes was waiting for tools. 107 million tokens, 104 million of them read from cache: the small model 58 million, the middle model 39 million, the large model 10 million. One round of fixes after the review. Directories of two earlier tasks still stand because the script could not tell they are no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the record of this work keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona i przejrzana; cztery krótkie pytania niżej czekają na Twoją odpowiedź.

## Co zobaczysz

- **Długa nazwa programu na telefonie** nie rozpycha już ekranu poza okno. Na przejściu mapy i na ekranie Programy zegar i „⋯” zostają na ekranie.
- **Podpowiedź samouczka na telefonie** nie zamyka już otwartego panelu na dole ekranu. To się naprawdę działo: przy otwartym panelu „Autorzy grafiki” pierwszy krok samouczka na Siedzibie przewinął stronę i panel się zamknął. Twoje własne przewinięcie dalej go zamyka. Z pozostałych paneli ten z przedmiotem skrzynki nie dostał żadnej podpowiedzi, karta w Wiedzy też nie.
- **Na mapie „Las — rozstaje”** panel reguły mówi teraz „Zmiana zeruje passę i czas najedzonych wędrowców.”. Na pozostałych mapach zdania się nie zmieniły.

### Pod spodem

Zasady karmienia wędrowców stoją teraz razem z resztą karmienia, jedno miejsce zeruje liczniki mapy po zmianie programu, a powtórzony i martwy kod zniknął. Gra zachowuje się tak samo: 65 programów wzorcowych po 500 przebiegów dało identyczne wyniki przed i po, a wersja zapisu gry się nie zmieniła.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Przy poprawce podpowiedzi nie sprawdzono kilku dotyków: przesunięcia strony palcem, gdy podpowiedź stoi, stuknięcia obok panelu w tym samym momencie i trzeciego kroku samouczka. Niczego nie sprawdzono na prawdziwym telefonie ani w Firefoksie. Jeśli coś z tego jest złe, gracz na telefonie zobaczy panel, który nie zamyka się przy przewijaniu albo zamyka się sam. Sprawdzenie teraz w udawanym telefonie to około kwadransa pracy agenta i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na później kosztuje osobną sesję. Przepuszczenie dziś nic nie kosztuje, a błąd wyszedłby dopiero u gracza. Polecam przepuścić i raz spróbować na swoim telefonie, gdy zmiana trafi na serwer testowy. Słaby punkt: przesunięcie palcem to zwykły sposób przewijania, a sprawdza go tylko test bez przeglądarki. Sprawdzić w tej prośbie, zrobić zadanie czy przepuścić?
   1. Otwórz grę na telefonie i załóż nową postać.
   2. Gdy postać jest na wyprawie, otwórz na Siedzibie „Autorzy grafiki” i poczekaj na krok samouczka.
   3. Panel powinien zostać otwarty, gdy krok się pojawi.
   4. Przesuń stronę palcem; panel powinien się zamknąć.
2. Okienko samouczka (inne niż krok) nadal może zamknąć otwarty panel, przewijając stronę. Potrzeba do tego okna szerokości telefonu obsługiwanego klawiaturą i kilku rzadkich rzeczy naraz; znalezione w kodzie, nikt tego nie widział. Poprawka to jedna linia i runda przeglądu; zadanie to osobna sesja; przepuszczenie zostawia ten rzadki przypadek. Polecam przepuścić, bo na telefonie jest to prawie nieosiągalne. Słaby punkt: zapisana zasada wyglądu mówi teraz, że żadna podpowiedź tego nie robi, więc obiecuje trochę więcej niż kod. Poprawić, zrobić zadanie czy przepuścić?
3. W jednym przejściu w przeglądarce przyciski tempa na przejściu mapy na telefonie miały około 48 na 24 piksele, za mało na palec. Stały test tego ekranu przechodzi, więc może to błąd pomiaru; dalej tego nie sprawdzano. Zrobić z tego zadanie?
4. Jedno sprawdzenie trwało około 20 minut: porównanie gry przed i po na 65 programach wzorcowych. Żadne otwarte zadanie go nie przyspiesza, a blisko 30 minut agent traci wynik. Zadanie ustaliłoby, czy da się je puścić w większej liczbie części naraz. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

5. Skoro panel zostaje otwarty pod podpowiedzią, przyciemnienie kroku samouczka leży na jego części, a panel zasłania część podświetlonej listy. Wyglądu podpowiedzi nie ruszano, bo zadanie go wyłącza.
6. Przy pierwszej wizycie panel otwarty pod krokiem samouczka da się dotknąć, choć reszty ekranu nie. Tak było już wcześniej, gdy krok nie przewijał strony; teraz zdarza się częściej.
7. Zapisana decyzja o panelu reguły wymienia nowe zdanie: na mapie, która prosi o najedzonych, panel mówi, że zmiana zeruje passę i czas najedzonych wędrowców. Zdanie widziałeś w zadaniu.
8. Testy cytujące tę decyzję cytują jej nowe brzmienie, a dwa kolejne testy są z decyzjami powiązane: jeden sprawdza, że „Porzuć zmiany” zeruje czas najedzonych, drugi, że ramki nie przewijają się w bok.

## Koszt

Około 2 godzin 10 minut pracy agentów, z czego około 1,5 godziny czekania na narzędzia. 107 milionów tokenów, z czego 104 miliony z pamięci podręcznej: mały model 58 milionów, średni 39, duży 10. Jedna runda poprawek po przeglądzie. Zostały katalogi dwóch wcześniejszych zadań, bo skrypt nie mógł ustalić, że są niepotrzebne; nic na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, żeby odnośnik do zapisu tej pracy dalej działał.

</details>

## Technical changes

- 1. Points 1 and 2: the feeding branch of `landUse` calls `feedLanded` and `usedHere` calls `portionGivenEvent`, both in `src/browser/sim/fed.ts`; `using` and `without` moved unchanged to `character.ts` (`cd4050be8`).
- 2. Point 3: one function answers where the character stands in `scene-actions.ts` (`0fcb2a46c`).
- 3. Points 5 and 6: `zeroedProgress` in `programs.ts` is called by both places, the count of the fed is zeroed by `withFedStreakZeroed`, and the condition that refused nothing left `waited-things.ts` (`b72c3f249`, `39ead79af`).
- 4. Point 4: a hint's scroll is marked until `scrollend` or the player's next act, and the sheet ignores it (`5ec624d72`); where `scrollend` never comes, a later scroll by code alone leaves the sheet open.
- 5. Point 7: `.screen` and the phone block of Programy use `minmax(0, 1fr)`, with a browser test of a long name (`1f642366f`); `main` with the functions in programs was merged before points 5 to 8 (`49a6a6a87`), and the functions added no third place that zeroes the counts.
- 6. Point 8: the sentence and its test, and D-302 (`54a26657e`, `3bba6534e`); the fixes of the review (`b6d34f87e`) and the return step (`bc692d0a2`).

## Checks

- The final gate is the CI run on the last head of this request; its result is added here when it ends.
- CI run on an earlier head `3bba6534e`: https://github.com/mariusznazar/loop2/actions/runs/52705506512 failed on `test_eslint_source_rules` alone, fixed in `b6d34f87e`; its parts 1, 3 and 4 passed.
- No full gate ran on this computer, by the limits set for this work; focused files ran per slice.
- The `sweep` comparison of 65 programs over seeds 1-500 before and after the changes of the simulation was identical (slices 1 and 3). Only one sample program uses feeding; the other tests cover the event.
- Long run: the `sweep` comparison of slice 3, about 13 minutes for the first 49 programs and about 20 minutes for the rerun of 16, on `49a6a6a87` and the slice's change; other gate runs beside it were not counted.
- Walks: point 4 in a phone browser with touch emulation; point 7 through the browser test; point 8 on a desktop and at 360 px. Not walked: a finger swipe, a tap outside a sheet under a step, the third step, a real phone, Firefox.
- Own-work checks: mutation probes on the new tests were caught (hint scroll, count of the fed, sentence, frames).
- Record checks: added with the record's link.
- Directories of earlier tasks kept by the script: `funkcje-w-programach` (branch `task/funkcje-w-programach`, uncommitted changes, no merge seen), `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).
- Working copies: none left.

## Foundation entries

- D-302, the cycle's: on a map that asks that those fed stay fed, the rule panel of the copy says that a change zeroes the streak and the time of the fed wanderers. Its *Verification* is now `none`, since tests hold all four sentences.
- D-131: *Verification* only; a test now holds the count of the fed at a discard.
- D-396: *Verification* only; the description of its tests is replaced by the parts no test holds.
- Invariant tests, surfaces and Violated marks: none. Tests holding a decision by a line `decision:`: the D-302 quotations in four files of `tests/view/` follow the new wording, a D-131 line stands in `tests/sim/fed.test.mjs`, two D-396 lines in `tests/browser/screen-layout.test.mjs`.

## Minor findings

- 1. A tutorial window's scroll still closes a sheet: "`src/browser/view/controls/react-tutorial-window.tsx:128`, `if (by !== 0) window.scrollTo({ top: window.scrollY + by });` in `makeRoomFor`. Only the step scrolls through `scrollPageForHint`." Found by the reading that completed the review of the whole change; not reproduced.

## Findings outside the task's scope

- 1. Two parts of D-131 and its test lines do not agree: "D-131, *Verification*, still lists \"what cold and hunger leave of the beaten attacks\" as unchecked. For cold a test holds it"; and "`tests/sim/fed.test.mjs`, \"the character's loss of health leaves the count of the fed\" … carries no line `decision:`". No behaviour is at stake.
- 2. From the phone walk, not confirmed: "with no editing open, on the run screen, phone-measure lists `touchAreasSmallerThan48`: „Wznów”, „1×”, „2×”, „4×” … at about 48 × 24 px"; the base was not measured.

## Course of the cycle

- **Task and sources:** independent task; fix the order of feeding rules and three faults before combat. Base `98dace9c4`, merged `main` at `b287155ad`.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, unchanged.
- **Spec:** none, the task settled every way.
- **Route:** planned slices, because points 5 to 8 waited for another branch to reach `main`.
- **Plan:** five slices, in the record.
- **Choices:** eight choices of the cycle beside those above, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** link added after the record is committed.
