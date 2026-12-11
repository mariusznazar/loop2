FAIL f33d8fb1c5bf38f29609e2de9a0294c5034a4f15

# Review of the whole change — wyglad-wspolny

Range `a2d43a64288b79db883d339a860719c4d3988796..f33d8fb1c5bf38f29609e2de9a0294c5034a4f15`, branch
`task/wyglad-wspolny`, 28 commits, 83 files (+6160 −1541). `git rev-parse HEAD` is `f33d8fb1…`, the
head given; `.the-way` stands at `c81d2fa3`, the commit the gitlink records. No slice had a review of
its own, so every slice is judged here.

One blocking finding: a test of the change fails at its head. Five Minor findings within the task,
two foundation entries the change makes untrue that no report named (out of scope, for the return
step), and five behaviours declined as outside the task.

## Findings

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

### Out of scope (foundation entries the change makes untrue, for the return step)

These lie outside what the handoff gives me to grade (gap 5); I name them because no report named
them, after repeating the search for the old words in `foundations/decisions.md`.

- **O-1. D-343** (`foundations/decisions.md:12879`) binds „Over the list of the chronicle stands a row
  of filter buttons in the look of the pace buttons”, and its *Verification* „the seven filter buttons
  in the look of the pace buttons and not as tabs”. Since slice 10 (`21a1a0bc`) the filters are
  rounded pills with 12 px text (`variant="filter-pill"`, To do 4), while the pace buttons are 36 px
  rectangles with 13 px text; the styleguide (lines 2676-2677) and `src/browser/run-screen.css:137` already
  say „in the shape of the pill”.
- **O-2. D-331**, *Rejected* (`foundations/decisions.md:11589`), describes the picked program of the
  list of programs as „a bar in `selected`”; it is now in `accent` (To do 13, slice 4).

The ones the orchestrator already carries (D-272 and D-389 *Verification*, „the band over the
screen's panel”; D-421's list of what `styles.css` holds) are confirmed by the same search.

## Declined to judge

- The light focus ring round a whole screen after a move by address (slice 17, finding B): reproduced by
  slice 17 on the base's code path; `--focus` was as light before; not from this change.
- The glyph „○” of `span.maps-catalog-state` 0.67 px wider than its 12 px column at 360 px (slice 17,
  finding C): no ink crosses the frame, and the column is unchanged by this change.
- Hint 1 of Mapy reaching 21 px over the heading „Kto idzie” on a phone (slice 9): measured by its
  executor with the old heading size and padding injected, with the same overlap, so it stood before.
- The browser's own tap highlight on a clickable row after a tap on the phone (slices 19 and 20): a
  default of the browser on rows that were clickable before, no part of the task's look.
- `text-label` at „· {n} stopni”, „Wykonano {n}×”, the counts of a group header, the legend's percent
  and the rule number (Q-16): uses that stood before the task and that the task leaves.

## How each slice was judged

| Slice | Head | Verdict |
|---|---|---|
| Foundation entries | `0127dd4f` | Entries 1-23 written; meaning kept but for M-4; M-5; the cycle's edits of D-416, D-288 and D-296 are needed by D-500 and right. |
| 1 | `55ff3ccc` | Settlements 1, 2, 4, 5, 6 and 8 (menu „Konto”) stand in the styleguide as the task words them; template form kept (foundation check clean). |
| 2 | `900a6535` | Settlements 3, 7 and 8 stand; the new rule „Section headings, group headings and cards” states To do 5 and Q8 1-4. |
| 3 | `2a2a62da` | Palette, sources, `hint` and `window-frame` gone, invariant test changed as the invariant says; M-2. |
| 4 | `ccb3a2fd` | Three levels, tab, menu line, variants; states and phone sizes hold. |
| 5 | `609489ce` | Collapser and switch with every state and their tests; „Opisy” keeps `aria-pressed`. |
| 6 | `a81d4fe8` | Bar of tabs: sticky, sideways, fades take no pointer, reduced motion; the scroll box moved off the area so the bar sticks. |
| 7, 8 | `1c89aaae`, `129e4c5b` | Cards and headings on Siedziba, Wiedza, Postać. |
| 20, 21 | `6d5dc162`, `355da44b` | „Wybierz mapę →” 52 px and 17 px in both layouts, „Kup” action, „← Siedziba” 36 px, gear pick 8/12 px. |
| 19 | `e55fbca4` | Collapsers of the tree rows; no „▸”/„▾”. |
| 9 | `73ecd2c2` | Mapy headings, solved-maps collapser, actions; M-3. |
| 10 | `21a1a0bc` | Header levels, pace, pills, end-of-run window with frame, 12 px, shadow; the menu bar's text checked at the shadow's edge by pixels. |
| 11 | `38e4d291` (with `786fd99a`) | Group collapser first with its own field; actions; small buttons; source of the stale case of I-1. |
| 12 | `c722a6a0` (with `20d0b883`) | „Plan wyprawy” row with collapser and heading. |
| 22 | `a291bbde` | Areas of the map run and Programy as cards of a dense place. |
| 13, 23, 24 | `ee07909b`, `364d9b8f`, `9a287e69` | Squares, small buttons, pills, condition rows; slice 24's one prop and its test read against the guidelines (gap 1): sound. |
| 14, 15 | `ddae9b06`, `565b3de1` | Login card, accounts, credits as a collapser row with the list kept hidden; the changed invariant test `test_icon_credits.py` reads the new markup. |
| 16 | `634b6a1a` | M-1. |
| 18 | `1ff57966`, `489f02de`, `4ad112f3` | Form buttons of game screens main; styleguide brought to the code; source of I-1 (test not updated). |
| 17 | `027d4f5b` | The walk of every screen and state, both layouts, with a verdict or a reason for each row (WAY-406 holds for the walk slice 3 left to it). |
| 25 | `f5f62359`, `f33d8fb1` | „Potem” wraps on the phone; the kitchen-sink sample no longer overlaps. |

