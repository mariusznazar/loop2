PASS 74cc2f4ac5af656ca39db3b39aaa09ee6185580a

Supplement to the review of the whole change: the decisions left unread there, read now against the diff 62b15e56e..74cc2f4ac. Nothing changes the verdict, and there is no new finding. The one open finding is the Minor M1 of `review-whole-second-fix-report.md` (the clause in *Rejected* of D-128), which blocks nothing.

## The four decisions, read whole

- **D-213, the load of a saved game.** The one change in `saved-game.ts` takes the distance from the camp from `journeyStanding` in place of `hexDistance`. It refuses the same documents: the farthest tile nearer than the character's own is a disagreement of two fields of one document, which the decision has refused. `journeyStanding` also draws the character's tile; the seed and the place are checked before that, and the drawing is finite arithmetic the load already ran for other tiles. So no new value makes it throw, nothing passed in is changed, and no new refusal is added. `saved-game.ts` still calls nothing of the reader.
- **D-425, the size of functions and files.** The diff adds no exception and no limit, and leaves the ESLint configuration alone. The size test passed on e2c6b258c; I did not run it again. The two fixes since add few lines.
- **D-367, when the scene shows the effect of a gathering.** `sceneEffect` still drops a reading that a start accompanies, now also the start of a journey, and keeps the other conditions. The entry speaks of "a map run started" and does not name a journey; the change makes the code treat a journey's start alike, which goes against no part of it.
- **D-551, what stands where the scene cannot be drawn.** `mapLandscape` takes the land of the character's tile from `journeyStanding`, the same land as before, so the still picture of a journey stays that of its land's kind of place. In `scene-view.tsx` only a comment and the place `startsRun` is imported from change.

## The list of headings

All 738 headings of `foundations/decisions.md` were run through. From them I also read the binding sentences of the decisions that looked to bear on the change and that the first review had not read:

- D-42, D-212, D-317, D-365, D-402, D-540, D-546, D-622, D-831, D-1006, D-1160, D-1161, D-1166, D-1168, D-1340, D-1450, D-1451, D-1473 (read before), D-1474, D-1475, D-1476.

None is broken by the change. Two come nearest:

- D-402 says that „Odkrycia” brings the Understanding back to that of a new game, while `reset-scope.ts` adds what the journeys teach where their map stays solved. D-118 says exactly that, and the change did not alter it.
- D-1006 has the recipe come by the completion; `withRecipe` still joins it as before, beside what the journeys teach.

## Checks

By reading only, as asked: `git rev-parse HEAD` gave the head above; the diff of the source files was read against the decisions. No test, build or script was run.

## Working copies

none made

## Unread material

- Of the decisions listed under "The list of headings", the *Rationale* and *Rejected*; for D-42, D-212, D-317, D-365, D-546, D-831, D-1161, D-1166, D-1168 and D-1475 the fields too. Only the four asked for were read whole this time.
- The other decisions: by heading alone. That a heading does not bear on the change is my judgement from the heading.
- Left from the first review and outside this request: `guidelines/styleguide-browser-view.md` and `guidelines/coding-content-data.md` not whole, the invariants of the touched parts only as shortened statements, the glossary not read.

## Searches not found or unclear

none
