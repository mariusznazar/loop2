done with concerns

# Executor report, slice 11 — the screen Postać offers each piece and shows the numbers of the piece a slot holds

Worktree: `the task's worktree root` (branch `task/przedmioty-jako-egzemplarze`), base `f8806e66`, head `f65137d8`. No working copy was made: I worked in the worktree itself and kept no copy, so none needs removing.

## Commits

- `c0d3a2cb` test: the new test file `tests/view/character-gear-pieces.test.mjs`, written first (failing).
- `3ebefad0` feat: the view change (`src/browser/view/character-gear.tsx`, `character-entry.ts`, `character-screen.tsx`, `gear-lines.ts`).
- `f65137d8` test: the club cases of `tests/view/character-gear.test.mjs` carry their pieces and show their own numbers; the new test file is Prettier-formatted.

Totals over the slice (`git diff --numstat f8806e66 HEAD`): `character-entry.ts` 2+/2-, `character-gear.tsx` 46+/18-, `character-screen.tsx` 1+/1-, `gear-lines.ts` 1+/1-, `tests/view/character-gear-pieces.test.mjs` 226+/0-, `tests/view/character-gear.test.mjs` 42+/24-.

## Checks (each as written in the handoff, plus the extra ones)

Failing run first (the new test, on the branch before the view change, `npm test -- tests/view/character-gear-pieces.test.mjs`): exit 1. Three cases fail on assertions: two clubs give one cell with the count "1 × tłuk" twice; the second cell sends `["putOn","mainHand","club"]` without the place; the header reads "Ręka główna: Tłuk — 20 z 20 ciosów" with no damage. The stick case passes at once; it guards behaviour that stays.

- `npm test -- tests/view/character-gear-pieces.test.mjs`: exit 0, 4 pass, 0 fail (after).
- `npm test -- tests/view/character-gear.test.mjs`: on the base `f8806e66`, exit 1, 4 fail (the four club cases, as slice 8 left them). After the change: exit 0, 12 pass, 0 fail.
- `npm test -- tests/view/character-gear-pick.test.mjs`: exit 0, 11 pass.
- `npm test -- tests/view/judging-cache-gear.test.mjs`: exit 0, 11 pass.
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". The first run exited 1 with two errors in my own test's decision quotes ("the quotation does not begin a sentence of D-461"); I rewrote those two quotes to start at a sentence and re-ran. Final run: 0 errors.

Extra focused checks:
- `npm test -- tests/view/gear-lines.test.mjs`: exit 0, 12 pass (the `gear-lines.ts` change is only an export).
- `npm test -- tests/view/character-screen.test.mjs`: exit 0, 18 pass.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK (size rule, D-425: function 200 lines, file 800 lines; the changed files are far under these).
- `node_modules/.bin/prettier --check` on the six changed files: clean after formatting.

Not run: the full `npm test` (not mine to run). No file under `tests/sim/` was added, so the mutation and node test selection checks do not apply.

## Choices made (where the slice left them to me)

- Callback: `onPutOn(slot, item, place?)` in `CharacterGearProps`, `GearActs`, `CharacterScreenOptions` (`character-screen.tsx`) and `character-entry.ts`, which passes `place` to `putOnPiece`. The place is passed only for a piece; a counted item keeps the two-argument call, so the stick's act is `["putOn", "mainHand", "stick"]`. Rejected: always passing `place` (undefined for counted items), which would change the call shape of every counted act.
- Pick cells: `GearPickCells` takes `onPick(option: GearOption)`; a piece cell is keyed `piece-${place}`, a counted cell by its item. Cell text for a piece is `pieceWords(piece)` ("Tłuk — 22 z 22 ciosów, 14 obrażeń"), which carries the name and the piece's own numbers in one text. Rejected: a second numbers line inside the cell, which would need a new class and a new style.
- Header and tile name: `handWear` now calls `mainHandWords(item, piece, wear, skills)`, which I exported from `gear-lines.ts` (the function and its body are unchanged; it was private). It gives the piece's words for a kept kind and the count words for the stick. The header of the pick (`slotLine`) and the tile name follow it, and the wear line under the tiles still shows only the main hand.
- Not generalised: `slotLine` has no branch for a piece in a slot other than the main hand. No item in the data fits `secondHand` (`fits` is `mainHand` for stick and club, `pocket` for bandage), so such a case cannot arise from data. Reversible if the data changes.
- Deviation from the handoff's wording: the handoff says the old test passes with "its hand-built clubs given their pieces". The expected strings also gained ", 12 obrażeń", because a line of a piece now carries its own damage (D-467 "the line of the gear … gives that piece's damage beside its wear").

## Test expectations changed (named cause)

