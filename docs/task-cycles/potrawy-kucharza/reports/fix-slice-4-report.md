# Fix report — slice 4 findings

**Status:** done

**Commit:** 1497299fb `test: :white_check_mark: hold that a burning stick or torch on the tile is no campfire` (range edf3a3b5b..1497299fb, one commit, one file)

## Findings

**I-1 — no test holds "a burning stick or torch on the tile is no campfire".** Fixed.
- The test at `tests/sim/cooking-start.test.mjs` (the one that was "a burning stick or torch in the backpack…") now sets `burningItems` on the character's tile: a `stick` and a `torch`, each with `minutesLeft: 30`, and no campfire. It expects `"tu nie płonie ognisko"`.
- Probe: I patched `dist/browser/sim/cooking.js` so that a burning item on the tile counts as fire. The test failed (11 pass, 1 fail, exit 1; log `.runs/executor-4-probe-burning.log`). I restored `dist/` from a backup copy and the test passed again (12 pass, exit 0; log `.runs/executor-4-cooking-fixed.log`).

**I-2 — the new test file is not Prettier-formatted.** Fixed.
- Ran `prettier --write` on `tests/sim/cooking-start.test.mjs`. `prettier --check` now passes on the seven changed files (the six tests and `src/browser/sim/program-check.ts`).

## Checks after the fix

| Check | Command | Exit |
|---|---|---|
| Build | `npm run build` (run before the probe, after the test edit) | 0 |
| Focused set | `node --test --test-concurrency=2` on cooking-start, data, item-sources, program-closed-lists, rule-pick-data, former-names, saved-program-edit, action-targets | 0 (158 tests, 0 failing) |
| Prettier | `node node_modules/prettier/bin/prettier.cjs --check` on the seven changed files | 0 |
| ESLint | `node node_modules/eslint/bin/eslint.js` on the seven changed files | 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 |

Not run: the full `npm test` (CI's job on the request); `tests/quality/test_quality_invariants.py`, the gate's own Prettier invariant test, was not run here, so the Prettier result above is the direct run only.

## Files

- `tests/sim/cooking-start.test.mjs`: the test edit and the Prettier formatting, +/- lines in the commit.

## Working copies

No working copy was made. The `dist/browser/sim/cooking.js` probe was done in place and reverted from `.runs/executor-4-cooking.js.bak`, which stays in `.runs/` (ignored by git).

## Other places that state what changed

none. The fix alters only a test's input and formatting; no count, name, list or path changed.

## Defects left uncorrected

none.

## Unread material

none.

## Searches not found or unclear

none.
