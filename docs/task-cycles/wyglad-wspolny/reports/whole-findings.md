# Findings of the review of the whole change

In the reviewer's words, cut from `reports/review-whole-report.md`: the blocking finding first, then the Minor findings of the review of the whole change within the task, which are fixed in the same fix.

### Important

**I-1. `tests/view/rule-editor.test.mjs:911` fails at the head: it still expects „Zapisz” of the
program panel's name field to be plain.**

- Place: `tests/view/rule-editor.test.mjs:937-950`, the second `assert.deepEqual` of the case „the
  panel of a map run draws „Zapisz w programie” as the main button, the buttons of its head small and
  the list „Program:” lower, as a dense place”; it expects `"button small"` for „Zapisz” after
  „Zmień nazwę”. The product code draws it as `kind="main" variant="small"`
  (`src/browser/view/program-panel.tsx:674-679`), so the class is `button main small`.
- What is wrong: slice 11 (`38e4d291`) wrote this case while „Zapisz” was plain (its report:
  „The name field's „Zapisz” is small and stays plain; Slice 18 makes it main”). Slice 18 (`1ff57966`)
  made it the main button, as To do 7 („formularze ekranów gry”), D-274 („the button that sends a form,
  one to a form”) and the styleguide rule „Main button, secondary action and tab” (lines 938-944) now
  say, and updated `program-panel.test.mjs` and `program-list.test.mjs`, but not this case. Slice 18's
  *Checks* named neither `rule-editor.test.mjs`, nor did any later slice run it.
- Why it matters: the one command `npm test` fails at this head, so CI, the check required before the
  merge, is red; and the case now asserts the opposite of the settled level of the button, so as it
  stands it would fail a correct product and pass a regression to the plain look.
- Evidence: `node scripts/test-node-file.mjs tests/view/rule-editor.test.mjs` in a worktree of
  `f33d8fb1` after `node scripts/build.mjs` — exit 1, 91 pass, 1 fail: `Error: expected ["button
  destructive small","button small","button destructive small","button small"], got ["button
  destructive small","button small","button destructive small","button main small"]`. Kept in
  `docs/task-cycles/wyglad-wspolny/reports/review-whole-rule-editor-failure.txt`. Every other file of
  `tests/view/` (111 files) passes at the head (`reports/review-whole-focused-runs.txt`).
- Fix: the expected class of „Zapisz” becomes `"button main small"`, with D-274 as the cause of the
  changed expectation (rule „Changing an existing test” of `guidelines/testing.md`); the case's name
  may say that „Zapisz” of the name field is the small main button.
- Slice: spans slices 11 (`38e4d291`, the case) and 18 (`1ff57966`, the change that turned it stale).
- Contradiction: no

### Minor (each within the task)

**M-1. `guidelines/coding-browser-module.md:338-357` (slice 16, `634b6a1a`) names the controls in words
the rest of the guidelines do not use, two of them wrong.** The example „Kontrolki i ich aktualizacja”
now says „`tab` (karta w pasku kart)” and „`ReactTabBar` to pasek kart”, where the base said
„zakładka” and the styleguide and D-276 say „zakładka” and „pasek zakładek”; in this same change
„karta” became the card of a section (`.card`, rule „Section headings, group headings and cards”), so
a reader can take the bar of tabs for a bar of cards. „`tile` (kwadratowy przycisk slotu przekładni)”
calls the gear „przekładnia” (a gearbox); the game's word is „wyposażenie” (D-461). „`ReactSwitch` …
którego ścieżka wypełnia się kolorem `accent`” calls the track „ścieżka”, where the styleguide, D-40 and
the task say „tor”. Within To do 18. Suggested words: „zakładka w pasku zakładek”, „pasek zakładek”,
„kwadratowy przycisk miejsca wyposażenia”, „którego tor wypełnia się `accent`”.

**M-2. Source comments of `src/browser/tokens.css` that the new palette made false (slice 3,
`2a2a62da`).** The values are kept by the task (To do 1, item 5), but their comments still give the
contrast of the old palette and an old fact: `--safe-zone` (line 54) says „the grey of descriptions,
the value text-secondary holds”, which is false since `--text-secondary` is `#b8a996`, and „kept at
6.76:1” against `panel` and „7.59:1” for `scale-marker`; `--chill-zone` (line 53) „kept at 6.55:1” and
„7.35:1”, and „the blue the source of rule-running names”, a source `--rule-running` no longer gives;
`--satiety-fill` (line 52) „kept at 6.26:1” against `highlight`; `--warming-frame` (line 56) „12.24:1
against panel”. The task's own *Context* gives the new ratios (satiety 6.59:1 on `highlight`,
`scale-marker` 7.02:1, 7.24:1 and 6.57:1), so these comments now state numbers no value has. The
invariant `design-token-sources` checks only that a source stands (rule „Every value with its source”:
„Test sprawdza, że wpis jest, nie czy jest prawdziwy; prawdziwość ocenia przegląd”), so only a review
can see it. Fix: the ratios computed for the new values and the false clauses dropped.

