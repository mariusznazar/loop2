# Report of the return step: druga-mapa-z-potrawa

- **Status:** done.
- **Commit** on `task/druga-mapa-z-potrawa`, on `f91b3e28a`, not pushed: `453c9cb8c` docs: name the craftsman where a text spoke of the order maps before Zbocze — hala joined them.

## Settlements

| Settlement | Place it went to | State |
|---|---|---|
| `row 1`: Zbocze — hala stands right after Zbocze — żleb II, before Zbocze — stary piec | two sentences of D-466: a new one for Zbocze — hala, a changed one for Zbocze — stary piec | written with the code; agrees with it |

The adviser's answer, unconfirmed by the author of the game, as the *Rationale* of D-466 says.

- EN: Zbocze — hala stands right after Zbocze — żleb II and before Zbocze — stary piec, which now stands right after it.
- PL: Zbocze — hala stoi zaraz po Zbocze — żleb II, przed Zbocze — stary piec, który stoi teraz zaraz po niej.

The field *Verification* of D-542, D-1290 and D-1291 names Zbocze — hala beside Las — młodnik. It agrees with the tests: `archetype-meeting` for D-542, `kept-out-items` for the other two. No mark.

No new entry was needed, and D-1300 to D-1309 stay free: no new source outside the product, no new word, and no choice of mine that binds after the merge.

**Parts and their checks:**

| Part of a sentence written or changed in D-466 | Held by |
|---|---|
| Zbocze opens Zbocze — hala | `tests/sim/data.test.mjs`, the test of what each map opens |
| Zbocze — żleb is the last map that Zbocze opened before it, and Zbocze — żleb II is its rung | the same test |
| Zbocze — hala stands right after Zbocze — żleb II and before Zbocze — stary piec | `tests/sim/data.test.mjs`, the test of the order of the maps; `tests/sim/ore-maps.test.mjs` |
| Zbocze — żleb opens Zbocze — stary piec | `tests/sim/data.test.mjs`, the test of what each map opens |
| Zbocze — stary piec stands after Zbocze — żleb II, right after Zbocze — hala, before Las — matecznik | `tests/sim/furnace-map.test.mjs` |

No part is unchecked, and the change took no invariant away.

## What no longer matched, and is corrected

By the glossary, an order map is any map that asks for things made on it, so Zbocze — hala is one, and the first of the mage. These places spoke of the order maps as if all were the craftsman's, or as if Zbocze opened only four:

- both copies of the skill `loop2-balance`: the opener's best share of an order map is the craftsman's, now said of the craftsman's order maps that Zbocze opens. This one could mislead a reader of the measurement;
- the head comment of `src/browser/sim/data/map-rows-orders.ts`, which now points to the file where the mage's order map stands, and its comment of Las — młodnik, now „the first wall of the dishes”;
- a comment of `src/browser/sim/data/maps.ts`;
- one test name in `tests/sim/data.test.mjs` and one in `tests/view/catalog-lines.test.mjs`, and comments in `catalog-lines`, `map-lines` and `end-window-lines` of `tests/view/`.

Only comments, names of tests and the text of the skill changed: no data, no assertion. The measurements made keep their ground.

## Compared and left

- The comment of `scene-frost-contrast` is inaccurate for Las — młodnik as well. This change did not make it so, therefore it stays, for the request's list.
- D-1291 says that the texts of such a map name the trouble the player meets. The tests hold only that they name no dish, and *Verification* does not say that this half is unchecked, for either map. The sentence is not this change's, and an earlier cycle wrote the field so, therefore it stays, for the request's list.
- D-133, D-136, D-187, D-314, D-438, D-448, D-449, D-477, D-479, D-541, D-620, D-621, D-982, D-1016, D-1023, D-1029, D-1161 and D-1292 hold with the new map.
- The part map: no file of the change is new, and no text of it speaks of the maps or their number.

Searches: `hala`, `slopeAlp`, `slope11`, the order map, the wall and the dish, the lantern, and what Zbocze opens, in the foundation, the guidelines, the skills, the code and the tests.

## Checks

| Check | Result |
|---|---|
| `npm run build`; `npm run typecheck` | exit 0 |
| `node --test` of the 4 changed test files and `order-data` | 158 pass, 0 fail |
| `prettier --check`, `eslint` on the changed files | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |

Not run, left to CI: the full gate.

## Rest

- **Working copies:** `.runs/author/` (three small scripts), removed.
- **Unread material:** the *Rationale* and *Rejected* of the decisions listed above, and the listed invariants not whole.
- **Searches not found or unclear:** none.
