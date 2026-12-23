# Author report: drobne-usterki-ekranow

## Status

`done with concerns`. All points of the task are made. Concerns: (1) a regression my own change made and I then fixed outside the task's list (the menu „Konto” layer, see *Reaches beyond the dispatch*); (2) two sentences of rows 6 and 9 are reworded to keep D-199 under its word limit; (3) `elements/common/rules.md` and the examples file of the decisions element were not read; (4) the browser console was not saved before the browser closed.

## Commits (branch `task/drobne-usterki-ekranow`, base `c7bb6455`; not pushed)

- `f35a0004` fix: :bug: mend the small faults seen on the game's screens
- `cc6e035f` chore: :wrench: keep the phone measure as a file of the play skill
- `312d97de` docs: :memo: record three tests that failed at random
- `ff6bec97` chore: :wrench: check out the workflows with LF endings
- `496422cf` fix: :lipstick: keep the account menu over the bar of tabs of a screen
- `4e59e2ff` fix: :white_check_mark: expect the layer of the account menu after a tutorial step

## Files changed (added / removed lines)

44 files, +1043 / -310.

- Skills: `.agents/` and `.claude/skills/loop2-play/SKILL.md` 8/48 each, `phone-measure.js` 44/0 each (byte-identical copies)
- `.gitattributes` 2/0, `README.md` 1/1
- `foundations/decisions.md` 60/37
- `guidelines/styleguide-browser-view.md` 3/3, `guidelines/testing.md` 15/7
- `src/browser/`: `knowledge-screen.css` 8/0, `over-screen.css` 1/1, `styles.css` 2/1, `tutorial.css` 3/3, `sim/data/items.ts` 90/3, `sim/data/resources.ts` 30/0, `sim/data/skills.ts` 23/5, `sim/gear.ts` 34/15, `sim/loop.ts` 12/15, `view/character-skills.ts` 20/3, `view/chronicle-entries.ts` 2/2, `view/combat-line.ts` 31/14, `view/now-lines.ts` 1/1
- `src/server/`: `account-policy.ts` 8/2, `account-routes.ts` 13/0 (trust boundary: the refusal of a registration)
- `tests/`: `agent_workflow/test_loop2_play_skill.py` 1/1, `flaky-tests.md` 31/0, `http.test.mjs` 19/7, `sim/data.test.mjs` 77/23, `sim/gear-acts.test.mjs` 58/23, `sim/gear-pieces.test.mjs` 1/1, `sim/gear-transfer.test.mjs` 65/0, `sim/over-limit.test.mjs` 3/2, `sim/pieces-transfer.test.mjs` 4/3, `sim/spells-data.test.mjs` 7/5, `view/character-gear-pick.test.mjs` 38/1, `view/character-skills.test.mjs` 74/7, `view/combat-line-spells.test.mjs` 1/1, `view/combat-line.test.mjs` 1/1, `view/gear-words.test.mjs` 127/0, `view/knowledge-lines.test.mjs` 29/10, `view/knowledge-trees.test.mjs` 7/7, `view/knowledge-view.test.mjs` 28/0, `view/spell-trees.test.mjs` 8/8, `view/tutorial-step.test.mjs` 1/1

## Checks

Final state (`4e59e2ff`):

- `npm run build`, then `node --test 'tests/*.test.mjs' 'tests/sim/*.test.mjs' 'tests/view/*.test.mjs' 'tests/balance/*.test.mjs'`: exit 0, 5893 pass, 0 fail
- `npm test -- tests/quality/test_quality_invariants.py` (ESLint, Prettier, types, Ruff and the rest): exit 0

On `496422cf`, unchanged since in what they read:

- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `npm test -- tests/agent_workflow/test_loop2_play_skill.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings

Failures met on the way, all fixed:

- the whole Node run, exit 1, 3 fail: `over-limit.test.mjs` (two) and `pieces-transfer.test.mjs`, which held the old rules of D-460
- the quality test, exit 1: ESLint `no-undef` in `phone-measure.js`, Prettier in `character-gear-pick.test.mjs`, then ESLint `no-useless-assignment` in `gear.ts` and `loop.ts`
- the whole Node run on `496422cf`, exit 1, 1 fail: `tutorial-step.test.mjs` expected the menu's base layer 1

Tests seen failing before their code:

- `npm test -- tests/sim/gear-transfer.test.mjs`: 17 pass, 2 fail (both gear losses; output in `reports/author-repro-gear-loss.txt`)
- `npm test -- tests/http.test.mjs`: failed on the account-limit sentence
- `npm test -- tests/view/knowledge-view.test.mjs`: failed on the bar's layer, and later on the menu's layer (`expected ["2"], got ["1"]`)
- `character-skills`, `knowledge-lines`, `spell-trees`, `knowledge-trees`: failed on the old preview words
- For the other new tests (forms of the names, `gear-words`, `gear-acts`, `character-gear-pick`) I did not record a failing run. `gear-words` first failed on wrong fixtures of mine, which proves nothing about the code.

Not run:

- the full gate `npm test`: needs the orchestrator's start signal, so the Python tests other than the three files above did not run (deploy and container tests among them)
- StrykerJS: the reviewer's run by D-94
- `progression` measurement: not due, no curve, tier, price, healing or reference program changes

No check ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: point 3, the bar of tabs of Wiedza over the tiles, with nothing else broken by its new layer. Check: in the browser, `elementFromPoint` over the bar while scrolled and over the items of the open menu „Konto” (`reports/author-probe-menu-over-bar.js`). First run: the bar covered by nothing, but „Wyślij ponownie” of the menu lay under the bar. After the fix and a rebuild: all menu items hit, the bar still 0 covered points.

## Walk

The change alters what the player sees. Where: `npm run local`, `https://127.0.0.1:64041`, Chromium through `playwright-cli`, computer 1280×720 and phone 360×740 with touch. Accounts at `example.test`; the late states are composed with the simulation's functions and sent by the ordinary save request.

