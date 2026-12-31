# ci-fix-1: failing tests of a run of all the tests

**Status:** done with concerns

## Commit
`512690ea2` test: :white_check_mark: expect no dodge in the character's turn and no number for Podcięcie

- tests/sim/gone-parts.test.mjs (+1 -2)
- tests/sim/joined-program.test.mjs (+2 -2)
- tests/view/knowledge-lines.test.mjs (+2 -5)

No product code changed: in all cases the code follows the new rules and the test expected the old ones. Cause: the change of the branch, not the merge of `main` (the rules are the task's).

## Findings
Three tests were given in the handoff's block (gone-parts, joined-program, knowledge-lines); its text says "these two". All three are fixed.

1. gone-parts "a combat turn passes over a rule with a gone part": `chooseCombatRule` with no turn named asks about the character's turn, where a rule with „Odskocz” is never picked (D-1263). The fallback rule 12 was „Odskocz”; it is now „Kopnij”. Rule 11 stays „Kopnij”, so only its gone part makes the pick pass it over.
2. joined-program "in a combat turn ... its whole condition holds": the same cause; rules 12 and 21 take „Kopnij” in place of „Odskocz”. Expected rule ids unchanged.
3. knowledge-lines "a branch with a number ...": `legSweep` („Podcięcie”) is now a branch with no number (D-498, D-770; data `effect: throwsOver`, no preview), so the steps are `null` (D-416 "A branch whose data give no number"). The `decision:` line quoting D-498 was removed: the `null` expectation does not hold that sentence.

## Checks
- `heavy.py -- npm run build`: exit 0
- `heavy.py -- node --test --test-concurrency=2` on the three files: exit 1, 34 tests, 33 pass, 1 fail. The three named tests pass. The failure is another test of joined-program.test.mjs, "an encounter carries out the rule whose whole condition holds, turn by turn" (`ruleStarts` 12: 11, expected 8): the numbers of a fight, which Slice 9 settles (the file is in its *Change*); left, per the handoff.
- prettier --check on the three files: exit 0; eslint on them: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 127 errors. The output searched for gone-parts, joined-program, knowledge-lines, D-498 and D-416 shows none of them; the rest was not compared with the base (only the last lines read: quotations in tests of later slices, and one line on `program-rule-pick` in foundations/invariants.md).
- Not run: the full suite (CI's).

## Own-work check
Requirement: a gone part still makes the combat pick pass over the rule. With rule 11 and 12 both „Kopnij” and the expected id 12, a pick that ignored the gone part would return 11 and fail. Argued from the code, not run with a broken build.

## Other
- Walk: not part of a fix.
- Other places that state what changed: none; the fix alters only test expectations.
- Defects left uncorrected: none beside the failure above.
- Reach beyond the dispatch: D-498 and D-770 in foundations/decisions.md (to confirm the branch has no number); guidelines/testing.md and guidelines/coding.md.
- Working copies: none. Three log files of the checks were written to the session scratchpad and removed.
- Unread material: none.
- Searches not found or unclear: the handoff says "these two" and lists three tests.
- Choice: change the action in the tests rather than pass `turn: "creature"` (rejected: in that turn the „Kopnij” rules would be passed over for their action, so the gone part would not be what is tested). Cost if wrong: small, tests only.
