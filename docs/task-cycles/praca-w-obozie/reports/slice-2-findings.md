# Findings of the review of slice 2 (range 67c7b423..95b5d16d): blocking

### Important

**1. The load refuses a well-formed camp because its action under way is off the list in the data, with no change of the decision that forbids this.**

- **Place:** `src/browser/sim/saved-game.ts`, `campAction`: `if (!programTakesAction("camp", doing.kind)) refuse();`. The test row that fixes it is "an action of no camp program" in `tests/sim/saved-game-camp.test.mjs`.
- **What is wrong:** `{ kind: "explore" }` or `{ kind: "wander" }` is a well-formed `Action`, and the data hold it. The check compares it with `CAMP_ACTIONS`, a list of the game's data (`src/browser/sim/data/camp-programs.ts`).
  - D-213: the load "loads as it stands a well-formed game state that today's rules and data of the game would not make", and "a further such refusal takes a change of this decision". Its *Verification* lists as a violation "a new refusal of a well-formed game state that the load gains with no change of this decision".
  - D-992, the entry that narrows D-213, covers only "a document with a camp program that holds an action or a condition outside these lists". The action under way is a separate field.
  - `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku": the next such exception needs a change of D-213, "nie osądu autora zmiany". Its list of what the load compares with the data ends with "Niczego innego z danymi gry nie porównuje". `guidelines/testing.md`, "Trust boundaries", says the same.
  - The same file already takes the opposite course for map runs: the comment of `currentActivity` says that whether a pick would start the activity is not compared, since a change of the data "would otherwise refuse a save the game wrote (D-120, D-213)".
- **Why it matters:** if an action is later taken off the camp list, the load refuses a save the game wrote with that action under way, even where no camp program holds it any more. The reader then ends the map run and every earning loop.
- **Evidence:** a probe put `{ action: { kind: "wander" }, minutes: 5, minutesLeft: 2 }` in the camp entry of character 1 of `DOCUMENT`. The load answered `{ ok: false, reason: "shape" }`. The reader's report had `outingEnded: true`, `run` was null, and the earning loop of character 2 was gone.
- **The plan mandates it** ("an action outside the closed list of a camp program"). It is still a defect against a binding entry, the same kind of conflict the orchestrator settled by D-386 for the caps.
- **Ways to fix (a choice for the orchestrator or the human):**
  - (a) Drop the check, keep `action()`, turn the test row into a case that loads as it stands, and have the later slices bear such an action.
  - (b) Keep the check and record the exception first: D-992 (or D-213) names the action under way at the camp, and the sentences of the two guidelines follow.
