# Report: executor of slice 15 — „Restart” says what is missing

## Status

done with concerns. The concerns: four files outside the slice's *Change* were edited, one repeat with
the simulation is left unmerged, and the window of the end does not measure its height anew when the
sentence appears (see *Choices*).

## Commit and files

`4290bfdf9` feat(browser-view): :sparkles: hold „Restart” off and say what a waiting program's set lacks
`c630a00ce` docs(browser-view): :memo: say where the focus goes when the header's „Restart” stands off

| Added | Removed | File |
|---|---|---|
| 2 | 1 | `guidelines/styleguide-browser-view.md` |
| 2 | 1 | `src/browser/kitchen-sink/pick-samples.tsx` (outside *Change*) |
| 22 | 0 | `src/browser/run-screen.css` |
| 5 | 0 | `src/browser/styles.css` (outside *Change*) |
| 42 | 9 | `src/browser/view/controls/react-more-menu.tsx` |
| 13 | 7 | `src/browser/view/end-window.tsx` |
| 89 | 9 | `src/browser/view/run-header.tsx` |
| 14 | 5 | `src/browser/view/run-screen.tsx` |
| 275 | 0 | `tests/view/restart-waiting.test.mjs` |
| 28 | 0 | `tests/view/shared-controls.test.mjs` (outside *Change*) |
| 2 | 1 | `src/browser/view/run-entry.ts` (outside *Change*, comment only, commit `c630a00ce`) |

## Checks

- Test written first: `npm run build`, then `node --test --test-concurrency=2 tests/view/restart-waiting.test.mjs`
  before any product change: exit 1, all 8 tests of that moment failed on their assertions.
- The ninth test (focus given by the screen) was added after the code. Its first runs failed on an `act`
  warning of the test itself; corrected in the test. With the `disabled` branch of
  `dist/browser/view/run-screen.js` switched off for one run it failed (exit 1, "expected true, got false"),
  and the built file was restored.
- `npm run build`, then `node --test --test-concurrency=2` over `restart-waiting`, `run-header`,
  `run-header-phone`, `end-window`, `end-window-game`, `run-screen`, `shared-controls` (all `tests/view/*.test.mjs`):
  308 of 308 pass, run again after the last change.
- Beyond the slice's list: `run-screen-phone-acts`, `entry-warnings`, `run-header-look`: 38 of 38 pass.
- `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` (queue): exit 0.
- `python -B -m unittest discover -s tests/quality -p test_styleguide_length.py` (queue): exit 0.
- `python -B -m unittest discover -s tests/invariants -p test_browser_view_token_values.py` (queue): OK, 4 tests.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx eslint src/browser tests/view/restart-waiting.test.mjs tests/view/shared-controls.test.mjs`: clean. An
  earlier run failed once (`unbound-method` on the `onRestart` prop), corrected.
- `npx prettier --check src/browser tests/view`: clean.
- For `c630a00ce`: `npx prettier --check src/browser/view/run-entry.ts` and `npx eslint` on the same file: clean. No test run again, the change is a comment.
- Not run: `npm test` and the full gate (forbidden by the handoff).

## Own-work check

Requirement most likely missed: the view holding „Restart” off exactly when the simulation's `restart`
would refuse it, since `restart` measures the backpack by the gear the character holds once the run stops,
not by the run's character. Check: the test "after the end the set is cut to the backpack of the gear the
character wears at the camp" (a `hideCarrier` put on after the completion, „Brakuje do kompletu: jagoda 3.”).
It passes.

## Walk

Windows 11, the headless Chromium of Playwright CLI, `npm run local` at `https://127.0.0.1:63690`, computer
layout 1280 x 720 and phone layout 360 x 740 with touch. State composed with the simulation and sent by the
ordinary save request (program with the switch, „Zabierz” krzesiwo 1 and jagoda 6).

| Case | By what | Verdict |
|---|---|---|
| Header: run took the set, „Restart” off, sentence under it in `text-secondary`, `aria-describedby` | computer, DOM reading and screenshot | pass |
| Chest holds the set again: „Restart” works with no sentence | save request, reload, DOM | pass |
| Keyboard „Restart” restarts, takes the set, the button goes off: focus on „Pauza”, not the page | computer, `press Enter`, `activeElement` | pass |
| Window of the end: off with the sentence under it | computer and phone, DOM and screenshot | pass |
| Window „Restart” with the set: restarts; focus on „Pauza” (computer layout) or „⋯” (phone) | keyboard press, `activeElement` | pass |
| Menu „⋯”: action off, sentence the next line, tied to it | phone, tap, DOM and screenshot | pass |
| Copy without the switch, empty chest: „Restart” works, menu holds only „Restart” and „Zakończ” | phone, save request, tap | pass |
| Phone layout: nothing scrolls to the side, no text over its frame, no touch area under 48 px (menu open, window open) | `phone-measure.js` | pass, all lists empty |
| Side observation | | one fault, corrected below; no console error |

What fell wrong: in the computer layout the sentence on one line was 289 px wide and pushed „Zakończ” to a
second line. Corrected by `.run-header .restart-entry { max-width: 20ch }` in `run-screen.css`; with the
sentence on two lines „Zakończ” keeps the line. No test holds it (layout, D-88). Restart stands higher than
its neighbours, since the column of button and sentence is centred in the row.

