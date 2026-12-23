PASS

# Review of the revised spec — Własny mag i wilk

Compared: `spec.md` with `spec-reviewed.md`, against `reports/spec-findings.md`, at fe5dce56.

## The earlier findings

1. **The permanent test rests on requirements the foundation does not hold — resolved.** The size bounds and the rule that a worn item hides the starting clothes of its gear place have left the permanent test of phase 1. The bounds are measured once for every variant. The hiding rule is checked on the kaftan's frames by the agent that did not draw, and its permanent case comes in phase 2 with the decision that then holds the rule; *Foundation entries* names that rule in the decision.
2. **The numbering of corrected versions — resolved.** The number names the style for good, a correction takes a letter (`1b`, `1b-kaftan`), and a new label is due only once the variants have been shown to the human. The reader's pattern takes these labels. I ran the page's comparison on them: `1`, `1-kaftan`, `1b`, `1b-kaftan`, `1c`, `2`, `2-kaftan`, the order the spec gives.
3. **How a part is placed — resolved.** Each of the six parts has a named point it is placed by. The recipe places the torso alone and the other parts hang on its points, so an arm's place has one source and a wrong point shows in the sheets. "Misplaced" is defined. The hand points, which no sheet shows, are given by the joining, tested on a small figure and looked at by the reviewing agent.

## What the revision broke besides

Nothing found. Decisions 2, 3, 5 and 8 agree with each other on the placing, the shift and the refusals.

## For the orchestrator, no findings

- The limit of 2 pixels for a shift is the designer's own number and stands only in this spec. The test of that refusal should use a shift far over the limit, not 3 pixels, so that it does not fix a number the foundation does not hold (D-82).
- The torso's base point and the rule that the other parts hang on the torso's points are new. They belong in what is compared with the other cycle's commit before any file of the parts is committed.

## Reaches beyond the dispatch

None. No test gate and no browser was run, and no working copy was made.

**Unread material:** none

**Searches not found or unclear:** none
