# Findings of the review of slice 4 (the blocking one, in the reviewer's words)

Range reviewed: ca455e5c..6f82141d. Probe: `reports/review-4-probe.mjs`.

## Important

### I-1. The strict load refuses a well-formed save for a number above a limit of the balance data (embers)

- **Place:** `src/browser/sim/saved-game.ts:1541` (`furnace`): `if (emberMinutesLeft > (minutesLeft > 0 ? 0 : FURNACE.emberMinutes)) refuse();`; `guidelines/coding-saved-game.md:173-174` ("minut żaru pieca jest najwyżej tyle, ile piec trzyma żar (D-995)").
- **What is wrong:** `FURNACE.emberMinutes` is a starting number of the game's data (D-995: "These numbers stand in the data ... and are starting values"). The load compares the save with it.
  - D-386: "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted"; the load admits every state the game's own functions make (violates: "a game state made by the game's own functions in a play that the load refuses").
  - D-213: the load "loads as it stands a well-formed game state that today's rules and data of the game would not make"; a further refusal "takes a change of this decision"; its example of a violation is "a new refusal of a well-formed game state that the load gains with no change of this decision". No slice of the plan changes D-213 or D-386.
  - The guideline's own rule "Odmowa zamiast wyjątku" gives as **Bad**: refusing a well-formed document "za liczbę ponad limitem z danych"; `guidelines/testing.md`, "Trust boundaries", says the same. The sentence this change adds to the guideline contradicts the paragraph above it (`coding-saved-game.md:109`, limits of balance are kept at the move).
- **Why it matters:** a later retune of the embers downward, with no raise of the version, makes the load refuse saves the game itself wrote. The reader then takes over: the manual map run and every earning loop of the player end. Probe: a save with 60 ember minutes loads; after `emberMinutes` is set to 45 the same save is `shape`, and `carriedSave` returns `rescued: true`, `outingEnded: true`, `run: null`, `loops: {}`.
- **Mandated by the plan** ("embers at most 60"), and it is still a defect: the plan carries no change of D-213 or D-386 that would allow it. The executor's concern 1 states the same conflict.
- **Fix:** drop the upper bound and keep "0 while the furnace burns" (an agreement of fields of one document, which D-213 allows); correct the clause of the guideline. The goal of slice 27 also asks for a test that the load refuses "embers over their bound", so that sentence of the plan has to change with it. The other course is a human's change of D-213 and D-386.
- **Evidence:** `reports/review-4-probe.mjs`. Run it from a directory two levels under the worktree root (`.runs/<dir>/probe.mjs`) after `npm run build`, with `node`.

