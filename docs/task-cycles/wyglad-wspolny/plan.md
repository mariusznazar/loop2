# Plan — Wygląd wspólny: paleta „ognisko”, większy tekst, trzy poziomy przycisku, zakładki i zwijak na każdym ekranie

- Task: `docs/task-cycles/wyglad-wspolny/task.md`
- Spec: none
- Base: a2d43a64288b79db883d339a860719c4d3988796

## Foundation entries

The number before each entry is its place in this table, by which the slices name it. The writer of
the foundation step keeps word for word every passage a test under `tests/` quotes today whose
meaning does not change, and adds a new meaning as a sentence of its own beside it (Choice „quoted
passages”). In rows 1–7, 9 and 16–23 only the part the code of this task makes true is written
(WAY-126), as the task's *Decisions in play* gives it.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. new: What does the accent of the browser view mean? (part) | decision | projected entry (task, *Decisions in play*) | Slices 1-4, 6-10, 14, 20 |
| 2. D-39, changed in part: the backgrounds without `hint` | decision | projected entry | Slices 1, 3 |
| 3. D-40, changed in part: `selected`, the backgrounds without `hint`, the switch of a setting, a block over the screen; no `hint` and no `window-frame`; the lines of a bracket of a condition kept; the *Rationale* with no „and sections” | decision | projected entry; task, Questions carried to cycle and Q11 | Slices 1-5 |
| 4. D-42, changed in part: the thresholds of `accent` and `on-accent` and of the switch of a setting, no `hint` and no `window-frame` | decision | projected entry | Slices 1, 3, 5 |
| 5. D-44, changed in part: the kinds of the button, the frame of a destructive button, „Restart” no destructive button | decision | projected entry | Slices 4, 5, 10, 11, 17 |
| 6. D-274, changed in part: the three levels and the buttons that stand today | decision | projected entry; task, To do 7 and Q5 | Slices 1, 4, 9-11, 20 |
| 7. D-276, changed in part: the look of a tab, its counter, the bar at the top and the bar that scrolls sideways | decision | projected entry | Slices 1, 4, 6 |
| 8. D-277, changed | decision | projected entry | Slice 4 |
| 9. D-279, changed in part: the frame of the action of a section and of a destructive button, the line of the chosen one | decision | projected entry | Slices 1, 3, 4 |
| 10. D-261, changed: its *Rationale* | decision | projected entry; task, To do 17 | none |
| 11. D-298, changed: its *Rationale* | decision | projected entry; task, To do 17 | none |
| 12. new: What folds and unfolds a part of a screen of the browser view? (worded so that a click on a group's header off the collapser opens what it opens today) | decision | projected entry; task, Questions carried to cycle | Slices 2, 5, 9, 11, 12, 15, 19 |
| 13. new: `collapser` | glossary term | projected entry; task, To do 17 | Slices 5, 11, 12, 15, 19 |
| 14. new: `action of a section` | glossary term | projected entry; task, To do 17 | Slices 4, 9, 11, 20 |
| 15. new: `switch of a setting` (with the example that stands at the merge, „Opisy”) | glossary term | projected entry; task, Questions carried to cycle | Slices 5 |
| 16. D-27, changed in part: the folded section on the login card | decision | projected entry | Slice 15 |
| 17. D-199, changed in part: the collapser of a tree's row and „Kup” as an action of a section | decision | projected entry | Slices 19, 20 |
| 18. D-311, changed in part: the buttons of the header | decision | projected entry | Slice 10 |
| 19. D-275, in part: the actions under the form of the login card in the new palette, their look unchanged (the writer changes the entry only where a sentence of it turns false) | decision | projected entry | Slice 14 |
| 20. D-396, changed in part: the bar of tabs that scrolls sideways and the touch target of a control drawn smaller | decision | projected entry | Slices 5, 6 |
| 21. D-180, changed in part: the collapser of „Plan wyprawy” | decision | projected entry | Slice 12 |
| 22. new: Which shared controls besides the button, the fields and the pick cell do the screens build on? (part: the switch of a setting) | decision | projected entry | Slice 5 |
| 23. invariant design-token-contrast, changed in part: the pairs of `accent` and `on-accent` and of the knob of a switch that is off, no `hint` and no `window-frame`; check `tests/invariants/test_design_token_contrast.py` | invariant | projected entry | Slice 3 |
| 24. Settlements row 1: the two kinds of source of a value of the mockups | no foundation entry: styleguide text, written by Slice 1 | Settlements row 1 | Slice 1 |
| 25. Settlements row 2: the screen title 24 px in the phone layout | no foundation entry: styleguide text, written by Slice 1 | Settlements row 2 | Slice 1 |
| 26. Settlements row 3: the frame of the end-of-run window and its open item | no foundation entry: styleguide text, written by Slice 2 | Settlements row 3 | Slices 2, 10 |
| 27. Settlements row 4: the one larger main button | no foundation entry: styleguide text, written by Slice 1 | Settlements row 4 | Slices 1, 4, 20 |
| 28. Settlements row 5: the source of a value a threshold of contrast changed | no foundation entry: styleguide text, written by Slice 1 | Settlements row 5 | Slices 1, 3 |
| 29. Settlements row 6: the sizes of shared controls by place | no foundation entry: styleguide text, written by Slice 1 | Settlements row 6 | Slices 1, 4, 5, 6, 9-14, 20, 21, 23 |
| 30. Settlements row 7: section headings, group headings, the credits' caption and cards | no foundation entry: styleguide text, written by Slices 1 and 2 | Settlements row 7 | Slices 2, 7-10, 12, 14, 15 |
| 31. Settlements row 8: which blocks over the screen cast a shadow | no foundation entry: styleguide text, written by Slices 1 (menu „Konto”) and 2 | Settlements row 8 | Slices 2, 3, 10 |

## Slices

### Slice 1 — the styleguide: the common rules of the new look

- **Goal:** The rules of `guidelines/styleguide-browser-view.md` from „Roles” to „Menu bar, the menu
  „Konto” and the list of programs” describe the common look of To do 1–13 as To do 16 gives it for
  them: the table Roles (no `hint` and `window-frame`, with `accent` and `on-accent` and the uses of
  roles at the switch of a setting), „Every background with its text”, „Contrast of every pair”,
  „States of shared controls” (the states of the collapser of To do 10, the switch of a setting of To
  do 12 and the bar of tabs among them), „Nothing scrolls to the side in the phone layout” (a bar of
  tabs wider than its frame scrolls inside it, as the entry of Foundation entries, row 20 gives),
  „Every value with its source” (three new kinds of source, the count of
  the kinds added later counted anew, the sentence „nigdy z pamięci ani z makiety” and the example
  „Mockups” unchanged), „The kitchen-sink page”, „Two layouts and one threshold between them” (title
  24 px in the phone layout too), „Everything is done by touch” (the collapser in place of „▾”), „Main
  button, secondary action and tab” (the three levels, who takes which today, the one main button of
  52 px and 17 px, where the small button and the lower select list stand, 48 px on the phone but for
  the collapser's 40 px, the size of a sign button, the tab with its counter and the bar that stays at
  the top and scrolls sideways), „A line at a text takes the colour of that text” and „Menu bar, the
  menu „Konto” and the list of programs” (lines in `accent`, the menu „Konto” on `panel` framed in
  `accent`, 8 px, no shadow, with its reason). Rules cite the decisions by the identifiers the
  foundation step gave (Foundation entries, rows 1-9, 12, 20 and 22). The sections from „The screen Mapy” on
  belong to Slice 2 and stay. Follow the method files named in *Read* for how a rule of the
  styleguide is written. Texts the styleguide chooses and the task leaves open: the main button under
  the pointer keeps its fill and its text is underlined, and pressed it also draws a frame inside the
  fill in the colour of its text; an unchosen tab's text stands in `text-secondary`; the sizes of a
  place are given by classes and variants of the shared controls in `src/browser/styles.css`. No walk:
  no screen changes. The foundation check reports broken quotations in test files until Slice 17;
  none of its reports may be about a file of `guidelines/`.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `docs/task-cycles/wyglad-wspolny/task.md:28-66` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:67-69` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:177-183` Questions carried to cycle ·
  `docs/task-cycles/wyglad-wspolny/task.md:189-282` Decisions in play ·
  `docs/task-cycles/wyglad-wspolny/task.md:284-297` Settlements to record ·
  Foundation entries, rows 1-9, 12, 20 and 22 ·
  `guidelines/styleguide-browser-view.md:1-1012` Roles to Menu bar, the menu „Konto” and the list of programs
- **Model:** same — it reconciles many rules of one document, whose sentences must agree with each other and with the new entries
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` ·
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'window-frame'` (no match in the
  rules from „Roles” to the menu bar) · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Foundation entries, rows 1-9, 12, 20 and 22

### Slice 2 — the styleguide: the rules of the screens and the windows

- **Goal:** The rules of `guidelines/styleguide-browser-view.md` from „The screen Mapy” to its end
  describe the common look as To do 16 gives it for them: section headings (18 px, `text-strong`, a
  belt in `accent`) and group headings (`text-strong`, body size, no belt) in the screens Mapy,
  Wiedza, Postać, „Drużyna”, „Skrzynka” and the end-of-run window, sections as cards (a section
  inside a block on `panel` gets a heading alone), the credits' caption in `text-secondary` 13 px; the
  collapser of To do 10–11 in „The screen Mapy”, „The screen Wiedza”, „The screen Postać” and
  „Program editor”; the levels of To do 7 in „The screen Mapy” and „The screen Postać”; the frames,
  radii and shadows of „Hints of the tutorial”, „The window of a rule and of a rule group” (with the
  switch „Opisy” in the roles of To do 12) and „The end-of-run window” (frame in `accent`, 12 px, the
  shadow of the window of the tutorial and its reason, „Restart” a plain button, its open item with no
  „ramka okna w `divider`”, the two other open items kept). The rules of Slice 1, above „The screen
  Mapy”, are written already and stay: they give the roles `accent` and `on-accent`, the levels of
  buttons and the sizes. Follow the method files named in *Read*. No walk: no screen changes. The
  foundation check reports broken quotations in test files until Slice 17; none of its reports may be
  about a file of `guidelines/`.
  Added by the orchestrator: no rule above „The screen Mapy” states section headings, group
  headings or cards (To do 5, Settlements row 7), so this slice writes it; and the report of
  slice 1 names these places as still stating the old look (line numbers as of 55ff3ccc):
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
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `docs/task-cycles/wyglad-wspolny/task.md:47-47` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:55-64` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:70-75` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:177-183` Questions carried to cycle ·
  `docs/task-cycles/wyglad-wspolny/task.md:284-297` Settlements to record ·
  Foundation entries, rows 1, 6, 12 and 22 ·
  `guidelines/styleguide-browser-view.md:12-52` Roles ·
  `guidelines/styleguide-browser-view.md:1013-2619` The screen Mapy to Where in code
- **Model:** same — it reconciles the rules of many screens with the common rules and the new entries
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` ·
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'window-frame|▸|▾'` (no match that still
  describes a fold or a frame of today) · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 1

### Slice 3 — the palette „ognisko”, the new text sizes and the blocks over the screen

- **Goal:** `src/browser/tokens.css` holds the palette of To do 1 and 2 with the new roles `accent`
  and `on-accent`, each value with the source the task gives it, and the radii and the shadows of the
  blocks over the screen as To do 1 gives them for this slice (the hint 8 px, the window of a rule and
  of a group 10 px, the menu „Konto” 8 px; the end-of-run window is Slice 10's). The roles `hint` and
  `window-frame` are gone: the frame of a hint, the window of a rule and of a group and the open menu
  „Konto” stand on `panel` with their frame in `accent` and cast no shadow (To do 3). The text sizes
  keep their token names and take new values: `--font-size-label` 13px, `--font-size-detail` 13px,
  `--font-size-body` 15px, `--font-size-heading` 17px, `--font-size-map-title` 17px,
  `--font-size-map-card-title` 24px, `--font-size-game-title` 17px; new tokens
  `--font-size-section` 18px and `--font-size-title` 24px, which later slices apply to section
  headings and screen titles. The kitchen-sink page shows every role, `accent` and `on-accent` among
  them, with no `hint` and `window-frame`. The end-of-run window keeps its frame in `divider` until
  Slice 10. Written first: the pairs of the invariant of contrast in
  `tests/invariants/test_design_token_contrast.py` as Foundation entries, row 23 gives them, the case
  of the hint in `tests/view/shared-controls.test.mjs` and the case of the window's frame in
  `tests/view/rule-window.test.mjs`, whose quotations of D-40 follow the changed entry. Walk in the
  running game, in both layouts (computer 1280 × 720, phone 360 px with touch): the colours and the
  text sizes of every screen, a hint, the window of a rule and the open menu „Konto”.
- **Change:** `src/browser/tokens.css` · `src/browser/styles.css` · `src/browser/program-panel.css` ·
  `src/browser/kitchen-sink/role-samples.tsx` · `tests/invariants/test_design_token_contrast.py` ·
  `tests/view/shared-controls.test.mjs` · `tests/view/rule-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:28-47` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:86-86` Questions to settle, Q1 ·
  `docs/task-cycles/wyglad-wspolny/task.md:177-180` Questions carried to cycle ·
  Foundation entries, rows 1-4, 9 and 23 · `foundations/decisions.md:5165-5179` D-43 ·
  `foundations/decisions.md:5205-5219` D-45 · `foundations/decisions.md:5250-5264` D-48 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-92` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:154-242` Visible focus; Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:504-617` Every value with its source; The kitchen-sink page ·
  `tests/view/shared-controls.test.mjs:2320-2418` the cases of the hint ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/invariants/test_design_token_contrast.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the changed files ·
  ruff check and ruff format check of the changed Python file with `.runs/quality-venv` where it exists ·
  `python -B .the-way/elements/common/foundation_check.py` (reports only quotations in files of later slices)
- **Depends on:** Foundation entries, rows 3, 4 and 23

### Slice 4 — the shared button: three levels, the tab, the line of the place and the variants of size

- **Goal:** The shared button and the shared fields look as To do 4 (their base size), 6, 7 (the
  looks only), 8 (the look of one tab), 9 and 13 give. In the computer layout a button and a field
  are 40 px high with a side padding of 16 px and a radius of 6 px (tokens with the sources of To do
  1 and 4); the phone layout keeps 48 px. The main button (a submit button and the kind `main`) is
  filled with `accent`, its text in `on-accent`; under the pointer its text is underlined and its fill
  stays, pressed it draws besides a frame inside the fill in the colour of its text, and the rule that
  clears the background under the pointer on a device that cannot hover leaves its fill. A new kind of
  the button, the action of a section (`action`), has its text and frame in `accent` with no fill. A
  disabled main button or action looks as every disabled button does. A destructive button has its
  text and its frame in `danger`. The chosen tab has its text in `text-strong` and its line in
  `accent`, an unchosen one its text in `text-secondary`; the item of the menu bar of the place the
  player is at has its line in `accent`; the bar of the picked program on Programy stands in `accent`.
  What a value chosen in a setting takes stays `selected`. The shared controls carry the variants of
  size that later slices set per place, with no screen changed yet: a small button (32 px, 13 px text,
  10 px sides), a side padding of 14 px and a select list 36 px for the dense places, a button of a
  sign alone as a 32 × 32 px square and as the „✕” of a block over the screen (40 px, no frame, no
  side padding), a pill (the shape and paddings of To do 4 for a combiner and for a filter), and the
  larger main button of 52 px with 17 px text, which a link may carry too with the classes of the
  button. The places are classes and props of the shared controls whose rules stand in
  `src/browser/styles.css` (the control knows no screen, D-395). The kitchen-sink page shows the new
  kinds and variants in their states (To do 15). Written first: the cases in
  `tests/view/shared-controls.test.mjs` of the levels, of the destructive frame, of the tab, of the
  disabled looks and of the variants, whose quotations of D-274 and D-44 in that file follow the
  changed entries. Walk in both layouts: the login card, the menu bar, Programy's
  list, a destructive button, a disabled main button.
  Added by the orchestrator, from slice 1: an item of the menu bar that does not mark the place
  stands in `text-secondary`, as an unchosen tab; the underline of the main button under the
  pointer goes, as the background `highlight` does, on a device that cannot hover.
- **Change:** `src/browser/view/controls/react-button.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/programs-screen.css` ·
  `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:48-53` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:55-60` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:64-64` To do ·
  Foundation entries, rows 3, 5-9 and 14 · `foundations/decisions.md:4796-4810` D-395 ·
  `foundations/decisions.md:4388-4435` D-265 · `foundations/decisions.md:5235-5249` D-47 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:712-765` Everything is done by touch ·
  `guidelines/styleguide-browser-view.md:794-887` Main button, secondary action and tab; A line at a text ·
  `tests/view/shared-controls.test.mjs:1-343` the kinds of the button · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the variants and levels it makes are what every later slice builds on
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/menu-bar.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 5-9

### Slice 5 — the collapser, the switch of a setting and the switch „Opisy”

- **Goal:** Two shared controls stand with every state. The collapser is a kind of the shared button
  (To do 10): a square of 32 px in the computer layout and 40 px in the phone layout, framed in
  `control-border`, with a chevron of 16 × 16 px drawn with a stroke of 2,2 and rounded ends, pointing
  right while folded and turned a quarter, downwards, while open, the turn lasting 0,15 s and standing
  at once under the system's setting for reduced motion; it carries an accessible name and
  `aria-expanded`; the chevron is an SVG the control draws in the colour of the text, no icon file.
  In the phone layout its touch target is 48 × 48 px, held by its row or by its own field, which a
  screen asks for through the control (the header of a rule group in Slice 11). The shared styles
  give a row of a collapser `highlight` under the pointer. The switch of a setting is a new control
  `src/browser/view/controls/react-switch.tsx`, a `button` with `aria-pressed` whose visible text is
  its label alone, with a track of 26 × 14 px and a knob of 10 px, 32 px high with 13 px text in the
  computer layout and 48 px on the phone, in the roles of To do 12 for off, on and disabled. The
  switch „Opisy” of the window of a rule and of a rule group is this switch (D-486 reads it by
  `aria-pressed`, as today). The kitchen-sink page shows the collapser folded and open and the switch
  off, on and disabled. Written first: the cases of both controls in
  `tests/view/shared-controls.test.mjs` (each state, as the guideline „Wspólna kontrolka w jednej
  postaci” asks). Walk in both layouts: the switch in the window of a rule; the collapser on the
  kitchen-sink page (the screens take it in Slices 9, 11, 12, 15 and 19).
- **Change:** `src/browser/view/controls/react-button.tsx` · `src/browser/view/controls/react-switch.tsx` ·
  `src/browser/view/rule-window.tsx` · `src/browser/styles.css` · `src/browser/tokens.css` ·
  `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:41-41` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-63` To do ·
  Foundation entries, rows 3, 4, 12, 13, 15, 20 and 22 · `foundations/decisions.md:11337-11353` D-486 ·
  `foundations/decisions.md:4796-4810` D-395 · `foundations/decisions.md:4388-4435` D-265 ·
  `foundations/invariants.md:35-44` browser-view-framework ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-765` Nothing scrolls to the side; Everything is done by touch ·
  `guidelines/styleguide-browser-view.md:1618-1699` The window of a rule and of a rule group ·
  `tests/view/shared-controls.test.mjs:1-343` the kinds of the button ·
  `tests/view/rule-panel-descriptions.test.mjs:75-130` the switch „Opisy” ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it makes two new shared controls with every state, which later slices build on (set by the orchestrator at the review of the plan)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/descriptions-game.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_framework.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 12, 15 and 22

### Slice 6 — the bar of tabs

- **Goal:** The bar of tabs is a shared control, `src/browser/view/controls/react-tab-bar.tsx`, which
  the switch of the login card and „Kronika” / „Teren” of the screen of a map run use (To do 8): the
  container of the class `tabs` keeps the tab buttons as its direct children; a tab may carry a
  counter under its name in `text-label`, or in `accent` when it invites the player to act; the bar
  stays at the top of the window while the content under it scrolls, on the background of the surface
  it stands on (`page`, on the login card `panel`); a bar whose tabs do not fit its width scrolls
  sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade 44 px wide and a
  chevron at each edge beyond which tabs remain (both a drawing that takes no click and no key), and
  the chosen tab scrolls into view by itself; under the system's setting for reduced motion the bar
  moves at once. The tabs are 52 px high on the login card and 46 px on the screen of a map run
  (48 px on the phone). The kitchen-sink page shows a tab with a counter and a bar that scrolls
  sideways. Written first: the cases in `tests/view/shared-controls.test.mjs` and, where the bar's
  markup changes them, in `tests/view/tabs-area.test.mjs`. Walk in both layouts: the login card and
  the screen of a map run (the bar at the top while the chronicle scrolls).
- **Change:** `src/browser/view/controls/react-tab-bar.tsx` · `src/browser/view/controls/react-button.tsx` ·
  `src/browser/view/account-card.tsx` · `src/browser/view/tabs-area.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/kitchen-sink/control-samples.tsx` ·
  `tests/view/shared-controls.test.mjs` · `tests/view/tabs-area.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:41-41` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:59-59` To do ·
  Foundation entries, rows 1, 7 and 20 · `foundations/decisions.md:4796-4810` D-395 ·
  `foundations/decisions.md:4388-4435` D-265 · `foundations/decisions.md:3194-3214` D-260 · `foundations/decisions.md:12351-12373` D-346 ·
  `foundations/invariants.md:35-44` browser-view-framework ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:355-365` the tab in States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:794-861` Main button, secondary action and tab ·
  `tests/view/shared-controls.test.mjs:225-343` the cases of the tab · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a new control with scrolling, sticking and motion that no test of the layout can see
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/login-card-focus.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_framework.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 5 · Foundation entries, rows 7 and 20

### Slice 7 — the screens Siedziba and Wiedza

- **Goal:** Siedziba and Wiedza stand in the new look (To do 4, 5 and 14): their screen title 24 px
  (`--font-size-title`); each section a card (`panel`, a 1 px frame in `divider`, radius 4 px,
  padding 20 px and gap 16 px on the computer, 14 px and 12 px on the phone); each section heading
  18 px (`--font-size-section`) in `text-strong` with a belt 4 px wide in `accent` at its left; the
  counter beside a section heading in `text-secondary`; the group headings of Wiedza („Czynności ·
  18”, „Przedmioty · {n}”, „Stworzenia · {n}”, „od poziomu {n}”) in `text-strong` at the body size
  with no belt and no card, their count in `text-secondary`; the side padding of buttons on Wiedza
  14 px. The classes of a card, of a section heading and of a group heading are shared classes in
  `src/browser/styles.css` with a class of the place whose cards stand 16 px and 16 px on the computer
  and 12 px and 10 px on the phone, which later slices set on the screen of a map run and the program;
  a section already inside a block on `panel` gets the heading alone. The layout is not rebuilt. The
  collapser of the trees of Wiedza is Slice 19's; the credits at the bottom of Siedziba are Slice 15's.
  Written first: the cases of the headings in `tests/view/headquarters-screen.test.mjs` and
  `tests/view/knowledge-screen.test.mjs`, whose quotations of the changed entries follow them. Walk
  both screens in both layouts.
- **Change:** `src/browser/view/headquarters.tsx` · `src/browser/headquarters.css` ·
  `src/browser/view/knowledge-screen.tsx` · `src/browser/knowledge-screen.css` ·
  `src/browser/styles.css` · `src/browser/tokens.css` · `tests/view/headquarters-screen.test.mjs` ·
  `tests/view/knowledge-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:36-37` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-56` To do ·
  Foundation entries, row 1 · `foundations/decisions.md:4916-4930` D-421 ·
  `foundations/decisions.md:5165-5179` D-43 ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/decisions.md:4856-4915` D-416 · `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:465-503` A stylesheet of its own ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1208-1287` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:2301-2404` The sections „Drużyna” and „Skrzynka” ·
  `tests/view/headquarters-screen.test.mjs:150-230` the screen's parts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it makes the shared classes of the card and of the headings that later slices build on (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

### Slice 8 — the sections of the screen Postać

- **Goal:** The sections of Postać stand in the new look: its screen title 24 px; „Wyposażenie” and
  „Umiejętności” as cards with section headings, the headings of the tiers „od poziomu {n}” as group
  headings (the one of a tier not reached stays in `text-secondary`), by the shared classes Slice 7
  made (card, section heading, group heading). The links, the buttons and the gear cells are Slice
  20's, and the folds of the tree rows Slice 19's: their „▸” and „▾” stand until it. Written first: the
  cases of the headings and cards in `tests/view/character-screen.test.mjs`, whose quotations of
  D-199 follow the changed entry. Walk the screen Postać in both layouts. The line ranges of *Read*
  are those of the files at 1c89aaae, the head of the branch, and are read as they stand, with no
  shift.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/character-screen.tsx` · `src/browser/view/character-gear.tsx` ·
  `src/browser/view/character-trees.tsx` · `src/browser/character-screen.css` ·
  `tests/view/character-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-49` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-56` To do ·
  Foundation entries, row 1 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1197-1243` Section headings, group headings and cards ·
  `guidelines/styleguide-browser-view.md:1525-1731` The screen Postać ·
  `tests/view/character-screen.test.mjs:820-1100` the frame, the trees and the headings ·
  `tests/view/character-screen.test.mjs:1117-1226` the tiers and the tiles ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7

### Slice 20 — the links and the buttons of the screen Postać

- **Goal:** The controls of Postać stand in the new look: „Wybierz mapę →” stays a link to `#/mapy` and
  takes the look of the main button at 52 px and 17 px (the variant of Slice 4), also on the phone;
  „Kup” of each branch is the action of a section; the link „← Siedziba” is 36 px (48 px on the phone); a
  value of a size that is no token yet is added to `src/browser/tokens.css` with the source of To do
  4. The cells of the gear pick are Slice 21's, and the folds of the tree rows Slice 19's. Written
  first: the cases in `tests/view/character-screen.test.mjs`, whose quotations of D-199 follow the
  changed entry. Walk the screen Postać in both layouts, a character in the camp and an open tree. The line ranges of *Read* are those of the files at 1c89aaae, the head of the
  branch, and are read as they stand, with no shift; the lines of a file Slice 8 changed are found by
  their names.
  Added by the orchestrator, from slice 4: „← Siedziba” stands in `text-secondary`, as an item of
  the menu bar that does not mark the place (`src/browser/character-screen.css:29-41`).
- **Change:** `src/browser/view/character-screen.tsx` · `src/browser/view/character-trees.tsx` ·
  `src/browser/character-screen.css` · `src/browser/tokens.css` · `tests/view/character-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-49` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:55-55` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:57-58` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:177-179` Questions carried to cycle ·
  Foundation entries, rows 6, 14 and 17 · `foundations/decisions.md:4981-5006` D-447 ·
  `foundations/invariants.md:236-247` content-identifiers ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:1090-1101` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1541-1569` The screen Postać, „← Siedziba” and „Wybierz mapę →” ·
  `guidelines/styleguide-browser-view.md:1705-1731` The screen Postać, the tiles and „Kup” ·
  `src/browser/view/controls/react-button.tsx:1-60` the kinds and variants of the button ·
  `src/browser/styles.css:460-520` the main button and a link that carries it ·
  `src/browser/styles.css:960-974` the larger main button ·
  `tests/view/character-screen.test.mjs:300-340` the quotations of D-199 ·
  `tests/view/character-screen.test.mjs:475-515` the two links ·
  `tests/view/character-screen.test.mjs:1117-1226` the tiers and the tiles ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Foundation entries, row 17

### Slice 21 — the cells of the gear pick

- **Goal:** The cells of the gear pick of the screen Postać have a padding of 8 px and 12 px with a
  radius of 6 px (To do 4), while the cells of the window of a rule keep their 7 px and 10 px. The
  sizes come from a class of the place whose rule stands in `src/browser/styles.css`, as the sizes of
  a place do (the control knows no screen, D-395), with the two values as tokens of
  `src/browser/tokens.css` with the source of To do 4. Written first: a case in
  `tests/view/character-gear-pick.test.mjs` that the cells of the pick stand in that place. Walk an
  open gear pick of a held and of an empty slot in both layouts. The line ranges of *Read* are those of
  the files at 1c89aaae, the head of the branch, and are read as they stand, with no shift; the lines
  of a file Slice 8 or Slice 20 changed are found by their names.
  Added by the orchestrator, from slice 8: at 1280 px each outer gear tile reaches 7.8 px into the
  padding of the card „Wyposażenie” (inside its frame; probe `reports/executor-8-gear-probe.js`). The
  task leaves the sizes of tiles to later tasks (To do 4, last item; To do 14): mend it only where that
  needs no new tile size, and otherwise name it in your report.
- **Change:** `src/browser/view/character-gear.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `tests/view/character-gear-pick.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-49` To do ·
  `foundations/decisions.md:4796-4810` D-395 ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1646-1687` The screen Postać, the pick under the tiles ·
  `src/browser/styles.css:326-350` the classes of a place ·
  `src/browser/styles.css:850-866` the pick cell ·
  `tests/view/character-gear-pick.test.mjs:1-200` the pick and its cells ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing case first ·
  `npm test -- tests/view/character-gear-pick.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Slice 20

### Slice 19 — the collapser at the tree rows of Postać and Wiedza

- **Goal:** Every tree row of the screen Postać and of the screen Wiedza folds by the collapser of
  Slice 5 at its start (To do 10 and 11), named by the tree's name, the whole row on `highlight` under
  the pointer and folding on a click or a touch, the keyboard stopping at the collapser alone, which
  says by `aria-expanded` whether the tree stands open; no „▸” or „▾” stays on either screen. The rest of
  the look of the two screens stands already (Slices 7, 8, 20 and 21). The line ranges of *Read* are those
  of the files at 1c89aaae and are read as they stand, with no shift; the lines of a file Slice 8 or
  Slice 20 changed are found by their names. Written first: the cases in
  `tests/view/character-screen.test.mjs` and `tests/view/knowledge-screen.test.mjs`, whose quotations
  of D-199 follow the changed entry. Walk the trees of both screens in both layouts, folded and open.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 20: after a tap on the phone a tree's row stood in a blue-teal
  fill, likely the browser's own tap highlight on the clickable row (not compared with the base);
  check it on the rows with the collapser.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/character-screen.css` ·
  `src/browser/view/knowledge-screen.tsx` · `src/browser/knowledge-screen.css` ·
  `tests/view/character-screen.test.mjs` · `tests/view/knowledge-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 12, 13 and 17 · `foundations/decisions.md:4856-4915` D-416 ·
  `foundations/invariants.md:236-247` content-identifiers ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:421-445` the collapser in States of shared controls ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1090-1101` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1444-1524` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:1525-1535` The screen Postać, its examples ·
  `guidelines/styleguide-browser-view.md:1688-1712` The screen Postać, the row of a tree ·
  `src/browser/view/controls/react-button.tsx:1-60` the kinds of the button ·
  `src/browser/styles.css:975-1030` the collapser and its row ·
  `tests/view/character-screen.test.mjs:957-1090` the folds and the rows of the trees ·
  `tests/view/knowledge-screen.test.mjs:74-92` the folds of the trees ·
  `tests/view/knowledge-screen.test.mjs:295-571` the trees ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Slice 8 · Slice 20 · Foundation entries, rows 12 and 17

### Slice 9 — the screen Mapy

- **Goal:** Mapy stands in the new look: the name of the map on its card 24 px; the region headers,
  the names of the parts of the map card („Żąda”, „Teren”, „Czyha”, „Leży tu”, „Odbiera”) and „Kto
  idzie” as section headings (18 px, `text-strong`, a belt in `accent`) by the shared class Slice 7
  made, with no card inside the card (a part on `panel` gets the heading alone), and the sections that
  stand outside a block as cards; „{n} rozwiązane” folds by the collapser of Slice 5 with its text and
  no belt and no section heading, the whole row on `highlight` and folding on a click; „Wejdź” at each
  character stays the main button; „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to”,
  are actions of a section; „Wejdź — wybierz postać” stays plain; the search field and the list
  „Program” are 40 px; the side padding of buttons 16 px. Written first: the cases in
  `tests/view/maps-screen.test.mjs` and `tests/view/map-catalog.test.mjs`, whose quotations of D-44
  and D-274 follow the changed entries. Walk Mapy in both layouts, a map picked, with a map solved.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/map-card.tsx` ·
  `src/browser/view/map-catalog.tsx` · `src/browser/maps-screen.css` ·
  `tests/view/maps-screen.test.mjs` · `tests/view/map-catalog.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:56-58` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 5, 6, 12 and 14 ·
  `foundations/invariants.md:236-247` content-identifiers ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1013-1207` The screen Mapy ·
  `tests/view/maps-screen.test.mjs:200-290` the catalog's fold ·
  `tests/view/maps-screen.test.mjs:1260-1360` the buttons at a character ·
  `tests/view/maps-screen.test.mjs:1560-1590` „Wejdź” of the kind main ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/view/hints-maps-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7

### Slice 10 — the screen of a map run and the end-of-run window

- **Goal:** The screen of a map run and its end-of-run window stand in the new look. In the header
  „Pauza” or „Wznów” is the main button, „Restart” a plain button, „Zakończ” destructive; the map name
  and the character's name take their new sizes; the side padding of buttons is 14 px; the pace
  buttons are 36 px with 13 px text; the filters of the chronicle are rounded pills with 12 px text and
  2 px above and below (48 px buttons on the phone). The end-of-run window stands on `panel` with its
  frame in `accent`, radius 12 px and the shadow `0 12px 40px rgba(0,0,0,.6)` as tokens, its title
  24 px, its section names as section headings with a card nowhere inside it (heading alone), „Koniec
  przejścia” as a group heading, „✕” as the „✕” of a block over the screen (40 px, no frame, no side
  padding), „Restart” plain, „Zakończ” destructive. Check in a real browser that the text of the menu
  bar above the window keeps 4,5:1 at the edge of the shadow (To do 3). `EndWindowView` in
  `src/browser/view/end-window.tsx` stands at about 185 of the 200 lines D-425 allows: where the change
  would pass the limit, first move a part of it into a component of its own with no change of
  behaviour. Written first: the cases in `tests/view/run-header.test.mjs` and
  `tests/view/end-window.test.mjs`, whose quotations of D-44 and D-311 follow the changed entries. Walk
  a map run and its end in both layouts.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/run-header.tsx` · `src/browser/view/end-window.tsx` ·
  `src/browser/view/tabs-area.tsx` · `src/browser/run-screen.css` · `src/browser/tokens.css` ·
  `tests/view/run-header.test.mjs` · `tests/view/end-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:38-38` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:47-49` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-58` To do ·
  Foundation entries, rows 5, 6 and 18 · `foundations/decisions.md:12506-12533` D-370 ·
  `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:2405-2543` The chronicle of a map run; The end-of-run window ·
  `src/browser/run-screen.css:25-200` the screen, the tabs and the chronicle ·
  `src/browser/run-screen.css:220-600` the header and the end-of-run window ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/end-window.test.mjs` ·
  `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 6 · Slice 7 · Foundation entries, rows 5, 6 and 18

### Slice 11 — the program editor: rule groups and the levels of its buttons

- **Goal:** In the program editor (on Programy and on the screen of a map run) „+ reguła” and „+ dodaj
  grupę” are actions of a section and „Zapisz w programie” is the main button; the program's title and
  the copy's heading are 24 px; the editor's blocks take the cards of the place of a map run (16 px and
  16 px, 12 px and 10 px on the phone) and its controls the dense sizes of Slice 4 (small buttons,
  select list 36 px, side padding 14 px). A rule group folds by the collapser of Slice 5, which stands
  first in its header, before the handle, in both layouts; only it folds the group — a click elsewhere
  on the header opens what it opens today — its own field of 48 × 48 px holds its touch target on the
  phone, and the whole header keeps `highlight` under the pointer; no „▸” or „▾” stays. Written first:
  the cases in `tests/view/rule-editor.test.mjs`, whose quotations of D-44 and D-298 follow the
  changed entries. Walk Programy and a map run's program in both layouts, a group folded and open.
  Added by the orchestrator, from slice 5: the comment at `src/browser/program-panel.css:622` still
  says the switch „Opisy” is a shared button selected in its group while on; and a collapser on a
  screen is `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`
  that carries the click, the group header asking `ownTouchField` and no `collapser-row`.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/program-panel.tsx` ·
  `src/browser/program-panel.css` · `tests/view/rule-editor.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-50` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:58-58` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 5, 6, 12 and 14 · `foundations/decisions.md:10671-10709` D-296 ·
  `foundations/decisions.md:10623-10650` D-294 · `foundations/decisions.md:10383-10573` D-288 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1492-1617` Program editor ·
  `tests/view/rule-editor.test.mjs:360-480` the header of a group ·
  `tests/view/rule-editor.test.mjs:760-800` folding ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/group-arrows.test.mjs` · `npm test -- tests/view/hints-program-panel.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Foundation entries, rows 6 and 12

### Slice 12 — the section „Plan wyprawy”

- **Goal:** The row of „Plan wyprawy” on Programy starts with the collapser of Slice 5, then a belt in
  `accent` and the section heading (18 px, `text-strong`), then its line of icons while folded; the
  whole row folds or unfolds on a click or a touch and takes `highlight` under the pointer, and the
  keyboard stops at the collapser; „Zabierz” and „Wynieś” are group headings; the section, which
  lies inside the program's block on `panel`, gets a heading alone with no card of its own (To do 5;
  changed by the orchestrator at slice 2's report); its select lists are 36 px. `TripPlanView` in
  `src/browser/view/trip-plan.tsx` stands at about 199 of the 200 lines D-425 allows: first move the
  folded line into a component of its own with no change of behaviour. Written first: the cases in
  `tests/view/trip-plan.test.mjs` and `tests/view/program-panel.test.mjs`, whose quotations of D-44
  and D-180 follow the changed entries. Walk Programy in both layouts, the section folded, open and
  empty.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
- **Change:** `src/browser/view/trip-plan.tsx` · `src/browser/program-panel.css` ·
  `tests/view/trip-plan.test.mjs` · `tests/view/program-panel.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:56-56` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 5, 12 and 21 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-765` Scrolling; touch ·
  `guidelines/styleguide-browser-view.md:909-920` Focus does not fall to the page ·
  `tests/view/program-panel.test.mjs:220-320` the section ·
  `tests/view/program-panel.test.mjs:1400-1420` the quotation of D-44 ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/trip-plan.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/trip.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, rows 12 and 21

### Slice 22 — the areas of the screen of a map run and of the screen Programy stand as cards

- **Goal:** The areas of the screen of a map run (world, program and tabs) and of the screen Programy
  (the list of programs and the program panel) stand as cards (To do 1 and 5: `panel`, a 1 px frame in
  `divider`, radius 4 px, padding 16 px and gap 16 px on the computer, 12 px and 10 px on the phone), by
  the shared classes `.card`, `.card-stack` and `.dense-place` of `src/browser/styles.css`; no card
  stands inside another, so a section inside one of them keeps its heading alone; the layout is not
  rebuilt. Added by the orchestrator at slice 10's report, which no slice held. The ranges below are at
  21a1a0bc. Written first: a case in `tests/view/run-screen.test.mjs` and in
  `tests/view/program-list.test.mjs` asserting the classes of the areas. Walk both screens in both
  layouts; the bar of tabs still stays at the top of the window while the chronicle scrolls.
  Added by the orchestrator, from slice 11: on the screen of a map run `.run-program` is the parent of the program panel, so `.dense-place` must stand on that area or above it; on Programy the panel element is the area and carries `dense-place` already; the list of programs needs it too.
- **Change:** `src/browser/view/run-screen.tsx` · `src/browser/view/programs-entry.ts` ·
  `src/browser/run-screen.css` · `src/browser/programs-screen.css` ·
  `tests/view/run-screen.test.mjs` · `tests/view/program-list.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:36-37` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-56` To do ·
  Foundation entries, row 1 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1197-1243` Section headings, group headings and cards ·
  `tests/view/run-screen.test.mjs:140-320` the areas of the screen ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — set by the orchestrator, as for the other screens
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/program-list.test.mjs` ·
  `npm test -- tests/view/tabs-area.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10 · Slice 12

### Slice 13 — the buttons of a sign, the „Usuń” of a rule row and the headings of the pick

- **Goal:** In the editor and in the window of a rule and of a rule group, every button of a sign alone
  — „↑”, „↓”, „✕” of the rule rows and group headers, of the window, and „↑”, „↓” of „Planu wyprawy” —
  is a square of 32 × 32 px (48 × 48 px on the phone), by the variant of Slice 4; the „✕” of a hint is
  the „✕” of a block over the screen (40 px, no frame, no side padding); „Usuń” of a rule row is a
  small button 32 px high, no longer stretched to the height of what stands beside it, and „Usuń” and
  „Usuń z regułami” at the bottom of the window are small; the headings of the sections of the pick
  stand as group headings. Slice 11 left „↑”, „↓”, „✕” of the rows and headers as they were and the
  „Usuń” of a row stretched to 40 px for this slice. The controls of the field „Warunek”, the „↑”
  and „↓” of an open condition among them, are Slice 23's. A pick cell with 7 px and 10 px and a
  radius of 6 px and a number field with 6 px and 10 px and no height of its own stand in the shared
  styles already; the walk checks them. No role and no behaviour changes. Where a test asserts the
  old classes or text, its case changes with it. Walk the rows and headers of a program, „Plan
  wyprawy”, the window of a rule and of a group and a hint in both layouts. The line ranges of *Read*
  are those of the files at 38e4d291 and are read as they stand, with no shift; the lines of a file
  Slice 12 or Slice 22 changed are found by their names.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/rule-window.tsx` ·
  `src/browser/view/trip-plan.tsx` · `src/browser/view/rule-pick.tsx` ·
  `src/browser/view/controls/react-hint.tsx` · `src/browser/program-panel.css`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:48-54` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:1864-1947` The window of a rule and of a rule group, its place and look ·
  `guidelines/styleguide-browser-view.md:2041-2050` Hints of the tutorial, the frame and its „✕” ·
  `src/browser/program-panel.css:492-565` the controls of the list ·
  `src/browser/program-panel.css:567-743` the window ·
  `src/browser/program-panel.css:901-1074` the phone layout ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/rule-panel-descriptions.test.mjs` · `npm test -- tests/view/hint-frame.test.mjs` ·
  `npm test -- tests/view/trip-plan.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Slice 12

### Slice 23 — the controls of the field „Warunek”

- **Goal:** In the field „Warunek” of the window of a rule and of a rule group the controls have the
  sizes of To do 4: „↑” and „↓” of an open condition are squares of 32 × 32 px (48 × 48 px on the
  phone); „+ warunek”, „+ nawias”, „W nawias”, „Usuń warunek” and „Usuń nawias” are small buttons 32 px
  with 13 px text; „wszystkie / którykolwiek” is a rounded pill with 12 px text, 3 px above and below
  and 10 px at the sides (48 px on the phone), these by the variants of Slice 4; a row of a condition
  has 6 px above and below and 8 px at the sides, by a class whose rule stands in
  `src/browser/styles.css`, with the values as tokens with the source of To do 4, and the word of the
  connective, „i” or „lub”, stays level with the first line of its row. No role and no behaviour
  changes. Written first: the cases of `tests/view/condition-window.test.mjs` that assert the classes
  of these buttons. Walk the window of a rule and of a group with a condition of several and a bracket,
  in both layouts. The line ranges of *Read* are those of the files at 38e4d291 and are read as they
  stand, with no shift; the lines of a file Slice 12, 22 or 13 changed are found by their names.
- **Change:** `src/browser/view/condition-field.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/program-panel.css` · `tests/view/condition-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:48-54` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:865-883` D-425 ·
  `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:825-911` Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1948-2006` The window of a rule and of a rule group, the field „Warunek” ·
  `src/browser/styles.css:866-875` the class of a place of pick cells, as an example ·
  `src/browser/styles.css:930-995` the variants of the button ·
  `src/browser/styles.css:1180-1245` the phone layout of the variants ·
  `src/browser/program-panel.css:744-900` the condition ·
  `src/browser/program-panel.css:901-1074` the phone layout ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/condition-window.test.mjs` · `npm test -- tests/view/condition-edits.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

### Slice 24 — the value buttons of the fields in the window of a rule are small

- **Goal:** The value buttons of the fields in the window of a rule and of a rule group
  (`src/browser/view/rule-panel.tsx`, the buttons „Czynność: Zbierz …” and their kind) are the small
  button of the shared button (32 px high, 13 px text, 10 px at the sides; 48 px high on the phone), as
  To do 4 and the styleguide give the window; they are plain 40 px buttons now. Added by the orchestrator
  at slice 13's report. The ranges below are at ee07909b. No role and no behaviour changes. Written first:
  a case in `tests/view/rule-window.test.mjs` asserting the variant of those buttons. Walk the window of a
  rule in both layouts.
- **Change:** `src/browser/view/rule-panel.tsx` · `tests/view/rule-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-49` To do ·
  Foundation entries, row 5 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — set by the orchestrator
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing case first ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/condition-window.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13 · Slice 23

### Slice 14 — the login card, the list of accounts and the waiting screens

- **Goal:** The login card in each state, the list of accounts and the waiting screens stand in the new
  look at the sizes of Siedziba: the login card and each section of the list of accounts as a card; the
  card's form heading and „Panel właściciela” as screen titles, 24 px in `text-strong`, with no belt;
  fields and buttons 40 px with 16 px sides; labels, sentences and secondary actions in the new text
  sizes, the secondary actions with their look unchanged. The layout is not rebuilt. Written first
  where a case changes: `tests/view/accounts-screen.test.mjs`. Walk the login card in each state, the
  waiting screens and the list of accounts (an account with the owner role) in both layouts.
  Added by the orchestrator, from slice 1: the kitchen-sink page shows a sample of a section card
  with its heading and of a group heading, drawn with the shared classes slice 7 makes, as the
  styleguide's rule „The kitchen-sink page” now says.
  Added by the orchestrator, from slice 7: the shared classes in `src/browser/styles.css` are `.card`,
  `.card-stack` (sets the gap alone, the place sets `display`), `.dense-place` (16/16 px, 12/10 px on
  the phone; on the box of the cards or a box above it), `.section-heading`, `.group-heading` and
  `.group-heading-count`; a section already inside a block on `panel` takes `.section-heading` alone.
  Added by the orchestrator, from slice 9: the kitchen-sink sample „Przycisk oceny” (`src/browser/kitchen-sink/control-samples.tsx:519`) still draws the judging button plain; on Mapy it is an action of a section now.
- **Change:** `src/browser/view/account-card.tsx` · `src/browser/account-card.css` ·
  `src/browser/view/accounts-screen.tsx` · `src/browser/accounts-screen.css` ·
  `src/browser/waiting-screen.css` · `tests/view/accounts-screen.test.mjs` · `src/browser/kitchen-sink/control-samples.tsx`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:50-50` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:56-56` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:65-65` To do ·
  Foundation entries, rows 1 and 19 · `foundations/decisions.md:3239-3289` D-262 ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:2544-2595` The list of accounts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/accounts-screen.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/view/login-card-focus.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Slice 7

### Slice 15 — the section of credits behind a collapser

- **Goal:** The section of credits on the login card and at the bottom of Siedziba is a row of the
  collapser of Slice 5 followed by „Autorzy grafiki” in `text-secondary` at 13 px, with no belt, no
  section heading and no card; what the collapser unfolds is the section. It stands folded at each
  building; the whole row folds on a click and takes `highlight` under the pointer. The list of credits
  stays in the document and is hidden while folded, so every credit is there as before. No `details`
  element remains. Written first: the reading of `tests/invariants/test_icon_credits.py`, whose
  `<details>` becomes the collapser's section (the reason: To do 11 and Foundation entries, row 12), and
  the cases of `tests/view/icons.test.mjs`, `tests/view/account-screen.test.mjs` and
  `tests/view/headquarters-screen.test.mjs`, whose quotations of D-27 and D-44 follow the changed
  entries. Walk both places in both layouts.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 7: the space above „Autorzy grafiki” on Siedziba grew from 16
  to 32 px, since the gap of the cards no longer collapses with the `margin-top` of
  `.headquarters details` (`src/browser/credits.css:13-14`).
- **Change:** `src/browser/view/credits-section.tsx` · `src/browser/credits.css` ·
  `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs` ·
  `tests/view/account-screen.test.mjs` · `tests/view/headquarters-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:62-62` To do ·
  Foundation entries, rows 5, 12 and 16 · `foundations/invariants.md:319-342` icon-file-content; icon-credits ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:465-503` A stylesheet of its own ·
  `guidelines/styleguide-browser-view.md:689-765` Scrolling; touch ·
  `tests/view/account-screen.test.mjs:2875-2895` the quotation of D-44 ·
  `tests/view/account-screen.test.mjs:5540-5600` the credits after signing in ·
  `tests/view/account-screen.test.mjs:5880-5920` the credits on the card ·
  `tests/view/account-screen.test.mjs:6175-6230` the credits through the card's states ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/icons.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  ruff check and ruff format check of the changed Python file with `.runs/quality-venv` where it exists ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Foundation entries, rows 12 and 16

### Slice 16 — the browser-module guidelines name the new kinds and controls

- **Goal:** In `guidelines/coding-browser-module.md` the example „Kontrolki i ich aktualizacja”, from
  the sentence „Rodzaj przycisku ustawia `kind`” to the list of shared controls, describes the kinds of
  the button and the shared controls after this change — the action of a section and the collapser
  among the kinds, the switch of a setting and the bar of tabs among the controls, the variants of size
  — with the names the code gives them (To do 18). Follow the method files named in *Read*. Read the
  names from the code: the button in `src/browser/view/controls/react-button.tsx`, and the two controls
  Slices 5 and 6 made beside it, the switch of a setting in `react-switch.tsx` and the bar of tabs in
  `react-tab-bar.tsx` of the same directory. No walk: no screen changes.
- **Change:** `guidelines/coding-browser-module.md`
- **Read:** `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/coding/template.md` ·
  `docs/task-cycles/wyglad-wspolny/task.md:77-77` To do ·
  Foundation entries, rows 5, 12, 15 and 22 ·
  `src/browser/view/controls/react-button.tsx`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 5 · Slice 6 · Slice 13 · Slice 23

### Slice 18 — the buttons that send a form of a game screen

- **Goal:** The buttons that send a form of a game screen are main buttons (To do 7, „formularze ekranów
  gry”): „Załóż” of the open „+ postać” tile of Siedziba, whose field and „Załóż” with Enter and „Anuluj”
  are its form, and „Zapisz” of each name field of a program — the rename of the list of programs, and
  „Zmień nazwę” and „Zapisz jako nowy program” of the program panel. Each takes the kind `main` of the
  shared button, since none of them stands in a `form` element and their markup stays; „Zapisz” of the
  question „Zapisać, odrzucić, wrócić?” stays plain, a question and no form. The styleguide's rule „Main
  button, secondary action and tab” names these forms where it says „formularze ekranów gry”. Written
  first: a case in `tests/view/headquarters-screen.test.mjs` and `tests/view/program-list.test.mjs`
  asserting the kind. Walk both places in both layouts.
  Added by the orchestrator, from slice 7: the comment at `src/browser/view/camp.tsx:2` still says the
  band lies over the screen's panel, which Siedziba no longer has; and the styleguide's rule „A
  stylesheet of its own for each screen and each shared part” names what `src/browser/styles.css`
  holds without the card and the headings, which it holds now.
  Added by the orchestrator, from slice 8: `guidelines/styleguide-browser-view.md` in the rule „The
  screen Postać” still says the screen has two areas each in a `screen-area` block; the left one is
  now a column of two cards with no block of its own.
  Added by the orchestrator, from slice 21: `guidelines/styleguide-browser-view.md:1682-1683` gives line counts of pick cells at 360 px that do not hold (they did not hold before slice 21 either).
  Added by the orchestrator, from slice 23: `guidelines/styleguide-browser-view.md` at its lines about the window of a rule (before slice 23, lines 1971 and 1981) calls „+ warunek”, „+ nawias”, „Usuń warunek”, „Usuń nawias” plain or destructive shared buttons; they are small buttons now, „↑” and „↓” of an open condition are squares and the two halves of „wszystkie / którykolwiek” are pills (Slice 4's variants).
  Find each rule of the styleguide named above by its heading ("A stylesheet of its own for each screen
  and each shared part", "The screen Postać", "The window of a rule and of a rule group", and the sentence
  on the line counts of the pick cells of a piece), read it whole before you change it, and change only
  the sentences that state what the code no longer does; the line numbers above were true when each
  note was written and have moved.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/program-list.tsx` ·
  `src/browser/view/program-panel.tsx` · `guidelines/styleguide-browser-view.md` · `src/browser/view/camp.tsx` ·
  `tests/view/headquarters-screen.test.mjs` · `tests/view/program-list.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:58-58` To do ·
  Foundation entries, row 6 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:794-887` Main button, secondary action and tab ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/program-list.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 4

### Slice 17 — every screen and state in the new look, and no broken quotation

- **Goal:** Every screen and state of the game, in the computer layout (1280 × 720) and the phone
  layout (360 px with touch) — Siedziba, Postać, Mapy, Programy, Wiedza, a map run, its end-of-run
  window, the login card in each state, the list of accounts, the waiting screens, the open menu
  „Konto”, a hint, the window of a rule — shows no element in the old look (the acceptance criterion:
  no main button with no fill, no small „▸”, no fuchsia frame of a hint, no grey section heading at the
  size of a caption, nothing without the new look); the kitchen-sink page shows every shared control in
  each state or the reason it does not apply, and every role (To do 15). A fault found is fixed here and
  named in the report with its screen; a fault whose fix lies outside the files of *Change* is reported
  to the orchestrator. The quotations of D-44 in the two test files of *Change*, and any other
  quotation the foundation check still reports, follow the changed entries, so that
  `python -B .the-way/elements/common/foundation_check.py` reports nothing.
  Added by the orchestrator, from slice 4: at 360 px check `span.now-text.warning` on the screen of
  a map run and `span.maps-catalog-state` „Otwarta” on Mapy, whose content stood wider than its box.
  Added by the orchestrator, from slice 20: after a reload and a move to `#/postac/1` by address a light
  frame stood round the whole screen, likely the focus ring of the screen's element; check whether
  it comes from this change.
- **Change:** `tests/view/end-question.test.mjs` · `tests/view/program-list.test.mjs` ·
  `src/browser/styles.css`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:65-66` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:79-81` Acceptance criteria ·
  Foundation entries, rows 3-6 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources; application-build-kitchen-sink ·
  `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:583-617` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it judges the whole view against the settled look, across every part the slices touched
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/end-question.test.mjs` · `npm test -- tests/view/program-list.test.mjs` ·
  `npm test -- tests/view/shared-controls.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `python -B .the-way/elements/common/foundation_check.py` (nothing reported) ·
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 16

### Slice 25 — two faults the final walk found, mended

- **Goal:** Two faults that slice 17's walk found in files no earlier slice held are mended. (A) On the
  screen of a map run at 360 px the sentence in the row „Potem” (`span.now-text.warning`) is cut with an
  ellipsis („… postać sta…”) since the larger text no longer fits one line: in the phone block of
  `src/browser/run-screen.css` the text of `.next-row .now-text` wraps (`white-space: normal`), as that of
  `.now-row .now-text` does, with no change of the row's other rules; a case of
  `tests/view/run-screen.test.mjs` reads that declared value. (B) On the kitchen-sink page the sample „Dwie
  podpowiedzi w jednym stosie” is 140 px high in a sample box that ends 8 px higher, so its second hint
  reaches over the caption: the sample box of the two stacked hints is made tall enough, in
  `src/browser/kitchen-sink/kitchen-sink.css`, so that nothing overlaps its caption. Added by the
  orchestrator at slice 17's report; the ranges below are at 027d4f5b. Walk the screen of a map run at 360 px
  with touch (a row „Potem” whose sentence is the longest: „żadna reguła nie pasuje — postać stanie …”) and
  the kitchen-sink page at 1280 px.
- **Change:** `src/browser/run-screen.css` · `src/browser/kitchen-sink/kitchen-sink.css` ·
  `tests/view/run-screen.test.mjs`
- **Read:** `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:683-724` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:800-825` Nothing scrolls to the side ·
  `src/browser/run-screen.css:600-720` the rows „Teraz” and „Potem” ·
  `tests/view/run-screen.test.mjs:900-960` the rows „Teraz” and „Potem” ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — set by the orchestrator
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing case first ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1 (palette, roles, sizes, cards, radii, shadows, collapser and tabs values) | Slices 3 (colours, text sizes, radii of blocks), 4 (buttons, fields), 5 (collapser), 6 (tabs), 7 (cards, belt), 10 (end-of-run window), 13 (fields and cells), 23 (the field „Warunek”) |
| To do 2 (the two values raised to the threshold) | Slices 1 (source kind), 3 |
| To do 3 (no `hint` and `window-frame`; blocks over the screen) | Slices 3, 10 |
| To do 4 (text and control sizes, phone, sign buttons) | Slices 3, 4, 5, 6, 8, 9, 10, 11, 13, 14, 20, 21, 23 |
| To do 5 (section headings, group headings, cards) | Slices 7, 8, 9, 10, 12, 14, 15 |
| To do 6 (three levels, disabled, destructive) | Slice 4 |
| To do 7 (which button takes which level) | Slices 9, 10, 11, 18, 20 (submit buttons by Slice 4) |
| To do 8 (tabs) | Slices 4, 6 |
| To do 9 (menu bar) | Slice 4 |
| To do 10 (collapser) | Slice 5 |
| To do 11 (collapser at every fold) | Slices 9, 11, 12, 15, 19 |
| To do 12 (switch of a setting) | Slice 5 |
| To do 13 (`selected` and `accent`) | Slices 4, 17 |
| To do 14 (every screen and state, no layout rebuilt) | Slices 7-15, 17, 19-21, 23 |
| To do 15 (kitchen-sink page) | Slices 3, 4, 5, 6, 17 |
| To do 16 (styleguide) | Slices 1, 2 |
| To do 17 (entries and their tests) | Foundation entries, rows 1-23; Slices 3, 4, 5, 8, 9, 10, 11, 12, 15, 19, 20 |
| To do 18 (browser-module guidelines) | Slice 16 |
| Acceptance criterion (no element in the old look) | Slice 17 |
| Projected entries written in full: D-277, D-261, D-298, the collapser decision, the three terms | Foundation entries, rows 8, 10, 11, 12-15 |
| Projected entries written in part: accent, D-39, D-40, D-42, D-44, D-274, D-276, D-279, D-27, D-199, D-311, D-275, D-396, D-180, shared controls, design-token-contrast | Foundation entries, rows 1-7, 9, 16-23 |
| Settlements row 1 | Foundation entries, row 24 |
| Settlements row 2 | Foundation entries, row 25 |
| Settlements row 3 | Foundation entries, row 26 |
| Settlements row 4 | Foundation entries, row 27 |
| Settlements row 5 | Foundation entries, row 28 |
| Settlements row 6 | Foundation entries, row 29 |
| Settlements row 7 | Foundation entries, row 30 |
| Settlements row 8 | Foundation entries, row 31 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „styleguide by ranges”: each slice reads the rules of the styleguide it needs by ranges of lines, found by their headings where an earlier slice moved them; the styleguide whole with `guidelines/testing.md` passes the limit of one agent before any code | the whole styleguide in each slice | a rule outside the ranges is missed until the review of the whole change |
| „quoted passages”: the writer of the foundation step keeps word for word each passage a test quotes whose meaning does not change, and adds new meaning as new sentences | rewording entries freely | many test files carry broken quotations that slices must move |
| The text sizes keep today's token names and take new values (label and detail 13, body 15, heading, map title and game title 17, map card title 24), with new `--font-size-section` 18 and `--font-size-title` 24 | five new tokens by the names of the mockups, renaming every stylesheet | two tokens of equal value stay; a later rename is mechanical |
| Sizes by place are variants and classes of the shared controls whose rules stand in `src/browser/styles.css` | custom properties set by each screen's stylesheet; sizes written per screen on the controls | a place missing its class keeps 40 px; adding it is one line |
| The main button under the pointer underlines its text, pressed it also draws a frame inside the fill in `on-accent` (To do 6, agent's choice, to be named in the request) | `text-strong` as a fill or a frame, a role outside its meaning | a change of one style rule |
| An unchosen tab's text stands in `text-secondary`, as the *Rationale* of the projected D-276 says | `text-label`, which D-40 no longer gives to names of sections | a change of one style rule |
| The chevron of the collapser is an SVG drawn by the shared control in the colour of its text | an icon file in `assets/icons/` (a trust boundary, with a credit) | redrawing in one component |
| The switch of a setting and the bar of tabs are new controls in files of their own | kinds of `ReactButton` | a move of code inside `controls/` |
| The list of credits stays in the document, hidden while folded | the list drawn only while open, which empties the static markup the invariant icon-credits reads | one condition in one component |
| The heading of a form on the login card and the name of a map on its card are titles at 24 px; the card heading has no belt | section headings with a belt, outside the closed list of To do 5 | a class on two headings |
| „Zabierz”, „Wynieś”, the headings of the tiers on Postać and of the sections of a pick are group headings; „sprawdzane od góry” stays a note | section headings with a belt, a new use of `accent` | a class per heading |
| The styleguide is written first (Slices 1 and 2), so each code slice reads the rules it follows | each code slice writing its own rules, many slices changing one large document | a rule that the code proves wrong is corrected by the slice that finds it, with a reviewer's note |
| Quotations of D-44 in test files no slice changes, and the walk of every screen, are a last slice | spreading them over unrelated slices | a slice more |
