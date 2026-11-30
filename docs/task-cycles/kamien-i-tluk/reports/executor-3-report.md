# Report - executor of Slice 3 (make-change, a slice) - updated after the orchestrator's answers

**Status:** `done` (the slice's work, the fixtures of answer 1(a), the guideline check of answer 2 and the entries of the content-identifiers tripwire are committed; the one remaining Python failure, `test_icon_credits`, fails the same on the base and is owned by Slice 19)

## Commits (base `650a7ecc`)

1. `cb0665bb` feat: add stone, rope and club to the game's data (D-121, D-456, D-443): `src/browser/sim/data/items.ts` (+31/-1), `src/browser/sim/data/resources.ts` (+6), `tests/sim/craft-and-tend.test.mjs` (+111), `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs` (together about +120/-10).
2. `10e42cb0` test: the fixtures that listed the items of the data (answer 1(a)): `tests/sim/trip.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/gear-wear.test.mjs`.
3. `4d7b552a` test: the guideline check of answer 2: `tests/sim/data.test.mjs` (the main-hand test of the club no longer repeats the stick and the bandage; a restating comment shortened).
4. `0a0a1ce7` test: `tests/invariants/test_content_identifiers.py` (+6/-2): `ENTRIES` holds `stone` as resource and item (`kamień`), `rope` (`sznur`) and `club` (`tłuk`), the words taken from the data rows; the control of the tripwire used `stone` as its resource "not written out", which is now written out, so it uses a made-up `pebble` / `otoczak` that the data lack (the same check, another example).

What the data now holds: resource `stone` (`kamień`, `kamienie`/`kamieni`, icon `rock`, "Rock icon") after fibre; items in the order stick, berry, moss, fiber, stone, rope, club, bandage; `stone` takes its words from the resource row, revealed by `tileHolds`; `rope` (`sznur`, `sznury`/`sznurów`, `rope-coil`, "Rope coil icon") revealed by `gathered fiber`, recipe 3 fibre, 10 minutes, no `fits`; `club` (`tłuk`, `tłuki`/`tłuków`, `wood-club`, "Wood club icon") revealed by `gathered stone`, recipe 1 stone + 1 stick + 1 rope (that order), 15 minutes, `fits: "mainHand"`. The comment "Fiber has no use yet" is gone. No map lays stone.

## Fixtures of answer 1(a) (commit `10e42cb0`)

- `tests/sim/trip.test.mjs`: five whole-backpack literals of five items replaced by `backpackOf({...})`, which gives zero for every key of `ITEMS` (imported from the data) and the pieces named; what the tests check (stick 8, berry 7, ...) is unchanged.
- `tests/sim/gear-state.test.mjs`: the list of items by slot now holds `["club", "mainHand"]` after the stick; title and `decision:` line follow the sentence of D-456 that now names the club, the stone and the rope.
- `tests/sim/gear-wear.test.mjs`: the made-up item `club` / `CLUB` renamed `mace` / `MACE` (the made-up row, with the name `maczuga`, stays what it was); the targets of „Załóż” now `["stick","club","bandage"]` and, with the made-up rows, `[..., "mace"]`; the check refuses also `stone` and `rope` and takes the real `club`.

## Tests left failing, each owned (answer 1(b))

After all three commits, the Node tests of the whole tree on the slice: 3525 pass, 45 fail (base: 3562 pass, 0 fail). The 45 are, by file:

| File | Failing | Owner |
|---|---|---|
| `tests/sim/saved-game.test.mjs` | 24 | Slice 16 (announced by the Goal) |
| `tests/view/icons.test.mjs` | 12 | Slice 19 (announced by the Goal) |
| `tests/sim/action-targets.test.mjs` | 1 | Slice 11 (the tree grows the recipes; „Wytwórz" is open to all while no skill grows the rope or club recipe) |
| `tests/sim/repertoire.test.mjs` | 1 | Slice 11 (same cause) |
| `tests/view/program-editor.test.mjs` | 4 | Slice 8 (pick of the targets of „Wytwórz" lists rope and club; list of resource plural forms lacks stone) |
| `tests/view/gear-editor.test.mjs` | 1 | Slice 8 („Załóż" pick holds „Tłuk") |
| `tests/view/item-verb-panel.test.mjs` | 1 | Slice 9 (first target of „Wytwórz" in the pick is now the rope) |
| `tests/view/gear-rule-panel.test.mjs` | 1 | Slice 9 („Załóż" pick holds „Tłuk") |

Every one of the 45 passes on the base (measure on the base worktree: `node --test tests/*.test.mjs tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs`, 0 fail; logs `.runs/executor-3/node-base.log`, `node-final.log`). Of the first measure's 55, ten are gone through the fixtures (trip 5, gear-wear 4, gear-state 1).

## Python invariant tests (answer 3)

Ran with `npm test -- tests/invariants/<file>.py` the ten Python files that name the item or resource lists (`grep -l "ITEM_IDS\|RESOURCE_IDS\|\"fiber\"\|bandage"`): `test_content_identifiers`, `test_icon_credits`, `test_map_run_layout`, `test_map_run_repeatability`, `test_map_run_tiles`, `test_program_closed_lists`, `test_program_world_reference`, `test_simulation_inputs`, `test_walk_feasibility`, `test_walk_target` (logs in `.runs/executor-3/py/`).

| File | Result on the slice | Result on the base | Owner / note |
|---|---|---|---|
| `tests/invariants/test_content_identifiers.py` | exit 1 before the fourth commit, exit 0 after it. Before: `test_tripwire_every_data_entry_is_written_out`: "the data gives the resource 'stone' named 'kamień', which ENTRIES ... does not hold; add it there so that the check scans for it" (4 extra: the resource stone, the item stone, the rope, the club) | exit 0 | caused by this slice's data; the fix is lines in `ENTRIES` of the test (resources and items stone, rope, club, with their names), not a line of the data, so I did not make it. Owner: needs a slice with this file in its *Change*; I recommend this slice (3), as a follow-up commit of four entries in `ENTRIES`; its other tests (the scan of the view for written-out names) may then fail on the view's words, unmeasured |
| `tests/invariants/test_icon_credits.py` | exit 1: `test_credits_section_credits_each_icon_file`: no credit in the section for `auto-repair.svg` and `fox-head.svg` | exit 1, the same two | not caused by this slice; announced owner Slice 19 (the credits of the view) |
| the other eight | exit 0 (again after the fourth commit) | not run | pass on the slice, so no base run is needed |

## Checks

| Check | Result |
|---|---|
| Failing runs first (code unchanged), `npm test -- tests/sim/{data,discovery,craft-and-tend}.test.mjs` | exit 1, 1, 1 (expected: missing rows) |
| the same three after the code, and `trip`, `gear-state`, `gear-wear` after the fixtures | exit 0 (all six) |
| `npm run typecheck` | exit 0 |
| `npx eslint` on the eight changed source and test files | exit 0 |
| `npx prettier --check` on `tests/sim/*.test.mjs` and `src/browser/sim/data/*.ts` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` (D-425, the size of a function and a file) | "0 functions and files over a threshold" |
| Node tests of the whole tree (not the gate) | 3525 pass, 45 fail, each owned above |
| Python invariants, ten files, run again after the fourth commit | 9 pass; `test_icon_credits` fails as on the base (`auto-repair.svg`, `fox-head.svg`: no credit in the section), owner Slice 19 |
| `ruff format --check` and `ruff check` on `test_content_identifiers.py` | clean |

Not run: `npm test` (the full gate, not mine), the foundation check, the instruction-files check.

## The guideline check (answer 2)

Read whole: `guidelines/coding-content-data.md`, `guidelines/coding.md` (lines 1-416, in two reads), `guidelines/testing.md` (lines 1-509, in four reads; the long table of trust boundaries, lines 173-249, read as given). Checked `data.test.mjs`, `discovery.test.mjs`, `craft-and-tend.test.mjs` and the three fixture files against: "Where the expected value comes from" (literals of the decisions and the task: kamień/kamienie/kamieni, 3 fibre/10 minutes, 1+1+1/15 minutes, written out; no value computed by the code); "Test inputs and expected values" (items and maps chosen by identifier, `MAPS.forest`, not by position; `backpackOf` in trip.test builds the zeros from the data's keys, the pieces are written out); "Changing an existing test" (each changed expectation has its cause in the data and the sentence of D-121 or D-456 as its `decision:` line); "Behaviour, not implementation" (the recipe numbers are tested through the making, its minutes and its pieces, and the refusal order; the data test does not repeat them); comment rule (no comment names a document outside the foundation; the comment that restated the test is shortened; the remaining comments say why a row stands, e.g. that the made-up row is no row of the data); D-425 (no function or file over a threshold, measured). What I found and fixed in commit `4d7b552a`: the main-hand test of the club repeated the stick and the bandage assertions of the items test, and the comment above the rope and club rows restated the test.

Left as it is, with the reason: the data test asserts `ropeRecipe !== undefined` and `clubRecipe !== undefined` (a precondition that the rows hold a recipe, the numbers being held by the craft tests).

## Own-work check (section 3)

Requirement most likely unmet: "tłuk - pierwszy zebrany kamień; sznur - pierwsze zebrane włókno; sznur and tłuk reveal nothing when crafted" (task To do 4, D-121 violates-case "the club brought by the first rope crafted"). Check: the discovery rows `the first gathered fibre` and `the first gathered stone` of `discovery.test.mjs` give exactly one discovery with `items: ["rope"]` / `["club"]`, and no action, condition or tree; the craft test `neither the first rope crafted nor the first club crafted reveals ...` asserts no item is brought by either making. Both pass.

Mutations considered: recipe order changed (caught by the refusal-order test), a minute count changed (caught by `endMinute - startMinute`, 10 and 15), `fits` added to rope or stone (caught by the main-hand test and the gear-state list), the club revealed by `crafted rope` (caught by the ROWS table), a plural form wrong (caught by the resource and item tests), a recipe count wrong (caught by the pieces taken).

Walkthrough: the slice alters no behaviour a user sees in the running product by itself: no map lays stone and no screen was changed; the view tests that list the data fail only because the data grew (owned above). I did not run the game in a browser.

## Choices made

- Order of the items: stick, berry, moss, fiber, stone, rope, club, bandage. Rejected: the bandage before the new made items (reorders an existing item). Cost if wrong: a later test that expects another order is changed.
- The recipe numbers are tested behaviourally in `craft-and-tend.test.mjs`; `data.test.mjs` reads the rope and club rows without them. Rejected: both places (a Q8 number checked twice).
- No test that "no map lays stone yet": it would fail when Slice 20 lays stone.
- The fixtures of 1(a): `backpackOf` built from the keys of `ITEMS` rather than literals of eight items, so that the next item added to the data breaks no trip test; rejected: extending the five literals (breaks again at the next item).
- The made-up row of the wear tests is `mace`; rejected: removing the made-up row and using the real club (the test would then check the data's club, not the rule "the piece a slot held goes to the backpack" with a row of the test's own).

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md`; grep of `foundations/environment_facts.md`, `src/browser/view/credits.ts`, `tests/invariants/test_icon_credits.py` for the icon titles; `tests/quality/eslint-size-rules.mjs` and D-425 (size).
- Ran the Node tests of the whole tree and ten Python invariant files on the slice and on the base (not the gate).
- Edited, by answers 1(a) and the last one, `tests/sim/trip.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs` and `tests/invariants/test_content_identifiers.py`, outside the slice's *Change* list (the changed files of the slice are now these four plus the five of its *Change*).

## Working copies

A worktree of the base `650a7ecc` stood twice at `.runs/executor-3/base`, with a junction `node_modules` to the task worktree's. Both times removed with `git worktree remove --force` and `git worktree prune`; the first removal left the empty directory and the junction, which I removed with `rmdir` (the junction only, not its target); the task worktree's `node_modules` is intact. The logs remain in `.runs/executor-3/`.

## Questions

none (the question of `test_content_identifiers.py` was answered yes and done in the fourth commit).

## Problems observed

- None in the product code.

## Unread material

none (`guidelines/coding.md`, `guidelines/testing.md` and `guidelines/coding-content-data.md` read whole; D-121, D-456, D-18, D-443, D-24 and `foundations/part_map.md:34-65` by the handoff's ranges, whole; the task passages through the handoff's copies).

## Searches not found or unclear

- The counts of the failing tests of `tests/view/icons.test.mjs` (12) and `saved-game.test.mjs` (24) are read from the `test at` lines of the log, each listed twice in the output; the sum 45 matches the printed total.
- A first removal of the base worktree left its directory and junction behind (noticed at the second run); no other search came out empty.
