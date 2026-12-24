# Executor report, slice 14: the walk of the marks and the advice in the running game

**Status:** done with concerns

Worktree `the task's worktree`, branch `task/podpowiedzi-bledow-programu`, clean after the commits.

## Concerns

1. **On the phone run screen the lit part of the advice can lie under the sticky tab bar.** Measured at 360 x 740: after closing the editing of rule 2.4, the marked sentence of rule 1.1 stood at y -37 to 53, the tabs (Program, Kronika, Plecak) at 0 to 56, and the card at 65 to 296. So the card stood and the lit sentence did not show. Read in `src/browser/view/controls/react-tutorial-step.tsx`: `laterScroll` does not scroll while at least half of the element is inside the window, and it counts no stuck zone against the element; the tab bar carries no `data-tutorial-clear`. This is the step control's general behaviour, not code of this task or of my *Change*; not corrected. My guess, not checked, is that other steps of later moments on that screen do the same.
2. `guidelines/styleguide-browser-view.md:1581` still says of `src/browser/view/rule-fault.tsx` "którego jeszcze nie ma; zmiana, która wyświetla znak, go tworzy". The file exists since slice 9. Outside my *Change*, named only.

## Commits and files (against 50cb1833)

- `0fee91cc` fix: mark the sentence of the advised rule, so an amber bar does not hide the advice (D-810)
- `aff2e958` fix: draw the mark in warning, the explanation as the styleguide gives it and the folded header with its dot (D-305, D-396)
- `85bbb507` style: format the mark tests and read the page through the element in the layout test

| File | Added | Removed |
|---|---|---|
| `src/browser/view/program-panel.tsx` | 9 | 8 |
| `src/browser/view/rule-fault.tsx` | 2 | 10 |
| `src/browser/program-panel.css` | 26 | 4 |
| `tests/view/program-panel-advice.test.mjs` (new) | 151 | 0 |
| `tests/browser/screen-layout.test.mjs` | 39 | 2 |
| `tests/view/rule-fault-both.test.mjs` | 12 | 3 |

## What fell wrong and what corrected it

