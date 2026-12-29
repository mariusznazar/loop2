# Report: executor of slice 12

- **Status:** done

## Files and commit

Commit `958b90398` `feat(browser-view): :sparkles: switch a program's trip plan to wait for the whole set` (not pushed):

| File | Added / removed |
|---|---|
| `src/browser/view/trip-plan.tsx` | +44 / -5 |
| `src/browser/program-panel.css` | +10 / -3 |
| `guidelines/styleguide-browser-view.md` | +2 / -1 |
| `tests/view/trip-wait-switch.test.mjs` (new) | +112 / 0 |

## Checks

- Test first: `node --test --test-concurrency=2 tests/view/trip-wait-switch.test.mjs` after `npm run build`, before the code: 4 of 4 failed (no switch, no „czeka na komplet”). After the code: 4 pass.
- `npm run build` exit 0.
- `node --test --test-concurrency=2 tests/view/trip-wait-switch.test.mjs tests/view/trip-plan.test.mjs tests/view/program-panel.test.mjs tests/view/program-copy.test.mjs`: 91 pass, 0 fail (run again after the last edit, a comment reflow).
- `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` (through `heavy.py`): exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1, one error (`tests/view/trip-wait-switch.test.mjs:95: the quotation does not begin a sentence of D-180`); the quotation was widened to the start of the sentence; then 0 errors.
- Beyond the slice's list: `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` (through `heavy.py`) exit 0; `prettier --check` and `eslint` on the changed TS and test files exit 0. My direct call `npx eslint -c tests/quality/eslint-size-rules.mjs <file>` exited 2 with "No files matching the pattern" (wrong way of calling it); the test above covers it.
- Not run: `npm test` and the full gate (forbidden by the handoff).

## Own-work check

Requirement most likely missed: „In the phone layout both words fit and each button holds the touch target”. Measured in the browser at a 360 px page area with touch: the buttons are 151 x 48 and 132 x 48 px, each text on one line; `phone-measure.js` gives no side scroll, no text over a frame, no control under 48 px, with the section unfolded and folded.

## Walk

System Windows 11, Chromium of Playwright CLI 0.1.22, headless, local start `https://127.0.0.1:57974` (stopped afterwards), account `agent@example.test`, state composed by `tests/browser/known-game.mjs` `knownTeam()` sent by the save request. The change alters behaviour a user sees (Programy).

| Case | By what | Verdict |
|---|---|---|
| Point 1: a map program, unfolded, has the switch over „Zabierz”, „Wchodź z tym, co jest” pressed; group named „Wejście na mapę” | Programy, 1280 x 720 | pass |
| A new program („Nowy program”) shows „Wchodź z tym, co jest” | same | pass |
| A click on „Czekaj na komplet” presses it; Enter on the focused button too, focus stays on it | same | pass |
| Folded, waiting, both lists empty: „Plan wyprawy: pusty czeka na komplet”; with a thing: icons, then „czeka na komplet” | same | pass |
| The setting holds after a reload (saved program) | same | pass |
| A camp program has no section and no switch | camp program „Obóz” | pass |
| During a map run (copy): entry of a waiting program with a whole set goes in; the screen Programy keeps the note „Zmiany tutaj nie dotykają przejścia…”; a change of the switch puts „Program ma zmiany, których nie ma w tym przejściu.” on the run screen | computer layout | pass |
| The same in the phone layout: no such line while the switch equals the copy's, the line after a change | 360 x 740, touch | pass |
| Phone layout: both buttons work by tap, hold 48 px, nothing scrolls to the side | 360 x 740, `phone-measure.js` | pass |
| Side observation | | the console holds only the ordinary 401 of the account request before sign-in; in the phone screenshot of the folded section the row carries the browser's blue tap highlight after the tap that folded it |

