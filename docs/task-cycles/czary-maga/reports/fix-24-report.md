# Fix report: the findings of the review of slice 24 (`czary-maga`)

**Status:** `done`

**Base:** `988e0286`. **Commit:** `3202930d` test: the frozen document of the current version holds the order of the turns with the character first.

**File changed:** `tests/sim/saved-game.test.mjs` (65 lines added, 19 removed). No product code changed.

## Finding I1: fixed

The finding said the frozen, hand-written version-15 document no longer filled every optional branch. Neither the order with the character first nor a turn with no creature action stood in it, and its comment still said it filled every optional branch.

**How it is fixed:**
- `OLA_FLARE_SKILLS` gives Ola's earning-loop map run character `sparkSpell: { practice: 70, ranks: { firstBlow: 1 } }`, which is „Rozbłysk” with its 3 points. `DOCUMENT` uses these skills for Ola's loop run.
- `DOCUMENT.game.understanding.trees` gets `"sparkSpell"` after `"wrapSpell"`, because the load admits a rank only in a tree the Understanding holds.
- `OLA_FLIGHT.result` changes as follows:
  - `characterFirst: true`;
  - a third, last turn `{ creatureAction: null, characterAction: { ruleId: 1, action: { kind: "gust" }, refill: false, damage: 0, creatureHealth: 24, characterHealth: 93, broke: false } }`;
  - `ruleStarts: { 1: 1 }`.

  Ala's manual-run encounter (`LAST_COMBAT_15`) keeps `characterFirst: false`, so the document holds both orders.
- Comments:
  - The header of the version-15 document now says that Ala did not act first and Ola did, and that Ola's „Podmuch” ended the last turn with no creature action.
  - The list under "The document fills every optional branch" gains "a combat record of the wolf first and one of the character first, whose last turn holds no action of the creature", so that sentence is true again.
  - The doc comments of `OLA_FLIGHT` and `DOCUMENT` say the same.
- Existing assertions, changed because the document now holds the new branch (the cause is in the requirement the finding names):
  - The test "the document of the current version holds an Otulina of minutes … a flight and a lost turn" read `turn.creatureAction.kind` for each of Ola's turns. It now reads `creatureAction?.kind ?? null` and expects `["strike", "lost", null]`. It also asserts `characterFirst: true`, the last action `gust`, and Ola's bought `sparkSpell` after the load.
  - The test "… the tree of „Opatrywanie małych ran” …" had `trees.slice(-3)` equal to `[tending, toolmaking, wrapSpell]`. It is now `slice(-4)` with `sparkSpell` last.
  - The test "… counts of blows, a strike that broke its stick …" had `trees.at(-2)` equal to `"toolmaking"`. It is now `at(-3)`.

  The comments of the last two say that the tree of „Iskra” came in version 15.

**The check that shows it.** The rule of `guidelines/coding-saved-game.md` says the frozen document turns the test red when the load changes shape. I did the reviewer's own example for a moment: a reader that no longer accepts an explicit `null` creature part (`creature === null ? refuse() : …` in `exchange` of `saved-game.ts`). Then I restored the file from a copy (`git status` showed only the test file changed) and rebuilt.

| Command | Exit code |
|---|---|
| `npm run build` with the broken reader | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs`, with the fixed document | **1**: 26 of 60 failed, among them "a document of the current version loads into the state it describes" |
| The same reader, with the document as it stood at `988e0286`, run as a temporary copy `tests/sim/saved-game.old-probe.test.mjs` (removed after the run) | 0: 60 of 60 passed |

That pair shows the gap the finding named and that the fix closes it: the old document did not catch the change, and the new one does.

**Checks after the fix, at the head, after `npm run build` → 0:**

| Command | Exit code |
|---|---|
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 (60) |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 (16) |
| `npx prettier --check tests/sim/saved-game.test.mjs` | 0 |
| `npx eslint tests/sim/saved-game.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors") |

Not run: the full gate (`npm test`), as the dispatch orders.

## Choices

- **The tree of „Iskra” is added to the Understanding without the actions „Iskra” and „Podmuch”.** The finding asks for the tree. Adding the two actions would move `understanding.actions.at(-2)`, which another test asserts. The load does not compare trees with actions, and the document's comments already say it is a state no turn leads to. Rejected: adding the actions, which means more assertion changes for nothing the load reads. Cost if wrong: two entries and one assertion.
- **The tree is appended after `wrapSpell`, not placed earlier**, since it is new in version 15, as `wrapSpell` is. Two assertions on the tail of the list were adjusted for it. Rejected: inserting it earlier only to keep those assertions as they were, which would misstate the order of entry.
- **Ola's first two turns stay as they were** (a bite with no action of hers, a turn the wolf lost), with no „Zawierucha” bought. The load does not read turns against each other, and buying „Zawierucha” would add another branch to the skills. Cost if wrong: the turns read less like a real fight. The load still checks the shape the finding is about.

## Working copies

- `.runs/fix-24/`: build and test outputs, a copy of `saved-game.ts` for the break, and the document at `988e0286` for the comparison. Removed.
- `tests/sim/saved-game.old-probe.test.mjs`: a temporary copy for the comparison run, never added to git. Removed right after the run.

## Unread material

- `tests/sim/saved-game.test.mjs`, the file changed, was read in part:
  - lines 131-170 (the header comments of the version-15 document);
  - 1584-1665 (`LOST_TURN`, `OLA_FLIGHT`, `DOCUMENT`);
  - 2296-2345 (the version-15 test);
  - 4270-4295 and 4620-4715 (the assertions on the trees);
  - a grep for `OLA_FLIGHT`, `creatureAction.kind`, `understanding.trees`, `characterFirst` and `sparkSpell`, to find every place that reads what I changed.

  The rest was not read, for its size; all 60 cases pass.
- `reports/review-24-report.md` was not read beyond what the findings file quotes. The findings file holds the blocking finding whole, and O1 is not mine.

## Searches not found or unclear

- `none`