| Case | By what | Verdict |
| --- | --- | --- |
| Window „Jak myśli Mag”: frames and arrows | screenshot, both layouts | right |
| Wiedza: bar of tabs over scrolled tiles | points over the bar, both layouts; phone screenshot | right |
| Menu „Konto” over Wiedza | points over the menu items, both layouts | wrong at first, fixed with a test in `knowledge-view.test.mjs`, then right |
| „Zdejmij” refused in a loop: „wolne miejsce w skrzynce zajmą rzeczy już zdjęte” | page text in both layouts, phone screenshot | right |
| Previews: change alone at „Wprawny krok”, „Długi krok”, „Mocniejszy cios” | page text, phone screenshot | right |
| „Druga skóra” bought: sentence at „Dłuższa otulina” and „Trwała otulina”, description with „60 min” | page text, phone screenshot | right |
| Sixth account from one network: its own sentence | phone, registration card | right |
| side observation: phone measure on each changed screen | `phone-measure.js` | no new finding; see below |

Phone measure (window, Siedziba, Postać with the pick and with the trees, Wiedza, registration): no sideways page scroll. Listed items: the 4 px of a bar of tabs (known to the skill); the scene picture beyond its box; on Wiedza the tabs scroll sideways inside their own row (fourth tab partly outside); controls of 40×40: the fold buttons of the trees on Postać, „Zwiń grupę” on the map run, „Autorzy grafiki” on the login card. I changed none of these elements.

Not checked in the browser: „Zakłada {rzecz}” in „Teraz” and the chronicle, the gender of „pękł”, the accusative at the refill, gear entering the chest before loot (all held by simulation and view tests); the login-limit sentence; the menu „Konto” over screens other than Wiedza.

Errors outside the task's scope: fold buttons of 40×40 on phone, below the 48 px of D-396 (the three places above).

## Foundation entries

All in `foundations/decisions.md`; `foundation_check.py` passes. No glossary, invariant or part-map entry.

| Entry | Mark | Meaning (EN) | Meaning (PL) |
| --- | --- | --- | --- |
| D-340 | the cycle's (rows 1, 3) | The item's name in a sentence stands in the accusative and „pękł” takes its gender. | Nazwa przedmiotu w zdaniu stoi w bierniku, a „pękł” przyjmuje jej rodzaj. |
| D-444 | row 2 | Every item has in its data a gender, an accusative and an instrumental, a resource in its own row. | Każdy przedmiot ma w danych rodzaj, biernik i narzędnik, zasób w swoim wierszu. |
| D-334 | the cycle's (rows 3, 4) | „Teraz” reads „Zakłada {rzecz}”, and the colour `running` is also the frame of the action on the drawing. | „Teraz” pisze „Zakłada {rzecz}”, a kolor `running` jest też ramką czynności na rysunku. |
| D-102 | row 5 | The account-creation limit has a sentence of its own that speaks of an hour. | Limit zakładania kont ma własne zdanie, które mówi o godzinie. |
| D-199 | the cycle's (rows 6, 9) | Four branches preview the change alone, and with „Druga skóra” two tiles say they add nothing. | Cztery gałęzie pokazują samą zmianę, a przy „Drugiej skórze” dwa kafelki mówią, że nic nie dodają. |
| D-460 | rows 7, 8 | Gear enters the chest before loot, „Zdejmij” counts the waiting pieces, and a later loss stays possible and silent. | Wyposażenie wchodzi do skrzynki przed łupem, „Zdejmij” liczy czekające rzeczy, a późniejsza strata jest możliwa i cicha. |
| D-461 | projected (from row 7), *Verification* only | Only putting on another piece needs no room; „Zdejmij” can refuse. | Tylko założenie innej rzeczy nie wymaga miejsca; „Zdejmij” może odmówić. |
| D-432 | row 10 | The author of the change adds the register entry in the same request. | Wpis w rejestrze dopisuje autor zmiany w tej samej prośbie. |
| D-94 | row 11 | The reviewer of the whole change runs StrykerJS on the whole changed functions, with a set notation and skip reasons. | Recenzent całej zmiany uruchamia StrykerJS na całych zmienionych funkcjach, z ustalonym zapisem i powodami pominięcia. |
| D-75 | row 12 | The return to permanent browser tests waits for the end of the craftsman's project. | Powrót do stałych testów w przeglądarce czeka na koniec projektu rzemieślnika. |
| D-88 | row 12 | The same wait holds for the tests of real browser events. | To samo czekanie dotyczy testów prawdziwych zdarzeń przeglądarki. |

