# Planner's report — obraz-obozu

Status: done with concerns

- Plan: `.runs/task-cycles/obraz-obozu/plan.md`, nine slices, base 060e67a257e53a32bf246bc86064997242bb5867.
- Size report: `.runs/task-cycles/obraz-obozu/plan-size.md`, the last output of `slice_size.py`, exit code 0: every slice fits; Slices 5, 6 and 7 fit by the ranges of one large test file each. Slice 8 stands 135 characters under the limit and Slice 2 about 4 900, so the files that Slices 1 and 6 lengthen may bring Slice 8 over it; `src/browser/headquarters.css`, which it reads by ranges too, then fits it.
- No test, build or foundation check of the product was run: nothing of the product changed. `origin/main` was fetched and still stands at the base.

## Concerns

1. After Slice 1 the foundation check stays red until Slice 8, only by `decision:` quotations in seven test files that quote sentences the task changes. Each file is repaired by the slice that changes it; the slices that do so name it in *Checks*. Repairing all in Slice 1 would pass the limit of reading.
2. Consequence outside the task's list: the *Verification* of D-54 names „the picture band of Siedziba”. The plan gives its one clause to Slice 1 ("Foundation entries, row 11").
3. `phone-measure.js` of the skill `loop2-play` would report the small figures of the camp as faults of D-396. The task does not name that skill; the plan changes it, in both copies, in Slice 9, as a consequence of the changed D-396.
4. A hungry character with no camp program has a line that says „W obozie · głód” without „praca stoi”. By the task's own words it sits with no exclamation mark.
5. The places come from the mockups: twelve from the drawing of the state with twelve characters, one of them moved off a neighbour, four chosen by the planner. Nobody has seen sixteen figures on them; Slice 9 looks, and a fault there goes to a fix.

## Guidelines

- Missing or uncertain: none missing. The table of files in `guidelines/coding-browser-module.md` does not list every module of the view now, so the plan leaves it as it is.
- Order against the example "Plan of a user-interface change" of the styleguide: values in their source (Slices 2 and 3), the parts that draw (Slices 4 and 5), one screen (Slices 6 and 7), its states (Slices 7 and 9). No library, no token and no shared control is added, so the steps for them fall away.

## Reaches beyond the dispatch

- The mockups and their drawing script in the author's private notes were read, as the task names them; nothing of them is quoted in the plan but coordinates.
- `git fetch` of `origin` was run to learn whether the task beside this one is merged.

## Working copies

- `.runs/planner/` in this worktree, two small reading scripts and one list of quotations: removed.

**Unread material:** most of `guidelines/styleguide-browser-view.md` beyond the rules on layout, touch, geometry and Siedziba; most of `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/coding-browser-module.md`, read by heading and by part only; the first mockup; `src/browser/sim/data/movements-gathering.ts`; most of the skill `loop2-play`; most of `tests/view/headquarters-screen.test.mjs` and `tests/view/character-screen.test.mjs`. Each executor reads the guidelines whole by its *Read*.

**Searches not found or unclear:** no picture of a seated character exists; no permanent test in a browser has a character standing in the camp, so the new exception of the measure is seen only on the composed state of Slice 9. Whether `tests/browser/` passes unchanged was not run.

## Open questions

None for the human. Every answer behind the task is marked there as not yet confirmed by its author; the plan does not treat them as confirmed.
