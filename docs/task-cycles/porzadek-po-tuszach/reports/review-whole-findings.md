# Findings of the review of the whole change (PASS; Minor findings within the task)

### Minor

1. **No test sees the room that a cooking's pieces take in an over-full chest.** `src/browser/sim/camp-pick.ts:251-253` (`cookingMaterialsRefusal`), a statement this change altered.
   - Reasoning: the change takes the number of pieces from `madeBy` and passes it to `chestRefusal` as `{ [item]: count }`. Passing `{}` instead changes no test result, so the tests do not hold that the new number arrives there. The making beside it (lines 316-319) and the dressing (284-285) are held.
   - The behaviour is right and is the same as before the change: `madeBy` gives the `portions` of the same row the old code read. The gap was there before the change.
   - It can matter only with a chest above its capacity: every cooking of today's data takes more places than it gives (`cookDish` 3 against 1, `cookPot` 9 against 3, for each of the three dishes), so in a chest within its 60 places the room never refuses a cooking.
   - Evidence: StrykerJS gave the mutant `chestRefusal(store, uses, {})` as survived. The same edit made by hand passed all 108 tests of `places`, `camp-cooking`, `camp-landing`, `waited-things`, `camp-programs`, `camp-cooking-pick` and `cooking-tree` under `tests/sim/`.
   - Possible fix: one case in `tests/sim/camp-cooking-pick.test.mjs` with a chest over its capacity (3 berries and 60 moss, 63 pieces), which has to give the refusal `{ kind: "full" }`.
2. **A comment is left with uneven lines.** `src/browser/view/chronicle-entries.ts:669`: the edited line is 122 characters wide, while the others I measured in the file are at most about 114, and the line after it is short. No tool reports it; only the reader is affected. Wrapping the paragraph again fixes it.

