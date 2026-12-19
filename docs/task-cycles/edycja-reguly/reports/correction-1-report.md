# Report — correction 1 for the human's remarks, task "edycja-reguly"

**Status:** `done with concerns` (the concerns: the four-level condition overflowed too, the request said it did not; long words still break inside the word in the rows of the fourth list and deeper during a manual map run; see "Concerns" at the end).

Worktree `the worktree's root`, branch `task/edycja-reguly`, base head `14a949c7`, process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` (checked: `git -C .the-way rev-parse HEAD` equals the gitlink).

## Each remark, as made, and how

| Remark | Made | How |
|---|---|---|
| 1. Fix the sideways scroll of a five-list condition at 360 px | yes | Commit `05a8d536`. In the phone block of `src/browser/program-panel.css` the column of the connective is `var(--space-xl)` (24 px, was 28 px) and a bracket is padded by `var(--space-2xs)` (2 px, was 4 px), with the deep list's set-back margins following. Nothing of the computer layout changed. Walked in a real browser (below). |
| 2. Let the drag copy offset through | nothing done | — |
| 3. Walk „Teraz”/„Potem” and the end-of-run window in a real browser; add the missing tests of where ✓ and ✗ must not stand | yes | Walk results below. Commit `5d1fb167`: two cases in `tests/view/rule-signs.test.mjs`, and D-300's *Verification* `tests:` clause names them. The menu bar's two-line form: nothing done, as remarked. |
| 4. The 16 decisions read in full by the reviewer of this fix | nothing for this stage | The remark is for the reviewer of the fix. |
| 5–14 accepted; no new task for the review of the foundation | nothing done | The orchestrator rewrites „How to merge”. |

### Choice for item 1, with the way rejected

- **Measured cause:** nothing in the cells. The fixed part is the switch „wszystkie / którykolwiek”: its two buttons hold the 48 px touch target and cannot break, so it is 178 px wide.
  - At 360 px, with the old column and padding, the fourth list had about 164 px of room. Every list from the fifth stands at the fourth's indent, so it had the same room.
  - The page widened until that room reached 178 px. That is the 374 px the review measured.
- **The four-level condition overflowed too.** I measured it in Chromium at 360 × 740 with touch:
  - two lists and three lists: 360 px wide;
  - four lists: 374 px, the same as five and six.
  - The request's sentence "up to four levels are fine" rested on the fix stage's three-list state, not on a four-list measurement.
- **Chosen:** a narrower column of the connective and a smaller bracket padding, in the phone layout only. Each list set in gains 8 px, so the fourth list gets 184 px of room: 6 px to spare for the switch. „lub” is 18.4 px wide at 13 px, so it still has a gap of 5.6 px in its 24 px column.
- **Rejected: the indent stops at the fourth list on a phone** (a limited depth). It would go against D-288's binding sentence „From the fifth list on, … the indent grows no more … with „poziom {n}” at its top”. „poziom {n}” is drawn by the markup, not by the stylesheet, so it would also need code that depends on the layout. Cost if my choice is wrong: the rows of deep lists stay narrow (see Concerns). This alternative is the way to give them room, at the price of changing D-288.
- **Not chosen: narrower cells.** The cells were never what overflowed. At 360 px the cells of the deepest open pick are now 150 px wide, up from 140 px. None of their text crosses its frame.

## Files changed and commits

- `05a8d536` fix: `src/browser/program-panel.css` +13 −11.
- `5d1fb167` test: `tests/view/rule-signs.test.mjs` +110 −12, `foundations/decisions.md` +1 −1 (D-300's *Verification*).

## The walks in a real browser (for the request to quote)

**Where:**
- Chromium of Playwright CLI 0.1.22, sessions of my own (`-s=corr1`, `-s=corr1d`).
- `npm run local` on this computer, address `https://127.0.0.1:63807`, a made-up account `agent@example.test`.
- Phone: 360 × 740 with touch (`.playwright/cli.phone.config.json`), every act a `tap`. Computer: 1280 × 720 with no touch, every act a click.
- States were built with the game's own functions and sent by the save request. The probes are kept in `reports/correction-1-probes/`.

