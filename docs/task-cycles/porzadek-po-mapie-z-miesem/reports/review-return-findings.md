# Blocking finding of the review of the return step (a6243cade547ffea93bb1815dfb0d45d46163a7a), in the reviewer's words

## Important

### 1. D-1331 loses its pair for "follows what the character can do", while the card's warning still has no check of it (blocking, within the task)

- **Place:** `foundations/decisions.md:13684-13686`; `tests/sim/fed.test.mjs:390-418`; the card's sentence at `src/browser/view/send-lines.ts:187`.
- **What is wrong:** the base named this part as unchecked and gave it a pair whose violating example was "the code of the card naming the mage as the one to warn". The step removed both, as now held by the new case in `tests/sim/fed.test.mjs`. That case asks only the rule `couldEverFeed`, never the warning. The sentence of D-1331 is about the warning of the card. The code the removed example describes still passes every test that cites D-1331.
- **Why it matters:** *Verification* now says that only "sending stays allowed" is unchecked, so a later reviewer no longer compares a change of the card with this part, and no test does it instead. The task's third point is exactly that the card only calls the rule. By WAY-419 a part that the base gave a pair and the change leaves with no test and no pair is Important.
- **Evidence:** `reports/review-return-probe.sh`. In a copy, `cannotMakeSentence` returns the warning for `["elementalMage", "craftsman"]` on `forestUprooted` in place of calling `couldEverFeed`. The files `tests/sim/fed`, `tests/view/send-lines` and `tests/view/order-maker-warning`, which hold all the lines `decision: D-1331`: exit 0, 41 of 41 pass. No other test can tell the two apart: the only other test that changes an archetype's predispositions is `tests/sim/camp-pick.test.mjs`, about the camp.
- **A way to fix it:** make the same swap against the card's sentence too. The probe does it for the mage with `cannotMakeSentence`: exit 1 on the broken card, exit 0 on the real one. A short case of this kind in `tests/view/send-lines.test.mjs`, with its line `decision:`, makes the new *Verification* true. Otherwise put the part about the card, and its pair, back into *Verification*.

