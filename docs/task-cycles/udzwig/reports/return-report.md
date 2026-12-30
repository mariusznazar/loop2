# Return step report — udzwig

**Status:** done

**Commits:** none. HEAD stays 88582d11c39ffc535f0a3249acfab73ca58d394f; nothing no longer matched the code.

## Settlements written in this step

None. The three rows of *Settlements to record* stand where the foundation step put them: row 1 in D-379, row 2 in D-495, row 3 in D-496. The projected D-64 (the part the code makes true) stands as D-64. No row or projected entry the code makes true is missing. D-1280–D-1289: none used.

## Compared with the code

- Changed by the change: D-64, D-379, D-495, D-496, D-200, D-492 — each matches. D-200 and D-492 changed in *Verification* alone.
- Named by the task as staying: D-199, D-206, D-463, D-192, D-120, D-376, D-493, D-770 — each still holds. D-376 says what the character wears on the back raises the cap: still true, though the branch raises it too; the task keeps it as it is.
- Part map (simulation, browser-view): descriptions and file patterns still hold; the one new file, `tests/sim/strong-back.test.mjs`, falls under `tests/sim/**`.
- One search outside `src/`, `tests/` and the decision log by the names the code adds or moves (`backpackCap`, `backpackRoom`, `strongBack`, „Mocne plecy”, `carryingCapacity`, `PLACE_UNIT`, `skillsOn`, `suppressedOn`, `skillsWithout` and the functions that gained a map): the only hit is the call in `balance/engine.mjs`, which matches. No guideline names them. No comment places the moved helpers in `understanding.ts`.
- Phrases of the old state („no branch raises”, a fixed 15): no place states them as holding today.

## Choices that bind after the merge

No entry added. The tile showing the whole backpack in place of the gain is a value in the game's data with its comment and its test (question 3 of the decisions template). `SAVED_GAME_VERSION` not raised is D-206 applied, not a new rule.

No source outside the product to write as an environment fact, and no word in a new meaning for the glossary.

## Parts and their checks

- D-64, „The backpack's cap counts the pieces of all items together … raised by the item worn on „Plecy”” (the sentence is unchanged; the sentence after it left): `decision:` lines in `traits`, `trip`, `loot`, `gather`, `judging` tests and others; a gathering and the badges under the scene with that item worn are named unchecked.
- D-64, a new character's 15 pieces, +1 a rank, over 8 ranks up to 23: `tests/sim/strong-back.test.mjs`, „each of the 8 ranks adds a place”.
- D-64, „The last ranks take clearly more practice than the first”: unchecked, named in *Verification*.
- D-379, „Mocne plecy” 1 more piece at prices 1,1,1,1,1,2,2,3: `strong-back.test.mjs`, the case of the ranks' cost and that of the heights.
- D-495, the eight further thresholds: `strong-back.test.mjs`, the case of the ranks' cost (the points at 7800 practice); `tests/sim/skills.test.mjs` holds the list of thresholds.
- D-496, „Mocne plecy” at level 5: `strong-back.test.mjs`, „opens at level 5”, and `tests/sim/tiers.test.mjs`.
- D-200, D-492: no binding sentence written or altered.
- No invariant was taken away.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `git status --short` | 0 (clean) |

No test run: no file changed.

## Working copies

None made.

## Reaches beyond the dispatch

`return_step.md` sends to nothing beyond what was already read.

## Unread material

none (`foundation_step.md` was read whole earlier by this agent and not reread in this step)

## Searches not found or unclear

none
