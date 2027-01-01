PASS 296e70fbe91dedd775a8de7630d6ef10627b82f0

Fix range reviewed: `13f3d5f404190ff2b7703785e08b33d9dfe9cbdb..296e70fbe91dedd775a8de7630d6ef10627b82f0`, three commits.

## Findings of the findings file

1. **D-443 says the opposite of the code** (Important) — **fixed**. The paragraph on those fed now says that „Nakarm” takes the items that hold the property of a food and, "as the one exception to the first sentence", the things the data of those fed list (D-1091), and that such a thing needs no property on its row. That is what `itemTargets` in `src/browser/sim/action-targets.ts` does with the row `feed`. The quotation in `tests/sim/saved-game-fed.test.mjs` follows the new words, and so does the header of `tests/sim/action-targets.test.mjs`. My search for the old wording found no other place that states it; the sentence on „Dołóż do pieca” and „Przekuj” stays true.
2. **No test for other food that feeds them** (Minor) — **fixed**. `tests/sim/fed.test.mjs` lays `berry` on the list of the lynxes and takes it off in `finally`. The two changes that survived before, `every` into `some` and the condition into `false`, now each fail that test.
3. **Two unwrapped comments** (Minor) — **fixed**.
4. **The comment over `itemTargets` in `ActionDef`** (Minor) — **fixed**.

## New findings in the fix diff

- Critical: none.
- Important: none.
- Minor: none.

The fix changes no running code: the changes under `src/` are in comments alone, so the earlier results for the words, the targets and `sweep` are not touched by it.

## Binding sentences the fix alters (WAY-419)

- „Nakarm” takes the things the data of those fed list: held by "„Nakarm” takes the food of a character and what those fed list, in the order of the data" in `tests/sim/action-targets.test.mjs`, opened.
- A thing on such a list needs no property on its row: held by "a thing put on the list of a group of those fed becomes a target of „Nakarm” with no other change" in the same file, opened.
- „Nakarm” takes the items that hold the property of a food: the first test above holds today's list; that a newly laid item becomes a target is named unchecked in *Verification* of D-443, with its pair of examples, as before.

**Declined to judge:** none.

**Parts neither checked nor named:** none.

## Checks run

- `node --test --test-concurrency=2` on `fed.test.mjs`, `action-targets.test.mjs` and `saved-game-fed.test.mjs` of `tests/sim`, on a copy of the tests and of the build in the worktree — 61 of 61 pass.
- In that copy, `dist/browser/sim/fed.js` broken in the two ways of finding 2 — each time 18 pass, 1 fails.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, 154 info.
- Prettier on the changed files of `src` and `tests` — pass. ESLint on `tests/sim/fed.test.mjs` — pass.

Not run: the full gate (CI on the request).

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-fix/` with copies of `dist/browser` and `tests/sim`: removed. It was not a git worktree.

**Unread material:** none.

**Searches not found or unclear:** none.
