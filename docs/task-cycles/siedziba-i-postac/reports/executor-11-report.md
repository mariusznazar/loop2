done with concerns

# Executor report, slice 11 (words of the chest's tiles and the content of an item's details)

Worktree: `the task's worktree`, branch `task/siedziba-i-postac`, base `914f2635d355f2ca8d9b8fb98d157ca919df122a`. Tree clean at return.

## Commits

- `527e3b8e` test: the cases of the three new test files and the new case of the numbers of a piece (3 files, +309 −1). Written first, with stubs in the worktree that were not committed (see Concerns).
- `6e707187` feat: the implementation (6 files, +249 −14): `src/browser/view/chest-lines.ts` (new), `src/browser/view/item-details.tsx` (new), `src/browser/item-details.css` (new), `src/browser/view/gear-lines.ts` (new `pieceNumbers`; `pieceWords` built from it; header comment line 5 now says the tiles of the chest), `src/browser/tokens.css` (+4 tokens, each with its source line of `siedziba.html`, lines 134 and 136), `src/browser/index.html` (`<link>` to `/item-details.css`).
- `38cf2e03` test: the decision quotations of the three test files reworded so that the foundation check reads each as a sentence of its decision (3 files, +8 −8).

## Checks

Failing runs before the code (on the stubs, the committed tests of `527e3b8e`):
- `npm test -- tests/view/chest-lines.test.mjs`: exit 1, 4 of 5 cases fail on their assertions.
- `npm test -- tests/view/gear-lines.test.mjs`: exit 1, 2 of 17 fail on their assertions (the two new cases; `pieceNumbers` returned "").
- `npm test -- tests/view/item-details.test.mjs`: exit 1, 5 of 6 fail on their assertions. The case "the content of the details draws no button and no control of its own" passes on the stub; it is a guard, not a first failing case.

Green runs after the code (final files):
- `npm test -- tests/view/chest-lines.test.mjs`: exit 0, 5 of 5.
- `npm test -- tests/view/gear-lines.test.mjs`: exit 0, 17 of 17.
- `npm test -- tests/view/item-details.test.mjs`: exit 0, 6 of 6.
- `npm test -- tests/view/hand-piece-words.test.mjs`: exit 0.
- `npm test -- tests/view/wearable-words.test.mjs`: exit 0.
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0.
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the changed files (TS, TSX, MJS, CSS, tokens.css, index.html): exit 0.
- `node node_modules/eslint/bin/eslint.js` on the changed TS, TSX and MJS files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 40 errors, none on a line I wrote (before my quotation fix it showed 48, of which 8 were mine, all fixed in `38cf2e03`). The 40 are on lines of other tests (`account-screen`, `character-parts`, `character-screen`, `character-gear*`, `chest-pieces`, `team-lines`, `wearable-words`, and the lines of `gear-lines.test.mjs` that I did not write). I did not run this check on the base, so I cannot say from a run which of the 40 the base also shows; none of the decisions log or those files is changed by me.

