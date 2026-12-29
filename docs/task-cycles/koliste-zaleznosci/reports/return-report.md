# Return step report: koliste-zaleznosci

## Status

done with concerns

Concern: I changed one guideline sentence that the failed review of the fix touched. It is not a redo of that fix (no split of the rule, nothing in `guidelines/testing.md`), but the orchestrator should know it is there.

## Commits and files

- 2478be525 docs: say that an import of types alone closes no circle in the rule on new mechanics
- `guidelines/coding-simulation-module.md` 3/1

## What did not match and was corrected

The rule "Gdzie dochodzi nowa mechanika" said "Plik mechaniki nie importuje pliku, który pośrednio importuje jego" with no word on imports of types, while D-1040, which the rule names, does not count them. Existing mechanic files break the unqualified sentence: in the source with type imports counted, `cooking.ts`, `enchanting.ts` and `furnace.ts` are on a circle with `understanding.ts` (`enchanting.ts` also with `combat-spells.ts`). One clause now says that only an import left in the running code counts. The review of the fix names this in its note on 0aa61ca9f.

## Comparison with the code

- D-1040 and `simulation-import-cycles`: match the test `tests/sim/import-cycles.test.mjs` and the code.
- Search of `foundations/` and `guidelines/` for the moved names, the old and new file names and circles of imports: nothing else states what the change altered. `guidelines/coding-browser-module.md:344` (`purchaseOpen` from `skills.ts`) is still true.
- Part map: `src/browser/sim/**` and `tests/sim/**` claim the new files; `foundation_check.py` reports none unclaimed.
- Environment facts, glossary terms, further choices binding after the merge: none.

## Settlements

- Row 1 (invariant): D-1040 in `foundations/decisions.md` and `simulation-import-cycles` in `foundations/invariants.md` (written with the change).
- Row 2 (guidelines: coding): rule "Gdzie dochodzi nowa mechanika" in `guidelines/coding-simulation-module.md`.

## Parts and their checks:

D-1040:
- no files of the simulation depend on each other in a circle: `simulation-import-cycles`, test "no files of the simulation depend on each other in a circle";
- the files of game data included: the same test, which asserts that `data/items.ts` is among the files read;
- only an import that stays in the running code counts, also with `type` at a single name: test "an import of types alone closes no circle, however it is written".

## Open after the revert

The two Minor findings of the review of the whole change stand again, for the request's list:
- `guidelines/testing.md`, *Files* of `unit test` and `integration test`: `tests/sim/import-cycles.test.mjs` is classed by neither list by name, so it falls under `unit test`, although it reads files from disk.
- `guidelines/coding-simulation-module.md`, "Gdzie dochodzi nowa mechanika": its fields name D-1040 and `simulation-import-cycles`, which hold only the sentence on imports; the rest of the rule is checked by review only.

## Checks

| Command | Exit / result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 22 errors, the count of the base (D-1023) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| node script with `ts.preProcessFile` over `src/browser/sim`, type imports counted, run inline | names the three mechanic files above |

Not run: tests and builds, since only prose of a guideline changed. No check ran longer than 15 minutes.

## Own-work check

Requirement most likely not met: the qualified sentence still says what point 4.4 of the task says and agrees with row 1. Check: read of the rule after the edit beside D-1040. The ban stands, with the same exception as D-1040.

## Walk

The change alters no behaviour a user sees: only prose of a guideline changed.

## Reaches beyond the dispatch

None.

## Working copies

None made.

## Other places that state what changed

Searched `guidelines/` and `foundations/` for the rule's sentence on imports and for circles of imports: D-1040 and the invariant already carry the qualification; `guidelines/coding-balance-instrument.md:110` speaks of the balance instrument's own imports and is unaffected. Nothing else changed.

## Unread material

None.

## Searches not found or unclear

None.

## Choices

- Added the clause on imports of types. Rejected: leaving the sentence for the request's list, which keeps a guideline that the code breaks. Cost if wrong: revert one commit.
