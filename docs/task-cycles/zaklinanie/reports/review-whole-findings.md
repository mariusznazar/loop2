# Findings file — review of the whole change (cut from `reports/review-whole-report.md`, in the reviewer's words)

## Important

### I1. Five new simulation test files are missing from the mutation runner's list, so `npm test` fails

- **Place:** `stryker.config.json`, `tap.testFiles` (not changed in the range).
- **What is wrong:** the list lacks `tests/sim/enchanted-piece.test.mjs`, `tests/sim/enchanting.test.mjs`, `tests/sim/enchanting-tree.test.mjs`, `tests/sim/warm-clothing.test.mjs` and `tests/sim/weapon-powers.test.mjs`. D-94: "The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`." The invariant `mutation-test-selection` says the same and is not marked violated.
- **Why it matters:** the one command of the repository, and so CI, is red at this head. Mutation testing would also ignore the very tests that hold the new behaviour, and report most of `enchanting.ts` as unprotected.
- **Evidence:** at `ba38a4b0`, `python -B -m unittest discover -s tests/quality` ends with exit 1: 103 tests, 1 failure, `test_mutation_test_selection.MutationTestSelection.test_every_simulation_test_except_source_rules_is_listed`, which names exactly these five files. At `6f6a61a5` the same test file passes.
- **Contradiction: yes — D-94 and the invariant `mutation-test-selection`**
- **Slice:** 2 (`8fc223c3`, enchanted-piece), 3 (`d31302c5`, weapon-powers), 4 (`18d8cb51`, warm-clothing), 6 (`01433f21`, enchanting) and 7 (`fbb9262f`, enchanting-tree). No slice ran `tests/quality`, and none names the gap.
- **Fix:** add the five paths to the list, in its alphabetical places.

## Minor

All lie within the task unless a finding says otherwise.

1. **Foundation sentences that say no test holds what a test now holds.** `foundations/decisions.md`, the *Verification* of D-548, D-71, D-58, D-120, D-121, D-144, D-147, D-290, D-306, D-327, D-380, D-450, D-467, D-470, D-471, D-477, D-495, D-496, D-497, D-509 and D-582 (its burning half; the slowing half has no test, see 5). D-790 to D-794 name an agent's comparison alone, though tests hold parts of them. The binding sentences agree with the code. The return step after this review has these to correct. This takes in Minor 1 of the reviews of slices 2, 3 and 13, and Minor 2 of slices 5 and 6.
2. **The comment over the full saved document has no end in time.** `tests/sim/saved-game-fixture.mjs`, over `DOCUMENT`: "later changes of its shape do not raise the version (D-206)". After the first deployment this is false. The guideline allows the rewrite only until a saved game of the version exists somewhere, and D-206 does not state the exception. An author of the next change of shape would read here that no raise is needed. Kept from the review of slice 1. Suggested: "until this change reaches a server …; from then on every change of the shape raises the version (D-206)".
3. **The hour of „Zaklnij żarem” and „Zaklnij szronem” is held by no test.** `src/browser/sim/run.ts:184-185`. Taking either `case` out of the switch survives mutation: the action then falls to the one minute of waiting, and every test passes, since the tests run 61 minutes and read only the end. D-792 asks for the same 60 minutes for every power, and the code is right today. Closing it: assert in `enchanting.test.mjs` that the piece is not yet enchanted at minute 60 of those two runs, or read `current.endMinute`.
4. **A comment names the wrong use of the fang.** `tests/sim/reference-programs.mjs:1206-1208`, over `forestClearcutMaker`: one fang "which the stock keeps for the enchantment of the club of Las — matecznik (D-794)". By point 8 of the task the stock of that club comes from Zbocze II with Las — wyręb II. Las — wyręb gives the hides and the fang of the leather tunic of `slopeRidgeWarmTunic`.
5. **Gaps in the tests of the weapon's power** (from the review of slice 3, still open). `tests/sim/weapon-powers.test.mjs`: no case for „Kontra” carrying no power; no case for the spell „Szron” refused on a creature that a weapon slows; and `assert.equal(result.exchanges[2].creatureEffects, undefined)` cannot fail for its reason, since a burning set there would show one exchange later. The code is right in all three.
6. **An item revealed by a crafting could be taken as proof with no test failing** (from the review of slice 5, still open). `tests/sim/completed-understanding.test.mjs`, "a held action of the crafting of any thing of a list proves no thing…": add `grip` to the held items. No item of today's data is revealed by a crafting.
7. **Descriptions left behind by the key `enchanted` of the balance instrument.**
   - `tests/sim/reference-programs.mjs:1577-1583`, over `REFERENCE_PROGRAM_NEEDS`: names `branches` and `gear` only and says "either list may be left out".
   - `balance/stock.mjs`, over `stocksFor` and `stockFor`: the shape of a candidate lacks `enchanted`.
   - `balance/progression.mjs:978-981`, over `renderProgression`: "the one place that names an item", then "It names no condition, action, skill, branch or item".
8. **An old count in the balance skill.** `.claude/skills/loop2-balance/SKILL.md:132` and its copy under `.agents/`: "each reference program (45 programs …)". There are 47 with the two of this change.
9. **A comment about the amber frame.** `src/browser/run-screen.css`, over `.frame-warming`: amber "while something burns on the character's tile". It names neither Otulina (an older omission) nor the warm clothing of this change (D-509).

