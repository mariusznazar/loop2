PASS 24fa1dd894bf9f5889118bee6e8f73725702a9b1

Range reviewed: `152fb7732df93d658ff86a6d746de1bdba01a69f..24fa1dd894bf9f5889118bee6e8f73725702a9b1`, 17 files.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **No test sees the room that a cooking's pieces take in an over-full chest.** `src/browser/sim/camp-pick.ts:251-253` (`cookingMaterialsRefusal`), a statement this change altered.
   - Reasoning: the change takes the number of pieces from `madeBy` and passes it to `chestRefusal` as `{ [item]: count }`. Passing `{}` instead changes no test result, so the tests do not hold that the new number arrives there. The making beside it (lines 316-319) and the dressing (284-285) are held.
   - The behaviour is right and is the same as before the change: `madeBy` gives the `portions` of the same row the old code read. The gap was there before the change.
   - It can matter only with a chest above its capacity: every cooking of today's data takes more places than it gives (`cookDish` 3 against 1, `cookPot` 9 against 3, for each of the three dishes), so in a chest within its 60 places the room never refuses a cooking.
   - Evidence: StrykerJS gave the mutant `chestRefusal(store, uses, {})` as survived. The same edit made by hand passed all 108 tests of `places`, `camp-cooking`, `camp-landing`, `waited-things`, `camp-programs`, `camp-cooking-pick` and `cooking-tree` under `tests/sim/`.
   - Possible fix: one case in `tests/sim/camp-cooking-pick.test.mjs` with a chest over its capacity (3 berries and 60 moss, 63 pieces), which has to give the refusal `{ kind: "full" }`.
2. **A comment is left with uneven lines.** `src/browser/view/chronicle-entries.ts:669`: the edited line is 122 characters wide, while the others I measured in the file are at most about 114, and the line after it is short. No tool reports it; only the reader is affected. Wrapping the paragraph again fixes it.

### Outside the task

1. **`isCarcass` no longer needs its `export`.** `src/browser/sim/loot.ts:75`. `chronicle-entries.ts` was its only importer; after the change `git grep isCarcass -- src tests balance` finds it in `loot.ts` alone, lines 69 and 75. `loot.ts` is in `neighbour-files.txt`, so this change was right not to touch it. The word can go once the neighbouring cycle is merged.
2. **D-1314 speaks of a carcass, the code now of any thing of several places.** The task orders the wider rule, and the author's report names it. No loot in today's data other than a carcass takes more than one place, so nothing a player sees differs from D-1314. The first such thing added to the data would need the decision's sentence widened.

## Whether the task is met

- One answer to what an action makes: `src/browser/sim/action-products.ts` holds `madeBy`, and the refusals of a making, a cooking and a dressing in `camp-pick.ts` all read it. `dressing.ts` no longer holds it and re-exports nothing.
- The reason of a lost loot follows the places of the thing (`placesOf(item) > 1`).
- Every animal that leaves a carcass is held to bring its carcass, meat and dried meat, read from the data.
- The fight followed on the screen stands in `src/browser/view/fight-followed.ts`; `clock.ts` went from 458 to 340 lines.
- No neighbour file is touched save the import line of `src/browser/sim/waited-things.ts` and the rows of the new files in the two guideline tables.

## Declined to judge

- `cookingLanded` and `dressingLanded` work out the number of pieces at the landing themselves: the task asks only for the refusals.
- The list of files of the map-run screen in `guidelines/styleguide-browser-view.md` does not name `fight-followed.ts`; it did not name `clock.ts` either.
- `camp-pick.ts:250` (the answer "passed" for a character that cannot cook the dish) and `camp-pick.ts:315` (the refusal for lack of energy) are not held by the tests I ran. The change did not alter either statement; they came into the mutation run because my ranges took whole functions.

**Parts neither checked nor named:** none. The change alters no binding sentence of the foundation.

**Checks the product gives this review:**