Row 13 goes to the skill `loop2-play`; no entry.

Pairs added beyond the rows, word for word:

- D-340: „Bierze włócznię z plecaka do ręki”; „Włócznia pękła”
- D-334: „Zakłada włócznię”
- D-199: „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”

Sentences reworded to fit D-199's 600 words (same meaning as rows 6 and 9):

- „„Długi krok”, „Wprawny krok”, „Mocniejszy cios” and „Dłuższa otulina” preview the change alone, as „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”, since the final number depends on the map, the weapon or another branch.”
- „With „Druga skóra” bought, the tiles of „Dłuższa otulina” and „Trwała otulina” give at every rank „Nic nie dodaje przy „Drugiej skórze”” in place of „teraz → po kupnie”.”

## Reaches beyond the dispatch

- `src/browser/styles.css`: the menu „Konto” block from z-index 1 to 2, because the new layer of the Wiedza bar covered „Wyślij ponownie”. The comment in `over-screen.css` follows, and `tutorial-step.test.mjs` expects 2 after a step. By the same mechanism (inference, not checked in the browser before the fix) the bars of Siedziba, Postać and Mapy, already at layer 1, covered the menu where they overlapped; the change mends that too.
- `sim/loop.ts`: the local `chest` removed, as ESLint reported it useless after the reorder.

## Working copies

- `.runs/author/` (screenshots before, helper scripts, check outputs, `compose.mjs`): removed. Kept beside this report: `author-repro-gear-loss.txt`, `author-probe-menu-over-bar.js`.
- `.playwright-cli/` (screenshots, helper scripts, composed state): removed.
- `.runs/screenshots/` (clone of the screenshots repository): removed.
- The local starts are stopped (`npm run local:stop`) and my browser session closed. `.runs/local-start/` and `.runs/quality-venv/` are the product's own.
- The console and the chronicle were not saved under `.runs/checks/` before the browser closed.

## Screenshots for the request (window „Jak myśli Mag”)

- before, computer: https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/before-computer.png?raw=true
- before, phone: https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/before-phone.png?raw=true
- after, computer: https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/after-computer.png?raw=true
- after, phone: https://github.com/mariusznazar/screenshots/blob/0784d324abb8f0fb75417eb6623a99d81abb29d2/loop2/drobne-usterki-ekranow/after-phone.png?raw=true

**Other places that state what changed:** searched the tracked files outside `.the-way` for "needs no room", „pękł”, „Za dużo prób”, "changed files" / „zmienionych plików”, „skrzynka pełna”, „Zakłada”, „po kupnie”, „Otulina trwa”, StrykerJS, the phone measure, the order of loot and gear, and D-460 and its neighbours.

- Changed: `README.md` (who runs StrykerJS and on what); `guidelines/testing.md` (trust row, register of flaky tests, mutation testing); `guidelines/styleguide-browser-view.md` (role `running`, the reasons of „Zdejmij”, the two otulina tiles); `foundations/decisions.md`; `over-screen.css` comment; decision lines and expected values in the tests listed above.
- Named only: `src/browser/account-api.ts` and `src/browser/kitchen-sink/account-samples.tsx` keep „Za dużo prób…”, which stays right for the login limit and as the client's fallback; `src/browser/sim/loot.ts` comment on pieces lost with no room (the backpack, still right); `src/browser/sim/landing.ts` "needs no room" (a recipe, another matter).

**Unread material:** `.the-way/elements/common/rules.md` and the examples file of the decisions element, neither read. The foundation was searched by the task's entry numbers and by text, not through the decision index.

**Searches not found or unclear:** none.

## Choices

- Menu layer raised, over lowering or dropping the Wiedza bar's layer (then tiles paint over the bar, the task's fault) and over a rule for Wiedza alone (leaves the other screens). Cost if wrong: the menu now ties with the over-screen at 2, which wins only by standing later in the page.
- Changed invariant test: `over-limit.test.mjs` (`invariant: over-limit-game-state`) now expects `chestFull` for „Zdejmij” in the loop where the chest is full or above its capacity. Cost if wrong: in those cases the play-through no longer takes a piece off.
- `pieces-transfer.test.mjs` now expects the merge's piece before the loot in the chest, and its title says so (row 7). Cost if wrong: the order of pieces in the chest, which decides which copy „Zabierz” takes first.
- Point 12, „poza funkcją na całej instrukcji”, written as "outside a function the whole statement": a changed line that stands in no function takes its whole statement. Cost if wrong: D-94 and `guidelines/testing.md` give the reviewer another range.
- D-199 kept as one decision with two reworded sentences, over splitting it. Cost if wrong: the next addition to D-199 has to split it.
