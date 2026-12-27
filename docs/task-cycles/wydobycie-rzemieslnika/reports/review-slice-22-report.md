PASS 6aa0e9ecb83600b0888e60c55256e3ff356eaee8

Review of slice 22 (the icons of „Odłup” and „Rozłup”), range 78db2333..6aa0e9ec. Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Minor 1 — the two titles stand in the tests as quoted from environment facts that do not exist

- **Place:** `tests/view/icons.test.mjs:244-245` (under the comment at line 166), `tests/view/icon-credits.test.mjs` `TITLES` entries `chisel.svg` and `hammer-break.svg` (under its comment above `TITLES` and the header around line 28); `foundations/environment_facts.md` has no `game-icons-chisel-title` and no `game-icons-hammer-break-title`.
- **What is wrong:** both files say their titles are the ones the facts `game-icons-<name>-title` quote, and the header of `icon-credits.test.mjs` says a title is written out only where such a fact names it. For these two that is false.
- **Why it matters:** the expected title of the credit has no recorded source (address, date of reading), so a later review cannot check it against the foundation. The titles themselves are right: I read both pages today (see Checks).
- **Evidence:** a loop over `assets/icons/*.svg` looking for `^## game-icons-<name>-title$` lists exactly `chisel`, `hammer-break`, `mining`, `ore`, `stone-block`. The last three come from slice 21, outside this range; every older icon has its fact.
- **Suggested remedy:** write the five facts with `the-way-record-environment-fact` in the return step (the plan's slices do not hold that file).

## Not findings, for the orchestrator

- **The look at the pick, which the slice's goal asks for, was not made by the executor.** I made it (computer 1280x720 and phone 360x740, one headless Chromium, state from `tests/browser/known-game.mjs`): in the group „Zbieranie” „Odłup” draws `/icons/chisel.svg` and „Rozłup” `/icons/hammer-break.svg`, each 21x21 px, light, told apart from „Zbierz” and „Obchód” (`grab.svg`); the disabled „Rozłup” cell dims its icon as „Obchód” does. The window „Autorzy grafiki” on Siedziba shows both new lines in both layouts. No appearance fault seen. The executor's two unchecked walk cases are covered by this.
- The executor reported an uncommitted change in `tests/view/icons.test.mjs` of the main checkout; `git -C the main checkout status --short` now prints nothing.

## What holds

- Trust boundary `assets/icons/**`: each new file is one `svg` with one `path`, attributes `xmlns`, `viewBox`, `d`, `fill` only. Each is byte for byte (bar surrounding white space) the file of game-icons/icons at `ICON_SOURCE_COMMIT` with the background path removed and `#fff` changed to `#f4f4f5`; the two alternates in the record directory's `icons/` too.
- Credits, data and tests agree: author Delapouite, page under `delapouite/`, titles „Chisel icon” and „Hammer break icon”, change „zmienione (bez tła, jasny kolor)”.
- D-27 and `icon-file-content`: held. No foundation entry changed by the range, no changed invariant test, no reserved choice, no screenshot file in the commit.
- The new tests compare literals with the data and `ICON_CREDITS`; the changed `ACTION_ICONS` rows follow the requirement (two actions get their own icons), not a weakening. I did not rerun them against the base; the executor's red run is his claim (`reports/executor-22-evidence/run-icons-red.log`, not opened).
- No code of the product made for a test's input.
- Other places stating the old state: `grep` of `tests/` and `src/browser/` for `grab`, `Grab icon` finds only „Zbierz”/„Obchód”, the kitchen-sink samples and made-up data of `now-lines.test.mjs`; the stale comment above `chip` is removed.

## Declined to judge

- Which of the two proposed icons of each action is the better one — the human's choice (task, table of drawings).

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/icons.test.mjs` | exit 0, 56 of 56 |
| `npm test -- tests/view/icon-credits.test.mjs` | exit 0, 3 of 3 |
| `npm test -- tests/invariants/test_icon_file_content.py` | exit 0, 2 tests |
| `node --test tests/sim/data.test.mjs tests/sim/actions.test.mjs` | 116 of 116 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the four changed TS and test files | exit 0 |
| `node node_modules/eslint/bin/eslint.js` on the same four | exit 0 |
| `git -C .the-way rev-parse HEAD` against the gitlink | equal (41f4444b) |
| Manual: the four SVG files against `raw.githubusercontent.com/game-icons/icons/82d94881…/<author>/<name>.svg` (`compare.py`) | all four equal |
| Manual: `<h1>` and author of `game-icons.net/1x1/{delapouite/chisel,delapouite/hammer-break,lorc/edge-crack,lorc/hammer-drop}.html`, plain GET, nothing of the project sent | „Chisel icon” and „Hammer break icon” by Delapouite; „Edge crack icon” and „Hammer drop icon” by Lorc |
| `node --test .runs/review-slice-22/look.test.mjs` (my probe: pick and credits window, both layouts) | passed in both layouts after I made the probe click the group „Zbieranie”; the two earlier runs failed on that probe fault |

Not run: the full `npm test` and `foundation_check.py` (the cycle's run before the request; the range changes no foundation file); `tests/invariants/test_loop2_container_icons.py` (needs Docker; the range changes nothing in how icons reach the image).

Free memory before the runs was about 16 GB. No run of many test files was made.

## Reach beyond the dispatch

- `tests/sim/data.test.mjs` (the titles table around line 726) and `tests/sim/actions.test.mjs` run: to see that no simulation test pins the borrowed icon.
- `src/browser/view/credit-lines.ts`: how the action lines group by icon.
- `foundations/environment_facts.md`, headings of the `game-icons-*-title` facts: finding 1.
- `tests/browser/{local-game,known-game,screens}.mjs`, `screen-layout.test.mjs` (`openActionPick`): to make the look.

## Working copies

- `.runs/review-slice-22/` (downloads, `compare.py`, `look.test.mjs`, logs, screenshots): removed, `.runs/review-slice-22`. Kept in `reports/review-slice-22-evidence/`: `compare.py`, `look.test.mjs` (its imports are relative to a directory directly under `.runs/`), `look.json`, the two pick and two credits screenshots.
- No worktree made, no `node_modules` touched. `npm test` rebuilt `dist/`; the local game of the probe was ended by the test helper.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`, the plan's passages 31-256 and 391-465: read only the start of the game (about lines 23-63) and „Show a screenshot to the human”; I drove the browser through the helpers of `tests/browser/` in its place.
- The rest of the dispatch: read (the four guideline files of the slice whole, D-27 and `icon-file-content` whole).

## Searches not found or unclear

- `foundations/environment_facts.md`: no title fact for the five icons of this task (finding 1).
