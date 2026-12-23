# Report: executor of slice 22 — the tests of the run screen follow the new scene

**Status:** done with concerns

## Files and commits

- `tests/view/run-screen.test.mjs` (+151 / -68)
- Commit `25148a5d2700622973f4be044a4c883697f2ace8` — `test: :white_check_mark: follow the new scene in the tests of the run screen`

What changed:

- The case of a walk cut by leaving the screen runs the real `createSceneHost` over a stage that records frames, with a clock and frames the case drives. It reads the character at 275, half way at 209.5, and at 144 after `leave()` and `enter()`.
- New case: the screen hands the events of each update to the scene (kept line `decision: D-319` from the deleted case).
- New case: the screen passes the host's word that an effect has ended to the game view.
- `wiredScreen` takes an optional `scene`, and its stand-in controls now answer `effectEnded`.
- `cancelWalk` and `walkOf`, which read the old scene's DOM, are gone. The file's header comment says which scene the screen is given.

No fault of the product showed.

## Checks

| Command | Exit / result |
|---|---|
| `npm test -- tests/view/run-screen.test.mjs` before the change (the slice base) | non-zero: 25 tests, 23 pass, 2 fail |
| `npm test -- tests/view/run-screen.test.mjs` after the change | 0: 27 pass |
| the same with three lines of product code broken for a moment (below) | 3 fail, 24 pass |
| the same after restoring the product code | 27 pass, 0 fail |
| `npm test -- tests/view/run-screen-state.test.mjs` | 0: 18 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1: one error, naming no file of this slice |
| `npx eslint tests/view/run-screen.test.mjs`, `npx prettier --write` on it | 0, file unchanged by Prettier |

The two failures on the base, both in the slice's *Change*:

- the walk case: `Cannot read properties of null (reading 'hasAttribute')`, as it read `.scene-mage`;
- „the window's „Ostatnie minuty”…”: `TypeError: controls.effectEnded is not a function`. The case reaches a death, the screen with no scene answers at once that the effect ended, and the stand-in controls of the file had no `effectEnded`. Fixed in the test.

The foundation check's error: `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. My commit touches neither that file nor the decisions, so it stands on the base too (by that reasoning, not by a separate run on the base).

Not run: the full gate and `progression` (the handoff forbids them).

## Own-work check

Requirement most likely to be unmet: each of the three cases must fail when the wiring it names is broken. Check: in the worktree, `events={events}` in `run-screen.tsx` became `events={[]}`, the `controls.effectEnded()` of the host's subscription was removed, and `endRuns()` was removed from `leave()` in `scene-host.ts`. Result: exactly the three cases failed (`the events of the update`; `expected ["effectEnded"], got []`; `expected 144, got 209.5`). Both files were restored with `git checkout`, and `git status` showed only the test file.

## Walk

The change alters no behaviour a user sees: only a test file changed.

## Concerns

- "Checks that the host is told": the screen itself tells the host nothing on leaving; `run-entry.ts` calls `leave()` and `enter()`. So the walk case calls both itself, as the entry would, and what it proves of the screen is that its readings reach the host that draws (the walk begins and is drawn). That the entry tells the host is held by „the host hears the screen of a map run entered and left” in `tests/view/scene-host-page.test.mjs`.
- Partial overlaps with tests that already stand, kept because the slice asks for these cases here: „the host's word that the effect has ended opens the window that waited” (`tests/view/scene-host-page.test.mjs`, about line 252) covers the screen passing the word on; „a scene left for another screen ends its walk…” (`tests/view/scene-host.test.mjs`, about line 535) covers the host's side of the walk.

## Other places that state what changed

Searched the tracked files outside `.the-way` for `run-screen.test`, `scene.test.mjs`, `plays no second time` and `place of the walk`. Found `foundations/decisions.md:13788` (D-319 *Verification*), which still holds; and comments in `tests/view/status-row.test.mjs:150`, `tests/view/run-screen-phone.test.mjs:6` and `tests/view/world-goods.test.mjs:253`, which still hold. Nothing changed outside the *Change*.

Repeats of code, named and not merged, as the other files are outside the *Change*:

- the stand-in dependencies of `createSceneHost`: `drawingHost` in `tests/view/run-screen.test.mjs`, `setUp` in `tests/view/scene-host.test.mjs:85`, and the inline object in `tests/view/scene-view.test.mjs:149`. They differ on purpose in what they drive and record: `setUp` uses fake places and records sizes, the one of `scene-view.test.mjs` runs no frame and records nothing, and `drawingHost` uses canvases of the page and records frames. A shared fixture could hold all three.
- a recording host over `noScene().host`: `recordingHost` in `tests/view/run-screen.test.mjs` records readings; `recordingHost` in `tests/view/scene-host-page.test.mjs` records the other calls. Both keep the same set of listeners of the end of an effect.

## Choices

- The real host over a recording stage for the walk, rather than a hand-written host that imitates a walk: a hand-written one would check only itself. Cost if wrong: the case also fails for a fault of the host or the timeline.
- Character positions read with `characterOf` of `scene-timeline-fixture.mjs`, rather than a new finder.
- The case of the end of an effect fires the host's word over a paused run instead of staging a death as the deleted case did: the screen passes the word on whatever caused it. Cost if wrong: a screen that passed it only at a death would not be caught here; the `scene-host-page` case covers a death.

## Reach beyond the dispatch

Read to write the cases: `src/browser/view/run-screen.tsx`, `scene-view.tsx`, `scene-host.ts`, `run-entry.ts`; `tests/view/scene-view-fixture.mjs`, `scene-view.test.mjs`, `scene-timeline-fixture.mjs`, parts of `scene-host.test.mjs` and `scene-host-page.test.mjs`; D-425 in `foundations/decisions.md` and `function-and-file-size` in `foundations/invariants.md` (the file is over 800 lines, and the limit on a file is off in `tests/`, so no move was needed).

## Working copies

`.runs/executor-22/` held a copy of the deleted `scene.test.mjs` and an edit script; both and the directory were removed. A captured output, `.runs/fc-22.txt`, was removed too.

## Unread material

none

## Searches not found or unclear

none
