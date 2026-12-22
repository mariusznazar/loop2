# Executor report, slice 23

**Status:** done with concerns

## Commits (not pushed)
- `b4c0da2f` refactor: :recycle: move the sheet of the scene and the box of a sprite to their own file
- `a33a1ddb` feat: :sparkles: stand the met craftsman on the scene and run it off after the discovery

## Files changed (added / removed over ce8ee062..HEAD: 370 / 60)
- `src/browser/view/scene-archetype-figure.tsx` (new, 65): the standing figure and its run off.
- `src/browser/view/scene-sheet.tsx` (new, 51): `Sheet`, `boxOf`, `percent`, moved unchanged out of `scene.tsx`.
- `src/browser/view/scene.tsx`: places the component, ends the run off (animation end and cancel), and under reduced motion ends a walk at once. `Scene` went from 185 to 195 lines of code.
- `src/browser/view/camp.tsx`, `src/browser/view/character-figure.tsx`: the import of `Sheet` only.
- `src/browser/run-screen.css`: the figure's rules, the layer comment, the two comments on the death sheet's frames.
- `guidelines/styleguide-browser-view.md`: the layer order, how the figure leaves, the new files. No new role or token value.
- `tests/view/scene-archetype-figure.test.mjs` (new, 3 cases).

## Adaptations of the plan
- **A move outside *Change*.** The new component needs `Sheet`, `boxOf` and `percent`, which stood in `scene.tsx`, the file that imports the component. Rejected: importing them back (a cycle between the two files) or copying them (repeated code). Hence `scene-sheet.tsx` and the two import lines. Cost if wrong: one file and three imports to fold back.
- **Reduced motion** (the orchestrator's note 1): `walkBegun` in `scene.tsx` applies `walkEnded` right after `walkStarted` where the system asks for less motion. The mage keeps the walk's facing and the craftsman stands beside the drawn place. Rejected: `from = place` in `walkStarted`, which would lose the turn toward the walk. Cost if wrong: a few lines.

## Choices
- The run off takes 300 ms as an effect of an ordinary event (class `scene-effect`), with the creature's keyframes `scene-creature-out`; under reduced motion it stands still for those 300 ms.
- The figure lies over the creature's layer and under the mage's, so the glow of Otulina is not painted over by it and it is not painted over the glow.
- The standing figure gets no frame animation: it exists only at the stop, where every animation is held on the first frame.

## Checks
- Failing first: `npm test -- tests/view/scene-archetype-figure.test.mjs`, exit 1, 3 of 3 fail on their assertions (no `.scene-figure`; the walk not over under reduced motion). After the code: exit 0, 3/3.
- `npm test -- tests/view/scene.test.mjs` exit 0 (75/75, also after the move); `scene-otulina` 0 (5/5); `scene-archetype` 0 (8/8); `icons` 0 (51/51).
- `npm test -- tests/invariants/test_browser_view_token_values.py`, `tests/invariants/test_cross_part_imports.py`, `tests/quality/test_function_and_file_size.py`, `tests/quality/test_quality_invariants.py`: exit 0.
- `npm run build` exit 0; `foundation_check.py` 0 errors; `npx eslint` on the changed files exit 0.
- `npx prettier --check`: the code, stylesheet and test pass; `guidelines/styleguide-browser-view.md` is reported, and is reported the same at HEAD before my edit of it (exit 1).
- Not run: full `npm test`, `progression` (the handoff's limits).

## Own-work check
Most likely miss: the craftsman stands beside where the mage is drawn, not where the next action leads, in the browser too. Checked with a live meeting while „Eksploruj” was followed by „Zbierz — Patyk”: the mage held at 275 (walk held on its first frame), the craftsman at 247, facing each other. It passed.

## Walk
Windows 11, Chromium through playwright-cli, local start `https://127.0.0.1:59282`. States composed with the simulation (Zbocze, one game minute before the meeting) and sent by the save request. Positions read from the DOM in pixels of the scene's picture (left edge of the 64 px frame).

| Case | By what | Verdict |
|---|---|---|
| At the meeting the craftsman stands beside where the mage is drawn (held walk), facing each other; at the right edge he is on the left | screen, DOM read | pass: mage 275, craftsman 247 facing right, mage facing left |
| After „Wznów” he runs to the right edge on the run sheet and is gone; the mage turns the way it walks | per-frame DOM reading | pass: 247 to 333 in about 300 ms, frames step, then removed; mage walks to 42 |
| A scene drawn first at the stop (after a load) puts him beside the place of the next action | screen after reload | pass: mage 42, craftsman 70 facing left |
| A wolf attacking in the same minute | composed stop with a fight, screen | pass: wolf 191, mage 144, craftsman 116, nothing on another figure (the scuffle cloud lies between mage and wolf, as at every fight) |
| Reduced motion (`emulateMedia`), live meeting and „Wznów” | DOM read, per-frame reading | pass: walk over at once, mage 42, craftsman 70; after „Wznów” stands still at 70 for about 300 ms and goes |
| Phone width 360 px | DOM read, screenshot | pass: the scene 336 px, the figure inside, scrollWidth 360 |
| Side observation | console, screen | 0 errors after the sign-in. At the sticks the craftsman stands partly over the stick prop, which no requirement forbids |

**Not checked:** a touch session (no control changed); Firefox and Edge; the player's pause while he runs off (the stylesheet's stop rule holds every animation, not seen in the browser); a walk under way to the same place as the next action when the stop begins (note 2 of the handoff; not built here); a meeting in the minute the map run ends (held by the unit tests of slice 22).

**Errors outside the task's scope:** none seen.

## Screenshots (repository `mariusznazar/screenshots`, commit `04279c97577749274d28185f0cb531ba6d314ffa`)
- ![the craftsman beside the mage at the stop, computer layout](https://github.com/mariusznazar/screenshots/blob/04279c97577749274d28185f0cb531ba6d314ffa/loop2/spotkanie-rzemieslnika/slice-23-craftsman-stands.png?raw=true)
- ![the craftsman on the other side of the mage from an attacking wolf](https://github.com/mariusznazar/screenshots/blob/04279c97577749274d28185f0cb531ba6d314ffa/loop2/spotkanie-rzemieslnika/slice-23-craftsman-and-wolf.png?raw=true)
- ![the craftsman at the stop, phone width](https://github.com/mariusznazar/screenshots/blob/04279c97577749274d28185f0cb531ba6d314ffa/loop2/spotkanie-rzemieslnika/slice-23-craftsman-phone.png?raw=true)

**Concern:** a global `pre-push` hook on this computer refused the push to `main` of the screenshot repository. I did not override it; the commit is on the branch `loop2-spotkanie-slice-23` there. The links stay good as long as that branch exists (or is merged into `main`).

## Reach beyond the dispatch
`guidelines/coding-browser-module.md` table rows and `scene-memory.ts` (the memory's shape and `walkStarted`); `src/browser/styles.css`, the frame rule; `tests/view/scene-archetype.test.mjs`, `scene.test.mjs`, `scene-otulina.test.mjs` for the test's shape; `game-view.ts`, the reduced-motion query; `sim/data/maps.ts`, `archetypes.ts`, `tests/sim/understanding-fixture.mjs` for the composed states.

## Working copies
`.runs/executor-23/` (composing script, saved documents, browser scripts, screenshots, a clone of the screenshot repository): removed. My two files under `.playwright-cli/` removed; older files there are not mine and stay. The browser was closed and the local start stopped.

**Other places that state what changed:** searched for the six-frame death and its 960 ms, the order of the scene's layers, and `Sheet` as part of `scene.tsx`. Changed: the two comments of `run-screen.css`, its layer comment, the header of `scene.tsx`, the styleguide's layer rule and file lists. Read and left, still true: the comment on the mage's death sheet in `src/browser/sim/data/scene.ts` and the mage's sheet test in `tests/view/scene-picture.test.mjs:1477` (both speak of the mage's own sheet).
- Repeat named, not merged (outside *Change*): `prefersReducedMotion` in `src/browser/view/scene.tsx` asks the same query as `prefersReducedMotion` in `src/browser/view/game-view.ts:163`; the scene's one reads the window of its element.

**Unread material:** `src/browser/sim/data/scene.ts:1-120`, `run-screen.css` and `guidelines/styleguide-browser-view.md` were read in the ranges named or needed; of the styleguide, only the lines of the scene and of the section "The screen of a map run", not the whole file. `task.md` was not opened; its points 5 and 13 were read in the handoff. The foundation entries, `guidelines/coding.md`, `testing.md`, `coding-browser-module.md` and `src/browser/AGENTS.md` were read whole.

**Searches not found or unclear:** none.
