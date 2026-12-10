# Report: executor-13, slice 13 — the whole list of rules reads more clearly

**Status:** done with concerns

The concerns, at the end under "Concerns", are small: the styleguide rule "Program editor" now says a condition stands in `text-secondary` where the list draws it in `text`, and a few points of the layout depart from the mockup.

## Commits and files

Base `a1ad1414caf9399ce528c010ea31282508a0d82f`.

- `eda916927b4f162f845b46013f4183ea5a3ab6c4` feat: :sparkles: set a group's header apart from its rules, the rules set in with a line between them, the condition in the role of content, the action in emphasis, the time and the count smaller after it
- `618a8b8dbbcb7bc0f0436675ca5380793b70c6ab` test: :white_check_mark: quote no sentence of D-93 in the case of the time and the count, which holds none of it

| File | Added | Removed |
|---|---|---|
| `src/browser/program-panel.css` | 95 | 31 |
| `src/browser/view/rule-list.tsx` | 19 | 13 |
| `tests/view/condition-lines.test.mjs` | 59 | 4 |

## What the slice did

What is taken from the mockup, with the threshold of question 4:

- **The header of a group stands apart from the rows of its rules.**
  - The group's number and name are in `text-strong`, at `--font-size-heading` and `--font-weight-emphasis`.
  - The number of rules and the sum „Wykonano n×” stand beside the name. They are in `text-label` at `--font-size-label`, parted by „·”, and sit on the name's baseline.
  - The group's condition stands in lines under the name. Its first column is wider by the indent of the rules, so the conditions of a group and of its rules start at the same x. Measured at 1280: header text box at 809 and rule text box at 821. That is 12 px apart, the indent, and the wider first column takes it up.
- **The rules stand set in under their header.** The indent is `--space-m` on the computer and `--space-s` on the phone. Each rule's bar moves with it, so on the screen of a map run the bars of a group and of its rules stand in two columns. „+ reguła” and „Pusta grupa — przepuszcza dalej.” stand at the same indent.
- **The number of a rule in a column of its own.** The number is an element outside the lines and before them, with `min-width: var(--space-xl)` as slice 12 left it. A second line goes back under the text, not under the number. The new test holds this.
- **The parts of a row in roles that part them:**
  - The condition is in `text`, where it was `text-secondary`.
  - The words of the connectives and „→” are in `text-label`. „→” was in the row's text colour.
  - The action is in `text-strong` and now at `--font-weight-emphasis`.
  - The number is in `text-label`.
  - The time and the count follow the action on its line, in one element (`rule-meta`), in `text-label` at `--font-size-label`, parted by „·”. In a narrow row they move under the action together, as in the mockup's phone pictures.
  - So the connective, the condition and the action stand in three steps of lightness.
