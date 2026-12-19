# Report of the executor of slice 12 — "The pick in the editing" (task edycja-reguly)

**Status:** done with concerns

**Commit:** `15f85cb1` on `task/edycja-reguly` (one commit; staged by path).

**Check result in one line:** the four slice tests and the other focused checks pass (exit 0); 27 older tests in
`rule-editor.test.mjs` (18), `rule-window.test.mjs` (5) and `program-panel.test.mjs` (4) that passed on the base now
fail, because they assert the old editing the task replaces; the foundation check lists nothing in a file I changed;
`body-row-cells.test.mjs` (1 test) fails on the base too and is not mine. The full gate did not run (not mine).

## Files changed (added / removed lines, from `git show --stat`)

| File | + / − |
|---|---|
| `src/browser/view/rule-pick.tsx` (in Change) | rewritten, 538 lines touched |
| `src/browser/view/rule-panel.tsx` (in Change) | rewritten, 480 lines touched |
| `src/browser/program-panel.css` (in Change) | 121 lines touched |
| `src/browser/view/condition-field.tsx` (outside Change, see Reaches) | 47 |
| `src/browser/view/controls/react-pick-cell.tsx` (outside Change) | 14 |
| `src/browser/styles.css` (outside Change) | 15 |
| `src/browser/view/rule-list.tsx` (outside Change) | 15 |
| `src/browser/view/open-rule.ts` (outside Change, one comment) | 2 |
| `tests/view/rule-pick-view.test.mjs`, `condition-window.test.mjs`, `rule-panel-descriptions.test.mjs`, `hints-program-panel.test.mjs` (slice 11's tests, changed minimally, see Tests changed) | 6 / 10 / 19 / 31 |
| `tests/view/shared-controls.test.mjs` (one new case for the note of a pick cell) | 42 |

## What I made

- `RulePanelView` opens with no pick open. State is `Shown { key, active: "condition" | "action" | null, row, group }`.
  A click on a condition row opens its pick (second click folds it), a click on the action row opens the pick of the
  action, „Gotowe z warunkiem” / „Gotowe z czynnością” fold it and give the focus back to the row, one pick open at a
  time. A pick changes the rule at once (`choose` calls `onCommit` and nothing else), no move to another field.
- `rule-pick.tsx`: `PickGrid` (one grid, own cursor state, arrow keys, Enter, one Tab stop, times beside cells, notes,
  descriptions), `GroupPills` (shared button, variant `filter-pill`, `selected` in the group), `ConditionPickView`
  (pills, cells, number, target, „Gotowe z warunkiem”), `ActionRow` (icon, action with target and price, time,
  description while „Objaśnienia” is on, „zmień ▾” / „zwiń ▴”), `ActionPickView` („1 Czynność”, pills, cells, step 2
  under the question with the target cells, or „Ta czynność nie potrzebuje celu.”, „Gotowe z czynnością”).
  Data come from `rule-picks.ts` (slice 7).
- `RulePanelOpen.field` now means "open this pick at once": absent = none; `condition`/`number`/`conditionTarget` = the
  pick of the condition; `action`/`actionTarget` = the pick of the action. „+ reguła” passes `field: "condition"`
  (`rule-list.tsx` `add`, type `RuleListTarget.field`).
- The hint of the campfire: `hint?.picked(value)` is still called in `choose` for the pick of an action; the frame stays
  where it was (`hint?.frame`). `hints-program-panel.test.mjs` passes (33).
- CSS: cells in two columns, one column in the phone layout (all picks, targets included), the pill row, the action row,
  the open action pick with a line in `selected` at its left, step names.
- `ReactPickCell` got a `note` prop (drawn after the description, before the reason, outside the button's name) and
  `styles.css` the rule `.pick-cell-note`.

## Checks (command, exit code)

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/rule-pick-view.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/condition-window.test.mjs` | 0 | 22 pass |
| `npm test -- tests/view/item-verb-panel.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/gear-rule-panel.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/rule-panel-descriptions.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 33 pass |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 176 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK (run again after the last edit: 2 tests OK) |
| `npx eslint src/browser/view/rule-pick.tsx src/browser/view/rule-panel.tsx` (and the other changed source files) | 0 | clean |
| `npx prettier --check` on the three Change files, `styles.css` and the changed tests | 0 | clean |
| `npm run typecheck` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | not read (output redirected to a file; it lists errors, so a gate run would fail on them) | 164 errors, none in a file I changed (before: 2 in `program-panel.css`, 1 in `hints-program-panel.test.mjs`, which I fixed, see Choices) |

Failing run of the slice tests first: on the base (before any code) `rule-pick-view` 15 of 16 failed, `condition-window` 4,
`item-verb-panel` 5, `gear-rule-panel` 4 (all 28 listed in `reports/executor-12-walk/base-failing-view-tests.txt`).

Run of all `tests/view/*.test.mjs` (`node --test`, after one `npm run build`): base 2749 pass / 29 fail (28 of my four
files + `body-row-cells` "the frame of the temperature cell …"); after 2751 pass / 28 fail. The 28 now are the
`body-row-cells` one (fails on the base too, not mine) and the 27 below. Lists:
`reports/executor-12-walk/base-failing-view-tests.txt`, `after-failing-view-tests.txt`.

## Concern: 27 older tests that passed on the base now fail

Each asserts the editing as it was (opens on the condition pick, cells in sections with no names, a pick moving on to
the number or the next field, the number field focused by the editing, the action field as a button with the value).
These are behaviours the task replaces (D-306, D-290); slice 11's tests read the new behaviour. I did not rewrite them
(not in my Change or Checks; `rule-editor.test.mjs` also tests the pick functions of `program-editor.ts` that stay until
slice 28). The orchestrator decides whether a later slice takes them or sends me back.

- `tests/view/rule-editor.test.mjs` (18): "+ reguła adds … and asks to open its panel" (expects the open target without
  `field`), "the acceptance criterion: …written from a click on its row in six actions", "a number typed in the panel
  keeps its text … 16×", "the number field of the panel stands with the unit", "the number field is selected when the
  focus goes to it", "the fields of a rule stand in the order condition, number, … ", "the panel opens on the condition and
  its focus on the cell chosen there", "each pick changes the rule at once … and moves on", "in a grid the arrow keys …
  two columns of conditions", "each reason stands beside its greyed cell", "a value the rule holds outside the pick …",
  "the actions stand in the six groups … each with its icon", "the price stands in the name of each action cell",
  "the value shown for the action field is its name with its price", "„Wyrzuć” with an item as the target …", "the
  conditions stand in two columns in their sections, parted by a line, with no names", "the panel of a group holds its
  name and its condition", "opening another rule shows that rule on its condition".
- `tests/view/rule-window.test.mjs` (5): line 223 (reads the controls of the open row with no row open), 345, 589, 605
  (`.rule-panel-section-name`), 633 (Escape in the number field).
- `tests/view/program-panel.test.mjs` (4): lines 1073, 1111 (number field in the panel with no pick open), 1833, 1979.
- Their `decision:` lines also quote the old D-288/D-306/D-290 text; the foundation check lists them (not my files).

## Own-work check (section 3)

Requirement my work most likely does not meet: "the cells of one group in two columns in the computer layout and one in
the phone layout, with the pick of an action and the targets of „Wytwórz” at 360 px, with price and time in the cells,
breaking in no cell" (Acceptance criteria, the fourth). jsdom lays nothing out, so the check is the browser:
Chromium through Playwright CLI at 1280 × 720 (no touch) and at 360 × 740 with touch (`.playwright/cli.phone.config.json`),
over `npm run local`. At 360 px: computed grid `306px` (one column) for every pick; `scrollsToTheSide` false,
`contentWiderThanItsBox` and `outsideTheWindow` empty except `Zwiń grupę` content 43 > box 38 (the collapser of the
group, not touched by this slice), `controlsSmallerThan48` only the two 40 × 40 collapsers (D-500 gives them their field).
Price and time stood in the cells at 360 px with no cell breaking out of its frame (screenshots below). At 1280 px the
grid was `439px 439px` / `423px 423px` (two columns). Result: met.

Second likeliest miss: the pick moving on by itself, or a second pick opening. Test: `rule-pick-view`, plus in the phone
session a tap on a cell in the pick of a condition (rule changed, `numberFocused` false, condition pick stayed open, the
action pick not opened), Enter in the number field (committed 35, pick stayed, no other pick), the action row folding the
condition pick, „Gotowe z czynnością” folding the action pick with the focus on the action row. Result: met.

## Walk (`walkthrough.md`) — plan of cases and verdicts

My slice alters what a user sees, so the walk was made. Where: Chromium (Playwright CLI 0.1.22) on this computer,
`https://127.0.0.1:64890` (the start of `npm run local` from the worktree), made-up account `agent12@example.test`,
games composed with `reports/executor-12-walk/compose.mjs` (everything in the Understanding, one character; idle, and in
a map run of Las) and sent by the saved-game request.

| Case | By what | Verdict |
|---|---|---|
| Programy, „+ reguła” puts the editing in place with the pick of the condition open under the row „Zawsze”, group „Inne” shown, 2 columns | screen at 1280 px, `read.js` (DOM) + screenshot | right |
| Click on a rule's row opens the editing with no pick open, focus on the open row | phone, `phone-cases.js` | right |
| Click on a condition row opens its pick (four group names as pills, the group of the held value pressed); name of a group changes no rule; a cell in another group changes the rule at once, pick stays, focus not on the number | phone, `phone-cases.js` | right |
| Number: typed 35 and Enter commits (row reads „… 35 °C”), pick stays open, no other pick opens | phone | right |
| Click on the action row folds the condition pick and opens the pick of the action; „1 Czynność” + pills, „2 Co wytworzyć?” with targets; „Gotowe z czynnością” folds it and the focus is on the action row | phone and desktop | right |
| Action row: icon, „Wytwórz — Sznur (3 włókna)” with price, „10 min”, description under it, „zmień ▾” / „zwiń ▴” | desktop + phone screenshots | right |
| 360 px, pick of an action (group „Ogień”): price in brackets and time under each cell, one column, nothing crosses its frame | phone screenshot + measure | right (see Screenshots) |
| 360 px, targets of „Wytwórz”: name with price, description, time under each cell | phone screenshot | right |
| Map run (Las): „Zbierz” targets that lie on the map „leży na tej mapie”, others greyed with „nie ma go na tej mapie” and no note; „Zjedz” targets „brak w plecaku — reguła poczeka”; „Uderz” targets no note | desktop, `run-cases.js` | right |
| Switch „Objaśnienia” off: descriptions gone, notes stay; on again: descriptions back | desktop, `off.js` | right |
| One pick at a time; window opens with none; „+ reguła” on the screen of a map run opens the pick of the condition | desktop / phone | right |
| Hint of the campfire at the pick of an action | not checked in the browser (needs the hints brought back through the menu „Konto”); `hints-program-panel.test.mjs` (33) holds it | unchecked, tests |
| Side observation | the console had 0 errors and no `uncaught` line (`reports/executor-12-walk/console.txt`); the instruction skill `loop2-play` step 5 describes the old window (see Other places) | noted |

What I did not check: Firefox and Edge, a real phone, the tutorial hints in the browser, the screen of a map run at 360 px
with the pick of the action (the phone walk was on Programy; the run screen at 1280 px was walked), the arrow keys in the
real browser (held by `rule-pick-view`), a group window (held by tests). Requirements left to a later slice: the sections
„Kiedy” / „Co robi”, the editing taking the place of the list, „← Program” and „Gotowe”, the legend and the rest of
the mockup (not in my Goal). What fell wrong in the walk: nothing that is a disagreement with the task. One cosmetic
thing I corrected during the walk: „Gotowe z warunkiem” stretched over the whole width of the open row; now it keeps its
width (`.condition-open > .button.small { align-self: flex-start }`), checked in the browser (computed 147 px of 466).

Errors outside the task's scope: none seen.

### Screenshots (pushed to `github.com/mariusznazar/screenshots`, branch `loop2/edycja-reguly`, commit `8a45ae694a64ee65bac9b90a7fdfc1ba85f33760`; the branch existed, push was a fast-forward 3a3b904..8a45ae6)

- ![Pick of an action at 360 px, group Ogień, price and time in the cells](https://github.com/mariusznazar/screenshots/blob/8a45ae694a64ee65bac9b90a7fdfc1ba85f33760/loop2/edycja-reguly/slice12-phone-pick-of-action.png?raw=true)
- ![Targets of Wytwórz at 360 px with price and time](https://github.com/mariusznazar/screenshots/blob/8a45ae694a64ee65bac9b90a7fdfc1ba85f33760/loop2/edycja-reguly/slice12-phone-targets-of-craft.png?raw=true)
- ![Notes under the targets of Zjedz in a map run, 1280 px](https://github.com/mariusznazar/screenshots/blob/8a45ae694a64ee65bac9b90a7fdfc1ba85f33760/loop2/edycja-reguly/slice12-desktop-notes-under-targets.png?raw=true)
- ![Pick of a condition under the row Zawsze after + reguła, 1280 px](https://github.com/mariusznazar/screenshots/blob/8a45ae694a64ee65bac9b90a7fdfc1ba85f33760/loop2/edycja-reguly/slice12-desktop-pick-of-condition.png?raw=true)

The screenshots show only the made-up game; no address or token. Probe scripts and the composed-state script are kept in
`.runs/task-cycles/edycja-reguly/reports/executor-12-walk/`.

## Reaches beyond the dispatch (what, where, why)

- Outside my *Change*, made because the slice cannot pass its tests without them (small mismatches of the plan, adapted):
  - `src/browser/view/controls/react-pick-cell.tsx` + `src/browser/styles.css`: the tests read `.pick-cell-note` inside a
    cell, which the shared cell did not draw. Added the `note` prop and its rule (the look of a shared control lives only in
    `styles.css`, D-265). The kitchen-sink page has no sample of the note: `src/browser/kitchen-sink/control-samples.tsx`
    is at 800 of 800 lines, one more sample made `test_function_and_file_size.py` fail, so I reverted it. A sample needs
    that file split first.
  - `src/browser/view/condition-field.tsx`: new prop `pickOpen` (the open row is pressed and holds its pick only while the pick
    stands open; the window opens with none), and I removed `inRow` and `windowFields`, which nothing reads now.
  - `src/browser/view/rule-list.tsx` (`RuleListTarget.field`, `add`) and the comment of `open-rule.ts`: „+ reguła” must ask
    for the pick of the condition; the click on a row asks for none.
- Read beyond the dispatch: D-482 (for the second place of the hint) — selectively, by its heading; `rule-window.tsx` lines 1-300
  (hint hooks, `useDescribed`, `closeConfirmingTyped`); `program-editor.ts` signatures of the pick functions;
  `src/browser/view/controls/react-button.tsx` and `react-number-field.tsx`; `tests/view/page-document.mjs` (how `press`,
  `typeInto`, `inAct` and the console watch work); `.claude/skills/loop2-play/SKILL.md` whole; D-425 for the size limits.

## Tests changed (the contract of slice 11 had four points wrong or too narrow)

1. `tests/view/rule-pick-view.test.mjs`, test "Enter or leaving the field …": three `number().focus()` calls outside
   `act` raise React's "update not wrapped in act" through `console.error`, which `withPage` turns into a failure, whatever
   the product does. Wrapped each in `await inAct(() => …)`. No assertion changed.
2. `tests/view/condition-window.test.mjs` (3 places) : a cell of another group is not in the DOM while its group is not
   shown (D-290: one group at a time), so the tests press the name of the group first (new helper `showGroup`).
3. `tests/view/rule-panel-descriptions.test.mjs`: the same for „Zapas poniżej” (group „Plecak”); and the places of „Puste”
   are read from the pick of the target only, since the pick of the condition is now open with it (and its cells have
   descriptions).
4. `tests/view/hints-program-panel.test.mjs`: the helper `pickAction` opened the pick of the condition and clicked „Zawsze”;
   it now opens the pick of the action by its row (only where it is not open) and clicks the group names until the cell
   stands. I also removed one stale `decision: D-288 "It is as tall as its content …"` line (line 717): the sentence is not in
   D-288 as the foundation holds it, and the test holds the hint of D-482, not that sentence.
- `tests/view/shared-controls.test.mjs`: new case for the note (order after the description and before the reason, not in
  the name, none where absent). Break it catches: a note drawn before the description or after the reason, drawn empty.

## Choices made (way rejected, cost if wrong)

- Group pills use the shared button variant `filter-pill` (pill, `selected` in its group, frame and text in `selected`),
  not `combiner-pill`, which is the look of the joined switch „wszystkie / którykolwiek”. If the mockup meant the other,
  one word changes.
- All picks (targets too) have two columns / one column. D-290 says "each pick"; the old four-to-a-line grid is gone. Cost:
  a long list of targets (15 for „Załóż”) is long at 360 px.
- The action row reads „Zbierz — Patyk” also for a resource target (the test requires the target in the row's name), with the
  price of the bare verb where it has one (`actionRowText` in `rule-pick.tsx`); `actionFieldValue` is untouched.
- „zmień ▾” / „zwiń ▴” stand inside the text of the one button of the row (not a second button, no CSS content), so the row
  is one Tab stop; the accessible name stays `Czynność: {value}`.
- Focus: when the window opens with no pick, the focus goes to the open row's button (the old window focused its first
  cell); after „Gotowe z …” it goes to the row it stood under. Cost if wrong: another place for the first Tab.
- The state of the cursor of a grid is local to the grid (`PickGrid`), reset when the group changes (`key`), so up to three
  grids can stand with their own Tab stop.
- `condition-field.tsx` `windowFields` and `inRow` removed, `program-editor.ts` `fieldAfter`, `conditionFields`, `ruleFields`
  kept (their tests stay until slice 28).
- `program-panel.css`: I replaced `(D-511)` by `(D-288)` in two comments, since the foundation check says D-511 is withdrawn
  and names D-288 as the successor; the comments still describe the old line of a bracket, which a later slice rewrites.

## Other places that state what changed

I searched the repository (outside `.the-way`) for the phrases about the old flow and for the removed names
(`columnsOf`, `two-columns`, `rule-panel-section`, `FieldRow`, `moveTo`, `fieldAfter`, "four to a line", "moves on").
- Changed (in my Change or the files I had to touch): the header comments of `rule-panel.tsx`, `rule-pick.tsx`,
  `condition-field.tsx` (`pickOpen`), `open-rule.ts`, the comments of `program-panel.css` (grid columns, phone block),
  `styles.css` (the reason's comment: one column in the phone layout).
- Named, outside my Change, not changed:
  - `.claude/skills/loop2-play/SKILL.md:449-453` and its copy `.agents/skills/loop2-play/SKILL.md:449-453` — "click „+ reguła”
    (or a rule's row) to open the window … Click the value of the field „Czynność”: its pick holds the cells „Uderz”, „Kopnij”,
    „Odskocz” and „Obchód”" describes the old window; now a rule's row opens no pick, the action is picked from its row, and
    „Uderz”, „Kopnij”, „Odskocz” stand in the group „Żywność i walka”, „Obchód” in „Zbieranie”.
  - `tests/view/program-editor.test.mjs:1978` quotes an old D-288 text and `fieldAfter` stays tested there (slice 28).
  - The 27 tests of the Concern above.
- Code taken over: the arrow-key and `drawnColumns` code moved from `rule-pick.tsx` (old) into the same file's `PickGrid` for
  one section (no second copy elsewhere); `cellDescriptions` moved from `rule-panel.tsx` into `rule-pick.tsx`; the old
  `cellTimes`, `pickOf`, `chosenLabel`, `FieldRow` are gone (the time now comes with each cell from `rule-picks.ts`). No repeat
  found, no drifted copy.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1330 (roles, rules to "Focus does not fall to the page", the program
  editor and window sections) and 1495-1535, 1720-1746; not read: 1330-1495 (menu bar, list of programs, headings and cards) and
  1535-1720 (the screens Siedziba, Postać, Mapy, Programy, Wiedza, run screen, list of accounts), which concern other screens.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`: whole. `src/browser/AGENTS.md`: whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: whole. `foundations/decisions.md`: D-306,
  D-290, D-124, D-289, D-293, D-363, D-486, D-425 whole; D-482 first 40 lines; D-288 lines of its body (it is not named in the
  handoff; the foundation now describes the editing taking the place of the list, which this slice does not do).
- `tests/view/*.test.mjs` read whole: `rule-pick-view`; in part: `condition-window` (lines 1-530, 957-1000, 1405-1465),
  `item-verb-panel` (1-459), `gear-rule-panel` (whole), `rule-panel-descriptions` (1-420), `hints-program-panel` (150-345, 700-760).
- The frozen task: only the passages named (lines 58-74, 125-130, 351). The plan: not read.

## Searches not found or unclear

- Where the walk's "place of screenshots" is settled: found in `loop2-play` (D-418/D-419); used.
- The mockup `program.html` that the task cites: not available to me; I followed the test contract and the task's text. Whether
  the pills are `filter-pill` or `combiner-pill`, and whether the cells of targets should be one column at 360 px, are my
  readings of "pills selected in their group" and "each pick".
- Unclear: the handoff says „the second place of the hint stays at the pick of an action of crafting, lighting or feeding the
  campfire, as D-482 gives"; I kept the call `hint.picked` and the frame position, and the tests hold it. I did not look for
  the place of the frame beyond that.
- Unclear: `foundation_check` lists the old `decision:` quotations of D-288 / D-306 / D-290 in files of other slices (164
  errors, none in my files).

## Working copies

- `.runs/executor-12/` (compose script, composed saved games, base/after test outputs, part files of the rewrite) — removed at
  the end of this report; what the report needs is kept in `.runs/task-cycles/edycja-reguly/reports/executor-12-walk/`
  (compose script, probe scripts, console, failing-test lists).
- `.playwright-cli/` and `.runs/screenshots/` (clone of the screenshots repository) — removed. The browser was closed
  (`playwright-cli close`) and the start stopped (`npm run local:stop`, one start stopped).
- `.runs/checks/executor-12-console.txt` stays (the skill puts the console there until the end of the cycle).
