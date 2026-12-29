# Fix report: koliste-zaleznosci, findings of the review of the whole change

## Status

done

## Commits and files

- fcf405144 docs: class the test of circles as an integration test and split the rule on new mechanics
- `guidelines/coding-simulation-module.md` 16/7, `guidelines/testing.md` 2/2

## Findings

1. Fixed. `tests/sim/import-cycles.test.mjs` is now named in both lists of `guidelines/testing.md`: excluded from *Files* of `unit test` (with the reason "reads the sources of the simulation from disk") and listed in *Files* of `integration test`. Check: `git grep import-cycles -- guidelines/testing.md` shows both lines.
2. Fixed by splitting the rule in `guidelines/coding-simulation-module.md`. "Gdzie dochodzi nowa mechanika" now reads *Decision* `none`, *Invariant* `none`, with its reason in one sentence, and is compared by review (row 2 of the settlements). The new rule "Importy bez kółek" carries D-1040 and `simulation-import-cycles`. The split was taken over a sentence in the text, because the fields of one rule would still have named the invariant for the whole of it.

## Checks

| Command | Exit / result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 22 errors, the count of the base (D-1023); none in `guidelines/` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |

Not run: tests and builds, since only prose of the guidelines changed.

## Own-work check

Requirement most likely not met: the split keeps all five points of the task's rule on a new mechanic. Check: read of the two rules after the edit. Points 1, 2, 3 and 5 stand in "Gdzie dochodzi nowa mechanika", point 4 in "Importy bez kółek".

## Walk

No walk: the fix of a review's findings reports none.

## Reaches beyond the dispatch

None.

## Working copies

None made.

## Other places that state what changed

Searched the repository outside `.the-way` for the rule's title and for `import-cycles` / `simulation-import-cycles`. Found D-1040's *Verification*, the invariant, the test's citing line and the guidelines themselves; none states the old fields or the old classification. Nothing else changed.

## Defects left uncorrected

`guidelines/testing.md`, the two *Files* lists: `tests/sim/content-identifiers.test.mjs`, `simulation-randomness.test.mjs` and `rules.test.mjs` read sources and are not listed as integration tests (named by the review itself).

## Unread material

None.

## Searches not found or unclear

None.

## Choices

- The new rule's title "Importy bez kółek" and its sentence that a function which would close a circle moves to a file both sides may import. Rejected: only the ban, which gives no way to apply it. Cost if wrong: one sentence of the guidelines.
