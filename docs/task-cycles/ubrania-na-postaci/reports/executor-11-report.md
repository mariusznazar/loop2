# Slice 11 — Outside a fight the living character wears the gear of its run

- **Status:** done
- **Commit:** `5756b9bf` feat: :sparkles: show the gear of the map run on the character outside a fight

## Files (added / removed)

| File | + | - |
|---|---|---|
| src/browser/view/scene-picture.ts | 8 | 0 |
| src/browser/view/scene-timeline.ts | 21 | 2 |
| tests/view/scene-clothes.test.mjs (new) | 134 | 0 |
| tests/view/scene-timeline-fixture.mjs | 48 | 6 |
| tests/view/scene-timeline.test.mjs | 3 | 4 |
| tests/view/scene-described-movement.test.mjs | 3 | 2 |
| tests/view/scene-round.test.mjs | 2 | 1 |
| tests/view/scene-fight-end.test.mjs (outside *Change*) | 2 | 0 |

The drawing of the scene now carries the dress of `run.character.gear` and the columns of the layers' frames pictures. Standing and running are a ready figure of layers, a described movement is dressed, and the bend sheet stays one picture. The fight (`scene-fight-shown.ts`) and death (`fallenThing`) are untouched.

## Checks

- Test written first, `npm test -- tests/view/scene-clothes.test.mjs` before the code: exit non-zero, 0 of 8 pass. In that run six cases failed on the assertion and the two loaded-save cases on a setup error of the test (`hideCarrier` has no piece; then an unstamped save). After the fix of the test I put the two source files of `HEAD~1` back, built and ran `node --test tests/view/scene-clothes.test.mjs`: 8 of 8 fail on the assertion (`actual: ['parts']`). With the code restored: 8 of 8 pass.
- `node --test --test-concurrency=2` through the heavy queue, after `npm run build`, on every `tests/view/scene-*.test.mjs` plus `end-window-game`, `run-screen`, `drawings-page`: exit 0, 822 of 822. This covers every test file of *Checks*. I ran them through `node --test`, not `npm test -- <file>`, since `scripts/test.py` takes one file only.
- `npm run typecheck`: exit 0.
- `npx eslint` on the changed source and scene test files: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold. `npx prettier --check src tests/view`: clean.
- `python -B .the-way/elements/common/foundation_check.py`: first exit 1 (two quotations of D-540 in the new test did not begin a sentence), after the fix exit 0, 0 errors.
- Not run: the full gate (`npm test`), per the limits of this computer; `tests/quality` apart from the size rule.

### Tests that failed after the code

The first run of the scene set had 5 failures: 2 in the new test (setup, above) and 3 existing tests. On the slice's base (worktree of `4d284d25`, built) `scene-fight-end`, `scene-round` and `scene-timeline` pass, 77 of 77, so all three were mine to fix. Each asserted on a detail of one-picture drawing while the requirement (task items 3 and 4) asks for layers:

- `scene-fight-end.test.mjs` "at the stop of a discovery ... stands ready": the expected figure is now built with `dressOf("elementalMage", null)`. File outside *Change*.
- `scene-round.test.mjs` "each crossing starts on the first frame": reads the frame through `image()`.
- `scene-timeline.test.mjs` "the walking character faces the way it walks": reads `mirrored` from the layers.

Also changed: `showing()` of `scene-described-movement.test.mjs` finds the torso in `mage-body-parts.png`; in `scene-timeline.test.mjs` the stale comment "a figure put together from parts has no grey of its own" and its `?? false` are gone.

## Own-work check

- Requirement most likely missed: in a fight whose turns are planned the character keeps the starting clothes. Probe on the built code, a wolf fight with `fiberCap` and `furTunic` on: with a planned fight the character is `/sprites/mage-idle.png`; with no plan it is `mage-body`, `mage-fur-tunic`, `mage-start-legs`, `mage-fiber-cap`. As required. No permanent test holds it, since Slice 14 changes it.

## Walk

Run on Windows 11, Chromium of Playwright CLI 0.1.22, headless, drawing on the card (`ANGLE (NVIDIA GeForce RTX 3070 Ti, Direct3D11)`, no still picture), `npm run local` at `https://127.0.0.1:49694` (computer, 1280 px) and `https://127.0.0.1:53593` (phone, 360 px, touch). States were composed with the simulation's functions and sent by the save request. Console: no errors. Verdicts rest on stills of the scene that I looked at; the canvas gives nothing to read.