Not checked: an edit of the copy's list in the running game (the screen of a map run gives no edit of the
trip plan, D-180; held by a test); the warnings of an entry beside the sentence in a real window (held by the
existing tests for the case without the switch, not walked with it); the kitchen-sink page with the new
sample (not opened); a real screen reader; Firefox and Edge. Nothing left to a later slice; the walk of
„Restart” of point 3 of the task, left by Slice 4, is done here.

Screenshots (pushed to the screenshots repository, commit `1f20131f2`):

![header, computer](https://github.com/mariusznazar/screenshots/blob/1f20131f2639d21d30fb069bb419b88db974e44f/loop2/czekaj-na-komplet/restart-header-computer.png?raw=true)
![window of the end, computer](https://github.com/mariusznazar/screenshots/blob/1f20131f2639d21d30fb069bb419b88db974e44f/loop2/czekaj-na-komplet/restart-window-computer.png?raw=true)
![menu, phone](https://github.com/mariusznazar/screenshots/blob/1f20131f2639d21d30fb069bb419b88db974e44f/loop2/czekaj-na-komplet/restart-menu-phone.png?raw=true)

Console and chronicle of the walk: `.runs/checks/slice15-*.txt` in the worktree.

## Choices (with the way rejected and the cost if wrong)

- `styles.css`, `pick-samples.tsx`, `shared-controls.test.mjs`: a menu action gained `reason`, a new state of
  a shared control, whose look stands in `styles.css` (D-265) and which the guidelines ask to put on the page
  of every state and in the control's test. Rejected: styling it from the screen's stylesheet with no case and
  no sample. Cost if wrong: three small hunks to move or drop.
- The focus of a „Restart” that goes off passes to „Pauza”/„Wznów” (after the end: the button before it; in
  the window: the window; in the open menu: „⋯”). Rejected: „Zakończ”, the next button, since a second Enter
  would end the run. Cost: one function, `besideRestart`.
- `RestartEntry` and `restartMissing` stand in `run-header.tsx`, and `end-window.tsx` imports them. Rejected:
  `waiting-lines.ts`, outside *Change*. Cost: a move.
- The wrapper `.restart-entry` is always drawn, so the button is not rebuilt when the sentence comes and goes
  and keeps its focus. Rejected: a wrapper only with the sentence.
- `max-width: 20ch` in the header only; the window has room for one line. Cost: a number to tune.
- Known limit, by reading the code: `useWindowRoom` of the end window measures the fixed parts when the window
  appears and on a change of the header or the page's sentences, not when the sentence under „Restart” appears
  while the window stands. It matters only under a long notice in the phone layout. Not corrected.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for „Restart” together with focus/fokus, and
for "the header's „Restart”" and "„Restart”, the warnings".

- Changed: the doc comments of `run-header.tsx`, `end-window.tsx`, `react-more-menu.tsx`, the comment of
  `focusHeaderButton` in `run-screen.tsx`, the comment of the sample menu in `pick-samples.tsx`, the rule list
  and *Decision* line of "The screen of a map run" in the styleguide.
- Changed outside *Change*, on the orchestrator's word: the comment at `restart()` in
  `src/browser/view/run-entry.ts`, which now says that the focus goes to „Pauza” or „Wznów” where the
  header's „Restart” stands off.
- Left as true: D-501 (focus returns to „⋯” after „Restart” of the menu), the titles of the cases in
  `end-window-game.test.mjs` and `run-screen-phone-acts.test.mjs`, which run without the switch.

Code taken over:

- `restartMissing` (`src/browser/view/run-header.tsx`) repeats how `restart` in
  `src/browser/sim/game.ts:481-489` builds the holder of the backpack (`teamAtRunStop`, the character's gear,
  the run's traits). Not merged here: the orchestrator gave the merge to a slice at the end of the plan.

## Reach beyond the dispatch

- `src/browser/view/controls/react-button.tsx` (for `describedBy`), `send-card.tsx`, `maps-phone-bar.tsx`
  (how Slice 13 tied the sentence), `sim/game.ts` `restart` and `lacksWholeSet`, `sim/gear.ts`
  `teamAtRunStop`, `sim/character.ts` `backpackCap`, `sim/pieces.ts` (to compose the walk's state).
- `foundations/decisions.md` D-1022 (the role and the tie of the sentence on the map page).
- `src/browser/styles.css` `.more-menu*`, `tests/view/shared-controls.test.mjs` (menu cases),
  `kitchen-sink/pick-samples.tsx`, parts of existing view tests as models, `run-entry.ts:180-200`.

## Working copies

`.runs/executor-15/` (compose and probe scripts), `.runs/executor-15-*.py` and `.js` (edit scripts and one
saved built file), `.playwright-cli/` and `.runs/screenshots/` in the worktree: all removed. The local start
was ended with `npm run local:stop` and the browser closed. One slip: `npm run kitchen-sink -- --help` started
the preview, which ran in the background until stopped with the harness's stop; no `node` process of it was
found afterwards.

## Unread material

`src/browser/run-screen.css`, a file of *Change* with 1610 lines, was read only around the places of the header
and the window of the end, not whole. `plan.md` was searched for lines with „Restart”, the walk and the
slices, beyond the passages the handoff names.

## Searches not found or unclear

- The slice's *Change* does not list `styles.css`, the page of every state and the shared controls' test,
  which the new line of the menu needs.
- `.claude/skills/loop2-play/SKILL.md` "Compose a game state" does not say that a piece-by-piece item in a
  composed chest needs its entry in `chestPieces`; without it the game refuses the document.
