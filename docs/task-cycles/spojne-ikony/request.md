**State: ready** — the advisor of the day answered items 1 and 2 (let both through) and item 3 waits for an answer; the rest you accept by merging.

## What you will see

The pictures of things, resources, creatures, archetypes, buildings and actions are now the game's own coloured pixel drawings, taken square for square from the accepted sheets. An action stands on a coloured plate of its kind everywhere the game shows it; an unavailable action turns grey, drawing and plate. An animal in a circle of the map has a thin outline in the colour of the frame. The action "Ugotuj garnek" is now "Ugotuj w garnku". "Kopnij w łapę" keeps its drawing, since the change of the fight has not merged yet. A test now stops a change that gives one picture two meanings, and the skill for the game's pictures holds the rules of drawing icons and the pictures reserved for planned things.

Computer layout:

![The pick of fight actions, unavailable ones in grey](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-pick-unavailable.png?raw=true)

![The pick of fire actions, plates of two kinds](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-pick-fire.png?raw=true)

![A map run: "Teraz", "Potem" and the badge over the head](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-now-next-badge.png?raw=true)

![The rules of a program](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-program-rules.png?raw=true)

![Plaques of a discovery](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-discovery-plaques.png?raw=true)

![Circles of the map with a wolf](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-map-circles.png?raw=true)

![A circle of the map dimmed by a search](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-map-circles-dimmed.png?raw=true)

![The knowledge screen, actions](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-knowledge.png?raw=true)

![The chest and the details of a berry](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-chest.png?raw=true)

Phone layout:

![The pick of fight actions on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-pick-unavailable.png?raw=true)

![A map run on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-now-next-badge.png?raw=true)

![Small plaques of a discovery on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-discovery-plaques.png?raw=true)

![Circles of the map on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-map-circles.png?raw=true)

![A dimmed circle of the map on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-map-circles-dimmed.png?raw=true)

![The knowledge screen on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-knowledge.png?raw=true)

![The chest on the phone](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-chest.png?raw=true)

### Underneath

One place in the code now draws every icon and its plate, and each action says in the game's data which plate it stands on. The test server receives it only when you deploy.

## For you to decide

### Needed from you

none

### Fix or let through

1. Some places were not looked at in the running game: a used-up resource on the drawing of the map, a gathered thing in flight, a bear in a circle of the map, the grey picture of a thing in a blocked button, other browsers, a sharp screen and a real phone. On a phone the line under "Teraz" breaks in two, and it was not compared with the game before the change. If something looks wrong there, a player sees it first. Checking here costs a session and a round of review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing now, and a fault shows in play; undoing it, one correction. I recommend letting it through and looking on your phone after the deployment, since the same drawing code showed rightly in the places that were looked at. Its weak point: the grey picture in a button is held by a test only, never by eye. Check it in this request, make a task of it, or let it through? The steps by hand:
   1. Open the game on your phone, start a run on a map and read the line under "Teraz".
   2. Gather something and watch the picture fly.
   3. Open the drawing of the map and find a used-up resource: it should be dimmed.
   4. On the screen of the character look at a blocked place of the gear: its picture should be grey.
2. The review of the whole change read 14 of 547 selected decisions whole, and did not read the list of the others to its end. A decision it missed could contradict the change without anyone seeing it. Having a fresh reviewer read the rest costs one more review; undoing it, nothing. A task costs a later session; undoing it, nothing. Letting it through costs nothing now; a contradiction would show in the next review of the foundation. I recommend letting it through, since every decision about icons that was found is among those read. Its weak point: the finding of the decisions rested on a search for words. Read the rest in this request, make a task of it, or let it through?
3. The slowest of the four parts of the automatic check took almost 16 minutes in one run; how many other runs went beside it was not counted. Past 30 minutes its result is lost to the agent that waits for it. A task to speed it up (name: "loop2: speed up the slowest part of the tests in CI") costs a later session, and would start by finding out whether it can be split further; undoing it, nothing. Letting it be costs nothing now and leaves each request waiting that long; undoing it, nothing. I recommend making the task, since every later change pays that wait. Its weak point: one long run may be chance, another run of the same part took 11 minutes. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. A small icon on the drawing of the map, where 16 px does not fit, may have slightly soft edges. Rounding it made two icons overlap.
5. The test of the authors' credits now knows the game's own drawing by its form alone. A foreign picture redrawn in that form would pass without a credit.
6. A new rule the task did not ask for: the frame of a discovery plaque must stay clearly visible (at least 3:1) on each of the five plate colours. It holds today.
7. Three recorded decisions got new examples of what complies with them and what breaks them; their meaning did not change. They say: the badge on a map circle keeps its measures and colours; a craftsman's icon stays on its tile after a reload; an action's plate must fill its discovery plaque.
8. Two tests that guard permanent rules changed: the one of credits now treats every picture that is not the game's own drawing as borrowed, and the one of contrast gained the five new pairs. Tests that quote recorded decisions were updated with the new names and wording.

