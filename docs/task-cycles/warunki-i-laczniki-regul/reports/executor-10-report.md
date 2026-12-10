# Report: executor-10, slice 10 — „+ warunek”, „+ nawias” and the indent at 360 px

## Status

`done with concerns` — the slice is made, its tests and checks pass, and the walk passed in both layouts. The walk found one fault on the screen of a map run (below, "Walk"), which I corrected with a test in a second commit. The concerns: the departures from the mockup, which the request has to name; one weak spot I saw and did not change (the pick of a row deep in brackets is narrow on a phone, "Problems as observed"); and the places outside the *Change* that still describe the window without the two buttons ("Other places that state what changed").

## Commits and files

Base `76d5af0066a511e5c8f7201da4596ae20571e331`. Two commits on `task/warunki-i-laczniki-regul`, not pushed:

- `2ae116f5` feat: :sparkles: add „+ warunek” and „+ nawias” under every list of the field „Warunek”, its indent stopping after the fourth list
- `1db9e7a5` fix: :bug: open the row „+ warunek” or „+ nawias” added where the page draws the new program a moment later

| File (base..HEAD) | Added | Removed |
|---|---|---|
| `src/browser/view/condition-field.tsx` | 107 | 13 |
| `src/browser/view/rule-panel.tsx` | 19 | 3 |
| `src/browser/program-panel.css` | 55 | 1 |
| `tests/view/condition-window.test.mjs` | 379 | 3 |

## What the slice does

- `condition-field.tsx`:
  - Under every list it draws `ConditionAdds`: „+ warunek” and „+ nawias” as two plain `ReactButton`s, never off. Every list means the whole condition (a condition of one row too) and each bracket. The pair is the last child of its list, at the list's indent.
  - `addedPart(program, groupId, index, path, bracket)` makes the edit with `withConditionRow` or `withConditionBracket` of Slice 8. It gives the new program and the address of the new row: the end of the list, or the row inside the new bracket. It gives null where the edit changes nothing, as past the bound of 100.
  - `INDENTED_LEVELS = 4`: a list deeper than the fourth (the whole condition counts as the first) gets the class `condition-deep` and writes „poziom {n}” at its top. The item that holds it gets `condition-item-deep`.
- `rule-panel.tsx`:
  - `add(path, bracket)` opens the new row on its pick of a condition, with the focus there, and commits.
  - `useOpenField` now returns `settled`. Where the page draws the new program a moment later, the focus waits until the row it was told to open stands (the fix of commit `1db9e7a5`).
  - `RulePanelView` stands at 188 lines and the file at 603, under the limits of D-425 (200 and 800).
