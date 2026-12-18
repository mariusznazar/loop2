done with concerns

# Slice 5 report — the look of the switch of joined buttons and of the badge of an item, on the page of every state

Base of the slice: `ade4a5ffe1aed0e6484edb0ebcad1d3788512de6`. Branch `task/ekran-wyprawy`, no push of the branch. `.the-way` untouched.

## Commits

- `bd52c601` test: the look of the switch of joined buttons and of the badge, failing until the rules are written (`tests/view/run-controls-look.test.mjs`, +331)
- `0f7cfcde` feat: the rules, the page of all states (`src/browser/styles.css` +78, `src/browser/kitchen-sink/kitchen-sink.css`, `kitchen-sink.tsx`, new `run-control-samples.tsx` 175 lines, the test's expected values corrected, see choices)
- `54ab91c8` docs: one comment of `styles.css` (+2 −1)

Files changed, lines (whole slice vs base): `src/browser/styles.css` · `src/browser/kitchen-sink/run-control-samples.tsx` (new) · `src/browser/kitchen-sink/kitchen-sink.tsx` · `src/browser/kitchen-sink/kitchen-sink.css` · `tests/view/run-controls-look.test.mjs` (new). The tree is clean.

## Checks (command, exit code)

| Check | Exit |
|---|---|
| `npm test -- tests/view/run-controls-look.test.mjs`, first run, before the rules (1 of 8 pass, 7 fail on assertions) | 1 |
| the same, after the rules and the corrected expected values (8 pass, 0 fail) | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` (3 tests OK) | 0 |
| `npx eslint src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/kitchen-sink.tsx tests/view/run-controls-look.test.mjs` | 0 |
| `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/kitchen-sink.css src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/kitchen-sink.tsx tests/view/run-controls-look.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |

All eight were run again after the last commit, all 0. The full gate (`npm test` with no file) was not run, as the handoff holds it back.

Failing tests: none fail after the slice. The test file is new, so no test of it exists on the base. The first failing run (exit 1) is above; of its 8 cases the 7 that failed did so on assertions (the rules were not there), the one that passed ("nothing of the badge changes under the pointer") holds a negative and could not fail yet. I saw it fail by a temporary rule `.item-badge:hover { background: var(--panel); }` appended to `styles.css` (exit 1, only that case failed), restored before the commit.

## Own-work check (WAY-164)

Requirement most likely not met: the frames of the five buttons "mieszczą się w tych 48 px" and each button is at least 48 × 48 px in the phone layout (To do 3), while the frame stands round them in `control-border` with one line between two buttons. A frame drawn on the group would add 2 px and put the frame outside the buttons' 48 px; a frame on each button doubles the line between two. The check: the test reads the cascade (corners at the two ends only, `border-right-width` 0 on four buttons and `--frame-width` on the last, no border on the group), and the browser measures what jsdom cannot. In Chromium at the phone setting (360 × 740, touch, `phone: true`) on the built page of all states: each switch is 240 × 48 px, each of the five buttons 48 × 48 px with 1 px frame inside; the list of buttons under 48 px is empty; the page scroll width is 360. In the computer layout: each button 36 px high, 10 px side padding, 13 px text, corners 6/0/0/6 px at the ends; the one in force `rgb(251,244,234)` (= `--selected`) with text `rgb(26,18,8)` (= `--on-accent`), frame `rgb(122,107,88)` (= `--control-border`); under a real mouse pointer the button not in force `rgb(41,34,28)` (= `--highlight`), the one in force keeps its fill; at the keyboard focus (Shift+Tab, Tab) the ring is 2 px solid `--focus`, the button `position: relative`, Enter moves `aria-pressed` to it. The badge: `rgb(41,34,28)` fill, `1px rgb(48,40,31)` frame (= `--divider`), 6 px corners, padding 4 8 px, gap 6 px, text 13 px `rgb(251,244,234)` (= `--text-strong`), icon 16 × 16 px in the same colour; the long text in the 360 px box breaks to three lines (64.6 px high), `scrollWidth` = `clientWidth` (358), no ellipsis.

The 44 px height and 9 px padding of the mock-up's phone switch (line 65) are not drawn; the 48 px touch target holds, as the plan gives.

## The walk (walkthrough.md)

The change alters what a user sees in the running product only on the page of all states (`npm run kitchen-sink`): the header of the screen of a map run draws the switch in Slice 8a, the badges of the world in Slice 13, which walk them. `.joined-switch` and `.item-badge` are drawn by no screen of the game yet; the existing `.button.pace` buttons of `run-header.tsx` are no `.joined-switch` and no rule of the slice reaches them. Where: Windows 11, Chromium by Playwright CLI 0.1.22, `http://127.0.0.1:53977/` (the built page of all states served from `dist/kitchen-sink/` by a one-line Express server in my directory; `scripts/kitchen-sink.mjs` was run with `--build-only` so that no browser of the human opened).

Plan and verdicts:

| Case | By what | Verdict |
|---|---|---|
| 1. The page draws the new section without console error | CLI, console log of the load | passed; the one `[ERROR]` is a 404 of `/favicon.ico`, no code of the slice; the VERBOSE password-field notes are the existing forms |
| 2. Switch in the computer layout: sizes, roles of the button in force and not, frame, corners | CLI `run-code`, computed styles of the 5 buttons | passed (values above) |
| 3. Each of the five buttons in force, one under another | CLI, `aria-pressed` and screenshot | passed |
| 4. Under the pointer: not in force on `highlight`, in force keeps the fill | CLI real mouse hover on button 1 and 3 | passed |
| 5. At the focus by the keyboard | CLI Shift+Tab, Tab, computed outline | passed |
| 6. Locked switch (state disabled) with the one in force kept | screenshot of the page, column "wyłączony" | passed by reading the screenshot, which shows the texts grey and the fill kept; no measurement of the locked fill in the browser (the test holds it) |
| 7. Phone layout at 360 px with touch: every button ≥ 48 × 48, frames inside, no side scroll, a tap moves the selection | CLI with `.playwright/cli.phone.config.json`, `page.tap` | passed (values above); the page itself scrolls 360 = 360; the panel of the table scrolls inside itself, as its sample table always did |
| 8. Badge: name alone, with a count, with the words of wear | CLI computed styles, screenshot | passed |
| 9. Badge with a text longer than its line in a 360 px box | CLI, geometry | passed (grows down, breaks, no ellipsis, no overflow) |
| 10. Badge under the pointer changes nothing | the page's sample is the badge at rest, read in the screenshot; the rule absence by the test | passed by screenshot and by the test; not measured with a real mouse in the browser |
| 11. Each state that does not apply has its reason | page, screenshot | passed for the columns visible (default, hover, focus, "wyłączony" partly); the columns error, empty, loading lie to the right of the visible panel and I did not scroll to them in the browser; their texts are in the source of the sample (`run-control-samples.tsx`, `NOT_APPLYING`) |
| 12. Side observation | — | see below |

Not checked and why: the columns error, empty, loading of the table by eye (see case 11); the Firefox and Edge check of the styleguide, which is the human's; the header of the game at 360 px with „Pauza” and „⋯” (Slice 8a, which draws the switch there; the budget 344 px is arithmetic: with the 240 px switch it is even narrower than the plan's 344 px because the frames are the buttons' own and add nothing); the walk of badges in the world (Slice 13); the „⋯” control (not in this slice's Goal). What fell wrong: nothing in the product. Observed, outside the scope: none.

