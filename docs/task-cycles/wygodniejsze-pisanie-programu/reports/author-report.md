# Report of the author

**Status:** done with concerns (one error outside the task's scope and the choices below).

W below is the worktree of the task.

## Commits

- `6107d596` refactor: move the opened part and the action section out of the rule panel's component (behaviour-free, made first for the size rule: `RulePanelView` stood at 196 of 200 lines, the growth was estimated at 14 to 22; after the move 182, at the end 194)
- `45f7062f` docs: foundation entries
- `4f5a995d` feat: the change with its tests
- `7fb1f200` docs: styleguide and play skill
- `7704c80b` fix: the header of a copied group and of a closed editing under the tabs of the phone layout, with a browser test
- `b99fa2c3` docs: the browser test holds the copied group in sight

## Files (added / removed lines, `git diff --numstat 7f5d6658..HEAD`)

| File | + | - |
|---|---|---|
| foundations/decisions.md | 77 | 53 |
| guidelines/styleguide-browser-view.md | 2 | 1 |
| .claude/skills/loop2-play/SKILL.md, .agents/skills/loop2-play/SKILL.md (identical) | 3 each | 3 each |
| src/browser/program-panel.css | 5 | 0 |
| src/browser/sim/data/actions.ts | 30 | 29 |
| src/browser/sim/data/conditions.ts | 58 | 1 |
| src/browser/sim/numbered-group.ts (new) | 7 | 0 |
| src/browser/sim/programs.ts | 6 | 7 |
| src/browser/sim/understanding.ts | 4 | 10 |
| src/browser/view/action-suggestion.ts (new) | 184 | 0 |
| src/browser/view/open-rule.ts | 17 | 5 |
| src/browser/view/program-editor.ts | 97 | 11 |
| src/browser/view/program-panel.tsx | 17 | 2 |
| src/browser/view/rule-editing.tsx | 39 | 3 |
| src/browser/view/rule-list.tsx | 6 | 1 |
| src/browser/view/rule-panel.tsx | 98 | 38 |
| src/browser/view/rule-pick.tsx | 1 | 1 |
| src/browser/view/rule-picks.ts | 11 | 1 |
| src/browser/view/rule-row.tsx | 3 | 1 |
| tests/view/action-suggestion.test.mjs (new) | 420 | 0 |
| tests/view/program-copy.test.mjs (new) | 265 | 0 |
| tests/view/wired-program-panel.mjs (new, helper) | 81 | 0 |
| tests/browser/screen-acts.test.mjs | 58 | 1 |
| tests/sim/data.test.mjs | 83 | 25 |
| 39 further test files of tests/sim and tests/view | small | small |

The 39 further test files changed because the task changes what they state: the name of the first group, the seven groups of actions, the place of „Opatrz”, and the wording of decisions quoted in `decision:` lines. No assertion was loosened. `tests/sim/item-at-least.test.mjs` takes `suggests` out of the row it compares, and `tests/sim/data.test.mjs` pins `suggests` of every condition as literals.

## Foundation entries

| Entry | Mark | Meaning in English | Meaning in Polish |
|---|---|---|---|
| D-288 (changed) | row 1 | The bottom of a rule's editing holds „Kopiuj regułę” beside „Usuń regułę”. | Na dole edycji reguły obok „Usuń regułę” stoi „Kopiuj regułę”. |
| D-987 (new) | row 2 | A copy of a rule or a group stands right under its original, counts from zero, and a copied group takes the name with „(2)”, „(3)”. | Kopia reguły albo grupy staje zaraz pod oryginałem, liczy „Wykonano” od zera, a kopia grupy dostaje nazwę z „(2)”, „(3)”. |
| D-988 (new) | row 3 | In a rule just added, the condition changed last writes the action or opens its group, until the player picks an action. | W regule właśnie dodanej ostatnio zmieniony warunek wpisuje czynność albo otwiera jej grupę, dopóki gracz sam nie wybierze czynności. |
| D-989 (new) | row 4 | The game itself writes only „Zbierz”, „Odłup” and „Idź”; for actions that use things up it only opens the group. | Gra sama wpisuje tylko „Zbierz”, „Odłup” i „Idź”; przy czynnościach, które zużywają rzeczy, tylko otwiera grupę. |
| data in `src/browser/sim/data/conditions.ts` | row 5 | What each condition suggests in each direction is data. | To, co podpowiada każdy warunek w każdym kierunku, stoi w danych gry. |
| D-306 (changed) | row 6 | Each action clicked in a rule just added starts from the thing of the condition changed last. | Każda kliknięta czynność w regule właśnie dodanej zaczyna od rzeczy z ostatnio zmienionego warunku. |
| D-290 (changed) | row 7 | The pick of an action has seven groups, „Żywność” and „Walka” apart, and „Opatrz” stands in „Walka” between „Ucisk” and „Załóż”. | Wybór czynności ma siedem grup, „Żywność” i „Walka” osobno, a „Opatrz” stoi w „Walce” między „Ucisk” i „Załóż”. |
| D-91 (changed) | row 8 | A new game's first group is „Grupa 1”; groups of saved programs keep their names. | Pierwsza grupa nowej gry nazywa się „Grupa 1”; grupy zapisanych programów zachowują nazwy. |
| D-547 (changed) | row 9 | A rule or group with an element the game no longer has is not copied until the element is replaced or deleted. | Reguły albo grupy z elementem, którego gra już nie ma, nie da się skopiować, dopóki gracz go nie wymieni albo nie usunie. |
| D-167 (changed) | projected | A new program's first group is „Grupa 1” too. | Pierwsza grupa nowego programu też nazywa się „Grupa 1”. |
| D-123 (changed) | projected | A group the game adds at a discovery is „Grupa” with its number. | Grupa, którą gra dodaje przy odkryciu, nazywa się „Grupa” z numerem. |
| D-124 (changed) | projected | A rule added by „+ reguła” holds „Zawsze → Eksploruj” until the player picks otherwise or a picked condition suggests another action. | Reguła dodana przez „+ reguła” to „Zawsze → Eksploruj”, dopóki gracz nie wybierze inaczej albo wybrany warunek nie podpowie innej czynności. |
| D-296 (changed) | projected | The editing of a group holds „Kopiuj z regułami” beside „Usuń z regułami”. | W edycji grupy obok „Usuń z regułami” stoi „Kopiuj z regułami”. |
| D-169 (rationale only) | the cycle's | The rationale no longer says that the first program and its first group bear one name, which is false now. | Uzasadnienie nie mówi już, że pierwszy program i jego pierwsza grupa mają tę samą nazwę, bo to nieprawda. |

Pair of `complies`/`violates` lines: D-123's pair names „Grupa 1” and „Grupa 2” now. D-987 carried a pair for the copied group in sight; it was taken out in `b99fa2c3`, since the browser test holds it. D-167's Verification was `No … test checks the order in which the four buttons stand`, which `tests/view/program-list.test.mjs` does check, so it says `none`.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run build` | 0 | |
| `npx eslint` on every changed `.ts`, `.tsx`, `.mjs` | 0 | |
| `npx prettier --check` on the changed files | 1 | code, tests, stylesheet and styleguide clean; it names only `foundations/decisions.md` and the two copies of the play skill, which I did not reformat; whether they were in its form before my change I did not check |
| `node --test --test-concurrency=6 tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs` (after `4f5a995d`'s content) | 0 | 7715 pass, 0 fail |
| `node --test tests/sim/*.test.mjs tests/view/*.test.mjs` (at `b99fa2c3`) | 0 | 7349 pass, 0 fail |
| `node --test tests/browser/*.test.mjs` (at `7fb1f200`) | 0 | 44 pass |
| `node --test` with the program and rule tests of `tests/view`, `screen-acts` and `screen-layout` of `tests/browser` (after the fix) | 0 | 455 pass |
| `python -B -m unittest discover -s <directory> -p <file>` for `tests/quality`: function_and_file_size, styleguide_length, guideline_tables, quality_invariants; `tests/invariants`: browser_view_focus_outline, browser_view_framework, browser_view_token_values, simulation_isolation, simulation_type_check, cross_part_imports, node_script_rules, application_build_output, design_token_sources | 0 each | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

**A failing run, then a passing one.** The ten Python files above that import a module beside them (all but function_and_file_size, styleguide_length and guideline_tables) failed at my first call `python -m unittest <file>` with `ModuleNotFoundError`; the call was wrong, and with `discover` all pass. During the work the suites failed where they stated the old names and groups (32 of view and 23 of sim at the first run), until the tests were updated.

**Tests that failed first.** The browser test „a group copied in a map run stands with its header under the bar of tabs in the phone layout” failed on the code before the fix: `the header from 13.421875 to 88.40625 px stands between the bar of tabs, which ends at 52 px`; it passes after it. The unit and page tests of the copying and the suggestion were written after the code, so I broke the built code six ways, each making its file exit 1: a suggestion in every rule (1 failed), the player's pick not ending it (2), an action written that may not be picked (1), the thing not carried to a click (1), a gone rule copied (1), a copied group not brought into sight (2).

**Not run:** the full gate `npm test`, by the handoff; the rest of `tests/quality`, `tests/invariants`, `tests/deploy`, `tests/agent_workflow` and the tests directly in `tests/`, none of whose code the change touches; CI runs them. No check ran longer than 15 minutes.

## Own-work check and the walk

The change alters what a user sees. Walked on Windows 11, Chromium through Playwright CLI without a window, `npm run local` (`https://127.0.0.1:<port>`), at 1280 × 720 px with a mouse and at 360 × 740 px with touch, on a composed state that knows everything, with „Jagody” (14 rules) and „Stara” (a rule with a gone action).

| Case | By what | Verdict |
|---|---|---|
| The bottom of a group's editing reads „Usuń z regułami”, „Kopiuj z regułami”, „Gotowe” | Programy, computer; map run, phone | right on both |
| A copied group: „Jagody (2)”, right after its original, unfolded, focus on its header, in sight | Programy, computer | right: header from 13 to 68 px of 720 |
| The same | map run, phone | **wrong at first**: header at 13 px, under the bar of tabs that ends at 52 px. Corrected in `src/browser/program-panel.css` (`scroll-margin-top`), test in `tests/browser/screen-acts.test.mjs` |
| A copied rule: its editing opens, breadcrumb of the copy, one rule more in the group | Programy, computer | right: „Grupa 2 „Jagody (2)” › Reguła 2.14”, 15 rules |
| A gone element: button disabled, sentence above the buttons | Programy, computer; map run, phone | right on both |
| „+ reguła” then „Zapas” writes „Zbierz — Patyk”, then ore writes „Odłup — Ruda”, then the bandage writes nothing | Programy, computer | right |
| The pick then opens on „Wytwarzanie”, and „Wytwórz” starts from the bandage | Programy, computer | right |
| „Sytość” opens „Żywność” | map run, phone | right |
| Seven groups in order; „Żywność” holds „Zjedz” alone; „Walka” ends „Ucisk”, „Opatrz”, „Załóż” | Programy, computer | right |
| „Nowy program” holds „Grupa 1”; „+ grupa” adds „Grupa 2” | Programy, computer | right |
| Nothing scrolls to the side, no text over its frame, touch areas of 48 px, on the open pick of an action | `phone-measure.js`, phone | right, lists empty |
| Side observation | console, screens | no `uncaught` line in the walk. At the first edit of a copy the existing hint „Niezapisane zmiany” lies over the list and scrolls to its bar, so a player who copies a group as the first edit of a first map run sees the hint first |

**What I did not check:** a copy of a rule in a map run by touch in the real browser (tests on jsdom hold it for that screen); „Wykonano” growing while a map run runs after a copy (a test holds the counts at the copy); a real phone; other browsers. After the fix the copied group in the phone layout was seen by the browser test alone, since the hint covered my last screenshot.

**Screenshots** (made-up account only), in the place D-418 settles, commit `c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f` on the branch `loop2/wygodniejsze-pisanie-programu` of the screenshots repository:

- ![the editing of a group with „Kopiuj z regułami”](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiuj-grupe.png?raw=true)
- ![the disabled „Kopiuj regułę” with its sentence](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiowanie-wylaczone.png?raw=true)
- ![the pick opened on „Wytwarzanie” by the condition, among seven groups](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/podpowiedz-czynnosci.png?raw=true)
- ![the disabled „Kopiuj regułę” on a phone](https://github.com/mariusznazar/screenshots/blob/c0079bf1c721cf9f3173864f5b2f4bc41f0f0e0f/loop2/wygodniejsze-pisanie-programu/kopiowanie-wylaczone-telefon.png?raw=true)

## An error outside the task's scope

Any edit of the copy of a map run throws when the copy holds a rule that names a resource the map lacks. `setProgram` (`src/browser/sim/game.ts`) checks the whole copy against the map, and `src/browser/sim/program-check.ts` refuses it with „program: resource ore is not a resource of the map”; the page writes `uncaught` and the edit is lost. Seen in node on the state of `tests/browser/known-game.mjs`, for the existing „+ grupa” as for the new copying, and in the browser for the copying. A player seems able to reach it by sending a program with „Odłup — Ruda” to Las; that way I did not walk. Not corrected: it is older than this change and lies in the program check, a trust boundary the task does not touch.

## Trust boundary and operations

No trust boundary was touched; `program-check.ts` is unchanged. No operation that cannot be undone. One push went outside: the four screenshots above, as `ui_check.md` allows.

## Reaches beyond the dispatch

- `src/browser/program-panel.css`: the space kept under the tabs also covers the row and header the list returns to after any closed editing (D-350), not the copied group alone. One rule serves both, and the older case had the same cause.
- `guidelines/styleguide-browser-view.md` and both copies of the play skill, since they state what changed.

## Choices

- **A click on the action the rule already holds** takes the condition's thing where it differs, as the task says literally; the other way, no change, would leave „Zbierz — Patyk” after a condition on berries. Cost if wrong: one condition in `action-suggestion.ts`.
- **The thing of a deleted condition** is kept, since the deletion changes nothing. The other way, forgetting it, would make the next action start from the first thing. Cost if wrong: one line.
- **A group with no name to read** copies with no name; the other way gives a group called „ (2)”.
- **The sentence of the disabled button** stands in the line above the buttons and is one for a rule and a group; beside the button it would break the row on a phone. The task says „beside it”.
- **A rule just added** is known by the flag `justAdded` of the open editing, not saved: a reload or a closing ends the suggestions. A mark in the saved game would touch its check.
- **„Opatrz” moved in the data**, so the credits of the icons and the text of a discovery name „Ucisk” before „Opatrz” too. The other way is a second order kept for the pick alone.
- **„Zapas co najmniej” of flint and whetstone** opens „Wytwarzanie”, since neither can be worn.
- **„Tu leży co najmniej”** of a thing that is not gathered from a tile, such as a rope, suggests nothing: no action the task names takes it.
- **New numbers** D-987 to D-989 follow the last one, D-986.

No invariant test was changed.

## Working copies

All stood in W and are removed: `.runs/author/` (scripts and outputs), `.playwright-cli/` (screenshots, snapshots, console files, scripts of the walk), `.runs/screenshots/` (the clone of the screenshots repository). No worktree was made; the browser and the local start are closed. The database of the local start under `.runs/local-start/` is removed by the next start.

## Other places that state what changed

Searched in all tracked files outside `.the-way`: „Żywność i walka”, „six groups”, „six named groups”, „sześć grup”, „Usuń regułę”, „Usuń z regułami”, „Program” as a group's name, `foodAndCombat`.

- Changed: `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` (six groups, „Żywność i walka”, the list of browser scenarios), `guidelines/styleguide-browser-view.md` (the decisions of the program editor, the line on the sentence), comments of `rule-pick.tsx` and `rule-picks.ts`, D-169's rationale.
- Only named: test programs of `balance/check-map.mjs`, `tests/balance/` and `tests/sim/program-fixture.mjs` name their own group „Program”, a made-up name that stays true. D-75 lists the set of browser tests and does not name every scenario that stands today, the new one included.
- Repeats of code taken over: the empty group was made in three places (`programs.ts`, `understanding.ts`, `program-editor.ts`), which differed in the name „Program” or „Grupa n”; all three use `numbered-group.ts` now.

## Unread material

none

## Searches not found or unclear

- `package.json` and the guidelines did not show how to run one Python test file on its own; `python -m unittest discover -s <directory> -p <file>` works.
- The play skill names „Pomiń samouczek” for the tutorial, while its first step on Siedziba has „Pomiń”; until it is closed, links of the menu take no click, which looks like a broken menu.
