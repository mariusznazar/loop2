# Report — executor of slice 20

**Status:** done

The one concern of the first return, a false report of the layout measure, is fixed in commit `ba38a4b0` (last section, which supersedes "Problems observed" and the failed row of the walk).

## Files changed and commits

Commit `cc5e4bc2` — `fix: :bug: end a long text of „Teraz” after its second line with an ellipsis on a phone (D-396)`. Not pushed.

4 files (numbers as `git diff --stat` gave them before the last comment edit of `run-screen.css`):

- `src/browser/run-screen.css` (19 lines touched): in the phone block, `.now-row .now-text` gets `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 2`; two comments brought up to date.
- `src/browser/view/now-rows.tsx` (3): the module comment only; the markup did not need a change.
- `tests/browser/screen-layout.test.mjs` (+24): new case, phone layout only.
- `tests/view/world-look.test.mjs` (11): the case of the one height asserts the three clamp declarations in the phone block and none outside it.

## Checks

| Command | Exit / result |
|---|---|
| `npm test -- tests/view/world-look.test.mjs`, before the CSS | failed, 8 pass, 1 fail: expected `["-webkit-box","vertical","2"]`, got `[null,null,null]` |
| `npm test -- tests/browser/screen-layout.test.mjs`, before the CSS | failed, 23 pass, 1 fail: text from 427.8, 84 high, in the row from 448.8, 52 high |
| `npm test -- tests/view/world-look.test.mjs`, after | 9 pass, 0 fail |
| `npm test -- tests/browser/screen-layout.test.mjs`, after | 24 pass, 0 fail |
| `npm run typecheck` | passed |
| `npm run build` | passed |
| `npx prettier --check` (the 4 changed files) | passed |
| `npx eslint` (the 3 changed TS/JS files) | passed, no output |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK, 2 tests |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | OK, 4 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the full `npm test` (CI only, by the handoff). No command ran longer than 15 minutes.

## Own-work check

Requirement judged most likely not met: "no text is cut at the top or lies over the border of the frame" with the height of the row unchanged. Check: the boxes of the row and of its text read on the built game, before and after, plus the screenshots.

- Phone, „Zaklnij płomykiem — Kamienny nóż”: before, text 428–512 in a row 449–501 (cut at the top, „Zaklnij” gone); after, text 449–491, row 449–501.
- Phone, „Wytwórz — Kaftan z włókna”: before, text 438–501; after, 449–491, row 449–501.
- The screenshots after the change show the start of the name and an ellipsis at the end of the second line, and nothing of a third line.
- The layout measure still lists both texts under `textOverItsFrame` after the change (below).

## Walk

It alters what a user sees: the row „Teraz” of the phone layout. Where: Windows 11, headless Chromium of the pinned `playwright-core`, the built game through `npm run local`'s start script behind its HTTPS proxy (address `https://127.0.0.1:<port>`), at 360 x 740 with touch and at 1280 x 720. Driven by a script (`reports/executor-20-walk.test.mjs`), not by Playwright CLI. The states were composed with the simulation's functions and sent by the ordinary save request. „Wytwórz” is the craftsman's action, so that case uses a craftsman.

| Case | By what | Verdict |
|---|---|---|
| Phone, „Zaklnij płomykiem — Kamienny nóż” running: two lines, ellipsis, start in sight | screen at 360 px, boxes and screenshot | passed |
| Phone, „Wytwórz — Kaftan z włókna” running: the same | screen at 360 px, boxes and screenshot | passed |
| Height of the row unchanged on a phone | row box before and after (52 px) | passed |
| A screen reader gets the whole text | `textContent` and the accessibility snapshot of the row | passed: the whole name is there (no real screen reader used) |
| Computer layout unchanged, both names | 1280 x 720, row and text boxes before and after | passed: identical, one line |
| A short text („Eksploruj”, „Czeka — żadna reguła nie pasuje”) unchanged | both layouts | passed |
| Page does not scroll sideways | the measure | passed |
| The measure lists no text over its frame on a phone | `phone-measure.js` | fell wrong for the two long names: it counts the hidden lines (see "Problems observed") |
| Side observation | — | nothing else noticed |

What I did not check: Firefox and Edge (D-396, by hand), a real phone, a real screen reader, a completion or death text longer than two lines (the same rule clamps it).

## Screenshots of the row on a phone

In `github.com/mariusznazar/screenshots`, branch `loop2/zaklinanie`, commit `f273ef5ed57aee59de1d73b73fca039533fbafc1`:

![row „Teraz” before, Zaklnij płomykiem](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-flame-before.png?raw=true)
![row „Teraz” after, Zaklnij płomykiem](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-flame-after.png?raw=true)
![row „Teraz” before, Wytwórz](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-tunic-before.png?raw=true)
![row „Teraz” after, Wytwórz](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-tunic-after.png?raw=true)

## Problems observed

