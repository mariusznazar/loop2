# Findings of the fix of the return step (review 0487d48f) — the blocking finding

## Important

### 1. The new example of D-548 calls the required behaviour a breach

- **Place:** `foundations/decisions.md:4619-4621`, *Verification* of D-548.
- **What is wrong:** the step wrote „complies: a carried game getting no archetype that the data add
  with an event of its own, **whatever it holds**”. The binding text of D-548 says the opposite for one
  case: „It adds as well the archetype of every carried character”. The craftsman is an archetype with an
  event of its own (`src/browser/sim/data/archetypes.ts`, `revealedBy: { kind: "met", archetype:
  "craftsman" }`), and a carried game that holds a craftsman and lacks it in its Understanding does get it
  (`src/browser/sim/carried-save.ts`, `understood`, `archetypes.add(archetypeId)`).
- **Why it matters:** an agent that compares a change with this pair finds the correct code in breach, or
  removes the behaviour as the example reads. The older line „violates: … given to a carried game” has the
  same gap, but the step's „whatever it holds” states it as a rule with no exception.
- **Evidence:** the test „the archetype of a character and the tree of a skill it practised enter the
  Understanding, not yet seen” (`tests/sim/carried-save.test.mjs`) puts a craftsman into a carried game,
  expects „craftsman” in the Understanding, quotes that sentence of D-548, and passes at the head commit.
- **Fix:** name the exception in both lines, for example: complies — „a carried game with no character of
  an archetype that the data add with an event of its own getting no such archetype”; violates — „such an
  archetype given to a carried game that holds neither it nor a character of it”.

Contradiction: yes — D-548
