FAIL d85b5b566de2c91da981db0827356bf9a951c9dd

Range f400095e..d85b5b56, the commits of the return step. HEAD is the head of the range; `git status` was clean.

## Critical

none

## Important

### 1. Three decisions say a test holds the tree a carried game gains, and no test does; the pairs that covered it are gone

- **Place:** `foundations/decisions.md`, *Verification* of D-118 ("a tree that follows from a held action entering the Understanding of a carried game"), D-195 ("a tree standing in a carried game whose Understanding held the action it grows") and D-548 ("a tree entering where its verb and target are held").
- **What is wrong:** the three `complies:` examples of this behaviour were removed on the ground that a test holds them. The tests that quote D-118 and D-195 (`tests/sim/completed-understanding.test.mjs:57` and `:77`) call `completedUnderstanding` by itself, on made-up data. No test shows that the carrying calls it: in the carrying tests the trees that enter come from a character's practice or ranks (`tests/sim/carried-save.test.mjs`, "the archetype of a character and the tree of a skill it practised enter the Understanding"), another branch of `understood` in `src/browser/sim/carried-save.ts`.
- **Evidence:** in a copy of the build I replaced the call of `completedUnderstanding` in `carried-save.js` by a plain union of the held actions, conditions and archetypes with those of a new game, so that no tree and no entry follows from the held ones. All of these passed: the seven `tests/sim/carried-*.test.mjs`, `completed-understanding`, `understanding-order`, `reset-scope`, `saved-game`, `discovery`, and in `tests/view/` `page-carried-save`, `page-restore`, `carried-notice`, `page-saved-game`. Every test file that names `carriedSave`, `completedUnderstanding` or the document of version 24 is among them. The probe `reports/review-return-probe.mjs` (argument: the directory with `dist/` and `tests/`) carries a version 24 document with its trees taken out and no practice: the real build gives 12 trees, the changed one gives none. The code of the product is right; what guards it is not there.
- **Why it matters:** this is point 5 of *To do* and row 6 of *Settlements to record*. At the base an agent's comparison with the pairs covered it; now a later change can drop it unseen, and the decision tells the reader that a test would catch it. By WAY-419 this is Important whatever form the entry takes.
- **Fix:** one case in `tests/sim/carried-save.test.mjs` that carries a document holding an action and not its tree, with no practice in it, and expects the tree and that it counts as not seen; or the examples put back in the three entries.
- Contradiction: no

## Minor

### 2. One comment still lists the sentences of a loss without that of a reset

- **Place:** `src/browser/styles.css:218-220`, "A sentence of the page of a loss, above every screen until closed (D-286): the notice of a carried game or the sentence of a saved game state that did not load".
- **What is wrong:** since f400095e the notice of what a reset of a part lost stands in the same block. The step corrected the same list in `src/browser/view/app.ts` and D-286 and missed this one; `page-sentences.tsx` and `page-game-acts.ts` already name all three. `guidelines/coding-browser-module.md:415-419` likewise names, for `page-sentences.tsx`, only the losses "przy przeniesieniu gry".
- **Why it matters:** a reader of either place takes the reset's notice for something drawn elsewhere. No behaviour changes.

## Entries judged against the code

- **D-286**, the new sentence and the relation to D-546: true. `resetPart` in `page-swap-acts.ts` gives the loss the role `carried`, which `standsUntilClosed` keeps; the page test closes it after a change of screen.
- **D-402**, the new sentence: true. `partResetSentence` names the kept program, `partResetLoss` stands apart. Each part of the removed pair has a test that I read.
- **D-96**, practice and time not named: true of `carriedSave`, whose losses hold neither, and it agrees with the ruling in the handoff.
- **D-546**, the exception of an end nobody can read: true. `outingEnd` answers `unreadable`, `closed` gives such a run to no closing, and `heldNames` names what its character does not wear. The new sentence qualifies "gives what can be read of it" without contradiction.
- **The other `tests:` clauses** (D-04, D-169, D-204, D-206, D-207, D-213, D-310, D-399, D-400, D-442, D-514, D-544, D-545, D-547, D-549): I compared each moved part with the tests; for most I read the test, for the rest its title (see Unread material). None but finding 1 lacked its test.
- **D-255 and D-256:** the report's remark is no change of an entry; I did not repeat that reading.
- No invariant test changed. The three test files gained only `decision:` lines, each quoting its sentence word for word (the foundation check passes).

## Declined to judge

- `foundations/decisions.md:14756` writes „Wytwórz — tłuk” in lower case for an action of today: older than this task and untouched by it. (The author's report gives the line as about 14775.)
- D-96 says the notice names every lost thing, while a gone hint, an unknown pace and a pick that leads nowhere go in silence: older than this range, and the range narrows the sentence only for practice and time. Out of scope of this review.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, two `listed` lines (`trip-run-end`, `understanding-order`) to name in the request |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | no error |
| `npm run build` | 0 | |
| `node --test tests/sim/carried-save.test.mjs` | 0 | 38 pass |
| `node --test tests/view/page-carried-save.test.mjs` | 0 | 6 pass |
| `node --test tests/view/page-reset-scope.test.mjs` | 0 | 7 pass |
| the changed build of finding 1, the test files named there | 0 | all pass, which is the finding |

Not run: `npm test`, as the handoff gives. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/return_step.md` and `foundation_step.md`: the rule for removing a part of a pair.
- `src/browser/sim/` `carried-save.ts`, `carried-outings.ts`, `closed-outings.ts`, `kept-copy.ts` and `src/browser/view/` `page-swap-acts.ts`, `page-sentences.tsx`, `previous-save-lines.ts`, `carried-notice.ts`: to compare the entries with the code.
- The tests of the carrying, the reset, the restore and the gone parts: to check the `tests:` clauses.
- A search of `foundations/`, `guidelines/`, the skills and `src/` for other places that state what changed.

## Working copies

One, `mut` in the session scratchpad (`dist`, `tests`, `src`, `package.json` and a junction to `node_modules`); removed, the junction first. The probe stays in `reports/`.

## Unread material

- Every entry judged was read whole. `guidelines/testing.md`: lines 1-190 of it, the rest by a search.
- Tests of the gone parts in `tests/view/`, of the carried trees, of the former names and of the account routes: titles, not bodies.

## Searches not found or unclear

- The handoff names no directory for working copies; I used the session scratchpad.

## Review of the fix, d85b5b56..c1172ff4

PASS c1172ff4c58899479b2c4dea3fee386aeaa83153. Finding 1 fixed, finding 2 fixed, no new finding. Details and checks: `review-return-fix-report.md`. The first line of this file stays the result for d85b5b56.
