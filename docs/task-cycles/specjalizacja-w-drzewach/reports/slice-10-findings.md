# Blocking findings of the review of slice 10 (the reviewer's words)

### I1. `tests/view/combat-line-spells.test.mjs` passes on the base and fails on the head

- **Place:** `tests/view/combat-line-spells.test.mjs:213-214`, the case „an encounter loaded from a saved game reads the same words, the character's order and the lost turn kept”.
- **What is wrong:** its fixture gives `sparkSpell` practice 70 with `firstBlow`, and `gustSpell` practice 30 with `galeOpening`. Both are level 4, and both branches stand in tier 5 (D-496). The new check at `saved-game.ts:503-504` refuses the document, so the case fails with `{"ok":false,"reason":"shape"}`.
- **Why it matters:** the full gate (`npm test`) would be red on this head. The case holds that a loaded encounter reads the same words (D-213, D-147), and today it asserts nothing past the load. The plan and the executor's report name only `saved-game-suppression` and `saved-game-pieces`. The executor ran no view test.
- **Evidence:** `node --test tests/view/combat-line-spells.test.mjs` after `node scripts/build.mjs` exits 0 at `262253f9` and 1 at `4d46f926`.
- **Probe of the fix:** practice 70 raised to 130 on line 213 and 30 raised to 55 on line 214 (the same values the slice uses in the suppression test) makes the file exit 0. No expectation of the case reads those numbers.
- Contradiction: no
