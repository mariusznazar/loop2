PASS 2ce4316c648ee13a769e651fc0e9d6f03bd7b5c8

I read D-04, D-179, D-219, D-221 and D-460 whole, with *Verification*, *Rationale* and *Rejected*. The verdict on 306f1e11..2ce4316c stands. I read them at the worktree's present head, 217e4279, where the text of all five is the same as at 2ce4316c.

## Findings

none from the five decisions.

| Decision | What it asks of the change | What the code does |
|---|---|---|
| D-04 | Functions that pass game time are pure, and real time enters as an argument. The *Rationale* has the catch-up pass the moment of the save | `passTogether` takes the state, the moment and the minutes, and reads no clock. `catchUp` passes the save time |
| D-179 | The lists bind at the start of a map run, and each start and end takes the chest as it stands. Pieces of one kind go in the order they came | `takeEnd` runs in the order of minutes and list, each on the state the end before left. So the order in which pieces come to the chest is that of the open game too |
| D-219 | The renewal goes by the browser's clock, also while the game is closed | Each end is settled at its own minute's moment, and the moments never go backwards within one pass |
| D-221 | A death is settled at once, so no state the view holds, draws or saves has an unsettled one. The *Rationale* has the computing of time away settle deaths itself | A loop's death can wait inside `passTogether` while earlier ends of others are taken. All ends within the span are taken before it returns, so no unsettled death leaves it |
| D-460 | The gear is merged at the end of a map run, before the loot, and the piece of a changed slot goes to the chest if there is room | The merge is part of `takeEnd`, so it reaches the chest in the same order. The player changes slots only between passes. A map run that has already run ahead leaves the team and the chest alone until its own end is taken |

The point I checked hardest was D-221 with D-460: a map run is computed ahead to its end while other characters still act. `teamAtRunEnd` reads the team and the ending character's own map run, and no other loop. The code that counts room against a loop's map run (`src/browser/sim/gear.ts`) serves the player's own acts on the gear, not a pass. So running ahead shows nothing to another character.

The new condition of `catch-up-state`, "with no manual map run going on", goes against none of the five.

## A correction to my first report

`review-whole-report.md` says `none` under "Parts neither checked nor named". That missed one part of D-247: work that does not fit in the 5 seconds returns to the human with the measurement and a question. At 306f1e11 and 2ce4316c *Verification* named only the time as unchecked. It lies outside the diff of the fix, so it does not change this verdict, and commit 996b4899 already names that part as unchecked. I have not reviewed that commit or any other after 2ce4316c.

## Checks

- Text of the five decisions at 2ce4316c compared with 217e4279 by a script: the same.
- `src/browser/sim/loop.ts` and `gear.ts` read against them. No test was run again, since the reading raised no doubt a test would settle.

## Working copies

none

## Unread material

none of the five. The commits after 2ce4316c are not covered by this verdict.

## Searches not found or unclear

none
