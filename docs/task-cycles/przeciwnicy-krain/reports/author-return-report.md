# Author return report: przeciwnicy krain, change 4cd1e2ac5..HEAD

**Status:** done

## Commits

- `d3edc4c9f` test: :white_check_mark: hold that a journey's attack interrupts and restarts the quiet (pushed)

## What was compared and what came of it

- Entries the change writes or changes (D-22, D-142, D-1161, D-1162, D-1264, D-1470, D-1510 to D-1513), entries the task names (D-71, D-143, D-146, D-147, D-151, D-376, D-416, D-480, D-1240, D-1261), a search of decisions, glossary, invariants, environment facts and part map by the words the code adds, and a search of code comments and player texts.
- No entry, guideline or comment needed a correction.
- One gap in the checks was closed with a test: on a journey, no test held that an attack interrupts the action and that the quiet is counted again from the end of a fight (D-142).
- Settlements to record: the step wrote none; all six were written by the foundation step (rows 1 to 6 in D-1510, D-1470, D-1511, D-142, D-1264 with D-1512, D-1513).
- Glossary: no term. „quiet” was already used in this meaning in the base code and foundation and reads as in plain English.
- Environment facts: none; the change rests on no source outside the product.
- Choices binding after the merge: none beyond the entries. The tile of the camp being attackable, rounding halves up and the numbers themselves come from the task; the order of a land's opponents in the draw is stated in the code.
- Part map: `opponent.ts` lies in the part of `src/browser`; `foundation_check.py` reports 0 errors.
- Pairs of examples and descriptions of tests in *Verification*: none to remove in the touched decisions; the unchecked parts named by D-1161 and D-1162 are not held by this change's tests.

## Parts and their checks:

| Entry | Part written or altered | Held by |
|---|---|---|
| D-1161 | a land holds who attacks, how often and from what distance | `journey-attacks`: „each land holds its opponents …” |
| D-1161 | no game map is bound by these | `journey-attacks`: „every map run draws the attacks of its one attacker …” |
| D-1161 | an opponent is added by data alone | `journey-attacks`: „an opponent added to a land by data alone …” |
| D-1162 | growth with the distance of the tile of the attack, without end | `journey-attacks`: „health, each blow and the counterattack grow …”, „a fight keeps the numbers of the tile it began on …” |
| D-1162 | attacks ever more often, toward a shortest time | `journey-attacks`: „the quiet is two minutes shorter …” |
| D-1162 | numbers kept for the fight; moves, stamina, dodge, loot as on a map | `journey-attacks`: the two growth tests; `saved-game-journey`: „a fight on a journey keeps the distance …” |
| D-142 | „of a map run” in the two reworded sentences | `encounters`, `data`, `map-card` (`decision:` lines) |
| D-142 | chance and quiet from the land and the distance of the tile | `journey-attacks`: land data, distance and quiet tests |
| D-142 | quiet counted as on a map | `journey-attacks`: quiet test (from setting off), „an attack interrupts …” (from the end of a fight, added now) |
| D-142 | an attack interrupts, reveals, gives way to the return | `journey-attacks`: „an attack interrupts …”, „the first attack … is a discovery …”, „no attack comes in the minute the journey enters the tile of the camp” |
| D-142 | the halving goes below the shortest quiet | `journey-attacks`: „after a flight by „Podmuch” …” |
| D-1264 | health and maximum of the bar by the distance | `opponent-row`, `fight-strength` |
| D-1264 | no words of the distance | `opponent-row`, `combat-line` |
| D-1470 | who attacks under each land, the sentence under the list | `journey-page` |
| D-1510 | chances add, at most one, in proportion | `journey-attacks`: „the chances … add …” |
| D-1511 | opponents of the tile, the soonest; no other tile; a step may end the holding; nobody attacks | `journey-attacks`: „the condition on a possible attack …” |
| D-1512 | the record reads the health of the distance | `combat-line` |
| D-1513 | lands after the maps, once the journeys are open | `knowledge-card-facts` |

No part is newly named unchecked; no invariant was taken away.

## Checks

- `node --test tests/sim/journey-attacks.test.mjs`: exit 0, 15 of 15. The added test was written after the code and has no failing run.
- `prettier --check` and `eslint` on that file: exit 0.
- `foundation_check.py`: 0 errors. `tracked_private_paths_check.py tracked-file-private-paths`: 0 listed.
- Not run: the other test files (unchanged code and tests), the whole suite and the gate. No CI run was started for `d3edc4c9f`, which adds one test; the last CI run, 53138397040 on `1930389db`, passed. The full run after the merge of main covers this commit.

## Own-work check

Each part of the table against the test named in it, read in the test file. The walk was not repeated; the step changes no behaviour.

## Reaches beyond the dispatch

none

## Working copies

none made

## Other places that state what changed

Searched the decisions, glossary, invariants, environment facts, part map, guidelines, `AGENTS.md`, code comments and player texts for journey with attack, fight, opponent, cooldown, quiet and „Czas do możliwej napaści”. Nothing left to change. `origin/main` is not merged; the conflict in the two copies of `loop2-play/SKILL.md` that the first report names stands.

## Unread material

The entries found by the search and not altered were read at the passages the search hit, not whole.

## Searches not found or unclear

none
