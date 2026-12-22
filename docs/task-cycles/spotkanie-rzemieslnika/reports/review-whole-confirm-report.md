PASS 453adf54e34640a6e7508c26e3242abbc4cb99c7

Range `973b8a3e..453adf54`: one commit, two docstrings, no code line changed. No blocking finding is open.

## The findings

1. **Blocking, finding 2 of the whole review — fixed.** The docstring of `archetypeCellReason` (`src/browser/view/rule-picks.ts:235-238`) now says the cell stays open where the archetype teaches the action "with any target of the data, or with the action itself where it takes none". That agrees with D-289, with `actionProbes` below it and with `cellTaughtElsewhere`. It also says rightly that the teaching archetype is one the Understanding holds.
2. **Minor, docstring of `outsideReason` (`src/browser/sim/understanding.ts:456-463`) — fixed in part.** The order now holds „robi to {archetyp}” between „jeszcze nieodkryte” and „gałąź niewykupiona”, as D-310 and `actionReason` have it. Still wrong is the other half I named: "`known` is the knowledge of `knownRepertoire`". The function takes `reach`, whose `known` comes from `understoodRepertoire`; `knownRepertoire` gives `taught`.

## Minor, new

1. The same docstring has one line far longer than those round it ("action of a skill the map of the map run suppresses…").

The other Minor findings stand as `review-whole-fix-report.md` lists them; this commit touches none of them.

## Declined to judge

None.

## Checks

Reading only, as the dispatch asks: the diff of the range, and both docstrings against the code they describe at `453adf54`. Not run: build, tests, static checks, foundation check. The behaviour rests on the checks of `review-whole-fix-report.md` at `973b8a3e`, since no code line changed after it.

## Reaches beyond the dispatch

None.

## Working copies

None made. No tracked file changed.

## Unread material

None.

## Searches not found or unclear

None.
