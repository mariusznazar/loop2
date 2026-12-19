# Executor 14 report — slice 14, "The condition in frames with its marks"

**Status:** done with concerns (concerns below: three files outside the slice's *Change*, Escape with the menu open, the ✗ not seen in the running product).

**Commit:** `27b14cdf` on `task/edycja-reguly` (one commit, files added by path).

## Files changed (added / removed lines)

- `src/browser/view/condition-field.tsx` (+, rewritten parts; 775 lines now, under the 800 of D-425)
- `src/browser/view/rule-panel.tsx` (marks from `ruleSigns` handed to the field)
- `src/browser/program-panel.css` (frames, top line, grid row, mark, phone block)
- Outside the *Change*, named under "Mismatches": `src/browser/view/controls/react-more-menu.tsx`, `tests/view/condition-frames.test.mjs`, `tests/view/shared-controls.test.mjs`.
- Whole commit: 6 files, 449 insertions, 272 deletions.

## What was made

- Whole condition = `.condition-list` frame on `highlight`, edge `divider`; bracket = `.condition-bracket` on `bracket`, dashed edge `bracket-border`, `--place-control-border: var(--bracket-border)` set by the place.
- `.condition-top-line` (first child) in a list of two parts or more, in every bracket and in a list from the fifth: `.condition-depth`, shared `ReactJoinedSwitch` (group „Łącznik”), `.condition-line` („muszą być spełnione naraz” / „wystarczy jeden”), „W nawias” (`aria-label` „Lista w nawias”), „Usuń nawias” (destructive small, right end).
- Row item: connective word, mark, row button, shared „⋯” (`aria-label` „Działania warunku: {zdanie}”), with the open pick under the line. Menu: „Przesuń w górę”, „Przesuń w dół” (off at the ends), „W nawias”, „Usuń warunek” (destructive, `takesFocus`, off for the only row). `RowControls`, `ConnectiveSwitch`, `ListControls`, `rowControl` and the old „↑ / ↓” are gone.
- Mark: `span.condition-mark.holds|fails`, `role="img"`, `aria-label` „spełniony teraz” / „niespełniony teraz”, text ✓ / ✗, outside the row button, only where `copy` is true and `ruleSigns(state)` gives marks for the rule or group; no element otherwise. `rule-panel.tsx` picks `judgement.marks.rules[rule.id]` or `.groups[groupId]`; the field walks the path through `{parts}` (`markAt`).
- Focus after a move or „W nawias” of a row goes to that row's „⋯” in its new place; after „W nawias” of a list to that button in the top line; after „Usuń warunek” as before.
- Phone block: no `condition-switch` halves; the open pick spans the whole grid line and goes back by each bracket it stands in (columns of words + edge + padding, right side too); a bracket is padded `space-xs` and a deep list goes back by that (see own-work check, measured).

## Checks (command → exit code)

- `npm test -- tests/view/condition-frames.test.mjs` → 0 (7 pass). First run before the test fix: 1 fail (see Mismatches).
- `npm test -- tests/view/condition-window.test.mjs` → 0 (23 pass). First run with the first draft of the code: 3 fails (focus on „⋯” not found; selector looked for „⋯” inside the row box); fixed in `rowMore`, rerun 0.
- `npm test -- tests/view/condition-edits.test.mjs` → 0 (22 pass)
- `npm test -- tests/view/shared-controls.test.mjs` → 0 (177 pass, my new case included)
- `npm test -- tests/invariants/test_browser_view_token_values.py` → 0
- `npm test -- tests/invariants/test_design_token_contrast.py` → 0
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `npx eslint src/browser/view/condition-field.tsx src/browser/view/rule-panel.tsx src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs` → 0
- `npx prettier --check` on the three source files, the stylesheet and the two changed tests → 0
- `npm run typecheck` → 0
- `python -B .the-way/elements/common/foundation_check.py` → exits with 155 errors, none in a file I changed (grep over `condition-frames`, `condition-window`, `condition-edits`, `condition-field`, `rule-panel.tsx`, `program-panel.css`, `react-more-menu`, `shared-controls` → 0 lines); the rest are in files of later slices (e.g. `rule-window.test.mjs`).
- Other tests that touch the changed code, run for regression: `gear-rule-panel`, `item-verb-panel`, `rule-panel-descriptions`, `rule-pick-view`, `rule-plaques-look`, `run-controls-look`, `run-header-look`, `run-header-phone` (all pass). `rule-editor.test.mjs` (18 fail) and `rule-window.test.mjs` (5 fail) fail with the same counts and cases on the slice's base (measured in a worktree of `229a796e` with `.the-way` and node_modules; 18/5 on the base, 18/5 after) — not the slice's.
- The full gate was not run (not mine).

## Mismatches with the plan or the code

1. **`react-more-menu.tsx` is outside the slice's *Change*** but the contract from slice 13 (and the tests) need it: optional `label` (default „Więcej”, so the run header is unchanged) and `disabled` on a menu action. `takesFocus` already existed. Adapted as a small mismatch; both additions are backward compatible. Added a case for each to `tests/view/shared-controls.test.mjs` (the guideline "Wspólna kontrolka w jednej postaci" asks a case for each new state). Mutation: dropping `disabled={item.disabled}` fails that case.
2. **Test bug in slice 13's `condition-frames.test.mjs`** (case "the top line … follows the chosen half"): it read `page.commits` where `page` is the page of `withPage`, not the page `mountWindow` returns, so it threw on `undefined.length`. Changed minimally: `const shown = await mountWindow(...)` and `shown.commits.length`. The assertion is the same.
3. The plan says nothing of a „⋯” for a row that is not the open row. Choice: acting on a row (a move, „W nawias”) makes that row the open row, keeping the pick state; „Usuń warunek” keeps the open row where it still stands (existing `pathAfterRemoval`). Rejected: tracking the open row through a move of another row (needs identity of rows, which the address does not give). Cost if wrong: the pick that stood under another row follows the acted row.

## Own-work check

- **Requirement judged most likely unmet:** "a bracket in a bracket on a phone of 360 px, where the top line of a bracket may break in two" together with D-396 (no text over the border of its frame) — the new frames cost more width per level than the old line, so the switch of the fourth list may stand wider than its frame.
- **Check:** `.claude/skills/loop2-play` phone measure (`reports/executor-14-walk/phone-measure.js`) on the editing with five brackets in each other (poziom 5 and 6 included), and the width of the top line and its content for each list.
- **Showed:** with padding `space-s` in every bracket the top line of the fourth list was 160 px wide holding a switch 178 px wide (measure, before the fix). A bracket padded `space-xs` in the phone layout gives lists of 316/270/232/194 px and top lines 298/260/222/184 px, every `scrollWidth` equal to its `clientWidth` (after the fix). The measure still lists ancestors of a deep list (`condition-item`, `condition-body`, `condition-list` of the lists 3 to 6, content wider by 4 to 15 px than their box): a deep list goes back by its own padding and edge on both sides onto the frame of the list it is in, so the box of the item is crossed by its edge; text stays in the frames (checked in the screenshot), `scrollsToTheSide` false. A guess, not verified further: the right negative margin is the only cause.
- **Not caught by a test, caught by the walk:** the width overflow above; the top line of a bracket breaks in three lines at 360 px for the deeper brackets (switch / line + „W nawias” / „Usuń nawias”), not in two as the task says it may. Left as it is; to get two lines the switch would have to share a line with its line, which the width does not allow beyond the second list.

## Walk (`walkthrough.md`)

The slice alters what a user sees (the field „Warunek” on both screens), so the walk was made. Where: Chromium via Playwright CLI 0.1.22, `npm run local` over HTTPS on this computer (https://127.0.0.1:51963, stopped after), account `walk14@example.test` made through the card, character on „Skraj lasu”; computer layout 1280 × 720 without touch, phone layout 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps by `locator.tap()`).

| Case | By what | Verdict |
|---|---|---|
| Computer layout, map run, editing of a new rule: whole condition framed, ✓ before each „Zawsze”, shared switch in the top line | screen + DOM read at 1280 × 720 | ok (screenshot `executor-14-walk/the screenshot of the panel in the computer layout (kept in the ignored original of the record only)`) |
| Five brackets in each other: bracket frames dashed, own switch, line, „W nawias”, „Usuń nawias”; „poziom 5” and „poziom 6” in the top line of the deeper lists; the open row's line in `selected`; pick unfolds under its row | same | ok |
| „⋯” of a row opens its menu with „Przesuń w górę” (off at the first row of its bracket), „Przesuń w dół”, „W nawias”, „Usuń warunek” | click + DOM read | ok (`the screenshot of the open „⋯” menu in the computer layout (kept in the ignored original of the record only)`) |
| Escape with the menu open closes the menu only | key on the open menu | **fell wrong: Escape closed the whole editing.** Not mine: Slice 16 gives it (plan line 193: "Escape with the menu „⋯” open closes the menu alone"); left to Slice 16 |
| ✗ in `text-label` beside a condition that does not hold | — | **unchecked**: a fresh game knows only „Zawsze” (the other groups hold no cell), so no condition that fails could be set; covered by `condition-frames.test.mjs` only |
| Phone layout 360 px, bracket in bracket in bracket, touch | taps, measure, screenshot | ok after the fix of the padding of a bracket (`the screenshot of the panel at 360 px (kept in the ignored original of the record only)`); `scrollsToTheSide` false; the only control under 48 px is „Zwiń grupę” 40 × 40 (outside the field, not mine); the top line of a bracket breaks into up to three lines |
| Open pick spans the whole width of the frame at any depth in the phone layout | screenshot | ok |
| Programy: editing of a rule of a saved program shows no ✓ / ✗ and keeps no place for one | text read of the panel | ok in the first `.rule-panel` of the page (the one of Programy): no ✓ or ✗ in its text; the run screen kept a second panel with 7 marks behind it, which is the screen of the map run. I did not select the panel by its screen, so this verdict stands on the text read |
| Side observation | — | the old bar of the phone layout („↑”, „↓”, „Usuń”) of the window still stands (Slice 16). The hover of a control inside the whole condition takes `highlight`, the frame's own colour, so the hover is not seen there (only in a bracket, on `bracket`) |

**What I did not check:** the 1100 px width; Firefox and Edge; a group's editing in the running product (only in jsdom); the ✗ mark (above); the screen of a map run after its end; the focus order of the keyboard (after „⋯” comes the open row's pick before the next row's button: the „⋯” stands after the box of its row in the document so that `open.previousElementSibling` is the row, as the tests require).
Requirements left to a later slice: Escape with the menu open (Slice 16); the old phone bar; rows of the list as one sentence (Slice 27).
Errors outside the task's scope: none found beyond the above.

Screenshots lie in `.runs/task-cycles/edycja-reguly/reports/executor-14-walk/` (`the screenshot of the panel in the computer layout (kept in the ignored original of the record only)`, `the screenshot of the open „⋯” menu in the computer layout (kept in the ignored original of the record only)`, `the screenshot of the panel at 360 px (kept in the ignored original of the record only)`, measure script). No place outside the repository was used: the foundation's place for screenshots shown to the human is the public repository `mariusznazar/screenshots`; I did not push to it, since these are for the cycle's record, not shown by me to the human. If the request wants them as images, someone with that decision pushes them.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the dispatch names the directory; I read the file whole) — none beyond it.
- `tests/view/shared-controls.test.mjs:4844-4870` (`moreItems`, existing cases) and `src/browser/sim/program.ts` (`JoinedMark`, `judgeProgram`), `src/browser/sim/game.ts` (`ruleSigns`) read to wire the marks; `guidelines/coding.md` and `coding-browser-module.md` read whole.
- `.runs/task-cycles/edycja-reguly/plan.md` line 193/203 searched for „Escape” to place the Escape finding (a search, not a read of the plan).

## Other places that state what changed

Searched (rg over git-tracked files except `.the-way`) for `condition-row-controls`, `condition-row-moves`, `condition-list-controls`, `condition-switch`, `Warunek w górę/dół/w nawias`, `combiner-pill`, `Usuń warunek`, `Usuń nawias`, `W nawias`, `condition-field`, „arrow”. Found:
- Changed (in the *Change*): header comments of `condition-field.tsx`, `program-panel.css` and `rule-panel.tsx`; phone-block comment of the stylesheet.
- Named, outside the *Change*, not changed:
  - `tests/view/rule-window.test.mjs:271-278` reads `.condition-row-controls` and the names „Warunek w górę …”: fails on the base too; Slice 15/16 rewrite it.
  - `tests/view/condition-window.test.mjs:871` and `:330` only assert the absence of `.condition-row-controls` and `.combiner-pill` (correct).
  - `guidelines/styleguide-browser-view.md:1162` and `:1183` say the switch „wszystkie / którykolwiek” is rounded pills of 12 px text and that the pills become buttons in the phone layout: no longer true (it is the shared switch of joined buttons, D-516). The foundation step owns the styleguide; to be changed by whoever maintains it.
  - `src/browser/view/condition-edits.ts:410-411` calls the move of a row "An arrow" in a comment; the UI no longer has arrows for conditions.
  - The variant `combiner-pill` of `ReactButton` (`react-button.tsx:42,53`, `styles.css:1326,1333,1638,1720`, `kitchen-sink/control-samples.tsx:758`, `shared-controls.test.mjs:1734,1810`) has no screen using it now; I left it (a shared control, not this slice's to remove).
- Code taken over: the old `ConnectiveSwitch` (a switch of pills) is replaced by the existing shared `ReactJoinedSwitch`, the old row controls by the existing shared `ReactMoreMenu`; no repeat left.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole (1745 lines); read the sections "Each role in its meaning" (head), "A change is checked in both layouts", "A line at a text takes the colour of that text", "Program editor", "The window of a rule and of a rule group", "Hints of the tutorial", "Mockups", "Plan of a user-interface change" and lines 18-54 of the role table, 1158-1190 by search; the rest (e.g. "Visible focus", "States of shared controls", "Two layouts and one threshold", "Everything is done by touch") only by their headings.
- Foundation entries D-288 (`foundations/decisions.md:10582-10645`), D-516 (`10907-10923`) and D-517 (`10924-10938`): not read in the file; I read their binding sentences as the tests quote them and the frozen task's passages (`task-frozen.md:40-60`, `255-300`), not the full entries and not the other ranges the *Read* names (`157-163`, `262-263`, `277-278`, `299-304`, `308-309`, `345`, `348-349`) by their line numbers.
- `src/browser/program-panel.css:803-1147` read as it stood (lines moved; read 780-1400 whole of that part).
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `slice.md`, `SKILL.md`: read whole. `.claude/skills/loop2-play/SKILL.md`: read to line 330 (the rest is the MCP fallback and the end of the screenshot section).

## Searches not found or unclear

- The *Goal* says "the two comments of `src/browser/program-panel.css` that name D-511 go with the lines of a bracket they speak of (row 5)": no comment of that file names D-511 at my base (`rg D-511 src/browser/program-panel.css` → nothing; D-511 appears in `guidelines/styleguide-browser-view.md` only). The comments about the line of a bracket were rewritten with the lines.
- The *Goal* names a mark of the row as "the shared button with ✓ … before its sentence"; the markup contract of slice 13 puts the mark outside the row button in the item; I followed the contract.
- The *Read* gives `src/browser/program-panel.css:803-1147` as the range of the field; the field's rules lay at 858-1008 and 1010-1190 at my base (the range matches).
- The mockup `program.html` is not in the repository (as the handoff said); the arrangement of the top line (where „Usuń nawias” stands, the order of the switch, the line and the buttons) follows the task text and the contract only.

## Working copies

- `.runs/executor-14/` of the worktree: scripts, `base` worktree of `229a796e` (removed with `git worktree remove --force` after its `node_modules` junction was removed by `rmdir`, then `git worktree prune`), working scripts of the walk and the three screenshots (copies kept in `reports/executor-14-walk/`). Directory removed before return.
- `.playwright-cli/` of the worktree (console and snapshots of the walk): removed. The browser session was closed and `npm run local:stop` stopped the start (database under `.runs/local-start/` is the script's own).
