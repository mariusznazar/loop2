# Findings of the review of the fix (blocking N1, Minor N2)

## Findings

### Critical

none

### Important

#### N1. D-128 still requires the mark the fix removed (blocking, in scope; new in 6b9715a89)

- **Place:** `foundations/decisions.md:9719`, D-128, binding sentence: "An action that no event reveals yet has none there either and is marked so, and the Understanding of a new game does not hold it." The same sentence is cited by `tests/sim/camp-walk.test.mjs:108`.
- **What is wrong:** "there" is the data beside the action, as the first paragraph of D-128 says. The mark was `notRevealedYet: true` in the row of `walkToCamp` in `src/browser/sim/data/actions.ts`, the only such mark. The fix deletes it, so nothing in the data marks the action any more; what keeps it out of a new game is the list in `src/browser/sim/journey-opening.ts`. The entry now states something the code does not do. The sentence also covers actions only, while the list now holds conditions back too.
- **Why it matters:** an agent that adds an action or a condition for the journeys (the next task of the plan) and follows D-128 would look for the mark or bring it back, which is the two-place entry that finding 1 removed. By the method, an entry whose content does not agree with the code is Important (WAY-263, WAY-364), and a place that still states what the fix altered belongs to the fix, also outside its diff (WAY-420).
- **The fix report** says "D-118 and D-128 still hold". For D-118 that is right. For D-128 it is right only for the last part of the sentence (a new game does not hold it), and the cited test checks that part alone, so it passes.
- **Share of mine:** my finding 1 proposed that the mark "may then go" and did not name this sentence. The code is right; the entry has to follow it.
- **Possible fix:** change no code. Alter the sentence of D-128 so that it says what holds now, for example that an action or a condition that no event reveals and the journeys teach has none there either, stands on the list of what the journeys teach, and is not held by the Understanding of a new game. Then update the `decision:` line of `tests/sim/camp-walk.test.mjs:108`, and consider the same line on the new test in `tests/sim/journey-opening.test.mjs:158`, which holds the part about the list. A binding sentence changes, so it goes by the product's skill for decisions.

### Minor

#### N2. The comment on a condition's `revealedBy` was not updated with the one on an action's

- **Place:** `src/browser/sim/data/conditions.ts:43-46`: "absent for a condition known from the start of a new game."
- **What is wrong:** since the fix, a condition on the list of the journeys also has no `revealedBy` and is not known from the start. The fix added that case to the twin comment in `data/actions.ts:105-108` and not here. No such condition exists today, so nobody is misled about a present one. Slice: the fix itself.

