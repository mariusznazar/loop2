# Report: executor of slice 26

**Status:** done

## Files and commits

- `tests/view/furnace-tree.test.mjs` — new, 3 tests.
- Commit `45b14ce6` "test: :white_check_mark: hold the tree of the work at a furnace on the screen Postać".
- No product code changed: `src/browser/view/character-skills.ts` and the tree rows of the screen already draw
  the tree from the data, and no text of it comes from outside the data. `tests/view/character-skills.test.mjs`
  unchanged. Both stand in the slice's *Change*; nothing in them needed a change.

## Mismatch with the plan

The section's "First failing test: the tree of a craftsman with one rank of „Hartowanie”" did not fail: the
test passed on the slice's base, since the slices before this one put the whole tree into the data. To see the
tests fail, I broke the data for a moment (below) and restored it with `git checkout`.

## Checks

- `npm test -- tests/view/furnace-tree.test.mjs` — first run exit 1: 2 passed, 1 failed with
  `createCharacter: the archetype mage is not known` (an error of my test: the id is `elementalMage`; fixed).
  After the fix: exit 0, 3 passed.
- The same command with `tempering`'s preview step set to 4 in `branches-of-furnace.ts` and `furnaceWork` added
  to the mage's predispositions in `archetypes.ts`: exit 1, 0 passed, 3 failed. Both files restored; then
  exit 0, 3 passed.
- `npm test -- tests/view/character-skills.test.mjs` — exit 0, 22 passed.
- `npm test -- tests/view/knowledge-trees.test.mjs` — exit 0, 10 passed.
- `npm test -- tests/view/extraction-tree.test.mjs` — exit 0, 5 passed.
- `npx --no-install prettier --check` and `npx --no-install eslint` on the new file — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (the new `decision:` lines).
- Not run: the full gate (the cycle's run).

## Own-work check

Requirement most likely unmet by a slice that changes no code: "What the tree grows from reads all five
actions, and no other tree names the sword" (no screen words it, and my tests do not hold it). Check: a node
print of the built data. `SKILLS.furnaceWork.grownBy` holds `lightFurnace`, `feedFurnace`, `craft sword`,
`rekindleFurnace`, `reforge sword`; the only skill whose `grownBy` names `sword` is `furnaceWork`. Met.

## Walk through the running product

None: the slice alters no behaviour a user sees (a test only), and its section leaves the walk of the tree,
To do item 6, to slice 27.

## Reaches beyond the dispatch

- `src/browser/view/character-trees.tsx` and `tests/view/branch-words.mjs`: how a tile and a row are drawn and
  how the existing tests read them.
- `src/browser/sim/data/branches-of-furnace.ts`, the `furnaceWork` part of `data/skills.ts`,
  `data/archetypes.ts`: names and texts of the branches and the id of the mage.
- The head of `tests/view/knowledge-trees.test.mjs`: it is in the *Checks*.
- The D-199 quote in the new test is copied from `tests/view/extraction-tree.test.mjs`; I did not read D-199
  whole. The foundation check accepts it.

## Working copies

None made. `.runs/executor-26/` was not created.

## Other places that state what changed

none: the change adds one test file and alters nothing another file states.

## Unread material

none

## Searches not found or unclear

none
