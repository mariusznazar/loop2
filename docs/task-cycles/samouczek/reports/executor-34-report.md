Status: done with concerns (concerns: two files outside the slice's Change were touched, and Programy was not walked; both named below)

# Executor 34 — the window of the first bracket

## Commits
- `3f4e70bc` feat: the editing of a rule or of a rule group marks the window of the first bracket ... (base `27cc0bda`)

## Files changed (added / removed lines)
- `src/browser/view/tutorial-bracket.tsx` (new, about 110 / 0): the drawing of the example frames.
- `src/browser/view/rule-editing.tsx` (+51 / -4): `holdsBracket`, `useBracketWindow` (mark `data-tutorial-window="bracketWindow"` while a bracket stands in the condition; tells the tracker `bracketEditing` true/false, false again when the editing goes).
- `src/browser/tutorial.css` (+57 / 0): rules of the drawing, tokens only.
- `tests/view/tutorial-bracket.test.mjs` (new, about 390 / 0): 6 cases.
- Outside the slice's *Change* (small mismatch of the plan, adapted):
  - `src/browser/view/rule-panel.tsx` (+3): the `<section class="rule-panel">` is drawn there, so the hook of `rule-editing.tsx` is called and its mark spread there. `rule-editing.tsx` alone could not carry the mark: its parts get neither the tracker nor the section.
  - `src/browser/view/tutorial-layer.tsx` (+13 / -2): the layer reads `example` of the window's data and puts `<TutorialBracket>` in the window's top slot (`picture` of `ReactTutorialWindow`); the slice says "wire it in the layer".

## Checks (command, exit code)
- Test first, before the code: `npm test -- tests/view/tutorial-bracket.test.mjs` exit 1 (5 of 6 cases failed at their assertions: the drawing stub returned null, no mark on the editing; the "no bracket" case passed, as it should). On the slice's base the file does not exist.
- After the code: the same command exit 0 (6 cases). One of my own cases first failed at exit 1 (wrong expected order of the two connective words in document order, `["lub","i"]` instead of `["i","lub"]`; the test was wrong, the code right); fixed, rerun exit 0.
- `npm test -- tests/view/rule-editing.test.mjs` exit 0; `tests/view/condition-frames.test.mjs` exit 0.
- Also, one by one, exit 0 each: `screen-focus`, `account-screen`, `program-panel`, `rule-editing-place`, `condition-lines`, `gear-rule-panel`, `rule-panel-descriptions`, `tutorial-layer`, `tutorial-campfire-editing`, `tutorial-window` (all `tests/view/*.test.mjs`).
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0; `npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 1, listing only the two expected lines: `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` is withdrawn). Run after `git add` of the new files.
- `npx eslint` on the five changed code files exit 0; `npx prettier --write` applied.
- Not run: the full gate (`npm test` with no file), by the handoff. Longest check about 2 min 20 s for the twelve view tests together; none near 15 min.

## Own-work check
- Requirement most likely unmet: "the window stands when a bracket first stands in the editing of a rule **or of a rule group**, made by the player **or already in the program**, and the map run goes on" (D-524). Checks: the cases of `tests/view/tutorial-bracket.test.mjs` (bracket already in the rule, bracket made with „+ nawias”, bracket in a group's condition, flat list and one row give no window, window stands once, `paused` stays false while it stands) and the walk below (both paths and both layouts in the running game).
- Mutations considered: mark never set (cases fail), `holdsBracket` true for any list (the flat-list case fails), drawing with fixed frames/marks (the second drawing case fails), a bracket one level deeper than the first part (not covered: `holdsBracket` looks at the direct parts of the top list only, which is enough since a nested list is always a direct part of the list above it; the editing never makes a top condition that is a list holding only a list in a way that differs).

## Walk (walkthrough.md, ui_check.md)
Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:62624` (made-up account at `example.test`), 1280 × 720 without touch, and 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps by `locator.tap()`).

What the change alters, in the player's words: in the editing of a rule or a group, the first time a bracket stands in the condition a window „Nowe · nawiasy / Warunki w ramkach” stands in the middle of the dimmed screen with the example frames and „Rozumiem”; the map run keeps going.