**Item 1 — a nested condition at 360 px, after the fix:**
- The editing of rule 1.1 on the screen of a map run, conditions of 2, 3, 4, 5 and 6 nested lists. The page was 360 px wide with no sideways scroll at every depth:
  - with no row open;
  - with the deepest row's pick open (cells at least 150 px wide, no cell text over its frame).
- The same on Programy at 4, 5 and 6 lists.
- In the computer layout at 1280 × 720, 5 and 6 lists on both screens: the page stays 1280 px and nothing in the editing crosses its frame.
- **Before the fix:** 4, 5 and 6 lists each made the page 374 px wide.

**Item 3a — „Teraz” and „Potem” while a rule is edited:**
- On the computer, the page scrolled 120 px down and the editing of rule 1.1 open:
  - a click on „Teraz” („Eksploruj, reguła 1.2”) scrolled nothing (page at 120 px before and after) and the editing stayed open;
  - a click on „Potem” („Wędruj, reguła 1.1”) did the same.
- On the phone, the page at 60 px, a tap on „Teraz” and a tap on „Potem”: nothing scrolled and the editing stayed open.
- **Control:** with the editing closed, the same click or tap did scroll, so the click landed:
  - „Teraz”: from 120 to 303 px on the computer, from 60 to 1096 px on the phone;
  - „Potem”: from 120 to 192 px and from 60 to 934 px.

**Item 3b — the end-of-run window over an open editing:**
- The setup: a map run three game minutes before its character dies of cold, and the editing of rule 1.1 open. In it, the row „Zapas poniżej 8 szt. · Patyk” of the fourth list was open with its pick, and „5” was typed in its number field. Then „Wznów”.
- The window „Mag zamarzł” opened over the screen and the editing was not seen while it stood:
  - computer: window 1248 × 576 px at 16, 112;
  - phone: window 344 × 520 px at 8, 140.
- After „✕” the editing stood again, in both layouts, as it was:
  - the same rule, „Grupa 1 „Pierwsza” › Reguła 1.1”;
  - the same row open, with its pick;
  - the typed „5” in the field, the row now reading „Zapas poniżej 5 szt. · Patyk”;
  - the rest of the condition unchanged.
- The focus went to „Koniec przejścia” in the header.
- The page itself stood at its top after the window, not where it was scrolled before (542 px on the computer, 1776 px on the phone). D-311 names the pick and the typed text as what comes back, not the scroll, so I report it as seen and do not count it as a fault.

**Console:** no line of the game's own (`uncaught`, `saved-game-load`) in either session.
- The browser logged one `409 (Conflict)` on `/api/saved-game`: the page and my save request met on a revision while I sent states.
- One 401 came before signing in.

**Screenshots** (the made-up account only; the five-level condition of rule 1.1 on the screen of a map run at 360 px with touch, after the fix):

```text
![The five-level condition at 360 px: the top three lists](https://github.com/mariusznazar/screenshots/blob/803945ea8c221c55035806a67f7ec0136eb6d2c8/loop2/edycja-reguly/correction1-five-lists-360-top.png?raw=true)
![The five-level condition at 360 px: the fourth list and „poziom 5”, the page 360 px wide](https://github.com/mariusznazar/screenshots/blob/803945ea8c221c55035806a67f7ec0136eb6d2c8/loop2/edycja-reguly/correction1-five-lists-360-deep.png?raw=true)
```

Pushed to the branch `loop2/edycja-reguly` of `mariusznazar/screenshots`, commit `803945ea8c221c55035806a67f7ec0136eb6d2c8` (checked with `git ls-remote`). The second picture shows at its bottom the row „Temperatura poniżej 36,5 °C” of the fifth list broken inside its first word (see Concerns).

## Tests

**Item 1:** no jsdom test. The overflow is decided by the stylesheet's phone block `@media (width < 1280px)`, which jsdom does not apply. That is the styleguide's rule "Two layouts and one threshold between them": „Reguła układu telefonu nie jest sprawdzana testem, bo jsdom jej nie stosuje”. A case asserting the new token names would only hold a deliberate value. The part jsdom can hold — which lists get the deep markup and „poziom {n}” — has its case already: `tests/view/condition-window.test.mjs` „the indent of a list in a list grows to the fourth list and no further …”. It reads only computer-layout rules and passes. The browser walk above is the check of the phone layout.

