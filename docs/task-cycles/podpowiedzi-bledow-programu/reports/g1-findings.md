# Findings to fix: the mutation run of D-94 (review at de25cf8a)

### G1. Three rules of the threshold explanation can be taken out of the game and every test stays green

- **Place:** `src/browser/sim/rule-faults.ts:99`, `:122` and `:373`; the tests are in `tests/sim/rule-faults.test.mjs:201`, `:252` and `:416`.
- **What is wrong:** D-305 limits this explanation to what is certain: "every rule that gathers the item and can itself start stopping below that number by „Zapas poniżej”". No test holds these three parts of it:
  1. **Line 99, a rule that cannot be used.** A rule with a reason of its own, such as „Obchód” whose branch is not bought, gets no threshold explanation, and counts as no source of the item. Two cases are named for exactly this, "of a rule with a reason of its own" and "of a branch not bought", and both pass with the check removed. In the first, the unbought patrol then counts as gathering without a limit, so nothing is explained. In the second, a patrol brings up to 12 pieces, so 3 + 12 is enough for the campfire anyway.
  2. **Line 122, only „Zapas poniżej” is a limit.** With „Mam co najmniej” of the same item read as a limit too, a program that gathers without end would be explained as one that stops.
  3. **Line 373, the game waits while another lacking item can still be gathered.** With `every` changed to `some`, the mark would begin while the other item is still gathered. The present case "something else lacks too" uses a wolf hide, which no rule gathers.
- **Why it matters:** a later change of the search could tell a player that a rule will never start when it can, with the whole gate green. The first part is also a test that asserts nothing of what its name says, which is what makes this Important and not wider coverage.
- **Evidence:** I made the three changes together in the built simulation of a scratch tree and ran all 178 files of `tests/sim/`: 2661 tests pass, 0 fail. With the same three changes, 4 cases of `reports/review-correction-1-fix-gaps.test.mjs` fail; on the head all 9 pass.
- **Fix:** give the two named cases programs that fail without the check, and add a case for each of the other two parts. The cases "99", "122" and "373" of the probe can be taken over as they are. No product code changes.

Contradiction: no — the code does what D-305 says.

