# Findings for the fix — Minor findings of the review of the whole change (PASS 558ce62c2)

In the reviewer's words.

## Minor

1. `foundations/decisions.md`, D-213, *Verification*: the sentence „No invariant and no test checks the exemplar, … the agreement of fields of one document, …” does not fit the new binding paragraph of the same entry. The agreement of a creature's reaction with its action is held by tests: `tests/sim/saved-game-fight.test.mjs`, "a reaction loads after every action the data of a creature or of a branch name" (cites that very sentence by `decision:`) and the refusals "a reaction to „Rzuć”" and "a reaction to „Podmuch”". A reader of the entry takes the part for unchecked. The sentence was already too broad at the base, where the same file refused disagreeing rounds, and nothing in the code is wrong, so Minor. Slice: none. Within the task.
2. `src/browser/sim/data/creatures.ts:48`, `strikesBackAt: CreatureDefence["against"]`: the comment says the list holds "those of `against`", but the type takes any action a creature can defend against. A later row that names in `strikesBackAt` an action missing from its `against` compiles and silently never strikes back, since `defenceAgainst` (`src/browser/sim/combat.ts:514`) returns no defence for it. Today's one row is right. A check of the subset in `tests/sim/data.test.mjs` would show it. Slice: none. Within the task.

