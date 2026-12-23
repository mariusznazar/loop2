# Report: executor of slice 13 — the set of pictures, loaded whole with one retry

**Status:** done with concerns

## Files and commits

Commit `01f4135e` — feat: :sparkles: load the pictures of the scene as one set with one retry

- `src/browser/view/scene-pictures.ts` (new, +90)
- `tests/view/scene-pictures.test.mjs` (new, +183)
- `guidelines/coding-browser-module.md` (+1: row `scene-pictures.ts | copy` in "Files of this kind")

Shape for the later slices: `createScenePictures<Picture>({ loadPicture(href), later(run, ms), onLoaded(map), onFailed() })` returns `{ load() }`. The map is keyed by the `href` of a sprite (`/sprites/<file>`), the same as `SceneThing.picture.href` of the timeline. `load()` does nothing while a try runs and once the set is loaded (`onLoaded` is not called a second time).

## Concern

No slice of the plan that I read names who writes the real browser loader (`loadPicture`: an image element, loaded and decoded) or the real `later`. The goals of Slice 15 (pictures as an argument of the host) and Slice 19 (the page makes the host) do not say it, and a search of the plan and the spec for "new Image", "loader", "decode" found no other place. I added no default loader: the goal of this slice makes it an argument. The orchestrator should give it to Slice 19 (or 15).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-pictures.test.mjs`, tests first, on a stub factory that does nothing | 1 (8 of 8 fail) |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 (8 of 8 pass) |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view`, first run | 1 (4 errors in the new file: `Object.values` of the sheets gave `any`) |
| `npx eslint src/browser/view`, after `Object.values<ScenePicture>` | 0 |
| `npx prettier --check` over the three files of *Change* | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (not in my *Checks*) | 1 (8 errors: 7 in `tests/view/scene.test.mjs`, 1 in `tests/view/scene-frost-contrast.test.mjs`, "the quotation stands in no binding sentence"; none names a file of mine) |

In the failing run, the case "the wait starts only when every request of the first try has ended" stopped on a TypeError against the stub, not on an assertion. I added a precondition assertion (all requests asked) to it before the code, so against the stub it now fails on that assertion; this changed form was not run against the stub.

Not run: the full gate and `progression` (forbidden by the handoff). The foundation check was not run on the slice's base; my diff touches neither the two test files it names nor a decision.

## Own-work check

Requirement most likely unmet: the set holds every picture of the scene, and no other. Check: ran the built factory with a recording loader and compared the asked files with `assets/sprites/`. Result: 33 asked, none missing on disk; not in the set: `camp-clearing.png`, `chest.png`, `forest-scene.png` (the still picture), `login-backdrop.png`, `region-las.png`, `region-pustkowie.png`, `region-zbocze.png`, none of them a picture of the scene's set.

## Walk

The slice alters no behaviour a user sees: nothing uses the module yet.

## Choices

- The map is keyed by the sprite's `href`, not by file name (rejected: file name, which the timeline does not carry). Cost if wrong: one line.
- `later(run, ms)` is the only timer argument; no cancel and no `dispose`, as the host lives as long as the page (rejected: a disposable object). Cost if wrong: a method added.
- A call once the set is loaded is silent (rejected: calling `onLoaded` again). Cost if wrong: Slice 15 has to remember that it got the set.
- The spec's list says "dust, trees and ground"; the ground is the snow tile `forest-ground.png`, as the plan's goal says.

## Adaptations of the plan

None.

## Reaches beyond the dispatch

- `src/browser/sim/data/scene-landscape.ts`, `scene-sprite.ts`, parts of `scene-picture.ts`, `scene-timeline.ts` (by search) and `clock.ts`: the data of the trees and snow, the form of a sprite's URL, how timers are taken.
- The plan's sections of Slices 15 and 19 and searched lines of plan and spec: who supplies the loader and what reads the set.
- A listing and search of the trial `(the trial's worktree)/src/browser` (read only): how it loads pictures.

## Working copies

No worktree or clone. Log files `.runs/executor-13-{red,green,tc,size,fc}.log` stood directly in `.runs/`, not in `.runs/executor-13/` (which was never made); all removed.

## Other places that state what changed

Searched for the list of view modules (`scene-picture.ts`); the table of `guidelines/coding-browser-module.md` is the list that takes a new file, and I added the row. No other count, name or path changed.

## Unread material

None of the named files was skipped. `guidelines/styleguide-browser-view.md`: lines 1-905, 906-1355 and 1356-1765 read, in pages.

## Searches not found or unclear

The real loader of one picture: no slice found that writes it (see Concern).
