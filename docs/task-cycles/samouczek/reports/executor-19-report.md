# Report: executor of slice 19, task samouczek

## Status

done with concerns

The concerns are three, each set out below: the shared control `react-button.tsx` was changed though the slice's *Change* does not name it; a case of `tests/view/body-row-cells.test.mjs` that counted three buttons was changed; the regain of health is read from the skills as the map of the run lets them act (D-120), which Choice C7 does not say.

## Commits and files

Commit `17e6e416791a45630b0c9a213e1adb60c7fa5674` on `task/samouczek`, base `88896d745a984c49bda84dc65535d6b1ea06d6fd`.

| File | Added | Removed |
|---|---|---|
| `src/browser/run-screen.css` | 9 | 10 |
| `src/browser/styles.css` | 1 | 14 |
| `src/browser/view/body-row-cells.tsx` | 37 | 46 |
| `src/browser/view/body-row.ts` | 15 | 8 |
| `src/browser/view/controls/react-button.tsx` (outside *Change*) | 15 | 9 |
| `tests/view/body-row-cells.test.mjs` (outside *Change*) | 12 | 2 |
| `tests/view/body-row-explanation.test.mjs` (outside *Change*) | 33 | 0 |
| `tests/view/shared-controls.test.mjs` (outside *Change*) | 29 | 0 |

## What changed

- The health cell is the shared button of the kind `value-cell`, as the other three. `bodyExplanation` gives the words of Choice C8 for health and returns `string` (no `null` any more).
- The blow marker stands in that button: `data-blow` on it, `.body-blow-text` inside it. The rules of `run-screen.css` select `.body-cells .button.value-cell[data-blow]`.
- The rule `.value-cell-static` with the transparent frame is gone from `styles.css`; no rule of the static cell is left.

## Checks

On the base `88896d74` (run in the worktree before any edit), each as `npm test -- <file>`:

| File | Exit |
|---|---|
| `tests/view/body-row.test.mjs` | 1 (2 cases of health) |
| `tests/view/body-row-explanation.test.mjs` | 1 (2 cases of health) |
| `tests/view/body-row-cells.test.mjs` | 1 (the case „each cell holds … all four are buttons”) |
| `tests/view/shared-controls.test.mjs` | 0 |
| `tests/view/body-blow.test.mjs` | 0 |
| `tests/view/body-row-motion.test.mjs` | 0 |
| `tests/view/hints-run-screen.test.mjs` | 0 |
| `tests/invariants/test_browser_view_token_values.py` | 0 |
| `tests/invariants/test_design_token_contrast.py` | 0 |

New cases, run before the code:

- `npm test -- tests/view/shared-controls.test.mjs`: exit 1, the case „the button of a cell carries the data attributes …” (expected `data-mark`, got none).
- `npm test -- tests/view/body-row-explanation.test.mjs`: exit 1, the two cases of slice 17 and the new case „… without them on a map that suppresses their skill” (no explanation opened).
- The same file with the component's `skillsOn` replaced for a moment by the character's own skills: exit 1, the new case alone. Restored from the index: exit 0.

After the change:

- `npm run typecheck`: exit 0.
- `npm test -- <file>`, exit 0 each: `tests/view/body-row.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/view/shared-controls.test.mjs` (77 of 77), `tests/view/body-blow.test.mjs`, `tests/view/body-row-motion.test.mjs`, `tests/view/body-row-clothing.test.mjs`, `tests/view/body-row-otulina.test.mjs`, `tests/view/hints-run-screen.test.mjs`, `tests/invariants/test_browser_view_token_values.py`, `tests/invariants/test_design_token_contrast.py`, `tests/invariants/test_browser_view_focus_outline.py`, `tests/invariants/test_application_build_kitchen_sink.py`, `tests/quality/test_quality_invariants.py`, `tests/quality/test_function_and_file_size.py`.
- `npm test -- tests/view/body-row-cells.test.mjs`: first exit 1 (the case of the frame of the temperature cell, line 466: expected three frames, got four). It passes on the base and failed after the change because it filtered the cells to buttons; changed to four entries (see below); then exit 0. `tests/quality/test_quality_invariants.py` run again after that edit: exit 0.
- Other view tests that draw the run screen, exit 0 each: `account-screen`, `chronicle-game`, `end-question`, `end-window-game`, `hand-piece-words`, `previous-save`, `run-screen-state`, `run-screen`, `scene`, `status-row`, `world-area` (`tests/view/<name>.test.mjs`).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.

