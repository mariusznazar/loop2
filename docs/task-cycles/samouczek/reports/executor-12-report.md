# Report: executor of slice 12, task samouczek

**Status:** questions

Committed: the hint stack of the column of the program (hints 4, 7 at the band, 8, 5), the tracker
given to both panels by the acts, and `c7f379ed` named in `.git-blame-ignore-revs`.
Not committed: hint 7 in the window of a rule (questions 1, 2), and nothing of the tests
(questions 3, 4). A proposal that I built, tried and reverted is kept beside this report as
`executor-12-proposal.patch` (`git apply --check` passes on the head).

## Commits and files

- `c94cb09b` chore: git blame skips c7f379ed
- `20883870` feat: the program panel of a map run draws the stack of the hints of the column

| File | Added | Removed |
|---|---|---|
| `.git-blame-ignore-revs` | 3 | 0 |
| `src/browser/view/program-panel-acts.ts` | 5 | 4 |
| `src/browser/view/program-panel.tsx` | 95 | 1 |

`src/browser/view/rule-window.tsx` is not changed by a commit.

## Questions

### 1. May the slice change `rule-panel.tsx` and `program-panel.css`? (plan and code disagree)

- The plan expects: `rule-window.tsx` draws hint 7 "right under the window's header and the sentence
  of D-302" and tells the tracker `began` at the pick, with a *Change* that holds neither file below.
- Found: the header (`div.rule-panel-top`), the sentence (`p.rule-panel-note`) and the handler of a
  pick (`choose`) all stand in `src/browser/view/rule-panel.tsx`. `rule-window.tsx` gives only the
  heading's string, the bar and the reach Hook. A pick of the action already held commits no
  program, so the panel above cannot see it. Also `section.rule-panel` is a flex column with a gap,
  so a stack of no height still moves the fields down by one gap, which needs one rule in
  `src/browser/program-panel.css` ("moves nothing", D-482).
- Why it matters: without these files I could only insert nodes into React's tree and listen on the
  DOM from outside.
- Recommended: add both files to the slice's *Change*. The proposal adds about 10 lines to
  `rule-panel.tsx` (the size test passes) and 5 lines of CSS; the logic stands in `rule-window.tsx`.

### 2. Test "on Programy, once brought back, the pick of „Zapal — ognisko” in a window shows hint 7 right under the window's header" (`tests/view/hints-program-panel.test.mjs:583`)

- Requirement: "in the window of a rule, right under its header and the sentence of D-302, over its
  fields" (Choice C12); the styleguide puts „✕” at the right end of that header.
- The case expects `frame.parentElement.previousElementSibling` to be `.rule-panel-heading`, which is
  the `h3` inside `div.rule-panel-top`, beside „✕”. The stack after the whole header has
  `.rule-panel-top` as its previous sibling. To pass the case as written, the stack must stand inside
  the header row between the heading and „✕” (the hint's „✕” then comes before the window's „✕” by
  Tab while drawn below it), or the header's markup and styles must be rebuilt for this sibling.
- Tried: the natural placing, `{hint}` after the sentence in `rule-panel.tsx`, with this expected
  element changed: all cases of the file pass. I did not run the case as written against it; by the
  markup its previous sibling there is `.rule-panel-top`.
- Recommended: change the expected element to `.querySelector(".rule-panel-top")` (in the patch).

### 3. Test "hint 8 stands while the copy differs from its program, and goes after „Zapisz w programie”, „Porzuć zmiany” and an edit that undoes the change" (`tests/view/hints-program-panel.test.mjs:378`)

It contradicts the requirement in three places:

- Its game's copy holds one rule, so „+ reguła” makes two, and hint 5 stands too ("dwie reguły liczy
  się w całej kopii", To do 1; it lasts to the end of the run). The case expects `["copyChange"]`
  alone. This is where it fails on the committed code: got `["copyChange","ruleOrder"]`.
- After „Zapisz w programie” hint 8 has stood and its moment is over, so it counts as shown; D-482:
  "A hint that has been shown does not come back". The case expects it again after the next edit.
