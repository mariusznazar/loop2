# Slice 14 — the light's colours and strengths in the token file

**Status:** done with concerns (see "Concerns").

## Commit and files

Commit `4576aa57` — `feat: :sparkles: read the colours and strengths of the scene's light from the tokens` (base `01f4135e`).

| File | Added | Removed |
|---|---|---|
| `src/browser/tokens.css` | 13 | 0 |
| `src/browser/view/scene-look.ts` (new) | 89 | 0 |
| `tests/view/scene-look.test.mjs` (new) | 118 | 0 |
| `guidelines/coding-browser-module.md` (row `scene-look.ts`, `copy`) | 1 | 0 |

## What it gives

- `readSceneLook(styles)` in `scene-look.ts`, `styles` being anything with `getPropertyValue` (a later slice passes `getComputedStyle(...)` of an element of the page). Type `SceneLook`. Fields: `sky`, `daylightAbove{colour,strength}`, `daylightSide{colour,strength}`, `firelight{colour,strength,smallShare}`, `fogStrength`, `shadowStrength`, `glowStrength`, `blurStrength`, `tint{cool,warm}{colour,opacity}`, `chill{colour,opacity}`, `frost{fill,outline,crystal}`, `specks{bright,faint}`, `otulinaGlow{colour,coreOpacity,rimOpacity}`. Colours are numbers `0xRRGGBB`.
- `SceneLookError` with `token`, thrown for a missing token, a colour not written `#rrggbb`, a strength not a plain non-negative finite number. No default.
- New tokens (first values from the trial): `--scene-daylight-above` `#d8c4e0` / `-strength` 2.19, `--scene-daylight-side` `#ffd6a8` / `-strength` 2.47, `--scene-firelight` `#ff8a3a` / `-strength` 8.5 / `-small-share` 0.55, `--scene-fog-strength` 0.02, `--scene-shadow-strength` 1, `--scene-glow-strength` 0.26, `--scene-blur-strength` 2.2. `--scene-chill` and `--scene-chill-opacity` are unchanged.

## Concerns

- The values are not judged on screenshots yet (Slices 30 to 33 do it), and no source comment names a screenshot.
- The source comments name "the trial of the scene on three.js made before the task". The trial is not saved in git, so a reviewer cannot verify the values from the repository. The styleguide rule "Every value with its source" lists the loop game or its palette as the places an agent's choice is read from; the trial is neither.
- The strengths are in the units of the trial's scene: light intensities beside its ACES tone mapping at exposure 0.92, the fog as a density per unit of its world distance, the blur as a radius in scene pixels at the top edge. Slices 30 and 31 may have to retune them for their geometry and then restate the unit in the comment.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/scene-look.test.mjs` (empty stub, test written first) | 1 | assertions failed: no error thrown, `undefined` in place of the look |
| `npm test -- tests/view/scene-look.test.mjs` (final, after Prettier) | 0 | 4 pass |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 | |
| `npm test -- tests/forest-scene.test.mjs` | 0 | reads `--scene-sky` |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view tests/view/scene-look.test.mjs` | 0 | |
| `npx prettier --check` over the four files | 1 | the test file only; fixed with `prettier --write` |
| `npx prettier --check` over the four files, again | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | non-zero | 8 errors, all quotations in `tests/view/scene.test.mjs` and `scene-frost-contrast.test.mjs`; the output on a copy of base `01f4135e` is identical, so none is this slice's |

Not run: the full gate and `progression` (the handoff forbids them). No check ran over 15 minutes.

## Own-work check

Requirement most likely unmet: the reader takes the tokens "from the styles of the page" — the Node test feeds it text parsed from the file, so a real computed style could answer in another form and make every entry throw. Check: the built module and the real `tokens.css` loaded into Chromium (Playwright), `readSceneLook(getComputedStyle(document.documentElement))`. Result: every field read, with the expected numbers, no error.

## Walk of the running product

The slice alters no behaviour a user sees: nothing calls `readSceneLook` yet, and the new tokens are read by no stylesheet. No screen changes, so `ui_check.md` and `walkthrough.md` do not apply.

## Choices (way rejected; cost if wrong)

- The reader takes a `getPropertyValue` object, not a document or element (rejected: reading the document itself; cost: one line at the caller).
- The test asserts which token feeds which field with made-up values, and on the real file only that it reads and that each token is required (rejected: asserting today's values, which Slices 30 to 33 retune; cost: a wrong first value is left to the screenshots).
- No range check on opacities and shares (rejected: bounding them to 1; cost: a value over 1 passes the reader).
- Only the lights the spec lists: the trial's ground colour of the sky light and its front fill light are not taken over, and the threshold and radius of its bloom are not tokens (rejected: tokens nobody asked for; cost: a later slice adds them).
- `--scene-sky` is read too, as the colour of the fog.

## Reaches beyond the dispatch

- The trial (read only, nothing run or written there): `src/browser/view/stage.ts` lines 20–58, 99–100, 157, 222–225, for the first values.
- `plan.md`, lines found by search for `scene-look`, `fog`, `blur`, `glow` (Slices 30, 31 and their checks), and `spec.md` line 180: to see how the reader is used later.
- `src/browser/view/scene-pictures.ts`, `tests/forest-scene.test.mjs`, the head of `tests/invariants/test_design_token_sources.py`: conventions and the one other reader of a scene token.

## Working copies

All under `.runs/executor-14/`, all removed: a one-off script that inserted the tokens and the table row; a detached worktree `.runs/executor-14/base` of `01f4135e` for the foundation check (removed with `git worktree remove --force` and `git worktree prune`); a classic-script copy of the built module, `look.js`, for the Chromium probe. Two text files of the foundation check's output under `.runs/`, removed.

## Other places that state what changed

Searched `--scene-` and `getPropertyValue`/`getComputedStyle` over `src`, `tests`, `guidelines`, `foundations`, and checked the module table of `guidelines/coding-browser-module.md`. Changed: that table (in *Change*). No other place states a list or a count that the new tokens or file alter.

## Unread material

none

## Searches not found or unclear

- The styleguide rule "Every value with its source" names no kind of source for a value read from a trial outside the repository; the comments use the kind "the agent's choice".
