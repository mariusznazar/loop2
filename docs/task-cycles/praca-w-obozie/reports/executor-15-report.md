# Report: executor of slice 15

**Status:** done

## Files and commit

Commit `cc456451` „feat: :sparkles: set in the details of a thing of the chest how many the camp leaves” (branch task/praca-w-obozie).

| File | + | - |
| --- | --- | --- |
| `src/browser/view/chest-leave.tsx` (new) | 75 | 0 |
| `src/browser/view/chest-grid.tsx` | 26 | 5 |
| `src/browser/view/headquarters.tsx` | 8 | 1 |
| `src/browser/view/headquarters-entry.ts` | 6 | 0 |
| `src/browser/headquarters.css` | 22 | 0 |
| `tests/view/chest-leave.test.mjs` (new) | 234 | 0 |
| `tests/view/chest-discard.test.mjs` (outside *Change*) | 1 | 1 |
| `guidelines/coding-browser-module.md` (outside *Change*, as the handoff's note asks) | 1 | 0 |

`chest-discard.test.mjs`: its helper `field()` took the first `input` of the details, which is now the new field; the selector is now `.chest-discard input`. No assertion changed.

## Checks

- Failing run, `chest-leave.tsx` made to draw nothing: `npm test -- tests/view/chest-leave.test.mjs` exit 1, 5 of 5 fail on the assertion „the details have the field”. A run before that assertion existed also exited 1, on `TypeError` of a null field.
- First run with the code: the same command exit 1 (4 pass, 1 fail). The fault was my test's: it looked for the tile title `patyk` with the wrong case. Fixed; rerun exit 0, 5 pass. Rerun after the last comment edit: exit 0.
- `npm test -- ` exit 0 on each of `tests/view/`: `chest-discard` (11), `headquarters-screen` (70), `item-details` (13), `over-screen` (29), `camp-report` (10), `chest-pieces` (5), `archetype-choice` (7), `wearable-words` (10).
- `npm run typecheck` exit 0; `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `npx eslint` on the changed TS and test files exit 0; `npx prettier --check src/browser tests/view` exit 0; `node tests/quality/eslint-size-rules.mjs` exit 0, nothing over a threshold.
- Not run: the full gate and the rest of `tests/quality` (CI).

## Own-work check

The requirement most likely to be missed: a number typed must not be lost when the details close before the field is left. Checked by the case „a number typed when „✕” or Escape closes the details is taken” and in the browser (✕, Escape, click outside, tap on the layer): all taken.

## Walk

Windows 11, Chromium (playwright-cli, headless), `npm run local` at `https://127.0.0.1:64796`, made-up account, state composed (12 patyk, 5 jagoda, 2 tłuk). Computer layout 1280 × 720 with mouse; phone layout 360 × 740 with touch.

The change in the user's words: the details of a thing of the chest have a field „Zostaw co najmniej” with one sentence under it. Shared code touched: the details block of the chest, above the throwing-out controls.

| Case | By what | Verdict |
| --- | --- | --- |
| Field at 0, over the sentence and the throwing-out controls | phone, berry never set | pass |
| Set, close, open shows the number | computer: Enter, ✕; phone: tap, ✕ | pass |
| Typed, then Escape or a click or tap outside | computer and phone | pass |
| Number stands after reload | both layouts | pass |
| One number for the two tłuki | computer | pass |
| Wrong entry: message in `warning`, window stays in sight | computer (counted), phone (piece) | pass |
| Tab counter counts all pieces (19 / 60) | computer | pass |
| Card of Wiedza has no field | `#/wiedza`, no element with the label, no such text | pass |
| Phone measure with the sheet open, also with the message | `phone-measure.js`; controls of the sheet 48 px high | pass: nothing scrolls sideways, no text over its frame |
| Side observation | | see below |

What I did not check: setting a number at a piece by touch (by touch only its wrong entry; the set was by mouse); Firefox and Edge; the browser's Back while the field has the focus. The camp's use of the number, its words on the card and in the report, and „Zacznij od nowa” belong to other slices and were not walked.

Side observations:
- The phone measure lists the menu, tabs and tiles under `touchAreasSmallerThan48` while the sheet is open: the sheet and its layer cover them.
- In the computer layout the window of patyk is about 680 px of 720 px high with the field (700 px with the message); it fits, and a lower window scrolls its content.
- In the computer layout the message of a wrong entry appears when the field is left and moves the throwing-out buttons down, so a click aimed at them right then may miss. Guess from the layout, not tried.
- A number typed and not yet committed is lost at a reload (seen in an aborted first run) and, I guess, at Back.
- Console: only the two 401 of `/api/account` before signing in.

Screenshots (made-up account, no address shown):
- ![details with a wrong entry, computer layout](https://github.com/mariusznazar/screenshots/blob/863c4f2a97c29d717277ebd1730611701fb847c1/loop2/praca-w-obozie/slice15-leave-desktop.png?raw=true)
- ![details of jagoda, phone layout](https://github.com/mariusznazar/screenshots/blob/863c4f2a97c29d717277ebd1730611701fb847c1/loop2/praca-w-obozie/slice15-leave-phone.png?raw=true)

## Choices (rejected way, cost if wrong)

- A number is taken on Enter and on leaving the field, as the shared field commits (D-395), and then goes at once to the act. Rejected: taking each keystroke, which would hold the camp to `1` and `10` while the player types `100`, with the clock running. Cost if wrong: an `onType` handler instead of `onCommit`.
- Message of a wrong entry: „Wpisz liczbę całkowitą od 0 do 60.” (60 is the chest capacity), after the wording of the trip plan. The plan gives none.
- The field has a visible name „Zostaw co najmniej” over it (`input-field-label`), hidden from a screen reader, which reads the field's own label.
- A stored number above the capacity shows as the capacity (slice note, D-386).
- Whether the message stands is held by the grid, not by the component, so the block is placed by its new height (the same way as the throwing-out controls).
- The field is keyed by the kind, so a rejected text does not pass to another kind; between two pieces of one kind it stays.

## Foundation entries

- The line `decision: D-503 "The details of an item of the chest hold also …"` stands at the case of the shared number. No line for D-1008: no case of this file holds the camp's side; the sim tests already quote it.
- D-503 *Verification* says „No invariant and no test checks … „Zostaw co najmniej” in the details”. A test now holds „a number of its own for each flint” (one number for the kind). „In the card of the screen Wiedza” is still held by no test (walked only). The tile shape is untouched. The entry is not changed.

## Other places that state what changed

Searched with `rg -U` over tracked files (without `.the-way` and `foundations`): „under the content”, „controls that throw”, „under the details”, „Pod treścią szczegółów”, „Zostaw co najmniej”.

- Changed: the header and props comments of `chest-grid.tsx`, the comment on `leaveAtLeast` in `headquarters.tsx`, the file table of `guidelines/coding-browser-module.md`.
- Only named, still true: `guidelines/styleguide-browser-view.md:1127` (outside *Change*; the field and „Wszystkie” of throwing out still stand under the content, now below the new field); `src/browser/view/chest-discard.tsx:2` (outside *Change*; same).
- Repeat, only named: the `mount` helper of `tests/view/chest-leave.test.mjs` (the store stand-in, the tab and the tiles) repeats most of `mount` in `tests/view/chest-discard.test.mjs` (outside *Change* but for the selector). `tests/view/chest-leave.test.mjs` differs in the field it looks up.

## Reaches beyond the dispatch

- `chest-grid.tsx`, `headquarters.tsx`, `headquarters-entry.ts`, `headquarters.css`, `chest-discard.test.mjs`: files changed, read whole.
- `sim/chest-leave.ts`, `over-screen.tsx` and `.css`, `item-details.tsx` and `.css`, parts of `styles.css`, `rule-pick.tsx`, `trip-plan.tsx`: to see how the field commits and how the block closes, and for the look.
- D-1008 at the range of the handoff; `loop2-play` sections „Save the console”, „Compose a game state”, „Show a screenshot”: to put things into the chest and end the check.

## Working copies

`.runs/executor-15/` (red-run copy, scripts, logs, screenshots clone) and `.playwright-cli/` of the worktree: removed. Kept by the play skill until the end of the cycle: `.runs/checks/slice15-console.txt` and `slice15-console-files.txt` in the worktree. The local game is stopped and the browser closed.

## Unread material

`loop2-play` was read in the ranges given plus the sections named above; `task.md` only at line 53 (To do 11 with its neighbours 50-55). Nothing else.

## Searches not found or unclear

- The plan says a number the field takes goes „at once”; the shared field takes it on Enter or leaving. Read as the first choice above.

## Problems

None beyond the side observations.
