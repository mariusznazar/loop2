# Report — executor of Slice 27

**Status:** done

**Commit:** 9eb99c56 (on base e1611e9c)

## Files changed
- `tests/invariants/test_simulation_isolation.py` (+25 / -1): the object-key exception in `name_findings` now also takes `;` before the name (`before[-1:] in ("{", ",", ";")`); new constant `FIELD_SOURCES` and new test `test_control_the_scan_reads_a_field_of_a_type_as_a_field` (made-up types with the field `screen`/`history` after `;`, `,`, `{`, none flagged; `...; screen.width;` and `...; screen;` still flagged).
- `src/browser/sim/data/hints.ts` (+1 / -2): `HintMoment` is `{ kind: "visit"; screen: HintScreen }` again; the comment removed.

## Checks (command, exit code)
- Failing run first: `npm test -- tests/invariants/test_simulation_isolation.py` exit 1 (new control case fails on 2 of its 4 sources, "the scan flags a field", the other 5 tests pass).
- After the fix: `npm test -- tests/invariants/test_simulation_isolation.py` exit 0
- `npm test -- tests/sim/hints.test.mjs` exit 0
- `npm test -- tests/sim/rules.test.mjs` exit 0
- `npm test -- tests/quality/test_quality_invariants.py` exit 0
- `git ls-files -z -- ':!.the-way' src | xargs -0 rg -nU 'stands\s+first:\s+the\s+isolation\s+test'` prints no match
- `ruff format` / `ruff check --config ruff.toml` on the test file: formatted, passed.
- Failing tests on base: none.

## Own-work check (WAY-164)
Requirement most likely missed: "the scan stays whole, every form it flags today it still flags". Check: in the new test, `export const t = { kind: 1 }; screen.width;` and `export const a = 1; screen;` (a global read after `;`, not followed by `:`) are asserted flagged; the pre-existing control `test_control_the_scan_flags_each_forbidden_form` passes. Showed: both pass. A remaining narrowing: a label `screen:` after `;` in code is no longer flagged (it is no global read).

## Walk / user-visible behaviour
Alters none: a type's field order in `hints.ts` and a test of sources.

## Other places that state what changed
Searched `stands first: the isolation test`, `after \`;\``, `reads a name after`, whole repo except `.the-way`: only the removed comment and the new comment in the test file (describing the new case). Nothing else. Docstring of the test file lists "object keys" generally, still true.

## Reaches beyond the dispatch
`foundations/decisions.md` D-393 (read whole, as listed in the slice). None other.

## Working copies
None made (the `.runs/executor-27-*.log` files are logs of test runs, ignored by git under `.runs/`).

## Unread material
`.runs/task-cycles/testy-karty-i-python/task.md:45`, `foundations/invariants.md` simulation-isolation entry, `tests/invariants/source_lexer.py`, `guidelines/coding-simulation-module.md` not read; the change needed none of them (the fix is in the scan's name rule in the test file, whose header documents the sentence).

## Searches not found or unclear
none

## Choices
- Added `;` to the existing key-position characters instead of a type-aware parse: cheapest, keeps the scan whole; cost if wrong: a label after `;` goes unflagged (harmless).
- New test method rather than extending `CLEAN_SOURCE`, so the control fails on its own.