- „+ reguła” then „Usuń” does not undo the change: "ta sama miara co linia „Niezapisane zmiany w
  kopii.”" (To do 1) is `copyHasUnsavedChanges`, which compares whole data, identity counters
  included. The case expects the hint gone.
- Tried: the committed code, then the proposal with each point removed in turn (hint 5 filtered out:
  failed on the second point; a fresh page for each way: failed on the third, got `["copyChange"]`).
- Recommended (in the patch): each of the three ways in a fresh page, asserting on hint 8's frame
  alone, the undoing edit being a pick of „Zapal — ognisko” and back to „Eksploruj”.

### 4. Test "the question stands under the band of a discovery and directly above the heading of the copy, ..." (`tests/view/end-question.test.mjs:835`)

- Passes on the base (17/0), fails on the committed code (16/1): it compares the whole list of the
  panel's children, and the stack `hint-place` now stands between `copy-section` and
  `program-editing`, where the task puts it (To do 1, Choice C12). The cause lies in the
  requirement; the file is outside the slice's *Change*, so I did not change it.
- Recommended: compare the list without `hint-place` (in the patch).

### 5. What takes the focus when a window of a rule closes onto a row under a hint?

- Defect of the committed state, found in the browser: `useCoverBelow` (`rule-window.tsx`) removes
  `inert` from every row of the list that is not under the window, and from all rows at each of its
  cleanups; the frame of a hint does not set it again. After any window has stood, the rows and the
  group header under the frames are reachable by the keyboard (probe `executor-12-probe-reach.js`:
  `rule-list-row 1.1 ... REACHABLE`, `rule-list-header ... REACHABLE`). Styleguide, "Hints of the
  tutorial": "To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi".
- The fix in `rule-window.tsx` (the Hook gives back only what it took; in the patch) closes that, and
  opens the other side: „✕” and Escape give the focus to the rule's row ("oddają fokus wierszowi
  reguły"), which under a frame becomes `inert`, and the focus falls to the page ("Focus does not
  fall to the page"). Seen: empty copy, „+ reguła”, „✕” of the window: `document.activeElement` is
  `BODY`. This is the first edit of a new player.
- Ways: (a) take the fix, and where the row that gets the focus lies under a frame give the focus to
  that frame's „✕” (needs code in `program-panel.tsx` or `react-hint.tsx`, a case, and a sentence in
  the styleguide); (b) the frame leaves in reach the element that holds the focus
  (`react-hint.tsx`; the covered row stays operable while focused); (c) leave the committed
  behaviour (covered rows reachable by keyboard; no focus loss).
- Recommended: (a). It keeps both rules about what is covered and about the page; its cost is that
  the focus after closing is not on the row. I did not commit the fix alone, since alone it trades
  one fault for the other.

## The proposal (not committed)

Logic in `rule-window.tsx` (`useWindowHint`, `endRunWindowHints`), wired in `program-panel.tsx` and
`rule-panel.tsx`. Its choices, each with the way rejected and the cost if wrong:

- Which panel's window began the moment is held in a `WeakMap` keyed by the tracker object, shared by
  both panels, so only that window draws and ends it. Rejected: a flag per panel, by which the second
  panel's pick would take over and end the first one's moment. Cost: module-level memory.
- The end of a map run ends a moment begun on the run's screen from either panel's `update`, because
  `run-entry.ts` gives the run panel no result once `state.run` is null (an `„Zakończ”` with nothing
  unsaved); the panel of Programy gets it. Rejected: the run panel alone, which would leave the
  moment standing until the next send. Cost: the end depends on Programy being a living screen.
- `ended` is called in a microtask, outside any drawing, since it counts through an act of the store,
  which draws. Rejected: calls in each closing handler, which miss the question of D-173 and the end
  of a run. Cost: one turn of delay.
- The window of a rule counts as closed also when a window of a group takes its place or another
  program is shown. Rejected: keeping the moment through them. Cost: the hint ends earlier.
- On the screen of an ended map run a pick begins nothing (To do 1, no hint of a run on it).

