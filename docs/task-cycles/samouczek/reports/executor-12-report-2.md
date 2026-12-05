# Second report: executor of slice 12, task samouczek

**Status:** questions

The five answers are taken up and committed, the doubt about counting is reproduced and corrected,
the case of `account-screen` is brought to D-207, the walk is finished on the committed build and
the screenshots are published. The walk found two faults whose correction I could not make: one
needs a choice no source settles (question 1), one a file outside the slice's *Change*
(question 2).

## Commits and files

Of this run:

- `9e390e87` feat: hint 7 in the window of a rule; the window gives back only the reach it took; the
  focus of a window closed onto a covered row; the column stack counts in the next frame
- `a0dc9cf8` test: the case of a send and „Zakończ” answers the save that carries the counted hints

Of the first run: `c94cb09b`, `20883870`.

| File | Added | Removed (this run, from `20883870`) |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 7 | 3 |
| `src/browser/program-panel.css` | 5 | 0 |
| `src/browser/view/controls/react-hint.tsx` | 86 | 16 |
| `src/browser/view/program-panel.tsx` | 33 | 6 |
| `src/browser/view/rule-panel.tsx` | 12 | 2 |
| `src/browser/view/rule-window.tsx` | 146 | 17 |
| `tests/view/account-screen.test.mjs` | 8 | 0 |
| `tests/view/end-question.test.mjs` | 13 | 3 |
| `tests/view/hint-frame.test.mjs` | 62 | 0 |
| `tests/view/hints-program-panel.test.mjs` | 277 | 61 |

## Questions

### 1. The stack is taller than the program area in the phone layout: what gives way?

- Seen on the committed build, 360 x 740, at the band of the campfire with the four hints standing
  (probe `executor-12-probe-area.js` on the `stick` state): the stack ends at y 1844, the program
  area at 1799, the area of the tabs starts at 1815. The last frame lies over „Kronika” and „Teren”,
  and both stay reachable by the keyboard (the mouse meets the frame). At 1280 x 720 the stack ends
  at 594 and the area at 939. Screenshot below, „phone, stack past the program area”.
- Three requirements cannot all hold in a short program: the styleguide, „Hints of the tutorial”
  (Choice C14): a frame covers nothing „poza swoim obszarem”; D-482: a hint „moves nothing”; what
  lies under a frame is out of reach.
- Ways: (a) while the stack stands, the program area is as tall as the stack needs, as the rule list
  grows to hold a window (D-288, „lista rośnie do jego dolnej krawędzi”): the frames stay in their
  area, but in the phone layout the areas below stand lower by the overflow and come back as hints
  go. (b) The stack takes the controls under it out of reach outside its area too: nothing moves, the
  area rule is broken and the tabs wait for a „✕”. (c) Leave it: both rules broken as now. (d) A
  stack of a limited height that scrolls: frames out of sight and a new look.
- Recommended: (a), with a sentence in the styleguide: it keeps what a frame covers and what is in
  reach, in the way the window of a rule already does; its cost is a move of the areas below in the
  phone layout. It would change `react-hint.tsx` and a case in `hint-frame.test.mjs`.

### 2. May the slice change `rule-list.tsx`, so that its own moves of the focus pass the frames too?

- Seen on the committed build (probe `executor-12-probe-rowlist.js`, `restored` state, rules added
  by „+ reguła”): „↑” of the first rule below the frames moves it under them, and
  `document.activeElement` is `BODY`. The same mechanism serves the row's „Usuń” (read in the code,
  not walked).
- The focus there is given by `RuleListView` (`rule-list.tsx`, `element.focus()` in the effect of
  `pendingFocus`), outside the slice's *Change*; the plan says nothing is added to it (198 lines of
  200). Q5's answer named a window closing; this is the list's own edit.
- Recommended: yes. Replace that call with `focusClearOfHints(element)` (no line added to the
  function, one import), a case in `hints-program-panel.test.mjs`, and widen the new sentence of the
  styleguide. Leaving it: a keyboard player who moves or deletes a rule under a frame starts again
  from the top of the page.

## What was done for each answer

- Q1: `rule-panel.tsx` draws the hint after the sentence of D-302 and tells it each pick of an
  action; one CSS rule takes back the gap.
- Q2: the case on Programy expects `.rule-panel-top`; nothing else of it changed.
- Q3: the case of hint 8 runs each of the three ways in a fresh page and reads hint 8's frame alone;
  the undoing edit picks „Zapal — ognisko” and then „Eksploruj”.