Gaps the orchestrator carried:

1. Slices 3 and 24 against `guidelines/coding.md`, `guidelines/testing.md` and `src/browser/AGENTS.md`:
   Prettier, ESLint and Ruff pass on every changed file; no raw value outside `tokens.css` (invariant
   `browser-view-token-values` passes); every new value has a source; the tests of both slices take
   their expectations from D-40, D-42 and To do 4 and the token file, and fail when the look breaks. No
   finding.
2. Slice 3's partial walk: slice 17 walked every screen and state in both layouts; its rows not walked
   each give a reason.
3. Partial reading of `testing.md`: no trust boundary is touched (no file of the part map's *Trust
   boundary* of `browser-view` in the range).
4. D-40's compression: M-4.
5. The return step: O-1 and O-2 added to the orchestrator's list.

Choices Q-3 to Q-28: none is a defect by itself. Q-7 (underline under the pointer, inner frame when
pressed) keeps `on-accent` on `accent` at 8.90:1; Q-8, Q-12, Q-14, Q-15, Q-19, Q-20, Q-27 agree with the
task and the entries; Q-18/Q-24 („✕” 12 px wide on a computer) follow To do 4's „bez ramki i bez
bocznego odstępu” and hold 48 × 48 px on the phone by the shared `min-width`; Q-13 is sound but left
I-1 behind.

## Task coverage

- To do 1-15 and 17: met by the commits, each checked against the code and the tests (palette and
  sizes in `tokens.css`; `hint`/`window-frame` gone; blocks over the screen on `panel` framed in
  `accent`, radii 8/10/12 px, shadow only on the end-of-run window; three levels; tabs with counter,
  sticky and scrolling; menu line; collapser at every fold with no `details` left; switch with its
  roles; `selected` kept at values of a setting; every section a card; kitchen-sink page with every
  new control, state and role).
- To do 16: met; To do 18: met but for the words of M-1.
- Settlements 1-8: each stands in the styleguide (lines 612-673, 783, 951-1012, 1122-1203,
  1205-1250, 2032-2114, 2694-2812).
- Acceptance criterion: no old look found in the code (`rg` for „▸”, „▾”, `<details`, `window-frame`,
  `--hint` in `src/browser` gives only the „zmień ▾” kept by To do 11 and comments that forbid them);
  slice 17's walk is the evidence for the screens.

## Checks

