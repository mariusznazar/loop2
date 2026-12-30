# Report: executor of Slice 9

- **Status:** done with concerns
- **Commits** (base 08668e5bb):
  - 28f753565 feat: make a function of a group, unfold a use and pick a function
  - 4de023c2b fix: name the function of a use in the chronicle and record a change of its rules
  - 4e973bf73 fix: name the rules of a function that never fired in the end window
  - cb916eb46 style: break a long function name in the sentence of the rule

## Files (added/removed)

src/browser/view: action-suggestion.ts 7/2, chronicle-entries.ts 122/28, end-window-lines.ts 29/9, function-picks.ts 109/0 (new), program-panel-acts.ts 30/1, program-panel-parts.ts 11/1, program-panel.tsx 15/0, rule-editing.tsx 76/6, rule-panel.tsx 26/2, rule-pick.tsx 56/16. src/browser/program-functions.css (+8). tests/view: function-make.test.mjs (new), program-copy.test.mjs 6/1.

Outside the slice's *Change*:
- program-panel.tsx: the acts cannot reach the simulation without `ProgramPanelControls`.
- action-suggestion.ts: `end(key)`, so a condition writes no action over a picked function.
- chronicle-entries.ts, end-window-lines.ts: two defects the walk found (below).
- program-copy.test.mjs: the bottom of a group's editing now holds „Zrób z tego funkcję” (D-1142, D-296), so its list of buttons changed. The requirement is the cause.

## Checks

- Failing first: `node --test tests/view/function-make.test.mjs` after `npm run build`, 9 of 10 failed, each on a missing button, cell or group. The one that passed asserts the group is absent. The two chronicle cases then failed on `→ ` with an empty action (one of them first on an invalid test number, 40 for temperature, which I corrected). The end-window case and the chronicle change of rules were written with or after the code and not seen failing on their assertion, except the chronicle naming case.
- `npm run build` (through heavy.py): exit 0.
- `node --test --test-concurrency=2` on function-make, function-editing, rule-pick-view, rule-picks, rule-panel-descriptions, action-suggestion, camp-cooking-pick, rule-editor, program-copy, program-panel, function-rows, rule-editing, chronicle-entries, end-window-lines: 270/270. function-make and function-rows again after the CSS commit: 25/25.
- Also passed earlier: condition-direction-switch, condition-frames, condition-window, extraction-words, gear-rule-panel, gone-part-editing, gone-part-lines, item-verb-panel, thing-pick, program-list, gone-part-edits, chronicle, chronicle-game, extraction-chronicle, chronicle-picks, end-window, end-window-game. The first run of this wider batch failed 2 cases of program-copy (the button list above).
- `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`: failed once (RulePanelView 202 lines of 200), then passed after shortening the call of `editedFunctions`. RulePanelView now stands a few lines under the limit, ProgramPanelView too (about 192).
- Foundation check: one error once (a `decision:` quote in my test not starting a sentence), fixed; then 0 errors.
- eslint and prettier on the changed files: clean.
- Not run: the full gate, `tests/browser` (limits of the handoff).

## Walk (`npm run local`, Chrome headless through playwright-cli, https://127.0.0.1:53654, Windows 11; computer 1440x900, phone as a resize of the same window to 360 px, no touch emulation)

The game was made by a saved state PUT through `/api/saved-game` (full knowledge, a chosen program, forestDeep map run, stocked backpack) and loaded before any function existed. The page was never reloaded once functions existed. After the two fixes I closed the browser and started again from a fresh state. The first start was a really new game, whose knowledge holds „Eksploruj” alone, so it could not carry the walk.

| Case | By what | Verdict |
|---|---|---|
| „Zrób z tego funkcję” beside „Kopiuj z regułami” in a map run; the group stays with „Zawsze” and one use; focus on the group header | run screen | pass |
| Reasons „Grupa nie ma reguł.”, „Grupa używa już funkcji…” | both screens | pass |
| Other make and unfold reasons (gone elements, too deep) | tests only | not walked |
| Second use from the group „Funkcje”, last; the sentence names it; no target, no time | run screen, Programy, phone | pass |
| „Rozwiń na reguły” of one use; the other unchanged; focus on the first plain rule | run screen, Programy, phone | pass |
| Collapsed row with bar, reason, summed counter, „teraz:” and „potem:” lines and plaques | run screen | pass |
| Unfolded rows while the action changes and in a wolf fight; stays unfolded | run screen | pass |
| Rule of a function added, changed, dragged, deleted in place | run screen, Programy | pass |
| Chronicle names the function and records changes of its rules | run screen | failed (action empty; no entry for a change of rules), fixed with tests, then pass for the naming; the change entries seen: add, change, move, delete |
| „Zapisz w programie”, then the function on Programy, „Używa jej: …” over the unfolded rows | Programy | pass (one-program wording; two programs by test) |
| No group „Funkcje” in the editing of a function's rule | both screens | pass |
| End window names rules of a use | end window of a run that froze | failed (the use listed as never fired, with an empty action, though its rules ran), fixed with a test; not walked again |
| 360 px: no side scroll in the list, group editing, pick, unfolded function on Programy | measured scrollWidth and frames | pass on Programy |
| 360 px, run screen | scrollWidth | 365 px; the run header's right edge is at 361 and the scene's badge reaches 491. Neither is a file of mine; not measured on the base |
| Long function name with no space | a page built from the real stylesheets, not the game | the sentence did not break it, fixed in CSS; pick cell and action button already break it |
| Side observation | | see below |

