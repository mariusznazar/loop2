# Report — executor of slice 13 (the closing of outings)

- **Status:** done with concerns

## Commits and files

- `0624e0dc` feat: :sparkles: close the manual map run and the earning loops of a carried or reset game
  - `src/browser/sim/closed-outings.ts` +180 -0 (new)
  - `tests/sim/closed-outings.test.mjs` +344 -0 (new, 14 cases)
  - `stryker.config.json` +1 -0

Interface: `closedOutings(state: GameState, given: Goods, nowMs): { team, lost }`, with
`Goods = { counts: Partial<Record<ItemId, number>>, pieces: readonly Piece[] }` and `lost` a count by item.

## Concerns, for the callers (Slices 18 and 23)

1. **`given` and a lost character.** An outing whose character the team does not list gives the run's
   whole gear (all slots) and its backpack to the chest. In a loop, a slot the player did not change
   holds the same piece on the character and on the run (D-453), and a manual run going on leaves the
   character's gear in place too. So the reader must not put into `given` what the outing already
   holds, or the piece is doubled. For a loop it gives only the character's gear of the changed
   slots. This is written in the function's comment; no test can hold the caller's side here.
2. **The caller drops the run and the loops** and clears what hangs on them. Seen by a probe: the
   state `{ ...state, team, run: null, loops: {} }` is refused by the strict load (`shape`), and loads
   once `ruleCounts: null` and `paused: false` are set as well. I did not check which of the two
   fields was the cause.
3. **An unsafe moment or a resurrection clock beyond the safe integers** makes `settleDeath` or
   `settleCompletion` throw a RangeError through this function. The reader has to give a readable
   clock (spec, Numbers).
4. **I broke one handoff rule.** I started `python -` with an empty heredoc once. It hung, I stopped
   the background task, and a process listing showed no process left from it.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/closed-outings.test.mjs` against a stub that returned the team unchanged | not captured (output piped) | 14 of 14 fail on assertions |
| `npm test -- tests/sim/closed-outings.test.mjs` | 0 | 14 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| `npx prettier --check` on the three changed files | 0 | clean |
| `npx eslint` on the module and the test | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 48 errors, none naming a file of this slice |

- The first foundation check run had 49 errors. One was mine (a `decision:` quote in the test that did
  not begin a sentence of D-546); I fixed it and ran the check again.
- I did not run the other 48 on the slice's base.
- Not run: the whole gate and `progression` (the handoff forbids both), StrykerJS (the reviewer's).

## Own-work check

The requirement I thought most likely unmet: the caller (the reader) gets a state the game admits.
A probe with a manual run and a loop going on closed both, saved the result and loaded it:
`loadSavedGame` gave ok once the caller's fields of concern 2 were cleared.

## Walk

The change alters no behaviour a user sees: nothing calls the unit yet.

## Choices

- **Input is the whole `GameState`**, because `settleDeath` and `settleCompletion` take it. Rejected:
  a narrower type with a cast. Cost if wrong: a changed signature in two callers.
- **Gear comes back through `teamAtRunEnd` on an empty chest**, so the pieces of changed slots are
  collected and share the real chest's room in one place, and nothing is dropped unnamed. Rejected:
  a second copy of the merge. Cost if wrong: this holds only while the chest capacity (60) is at
  least the number of gear slots (9).
- **Practice is summed with `addedUpTo` in the new file.** `waitingPractice` and `paidPractice` add
  with plain `+`, and `loop.ts` and `skills.ts` are outside my Change. It is similar code, kept apart
  on purpose: only this one stops at the largest safe integer.
- **Loops of unlisted characters** go after those of listed ones; the spec gives them no place in the
  order.
- **A lost character's run that ended in an unsettled death** gives its gear to the chest, and no
  death is settled, since there is no character to settle it on. This is my reading of "gives its
  gear and backpack to the chest and pays no practice"; the death has taken the backpack.

## Reaches beyond the dispatch

- `settleDeath`, `settleCompletion` (`game.ts`), `gearSlots` (`character.ts`), `run-end.ts`,
  `carried-numbers.ts`: called by the unit.
- `tests/sim/loop.test.mjs`, `tests/sim/understanding-fixture.mjs`, data of items and gear: to build
  the test states.
- `savedGame`, `loadSavedGame` (`saved-game.ts`): for the probe.
- `.the-way/elements/decisions/template.md`, "Verification": the form of the `decision:` line.
- `foundations/part_map.md`, searched: the part of the new file.

## Working copies

- `.runs/executor-13/probe.mjs` (the probe) and two temporary logs `.runs/executor-13-fc.log` and
  `.runs/executor-13-t.log`: removed, the directory too.

## Other places that state what changed

- Searched for the list of simulation tests and for the unit's names. Changed: the test list of
  `stryker.config.json`.
- Named only, outside my Change: the table "Files of this kind" of
  `guidelines/coding-simulation-module.md` does not list `closed-outings.ts` (nor
  `carried-numbers.ts` or `carried-programs.ts`).

## Unread material

- `src/browser/sim/types.ts`, `pieces.ts` and `skills.ts`: read in part (the types of the state, runs,
  loops and team; the piece type and the moves of pieces; the practice functions).

## Searches not found or unclear

- none
