# Executor report — slice 23 (the flint is an item the craftsman makes)

**Status:** `done with concerns`
**Commits:** `5ce5e0a5` on `task/wytwarzanie-rzemieslnika`, on top of the slice base 9ce1322c (8 files, +92 / −8). No rebase, amend or reset.
**Check result:** all seven slice checks and the handoff's rules test pass (exit 0); the full gate was not run (binding words), and the discovery and reveal-screen tests were not run (see Concerns).

## Earlier stop and the answer

The first pass stopped on the question whether `serves` could be left out of a tool that shortens nothing. The coordinator answered: no `serves` for the flint; `rowOfKind` in `src/browser/sim/pieces.ts` asks for `serves` only of a tool whose data shorten something; `src/browser/sim/pieces.ts` joins the Change. That is what was built. The earlier report is replaced by this one.

## Files changed

| File | Added | Removed | What |
|---|---|---|---|
| `src/browser/sim/data/items.ts` | 27 | 0 | row `flint` after `stoneHatchet`, before `hideCarrier`: „krzesiwo”, neuter, „krzesiwem”, plural „krzesiwa”/„krzesiw”, icon `hatchet` with title „Hatchet icon”, description from the plan, gathered stone, piece-by-piece, recipe 1 stone + 1 stick in 10 min, `tool: { shortening: 0, uses: 20 }`, draws shortening width 0 bonus 0, uses width 6 bonus 2; no `fits`, `serves`, `binding`, `repair` |
| `src/browser/sim/data/skills.ts` | 1 | 0 | `flint` in the `toolCrafting` tree's `grownBy` |
| `src/browser/sim/pieces.ts` | 5 | 2 | `rowOfKind` asks `serves` only of a tool with `tool.shortening > 0`; doc comment corrected |
| `tests/sim/pieces.test.mjs` | 38 | 1 | `flint` in the hand list of kept-piece rows; test name updated; new test: a tool that shortens nothing needs no verb and target, and its pieces have 0 shortening and uses in 17–23 |
| `tests/sim/data.test.mjs` | 11 | 4 | `flint` in the key list (two places), the exclusion list of resources, the words map, the grow list of `toolCrafting`, the gathered-stone revelation row; the interval rule accepts the flint's 0 with width 0 and bonus 0 (D-469), with a comment |
| `tests/sim/saved-game-fixture.mjs` | 9 | 1 | chest of the full document: `flint: 1` count and one chest piece `{ flint, shortening 0, uses 18, wear 6 }`; `flint: 0` in the six other item counts |
| `tests/sim/content-identifiers.test.mjs` | 1 | 0 | `{ kind: "item", id: "flint", name: "krzesiwo" }` |
| `tests/sim/saved-game.test.mjs` | 1 | 0 | `flint: 0` in the hand-written backpack count of the edge case „a combat result whose backpack holds the whole carrying capacity” |

## Checks

