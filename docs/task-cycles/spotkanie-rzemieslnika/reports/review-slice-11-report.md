FAIL 64fd4a13f39184fb57ca32bf2c48c33bda83cf1f

Range 42297522..64fd4a13, slice 11. The code of the load does what the slice asks; two blocking findings stand in the new test file, `tests/sim/saved-game-archetypes.test.mjs`.

## Critical

None.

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

## Minor

1. **The version 25 document of the programs reader has a shape the game does not write.** `tests/sim/previous-programs.test.mjs:398-405` gives `knowledgeSeen` a sixth key, `archetypes: 1`. The game holds exactly five counts (`KnowledgeSeen`, `src/browser/sim/types.ts:297`; `KNOWLEDGE_KEYS` in `saved-game.ts`; D-531), and the load refuses a sixth. The reader ignores the key, so no result is wrong, but the table misstates the current version. Remove the key.
2. **D-206 is cited where it is not the rule tested.** `tests/sim/saved-game-archetypes.test.mjs:38`, `:76` and `:90` quote "A saved game state whose character names an archetype missing from the data is also discarded whole" over cases whose archetypes the data hold, or where the Understanding, not the character, names the missing one. The sentence fits only the fifth test.
3. **Cases that already stood.** The archetype named twice and the one missing from the data in the Understanding stand in `tests/sim/saved-game.test.mjs:3526-3529`, the character's missing archetype at `:2801`, and the small document of version 24 in `DOCUMENT_OF_VERSION` of the same file. The plan asked for some of these again; they bring no new proof.
4. **Stale comment and list, left from slice 10.** `tests/sim/saved-game.test.mjs:2572-2576` says "24 is the current version" and its list of other versions ends at 23. Version 24 is covered by `DOCUMENT_OF_VERSION`, so nothing is unprotected. The file is not in this slice's *Change* list.
5. **Line wrapping.** `guidelines/coding-saved-game.md:98` is left far longer than the lines around it.

## Out of scope

None.

## What was checked and holds

- **Against the task:** the load refuses an empty list, a character whose archetype the Understanding lacks (both directions), an archetype named twice and one missing from the data. It loads the craftsman alone and a list that does not start with the mage. It asks only whether the list is empty, not whether it holds a new game's.
- **Crafted input at the boundary:** `understanding.archetypes` as `null`, a string, `{length:1}`, `{}`, a list with a hole, `["__proto__"]`, `["toString"]`, `[0]`, `[ ["craftsman"] ]` — each `shape`, no throw. `archetypeId` as `null`, `0`, a list, `{toString:1}` — `shape`; `"__proto__"` and `""` — `archetype`, the order D-213 gives. No throw anywhere.
- **The agreement check is protected:** with `if (!known.includes(archetype)) refuse()` removed, the third test of the new file fails, and only that one.
- **D-386:** the game itself makes no state the new checks refuse: a new game's Understanding holds the mage, and `createCharacter` makes only a mage today.
- **D-213, the guideline and the comments** above `game`, `team` and `loadSavedGame` say what the code does. The other places that state the exception were searched again by its words; `guidelines/testing.md:188` names it without listing cases and stays true.
- **Version literals:** the changed expectations 24 → 25 have their source in slice 10's raise of the version. No changed test is weakened.
- **No code made for a test, no reserved choice, no screenshot in the range.** No file of `tests/invariants/` changed.
- **The author's own-work check** names the right requirement, but its check would not catch the first half of it unmet (finding 2).
- **No walk of the product:** the author's reason agrees with the change; a refused save shows the same sentence.

## Declined to judge

- `run.figure` holding an archetype the Understanding lacks, which the author's report offers to refuse later: outside this slice. A warning for whoever takes it up: a figure not yet met is an ordinary game state, so refusing it would refuse saves the game writes (D-386).
- `discovery.archetypes` not compared with the Understanding: none of the other lists of a discovery is, and the task does not ask for it.
- `createCharacter` refusing an unknown archetype: To do, point 11, but not in this slice's section.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — **exit 1 at the head**, exit 0 at the base.
- `npm run build`, then `node --test` on each of the slice's five test files, in the worktree of the head — exit 0 each: 6, 79, 39, 25 and 16 passed. I ran them this way and not as `npm test -- <file>`, which does the same build and then runs the one file.
- The same five files with each of the two new checks removed in turn — results in finding 2 and above.
- `node --test` on every test file of `tests/sim/` and `tests/view/` that names the saved game or `page-setup` — exit 0, 1018 passed.
- `npx eslint` on `saved-game.ts` and the new test file — exit 0. `npx prettier --check` on the changed `.ts` and `.mjs` files — exit 0.
- Not run: the full gate and a `progression` measurement, as the handoff forbids. The full gate would stop at finding 1.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md`, whole — changed by the slice and the guideline of the kind.
- `tests/sim/saved-game.test.mjs`, `tests/sim/understanding-fixture.mjs`, `src/browser/sim/types.ts`, `src/browser/sim/knowledge-seen.ts` and `createCharacter` in `src/browser/sim/game.ts`, passages — to see what already covers the new refusals and what states the game makes.
- `.the-way/elements/common/foundation_check.py`, passages — how it judges a quotation and which files it reads.
- `.runs/executor-11/foundation.txt` and `first-run.txt` — to compare the author's claims.

## Working copies

- `.runs/review-slice-11/` held a worktree of the head (`wt`), the probe and the outputs. All of it was removed; the core of the probe stands in finding 2.

## Unread material

- `guidelines/testing.md`: not read whole. The output was cut, so its middle — part of the section on levels and the rules up to line 94, some rules after the table of permissions, and the ends of long table rows on the account server and deployment — was not read. The rules on expected values, changing a test, behaviour and the trust boundary of the saved game were read.

## Searches not found or unclear

none