**M-3. The count in a region header of Mapy stands in `text-strong`, beside the rule that a counter
beside a section heading stands in `text-secondary` (slice 9, `73ecd2c2`).** In „Dokąd” and „Postęp”
the header „{region} · {m} z {n}” is one text in `.section-heading` (`src/browser/view/map-catalog.tsx`,
`DokadGroup`, `PostepGroup`), while the count of „Co daje” beside the same heading was set in
`text-secondary` (`src/browser/maps-screen.css`, `.maps-catalog-group-count`). To do 5 and the rule
„Section headings, group headings and cards” (styleguide line 1223-1224) put a counter beside a section
heading in `text-secondary`. The executor named it a choice, since the split needs
`catalog-lines.ts`, outside its *Change*. The effect is small: one count of one view reads as strong
as the region's name, and the views of one catalog differ.

**M-4. Two sentences of D-40 that the compression to 600 words changed in meaning (foundation step,
`0127dd4f`).** I compared the written D-40 with the task's *Decisions in play* and the base. The
meaning of the parts the task changes is kept (`selected` for a value chosen in a setting; five
backgrounds; the switch's roles, its „though …” clauses moved to *Rationale* as „Accepted with it”;
the block over the screen on `panel` framed in `accent`; „for dates” in the *Rationale*). Two
sentences lost meaning:
(a) the base's „and so do the icons of the drawing of the map, on `tile-revealed`, and so does the
icon on each plaque of a discovery in the scene” now reads „so do the icons of the drawing of the map,
on `tile-revealed`, as on each plaque of a discovery” (`foundations/decisions.md`, D-40, second
paragraph) — it no longer says that the icon of a discovery's plaque stands in `text-strong`, and it
reads as if the map's icons stood on the plaque; the task does not change that sentence;
(b) „framed in `accent` at 3:1 or more (D-42)” dropped the projected „against what they touch”, and the
new D-42 names no 3:1 pair for such a frame (it holds `accent` at 4.5:1 on `page`, `panel` and
`highlight`), so the reader does not learn against what the 3:1 is counted.
The code draws both as before, and no test quotes them; a later writer reading D-40 may take (a) as
permission to draw the plaque's icon otherwise. Fix in the return step: the base clause on the plaque
restored and „against what it touches” added, which fits the limit by dropping one example elsewhere.

**M-5. D-40's *Verification* no longer names the tests that hold the block over the screen (foundation
step, `0127dd4f`).** The base named „the block of a hint … through the real stylesheet” and „the window
of a rule framed … and casting no shadow, through the real stylesheet”; the written entry dropped them
and keeps examples only, while slice 3 kept both tests with D-40 quotations
(`tests/view/shared-controls.test.mjs`, case „a hint is drawn on the background panel with its text
in text and its frame in accent”; `tests/view/rule-window.test.mjs`, the window's frame). Not WAY-419:
the binding part has a pair of examples and the tests stand; the entry just does not lead a reader to
them. Fix in the return step: the two tests named again with `panel` and `accent`.