- Q4: the case of `end-question` compares the panel's list without `hint-place`, with a comment.
- Q5, way a: `useCoverBelow` gives back only what it took; `focusClearOfHints` of `react-hint.tsx`
  gives the focus to the covering frame's „✕”, called where the panel gives the focus after „✕” and
  Escape and where the window's bar gives it after a deletion; two rules of the styleguide say it.
- The doubt about counting: **reproduced** (case „a frame that the window of „+ reguła” covers whole
  from the act that drew it is not told as stood”, failing on `20883870`: „expected false, got
  true”) and corrected: the column stack reports a shown frame in the next frame of the page, reading
  the boxes then (`countsNextFrame`).
- `account-screen`: the cause is the save D-207 asks. A probe printed the waiting saves: after the
  answer to the save of „Zakończ” one more waits, with no map run and
  `hints.shown = ["streak", "noRule"]`, hints 2 and 3 of slice 10's screen of a map run, which stood
  and whose run ended. The case now expects that one save, its two hints and no run, answers it, and
  keeps every earlier assertion, the last „no call waits” included; it carries a `decision:` line of
  D-207.

## Checks

On `a0dc9cf8` content (run just before the commits):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 26/0 |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 60/0 |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11/0 |
| `npm test -- tests/view/program-list.test.mjs` | 0 | 23/0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 11/0 |
| `npm test -- tests/view/account-screen.test.mjs` | 0 | 133/0 |
| `npm test -- tests/view/end-question.test.mjs` | 0 | 17/0 |
| `npx eslint src/browser/view tests/view`, `npx prettier --check src/browser tests/view`, `npm run typecheck` | 0 | clean |

View files, one at a time, on the same code before two comment rewraps and one rewrapped line of the
styleguide, all exit 0: account-screen, body-row-cells, body-row-clothing, body-row-explanation,
body-row-motion, chronicle-game, clock, email-status, end-question, end-window-game, game-saver,
gear-rule-panel, hint-frame, hint-moments, hint-tracker, hints-program-panel, hints-run-screen,
item-verb-panel, judging-cache-gear, judging-cache-page, login-card-focus, maps-record, maps-screen,
owner-panel, previous-save, program-list, program-panel, rule-editor, rule-signs, rule-window,
run-screen, scene, shared-controls, state-store, uncaught-failure, world-area. **None fails.**

Also exit 0, before the same rewraps: `test_browser_view_token_values.py`,
`test_browser_view_focus_outline.py`, `test_browser_view_framework.py`,
`test_application_build_kitchen_sink.py`.

`python -B .the-way/elements/common/foundation_check.py`: exit 1, two errors, the same two on the
base `ffd174d8` (see „Errors outside this slice”).

Not run: the full gate and `npm test` with no file.

### Failing runs of the new cases

| Case | Seen failing by | Exit | Message |
|---|---|---|---|
| window closed by ✕ / Escape / deletion onto a row under a frame (3 cases) | the committed code `20883870` | 1 | „the row under the frames is out of reach while the window stands: expected true, got false” |
| frame covered whole by the window of „+ reguła” | the same | 1 | „a frame covered whole has not stood: expected false, got true” |
| stack that counts in the next frame (`hint-frame`) | `countsNextFrame` ignored | 1 | „nothing reported as drawn: expected [], got ["1","2"]” |
| focus for a covered control (`hint-frame`) | `focusClearOfHints` focusing the target | 1 | „the „✕” of the frame over the control: expected true, got false” |
| window of the other screen neither shows nor ends hint 7 | the owner check removed | 1 | „no frame of hint 7 in the window of Programy” |
| end of the run reaching Programy alone | the call of `endRunWindowHints` removed | 1 | „expected true, got false” |
| pick on the screen of an ended run | the guard of the ended run removed | 1 | „expected false, got true” |

Each break was restored and the files then passed. The `focusClearOfHints` focus cases of the panel
fail on `20883870` at their first assertion (reach); the focus assertion itself is held failing by
the `hint-frame` row above.

## Own-work check

Requirement judged most likely unmet now: a frame covers nothing outside its area and what it covers
is out of reach, in the phone layout where the column is short. Check: the area probe in the running
game. It showed the overflow and the tabs reachable (question 1): not met there.

## Walk

