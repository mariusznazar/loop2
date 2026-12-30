# Report of the planner — Pierwsza mapa kucharza: „Las — rozstaje”

Status: done

- Plan: `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`, 26 slices (42 before the rework), 37 foundation entries (3 of them new, D-1090 to D-1092).
- Size report: `docs/task-cycles/pierwsza-mapa-kucharza/plan-size.md`. Every slice fits; slices 2, 10, 11, 15, 16, 18, 22, 23 and 24 fit by ranges of one file each.

## Rework: what was merged

| New slice | Slices of the first plan |
|---|---|
| 1, 3, 4, 14, 18, 20, 21 | 1, 4, 5, 23, 29, 33, 36, each alone |
| 2 | 2 and 3, the two small repairs of the run screen |
| 5 | 7, with the test of the data of dishes from 15 |
| 6 | 6 and 8, the words of the new dish |
| 7 | 9 and 10, the state of the fed and their minute |
| 8 | 11 and 12, the condition and the walk |
| 9 | 13, with the discoveries of the first minute from 14 |
| 10 | 14 and 15, „Jedzenie” with the hand-written lists of the simulation |
| 11 | 16 and 17, the goal and the recipe in the rules |
| 12 | 18, 19 and 20, the page of the map, the catalogue and the end window |
| 13 | 21 and 22, the run screen and the chronicle |
| 15 | 24, with one of the three tests of 25 |
| 16 | 26, with the list of icons from 25 |
| 17 | 27 and 28, the page of drawings and the scene |
| 19 | 30 and 31, the landscape and the map |
| 22, 23 | 37 and 38, with the last test of 25; one slice would read too much |
| 24 | 39 and 40, the saved game |
| 25 | 34, 35 and 41, the cook's programs, the old maps and the difficulty |
| 26 | 32 and 42, one walk in place of two |

- Two pieces moved behind the merge of `main`: the cook's reference programs (the lantern changes from 360 minutes to 20 uses, so they would be found twice) and the walk with its screenshots. Slices 1 to 23 can be made before it. The cost is that a fault of a look shows only in slice 26.
- The old maps are now compared once, on the seeds 1 to 500, against the merged `main`, in place of once against the base and once more after the merge on the seeds 1 to 100.
- "Depends on" names only slices whose code a slice uses or whose file it changes further. Slice 4 depends on slices 1 and 2 for the shared files alone.
- Of the pairs named in the rework, 26 with 27 and 36 with 37 and 38 did not fit in one slice each; the table shows where their parts went.

## Order

- Slices 24 to 26 begin only after the orchestrator has merged `main`, and their titles say so. `loop2-krotsze-testy-zapisu` (#301) is already in `main`; slice 24 is sized with the files as they stand there.
- From slice 5 until slice 24 the tests that load the current document of the saved game fail. The head of the plan lists them. The list comes from a search for the files that import that document, not from a run; slice 5 runs it once and corrects it.
- Slice 7 adds the reading of the new fields to the strict reader; its refusals are tested only in slice 24, because no map of the game has the fed before slice 19. The review of slice 7 is the only check of that code until then.
- Slice 24 names the frozen document 42 on the assumption that the task of the lantern raises version 41 by one.
- The order of the styleguide's example (environment, values, one screen, its states) is followed in substance: data and rules, then the screens, then the scene, then the map that shows them.

## Guidelines

None is missing. Uncertain: no guideline covers `src/browser/drawings/` on its own, so slice 17 reads those of the browser view.

## Checks run

- `slice_size.py`: exit 0.
- Not run: tests, build, `foundation_check.py`, the short check of the map. The worktree has no `node_modules`, and the plan changes no tracked file.
- The counts of code lines behind the moves of slice 1 are estimates of this planner, not the output of the size test.

## Reach beyond the dispatch

- Read in the author's notes: the descriptions of the three tasks that merge first, because the handoff orders the slices around them.
- Read in `<main checkout>/.runs/project-refinement/pierwsza-mapa-kucharza/`: the sketch and the two scripts with the grids of the wanderers, which the task names.
- Read as patterns of form: the plans of two earlier cycles, copied out of the history of the repository into the session's scratch directory, which lies outside `.runs/planner/`. The script that writes the plan lies there too. Nothing in the repository depends on them.

## Working copies

The directory `.runs/planner/` was made and stayed empty; it is removed. No worktree was made.

**Unread material:** most of `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md` (headings and the sections the slices name were read); parts of the skills `loop2-scene-art`, `loop2-balance` and `loop2-play`; the bodies of most tests named in the plan, whose titles and sizes alone were read.

**Searches not found or unclear:** no test was found that compares the tables of files in the guidelines with the files themselves; `tests/quality/test_guideline_tables.py` checks only their spacing, so the rows the slices add are held by the review alone.

## Open questions

None.
