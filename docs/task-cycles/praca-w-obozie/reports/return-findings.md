# Findings of the review of the return step (range c0d4f3ed..62283d20): blocking

### Important (blocking)

**1. D-1010 says of a carried game what the code does not do for a saved game state from before the camp.**

- **Place:** `foundations/decisions.md`, D-1010, first binding sentence: "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206), with the satiety and nature energy at the end of that run". Code: `carriedReturn` in `src/browser/sim/carried-save.ts`, its test `!isPlainObject(ownField(game, "camp"))`.
- **Reasoning:** the reader carries documents from version 24 up. One with no camp (every version before this change) gives its characters full satiety and nature energy, a completed run waiting for „Zakończ” included. The comment of `carriedReturn` says so, and point 14 of the task asks for it ("Każda postać zaczyna w obozie z pełną sytością i energią natury"). So the code is right and the new entry lacks the qualification; by WAY-263 a broader restatement in an entry the change writes is Important. It is the first case players meet: every saved game at the release of this change is such a document. An agent that compares the code with D-1010 would "correct" the reader against the task.
- **Evidence:** probe: `DOCUMENT_OF_35` with its run set to `completion: { minute: 212 }`, `death: null`, `body.satiety: 12`, `natureEnergy: 7`, given to `carriedSave`: result `carried`, character 1 at the camp with satiety 100 and energy 100. The entry requires 12 and 7. The decision line on the test in `tests/sim/saved-game-camp.test.mjs` holds only the case of a document with a camp.
- **Fix enough:** a qualification in D-1010, for example that a carried game from before the camp starts every character full, the quotations in the five `decision:` places brought along, and a check for that part (a case in `saved-game-camp.test.mjs`, or the part named unchecked in *Verification*). No change of code.

