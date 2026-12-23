# Report: executor of slice 10

**Status:** done

## Files and commits

Commits `17f61db9` and the one after it on `task/scena-na-three-js` ("quote the sentence of the bending from its beginning").

- `src/browser/view/scene-timeline.ts` +229 -0 (new)
- `tests/view/scene-timeline.test.mjs` +505 -0 (new, 30 cases)
- `guidelines/coding-browser-module.md` +1 -0 (the row of the new file)

## What the later slices build on

- `sceneAt(drawing, memory, instant)` gives `SceneShown`: `things` (lowest first: `picture`, `frame`, exact `x` left edge and `y` foot line, `faces`, `mirrored`, `grey`), `strengths` (`tint`, `cold`, `frost`), `elements` (`badge`, `flight`, `plaques`), `moves`, `momentEnds`; null without a map run.
- Until Slices 11 and 12 fill them, the strengths are 0, `flight` is null, `plaques` is empty and `momentEnds` is null. A dead character is grey but stands in its idle sheet; the fall is Slice 12's.
- `reachedAt(memory, instant)` is the `reached` that `advanceMemory` asks for.
- **`walkSettled(memory, instant)` has to be called before each `advanceMemory`** (Slice 15's host), with the same instant as the advance. The memory knows no length of a walk. If it goes on holding a finished walk as running, `facingAfter` in `scene-memory.ts` does not turn the character to an attacking creature, and `metFigure` in `scene-archetype.ts` puts the met archetype beside the place the walk started from. Slices 11 and 12 can extend this function to the effects and the moment.
- `WALK_MS`, `FRAME_MS` are the named lengths.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/view/scene-timeline.test.mjs`, empty functions | 1 (mostly TypeErrors, so not counted as the failing run) |
| the same, a first version with no movement, fire, bending, mirroring, grey or place of the badge | 1: 22 of 30 fail, 17 by an assertion, 5 by reading the fire that was not there |
| the same, final code | 0, 30 pass |
| `npm test -- tests/view/scene-memory.test.mjs` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view tests/view/scene-timeline.test.mjs` | 0 |
| `npx prettier --check` over the three files | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` (not asked for) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (for the `decision:` lines) | 1 |

The foundation check first gave 9 errors, one of them mine (a quotation that did not begin a sentence of D-364), corrected in the second commit. The 8 left lie in `tests/view/scene-frost-contrast.test.mjs` and `tests/view/scene.test.mjs`, quotations of D-315 and D-271; this slice touches neither file nor the foundation. I did not run the check on the base itself.

Not run: the full gate and `progression`, as the handoff says. No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: movement by time under every condition, and a finished walk that behaves as standing. I broke the code four ways, one at a time, and restored it; each made exactly one case fail:

- `walkSettled` ends no walk: "a creature that attacks after the walk has ended turns the character to it";
- no guard for a time before the start: "a time a little before the start of a walk shows its start";
- a walk under reduced motion: "under reduced motion everything stands at its place at once on its first frame";
- `moves` true under reduced motion: the same case.

## Walk through the running product

None: the slice alters no behaviour a user sees, since nothing uses the new module yet.

## Fates of the old cases

Every case with the fate "Slice 10" has its behaviour in the new file; the cases in `tests/view/scene.test.mjs` stay until Slice 18. Not carried over from them, since they belong to page elements: `alt`, the size attributes of the background, percentages of the frame, the class names. Of case 354 the grey of the character and of the fire is here; the pause is Slice 17's. Of case 700 the walk and the frames are here.

## Choices

- **`walkSettled`, a third function the goal does not name.** Rejected: leaving it to the host, which would need the length of a walk outside the timeline. Cost if wrong: one function moves.
- **Both `faces` and `mirrored` on a thing.** Sheets of characters face right and those of creatures left, so with the side alone the drawing side would have to know which is which. Cost if wrong: one redundant field.
- **The character's frames count from the start of its last walk or placing, also after the walk.** This is what the old CSS did, and nothing jumps when the walk is ended in the memory. Consequence: the craftsman's bend has 6 frames and begins at its fifth after a walk (640 ms are four frames), as today; the mage's begins at its first. Rejected: counting from the arrival, which the memory does not keep once the walk is ended.
- **The fire's frames count from scene time 0**, so they run on when the flame turns small (D-373).
- **`moves` is false under reduced motion while the scene goes on**, read from Slice 12's goal, which names only a short effect as moving under it.
- **A time before the start of a walk counts as its start**, since a frame of the page can carry a time a little before the reading.
- **The badge's place is the middle of its lower edge, 56 % of the character's frame above the ground line**, the value of `.scene-badge` in `run-screen.css`. Keeping it inside the frame depends on its measured width and stays with the page (Slice 17).

## Reaches beyond the dispatch

- `.runs/task-cycles/scena-na-three-js/plan.md`, the goals of Slices 9, 11 to 15, 17, 29 and 30, and the headings: to give the description a shape they can fill and read.
- `src/browser/view/scene.tsx`, `scene-sprite.ts`, `scene-gathering.ts`, `scene-actions.ts`, `scene-archetype.ts`, `scene-fight.ts`, `src/browser/sim/data/scene.ts`: shapes, places and who reads the memory's walk.
- `src/browser/styles.css` around `scene-frames` and `src/browser/run-screen.css` at `.scene-badge` and the greys: the beat, the still extinguished fire and the badge's place.
- `tests/view/scene-memory.test.mjs`: the form of the fixtures.

## Working copies

`.runs/executor-10/` held a script, the outputs of the runs and a copy of the final file for the broken versions; removed.

## Other places that state what changed

Searched `scene-memory` in the files git tracks outside `src` and `tests`, to find lists of the scene's modules: only the table of `guidelines/coding-browser-module.md`, changed. Named only: `guidelines/styleguide-browser-view.md`, rule "No value in place of a design token", lists the files that hold the scene's geometry and does not list the new one (Slice 34 rewrites the scene there).

Repeat: the new test's helpers that make a sent game and a running action (`sent`, `withRun`, `doing`) repeat the shape of those in `tests/view/scene-memory.test.mjs` and `tests/view/scene.test.mjs`. Not merged, since those files are outside *Change*. Slices 11 and 12 will need them and `sceneOf` again, so a shared fixture beside the tests is worth adding to their *Change*.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part — Roles (beginning), "No value in place of a design token" (to line 180), "The screen of a map run" (lines 1690 to 1715) and every heading; the rest is about screens and controls this module does not touch.

## Searches not found or unclear

none

## Problems

none