## Cost

About two hours. Claude Opus 5.6 for the author and the reviewers, 43.2 million tokens; Claude Sonnet 5.6 for the orchestrator, 7.5 million; most of both read from the cache. Two rounds of fix and review: one after the review of the whole change, one after the review of the decisions. The [table of stages](https://github.com/mariusznazar/loop2/tree/1d781bea9dc5440f4328cbe8f690e28f54d577db/docs/task-cycles/spojne-ikony/stages.md) is in the record. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record keeps working. A parallel task may also change the icon test, which this change rewrites: whichever merges second joins the main branch first. If the change of the fight merges first, this request needs a refresh that drops the drawing of "Kopnij w łapę" and takes in the three marks of the fight.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — doradca dnia odpowiedział na punkty 1 i 2 (przepuścić), a punkt 3 czeka na odpowiedź; resztę przyjmujesz scaleniem.

## Co zobaczysz

Ikony rzeczy, zasobów, stworzeń, archetypów, budowli i czynności są teraz własnymi kolorowymi rysunkami w pikselach, przeniesionymi kwadrat po kwadracie z przyjętych arkuszy. Czynność wszędzie stoi na polu w kolorze swojego rodzaju, a niedostępna szarzeje razem z polem. Zwierzę w kółku mapy ma cienki obrys w kolorze ramki. „Ugotuj garnek” nazywa się „Ugotuj w garnku”. „Kopnij w łapę” zachowuje rysunek, bo zmiana o walce jeszcze nie weszła. Test zatrzymuje zmianę, w której jeden obrazek ma dwa znaczenia, a skill o obrazkach gry ma zasady rysowania ikon i listę obrazków zarezerwowanych dla rzeczy planowanych. Zrzuty z komputera i telefonu są wyżej.

### Pod spodem

Wszystkie ikony z polami rysuje jedno miejsce w kodzie, a rodzaj pola stoi przy każdej czynności w danych gry. Na serwer testowy trafi to dopiero po wdrożeniu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Popraw albo przepuść

1. Części miejsc nie obejrzano w działającej grze: wyczerpanego zasobu na rysunku mapy, lecącej zebranej rzeczy, niedźwiedzia w kółku mapy, szarej ikony rzeczy w zablokowanym przycisku, innych przeglądarek, ostrego ekranu i prawdziwego telefonu. Na telefonie linia pod „Teraz” łamie się na dwie i nie porównano jej z grą sprzed zmiany. Jeśli coś tam wygląda źle, pierwszy zobaczy to gracz. Sprawdzenie tutaj kosztuje sesję i rundę przeglądu; cofnięcie nic. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje, błąd wyjdzie w grze, a cofnięcie to jedna poprawka. Polecam przepuścić i obejrzeć na telefonie po wdrożeniu, bo ten sam kod rysowania pokazał się dobrze tam, gdzie patrzono. Słaby punkt: szarej ikony w przycisku pilnuje tylko test, nikt jej nie widział. Sprawdzić tutaj, założyć zadanie czy przepuścić? Kroki ręczne:
   1. Otwórz grę na telefonie, wyjdź na mapę i przeczytaj linię pod „Teraz”.
   2. Zbierz coś i popatrz, jak leci ikona.
   3. Otwórz rysunek mapy i znajdź wyczerpany zasób: powinien być przygaszony.
   4. Na ekranie postaci popatrz na zablokowane miejsce wyposażenia: ikona powinna być szara.
2. Przegląd całej zmiany przeczytał w całości 14 z 547 wybranych decyzji, a listy pozostałych nie doczytał do końca. Pominięta decyzja mogłaby przeczyć zmianie bez niczyjej wiedzy. Doczytanie przez świeżego recenzenta kosztuje jeden przegląd; cofnięcie nic. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Przepuszczenie dziś nic nie kosztuje; sprzeczność wyszłaby przy następnym przeglądzie zapisów. Polecam przepuścić, bo wszystkie znalezione decyzje o ikonach są wśród przeczytanych. Słaby punkt: decyzji szukano po słowach. Doczytać tutaj, założyć zadanie czy przepuścić?
3. Najwolniejsza z czterech części automatycznego sprawdzenia trwała w jednym przebiegu prawie 16 minut; ile innych przebiegów szło obok, nie policzono. Po 30 minutach agent, który na nią czeka, traci wynik. Zadanie przyspieszające (nazwa: „loop2: przyspieszyć najwolniejszą część testów w CI”) kosztuje późniejszą sesję i zaczęłoby się od sprawdzenia, czy da się ją dalej podzielić; cofnięcie nic. Zostawienie tego dziś nic nie kosztuje, ale każdy PR czeka tak długo; cofnięcie nic. Polecam założyć zadanie, bo tę zwłokę płaci każda kolejna zmiana. Słaby punkt: jeden długi przebieg może być przypadkiem, inny przebieg tej samej części trwał 11 minut. Założyć zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Mała ikona na rysunku mapy, gdy 16 px się nie mieści, może mieć lekko miękkie brzegi. Po zaokrągleniu dwie ikony nachodziły na siebie.
5. Test podpisów autorów poznaje własny rysunek gry tylko po jego budowie. Cudzy obrazek przerysowany w tej budowie przeszedłby bez podpisu.
6. Nowa reguła, o którą zadanie nie prosiło: ramka plakietki odkrycia ma być wyraźnie widoczna (co najmniej 3:1) na każdym z pięciu kolorów pól. Dziś ją spełnia.
7. Trzy zapisane decyzje dostały nowe przykłady tego, co je spełnia, a co łamie; ich sens się nie zmienił. Mówią: plakietka na kółku mapy ma swoje miary i kolory; ikona rzemieślnika zostaje na kafelku po przeładowaniu; pole czynności ma wypełniać plakietkę odkrycia.
8. Zmieniły się dwa testy pilnujące stałych reguł: test podpisów uznaje każdy obrazek, który nie jest własnym rysunkiem gry, za cudzy, a test kontrastu dostał pięć nowych par. Testy cytujące decyzje mają nowe nazwy i brzmienia.

## Koszt

Około dwóch godzin. Claude Opus 5.6 dla autora i recenzentów, 43,2 mln tokenów; Claude Sonnet 5.6 dla prowadzącego, 7,5 mln; w większości odczyt z pamięci podręcznej. Dwie rundy poprawki i przeglądu: po przeglądzie całej zmiany i po przeglądzie zapisów decyzji. Tabela etapów jest w zapisie cyklu niżej. Stoją jeszcze katalogi wcześniejszych zadań, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal zwykłym commitem scalającym, żeby link do zapisu cyklu dalej działał. Równoległe zadanie może zmieniać test ikon, który ta zmiana przepisuje: kto scala drugi, najpierw dołącza main. Jeśli zmiana o walce wejdzie wcześniej, ten PR trzeba odświeżyć: rysunek „Kopnij w łapę” znika, a dochodzą trzy znaki walki.

</details>

## Technical changes

- `d6e983fda` — the whole change. 91 own drawings in `assets/icons/`; `plate` of each action in `src/browser/sim/data/actions.ts`; one component `src/browser/view/controls/react-game-icon.tsx` fed by `src/browser/view/icon-look.ts`; plate and grey tokens in `src/browser/tokens.css`; greying by one SVG filter in `src/browser/index.html`; skill `loop2-scene-art` with `reserved_icons.md`; foundation entries.
- `f7a6c301d` — a removed icon name dropped from a test's example.
- `163f941c8` — the fix of the review of the whole change (one blocking, seven Minor): tests, foundation entries, styleguide, skill; no product code.
- `f973627ed`, `ae4a66fdf` — the return step and the fix of its review: *Verification* fields of decisions and five test files.
- `5635a059b` — the main branch merged in (the change that removed the import circles of the rules); no conflict; reviewed, passed.
- `c361a3072` — the test of the credits window opens a low page, since three credits no longer scroll in a full one; no product code, reviewed, passed.

## Checks

- The final gate is the CI run on the last head of this request; its result is added here once it ends.
- Long check: the job part (3) of CI ran 15 minutes 48 seconds on `b6e1171e8` (10 minutes 50 seconds on `dd4accbb`); other runs beside it were not counted. No open task of the backlog speeds it up.
- The first CI run, on `dd4accbb`, was red: two cases of `tests/browser/credits-window.test.mjs` in part (4); fixed in `c361a3072`.
- On the record: the process remarks check on the original with `--apply` exit 0 and on the copy exit 0; the check of private paths on the copy exit 0 (second run; the first listed 17 places, corrected); the image check on the copy exit 0; the check of private paths on this description exit 0; the form check exit 0.
- The full `npm test`, `tests/browser/` and the Docker test `loop2-container-icons` were not run on the author's computer, by the human's rule; the first and last are left to CI.
- Own-work check: the 91 icon files were read back into grids and compared with the accepted drawings, 0 differ (the reviewer repeated it); no action's icon is drawn without its plate. Three guards were seen failing on purpose.
- Walk in Chromium, headless, over the local game, layouts 1280 × 720 and 360 × 740 with touch: the pick, a rule's row and panel, "Teraz", "Potem", the badge, plaques, map circles, chest, details, the knowledge screen. Not checked: see "Fix or let through", 1. A state composed for the walk loaded as a damaged save, because the composed state lacked trees an archetype needs; no fault of the product.
- Focused tests, lint, type checks, build, foundation and instruction checks: all pass, as the reports give.
- Directories of earlier tasks left standing: `koliste-zaleznosci` (branch `task/koliste-zaleznosci`, not merged); `temperatury-a-snieg` (`task/temperatury-a-snieg`, commits not on origin); `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy named for no task); `testy-po-przegladzie` (`task/testy-po-przegladzie`, uncommitted changes).

## Foundation entries

- D-27 (row 1): the icons of things, creatures, archetypes, buildings and actions are the product's own coloured 16 × 16 drawings.
- D-43 (row 2): a coloured icon keeps its own colours.
- D-291 (rows 3 and 5): an action's icon stands on the plate of its kind wherever it is shown, and greys with it when unavailable.
- D-40 (row 4): five plate colours mean the kind of an action, the grey one an unavailable action, and nothing else.
- D-1060 (row 8, new): one picture has one meaning, and a repeat stands on a list with its reason.
- D-325 (row 9): the animal in a map's circle has an outline in the colour of the frame, which meets 4.5:1.
- D-331 (row 9): a waiting map's circle shows the animal with that outline.
- D-512, D-320, D-322, D-365, D-416, D-446, D-444, D-543, D-70, D-271 (projected): texts that rested on single-colour icons now describe coloured ones.
- D-196, D-244, D-289, D-290, D-318, D-479, D-992, D-1026 (projected): the action's name is "Ugotuj w garnku".
- D-42, D-322 (the cycle's): the frame of the plaque of a discovery keeps at least 3:1 against the plate of every kind of action.
- Invariant `design-token-contrast` (the cycle's): the same five pairs.
- D-331 (the cycle's, examples) — complies: "the badge of the circle of Zbocze 22 px across in the computer layout, in `text-strong` with a dark bust"; violates: "a badge in `accent`".
- D-543 (the cycle's, example) — complies: "the icon of the craftsman still on its tile after a reload in the map run of the meeting".
- D-291 (the cycle's, example) — violates: "the icon of an action on a plaque of a discovery with `panel` around its plate".
- Invariant `icon-credits` (projected): every icon file from game-icons.net has its credit.
- Environment facts `game-icons-*-title` (83, projected): withdrawn, since the game no longer holds those pictures.
- Changed invariant tests: `tests/view/icon-credits.test.mjs`, `tests/invariants/test_design_token_contrast.py`. Surfaces and *Violated* marks: none.
- Tests with a line `decision:` were added or altered in the tests of the view and the simulation that quote the sentences above.

## Minor findings

1. "One test name still describes the old look" — `tests/view/region-strips.test.mjs:452`: "a waiting circle is a link on panel with its frame and the icon of its attacker in accent […]. The body checks the opposite: the icon has its own colours and only its outline stands in `accent`". Found by the review of the fix.
2. "When the list stops scrolling again, the test still fails with an error that does not say why" — `tests/browser/credits-window.test.mjs`, `atPart`. Found by the review of the fix of the red CI run.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** consistent own icons with a method that remembers planned things; an independent task, accepted 2026-12-29 by the advisor of the day for the author of the product and not confirmed by them; the drawings from the task's file of drawings.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, unmoved.
- **Spec:** none; the task leaves no open design choice.
- **Route:** one author without a plan, on the strongest class; the drawings are ready data and the screens share one way of drawing.
- **Plan:** none.
- **Choices:** 3, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** https://github.com/mariusznazar/loop2/tree/1d781bea9dc5440f4328cbe8f690e28f54d577db/docs/task-cycles/spojne-ikony