Proposal results, before the `useCoverBelow` fix was added, all exit 0: hints-program-panel 19/0
(with the test changes of questions 2 and 3), end-question 17/0 (question 4), program-panel 60,
rule-window 11, program-list 23, rule-editor 82, gear-rule-panel 4, item-verb-panel 7, run-screen 25,
end-window-game 27, chronicle-game 4, previous-save 46, content identifiers, size, token values, and
ESLint on its three view files. After the fix: only `npm run build` (0) and the browser; no test and
no Prettier run. No case yet holds the fix or the end from the panel of Programy.

## Checks on the committed state

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hints-program-panel.test.mjs` | 1 | 3 pass, 16 fail: the case of question 3 and the 15 cases of hint 7 in a window (not made) |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 60/0 |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11/0 |
| `npm test -- tests/view/program-list.test.mjs` | 0 | 23/0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm test -- tests/view/end-question.test.mjs` | 1 | 16/1 (question 4); on the base `ffd174d8`: exit 0, 17/0 |
| `npm test -- tests/view/account-screen.test.mjs` | 1 | 132/1; on the base: exit 1, the same case, same message (not this slice's) |
| `npm test -- tests/view/<name>.test.mjs` for chronicle-game, end-window-game, judging-cache-page, login-card-focus, owner-panel, previous-save, uncaught-failure, run-screen, hints-run-screen, hint-tracker, hint-frame, rule-editor | 0 each | all pass |
| `npx prettier --check` and `npx eslint` on `program-panel.tsx`, `program-panel-acts.ts` | 0 | clean |

Not run: the full gate and `npm test` with no file (handoff); the foundation check (no foundation
entry and no `decision:` line changed in the commits).

No test was written first by this slice: its failing tests are slice 11's. The first run of
`hints-program-panel` was after the stack was written; its window cases fail on their assertions.

## Own-work check

Requirement judged most likely unmet: what lies under a frame is out of reach while it stands, also
around a window of a rule (To do 1, styleguide). Check: the reach probe in the running game after a
window had stood. It showed covered rows reachable (question 5): the requirement is not met.

A second doubt, from reading the code only, not reproduced: „+ reguła” commits the edit, which draws
the stack with no window, before the window opens, so a frame that the window then covers whole may
already have been counted as stood (Choice C18). Unchecked.

## Walk

Where: Windows 11, `npm run local`, `https://127.0.0.1:58262`, Chromium through Playwright CLI;
computer layout 1280 x 720 and a phone session 360 x 740 with touch. States: played from a new game,
and composed by `executor-12-probe-compose.mjs` (`empty`, `restored`) and sent by the save request of
the loop2-play skill. The build walked held the proposal; the stack's code in it is the committed
one. The rows of hint 7 in a window therefore say nothing of the head. The `useCoverBelow` fix was
built in from the "empty copy" cases on.

| Case | By what | Verdict |
|---|---|---|
| Hint 4 at the first discovery, under the copy's section, over „sprawdzane od góry” | played run, 1280 | pass |
| Hint 4 gone after „Wznów”, not back at the next discovery | played run | pass |
| Hint 7 at the band of the first stick | browser | unchecked: the play did not reach a gathered stick; the jsdom case of the stack passes |
| Hint 8 at the first edit of the copy | „Dodaj regułę z tym” | pass |
| Hint 5 at the copy's second rule; stack 8 over 5 | same | pass |
| Window from a new rule over the stack: window's controls in reach | „+ reguła” on the empty copy | pass |
| Frames' „✕” under the window out of reach | browser | unchecked: in no walked state did the window reach a frame's „✕”; the jsdom case passes |
| Rows under frames out of reach | reach probe | wrong on the committed state while and after a window stood (question 5); before any window not probed |
| Focus after closing a window onto a covered row | empty copy | committed: stays on the row; with the fix: falls to the page (question 5) |
| Proposal: hint 7 in a window of the copy, under the header and the sentence, over the fields | restored state, 1280 | pass |
| Proposal: picks „Wytwórz — ognisko” and „Zasil” with a target begin it; „✕” ends it, saved as shown | restored state | pass |
| Proposal: screen left for Programy and found again, window open; another action picked | restored state | pass: window and hint stand |
| Proposal: Escape closes the window and the hint | restored state | pass |
| Proposal: on Programy; row „Usuń” closes window and hint, saved as shown | restored state | pass |
| Proposal: the question of D-173 closes window and hint, saved as shown | restored state | pass |
| Proposal: „Zakończ” with nothing unsaved ends the moment, saved as shown | restored state | pass |
| Proposal: hint 7 ending at a death, at „Restart”, by the phone bar's „Usuń” | browser | unchecked: not walked |
| Phone 360: hint 7 in the window and hint 8 within the width, „✕” 48 x 48, no scroll to the side, no control under 48 | measure of the skill | pass |
| side observation | console and measure | no console error in the sessions after sign-in; at 360 the measure lists `div.world-area` content 330 > box 318 beside the known scene entries; no screenshot or base measure taken of it, so "do not know" whether it is a fault |

What I did not check: the cases marked unchecked above; Firefox, Edge, a real phone.

Left to a later slice: hint 1, the reason at „Dodaj regułę z tym”, „Pokaż podpowiedzi od nowa”
(slices 13a to 14).

**Screenshots:** looked at in the browser session (stack at hint 4, window under the stack of 8 and 5,
hint 7 in the window at 1280 and 360); none pushed to the screenshots repository, since the slice is
not finished. They were removed; the resumed run has to take and show them.

## Errors outside this slice

- `tests/view/account-screen.test.mjs:4428` fails on the base `ffd174d8`: after „Zakończ” and the
  answer, one more `saveGame` waits. Guess, not verified: a hint of an earlier slice comes to count
  as shown and is saved (D-207).

## Other places that state what changed

Searched `src/browser` for `createProgramPanelActs`, `ProgramPanelView`, `RulePanelView`, `HINTS`,
`ReactHints`, `hints`. Changed: the module headers of `program-panel.tsx` and
`program-panel-acts.ts`. The headers of `run-screen.tsx`, `run-entry.ts`, `state-store.ts` and the
comment of `.hint-place` in `src/browser/styles.css` stay true. No other place to name.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method's own steps.
- `plan.md`: the section of slice 11 (lines 140-147) and a search for lines naming the window files
  and choices C6, C18, to judge whether the failing cases or the plan were wrong.
- `rule-panel.tsx` whole; parts of `rule-list.tsx`, `run-screen.tsx`, `state-store.ts`,
  `programs-entry.ts`, `screen-registry.ts`, `game-view.ts`, `sim/programs.ts`, `program-panel.css`,
  `styles.css`; `run-entry.ts`, `sim/data/hints.ts`, `hint-moments.ts`: where the window is drawn,
  how results reach each panel, what undoes a change.
- `tests/view/hints-program-panel.test.mjs` whole, parts of `end-question.test.mjs`,
  `account-screen.test.mjs`, `page-document.mjs`, `test_content_identifiers.py`; `compose-state.mjs`
  and `.playwright/*.json` for the walk.

## Working copies

All removed: `.runs/executor-12/` (with the worktree of the base at `.runs/executor-12/base`, removed
by `git worktree remove --force` and `git worktree prune`, and the logs), `.playwright-cli/` (walk
scripts, composed state, screenshots). The browser is closed and the local start stopped; its
database under `.runs/local-start/` stays, as the skill says. `dist/` was rebuilt from the head.
Kept beside this report: `executor-12-proposal.patch`, `executor-12-probe-reach.js` (run by
`playwright-cli --raw run-code --filename`), `executor-12-probe-compose.mjs` (run from the root after
`npm run build` with `empty` or `restored`; it prints the saved document).

## Unread material

`none` of what the dispatch names. The proposal edited `program-panel.css` and `end-question.test.mjs`
after reading them in part only; neither edit is committed.

## Searches not found or unclear

- The plan's *Change* for slice 12 does not hold the files in which the window's header, sentence and
  pick stand (question 1).
- No source settles what takes the focus where the row a closed window names lies under a hint
  (question 5).
