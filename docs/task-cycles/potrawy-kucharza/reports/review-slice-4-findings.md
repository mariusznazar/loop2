# Findings of the review of slice 4, range 4d365e8ed..edf3a3b5b (blocking, in the reviewer's words)

**I-1. No test holds "a burning stick or torch on the tile is no campfire".**

- Place: `tests/sim/cooking-start.test.mjs:129-132`, the test "a burning stick or torch in the backpack is no campfire, so the cooking is refused as no fire burns".
- What is wrong: the plan section asks for the refusal where "only a burning stick or torch [is] on the tile". In the game that state is `run.burningItems` (`src/browser/sim/types.ts`, `BurningItem`: "A lit piece of an item burning on its tile"). The test never sets `burningItems`. It puts `stick: 1, torch: 1` in the backpack, which are unlit carried pieces, and no campfire. Its input differs from the "no campfire on the tile" test only by two backpack counts that nothing reads.
- Why it matters: D-1024 says "a burning stick or torch is no campfire", and the task (To do, item 1) says "Palący się patyk ani pochodnia nie wystarczą". A change that lets a lit stick at the character's feet count as the fire passes every test of the slice. D-1024's Verification names no invariant and no test, so nothing else holds this part.
- Evidence: `reports/review-slice-4-probe-burning-item.mjs`. It changes the built `cooking.js` so that a burning item on the character's tile counts as fire. `cooking-start.test.mjs` then still passes 12 of 12. (The probe was run from a copy that held `dist/` and `tests/sim/` side by side.)
- The product code is right today: `cookingRefusal` reads campfires alone. The defect is the missing test. The author's report says the case is "modelled as 'no campfire'" and that they did not check what a burning stick on the tile is.

**I-2. The new test file is not formatted by Prettier.**

- Place: `tests/sim/cooking-start.test.mjs`, lines 13-14, 119, 126, 131, 140, 147, 159-160, 181-185.
- What is wrong: `prettier --check` on the changed files exits 1 and names this file.
- Why it matters: this breaks the invariant `prettier-source-format` and the rule "Formatter" of `guidelines/coding.md` (D-32). The test of that invariant in `tests/quality/test_quality_invariants.py` is part of the gate, so CI on the request would fail. That quality test itself was not run here; the evidence is the direct Prettier run.
- Evidence: `node node_modules/prettier/bin/prettier.cjs --check <six changed tests> src/browser/sim/program-check.ts`, exit 1, "[warn] tests/sim/cooking-start.test.mjs". The executor's report lists no formatter run.
