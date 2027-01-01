# Report: executor of slice 2

- **Status:** done

## Files and commits

Commit `d687bba30` on `task/kolejne-mapy-kucharza-s2` (base `52855315b`), 98 lines added, 24 removed:

| File | + / - |
|---|---|
| `src/browser/sim/data/scene.ts` | 21 / 9 |
| `src/browser/view/scene-picture.ts` | 12 / 7 |
| `src/browser/view/scene-pictures.ts` | 3 / 1 |
| `src/browser/view/stage-light.ts` | 2 / 2 |
| `tests/view/fed-pictures.test.mjs` | 11 / 4 |
| `tests/view/scene-fed.test.mjs` | 48 / 0 |
| `guidelines/styleguide-browser-view.md` | 1 / 1 |

The shape for later slices: `SCENE_FED.backgrounds` is a `Record<FedGroupId, readonly SceneFedBackground[]>`, so a new group without a list does not compile. A background is `{ picture, place, frames?: { fed, hungry } }`; without `frames` frame 0 is drawn. Within a list the first picture stands farthest back. `SCENE_FED.log` stays as another name of the same log (with its `group`).

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/view/scene-fed.test.mjs`, written first: data and test there, the scene unchanged | 1 — 8 pass, 1 fails by its assertion: neither laid background was drawn |
| `npm test -- tests/view/scene-fed.test.mjs` | 0 (9 pass) |
| `npm test -- tests/view/fed-pictures.test.mjs` | 0 (5 pass) |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 (14 pass) |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 (88 pass) |
| `npm test -- tests/view/scene-props.test.mjs` | 0 (14 pass) |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 (36 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx prettier --check` and `npx eslint` on the changed code and test files | 0 and 0, on the commit |
| `node tests/quality/eslint-size-rules.mjs` | 0 (nothing over a threshold) |

`npm ci` ran through the shared queue, exit 0. Memory free before builds and browsers was 13.8 GB or more, disk 51 GB or more. One test file ran at a time, in one process.

Not run: the full suite and the directories `tests/view`, `tests/sim` and `tests/quality`, as the handoff asks. No check ran longer than 15 minutes; no long measurement is left.

## Own-work check

Requirement most likely missed: both maps look as before. Check: the walk below, screenshots of the base and of the change compared byte by byte. All 32 pairs were equal.

## Walk

The slice is meant to alter nothing a user sees; the plan asks for a walk that shows it. Windows 11, headless Chromium of Playwright CLI 0.1.22, `scripts/local-start.mjs` on 127.0.0.1, scene drawn by the graphics card (ANGLE, NVIDIA RTX 3070 Ti, D3D11), no still picture in place of the scene. The base was the same worktree with `src` of `52855315b` checked out and built; `src` was then restored and rebuilt. Game states were composed by the simulation's functions and sent by the save request: the character on the tile of those fed, minute 0, paused.

| Case | By what | Verdict |
|---|---|---|
| „Las — rozstaje”: both fed, the old man hungry, the girl hungry, both hungry; 1280 x 720 and 360 x 740 | screenshots of the scene and of the page, base against change | right: 16 of 16 pairs equal byte for byte |
| „Las — wykrot”: the same four states of the two lynxes, both layouts | the same | right: 16 of 16 pairs equal; no log behind the lynxes |
| The comparison can see a difference | hashes of the 8 scenes of the change at 1280 px | right: all 8 differ from one another |
| Errors of the game in the console (`uncaught`, `scene-not-drawn`, `saved-game-load`) | listener in the page | none, on either build |
| Side observation | three of the screenshots opened and looked at | the log stands behind the two wanderers; nothing odd |

What I did not check: the scene while the map run goes (all comparisons are of the paused, greyed scene; the same drawing is used, and the motion of those fed is none); a background of two states in the browser, since the data hold none yet (the test covers it; the hut of a later slice shows it). No screenshot was pushed for the human, since nothing looks different.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: needed for the walk the slice asks for, not in its *Read*.
- `guidelines/coding-content-data.md`, whole: `scene.ts` is a file of that kind. Read after the commit; the change breaks none of it.
- `src/browser/sim/data/fed-people.ts`, `src/browser/sim/data/map-rows-cook.ts`, `src/browser/view/stage-things.ts` (by search), `.playwright/*.json`, `scripts/local-start.mjs` (start): to read the groups and prepare the walk.

## Working copies

All stood in the worktree `.runs/wt-2` and were removed: `.runs/executor-2/` (scripts, logs, composed states), `.playwright-cli/` (screenshots, browser files) and `.runs/local-start/`. The browser was closed after each layout and the game stopped. `node_modules/` and `dist/` stay, made by the product's own tools.

## Other places that state what changed

Searched in `src`, `tests`, `guidelines`, `foundations`, `scripts`, `assets`, the skills `loop2-scene-art` and `loop2-play`: `SCENE_FED`, "the log", "wanderers' log", `fed-log`, "background picture", „pień”, „pnia”, „rysunki tła”. Changed in my *Change*: the comments of the four source files and the sentence on the layers in the styleguide. Only named, all outside my *Change*:

- `foundations/decisions.md:16018`, D-1097, *Verification*: "No invariant and no test checks the background pictures of a group and their states." No longer true: the new case in `tests/view/scene-fed.test.mjs` holds the sentence of the decision on them and carries its `decision:` line. The foundation check does not complain. Needs a change of the entry.
- `src/browser/view/stage-things.ts:2`, comment: names "those fed and the wanderers' log"; true today, too narrow once another group has a background.
- `tests/view/layout-rules.mjs:70-72` and `src/browser/drawings/drawings-list.ts:120, 280, 639-656`: still read `SCENE_FED.log`, left by the plan to Slices 3 and 7. `drawings-list.ts:655` also crops every group round the middle of the log.
- `.claude/skills/loop2-scene-art/SKILL.md:614`: the log belongs to the wanderers alone; still true.

No code was taken over from elsewhere.

## Unread material

- `guidelines/styleguide-browser-view.md` (160 KB): read the list of its headings and the section "The screen of a map run" up to its table of kinds of place; the other sections not read.
- `guidelines/coding-browser-module.md`: read without the rows of its table of files whose status is `copy`.

## Searches not found or unclear

none

## Choices

- `log` holds the same constant as the wanderers' list instead of a second literal. Rejected: two literals, which could drift apart until Slice 7.
- `frames` stands on the background, optional, with the names `fed` and `hungry` the people's `frames` already uses. Rejected: reusing `SCENE_FED.frames` for every background, which could not tell a picture of one state. Cost if wrong: a rename in the data and in `fedOf`.
- The case of two states lays its pictures over the lynxes' empty list and restores it, with frames 1 and 2 of three, so that a frame fixed at 0 and 1 in the code fails. Rejected: laying them over the wanderers, whose log would mix in.
- Two existing tests of `fed-pictures.test.mjs` now read the log from the list; the cause is the slice's *Goal*. What they assert is not weaker: the wanderers have exactly the log, the lynxes an empty list.

## Problems

none