- StrykerJS by the reviewer of the whole change, once for the request (D-94, `guidelines/testing.md`, "Mutation testing"): run, see below.
- StrykerJS on code with rules before it is moved, by whoever moves it (D-94): not run by the author, whose report says so. My run covers the moved `madeBy` after the move, and all 9 of its mutants were killed. Nothing is left to fix.
- The proof of a rebuild of the simulation, `sweep` before and after (`.claude/skills/loop2-balance/SKILL.md`): run by the author, not repeated by me, as the handoff says. I read the script `reports/author-sweep.mjs`: it takes every reference program on the seeds 1-500, with the flags the skill gives.
- "Where does this value come from?" for each assertion of the new and changed tests: done by reading. The expected values are written by hand or read from the data under a precondition that they are not empty.
- Deliberate exclusions (D-89): checked by reading; the new tests name the one they make, dishes in `carcass-discovery.test.mjs`.
- Comments against the `Comments` rule of `guidelines/coding.md`: done by reading; Minor 2 is all I found.

## Checks run

All in my own working copy of the head commit, unless said otherwise.

| Check | Exit | Result |
|---|---|---|
| `git status --short`, `git rev-parse HEAD` in the reviewed worktree, at the start and at the end | 0 | clean, `24fa1dd8` both times |
| `git -C .the-way rev-parse HEAD` against the pinned commit | 0 | equal, `05c7b272` |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 | 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | 0 | no file near 800 lines grew by more than 1 |
| `git diff --check <base> <head>` | 0 | nothing |
| `npm ci`, `node scripts/build.mjs` | 0 | built |
| `node --test --test-concurrency=2` on 15 files: `tests/sim/` `action-products`, `carcass-discovery`, `dressing`, `camp-pick`, `camp-cooking-pick`, `camp-dressing`, `camp-landing`, `waited-things`, `import-cycles`, `content-identifiers`; `tests/view/` `chronicle-loot`, `clock`, `fight-clock`, `camp-lines`, `state-store` | 0 | 171 passed, 0 failed |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 passed |
| Prettier `--check` and ESLint on the changed `.ts` and `.mjs` files | 0, 0 | nothing reported |

Manual check: the base's `clock.ts` compared with the new `clock.ts` and `fight-followed.ts`. The code moved word for word; only imports, the header comment and `export` words differ.

**Code broken on purpose, each edit undone after its test:**

| Edit | Test | Result |
|---|---|---|
| `lossReason` asks for the wolf's carcass alone | `chronicle-loot` | the new case fails, as it should |
| `placesOf(item) > 1` to `>= 1` | `chronicle-loot` | 4 cases fail |
| `1 - rate` to `rate` in `heldBackMs` | `fight-clock` | 9 cases fail |
| the bear taken from `BEATEN_ANIMAL` in `item-rows-meat.ts` | `carcass-discovery` | fails: "bear does not bring meat" |
| the pieces of a cooking dropped from the room asked for | 7 files, 108 tests | **all pass** (Minor 1) |
| the "passed" line of `cookingMaterialsRefusal` removed | 5 files, 74 tests | all pass (Declined to judge) |

**Mutation run**, 20 seconds, exit 0:

`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/action-products.ts:14-19,src/browser/sim/camp-pick.ts:246-254,src/browser/sim/camp-pick.ts:315-320" --testFiles "tests/sim/action-products.test.mjs,tests/sim/dressing.test.mjs,tests/sim/camp-pick.test.mjs,tests/sim/camp-cooking-pick.test.mjs"`

It found 4 test files and made 18 mutants: 13 killed, 2 survived, 3 with no test reaching them. `action-products.ts`: 9 of 9 killed. Of the five others, one is in an altered statement (Minor 1) and four in the unaltered lines 250 and 315. Nothing was left out for time.

**Not run:**

- the full gate, `npm test`: held back by the handoff, CI on the request runs it;
- the author's `sweep` proof: held back by the handoff, and no finding turns on it;
- a browser: the handoff says none is needed.

**Checks longer than 15 minutes:** none.

**Reaches beyond the dispatch:** none.

**Working copies:** a worktree at `.runs/review-whole/head`, removed with `git worktree remove` (`--force` given twice, for the submodule in it) and `git worktree prune`. The directory `.runs/review-whole` with my notes and logs is removed too. Nothing remains.

**Unread material:**

- I read 12 decisions whole: D-64, D-94, D-121, D-340, D-425, D-480, D-830, D-1006, D-1026, D-1040, D-1311, D-1314. Of the rest of my selection I read 131 by their binding text and 511 by heading.
- Decisions that bear on the change and stayed unread: none.
- Guideline files not read whole: `guidelines/coding-saved-game.md` and `guidelines/coding-content-data.md`, headers only; the change touches no code of their kinds.

**Searches not found or unclear:** none
