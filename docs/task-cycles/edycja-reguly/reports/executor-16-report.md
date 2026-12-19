# Report of the executor of slice 16 — The frame of the editing

**Status:** done with concerns (the concerns are listed at the end; none blocks the slice's own checks).

**Commit:** `e2584cd6` on `task/edycja-reguly` (one commit; files added by path, no `-A`).

## Files changed (added / removed lines, from `git diff --stat`)

| File | Lines |
|---|---|
| `src/browser/view/rule-window.tsx` | rewritten: the heading with „✕”, the bar of the phone layout, `useCoverBelow` and its helpers go; the bar, the section, the bottom, `editingCrumb` and `ruleAsSentence` come |
| `src/browser/view/rule-panel.tsx` | the frame is assembled from those parts; focus at opening goes to „← Program”; Enter in the name field moves the focus to the condition; `usePendingFocus` Hook moved out so `RulePanelView` stays under 200 lines |
| `src/browser/program-panel.css` | frame in `accent` with no shadow and no `position: absolute`; sticky bar; sentence on `highlight`; section headings; bottom; old window rules removed |
| `tests/view/hints-program-panel.test.mjs` | changed (outside the slice's *Change*, see "Choices") |
| Total | 4 files, +429 / −465 |

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/rule-editing.test.mjs` | 0 (19 of 19; on the base it failed 17 of 19) |
| `npm test -- tests/view/condition-window.test.mjs` | 0 |
| `npm test -- tests/view/rule-pick-view.test.mjs` | 0 |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 (passed on the base; after my code change 11 cases failed, I changed them, see "Choices") |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (first run of the size script after my first draft: `RulePanelView` 208 lines, over 200; fixed by `usePendingFocus`, then 0 functions over) |
| `npx eslint src/browser/view/rule-window.tsx src/browser/view/rule-panel.tsx` | 0 (first run exit 1: unused `FIELD_LABELS` import, removed) |
| `npx prettier --check` on the three files and the changed test | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1 for the repository (142 errors, all in files I did not change, e.g. `tests/view/rule-editor.test.mjs`, `run-screen.test.mjs`, `spells-pick.test.mjs`); **no line names a file I changed** (grep over its output for `hints-program-panel`, `rule-panel.tsx`, `rule-window.tsx`, `rule-editing` found none) |

Not run: the full gate (`npm test` with no file), as the handoff says. I did run `node --test tests/view/*.test.mjs` on the base and after, to see what my change breaks outside my *Checks* (evidence: `reports/executor-16-evidence/`).

### Result of the whole `tests/view` suite on the base and after

- Base (before my change): 2792 tests, 43 fail (`base-view-tests.txt`).
- After: 17 of those 43 pass now (the cases of slice 15's `rule-editing.test.mjs`); 8 cases that passed on the base fail now (`final-diff.txt`). All 8 are in files outside my *Checks* and each reads the old window:
  - `tests/view/account-screen.test.mjs:4951` looks for „Zamknij okno”.
  - `tests/view/program-panel.test.mjs:325` (two cases), `:429`, `:465` click „✕” or read the heading, or expect the focus on the condition at opening.
  - `tests/view/rule-editor.test.mjs:2269` clicks „✕”.
  - `tests/view/rule-panel-descriptions.test.mjs:174` expects the window's only button to be „✕”.
  - `tests/view/run-screen.test.mjs:464` presses „✕”.
  Each checks behaviour the task expressly changes (the „✕” heading goes; focus at opening moves to „← Program”). I left them: they are not in my *Checks* nor my *Change*, and I could not read the plan to see which later slice owns them. The orchestrator should confirm that a later slice (slice 20, as the handoff says of `hint-frame.test.mjs`) rewrites them.
- The 35 other failures of the base (e.g. `rule-editor.test.mjs` old cases, `condition-lines.test.mjs`, a temperature-cell test) fail on the base too and are not mine.

## Own-work check

Requirement most likely not met: *the bar held at the top of the column on a phone under the page's menu bar* (task To do 2, "czy przypięty pasek nie chowa się pod paskiem menu strony na telefonie, cykl sprawdza w przeglądarce"). The first build held the bar at `top: 0`; the walk showed that on the screen of a map run in the phone layout the bar of the tabs (`.run-phone-tabs`, 52 px) is itself sticky at the top, so the bar would have hidden behind it. I added, in the phone block of `program-panel.css`, `.run-program-place .rule-panel-top { top: calc(var(--touch-target-min) + var(--space-xs)); }`. Measured on Chromium at 360 x 740 with touch (`playwright-cli`, `scrollTo` 1500..2600): bar top 52 px = bottom of the tab bar 52 px, `topCss` 52px. The test file reads only the rules outside `@media`, so `top: 0` stays declared there as `rule-editing.test.mjs` wants.

Second likely miss: Escape. The menu „⋯” closes on a document-level keydown, which runs after React's handler at the editing; so the editing would close with the menu. `RulePanelView` leaves Escape to the menu while `.more-menu-block` stands in the editing; test "Escape with the menu „⋯” …" passes (failed on the base).

Third: Enter in the group's name field. The page may redraw inside `commitName` (the panel is updated by a synchronous render), so the focus request is set before the commit; first draft set it after and the case failed on the first run (exit 1), then passed (exit 0).

## Walk through the running product

The slice alters what the user sees (the whole frame), so the walk applies.

**What I did not check:** the hint of the tutorial in its second place in the browser (only by tests: it needs the hints brought back from the menu, and the walk's account had them standing); the editing of a rule on the screen of a map run at 1280 px with an open condition pick plus a bracket; Safari/Firefox; keyboard-only operation in the browser (Tab order) — covered by jsdom tests only; the walk's account is a made-up address `agent16@example.test`. Noticed with no bearing on the slice: after „← Program” the list on the run screen shows the group header with „↑ ↓ ✕” and rows with „↑ ↓ Usuń” (D-297 removes them, another slice); on the run screen the hint stack of the column stands over the first rows of the list while the editing is open (D-517, another slice); the first `.rule-list-name` on the page belongs to the hidden Programy panel (two program panels stand in the document), so a script must pick the visible one.

| Case | By what | Verdict |
|---|---|---|
| Computer layout, run screen, „+ reguła": frame on `panel`, border `rgb(232, 168, 56)` (`accent`), `box-shadow: none`, `position: static` | `getComputedStyle` in Chromium 1280 x 720, `https://127.0.0.1:63208`, Windows 11 | passes |
| Bar „← Program” + breadcrumb „Grupa 1 „Program” › Reguła 1.1” (text), sentence „Gdy zawsze, postać robi: eksploruj.” on `highlight`, headings KIEDY / CO ROBI in `accent` capitals with spacing | page text and screenshots | passes |
| Bar held at the top of the column in the computer layout while the page scrolls | `getBoundingClientRect` at `scrollY` 0, 400, 738: bar top 655.8 → 255.8 → 0 | passes (stuck at 0) |
| Bottom scrolls with the content: „Zmiana zeruje passę tego przejścia.”, „Usuń regułę” (red frame), „Gotowe” (main) in this order, in the editing of the copy | screenshot `slice16-desk-rule-scrolled.png` | passes |
| Editing of a group: no „✕", name field, condition frame, sentence, copy note, „Usuń z regułami”, „Gotowe” | `innerText` and screenshot `slice16-desk-group.png` | passes; focus on „← Program” |
| Programy screen, saved program: same frame, no copy note | screenshot `slice16-desk-programs.png`, `innerText` | passes |
| Phone layout 360 x 740 with touch: tap on a row opens the editing, focus on „← Program”; frame fits (no sideways scroll, nothing outside, no control under 48 px) | `playwright-cli` phone config, `phone-measure.js` (in evidence dir), tap by `page.tap` | passes |
| Phone: bar held at the top of the column under the page's bar of tabs | `getBoundingClientRect`: bar top 52 = tab bar bottom 52 at scroll 1500–2600; screenshot `slice16-phone-bar-held.png` | first build fell wrong (bar `top: 0` would hide behind the tab bar); corrected in CSS (no jsdom test can see it: declared `top` outside `@media` is `0` by the slice's test); passes now |
| Phone: „← Program” on one line | screenshot | fell wrong first (it wrapped to two lines); corrected with `white-space: nowrap`, `flex: none`; passes |
| Phone: breadcrumb with a 50-letter name without spaces wraps inside the editing | screenshot, measure | passes (only the name input scrolls its text, an input's own) |
| Enter in the name field moves the focus to the condition (browser) | `document.activeElement` after Enter on the phone: „Zawsze” | passes |
| Console | `playwright-cli console debug` saved to `.runs/checks/slice16-console.txt` | one line, the 401 of `/api/account` before sign-in (ordinary); no `uncaught` |
| side observation | see "What I did not check" | the three notes above |

Screenshots shown (github.com/mariusznazar/screenshots, commit `8663426e5e978d3ff64eaea71539f7f0fe06ca17`, branch `loop2/edycja-reguly`, files under `loop2/edycja-reguly/`):

![the editing of a rule, bar held, computer layout](https://github.com/mariusznazar/screenshots/blob/8663426e5e978d3ff64eaea71539f7f0fe06ca17/loop2/edycja-reguly/slice16-desk-rule-scrolled.png?raw=true)
![the editing of a group, computer layout](https://github.com/mariusznazar/screenshots/blob/8663426e5e978d3ff64eaea71539f7f0fe06ca17/loop2/edycja-reguly/slice16-desk-group.png?raw=true)
![the editing on Programy, computer layout](https://github.com/mariusznazar/screenshots/blob/8663426e5e978d3ff64eaea71539f7f0fe06ca17/loop2/edycja-reguly/slice16-desk-programs.png?raw=true)
![the editing on a phone, top](https://github.com/mariusznazar/screenshots/blob/8663426e5e978d3ff64eaea71539f7f0fe06ca17/loop2/edycja-reguly/slice16-phone-top.png?raw=true)
![the bar held under the tab bar on a phone](https://github.com/mariusznazar/screenshots/blob/8663426e5e978d3ff64eaea71539f7f0fe06ca17/loop2/edycja-reguly/slice16-phone-bar-held.png?raw=true)

Requirements left to a later slice: the editing standing in place of the list (Slice 21); the hints of the column not standing while the editing stands (D-517, settlement row 3; I did not implement it, it is not in this slice's *Goal*); rows and headers losing „↑ ↓ Usuń/✕”; the file rename (Slice 17). Errors outside the task's scope: none found.

## Choices (with the way rejected and the cost if wrong)

1. **Kept `.rule-panel` as the root** (slice 15's report), and the bar keeps the class `rule-panel-top`, so `hints-program-panel.test.mjs` "under the window's header" on Programy still holds without change.
2. **Sentence of the rule** is `Gdy {warunek}, postać robi: {czynność}.` from the existing `ruleSentence` (`rule-sentence.ts`), with the first letter of each part made small. Rejected: capitals as in the row („Gdy Zapas poniżej …”, reads badly). Cost if wrong: one function (`inSentence`).
3. **The group has no „Kiedy” heading** (the task lists none for the group; only the rule's sections have them). The group's condition keeps its label „Warunek” (inside `ConditionField`); in a rule the label „Warunek” is hidden by CSS (`.rule-panel-section > .rule-panel-field > .rule-panel-label`) because the heading „Kiedy” says it. Rejected: removing the label from `condition-field.tsx` (not in my *Change*, and `condition-window.test.mjs` / `condition-frames.test.mjs` look for it). A later slice may drop the label and this rule. Cost if wrong: a screen reader never read that label anyway (a `span`).
4. **Dropped `role="dialog"`**: the editing is part of the column, not a window; the `section` is labelled by the breadcrumb (`aria-labelledby`). No test or decision reads the role.
5. **Changed `tests/view/hints-program-panel.test.mjs`** though it is outside my *Change*, because it is in my *Checks* and its cases check behaviour the task expressly changes: „✕” → „← Program”, „Usuń” → „Usuń regułę”, the heading's text, the group-window regex, the frame under the bar instead of under the copy note (the note moved to the bottom, D-302). The cases of the old window lying over the stack are kept running (they test the hint frame's own logic with fake boxes and pass); the cause is in the requirement. Rejected: leaving them failing.
6. **Escape**: left to an open menu „⋯" by checking `.more-menu-block` in the editing. Rejected: stopping propagation in the shared control (not in my *Change*).
7. **The phone offset of the bar** is written in `program-panel.css` against `.run-program-place`, a class of the run screen. The proper home is `run-screen.css` (a screen's stylesheet knows its own tab bar), which is outside my *Change*. Cost: a screen's class named in the part's stylesheet; moving it is two lines.
8. **No new test for the sticky offset on the phone** — `declared()` reads only rules outside `@media`; the browser walk covers it. A test for the rule's text would assert a constant (a deliberate decision), not behaviour.

## Reaches beyond the dispatch

- `tests/view/hints-program-panel.test.mjs`, lines around 578–1100: changed as in choice 5 (it is in my *Checks*).
- `styleguide-browser-view.md` sections 1295–1330 and 1500–1530 only (focus rule, menu bar, Program editor, the window rule), instead of the whole 1745-line file; no other reach. The CSS ranges `640-772` and `976-1147` of the *Read* I read in the form of 560–1260 (whole of the part I changed).

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' ':!foundations' ':!tests' | xargs -0 rg -n "RuleWindowTop|RuleWindowBar|useCoverBelow|ruleWindowHeading|rule-panel-heading|rule-panel-bar|rule-panel-arrows|rule-panel-top-controls|Zamknij okno|closeConfirmingTyped"` and, over `src guidelines .claude`, `rg -n -U "window\s+of\s+a\s+rule|rule\s+window|window\s+lies|lies\s+over\s+the\s+rows|out\s+of\s+the\s+reach"` (Git Bash). Printed matches read.

Changed, inside my *Change*: the file comments of `rule-window.tsx` and `rule-panel.tsx`, the comments of `program-panel.css` that spoke of the window (the place of the editing; the rule panel block; the phone block's removed bar rules).

Named only (outside my *Change*), each stating the old thing:
- `src/browser/view/controls/react-hint.tsx:270` — comment names `useCoverBelow in rule-window.tsx`, which is gone; lines 8, 31, 63 speak of "a window of a rule lying over the stack" (the hint frame's own detection of a window over it still runs on `.rule-panel`).
- `src/browser/view/program-panel.tsx:14-16, 324` — comments of "a window of a rule or of a rule group", "the window of a rule holds the hint … (`rule-window.tsx`)".
- `src/browser/run-screen.css:86, 2413` — "the box the window of a rule takes its width from … so that window scrolls under the bar of the tabs": the editing now stands in the flow; the bar of the editing is the part that is held under the bar of the tabs.
- `src/browser/programs-screen.css:98` — "the box the window … takes its width from".
- `src/browser/styles.css:1032, 2054` — comments naming the window of a rule; the second says the window covers the stack in turn (z-index 1).
- `src/browser/view/condition-field.tsx:2`, `src/browser/sim/data/conditions.ts:8`, `src/browser/sim/data/actions.ts:32` — "window of a rule" in comments.
- `guidelines/styleguide-browser-view.md:1511-1518` — rule "The window of a rule and of a rule group": its Good ("Okno reguły w ramce `accent` tuż pod swoim wierszem") and the name of the rule say the window; and line 998.
- `src/browser/tokens.css:156` — the token `--radius-window` comment names the window of a rule (the editing still uses the token).
- Tests that still read the old window: the 8 listed above, and the comment `tests/view/hint-frame.test.mjs:3` naming the deleted `rule-window.test.mjs` (slice 20, as the handoff says).
- `liesUnder` in `react-hint.tsx` stays exported though `rule-window.tsx` no longer imports it; `react-hint.tsx` itself uses it (lines 111, 185), so it is not dead code.

Code taken over: none (no function was copied; `focusAfterDeletion` was moved within the same file from the old bar to the new bottom, not duplicated; I searched `focusAfterDeletion` and `ruleArrows`/`groupArrows`/`moveRule`/`moveGroup`: the latter are still used by `rule-list.tsx` and `program-editor.ts`).

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1295–1330 and 1500–1530 only (1745 lines in all); the rest not read.
- `foundations/decisions.md:11263-11278` (D-302 as given by the handoff) is stale; I read D-302 at 11105 instead, as the handoff says; D-288 whole (10582-10645 range), D-516 and D-517 whole.
- `src/browser/program-panel.css:641-772` and `976-1147`: read inside a read of lines 560–1260; the top 560 lines read only at 60–140.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: read lines 31–44, 93, 267–268, 272, 277–278, 307, 312–313 only, as named.
- `src/browser/view/program-panel.tsx` and `open-rule.ts`, `rule-pick.tsx`, `rule-sentence.ts`, `react-more-menu.tsx`, `react-button.tsx`: read only the parts named in the report (outside the dispatch's list; I reached for them to learn the contracts I change against).

## Searches not found or unclear

- The handoff says the D-302 range is `foundations/decisions.md:11263-11278`; D-302 stands at 11105 (the handoff's own note says so too).
- The plan's *Checks* name `tests/view/hints-program-panel.test.mjs`, but that file's cases read the old window (✕, „Usuń”, the note above the hint frame). The plan does not say it expects them to fail, so I changed them (choice 5). If the plan meant a later slice to rewrite them, that slice meets an already-changed file.
- Whether the task or decision expects the group's editing to hold a heading „Kiedy”: not found (the task lists breadcrumb, name field, condition, sentence, bottom); I drew none.
- D-517 (hints of the column not standing during the editing) is in the settlement rows my section names but not in my *Goal*; it is not implemented. While the editing stands, the column's hints still stand as before.
- No settled `--tab-bar-height` token: the offset of the phone bar duplicates the tab bar's height as `touch-target-min + space-xs` (52 px measured).

## Working copies

- `.runs/executor-16/` (my directory: base and after test outputs, scripts): removed; what the report needs is kept in `.runs/task-cycles/edycja-reguly/reports/executor-16-evidence/` (`base-view-tests.txt`, `final-view-tests.txt`, `final-diff.txt`, `phone-measure.js`).
- `.runs/screenshots/` (clone of the screenshots repository): removed after the push. `.playwright-cli/`: removed. Browser closed; `npm run local:stop` ran ("Local starts stopped: 1").
- `.runs/checks/slice16-console.txt` stays there until the end of the cycle (the play skill's rule).
- A mistake I made and corrected at the start: five small output files written to `a scratch folder of the main checkout` (main checkout) by a relative path; deleted at once, none stays.
