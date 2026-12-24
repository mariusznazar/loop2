## Important

### F1. The fix leaves two refusals of the outing without a test (new, broken by the fix of I2)

- **Place:** `tests/sim/saved-game.test.mjs`, the crafted cases "an outing of a map the data lack" and "an outing of a character the team lacks"; the checks they stand for are in `outingOf`, `src/browser/sim/saved-game.ts:511-521`
- **What is wrong:** both cases use an ended run that still stands in the document. Since the fix, an outing of the map "nowhere" or of the character 9 is refused there because it differs from the run's, whatever the checks of the data and of the team do. It is the defect of I3 again, on two other checks.
- **Why it matters:** those two checks are now the only ones that act where `run` is null, the state after „Zakończ” that I1 opened. There a crafted map name or a character the team lacks would reach the later slices, which look the map up in the data. The slice's Goal names both refusals and asks for a failing refusal test for each, and the file is a trust boundary (`guidelines/testing.md`, "Trust boundaries": a direct refusal test).
- **Evidence:** `reports/review-slice-4-fix-mutations.mjs`: with `characters.has(character)` removed, and separately with `oneOf(read.map, MAPS)` replaced by the raw value, `saved-game.test.mjs` passes whole, exit 0. The first of these two mutations was killed on 59e81cea by the same test; the second was not run there. No other test file crafts an outing.
- **Fix:** make the two cases from the headquarters document (`run: null`, `countsProgram` set, a mark at 15 000), for example as two `assertRefused` calls beside the new assertion of I1. The product's code needs no change.

Contradiction: no

