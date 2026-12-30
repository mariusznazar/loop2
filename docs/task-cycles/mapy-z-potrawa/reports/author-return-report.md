# Report of the return step: mapy-z-potrawa

- **Status:** done.
- **Commit:** `05729ecab`, not pushed. New decisions: none; D-1293 to D-1299 stay free.

## Settlements and the place each went to

| Row | Place | Mark | State |
|---|---|---|---|
| 1. only dishes of all food go in | D-1290, new | `the cycle's`: it carries a pair of examples I added | matches the code |
| 2. the texts name the trouble | D-1291, new | `the cycle's`: it carries a pair of examples I added | matches the code |
| 3. the instrument cooks the dish | D-1292, new, in place of a sentence of D-477, which had no room within 600 words | `the cycle's` | matches the code |
| 4. the place of Las — młodnik | D-466, sentence | `row 4` | matches the code |

**Correction to `author-report.md`:** it marks D-1290 to D-1292 `row 1` to `row 3`. By the rule of the foundation step they are `the cycle's`, for the reasons above. The human sees them so in the request.

The added pairs, word for word:

- **D-1290**
  - complies: a second map that asks for a dish keeping out the berry, the dried berry and the mushroom, and letting the soup in
  - violates: a second such map that lets the dried berry in; a new food that is no dish left out of the list of one such map
- **D-1291**
  - complies: a sentence of the demand that says the fuel does not grow back on the map
  - violates: a sentence that tells the player to take something cooked along

D-1292 also holds one part that row 3 does not give and To do 5 of the task does: the list of what stays out of a map binds the entry alone, so the berries of a soup are used also for a map that lets no berry in.

## What did not match and is corrected

1. **D-542** (an archetype is met before the wall that asks for its work). Las — młodnik is the first wall that asks for the cook's work, and the entry named that case as unchecked.
   - `tests/sim/archetype-meeting.test.mjs` now also asserts that Las — głębiej stands before Las — młodnik.
   - *Verification* names both walls and both archetypes as checked. The binding sentence is unchanged, so no mark.
   - EN: the check of the order now covers the cook and Las — młodnik. PL: kontrola kolejności obejmuje teraz także kucharza i Las — młodnik.
2. **D-466**, *Rationale*: it now says that the place of Las — młodnik is the adviser's answer, unconfirmed by the author, as the other entries of this task say. No meaning changed.
3. **Comments that named the craftsman's things alone** where dishes are made too: `balance/stock.mjs` (4), `balance/progression.mjs` (4), `balance/extraction-stock.mjs` (1).
4. **The balance skill**, both copies: the passage on the fed attempt.
5. **A sentence the instrument prints** under its table said "a craftsman's thing as its ingredients"; it now says "a craftsman's thing or a dish as its ingredients". This is the one change to what a program outputs. No number changes, and measurements already taken keep the old wording.

## Searched and left

- By the names and words of the change (dish, wall, cook, młodnik, order map, stock, the new functions): D-187, D-438, D-448, D-464, D-465, D-468, D-477, D-485, D-794, D-982, D-1001, D-1023, D-1098. All hold as they stand. D-485 allows a wall with no rungs.
- **Glossary:** `wall` and `order map` fit the new map; no new word needs an entry.
- **Part map:** `balance/**` and `tests/balance/**` cover the renamed test; the check finds no unclaimed file.
- **Environment facts:** the change rests on no source outside the product.
- **Choices that stay rows of the questions table:** the name, the light, the numbers of the map, the thresholds of the comparison and the shape of the two programs. The stock of 9 sticks stands in the data.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-466, the list of the maps of Las, and the sentence on Las — młodnik | `tests/sim/data.test.mjs` |
| D-1290, Las — młodnik | `tests/sim/kept-out-items.test.mjs` |
| D-1290, any other map that asks for a dish | unchecked, named in *Verification* |
| D-1291, Las — młodnik | `tests/sim/kept-out-items.test.mjs` |
| D-1291, any other map that asks for a dish | unchecked, named in *Verification* |
| D-1292, one portion for each whole set, none where an ingredient lacks | `tests/balance/dishes.test.mjs` |
| D-1292, only after the cook's meeting map; leaves the list of the mage and the craftsman, stays uncooked on the cook's | `tests/balance/dishes.test.mjs` |
| D-1292, the list of what stays out binds the entry alone | `tests/balance/dishes.test.mjs` |
| D-477, the reworded sentence | it only points to other decisions; nothing to check |

## Checks

- `foundation_check.py` 0 errors; `check_instructions.py` 0 error, 0 warn; build, Prettier, ESLint and the size rules clean; the two copies of the skill identical.
- `node --test`, each file alone, all pass: `tests/sim/archetype-meeting`; `tests/balance/` cli, fingerprint, dishes, craftwork, extraction-stock, progression, progression-feed.
- **Not run:** the full gate, left to CI.
- After those runs I only rewrapped two comments in `balance/`; Prettier and the fingerprint test ran again after it.
- **Working copies:** `.runs/author/`, removed.
- **Unread material:** none. **Searches not found or unclear:** none.
