# Report of the planner — kolejne-mapy-kucharza

- **Status:** done with concerns
- **Plan:** docs/task-cycles/kolejne-mapy-kucharza/plan.md — 20 slices, 13 foundation entries (three new: D-1350, D-1351, D-1352)
- **Sizes:** docs/task-cycles/kolejne-mapy-kucharza/plan-size.md — every slice fits, seven of them by ranges of one large test file. Every pair of neighbours that may be joined was joined and measured: none fits together.

## First question carried to the cycle: the task against `main` at 822823192

None of the differences changes how the game behaves, so nothing goes back to the human for that reason.

| What | The task | `main` | Consequence |
|---|---|---|---|
| The tasks it waits for | not yet in `main` | all merged: carcasses and meat, „Opraw”, the stew, „podopieczni”, what each group eats as data, and the tidying after them (#327, #328, #330, #333, #334) | none |
| Numbers of decisions | D-1350 to D-1369 | all free; the highest taken are D-1310 to D-1315, D-1330, D-1331, D-1340 and D-1370 to D-1373 | none |
| Version of the saved game | the first free one | 51; 52 belongs to `pierwsza-podroz`, whose branch still holds 51 | this change takes 53 after that branch is merged |
| Night with light snow on a slope | free | free (taken: morning with lightSnow, overcast; afternoon overcast; noon heavySnow, clear, overcast; dusk blizzard, lightSnow, fog; sunset clear, overcast; night clear) | none |
| Clear dawn on the wasteland | free | free (taken: noon overcast, sunset clear, dawn dust, night clear) | none |
| Places of the first step | lines of 3e171456c | the same five places, a few lines away | two more read the log: `FED_PLACE` of `tests/view/layout-rules.mjs` and the tests of the pictures; in Slices 2 and 3 |
| The chest on a map of those fed | only dishes on the wasteland | `checkFed` in `map-checks.ts` refuses any such map that lets food in | loosened in Slice 6 |
| Effects of a dish | `slows`, `hastens` | a third, `strengthens`; each answered where the kinds differ | `hastens` names the return of health too; no new kind |

The table „Znane powtórzenia” in `ramy_mechanik_loop2.md` is in the author's notes: its line of the log goes with Slice 3, by the orchestrator, outside the repository.

## Second question carried to the cycle: does the instrument give the cook „pemikan” on the wasteland

No. The stock of a list comes from the runs of one candidate map standing earlier in the data. `balance/craftwork.mjs` opens „pemikan” into raw meat, which no map lays and nothing makes by a recipe, and the instrument does not know „Opraw”. No best program of an earlier map writes meat or a carcass on „Wynieś”; the only program that handles the carcass of a wolf, `forestUprootedMeat`, is for a map standing after the new ones. The carrier itself can be had: two wolf hides and a rope, from „Las — wataha”, and the craftsman is met before. But both have to come from one candidate.

The plan widens the rule only for that (Slice 14, Foundation entries, row 13): for a list that asks for meat, meat counts as the carcasses it is dressed from; a run of a candidate measured with the cook, whose map has a creature that leaves such a carcass, brings that carcass out; the instrument dresses it. Lists without meat keep their stock unchanged, and a test holds that.

This is read from the code and not run. Whether the cook brings out enough for three portions (6 meat and 9 berries, so 2 wolf carcasses of 5 places each) within the bound of stock runs shows only in the test of Slice 14.

## Concerns

1. „Wyniki dotychczasowych map się nie zmieniają” (To do, 12) cannot hold for the cook on maps that stand after the two new ones, above all „Las — wykrot”: by D-438, which the task says stays, his practice and stock come from every earlier map he solved. The maps of the mage and of the craftsman do not move. The same happened to „Las — rozstaje” with the map before this one and was accepted there.
2. The branch `pierwsza-podroz` changes files this plan changes: `body.ts`, `body-row.ts`, `scene-picture.ts`, `map-recipe.ts`, `lands.ts`, `data.test.mjs`, the styleguide, `testing.md` and two skills. The merge before Slice 17 will conflict there. Where that branch is merged before Slice 2 starts, merging it first is cheaper.
3. `drawings-list.ts` (about 796 of 800 lines of code), `progression.mjs` (about 797) and `actions.ts` (about 792) stand at the edge of D-425. The first gets a move before the addition (Slice 1); the other two are not touched. The counts are my own, comments and empty lines left out, not those of ESLint.
4. D-1023 holds „polewka ziołowa” among its rejected ways, with the reason that a poultice of the same herbs is felt more. The task accepts it now; the writer of the entry changes that place too.
5. The sentence of D-1092 that „nothing that can be eaten” goes in is quoted by three test files. The plan asks for an added exception and not a new wording, so that no slice has to chase quotes.
6. The short check may say that the hut cannot be solved: the trials gave 25 % without the rule that nothing to eat grows on the tile of those fed.

## Open questions, with proposed answers

1. May the cook's result on the maps after the two new ones move? Proposed: yes, as with the map before; the description of the request says so. If not: a rule that leaves the new maps out of his practice, against D-438, one rule more in Slice 14.
2. Do the two traders read „Handlarz stojący” and „Handlarz siedzący” in the game? The task gives the order „stojącego i siedzącego” and no names. Proposed: yes; changing them later is cheap.

## Guidelines and the order of work

- Missing or uncertain: no guideline says how a new group of those fed enters (data, pictures, words, layouts, tests); the next such map will look for it again. `guidelines/coding-simulation-module.md` has no word of where a dish enters but for `byDishEffect`. Neither stops this plan.
- The order of the styleguide's example, environment, values at their source, one screen, its states, is followed in kind: the data and the pictures first, then the scene and the body row, then their states and lists. No new library, font or token.

## Reaches beyond the dispatch

- The plan and the sizes of the cycle `mapa-z-miesem` in the git history (ab5c38e4b), and the files #333 changed: the closest pattern for the cut and for the lists of tests.
- The branch `origin/task/pierwsza-podroz`, fetched and read for its list of changed files and its version of the saved game: the order of the merge.
- Code of `balance/`, and D-952, D-956, D-1000, D-1161, D-1310 to D-1313, D-1330, D-1331, D-1340, D-425, D-450, D-720: the second question, the meat and the sizes.
- `.runs/refine/kolejne-mapy-kucharza/`, `wybrane.py`, `pole.py`, `woz.py`: where the chosen drawings stand.

## Working copies

My directory `.runs/planner/` held scripts and text extracts only, no worktree and no clone; it is removed. No test and no build was run.

**Unread material:**

- `guidelines/testing.md`: read the sections on changing an existing test and on test files in the gate, and the headings of the rest.
- `guidelines/styleguide-browser-view.md`: read the sections on the drawings page, the mockups and the order of a change, the lines that name those fed or a dish, and the headings of the rest.
- `guidelines/coding-browser-module.md`: read the header and the headings.
- `guidelines/coding-saved-game.md`: read the header, the table of files, the rule of the version whole and the headings of the rest.
- `.claude/skills/loop2-play/SKILL.md`: read the headings.
- `.claude/skills/loop2-balance/SKILL.md`: read the sections on the reference programs, where a measurement is counted, GitHub and the short check, and the headings of the rest.
- `.claude/skills/loop2-scene-art/SKILL.md`: read the sections on layouts, icons and the reviewer, and the headings of the rest.

**Searches not found or unclear:**

- Whether D-425's count of `drawings-list.ts`, `progression.mjs` and `actions.ts` by ESLint equals mine: the worktree has no installed packages, so the rule could not be run.
- Where the feet of the people stand in the game against the sketch: the sketch draws its figures on line 128, the scene on `groundLine` 136; the plan keeps the columns and the distances of the sketch, and Slice 7 judges by eye.