| Command or method | Exit / result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | `f33d8fb1…`; `c81d2fa3…` = gitlink |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | 0 — 0 error, 0 warn, 126 info |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 — 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py a2d43a64… f33d8fb1…` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, worktree of the base | 0 (2 tests OK) |
| the same, worktree of the head | 0 (2 tests OK): nothing pushed over a threshold |
| `node scripts/build.mjs` (head worktree) | 0 |
| `node scripts/test-node-file.mjs <file>` for each of the 112 files of `tests/view/` (head worktree, one at a time) | 111 × 0; `tests/view/rule-editor.test.mjs` 1 (I-1) |
| `python -B scripts/test.py <file>` for `test_design_token_contrast.py`, `test_icon_credits.py`, `test_design_token_sources.py`, `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_application_build_kitchen_sink.py`, `test_browser_view_framework.py` | 0 each |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 80 changed `.ts/.tsx/.mjs/.css` files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts/.tsx/.mjs` files | 0 |
| `.runs/quality-venv/Scripts/ruff.exe check` and `format --check` on the two changed Python tests | 0, 0 |
| `python -B .the-way/elements/common/decision_index.py --sections` and the index of the selection | 0, 0 |
| Reading of the diff of every file of the range, the foundation diff whole | done |

`node scripts/test-node-file.mjs` is what `npm test -- <file>` runs after its build; I built once and
ran the files with it, so the build was not repeated 112 times.

Not run: the full gate (`npm test` with no file), by the handoff's limit — CI on the request runs it;
the Node tests outside `tests/view/` (`tests/*.test.mjs`, `tests/sim/`, `tests/balance/`), which no
file of the range reaches; a mutation run on the changed lines (time; the failing case of I-1 already
shows the tests of the area bite); a walk of the running game (the findings are not visual, and the
walks of slices 10, 17 and 25 cover every screen and state; not repeated on a computer whose memory is
shared). No command ran longer than 15 minutes; the longest, the 73 view files of the second run, took
a few minutes, one file at a time.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/whole_change.md` and the section „Reading the foundation” of
  `.the-way/elements/common/way_of_working.md` — named by the method.
- `foundations/decisions.md`: D-343 and D-331 found by a search for the old words (`pace buttons`,
  ``bar in `selected` ``), read in part — for O-1 and O-2.
- `foundations/part_map.md:1-40` — to check that no trust boundary is touched.
- `.the-way/task-cycle/remarks_check.py` head — the form of this report.
- `src/browser/kitchen-sink/control-samples.tsx:20-150` — the samples of To do 15.

## Working copies

All stood in `.runs/review-whole/`: two detached
worktrees, `base` (a2d43a64) and `head` (f33d8fb1), each with `.the-way` initialized and a junction
`node_modules` to the reviewed worktree's own (the lock file is unchanged in the range), the diffs, the
decision index, two scripts that ran the tests one file at a time and their logs. The junctions were
removed as links first, then each worktree with `git worktree remove --force` and `git worktree prune`,
then the directory. Kept beside this report: `reports/review-whole-rule-editor-failure.txt` (command
and output of I-1) and `reports/review-whole-focused-runs.txt` (exit code of each test file run).

## Unread material

Decisions read whole: 10 of the 42 the index lists in full — D-40, D-42, D-44, D-274, D-276, D-277,
D-279, D-396, D-499, D-500 (D-501 also, from the diff). The rest of the index was read as its
binding sentences, and the 300 decisions outside the topic section by their questions. Bearing on the
change and read in part only: D-39, D-199, D-180, D-311, D-27, D-261, D-298, D-416, D-288, D-296 (the
hunks the diff shows), D-343 and D-331 (by search).

Guideline files not read whole: `guidelines/styleguide-browser-view.md` (38 000 words) — read in its
diff whole and in the rules „Every value with its source”, „The kitchen-sink page”, „Main button,
secondary action and tab”, „Menu bar, the menu „Konto” and the list of programs”, „Section headings,
group headings and cards”, and by search in the others; `guidelines/testing.md` — its rules 84-156
(expected values, inputs, changing a test, behaviour) and its table of contents;
`guidelines/coding.md` — its table of contents and the rule „Size of a function and a file”, the
linter and formatter rules judged by running the tools. Read whole: `src/browser/AGENTS.md`,
`guidelines/coding-browser-module.md` lines 151-360 (its rules for React and the changed example).
The project definition with the projected entries was not read (outside the dispatch): the words the
human approved are judged only as the task's *Decisions in play* quotes them.
`.the-way/project-level/technology/reserved_choices.md` not read: the range touches no dependency,
lock file, language or store.

## Searches not found or unclear

- Unclear: whether the buttons of the question „Zapisać, odrzucić, wrócić?” and „Wznów” of the band of
  a discovery, which stand in the program column of a map run, should be the small button there; To do
  4 and settlement 6 say where the small button stands, not that every button there is small, so I
  set no finding (slice 10 chose `dense`, 40 px).
