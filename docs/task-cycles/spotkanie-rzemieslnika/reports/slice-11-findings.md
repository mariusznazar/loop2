# Findings of the review of slice 11 to fix (review range 42297522..64fd4a13)

## Important (blocking)

### 1. The foundation check fails on the new test file, so the full gate fails

- **Place:** `tests/sim/saved-game-archetypes.test.mjs:53` and `:75`.
- **What is wrong:** two `decision: D-213` lines quote text the check does not admit.
  - Line 53 starts in the middle of a sentence ("it loads as it stands a well-formed…").
  - Line 75 quotes the *Rationale* of D-213 ("The agreement of fields of one document reads no game data, so…"), which is no binding sentence.
- **Why it matters:** `foundation_check.py` is a check of this slice's plan and a stage of `npm test`; it exits 1 at the head, so the gate cannot pass.
- **Evidence:** `python -B .the-way/elements/common/foundation_check.py`, at the head, in the task's worktree and in a clean worktree:
  ```
  tests/sim/saved-game-archetypes.test.mjs:53: the quotation does not begin a sentence of `D-213`
  tests/sim/saved-game-archetypes.test.mjs:75: the quotation stands in no binding sentence of `D-213`
  2 errors        (exit 1)
  ```
  At the base 42297522: `0 errors`, exit 0.
- **The author's report says exit 0.** Its log `.runs/executor-11/foundation.txt` does say `0 errors`. The check reads only the files git tracks (`git ls-files`, foundation_check.py:1116), so the likely cause is that it ran before the new file was added to git. The claim is not true of the commit.
- **A way to fix it:** at line 53 quote the sentence from its start ("The load refuses a document only where it is badly formed — … trimming and repairing nothing", as line 92 does). At line 75 quote the binding sentence "The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused". Run the check after the file is tracked.
- Contradiction: no

### 2. No test protects the refusal of an Understanding with no archetype; the test named for it passes for another reason

- **Place:** `tests/sim/saved-game-archetypes.test.mjs:35-49`; the code it stands for is `src/browser/sim/saved-game.ts:1690`, `known.archetypes.length === 0`.
- **What is wrong:** both cases of the test hold a character (`documentWith([], "elementalMage")` and `documentWith([], "craftsman")`). With an empty list that character's archetype is not in the Understanding, so the other new check, `archetypeOf` in `team`, already refuses the document as `shape`. The empty-list check never decides the result.
- **Why it matters:** the empty-list check is the first half of this slice's goal (To do, point 11; Q15 c; settlement 20), at a trust boundary. The only document it alone refuses is one with an empty team, which is the very case of the reason given: a player who can create no character. Someone can delete the check and every test stays green, and that player is then stuck.
- **Evidence:** in a separate worktree I removed ` || known.archetypes.length === 0`, rebuilt and ran the slice's five test files. All passed: archetypes 6/6, saved-game 79/79, previous-programs 39/39, pieces 25/25, spells 16/16. The probe below then gave:

  | Document: a new game, no character | Head | Check removed |
  |---|---|---|
  | `archetypes: []` | `shape` | **loaded** |
  | `archetypes: ["craftsman"]` | loaded | loaded |

  Core of the probe, run against `dist/` after `npm run build`:
  ```js
  const d = savedGame(withSaveTime(newGame(), 1700000000000)); // team.characters is []
  d.game.understanding.archetypes = [];
  loadSavedGame(d); // head: { ok: false, reason: "shape" }
  ```
- **A way to fix it:** add the case of an empty team with an empty list, refused as `shape`, and beside it the empty team with `["craftsman"]`, which loads. See the first fail with the check removed.
- Contradiction: no

