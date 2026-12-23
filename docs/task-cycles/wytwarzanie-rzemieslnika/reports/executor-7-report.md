# Executor report — slice 7

**Status:** done

**Slice:** 7 — a branch raises any number of a piece at its making, and the level counts up to the fourth.
**Base:** 5680b99d6a2b6e796d03115bc32c6d553b076a1c
**Commit:** f3cb75b3 `feat: :sparkles: let a branch raise a number of a piece at its making, and count the maker's level up to four` (branch task/wytwarzanie-rzemieslnika, not pushed)

## Files changed

| File | Change (from the commit's stat) |
|---|---|
| `src/browser/sim/data/skills.ts` | new effect kind `pieceNumber` in `BranchEffect`, its import of `PieceNumberName` |
| `src/browser/sim/skills.ts` | new `pieceNumberBonusOf(skills, kind, name)` after `bindingBlowsOf`; imports `PieceKind`, `PieceNumberName` |
| `src/browser/sim/pieces.ts` | `LAST_LEVEL_WITH_BONUS = 4` caps the level bonus in `drawPiece`; each drawn number gets `pieceNumberBonusOf` added for a maker, nothing for a won piece |
| `tests/sim/pieces.test.mjs` | two new tests (level 5+ equals level 4; a laid branch raises its number alone); import of `BRANCHES` |

Total of the commit: 4 files, 163 insertions, 11 deletions (per file: data/skills.ts 8, pieces.ts 33, skills.ts 34, pieces.test.mjs 99 lines changed).

## Design choices

- **Generic effect, no item named.** `{ kind: "pieceNumber", number, amount }`. A branch reaches a piece when its skill is among `skillsGrowing("craft", kind)` and the kind's row draws the number; the caller only asks for the names of the row, so the "row draws it" condition holds by construction. Clothing's "blows" in a clothing tree therefore reaches only the shield, as the slice asks.
- **Won piece gets nothing:** the addition is inside `if (maker !== null)`.
- **"Mocne wiązanie" untouched:** its own `bindingBlows` effect and the `binding` mark stay as they were.
- **Level cap:** `Math.min(level, 4) - 1` steps of the bonus. The draw itself (same generator steps, same order) is unchanged, so the state after a draw is unaffected.
- **Alternative rejected:** converting "Mocne wiązanie" to the new kind. Rejected because the slice says it keeps its own effect and mark.
- **`data.test.mjs` not changed.** The test "every row of clothing draws its insulation within 0 to 100 …" already counts `3 * bonus` (levels 1 to 4) and passes; slice 8 adds the three ranks of „Ciepły splot”. The file is in the *Change* list but needed no edit.

## Checks

Red first (testing order): before the code, I wrote the two tests and ran `npm test -- tests/sim/pieces.test.mjs` — exit 1, 2 failing of 22:
- "a maker above the fourth level …": `level 5` differs from level 4 (blows 31 vs 29, damage 16 vs 15) — the interval is still moved at level 5.
- "a branch laid in the data …": `0 !== 6` — the laid branch raises nothing.
Log kept at `docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-7-red-run.log`.

Green after the code:
- `npm test -- tests/sim/pieces.test.mjs` — exit 0, 22/22 pass.
- `npm test -- tests/sim/data.test.mjs` — exit 0, 67/67 pass.
- `npm test -- tests/sim/skills.test.mjs` — exit 0, 27/27 pass.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, "0 errors".
- `npx prettier --check` on the four files — exit 0 (after `prettier --write`, which reformatted my own lines).
- `npx eslint` on the four files — exit 0.

Not run: the full `npm test` (the human's binding word: no full gate; CI is the final gate). Not run: Stryker (the slice's Risk is none and the mutation run is not in its *Checks*).

## Own-work check (section 3)

- Requirement that my work most likely misses: "the level bonus counts only up to level 4" — a level-5 maker drawing a different interval. Check: the level-5/6/7 test with the toolmaking thresholds extended temporarily (restored in `finally`). Shown red before, green now.
- Requirement: "a branch reaches only kinds whose making its skill grows". Check: a laid branch of `wrapSpell` naming `damage` raises nothing on the club. Green.
- Requirement: "clothing tree's 'blows' reach only the shield". Check: `withLaidRows` cap (no blows) unchanged, targe +4. Green.
- Mutation reasoning (no mutation tool run): dropping the `growing.includes` check makes the `wrapSpell` test fail; dropping the cap makes the level-5 test fail; adding the raise to a won piece is excluded by `maker !== null` but no test pins a won piece against a laid rank (a won piece has no skills to carry a rank) — low risk, noted.

## Reaches beyond the dispatch (section 1)

- Read whole: `guidelines/testing.md` (dispatch named 1-154 and 282-562; I read the whole file), `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/slice.md`, `.the-way/task-cycle/change/SKILL.md`.
- Read: `foundations/decisions.md` D-471 (14789–14808) whole, and D-473, D-472 whole — the dispatch gave their ranges, so I read the same lines.
- Read: `foundations/decisions.md` D-425 via a grep match only (for the size thresholds: 200 lines a function, 800 a file); `foundations/invariants.md` was not read. Both files are far under the 800-line file threshold (I did not count them exactly; the ESLint size run was not run by me), and the new function `drawPiece` is short.
- Did not read the plan (as instructed); `task.md` only lines 55–59, the passages the handoff copied.

## Other places that state what changed

- Searched: "bonus", "bindingBlows" in `src`, `tests`, `balance`, `scripts` (grep, .ts/.mjs/.tsx). Found:
  - `src/browser/sim/data/items.ts` lines 7–15 (doc of `NumberDraw`): "`bonus` is how far each level above the first of the skill that the making grows moves the interval up." This is now incomplete — the level cap at the fourth is not named. **Outside my *Change*; not changed.** Suggest the orchestrator adds the fourth level to it.
  - `tests/sim/catalog-wearables.test.mjs` lines 124–137: "3 * bonus" with its decision quote of D-472 — still correct (three levels above the first up to the fourth). Not changed.
  - `tests/sim/data.test.mjs` line 1176 onward: the same, correct. Not changed.
- Did not search the word "fourth"/"czwart" across the repo; the search was limited to the bonus and binding wording above.

## Unread material

- `foundations/invariants.md` (`function-and-file-size`, `simulation-randomness`): read by grep excerpt only, not whole. Nothing in the slice touches the randomness rule (no new draw).
- The plan's section for the other slices and `cycle.md` — not read, per handoff.

## Searches not found or unclear

- The "Foundation entries, row 23" dependency: the D-472 text in `foundations/decisions.md` already says "up to the fourth" and its Verification already names the level-above-fourth complies/violates, so I took the entry as done. Not verified beyond that reading.
- No place in the repository states the new effect kind yet; slice 8 adds its first branch.

## Working copies

None made. Probe logs created in `.runs/` during the checks were removed; the red-run log was kept in `reports/` as stated above.

## Concerns

None blocking. One note for the orchestrator: the `items.ts` doc comment (outside my *Change*) describes the bonus without the cap.
