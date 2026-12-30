# Planner report

Status: done with concerns.

- Plan: .runs/task-cycles/swiat-podrozy/plan.md (2 slices, 15 lines under Foundation entries)
- Size report: .runs/task-cycles/swiat-podrozy/plan-size.md. Both slices fit (about 85k and 61k estimated tokens; 7 and 6 files).
- Two slices and not one: together they change 12 distinct files, over the limit of 10.

## Concerns

1. The size of slice 2 leaves out `src/browser/sim/journey-tiles.ts` and `src/browser/sim/data/lands.ts`: slice 1 creates them, so the script cannot measure them and *Read* cannot name them. The slice's *Goal* tells its executor to read them. The margin to the limit is large. When slice 1 is made, they may be added to *Read*.
2. Which maps belong to which land (*To do* 3) has no line of its own under *Settlements to record*. The plan keeps it in the lands' data (see *Choices*), so it needs no further entry. If the recorder of the entry from the projected question "Whose are the lands of a journey?" holds that the test needs the rule in the foundation (`guidelines/testing.md`, "Where the expected value comes from"), the task's *To do* 3 is its source; the plan words no entry.
3. The line of `simulation-randomness` changes an existing invariant. The sentence at the head of `tests/sim/simulation-randomness.test.mjs` is changed by slice 1, so between the writing of the entry and slice 1 the test's copy of the sentence is old.
4. The invariant of *Settlements to record*, row 9, gets its test in slice 1: the foundation check right after the entry is written needs `--skip-test-citations`.

## Order and styleguide

No file of `browser-view` changes, so the styleguide and its order-of-work example do not apply. Order: data and tile first, then state, way and size, which read the tile.

## Guidelines missing or uncertain

- The guidelines hold nothing on code of a journey; the two files tables only get a line per new source file. Nothing else found missing.

## Reaches beyond the dispatch

- `src/browser/sim/data/resources.ts` (first 40 lines): the form of the resource data.
- `tests/sim/content-identifiers.test.mjs` (head) and `tests/sim/simulation-randomness.test.mjs` (whole): what the invariants' checks scan, to place the slice's files.
- `foundations/decisions.md` D-981 (15397-15409): why a file a map run loads stays unchanged.
- `package.json` scripts, `.the-way/task-cycle/slice_size.py` (head), `.the-way/task-cycle/handoff_rows_check.py` (head): names of the checks and the form of references to the plan's table.
- Directory listings of `src/browser/sim` and `foundations`.

## Working copies

None made.

## Unread material

- Foundation: D-18, D-22, D-25, D-26, D-67, D-464 read (D-22 in its first part, to the start of its rationale); D-24 read only at its statement, scope and verification; D-58, D-104, D-120, D-206, D-325, D-1029 not read as entries (their sentences are quoted in the task; only their line ranges were located). Invariants: `simulation-randomness`, `map-run-repeatability`, `simulation-isolation`, `content-identifiers` read whole.
- Project definition: only the matching lines of "Projected foundation changes" (a filtered view); the three projected entries and the term were taken as the task quotes them, checked against that view for the three decisions.
- `src/browser/sim/data/maps.ts`: lines 1-80, 225-285, 660-884 and a filtered search of the rest.
- `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `testing.md`: whole. `walk-targets.ts`, `layout.ts`, `hex.ts`, `world.ts`, `random.ts`, `map-defs.ts`: whole.

## Searches not found or unclear

- *To do* 12, "zbiera po minucie cały zapas każdego zasobu, który tam leży, najwyżej czterech": read as one gathering of one minute per resource that takes its whole stock, at most four resources a stop. The slice reads the task's own words.
- A search for the range of D-24 by a pattern printed far more than the entry; the ranges used were then computed from the headings.

## Open questions

None.