| Case | By what | Verdict |
|---|---|---|
| First map run through the player's own way (Pomiń, Pomiń samouczek, Wznów): map run goes on | browser 1280 | right: "Minuta 2" growing |
| Editing of a new rule (`+ reguła`), flat condition: no window, no mark | browser 1280 | right (windows 0, marks 0) |
| `+ nawias` in that editing: window stands, `Nowe · nawiasy`, title, example 3 rows, labels, words `i`/`lub`, only button „Rozumiem”; clock goes on under it (Minuta 20 → 21 → 26) | browser 1280 | right |
| Look of the window at 1280 × 720 | screenshot | right by my reading; frames, ✓ green / ✗ grey, bracket dashed; see links |
| „Rozumiem”: window closes, editing stays, hint counted as shown | browser 1280 | right (no window after it) |
| Another hint (discovery step) waited under the window and stood after it (D-526) | browser 1280 | right, seen, not planned |
| Hints brought back (Konto → „Pokaż podpowiedzi od nowa”) with the editing that already holds the bracket open: window stands again once the step before it is closed (bracket already in the program, D-524/D-528) | browser 1280 | right |
| Editing of a rule group: `+ nawias` in its condition (hints shown: no window, mark on), then hints brought back: window stands | browser 1280 | right |
| Same at 360 px with touch: window stands over the editing of the rule that holds the bracket, brought back; tap on „Rozumiem” | browser 360 touch | right |
| 360 px measure (`scrollsToTheSide` false; inside the window: no content wider than box, no control smaller than 48 px, no element outside the window) | measure script of loop2-play | right; `outsideTheWindow` lists one `img ""` which is not in the window (the scene picture, known) |
| Look of the window at 360 px | screenshot | right by my reading: the window 344 px wide, fits without scrolling, nothing crosses the frame |
| side observation | | none that bears on the task |

