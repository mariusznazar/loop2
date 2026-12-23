# Report: executor of slice 31 — the finish: glow, blur, tint and cold layer

- **Status:** done with concerns (one file changed outside *Change*, see "Choices"; the foundation check has the error earlier slices reported)
- **Commit:** 359f0454 on `task/scena-na-three-js`, base fe1a92bb

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/stage-finish.ts` (new) | 357 | 0 |
| `src/browser/view/stage.ts` | 13 | 3 |
| `src/browser/view/stage-things.ts` (**outside *Change***) | 34 | 9 |
| `src/browser/tokens.css` | 2 | 2 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## How the finish works

1. **The scene is drawn on a picture of its own**, in half-precision numbers, in the colour values the canvas would get. The library mixes the fog and the glow of Otulina in the values it writes, so both keep the look of slices 29 and 30.
2. **Glow.** What is brighter than 2.3 (1 is the most a channel shows) is spread over a grid of 336 × 152. Snow reaches 0.8 by day and 1.1 at the full fire. White right at the fire reaches 2.2, which I reckoned from the lights and did not read from a picture. The embers therefore give light of their own, six times what falls on them.
3. **Blur.** Its radius grows with the square of the distance above line 64, to 2.2 pixels of the scene at the top edge.
4. **Tint.** The hue is laid by the formula CSS used, then each pixel gets back its exact WCAG luminance. A colour outside the range goes toward grey of that luminance. The colour between the tokens goes through OKLCH, as `color-mix` did.
5. **Cold layer.** The CSS formula and nothing more, over the tint; its strength is the token times the strength from the timeline.
6. **Failure.** A picture the browser cannot make throws `StageFinishError`; a shader that does not compile goes to `onFailed`. Both end as `scene-error`. The question is asked again at each change of size and each regain of the context.

## Tokens

| Token | Before | Now |
| --- | --- | --- |
| `--scene-glow-strength` | 0.26 | 0.7 |
| `--scene-blur-strength` | 2.2 | kept, its source now names the screenshots |

The tokens of the tint and of the cold layer are unchanged.

## Checks

On the committed code, one at a time:

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the five files | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |

- `test_browser_view_token_values.py` first ended with 1: a variable of the shader was named `grey`, which the test reads as a colour. I renamed it and moved one comment.
- Beyond the section, run before that rename and not after it: `tests/view/scene-look.test.mjs`, `tests/view/scene-host.test.mjs`, `tests/invariants/test_browser_view_framework.py`, 0 each.
- `python -B .the-way/elements/common/foundation_check.py`: 1, run before the rename. Its one error is `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`, the same as in the reports of slices 29 and 30. I did not measure it on my base; this slice touches neither file.
- Not run: the full gate and `progression`, which the handoff forbids. No test was written: the drawing side has none (D-554). No check ran over 15 minutes.

## Own-work check

The requirements most likely to fail: the tint keeps the luminance, the cold layer repeats the old rule, neither snow nor sky glows. Measured on a page of its own over `openStage`, with the real tokens and pictures, on the same graphics card.

| Check | Result |
| --- | --- |
| Luminance of 8 × 8 pixels of open snow with the tint, divided by the same without it, at the shares 0, 0.4, 0.8, 1 | 1.0045, 1.0012, 1.0055, 1.0025 |
| The largest change of luminance of any pixel of the picture | 0.0067, about the rounding to 8 bits |
| The colour on the way between the tokens against `color-mix(in oklch, …)` drawn by the browser, nine shares | equal |
| The cold layer against `mix-blend-mode: color` drawn by the browser over the same finished picture, each pixel, at two tints and two strengths | at most 2 levels of 255 apart, nearly all 0 or 1 |
| The glow made 50 strong, scene with no fire or an extinguished one, mage and wolf by day | no pixel changes |
| The same with a burning fire, all four frames, full and small flame | only pixels at x 116–166, y 95–137 change, around the fire |
| The blur against none | changes nothing below line 64; at a strength of 20 it reaches line 63 |
| The picture with tint, glow and blur at 0 against the base | at most 1 level apart: day, extinguished fire, Otulina. With a burning fire only the embers differ, which is meant |
| A browser that gives no picture, imitated | `StageFinishError` |
| A shader that does not compile, met on the way | reported through `onFailed` |
| Pixels whose luminance moves by 0.10 or more between two frames of the fire | at most 80 at 672 × 304 |
| What stays on the context after release | the same as on the base |
| Time to draw a frame at density 2 | 0.86 ms, base 0.80 ms, on this card alone |

"A picture of one colour under the cold layer" was made as the whole picture, which holds the snow and the sky as areas of nearly one colour. No separate picture of a single colour was made.

After the rename the page drew all nine pictures byte for byte as before it, and the measures above came out the same.

## The walk

Windows 11, Chrome through playwright-cli 0.1.22, a local start on `https://127.0.0.1`, made-up accounts at `example.test`. States were made by playing the simulation in Node, with the count of the streak and the minute set by hand, and sent by the ordinary save request. It was made before the rename above and not repeated in the game.

