# Executor report — slice 16 of `czary-maga`: the scene draws Otulina's layer

**Status:** done

**Base:** `c0dd2ea643506c2c5d1453ade473ee3b4a2c4b71` (branch `task/czary-maga`, worktree `the task's worktree`). Pinned the-way: `45802dc2`, as the worktree's `.the-way` shows.

## Commits

| Commit | Subject |
|---|---|
| `9e0e960e` | `test: :white_check_mark: the lasting layer of Otulina, written first and failing ...` (test file and the empty stub component) |
| `351ceb4b` | `feat: :sparkles: the scene draws the lasting layer of Otulina ...` (component and the placement in `Scene`) |

Both commits by explicit path. No uncommitted work remains in the worktree.

## Files changed (against the base `c0dd2ea6`)

| File | Added | Removed | Note |
|---|---|---|---|
| `src/browser/view/scene-otulina.tsx` | 15 | 0 | new |
| `src/browser/view/scene.tsx` | 2 | 0 | one import line and one call `<SceneOtulina state={state} />` |
| `tests/view/scene-otulina.test.mjs` | 207 | 0 | new |

## Checks (exit codes)

1. `npm run build` — exit 0 (run once with the stub, once with the implementation).
2. **Red run, written first:** `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs` with the stub that returns `null` — **exit 1**. Failing: "while Otulina lasts the scene holds its layer once, over the mage and under the tint" (`exactly one layer of Otulina: expected 1, got 0`), "the layer stands for as long as Otulina lasts and goes when the reading ends it", "Otulina that holds blows stands its layer while blows are left, and it goes when they are gone", "the layer stands in the pause, at a discovery, at a death and at a completion" (`the layer stands at paused: expected 1, got 0`). The fifth case, "the mage stays where it stands at „Otul”, „Wyczuj — stick” and „Odnów — club”, with no walk", **passed** in the red run. It guards the existing behaviour (`placeOf` keeps the reached place for actions with no place), so it was not a failing-first case; that is stated, not hidden.
3. `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs` after the implementation — **exit 0**, 5 of 5 pass.
4. `node scripts/test-node-file.mjs tests/view/scene.test.mjs` — **exit 0**.
5. `node scripts/test-node-file.mjs tests/view/scene-picture.test.mjs` — **exit 0**.
6. `python -B scripts/test.py tests/quality/test_function_and_file_size.py` — **exit 0** ("Ran 2 tests … OK"). `Scene` stays within the size rule (D-425); the file is over 800 raw lines but the rule counts code lines.
7. `npm run typecheck` — **exit 0**.
8. `python -B .the-way/elements/common/foundation_check.py` — **exit 0** ("0 errors").

Not run: `npm test` and any full gate (forbidden by the handoff). No CI or invariant check was in the slice's list.

## Implementation

