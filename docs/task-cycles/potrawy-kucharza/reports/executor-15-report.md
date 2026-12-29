# Executor-15 report — Slice 15: a camp program holds the cooking and the condition

**Status:** done with concerns

**Commit:** `e736682f19c0c20e589128c1a2b7f23ddfec1060` on `task/potrawy-kucharza`, message `feat: :sparkles: let a camp program hold the cooking and the dish condition`. Base: `a831153fd`.

## Files changed

`git show --stat` of the commit: 7 files, 334 insertions, 3 deletions.

- `src/browser/sim/data/camp-programs.ts`: +9. Adds `cookDish` and `cookPot` as the last two entries of `CAMP_ACTIONS` (after `craft`), each with a description naming the campfire („ognisku w obozie”) and the chest („skrzynki”); adds `dishBelow: {}` to `CAMP_CONDITIONS`.
- `src/browser/sim/camp-pick.ts`: +46. New `cooksAt` and `cookingRefusalAt`; `refusalOf` dispatches `cookDish`/`cookPot` to them; `CampPickReads` gains `dishMinutes`; `campPickReads` reads `dishBelow` values into it.
- `src/browser/sim/camp-minutes.ts`: +5/-1. `SeenByPick` gains `dishMinutes` (count of dish-minute reads above the camp dish's minutes), compared in `sameSeen`, so the pick looks again when the dish minutes cross a number the program reads.
- `tests/sim/camp-cooking-pick.test.mjs`: new, 237 lines, 11 tests (written first; see the failing run below).
- `tests/sim/camp-pick.test.mjs`: +2. The reads test now expects `dishMinutes: []`.
- `tests/sim/camp-programs.test.mjs`: +25. New test for the closed list order (`craft`, `cookDish`, `cookPot` last), the descriptions naming the chest and the campfire, `programTakesCondition("camp", "dishBelow")` and the group label `Ciało`.
- `tests/sim/saved-game-fixture.mjs`: the camp program of the current document (id 5) gets rules 4 (`dishBelow` 30 → `cookDish` berry soup) and 5 (`dishBelow` 30 → `cookPot` berry soup); `nextRuleId` 4 → 6. This is the slice-12 binding.

## Checks run (exit codes as printed)

1. Test first, before the implementation: `node --test --test-concurrency=2 tests/sim/camp-cooking-pick.test.mjs` after `npm run build` (exit 0). Result: **exit 1**, 9 of 11 failing for the expected reasons (no cooking start, fire not named, reads missing `dishMinutes`, pot not passed over). Two passed before the change: "a character that cannot cook passes the cooking over" (a guard) and "`dishBelow` below a number reads the dish of the camp" (existing behaviour). Log: `a directory under the author's home`.
2. `npm run build`: **exit 0** (final run, after all edits).
3. Focused list, after the change: `node --test --test-concurrency=2 tests/sim/camp-cooking-pick.test.mjs tests/sim/camp-programs.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/camp-data.test.mjs tests/sim/camp-pick.test.mjs tests/sim/camp-minutes.test.mjs tests/sim/camp-energy.test.mjs tests/sim/camp-lantern.test.mjs tests/sim/reset-scope.test.mjs`: **exit 0**, 113 of 113 pass.
4. Saved-game suite: `node --test --test-concurrency=2` over `tests/sim/saved-game*.test.mjs`, `tests/sim/carried-*.test.mjs` and `tests/sim/*save*.test.mjs`: **exit 0**, 476 of 476 pass, duration 1099 s (about 18 min, under the 30-minute limit). It ran with 2 processes directly, not through `heavy.py`; see concerns.
5. `npx prettier --check` on the changed files: **exit 1** first (two files flagged), then `npx prettier --write` on those two files (exit 0), then `npx prettier --check`: **exit 0**.
6. `npx eslint` on the changed files: **exit 0**.
7. `python -B .the-way/elements/common/foundation_check.py`: **exit 0**, "0 errors", before the commit (with `git add -N`) and again after the commit.
8. Size rules: `node tests/quality/eslint-size-rules.mjs`: **exit 0**, "0 functions and files over a threshold in 1169 files".

Not run: the full gate `npm test` (CI's); `tests/quality` and `check_instructions.py` (not in the slice's checks); StrykerJS mutation run (the reviewer's); the browser walk (see below).

## Own-work check

- Requirement: the fire of the camp is asked before the pieces. Check: test "a cooking asks for a burning campfire ... before any piece" with an empty chest and no fire. Result: `FIRE(false)`, as required.
- Requirement: hunger is no reason to refuse a cooking. Check: hungry character, fire and pieces present → start at 15 and 25 minutes. Result: as required.
- Requirement: the pieces come from the chest above what the player leaves. Check: leave 1 of 3 berries → `LEAVE("berry")`; 2 berries with no leave → `MISSING("berry")`. Result: as required.
- Requirement: a non-cook and a cook without the big pot pass the rule over. Check: rule order with the next rule. Result: as required.
- Mutation thinking (no tool): a removed fire check, a pot taken without the branch, or a pot's three portions counted as one would each fail a test above.

## Walk (walkthrough.md)

**Not performed in the browser.** I did not start `npm run local`, did not compose a game state (a met cook, the cooking discovered, the big-pot branch bought, a lit camp fire with berries in the chest) and did not open the program editor. No cases were checked in the running product, so no case has a verdict from the running product. The pick is covered by the focused tests above, which call the real built module. Cases the walk would still need, all in the running product: the two actions and „Działanie potrawy” appear after „Wytwórz” in the camp program's editor, and the two descriptions read as written in `src/browser/sim/data/camp-programs.ts`. The later behaviour (a cooking that lands, a dish eaten at camp) belongs to Slice 16, and the greying of „Ugotuj garnek” in the team pick belongs to Slice 21. The orchestrator should decide whether this walk is run before the merge.

## Reaches beyond the dispatch

- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `common.md`, `guidelines/coding.md`, `guidelines/testing.md`.
- Read in part: `task.md` lines 38–51; `.claude/skills/loop2-play/SKILL.md` lines 31–115 (Start the game, Operate the game with Playwright CLI).
- Read in part (code, for the change): `src/browser/sim/cooking.ts`, `program.ts` (cooking and `dishBelow` lines), `skills.ts` (`branchActionAvailable`), `understanding.ts` (`actionInRepertoire`), `data/archetypes.ts` (cook predispositions), `tests/sim/camp-fixture.mjs`, `tests/sim/camp-pick.test.mjs` (helpers and the reads test), `tests/sim/cooking-start.test.mjs` and `cooking-tree.test.mjs` (helpers and piece counts).

## Unread material

- `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`: named by the handoff's Read list, not read. Consequence: the conventions of the data file and the simulation module were followed from the existing files, not from those guidelines.
- Foundation entries D-126 (`foundations/decisions.md:9867-9893`), D-1004, D-992 (`:10057-10076`), D-560, D-1008, D-376 and D-196, and the invariant `program-closed-lists` (`foundations/invariants.md:364-373`): not read as entries. D-992 was seen only through the existing test's quotation.
- `.claude/skills/loop2-play/SKILL.md` lines 391–465 (Compose a game state) and 756–772 (End the check): not read.
- `tests/sim/program-closed-lists.test.mjs`: named in the Change list; not read in full and not changed (see the choices below).

## Other places that state what changed

Searches performed:
- `CAMP_ACTIONS`, `CAMP_CONDITIONS`, `dishBelow`, `cookDish`, `cookPot` across `src` and `tests`: found the users listed under Files changed, and `tests/sim/camp-lantern.test.mjs` (reads `CAMP_ACTIONS` keys and the lantern description; passes).
- `foundations/decisions.md` D-992 (line range above): **named, not changed.** It states the closed list as "eat, light, flint, lantern, feed, and craft" and no cooking. Foundation entries are written only through the-way skills, so this is for the orchestrator to route.
- `tests/sim/camp-programs.test.mjs`, the test that quotes D-992 ("holds only the actions ... and „Wytwórz”"): **not changed.** The quote is of the decision as recorded; the test still passes because it checks a subset of the list.
- Prose search (`rg -U` over the tracked files for the old camp action list as words): **not run.** See "Searches not found or unclear".

## Defects left uncorrected

None found in the code I read.

## Searches not found or unclear

- A prose search for the old camp action list across the repository (as section 1 asks) was not run; only the places above were found.
- The reachable refusal of a full chest (`{ kind: "full" }`, `cookingRefusalAt`): with the chest held within `BALANCE.chestCapacity` (60) the sum `pieceCount - need.count + portions` never exceeds the capacity, because the pieces taken are at least the portions. So this branch cannot be reached by any chest the game can hold. I kept it because the slice's Goal names the room check "as for Wytwórz", and no test exercises it. The orchestrator should decide whether to keep it as a guard or drop it.

## Choices made

- **Who may cook:** `cooksAt` takes the archetype id `"cook"`, not the predispositions. Rejected: checking the `cooking` predisposition through `ARCHETYPES[...].predispositions`, which fails to type-check because the predispositions' type is a narrow union of the archetypes' lists. Cost if wrong: a future archetype with the cooking skill would be passed over until it is added here. The real pick already gets the cut from `campProgramFor` (repertoire), so only direct calls of `campPick` depend on this.
- **The big pot:** `branchActionAvailable(skills, "cookPot")` checks the bought branch. Cost if wrong: none seen.
- **Reads:** `dishMinutes` starts empty (no read), and only `dishBelow` values are added. Rejected: a base read of `[1]` as the campfire has, since no minute of the dish is read by the pick otherwise. Cost if wrong: a pick that waits for a dish crossing 1 would be needed only when the program reads it, which the base read does not change.
- **Closed-list assertion placement:** added to `tests/sim/camp-programs.test.mjs` rather than `tests/sim/program-closed-lists.test.mjs`, the file the Change list names. The latter is unchanged. The new assertions sit next to the existing camp action test.
- **Descriptions:** Polish wording chosen to name „ognisku” (campfire) and „skrzynki” (chest), as the Goal asks; no UI check of them was made (walk not run).

## Concerns for the orchestrator

1. The walk is not run (see above). The browser check of the closed lists and the descriptions is open.
2. The saved-game suite (about 18 minutes) ran directly with 2 processes, not through the shared `heavy.py` queue that `common.md` names for larger packages. It did not run in parallel with anything else of mine.
3. An existing behaviour, not changed: in `campPick`, when the character is hungry, any stop is replaced by the hunger stop (`if (hungry) return hungerOf(...)`). So a cooking stopped by a dead fire, while hungry, is reported as hunger, not as fire. The start is unaffected (hunger does not refuse a cooking, as the Goal requires). Craft behaves the same way today.
4. The full-chest refusal of a cooking is unreachable with a valid chest (see Searches).
5. D-992 in `foundations/decisions.md` now understates the camp's closed list (no cooking). Needs an entry written through the-way skills.

## Working copies

None made. Nothing removed.

## Mistake to report

One edit went to the main checkout path `src/browser/sim/camp-pick.ts` by mistake (adding a `dishMinutes` line to the type). I removed that line at once with a second edit on the same path. `git status`/`git diff` on that path show no change now, and I changed nothing else in the main checkout. All later edits and the commit were made in the worktree.
