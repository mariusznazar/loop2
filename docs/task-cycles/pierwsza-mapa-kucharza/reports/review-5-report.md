FAIL 45c9864685aad496248d731fc2536795978ea3a5

# Review of slice 5 (b180899eb..45c986468)

The product code, the data and the icon do what the slice asks. One thing blocks: the slice leaves a test red that neither the plan nor the dispatch announces.

## Critical

None.

## Important (blocking)

### 1. `tests/balance/dishes-unmeasured.test.mjs` fails after this slice and is not announced

- Place: `tests/balance/dishes-unmeasured.test.mjs:32-34`.
- What is wrong: the test "the game has its two dishes, each with the property dish and no recipe" expects exactly `["berrySoup", "mossBrew"]`. The data now hold `mushroomsWithBerries` too.
- Why it matters: the slice's *Goal* lists the tests it leaves failing, and this file is not among them. It is also not a load of the current saved-game document. As far as this section and the handoff say, no later slice repairs it, so the branch would reach the request with a red test. I did not read the rest of the plan; if a later slice holds this file in its *Change*, the orchestrator can see that and this finding has its repair there.
- Evidence: `node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs` gives 3 pass, 1 fail (that case).
- Fix: add the third name and correct "two" in the title and the comment (lines 32-33). The other three cases already pass with the third dish, so the file's real protection (no reference program names a dish) holds.

## Minor

### 2. Two test claims are wider than what the tests exercise

- `tests/sim/mushrooms-with-berries.test.mjs:251`: the title says "not one that ends its cooking or its gathering", but only a cooking is run; no gathering is.
- The *Goal* says "no minute of a map run and no work at the camp yields it". The new file checks a map run, the completion of held entries and a start of a game. No case checks that a cooking or other work at the camp reveals nothing ("the camp cooks the dish" at line 217 asserts the chest only). I found no code that would reveal it there (nothing produces `recipeGiven`).

### 3. Three *Verification* texts now say no test checks what this slice's tests check

- `foundations/decisions.md`, D-1023 (the numbers of „Grzyby z jagodami” and its work at the camp), D-377 and D-1007 (the return of nature energy while the dish works). `tests/sim/mushrooms-with-berries.test.mjs` now checks these, with `decision:` lines. The entries are outside this slice's *Change*; a later step should correct the texts through `the-way-record-decision`.

## Checked and found sound

- Regain: both callers of `regainedNatureEnergy` (`run.ts:612`, `camp-minutes.ts:180`) pass the dish as it stood before the minute counted it down, so 180 minutes are hastened; I found no other place in the simulation that computes the return.
- Readers of a dish: `dishSlowing` returns null for the new dish, and `worn.ts`, `body-row.ts` and `knowledge-facts.ts` take that null without failing.
- Trust boundary, `assets/icons/**`: the new file holds only `path` elements with `fill` and `d`; `test_icon_file_content` passes. Its pixels and colours equal grid 99 of `ikony_mapa_kucharza_rysunki.json` (156 of 156 pixels), on no plate.
- Trust boundary, saved game: `workingDish` in `saved-game.ts:980-986` accepts an item only if its row has `dish`, so the new dish passes and a non-dish is refused as before. Its minutes are not compared with the data (D-213, D-386), unchanged.
- No code made for a test's input.

## Declined to judge

- A current-version document written before this commit is refused as `shape` (executor's concern 1), and the failures it causes: announced by the plan for the save-version slice. Out of scope.
- The knowledge card gives the new dish no base values, and the explanation of nature energy (`body-row.ts:464`) does not mention the dish: screens of the dish belong to slice 6, and nobody can know the dish before slice 11. Out of scope for this slice.

## Checks

| Command | Result |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` of `tests/sim/` `mushrooms-with-berries`, `dishes-data`, `dish-effect`, `camp-energy`, `import-cycles` | 48 pass, 0 fail |
| through the heavy queue: `tests/sim/` `cooking-start`, `cooking-tree`, `waited-things`, `program-closed-lists`, `cooking-run`, `camp-cooking`, `completed-understanding`, `discovery`; `tests/view/` `chronicle-dish`, `body-row-dish`, `knowledge-facts` | 193 pass, 0 fail |
| through the heavy queue: `tests/sim/` `action-targets`, `drop`, `free-places`, `item-at-least`, `pieces`, `traits`, `world`, `saved-game-dish`, `carried-fields`; `tests/view/` `item-details`, `knowledge-card-facts`, `camp-programs`, `action-coverage` | 162 pass, 7 fail: `saved-game-dish` (6), `carried-fields` (1), both loads of the current document, announced |
| `node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs` | 1 (finding 1) |
| `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_icon_file_content tests.invariants.test_new_mechanic_entries` | 0, 3 tests |
| through the heavy queue: `python -B -m unittest tests.quality.test_function_and_file_size` | 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 1: only the two announced `D-466` quotations |
| manual: pixel comparison of the icon with grid 99 | equal |

Not run: `npm test` (forbidden here); `tests/sim/saved-game.test.mjs`, so the executor's claim about it is unverified by me; the tests the *Goal* announces as failing.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts:976-988`, `src/browser/sim/landing.ts:215-230`, `src/browser/view/knowledge-facts.ts:132-148`, `src/browser/view/body-row.ts:345-370`, `src/browser/sim/camp-minutes.ts:196-225`: readers of the changed types.
- `tests/invariants/test_icon_file_content.py:1-80`: what the icon boundary test covers.
- `tests/balance/dishes-unmeasured.test.mjs`: to judge the executor's concern about it.

Rows named by the section: all had their words in the handoff.

## Working copies

`.runs/review-5/` under the task's worktree (the icon comparison script and test logs), removed. The build and the test runs ran in the reviewed worktree, which writes only ignored files; `git status` is clean.

## Unread material

`ikony_mapa_kucharza_rysunki.json`: its head and, by script, grid 99. `tests/sim/dish-effect.test.mjs`: run, not read.

## Searches not found or unclear

The list of "tests of the current document" at the head of the plan is not in the dispatch; I took a test as one of them by what it loads.
