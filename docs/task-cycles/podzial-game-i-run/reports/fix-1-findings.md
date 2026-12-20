# Findings of the review of the whole change (PASS 4b01f04d) to fix — Minor findings inside the task's scope

No blocking findings. Contradiction: no.

M1 — inside the task's scope. `src/browser/sim/game.ts:511`. The comment over `settleCompletion`, edited by
`430bf1a1`, has one line of 144 characters ("one use of the team's resurrection where one is spent, and leaves a full
stock as it is, as `teamAfterFirstCompletion` gives it; the run holds which it was. With no map run, no completion, a
completion of a solved map or a completion settled,") while every other comment line of the file wraps near 100.
Why it matters: `game.ts` is the exemplar of `simulation-module` (D-35), and `guidelines/coding.md`, rule
`### Comments`, says the exemplar's comments are copied with it. Evidence: an awk run over the changed simulation
files found no other comment line above 108 characters. Fix: rewrap the paragraph.

M2 — outside the task's scope (the fix of `types.ts`); the naming of it before the human is the cycle's.

M7 — inside the task's scope. `src/browser/sim/game.ts:266-268`, the comment over `setProgram` rewritten for
*To do* 6: "It differs where its groups and rules, in their order, with their identities, conditions and actions, or
its counters of identities do". `withCopyProgram` (`src/browser/sim/programs.ts:414-417`) compares whole groups with
`sameData`, so a changed name of a rule group also makes the copy differ and resets the streak. D-131 says this in
its words "changing a rule group". The comment's list leaves the name out, so a reader of the definition the task
asked for may take a renamed group for an unchanged copy. Fix: say "its rule groups, whole, and its rules ...", or
name the group's name. The wording comes from the old comment (`git show 2807feea`) and from `withCopyProgram`'s own
docstring, which share the gap.
