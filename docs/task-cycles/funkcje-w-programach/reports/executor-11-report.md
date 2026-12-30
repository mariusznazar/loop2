# Report: executor of Slice 11

**Status:** done

## Commits and files
- `bf04c0f87` feat: say what a save, a reset and a send mean for functions
- `d555acc89` test: cover a function made in a map run and lost at a save

Over `da505253e`: new `src/browser/view/function-save-lines.tsx` (+88), new `tests/view/function-save-lines.test.mjs`; changed `src/browser/view/{program-head,end-question,send-card,maps-phone-bar}.tsx`, `src/browser/view/start-anew-lines.ts`, `src/browser/program-functions.css`, `guidelines/styleguide-browser-view.md` (line counts: `git diff --stat da505253e`).

`src/browser/view/rule-drag.ts` is not changed: an earlier slice already puts the end place of a group under the rules of an unfolded function (`rulePlaces`, `.rule-inner`), held by the case "the end of a group lies under the rules of an unfolded function that stands last" of `tests/view/function-editing.test.mjs`.

## Checks
- Written first, failing: `node --test tests/view/function-save-lines.test.mjs` on a stub module, 8 of 8 cases failed (the pipe hid the exit code; the runner printed `fail 8`). The individual assertion messages were filtered out of the output, so that each failed for its expected reason was not read.
- The ninth case (function made in the run) was added after the code and was not seen failing.
- `npm run build` through heavy.py: ran, the tests below ran on it.
- `node --test --test-concurrency=2` of the seven files of the plan plus `function-editing` and `rule-drag`: 193 pass, 0 fail.
- `function-save-lines.test.mjs` with the ninth case: 9 pass, 0 fail.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK, 2 tests.
- `npx eslint src/browser/view tests/view/function-save-lines.test.mjs`: no findings.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run because the new test carries a `decision:` line).
- Not run: the full gate (the cycle's).

## Own-work check
Requirement most likely missed: the sentences promise nothing that cannot happen, above all where the copy's program was deleted and no „Zapisz w programie” stands. Check: case "with the program deleted no line speaks of a save into it". Passes: only the lost line stays.

## Walk
Windows 11, headless Chromium by Playwright CLI, `npm run local` (`https://127.0.0.1:55108`). State composed with simulation functions and sent by PUT before any function existed (craftsman Ala, program with „Iskra” and „Eksploruj”); the function and the second program were then made in the UI; no reload after that.

| Case | By what | Verdict |
|---|---|---|
| Card counts and names a function's rule outside the repertoire | page of the map Las | pass: „nie wykona 1 z 2”, „Iskra — robi to mag” |
| Changed function with another user: sentence beside the save buttons | screen of the map run | pass |
| Changed also on Programy: outside sentence with the promise of replacement | the same | pass |
| The question of „Zakończ” holds both sentences | the same | pass, computer and 360 px |
| Save as a new program makes „Grupa 1 (2)”; no lines after it | the same, list „Funkcje” | pass |
| „Rozwiń na reguły” after a change: the lost sentence | the same | pass, seen at 360 px |
| „Porzuć zmiany” | the same | clicked at 1280 px; the text read after it was lost with a script error of the walk, so no verdict |
| Window „Zacznij od nowa” names the functions under „Programy” | screen Programy, 360 px | pass |
| Side observation | console | 0 errors after the walk (one console error stood on the login card before the account was made; its text was not read) |

Phone layout: by `resize` to 360 × 740 on the same session, without touch, since opening the phone session would reload the page. `phone-measure.js` showed no side scroll, no text over a frame and no small touch area (with the tutorial step dismissed; while it stood, the list named the controls under it).

Not checked: the computer layout of the „od nowa” window and of the lost sentence; tap (touch) on any of it; the send card and the phone bar at 360 px (the bar's note is held by the test); the drag line in the browser (unchanged code); the outside sentence without the promise (test only); the bar of the map page in the walk.

Left to a later slice: nothing.

## Screenshots (repository `mariusznazar/screenshots`, commit 410efeb320dd25872f0358e4ba1ca1081a19693f)
- ![Question of „Zakończ” and save buttons with the function sentences](https://github.com/mariusznazar/screenshots/blob/410efeb320dd25872f0358e4ba1ca1081a19693f/loop2/funkcje-w-programach/slice11-koniec-pytanie.png?raw=true)
- ![The lost fix of a function, phone](https://github.com/mariusznazar/screenshots/blob/410efeb320dd25872f0358e4ba1ca1081a19693f/loop2/funkcje-w-programach/slice11-poprawka-przepada-telefon.png?raw=true)
- ![Window „Zacznij od nowa”, field „Programy”, phone](https://github.com/mariusznazar/screenshots/blob/410efeb320dd25872f0358e4ba1ca1081a19693f/loop2/funkcje-w-programach/slice11-od-nowa-telefon.png?raw=true)

## Choices (way rejected; cost if wrong)
- Words of the sentences (no source gives them): „Zapis w programie zmieni też program X.” / „… programy: X, Y.”; „Poprawka funkcji X przepadnie przy zapisie: program już jej nie używa.”; for a function not on the list „Funkcja X przepadnie przy zapisie: program jej nie używa.” (rejected: one wording for both, which calls a function made in the run a „poprawka”); „Zapisana funkcja X ma zmiany, których nie ma w tym przejściu[ — zapis w programie je zastąpi].” after the sentence of D-172. Cost: a change of words.
- One start-anew explanation: „Zostaje jeden pusty program na start, a funkcje znikają razem z programami. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu i funkcji.”
- The list of other programs in `text-secondary` (an explanation), the lost and outside lines in `warning`. Rejected: all in `warning`. Cost: a CSS rule.
- With the copy's program deleted: no „other programs” and no outside line; the lost line stays, since a save as a new program loses the fix too.
- The lost line stands also where the save buttons are inactive (a function changed, its use removed, the program back to its base). Rejected: tied to unsaved changes; then the fix vanishes with no word.

## Mismatch with the plan
The plan says a rule inside a function "is named with its own number". The lines of the card carry no rule numbers, for plain rules either (`unusable-rule-words.ts`). The expanded program makes the rule counted and named by its action; no number was added.

## Reaches beyond the dispatch
`src/browser/sim/function-copy.ts`, `program-functions.ts`, parts of `programs.ts` (facts and unsaved measure); `function-editing.tsx` / its test and `function-fixture.mjs` (APIs for the test); `program-panel.css`, `run-screen.css` (classes of the lines); D-402 in `decisions.md` (start anew); `.the-way/task-cycle/change/{slice,walkthrough,ui_check}.md`; further sections of the loop2-play skill (phone layout, compose a state, screenshots, end); `compose-state.mjs`; `tests/browser/known-game.mjs` (start).

## Other places that state what changed
Searched: the old „od nowa” explanation ("pusty program na start") over `tests`, `src`, `foundations`: only `start-anew-lines.ts`. "jedynym przyciskiem" / "jedyny przycisk" over `guidelines` and the decision log: only the styleguide line changed. Repeats: none taken over; the line of D-172 for a function has its own words.

## Unread material
`src/browser/view/send-card.tsx` was read whole; `tests/view` files of the Checks were read in part or not at all (run only). The spec-like task items were read as the whole list from line 30 of `task.md`, more than named.

## Searches not found or unclear
The meaning of "named with its own number" (above).

## Working copies
`.runs/executor-11/` (edit scripts, a clone of the screenshots repository) and `.playwright-cli/` (walk scripts, state, screenshots), both under the task's worktree: removed. The local start was stopped.

## Problems observed
None in the product.
