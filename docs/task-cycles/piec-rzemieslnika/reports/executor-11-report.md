# Executor report: slice 11 — „Idź — piec” walks to the furnace

**Status:** done with concerns (one test outside the slice's checks fails, and it fails on the base too; view places that do not know `walkToFurnace` yet are named below)

## Files and commit

Commit `b71a96ce` — feat: :sparkles: walk to the furnace of the map with „Idź — piec” (base `58b6e0fd`).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/data/skills.ts` | 1 | 1 |
| `src/browser/sim/program.ts` | 29 | 8 |
| `src/browser/sim/run.ts` | 6 | 2 |
| `src/browser/sim/saved-game.ts` | 1 | 0 |
| `tests/sim/furnace-walk.test.mjs` | 96 | 0 |

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `npm test -- tests/sim/furnace-walk.test.mjs` (before the code) | 1 | test written first: „the furnace was not reached”, `'nie ma tu pieca'` where `null` was expected, the saved walk refused |
| `npm test -- tests/sim/furnace-walk.test.mjs` (final) | 0 | 4 pass |
| `npm test -- tests/sim/walk-feasibility.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/walk-target.test.mjs` | 0 | 2 pass |
| `npm test -- tests/sim/campfire.test.mjs` | 0 | 36 pass |
| `python -B -m unittest tests.quality.test_function_and_file_size` (through the queue) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (first run) | 1 | `tests/sim/furnace-walk.test.mjs:48: the quotation does not begin a sentence of D-993`; my test's quotation, corrected |
| `python -B .the-way/elements/common/foundation_check.py` (final) | 0 | 0 errors |
| `npm test -- tests/sim/{furnace,furnace-conditions,skills,saved-game}.test.mjs`, one at a time | 0 | |
| `npm test -- tests/sim/repertoire.test.mjs` | 1 | 34 pass, 1 fail, see below |
| the same on the base `58b6e0fd` | 1 | the same one test fails |
| `npx eslint` and `npx prettier --check` on the changed files | 0 | |

Not run: the full suite (the cycle's run); mutation testing (the reviewer's).

The failing test: „Wytwórz and Opatrz with the bandage leave the repertoire without the tree's predisposition, and return with it” in `tests/sim/repertoire.test.mjs`. On the base it fails the same way (`actions: ['explore', 'craft']` where `['explore']` is expected). It is not this slice's; I did not change it. Cause not verified.

## Own-work check

Requirement most likely to be missed: the walk goes from the first minute to a tile not revealed, and „Długi krok” shortens it as it shortens „Idź — ognisko” (both in the steps taken). Check: the first two cases of `furnace-walk.test.mjs` (arrival at minute 15, with rank 1 at 9, with rank 2 at 3, on a furnace three steps away with 5-minute tiles). All passed. The test of the invariant `save-version` in the same file was seen failing before the `MOVES` entry.

## Walk through the running product

None: the change alters nothing a user sees. No map of the game holds a furnace yet, so „Idź — piec” is never revealed or offered.

## Choices

- The three walk targets (resource, campfire, furnace) share one helper `nearestByWalking` in `program.ts`; it replaces `walkingTiles`. Rejected: a third copy of the `nearestTile` call. Cost if wrong: small, local.
- The reason on the tile of the furnace is „już przy piecu”, after „już przy ognisku”. Cost if wrong: one string.
- `SAVED_GAME_VERSION` not raised for the `MOVES` entry: the shape of the document is the same, and no build could start the walk before (it was always refused), so no save holds it with `stepTo: null`. Cost if wrong: such a save would be refused as `shape`.
- The comment over the other furnace actions in `worldRefusal` now says „No action done at the furnace starts yet”, since the walk does start.

## Other places that state what changed

Searched: every list in `src/browser` of the walking actions (`walkTo`, `wander`, `walkToCampfire` by name), and „W drodze” / „Długi krok” in the files git lists (saved-document fixtures left out).

Changed in the slice's files: the `case` list in `run.ts`, `MOVES` in `saved-game.ts`, the actions of `longStep` in `data/skills.ts`.

Named only, outside my *Change* (all of part browser-view or its data):

- `src/browser/view/end-window-lines.ts:49` `ON_THE_WAY` — lists `walkTo`, `walkToCampfire`, `wander`; minutes of `walkToFurnace` will not join „W drodze”. `foundations/decisions.md:13279` names only „Idź”, „Idź — ognisko” and „Wędruj” as joining it, so whether „Idź — piec” joins is not said there.
- `src/browser/view/scene-actions.ts:56-59` — `walkToFurnace` falls to `STAYS`. `foundations/decisions.md:14669` says „Idź — piec” is shown as „Idź — ognisko” is.
- `src/browser/sim/data/movements-doings.ts:800` `DOING_PLAYS` — no row for `walkToFurnace` (the same decision applies).

I did not read the other sections of the plan, so I do not know whether a later slice holds these.

No repeat of taken-over code left beyond the helper above.

## Reaches beyond the dispatch

- `task-cycle/change/slice.md` of the-way (the method sends there).
- D-993 and D-425 in `foundations/decisions.md`, whole: the decision the test holds, and the size thresholds.
- `nearestTile` in `src/browser/sim/hex.ts`: whether a path crosses tiles not revealed (it does).
- The existing furnace tests, `tests/sim/skills.test.mjs` and `tests/sim/saved-game-fixture.mjs`, for the way to compose a map and a saved document.

## Working copies

- `.runs/executor-11/base` (worktree of `58b6e0fd`, with a junction `node_modules` to the task worktree's): the junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`). The task worktree's `node_modules` is intact.
- `.runs/executor-11.py` (one-off edit script): removed.
- The directory `.runs/executor-11/` removed.

## Unread material

none

## Searches not found or unclear

none
