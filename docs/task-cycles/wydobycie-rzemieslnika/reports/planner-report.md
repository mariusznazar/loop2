# Report of the planner

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/wydobycie-rzemieslnika/plan.md` — 42 slices, 36 rows of *Foundation entries*
- **Size report:** `.runs/task-cycles/wydobycie-rzemieslnika/plan-size.md`

## Checks

- `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/wydobycie-rzemieslnika/plan.md`: exit 0, all 42 slices fit. Slices 6, 8, 10, 15 and 35 fit by ranges of `tests/sim/data.test.mjs`, slices 9 and 18 by ranges of `src/browser/sim/program.ts`.
- A script of mine read the plan: every slice depends only on earlier ones, two slices that change one file depend on one another, every row of *Foundation entries* is named by a slice, and every test file in *Checks* exists or is made by that slice or an earlier one. Passed.
- `.the-way` stands on the pinned commit.
- Not run: any test, build, measurement or browser. The test files a slice leaves failing come from earlier commits of the same kind and from searches, not from a trial build.

## Concerns

1. The styleguide holds three sentences this change makes false, which neither the task nor the spec names: seven props in the rule of the screen of a map run, „do zrobienia” and „Zrobione tutaj” in the rule of the screen Mapy, and the two texts of the rule panel. Slices 7, 16 and 17 change them in `guidelines/styleguide-browser-view.md`.
2. Slice 1 moves code of the simulation. `guidelines/coding-simulation-module.md` asks for identical full measurements before and after such a move, while `AGENTS.md` leaves the full measurement of a changed balance to the night. The plan reads the first as binding for the move. The run goes on in the background in `.runs/move-proof/`, and slice 42 reads it and removes the directory. The orchestrator has to keep that directory until then.
3. Slice 24 carries the walk of the whole change, because its map is the first that lays ore. Faults of the screens are found there and go back as fixes to earlier slices.
4. Many slices stand near the limit of reading (see the size report) because `guidelines/testing.md` and the styleguide go whole to them; slice 28 stands closest to the limit of 150 000 tokens, at about 149 300, then slice 2 at about 148 200.
5. `balance/progression.mjs` (743 lines of code) and `src/browser/sim/data/movements-doings.ts` (745) come near 800 with the estimated additions of 40 and 30. No move stands ahead of them, by the rule that asks for an estimate over the limit.
6. D-365 (the flying icon) is among the changed entries though the spec does not list it by number: its text speaks of the end of a gathering and of „Przywołaj” alone. The spec leaves such finds to the editing of the foundation.
7. A second icon of each pair and the results of the trials stand in the cycle's record, not in the repository; the request has to carry them.

## Order of the slices

The styleguide's order of work (fonts, tokens, stylesheet, shared controls) is an example; this change needs no new font, token or control. The order here is: moves and saved game, data, rules of the simulation, words and scene, the first map with the walk, icons and variants, the balance instrument, tuning, documents of the skills, last measurements.

## Guidelines missing or uncertain

- None is missing. Uncertain: the full measurement for a pure move, as concern 2 says.

## Reaches beyond the dispatch

- Read beyond the list of the handoff, to name files and ranges: further decisions (among them D-18, D-27, D-314, D-363, D-364, D-365, D-415, D-425, D-472, D-479, D-495, D-546, D-601, D-621), the skills `loop2-balance`, `loop2-scene-art` and the headings of `loop2-play`, code, tests and earlier commits of the same kind.
- No file outside the record directory and `.runs/planner/` was changed.

## Working copies

- `.runs/planner/` held helper scripts and lists of ranges and sizes. No worktree or clone was made. The directory was removed before returning.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: read but for the middle of the section „The screen Postać” (lines 1123–1157, only its first rules) and the last lines of „The screen Siedziba” before it, which a cut output left out. Slices 23 and 8 touch those screens and read the file whole.

**Searches not found or unclear:**

- No kept full measurement was matched to the base: whether one of the files of `.runs/pomiary/full/` has the fingerprints of the base is known only after a quick measurement, which slice 1 makes.
- The page of drawings has no place for a variant of a thing held in the hand; slice 30 adds it.

## Open questions

None.

## Second round: slices merged, slice 1 without a measurement before it

The plan now has **33 slices** in place of 42, and the numbers of slices in the parts above are those of the plan before, kept as `plan-before-merge.md`. `slice_size.py` on the new plan: exit 0, all 33 fit; `plan-size.md` is its output. The orchestrator's edits of *Read* and *Model* are kept; a merged slice has the higher model and both risks.

Merged, by the old numbers:

| Old slices | New slice | Why |
|---|---|---|
| 6, 8 | 6 | the material and the two tools stand in the same data files and tests |
| 16, 17 | 15 | the words of one condition on the screens, the rule panel's included |
| 19, 20 | 17 | the pickaxe in the hand and the movements that show it, one walk |
| 22, 23 | 19 | picks, tree and words on the character's screens |
| 31, 32 | 24 | the mark and its one reader; the first is data alone |
| 41, 42 | 33 | the closing slice: last measurements and the texts of the two skills |
| 25 with 38, 26 with 39, 27 with 40 | 30, 31, 32 | the tests that write out every map were changed twice; now once, after the tuning, for both maps |

- `tests/sim/data.test.mjs` holds „Zbocze — żleb” in slice 20 already, since later slices run it, and `tests/view/drawings-list.test.mjs` holds its landscape in slice 23. The other tests that write out every map fail from slice 20 until slices 30 to 32, which the goals name. This is the price of the last merge.
- In slice 6 the tests of the numbers of the two tools stand in a new file, `tests/sim/extraction-tools.test.mjs`, and the present `tests/sim/pieces.test.mjs` is run and not changed. In slice 15 the test of the panel's sentence stands with the other words in `tests/view/extraction-words.test.mjs`, and `tests/view/rule-editing.test.mjs` is run. Both keep the merged slices within the limits.
- Some *Read* lines name sections of the skill of the scene's art instead of the whole file, in slices 6 and 17.
- Not merged: the two slices of icons (together 11 files, over the limit of 10); slices 2 and 3 (over the limit of reading even by ranges of one file); rules of the simulation and the slices of tuning, as asked.

Slice 1 makes no measurement before its change. `measurements/progression-base.txt` is a copy of `.runs/pomiary/full/progression-238c6ce5.txt`. I repeated the `git diff --stat` from 238c6ce5 to 51590dde: only `data/movements.ts` and `data/scene.ts` changed in `src/browser/sim`, `balance` and the reference programs. The comparison is of the numbers. `loop2-balance` asks for equal fingerprints of a kept file, so this departs from it, as the message of the orchestrator asks. The directory `.runs/move-proof/` is now read and removed by the orchestrator when slice 1 is finished, not by the last slice; this replaces concern 2 above.

The table *Foundation entries* keeps its rows and order; only the column *What depends on it* changed. Two of its cells *Entry* still name slices by the old numbers (the fourth: 42, now 33; the last: 14, now 13), and the sentence above the table says so.

Checked by a script: dependencies point only to earlier slices, slices that change one file depend on one another, every test named as left failing stands in the *Checks* of the slice named and in none between, and the column of the table agrees with the slices. Not run: tests, builds, measurements. `.runs/planner/` was made again for the helper scripts and removed.
