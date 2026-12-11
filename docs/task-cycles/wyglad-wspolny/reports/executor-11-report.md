# Slice 11 — the program editor: rule groups and the levels of its buttons

**Status:** done with concerns

Concerns, each detailed below:

1. The cards of the editor's areas are Slice 22's. This slice only marks the program panel as a dense
   place, and that mark does **not** reach the area around the panel on the screen of a map run.
2. „Usuń” of a rule row is small (13 px, 10 px sides) but still 40 px high, stretched to the arrows
   beside it, until Slice 13 squares them.
3. No stylesheet or jsdom test can hold the 48 × 48 px field of the collapser on the phone; it was
   checked in the browser alone.

## Commits and files

Base 21a1a0bc2e60ef81266c42beed9a5f7c4f832f81, head 38e4d291c90611e6f5653e4ace02078648872bb7.

- `786fd99a` refactor: the heading row of the rule list with „zwiń wszystkie” moved into `ListTop`,
  no change of behaviour (see *Adaptations*).
- `38e4d291` feat: the slice.

| File (added / removed against the base) |
|---|
| `src/browser/program-panel.css` +66 −42 |
| `src/browser/view/program-panel.tsx` +16 −3 |
| `src/browser/view/rule-list.tsx` +63 −31 |
| `tests/view/rule-editor.test.mjs` +144 −12 |

## What was made

- A rule group folds by the shared collapser, first in its header, before the handle, with its own
  touch field; no „▸” or „▾” stays.
- „+ reguła” and „+ dodaj grupę” are actions of a section; „Zapisz w programie” is the main button.
- Every button of the editor that carries a word is small; the list „Program:” is the dense one.
- The program's title and the copy's heading take `--font-size-title` (24 px).
- `.program-panel` carries `dense-place`.
- The stale comment about the switch „Opisy” in `program-panel.css` is corrected.
- Tests: the quotation of D-44 follows the entry. The quotation of D-298 already matched the entry
  and is unchanged.

## Checks

Written first:

- `npm test -- tests/view/rule-editor.test.mjs` before the code: exit 1, 84 pass, 7 fail, each on
  its own assertion (collapser absent, buttons plain, no `dense-place`).
- Same command after the code: exit 0, 91 pass.

Runs on the final code, each `npm test -- <file>`, all exit 0:
`tests/view/rule-editor.test.mjs`, `program-editor.test.mjs`, `program-panel.test.mjs`,
`rule-window.test.mjs`, `group-arrows.test.mjs`, `hints-program-panel.test.mjs`,
`run-screen.test.mjs`, `shared-controls.test.mjs`,
`tests/invariants/test_browser_view_token_values.py`,
`tests/invariants/test_browser_view_focus_outline.py`,
`tests/quality/test_function_and_file_size.py`.

Exit 0 on the code before the last change (the one cover behind the collapser):
`tests/view/hints-run-screen.test.mjs`, `rule-signs.test.mjs`, `condition-lines.test.mjs`,
`condition-window.test.mjs`, `end-question.test.mjs`, `descriptions-game.test.mjs`,
`trip-plan.test.mjs`.

- `node node_modules/prettier/bin/prettier.cjs --check` on the four changed files: exit 0.
- `node node_modules/eslint/bin/eslint.js` on the three changed `.tsx` and `.mjs` files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: **6 errors, none in this slice's files.**
  The base had 7 (the seventh was `rule-editor.test.mjs:467`, repaired here). Left, all quotations
  of D-44 for later slices:
  `tests/view/account-screen.test.mjs:2885`, `end-question.test.mjs:259`,
  `program-list.test.mjs:109` and `:467`, `program-panel.test.mjs:1408`, `trip-plan.test.mjs:406`.

Failures met on the way, both fixed:

- `test_function_and_file_size.py`: exit 1 (`RuleListView` 201 lines, limit 200), exit 0 after the
  move of `ListTop`.
- `foundation_check.py`: 8 errors, two of them quotations I had started in the middle of a sentence
  (D-500, D-274); widened to the whole sentences.

Not run: the full `npm test` (forbidden by the handoff; CI on the request is the gate). `npm ci` was
not needed, `node_modules` was present.

## Own-work check

Requirement most likely unmet: „its own field of 48 × 48 px holds its touch target on the phone”.
Check: real taps (`page.touchscreen.tap`) at points of the field in Chromium at 360 px
(`reports/executor-11-tap-probe.js`).

