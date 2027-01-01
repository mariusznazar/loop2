# Report of the planner — pierwsza-podroz

- Status: done with concerns
- Plan: `docs/task-cycles/pierwsza-podroz/plan.md`
- Size report: `docs/task-cycles/pierwsza-podroz/plan-size.md`; every one of the 25 slices fits, six of them by the ranges of one large file.
- No code, test or foundation entry was written. No answer here is the approval of the person who asked for the cycle.

## Order of the slices

The styleguide's example "Plan of a user-interface change" goes from the token values to one screen and then its states. The plan keeps it: the colours of the lands are Slice 5, the parts of the screen follow side by side, the screen itself is Slice 22. Before them stand the foundation entries and the simulation, and after them the closing of the type and the walk.

The widest run is Slices 11 to 18 with 5, 9 and 21, once Slices 1 to 4 and 6 stand. Slices 1 and 2 run beside each other, then 3 and 4. *Can run beside* was reckoned from the files of *Change* and the dependencies, not by eye.

## Concerns

1. The number of the saved game. The test `tests/sim/carried-fields-versions.test.mjs` asks for a file for every older version, so 52 cannot be written before 51 stands. The plan raises the number by one on this branch (51) and leaves 52 to the joining of main. Proposed answer: the agent that joins main renames the constant, the documents and the file of the fields; if the other task does not merge first, 51 stays.
2. Between Slices 3 and 8 some tests of the saved game fail, and between Slices 9 and 25 `tests/browser/screen-layout.test.mjs` fails. The goals name them. A whole run in CI is useful after Slice 8 and after Slice 25, not between.
3. Until Slice 24 the compiler does not find a place that reads the map of a journey. An experiment in a working copy listed those places, and each listed file stands in a slice.
4. Five browser slices (13, 15, 19, 22, 23) read close to the limit, since the styleguide and the guideline of tests alone take about 244 000 characters.
5. Slice 20 reads the mock-ups as pictures, which the size does not count.

## Guidelines missing or uncertain

- No guideline says how two slices that write to the decision log run side by side; the plan gives all entries to Slice 1.
- It is uncertain whether picking another standing landscape is "changing a picture of the scene" in the sense of `AGENTS.md`; the plan takes it as no such change (Choices).

## Reaches beyond the dispatch

- None outside the worktree.

## Working copies

- `.runs/planner/browser` and `.runs/planner/exp`, copies of `src/browser` for the experiment with the types, and three helper scripts beside them. All removed.

## Checks

- `python -B .the-way/task-cycle/slice_size.py`: every slice fits.
- Every test a check names stands on the base or is created by a slice.
- Not run: the tests of the product, the foundation check.

**Unread material:** the changed foundation entries were measured and searched but not all read whole; the mock-ups were looked at and the large test files were not read, only their sizes and names; `team-cards.tsx`, `tutorial-tracker.ts`, `rule-editing.tsx` and the stylesheets were read in part.

**Searches not found or unclear:** none