Screenshots (pushed to `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `3b8ce1620738fb6e047fb997a5b79b7d08c70980`):
- ![the window of the first bracket at 1280 × 720](https://github.com/mariusznazar/screenshots/blob/3b8ce1620738fb6e047fb997a5b79b7d08c70980/loop2/samouczek/bracket-window-1280.png?raw=true)
- ![the window of the first bracket at 360 px with touch](https://github.com/mariusznazar/screenshots/blob/3b8ce1620738fb6e047fb997a5b79b7d08c70980/loop2/samouczek/bracket-window-360.png?raw=true)
The clone of that repository was removed.

What I did not check: the editing on the screen Programy (it shares the same `RulePanelView` and one `createProgramPanelActs` that gives it the tracker, `game-view.ts:223`, but I did not open it in the browser: the saved program held no bracket and building one there needs a further bring-back); the player's own `+ nawias` by tap at 360 (same handler as by click, seen at 1280); Firefox and Edge (by hand, D-396). Left to a later slice: nothing of this slice's requirements.

## Differences of the drawing from the mockup `samouczek.html` (lines 167–188, 295–297)
1. Sentence of the first condition: „Mam co najmniej 1 szt. · Patyk” (the game's writer capitalizes the target, `targetName`); the mockup has „· patyk”. The other two sentences equal the mockup's („Temperatura poniżej 36,5 °C”, „Zostało mniej niż — ognisko 20 min”).
2. Rows: the mockup draws each condition as a small bordered box on `panel2`; mine are plain rows in the frame, as the editing draws a condition (`program-panel.css`). Outer frame on `highlight` with edge `divider`, inner on `bracket` with dashed `bracket-border` (the mockup: `panel` with `line`, `panel3` with dashed `border`).
3. Frame label: the mockup writes „wszystkie — muszą być spełnione naraz” in the label colour at 12 px; mine writes the same words in `text-secondary` at `--font-size-detail` (13 px), like the line beside the switch in the editing.
4. Marks: the mockup has plain „✓ ” and „✗ ”; mine have the editing's marks: ✓ in `positive`, ✗ in `text-label`, `role="img"` with „spełniony teraz” / „niespełniony teraz” (the same words as `ConditionMark` in `condition-field.tsx`).
5. Place: the mockup's example is full width at the top on `panel2`; mine stands in the window's top slot (`picture`) with 16 px side space and no fill of its own, on the window's `panel`.
6. Connective words „i”/„lub”: label colour at 12 px with a 10 px left space in the mockup; mine `text-label` at 13 px (`--font-size-detail`) with no extra left space. Text under it: „postać zasili” instead of the mockup's „Ala zasili”, as the data and the task say.

## Choices (way rejected, cost if wrong)
- The example in the window's `picture` slot (top, as the mockup) and not in `drawing` (which the shared window draws after the text). Rejected `drawing`: it would put the example under „Tu: …”, away from the top where the mockup puts it. If wrong: a one-line change in the layer.
- Marks by order of the data's `marks` along the conditions from the top; a missing mark draws a ✗-style empty mark. Rejected: failing; the data's test (`hints.test.mjs`) keeps the count.
- Bracket = a list among the parts of the top list (direct parts suffice).

## Other places that state what changed
- Searched (whole repository without `.the-way`, `rg -U`): `tutorial-loop`, `bracketWindow`, `first\s+bracket`, `CONNECTIVE_LINES`. Found no file that lists the files of the tutorial view or says where the window's drawing comes from other than the files I changed; the comments of `tutorial-layer.tsx` and `rule-editing.tsx` I updated. `src/browser/sim/data/hints.ts` and `tests/sim/hints.test.mjs` already state the example.
- Repeat taken over (named, not merged: outside my *Change*): the two lines of the connectives („muszą być spełnione naraz”, „wystarczy jeden”) stand as `CONNECTIVE_LINES` in `src/browser/view/condition-field.tsx` (not exported) and again in `src/browser/view/tutorial-bracket.tsx`. The same words, no drift. The merge would export the constant from `condition-field.tsx` and import it; the orchestrator may send me back to it.
- The mark of a satisfied condition (`ConditionMark` of `condition-field.tsx`: class names, `role="img"`, the two `aria-label` words) is repeated in `tutorial-bracket.tsx` with `tutorial-bracket-` class names; it is a drawing and not a control, so it was not merged (not exported there either).

## Reach beyond the handoff
- `.runs/task-cycles/samouczek/task-frozen.md` read only at lines 52 and 88 as named; D-482 and D-524 read whole in `foundations/decisions.md`; D-528 only through the quotation in `tests/view/tutorial-paths.test.mjs`.
- `src/browser/view/tutorial-layer.tsx`, `src/browser/view/tutorial-tracker.ts` (lines 30-200, 295-330), `src/browser/view/tutorial-moments.ts` (60-140), `src/browser/view/controls/react-tutorial-window.tsx`, `src/browser/view/condition-field.tsx` (lines 466-625), `src/browser/program-panel.css` (925-1060, 1225-1275), `src/browser/sim/data/hints.ts`, `src/browser/sim/data/conditions.ts`: read to see where the marks, window and conditions stand.

## Unread material
- `guidelines/styleguide-browser-view.md`: read whole (both pages).
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/rule-sentence.ts`: read whole.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–280 and 480–550 read; lines 281–479 (motion frames, console log, and the like) not read, not needed here.
- "Foundation entries, row 29" of the plan: not available to me (the plan is not opened); the handoff's own text and D-482/D-524 stood in its place.
- The mockup `samouczek.html`: lines 120–200 and 285–305 read; the rest not.

## Searches not found or unclear
- none

## Working copies
- `.runs/executor-34/` (scripts, screenshots, test outputs) and `.runs/screenshots/` (clone of the screenshots repository) stood in the worktree `.runs/`; both removed. `npm run local` stopped with `npm run local:stop`; the Playwright session closed. `.playwright-cli/` (ignored by git, session logs) was left in place.

## Addendum: the repeat merged (orchestrator sent me back)
- Commit: see `git log` message "refactor: the drawing of the window of the first bracket reads the two lines of the connectives from the editing of a condition ..." (after `3f4e70bc`).
- `src/browser/view/condition-field.tsx` changed outside slice 34's list because the orchestrator sent me back: `CONNECTIVE_LINES` is now exported. `src/browser/view/tutorial-bracket.tsx` imports it; its own copy is removed. Behaviour unchanged. The repeat of the mark of a satisfied condition (`ConditionMark`) stays named, not merged (not asked).
- `npx eslint` on both files exit 0. Each command below: `npm test -- <file>`, exit 0: `tests/view/tutorial-bracket.test.mjs`, `tests/view/condition-frames.test.mjs`, `tests/view/rule-editing.test.mjs`, `tests/view/condition-lines.test.mjs`, `tests/view/screen-focus.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/invariants/test_browser_view_token_values.py`, `tests/quality/test_function_and_file_size.py`. No full gate.
