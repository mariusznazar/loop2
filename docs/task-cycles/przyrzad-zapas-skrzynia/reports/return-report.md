# Return step

Status: done

Head: `0a339fccaa61a5fb76063387b0aae5803837a1ad` (one commit on `42c24119`): `foundations/decisions.md`
3 added, 3 removed; `tests/balance/progression-feed.test.mjs` 2 added, 1 removed (comment lines only).

## What was corrected

*Verification* of D-952 no longer matched the tests.

- "The runs of a first attempt bring out all that their program names" is held by the test "no
  candidate gets a second attempt where a first attempt holds the whole list": the break `first
  attempt brings only what the chest lacks` of the fix's mutation run failed that test alone. The part
  left *Verification* and the pair, and the test gained the `decision:` line of that sentence.
- "each candidate whose chest ... holds as many pieces ..." had no holder for more than one such
  candidate. It is now named unchecked, with a pair.

No code changed. Nothing else was found to differ from the code.

## Settlements

Rows 1 to 4 of *Settlements to record* (column: D-477) went to **D-952**, since D-477 could not hold
them within the word limit (author report, Concern 3); D-477 gained `derives from D-952` and one
sentence of *Rationale*. The request names both. D-952 keeps the mark `the cycle's`. No projected
entry. No source outside the product, no glossary term, no new part and no further choice that binds
after the merge: how the chunks are cut (the fix) binds nothing, and D-483 does not state it.

Sentences of D-952, unchanged from the author report:

- EN: A run of a second or fed stock attempt brings out only what the chest lacks of the summed needs;
  a candidate whose chest came to be full gets a second one-map attempt before any fed one; the closing
  fill also restores the candidate's own items that the supplier's map lays.
- PL: Wyprawa z drugiej albo zasilanej próby po zapas wynosi tylko to, czego skrzyni brakuje do
  zsumowanych potrzeb; mapa z zapełnioną skrzynią dostaje drugą próbę z jednej mapy przed zasilanymi;
  końcowe uzupełnienie przywraca też rzeczy własne mapy zasilanej, które kładzie mapa dostawcy.

The pair of D-952 as it now stands, word for word (it replaces the one in the author report):

- complies: no second attempt on a candidate whose first one ended with room in the chest; a second
  attempt for each of two candidates whose first attempts ended with a full chest
- violates: a second attempt on every candidate where no list is held whole; a second attempt for one
  of those two candidates alone; a list „Zabierz” of a supplier that names a thing counted as the
  ingredients of that thing

## Parts and their checks:

Tests of `tests/balance/progression-feed.test.mjs`; "break" names a mutant of the fix's run that fails.

| Part of D-952 | Held by |
|---|---|
| Runs of a second attempt bring out only what the chest lacks of the list | "a candidate whose chest came to be full of what the list does not ask gets a second attempt..." |
| ... of the program's „Zabierz”, summed with the list | "the runs of a second attempt bring back what their program takes" |
| ... counted once the program has taken its things | the same test (break `need counted before the program takes its things`) |
| Runs of a fed attempt, the supplier's | "a fed attempt whose chest the supplier's other things would fill..." |
| Runs of a fed attempt, the candidate's | "a run of the candidate of a fed attempt brings out none of the things no list asks..." |
| ... of what a fill brings the chest to, summed with the list | "a fill brings the chest the list and the fill target together..." |
| ... of the supplier's „Zabierz” | "the runs of a fed attempt bring back what the supplier's program takes" |
| The list and the fill target count as raw ingredients | "a candidate's run in a fed attempt goes with the thing its program wears, made of what its supplier brought up to the raw ingredients..." (read: both are raw before the needs are counted) |
| A list „Zabierz” counts as written | unchecked |
| The runs of a first attempt bring out all their program names | "no candidate gets a second attempt where a first attempt holds the whole list" |
| A second attempt only where no first one holds the list | the same test |
| A candidate with a full chest gets a second attempt | "a candidate whose chest came to be full..." |
| Each such candidate, not one alone | unchecked (read from the tests, not mutated) |
| No second attempt where the chest is not full | unchecked (the mutant survives) |
| The second attempt starts from an empty chest | "the runs of a second attempt bring back what their program takes" (the exact chest; read) |
| Fed attempts only after the second ones | "a list that a second attempt holds whole gets no fed attempt..." |
| Closing fill brings the other items of the list | "a fill goes on until the chest holds the fill target, and the closing fill until..." |
| Closing fill brings own items the supplier's map lays, up to the count of the list | "the closing fill brings back an item of the candidate's own that the supplier's map lays too" |
| ... and only those the supplier lays at a density above 0 | break `closing fill of every item` (an item not laid at all; a density of exactly 0 is read from `lays`, not tested here) |

D-477: binding sentences unchanged.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings | 0 |

Not run, as the handoff orders: every test, build, mutation and measurement, so the test file was not
run after its comment edit, nor ESLint or Prettier on it.

## Working copies

`.runs/author/` (one edit script):
removed.

## Unread material

The part map, the glossary, the environment facts and the invariants were searched by the change's
words; only the matching entries (`instrument-game-agreement` and the three `balance-instrument-*`)
were read whole. Read whole for the comparison: D-189, D-438, D-477, D-483, D-952, D-980, D-981, D-982.

## Searches not found or unclear

- `git grep fedGroups`: no statement of the removed function remains.
- No entry of the glossary or of the environment facts concerns the runs that take a stock.