**Item 3:** two cases in `tests/view/rule-signs.test.mjs`, through the real `createProgramPanel`, the place where the panel decides whether the editing gets the copy's marks. Each carries `// decision: D-300 "In the editing of a rule or rule group of the copy, …"` (D-300's whole first sentence).

- „the editing of a saved program picked during a map run and the editing on Programy show no ✓ or ✗ beside a condition”:
  - It first sees ✓ „spełniony teraz” and ✗ „niespełniony teraz” in the copy's editing (precondition).
  - Then program 2 is picked on the list and its editing shows none.
  - Also: Programy while a map run stands shows none.
  - Breaks it: the panel or the editing giving marks without the copy, for example `rule-panel.tsx` reading `ruleSigns(state)` whatever `copy` says.
- „while a character runs an earning loop and no manual map run stands, the editing of its program on Programy shows no ✓ or ✗”:
  - The earning loop is built with `completedByAll` of `tests/sim/understanding-fixture.mjs` and `startLoop` of `dist/browser/sim/loop.js`, as `tests/view/account-screen.test.mjs` and `tests/sim/loop-record.test.mjs` build theirs. The earlier executors' "no fixture builds an earning loop" was wrong.
  - Breaks it: marks taken from the earning loop's map run, given to an editing not gated on the copy.
  - Limit: as long as the editing draws marks only for the copy, `ruleSigns` reading the loop's run alone shows nothing here. The case catches the two breaks together (seen in the red run below), not that one alone.
- **The existing component case is kept:** `tests/view/condition-frames.test.mjs` „on Programy and at a saved program no mark stands …” mounts the editing with `copy` false. The new cases hold the wiring above it, which no case held before.
- **Seen failing, then passing:**
  - I broke the code for a moment: `rule-panel.tsx` took `ruleSigns(state)` regardless of `copy`, and `ruleSigns` in `game.ts` fell back to the first earning loop's run. Then `npm run build` and `node --test tests/view/rule-signs.test.mjs`: exit 1, the two new cases failing on their `deepEqual` with `got {"named":[["✓","spełniony teraz"],["✗","niespełniony teraz"]],"signs":["✓","✗"]}`. The output is kept in `reports/correction-1-probes/red-run.txt`.
  - I restored both files with `git checkout --` and ran `npm run build` (exit 0) and the same command again: exit 0, 8 pass.
- **Mutation in my head:**
  - a mark given by the panel on a saved program, on Programy or in a loop: caught;
  - marks given by the editing when the copy is shown: the existing marks cases catch it;
  - the precondition is asserted, so an editing that never opens fails rather than passes empty.

## Return step for what I touched

D-300's *Verification* `tests:` clause had „no mark and no place for one on Programy and beside a saved program”. It now ends: „…, and the program panel drawing no mark in the editing of a saved program picked on its list during a map run, on Programy while a map run stands, and on Programy while a character runs an earning loop.”

