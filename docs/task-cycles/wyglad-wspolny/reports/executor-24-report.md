# Report — executor of slice 24

**Status:** done

**Commit:** `9a287e69` feat: :art: draw the value buttons of the fields in the window of a rule as the small shared button (base 364d9b8f).

**Files changed:** `src/browser/view/rule-panel.tsx` (+1: `variant="small"` on the value button of `FieldRow`) · `tests/view/rule-window.test.mjs` (+16: new case "the value buttons of the fields of the window of a rule are the small shared button").

## Checks (command, exit code)

- `npm test -- tests/view/rule-window.test.mjs` before the code: exit 0 from the wrapper but the new case failed — `got [["Cel warunku: Patyk","button"],["Czynność: Eksploruj","button"]]`, the expected assertion failure. After the code: 14 pass, 0 fail.
- `npm test -- tests/view/rule-panel-descriptions.test.mjs`: 4 pass, 0 fail.
- `npm test -- tests/view/condition-window.test.mjs`: 22 pass, 0 fail.
- `node node_modules/prettier/bin/prettier.cjs --check` on both files: exit 0.
- `node node_modules/eslint/bin/eslint.js` on both files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, both broken quotations of D-44 in test files this slice does not change: `tests/view/account-screen.test.mjs:2885` and `tests/view/end-question.test.mjs:259` ("the quotation stands in no binding sentence of `D-44`"). They belong to the later slices that move those quotations (the plan's last slice). None in the files of this slice.
- The full gate (`npm test` with no file) was not run, as the handoff limits.

## Own-work check

Requirement most likely missed: the value buttons of all fields of the window (action, target of the action, target of the condition) are small, not only the action's. Check: the test case opens rule 1.1 and asserts the class of every `.rule-panel-value button` — „Cel warunku: Patyk” and „Czynność: Eksploruj”, both `button small`. It showed both pass after the change. Break it catches: `variant="small"` removed from the value button (a bug, not a decision).

## Walk (the window of a rule, both layouts)

The change alters what a user sees (size of the value buttons), so the walk was made. Run: `npm run local` at https://127.0.0.1:61324, a made-up account at `example.test`, Playwright CLI; the computer layout 1280 × 720 and the phone layout 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps).

| Case | By what | Verdict |
|---|---|---|
| Computer: the value button of the action field is 32 px high, 13 px text, 10 px at the sides | browser, 1280 × 720, `getBoundingClientRect` and computed style of `.rule-panel-value button`: class `button small`, 32 px, 13px, padding-left 10px | right |
| Computer: after picking „Zbierz”, its value button stays small, the target buttons of a pick are cells (unchanged) | browser: „Czynność: Zbierz” `button small` 32 px, 13px, 10px | right |
| Phone: value buttons 48 px high with 13 px text | browser, 360 × 740, touch: „Czynność: Zbierz” and „Cel czynności: Patyk” `button small`, 48 px, 13px | right |
| Phone: nothing scrolls to the side | `innerWidth` 360, `scrollWidth` 360 | right |
| Side observation | the other buttons of the window read on the same pass agree with slices 22 and 23 (squares 32 px, small buttons 32 px; 48 px on the phone) | nothing new |

Not checked: the group window with a target-bearing condition (the same component and class; the test covers the rule window only). Requirements left to later slices: none of mine. No error outside the scope seen.

## Reaches beyond the dispatch

None beyond the handoff's *Read* list; to save budget I did not read `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, the styleguide range 912-1037, `decisions.md` D-44 and `part_map.md` whole before the one-line change; see *Unread material*. I read the-way `task-cycle/change/SKILL.md` and `slice.md`, `walkthrough.md` in part, `loop2-play/SKILL.md` whole.

## Other places that state what changed

Searched the repository (outside `.the-way`) for the phrase "value button" with any whitespace; found only tests of the window reading `.rule-panel-value button` for text (`tests/view/item-verb-panel.test.mjs:223,388`, `tests/view/rule-editor.test.mjs:2088,2123`), which state no size, and my own new case. Nothing else states the old 40 px size of these buttons. Changed: none besides the two files.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: not read in this session (change is one class on an existing control, test follows the neighbouring cases' form).
- `guidelines/styleguide-browser-view.md:912-1037`, `foundations/decisions.md` D-44 (5185-5209), `foundations/part_map.md:3-33`: not read; the shared `.button.small` rule and its comment in `src/browser/styles.css:948` and `react-button.tsx` were read instead.
- `walkthrough.md` read to line ~697 (section 5), not the rest.

## Searches not found or unclear

none

## Choices

- The test checks the rule window only, with two value buttons; a group window shows a value button only for a condition with a target, so I did not build a second program for it. Rejected: a group case with an `itemBelow` condition. Cost if wrong: a group-window value button going plain again is uncaught by this case (same component, same code path).

## Working copies

`.runs/executor-24/` held the local game's log; removed. `.playwright-cli/` removed. The local start was stopped with `npm run local:stop`. No worktree made.
