# Fix report — the Minor findings of the review of the whole change

**Status:** done

Range: `f5e85ffbaef280bdf76b182649041437f11c518e..d821bdc4`.

## Findings

1. **D-980 *Verification* — fixed.** The reviewer's lines were already there; I added the missing ones, so no part of the decision is left unchecked and the field reads `none`, without the pair (template, "Verification"). Added: the first sentence at `tests/balance/quick-progression.test.mjs` (the quick and full measurement give the same) and at `tests/balance/saved-progression.test.mjs` (the command is quick unless `--full`); the third paragraph at `tests/balance/best-share.test.mjs`, "with the opener's character a program that solves nothing is not counted on every seed...". Check: `foundation_check.py`, 0 errors.
2. **D-981 *Verification* — fixed.** `tests/balance/fingerprint.test.mjs`, "a changed byte in a loaded file of the game...", carries `decision: D-981`. The statement and its pair are cut; the field reads `none`. Check: `foundation_check.py`, 0 errors.
3. **Guideline — fixed.** `guidelines/coding-balance-instrument.md` now says that `balance/fingerprint.mjs` imports the package `esbuild`, and that `import { createHash } from "node:crypto"` is the one import of a randomness module the invariant's test passes.
4. **`writeSaved` — fixed.** `balance/cli.mjs` tries the rename 5 times, 20 ms apart, and then ends with its error. New test in `tests/balance/saved-progression.test.mjs`, "a rename onto a saved result that is refused for a moment is tried again": it refuses the first two renames onto each file by a module loaded with `--import`. The lasting failure is held by the existing test "a measurement stopped by a failed write...".
5. **Times — fixed in words.** Both copies of the skill `loop2-balance` say under the table that each time comes from one run, on a shared computer whose load was not measured, that two runs of the same work have differed by about a third, and that a ratio is uncertain by that much. Nothing was measured again. `cmp` of the two copies: exit 0.

## Files and commits

- `a13cae81` fix: `balance/cli.mjs` +19 -2, `tests/balance/saved-progression.test.mjs` +40 -7 (that file's count includes its `decision:` line).
- `5a8b0a93` docs: `foundations/decisions.md` +2 -6; one line each in `tests/balance/best-share.test.mjs`, `fingerprint.test.mjs`, `quick-progression.test.mjs`.
- `d821bdc4` docs: `guidelines/coding-balance-instrument.md` +8 -1, both `SKILL.md` +4 each.

## Checks

- `npm test -- tests/balance/saved-progression.test.mjs` before the fix: exit 1, the new test failing with status 1 from `EPERM: rename`. After the fix: exit 0, 6 of 6.
- `node --test --test-concurrency=2 tests/balance/best-share.test.mjs tests/balance/fingerprint.test.mjs tests/balance/quick-progression.test.mjs`: exit 0, 36 of 36.
- `python -B -m unittest discover -s tests/invariants -p 'test_balance_instrument_*.py'`: exit 0, 5 of 5. A first call by module names (`python -B -m unittest tests.invariants.test_balance_instrument_repeatability ...`) failed with `ModuleNotFoundError: balance_source_scan`: my wrong way of calling it.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `npx eslint tests/balance balance`: exit 0. `npx prettier --check` on `tests/balance` and `balance/cli.mjs`: exit 0.
- Not run: the full gate (forbidden here; CI runs it); map measurements (none asked); a probe of the retry against a real concurrent reader, so how often five tries are not enough under a tight loop is not measured.

## Own-work check

The requirement most at risk: a write that still fails ends the command with its error (finding 4, the spec). Check: the existing test with a directory standing at a record's place; it passed with the retry in (command still non-zero, `rename` on standard error, earlier records left).

## Choices

- Finding 1: added `decision:` lines rather than naming the parts unchecked; the other way would leave the field saying no test checks what tests do check. Cost if wrong: comment lines.
- Finding 4: every error of the rename is retried, not only `EPERM`; a narrower list costs more code and a lasting error still ends the command, 80 ms later. The pause is `Atomics.wait`, which reads no clock.

## Other places that state what changed

Searched over the tracked files, without `.the-way`: the old statement of D-981 about the fingerprint, the import sentence of the guideline, "measured once each", `node:crypto`. Found only the places changed here: the guideline and the two copies of the skill. The other `node:crypto` hits are code and tests of other parts or the invariant's own test, which state nothing that changed.

## Defects left uncorrected

- `guidelines/coding-balance-instrument.md`, section "Importy przyrządu": "tylko pliki przyrządu i pliki symulacji" does not name `tests/sim/reference-programs.mjs`, which the instrument imports and the section "Programy wzorcowe" requires.
- `balance/cli.mjs`, `writeSaved`: where the rename fails for good, the `<name>.<pid>.tmp` file stays in the directory of saved results.

## Unread material

- `.the-way/elements/decisions/template.md`: only the section "Verification", as the handoff names.
- `.the-way/elements/common/way_of_working.md`, which the decision skill points to: not read; the change of the two entries touches only *Verification*.

## Searches not found or unclear

none

Reaches beyond the handoff: `read.md` and `decide_entry.md` of the decision skill (it points to them); parts of the tests of `tests/balance/` and of the invariant's test docstring, to quote and word correctly.

Working copies: none made under `.runs/fix/`.
