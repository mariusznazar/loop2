# walk-fix-1: two faults found by the walk

**Status:** done with concerns (no screenshot of the running game; see "Checks not run").

## Commits and files
- `5e56ecc5a` fix: show the bite that missed before the creature flinches
  - `src/browser/view/scene-fight-steps.ts` +21 -5, `src/browser/view/scene-fight-frame.ts` +5 -10, `tests/view/scene-fight-frame.test.mjs` +17 -11
- `8b9ef1be7` fix: let the nature energy of a mage follow the turn a fight shows
  - `fight-strength.ts` +19 -10, `body-row.ts` +14 -9, `body-row-cells.tsx` +4 -4, `tests/view/fight-strength.test.mjs` +24 -1, `tests/view/body-row-archetype.test.mjs` +7 -2

(The per-file split of added and removed lines is read from `git log --stat`; the totals are 43/26 and 68/26.)

## Finding 1: fixed
- The flinch at a dodge with „Kontra” now begins after the image of the bite that the data mark as its still one (the strike), at 300 ms of the step instead of 100. The step is 700 ms (was 500) and stands at the end of a turn that stays 1000 ms.
- Under reduced motion the creature's turn shows the still of the bite, not of the flinch.
- `blowEnds` moved from `scene-fight-frame.ts` to `scene-fight-steps.ts` and now serves both the character's movement and the creature's.
- Test: "a wolf that the counterblow at a dodge wounds flinches once the image of its bite has passed".
- Checked against D-831 (turn length, one still per action), D-833 (the bite's look unchanged), D-1243 (the sign still goes when the bite lands, `biteLands` unchanged), D-1244 (the carried-game notice, not touched). No entry changed; no new decision number taken.

## Finding 2: fixed
- `fightStrength` gives the character `natureEnergy` (null for one that fights with stamina), read from the same round records as stamina; the body row uses it in a fight and the run's value outside one.
- Tests: new "the nature energy of a mage follows the turn the scene shows"; the mage part of the cell case in `body-row-archetype.test.mjs`. The expectation `{ health: 90, stamina: null }` of an existing case gained `natureEnergy: 80`, because the shape of the result changed with the requirement (D-1264).

## Checks
- Failing first: `npm test -- <file>` for `scene-fight-frame`, `fight-strength`, `body-row-archetype` under `tests/view/`: exit 1 each, on the expected assertions (step begins 800 not 600; `natureEnergy` missing; cell "100" not "40").
- The reduced-motion assertion alone: with the `creatureIn` condition put back to the old form, `npm test -- tests/view/scene-fight-frame.test.mjs` exit 1 (still shows `wolf-poses.png` 6, expected `wolf-bite.png` 2); restored, exit 0.
- Through the shared queue: `npm run build`, then `node --test --test-concurrency=2` on 18 files (every test file importing a changed module, plus `scene-memory-fight`, `scene-timeline-fight`, `scene-host-fight`): 193 tests, 193 pass, exit 0.
- `npm test -- tests/view/fight-strength.test.mjs` after the last edit (the quotation of its `decision:` line): exit 0.
- `npx eslint` and `npx prettier --check` on the 8 files: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 7 errors, the same 7 as on a worktree of the base `e82dd954a`. A first run had 8; the eighth was my quotation, corrected before the commit. The 7 are `decision:` quotations in `tests/sim/saved-game-spells.test.mjs:932`, `tests/view/chronicle-game.test.mjs:287`, `gear-words.test.mjs:97`, `program-editor.test.mjs:1271`, `spell-trees.test.mjs:125`, `tabs-area.test.mjs:562` and `:617`.

## Checks not run
- Screenshot of the running game (`ui_check.md`): not taken. The look is unchanged; what changes is a number in one cell and the timing of two images, which the tests read. Reaching a mage's fight and a „Kontra” in a real browser was not attempted. If the orchestrator wants it seen, it is the two states of the walk's findings 1 and 2.
- Full gate: left to CI.

## Concern
- Where „Kontra” defeats the creature, the fall stands in the same turn: bite 300 + flinch 400 + fall 550 = 1250 ms in a 1000 ms turn (was 1050), so all movements of that turn play at 0.8 of their length (was about 0.95). D-831 allows it; computed from the data, not run.
- At a failed dodge where „Kontra” dealt damage (if the rules give one), the flinch moves the same way; `creatureNext` reads only `hurt`.

## Choices
- Start of the flinch: the end of the bite's still image. Rejected: the end of the whole bite (400 ms), which would squeeze the turn more. Cost if wrong: one line.
- The character's energy as a field of its own, `CharacterStrength`. Rejected: putting it into `stamina`, which would draw a „Wytrzymałość” cell for a mage.

## Other places that state what changed
Searched phrases on the flinch after the bite, on what follows "the turn shown" and on nature energy in a fight. Changed: the comment of `creatureNext`, of `creatureIn`, of `bodyRowCells`, the head of `body-row-cells.tsx`, the types' comments in `fight-strength.ts`. D-1264 already says what the code now does. The other flinch comments found (`scene-timeline-fight.test.mjs:144`, `scene-memory-fight.test.mjs:133`, `scene-fight-frame.test.mjs:121-155`) are about hits, which did not change.

## Defects left uncorrected
The 7 foundation-check errors above, present on the base.

## Reaches beyond the dispatch
D-831, D-833, D-1243, D-1244 (named by the handoff), D-178 and D-1264 whole, for finding 2.

## Working copies
`.runs/walk-fix-1/` (scripts, logs, a copy of one source file) and the base worktree `.runs/walk-fix-1/base`: both removed.

## Unread material
`plan.md`: not read. `task.md`: only its head. `guidelines/styleguide-browser-view.md`: only its headings; the `coding-browser-module.md` kind file not read.

## Searches not found or unclear
none
