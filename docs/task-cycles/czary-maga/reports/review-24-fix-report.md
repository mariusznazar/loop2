PASS 3202930d0c5d826d752998c175ddae1ca8a4f172

# Review of the fix of slice 24 of `czary-maga`

- **Range:** `988e0286..3202930d`, one commit (`3202930d`) changing one file, `tests/sim/saved-game.test.mjs`. `git rev-parse HEAD` in the worktree is `3202930d0c5d826d752998c175ddae1ca8a4f172`, the head given.
- **Method:** `.the-way/task-cycle/review/SKILL.md` with `fix.md`.
- **Bounded by:** `reports/fix-24-findings.md`, which holds one finding, I1.
- **Result:** I1 is fixed. The fix adds no Critical or Important finding.

## Findings of the findings file

### I1: fixed

The frozen version-15 document now holds both new optional parts of the shape:
- `OLA_FLIGHT.result.characterFirst` is `true` (`tests/sim/saved-game.test.mjs:1617`).
- Its last turn is a „Podmuch” with `creatureAction: null` (`tests/sim/saved-game.test.mjs:1624-1636`).
- Ala's `LAST_COMBAT_15` keeps `characterFirst: false`, so both orders stand in the document.

The parts the load needs for the new turn are there too:
- Ola's loop map-run character carries „Rozbłysk” (`OLA_FLARE_SKILLS`, `tests/sim/saved-game.test.mjs:1603-1607`, used at `1682-1685`).
- The Understanding holds the tree `sparkSpell` (`tests/sim/saved-game.test.mjs:1664-1668`).

The comment is true again:
- The header (`tests/sim/saved-game.test.mjs:138-142`) says Ala did not act first and Ola did, and that her „Podmuch” ended the last turn with no action of the creature.
- The list under "The document fills every optional branch" (`tests/sim/saved-game.test.mjs:158-160`) now names "a combat record of the wolf first and one of the character first, whose last turn holds no action of the creature".
- The doc comments of `OLA_FLIGHT` and `DOCUMENT` agree with the values.

The three adjusted assertions still check what they were for:
- `tests/sim/saved-game.test.mjs:2359-2375`: Ola's creature kinds now read `creatureAction?.kind ?? null` and expect `["strike", "lost", null]`. The new null part is asserted, not skipped. The same test adds `characterFirst: true`, the last action `gust`, and the bought `sparkSpell` after the load.
- `tests/sim/saved-game.test.mjs:4680-4685`: `trees.slice(-4)` still asserts the order `tending`, `toolmaking`, `wrapSpell`, with `sparkSpell` appended. The tail of the Understanding still holds the order that test protects.
- `tests/sim/saved-game.test.mjs:4751`: `trees.at(-3)` is still `toolmaking`, one place further back for the added tree.

The cause of all three changes is the requirement the finding named, a document with one more tree and one more turn. No expectation was loosened to make a test pass.

**Evidence that the document now catches a shape change.** I made two mutations of the load, in a worktree of `3202930d` under `.runs/review-24-fix/`, and ran `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` after `npm run build` (exit 0) for each:

| Mutation of `src/browser/sim/saved-game.ts` | Result |
|---|---|
| A. A null creature part is refused: line 1014 `creature === null` → `creature === null && false`. This is the executor's break. | exit 1: 26 of 60 failed, first "a document of the current version loads into the state it describes" |
| B. The order is always read as `false`: line 1033 `return first;` → `return false;` | exit 1: 26 of 60 failed, the same first case |
| C. Restored from the copy | exit 0: 60 of 60 |

The executor reports that mutation A passed 60 of 60 against the document as it stood at `988e0286`. I did not repeat that half of the pair.

## The fix diff: what it might have broken

Nothing. The commit touches only `tests/sim/saved-game.test.mjs`, so no product code could pass a test without meeting a requirement.

Two things in the document read as a fight no game would make, and neither is a defect:
- The flight's first two turns are a bite with no action of Ola, then a turn the wolf lost, though Ola bought no „Zawierucha”.
- The fix report says so, and the doc comment over `OLA_FLIGHT` says it too: "the state is one no turn above leads to, and the load takes it all the same".
- The load does not read turns against each other or against the skills that open a spell, and this was already so before the fix (slice 5's lost turn).

## Declined to judge

none

## Checks run (from the worktree root, after `npm run build` → 0)

| Command | Exit |
|---|---|
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/weapon-wear.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/death.test.mjs` (names the file in a comment) | 0 |
| `node scripts/test-node-file.mjs tests/sim/run-record.test.mjs` (names the file in a comment) | 0 |
| `node scripts/test-node-file.mjs tests/sim/rozblysk.test.mjs` | 0 |
| Mutations A, B and C above, in the review worktree | 1, 1, 0 |

Not run:
- The full gate (`npm test`), as the dispatch orders.
- StrykerJS: the fix changes no file of the simulation's code, only a test document. The two hand mutations above cover what the finding was about.

## Reaches beyond the dispatch

- A search of `tests/`, `src/` and `scripts/` for "saved-game.test.mjs", to find any file that imports the changed document. Only two comments name it, in `tests/sim/death.test.mjs:335` and `tests/sim/run-record.test.mjs:28`, and I ran both files.
- `scripts/test-node-file.mjs`, to see whether the review worktree needed `.the-way` for these runs. It does not, so I left `.the-way` unpopulated there.

## Working copies

- `.runs/review-24-fix/`: a detached worktree of `3202930d` at `.runs/review-24-fix/wt`, with a junction `node_modules` to the reviewed worktree's, plus the copy of `saved-game.ts` and the test outputs.
- Removal:
  1. the junction with `rmdir`; the target `node_modules` was checked intact;
  2. the worktree with `git worktree remove --force`, then `git worktree prune`;
  3. the directory with `Remove-Item -Recurse -Force` on its full path.
- After removal: the directory is absent, `git worktree list` shows only the task's worktree for `czary-maga`, and `git status` of the reviewed worktree is clean.
- `.runs/review-24-fix/out.txt` held the outputs of the first runs and went with the directory.
- Nothing is kept in `reports/`. The mutation commands and the edited lines are written in the table above.

## Unread material

- `tests/sim/saved-game.test.mjs`, about 4,800 lines, was not read whole. I read the whole fix diff, lines 120-160 (the header of the documents), and the places the diff changes with their context.
- `reports/executor-24-report.md` was not read again; it is not part of this fix.

## Searches not found or unclear

- At the first run, the count of failing cases read 0 because I grepped for `not ok`, which the spec reporter of `scripts/test-node-file.mjs` does not print. I re-ran each mutation and read the reporter's `ℹ tests / pass / fail` lines and the `✖` names. The table gives those.