Not run: the whole gate and `npm test` with no file (the handoff forbids it; the full gate waits for a signal from outside the cycle).

## Own-work check

Requirement most likely missed: „powrót to liczba tej postaci” and „Objaśnienie jest prawdą o postaci tego przejścia” (To do 6). The body step reads the regain through `skillsOn(run.character.skills, run.mapId)` (`src/browser/sim/run.ts`), so on a map that suppresses the tree of „Szybkie gojenie” the character's raw ranks would promise a regain the game does not give (D-120). Check: the new case of `tests/view/body-row-explanation.test.mjs`, which lays the suppression on Las; it fails without `skillsOn` and passes with it (runs above). No map of today's data suppresses that tree.

Second requirement, „the blow marker of D-450's second paragraph staying as it is”: `tests/view/body-row-motion.test.mjs` exit 0 unchanged, and the walk below on Zbocze.

## Walk

Where: this computer, Windows 11, Chromium through `playwright-cli` 0.1.22, local start `https://127.0.0.1:49673` (`npm run local`, ended with `npm run local:stop`, „Local starts stopped: 1”). Computer layout 1280 × 720 px without touch (clicks); phone layout 360 × 740 px with touch (taps), phone measurement of the loop2-play skill. One made-up account at `example.test`. Late states were composed with the functions of the built simulation, checked with `loadSavedGame` and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Card of Skraj lasu with an empty team shows no hint (left by slice 14) | new account, both layouts; 360 px measured | pass: no hint element, „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”; nothing sideways |
| Hint 1 on the card of a map with a character | both layouts | pass: above the list „Program:”, „Wejdź” uncovered (hit test at 360 px), „✕” 48 × 48, nothing sideways |
| „Pokaż podpowiedzi od nowa” (left by slice 15) | menu „Konto”, both layouts | pass: menu stays open, „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” under the item, item enabled; at 360 px nothing sideways, no control under 48 px |
| After the click a hint whose moment holds stands at once on the screen of a map run | composed: chilled character on Las, all hints shown, paused; both layouts | pass: no hint before the click; hints 2, 3 and 6 stand right after it |
| Hint 7 in the window of a rule at a pick of „Zapal — ognisko” | „+ reguła”, field „Czynność”, both layouts | pass: no hint in the window before the pick, hint 7 under the window's heading after it; at 360 px inside 22..338 px, „✕” 48 × 48 |
| Health cell opens and closes its explanation; switching with satiety; at most one | both layouts | pass: satiety open, then health alone open; second click or tap closes it, backpack returns to its place; one explanation at most; frame `control-border` as the satiety cell, name lit while open |
| Words of the explanation | composed characters, both layouts | pass: no rank „wraca o 0,05”; one bought rank of „Szybkie gojenie” „wraca o 0,1” |
| Explanation inside the page width, cell at least 48 × 48 px at 360 px | phone measurement | pass: explanation 21..339 of 360; cells 155 × 48 and 155 × 49; no side scroll; no control under 48 px |
| Blow marker at a wolf's blow on Zbocze | composed: minute 267 on Zbocze, rule „Iskra”, pace 1×, explanation open; both layouts | pass: the health cell (a button) read „−21 · wilk”, `data-blow` `odd`, keyframes `body-blow-shake-odd` 0.34 s, its left edge moved about ±4 px over the shake (phone 17.1–24.7, computer 369.1–376.9); „Pauza” 0.4 s later held shake and text (`paused`, opacity 0.86); computer: after „Wznów” text and `data-blow` gone, explanation still open |
| A killing blow (met on the way, first composition with no combat rule) | phone | pass: the health cell carried „−84 · wilk” with its left edge unmoved over 0.4 s, and the end window „Mag zginął w walce” then stood; agrees with the marker standing at its first frame (D-450) |
| End-of-run window at an end in the minute of a discovery with a copy whose rule groups are all deleted (left by slice 16) | composed: Skraj lasu, minute 520, streak 479, exploring under way, groups deleted; „Wznów”; both layouts | pass: window „Skraj lasu rozwiązany” with „Odkryto: …”, „Dodaj regułę z tym” disabled, under it „Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.” in grey, named by `aria-describedby`; at 360 px nothing sideways, no control under 48 px |
| Side observation | console and measurement | no console error where read (computer after the blow, phone at the end window); see below |