1. `.claude/skills/loop2-play/phone-measure.js`, function `crossing` (about lines 46–59; the same file stands in `.agents/skills/loop2-play/phone-measure.js`). After the change it reports: `"Zaklnij płomykiem — Kamienny nóż": text stands from 491.8 down to 510.8, its frame span.now-text … from 448.8 to 490.8`. That line is clipped by `overflow: hidden` of the clamp and is not drawn (screenshot). The measure knows the horizontal ellipsis ("An ellipsis shortens by design") and no line clamp. No permanent test measures a state with a long text in „Teraz”, so the gate stays green. The next walk that runs the measure on such a state, against the rule "Nothing scrolls to the side…" of the styleguide (`textOverItsFrame` empty), gets this report. Before the change the same state was reported too, then rightly.
   - Proposed fix, not tried: where the element has `-webkit-line-clamp` other than `none` and `overflow-y` other than `visible`, cut `box.top` and `box.bottom` to the frame, as the measure does for a frame that scrolls down; copy it to the `.agents` file.
   - I did not make it: the file is not in the slice's *Change*.

## Choices

- CSS line clamp on the existing `.now-text`, no new element. Rejected: cutting the string in the component (a screen reader would lose the text, and the cut would depend on a guessed width). Cost if wrong: a browser without `-webkit-line-clamp` shows the old cut; Chrome, the phone browser of D-396, has it.
- The browser test puts a made-up long text into `.now-text` of the known game's row. Rejected: composing a state with a particular action, which would tie the test to names of the game's data (D-691). Cost if wrong: the test does not see a change of the markup that only a running action draws.
- Added a browser test beside the jsdom one, since the fault shows only in a browser (testing guidelines, "Choosing the level").
- No foundation entry written (handoff). I found no entry or styleguide sentence that states the ellipsis on the phone; the browser test holds the D-396 sentence about text over the border.

## Reach beyond the dispatch

- `foundations/decisions.md`, the paragraphs of D-334 (by search and a range): what the row holds and whether it says anything about a long text.
- `.claude/skills/loop2-play/SKILL.md` and `phone-measure.js`: how the walk runs and why the measure reports the text.
- `tests/browser/` helpers, `tests/view/stylesheet-rules.mjs`, data of items and actions, `createCharacter`: to write the tests and compose the walk's states.
- `foundations/decisions.md` and the styleguide were also searched for other statements of the behaviour.

## Working copies

`.runs/executor-20/` held the walk script, the screenshots and a clone of the screenshot repository; the whole directory is removed. The script is kept as `reports/executor-20-walk.test.mjs` (to run it, copy it into a directory directly under `.runs/`, since its imports are relative, `npm run build`, then `node --test <copy>`).

## Other places that state what changed

Searched the tracked files (without `.the-way`) for `wielokrop`, `ellipsis`, `wraps it`, `two lines`, `zawija…`, `dwa wiersze`, `dwie linie`, and the decisions and styleguide for „Teraz” near phone, height and long text.

- Changed: the two comments of `src/browser/run-screen.css` (the rows; the rows in the phone layout), the module comment of `src/browser/view/now-rows.tsx`, the comment above the one-height case in `tests/view/world-look.test.mjs`.
- Named only, outside the *Change*: the comment "An ellipsis shortens by design" and `crossing` in `phone-measure.js` (both copies), see above.
- No code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part — the section on the two layouts from about line 980, the rules "Nothing scrolls to the side…", "Everything is done by touch…", "A change is checked in both layouts" and the start of the next one (to line 1159), and the search hits for „Teraz”.
- The rest of what the handoff names: read.

## Searches not found or unclear

- `guidelines/styleguide-browser-view.md` holds no rule for a long text of the row „Teraz”.

## Added after the first return: the layout measure (changed outside the *Change*, sent by the orchestrator)

Commit `ba38a4b0`. Changed outside the slice's *Change*: `.claude/skills/loop2-play/phone-measure.js` and `.agents/skills/loop2-play/phone-measure.js` (identical before and after, `cmp`). In `crossing`, a line that starts under the box of an element with a line clamp and `overflow-y` other than `visible` is not reported; a line cut partway stays measured. `SKILL.md` is unchanged: no sentence of it became untrue.

Probe (`reports/executor-20-measure-probe.test.mjs`; copy it into a directory directly under `.runs/`, `npm run build`, `node --test --test-name-pattern='(flame|tunic) phone' <copy>`), at 360 px, both long names:

- clamp on: `textOverItsFrame` is `[]`;
- clamp switched off on the same page (`display: block`, `-webkit-line-clamp: none`): both texts are reported as cut at the top of `div.now-row` (428.8 and 439.3 against 448.8).

Checks: `npm test -- tests/browser/screen-layout.test.mjs` 24 pass; `npm test -- tests/agent_workflow/test_loop2_play_skill.py` OK, 8 tests; `npx eslint` on both files exit 0; foundation check 0 errors.

The walk's row "The measure lists no text over its frame on a phone" now passes. Working directory `.runs/executor-20/`, made again for the probe, is removed.
