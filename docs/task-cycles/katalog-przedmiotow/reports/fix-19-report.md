# Report — fix of the findings of the review of slice 19, task katalog-przedmiotow

**Status:** done

## Commits and files

On `task/katalog-przedmiotow`, on the reviewed head `6c2f645a757bbe2ff3c386cc4d421c10b33839c6`:

- `64710bb5e475e65400fe6b5a7d85be8e9de04987` — the fix, its test and the places that state it.
- `16f5961fa6b16e78686e1c4dde69864f225025d8` — one comment of the data of the skills.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/pieces.ts` | 5 | 5 |
| `tests/sim/pieces.test.mjs` | 6 | 6 |
| `src/browser/sim/data/items.ts` | 2 | 2 |
| `src/browser/sim/data/skills.ts` | 1 | 1 |
| `foundations/decisions.md` | 6 | 4 |

## Findings

**1. (Important) The draw gave the blows of „Mocne wiązanie” to a shield — fixed**, by way (a), with the orchestrator's answer: the blows go to weapons alone, as D-379 words it.

- `drawPiece` adds them only where the row of the kind holds `weapon`; the doc comment says so.
- The case is renamed to "a maker's level moves each number of clothing and of a shield by its own bonus, and „Mocne wiązanie” adds no blows to a bound shield or to bound clothing". It now expects a bound shield to move by the bonus of its level alone. Its line `decision:` for D-473 is dropped, since no branch raises a number in it any more, and a line for D-379 is added; its lines for D-471 and D-472 stay. The cause of the changed expectation lies in the requirement (D-379). The request has to name this test (WAY-03 of the-way).
- *Verification* of D-379: the clause `tests:` now also names a shield and a piece of clothing marked for binding, laid in the data, getting no blows at their making. No binding sentence changed.
- The check that shows it: the changed case run on the code of the reviewed head failed on the shield (blows 590 against the expected 580, exit 1, 16 of 17), and passes with the fix (exit 0, 17 of 17).

A remark on the finding's evidence, which changes nothing of the fix: it says the data test holds only that the mark stands on a kind kept piece by piece. `tests/sim/catalog-loot-weapons.test.mjs:158-169` also asserts that a marked row holds `weapon`, so a shield marked for binding in the game's data would fail it.

This fix replaces the choice of report 1 of slice 19, "The blows of a binding go to any kind whose numbers hold `blows`".

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/pieces.test.mjs`, the case changed, code of `6c2f645a` | 1 | 16 of 17; the changed case fails as above |
| `npm test -- tests/sim/pieces.test.mjs`, with the fix, and again after the second commit's edit | 0, 0 | 17 of 17 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 18 of 18 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 61 of 61 |
| `npm test -- tests/sim/piece-wear.test.mjs` | 0 | 8 of 8 |
| `npm test -- tests/sim/gear-pieces.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/sim/pieces-run.test.mjs` | 0 | 11 of 11 |
| `npm test -- tests/balance/pieces.test.mjs` | 0 | 10 of 10 |
| `npm run typecheck`, also after the second commit's edit | 0, 0 | |
| `npm test -- tests/invariants/test_simulation_randomness.py` | 0 | 6 tests |
| `python -B .the-way/elements/common/foundation_check.py`, before each commit and after the last | 0 | 0 errors |
| `npm test -- tests/sim/skills.test.mjs`, again on the last build after the second commit's edit | 0, 0 | 26 of 26 |
| `node scripts/test-node-file.mjs <worktree>/tests/sim/weapon-wear.test.mjs` | 0 | 12 of 12 |
| `npx prettier --check` on `pieces.ts`, `items.ts`, `skills.ts` of the data and `pieces.test.mjs`; `npx eslint` on the same files | 0 | |

The checks other than those marked as run again ran on the first commit's content; the second commit changes a comment alone.

Not run: the full gate `npm test` (the handoff forbids it); the mutation tool.

## Own-work check

The requirement most at risk: the weapons keep the blows of their binding while no other kind gets them. Checked by the cases of the club in `pieces.test.mjs`, `skills.test.mjs` and `weapon-wear.test.mjs` (5 blows a rank at the making, all passing) and by the changed case (nothing for a bound shield and bound clothing, seen failing before the fix). Exit 0.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| The condition stands in `drawPiece`; `bindingBlowsOf` keeps answering by the mark alone. | The condition inside `bindingBlowsOf`: an existing case of `skills.test.mjs` gives a marked thing that is no weapon its blows by that function, and changing it is no part of the finding. | A later caller of `bindingBlowsOf` has to ask whether its item is a weapon. |
| The *Verification* of D-379 names the new held part. | The line `decision:` alone: the clause `tests:` would then say less than the tests hold. | A longer clause. |

## Other places that state what changed

Searched `src/`, `tests/`, `balance/`, `guidelines/`, `foundations/` and `.claude/` for `bindingBlowsOf`, `binding: true`, `.binding`, „mark of binding”, „marked for binding”, „do wiązania” and „Mocne wiązanie”.

Changed: the doc comment of `drawPiece` (`src/browser/sim/pieces.ts`); the comment of the mark `binding` (`src/browser/sim/data/items.ts`); the comment of the effect of `strongBinding` (`src/browser/sim/data/skills.ts`, a file outside the *Change* of slice 19); the *Verification* of D-379 (`foundations/decisions.md`, outside the *Change*).

Left as they are, since they still hold: the doc comment of `bindingBlowsOf` (`src/browser/sim/skills.ts:128-132`), which describes that function; `guidelines/coding-saved-game.md:125` and `guidelines/styleguide-browser-view.md:1277`, which speak of the counts and words of weapons.

**Defects left uncorrected:**

- `src/browser/sim/skills.ts:133-135` and `tests/sim/skills.test.mjs:880-909`: `bindingBlowsOf` gives the blows of „Mocne wiązanie” to any item whose row carries the mark, and the case "an item laid in the data gets „Mocne wiązanie” by its mark …" holds that for a laid thing that is no weapon, while D-379 gives the branch to „a weapon the game's data mark for binding”. No effect in the product today: the one caller, `drawPiece`, now asks for weapons alone.
- `tests/sim/combat.test.mjs`, the cases "a weapon laid on the data is a target of the strike and deals the damage its own row gives" and "the program check accepts the strike with a weapon of the data and refuses it with any other target or none", and `tests/sim/actions.test.mjs`, the case "the targets of „Napraw” are the items whose row carries the mark of repair …": failing on the base of slice 19, as report 1 of the slice measured; not run again in this fix.

## Reaches beyond the dispatch

- The reading the decisions element asks for before the edit of D-379: the index of the section „Character skills and nature energy” with the part `simulation`, and the entries that name D-379, read whole (D-120, D-144, D-145, D-373, D-387, D-479).
- `tests/sim/skills.test.mjs:840-925` and `tests/sim/catalog-loot-weapons.test.mjs:140-180` — the cases that read the mark, to place the condition without breaking them.
- `src/browser/sim/skills.ts:100-135` and `src/browser/sim/data/skills.ts:360-372` — the function and the effect of the branch.

## Working copies

`.runs/executor-19/` of the worktree held the logs, the index of decisions, extracts of four entries and the commit messages; removed whole.

**Unread material:** none

**Searches not found or unclear:**

- D-379 speaks both of „a weapon the game's data mark for binding” and of the branch taking its targets from the mark of binding of an item; an existing case of `skills.test.mjs` reads the second with a laid thing that is no weapon.
