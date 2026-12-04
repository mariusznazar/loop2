# Report — executor of slice 26 of the task katalog-przedmiotow

## Status

done

## Files and commits

Base `73eb9229`, head `d48391f7`, branch `task/katalog-przedmiotow`. Nothing pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/body-row.ts` | 30 | 6 |
| `src/browser/view/body-row-cells.tsx` | 2 | 1 |
| `tests/view/body-row-clothing.test.mjs` (new) | 129 | 0 |
| `guidelines/styleguide-browser-view.md` | 10 | 2 |
| `foundations/decisions.md` (outside *Change*: D-450 *Verification*) | 5 | 2 |

- `7c9a9c55` feat: the explanation of temperature names the fall of the character in what it wears; the comment of the frame; the styleguide rule; the new test (slice 26, D-450, D-58)
- `d48391f7` docs: the *Verification* of D-450 says what the new tests hold (slice 26, D-450)

What changed: `bodyExplanation(id, map, worn = nothingWorn())` gives for temperature the map's cooling reduced by `insulatedCooling(…, wornInsulation(worn))`, and adds „ w tym, co postać ma na sobie” after „na minutę” where a slot holds a piece of clothing. `BodyRowCells` passes `run.character`. The comment of `temperatureFrame` now says that the frame speaks of the map, so the step it asks is given nothing worn, though the step of a map run cools by what the clothing leaves; its code is unchanged.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/body-row-clothing.test.mjs`, test written, code unchanged | 1 | 6 tests, 2 pass (nothing worn, shield only: today's words), 4 fail: the cap, the tunic, past the cap of the data, and the open explanation (its precondition), each an assertion on the sentence |
| the same, after the code | 0 | 6 of 6; run twice, the second time on the final test file with every file staged |
| `npm test -- tests/view/body-row-explanation.test.mjs` | 0 | 5 of 5 |
| `npm test -- tests/view/body-row.test.mjs` | 0 | 27 of 27 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` (all changes staged, and again at `d48391f7`) | 0 | 0 errors |
| `npm test -- tests/view/body-row-cells.test.mjs` | 0 | 9 of 9 |
| `npm test -- tests/view/body-row-otulina.test.mjs` | 0 | 7 of 7 |
| `npm test -- tests/view/body-row-motion.test.mjs` | 0 | 9 of 9 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npx eslint` on the two TypeScript files and the new test | 0 | no finding |
| `npx prettier --check` on the same three files | 0 | all formatted |

The failing run was made on the new test before its `decision:` quotation was lengthened and its case names reworded; no assertion or expected value changed after it.

Not run: the full gate `npm test` (the cycle's limit), and with it the instruction-files check. This repository's CI runs the gate on a request; there is no request from this slice. No test failed for me after the change, so no measure on the base was needed. I did not run the view tests the handoff names as failing since earlier slices (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`): they do not draw the body row, so I name no result for them.

## Own-work check

- **Requirement most likely not met:** the number the explanation names is the fall of the temperature of the character in what it wears, that is the fall the body's own step makes. The view computes it beside the step, so rounding or the cap of the data could part the two.
- **Check:** a one-off script under `.runs/executor-26/` that, for each of the 12 maps and each insulation 0 to 100 of a worn cap, compared the number of `bodyExplanation` with 37 minus the temperature after one `bodyMinute` at that insulation, and „ciało tu nie stygnie” where the step does not cool.
- **Result:** exit 0, 1212 compared, 0 differences. The walk agrees: the temperature of a running clothed map run read as the named fall gives it (cases 2 and 3).

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22 in a session of its own (`exec26`), the local start `https://127.0.0.1:59395`, a made-up account at `example.test`, states composed with the built simulation and sent by the page's own save request. For the loot fights the composed run stood one game minute before an attack the simulation itself brought on, on Las — głębiej (Las has no attacker); in composing, the body was set back to its start each simulated minute so that the waiting character lived to the attack. The page played the attack and the fight itself.

What the user sees differently: the explanation under the cells, opened on „Temperatura”, gives the fall in the clothing worn and says so. Shared code touched: none beyond `bodyExplanation`, whose one caller is the body row.

| Case | By what | Verdict |
|---|---|---|
| 1. Cap 9 % (40 min), tunic 17 % and a shield on Las, paused at minute 0: the sentence gives 0,024 × 74 / 100 with „w tym, co postać ma na sobie”, and the note counts the cap breaking | screen of the map run, 1280 × 720 | pass: „0,01776 °C na minutę w tym, co postać ma na sobie”, „bez ognia 104 min” (40 min at 0,01776, then 64 at 0,01992), frame of a cooling cell |
| 2. The temperature falls at the named rate while the run goes at 4× | same screen, read while running | pass: 36,3 °C at minute 36, 36,2 at 40, note 68, 67, 65, 64 min at minutes 36, 37, 39, 40 |
| 3. The cap breaks at minute 40: the explanation left open counts the tunic alone | same screen, read after a pause at minute 46 | pass: „0,01992 °C na minutę w tym, co postać ma na sobie”, 36,1 °C, note 58 min |
| 4. A shield and no clothing: today's sentence | screen of the map run | pass: „0,024 °C na minutę, a ognisko…”, „bez ognia 83 min” |
| 5. Clothed on Martwa strefa, which does not cool | screen of the map run | pass: „Otoczenie 37 °C: ciało tu nie stygnie.”, note „nie stygnie”, plain frame |
| 6. The card of Las keeps the minutes of a body with no warmth and nothing of this run (D-333) | screen Mapy, `#/mapy/forest` | pass: „bez ognia 83 min — otoczenie 25 °C” |
| 7. Phone, 360 × 740 with touch: the longer sentence opens by tap, stays in its frame, moves the backpack down, nothing scrolls to the side | screen of the map run, the skill's measurement and a screenshot | pass: no side scroll, explanation 318 wide with content 318, backpack below it, no control under 48 px. The lists name `div.world-area` 330 > 318 (the same with the explanation closed), `div.scene-sheet` and one `img` of the scene, whose sides are clipped as the styleguide allows |
| 8. Computer, 1280 × 720: the sentence stays in the world column | screen of the map run and a screenshot | pass: two lines, no side scroll |
| 9. Loot of a beaten wolf with room (backpack 0/15) (added by the handoff) | „Kronika” of the map run | pass: paragraph at minute 256 ending „Wilk pokonany.”, then at 261 „Bierze łup: skóra wilka, kieł wilka”; backpack 2/15 with both |
| 10. The same with room for one piece (14/15) | „Kronika” and the backpack line | pass: „Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka”; 15/15 with the hide |
| 11. The same with a full backpack (15/15) | „Kronika” and the backpack line | pass: „Łup przepada, bo plecak pełny: skóra wilka, kieł wilka”; backpack unchanged |
| 12. Order and form of the entry in the three fights: after the paragraph, no actor, the paragraph names no loot | „Kronika” | pass |
| Side observation | the whole walk | nothing found; the console read after the fights and after the map states showed 0 errors and 0 warnings |

**What I did not check:** Firefox, Edge and a real phone; the entry of the loot in the phone layout; the explanation under Otulina and in an earning loop (the walk's states had neither); reaching these states by hand play; the two console errors reported at the first opening of the sign-in card were not listed.

Screenshots of cases 7 and 8 were taken and looked at; none is shown or kept, because the place D-418 settles needs a push and this cycle's limits forbid pushing. The request has no screenshot from this slice.

Requirements left to a later slice: none. Errors outside the task's scope: none observed.

## Reaches beyond the dispatch

- D-337, whole: the sentence on the frame of the temperature cell, to reword the comment of `temperatureFrame`.
- D-340: the three forms of the entry of the loot, for the cases the handoff added to the walk.
- Product code: `src/browser/sim/worn.ts`, `body.ts` and `pieces.ts` (head), `data/items.ts` (clothing rows), `data/maps.ts` (rows of the forest maps), `saved-game.ts` (the checks of a combat in progress, when it refused a composed state).
- Tests as fixtures: heads of `tests/sim/clothing.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/chronicle-loot.test.mjs`, exports of the two simulation fixtures; `.claude/skills/loop2-play/compose-state.mjs`.
- For the *Verification* of D-450: `elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `elements/decisions/template.md`, `elements/common/rules.md` and `way_of_working.md`. The element's examples were not read and the index of decisions was not written, since no meaning of an entry changes.

## Working copies

- `.runs/executor-26/` of the worktree (test logs, the walk's compose script, one-off edit scripts, the probe of the own-work check): removed. Some logs and two edit scripts first stood directly under `.runs/` as `executor-26-*` and were moved into it before the removal.
- `.playwright-cli/` of the worktree (scripts run in the browser, composed states, two screenshots, snapshots): removed.
- The browser session `exec26` is closed and the local game stopped (`npm run local:stop`: 1 stopped). The database of the start under `.runs/local-start/` is the product's own file, which the skill leaves until the next start.

## Other places that state what changed

Searched the repository outside `.runs/`, `.the-way`, `dist/` and `node_modules/` for `bodyExplanation`, `temperatureFrame`, „spada tu o”, „na minutę w tym”, „tempo zmiany”, „how fast the value changes”, „temperature explanation”, „body's own step reads” and „the notes of the body row and the card of a map”.

- Changed: `src/browser/view/body-row.ts` (comment of `bodyExplanation`, comment of `temperatureFrame`); `src/browser/view/body-row-cells.tsx` (the call); `guidelines/styleguide-browser-view.md`, rule „The body row of a map run” (a new point on the explanation of temperature, the source of its words, D-58 added to the rule's *Decision*).
- Changed outside *Change*: `foundations/decisions.md`, D-450 *Verification* — it now names the fall in what the character wears among what the tests hold.
- Left, still true: the binding sentence of D-450 („with the numbers of the game's data”) — I read the insulation of a worn piece, a number of the piece drawn from the data's row, as within it, as the task's point 7 cites D-450; `src/browser/run-screen.css` (comment of the explanation, about line 724); the styleguide point on the frame of the temperature cell („mapa jest od jej ciała zimniejsza, jak liczy to krok ciała”); the comment and expected words of `tests/view/body-row-explanation.test.mjs` and the cases of `tests/view/body-row.test.mjs`, all of a character with nothing on; D-58 *Verification*.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „Wears clothing” is a slot holding a piece whose row is clothing | `wornInsulation(worn) > 0` | they part only for a piece of insulation 0, which no draw of the data gives; one condition to change |
| The predicate `wearsClothing` stands in `body-row.ts` | exporting the list of clothing worn from `worn.ts`, outside *Change* | a second place that says what counts as clothing |
| `worn` of `bodyExplanation` defaults to nothing worn, as `minutesUntilChilled` does | a required parameter, which would have changed calls of `tests/view/body-row.test.mjs`, outside *Change* | a later caller that forgets it gets the fall of the map alone; the new test holds the one caller of today |
| `temperatureFrame`: only the comment changed | passing the insulation worn to the step it asks | none today: with the cap of 70 % both give the same frame; D-337 speaks of a map colder than the body |
| The fall is `insulatedCooling` of the map's cooling | the difference of the temperature before and after one `bodyMinute` | a later change of the step beyond the insulation would not reach the sentence; the new tests hold today's numbers |
| The test draws the row and clicks the cell | calling `bodyExplanation` alone | it would miss a caller that does not pass the character |

Adaptation: the slice says the comment of `temperatureFrame` speaks of a step „with no clothing”; the comment said only „as the body's own step reads it” while the code gave no insulation. I brought the comment in step with that.

## Problems as observed

- A hook of this computer (`rules-on-demand`) stopped two of my shell calls once each, to hand over rule files; I repeated both. The first stopped call was the lengthening of the test's quotation, so the failing run was made before it.
- The loader refused my first composed fights as `shape`: a run with a combat in progress holds no current activity. A fault of my script, corrected there.

## Unread material

none

## Searches not found or unclear

none
