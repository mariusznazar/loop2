# Slice 14 — a variable in the editing of a rule of a function

## Status

done with concerns

Concerns:
1. Seven files outside the slice's *Change* are changed (list below).
2. The time beside the action row of a marked action is still that of the thing under the mark (choice 5).
3. Limits of this computer not kept in full: free memory and a free browser were not checked before every test run, build and restart of the browser.

## Files and commits

Commits on `task/zmienne-w-funkcjach`, not pushed:
- `8b7523092` feat: :sparkles: pick the variables of a function in the editing of its rules
- `1ae6ba0d1` docs: :memo: name the editing of a rule among the readers of the shown variables

Added / removed lines (`git diff --numstat 0d9b6d90f HEAD`), all under `src/browser/view/` but the test:

In *Change*:
- `rule-pick.tsx` 116 / 12
- `variable-picks.ts` 165 / 0 (new)
- `rule-panel.tsx` 24 / 6
- `rule-panel-edits.ts` 51 / 21
- `condition-field.tsx` 28 / 8
- `tests/view/variable-picks.test.mjs` 189 / 0 (new)
- `src/browser/program-functions.css`: named in *Change*, not changed (the existing class `.rule-variable-name` gave the look).

Outside *Change*:
- `controls/react-button.tsx` 9 / 2: `text` of a text button takes elements, so a row shows the name on its field
- `controls/react-pick-cell.tsx` 5 / 2: `text` of a pick cell takes elements
- `controls/react-number-field.tsx` 9 / 2: new optional prop `blank`
- `pick-grid.tsx` 5 / 2: new optional prop `face`
- `rule-editing.tsx` 6 / 3: `ruleAsSentence` takes `show`
- `rule-row.tsx` 1 / 8 and `variable-words.ts` 11 / 2: the hook `useVariableWords` moved to `variable-words.ts`, so three screens use one

## Checks

Test written first:
- `npm run build` (exit 0), then `node --test --test-concurrency=2 tests/view/variable-picks.test.mjs`, before any product code: 5 failed, 1 passed (the program-rule case). The exit code was not captured, since the output went through `head`. The first case, the thing variables before the things in „Zbierz”, failed with `TypeError: Cannot read properties of null (reading 'querySelectorAll')`: no grid of variables.
- The test was changed after that run. Its greyed case first used `equip fiberCap`, which was wrong (a stick fits both `equip` and `gather`), and now uses `tend bandage`. The typed-number case changed twice, the last time with the walk's finding (the field is empty).

On the final product code, comments aside:
- `npm run build`: no error line
- `npx eslint src tests/view/variable-picks.test.mjs`: exit 0
- `npx prettier --check src tests/view/variable-picks.test.mjs`: all files formatted
- through the shared queue, `node --test --test-concurrency=2` of `variable-picks`, `rule-pick-view`, `rule-picks`, `rule-editing`, `condition-edits`, `function-editing`, `shared-controls` (all `tests/view/*.test.mjs`): 290 passed, 0 failed
- through the shared queue, `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold in 1308 files
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (run again after the last commit)

Earlier run, before the change of the number field: through the shared queue, `node --test --test-concurrency=2 "tests/view/*.test.mjs"`: 4721 passed, 0 failed. The whole folder was not run again after that change.

One `foundation_check.py` run failed with 1 error (a `decision: D-1203` quotation that did not begin a sentence); the quotation was corrected and the check passed. One ESLint run failed on an unused import, removed, then passed.

After the last check run, two comments were reworded (`rule-pick.tsx` header, `variable-words.ts` header); only build and Prettier were run on them, and the foundation check for the second.

Not run: `npm test` (the handoff: CI is the gate), `tests/browser/`.

## Own-work check

- Variables before the things, on `variable-field`, with the value of the use: test and walk cases 1, 6 — pass.
- Number variables of the condition's kind beside the typing of a number: test and walk case 3 — pass after one correction.
- A plain thing (that under the mark included) or a typed number takes the variable away: test, walk cases 3, 4 — pass.
- Greyed variable with its sentence: test and walk case 2 — pass.
- Rows and sentence show the names: test, walk case 5 — pass.
- Change of kind drops the marks: test — pass.
- A rule of a program shows no variable: test, walk case 7 — pass.
- `goneWords(part.gone)` replaced by `passedOverPart(part).reason` in `condition-field.tsx` and `rule-pick.tsx`: done, same words.

## Walk

The slice changes what a user sees. Where: Windows 11, `playwright-cli` 0.1.22 with its headless Chromium, `npm run local` (three starts: `https://127.0.0.1:53681`, `:61533`, `:63932`), computer layout 1280 × 720 and phone 360 × 740 with touch. A made-up account at `example.test`; the state was composed with a script from `compose-state.mjs` and checked with `loadSavedGame`.

| Case | By what | Verdict |
|---|---|---|
| 1. A function unfolded on Programy, editing of its rule: variables before the things, value of the use beside | screen | pass („surowiec — Patyk”, „ile naraz — 7 szt.”) |
| 2. A variable with no thing fitting is greyed with the sentence, a click changes nothing | screen | pass |
| 3. Number variable picked; a number typed takes it away, the same number included; leaving the field untouched keeps it | screen | failed first, pass after correction |
| 4. Plain thing takes the variable away; a variable comes back | screen | pass |
| 5. Condition row, action row and sentence show the names on the turquoise field | screen, computed background | pass |
| 6. Editing on the function's page: names, no values | screen | pass |
| 7. Editing of a rule of a program: no variable | screen | pass |
| 8. Camp function (To do 16): thing and number variable | screen | pass |
| 9. Editing in a map run; the change goes to the copy alone | screen, saved document | pass |
| 10. Misfit „patyk tu nie pasuje” at the rule and the folded row, on Programy | screen | pass |
| 11. Phone 360 × 740, pick of the condition open with a variable chosen | `phone-measure.js`, screenshot | pass, every list empty |
| side observation | | see below |

