# Handoff: executor of slice 15 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-15-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-15/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-550: `foundations/decisions.md:461-476` (the plan's 461-477 is of its base)
- D-389: `foundations/decisions.md:12583-12648` (the plan's 12598-12672 is of its base)
- content-identifiers: `foundations/invariants.md:236-245` (the plan's 236-246 is of its base)
- browser-view-token-values: `foundations/invariants.md:477-485` (the plan's 477-486 is of its base)
- loop2-container-sprites: `foundations/invariants.md:1257-1265` (the plan's 1257-1266 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 15 — One unit composes a standing figure in its dress for the pages

- **Goal:** one shared part of the view, given an archetype and gear or none, gives a canvas of 256 × 64
  holding the four standing frames in all their layers, one pixel for one pixel, unsmoothed, drawn once
  for each change of the dress with no loop. One store for the page loads the standing frames of every
  layer of an archetype, keeps them and says when all have come; until then, and where a picture fails,
  the canvas stays clear in its box, a failure writing one line to the console in the form the scene's
  host uses and the next mounting asking again for what is missing. After that a change of gear is drawn
  in the same commit, before the browser paints. The part has a stylesheet of its own, linked in
  `index.html`, which lays the strip at the width of all its frames, clipped to one, and runs the
  keyframes `scene-frames` at 160 ms a frame only where the place asks for motion and the system's setting
  allows it. It is hidden from readers of the screen. The tests, written first, observe the drawing on a
  context they give, since the document imitation draws none: nothing before all pictures have come, and
  a changed dress in one pass in the order of the scene. No screen uses the part before Slice 16, so the
  slice has no walk; Slices 16 to 19 each walk their own screen.
- **Change:** `src/browser/view/standing-strip.ts` · `src/browser/view/standing-figure.tsx` ·
  `src/browser/standing-figure.css` · `src/browser/index.html` · `tests/view/standing-figure.test.mjs` ·
  `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:149-168` 6. Outside the scene: one composed strip on a canvas, moved by CSS ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:201-201` 10. What the tests hold, item 8 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries,
  row 8 · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:477-486` browser-view-token-values · `foundations/invariants.md:1257-1266` loop2-container-sprites · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:909-961` A stylesheet of its own for each screen and each shared part ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-sheet.tsx` ·
  `src/browser/view/scene-pictures.ts` · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  `src/browser/run-screen.css:1250-1276` the sheet · `src/browser/styles.css:2185-2212` the frames ·
  `tests/view/page-document.mjs` · `tests/view/game-stylesheets.mjs` · `scripts/build.mjs`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/standing-figure.test.mjs` first;
  `npm test -- tests/invariants/test_browser_view_token_values.py`;
  `npm test -- tests/sim/content-identifiers.test.mjs`; `npm run typecheck`; `npm run build`
- **Depends on:** Slice 9 · Foundation entries, rows 3 and 8

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-389 — D-389
- Foundation entries, row 8 — 8. D-550 — D-550
