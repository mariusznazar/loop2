# Handoff: executor of slice 24 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-24-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-24/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Your section of the plan, word for word

### Slice 24 — One place lists the layers of an archetype

- **Goal:** `layersOfWardrobe` of `src/browser/drawings/movement-rows.ts` and `layerPictures` of
  `src/browser/view/scene-pictures.ts` list the same layers of an archetype; one of them stands in the view
  and the other place calls it. Behaviour does not change, so the slice has no walk.
  From slice 11: the comment of `src/browser/view/scene-thing.ts` on a thing drawn as layers says a ready figure is one too.
- **Change:** `src/browser/drawings/movement-rows.ts` · `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-thing.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`;
  `npm run typecheck`
- **Depends on:** Slice 23

After your commit, also run `tests/quality` whole in the background through the shared queue (common.md) and report every failure with whether it also fails on main 8f9d9abf; fix only a failure this task's commits made, in a commit of its own, even in a file outside your Change.
