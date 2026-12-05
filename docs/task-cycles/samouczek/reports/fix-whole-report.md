# Fix of the findings of the review of the whole change, task samouczek

- **Status:** done
- Range of the fix: `48fc57e416944fb5ad0f39d10dc47036786dc01c..d98dd7dac197e24fe18c35cf530d5b79de317deb`
- Findings: I-1, I-2, M-1 to M-8, each fixed; none contested.

## Findings

**I-1 (D-395) — fixed** (`73e0f88b`). `liesUnder` moved into the shared control `src/browser/view/controls/react-hint.tsx`; `rule-window.tsx` imports it from there. A search for `from "../` under `src/browser/view/controls/` shows one import left, a type from `sim/program.js` in `react-number-field.tsx`, so no control imports a module of a screen. `hint-frame` 12/12, `rule-window` 11/11.

**I-2 (D-407) — fixed** (`7142f4e4`, `7bc85fb4`, `d98dd7da`).
- The tracker has `subscribe`; `standing(facts)` changes nothing and gives the same list until what stands changes; `closed`, `began`, `ended`, `sent` and `observe` tell the listeners.
- New Hook `src/browser/view/hint-reading.ts` (`useStandingHints`, `useSyncExternalStore`), the only caller of `.standing(` in `src/browser/`. Used by Mapy, the screen of a map run, the stack of the program column and the window of a rule.
- The module-level `HOLDERS` map is gone. The tracker, given to the factories, holds the window a moment began in (`began(id, window)`, `begunIn(which)`, `StandingHint.window`).
- `facts.places` narrows each root's list to its own places. With the whole list, Mapy was drawn again during its act „Wejdź” by the run's new hints, and `account-screen` failed one case (below). A redraw of Mapy during an act is what the comment at „Puść w pętlę” in `maps-screen.tsx` warns spends the owed focus.
- Checks: cases in `hint-tracker`, `hints-maps-screen`, `hints-run-screen`, `hints-program-panel` seen failing first, now passing.

**M-1 — fixed** (`4b1f5cb8`). The case of the stack holds the order 4, 7, 8, 5. With the order swapped it fails (exit 1).

**M-2 — fixed** (`4b1f5cb8`). New case in `account-screen.test.mjs`: the click in the page brings the hints back and the game saves it. It fails with `onRestoreHints` doing nothing in `app.ts` (exit 1) and with `restoreHints` of `game-view.ts` bringing nothing back (exit 1).

**M-3 — fixed** (`4b1f5cb8`). Cases for the picks of „Wytwórz — ognisko” and of „Zasil” (its rule then holds a target). Each fails with its action taken out of `HINTS.campfire.secondPlace` (exit 1).

**M-4 — fixed** (`26fa1f6f`). *Verification* only; no binding sentence, *Rationale* or *Rejected* changed. Foundation check 0 errors. Entries below.

**M-5 — fixed** (`432dc99b`). The rule „Hints of the tutorial” names the moments of 1, 2, 4 and 7 without „pierwszy” and says that after the hints come back a hint stands at its next moment (D-482).

**M-6 — fixed** (`4b1f5cb8`). Case of `describedBy` in `shared-controls.test.mjs`; fails with `aria-describedby` taken out of the button (exit 1).

**M-7 — fixed** (`837c6b08`). The Effect of `WhoHint` is gone. The case „after the next Wejdź … once hint 1 stood” then failed (exit 1), because jsdom has no `ResizeObserver` and the harness never drew the screen after placing it; the harness of `hints-maps-screen.test.mjs` now draws it again after placing it, as the page does at its next reading. No expected value changed. In the running game hint 1 stood and was saved as shown at „Wejdź” on a new account.

