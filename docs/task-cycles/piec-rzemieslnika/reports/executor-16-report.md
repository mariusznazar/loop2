# Executor report: slice 16, „Przekucie” and „Przekuj — miecz”

**Status:** done with concerns (17 view tests fail on the slice's base and after it, the same ones)

## Commits and files

- `5731a271` feat: turn a worn sword back into ore with „Przekucie” and „Przekuj — miecz”

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/branches-of-furnace.ts` | 9 | 0 |
| `src/browser/sim/furnace.ts` | 103 | 7 |
| `src/browser/sim/landing.ts` | 5 | 0 |
| `src/browser/sim/program.ts` | 5 | 9 |
| `src/browser/sim/rule-faults.ts` | 8 | 2 |
| `src/browser/sim/run.ts` | 1 | 0 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/reforge.test.mjs` | 210 | 0 |
| `tests/sim/tiers.test.mjs` | 1 | 0 |

## Adaptations of the plan

- `src/browser/sim/run.ts` is outside *Change*: `startActivity` needed `case "reforge"`, else the work lasted the waiting minute and not 20.
- `tests/sim/former-names.test.mjs` is outside *Change*: the new branch id `reforging` goes into its register (`coding-content-data.md`).
- `tests/sim/data.test.mjs` and `tests/sim/content-identifiers.test.mjs` are in *Change* and needed no edit; both pass.
- `furnaceWorkRefusal` now takes the unshortened minutes, the action kind and the item, and shortens them itself. The making of the sword and „Przekuj” share it. The first shape (a helper in `program.ts`) put `program.ts` at 812 counted lines against 800 (size test, exit 1); moving the shortening to `furnace.ts` leaves `program.ts` shorter than on the base. No separate move commit.

## Checks (final code)

| Command | Exit |
|---|---|
| `npm test -- tests/sim/reforge.test.mjs`, before the code (test first) | 1 (10 of 11 failed on assertions, such as „nie ma tu pieca” in place of the expected reason) |
| `npm test -- tests/sim/reforge.test.mjs` | 0 (11 of 11) |
| `npm run build`, then `node --test tests/sim/*.test.mjs` (holds `tiers`, `content-identifiers`, `extracted-here`, `data`) | 0 (3189 of 3189) |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `npx eslint` on the changed source and test files | 0 |

- `foundation_check.py` failed once (exit 1): two `decision:` quotations of D-995 in the new test did not begin a sentence. Fixed.
- `tests/view` and `tests/balance` ran together with `tests/sim` before the move of the shortening into `furnace.ts`: 7790 of 7807 passed. All 17 failures are in eight files of `tests/view`: `action-coverage`, `doing-movements`, `fight-coverage`, `held-things`, `program-editor`, `rule-pick-view`, `rule-picks`, `weapon-hand`. Those eight files run on the base `090dd229` in a working copy fail in the same 17 tests (lists of failing names identical), so they are not this slice's fault. `tests/view` and `tests/balance` were not rerun after that move.
- The first base run failed whole files for lack of a build (no `node_modules` in the copy); it was rerun with a junction to the worktree's `node_modules`.
- Not run: `npm test` as a whole, `tests/quality` beyond the size test.

## Own-work check

Requirement most likely unmet: the room for the ore is counted after the sword has left the backpack. Test „the room for the ore is counted with the sword gone from the backpack” holds both sides of the boundary (2 free after the sword leaves: refused with „2 z 3”; 3 free: done). Passes.

## Walk through the product

None: the slice alters no behaviour a user can reach in the running product, since no map of the game data holds a furnace, so the tree „Praca przy piecu” and „Przekuj” cannot be discovered yet.

## Choices

- „za małe zużycie: {n} z {m} ciosów”: {m} is the blows the piece must have lost (half, rounded up), as {m} is the threshold at „Napraw” and „Naostrz”. Rejected: the whole blows of the sword. Cost if wrong: one expression and two test strings.
- „the most worn sword” is the one with the most blows lost, not the highest share of its blows; on a tie the first. Cost if wrong: one comparator.
- The reforging lives in `furnace.ts` (refusal and effect), and its header says why it touches the backpack. Rejected: a part in `landing.ts` and a part in `furnace.ts`.
- At the end of the work the furnace minutes are not asked again (as at „Wytwórz”); the place, a sword worn enough and the room are.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts` (`startActivity`), for the minutes of the action.
- `src/browser/sim/mending.ts`, the wording of „za małe zużycie”.
- D-995 in `foundations/decisions.md`, for the sentences the tests quote.
- `made-here.ts`, `skills.ts`, `items.ts`, `data/furnace.ts`, `data/actions.ts`, `understanding.ts` (passages), test fixtures and neighbouring tests.

## Other places that state what changed

Searched: „does not start yet”, „three/four branches”, „czterech/trzech gałęzi”, the branch ids of the furnace tree, and the *Verification* lines about the furnace.

- Changed: the comment in `program.ts` „Does not start yet…” (removed), the header of `furnace.ts`, `tests/sim/tiers.test.mjs`, `tests/sim/former-names.test.mjs` (outside *Change*).
- Only named, outside *Change*, in `foundations/decisions.md`:
  - line 9010, D-995 *Verification* „No invariant and no test checks any part of this decision”: `tests/sim/reforge.test.mjs` and `furnace-embers.test.mjs` now hold parts of it.
  - line 9925, D-380 *Verification* „No invariant and no test checks the order of the reasons at a furnace”: the same two tests now hold it.
  - line 8771, D-496 *Verification* „No invariant and no test checks the tiers of the branches of „Praca przy piecu””: `tests/sim/tiers.test.mjs` holds them.
- Repeat taken over: none left; the shortening of furnace work minutes is in one function.

## Working copies

`.runs/executor-16/base` (worktree of `090dd229` with a junction `node_modules`): the junction removed, the worktree removed and pruned, the directory removed. Scratch scripts and logs `.runs/executor-16-*` removed.

## Unread material

- `tests/sim/data.test.mjs`, lines 2084-2387: read in part (about 2150-2200 and by search).
- `foundations/part_map.md`, the range given: read.
- `src/browser/sim/wear.ts`, `pieces.ts`: read whole.

## Searches not found or unclear

- The plan section does not say whether the walk is left to slice 27; judged by what a user can reach (above).
- `content-identifiers.test.mjs` stands in *Change* with no named reason; no edit was needed.