- The pair of examples is unchanged: it holds the row and the editing during a map run, which no new test holds.
- Written by following `.the-way/elements/decisions/skill/SKILL.md` (its `read.md`, `decide_entry.md`, the template's "Changing a decision" and "Verification", steps 2–4 of `elements/common/way_of_working.md`). It is an edit in place of a non-binding field. It changes no binding sentence, so no entry deriving from D-300 follows.
- The marking for the request: the clause is `the cycle's` edit of a *Verification* field.
- D-396's *Verification* is unchanged: no test holds the sideways scroll of the phone layout, and its pair still holds it.

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` → 0, "0 errors"; `python -B .the-way/elements/common/foundation_check.py` → 0, "0 errors" (run after the entry and again before the commits).
- `npx prettier --check tests/view/rule-signs.test.mjs src/browser/program-panel.css` → 0 (and again on the CSS after the last comment edit → 0).
- `npx eslint tests/view/rule-signs.test.mjs` → 0.
- `npm run build` → 0 (before the walk with the fix, and after the restore of the red run).
- **Focused test files, one at a time:** `node --test <file>` against the build of the change, every file under `tests/` whose name or content mentions `program-panel`, `condition-connective`, `condition-bracket`, `condition-deep`, `rule-signs` or `D-300` (`rg -l`). All exit 0:
  - `tests/sim/condition-marks.test.mjs` 4;
  - `tests/view/account-screen.test.mjs` 135;
  - `condition-frames` 7, `condition-lines` 9, `condition-window` 23;
  - `end-question` 17, `end-window-game` 27;
  - `hint-frame` 11, `hints-program-panel` 39, `hints-run-screen` 8;
  - `now-lines` 13;
  - `program-editor` 61, `program-list` 27, `program-panel` 62;
  - `rule-editing-place` 11, `rule-editing` 19, `rule-editor` 51;
  - `rule-legend` 6, `rule-panel-descriptions` 4, `rule-pick-view` 17;
  - `rule-plaques` 8, `rule-signs` 8;
  - `run-screen-phone-acts` 9, `run-screen-phone-look` 9, `run-screen-phone` 12, `run-screen` 25;
  - `uncaught-failure` 19.
  - The list with the counts is kept in `reports/correction-1-probes/focused.txt`.
- **The Python tests that read the stylesheets** (`rg -l "\.css" tests/invariants tests/quality`), each by `npm test -- <file>`, all exit 0:
  - `tests/invariants/test_browser_view_token_values.py` (4 OK);
  - `test_browser_view_focus_outline.py` (3 OK);
  - `test_design_token_contrast.py` (5 OK);
  - `test_design_token_sources.py` (2 OK);
  - `test_browser_view_framework.py` (9 OK).
- **Not run:**
  - the full `npm test`: it is CI's (WAY-160);
  - `python -B .the-way/instruction-files/check_instructions.py`: no instruction file changed;
  - the mutation tool: it covers `simulation` only, and I changed no simulation file.
- **What CI runs that these runs did not:** the 30-odd other test files that read the joined stylesheets through `gameStylesheetText`. The CSS change only alters values inside the phone block and one comment, and no test file reads `.condition-connective`, `.condition-bracket` or `.condition-deep` other than those run above. The quality tests over all files (Prettier over CSS ran on the file itself) also ran only here, on the changed files. No command ran longer than 15 minutes.

## Own-work check

- **The requirement most likely unmet:** "no sideways scroll at 360 px" for a depth I did not try, and "no text crosses its frame" in the deeper rows.
- **The check:** the measure of `.claude/skills/loop2-play/SKILL.md` ("Check the phone layout"), extended with the list boxes, at 2–6 lists on both screens, with and without the deepest pick open.
- **What it showed:**
  - `scrollWidth` 360 everywhere, and nothing of the editing outside the window. The list of elements outside the window held only the scene's sprite sheets and the plaque over the mage's head, which the scene's frame crops.
  - `contentWiderThanItsBox` lists, from the fifth list on, `div.condition-body` / `div.condition-item-deep` 3 px wider than their box and the enclosing bracket 1 px wider. That is the deep list's frame set back onto its parent's frame by negative margins (D-288, „its frame set back onto that list's frame”). It is visible overflow, no scroll, and it stood before the change (5 px then).
  - It also lists `main.app-main` and its kin 4 px wider: the room of the tab bar's focus ring, which the skill names as no fault.
  - No text crosses its frame. The word break of Concerns is a break inside the frame.

## Reaches beyond the dispatch

- D-336, D-335 and D-311 (`foundations/decisions.md`, the binding text of each). Why: to know what a click on „Teraz”/„Potem” must do and what "as it was" covers for the end window. D-311's sentence names "with its pick open and its typed text".
- D-425 (the size thresholds), to place the new cases.
- `src/browser/view/now-rows.tsx`, `program-panel.tsx` (`createProgramPanel`, `nextShown`), `rule-panel.tsx`, `condition-field.tsx` and `src/browser/sim/game.ts` (`ruleSigns`), `src/browser/sim/types.ts` (`EarningLoop`, `loops`), `src/browser/sim/loop.ts` (`startLoop`). Why: to find where `copy` is decided and how an earning loop is built.

## Working copies

- `.runs/correction-1/` held the states, the probes, the screenshots and the clone of `mariusznazar/screenshots` (`…/.runs/correction-1/screenshots`). Removed.
- `.playwright-cli/` held the CLI's own files. Removed.
- Kept for the report: `.runs/task-cycles/edycja-reguly/reports/correction-1-probes/` (the state builders, the measure and walk scripts, `red-run.txt`, `focused.txt`).
- Both browser sessions were closed and `npm run local:stop` stopped the start. Its database under `.runs/local-start/` stays until the next start, as the skill says.

## Other places that state what changed

- **Search:** `git ls-files -z -- ':!.the-way' ':!.runs' | xargs -0 rg -n -U` for `padded\s+by\s+less|18\s+px\s+wider|switch\s+of\s+the\s+fourth|fourth\s+list|czwart\w*\s+list|column\s+of\s+the\s+words|kolumn\w*\s+(jednej\s+szerokości|słów)`. Also by the token and class names in tests: `rg -l "condition-connective|condition-bracket|condition-deep"`.
- **Changed:** the comment of the phone block in `src/browser/program-panel.css:1242-1249`. It said the bracket padding of `--space-xs` gave the fourth list's switch room, which the measurement shows false. It now gives the reasoning of the new values.
- **Found and still true, left:**
  - `src/browser/program-panel.css:943` and `:1086-1094`;
  - `src/browser/view/condition-field.tsx:4` and `:98-103` (a fifth list set in once more would still not fit: 184 − 24 − 2 × (2 + 1) = 154 < 178);
  - `guidelines/styleguide-browser-view.md:1514` (a column of one width, no width named);
  - the test name `tests/view/condition-window.test.mjs:1503`;
  - D-288's *Rationale* (history, kept).
- **D-300's *Verification*:** changed as above.
- **In the cycle's record:** `request.md` item 1 says "up to four levels are fine", which the measurement disproves. It is the orchestrator's text; named here for the rewrite of the description.
- **Repeats:** no code taken over. The list pick of the existing D-308 case in `rule-signs.test.mjs` was moved into the helper `pickProgram`, which the new case uses too, so the code is not repeated.

## Defects left uncorrected

- `src/browser/program-panel.css:1153-1156`, the head comment of the phone block, says that what an open row unfolds „takes the whole width of the frame of the condition, the column of the words and every bracket the row stands in”. The rule at `:1263-1270` and the styleguide (`guidelines/styleguide-browser-view.md:1516`) say the opposite: it goes back over neither. It is stale since fix M-6 (`f71ef89b`).
- `tests/view/condition-window.test.mjs:1500-1502` says a list past the fourth set in once more leaves its switch wider than its frame "(measured, D-396)". That holds. But nothing in the repository measured the fourth list itself, which overflowed until this correction. No test can hold it (phone block).

## Unread material

- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md`, the method files of my stage (`SKILL.md`, `walkthrough.md`, `ui_check.md`, `return_step.md`), the decision skill's files named above: read whole.
- D-300, D-396, D-288, D-418, D-419: read whole.
- `elements/decisions/template.md`: read its sections "Changing a decision" and "Verification" only.
- `elements/common/way_of_working.md`: read steps 2–4 only.

## Searches not found or unclear

- The executors' report that "no fixture builds an earning loop": not so. `completedByAll` and `startLoop` build one in several test files.
- The request's "up to four levels are fine": not found as a measurement anywhere in the record. The fix stage's probe state had three lists.

## Concerns

1. **The four-level condition overflowed too.** The request told the human that four levels were fine. The fix covers four, five and six alike, but the description should say four were affected.
2. **Rows of the fourth list and deeper are narrow on a phone during a manual map run.**
   - The button of such a row is 92 px wide beside its ✓/✗, the connective column and „⋯”, leaving 73.7 px for text.
   - „Temperatura” (85.6 px) and „niedźwiedzia” (89.2 px), the two widest words a condition sentence holds, break inside the word („Temperatu / ra”, seen in the second screenshot). No text crosses its frame.
   - On Programy, with no mark, the button is 108 px and every word fits.
   - Before this correction those rows were narrower still, and the page scrolled.
   - The way to give them room is the rejected alternative above: the indent stops at the fourth list on a phone, which changes D-288 and needs the human.
3. **After the end-of-run window closes, the page stands at its top, not where it was scrolled.** D-311 does not name the scroll, so this is an observation, not a fault.