- **Renderer**, from the game's own canvas, with the still picture absent, at both sizes: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

Colour and luminance of 8 × 8 pixels of the scene of open snow, from x 230, y 133:

| Case | Verdict | 672 × 304 | 336 × 152 |
| --- | --- | --- | --- |
| Streak 0 | right, cool | 190, 205, 207 · 0.5938 | 190, 205, 207 · 0.5910 |
| Half of the required | right | 198, 204, 189 · 0.5915 | 198, 204, 189 · 0.5887 |
| Required | right | 216, 201, 166 · 0.5941 | 216, 201, 166 · 0.5913 |
| Completion | right, full gold | 226, 198, 161 · 0.5926 | 225, 198, 161 · 0.5896 |
| Loss of a streak | right, back to cool evenly in about 2 s | 216 → 204 → 197 → 192 → 190 in red | half way and end seen |
| Death of cold | right, blue comes in with the fall | 184, 203, 231 · 0.5894 | 184, 203, 231 · 0.5867 |
| Pause | right, grey from the page over the canvas | 101, 101, 101 | 101, 101, 101 |
| Full flame, small flame | right, the embers glow, the small flame less | seen | seen |
| Glow of Otulina | right | seen | not looked at |
| Loss of the context, then regain | right: still picture while lost, then the same picture byte for byte | yes | yes |
| Side observation | the errors in the console are the `context-lost` I caused and failed requests | | |

- The tint does not darken the snow: largest by smallest of streak 0, required and completion is 1.0025 at the large size and 1.003 at the small one. The binding numbers are for Slice 33.
- A screenshot of the small size is one row taller than the scene, so its square lies slightly elsewhere.
- **What fell wrong and was corrected:** the shader named a function the library already has and did not compile; found on the page before the walk. No test (D-554).

### What I did not check

- Another browser, card, system or a real phone, and the time of a frame there.
- The *equal* scale and a fractional density. Density 2 was drawn on the page and measured only for time and against density 1; I did not look at it.
- Light of a fire on a figure right beside it in the game; it was looked at on the page.
- Left to later slices: frost and specks (32), the binding luminance numbers and the frost's contrast (33).

### Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/scena-na-three-js`. The badge over the head is hidden. I looked at every picture in them before the push, in other sheets, and did not open the joined files themselves, `slice-31-embers.png` excepted.

