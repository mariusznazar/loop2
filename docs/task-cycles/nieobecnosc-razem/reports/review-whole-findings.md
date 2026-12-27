# Findings of the review of the whole change (306f1e11), in the reviewer's words

## Blocking

**I1. `catch-up-state` now claims more than the code does: it is false while a manual map run goes on.** `foundations/invariants.md`, entry `catch-up-state` (line 1180). Blocking, within the task (item 6 of *To do*, *Decisions in play*). It comes from no slice.

- What is wrong: the entry says that "every character, the chest and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes". The open game also passes the manual map run; the catch-up leaves it paused (D-212, and the comment of `catchUp` in `src/browser/sim/loop.ts`). So the character in the manual map run differs. A character in an earning loop differs too, where the manual map run ends in a death or a completion that reaches the resurrection or the chest.
- Evidence: `reports/review-probe.mjs`, probe 2, output in `reports/review-probe.txt`. One use is left, character 1 is in a loop, character 2 is in a manual map run, 300 minutes pass. Open game: character 1 has generation 2 and its loop is gone. Catch-up: character 1 has generation 1 and its loop goes on.
- Why it matters: the former text left this case out for characters in loops, since it spoke only of a character "whose team's chest and resurrection no other character's map run reaches". The change drops the qualification with no replacement, so the entry is broader than the code (WAY-263, WAY-364). *Violated* says `no`. An agent that takes the entry at its word would make the catch-up pass the manual map run, which D-212 rejects. The *Rationale* of D-212 itself weighs `catch-up-state` against the pause of the manual map run.
- The sentence is the one the task quotes from the definition of the project, less the words about the camp. The defect is therefore mandated by the task, and the author copied it faithfully. The correction changes accepted words, so the request should name it for the human.
- The smallest correction: end the sentence with a condition such as "…over the same game minutes with no manual map run going on". The code and the tests need no change; the tests of the invariant already hold states with no manual map run.

## Minor, within the task

**M1. The table "An ordinary reading of the open game" does not name its starting state.** `reports/author-report.md`, section "Measurements for the request". Within the task (item 4 of *To do* and the third acceptance criterion).
The report describes one starting state for all tables, with "all 3 uses of the resurrection left". `measure.mjs` in the mode `reading` calls `start(n, true)`, the state whose uses never run out, as for the table of 12 endless loops. The comparison before and after stays fair, since both sides use the same state. The request should say which state the table uses.