Where: Windows 11, `npm run local` of the committed head `a0dc9cf8`, Chromium through Playwright CLI,
1280 x 720 and a phone session 360 x 740 with touch, `https://127.0.0.1:50594` and
`https://127.0.0.1:62672`. States composed by `executor-12-probe-compose.mjs` (`restored`; `stick`, a
played run a few game minutes before the band of the campfire) and sent by the skill's save request.

| Case | By what | Verdict |
|---|---|---|
| Stack 4, 7, 8, 5 at the band of the first stick, under the copy's section, over the list | `stick`, 1280 and 360 | pass |
| Every control under the frames out of reach, before and after a window | reach reading | pass at 1280 |
| Window of „Dodaj regułę z tym” over the stack: window's controls in reach, the „✕” of a frame under it not | same; 360 too | pass |
| „✕” of that window onto a covered row: focus on the covering frame's „✕” | 1280 | pass |
| Deletion by the window's bar onto a covered row | 360, tap | pass: focus on a frame's „✕” |
| A frame covered whole at the draw is not saved as shown | browser | unchecked: no walked state had a window cover a frame whole; the jsdom case holds it |
| Hint 7 in the window of the copy under the header and the sentence | `restored`, 1280 | pass |
| Picks „Wytwórz — ognisko” and „Zasil” with its target; „✕” ends, saved as shown | same | pass |
| Screen left for Programy and found again; Escape | same | pass |
| Another action picked, „Zakończ” with nothing unsaved: ends and saved as shown | same | pass |
| „Restart” with hint 7 in the window: gone, saved as shown, the window stays | same | pass |
| The question of D-173 closes window and hint | same | pass |
| On Programy; the row's „Usuń” closes window and hint | same | pass |
| Hint 7 ending at a death; by the bar's „Usuń” | browser | unchecked: not walked |
| Phone 360: hint 7 in the window and the stack within the width, „✕” 48 x 48, no scroll to the side, no control under 48 | measure of the skill | pass |
| The stack within its area, phone | area probe | wrong (question 1) |
| A rule moved by its row's „↑” under a frame keeps the focus | 1280, keyboard | wrong (question 2) |
| side observation | console, measure | no console error; `contentWiderThanItsBox` lists the scene and `div.world-area` 330 > 318, whose elements past its edge are the scene's, cropped by design; with „Zasil” and a target the collapsed field „Czynność” lies under hint 7 and out of reach until „✕”, as Choice C12 places the frame |

**Rows of the first walk that still stand:** „Hint 4 at the first discovery” and „Hint 4 gone after
„Wznów”, not back at the next discovery” (played run; not walked again, and their code is unchanged
but for the frame by which the stack now counts). The rows of hints 8 and 5 and their stack are
walked again above. The first walk's two „wrong” rows (rows under frames; focus onto a covered row)
and its „unchecked” rows of hint 7 at the band, of frames' „✕” under a window and of „Restart” are
replaced by the verdicts above. Its rows „Proposal: …” are replaced by the rows above, now on a
commit.

What I did not check: the unchecked rows; Firefox, Edge, a real phone.

Left to a later slice: hint 1, the reason at „Dodaj regułę z tym”, „Pokaż podpowiedzi od nowa”
(slices 13a to 14).

## Screenshots

Repository `mariusznazar/screenshots`, branch `loop2/samouczek`, commit `44d15e6b`. Looked at before
the push: they show the made-up character and no address.

