# Blocking finding of the review of the return step (reviewer's words)

Review: reports/review-return-report.md, probe reports/review-return-probe.mjs.

## Important

### 1. The new binding sentence of D-316 says more than the code does (blocks)

Place: `foundations/decisions.md:13802` (the sentence), with its part in *Verification* and `narrows D-720` in *Relations*. Code: `src/browser/view/scene-memory.ts:225-249` (`standingFaces`, `facingAfter`), `src/browser/view/scene-memory.ts:258-268` (`mageAfter`), `src/browser/view/scene-timeline.ts:479-485` (`characterThing`).

The entry now binds: "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way." The code only stops the *place* of the next action from turning a character that stands still. In four other cases the character stands with its back to the beaten creature for the whole moment:

| Case | Mage | Wolf | What turns the mage away |
|---|---|---|---|
| Fought at the berry bush, next action „Eksploruj” (watched, no load) | x 224, faces right | x 165, on its left | `facingAfter` returns the direction of the next walk, although the walk is held at its start |
| Fought at the berry bush, next action „Zbierz” of berries | x 224, faces right | x 165, on its left | `toProp` comes before everything else in `characterThing` |
| Fought at the moss, the fibre or the herb, next action „Zbierz” of the same | x 32, 14, 187, faces left | on its right | the same `toProp` |
| Load at the stop, next action „Eksploruj” | x 275, faces right | x 216, on its left | the memory starts with `facing: "right"`, and with a creature lying nothing turns it |

All are the same under reduced motion. The first two rows and the third are the very case the sentence names ("also where its next action would turn it the other way").

Why it matters: a player who beats the first wolf at the berry bush sees the mage with its back to it on the image that stands until „Wznów”, which the added *Rationale* gives as the fault the sentence prevents. Later work would take the sentence as true of the scene. The one test under the sentence (`tests/view/scene-fight-end.test.mjs:198`) covers only a mage that fought at the right edge and has no walk to make, so it cannot show the gap; the clause `tests:` names that narrow case, and no pair of examples covers the rest.

Evidence:
- `reports/review-return-probe.mjs`, run as `node docs/task-cycles/walka-cios-po-ciosie/reports/review-return-probe.mjs` from the worktree: 20 lines "TURNS ITS BACK" (10 for each setting of motion). Its first line is the control, the tested case, which faces the wolf.
- The state of the last row also comes out of the game itself: `advanceMinutes` over a real attack in `forestDeep`, with the wolf's items not yet known and the program "kick, else explore", stops at a discovery in minute 186 with `creatureDefeated` and `current` = explore; drawn at that stop, the mage stands at 275 facing right and the wolf lies at 216. For the watched rows the states were built by the fixtures of the tests, not played in full.

Graded by WAY-263: the change's files fail to do what an entry the change writes requires. The product code predates this range; the entry that makes it wrong is written in it.

Two ways out. Recommended: make the code do what the sentence says (a creature that lies turns the character ahead of the walk, of the prop and of the first draw), with a test for each of the rows above. Or: narrow the sentence to the case the code holds, which then leaves the back turned at the berry bush, a defect of its own.

Contradiction: yes — D-316 (its new sentence, written by this change)

