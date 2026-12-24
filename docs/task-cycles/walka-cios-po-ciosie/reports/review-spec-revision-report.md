PASS

# Review of the revised spec: Walka cios po ciosie

`spec.md` was compared with `spec-reviewed.md`. All five findings are resolved, and the revision breaks nothing that would make the build go wrong.

## The earlier findings

1. **A slower pace and the rest of the slot: resolved.** Section 3 names both exceptions, and the case where they meet, a last turn that is also lost. They agree with "After the last turn its last image stands" and with Q9.
2. **A first attack that is a discovery: resolved.** No run-in, no share, and the turns divide all the time left from „Wznów”. The same holds for a load or a return at that stop, and *No plan is kept* names the exception. The sign it gives, a discovery standing in the minute of the attack, can be read from the state: `discovery` is cleared when time goes on (`src/browser/sim/game.ts`, line 501), so the rule ends at „Wznów” as the spec says.
3. **Where the beaten creature lies: resolved.** Live, the place kept from the first reading of the fight; after a load or a return, beside the character as drawn. The character's next walk is held at its start, which is how the scene behaves at a stop today.
4. **„Załóż” until task 8: resolved.** The character stands and is not in readiness, as the task says.
5. **D-147 and D-315: resolved.** Both are among the changed entries with what changes, and section 4 puts the new things in the light and the warmth.

## The three changes beyond the findings

- **The lost turn with „Rozbłysk” begins with the spell.** The case is real: with the first strike the spell comes before the creature's part of the turn, and a stun or slowing takes that same turn (`src/browser/sim/combat-spells.ts`, lines 146-184). The build is determined: ready and still, then the spell, then the lost turn to the end. It narrows the task's "przez całą turę widać, że ją traci" for this one case. I do not count it as a finding: shown from the turn's start, the loss would come before its cause, and the creature still never threatens. The orchestrator should know that it is a departure from the letter of Q9, so that the decision recorded for the turn's time carries it.
- **An archetype met in the last minute of a fight** stands as beside an attacking creature. This follows D-316's "no figure standing on another", and today's placing of the two serves it.
- **The camera's middle from the kept place.** Consistent with section 7. The return starts from the rectangle that is seen and ends at the usual one, so it needs no place after the fight is over and the memory has dropped it.

## Reaches

- `src/browser/view/scene-memory.ts` and `scene-archetype.ts`: how the character, the creature and a met archetype are placed, for finding 3 and the second change.
- `src/browser/sim/combat-spells.ts` and searches of `combat.ts`: whether a spell can cost the creature the same turn.
- Searches of `src/browser/sim/game.ts` and `types.ts` for `discovery`: when it is set and cleared, for finding 2.
- `foundations/decisions.md`, D-316, read again: the place of a met archetype.

**Unread material:** none

**Searches not found or unclear:** none

## Not run

No test, no build and no browser, by the limits of this computer.

## Working copies

None was made for this review.