![computer, the stack of four hints at the band of the campfire](https://github.com/mariusznazar/screenshots/blob/44d15e6b8785ef80011476a3430423b2212d1bd3/loop2/samouczek/slice12-computer-stack-at-the-campfire-band.png?raw=true)
![computer, the window of a rule over the stack](https://github.com/mariusznazar/screenshots/blob/44d15e6b8785ef80011476a3430423b2212d1bd3/loop2/samouczek/slice12-computer-window-over-the-stack.png?raw=true)
![computer, hint 7 in the window of a rule](https://github.com/mariusznazar/screenshots/blob/44d15e6b8785ef80011476a3430423b2212d1bd3/loop2/samouczek/slice12-computer-hint-in-the-window.png?raw=true)
![phone, hint 7 in the window of a rule](https://github.com/mariusznazar/screenshots/blob/44d15e6b8785ef80011476a3430423b2212d1bd3/loop2/samouczek/slice12-phone-hint-in-the-window.png?raw=true)
![phone, stack past the program area (question 1)](https://github.com/mariusznazar/screenshots/blob/44d15e6b8785ef80011476a3430423b2212d1bd3/loop2/samouczek/slice12-phone-stack-past-the-program-area.png?raw=true)

## Choices, with the way rejected and the cost if wrong

Of the committed stack, not listed in the first report:

- The order of the column stack is a list in `program-panel.tsx` (4, 7, 8, 5). Rejected: the data's
  order, which puts 5 before 7. Cost: a new hint of the column missing from the list stands first.
- The column stack holds hints only while the copy is shown. Rejected: also under a saved program on
  the screen of a map run, which has no heading of a copy. Cost: a hint out of sight while a saved
  program is shown.
- A window of a rule group lies over the stack as a window of a rule does.

Of this run:

- `countsNextFrame` is a prop of the shared control, set by the column stack alone. Rejected: every
  stack counting a frame later (changes cases of slices 5 to 10, where no window opens over a
  stack); holding the report back in the panel (the control reports a hint once, before the boxes
  are final). Cost: a hint whose moment ends within one frame, or in a tab not drawn, is not counted.
- `focusClearOfHints` is called by whoever gives the focus. Rejected: the stack moving the focus as it
  takes reach, since the row is out of reach before the focus is given. Cost: each new place that
  gives the focus to a part of the list must call it (question 2 is one).
- Which panel's window began hint 7 is a `WeakMap` keyed by the tracker, shared by both panels.
  Rejected: a flag in each panel, by which the second takes over and ends the first's moment. Cost:
  memory at module level.
- The end of a map run ends the run window's moment from either panel's `update`, since the run
  panel gets no result once there is no map run. Rejected: the run panel alone. Cost: it rests on the
  panel of Programy living.
- `ended` is called in a microtask. Rejected: a call in each closing handler, which misses the
  question of D-173 and the end of a run. Cost: one turn of delay.
- The window of a rule counts as closed when a window of a group takes its place or another program
  is shown. Rejected: the moment kept through them. Cost: hint 7 ends earlier.
- On the screen of an ended map run a pick begins nothing (*To do* 1).

Invariant tests changed: none.

## Errors outside this slice

- `foundation_check.py`: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`
  quote no binding sentence of D-337; the same two on the base `ffd174d8`.

## Other places that state what changed

Searched `src`, `guidelines`, `tests` and `foundations/decisions.md` for `useCoverBelow`, „gives every
part back”, „oddają fokus wierszowi”, „oddaje fokus wierszowi”, `ReactHints` and decisions on the
focus of a closed window. Changed: the headers of `react-hint.tsx`, `rule-window.tsx`,
`rule-panel.tsx`, `program-panel.tsx`, the comments of `useCoverBelow` and `RuleWindowBar`, the
styleguide's rules „Hints of the tutorial” and „The window of a rule and of a rule group”. No decision
states where that focus goes. The comment of `useWatchedSizes` naming `useCoverBelow` stays true. No
other place to name.

## Reach beyond the dispatch

- `tests/view/page-document.mjs` (parts): the act helper and whether the page draws frames.
- `src/browser/view/rule-list.tsx` (parts) and `sim/programs.ts` (`copyHasUnsavedChanges`).
- `src/browser/sim/data/actions.ts` (a search): the action names for the composed state.
- `tests/view/account-screen.test.mjs` (the held client and the failing case),
  `tests/view/hint-frame.test.mjs` whole.
- The harness showed two rule files of the author's own on a script and on git; followed.

## Working copies

All removed: `.runs/executor-12/` (the worktree of the base at `.runs/executor-12/base`, removed by
`git worktree remove --force` and `git worktree prune`; the clone of the screenshots repository; edit
and mutation scripts, logs, walk scripts), `.playwright-cli/` (walk files and screenshots). The
browser is closed and both local starts stopped; their databases under `.runs/local-start/` stay, as
the skill says. Kept beside this report: `executor-12-probe-area.js`, `executor-12-probe-rowlist.js`
(run by `playwright-cli --raw run-code --filename`), `executor-12-probe-compose.mjs` (run from the
root after `npm run build` with `empty`, `restored` or `stick`), and from the first run
`executor-12-probe-reach.js` and `executor-12-proposal.patch`.

## Unread material

`none`.

## Searches not found or unclear

- No source settles what gives way where the stack is taller than its area (question 1).
- The slice's *Change* holds no file of the rule list's own moves of the focus (question 2).
