# Report: executor of slice 25 — the frame has a size, and no picture lies behind it

- **Status:** done with concerns
- **Commit:** e0427ff0 `refactor: :recycle: give the scene's frame a size in place of a background picture` (base c09a21b4)

Concerns: the plan's *Change* named fewer files than its *Goal* needs (below, adapted), and the foundation check reports one error that the slice's base reports too.

## What changed

`SCENE` in `src/browser/sim/data/scene.ts` gives `width: 336` and `height: 152` in place of `background`; `SceneDrawing.background` is gone; each reader takes the size from `SCENE`.

| File | + | - |
|---|---|---|
| `src/browser/sim/data/scene.ts` | 6 | 5 |
| `src/browser/view/scene-picture.ts` | 1 | 4 |
| `src/browser/view/scene-archetype.ts` | 6 | 9 |
| `src/browser/view/scene-timeline.ts` | 3 | 6 |
| `tests/view/scene-picture.test.mjs` | 11 | 13 |
| `src/browser/view/scene-memory.ts` (outside *Change*) | 13 | 16 |
| `src/browser/view/scene-view.tsx` (outside *Change*) | 4 | 7 |
| `src/browser/view/scene-depth.ts` (outside *Change*) | 1 | 1 |
| `scripts/forest-scene.mjs` (outside *Change*) | 1 | 1 |

`tests/view/scene-archetype.test.mjs`, listed in *Change*, is unchanged: it reads neither the background nor the file names.

## Adaptation of the plan

*Change* omits `scene-memory.ts`, `scene-view.tsx`, `scene-depth.ts` and `scripts/forest-scene.mjs`, each of which read the size from the picture. The *Goal* says "every file that took them from the picture takes them there" and the type check cannot pass without them, so I took it as a small mismatch and changed them.

## Test changes (cause: the requirement, the slice's *Goal*)

- The case "the background is the forest picture, a still frame of 336 × 152 pixels" is now "the frame of the scene is 336 × 152 pixels". It keeps the `decision: D-349` line and asserts `SCENE.width` and `SCENE.height`.
- The files case (`invariant: loop2-container-sprites`) names the still picture by `STILL_PICTURE = "forest-scene.png"`, since the data no longer name it; its title says so.
- The specks case decodes `STILL_PICTURE`; the moments case compares with `SCENE.width` and `SCENE.height`.

## Choices

- `PageElements` of `scene-view.tsx` reads `SCENE` itself; rejected: passing `SCENE` down as the `frame` prop, a parameter with one possible value. Cost if wrong: one prop to restore.
- `beside` of `scene-archetype.ts` lost its `sceneWidth` parameter for the same reason. `creaturePlace` and `creatureEffect` keep theirs (not touched).
- Comments: besides the CSS note on the tint in `scene-picture.ts`, I rewrote the comments of `scene-memory.ts` that spoke of elements, animations and a layer of the old CSS scene, the speck shade's "which the stylesheet reads" in `scene.ts`, and "inside the picture" in `fallenThing`. The mentions of the CSS easing curves in `scene-timeline.ts` stay: they name the curve the code computes.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-picture.test.mjs`, test changed, code not yet | 1 | fail 2 of 83: the frame case and the moments case |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 pass |
| `npm test -- tests/view/scene-archetype.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/scene-timeline.test.mjs` | 0 | 31 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test --` on each of `tests/view/scene-memory`, `scene-view`, `scene-timeline-effects`, `scene-timeline-moments`, `scene-host-page`, `scene-badge-words` `.test.mjs` | 0 | 13, 10, 33, 25, 9, 5 pass |
| `npm test -- tests/forest-scene.test.mjs` | 0 | the committed still picture is what the script draws |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view scripts/forest-scene.mjs` and the changed files | 0 | |
| `npx prettier --write` then `--check` on the changed files | 0 | `--write` reflowed one statement of `scene-timeline.ts` |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | one error, see below; base c09a21b4: the same, exit 1 |

The error, on the base too and left as it is: `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`.

Not run: the full gate and `progression` (handoff), the other `tests/view` files (`scene-host`, `scene-host-failures`, `scene-landscape`, `scene-look`, `scene-pictures`, `scene-frost-contrast`, the run-screen and end-window files).

## Own-work check

Requirement: no behaviour changes, and nothing still takes the size or the file from the picture in the data. Checks: a search for `SCENE.background`, `drawing.background` over git's files found nothing; `npm run typecheck` exit 0; `tests/forest-scene.test.mjs` exit 0 shows the script still draws the same picture from `SCENE.width` and `SCENE.height`.

## Walk

No behaviour a user sees changes: the frame keeps 336 × 152 and each place is computed as before. No walk.

## Reaches beyond the dispatch

- `scene-memory.ts`, `scene-view.tsx`, `scene-depth.ts`, `scripts/forest-scene.mjs`: read whole, to change them.
- `src/browser/run-screen.css` around line 1205-1239: to see that the two sizes of the frame the comment in `scene.ts` names still stand.
- `.the-way/task-cycle/change/slice.md`: the method names it.

## Working copies

- `.runs/executor-25/base` (worktree of c09a21b4, for the foundation check): removed, with its directory.
- Logs `.runs/executor-25-*.log`: removed.
- Two edit scripts (`edit_test.py`, `edit_src.py`) stood in the session's scratch directory, which the handoff's rule does not allow; both removed.

## Other places that state what changed

Searched, over git's files without `.the-way`, with any whitespace between words: "background picture", "picture of 336", "frame's whole picture", "picture behind", "forest picture", `SCENE.background`, `drawing.background`; and `forest-scene.png` in `foundations/` and `guidelines/`.

Changed: the places listed above.

Named only, outside my *Change*:

- `foundations/decisions.md:12677` and `:12695` (D-349): "its picture of 336 × 152 px", and in *Verification* "the scene's picture given 672 × 304 px". The size holds; the word "picture" now means the frame. The same wording is quoted in `tests/view/world-look.test.mjs:157`, `tests/view/world-area.test.mjs:533-536`, `tests/view/scene-picture.test.mjs` (the frame case), and said in `.claude/skills/loop2-scene-art/SKILL.md:16` and `.agents/skills/loop2-scene-art/SKILL.md:16`.
- `.claude/skills/loop2-scene-art/preview.mjs:17` and its `.agents` copy take `forest-scene.png` as the scene a preview is laid on; the file stays, so this works as before, though the run screen no longer draws over that file.

## Unread material

none (the styleguide was read in four ranges, all of it).

## Searches not found or unclear

- The handoff's *Change* and *Goal* of the slice disagree on the files, as above.