- First build (a click-taking strip above and below the collapser, each 2.4 px in a two-line
  header): **failed**. Taps at (26, 8), (26, 45), (5, 5), (47, 47) from the header's corner went to
  the strips and opened the window. The field was in effect about 33 px high. Cause as observed:
  the click arrived at the strip's y, not the tap's; I take it to be Chromium's touch adjustment
  (an inference from where the clicks landed).
- Fixed: one cover behind the collapser fills its column, in place of the two strips. Every tapped
  point inside the field folds; in a 194 px header, taps above and below the field open the window.
  The covers case of `rule-editor.test.mjs` holds the structure (one cover, then the collapser), not
  the browser's choice of target.

## Walk

Where: Windows 11, Chromium through `playwright-cli`, `npm run local` over HTTPS on 127.0.0.1, a
made-up account at `example.test`. Computer layout at 1280 × 720 px with a mouse; phone layout at
360 × 740 px with touch.

| Case | By what | Verdict |
|---|---|---|
| Collapser first in the header, before the handle, 32 px, chevron down open and right folded, no „▸”/„▾” | Programy and map run, boxes and screenshot | pass |
| Only the collapser folds; a click on the name, the bare header or under the collapser opens the group's window | Programy, mouse | pass |
| The whole header takes `highlight` under the pointer, also over the collapser | computed background | pass |
| Keyboard: Tab from the header reaches the collapser; Space and Enter fold and unfold; focus stays | Programy | pass |
| „zwiń wszystkie” folds every group and reads „rozwiń wszystkie” | Programy | pass |
| „+ reguła”, „+ dodaj grupę” in `accent` text and frame, 32 px, 13 px | computed style, both screens | pass |
| „Zapisz w programie” filled `accent`, small; the other word buttons above the list small, 32 px (a row’s „Usuń” is 40 px, concern 2) | map run, copy with changes and a saved program | pass |
| List „Program:” 36 px | map run | pass |
| Title of Programy and heading of the copy 24 px | computed style | pass |
| Conditions of a header and of its rules start in one column | x of the text, both screens and layouts | pass |
| Phone: field of 48 × 48 px folds; the rest of the header opens the window | taps, two-line and tall header | wrong first, corrected (above) |
| Phone: no scroll to the side; word buttons and „Program:” 48 px high | the play skill's measurement | pass |
| Side observation | | see below |

Phone measurement, what it still lists for the editor: the collapser as 40 × 40 px under
`controlsSmallerThan48` and as „content 43 > box 38” under `contentWiderThanItsBox`. Both come from
the shared control's own field, laid by a pseudo-element outside the square; the taps show 48 px.
The scene entries of the list are those the play skill names as expected.

What I did not check: dragging a rule or a group by its handle in the browser (its code is
unchanged; jsdom cases pass), Firefox, Edge, a real phone, a screen reader, page areas other than
1280 and 360 px, and the folding kept across the two screens by hand (jsdom cases pass).

Errors outside the task's scope: none found that I can call errors. Noticed, unchanged by this
slice: „Przełącz postać na ten program” touches the row of „Nowy program” under it with no gap on
the screen of a map run; the rule `.program-switch` in `program-panel.css` has no element.

Console at the end of the check: one entry, the expected 401 of the account request before sign-in.
It covers only the last session since its last load. Saved as
`.runs/checks/executor-11-console.txt`; `executor-11-chronicle.txt` beside it holds the chronicle.

## Screenshots

Inspected and pushed to the screenshots repository (D-418, D-419):

