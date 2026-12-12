# Findings of the review of the human's decision in D-504 (range 104363e1..1aedc104, report `reports/review-decision-b2-report.md`, `FAIL 1aedc104`)

The blocking finding, in the reviewer's words:

### 1 — Important: D-329 still promises the card „held in the window while the page scrolls”, with no bound and no pointer to D-504

- **Where:** `foundations/decisions.md:11580` (D-329, binding): „… stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, …”, and `:11596` (its *Verification*, complies): „in a window of 1280 × 720 px the card framed in `accent` beside „Cel”, staying in the window while the page scrolls”.
- **What is wrong:** after the human's decision the card on a page whose scroll ends early — Skraj lasu and Las with a short left column, the first maps a player opens — is never held (D-504's new sentence, and the measurement above). D-329, which this change writes, still states the hold unconditionally, and its complies example describes the very state of 1280 × 720 px in which the card now moves with the page. D-504 *derives from* D-329 and records no precedence over it (contrast D-506, which says „here this decision prevails over D-439”). A reader of D-329 alone — a later review that checks a change against its complies example — meets the promise B2 was about and judges the screen against it. The author named this as its concern 1 and left it, the handoff bounding it to D-504 and the styleguide; under `fix.md` (WAY-420) a place that still states what the fix altered is a finding of the fix, graded as any other. By WAY-263 a change's entry that restates a rule without its qualification is Important.
- **Fix:** small, text alone. Either D-329's clause reads „held in the window while the page scrolls (D-504)” (D-329's binding sentences stood at 599 of 600 words; one token, so check it against the foundation check) and its complies example ends „…, staying in the window while the page scrolls, from the moment the page has scrolled it to the top of the window (D-504)”; or D-504's *Relations* gets `narrows D-329` with a clause in its new sentence that it prevails over D-329's „held in the window while the page scrolls”, as D-506 does for D-439, and D-329's example loses or bounds the clause. Either way, the human's decision then stands in every entry that states the hold.
- **Slice:** the decision's commit `1aedc104` (it left the place unchanged); the place itself comes from the plan's *Foundation entries* (D-329, agent A, `5f9e7ac0`).

Contradiction: yes — D-329 (against D-504 as the human's decision now gives it)

## Notes of the orchestrator (facts; no finding is graded or scoped by them)

- The fix is text only. D-329 stood at 599 words of binding sentences before (the check allows 600); record the precedence in the way that fits: a clause of D-504 that it narrows D-329 with D-504's *Relations*, and D-329's complies example bounded, or „(D-504)” in D-329's clause, as the reviewer gives. Run `foundation_check.py` and `check_instructions.py`. The reviewer's Minor findings are not fixed.