Screenshots (made-up values only): 
- ![the switch and the badge of an item in every state, computer layout](https://github.com/mariusznazar/screenshots/blob/ce4d09cc909ab21bd0bc242ced2cdd6a652b303f/loop2/ekran-wyprawy/slice5-kitchen-sink-switch-badge-desktop.png?raw=true)
- ![the switch in the phone layout](https://github.com/mariusznazar/screenshots/blob/ce4d09cc909ab21bd0bc242ced2cdd6a652b303f/loop2/ekran-wyprawy/slice5-kitchen-sink-switch-phone.png?raw=true) (this one crops the section badly: the panel stood scrolled; it shows the phone buttons, not a full view)

Pushed to branch `loop2/ekran-wyprawy` of `github.com/mariusznazar/screenshots`, commit `ce4d09cc909ab21bd0bc242ced2cdd6a652b303f`.

## Choices (with the way rejected and its cost if wrong)

1. **The frame is the buttons' own**, not a border on the group: each button keeps `border: 1px` from `.button`, `border-right-width: 0` except the last, corners rounded on the first and last. Rejected: a border on `.joined-switch` and none on the buttons — 50 px high in the phone layout, the frame outside the 48 px the task puts the frame inside. Cost if wrong: the switch is 2 px narrower and shorter in the computer layout than a framed group; one rule to change.
2. **The button in force keeps `border-color: control-border`**, not the `selected` that `.button.selected` gives a button in a plain group: the task asks the frame and the lines in `control-border`. Cost if wrong: one declaration.
3. **A locked switch** (no source of the task or of the foundation says how): every text in `text-disabled` and the one in force keeps the `selected` fill, so that the value in force is read. Rejected: no fill when locked (the value in force would not show). Cost if wrong: one rule (`.selected:disabled`). The contrast `text-disabled` on `selected` was not computed against any threshold (D-42 gives none for `text-disabled` text).
4. **The weight of the text of the button in force** is not raised (the mock-up's line 64 has `font-weight:500`); the task and D-40 say nothing of it. Cost if wrong: one declaration.
5. **The hover sample on the page** puts the second button under the pointer and the one in force is the third; the focus sample rings the second button alone. For that I changed the one allowed rule of `kitchen-sink.css` that draws the ring: its second selector has one more `:not(.joined-switch > .button:not(:nth-child(2)))`, so the rule still has two selectors and `outline` is declared nowhere else (the invariant test passes). The selector uses a complex selector inside `:not()`, supported by Chromium and current browsers. Rejected: ringing all five buttons (looks like five focused buttons).
6. **Page layout**: a section of its own, "Przełącznik złączonych przycisków i plakietka przedmiotu w stanach", after the section of the controls, as a table with the seven states. For the "each button in force" row the default column holds five switches one under another and the other columns hold a reason that the states stand in the row above; for the badge the hover column shows the badge as at rest (nothing changes) and the long text shows only its resting look. Cost if wrong: only the page.
7. **The icon of the badge samples** is the first resource's icon from the data (`Object.values(RESOURCES)[0].icon`), not a named one (D-18). The texts „Patyk”, „Patyk 3”, „Tłuk — 14/20 ciosów” and the long text are made up for the page; the wear form is that of D-467.
8. The test's first expected values `"0"` and `"currentColor"` were my mistake about how jsdom writes a value (`0px`, `currentcolor`); I corrected them in the same commit as the rules, not an assertion weakened: the case still demands the same corner and fill.

## Test notes

- The test reads the declarations of the sheet by the cascade, as jsdom drops shorthands with `var()` and applies no media block. That is the way of `shared-controls.test.mjs` (see repeats below).
- Breaks named per case are in the comments above each case of the file. Mutations considered: dropping `.selected` override → cases 1, 2, 3 fail; a `min-height` in my switch rule → case 4's phone read fails; the last button without `border-right-width` → case 5; a hover rule for the badge → "nothing changes under the pointer" (seen); `overflow: hidden` or `text-overflow` on the badge → the last case.
- The focus ring of the control in a real browser is not testable in jsdom (D-88); it was read in Chromium (own-work check).
- An invariant's test seen failing: none of the invariants was changed or added; `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_application_build_kitchen_sink.py` passed at first run and after.

## Other places that state what changed

Searched (rg over the files git lists, outside `.the-way`): "przyciski tempa", "pace button", "button of the pace", `joined-switch`, `item-badge`, "przełącznik złączonych", "badge of an item", in the repo, and by the distinctive words of the rule (pace, joined, badge, selected). Changed in my files: the comment above `.button.small` … `.button.pace` of `src/browser/styles.css` (now says the switch replaces the padding and the text size). Named, outside my *Change*, not changed:

- `guidelines/styleguide-browser-view.md:388-390` (rule "States of shared controls", button): „Przycisk wybrany w grupie ma ramkę w `selected` i tekst w `text-strong` (D-40); ten wygląd zachowują przyciski tempa (D-276).” — states the pace buttons keep the look of a button chosen in a group; after this slice the pace buttons of a joined switch are filled with `selected`, text in `on-accent` (To do 16 names this sentence for change).
- `guidelines/styleguide-browser-view.md:1167-1168` (rule "Main button, secondary action and tab"): „Przyciski tempa (D-130) zostają przy wyglądzie przycisku wybranego w grupie.” — the same.
- `guidelines/styleguide-browser-view.md:1108` and `:1138`: „przyciski tempa 36 px z tekstem 13 px” and the phone 48 px — consistent with this slice for the switch (36 px, 13 px; 48 px phone); the mock-up's 44 px is not used. No change needed.
- `guidelines/styleguide-browser-view.md:733-769` (rule "The kitchen-sink page"): lists what the page shows; does not yet name the switch of joined buttons and the badge of an item (D-501 is in its *Decision* list already). Not mine to write.
- `src/browser/run-screen.css:146` (comment: „whose look they take from the pace buttons”), `src/browser/view/controls/react-button.tsx:40` (comment of the variant `pace`), `src/browser/view/run-header.tsx:5-8, 61, 136-142` (the pace buttons drawn as plain `ReactButton`s, `selected`, until Slice 8a moves them to `ReactJoinedSwitch`): state the old pace buttons; Slice 8a owns them.
- `foundations/part_map.md` and `foundations/decisions.md` hold no state of mine.

Repeats (WAY-420): (a) `STATES` (the seven states with their Polish names) in `run-control-samples.tsx` repeats `STATES` of `control-samples.tsx:41-49` word for word; (b) `specificity` and `resolved` of `run-controls-look.test.mjs` repeat `specificity` and `resolved` of `tests/view/shared-controls.test.mjs` (lines about 1360-1420; mine drop the helper's long comment and are otherwise the same; `lookOf` is shorter). The files of both merges (`control-samples.tsx`, `sample-parts.tsx`, `shared-controls.test.mjs` and a new helper under `tests/view/`) are outside my *Change*, so I name them and merge only if the orchestrator sends me back; the merge would export `STATES` from `sample-parts.tsx` and the two helpers from a new `tests/view/stylesheet-cascade.mjs`. No drift between the repeats that I saw.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: named by `SKILL.md`, read whole.
- `foundations/decisions.md:14556-14570` (D-467) and a grep for D-396's binding sentence (line 5707): to quote the sentences of the `decision:` lines exactly. The D-467 quote of the plan's To do 9 is in a *Verification* `violates:` line, not a binding sentence, so the case of the long text has no `decision:` line.
- `tests/view/shared-controls.test.mjs` (the helpers `resolved`, `specificity`, the stylesheet-with-pointer approach and the cases of the switch and the badge, lines about 1360-1470, 4497-4640) and `src/browser/kitchen-sink/control-samples.tsx` (lines 1-330, 700-900), `tests/invariants/test_browser_view_focus_outline.py` (the module docstring and the findings function): to follow the style of the neighbouring samples and tests and to know what the focus invariant allows. A selection gap of the handoff: it named `sample-parts.tsx` and not `control-samples.tsx`, the model of the table of states, and not the focus invariant, which constrains the page's stylesheet.
- `scripts/kitchen-sink.mjs` and `.claude/skills/loop2-play/SKILL.md` sections "Operate…", "Check the phone layout", "Show a screenshot…", "End the check" for the walk.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-730, 729-1230 (through the rule "A line at a text takes the colour of that text") and 1600-1659; not read: lines 1227-1599 (rules "A name typed by the player…" to "The screen Mapy": menu, program editor, screens Siedziba, Postać, Mapy) — I searched them by their headings and none names the switch of joined buttons or the badge of an item. Read in part, not whole.
- `guidelines/testing.md`: read lines 1-155 and 325-437; not read: 155-325 (Trust boundaries, AI in tests, mutation testing, flaky tests, register of flaky tests) — none concerns a test of the look of a stylesheet. Read in part, not whole.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: whole.
- `src/browser/styles.css`: the four ranges of *Read* (422-470, 794-890, 1173-1240, 1422-1546) plus 370-422, 470-520, 1160-1250, 1355-1385, 1415-1445 as the rules I edit stand in; the file as a whole (1890 lines) was not read whole; I changed it in two places by anchors.
- `src/browser/kitchen-sink/control-samples.tsx`: read lines 1-330 and 700-900 only, as a model.
- Mock-up `przejscie.html`: lines 10-16, 58-66, 88-93, 150-163, 195 only, which the plan names; line 195 printed nothing in the range I printed (the file's line 195 held no content of the switch in what I saw) — I took the pace buttons from line 61-65.
- The passages of the foundation: D-40 whole (5166-5188) read; D-45 (5263-5277), D-501 (5756-5772) and the glossary entry "badge of an item" were not read as entries — D-501's sentence is quoted in the existing tests and in the grep above; D-45 not read.

## Searches not found or unclear

- The frozen task's To do 3 says „Cykl sprawdza nagłówek przy 360 px w przeglądarce”: not this slice's (header, Slice 8a); I checked the arithmetic only.
- The handoff gives the mock-up lines „61–65 and 90–92”; line 195 (pace button in force on the phone, To do 2 „linia 195”) printed nothing recognisable when I printed it alone; no consequence for the look I drew.
- I found no recorded rule for the look of a locked switch of joined buttons (choice 3) or for the weight of the text of the button in force (choice 4).
- `npm test -- <file>` printed nothing of the number of tests for the Python cases that I could quote beyond "Ran 3 tests … OK" for the kitchen-sink invariant.

## Working copies

All stood in my directory `.runs/slice-5/` or in the ignored `.runs/` and `dist/`, and were removed by full path: `.runs/slice-5/` (the server script, measure scripts, build log), `…/.runs/screenshots/` (the clone of the screenshots repository), `…/.playwright-cli/` (screenshots, snapshots, console logs of the CLI), `…/dist/kitchen-sink/` (the built page), `…/.runs/s5-*.txt` and `…/.runs/slice5-*` (outputs of the checks and a backup of `styles.css`). The one-line server on port 53977 was stopped. Left in `.runs/`, not mine: `quality-venv/`, `slice-1/`, `task-cycles/`, `npm-ci.log`, `probe1.txt`. `dist/browser/` and the rest of `dist/`, rebuilt by `npm test`, stay (ignored build output).

## Questions / concerns

- Concern: the two sentences of the styleguide (`:388-390`, `:1167-1168`) say the pace buttons keep the look of a button chosen in a group; they are now stale for the switch. Another step must change them (To do 16 names the first).
- Concern: choices 3 and 4 (the locked switch, the text weight of the button in force) are mine where the task is silent; the reviewer may want a recorded answer.
- Concern: the page shows the badge on `highlight` inside `.sample-panel` (`panel`); on the real card the badge is lighter than its card, as the page shows.
