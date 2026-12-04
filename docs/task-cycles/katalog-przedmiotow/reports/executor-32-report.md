# Report — executor of slice 32: the tests of the gear in the simulation follow the catalog

**Status:** `done`

**Worktree:** `the task's worktree`, branch `task/katalog-przedmiotow`.
**Base:** `c9a49db0`. **Commit of this slice:** `28547726a337aa0b24b387a998f923d0fa24c103`
(subject: `test: :white_check_mark: the simulation tests of the gear and of the targets of the actions follow the catalog …`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/gear-state.test.mjs` | 40 | 5 |
| `tests/sim/gear-wear.test.mjs` | 20 | 2 |
| `tests/sim/gear-combat-wear.test.mjs` | 16 | 2 |
| `tests/sim/combat.test.mjs` | 16 | 3 |
| `tests/sim/pressure.test.mjs` | 7 | 3 |
| `tests/sim/actions.test.mjs` | 3 | 3 |

Total: 6 files, 102 insertions, 18 deletions (`git show --numstat` of the commit). No product code, no data file and no foundation file changed.

## The failing tests on the base, and what each one now asserts

The base is `c9a49db0`, the state before my commit; I ran each file alone before editing it. Each test below failed there with an assertion (no missing module), and passes after the change.

1. `tests/sim/gear-state.test.mjs` — "the stick and the club fit the main hand…": base fail, the list of fitting items held the stone knife, spear, fang knife, hide shield, the fiber cap, the three tunics and the fiber leggings, which the expected list lacked. Now: literal list in the data order, one line per (item, slot), plus `ITEMS.stone.fits` and `ITEMS.rope.fits` undefined. Renamed to "the items the data give each place fit its slots, and the stone and the rope fit no slot".
2. `tests/sim/gear-wear.test.mjs` — "the targets of „Załóż” are the items whose row names a place…": base fail, the actual list had 13 items (stick, club, bandage, poultice, stone knife, spear, fang knife, fiber cap, fiber tunic, fiber leggings, leather tunic, fur tunic, hide shield). Now the same 13 in that order, and `mace` appended under `withRows`. Renamed to "…today the thirteen the data give, and follow the rows".
3. `tests/sim/gear-combat-wear.test.mjs` — "the map run takes the gear and the backpack the turns of „Załóż” left, when the turns resolve": base fail, the backpack had `wolfHide: NaN` and `wolfFang: NaN`. The cause is the fixture: `NO_PIECES` listed five keys, while a backpack holds every item of the data, so the beaten wolf's loot (`lootBeaten`, `src/browser/sim/loot.ts`) added to missing keys. Now `NO_PIECES` lists `wolfHide: 0, wolfFang: 0`, and the expected backpack is `stick: 1, wolfHide: 1, wolfFang: 1` with a comment citing D-480.
4. `tests/sim/combat.test.mjs` — "a weapon laid on the data is a target of the strike…": base fail, `itemTargets("strike")` was `stick, club, stoneKnife, spear, fangKnife` before the injected `mace`. Now expected `["stick","club","stoneKnife","spear","fangKnife","mace"]`.
5. `tests/sim/combat.test.mjs` — "the program check accepts the strike with a weapon of the data…": base fail, the same five targets. Now expected the five; the accepted loop covers all five weapons (was only stick and club). The refused list (no item, rope, stone, bandage, berry, sword, a number, `strikeWithStick`) is unchanged.
6. `tests/sim/pressure.test.mjs` — "the targets of „Ucisk” are the items the data give a healing…": base fail, the actual list had the poultice second. Now `["bandage","poultice"]`, and with `splint` added under `withRows`, `["bandage","poultice","splint"]`. Renamed to "…the bandage and the poultice, and a third such item laid in the data".
7. `tests/sim/actions.test.mjs` — "the targets of „Napraw” are the items whose row carries the mark of repair…": base fail, the data mark the club and the spear (D-145 names rope, club and spear). Now `["club","spear"]`, and with `mallet` added, `["club","spear","mallet"]`. Renamed to "…the club and the spear and not the stick, and a third such item laid in the data". The assertion that the stick has no repair mark is kept.

The clause of the old gear-state case that "nothing fits the other slots" is no longer true of the data, since every slot has an item. Under the guideline of the slice, the clause is kept on data made for the case: a second test in `gear-state.test.mjs`, "with no item fitting the second hand, the head, the torso or the legs, those slots take none, and the main hand and the pockets keep theirs", runs `withNoItemFitting(WORN_PLACES, …)` from `tests/sim/unfitted-fixture.mjs` and asserts the list without the four worn places. The import of the fixture is added.

## Checks

Run on the worktree after the edits, each in the foreground, one file per call:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/gear-state.test.mjs` | 0 | pass 13, fail 0 (base: fail 1) |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | pass 16, fail 0 (base: fail 1) |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 | pass 10, fail 0 (base: fail 1) |
| `npm test -- tests/sim/combat.test.mjs` | 0 | pass 20, fail 0 (base: fail 2) |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | pass 16, fail 0 (base: fail 1) |
| `npm test -- tests/sim/actions.test.mjs` | 0 | pass 35, fail 0 (base: fail 1) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| `npx prettier --check` on the six files | 0 | all matched files use Prettier code style |
| `git diff --check` | 0 | clean |

Not run: the full gate `npm test` with no file, which the cycle's limits forbid for this slice; the check of `tests/quality` and the instruction-file check of the one command were not run either, as the full gate is what runs them. No check was run twice; no failure was rerun to pass.

## Own-work check (section 3 of the method)

- **Requirement most likely unmet:** the expectations of the six files now come from the data, and each must still catch the break it caught before. A break that would slip: a data row whose `fits` or `repair` or `weapon` mark moves to another item, which the new literal lists would catch, since they name each item and place. The guideline rule against deriving expectations from the code under test is kept: every expected list is written out, not filtered from `ITEMS`.
- **Check written:** a mental mutation on each changed expectation, not run as code. (a) Dropping the stone's `fits` would fail the `fits === undefined` lines of the first gear-state test. (b) Dropping the stick from the weapon targets would fail `combat` at the first `deepEqual`. (c) Removing the poultice's healing mark would fail the pressure list. (d) A backpack without the wolf's two keys gives the NaN the base run showed, so the gear-combat-wear test fails.
- **What it showed:** all six files pass with the checks above. The NaN of the base run is the evidence for (d); the key in the fixture is the fix, and the expectation was not rewritten to match the code.

## Walk of `walkthrough.md`

None: this change alters no behaviour a user sees in the running product; it only changes test expectations and names.

## Reaches beyond the dispatch (section 1)

- `foundations/decisions.md` — the text of D-456 (grep for its heading and its body, read at lines 13499–13503) to check the quotes in test comments; D-480 (lines 7417–7422) for the loot sentence quoted in a comment; D-460 (heading only, grep) to confirm which decision the loot is named by. Reason: a comment quotes a decision sentence, so the sentence was checked against the file.
- `tests/sim/gear-condition.test.mjs` and `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` — searched with grep for the users of `withNoItemFitting`, to follow the fixture's existing pattern. Only read by a search; not changed.

## Working copies (section 3 of the method, dispatch paragraph)

- `.runs/executor-32/` — a directory of logs of the base and after-edit runs (`*-base.log`, `*-run1.log`, `foundation-check.log`). Removed before return, with `rm -rf` on its full path. Nothing else was made: no worktree, no clone, no probe.

## Other places that state what changed

- Searched the whole worktree, without `.runs`, `node_modules`, `dist` and `.the-way`, for the old test titles ("the stick and the club fit the main hand", "the targets of „Ucisk” are the items the data give a healing: the bandage, and", "the mark of repair: the club and not the stick", "today the stick, the club, the bandage and the poultice", the old wording of the gear-combat-wear case). Found none besides the six files; the one hit of "the map run takes the gear and the backpack the turns" is the kept title of the gear-combat-wear case.
- The lists themselves are stated only in the six files and in the data (`src/browser/sim/data/items.ts`, unchanged). No file outside my *Change* states the old lists in a way my change made stale.
- Result: none outside the six files.

## Defects left uncorrected

None met beyond the slice's scope.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — not read; the change alters no screen and no user-visible behaviour (see walk above).
- `foundations/part_map.md` — read only lines 34–65 as named.
- `guidelines/coding.md` and `guidelines/testing.md` — read whole as the handoff names.
- The rest: none.

## Searches not found or unclear

- None unresolved. The gear-combat-wear loot expectation rests on the NaN in the base run: the number of exchanges that beat the wolf was not counted by hand; the pass after the edit shows the backpack gained one skin and one fang.

## Choices made

- **Literal lists, not filtered from the data.** Rejected: computing the expected list from `ITEMS` in the test. Cost if wrong: a data change that moves a mark could pass a filtered list; the literal list fails on it instead.
- **Clause kept on data made for the case** (gear-state, withNoItemFitting). Rejected: deleting the "nothing fits the other slots" clause. Cost: one more async test.
- **Renamed the seven titles** whose old wording became false. Rejected: keeping them, which would have stated the old data. Cost: the names in history are the old ones.
- **Loot added to the expectation** of the gear-combat-wear case (D-480) instead of changing the fight so the wolf is not beaten. Rejected: the second, since it would alter the fight the test describes. Cost: that expectation now depends on the wolf's loot in that fight.
- **Accepted loop widened** in the combat check from stick and club to the five weapons. Cost: none found.

## Changed invariant tests

None. No test is marked with an invariant, and no expectation was weakened or removed: each changed assertion names a larger set, drawn from the data.

## Problems observed

- `NO_PIECES` in `gear-combat-wear.test.mjs` was a partial backpack; the same partial shape may exist in other test fixtures of the simulation that build a backpack by hand. I did not search them, as they are outside this slice's six files and pass today.