- **„(” in the colour of the condition.** The „(” of a bracket's column takes the condition's colour, as its „)” at the end of the text has. This settles slice 12's concern about the two brackets standing in two greys.
- **Space between groups and a line between rules.**
  - A group has `--space-m` above its first line and `--space-l` after its last part, before the `divider` line of the next group. Before this it had `--space-s` and `--space-s`.
  - The space stays inside the section, as padding, so a rule dragged over it lands in that group.
  - The thin `divider` line between the rows of rules now stands in both layouts. Before, it was in the phone layout only.
  - A row's padding is `--space-xs` all round; before, it was `--space-2xs` top and bottom.
- **The buttons of a row in the computer layout stand at the right end of the row, on its first line.**
  - The row keeps `align-items: baseline`, and the text box keeps `flex: 1 1 0; min-width: 0`.
  - On the screen of a map run at 1280 × 720, every row and header had its buttons at the top of the row (row top + 4 px), never on a line under the text.
  - Rows: buttons at x 1136..1243, text at 821..1128. Headers: buttons at x 1122..1243, text at 809..1114. These were read in code on the page.
- **The colours of the signs of rules on the screen of a map run stay:**
  - `rule-winning` and `rule-running` on the row;
  - bars in `positive`, `warning` and `condition-unmet`;
  - the reason in `warning`.
- **„+ reguła” keeps the plain shared button**, as D-44 gives (Choice „no dashed look”).
- **No new role and no new token value.** Every value is a `var(--…)` that already stood in `src/browser/tokens.css`. The one literal is the string „·” of `content` in a `::before`. The token invariant test passes it, since strings in `content` are exempt (its fixture `content: "red; #fff 4px"`).

### Elements and classes the change gives the list

- `span.rule-meta` holds `.rule-time` and `.rule-count` on the action's line.
- `span.rule-list-meta` holds `.rule-list-size` and `.rule-list-count` in the header's title line.

The test came first: `tests/view/condition-lines.test.mjs`, case „the number of a rule stands before its lines, its time and count together after its action on the action's line, and a group's number of rules and count together after its name”.

## Departures from the mockup, and why (for the request)

1. **„+ reguła” stands at the left edge of the rules, under their handles, not in the column of their text.** That column's x depends on the width of the glyph „⋮⋮” of the handle, which no token gives. Setting the handle a fixed width could push the glyph over its box in the phone layout. At the rules' indent, „+ reguła” still says it adds to this group. Cost if wrong: one CSS rule.
2. **„(” of a bracket's column is in the colour of the condition, not in `text-label` as the mockup has it.**
   - In the mockup „(” is grey and „)” is in the text's colour.
   - Here both stand in the condition's colour, as part of its text.
   - Past the cap of the indent, „(” already stands inside the text.
3. **„+ reguła” keeps the plain button, not the dashed one** (Choice „no dashed look”, D-44).
4. **The number column keeps `--space-xl` in both layouts.**
   - The mockup has `--space-xl + --space-xs` on the computer.
   - At 13 px, „1.1” and „4.2” fit in 24 px.
   - A number of five characters, such as „10.12”, widens its own column a little and shifts that one rule's text. This is a rare case and is left as it is.
5. **A rule of one condition keeps two lines** („Zawsze” / „→ Idź — ognisko”), as slice 12 chose and the mockup draws. The comparison of one line and two lines is slice 12's (its report).
6. **The mockup's role of the header number is taken as is**: the group's number is in `text-strong`, as the heading of the group with its name. `text-strong` means "a name, heading or value looked at first", and number and name together are the group's heading.

### Roles against the table Roles

- The condition moves to `text`, "Treść do przeczytania". The condition is the content of the rule that the player reads. `text-secondary` is "Opis, wyjaśnienie albo dopisek", which a condition is not. So the mockup's role fits its meaning better than the old one, and it is taken.
- „→” in `text-label` follows the words of the connectives in the same column, which already stood in that role in the window and on the list (slice 12, D-279).
- No question about a role is left open.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/condition-lines.test.mjs` (the new case written first, before any code) | 1 | 9 pass, 1 fail. The new case failed at its assertion „the time and the count stand in one element: expected a true value, got false”. |
| `npm test -- tests/view/condition-lines.test.mjs` (after the code) | 0 | 10 pass |
| `npx prettier --check` on the three files | 1, then 0 | First run: the test file was not formatted. Ran `--write`, then the check gave 0. |
| `npx eslint src/browser/view/rule-list.tsx tests/view/condition-lines.test.mjs` | 0 | — |
| `npm test -- tests/view/condition-lines.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 62 pass |
| `npm test -- tests/view/rule-signs.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/group-arrows.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11 pass |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 33 pass |
| `npm test -- tests/view/rule-editor.test.mjs` (reads the row and the header) | 0 | 87 pass |
| `npm test -- tests/view/item-verb-panel.test.mjs` (reads `.rule-action`, `.rule-time`) | 0 | 7 pass |
| `npm test -- tests/view/condition-window.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/account-screen.test.mjs` (reads `rule-count`) | 0 | 135 pass |
| `npm test -- tests/view/end-question.test.mjs` | 0 | 17 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 16 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` (after commit `eda91692`) | 1 | 1 error: `tests/view/condition-lines.test.mjs:288: the quotation does not begin a sentence of D-93`. I had quoted a mid-sentence clause of D-93. The case holds no sentence of D-93 anyway: its breaks are layout. Commit `618a8b8d` removed the line. |
| `npm test -- tests/view/condition-lines.test.mjs` (after that) | 0 | 10 pass |
| `python -B .the-way/elements/common/foundation_check.py` (after commit `618a8b8d`) | 0 | 0 errors |
| The measurement of "Check the phone layout", 360 × 740 with touch, Programy, list closed | — | `scrollsToTheSide` false; `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty |
| The same, Programy, window of rule 4.2 (five brackets deep) open | — | All three lists empty, `scrollsToTheSide` false |
| The same, the screen of a map run, closed and with the window of 4.2 open | — | `scrollsToTheSide` false, `controlsSmallerThan48` empty. `contentWiderThanItsBox`: `div.world-area` 330 > 318, `div.scene` 339 > 336, `div.scene-sheet` 256 > 64. `outsideTheWindow`: `img` 287..543. These are the same scene entries slice 12 listed, and none is an element of the program column. |

The focused test files ran one after another from 15:44:19 to 15:45:58. No check ran longer than 15 minutes.

**Existing tests that read the row or the header.** All stayed green with no change:
- `program-panel`, `rule-signs`, `group-arrows`, `rule-window`, `run-screen`, `hints-program-panel`;
- `rule-editor`, `item-verb-panel`, `condition-window`, `account-screen`, `end-question`, `chronicle-entries`.

Why:
- The class names they read (`rule-time`, `rule-count`, `rule-list-size`, `rule-list-count`, `rule-arrow`, `rule-list-name` and the rest) stay on the same elements. Only a wrapper was added around time and count and around size and count.
- The direct children that `rule-window.test.mjs` reads (`[data-group] > .rule-list-header`, `[data-group] > .rule-list-actions`) stay direct children.
- The order of the rules of hover, states and open in the stylesheet, which `rule-signs.test.mjs` reads, is unchanged.

**Not run:**
- the full `npm test`: the handoff forbids it, and it is the cycle's gate;
- the full `progression` measurement: forbidden, and not needed, since no balance changed;
- `check_instructions.py`: no instruction file changed.

**Mutations checked in my head.** The browser-view part has no mutation tool (D-94).

| Mutation | Caught? |
|---|---|
| The wrapper `rule-meta` dropped | The new case fails |
| The count put outside the wrapper | The new case fails |
| The count put before the time | The new case fails |
| The wrapper put before the action | The new case fails |
| The header's `rule-list-meta` dropped, or put before the name | The new case fails |
| The number moved into the sentence | The new case fails |
| The roles, sizes and spacing | No test catches them. They are deliberate values of appearance, which the styleguide leaves to review and the screenshots. |

## Own-work check

- **Requirement most likely unmet:** To do 7 at 360 px with the list now indented. The indent takes width from the text of deep brackets: no scroll to the side, no text over its frame, every control at least 48 × 48 px.
- **Check:** the skill's measurement at 360 × 740 with touch, on Programy and on the screen of a map run, with rule 4.2 five brackets deep, with its window closed and open.
- **Result:** clean for every element of the list, on both screens, in both states. The text of the deepest column now wraps more („Mam co najmniej 2 szt. / · Jagoda”), and nothing crosses its frame.
- **Second check:** the computer layout at 1280 × 720 on the screen of a map run, where the program column is narrowest. I read in code the place of each row's buttons against its text: every row and header had its buttons on its first line, at the right, never under the text. This is note 8 of the mockup.

## The walk (walkthrough.md)

**Where checked:** Windows 11, Chromium of Playwright CLI 0.1.22, the local start `https://127.0.0.1:52085`.
- Computer layout: a window of 1600 × 1000 for the screenshots, and 1280 × 720 for the reading of the buttons and the clicks, without touch.
- Phone layout: 360 × 740 with touch (`.playwright/cli.phone.config.json`).
- The state was composed with slice 12's `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-12-state-lines.mjs`: the mockup's program plus group 4 „Głęboko”, with rules three and five brackets deep. It was sent by the save request, under the made-up account of this start at `example.test`.

**What the user sees differently:**
- The header of a group is larger and brighter, with the number of rules and the sum smaller beside its name.
- The rules stand set in under it, a thin line between them on the computer too.
- The condition is brighter and the action bold.
- The time and the count are smaller, parted by „·”.
- More space and a line stand between groups.

**Shared code touched:** none beyond the list. `program-panel.css` also holds the window of a rule, whose rules I did not change. The window was opened and looked at, see the table.

| Case | By what | Verdict |
|---|---|---|
| To do 6, Programy, computer: header set apart; rules set in with their numbers in a column; condition, connective, action, time and count in their roles; line between rules; space between groups; „+ reguła” plain | Screen at 1600 × 1000, full-page screenshot | pass |
| To do 6, the screen of a map run, computer: the same, and the signs kept — 3.1 on `rule-winning`, bars of groups and rules in two columns, reasons „tu nie leży patyk” and „tu nie leży jagoda” in `warning`, „5 min · Wykonano 0×” after the action | Screens at 1600 × 1000 and 1280 × 720, screenshots | pass |
| Note 8 of the mockup: the buttons of every row and header on its first line, at the right end, in the narrow column of the map run screen | 1280 × 720, positions read in code on the page (above) | pass |
| A click on a row's text opens its window, a click on a header's condition opens the group's window, „W dół” and „W górę” of rule 2.1 move it and back | Computer, 1280 × 720, Programy: windows „Reguła 1.3 w grupie „Przetrwanie”” and „Grupa 1 „Przetrwanie””; order `2:4,5,6` → `2:5,4,6` → `2:4,5,6` | pass |
| The window of a group opened under its header, over the set-in rules, as wide as the program's column | Computer 1280 × 720, screenshot | pass |
| To do 6 and 7, Programy at 360 px: the same reading, no scroll to the side, no text over its frame, controls ≥ 48 | Measurement and screenshot | pass |
| To do 6 and 7, the map run screen at 360 px: signs kept, time and count under the action as one unit, measurement | Measurement and screenshot | pass for the list; scene entries as above |
| Touch on the phone: a tap at the centre of row 1.2 and at the right end of its first line opens „Reguła 1.2”, a tap at the centre and the bottom strip of header 2 opens „Grupa 2 „Rzemiosło”” and folds nothing, the order of rules unchanged; a tap on „▾” of group 2 folds it and a tap on „▸” unfolds it; a tap on the first line of 4.2 opens its window | `page.touchscreen.tap` and `tap()` on the map run screen, with the element scrolled into view first | pass |
| Side observation | — | My first taps went to points beyond the 740 px window and opened nothing. That was the probe, not the game: the element was not scrolled into view, and after scrolling every tap opened as expected. In the console there is no line `uncaught` or `saved-game-load`; only the ordinary 401 of the account request before signing in. Saved: `.runs/checks/slice13-console-phone.txt`, `.runs/checks/slice13-console-desk.txt`, `.runs/checks/slice13-console-files.txt`. `.runs/checks/slice13-chronicle.txt` holds „Nic tu jeszcze nie ma.”: the computer session was loaded anew from the save, which carries no events. |

**What I did not check:**
- Firefox and Edge (D-396: checked by hand).
- The keyboard focus ring on a row or header.
- The drag of a rule or a group by its handle with a mouse, over the new space at the end of a group. That space is padding of the section, so the drop goes to that group by the code's reading, but the code reading is not a walk.
- The empty group „Pusta grupa — przepuszcza dalej.” in the browser: the composed program has none.
- A folded group's header at 1600.
- The base, for the scene entries of the map run screen's measurement.

Nothing fell wrong in the walk that needed a correction. No requirement is left to a later slice beyond what the plan gives to slice 14: the styleguide's rules and their Good and Bad (To do 10).

## Screenshots for the request

The screenshots are in the repository `mariusznazar/screenshots`, branch `loop2/warunki-i-laczniki-regul`, commit `fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab`. I looked at each before the push. They show no address, password or token; the account shows only as „Konto”. For the screens before this slice, see slice 12's screenshots (its report, commit `1e76a4e4…`), on the same program. The mockup's `przed/` pictures show the editor before the cycle.

- Programy, computer, 1600 px:
  `![Programy: the header set apart, the rules set in, the condition in lines, 1600 px](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-programy-1600.png?raw=true)`
- The screen of a map run, computer, 1600 px, with the signs:
  `![The screen of a map run: the list with its signs, 1600 px](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-przejscie-1600.png?raw=true)`
- The screen of a map run at 1280 × 720, the narrowest program column, buttons on the first line:
  `![The screen of a map run at 1280 px](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-przejscie-1280.png?raw=true)`
- Programy at 1280 × 720 with the window of group 1 open over the set-in rules:
  `![Programy at 1280 px with the window of a group open](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-programy-1280-window.png?raw=true)`
- Programy at 360 px:
  `![Programy at 360 px](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-programy-360.png?raw=true)`
- The screen of a map run at 360 px, time and count under the action:
  `![The screen of a map run at 360 px](https://github.com/mariusznazar/screenshots/blob/fcb686e0f203d70b45c5aa0e113d9843f5fcb5ab/loop2/warunki-i-laczniki-regul/slice13-przejscie-360.png?raw=true)`

Each shows group 4 „Głęboko”, with rules 4.1 (three brackets) and 4.2 (five brackets) at the limited indent.

## Reach beyond the dispatch

- **The mockup's `makieta.html`**, the CSS lines 58–190: for the exact grid of the row and the header, the indents, the header's wider first column, `.meta`, `.add-rule` and the groups' spacing. The handoff named `notatka.md` and five pictures. The source of the pictures gave the values the pictures only show.
- **`guidelines/styleguide-browser-view.md` lines 1467–1526** were already in the dispatch's range. I read them again for the search below.
- **`tests/view/rule-window.test.mjs` lines 160–320 and `tests/view/rule-signs.test.mjs` lines 245–268:** for the direct-child selectors and the order of rules in the stylesheet that my change must keep.
- **`tests/invariants/test_browser_view_token_values.py`, the fixture near line 753:** whether a string in `content` passes the token rule. It does.
- **`tests/quality/eslint-size-rules.mjs`:** the thresholds, 800 per file and 200 per function, blanks and comments skipped.
- **`src/browser/tokens.css`, the spacing, size and weight tokens:** which values exist.
- **`src/browser/view/rule-sentence.ts`:** the shape of `conditionLines`, to judge whether „)” could be split from the text in the view. It cannot be, without changing that file, so I left the text whole and gave „(” the condition's colour instead.
- **`.claude/skills/loop2-play/SKILL.md` of the worktree:** differs from the main checkout's by the section "Save the console and the chronicle", which I followed.

## Working copies

- `.runs/executor-13/` in the worktree held the outputs of the test runs, the local start's log and the foundation check's output. Removed.
- `.playwright-cli/` held the screenshots, the measurement, sign-in, tap and state scripts, the state document and the console files. Removed after the evidence went into this report.
- `.runs/screenshots/`, the clone of the screenshots repository, was removed after the push.
- The browser session was closed, and `npm run local:stop` stopped 1 start.
- Left on purpose, as the skill gives:
  - `.runs/checks/slice13-console-phone.txt`, `.runs/checks/slice13-console-desk.txt`, `.runs/checks/slice13-console-files.txt` and `.runs/checks/slice13-chronicle.txt`, until the cycle's end;
  - the start's database under `.runs/local-start/`.
- No test, server or watch is left running.

## Other places that state what changed

What changed in what files state:
- the role of a condition, `text-secondary` → `text`, in a row and a header;
- „→” and „(” of the list's columns;
- the line between rules, now in both layouts;
- the size and role of the group number and the meta.

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U -i` over the files git lists, for:
- `(warunk\w*|condition)\s+(w|in)\s+\`text-secondary\`` and the reverse order;
- `warunek\s+w\s+\`text`, `cienka\s+linia\s+w\s+\`divider\``, `thin\s+line\s+in\s+\`divider\``, `wiersze\s+reguł\s+rozdziela`;
- `liczba\s+reguł\s+i\s+suma`, `number\s+of\s+rules\s+and\s+the\s+sum`;
- `rule-arrow`, and „→” near colour/kolor.

Also searched `foundations/decisions.md` for `text-secondary` beside rule, row, condition, header or group. No decision states the colour of the condition of a rule. I read the hits.

**Changed, in my *Change*:** `src/browser/program-panel.css`:
- the comment of the rule list (roles of a row and a header, the indent, the line between rules, the space between groups);
- the comment of the lines (the colour of „(” and of „→”, the header's wider first column);
- the comment of the phone block, where "A thin line in `divider` parts the rows of rules" was replaced by the smaller indent of the phone.

**Named, outside my *Change*** (all are slice 14's styleguide rewrite, To do 10):
- `guidelines/styleguide-browser-view.md:1467`, the Good of "Program editor": „Wiersz reguły z warunkiem w `text-secondary`, czynnością w `text-strong` i licznikiem „Wykonano 3×” w `text-label`”. The condition now stands in `text`.
- `guidelines/styleguide-browser-view.md:1475-1477`: „warunek w `text-secondary`, czynność w `text-strong`, numer (D-292), czas wykonania (D-293) i licznik „Wykonano {n}×” (D-93) w `text-label`”. The condition is now in `text`. The action is also at the weight of emphasis. The time and the count are at the size of a label, parted by „·”.
- `guidelines/styleguide-browser-view.md:1497-1498`: „Nagłówek grupy reguł: nazwa w `text-strong`, warunek w `text-secondary`, liczba reguł i suma „Wykonano” w `text-label`”. The condition is now in `text`. The group number is in `text-strong` with the name at the heading's size. The rules stand set in under the header.
- `guidelines/styleguide-browser-view.md:1523-1526`: „W układzie telefonu … wiersze reguł rozdziela cienka linia w `divider`”. This still holds, but the line now stands in the computer layout too, which the rule does not say.

**Hits that speak of other screens, with no change:**
- `src/browser/character-screen.css:255`, `:342`;
- `src/browser/knowledge-screen.css:114`;
- `src/browser/styles.css:415`;
- `guidelines/styleguide-browser-view.md:364-365`;
- `foundations/decisions.md:5557-5558`.

`tests/view/rule-editor.test.mjs:251` and `tests/view/condition-lines.test.mjs:193` read the class `rule-arrow`, which stays.

## Unread material

- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` and `plan.md`: only the passages the handoff copies.
- The mockup: `notatka.md` and the five named pictures, read whole. `makieta.html` I read only in part (lines 58–219), named above as a reach. The other pictures of `po/` and `przed/` were not opened.
- `guidelines/testing.md`: read whole, in pages; the long trust-boundary table rows read through.
- Everything else named: read whole, or in the range named, with the current ranges of the handoff.

## Searches not found or unclear

- The plan's *Goal* asks for "the buttons of a row in the computer layout in a column of their own". A header has four buttons and a row three, and both are right-aligned. So the arrows of a header and of its rules do not stand at one x; they do not in the mockup either. I read "a column of their own" as: at the right end, on the first line, never under the text. That is what was done.
- The plan names "the space between groups and the line between rules" but not their values. I took the mockup's `--space-l` after a group and `--space-m` before its header. I kept the space inside the section (padding, not the mockup's margin), for the drop of a dragged rule.

## Concerns

- The styleguide rule "Program editor" (lines 1467, 1475–1477, 1497–1498 and 1523–1526) still gives a condition in `text-secondary`. It also does not say the computer layout's line between rules or the header's sizes. Until slice 14 rewrites it, a reviewer reading the code against that rule will see a difference. That difference is what the task asks for (To do 6 and 10, mockup note 4).
- „+ reguła” aligned with the rules' handles rather than their text is a departure, named above. One remark on the request reverts it.
- The drag over the larger space at the end of a group was not walked with a mouse (see "What I did not check").