| Case | By what | Verdict |
|---|---|---|
| Without gear the character stands as today, both characters, both layouts | scene in the browser | pass |
| A saved run with gear shows it at once on load, while paused, both characters, both layouts | scene | pass (cap, kaftan, leggings, shield, carrier) |
| „Załóż · kaftan z futra” ends and the kaftan changes, both characters | scene at minute 2 and 25 | pass (mage and craftsman, both layouts) |
| The cap wears out and the own head shows again (mage's hat, craftsman's hair) | scene at minute 41 to 47 | pass |
| Running to the right edge in the gear, both characters, both layouts | scene at about 3.1 to 3.5 s | pass |
| The described movement of „Eksploruj” and of „Załóż” in the gear | scene | pass |
| Badge over the head where it stood | scene | pass |
| Side observation | scene | the badge of „Eksploruj” at the right edge of the frame is cut at the edge (its progress bar), both layouts |

**Not checked:** motion from a stream of frames (stills only); described movements other than „Eksploruj” and „Załóż” (gathering among them); bending (no action uses it); glow of Otulina and reduced motion in the browser (tests only). **Left to later slices:** clothes in a planned fight (Slice 14), dying and lying dead (Slice 12).

**Outside the task's scope:** the cut badge above. `badgePlace` is not changed by this slice; I did not look at it on the base.

**Screenshot for the request** (computer layout; no account on it):

![The scene: mage during „Załóż”, in the fur kaftan, with the cap worn out, and the craftsman running](https://github.com/mariusznazar/screenshots/blob/d78468b93b8b59e3c987c9c08be3110cd443b623/loop2/ubrania-na-postaci/slice11-scene-in-gear.png?raw=true)

## Choices

- `drawing.mage` gets `dress` and `columns`. Rejected: asking `dressOf` in the timeline, which does not see the state.
- The helper `onSheet` stands in `scene-timeline.ts`. Rejected: `scene-thing.ts`, outside *Change*; `scene-fight-shown.ts` cannot import from the timeline, so Slice 14 may need to move it. Cost if wrong: one move.
- In the fixture, `fileOf` of a dressed figure from parts still answers `<who>-parts.png`. Rejected: renaming every expectation to `<who>-body-parts.png`, which names a file and not what shows.
- The fixture writes the columns of the motions out as literals, not from `SCENE_LAYER_SHEETS`.

## Other places that state what changed

Searched for statements that only a described movement gives the character a figure of layers, or that it stands on a sheet ("figure of a described movement", "figure put together", "in its own cells", "character on its sheet", „w ruchu z opisu może być figurą”, "no grey of its own").

- Changed: the comment in `tests/view/scene-timeline.test.mjs`.
- Named only, outside *Change*:
  - `guidelines/styleguide-browser-view.md:1885` — „mag (w ruchu z opisu może być figurą z kilku obrazków w jednej płaszczyźnie, D-711 ...)”; now also standing and running.
  - `src/browser/view/scene-thing.ts:61` — "A thing drawn as layers of pictures, the figure of a described movement"; a ready figure is one too.
- Code taken over: none.

## Reaches beyond the dispatch

`src/browser/view/scene-figure.ts`, `scene-fight-shown.ts`, `scene-pictures.ts`, `sim/data/worn-things.ts`, `SCENE_LAYER_SHEETS` in `sim/data/scene.ts` (how a figure is built and what is loaded); `tests/sim/clothing.test.mjs`, `tests/sim/gear-acts.test.mjs` (how to make a worn run); `tests/quality/eslint-size-rules.mjs` (thresholds); `compose-state.mjs` of loop2-play (composing a state).

## Working copies

All stood under `.runs/executor-11/` and are removed with that directory: walk scripts, composed states, screenshots, probes, a clone of the screenshots repository, and a worktree of the base `4d284d25` (`.runs/executor-11/base`, removed with `git worktree remove --force` and pruned; its `node_modules` junction deleted first, the worktree's `node_modules` intact). Local starts stopped, browser closed.

**Unread material:** none.

**Searches not found or unclear:** none.
