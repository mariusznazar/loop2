# Findings for the fix — the blocking finding of the review of the return step, in the reviewer's words (reports/review-return-report.md)

## Important (blocking)

### 1. D-1191, D-1190 and D-1192 leave parts of their binding sentences with no test and no mention that they are unchecked

**Place:** `foundations/decisions.md`, *Verification* of D-1190, D-1191 and D-1192.

Before this commit each of the three said that no test checks any part. The commit replaced that with a list of what stays unchecked (`none` for D-1192). The list is incomplete. For each part below I broke the built code in a copy and ran the six test files that touch these hints; all 67 tests stayed green.

| Part of the binding sentence | The break that no test sees |
|---|---|
| a. D-1191, "with the same conditions **and actions**" | `sameRule` compares the conditions alone, so three rules „Zawsze” with quite other actions count as the same rules |
| b. D-1191, "the first program of the list that fits, and **only where none fits** the first group of the same program" | a fitting group of the same program is named although a program fits too |
| c. D-1191, "**the first group** of the same program that does" | the last fitting group is named; every test has only one fitting other group |
| d. D-1190, D-1191 and D-1192, "an editing of a program rule **or of a rule group** closes" | the closing of a group's editing is not reported at all; every test closes the editing of a rule |

**Why the tests with lines do not hold them.**
- a: the test „another order of the same rules, or one rule with another condition…” (`tests/sim/program-advice.test.mjs:142`) reverses a list whose conditions change with the order too, so it passes on the conditions alone.
- b, c: the test at line 117 of the same file gives no saved program and one other group.
- d: `reopen` in `tests/view/tutorial-program-advice.test.mjs` opens `[data-rule]` only, and so does `tests/view/program-panel-advice.test.mjs`.

**Why it matters.** WAY-419 asks for an invariant, a test or a mention for each part of a sentence the change writes; a part with none is Important. A reader of *Verification* would take these parts as held, and a later change could break them unseen. The author's report lists the closing, "the same rules" and "the second place and its order" as held, which the probe contradicts.

**Way out.** Best a test for each: (a) three rules with equal conditions and one other action; (b) a program and a group that both fit; (c) two other groups that fit; (d) one closing of a group's editing. Each is a few lines beside an existing case. Naming the parts in *Verification*, with a pair where the boundary is unclear, also meets the rule, but leaves a To do requirement (points 3 and 4) unprotected.

**Evidence:** `reports/review-return-probe-1.mjs` and `reports/review-return-probe-2.mjs`; results under Checks.

