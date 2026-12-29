# Findings of the review of the whole change (range 76717179d..751a24f61), in the reviewer's words

## Critical

None.

## Important (blocking)

### I1. The test of an older version misses a breakage the old test caught: places of a repeated part of the game are never taken out

- **Place:** `tests/sim/carried-fields-fixture.mjs`, `firstHeld` and its use in `checkFieldsOfVersion` (`later.filter(firstHeld(document, held))`), commit cd1e5e220. No plan, so no slice.
- **What is wrong:** once a field has changed the outcome in one document, its places in a later document are dropped wholly, not even grouped, where the same part of the game (`team`, `loops`, `camp`, `programs`, `understanding`) stood with equal text in an earlier document. The reader does not read the parts apart: `teamBesideOutings`, `readOutings`, `heldByOuting` and `closed` (`carried-closing.ts`) read the team against the run and the loops, and what they do depends on whether the run goes on, ended in a death or was completed. In the full documents the `team` of "a run that ended in a death, its copy's program deleted" equals the one of "a run going on with unsaved changes of its copy and a loop", and the `team` of the unsettled completion equals the one of the settled one. So for an older version a death is not read with a place of the team missing when that field already changed the outcome in an earlier document; the same holds for the unsettled completion.
- **Evidence:** `reports/review-probe.mjs`, breakage `death-reads-missing-generation`: in version 33 alone the reader throws where the character of a run that ended in a death has no `generation`. `carried-fields-33` before the change: DETECTED (exit 1, 35 s). After: NOT DETECTED (exit 0, 11 s).
- **Why it matters:** the task's hard condition is the same detected breakages, and "a breakage which the test of one older version catches today is still caught by the test of that version". This is a plausible fault of the reader, on a trust boundary where a throw keeps the player out of the game. The sweep and the full walk do not see it, since they read the current version. The author's list has no breakage that depends on two parts of the game.
- **Also untrue because of it:** `guidelines/testing.md` says the remaining places are taken out many at a time; those of a repeated part are not taken out. The author's report does not name this saving either.
- **Cost of a fix, measured:** with the filter removed the file of version 33 passes in 11.8 s against 10.6 s here, and the breakage is DETECTED with the name `game.team.characters.*.generation`. Add this breakage to the list the request shows.

### I2. `AGENTS.md` is changed, and nothing I can read shows the human's own "yes" that the task requires

- **Place:** `AGENTS.md`, paragraph "Every test of this repository runs with `npm test`", commit 751a24f61.
- **What is wrong:** *To do* item 3 and question 6 (answer b) say `AGENTS.md` stays unchanged, the request reports the gap, and the added sentence enters only after Mariusz's "yes". The only trace of that "yes" is the handoff, which says it came through the advisor session. That is a message of an agent about consent, not the consent. The author declined the same edit for that reason. The file instructs every agent, so the condition is not a formality. I do not say the consent was not given: I could not verify it.
- **What resolves it:** either Mariusz confirms the sentence himself (in the session or on the request) before the merge, or the commit is taken out and the request reports the gap, as answer b gives. No change of code is needed.
- **The sentence itself:** it agrees with D-77 and D-413; see M2 for its wording.

## Minor (within the task)

### M1. Two absences taken out together can hide each other

- **Place:** `tests/sim/carried-reading.mjs`, `carriesWithoutEach` / `oneOfEachHolder`.
- **What is wrong:** one carrying takes out one place of every holder of the same depth, so the same field of several characters goes at once. A place that was looked at is then done with, although the reader may have taken another branch because the other place was missing too. "Looked at" does not show "would not throw alone".
- **Evidence:** `reports/review-probe.mjs`, `one-of-two-missing`: version 33 throws where exactly one of the characters after the first lacks its `generation`. Before: DETECTED (2 s). After: NOT DETECTED (11 s).
- **Grade:** Minor, since the fault is contrived, and the task names this weak point of groups and accepts groups. Measured against the hard condition it is still a loss, so either close it or name it in the request.
- **Cost of a fix, measured:** never taking two places of one field in one carrying (`nameOf` checked in `oneOfEachHolder`), together with the fix of I1, passes in 17.8 s here against 10.6 s and detects both breakages. Every later place alone, 7278 of them, takes 33.8 s here.

### M2. The new sentence of `AGENTS.md` forbids more than D-77 does

- **Place:** `AGENTS.md`, "on your own computer run only single test files".
- D-77 says that no full run on one's own computer is *required*; the sentence forbids it, and one part (`npm test -- --part 1`) with it. The section on the merge further down still says "Before a merge, run every test of this repository with its one command". The two can be read together only through the added sentence. "no full run on your own computer is needed" would match the decision and `README.md`.

### M3. The comment on what one document's walk rests on claims more than the code asserts

- **Place:** `tests/sim/carried-fields-fixture.mjs`, comment "One place that changes the outcome settles its field; the others can only make it throw", and the doc of `carriesWithoutEach`, "a place the reader still looked at is done with".
- Neither says that dropped places (I1) and masked ones (M1) are not checked. State the limit that remains after the fix.

