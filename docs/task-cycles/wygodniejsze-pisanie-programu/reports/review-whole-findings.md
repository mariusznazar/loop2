# Findings of the review of the whole change, in the reviewer's words

Review report: `reports/review-whole-report.md`, `FAIL b99fa2c3474e9d91c210e83101ff5c7078aad738`. The probe and the mutation scripts the findings name stand beside it in `reports/`.

### Critical

None.

### Important

**1. No test holds that a change of a copied group leaves the original as it is (D-987).**
- Place: `foundations/decisions.md:11640`, "a later change of one leaves the other as it is", with *Verification* `none`; `tests/view/program-copy.test.mjs:202` cites the sentence but checks only the counts „Wykonano”; the comment at line 127 of that file says the test catches "a copy reached by an edit of the original", but the test only deletes the copied rule and compares ids.
- What is wrong: after a copy, no test edits either side and reads the other. The task names this as a requirement („Zmiana kopii nie zmienia oryginału”), and neither an invariant, a test nor *Verification* mentions it (WAY-419).
- Why it matters: the copy exists to be changed. If an edit reached the original too, the player would lose rules already written, and the tests would pass.
- Evidence: mutation M4 (`review-whole-mutations-m4.py`) makes an edit of a group's rules in `replaceRules` of `condition-edits.js` reach every group with equal rules. `tests/view/`: 4243 of 4243 pass. My probe "a change of a copied group's rule leaves the original" (`review-whole-probe.test.mjs`) passes on the head and fails on M4, so the code is right today and only the check is missing.
- Extent: for a single rule the gap is smaller. M1, an edit that reaches every rule with equal content, fails 3 existing tests, though none of them copies a rule.

**2. No test holds two parts of the new last sentence of D-306: "the one held included" and "even after another was picked".**
- Place: `foundations/decisions.md`, D-306, last binding paragraph; code in `after()` of `src/browser/view/action-suggestion.ts:175-181`; the citing test is "an action the player picks starts from the thing of the condition…" in `tests/view/action-suggestion.test.mjs`.
- What is wrong: the tests never click the action the rule already holds while its thing differs from the condition's, and never pick another thing in step „2” and then click an action. The *Verification* of D-306 does not name these parts as unchecked (WAY-419).
- Why it matters: this is what the entry's rationale gives as the reason for the rule, that a wrong click costs no more than the click on the right action. A later simplification of `after()` can remove it unseen.
- Evidence: M2 (a click on the held action does not start from the condition's thing) and M3 (picking another thing forgets the condition's thing), both in `review-whole-mutations.py`, each leave 4243 of 4243 tests of `tests/view/` passing. The probe "held action starts from the condition's thing; and after another thing was picked" passes on the head and fails on both. As a control, "suggestions never end" fails 2 tests.

### Minor

**3.** `src/browser/sim/programs.ts`, comment above `freeName` (about line 218): the added words leave one line far longer than its neighbours. Prettier does not wrap comments, so nothing reports it. The same holds for one line of `.claude/skills/loop2-play/SKILL.md` (line 17, 169 characters) and its copy in `.agents/skills/`. Style only.
