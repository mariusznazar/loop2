# Report of the fix of the review of correction 1 (`make-change`, "the fix of a review's findings")

**Status:** done. Worktree `the task's worktree`, branch `task/wiedza`, from `6c5b113a`. One commit: `9a12a948`.

## I-1 fixed

The reviewer's finding, that no test held the mapping of a tile to its card's thing through the real lists, was right; I did not contest it. I added one case to `tests/view/knowledge-view.test.mjs`: „each tile of an action, an item, the campfire and a creature opens the card of its own thing”, with the line `decision: D-416` quoting „In the tab of a kind each thing stands as a tile with its icon … a click on a tile frames it in `accent` and shows its card beside the grid …”. It builds a state whose Understanding holds two actions (`explore`, `wander`), three items (`campfire`, `stick`, `berry`) and two creatures (`wolf`, `fox`), draws the view in the computer layout (card beside the grid), goes to each tab, presses each tile in turn and reads the name in the card: „Eksploruj”, „Wędruj”; „Ognisko”, „Patyk”, „Jagoda”; „Wilk”, „Lis”. The expected names are literals written from the data (`ACTIONS`, `CAMPFIRE`, `ITEMS`, `CREATURES` read once to write them). The tiles come through `knownTabs` of `knowledge-lines.ts`, so the case reads the product's own mapping.

### The case seen failing under the reviewer's mutants, then passing

Throwaway copy `.runs/executor-fix/` (a copy of `dist/`, of the test file and of its two helpers), the mutant made in its compiled `knowledge-lines.js`, run with `node --test .runs/executor-fix/tests/view/knowledge-view.test.mjs`:

| Run | Result |
|---|---|
| unmutated copy | 14 pass, 0 fail |
| (c) the campfire tile → `{ kind: "item", id: "stick" }` | 13 pass, 1 fail: only the new case |
| (d) every non-campfire item → `{ kind: "item", id: "stick" }` | 13 pass, 1 fail: only the new case |
| (e) every action → `{ kind: "action", id: "wander" }` | 13 pass, 1 fail: only the new case |
| (f) every creature → `{ kind: "creature", id: "wolf" }` | 13 pass, 1 fail: only the new case |
| the copy restored | 14 pass, 0 fail |

The copy is removed. The test was written after the mutants were named and run first against the product (14 pass); that it fails under each mutant shows what it catches. The first run of the copy failed for a missing helper (`memory-limit.mjs`, which `page-document.mjs` imports); I copied it and the baseline passed, so the four failures above are the mutants'.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/{knowledge-view,knowledge-kind-tab,knowledge-lines}.test.mjs` | 14, 15 and 9 passed, 0 failed |
| `npx eslint` and `npx prettier --check` of the changed file | clean |
| `python -B .the-way/elements/common/foundation_check.py` (with citations) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 OK |
| the full gate | not run (held back) |

## Own-work check

Requirement most likely not met: the fix closes I-1 for every kind, not only the four mutants. Check: the case presses each tile of each kind (two or three things in each tab, so an "all map to the first" or "all map to one fixed id" mutant fails whichever it is) and the four mutants of the finding were run, each failing only this case. A mapping that swaps two things of the same kind also fails, since each tile's card name is compared with its own.

## Unread material

None of the dispatch's. I read the findings file whole and, of `tests/view/knowledge-view.test.mjs`, the cases around the place I added the new one.

## Searches not found or unclear

None.

## Defects left uncorrected

None. The two Minor findings of the review of correction 1 are not fixed in this round, as the coordinator said.
