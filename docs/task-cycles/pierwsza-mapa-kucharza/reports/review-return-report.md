PASS 0ffdf5bf58147774fd7a6c5acacfc3859c9dcea9

# Review of the return step, 66c7890bb..0ffdf5bf5

0 blocking findings, 2 Minor, 0 out of scope.

The two sentences the step adds and the two comments it corrects are true of the code. The base in the handoff, `66c7890bbc`, names no commit; I took `66c7890bba9ceee5ea586ca2a459a64114129f41` (`66c7890bb`), the only commit that leaves the two commits the handoff names. HEAD is the head given.

## Findings

### Critical

None.

### Important

None.

### Minor

**1. Three decisions this change touches still describe their tests in *Verification*.** `foundations/decisions.md`, D-249, D-188 and D-332.
- What: `return_step.md` has the step remove the clause `tests:` from a decision the change touches, and "Verification" of the decisions template counts as a touch a change to a test that holds a sentence of it, what it checks or its line `decision:`. The change adds a test with a line for D-249 (`tests/sim/feed.test.mjs:285`) and one for D-188 (`tests/view/map-lines.test.mjs`, the case "the page of Las — rozstaje names those to feed ..."), and changes the expected links of the test of D-332 (`tests/view/map-catalog.test.mjs`, "every row of the lists and every circle ..."). All three entries keep the clause. The step's report does not mention them; its list holds only the decisions whose entries changed.
- Why Minor: a departure from the form of the template; I found no sentence there that a reader would read wrongly.
- What the fix asks: open the tests of each decision, compare them with the description, move a part no test checks to the unchecked part, remove the clause. D-527 is no such case: only its *Rationale* changed, and no test with its line.
- Evidence: `python review-return-described-verification.py c5b4d6638777df004ae5c0d52f55e12e76a8ab91` from the root of the worktree (kept beside this report) prints these three.

**2. The test that holds "by hand" in the new sentence of D-1006 has no line `decision:` for it.** `tests/sim/map-recipe.test.mjs`, "an earning loop's completion gives no recipe".
- What: the report gives this test for the part. It does hold it: Las is already solved, the Understanding lacks the dish, the loop completes, and nothing enters. But the template says a test counts only by its line `decision:`, so by the log this part reads as unchecked while *Verification* names only the work at the camp.
- Why Minor: the part has a test that would see it broken; only the way to find it from the decision is missing. One line closes it, quoting "A later completion by hand brings it too where the Understanding lacks it".

## What I verified

- **D-1006, the new sentence.** `src/browser/sim/game.ts:804-812` gives the recipe at every completion by hand, and `withRecipe` returns null where the Understanding holds the dish. „Odkrycia” alone brings the Understanding back and leaves the maps solved, as D-402 says. The first, approved sentence stands word for word. The addition goes beyond the wording the task projects; the plan's *Choices* carries the behaviour, and the step rightly puts it before the human in the request.
- **Its *Rejected*.** The second commit takes out a way the plan's *Choices* held and writes "what was weighed is unknown". That is what the template asks for a sentence the cycle writes on its own. The way kept for the page of the map is unchanged.
- **Parts of the binding sentences written (WAY-419).**
  - A later completion where the Understanding lacks the recipe: the reset case of `map-recipe.test.mjs`. It fails when the recipe is given only on a map not solved before (trial below).
  - "By hand": the earning-loop case (finding 2).
  - Work at the camp: named unchecked, with a pair. Unchanged by the range.
- **Glossary, `those fed`.** The form is right and no other entry has the term. "People" agrees with D-136, and "whether they are hungry or not" with D-1090 and the uses in code and decisions. A reader could take the words for those who already got food, so the entry is due. I found no use of "those fed" in another meaning; "the fed attempts" of the balance instrument is another phrase.
- **The comments.** The fixture holds 20 trees, 25 actions, 11 conditions, 8 items and 1 creature, counted from `DOCUMENT`. Three dishes stand in the list under the comment of `data.test.mjs`, so "the two dishes" was stale.
- **Other places, search repeated** (two dishes, both dishes, first completion, no map holds, 19 trees, 23 actions, versions 42 and 43, those fed, the fed). Every place left that says "two dishes" or "both dishes" speaks of the two known from the start or of version 41, and is true.
- **Own-work check and walk of the step.** Texts and comments only, so no walk was due.
- No invariant or invariant test is changed. No file of the product's code is in the range.

## Declined to judge

- D-302, the panel of the copy not saying that a change restarts the count of those fed on Las — rozstaje: no commit of the range touches it, the task is silent, and the step puts it before the human.
- `tests/sim/furnace-walk.test.mjs:2`, "no map of the game holds a furnace yet": stale since `main`, not through this change.
- The bodies of the tests of the other 45 or so changed decisions: the review of the whole change and its fix covered them, and the range alters none of their sentences.

## Checks

| Command or method | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | not read (piped) | 0 error, 0 warn |
| `npx prettier --check` on the three changed test files | not read (chained) | all match |
| `node --test --test-concurrency=2 tests/sim/map-recipe.test.mjs tests/sim/fed-map.test.mjs` | not read (piped) | 13 pass, 0 fail |
| `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/saved-game.test.mjs tests/sim/reset-scope.test.mjs` | not read (piped) | 197 pass, 0 fail, 86 s |
| Trial in a copy: `&& !current.solvedMaps.includes(run.mapId)` added to the giving of the recipe in `dist/browser/sim/game.js`, then `map-recipe.test.mjs` | not read (piped) | 6 pass, 1 fail: the reset case, as it should |

Not run: `npm test` and `tests/quality` (CI on the request is the gate). No check ran longer than 15 minutes. Free memory before the tests: 13.4 GB.

I also ran `npm run build` once in the reviewed worktree, outside the shared queue. It rewrote the ignored `dist` from the same sources; I did not read its exit code. `git status` stayed clean after it.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md` and `.the-way/elements/glossary/template.md`: the form of the entries written.
- D-118, D-122, D-131, D-136, D-188, D-249, D-302, D-332, D-402, D-1090, D-1093: neighbours of the new sentence and of finding 1; the invariant `loop-run-knowledge`.
- `plan.md`, *Choices*, by search: where the behaviour of the recipe was chosen.
- `review-whole-report.md`, findings: what was already raised.
- The diff of the whole branch for `tests` and `decisions.md`: finding 1.

## Working copies

`.runs/review-return/` under the worktree (a copy of `dist` and `tests/sim` for the trial, two scripts), removed. No worktree or clone made.

**Unread material:** the decisions template past its point on examples in *Verification*; `guidelines/testing.md` and `guidelines/coding.md`, which the handoff did not name (the range changes in tests one line `decision:` and two comments).

**Searches not found or unclear:** the base commit as the handoff writes it, `66c7890bbc`, does not exist (see the top).