- `SceneOtulina({ state })` reads the map run through `wrapLeft(state.run)` from `src/browser/sim/spells.ts` (slice 8's query). It returns `null` while no run is on, or where Otulina does not last; otherwise one `<div className="scene-otulina" />`. It keeps nothing between readings: the layer is a state of the scene, so it stands in the pause, at the discovery, at the death and at the completion, because `state.run` still carries the Otulina then.
- In `Scene` it is placed directly before the tint's element: over the mage and every other drawn part before it, under the tint.
- No stylesheet rule was added. Nothing in `src/browser/*.css` selects the element (checked by grep for `.scene >`, `.scene *` and `> div`), so it has no box and no paint. The look is slice 17's.

## Own-work check

- **Weakest requirement:** that the layer stands "as a state, not an effect", also in the pause and at the three moments. The test sets those standings by hand on the state (`paused: true`, `discovery`, `death`, `completion`), not by playing a real pause or a real death through the game, so the test proves the component reads the state, not the whole game flow.
- **Check made:** the four standings in one case, each asserting one element; and a case that draws a lasting Otulina with blows left and then `wrap: null`.
- **Result:** all standings show one layer; the layer leaves at `wrap: null`. The "break" is `wrap: null` in the code: `src/browser/sim/combat-spells.ts` returns `null` when the last blow goes (line 106), so the test represents the break as the code does.

## Walk (`walkthrough.md`)

The slice alters no behaviour a user sees: the layer is an empty element with a class and no rule, so the running product looks and plays the same until slice 17 adds the look. No screenshot, no browser run, and no `ui_check.md` screenshot were made for that reason.

## Choices (with the way rejected and its cost if wrong)

1. **Layer placed directly before the tint, after the flying-icon effect** (not right after the mage's element, before the scuffle). Rejected: directly after the mage. Cost if wrong: a flying icon is painted under the Otulina layer instead of over it; slice 17 can move the element with one line.
2. **The component reads the state itself** (`state` prop, `wrapLeft` inside), instead of `Scene` computing a boolean. Rejected: a boolean prop from `Scene`. Cost: none now; the scene's line count grows by one line in `Scene` only.
3. **No CSS rule and no colour in the component** (a class only), since the look and its colours are slice 17's and the styleguide forbids literal colours in TypeScript. Rejected: a placeholder rule. Cost: the layer is invisible until slice 17.
4. **The test file duplicates the scene test's game builder** (`sent()`, `withRun`, `mounted`, `one`, `layersOf`) instead of extracting a shared helper, to leave `tests/view/scene.test.mjs` untouched. Rejected: a shared helper module. Cost: about 60 duplicated lines to keep in step if the builder changes.
5. **The "mage stays" case passed in the red run** (a guard, not failing-first), as explained in check 2.

## Reaches beyond the handoff

- `src/browser/sim/spells.ts` lines 1–140 (the query `wrapLeft`, `castWrap`, `wrapMinute` and the file's exports), read for the query's shape.
- `src/browser/view/scene-picture.ts` around `sceneDrawing` (lines 540–570), read to see how `state.run` feeds the drawing.
- `src/browser/sim/combat-spells.ts` lines 99–106 (the break of the blows gives `null`), to confirm the break representation.
- `src/browser/sim/types.ts` and `src/browser/sim/data/actions.ts` by grep, to confirm `wrap`, `sense`, `renew` and the item `club`.
- `tests/view/scene.test.mjs` lines 58–128, 309–338, 493–516, 517–538, 851–906, 1473–1556 and `tests/view/page-document.mjs` lines 93–124, read for the helpers the new test copies.
- `tests/view/body-row-otulina.test.mjs` lines 1–80, to see how Otulina states are built in an existing test.

## Unread material

- `.runs/task-cycles/czary-maga/task.md:38`, `:90-95`, `:161-163`: not opened; the handoff quotes these passages word for word and I worked from the quotes.
- `guidelines/testing.md`: read lines 1–192 of 510; lines 193–510 not read (its section "Trust boundaries" and the table of test levels were in the read part; the trust-boundary table of the rest is for other parts).
- `guidelines/styleguide-browser-view.md`: read lines 1–518 of 2214; the rest not read. The part of it that binds this slice (no colour in TypeScript, the rule of a stylesheet per screen, `Every value with its source`) is in the read part. The rest was not read because the file is 2214 lines and the slice adds no look.
- `foundations/decisions.md` D-316 (12333–12472), D-317 (12473–12566) and D-318 (12567–12607): read whole.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (partly, as above), `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read whole (except styleguide, see above).
- `src/browser/view/scene.tsx` lines 634–837 and the rest of the file: read whole.

## Searches not found or unclear

- The handoff says `Scene` stands "at 184 of 200 lines". The function spans 204 raw lines (634–837). The size rule counts code lines without comments and blank lines, and it passed, so no mismatch in the result; only the handoff's phrasing differs.
- No `.claude/skills/loop2-scene-art/SKILL.md` was read; the handoff does not name it for this slice (the look is slice 17's).

## Problems observed

- None blocking. The worktree's `node_modules` is the junction to the main checkout (checked, not touched).

## Working copies

None made. My check output logs in `.runs/executor-16-*` (build, red run, green runs, size, typecheck, foundation) were summarised above and are removed before I return.