- `program-panel.css`:
  - `.condition-adds`: the pair side by side. It wraps where the list is narrower than the two buttons.
  - `.condition-item-deep`: the word of the connective stands over the deeper list, not in the column beside it.
  - `.condition-deep`: the list goes back by its own padding and line (`margin-left: calc(-1 * (var(--space-m) + var(--bar-width)))`), so its line lies on its parent's line and its parts start where its parent's parts start. Lines in `text-label` close it at the top and the bottom, so with its left line it draws a „[”.
  - `.condition-depth` writes the label in the label size and `text-label`.
  - The header comments of the three files say what changed.

**For the request's description (To do 2):** a new row „Zawsze” in a list „którykolwiek” makes the whole condition hold until the player picks another condition. The walk shows it on the screen of a map run. Rule 1.5 „Temperatura poniżej 36,5 °C i Sytość poniżej 50 % i Zawsze i Zdrowie poniżej 50 pkt → Eksploruj” stood dark (`bar-unmet`, „Czeka — żadna reguła nie pasuje”). After its switch went to „którykolwiek” it stood winning, its bar green (`winning bar-go`), and after four seconds at 1× it read „Wykonano 1×”.

## Checks

Tests written first, each seen failing at its assertion before the code:

- `npm test -- tests/view/condition-window.test.mjs`, exit 1 (6 pass, 5 fail). The five new cases of the buttons fail at „the list has its own „+ warunek” and „+ nawias”” and at „one pair under each of the 100 lists: expected 100, got 0”. Log: `reports/executor-10-evidence/first-run-adds.txt`.
- The case of the indent, exit 1 (11 pass, 1 fail): `expected [null,null,null,"poziom 5","poziom 6"], got [null,null,null,null,null]`. Log: `first-run-indent.txt`.
- The case of the late redraw, written after the walk found the fault, exit 1 (12 pass, 1 fail): `expected <button class="button pick-cell selected">, got <body>`. Log: `first-run-later.txt`.

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-window.test.mjs` (after each commit's code; the last run after `git add`) | 0 (11, then 12, then 13 pass) |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 (before and after the fix) |
| `npm test -- tests/view/rule-window.test.mjs` | 0 (twice) |
| `npm test -- tests/view/program-panel.test.mjs` | 0 (twice) |
| `npm test -- tests/view/condition-edits.test.mjs` | 0 (twice) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (twice) |
| `npm test --` on `item-verb-panel`, `gear-rule-panel`, `rule-panel-descriptions` and `hints-program-panel` (`.test.mjs` under `tests/view/`) | 0 each (twice) |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 |
| `npm test -- tests/view/run-screen.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`, before each commit) | 0, „0 errors” |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 |
| `npx eslint` on the changed TS and JS files | 0 |
| `npx prettier --check` on the four files | 0 (after `--write`) |
| The phone measurement of `.claude/skills/loop2-play/SKILL.md` at 360 × 740, with a condition three brackets deep open in the window | `scrollsToTheSide` false, the three lists empty (see "Walk") |

Not run:

- `npm test` without a file (the whole gate) and the full `progression` measurement: the handoff forbids both.
- Firefox, Edge and a real phone: a person's check (D-396).

No check ran longer than 15 minutes. The longest was the run of the eleven focused files, about 2 minutes.

## Own-work check

- **The requirement most likely missed.** To do 7 says: at a page area 360 px wide nothing scrolls to the side and no text crosses its frame, with a condition three brackets deep, every control holds 48 × 48 px, and „+ nawias” is never held back. jsdom applies no phone block, so no test reaches it.
  - The check: the measurement of the skill in Chromium at 360 × 740 with touch, first with no stop of the indent, on lists 4, 5, 6 and 8 deep.
  - What it showed: 4 lists deep (three brackets) pass. At the 5th list the switch is wider than its frame („którykolwiek” content 79 > box 73, switch 153 > 148). At 6 the page scrolls to the side (page 364 × 749). At 8 it reaches 443 px. Files: `measure-nocap-1.*.json`, `lists-nocap-1.*.json`.
  - So the indent stops after the 4th list. With the stop, all four depths measure clean (`measure-cap-1.*.json`). So do a condition built to three brackets and then to six lists by taps in the window of a group (`measure-phone-3deep.json`, `measure-phone-6deep.json`) and the window of a rule on the screen of a map run (`measure-phone-run.json`).
- **The second requirement checked.** The new row opens on its pick with the focus there. The walk showed this fails on the screen of a map run (below). I corrected it with the test „where the page draws the new program a moment later …”.
- **Mutations I made in my head:**
  - Caught by a test: the wrong address of the new row (the end of the list against the row in the new bracket); a pair under one list only; a dashed or `selected` look; a disabled button at depth; `INDENTED_LEVELS` at 3 or 5; the label of the depth missing; the back-margin of a deeper list missing; `settled` always true; the edit sent to the wrong list.
  - Not caught: `.condition-item-deep > .condition-connective:empty { display: none }` and the wrap of `.condition-adds`. Only the browser shows these, and the measurement and screenshots read them.
- `browser-view` has no mutation tool (testing guidelines), so nothing more ran.

## Walk (walkthrough.md)

**What the user sees differently:**

- Under each list of the field „Warunek” stand „+ warunek” and „+ nawias”. A tap adds a row „Zawsze”, or a bracket of one, at the end of that list, and opens it on its pick.
- Past the fourth list the indent no longer grows: a deeper list writes „poziom n” and is closed by lines.
- Shared code touched: `RulePanelView` and `useOpenField`, used by the windows of both program panels (Programy and the screen of a map run).

**Where I checked:**

- Windows 11, Chromium of Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:52783`, a made-up account at `example.test`.
- The state was made by `reports/executor-10-evidence/compose-deep.mjs`: full Understanding, character „Agent”, group 1 „Próba szerokości” with rules 1.1–1.4 holding conditions 4, 5, 6 and 8 lists deep. `loadSavedGame` checked it before the save request sent it (200, revision 1).
- Phone: 360 × 740 with touch, taps. Computer: 1280 × 720, no touch, clicks.

| Case | By what | Verdict |
|---|---|---|
| Phone, Programy, window of group 1 („Zawsze”, one row): „+ warunek” makes the list „wszystkie” of two rows, the new row open, the focus on its cell „Zawsze” | taps; DOM reading of `read-window.js` (`walk-phone-3deep.json` and the steps before it) | pass |
| Phone: „+ nawias” under the top list gives a bracket „którykolwiek”, under it a bracket „wszystkie”, then „którykolwiek”; each new row opens with the focus on its pick | taps, the same reading | pass |
| Phone: with three brackets and a row „Zostało mniej niż — ognisko 20 min” open on its number, nothing scrolls to the side, no text crosses its frame, every control ≥ 48 × 48 | phone measurement (`measure-phone-3deep.json`), screenshot | pass |
| Phone: „+ nawias” at the 4th and 5th list still adds (never held back); lists 5 and 6 stand at the 4th's indent with „poziom 5”, „poziom 6”; the measurement stays clean | taps; `lists-phone-6deep.json`, `measure-phone-6deep.json` | pass |
| Composed depths 4, 5, 6 and 8: every deeper list at x 134..338, as wide as the 4th; measurement clean | `lists-cap-1.*.json`, `measure-cap-1.*.json` | pass |
| Computer, screen of a map run, window of a new rule 1.5: „+ warunek” opens the new row and the pick that follows changes it | clicks, DOM reading | **fell wrong, then pass**: the first row opened instead, and the pick changed the first row. Corrected in `1db9e7a5`, test „where the page draws the new program a moment later …”; read again after a rebuild: new row open, focus on „Zawsze” |
| To do 4 and To do 2: the joined condition built in the window; the character acts by the whole condition; the signs of its rule and group | clicks; rows read by `read-rows.js` (`walk-desk-rows-all.json`, `walk-desk-rows-any.json`) | pass: dark with „i”, winning and green with „lub” and „Zawsze”, „Wykonano 1×” after 4 s; group 1 amber where all its rules hold and cannot start, rules 1.1–1.4 dark |
| To do 3, chronicle: each change gives „Zmieniono regułę 1.5: „…” na „…””, the whole sentence in one string with „i”/„lub” and parentheses at a bracket; „Passa 4 przerwana: zmiana programu” after a change | chronicle read by the skill's script, `.runs/checks/executor-10-chronicle-1.txt`, `-2.txt` | pass |
| To do 3, end window: after a death of cold at 16×, „Nie zadziałały ani razu” lists 1.1–1.4 each in one string with „i”, „lub” and nested parentheses | the end window's text, `walk-end-window-plain.txt` | pass |
| Computer: window of group 1 with six lists: lists 5 and 6 at the 4th's indent with their labels; the pairs at their indents; nothing crosses inside the window | `measure-desk-group.json`, screenshot | pass (the list's entries `world-area`, `scene` and `scene-sheet` are the scene's; Slice 9 saw them with no window) |
| Phone, screen of a map run, window of rule 1.5: brackets added by taps to four lists, focus on the new row; measurement | `walk-phone-run.json`, `measure-phone-run.json`, and with the window closed `measure-phone-run-closed.json` | pass (the same scene entries with the window open and closed) |
| Side observation | consoles of all sessions (`.runs/checks/executor-10-*-console*.txt`) | only `401 (Unauthorized)` of `/api/account` before sign-in, which is ordinary; no `uncaught` and no `saved-game-load` line. „Zakończ” → „Zapisz” returns to the screen of the character with no end window; the end window comes at the end of a run (a death here) — as built, not this slice. After its first exploring, rule 1.5 stood amber with a reason about the tile (already explored), so the character waited — D-308 as written |

**The fault found and corrected.** On the screen of a map run the page draws the new program a moment after the window hands it over. In that moment the window, still on the old program, fell back to the first row and sent the focus into its pick. The cursor moving onto that pick then wrote the first row over the row asked for. So the new row never opened, and the next pick changed the first row. The tests of Slice 9 and of this slice redraw at once, so they missed it. The new test draws later (`mountWindow(…, { later: true })`). In jsdom it showed the focus falling to the page. Found by reading the DOM in Chromium; the cause was checked by a probe: the `.rule-panel` element stayed the same, so the window was not built anew, and a tap on a row followed by a pick worked.

**What I did not check, and why:**

- Firefox, Edge and a real phone (D-396: a person's check).
- To do 4's amber with „jeszcze nieodkryte: {nazwa}” for a part outside the repertoire: the state had the full Understanding, and the handoff's list of what to walk names the signs, which I walked.
- The window of a group on the screen of a map run in the phone layout; the window of a group on Programy in the computer layout.
- The deletions, „W nawias” and the arrows of a row: they are Slice 11's.
- Requirements left to a later slice: none named beyond Slice 11's controls.

**Errors outside the task's scope:** none found.

**Screenshots shown to the human.** Commit `2897617dfbbc25183492f8b6c89bd56251c8d200` of branch `loop2/warunki-i-laczniki-regul` of `mariusznazar/screenshots`. They hold the window alone: no address, no account.

- `![Okno grupy przy 360 px: warunek z trzema nawiasami złożony przyciskami „+ warunek” i „+ nawias”](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-telefon-trzy-nawiasy.png?raw=true)`
- `![Okno grupy przy 360 px: listy 5 i 6 na wcięciu czwartej, z napisem „poziom n”](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-telefon-szesc-poziomow.png?raw=true)`
- `![Okno reguły przy 360 px: warunek ośmiu list, wcięcie stoi od piątej](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-telefon-osiem-poziomow.png?raw=true)`
- `![Okno reguły na ekranie przejścia przy 360 px, nawiasy dodane dotknięciem](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-telefon-przejscie-okno.png?raw=true)`
- `![Okno grupy w układzie komputera: sześć list, „+ warunek” i „+ nawias” pod każdą](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-komputer-okno-grupy.png?raw=true)`
- `![Okno reguły na ekranie przejścia w układzie komputera: lista „którykolwiek” z nawiasem „wszystkie”](https://github.com/mariusznazar/screenshots/blob/2897617dfbbc25183492f8b6c89bd56251c8d200/loop2/warunki-i-laczniki-regul/s10-komputer-okno-reguly.png?raw=true)`

## Choices and departures

Departures from the accepted mockup (the threshold of question 4), for the request:

1. **„+ warunek” and „+ nawias” in the plain shared button, not the dashed look of the mockup.** Choice „no dashed look”, D-44.
2. **The indent stops after the fourth list.**
   - In the mockup every level set in again, and at its third level the switch crossed its frame by 3 px.
   - Measured here at 360 px: four lists pass and the fifth crosses. So a list deeper than the fourth stands at the fourth's indent: its line lies on its parent's line, and its parts start where its parent's parts start.
   - How the depth still shows: the deeper list writes „poziom {n}” at its top (the whole condition counts as 1, as in the bound of D-491), and lines in `text-label` close its top and bottom, drawing a „[” with its left line. The word of its connective stands on a line over it.
   - The words „poziom {n}” are mine.
3. **The pairs of every level stack under their lists, as in the mockup.** The mockup's note named a possible direction, the pair only under the list that holds the open row. I did not take it: the task (To do 2) and the plan say under every list.
4. **The two buttons stand side by side and wrap where the list is narrower than both.** In the computer layout they are the shared button's small size; the mockup draws them larger.

Other choices, with the way rejected:

- **`addedPart` stands in `condition-field.tsx`, not in `RulePanelView`.** It keeps the function under D-425's limit (188 of 200). Rejected: the address of the new row computed in the window. Cost if wrong: none to behaviour.
- **How the depth shows past the stop.**
  - Chosen: a label plus „[” lines.
  - Rejected: a small step of indent per deeper level (2–6 px). It still grows, so it is no stop, and at the bound of 100 it crosses the frame.
  - Rejected: a colour per level. It needs new roles of colour, which D-43 and the styleguide's rule "Every value with its source" leave to a person.
  - Cost if wrong: the look of lists 5 and deeper, one rule of the stylesheet and a label.
- **The stop at 4 (`INDENTED_LEVELS`) is measured with the stylesheet as it stands** (column of the words 28 px, padding 12 px, line 2 px on a phone). A change of those widths moves the level where the switch crosses its frame, and the constant has to be measured again.
- **The fix of the late redraw.**
  - Chosen: the focus waits until the row asked for stands.
  - Rejected: the default address of `show` taken from the kept address. It keeps the open row, but the focus still went into the first row's pick and then fell to the page when that pick went.
  - Cost if wrong: where a kept address names no row any more (Slice 11's deletions), the focus waits until something opens a row.
  - Slice 11 has to open a row after a deletion; the task's point on the focus after a deletion asks it to anyway.

Adaptations (`slice.md`, "When the plan and the code disagree"): none, the plan and the code agreed. Invariant tests changed: none.

## Problems as observed

- **On a phone, the pick of a row deep in brackets is narrow.**
  - Seen: at the fourth list (and deeper) the open part under a row is about 180 px wide, its cells about 88 px. With „Opisy” on, the descriptions break inside words („chłodniejsze / , niż”, „wyposażeni / a”) — screenshot `s10-telefon-przejscie-okno.png`.
  - The measurement shows no text over a frame, so D-396 holds, but it reads worse than at the top.
  - Cause, read from the stylesheet: Slice 9 pulls the open part back by the column of the words alone, not by the indent of the brackets. Its own comment says it pulls back by the column of the words; a link to how wide it gets at depth is my inference.
  - What it would take: since the indent now stops at four levels, four classes of level could pull the open part back to the full width of the field. The mockup's note (point 10) gives the pick under an open row the whole width of the window on a phone.
  - I left it: it changes what Slice 9 settled, and the slice's requirement holds. Leaving it costs nothing today, only readability deep in brackets. Changing it is one rule and four classes, with a new phone measurement.

## Reaches beyond the dispatch

- `src/browser/view/condition-edits.ts` whole (the handoff named three ranges): `withPart`'s normalisation and depth bound, to compute the new row's address.
- `src/browser/view/controls/react-button.tsx` whole, and `src/browser/styles.css` lines 313–382 and the lines with `touch-target-min`: the plain look and the phone minimum of the shared button.
- `src/browser/tokens.css`, lines of spacing, widths and font sizes: the widths behind the measurement.
- `tests/quality/eslint-size-rules.mjs` lines 1–80: the limits of D-425, so I could measure `RulePanelView` with the same rule.
- `tests/view/page-document.mjs` lines 93–144 and `tests/view/condition-edits.test.mjs` (its list of cases and the helpers `nested` and `innermost`): the test helpers and the form of the bound's test.
- `.the-way/elements/common/foundation_check.py` lines 951–990: how a line `decision:` is checked (a quotation that starts a sentence).
- `guidelines/styleguide-browser-view.md` lines 862–905, inside the stretch I read from 618 to 916: "A line at a text takes the colour of that text", for the colour of the lines that close a deeper list.
- `reports/executor-9-evidence/compose-joined.mjs`, the model of my compose script; `src/browser/sim/data/items.ts` lines 415–428 and `src/browser/sim/types.ts` line 106, for the item and action of the composed rules; a search in `src/browser/view/end-window.tsx` for its root class.

## Working copies

- `.runs/executor-10/` of the worktree held the compose script, the size script, logs, readings and measurements. What the report needs is kept in `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-10-evidence/` (37 files); the directory was removed.
- `.playwright-cli/` held the scripts, the state, the screenshots and the console files. The six screenshots shown went to the screenshots repository; the reading scripts are kept in the evidence directory; the directory was removed.
- `.runs/screenshots/`, the clone of the screenshots repository: removed.
- `.runs/checks/` holds `executor-10-phone-console.txt`, `executor-10-desk-console.txt`, `executor-10-phone-run-console.txt`, `executor-10-console-files.txt`, `executor-10-chronicle-1.txt` and `executor-10-chronicle-2.txt`. They stay until the end of the cycle, as the skill gives.
- The local start was stopped (`npm run local:stop`: „Local starts stopped: 1”). Its database under `.runs/local-start/` stays until the next start, as the skill gives. The browser session was closed. No worktree was made.

## Other places that state what changed

Searched in Git Bash with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for:

- `\+\s+warunek|\+\s+nawias`;
- `indent(ed)?\s+(stops|grows|no\s+more)|wcięcie\s+przestaje|until\s+a\s+test\s+holds\s+them,\s+for\s+the\s+field`;
- and, carried over from Slice 9's search, the styleguide's rule of the window, for any word of the list.

**Changed, in the *Change*:**

- `src/browser/view/condition-field.tsx` header;
- `src/browser/view/rule-panel.tsx` header (lines 11–13: the open row is also the one added);
- `src/browser/program-panel.css`, comment of the field (lines 589–592) and the new comments of the deeper list and of the pair.

**Named only, outside the *Change*:**

- `foundations/decisions.md:10283` (D-288 *Verification*): „until a test holds them, for the field „Warunek” as a list”. The new tests of `tests/view/condition-window.test.mjs` now hold „+ warunek” and „+ nawias” under every list, and the new row opening. The *complies* example at line 10289 (two rows under the switch with „+ warunek” and „+ nawias” under them) is now held by a test too. For the foundation step.
- `foundations/decisions.md:9049` (D-491 *Verification*): „until a test holds them, for the lists with one connective, the brackets and the depth”. The case „„+ warunek” and „+ nawias” stand under every list at any depth …” now holds the editor at the bound. Its *violates* example „„+ nawias” held back at the third level of brackets” (line 9059) is now held by that test. For the foundation step.
- `guidelines/styleguide-browser-view.md`, rule "The window of a rule and of a rule group" (lines 1549–1643), states none of: the field as a list, „+ warunek” and „+ nawias”, the stop of the indent after the fourth list, the label „poziom n”. Slice 9 named the same gap for the list itself.

## Unread material

- `guidelines/testing.md` lines 230–250: rows of the table of the account server's permissions; I read the first 400 characters of each row. Every other line of the file I read whole.
- The mockup: I read `notatka.md` and `po/telefon-nawiasy-okno.png` as the handoff names, and no other file of it.

## Searches not found or unclear

- „a condition three brackets deep” (To do 7, the plan's *Checks*): I read it as the whole condition and three brackets in it, four lists, as the mockup's picture `po/telefon-nawiasy-okno.png` draws „trzy poziomy nawiasów”. The stop measured at 360 px lies right after that depth.
- „the depth still shown” (the plan's *Goal*): the plan does not say how. I chose a label „poziom {n}” and lines that close the list.
- The walk of To do 3 in the end window: „Zakończ” with „Zapisz” gives no end window; the end window came only at the end of a run (a death of cold at 16×). The handoff does not say how to reach it.