In `tests/view/character-gear.test.mjs`:
- The four club cases get pieces through a helper `clubInHand(wear)` = a club of 12 damage and 20 blows (the row's centres for the club, `ITEMS.club.weapon`), with `wear` lost. The `club` key is gone from every `wear` object (the count left the character in slice 8).
- The case "the blows left follow the limit of the character's skills…" is rewritten. Its club part asserted that a bought rank of „Mocne wiązanie” raises the club's limit from 20 to 25. That is the old design: a piece keeps the blows it was made with, and a rank adds its blows at the making (D-471, D-473, and slice 1's note that the rank "adds nothing at the strike"). The new case asserts the club's own limit (14 z 20 at wear 6, 13 z 20 at wear 7) is unchanged by the rank, and keeps the stick part (5 z 8 at wear 3, its limit still the data's). Cause: the requirement, D-467 ("its own wear and its own limit (D-471)").
- Other cases only received the piece and the new expected text (the line, the header, the tile name, the "armed" case, and the earning-loop case with the map run's club at wear 11).

## Own-work check (SKILL section 3)

- Requirement that my work most likely misses: "two clubs of the chest give two cells in the order they came, each with its numbers; choosing the second puts that one on". Check: `tests/view/character-gear-pieces.test.mjs`, the cases "two clubs of different numbers…" and "a touch on the second club's cell sends the act with the place…". The red run above shows they fail without the change; the green run passes. Result: as required.
- Mutation in my head: dropping the place from the piece cell's act, or keying cells by item, or sorting cells by numbers: the new cases catch the first (the sent array shows no place) and the first case the second and third (the cells merge or come out in another order). Not run as an actual mutation.
- Requirement "the numbers of the piece a slot holds stand over its pick": case "the numbers of the club the hand holds stand over its pick…" passes ("Ręka główna: Tłuk — 14 z 20 ciosów, 12 obrażeń").
- The stick keeps one cell with its count: the fourth case, passing before and after.

## Walkthrough (`walkthrough.md`): not performed, with reason

The change alters what the screen shows (the cells of the pick and the header), so the walkthrough applies, and I did not perform a browser walk. The handoff scopes this slice to checks in code and places the screenshot and the 360 px check on slice 13 (its `ui_check.md` step). Cases, all unchecked for that reason:
1. The pick of the main hand, with two clubs in the chest, shows two cells in a real page, each with its numbers (checked in jsdom only, by the new test).
2. A touch on the second cell puts that club on in the running game (checked in code only: the act's arguments; the store's act is not run in a browser).
3. The header and the tile name of a club in the hand in a browser (jsdom only).
4. The layout of the longer cell text and the header at 360 px (slice 13).
Side observation: none in code beyond what the handoff already names (the cell text for a piece is long, so its wrapping is slice 13's check).

## Reach beyond the handoff (what, where, why)

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` (named by the SKILL for a change that alters a screen).
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` (named by the handoff; read whole).
- `guidelines/coding.md`: I read only the preview (the first lines of its table of kinds) and its "Size of a function and a file" section, lines 288–310, to check the size rule. The rest is unread (see below).
- `foundations/decisions.md` D-425 (grep for its line, found at line 856 with the thresholds) and the decision text of D-461, D-462, D-463, D-467 at lines 13087–13199 (the handoff's ranges); the quotes in the new test come from D-461.
- `tests/quality/eslint-size-rules.mjs` (only the rule names).
- Source read for the change: `src/browser/sim/gear.ts` (`gearPick`, `chestOptions`, `putOnPiece`, `GearOption`), `src/browser/sim/pieces.ts` (exports), `src/browser/sim/character.ts` (`fitsSlot`), `src/browser/sim/data/items.ts` (the club and stick rows), `src/browser/view/character-entry.ts`, `character-gear.tsx`, `gear-lines.ts`, `controls/react-pick-cell.tsx`, `tests/view/character-gear.test.mjs` lines 1–120 and 214–440, `tests/view/character-gear-pick.test.mjs` lines 1–135.
- Searches: `guidelines/styleguide-browser-view.md` (grep of the tile and pick-cell states, lines around 239–416 read, see below), `grep` of `src/browser/view/*.ts*` for `onPutOn`.

## Unread material

- `guidelines/coding.md`: only the preview and the size section (lines 288–310) were read; the rest, including its rules on the coding kinds, was not read. The handoff asks for it before writing code.
- `guidelines/testing.md`: lines 1–195 of 510 read; lines 196–510 unread (the trust-boundary table was not needed for this slice's change).
- `guidelines/styleguide-browser-view.md`: lines 1–524 of 2150 read (roles, shared-control states, the tile and pick-cell rules at about lines 369–416, the token rule). The rest unread.
- `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `ui_check.md`, `walkthrough.md`, `task.md` lines 37–43, the handoff's decision ranges: read whole or as named.
- `foundations/part_map.md` lines 3–33: not read (the handoff names it).
- The plan's decisions D-471, D-473, D-474 (and D-475, D-476): not read; I used the handoff's description of them (the piece order and the blows at the making).
- `tests/view/page-document.mjs`, `controls/react-button.tsx`: not read (used only through the existing imports).

## Searches not found or unclear

- None found missing. Unclear: whether the cycle wants the walkthrough's browser walk for slices that defer the screen check to slice 13; the handoff and `walkthrough.md` read differently, and I followed the handoff. The orchestrator should decide whether slice 13 covers these four cases or a walk is needed now.
