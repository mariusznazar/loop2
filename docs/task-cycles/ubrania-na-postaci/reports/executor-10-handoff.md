# Handoff: executor of slice 10 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-10-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-10/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-552: `foundations/decisions.md:14742-14757` (the plan's 14775-14791 is of its base)
- D-711: `foundations/decisions.md:14872-14889` (the plan's 14905-14923 is of its base)
- D-550: `foundations/decisions.md:461-476` (the plan's 461-477 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 10 — The scene loads every layer of both characters

- **Goal:** the frames pictures of every layer of both characters are in the set of pictures of every
  scene, and the parts pictures of every layer join it under today's condition, a play with a described
  movement (D-711), so that no scene opens with a figure half dressed. The files of today's sheets stay
  in the set until Slice 20. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/view/scene-pictures.ts` · `tests/view/scene-pictures.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:105-114` 5. The scene · `.runs/task-cycles/ubrania-na-postaci/task.md:51-51` To do, item 3, the loading · `foundations/decisions.md:14775-14791` D-552 · `foundations/decisions.md:14905-14923` D-711 ·
  `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  src/browser/sim/data/worn-things.ts (made by an earlier slice) · src/browser/view/worn-layers.ts (made by an earlier slice)
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/scene-pictures.test.mjs`;
  `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/view/scene-host.test.mjs`;
  `npm test -- tests/view/scene-host-failures.test.mjs`
- **Depends on:** Slice 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-550 — D-550
