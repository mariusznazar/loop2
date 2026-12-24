# Report — revision of the spec by its designer

**Status:** done

**Spec:** `docs/task-cycles/walka-cios-po-ciosie/spec.md`

**Questions sent and answers:** none sent.

## What changed for each finding

All five findings are accepted.

1. **The rest of a slot after a slower pace** (section 3). The threat still fills it, except in the last turn, where the last image stands, the fallen creature lying, and in a turn the creature loses, where the lost turn goes on and the character stands ready. A last turn that is also lost follows the rule of the last turn. The last image stands in every last turn, not only after a fall: a threat after the blow that ended the fight would be as wrong.
2. **A first attack that is a discovery** (section 3). No run-in and no share for it. The turns begin at „Wznów” and divide all the time left. A load or a return at that same stop follows the same rule; one after „Wznów” keeps the usual rule with the share.
3. **Where the beaten creature lies** (section 10, and the memory in section 11). Live, at the place of the fight, which the memory keeps. After a load or a return, beside the character as it is drawn.
4. **„Załóż” until task 8** (section 5). The character stands, as the task says. Readiness was no meant departure.
5. **D-147 and D-315** (*Foundation entries*, and one line in section 4 that the new things stand in the light). Both joined the changed entries.

## Ways weighed

- *Finding 2, a load at the stop of the attack:* the usual rule with the run-in's share was the other way. It lost because the same stop would give different turns before and after a reload.
- *Finding 3, the place after a load:* leaving the creature out was the other way. It lost because the task wants the beaten creature on the last image of the moment. Keeping the place in the saved game is out: its shape does not change.

## Changes beyond the findings

- **A turn lost to a spell of the same turn** (section 3). With „Rozbłysk” the character may stun or slow the creature and the creature lose that very turn. The spec had it losing the turn before the spell was cast, against its own rule for the signs. Now the lost turn begins with the spell, and the creature stands still before it. This narrows the task's "przez całą turę widać, że ją traci" for this one case; the creature still does not threaten.
- **An archetype met in the minute of the fight's end** (section 10) stands as beside a creature that attacks, since the place of the lying creature is now settled and D-316 lets no figure stand on another.
- **The camera's middle** is taken from the kept place of the fight.

## The four checks

1. Placeholders: none.
2. Contradictions: the one named above, settled. The sentences on the end of the last turn, on lost turns and on loads were compared with the new ones and agree.
3. Scope: one change, as before.
4. Two readings: none found beyond those the findings named.

No test, build or browser was run.

**Reaches beyond the dispatch:** `foundations/decisions.md` — D-147 and D-315 whole, as finding 5 names them, and a search of the decisions, invariants, glossary and environment facts for the scuffle, bites, the camera and scenes of a fight, to find other entries made untrue. It gave none beyond the two and those the spec already listed. `src/browser/view/scene-memory.ts`, from line 130 to near its end — how the creature and the character are placed, for finding 3.

**Unread material:** of what this dispatch names, none; `spec-reviewed.md` was compared with `spec.md` byte for byte before the revision and was the same. Of the first handoff, `guidelines/styleguide-browser-view.md` is still read only in part, as `designer-report.md` says.

**Searches not found or unclear:** none

**Working copies:** none was made.