| Found | Correction | Test |
|---|---|---|
| The advice did not stand where the advised first rule had an amber bar (slice 13's finding) | The panel marks the rule's sentence (`.rule-sentence`), not the row | `program-panel-advice.test.mjs`, the amber case; failed before (`expected ["10"], got []`), passes after |
| The mark was an underlined "!" in the secondary text colour, not the shared square button in `warning` (task To do 4, styleguide line 1600) | Kind `secondary` removed, `color: var(--warning)` | computed-colour assertion in `screen-layout.test.mjs` |
| The explanation stood in `text-secondary` with a divider bar, the accent button inline after the sentence (styleguide line 1603 asks `text` on `panel` and a plain button below) | CSS and the button's kind | no test of its own: look only, seen in the browser |
| The folded header lost the "·" before "Wykonano" | The sibling selector `~` | `::before` assertion in `screen-layout.test.mjs` |
| At 360 px the header's mark lay over the middle of the header (`phone-measure.js` listed it) | In the phone layout the mark goes to the right of its line | the folded-group measure in `screen-layout.test.mjs` |
| `rule-fault-both.test.mjs` (slice 10) failed `prettier --check`, which the gate would have stopped on | Formatted | prettier check |

I did not run the new assertions of `screen-layout.test.mjs` against the old code; each defect was seen in the browser before its correction.

The panel-side test slice 13 lacked is `tests/view/program-panel-advice.test.mjs`: the closed editing, the move to the next group on folding, the mark with an amber bar, the report of a disposed panel. Its three cases other than the amber one passed at once.

## Walk

Headless Chromium through Playwright CLI on this Windows computer, local start `https://127.0.0.1:56868`, made-up account at `example.test`. 1280 x 720, and 360 x 740 with touch. States composed with the simulation's functions (a program with a threshold, a contradictory and a covered rule and a group of three rules of one condition, hints shown except the advice); every map run was live and entered by hand.

| Case | Verdict |
|---|---|
| Mark after 15 real seconds, paces 1x, 2x, 16x, pause and reload between | pass. Contradictory: 8 s before the reload plus 7.1 s after resuming. Threshold: at 1x it stood at 105.8 s, about 15 s after the minute the simulation gives for the problem coming into sight (about 6 minutes after the fourth stick); inferred from a probe with another seed |
| Mark and explanation words: threshold, contradictory, covered | pass; no "Pokaż obie reguły" at the contradictory one |
| Mark stays with new numbers after a change of its own rule (6 to 7); goes after a change of another rule (gather below 4 to 10) | pass |
| Mark stands after a reload | pass (run screen and Programy) |
| Death: marks on the copy after closing the end window, and after reload-free return | pass; Programy shows none while the dead run is still held, as no "Wykonano" stands there then |
| "Zakończ" before 15 s of the threshold: all three marks on Programy at once, also after reload | pass |
| "Restart" and a new send clear the marks | pass |
| Folded group: header mark, a press unfolds and opens the first faulty rule | pass after the two header fixes |
| "Pokaż obie reguły": outline in `warning`, no background change; window too low (100 px) shows the cause | pass (threshold rule; rules adjacent) |
| Click, tap, Enter, Space on the mark open no editing; a drag from the mark lifts nothing | pass |
| 360 px: mark 48 x 48, header mark 48 x 48, `phone-measure.js` clean | pass after the fix |
| Advice on the run screen with an amber first rule, after closing an editing; not on entry | pass (computer and phone); phone placement see concern 1 |
| Advice on Programy: hides when its group folds, returns on unfolding, "Rozumiem", "Pokaż podpowiedzi od nowa" brings it back | pass (computer) |
| Side observation | the two entries above under *Concerns*; console: 0 errors at the end |

**Not checked:** the mark going after a branch is bought or the character switches program (simulation and view tests only); "Pokaż obie reguły" for the covered rule in the browser, and its scroll across groups far apart; the advice texts "Trzy pierwsze" and "Trzy ostatnie" live (only "Wszystkie"); the advice after a drag alone; the advice on Programy at 360 px; the silencing reasons of To do 2 (simulation tests). The chronicle was not saved; the console was, to `.runs/checks/executor-14-console.txt`.

## Screenshots (pushed to the public screenshots repository, D-418, D-419)

![The mark of a rule and its explanation, computer layout](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-explanation-computer.png?raw=true)

![Both rules set apart, phone layout](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/mark-both-rules-phone.png?raw=true)

![The advice of a common condition, computer layout](https://github.com/mariusznazar/screenshots/blob/5e51f3fa32901a12bc08c25973cb33fa68ff613b/loop2/podpowiedzi-bledow-programu/common-condition-advice-computer.png?raw=true)

## Checks

| Check | Exit | Result |
|---|---|---|
| `node --test tests/view/program-panel-advice.test.mjs` before the fix | non-zero | 3 pass, the amber case fails |
| the same after | 0 | 4 pass |
| `npm run build` | 0 | |
| `node --test --test-concurrency=3` over `program-panel-advice`, `program-panel`, `rule-fault`, `rule-fault-both`, `rule-editor`, `tutorial-shared-condition`, `tutorial-copy-amber`, `run-screen`, `rule-drag` (`tests/view/`) | 0 | 229 pass, 0 fail |
| `node --test tests/view/rule-fault-both.test.mjs` after its formatting | 0 | 10 pass |
| `node --test --test-name-pattern="a mark standing" tests/browser/screen-layout.test.mjs` | 0 | 2 pass |
| `python -B tests/invariants/test_browser_view_token_values.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm run typecheck` | 0 | |
| ESLint: first run on the layout test | 1 | 5 `no-undef`; after reading `document` through the element: 0 |
| `npx prettier --check src/browser tests` | 0 | after the formatting |
| `tests/quality/test_function_and_file_size.py` through `heavy.py` | 0 | 2 OK |

Not run: `npm test` (cycle limit); the other cases of `screen-layout.test.mjs`.

## Choices

- **The sentence carries the advice's mark.** Rejected: a prop through `rule-list.tsx` and `rule-row.tsx`, or a child element added to the row. Cost: the step lights the sentence, not the whole row.
- **Header mark to the right of its line in the phone layout**, with `:has`. Rejected: negative margins, which leave it over the header's middle. Cost: a wider gap between "4 reguły" and "· Wykonano".
- **Screenshots pushed** by the loop2-play skill's standing route; the handoff did not ask for them.

## Other places that state what changed

Searched for `sharedRule`, "row of its/the first rule", "first rule's row" and the CSS comment's "text-secondary" sentence. Updated: the comments in `program-panel.tsx` and `program-panel.css`. `hints.ts` names the element `sharedRule` with no statement of which part carries it. The styleguide lines 1600-1603 already describe the look the fix now draws. Named only: line 1581 (concern 2).

## Working copies

`.runs/executor-14/` (the state composer and the screenshots clone) and `.playwright-cli/` (browser scripts, state document, screenshots) in the worktree: removed. The test log `.runs/executor-14-tests.log`: removed. The local game was stopped with `npm run local:stop`. `.runs/checks/executor-14-console.txt` stays until the end of the task's cycle, as the skill gives. `.runs/review-slice-5/` left alone.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`; `guidelines/coding.md`.
- `src/browser/sim/shared-condition.ts`, parts of `fault-marks.ts`, `tutorial-layer.tsx`, `tutorial-moments.ts`, `react-tutorial-step.tsx`, `styles.css`; tests read for their helpers (`program-panel.test.mjs`, `tutorial-copy-amber.test.mjs`, `fault-marks-fixture.mjs`, `program-fixture.mjs`).

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1306-1337 and 1574-1624 only.
- `src/browser/AGENTS.md` and `guidelines/testing.md`: read whole.
- `guidelines/coding-browser-module.md`: not read.
- `plan.md`: not opened; `task.md` read to line 90.
- `rule-list.tsx` not read (not changed). `program-panel.css`, `screen-layout.test.mjs` and `rule-fault-both.test.mjs` read in ranges or not whole before the change (changed by search; the last one by Prettier alone).

## Searches not found or unclear

none
