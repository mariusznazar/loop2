FAIL

# Review of the spec — mechanizm-zamowien

## Findings

### 1. A reset of the maps carries marked pieces from the backpack of an unfinished run into the chest

- **Where in the spec:** decision 8, "A piece that leaves the run is unmarked where it leaves: on its way to the chest at a completion, and at both ways gear goes from the run to the team"; and *Left to the maker*, "the mark gone from the chest and from the gear of the character after a completion and at each other end of a run with gear".
- **Kind:** a requirement of the task the spec drops (*To do* 1: the mark and the number "Nie przechodzą do skrzynki"; settlement 10), and a contradiction with decision 10 of the spec, which refuses a mark on a piece of the chest.
- **What the spec misses:** there is a further way out of a live run. The reset by scope with "Mapy" ticked and "Postacie" not (`src/browser/sim/reset-scope.ts:64-65`) calls `closedOutings` on the live game state. For a manual run that has not ended (`closeRun`, `src/browser/sim/closed-outings.ts`) and for every loop (`closeLoops`) it takes the whole backpack, `backpackGoods(character)`, with `backpackPieces` as they stand, and puts it into the chest through `depositTrip` (`closed-outings.ts:153`). This is no completion, and it is the backpack, not the gear. The state is the live one and has not passed the reader, so the pieces still carry `madeHere`.
- **What goes wrong:** a builder who unmarks at the completion in `game.ts` and `loop.ts` and in `teamAtRunEnd`, as the decision lists, leaves marked pieces in the chest. The next run on an order starts with them counted, though they were brought in. The game saved in the meantime is refused on load as `shape`, so it goes through the reader of damaged documents and the player's runs end. The listed tests would not show it, since they name only a completion and the ends "with gear".
- **What would settle it:** name this way out in decision 8, or state the rule at the one place every piece passes on its way to the chest from a backpack (`movedToChest`, reached through `depositTrip` from all of them). Add to the tests a reset of the maps with an unfinished manual run and a loop on an order: the chest without marks, the next run at zero, the saved document loading.

## Checked and found in order

- **Trust boundary, crafted input (decision 10).** Marks of another value than `true`, a mark in the chest or on a character's gear, a count of a kind kept piece by piece, a count of 0 and a count above the backpack are each decided and refused. A mark or a count the map does not ask for loads. The reader of older documents (`carriedPiece`, `src/browser/sim/carried-team.ts`) builds a piece from `kind`, `numbers` and `wear` alone, so a crafted mark does not pass it.
- **Copies of a piece.** Every function that wears, mends, sharpens, patches, renews or moves a piece copies it with all its keys (`wear.ts`, `worn.ts`, `mending.ts`, `spells.ts`, `pieces.ts`, `combat.ts`, `gathering.ts`), as decision 4 says.
- **Entry.** `sendTake` serves the manual start, "Restart", the loop, the judging and the line "Wejdzie: …"; the balance instrument reads `takeTrip` too. With `tripEntryCut` these are the only readings of the take list for an entry.
- **Reset of the count.** The streak falls through the program at two places in `programs.ts`, as decision 8 says.
- **Whether a character can make a thing.** The pair check of the repertoire answers it without discovery or branch, as decision 11 says.
- **Foundation.** The entries the spec changes are those the task names. The passages the task quotes stand word for word on the branch at 1afddb1d, except D-136, which the task quotes in the definition's wording on purpose.

## Reaches beyond the handoff

- `src/browser/sim/`: `pieces.ts`, `landing.ts`, `run.ts`, `programs.ts`, `solving.ts`, `trip.ts`, `gear.ts`, `character.ts`, `wear.ts`, `worn.ts`, `mending.ts`, `judging.ts`, `closed-outings.ts`, `reset-scope.ts`, and parts of `understanding.ts`, `carried-team.ts`, `carried-outings.ts`, `saved-game.ts`, `data/maps.ts`, `data/items.ts` — to check the ways a piece is copied and leaves a run.
- `src/browser/view/`: `map-lines.ts`, `trip-lines.ts`, `status-row.ts`, `catalog-lines.ts`, `archetype-words.ts` — to check decision 12.
- `tests/sim/carried-fields.test.mjs` (whole up to its last tests), `tests/view/held-items-bar.test.mjs` and `tests/sim/reset-scope.test.mjs` (searches) — the rows of skipped fields, the pattern of a laid map, the reset.
- `balance/` (search) — whether the instrument reads what the spec changes.

## Unread material

- `foundations/decisions.md`: D-120, D-131, D-133, D-136, D-175, D-179, D-187, D-188, D-302, D-469, D-474 and D-484 read whole, D-439 but for the end of its longest lines. D-135, D-206, D-213, D-316, D-327, D-329, D-341, D-368, D-376, D-448, D-455 and D-464 read in the passages the task quotes, not whole.
- `guidelines/coding.md`: read from the table of kinds on, long lines cut. `guidelines/testing.md`: its headings and a few lines only. `guidelines/styleguide-browser-view.md`: the lines about the row of a map, "Cel", "Odbiera", the sentence of the rule panel and the warning beside "Restart".

## Searches not found or unclear

none

## Working copies

None made in `.runs/spec-review/`. No test was run; the finding rests on reading the code.
