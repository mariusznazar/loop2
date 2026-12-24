PASS 9166155848c7bc087091a8bee4749a9f9cf211b9

Range `7f8cd661..91661558`, HEAD confirmed. Blocking 0, Minor 0, out of scope 0. All seven decisions were read whole, in their text at the head.

## Decisions

- **D-271 (where the pictures come from) - no finding.**
  - The six new files (`wolf-poses`, `bear-poses`, `fox-poses`, `fight-spells`, `fight-signs`, `held-weapons`) stand in `assets/sprites/`, hold only the chunks IHDR, IDAT and IEND, and are assigned to the game's own drawings in the table of `tests/view/icons.test.mjs`. No pack comes in. The dust and its credit stay, and the credit's name "Kurz" agrees with what the file now shows.
  - Spells, signs and the pieces of a broken weapon are drawn from picture files, never as a shape made by code (`stage-things.ts`).
  - Frost: with the camera closer, other pixels of the landscape lie under the frost than those measured for `scene-frost-contrast.test.mjs`. The 3:1 still holds: the better of the outline and the fill gives at least 3.085:1 against a ground of any luminance (computed from `tokens.css`), and the change touches no colour of the ground, the sky or the frost.
  - Colours of the spells: the decision gives a number for the frost alone. The non-flashing pictures and the signs have both dark and light pixels. The flashes are light and stand out less on snow, but the steady picture tells the spell without them.
- **D-147 (the record of an encounter) - no finding.** The paragraph, "Teraz" and the end-of-run window are untouched. The scene tells a bite held off by damage of 0, the same condition as "cios zablokowany" in `combat-line.ts`. The rejected variant removed from the entry (a sign on the scene) is one D-833 now takes, so the removal is right.
- **D-640 (how characters and animals are drawn) - no finding.** Every row of `CREATURE_MOVEMENTS` is a ready frame moved whole; no part of an animal is shifted, and the part figure of the wolf is gone. The lacking poses are frames drawn in. The character's fight movements are described by parts. The corrected rationale agrees with the code.
- **D-386 (which saved states load) - no finding.** `saved-game.ts` is not changed and the load refuses nothing new. The bound stands in the reading `encounterTurns` (`notYet` where the end lies farther than `BALANCE.combatMinutes`), so such a save loads and goes on. The turns are kept in a WeakMap outside the state and enter no save.
- **D-554 (how the scene is checked) - no finding.** No switch, page parameter or hidden key was added, and no test compares a screenshot. The new tests read what the scene is told to show. Whether the look was approved in a scene drawn by the graphics card is not judged here: that evidence is in the author's reports, which are not mine to read.
- **D-622 (landscapes and what a layout keeps clear) - no finding.** No layout or landscape data is changed. The wider gap (14 px) keeps every creature's frame inside the scene; the rules of the layouts check the figures' columns from the leftmost one to the right edge, and no wall of a layout stands at or in front of the ground line, so none covers a creature that now may run in from the left. The camera shows a part of the same view, so nothing shifts in front of a figure.
- **D-425 (size of a function and a file) - no finding.** The largest changed application file is `scene-memory.ts`, 794 lines with comments and blanks. The only changed top-level function over 200 raw lines, `createSceneHost` (203), has 168 lines of code. No exception and no change of the size run's configuration.

## Declined to judge

None.

## Checks

- PNG chunks of the six new files, by a script: IHDR, IDAT, IEND only.
- Frost contrast over luminances 0 to 1 in steps of 0.001, from the tokens: worst 3.085:1.
- Contrast of each spell and sign cell against the median colour of seven ground pictures, without the scene's light: used only for the remark under D-271.
- Walls of all layouts in the existing `dist/`: see D-622.
- Raw line counts of changed files and top-level functions; code lines of `createSceneHost`.
- No test, build or browser was run: no finding needed one. The ESLint size run and the look in the browser are therefore not checked by this review.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-830 to D-835, to compare the change's own entries with the seven.
- `foundations/invariants.md`: `sprite-file-content`, `function-and-file-size`, and the changed `scene-picture-coverage`.
- `tests/view/scene-frost-contrast.test.mjs`, `tests/view/layout-rules.mjs`, `src/browser/view/stage-overlay.ts`, for the frost and the layouts.

Working copies: none. Two scratch scripts in the session's scratchpad were removed.

## Unread material

None of the dispatch: the seven decisions, the method and the task were read whole. Of the change only what the seven decisions need was read; `scene-fight-plan.ts`, `scene-memory.ts`, `movements-fight.ts` and most tests were not read whole.

## Searches not found or unclear

None.
