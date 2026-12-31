# Author return report — `zasady-z-kafelka`

**Status:** done

**Commit:** `73dd123c6`, from `74547aedb`: `foundations/decisions.md` 3/2. No code changed and `main` was not merged.

## What the step corrected

*Verification* of D-120 said `none` and that of D-58 named the furnace alone. No committed test shows that a journey going on changes the cooling and the suppressed skills with the step over a border: the new tests ask the common point about one tile at a time, and the crossing is left to plan task 2 (question 3 of the task). Both entries now name that part as unchecked. No binding sentence changed.

## Settlements written

| Row | Place | Meaning in English | Meaning in Polish | Mark |
|---|---|---|---|---|
| 1 | sentence of D-58 | On a journey the body is cooled by the temperature of the tile on which the character stands. | W podróży ciało chłodzi temperatura kafelka, na którym stoi postać. | `row 1` |
| 2 | sentence of D-120 | On a journey the skills of the land in which the character stands are suppressed, together with the power of enchanted things where that land suppresses enchanting. | W podróży wyciszone są umiejętności krainy, w której stoi postać, razem z mocą zaklętych rzeczy, gdy kraina wycisza zaklinanie. | `row 2` |

Both were written in the foundation step (`68a3c3088`). D-791 and D-1340 changed in *Verification* alone, with no change of meaning, so they take no mark. No projected entry is assigned to this task and no entry is `the cycle's`.

**Parts and their checks:**

- D-58, a tile's own temperature cools the body: held by `tests/sim/surroundings.test.mjs`, "a tile of a journey gives its own temperature, and the body cools by it".
- D-58, the cooling changes with the step onto another tile in a journey going on: unchecked, named in *Verification*.
- D-120, exactly the skills of the land are suppressed: held by "a tile of Martwa strefa on a journey suppresses every skill its land does, and silences the power in things" and by "a tile of Pustkowie on a journey suppresses no skill, …", same file.
- D-120, the power of enchanted things: held by the same test of Martwa strefa; on a map, „szron” and „żar” by the new test in `tests/sim/suppression-effects.test.mjs`.
- D-120, the change with the step into another land, before the next pick: unchecked, named in *Verification*.
- No invariant was taken away or changed.

## What was compared with the code

Searched in all five foundation files: suppress, silence, ambient temperature, cools, surroundings, the place where the character stands. Searched for the same names in `guidelines`, `.claude/skills`, `README.md`, `src/browser/AGENTS.md`, `balance`, the simulation and view files of the change, and the names of test cases.

- **Named by the task:** D-58, D-120, D-71, D-1161, D-1162, D-1340. They match the code. *Verification* of D-1162 stays: no test compares the skills of a land near the camp and far from it.
- **Found by the search and matching:** D-126, D-289, D-305, D-308, D-310, D-327, D-333, D-337, D-387, D-450, D-467, D-509, D-791, D-1020, D-1029; the invariants `rule-state-from-pick`, `map-run-repeatability`, `instrument-game-agreement`, `simulation-isolation`, `simulation-import-cycles`; the terms "journey" and "land".
- **Part map:** the parts `simulation` and `browser-view` cover the changed files, and their purposes and dependencies still hold.
- **Guidelines, comments, names of test cases:** nothing more to correct.

**For plan tasks 2 and 4, no correction here:** D-71, D-289, D-305, D-308, D-310, D-337, D-450 and D-509 speak of the map of the map run. That is true today, since every run is on a map. When a journey can be walked, the cooling follows D-58 and the suppression D-120, while the words of those decisions, such as „wygaszone na tej mapie”, name only a map. The task leaves D-71 unchanged and the words of the journey's screen to plan task 4.

## Choices for the questions table, no entry written

- One point answers what the place does to the character (`src/browser/sim/surroundings.ts`), and rules that need only the suppressed skills take the list. It is the shape of the code the task orders, and the head of that file says it for later changes.
- The order of the proof, the two full measurements beside the merge, is an exception for this task alone (question 4), so the rule in the guidelines and the skill stays.

No source outside the product and no new term came with the change, so there is no environment fact and no glossary entry.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npm test -- tests/sim/surroundings.test.mjs`: exit 0.
- Not run: the full `npm test` and `tests/quality` (CI does). The comparison of runs was not repeated, since no code changed.

**Other places that state what changed:** none beyond the two entries above.

**Reaches beyond the dispatch:** none

**Working copies:** none made

**Unread material:** `.the-way/elements/decisions/template.md`, read in part in this step (the section "Verification" and the passages the search gave)

**Searches not found or unclear:** none