![Streak 0, half, required, completion](https://github.com/mariusznazar/screenshots/blob/e8fad0fb281a9b0d6d278bc6db7713540e843b94/loop2/scena-na-three-js/slice-31-streak.png?raw=true)

![Full flame, full flame at the required streak, small flame, glow of Otulina](https://github.com/mariusznazar/screenshots/blob/e8fad0fb281a9b0d6d278bc6db7713540e843b94/loop2/scena-na-three-js/slice-31-fire.png?raw=true)

![The embers enlarged: full flame, full flame at the required streak, small flame](https://github.com/mariusznazar/screenshots/blob/e8fad0fb281a9b0d6d278bc6db7713540e843b94/loop2/scena-na-three-js/slice-31-embers.png?raw=true)

![Loss of a streak half way and after it, death of cold half way and after it, going and paused](https://github.com/mariusznazar/screenshots/blob/e8fad0fb281a9b0d6d278bc6db7713540e843b94/loop2/scena-na-three-js/slice-31-moments.png?raw=true)

![The small size: the streak, the loss, the cold, both flames, the pause](https://github.com/mariusznazar/screenshots/blob/e8fad0fb281a9b0d6d278bc6db7713540e843b94/loop2/scena-na-three-js/slice-31-phone.png?raw=true)

Console: `.runs/checks/slice-31-console.txt` (ignored by git). The chronicle was not saved: no error of the game was seen.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| The embers get light of their own in `stage-things.ts`, outside *Change* | a lower threshold in the finish: a white beard or a face at the fire is as bright as the embers and would glow; the finish alone cannot tell them apart | the embers are lighter than in slice 30; one constant and one line of the shader |
| The shader knows an ember by its red | a second picture that marks embers | a new picture of the fire in other colours would not glow |
| The tint is the old CSS formula with the luminance given back | mixing in light: it differs more from the look Mariusz chose, most of all in the warm shade (reckoned in `cand.py`) | looks only |
| The scene's picture carries the library's mark of a picture for a headset, so that the library writes canvas values to it | light in the picture: the fog and the glow of Otulina would change | the mark is a property inside three.js 0.187.0; without it the colours would be visibly wrong |
| Own steps in place of the library's bloom | `UnrealBloomPass`: its threshold goes by luminance, which is low for red embers | about 40 lines of shader |
| The threshold, the spread of the glow and line 64 stand in TypeScript | tokens: `scene-look.ts` is not in *Change*, and the spec names only the strength | much stronger light of the fire would need a higher threshold |

## Reaches beyond the dispatch

- `stage-things.ts`, `stage-light.ts`, `stage-landscape.ts`, `stage-camera.ts`, `scene-look.ts`, `scene-timeline.ts`, `scene-depth.ts`, parts of `scene-host.ts`, `scene-picture.ts`, `sim/data/scene.ts`, `sim/run.ts`, `sim/saved-game.ts`: what the finish works on and the states of the walk.
- `.claude/skills/loop2-scene-art/SKILL.md`: the root instructions ask for it.
- `reports/executor-29-probe/`, `executor-30-probe/`, `review-30-probe/`, `review-30-report.md`, one line of `executor-29-report.md`: scripts reused and the note on the glow of Otulina.
- `task.md`, the lines that name the trial; `plan.md`, the lines a search for the finish and the later slices gave.
- Sources of three.js in `node_modules`, and the lines of the trial's `stage.ts` on glow and blur.

## Working copies

- `.runs/executor-31/`, `.runs/screenshots/`, `.playwright-cli/`: removed. The start, both browsers and the page's server that I started: ended.
- The scripts are in `reports/executor-31-probe/`; their paths point at the removed directory. `probe.ts` also needs a copy of `stage-finish.ts` beside it that exports `tintWay`, and `one.js` a copy of the base's `src/browser` under `base/`.
- The trial was only read.

## Other places that state what changed

Searched the files git tracks, outside the submodule, for the names of the two tokens, `stage-things`, `scene-tint`, `mix-blend-mode`, `odcień` and `0.26`. Named, not changed:

- `guidelines/styleguide-browser-view.md`, "The screen of a map run", the point "Odcień miesza się trybem `mix-blend-mode: color`": the tint is now a step of the canvas, and its colour is mixed in code. Slice 34 has it.
- The source of `--scene-firelight-strength` in `src/browser/tokens.css` gives the brightest snow at the fire as rgb 255, 226, 234; that is its colour before the tint.
- `tests/view/scene-look.test.mjs` holds 0.26 as a made-up value; nothing to change.

My change took no code over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 105–181, 708–792 and 1711–1752 and the headings, not the whole.

## Searches not found or unclear

- The handoff's current ranges for the deleted rules of `src/browser/run-screen.css` at 32172129 are wrong: lines 1338–1345 and 1366–1385 hold rules of the creature and of the met figure. The tint and the cold layer stand where the plan says, 1736–1762 and 1905–1921, and I read them there.
