# Findings to fix: review of the merge (0f3a5934)

## Important

**1. `tests/view/gone-part-lines.test.mjs` is red: 4 of its 13 tests throw, so the gate cannot pass.** In scope, blocking.

- Place: `src/browser/view/rule-row.tsx`, `RuleRow` (`parts.faults[each.id]`, then `parts.apart.includes`) and `GroupHeader` (`parts.faults[...]` in a folded group); fixture `partsWith` in `tests/view/gone-part-lines.test.mjs:52`.
- What is wrong: the task added required fields to `ListParts` (`program`, `faults`, `name`, `openFault`, `toggleFault`, `apart`, `showBoth`, `openGroupFault`). This test writes `ListParts` by hand, is JavaScript and so is not reached by the typecheck, and was not updated. `RuleRow` throws `TypeError: Cannot read properties of undefined (reading '11')`.
- The failing tests: "a rule with a gone action is drawn with its words in the warning role, …"; "a rule with a gone condition shows its words where the condition stands, …"; "a rule of a group that holds, which has no gone part, keeps its reason beside the action"; "the header of a group with a gone condition draws its words in the same warning role".
- Why it matters: `npm test` and CI on the request go red, and until it is mended nothing checks how the rows of elements outside the game's repertoire are drawn (D-310, D-547).
- Origin: the task, not the merge. `git diff 9d5f56ba HEAD` over `rule-row.tsx`, `rule-fault.tsx`, `rule-list.tsx` and this test is empty, and `git diff 6f6a61a5 HEAD` over the test is empty: main touched none of them.
- The product is not affected: `rule-list.tsx` always gives the fields. A copy of the test whose `partsWith` also gave `faults: {}, apart: [], openFault: null` passed 13 of 13, so the assertions still hold and only the fixture is behind.
- It is the one test file that imports `rule-row.js` directly.
- Evidence: `node --test tests/view/gone-part-lines.test.mjs` after `npm run build`; in my run it stood in the first batch of view tests, exit 1, 615 of 619 passed.

Contradiction: no

#