**M-8 — the finding holds once measured; corrected** (`d256dbb8`).
- Measure before (1280 × 720, Skraj lasu, hint 2, the pixels 1 px outside the frame, frame `rgb(113,113,123)`): top, left and right 4.12:1 against `page`; bottom edge, over the scene, 656 of 706 pixels below 3:1, minimum 1.10:1, median 2.97:1.
- Correction: the frame stands `--space-2xs` inside its block, drawn by `.hint::before` with `pointer-events: none`, so `panel` lies on both its sides; `src/browser/styles.css` and two places of the styleguide. No new value, no shadow, no outline. It applies to every hint, the kitchen-sink samples included.
- Measure after: every pixel outside the frame is `panel`, 3.67:1 on all four sides, at 1280 × 720 (702 pixels top and bottom) and at 360 px (340).
- No test holds the geometry: jsdom computes no pseudo-element; the invariant `design-token-contrast` holds the pair `window-frame` on `panel`.
- Probe: `reports/fix-whole-probe-frame.js` (`playwright-cli --raw run-code --filename <it>` on the run screen with hint 2; it writes a screenshot under `.playwright-cli/`).
- Screenshots (made-up account, no address in view):
  - ![before, 1280](https://github.com/mariusznazar/screenshots/blob/f1d09ebaa6ebf35d335fe7c17a85158da71f21f2/loop2/samouczek/fix-hint2-frame-before-1280.png?raw=true)
  - ![after, 1280, the run paused](https://github.com/mariusznazar/screenshots/blob/f1d09ebaa6ebf35d335fe7c17a85158da71f21f2/loop2/samouczek/fix-hint2-frame-after-1280.png?raw=true)
  - ![after, 360, „✕” at focus](https://github.com/mariusznazar/screenshots/blob/f1d09ebaa6ebf35d335fe7c17a85158da71f21f2/loop2/samouczek/fix-hint2-frame-after-focus-360.png?raw=true)

## Foundation entries (M-4)

Each is the cycle's change of *Verification*; meaning of the binding sentences unchanged.

| Entry | Meaning of the change (EN) | Znaczenie zmiany (PL) |
|---|---|---|
| D-04 | The tests hold the page memory of the hints; its two pair items go. | Testy trzymają pamięć strony o podpowiedziach, więc jej przykłady odpadają. |
| D-280 | The tests hold the button of the menu; the pair keeps the width alone. | Testy trzymają pozycję menu, w parze przykładów zostaje sama szerokość. |
| D-285 | The tests hold the menu after the click; the pair keeps the role of the sentence. | Testy trzymają menu po kliknięciu, w parze zostaje rola zdania. |
| D-313 | The tests hold the reason; the pair keeps where its words stand. | Testy trzymają powód przy przycisku, w parze zostaje miejsce jego słów w kodzie. |
| D-337 | The tests hold the health cell as a button; the pair keeps the notes and the marker. | Testy trzymają komórkę zdrowia jako przycisk, w parze zostają dopiski i kreska. |
| D-407 | The clause `tests:` also names the screens drawing a change of the tracker. Not in M-4's list; changed because I-2 added tests that hold the sentence. | Klauzula testów nazywa też rysowanie przez ekrany zmiany pamięci podpowiedzi. |
| D-450 | The tests hold the explanation of health whole; its pair goes. | Testy trzymają objaśnienie zdrowia w całości, więc para odpada. |
| D-482 | The entry gains the clause `tests:`; the pair keeps what no test holds. | Wpis dostaje klauzulę testów, w parze zostaje to, czego test nie trzyma. |

Pairs of examples with new wording, word for word:

- D-313 — complies: „the reason of the band and that of the end-of-run window read from the game's data”; violates: „the words of the reason written in the code of a screen”.
- D-285 — new items: complies „the sentence under „Pokaż podpowiedzi od nowa” in `text-secondary`”; violates „the sentence under „Pokaż podpowiedzi od nowa” in `text`, as the address of the menu is”.
- D-482 — complies: „a changed sentence of a hint that says what is on the screen and how the game works there; a change that adds a source of warmth correcting in the same change the hint that says what warms; a hint on the cold standing in a frame over the screen at the cell of temperature in the browser, nothing under it moving”; violates: „a hint that reads „Dodaj pierwszą regułę: Zawsze → Eksploruj”, its words and the test that writes them out changed together; the words of a hint written in the code of a screen; a next hint standing only once the player did what the one before told; a change that makes a hint's sentence untrue and leaves it; a hint set in the flow of the page, pushing down the body row”.
- D-04, D-280, D-337: items removed or shortened only; D-450: the pair removed.

## Files and commits

| File | + | − |
|---|---|---|
| foundations/decisions.md | 64 | 63 |
| guidelines/coding-browser-module.md | 1 | 0 |
| guidelines/styleguide-browser-view.md | 16 | 9 |
| src/browser/styles.css | 17 | 7 |
| src/browser/view/controls/react-hint.tsx | 11 | 1 |
| src/browser/view/hint-reading.ts (new) | 32 | 0 |
| src/browser/view/hint-tracker.ts | 121 | 40 |
| src/browser/view/maps-screen.tsx | 8 | 13 |
| src/browser/view/program-panel.tsx | 8 | 9 |
| src/browser/view/rule-window.tsx | 23 | 56 |
| src/browser/view/run-screen.tsx | 11 | 5 |
| tests/view/account-screen.test.mjs | 21 | 0 |
| tests/view/hint-tracker.test.mjs | 134 | 5 |
| tests/view/hints-maps-screen.test.mjs | 20 | 1 |
| tests/view/hints-program-panel.test.mjs | 57 | 0 |
| tests/view/hints-run-screen.test.mjs | 16 | 0 |
| tests/view/shared-controls.test.mjs | 37 | 0 |

Commits, in order: `73e0f88b` (I-1), `7142f4e4` (I-2), `837c6b08` (M-7), `7bc85fb4` (I-2, places), `4b1f5cb8` (M-1, M-2, M-3, M-6), `26fa1f6f` (M-4), `432dc99b` (M-5), `d256dbb8` (M-8), `d98dd7da` (header of the tracker's tests).

## Checks

At the head `d98dd7da`, each as `npm test -- <file>`, one file at a time, all exit 0:

- `tests/view/`: hint-frame 12, hint-moments 10, hint-tracker 35, hints-maps-screen 5, hints-run-screen 8, hints-program-panel 31, menu-hints 5, menu-bar 32, add-rule-reason 4, state-store 17, uncaught-failure 19, program-panel 60, rule-window 11, program-list 23, end-question 17, run-screen 25, maps-screen 53, maps-record 10, account-screen 134, owner-panel 4, shared-controls 78, body-row-cells 9, body-row-explanation 6 (each file `.test.mjs`, all cases passing).
- `tests/invariants/`: test_content_identifiers, test_cross_part_imports, test_browser_view_framework, test_browser_view_token_values, test_browser_view_focus_outline, test_design_token_contrast, test_application_build_kitchen_sink.
- `tests/quality/`: test_quality_invariants, test_function_and_file_size, test_source_tool_scope, test_node_test_selection.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` exit 0, 0 errors, 0 warnings.

Failing runs on the way, each followed by a passing run:

- Tests written first for I-2, with `subscribe` and `begunIn` as empty stubs: `hint-tracker` exit 1 (3 cases, assertions), `hints-maps-screen`, `hints-run-screen`, `hints-program-panel` exit 1 (1 case each); exit 0 after the code.
- The case of a root's places: `hint-tracker` exit 1 on „the card's list is the same list”; exit 0 after `places`.
- `account-screen` exit 1 with I-2 before `places`: „a send leads to the screen of the map run …” got `["whoGoes","streak","noRule"]` for `["streak","noRule"]`; exit 0 after `places`, the expectation unchanged.
- `hints-program-panel` exit 1 on the new „Zasil” case: my case read `action.target`, the field is `action.item`; corrected, exit 0.
- `eslint` on the changed files exit 1 (`unbound-method` in `hint-tracker.ts`); exit 0 after arrow properties.
- `npm run typecheck` exit 1 (missing import of `GameState`); exit 0 after it.
- M-7: `hints-maps-screen` exit 1, as under M-7 above.
- The breaks of M-1, M-2, M-3, M-6: `reports/fix-whole-probe-breaks.py <name>` (it keeps its logs under `.runs/fix-whole/`, which must exist).

Not run: the whole gate and `npm test` with no file (the handoff forbids them); so nothing but focused runs has tested this head. CI runs the one command on the request. No mutation run (`browser-view` is outside StrykerJS). Firefox, Edge and a real phone not checked. The kitchen-sink page was not looked at in a browser after M-8; its build test passed and it reads the same `styles.css`.

## Check of the interface in the running game

Local start (`npm run local`), Playwright CLI in a session of its own (`-s=fixsam`), Chromium; states partly composed from the simulation and sent by the ordinary save request. This is the check of the changed screens the handoff asks for, not a walk of `walkthrough.md`.

- 1280 × 720: new account — hint 1 on the card of Skraj lasu, again after leaving Mapy, saved as shown at „Wejdź”; hints 2 and 3 on the run. Composed — hint 1 gone at „✕”; „Puść w pętlę” by keyboard keeps the focus on „Puść mimo to” and then on „Zatrzymaj”; „✕” of hint 2 moves the focus to the „✕” beside it; hint 8 at „+ reguła”; „Pokaż podpowiedzi od nowa” leaves the menu open with its sentence, hint 2 back at once, hint 1 back at the next card; hint 7 in the window on Programy at „Zapal — ognisko”, standing after another pick, gone and saved at the close.
- 360 px with touch: hint 1, hints 2 and 6 (at 16×), 6 gone at a tap on „✕” and back at once after the restore; hint 7 in the window on Programy; each frame inside the page, no text crossing it, „✕” 48 × 48; no scroll to the side. The measure on Programy with the window gave empty lists; on the run screen `contentWiderThanItsBox` lists `.scene-sheet` and `.world-area` (330 > 318), the latter also with the frames hidden by an added style, its wider children being the scene's and the rows „Teraz” and „Potem”.
- Console: no line `uncaught`.

## Own-work check

- Requirement most likely unmet: the screens read the shared memory of the hints through `useSyncExternalStore`, drawing changes nothing, and no second shared memory stays in a module (I-2, D-407). Check: search for `.standing(` in `src/browser/` (one hit, in `hint-reading.ts`), for a module-level `Map` or `WeakMap` in `src/browser/view/` (only the constant table of `judging-cache.ts`), and the cases that change the tracker with no drawing by the page — all as required. `stood(id)` is still told from the frame's layout effect: it reports what was drawn and changes no list.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The tracker is the one page memory: it gets `subscribe`, and `standing` is the snapshot | a second memory object made by the game view for the windows — more wiring, two memories for one thing | a move of two methods |
| Each root asks for its own places | the whole list — Mapy drawn during its own acts | the field `places` and its cache |
| The Hook calls no `flushSync`, unlike `useRunScreenSnapshot` | `flushSync` — no caller moves the focus right after a change of the tracker | one wrapper in the Hook |
| `standing` derives a begun moment from the state itself; the store is unchanged | a new call of the store before the screens draw — one more method for what `observe()` already brings | a call in `take` |
| After `halt()` (D-323) a closed hint now leaves the screen, since the tracker tells its listeners; the game state stays | telling nothing after `halt` — „✕” would look dead | one condition |
| `liesUnder` in the shared control | a new neutral module in `controls/`, which would be no `react-` file | a move of one function |
| M-8: a band of `panel` outside the frame, by `::before` and `--space-2xs` | `box-shadow` (the rule bans a shadow); `outline` (invariant `browser-view-focus-outline`); a wrapping element (markup and tests change); moving hint 2 off the scene (the task fixes its place) | the look of every hint's frame, a few rules of CSS; the human judges the screenshots |

## Reaches beyond the dispatch

- `task.md` whole, as the stage's frozen task; plan lines 1-57 and 58-77 (Foundation entries, slices 1-4) beside the slices named, since M-4 spans slices 2-19.
- `guidelines/styleguide-browser-view.md`: read whole, the sections between the screen Mapy and the scene and from the scene to the end only after the changes were made; nothing there contradicts them.
- D-323 (range read beside D-285), D-408 and D-41, D-43 (inside ranges read), D-445 (start): no use made beyond D-323's rule of the halt.
- `.the-way/task-cycle/change/ui_check.md`, `.the-way/elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `template.md`, `examples.md` (its start), `elements/common/rules.md`, `way_of_working.md`, `task-cycle/skill/foundation_step.md` (start) — for M-4.
- `.the-way/product-guidelines/styleguide/SKILL.md` (start) — for M-5.
- `.claude/skills/loop2-play/SKILL.md` — for M-8 and the check.
- `tests/sim/understanding-fixture.mjs`, `.claude/skills/loop2-play/compose-state.mjs` (start) — to compose states.

## Working copies

- `.runs/fix-whole/` (scripts, logs, a clone of the screenshots repository, composed states): removed; two probes kept as `reports/fix-whole-probe-frame.js` and `reports/fix-whole-probe-breaks.py`.
- `.playwright-cli/` in the worktree root (browser files and screenshots): removed; the browser session closed and the local start ended (`npm run local:stop`). The database of the start under `.runs/local-start/` stays, as the skill says it is no leftover.

**Other places that state what changed:** searched for `liesUnder`, `HOLDERS`, `.standing(`, `ReactHints` and the list of view files, „pierwszym „Wejdź””, „w pierwszym przejściu”, „pierwsze odkrycie”, and the glosses of the frame of a hint. Changed: the table *Files of this kind* of `guidelines/coding-browser-module.md` (row of `hint-reading.ts`); the module comments of `hint-tracker.ts`, `rule-window.tsx` and the comments in `maps-screen.tsx`, `run-screen.tsx`, `program-panel.tsx`; the *Verification* of D-407; the header of `tests/view/hint-tracker.test.mjs`; the comment of the hint frame in `src/browser/styles.css`; the rules „Hints of the tutorial” and „Contrast of every pair” of the styleguide. No other place found.

**Defects left uncorrected:**

- `tests/view/hints-program-panel.test.mjs:6-7`, `tests/view/hints-maps-screen.test.mjs:5-6`, `tests/view/add-rule-reason.test.mjs:7`: the headers still say their cases fail until a slice that is now in the branch.

**Unread material:** none

**Searches not found or unclear:** none