What fell wrong (case 3): the field showed the number under the mark, and typing that same single digit over it raised no change, so the variable stayed while the row said its name. Corrected: the field is empty where a variable stands (`blank`), held by the assertion `field.value === ""` in `variable-picks.test.mjs`.

What I did not check: the change of a kind in the browser (the test covers it); the misfit reason in a map run; the case 10 rows in the phone layout; the console of the first and third start (on the second, one line: the ordinary 401 before sign-in).

Side observations: the variable cells wrap to their own width in the computer layout, narrower than the cells of the things; the misfit reason starts with a lower-case letter („patyk tu nie pasuje”), from an earlier slice, against „{rzecz} tu nie pasuje” of To do 9.

Screenshots (made-up data only):
- ![Editing of a rule of a function with the variables, computer](https://github.com/mariusznazar/screenshots/blob/0722a3af2d6bcb969d69531309179e11324bb3c7/loop2/zmienne-w-funkcjach/rule-editing-variables.png?raw=true)
- ![Editing of a rule of a function with a number variable chosen, phone](https://github.com/mariusznazar/screenshots/blob/0722a3af2d6bcb969d69531309179e11324bb3c7/loop2/zmienne-w-funkcjach/rule-editing-variables-phone.png?raw=true)

The computer screenshot was taken before the change of the number field; it shows a condition with no number variable, which that change does not touch.

## Reaches beyond the dispatch

- I read the first 5 lines of `.runs/task-cycles/zmienne-w-funkcjach/reports/executor-13-report.md` and listed the record directory, though the handoff does not name that report. I saw its status and two concerns (a failing run made after the code; the size rules run outside the shared queue).
- Files outside *Change*, above.
- Pushed two screenshots to the branch `loop2/zmienne-w-funkcjach` of the public repository `mariusznazar/screenshots` (D-418, `ui_check.md`).
- The handoff's limit: memory of at least 5 GB was checked only before some runs, and for those in the shared queue by the queue; that no other headless browser ran was checked before the first opening only.

## Working copies

- `.runs/executor-14/` (scripts, the composed state, the local log, screenshots) and one edit script first at `.runs/executor-14-edit.mjs`: removed.
- `.playwright-cli/` and the clone `.runs/screenshots/`: removed.
- Stays: `.runs/checks/executor-14-console.txt` (kept until the end of the task's cycle, as `loop2-play` gives) and the database of the local start under `.runs/local-start/`. The starts are stopped.

## Other places that state what changed

- Comments, changed: the header of `rule-pick.tsx`, the header of `variable-words.ts`, the doc of `within` and of `RulePanelView` in `rule-panel.tsx`, the docs of `ruleAsSentence` (`rule-editing.tsx`, outside *Change*), `actionRowText` and `NumberRow`.
- Searched `goneWords(` in `src/browser/view/`: named, not changed: `trip-editor.ts:71`, `trip-plan.tsx:122`, `variable-values.tsx:100`, `variable-words.ts:41` (trip plan and values of a use, outside this slice).
- Searched `useShownVariables|ShownVariablesContext`: `function-editing.tsx`, `rule-row.tsx`, `rule-panel.tsx`; nothing more to change.
- Searched `variable-field|rule-variable` in the styleguide: the row of the role (line 21) holds as it stands.

Repeats: the slice took no code over but the hook `useVariableWords`, moved, not copied.

## Unread material

- D-126: read in part in this stage (its text to the start of *Verification*).
- Every other file and entry the handoff names for the method and the walk: read.

## Searches not found or unclear

- D-1208 gives the turquoise field for „the rules of a function on its page” and the rules of the choice of variables; it does not say whether the rows of the editing are among them. Taken as yes (choice 1).

## Choices

1. Rows of the editing show the name on `variable-field`, by widening `text` of the shared button. Rejected: the name as plain text in the button. Cost if wrong: a few lines to take back.
2. The number field stands empty where a variable stands. Rejected: the number under the mark shown in it (case 3 failed so). Cost: the player does not see the number under the mark there.
3. No plain thing shows as chosen where a variable stands. Rejected: the thing under the mark shown chosen beside the chosen variable.
4. A cell of a variable reads „name — value”, with the name alone on the field. Rejected: the value as the cell's note, which stands on a line of its own and not beside the name.
5. The action row of a marked action has no price, but keeps the time of the thing under the mark. Rejected: hiding the time, which no passage asks. Cost if wrong: a time that does not hold for another value.
6. The variables are a grid of their own, „Zmienne: {pole}”, with its own stop of Tab. Rejected: one grid with the things, which would push the variables through the search and kinds of the pick of a thing.
7. A variable picked in a condition of a rule just added suggests no action (D-988). Rejected: suggesting one from the thing under the mark.
8. `RulePanelView` became a wrapper that sets the shown variables round the editing. Rejected: passing the words as props through the condition field and the action row.