What I did not check: „Kopiuj” of a waiting program in the browser (the copy of the key is held by the simulation of slice 3); the chronicle entry of a switch change; „Porzuć zmiany” and „Restart” with the switch (slice 13 and 15 territory for what the screen says); Firefox, Edge and a real phone. Requirements left to later slices: what is missing under the entry button and „Restart” (slices 13 and 15). Point 1, left to this slice by slice 3, is walked above. Errors outside the task's scope: none.

The console files of the browser tool are in `.runs/checks/slice12-console-files.txt`. The browser was closed before `playwright-cli console debug` and the chronicle were saved, so only those files were kept.

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/czekaj-na-komplet`, commit `2332fa551ce6810fef094befe579de3e26fadcab`; they show only the made-up game.

![The switch in „Plan wyprawy”, computer layout, „Czekaj na komplet” set](https://github.com/mariusznazar/screenshots/blob/2332fa551ce6810fef094befe579de3e26fadcab/loop2/czekaj-na-komplet/slice12-switch-computer.png?raw=true)
![The switch in the phone layout](https://github.com/mariusznazar/screenshots/blob/2332fa551ce6810fef094befe579de3e26fadcab/loop2/czekaj-na-komplet/slice12-switch-phone.png?raw=true)
![The folded section with „czeka na komplet”](https://github.com/mariusznazar/screenshots/blob/2332fa551ce6810fef094befe579de3e26fadcab/loop2/czekaj-na-komplet/slice12-folded-computer.png?raw=true)

## Other places that state what changed

Searched tracked files outside `.the-way`, `foundations/` and `assets/` for „line of icons”, „folded line”, „Plan wyprawy … holds/shows”, „trip-plan-line +”, „trip plan section”, „trip plan in React”.

- Changed: the header of `src/browser/view/trip-plan.tsx` and the doc of its row; the comment over the trip-plan rules in `src/browser/program-panel.css`; the section „The screen Programy” of the styleguide (rule, and D-179 in its decisions).
- Read and left, still true: the quotations of D-180 in `tests/view/trip-plan.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/view/rule-editing-place.test.mjs`; the headers of those tests, `tests/view/gone-part-trip.test.mjs` and `src/browser/view/trip-editor.ts`.
- Foundation entries D-180 and D-182 already state the switch (rows 1 and 20), not edited.
- No code was taken over: the switch is the shared `ReactJoinedSwitch`.

## Choices

- The group's name for a screen reader is „Wejście na mapę”; rejected „Tryb wejścia”. No source names it; cost if wrong: one string and one test line.
- „czeka na komplet” in `text-secondary` (a note added to the line); rejected the line's `text`. No decision gives the role; cost: one CSS rule and one sentence of the styleguide.
- The switch stands only in the unfolded section, between the row and the heading „Zabierz”; folded, the words say the setting.
- A click on the value in force commits nothing, so it does not mark the program changed.
- The rule `.trip-plan-line + .trip-plan-list` was removed: the switch now always stands between them; `.trip-plan > .joined-switch` gives the gap.

## Reach beyond the dispatch

- `.runs/task-cycles/czekaj-na-komplet/task.md` was read whole, not only lines 23-25, and a `grep` for „Foundation entries” printed part of `plan.md` (the head of the table and Slices 4-8): more than the dispatch gives; nothing in the change rests on it.
- `src/browser/styles.css` `.joined-switch` rules and the phone block: to know whether the shared switch already holds the touch target.
- `tests/browser/known-game.mjs` and `newPlayer` of `tests/browser/local-game.mjs`: to compose the state of the walk.
- The styleguide section „The screen Programy” was read by its lines, within the file the dispatch names.

## Working copies

`.runs/executor-12/` (walk scripts, composed save, clone of the screenshots repository) and `.playwright-cli/`: both removed.

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-844 and 1215-1244, not the rest (screen and component sections that this slice does not touch).

## Searches not found or unclear

- The styleguide gives no text role for „czeka na komplet” and no source gives the switch's accessible name; see Choices.
- The task asks to walk "for the copy during a map run", while the section stands only on Programy, which shows the saved program (D-180: the plan of the copy is not changed during a map run). Walked as the change of the saved program beside a running copy.
