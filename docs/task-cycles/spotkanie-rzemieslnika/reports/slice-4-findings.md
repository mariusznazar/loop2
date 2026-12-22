# Findings of the review of slice 4 to fix (review range af19b3d9..5e436045)

### Important (blocking)

**1. The foundation check fails on a `decision:` line of the new test.**
Place: `tests/sim/archetypes.test.mjs:16`.
The comment quotes D-541 from the middle of a sentence: "another archetype enters it when exploring reveals a tile on which a figure of that archetype stands". The sentence begins "The mage stands in the Understanding from the start of a new game, and another archetype enters it when…". The check requires a quotation to begin a sentence of the entry.
Why it matters: `npm test` runs this check (`scripts/test.py:60`), so the gate cannot pass. The executor's report says the check was not run.
Evidence: `python -B .the-way/elements/common/foundation_check.py`, exit 1, "tests/sim/archetypes.test.mjs:16: the quotation does not begin a sentence of `D-541`", "1 error". The file is new in this range, so the slice brought the error.
The quoted passage is also no source for what the test asserts; see finding 3 when choosing the replacement.
Contradiction: no

**2. The new test file is not in Prettier's format, so the invariant `prettier-source-format` fails.**
Place: `tests/sim/archetypes.test.mjs:38-50`, the `assert.deepEqual` of the predispositions. Prettier keeps the first argument on the line of the call: `assert.deepEqual([...ARCHETYPES.craftsman.predispositions].sort(), [`.
Why it matters: the rule "Formatter" of `guidelines/coding.md` (D-32) binds every TS/JS file, and its test is part of the gate.
Evidence: `npm test -- tests/quality/test_quality_invariants.py`, exit 1, `test_prettier_source_format` fails and names this file alone. `npx prettier --check` on the changed files gives the same.
Contradiction: yes — invariant `prettier-source-format` (D-32)

