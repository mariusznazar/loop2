# Report 2 — executor of slice 19 of the task katalog-przedmiotow

**Status:** done

The added step: the *Verification* of D-471 says what the tests hold since slice 19 and what stays unheld. No binding sentence, field besides *Verification*, *Rationale* or *Rejected* changed.

## Commit and files

Commit `6c2f645a757bbe2ff3c386cc4d421c10b33839c6` on `task/katalog-przedmiotow`, on `899dad70`.

| File | Added | Removed | Note |
|---|---|---|---|
| `foundations/decisions.md` | 3 | 3 | changed outside the *Change* of slice 19, as handoff 2 sends |
| `tests/sim/pieces.test.mjs` | 2 | 0 | in the *Change* of slice 19 |

- `foundations/decisions.md`, *Verification* of D-471: the clause `tests:` now names the numbers of clothing and of a shield on a piece, their draw from chance and the maker's level, one blow or minute more breaking a piece at its limit, and the load of all three kinds with the wear below blows or minutes. The pair of examples now stands for the unheld part alone: the counting of the minutes a piece of clothing is worn and of the blows a shield takes in a map run, and their staying with the piece as it moves. The violating example is unchanged; the complying one now speaks of the counting and the move.
- `tests/sim/pieces.test.mjs`: a line `decision:` for the first binding sentence of D-471 added to two cases that hold it for clothing and a shield: "a piece of clothing and a shield take one step of the generator for each number, in the order insulation and minutes, reduction and blows, as a weapon takes damage and blows" and "a maker's level moves each number of clothing and of a shield by its own bonus, and „Mocne wiązanie” adds blows to a bound shield and nothing to bound clothing". The request has to name both, as tests whose lines `decision:` the change added (WAY-03 of the-way). No assertion changed.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before the commit and after it | 0, 0 | 0 errors |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 17 of 17 |
| `npx prettier --check tests/sim/pieces.test.mjs` | 0 | |

Not run: the full gate `npm test` (the first handoff forbids it). No other test file changed.

## Own-work check

The requirement most at risk: the clause `tests:` claims no more than a test holds. Checked by reading each new claim against the cases of `tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` that slice 19 wrote: each has a case. The counting of worn minutes and of a shield's blows, and the move of such a piece between slot, backpack and chest, have none and stand in the pair. The claims the entry held before for weapons I kept and did not run their cases anew beyond the checks of report 1.

## Walk

The step alters no behaviour a user sees: it changes a *Verification* and two comments of a test file.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| The unheld part names the blows a shield takes beside the minutes of clothing. | The minutes of clothing alone, as the entry had it: no test holds the counting of a shield's blows either. | A longer pair than needed. |
| No line `decision:` for D-481, whose sentence on the break at the limit the case of `wornOnce` touches in part. | Adding it: D-481 is not the entry handoff 2 sends me to, and its *Verification* would then have to name the test. | D-481 reads as held by no test until the slice that wears the pieces. |

## Other places that state what changed

Searched the foundation for `D-471`: the entries that name it (D-58, D-144, D-145, D-380, D-467, D-472, D-478 and D-481, each read whole) rest on its binding sentences, which did not change, and none of them states what its *Verification* states. Changed outside the *Change*: `foundations/decisions.md`, *Verification* of D-471. Left as handoff 2 assigns to later slices: `guidelines/coding-saved-game.md`, the bound of the insulation, the words of the new pieces. `tests/sim/data.test.mjs:973-996`, named in report 1, stays as it was.

## Reaches beyond the dispatch

- The reading the decisions element asks for: `.the-way/elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `template.md`, `examples.md` with WAY-03 of the-way, `elements/common/way_of_working.md` and `rules.md`.
- The index of the section „Items kept piece by piece” with the parts `simulation` (D-469 to D-476 in full, the rest by question), the sentences of the invariants whose *Part* is `simulation` or `every`, the entries that name D-471, listed above, D-469 to D-473, the glossary entry `gear` and a search of the glossary for "piece" and "clothing".

## Working copies

`.runs/executor-19/` of the worktree held the index files, an extract of the invariants and of WAY-03, a log, the script adding the two lines and the commit message; removed whole.

**Unread material:** none

**Searches not found or unclear:** none
