PASS

# Review of the revised spec — mechanizm-zamowien

Compared: `spec.md` with `spec-reviewed.md`, on bf4a94ca. The revision changes decision 8 (the point about a piece that leaves the run, and *Rejected*) and adds one case to the tests in *Left to the maker*. Nothing else differs.

## Earlier finding

### 1. A reset of the maps carries marked pieces from the backpack of an unfinished run into the chest — resolved

- Decision 8 now takes the mark off in `movedToChest` and in both copies of `teamAtRunEnd`, not in their callers, and names the reset with "Mapy" and without "Postacie".
- Checked against the code: `movedToChest` is reached only through `depositTrip`, whose callers are the completion of a manual run (`game.ts:812`), the completion of a run of a loop (`loop.ts:371`) and `closedOutings` (`closed-outings.ts:153`). `teamAtRunEnd` is the only way gear goes from a run to the team. The other places that put a piece into the chest (`gear.ts:221`, `gear.ts:296`) take it from the character's own gear, which `teamAtRunEnd` leaves without marks.
- The added test case covers the manual run and the loop, backpack and gear, the load of the saved document and the next run at zero.

## What the revision broke besides

Nothing found. The ended run still keeps its marks and counts, since both functions copy pieces into the team and leave the run as it is.

## A note for the plan, not a finding

`movedToChest` stands in `pieces.ts`, and the function that takes the mark off is placed in `made-here.ts` (decision 7), which will probably read `keptPieceByPiece` from `pieces.ts`. The two files would then import each other. The planner may want to choose the place of that one function with this in view; the spec leaves the split into files to the maker.

## The new base commit

1afddb1d to bf4a94ca changes 11 files, all in `tests/sim/`. No product code the spec rests on changed.

## Reaches beyond the handoff

- `src/browser/sim/` (search for `movedToChest`, `depositTrip` and every write of `chestPieces`) — to check that the two functions are all the ways of a piece from a run to the team.

## Unread material

As in `spec-review-report.md`; for this round I read only the difference of the two specs, `spec-findings.md` and the list of files changed since 1afddb1d.

## Searches not found or unclear

none

## Working copies

None made. No test was run.