Nothing fell wrong, so nothing was corrected after the walk.

What I did not check: Firefox, Edge and a real phone; the keyboard on the health cell in the browser (it is a native button); a blow at 8× and 16× and reduced motion in the browser (held by `body-row-motion.test.mjs`); motion from a stream of frames (the shake was read from the cell's box at each animation frame); the end window at a death rather than a completion; the console after the hint and health walks.

Observed, not part of the slice, not compared with the base:

- At 360 px the measurement lists `div.world-area` content 330 > box 318, `div.scene-sheet` 256 > 64 and a sprite `img` outside the window on the screen of a map run: the 336 px scene cut at its sides and its sprite sheet; the screenshots show no text crossing a frame.
- At 360 px the box of the blow text starts 1 px above the lower edge of the box of the health bar (713 against 714); the glyphs stand clear of the bar on the screenshot. Padding, border and font of the cell come from the same rules as before.

Requirements left to a later slice: none.

## Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`; each looked at before the push, each shows only the made-up account.

- ![hint 1 on the card of a map, computer](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-hint1-card-1280.png?raw=true)
- ![hint 1 on the card of a map, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-hint1-card-360.png?raw=true)
- ![menu Konto after Pokaż podpowiedzi od nowa, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-restore-menu-360.png?raw=true)
- ![hints standing at once on the screen of a map run, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-restore-run-360.png?raw=true)
- ![hint 7 in the window of a rule, computer](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-campfire-window-1280.png?raw=true)
- ![hint 7 in the window of a rule, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-campfire-window-360.png?raw=true)
- ![the explanation of health open, computer](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-health-open-1280.png?raw=true)
- ![the explanation of health open, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-health-open-360.png?raw=true)
- ![the blow marker in the health cell on Zbocze, computer](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-blow-zbocze-1280.png?raw=true)
- ![the blow marker in the health cell on Zbocze, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-blow-zbocze-360.png?raw=true)
- ![the reason at the disabled Dodaj regułę z tym in the end window, computer](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-end-reason-1280.png?raw=true)
- ![the reason at the disabled Dodaj regułę z tym in the end window, phone](https://github.com/mariusznazar/screenshots/blob/94022c512cee002ef8efb7d4e31ad0f7a16c4551/loop2/samouczek/slice19-end-reason-360.png?raw=true)

## Adaptations and changed tests

- The slice's *Change* does not name `src/browser/view/controls/react-button.tsx`, and the shared button of a cell had no place for the blow marker, while the cases of slices 17, 18 and `body-row-motion.test.mjs` need the cell itself to be the button, with `data-blow` and the text inside it. I took it as a missing file in *Change*, the shape of the plan holding: `CellParts` got the optional `data` and `overlay`, with a case in `tests/view/shared-controls.test.mjs`, as `coding-browser-module.md` asks for a new ability of a shared control.
- `tests/view/body-row-cells.test.mjs`, the case of the frame of the temperature cell: the expected lists went from three frames to four (`null` for the health cell, the plain frame). The cause lies in the requirement: D-337 makes the health cell a button.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Two optional parts of `CellParts`, `data` and `overlay`, which the control draws with no look of its own | a wrapper around the button (the cell would no longer be the button the tests and D-337 name, and the wrapper would shake); setting the attribute and the text through the button's ref or a portal (DOM work against D-265) | two general slots on a shared control that one screen uses |
| The blow text stands inside the button, so it is part of the button's accessible name while it shows („Zdrowie 59 −21 · wilk”) | `aria-hidden` on the text: a reader of the screen, which could read it in the former block, would lose the blow | the name of the button changes for 1.3 s; one attribute |
| The component passes the character with `skillsOn(run.character.skills, run.mapId)` | the character's raw skills (untrue on a map that suppresses the tree, D-120); applying the suppression inside `bodyExplanation`, which gets a `MapDef` with no identifier | one expression of `body-row-cells.tsx` and one test case |
| The third argument is `Worn & Partial<Pick<RunCharacter, "skills">>`, still `nothingWorn()` by default; with no skills the regain is the data's | requiring a `RunCharacter`, which changes the calls for temperature and satiety that give none | one type |
| `position: relative` on the cell only while it holds `data-blow` | on every value cell | one selector |
| `ValueCellParts` no longer exported, its one other user being gone | keeping the export | one word |

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-120 from its heading: whether the suppression of a map reaches the regain.
- `src/browser/view/controls/react-button.tsx` whole: the shared control the health cell is built from.
- `src/browser/sim/run.ts` around lines 555–595, `src/browser/sim/understanding.ts` (`skillsOn`, `suppressedOn`), `src/browser/sim/skills.ts` (`skillBonus`, `buyBranch`, `paidPractice`), `src/browser/sim/data/maps.ts`: how the game reads the regain; maps for the walk.
- `tests/view/body-row.test.mjs`, `body-row-explanation.test.mjs`, `body-row-motion.test.mjs`, parts of `body-row-cells.test.mjs` and `shared-controls.test.mjs`: the cases the slice must pass.
- `src/browser/styles.css`, `src/browser/run-screen.css` beyond the named range: the rules changed.
- For composing the walk states: `src/browser/sim/hints.ts`, `data/hints.ts`, `view/hint-moments.ts`, parts of `sim/game.ts`, `sim/programs.ts`, `sim/types.ts`, `sim/saved-game.ts`, `sim/data/conditions.ts`, `sim/data/actions.ts`, `sim/data/skills.ts`, `tests/sim/understanding-fixture.mjs`, `.claude/skills/loop2-play/compose-state.mjs`.
- `.runs/task-cycles/samouczek/task.md` lines 14–46: To do 1 to 4, to judge which hints stand at once after they are brought back.
- `.runs/task-cycles/samouczek/plan.md`, lines found by a search for slices 17 and 18 and `react-button`: whether an earlier slice gave the shared control a place for the marker.
- `foundations/decisions.md`, the opening of D-417 (the preview of an output too long to read) and a search of D-482 for the bringing back of hints; D-418 to D-420 only as the loop2-play skill states them.

## Working copies

- `.runs/executor-19/` in the worktree: edit script, walk scripts, composed state, logs of the checks, a clone of the screenshots repository. Removed.
- `.playwright-cli/` in the worktree: states, browser scripts, screenshots, console logs. Removed.
- The local start was stopped; its database under `.runs/local-start/` stays until the next start, as the skill gives.

## Other places that state what changed

Searched, outside `.runs`, `node_modules`, `.the-way` and `dist`: `value-cell-static`, `ValueCellParts`, `bodyExplanation`, „health cell”, „no button”, „three buttons”, „three cells”, „for health a block”, „Null for health”.

- Changed, in the files of *Change*: the header and comments of `src/browser/view/body-row-cells.tsx`, the comment of `bodyExplanation` in `src/browser/view/body-row.ts`, the comments and rules of `src/browser/run-screen.css`, the rule and comment of `src/browser/styles.css`.
- Changed outside *Change*: the comments of `CellParts` and `ValueCellParts` in `src/browser/view/controls/react-button.tsx`.
- Named only, outside *Change*: `tests/view/body-row-explanation.test.mjs:67`, the comment „The four cells of the row, in their order on the screen: a button, or for health a block.”.
- Named only, outside *Change*: `foundations/decisions.md:11861-11866`, *Verification* of D-337, which lists „the cells of temperature, satiety and nature energy buttons” among the tests and puts the health cell as a button in the part no test holds, while `body-row-cells.test.mjs` and `shared-controls.test.mjs` now hold it.
- Named only, outside *Change*: `foundations/decisions.md:12188`, *Verification* of D-450, „For the explanation of health, an agent compares a change with the part no test holds”, while `body-row.test.mjs` and `body-row-explanation.test.mjs` now hold parts of it.

## Unread material

none

**Searches not found or unclear:**

- none

## Problems as observed

none beyond those named above.
