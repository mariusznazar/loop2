# Foundation entries, second turn — task pierwsze-narzedzie

## 1. Status

done

- Commit: `bc59f867f5f223dcd1bf2e3a3895c8d947e8b42d` on `task/pierwsze-narzedzie`, on `a871a28b`.
- The ten quotations the handoff names now quote their sentences as they stand at the head. Only comment lines `decision:` changed: no test case, assertion, title or product code, and no foundation file.
- The foundation check still fails with 17 errors, all in files that later slices change (section 3).

## 2. Files changed

All eight are changed outside my *Change*, because the orchestrator sent me back for them.

| File | Lines (+ / −) | Quotation at line | Entry |
|---|---|---|---|
| `tests/sim/catalog-wearables.test.mjs` | 1 / 1 | 97 | D-469 |
| `tests/sim/clothing.test.mjs` | 3 / 3 | 165, 286, 330 | D-471 |
| `tests/sim/shield.test.mjs` | 1 / 1 | 223 | D-471 |
| `tests/sim/weapon-wear.test.mjs` | 1 / 1 | 162 | D-471 |
| `tests/sim/weapon-wear-runs.test.mjs` | 1 / 1 | 222 | D-471 |
| `tests/sim/craft-and-tend.test.mjs` | 1 / 1 | 162 | D-374 |
| `tests/sim/eating-time.test.mjs` | 1 / 1 | 83 | D-374 |
| `tests/sim/tending.test.mjs` | 1 / 1 | 235 | D-374 |

New quotations:

- D-469: „Clothing, shields and the hatchet, a tool, are kept piece by piece, as the club is”.
- D-471: „The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece.”
- D-374: „An action shortened by bought branches or by a tool lasts at least one game minute.”

Cause of the change, on the side of the requirement: the entries written in the first turn rewrote these three sentences (D-374 from row 2 of *Settlements to record*; D-469 and D-471 as the plan's *Foundation entries* give). Each test holds the part of its sentence it held before; none holds the part on the hatchet or a tool.

Invariant tests altered, for the request: `tests/sim/weapon-wear.test.mjs` (cites `save-version`) and `tests/sim/weapon-wear-runs.test.mjs` (cites `catch-up-state`). In both only a line `decision:` changed, on a case that cites no invariant.

## 3. Checks

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `node node_modules/prettier/bin/prettier.cjs --check` on the eight files | 0 | all in Prettier style |
| `npm test -- tests/sim/catalog-wearables.test.mjs` | 0 | 10 pass, 0 fail, 0 skipped |
| `npm test -- tests/sim/clothing.test.mjs` | 0 | 17 pass |
| `npm test -- tests/sim/shield.test.mjs` | 0 | 11 pass |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 | 9 pass |
| `npm test -- tests/sim/craft-and-tend.test.mjs` | 0 | 36 pass |
| `npm test -- tests/sim/eating-time.test.mjs` | 0 | 5 pass |
| `npm test -- tests/sim/tending.test.mjs` | 0 | 8 pass |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 1 | 17 errors and one listed line |

Not run: the whole suite (the handoff forbids it).

What the foundation check still names, each „the quotation stands in no binding sentence”:

- D-469: `tests/sim/data.test.mjs:1042`, `tests/sim/pieces.test.mjs:64`.
- D-471: `tests/sim/pieces.test.mjs:496`, `tests/sim/saved-game-pieces.test.mjs:170`, `:311`, `:533`, `:557`, `:600`, `:835`, `:982`, `:1084`.
- D-380: `tests/sim/gear-wear.test.mjs:250`, `:320`, `tests/sim/gear-combat-wear.test.mjs:215`, `:399`, `tests/sim/pressure.test.mjs:224`.
- D-374: `tests/sim/skills.test.mjs:899`.

Listed, no error: `foundations/invariants.md:968`, `action-duration-minimum` reads `test`, its sentence is changed and no file citing it changed (`tests/sim/skills.test.mjs`); the request names it, saying „An action shortened by bought branches or by a tool lasts at least one game minute.”

## 4. Own-work check

Requirement: the ten named quotations are fixed, nothing else changed, and exactly the other seventeen remain. Checks: the diff before the commit held ten removed and ten added lines, every one a line `decision:`; the foundation check after the commit names 17 quotations, those the first report gave to later slices, and none of the ten.

## 5. Walk

None: comment lines of tests alter no behaviour a user sees in the running product.

## 6. Choices

none

## 7. Reach beyond the dispatch

The eight changed files, each read whole before its change, as the method asks. Nothing else.

## 8. Other places that state what changed

The change rewrites only quotations, to match sentences the first turn's entries rewrote. The other places that quote the old sentences are the 17 of section 3, named only, outside my *Change*.

## 9. Unread material

none

## 10. Searches not found or unclear

none

## 11. Working copies

`.runs/foundation/` held the logs of the test runs and of the foundation check; removed. No worktree or clone was made.

## 12. Questions

none
