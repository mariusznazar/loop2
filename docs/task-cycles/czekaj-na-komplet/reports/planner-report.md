# Planner report: czekaj-na-komplet

Status: done with concerns

- Plan: `.runs/task-cycles/czekaj-na-komplet/plan.md`: 19 slices, 21 lines of foundation entries, no new entry and no invariant.
- Size report: `.runs/task-cycles/czekaj-na-komplet/plan-size.md`: every slice fits; Slices 13, 14 and 15 fit by ranges of one stylesheet each.
- No test, build or browser was run, as the dispatch says, and no slice was made.

## Concerns

1. **Quoted sentences.** The foundation step changes sentences of D-239 and D-241 that tests quote on lines `decision:` (`tests/sim/catch-up.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/loop-record.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/view/clock.test.mjs`, `tests/view/page-saved-game.test.mjs`). That step has to move those lines with the entries, or `foundation_check.py` is red from the first slice. In the other entries a new sentence beside the quoted ones avoids this: D-243, D-329, D-439, D-440, D-246, D-447, D-505, D-453, D-460, D-462, D-200, D-985, D-182, D-1010, D-207 and D-546 are quoted too.
2. **Time of the catch-up** (at most 5 s) is not known until Slice 7 measures it. Its section says that a time over the limit that no cheaper check repairs comes back as a question.
3. **Point 15** may stay as it is: Slice 14 tries smaller tiles and gaps and reports the measured height. The figures 878 and 719 px are the task's and were not measured here.
4. **Between slices.** From Slice 5 to Slice 9 a document with a waiting loop or a waited report line would be refused by the strict load. The player cannot set the switch before Slice 12, and the Goals say it.
5. **Size.** The guidelines of the browser view alone are about 283 000 of the 375 000 characters a slice may read, so the view is cut into 9 slices (2 and 12 to 19). The script does not count files that earlier slices make; they stand in *Read* without backticks, "made by Slice <n>". The view slices at about 142 000 tokens are the ones at risk.
6. **Version number.** File and test names of Slice 9 hold 38, the version that stops being current at this base. If a parallel task merges first, the orchestrator renames them with the version.

## Guidelines missing or uncertain

- `guidelines/coding-saved-game.md` lists the optional keys a document may have. The plan adds two (`waitForAll`, `waited`) in Slices 3 and 7. If that list is meant as closed, required keys are the other way, at the cost given in *Choices*.
- `guidelines/coding-browser-module.md` does not list `src/browser/view/send-lines.ts`, which two slices change; the plan does not add it.
- No guideline says how a button that stands off is tied to its reason for a reader of the screen; Slice 13 adds a property to the shared button for it.

## Order and the styleguide's example

The example "Plan of a user-interface change" of the styleguide was followed within each view slice: the shared control before the screen, the rule of the screen changed with it, a walk in both layouts. The plan departs from it in one thing: the simulation comes first, and one small view slice (2) before it, since the build stops on a type error in the view.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-425 (limits of size), D-213 (optional keys), D-247 (limit of the catch-up), whole.
- `foundations/invariants.md`: function-and-file-size, for the check of Slice 1.
- `.the-way/task-cycle/slice_size.py` and `handoff_rows_check.py`: how sizes and named entries are read.
- `.the-way/product-guidelines/reading.md` and `.the-way/task-cycle/change/slice.md` (part): which guidelines a slice reads and how a failing test is judged.
- `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-balance/SKILL.md`: headings, and the section "A rebuild of the simulation" of the latter, for the ranges and the `sweep` check.
- `package.json`, `scripts/build.mjs`, `scripts/test.py` (parts): commands of the focused checks.
- Commit e8d34c52a: which files the last raise of the version changed.
- `.the-way/elements/decisions/template.md` (search): the rule of lines `decision:`.

## Working copies

None made. The helper scripts written in `.runs/planner/` were removed; nothing remains there.

**Unread material:**

- `foundations/decisions.md`: D-64, D-181, D-187, D-188, D-189, D-245, D-442, D-474, D-547, D-1007 and D-1016 located by range only, not read; D-200, D-329, D-389, D-439, D-440, D-447, D-492 and D-505 read in their binding sentences, not the whole rationale. The slices that need them name them whole in *Read*.
- `guidelines/testing.md`: the levels and the gate; the rest not read.
- `guidelines/styleguide-browser-view.md`: states of controls, the two layouts, main button, Siedziba, Postać, Mapy and the map run in part; the rest not read.
- `guidelines/coding-browser-module.md`: the head and the table in part.

**Searches not found or unclear:**

- A script or test that measures the catch-up of D-247: none found under `tests/` or `scripts/`; the measurement is by hand.
- `restart` in `src/browser/view/over-screen.tsx`: not found; „Restart” stands in the header, the menu „⋯” and the window of the end only.
- The 878, 719 and 857–868 px of point 15: no source but the task.

## Open questions

none
