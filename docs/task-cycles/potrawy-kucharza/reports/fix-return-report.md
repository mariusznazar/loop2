# Fix of the return step's review

Status: done. Commit: da8a36452, range 54e9afc19..da8a36452. No product code changed.

## Findings

1. D-344, "a dish whose time passed writes no entry": fixed. `tests/sim/dish-effect.test.mjs`,
   "a dish whose time passed is replaced by no event", now also steps a soup with `minutesLeft: 1`
   one minute and asserts `dish === null` and no `dishReplaced`, under the D-344 `decision:` line
   the test already carried. With mutant M1 the test fails.
2. D-196, "a rule that holds it stays in the program after a reset": fixed. New test in
   `tests/sim/camp-cooking-pick.test.mjs`, "a reset that takes the branches leaves the rule
   „Ugotuj garnek” in its camp program, passed over": `resetByScope` with the characters, the
   camp program kept whole, and a new cook passes the rule over. With mutant M2 it fails. In
   `tests/view/camp-cooking-pick.test.mjs` the test of the greyed cell no longer carries that
   sentence; its `decision:` line now quotes the pick sentence of D-196, which it does assert.
3. D-992 (Minor): fixed. *Verification* `none`, the pair removed, and a D-992 `decision:` line on
   `tests/sim/saved-game.test.mjs`, "a document of the current version loads into the state it
   describes" (the reviewer's mutants M3 and M4 fail it).

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` on camp-cooking-pick (sim, view), dish-effect, saved-game, reset-scope, body-row-dish, through heavy.py | exit 0, 154 pass, 0 fail |
| reviewer's `review-return-mutants.mjs` on a copy of `dist`, `tests`, `package.json` | M1 and M2 now fail the new assertions; M3, M4 fail the load test |
| `npx prettier --check`, `npx eslint` on the 4 changed test files | 0, 0 |
| `foundation_check.py` after the commit | exit 0, 0 errors |

In the copy, one test of body-row-dish ("the row draws the line under its note…") fails with no
mutant as well, under `none` and M1 alike; the copy held no `src/`. In the worktree it passes.

A first run of the affected tests was cut at 175 s while still in line in the queue (exit 124, no
test ran); it was repeated in the background.

Not run: `npm test` (CI is the gate); a build (only tests and the foundation changed, the existing
`dist/` was used); `check_instructions.py` (no instruction file changed).

## Working copies

`.runs/fix-return/` (copy of `dist`,
`tests`, `package.json`, and the run outputs): removed. A one-off edit script
`.runs/fix-edit.py`: removed.