![Program of a map run in the computer layout, one group open and one folded](https://github.com/mariusznazar/screenshots/blob/6f9eda1887fa0143b30c19617d574ccccb7dd112/loop2/wyglad-wspolny/slice11-program-computer.png?raw=true)

![Program of a map run in the phone layout, one group open and one folded](https://github.com/mariusznazar/screenshots/blob/6f9eda1887fa0143b30c19617d574ccccb7dd112/loop2/wyglad-wspolny/slice11-program-phone.png?raw=true)

## Adaptations of the plan

- **The editor's blocks as cards.** My *Goal* names them; Slice 22 of the plan, added later, owns
  the `.card` on the areas, in `run-screen.tsx` and `programs-entry.ts`, outside my *Change*. I added
  `dense-place` to the program panel's element. **For Slice 22:** on Programy the panel element is
  the area, so the card takes the dense padding as it stands. On the screen of a map run the area
  `.run-program` is the parent of the panel, so `dense-place` must stand on that area or above it;
  the list of programs on Programy needs it too.
- **`ListTop`, a move the plan does not give.** `RuleListView` stood just under the 200 lines of
  D-425 and the three lines of the variants took it to 201. Moved first, as its own commit; the 87
  cases of the base and the size test passed on it.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Every word button of the editor is `small`, the main button and the actions included (To do 4: „także przycisk główny i akcja sekcji tam”). No control of the editor takes the 14 px of the *Goal*: that is the ordinary button of the column, which the discovery band and the question of „Zakończ” already are | `dense` (40 px, 14 px) for some of them | one prop a button |
| „↑”, „↓”, „✕” are left as they are, for Slice 13; „Usuń” stays stretched to 40 px | `align-items: center` on the row's buttons: 32 px beside 40 px now, no effect after Slice 13 | one CSS line |
| The header's condition stands back by the collapser's width, so that group and rules start in one column, as the styleguide's rule „Program editor” says | indenting the rules further (their text loses 40 px, 48 px on the phone); letting the columns part | one CSS rule a layout |
| Phone: one cover behind the collapser | a strip above and one below (fails by touch, above) | CSS |
| The collapser stands at the top of the header in the computer layout and in its middle in the phone layout, where „▾” was centred | one alignment for both | one CSS line |
| The phone layout draws none of a header's buttons; the gap that parted „▾” from „✕” is gone, so a header's buttons mirror a row's | keeping a gap drawn at the end of the line with nothing beside it | CSS and one element |
| The cases of the panel stand in `rule-editor.test.mjs`, the test file of my *Change* | `program-panel.test.mjs` | a move |
| The name field's „Zapisz” is small and stays plain; Slice 18 makes it main | making it main here | none |

## Other places that state what changed

Searched, over the files git lists without `.the-way`: „▸”, „▾”; „fold button”, „folds the group”,
„button that folds”, „zwija grupę”, „przycisk … zwija”, „fold and remove”, „selected in its group
while on”.

- Changed, inside my *Change*: the comments of `rule-list.tsx` (the header, the empty elements) and
  of `program-panel.css` (the rule list, the phone layout, the buttons of a line, the switch
  „Opisy”).
- Found and already stating the new rule: `guidelines/styleguide-browser-view.md` (the rules of the
  collapser and „Program editor”), D-500, D-296.
- Found and left: „the fold button” in two comments or case names of
  `tests/view/program-panel.test.mjs` (599, 1883), which still names the control truly, and the
  rejected ways and rationales of the decisions.

Named only, outside my *Change*: nothing that states the old thing.

## Reaches beyond the dispatch

- D-298 (`foundations/decisions.md`, by its identifier): to check the quotation my section says follows it.
- Styleguide, rules „Main button, secondary action and tab” and „Section headings, group headings and
  cards”: the sizes by place and what is a card.
- `plan.md`: the headings of the slices and the sections of Slices 11, 12, 13, 18 and 22 — my *Goal*
  asked for cards whose files are not in my *Change*, so I read who owns them. This is more of the
  plan than `slice.md` lets a slice open.
- `task.md`: a list of its item starts and items 5 and 14, to learn which blocks are cards.
- Code: `styles.css` (card, variants, collapser, phone block), `react-button.tsx`,
  `react-select-list.tsx`, `programs-screen.css`, `run-screen.css`, `run-screen.tsx`,
  `programs-entry.ts`, `program-list.tsx`, the head of `trip-plan.tsx`, helpers of
  `rule-window.test.mjs`.

## Working copies

- `.runs/executor-11/` (edit scripts, logs, probes): removed. Its tap probe is kept as
  `reports/executor-11-tap-probe.js`; run it with `playwright-cli --raw run-code --filename` on
  Programy, in the phone session, with a group of a two-line header first.
- `.runs/screenshots/` (clone of the screenshots repository): removed.
- `.playwright-cli/` (screenshots, measurement script): removed.
- The local game is stopped. `.runs/checks/executor-11-*.txt` stay, as the play skill says.

All paths above are under ``. The tree is clean.

**Unread material:** none of what the dispatch names. `guidelines/testing.md` was read in parts,
whole in sum.

**Searches not found or unclear:**

- The *Goal* gives the editor „side padding 14 px” and „small buttons”, whose side padding is 10 px;
  which control takes the 14 px is not said.
- The *Goal* gives the editor's blocks the cards, whose files Slice 22 holds.
- The ranges „Scrolling; touch; both layouts” and „Program editor” do not hold the rules of the
  levels of a button or of cards, which the *Goal* needs.
