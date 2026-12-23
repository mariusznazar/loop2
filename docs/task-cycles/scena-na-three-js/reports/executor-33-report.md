# Report: executor of slice 33 — the luminance of the snow and the contrast of the frost

- **Status:** done
- **Commit:** 4bfaa389 on `task/scena-na-three-js`, base 79ad381d

## Files

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/scene-frost-contrast.test.mjs` | 70 | 20 |
| `src/browser/tokens.css` | 1 | 1 |

`assets/sprites/forest-scene.png` is unchanged, because `--scene-sky` did not need to change. So the risk named in the section (a changed still picture) did not arise.

## The change

`--scene-frost-outline`: `#3c7289` (luminance 0.148) to `#234756` (0.055), same hue, darker. Fill, crystals, sky and shadows are unchanged. No bound was moved.

## Luminance bound

Square of 8 × 8 scene pixels, x 230–237, y 126–133 (from the scene's top left). It is over 64 px from the fire, below line 122, above the outer 16 px, with no shadow, figure or speck. States on the map „Las — głębiej”, no fire, no frost, clock held.

| Size | Streak 0 | Required (540) | After completion | Largest / smallest |
| --- | --- | --- | --- | --- |
| 672 × 304 | 0.59201 | 0.59230 | 0.59083 | 1.0025 |
| 336 × 152 | 0.59599 | 0.59623 | 0.59491 | 1.0022 |

Bound 1.024: held.

## Frost contrast

Darkest and lightest colour, both sizes together. The test holds these literals.

| State | Snow | Sky |
| --- | --- | --- |
| streak 0 | `#869eab` `#bfcecf` | `#8f938e` `#afb2b0` |
| streak 0, full flame | `#869eab` `#e6e3dc` | same |
| half (270) | `#8f9e99` `#c7cdbd` | `#97937d` `#b7b29f` |
| half, full flame | `#8f9e99` `#ede2ca` | same |
| required | `#a29a81` `#d9caa6` | `#a78f66` `#c7ae87` |
| required, full flame | `#a29a81` `#f9dfc3` | same |
| completion | `#ae9777` `#e2c7a2` | `#b28b5c` `#d2aa7e` |
| completion, full flame | `#ae9777` `#fadecb` | same |
| death of cold | `#7b9cd5` `#b9cce7` | `#8199ca` `#a1b2d8` |
| death of cold, full flame | `#7b9cd5` `#e7eaef` | same |

| Least ratio of the new outline | Against snow | Against sky |
| --- | --- | --- |
| Edge states | 3.55 | 3.19 |
| Death of cold | 3.59 | 3.48 |

The old outline gave 1.89 on the darkest snow at streak 0 (the failing run). The fill alone gives about 2.7 on the darkest snow.

**Method.** Screenshots of the built game at density 1. Pixels are classed as sky or snow by line 80 and as tree from the forest data (`analyze.mjs`). One screenshot pixel around each tree is left out, because at its edge the card takes either neighbour: without it, 266 pixels under luminance 0.25 show up, all of them within one pixel of a tree and none elsewhere. After a death, the rectangle x 60–159, y 100–136 (props, fire, fallen mage) is left out of the darkest colours.

- The lightest colour of "death of cold, full flame", `#e7eaef`, comes from the run without that rectangle (`measured-norect.json`). It may be a lit pixel of the fire rather than snow. It only raises the upper end, where the outline passes by a wide margin.
- The darkest sky (0.287, at 310, 13) is beside the top of the right pine, where the blur mixes some crown into it. It was kept, which is the stricter choice.

**The cold layer's tints.** A death of cold met the cool tint alone. Deaths composed at streak 0, 270 and 540 gave identical colours. `tintShown` in `scene-picture.ts` sets the tint at its goal at once when the map run is not going, and the loss of health from cold has reset the streak by then. The three states therefore stand as one in the test.

**The test's second check.** The outline alone is asked of the edge states. "Outline or fill" is asked of the death-of-cold states, where the frost is 16 px thick. The hand check of the helper is unchanged.

**The changed test.** The five snow samples of the old test, "no tint" among them, are replaced. The cause is in the requirement (To do 10): the light of the new scene gives other colours, and no state of it is without a tint.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/view/scene-frost-contrast.test.mjs`, new test with the old token | 1 (both contrast tests, on the ratio) |
| the same, final | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/forest-scene.test.mjs` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" (the error of slices 29–32 on the old quotation is gone) |
| `npx eslint` on the test, `npx prettier --check` on both files | 0 |

- The other five checks of the section ran before the last edits of the test (literals of the lightest snow, its comment). After those, only the contrast test, Prettier and, after the literals, ESLint and the foundation check ran again.
- Not run: the full gate and `progression` (handoff). No check ran over 15 minutes.

## Own-work check

The requirement most likely missed: "every pixel of snow and of sky within the outer 16". My first mask left a figure rectangle out in every state, which dropped lit snow on line 136. A second run without it changed the lightest snow of the four full-flame edge states, and the literals were corrected. The darkest colours, which decide the ratios, did not change.

## The walk

The change alters what the player sees: the frost's inner outline is darker. Windows 11, Chrome through playwright-cli, a local start at `https://127.0.0.1:64633`, made-up account `walk33@example.test`, states composed with the simulation and sent by the save request.

| Case | By what | Verdict |
| --- | --- | --- |
| Frost at 1, 8, 16 px at streak 0, and 1 and 16 px at streak 540, both sizes | screenshots, pixel count of the outline colour | right: the same counts as with the old colour, all in `#234756`, none in `#3c7289` |
| Frost over the cold layer of a death of cold, both sizes | the same | right |
| Snow and sky at the four streak states, with and without the full flame, and after a death | screenshots, `analyze.mjs` | measured above; every ratio at least 3:1 |
| Luminance of the snow across streak 0, required, completion | the same | right: 1.0025 |
| Renderer, from the game's own canvas, still picture absent | 38 readings in the two kept logs | `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, still 0 |
| Side observation | console at the end: 0 messages | it holds only what came after the last reload |

### What I did not check

- The contrast of the frost under the player's pause (the page's grey filter): not among the spec's states.
- Another browser, card, system or a real phone; a density other than 1.
- The cold layer part way through the fall.
- The walk, the loss of a streak and the Otulina glow as separate states of the frost measurement: the spec does not list them.
- The chronicle was not saved: no error was seen.

### Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/scena-na-three-js`. Only the scene is in them. I looked at each before the push.

![Frost, old outline on the left and new on the right: 1, 8, 16 px, 16 px at streak 540, death of cold](https://github.com/mariusznazar/screenshots/blob/541b94cbb7fba6573b6664cf735357072bc9ac30/loop2/scena-na-three-js/slice-33-frost.png?raw=true)

![The small size, old and new: 1 px, 16 px at streak 540, death of cold](https://github.com/mariusznazar/screenshots/blob/541b94cbb7fba6573b6664cf735357072bc9ac30/loop2/scena-na-three-js/slice-33-frost-small.png?raw=true)

![The light: streak 0, half, required, completion, then full flame at streak 0 and at completion](https://github.com/mariusznazar/screenshots/blob/541b94cbb7fba6573b6664cf735357072bc9ac30/loop2/scena-na-three-js/slice-33-light.png?raw=true)

## Input and commands of the measurement

In `reports/executor-33-probe/`. Their paths point at `.runs/executor-33/`, now removed. From the worktree's root:

1. `npm run build`, then `node .runs/executor-33/compose.mjs . .runs/executor-33/acts` (the saved documents).
2. `npm run local`; `playwright-cli -s=s33 open <address>`; `playwright-cli -s=s33 run-code --filename .runs/executor-33/register.js`.
3. `node .runs/executor-33/shoot.mjs s0 half req done s0Fire halfFire reqFire doneFire`, then the same with `cold0 cold270 cold540 cold0Fire cold270Fire cold540Fire` (screenshots into `shots/`).
4. `node .runs/executor-33/analyze.mjs` (`measured.json`); `analyze3.mjs` is the run without the rectangle.

The server serves the tokens of the last build, so a changed token needs `npm run build` before new screenshots.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| Outline `#234756` | a weaker shadow or a lighter sky: they would change the look of the scene and the still picture | a heavier inner edge of the frost; one token |
| Fill and crystals kept | a new fill: the outline alone already holds | none |
| The source comment names the agent's choice under D-271 | keeping Mariusz's preview as the source of a value he did not choose | a comment only |
| Test literals for both sizes together | a set per size | none |

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/` (`slice.md`, `walkthrough.md`, `ui_check.md`), as the method names them.
- `.the-way/elements/decisions/template.md`: the form of the line `decision:`.
- `view/stage.ts`, `stage-finish.ts`, `stage-overlay.ts`, `stage-landscape.ts`, `stage-light.ts`, `scene-depth.ts`, parts of `scene-timeline.ts` and `scene-picture.ts`, `scripts/forest-scene.mjs`, `tests/forest-scene.test.mjs`, parts of `sim/data/`: the states, the classing of pixels, the tint at a death.
- The probes and reports of slices 31 and 32.
- The trial was not read.

## Working copies

- `.runs/executor-33/` (with the clone of the screenshots) and `.playwright-cli/`: removed. I also copied a few of my screenshots to `/tmp` by mistake and removed them in the same command.
- The browser session `s33` is closed and my start of the game is ended; no process of a local start is running.
- The database of my start stays under `.runs/local-start/`, the tool's own file.

## Other places that state what changed

Searched the files git tracks, outside the submodule, for `3c7289`, `bccae5`, `scene-frost-contrast`, `scene-frost-outline`, "frost's outline", „obrys szronu” and „obrys trzyma”.

- Named, not changed (outside *Change*): `guidelines/styleguide-browser-view.md` line 1731 says a change of the tint's tokens needs a new measurement of the test, and that the outline holds 3:1 against the snow. It now holds for every token of the light and the finish, and for the sky too. Slice 34 has that point.
- `tests/view/scene-frost-contrast.test.mjs` keeps `#3c7289` and `#bccae5` in the hand check of the helper, on purpose.

No code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md`: the section "Every value with its source", lines 1715–1760 and search hits; not the whole.
- `guidelines/coding.md`: read whole, after the commit; nothing in the change goes against it.
- `guidelines/testing.md`: lines 1-154 (when to read, levels and the general rules), after the commit; not the rest.
- `guidelines/coding-browser-module.md`: not read (searched for the frost and the test, no hit). No module of the view changed.
- `.claude/skills/loop2-play/SKILL.md`: the parts for starting, operating, composing and screenshots.

## Searches not found or unclear

none
