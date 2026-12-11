# Report — executor of slice 1: the styleguide, the common rules of the new look

- **Status:** done with concerns

Concerns: (1) no rule from „Roles” to the menu bar carries the section headings and cards of To do 5 and Settlement 7, so Slice 2 has to; (2) a few points the task leaves open are decided here (**Choices**).

## Files and commits

- `guidelines/styleguide-browser-view.md` — +373 −189.
- Commit `55ff3ccc` — docs: :memo: describe the common look in the styleguide: the accent roles, the three levels of a button, the tab, the collapser, the switch of a setting and the sizes by place.

Rules changed: the table Roles, Each role in its meaning (its decisions), Every background with its text, Contrast of every pair, States of shared controls, Every value with its source, The kitchen-sink page, Two layouts and one threshold between them, Nothing scrolls to the side, Everything is done by touch, Main button, secondary action and tab, A line at a text, Menu bar. Every section from „The screen Mapy” on is untouched, and so are „Mockups” and the sentence „nigdy z pamięci ani z makiety”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 18 errors, all quotations in `tests/view/*.test.mjs` (D-40, D-42, D-44, D-274) and none about `guidelines/`. The same 18 stand on the base (run in the worktree before the first edit). It also lists `foundations/invariants.md:498` (`design-token-contrast` changed with no citing file changed), also present on the base.
- `git ls-files -z -- guidelines | xargs -0 rg -U -n 'window-frame'` — exit 0 with three matches, at lines 1844, 1963 and 1977, all after the heading „The screen Mapy” (line 1197), none from „Roles” to the menu bar.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- Not run: `npm test` (the handoff's limit); Prettier (it checks no file under `guidelines/`).

No check command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: the rules from „Roles” to the menu bar still say the old look somewhere, beside the new sentences. Check: a search of lines 1–1196 for `selected`, `text-label`, `hint`, `window-frame`, „▾”, „▸”, „Restart”, „główny wygląd”, „zwykłym przyciskiem” and „sześciu”, each hit read. Showed: every hit agrees with the new rules. The list of To do 16 was also read item by item against the diff; every item of it has its sentence.

## Walk

None: the slice changes a guideline file only and no behaviour of the running product.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/template.md`, whole — the form of a rule, which the styleguide template points to.
- `src/browser/tokens.css`, a search for token names, and `src/browser/styles.css`, a search for the main, destructive, disabled and menu rules — names of tokens and what „every disabled button” draws today.
- `guidelines/styleguide-browser-view.md`, ranges of „The window of a rule” and „The end-of-run window” and searches below line 1197 — to name the places left to Slice 2.
- `tests/`, searches for the styleguide, the removed roles and the menu bar — whether a test reads the table or pins the colour of a menu item; none found that the text contradicts beyond what later slices change.
- `package.json`, `prettier.config.mjs`, `tests/quality/test_quality_invariants.py` — whether Prettier checks `guidelines/`.

## Working copies

`.runs/executor-1/` under the worktree held a one-off edit script, a copy of the base file and the outputs of the checks; removed. No worktree or clone was made.

## Other places that state what changed

Searched the files git lists outside `.the-way` for the old terms (the roles `hint` and `window-frame`, „▸”/„▾”, `text-label` at names of sections, the destructive „Restart”, the plain „Kup” / „Puść w pętlę” / „Oceń”, the switch „Opisy” as a selected button) and for `accent`/„zwijak” outside `docs/`, `src/`, `tests/`, `foundations/` and `guidelines/`: no other instruction file states them.

Changed: the places inside the rules of this slice. Named only, all in `guidelines/styleguide-browser-view.md`, outside my *Change* (Slice 2); line numbers as of `55ff3ccc`:

- 1201–1202, 1331, 1356–1387 (The screen Mapy): „Oceń na 12 ziarnach”, „Puść w pętlę” and „Puść mimo to” as plain buttons — now actions of a section.
- 1233–1234: solved maps folded by a plain button „▸ {n} rozwiązane” — now the collapser.
- 1396, 1441, 1476, 1639: tree rows with „▸”/„▾” — the collapser; 1397, 1659–1672: check „Kup” reads as an action of a section.
- 1226, 1294, 1320, 1396, 1406–1408, 1436, 1515, 1633, 1651, 2489–2496, 2555–2562, 2673: names of sections and groups in `text-label` — To do 5 (heading in `text-strong` with the belt in `accent` and a card; group heading without belt).
- 1488: „← Siedziba” in `text-label` „jak pozycja paska menu, która nie znaczy miejsca” — such an item now stands in `text-secondary`.
- 1680, 1777–1787: header of a rule group with „▾” after the arrows — the collapser first, before the handle, with its own 48 × 48 px field.
- 1807–1845: frame of the rule window in `window-frame`.
- 1853: „Opisy” as the button selected in its group — now the switch of a setting.
- 1963–1979 (Hints of the tutorial): `hint` and `window-frame`; „✕” now without a frame and side padding.
- 2641 and 2726: the end-of-run window framed in `divider` and the item „Otwarte dla człowieka” on that frame (Settlement 3).
- 2696–2697: „Restart” i „Zakończ” named destructive — „Restart” is a plain button.

Code and tests that still use `hint`, `window-frame` and the old looks are the later slices'.

## Unread material

none

**Searches not found or unclear:**

- A common rule for section headings and cards (To do 5, Settlement 7): no rule from „Roles” to the menu bar is about sections and To do 16 gives none; only the kitchen-sink page got a sentence (a sample), the rest is for Slice 2.
- The colour of an unchosen item of the menu bar: neither the task nor the plan gives it (the plan gives it for tabs only); decided below.
- The underline of the main button after a tap on a device without hover: the rule of `hover: none` blocks removes `highlight` only, and nothing says whether the underline goes too; left unsaid.
- The frame of the accent against `rule-winning` and `rule-running` (the rule window's lower edge): D-40 asks 3:1, and no pair of `design-token-contrast` holds it; with the values of To do 1 it is 7.51:1 and 7.72:1 (computed by the WCAG formula). The styleguide leaves it to review.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `accent` and `on-accent` have the kind `other` in the table, and „Every background with its text” writes their pair in its own sentence | `accent` as `background` with text `on-accent` of the kind `text`: D-42 would then ask `on-accent` for 4.5:1 on the five dark backgrounds | two cells of the table and one sentence |
| An unchosen item of the menu bar stands in `text-secondary`, as an unchosen tab, since the bar is drawn as tabs and D-40 no longer gives `text-label` to names | keep `text-label` | one style rule |
| A disabled destructive button and a disabled switch look like every disabled button, frame in `control-border` | the frame in `text-disabled` by D-279 | one style rule each |
| The counter of a tab stands in `--font-size-label` | no size said | one declaration |
| The collapser has no disabled state; it is written as a kind in `react-button.tsx`; the switch and the bar of tabs are named by the directory only, since a path to a file that does not exist yet is a dead path | naming the new files | the code slice corrects a path |
| The kitchen-sink page shows a section card with its heading and a group heading (Settlement 7 names the page; To do 15 does not list the sample) | leave the sample out | one sample more or less; the kitchen-sink slice must know of it |
| „Every value with its source” lost statements the token slice makes false: the date for the size of the map card title, the examples of values loop did not show but for the opacity of exhausted icons, and the list „dziś” of values chosen by the agent | leave them | a shorter example list, nothing false |
