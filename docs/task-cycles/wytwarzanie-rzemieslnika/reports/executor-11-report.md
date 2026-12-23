# Executor-11 report — slice 11: the tests of the strict load hold the craftsman's skills

**Status:** done

**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika (branch task/wytwarzanie-rzemieslnika)
**Slice base:** a11d7c04002d7f35cb20e55bf77be51aa1825bc6
**Commit:** 450866cd — `test: :white_check_mark: give the club walk of the strict load a craftsman with the tree of weapon making`

## Files changed

- `tests/sim/saved-game-pieces.test.mjs` — 5 lines added, 5 removed.
  - `gameWith` creates Ala as `craftsman` (was the default `elementalMage`, since `CREATED_ARCHETYPE` is `elementalMage` in `src/browser/sim/data/archetypes.ts`).
  - The skill key `toolmaking: { practice: 35, ranks: { repair: 1 } }` becomes `weaponCrafting: { practice: 35, ranks: { repair: 1 } }`. The skill `toolmaking` no longer exists; „Naprawa” is a branch of „Wytwarzanie broni” (`weaponCrafting`), per `src/browser/sim/data/skills.ts` and `tests/sim/actions.test.mjs` (`BRANCHES.repair.skill`).
  - The doc comment of `gameWith` is updated to match (craftsman, „Wytwarzanie broni”).
- `tests/sim/saved-game.test.mjs` — not changed. Its 81 tests passed on the base; it has no literal `toolmaking`.
- `tests/sim/saved-game-fixture.mjs` — not changed. Nothing in it needed a case added: the fixture's craftsman already holds `weaponCrafting` and the walk's own skill setup is in the pieces test.

## Why the two failing tests failed (evidence)

On the base, `tests/sim/saved-game-pieces.test.mjs` had 2 failing tests of 25:
1. "every game minute of a map run that made, put on, struck with to its break, repaired and brought out a club …" — the load refused the document with `reason: 'shape'` at minute 1. Cause: the character carried the unknown skill key `toolmaking`, and the load refuses unknown skill keys.
2. "the states of an earning loop's start and of the merge of its map run, and of a death with a use left and with none …" — same `gameWith` helper, same cause.

After replacing the key with `weaponCrafting`, test 2 passed, and test 1 still failed on the walk's own expectations (`made: false`, `repaired: false`). Debug logging (temporary copy, removed afterwards) showed the cause: Ala was an `elementalMage`, who has no making predisposition, so the craft and the repair were never open to her. Creating her as a `craftsman` fixed it. The earlier attempt to change practice 15 vs 35 was not the cause; 35 is the original value and is kept.

The change follows the testing guideline's rule for an existing test (`guidelines/testing.md`, "Changing an existing test"): the cause lies in the data/requirement side — the tree of simple tools was taken out and „Naprawa” is a branch of „Wytwarzanie broni” (commit c1a1839e, D-562).

## Checks

Each check was run on the slice base first (only the tests that matter), and again after the change.

| Command | Base (a11d7c04) | After (450866cd) |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 81/81 | exit 0, 81/81 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 1, 23/25 (2 failing, see above) | exit 0, 25/25 |
| `npm test -- tests/sim/saved-game-tiers.test.mjs` | exit 0, 7/7 | exit 0, 7/7 |
| `npm test -- tests/sim/saved-game-archetypes.test.mjs` | exit 0, 6/6 | exit 0, 6/6 |
| `npm test -- tests/sim/weapon-wear.test.mjs` | exit 0, 12/12 | exit 0, 12/12 |
| `npx prettier --check tests/sim/saved-game-pieces.test.mjs` | — | exit 0 |
| `npx eslint tests/sim/saved-game-pieces.test.mjs` | — | exit 0 |

Not run: the full gate (`npm test` with no argument), by the human's binding words. The foundation check was not run; the change touches no decision line (`decision:` lines are unchanged).

Logs are in .runs/executor-11/ (`executor-11-base-*.txt`, `executor-11-run1..3-pieces.txt`, `executor-11-after-*.txt`).

Mutation check: not done beyond the failure analysis above. The walk test checks the strict load at every minute; removing the craftsman's making skill from Ala would make the walk fail (this is what the run showed), so the test does catch a loss of that skill.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` — read whole (method for a slice).
- `guidelines/testing.md` lines 1-154 — read (the handoff's range 1-154). The range 282-562 named in the handoff was NOT read; see Unread material.
- `src/browser/sim/data/archetypes.ts`, `skills.ts`, `items.ts`, `landing.ts`, `program.ts`, `understanding.ts` — read in parts to find why the club walk did not craft or repair. Searched by identifiers, not read whole.
- `tests/sim/actions.test.mjs` 520-540 and 655-692 — read to confirm „Naprawa” belongs to `weaponCrafting` and needs 15 practice.

## Other places that state what changed

Search: `toolmaking` (literal) over the repository's test and guideline files, with `rg`.
- Changed: `tests/sim/saved-game-pieces.test.mjs` (the key and the doc comment of `gameWith`).
- Not in my Change, not changed: `tests/sim/carried-documents.mjs` (many `toolmaking` keys in documents of older versions, 166, 234, 287, 332, 613, 1284, 1686, 1756, 1809, 1854, 2135, 2809, 3275, 3345, 3398, 3443, 3724, 4415), `tests/sim/carried-versions.test.mjs` 133-137, `tests/view/character-skills.test.mjs` 375 and 404, `tests/view/character-gear.test.mjs` 54, 469, 483, 490, `tests/view/item-badges.test.mjs` 331, `tests/view/knowledge-lines.test.mjs` 197, `tests/view/repair-pick.test.mjs` 64, `tests/view/program-editor.test.mjs` 1597. These tests pass on the base (the ones I ran) and were not touched; the slice did not name them.
- `guidelines/coding-saved-game.md` — its sentence on the shortening of a tool and the blows is outside this slice (task point 10 on the shortening of the flint, the 0 bound); not touched.

Repeats of code: none taken over; nothing merged.

## Working copies

No worktree or clone was made. The only files I wrote outside the repository's tracked files are the logs in `.runs/executor-11/` and the temporary debug copy `tests/sim/zz-debug-executor11.test.mjs`, which I deleted after the run (confirmed by `git status`, clean except the report).

## Unread material

- `guidelines/testing.md` lines 282-562 (named in the handoff) — NOT read.
- `guidelines/coding-saved-game.md` — read only at lines 160-180 (grep hits), not whole.
- `foundations/decisions.md:4416-4435` (D-386) — NOT read; the test quotes D-386 as given in its comment.
- `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:119` — the passage was in the handoff; not opened.
- `tests/sim/saved-game.test.mjs:2920-2960` and `3360-3470` — read.

## Searches not found or unclear

- None of the `toolmaking` literal occurrences in the three named files other than the one in `saved-game-pieces.test.mjs` (the handoff's expectation that the large file names `toolmaking` is not met; it names none).