Each run is one test file in one Node process (`npm test -- <file>` runs `scripts/test-node-file.mjs` on that single file; the `--test-concurrency` flag from the coordinator's message does not apply to a single-file run, and no run used more than one process). Free memory was read before each run: 9.9, 8.7 and 6.5 GB; no run was killed for memory. No browser was opened.

| Check | Command | Exit | Result |
|---|---|---|---|
| data | `npm test -- tests/sim/data.test.mjs` | 0 | 71 / 71 |
| content-identifiers | `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | 6 / 6 |
| pieces | `npm test -- tests/sim/pieces.test.mjs` | 0 | 23 / 23 |
| saved-game | `npm test -- tests/sim/saved-game.test.mjs` | 0 | 81 / 81 |
| saved-game-pieces | `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 25 / 25 |
| view chest-pieces | `npm test -- tests/view/chest-pieces.test.mjs` | 0 | 4 / 4 |
| foundation (handoff) | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors |
| rules (handoff: src/browser TS changed) | `npm test -- tests/sim/rules.test.mjs` | 0 | 6 / 6 |
| prettier (handoff) | `npx prettier --check` on the 8 changed files | 0 | all formatted |
| eslint (handoff) | `npx eslint` on the 8 changed files | 0 | clean |

Failing first, then passing (the test-first record):
- `data.test.mjs`, before the data's test lists were updated: exit 1, 7 failures — the key list, the interval rule (flint shortening 0 < 1), the resource exclusion list, the words map, the grow list, the gathered-stone revelation row, the campfire key list (`.runs/executor-23/data1.log`). Passing after: exit 0.
- `pieces.test.mjs`, before the flint was in the kept-piece list: exit 1, 1 failure (`pieces2`). Passing after.
- `saved-game.test.mjs`, before `flint: 0` was added to the edge-case count: exit 1, 1 failure (`sg1`, „a combat result whose backpack holds the whole carrying capacity”: shape). Passing after (`sg2`).
- The new rule test in `pieces.test.mjs` (a tool of shortening 0 without `serves`): with the condition in `pieces.ts` removed for a moment, exit 1, 1 failure (`pieces-broken.log`); the condition was restored from a copy and the file's diff re-checked before the commit.

## Own-work check (section 3)

Requirement most likely not met: „krzesiwo” is a counted-looking item unless the mark is `piece-by-piece`, and a shortening-0 tool must not be refused by the loader. Check: the kept-piece list test plus the new loader test; both pass, and the broken-rule run shows the loader test catches the refusal. The plan's „Ostrzejsze narzędzia” and „Wytrzymałe narzędzia” effects were not exercised by a test in this slice (they are generic `pieceNumber` effects; their own tests are in earlier slices).

## Concerns

1. `tests/sim/saved-game.test.mjs` is outside the Change list, but its check is listed in the slice's *Checks*; it held a hand-written item count, so the one line `flint: 0` was added there. Reach beyond the Change list: `tests/sim/saved-game.test.mjs:3290`.
2. The gathered-stone revelation row in `tests/sim/data.test.mjs` (the test „each revealing event reveals exactly the actions, conditions and items of its row”) now lists `flint`. The plan calls the revelation tests red until slice 24; this data row passes now because the flint row carries D-121's first gathered stone. The row is a hand-written expectation citing D-121 in its comment, so the change follows the requirement, not the test.
3. The interval rule in `tests/sim/data.test.mjs` (the test „every kind kept piece by piece draws each number of its row from an interval…”) was relaxed for one case: a centre of 0 with width 0 and bonus 0. Cause: D-469 „Those minutes are 0 in the data, with no width and no bonus of a level”. The relaxation is limited to that exact case.
4. Not run, by design of the slice: `tests/sim/discovery.test.mjs`, `tests/sim/actions.test.mjs` and the register tests (`former-names`) — the plan places the first-stone revelation and the register of identifiers in slice 24. They may fail now; this was not checked.
5. The full gate (`npm test` with no argument) was not run; CI on the request is the final gate.

## Working copies

My directory for working copies, `.runs/executor-23/`, held only logs, the test-run scripts, and copies of files taken before edits. It is removed before return (see the removal line below). No worktree or clone was made.

## Unread material

`guidelines/testing.md` and `guidelines/coding.md` were read whole earlier; `foundations/decisions.md` D-560, D-561, D-562, and the Foundation-entries rows 8–9 were read only as D-469 quotes them.

## Searches not found or unclear

- Within `src/browser/sim/data/actions.ts`, no `Skrzesaj` action row exists (the nearest is `spark`, the combat spell „Iskra”). The flint therefore carries no `serves`, as the coordinator decided.
- `knowledge-facts.ts` (line ~131) and `tools.ts` (`servesUse`) read `serves` with an absent-value branch; the flint takes both branches correctly because its shortening is 0 (no shortening part in the card) and it serves no pocket action.

## Removal

Removing `.runs/executor-23/` after this report is written; the result is recorded in the final message.