Not run: the full `npm test` (held back by the cycle's start argument). `npm ci` was not needed (`node_modules` present).

Own-work check (WAY-164). Requirement most likely unmet: the details' icon is 40 × 40 px inside its square, and the pairs carry every word of the screen Wiedza. Check: the token and rule cases of `item-details.test.mjs` (icon, name, count, pairs roles), and the case rendering the stick and the club. Result: all pass. Second check: `chest-lines.test.mjs` compares each item's pairs with the Wiedza lines for that item (property over all of `ITEMS`); all pass. Not checked with a literal: an item with neither origin nor base values (the data hold none; the property case covers it as an empty comparison).

## Walk

No walk. The change alters no behaviour a user sees: nothing in `src` or `tests` other than the new tests imports `ItemDetails`, `chestTiles`, `chestShare` or `itemFacts`, and the stylesheet link adds rules that no rendered element carries. The walk of the details (Walk of the task, To do 4 and 5) is left to slice 12. I read `.the-way/task-cycle/change/walkthrough.md` for this judgement.

## Decisions and rejected ways

- Icon: drawn as a mask in `text-strong` (the picture of the details, class `item-details-picture`, with `--icon` set in TypeScript as the other icons are), not as an `<img>` of the mockup. Rejected: the `<img>` with its own colours, since the styleguide draws every icon of the view as a mask in the colour of its text (D-43). Cost: the icon takes the text colour, not the colour of the file.
- Square: `box-sizing: content-box`, so the 40 px is the icon itself and the padding and frame add outside it (52 px in all). Rejected: a 40 px box with the icon at 28 px, which would break "the icon 40 × 40 px".
- Tokens: four new ones (`--item-details-icon-size`, `--item-details-icon-padding`, `--radius-item-details-icon`, `--item-details-part-gap`), each sourced to `siedziba.html` lines 134 and 136 with the review of 2026-12-11. Other values reuse the spacing scale and the text sizes (`--space-m` 12 px between icon and name, `--space-xs` and `--space-l` in the pairs grid, `--font-size-heading` for the name, `--font-size-label` for the count, `--font-weight-emphasis`).
- `chestShare` counts the counted pieces and the pieces of the kinds kept piece by piece together, over `BALANCE.chestCapacity` (60), following the task's words "the pieces of all items over the chest's cap".
- `pieceNumbers` is a new export of `gear-lines.ts`; `pieceWords` is now its name plus a dash, so every place takes the words from one function.
- The facts split at the first colon with `indexOf`; a colon inside a value would still be read correctly, but a `lastIndexOf` mutation would go uncaught (no line of the screen Wiedza has two colons). Benign; not guarded.
- `team-lines.ts` `chestLines` is unchanged: `headquarters.tsx` line 349 still uses it, and slice 12 moves it.

## Concerns

1. Commit `527e3b8e` alone does not run: its tests import modules that the implementation commit adds. I did not commit the stubs, because they fail the linter on unused parameters. The red runs above are the record of the test-first step.
2. The simulation may count the cap differently from the task. `src/browser/sim/gear.ts` line 243 (`chestFull`) and line 363 (`room`) count only `state.team.chest.pieces` (the counted items), not `team.chestPieces`, while `chestShare` counts both, as the task's words say. Which one the cap means is not settled by the decisions I read (D-50, D-184 say "the pieces of all items together"). Not changed; for the cycle to settle.
3. The foundation check still shows 40 errors outside my lines, as above.

## Unread material

None of the files the handoff names is unread. Read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `foundations/part_map.md` lines 1–33, the decisions D-503, D-475, D-474, D-40, D-467 (whole entries), D-416, D-487, D-471, D-50, D-184 (whole entries as needed), `foundations/invariants.md` lines 236–246 and 478–516, the styleguide sections at lines 100–167, 625–749 and 2810–2936, the mockup `siedziba.html` lines 130–141 and 313–317, `src/browser/tokens.css`, `tests/view/gear-lines.test.mjs`, `src/browser/view/gear-lines.ts`, `src/browser/view/team-lines.ts`, `src/browser/view/knowledge-facts.ts`, the task lines 40–69. `ui_check.md` was not read: the change alters no screen (see Walk).

## Searches not found or unclear

- Whether the simulation counts the pieces of kinds kept piece by piece against the chest's cap: unclear, see Concern 2.
- An item in the data with neither an origin nor base values: not found.

## Reaches beyond the handoff

- `.the-way/elements/common/foundation_check.py` lines 70–105 and `.the-way/elements/decisions/template.md` lines 270–285: to fix the decision quotations of my tests (the rules for `decision:` lines).
- `tests/view/character-parts.test.mjs`, `src/browser/view/character-portrait.tsx`, `src/browser/character-portrait.css`: the pattern of a shared part with a test on jsdom.
- `tests/view/page-document.mjs` lines 1–40 and its exports: the test helper.
- `tests/view/knowledge-facts.test.mjs` lines 1–30 and 60–115: the expected lines of the screen Wiedza.
- `src/browser/sim/gear.ts` lines 236–246 and 358–368, `src/browser/sim/trip.ts` lines 10–20, `src/browser/sim/pieces.ts` (type `Piece`, `keptPieceByPiece`), `src/browser/sim/types.ts` (`Chest`): the chest's counting.
- `src/browser/sim/data/items.ts` (stick, berry, club rows) and `src/browser/sim/data/resources.ts` (stick): the names and descriptions the cases write out.
- `src/browser/styles.css` `.icon-mask` (around line 1233), `src/browser/headquarters.css` lines 1–80, `scripts/build.mjs` (grep only; no CSS list found, so the new stylesheet is copied with the others).
- `tests/view/team-lines.test.mjs`, `tests/view/chest-pieces.test.mjs` (grep only).

## Other places that state what changed

Searched every tracked file (excluding `.the-way`) for "chest list", "lista skrzynki", "list of the chest" and `chestLines`. Places outside my Change that still state the old shape, not changed:
- `src/browser/view/team-lines.ts` line 40, `chestLines` (the list the chest showed): still used by `src/browser/view/headquarters.tsx` line 349; slice 12 moves it.
- `tests/view/team-lines.test.mjs` lines 8–43 (`chestLines` cases; the D-475 quotation at line 35 names the chest list).
- `tests/view/wearable-words.test.mjs` lines 2, 289–292 (names "the chest list of Siedziba"; a D-475 quotation).
- `tests/view/chest-pieces.test.mjs` lines 1, 68, 127–128 (names "The chest list of the screen Siedziba"; D-475 and D-467 quotations).
- `tests/view/character-gear-pieces.test.mjs` lines 275, 293 and `tests/view/chest-pieces.test.mjs` line 128 quote the older text of D-467's "Elsewhere" sentence; their quotations still stand as the foundation check reads them.

Inside my Change I updated: `src/browser/view/gear-lines.ts` line 5 (the chest list becomes the tiles of the chest) and `tests/view/gear-lines.test.mjs` (the D-467 quotations, reworded to the foundation's text).

## Working copies

None made except the run logs of the checks, written to `.runs\executor-11\`. Those logs are removed; the directory is empty. The stubs were in the worktree's `src` folder and were replaced by the implementation, not kept as copies.