Not checked: real touch and drag on a phone; the camp program's pick in the browser (test only); making a function on the run screen at 360 px; „Zrób z tego funkcję” visible on a new game was not recorded as a reading (it has no condition in the code); the touch-target measurement of the play skill (the new buttons are the shared `ReactButton`).

Left to later slices: none named by my section.

## Own-work check

Requirement most likely unmet: a function holding a thing the map lacks can be picked in a map run (D-990), since no test of mine covered it. A script picked a function gathering „stone” on the forest map through `setProgram`: the edit was taken and the function entered the copy. Pass.

## Choices (rejected way; cost if wrong)

- „Zrób z tego funkcję” closes the editing and shows the group on the list, as „Kopiuj z regułami” does (rejected: stay open, showing the button off with „używa już funkcji”; cost: one click to reopen).
- A change of a function's rules in a map run gives one chronicle entry per changed rule, under the number of the first use, such as „1.1.2” (rejected: per use; one summary line). This is my reading of binding answer 2.
- The end window lists the never-fired rules of a use one by one („1.1.2”), and an empty function's use by its name (rejected: one line for the use). To do 12 asks for the inner number; check this reading.
- The function's name is not lowercased in „postać robi: …”, unlike actions.
- The pick lists functions in the order they were made (rejected: copy first, which reshuffles after a pick).

## Observations (not corrected)

- After „Zrób z tego funkcję” the chronicle lists every moved rule as removed, the use as added and the group as changed (that is D-342, but noisy).
- The function's „+ reguła” and the group's „+ reguła” stand one under the other and differ only by the indentation (about 16 px at 1440), in src/browser/program-functions.css `.rule-inner-list`.
- A rule of a function deleted while its action runs leaves the „teraz” plaque on the collapsed row with no „teraz:” line.

## Other places that state what changed

Searched `Kopiuj z regułami`, `pick of an action holds`, `Grupy czynności` over tracked files without `.the-way` and `foundations`. Changed: the headers of rule-editing.tsx, rule-pick.tsx, action-suggestion.ts and the doc of `copyChangeTexts` and `unfiredRules`; program-copy.test.mjs. The other hits state nothing that changed.

Repeat taken over: `wired`, `button` and the fixture setup of tests/view/function-make.test.mjs repeat tests/view/function-editing.test.mjs:39-80 (function `wired`, identical). Not merged, since function-editing.test.mjs is outside my *Change*.

## Reaches beyond the dispatch

- task.md read whole, not only the named lines.
- sim/function-copy.ts, sim/program-functions.ts, sim/programs.ts and game.ts passages, view/function-editing.tsx, function-rows.tsx, chronicle-entries.ts, end-window-lines.ts, open-rule.ts, tests/browser/known-game.mjs and local-game.mjs, tests/sim/function-fixture.mjs, the size rule script, the play skill's screenshot and ending sections, D-425.

## Screenshots (public repository, made-up account only)

![The group „Funkcje” of the pick](https://github.com/mariusznazar/screenshots/blob/86122b6392e0d1ae093fff17307b643a5bab688b/loop2/funkcje-w-programach/pick-functions.png?raw=true)
![A function unfolded on Programy, one use turned into plain rules](https://github.com/mariusznazar/screenshots/blob/86122b6392e0d1ae093fff17307b643a5bab688b/loop2/funkcje-w-programach/unfolded-function-programy.png?raw=true)
![The pick at 360 px](https://github.com/mariusznazar/screenshots/blob/86122b6392e0d1ae093fff17307b643a5bab688b/loop2/funkcje-w-programach/pick-functions-phone.png?raw=true)

## Working copies

.runs/executor-9/ (walk scripts, saved state, screenshots), .runs/executor-9-edit*.py, .runs/executor-9-probe.js, .runs/executor-9-local.log, .runs/screenshots/, .playwright-cli/: all removed. The local start was ended (`npm run local:stop`) and the browser closed. `npm run local` ran as a harness background command, not through heavy.py.

## Unread material

- guidelines/coding.md: about the first 240 lines.
- guidelines/coding-browser-module.md, guidelines/testing.md, guidelines/styleguide-browser-view.md: only the rules on TypeScript, hooks, effects, test level and changing a test, control states, phone width, touch, the editing of a rule and typed names.
- chronicle-entries.ts, end-window-lines.ts, program-copy.test.mjs: changed after reading the parts around the change, not whole.

## Searches not found or unclear

- Which slice implements binding answer 2 (the chronicle entry of a changed function) is not said in my section; no code made such an entry, so I added it.
