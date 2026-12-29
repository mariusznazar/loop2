**State: ready** — ready to merge once CI is green; two items under "Fix or let through" wait for your answer.

## What you will see

Pressing "Rozumiem", or anywhere else on a tutorial hint, now closes or answers the hint alone. The window of the large map stays open under it.

Other windows and menus behaved the same way and are fixed in the same one place: the menu "Konto", the menu "⋯" (in the header of a map run and at a condition in the program editor), the details of an item in the chest, the details of an item on "Wiedza", the window "Autorzy grafiki" and the explanation of the resurrection plaque. The first three were walked in a running copy of the game ("⋯" only in the map run header); the rest share the block the large map window is made of.

Escape works as before: it closes the open window first and the hint only at the next press. The three small tidy-ups from the earlier request are done.

### Underneath

One shared function says whether a press landed on a hint, and the three places that close something at a press outside ask it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Parts of the fix were not tried in a running copy of the game: the details of an item, the credits window and the plaque explanation under a hint, the phone sheet, a tutorial window over an open block, and Enter on "Rozumiem" from the keyboard. If one behaves differently, a player loses the open window when pressing the hint, as before this change. Trying them now costs another session and a review round, and no easy way is known to make a hint appear on those screens; undoing it, nothing. A task of it costs a later session; undoing it, nothing. Letting it through costs nothing now; undoing it, a small correction. I recommend letting it through, since they share the code that tests hold. The weak point: jsdom tests do not place windows over each other as a browser does. Try them in this request, make a task of it, or let it through? (Checks, 4)
2. Three things next to this task, none made worse by it. On a phone, a hint that appears may scroll the page and so close an open sheet (read from code, not tried). A finger tap on a hint during a map run also removes the mark from a tapped map tile (read from code, not tried). A tutorial window standing over an open large map window would let presses reach that window (probed with a hand-made dimming; not known to happen in play). Fixing them here costs a round of work and review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting them through costs nothing now; a player may meet the first one. I recommend a task for the first only. The weak point: nobody has seen it happen. Fix in this request, make a task of it, or let them through? (Findings outside the task's scope, 1 to 3)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. A press anywhere on a hint counts, its text too, not only its buttons; otherwise a press on the text would still close the window.
4. The task asked for a test that catches the cooking check answering "yes" always, at one place in the code. At that place the check can never refuse, so no test can fail there; the test checks the function itself, and three older tests already caught the same mistake there. The dead line stays, because the parallel cook's-map work changes that function. The day's advisor decided this in your name, not yet confirmed by you, and noted its removal for the tidy-up review after that map.
5. One new decision: a press on a tutorial step or window is not a press outside anything the player opened.
6. Tests that hold a decision's sentence were added: for the new decision, and one for who may cook at the camp.

## Cost

About 35 minutes of agents' working time and 23.1 million tokens (mostly read from cache): 19.6 million on Sonnet, 3.5 million on Opus. One review of the whole change, one small fix of a minor finding and one review of it. Table of stages: in the record, linked below.

Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

A merge commit that keeps the commits, so that the link to the record survives.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — do scalenia po zielonym CI; dwie pozycje w „Popraw albo przepuść” czekają na Twoją odpowiedź.

## Co zobaczysz

Naciśnięcie „Rozumiem”, i każdego innego miejsca podpowiedzi samouczka, dotyczy już tylko podpowiedzi. Okno dużej mapy zostaje pod nią otwarte.

Tak samo zachowywały się inne okna i menu i wszystkie są poprawione w jednym miejscu: menu „Konto”, menu „⋯” (w nagłówku przebiegu mapy i przy warunku w edytorze programu), szczegóły rzeczy w skrzyni, szczegóły rzeczy na „Wiedzy”, okno „Autorzy grafiki” i objaśnienie tabliczki wskrzeszeń. Trzy pierwsze sprawdzone w uruchomionej grze („⋯” tylko w nagłówku przebiegu); pozostałe stoją na tym samym bloku co okno dużej mapy.

Escape działa jak dotąd: najpierw zamyka otwarte okno, podpowiedź dopiero przy następnym naciśnięciu. Trzy drobne porządki z wcześniejszej prośby są zrobione.

### Pod spodem

Jedna wspólna funkcja mówi, czy naciśnięcie padło na podpowiedź, i pytają ją trzy miejsca, które zamykają coś po kliknięciu obok.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Popraw albo przepuść

1. Części poprawki nie sprawdzono w uruchomionej grze: szczegółów rzeczy, okna autorów i objaśnienia tabliczki pod podpowiedzią, arkusza na telefonie, okna samouczka nad otwartym blokiem i Entera na „Rozumiem”. Jeśli któreś zachowa się inaczej, gracz straci otwarte okno jak przed zmianą. Sprawdzenie teraz to kolejna sesja i runda przeglądu, a nie ma łatwego sposobu, żeby wywołać podpowiedź na tych ekranach; cofnięcie nic nie kosztuje. Zadanie na później to osobna sesja; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; cofnięcie to mała poprawka. Rekomenduję przepuścić, bo to ten sam kod, który trzymają testy. Słaby punkt: testy bez przeglądarki nie układają okien jedno nad drugim. Sprawdzić w tej prośbie, zrobić zadanie czy przepuścić? (Checks, 4)
2. Trzy rzeczy obok zadania, żadnej ta zmiana nie pogarsza. Na telefonie pojawiająca się podpowiedź może przewinąć stronę i przez to zamknąć otwarty arkusz (z czytania kodu, niesprawdzone). Stuknięcie palcem w podpowiedź w czasie przebiegu zdejmuje też zaznaczenie stukniętego pola mapy (z czytania kodu, niesprawdzone). Okno samouczka stojące nad otwartym oknem dużej mapy przepuszczałoby do niego naciśnięcia (sprawdzone z ręcznie wstawionym przyciemnieniem; nie wiadomo, czy zdarza się w grze). Poprawka tutaj to runda pracy i przeglądu; cofnięcie nic. Zadanie to osobna sesja; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje, a gracz może trafić na pierwszą. Rekomenduję zadanie tylko dla pierwszej. Słaby punkt: nikt tego nie widział. Poprawić w tej prośbie, zrobić zadanie czy przepuścić? (Findings outside the task's scope, 1–3)

### Akceptujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś nie pasuje, powiedz która.

3. Liczy się naciśnięcie w dowolnym miejscu podpowiedzi, także w tekst; inaczej kliknięcie w tekst dalej zamykałoby okno.
4. Zadanie prosiło o test, który złapie sprawdzenie gotowania zawsze odpowiadające „tak” w jednym miejscu kodu. W tym miejscu nie może ono nigdy odmówić, więc żaden test tam nie padnie; nowy test sprawdza samą funkcję, a trzy starsze już ten błąd w niej łapały. Martwa linijka zostaje, bo praca nad mapą kucharza zmienia tę funkcję. Zdecydował o tym za Ciebie doradca dnia (przez Ciebie niepotwierdzone) i dopisał usunięcie do przeglądu porządku po tej mapie.
5. Jedna nowa decyzja: naciśnięcie kroku albo okna samouczka nie jest naciśnięciem poza czymkolwiek, co gracz otworzył.
6. Doszły testy trzymające zdanie decyzji: dla nowej decyzji i jeden o tym, kto może gotować w obozie.

## Koszt

Około 35 minut pracy agentów i 23,1 mln tokenów (większość z pamięci podręcznej): 19,6 mln Sonnet, 3,5 mln Opus. Jeden przegląd całej zmiany, jedna mała poprawka drobnej uwagi i jej przegląd. Tabela etapów jest w zapisie przebiegu.

Katalogi wcześniejszych zadań zostały, bo skrypt nie mógł stwierdzić, że są już niepotrzebne; nic na nie nie czeka, można je usunąć ręcznie.

## Jak scalić

Commitem scalającym, który zachowuje commity, żeby link do zapisu przebiegu przetrwał.

</details>

## Technical changes

- A press on a hint no longer counts as a press outside an open block or menu; this is the whole behaviour change. `onHint` in `src/browser/view/controls/tutorial-reach.ts`, asked by the listeners of `over-screen.tsx`, `controls/react-more-menu.tsx` and `menu-bar.tsx` (commit `33b3cd5fd`).
- Two guideline sentences and one comment now say what the code does: a missing resource row, and an action whose row has `minutes: null` (commit `d2b720ebe`); a repeated sentence taken out of the styleguide (`7bcf18166`).
- A test states the refusal of `cooksAt` directly (`4b11f1d86`).
- Fix of the review's minor finding, a comment wrapped (`a61a851f5`); return step, one line in a test header (`3adc5546b`).

## Checks

1. The final gate is the CI run on the last head; its result is added here once it ends.
2. Local, named files only: build exit 0; 497 tests in twelve named view and simulation files exit 0; after the fix 214 tests in two named files and 289 in five exit 0; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors, 0 warnings; Prettier and ESLint on the files of the last two commits exit 0.
3. Own-work check of the author: in a real headless browser "Rozumiem" of a hint leaves the large map window open; it held. Guards broken on purpose failed their tests.
4. Not tried in a browser: item details, credits window, plaque explanation, phone sheet, a tutorial window, Enter from the keyboard. The full gate and whole test directories were not run on this computer. No screenshot: no look changes.
5. Directories of earlier tasks left standing: `pierwsza-mapa-kucharza` on `task/pierwsza-mapa-kucharza` (commits not on origin, not merged); `testy-karty-i-python` on `task/testy-karty-i-python` (uncommitted changes); `base`, detached (a base copy named for no task).
6. Checks on this description and on the record: added after the record is committed.

## Foundation entries

- `D-1130`, the cycle's: a press on a step or a window of the tutorial, anywhere on it, is no click outside anything the player opened; the block over the screen and the menus "⋯" and "Konto" stay open.
- Tests with a `decision:` line added: of `D-1130` in `tests/view/map-window.test.mjs`, `menu-bar.test.mjs` and `tutorial-step-reach.test.mjs`; of `D-1026` in `tests/sim/camp-cooking-pick.test.mjs`.

## Minor findings

1. A comment sends the reader to the wrong test file for the new case of the "⋯" menu; no one using the game feels it. Reviewer: "the module comment says that `tests/view/shared-controls.test.mjs` "holds each case of it". Since this change the case of a press on a hint stands in `tests/view/tutorial-step-reach.test.mjs`". `src/browser/view/controls/react-more-menu.tsx:8-9`.

## Findings outside the task's scope

1. A hint appearing on a phone may close an open sheet; not verified. Author: "in the phone layout a sheet closes when the page scrolls (D-503), and a step that comes to stand may scroll the page to its element, so a hint appearing (not a press on it) may close an open sheet."
2. A finger tap on a hint takes off the mark of a tapped tile; small. Author: "on a map run, a tap with a finger anywhere but on a drawing of the terrain, a hint included, takes off the mark of a tapped tile". `src/browser/view/run-screen.tsx`, the `pointerup` listener.
3. A modal tutorial window over an open large map window would leave that window in reach; whether play reaches that state is not established. Reviewer: "presses on the visible part of the map window would still reach it, and a press on the bare edge of the page would close it, although D-482 puts everything under a window of the tutorial out of reach". `src/browser/view/controls/tutorial-reach.ts` (`holdOutOfReach`), `src/browser/view/tutorial-layer.tsx:570-573`.
4. A cooking check in the waiting list never refuses anything, and its comment is untrue; no effect in the game. Author: "`!cooksDish(action) || cooksAt(character, action)` (line 55) is true for every rule that reaches it". `src/browser/sim/waited-things.ts:54-55`.

## Course of the cycle

- **Task and sources:** pressing a tutorial hint closes the hint alone, and three small tidy-ups; an independent task, document of 2026-12-30.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, a small change.
- **Plan:** none.
- **Choices:** 3, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
