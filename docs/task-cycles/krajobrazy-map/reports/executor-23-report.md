# Report - executor of slice 23, task krajobrazy-map

**Status:** done

**Commits**, on base 382fcf4e: 4a3117d7 (tokens), b0bcb54f (dust), 49c60f12 (test)

| File | + | - |
|---|---|---|
| `src/browser/tokens.css` | 3 | 3 |
| `assets/sprites/dust.png` | binary, 1080 to 593 bytes | |
| `tests/view/scene-frost-contrast.test.mjs` | 59 | 61 |

## What was wrong and what changed

1. **The full streak at night came near gold.** On „Pustkowie - legowisko II" and „Zbocze - gran III" the full streak and the completion were two almost equal browns (distance of the ground 0.024 and 0.028 in OKLab, of the sky 0.014 and 0.024). On the rusty ground of „Pustkowie - legowisko" the full streak hardly showed (0.015). `--scene-warmth` goes from #e08a4a to #e07a4a, a redder hue, so it lies farther from the gold at every hour; `--scene-afternoon-warmth-opacity` from 0.27 to 0.35. The two night maps now have 0.036 and 0.040 (sky 0.024 and 0.033), the den 0.019 (sky 0.028).
2. **The dust of a miss was lost at every bush, in every light**, and on sticks, grass and dark ground: brown on brown. Its three inner browns became two light ones (#88673f to #efe7d3, #7b5536 to #cdbd9d) and one stays (#614941); the outline stays (#5a3d23, #352b28). Like the frost and the specks the cloud is now a light body in a dark rim, so one of the two is seen on any ground. Shape and transparency are the same pixel for pixel; both new colours come from the pictures of the bear. A first try that lightened the third brown too was rejected: on snow the scuffle fell from about 4:1 to 1.3:1.
3. **The frost needs no change:** the better of outline and fill is 3.08:1 or more on every measured pixel.
4. **Specks, night and gold stay:** they stand out.

## The verdict of the maker

- The full streak shows on each of the 29 maps. It is subtlest on „Pustkowie II" (ground 0.021, sky 0.021) and „Pustkowie - legowisko" (0.019, 0.028), whose own light is orange already.
- No sunset and no afternoon comes near gold: at the full streak they are rose, copper or orange, the completion is yellow gold. Nearest of them is „Pustkowie - legowisko" (0.050); of all maps the two nights named above.
- The brightness stays: the luminance of the ground differs between the three states by 0.005 or less.
- The light of a campfire on the ash-grey ground of Martwa strefa is seen on all three maps, as a warm patch under and round the fire; weakest at noon (deadZone), clear at sunset and dusk.
- The character, the wolf and the bear are readable at night at phone width on forestPack3, wastelandDen2 and slopeRidge3.

**Does anything cover an effect?** Frost: nothing on the canvas. Specks: nothing; some rise over the character or a prop, lie above them and stay seen. Dust of a miss: the character stands in front of it and hides about the left half at the bush, a little at the sticks, nothing at the moss; falling snow crosses it; the right half is always free. Dust of a scuffle: it stands in the gap and its right edge goes under the character by a few pixels at some moments. Light of the fire: the logs and the figure stand on it, the ground before the fire is free.

## Measurements

Windows, Chrome headless of Playwright CLI, `npm run local`, the clock held by the browser tool. Card, read from the game's own canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `still` false in every batch. Computer layout 672 x 304 px (page 1280), phone layout 336 x 152 px (page 360, touch). For the light the page's script was altered on its way to the browser so that the frost is not drawn and the ground under it is seen; the repository was not changed for it. Dust was shot with the frost in place.

### The ground and the sky, computer layout

Median colour of the open band (lines 122 to 151, columns 16 to 319), its luminance Y, and the median distance of the same pixel between two states, in OKLab. No campfire.

| Map | Ground at 0 | full streak | completed | Y at 0 / full / completed | ground 0 to full | ground full to completed | sky 0 to full | sky full to completed |
|---|---|---|---|---|---|---|---|---|
| forestEdge | #b8a177 | #c89b70 | #ce9b40 | 0.370 / 0.369 / 0.369 | 0.027 | 0.050 | 0.040 | 0.103 |
| forest | #c6c9e5 | #d6c6d2 | #edc584 | 0.594 / 0.593 / 0.596 | 0.031 | 0.103 | 0.039 | 0.096 |
| forestDeep | #c4b8c4 | #dab3ad | #e5b468 | 0.500 / 0.502 / 0.503 | 0.041 | 0.087 | 0.036 | 0.059 |
| forestPack | #6d6395 | #885e6e | #8c6128 | 0.143 / 0.144 / 0.143 | 0.072 | 0.096 | 0.070 | 0.086 |
| forestDeep2 | #c8d2e8 | #d9cfd7 | #efcd93 | 0.642 / 0.643 / 0.641 | 0.030 | 0.090 | 0.040 | 0.094 |
| forestDeep3 | #a87a92 | #b87572 | #b47b34 | 0.243 / 0.241 / 0.241 | 0.050 | 0.081 | 0.040 | 0.067 |
| forestDeep4 | #6f6496 | #8a5f6f | #8e6228 | 0.147 / 0.147 / 0.146 | 0.072 | 0.097 | 0.063 | 0.067 |
| forestClearcut | #c9cce7 | #d9c9d4 | #eec88a | 0.614 / 0.613 / 0.613 | 0.031 | 0.098 | 0.041 | 0.096 |
| forestClearcut2 | #c2cde4 | #d5c9d2 | #edc786 | 0.607 / 0.606 / 0.606 | 0.033 | 0.100 | 0.042 | 0.101 |
| wasteland | #aa7a65 | #b4765a | #b37925 | 0.234 / 0.234 / 0.234 | 0.020 | 0.056 | 0.042 | 0.094 |
| wastelandDen | #b17357 | #ba6f4c | #b27520 | 0.223 / 0.223 / 0.223 | 0.019 | 0.050 | 0.028 | 0.048 |
| wastelandDen2 | #66583c | #824d28 | #785310 | 0.101 / 0.102 / 0.102 | 0.054 | 0.036 | 0.048 | 0.024 |
| wasteland2 | #93493e | #99462e | #895211 | 0.113 / 0.113 / 0.114 | 0.021 | 0.053 | 0.021 | 0.058 |
| wasteland3 | #8e5b51 | #975742 | #915c15 | 0.138 / 0.138 / 0.137 | 0.024 | 0.052 | 0.027 | 0.061 |
| slope | #c5cfe7 | #d6ccd5 | #eeca8c | 0.623 / 0.623 / 0.623 | 0.031 | 0.096 | 0.040 | 0.102 |
| slopeRidge | #57556f | #6e4f55 | #73511e | 0.097 / 0.096 / 0.096 | 0.053 | 0.076 | 0.039 | 0.090 |
| slopeRidge2 | #767e9a | #967a82 | #a97630 | 0.222 / 0.222 / 0.222 | 0.048 | 0.096 | 0.043 | 0.095 |
| slopeRidge3 | #3e5354 | #6a4732 | #644c18 | 0.079 / 0.078 / 0.079 | 0.080 | 0.040 | 0.065 | 0.033 |
| slope2 | #bcb2c3 | #d4aca8 | #ddad63 | 0.465 / 0.463 / 0.462 | 0.047 | 0.087 | 0.051 | 0.077 |
| slope3 | #cacce8 | #d9cad6 | #efc98d | 0.616 / 0.618 / 0.620 | 0.030 | 0.097 | 0.044 | 0.098 |
| forestLair | #988db1 | #ae8896 | #ba8a45 | 0.289 / 0.288 / 0.290 | 0.049 | 0.106 | 0.041 | 0.089 |
| forestRavine | #cccfe8 | #dbccd7 | #efcb92 | 0.633 / 0.632 / 0.631 | 0.028 | 0.092 | 0.040 | 0.092 |
| deadZone | #a08f8a | #b28a79 | #bc8a3a | 0.290 / 0.290 / 0.292 | 0.033 | 0.073 | 0.026 | 0.067 |
| deadZone2 | #885455 | #934e3d | #885616 | 0.120 / 0.119 / 0.119 | 0.038 | 0.055 | 0.020 | 0.052 |
| deadZone3 | #574457 | #6b3d39 | #644317 | 0.068 / 0.068 / 0.068 | 0.058 | 0.055 | 0.045 | 0.051 |
| forestRavine2 | #c7bac5 | #dcb6af | #e7b66a | 0.513 / 0.518 / 0.515 | 0.039 | 0.086 | 0.043 | 0.073 |
| forestRavine3 | #706597 | #8a6070 | #8f6329 | 0.150 / 0.149 / 0.149 | 0.071 | 0.097 | 0.060 | 0.080 |
| forestPack2 | #ac7b92 | #bb7773 | #b77d36 | 0.250 / 0.250 / 0.250 | 0.048 | 0.080 | 0.044 | 0.070 |
| forestPack3 | #728f8c | #a2836c | #a98332 | 0.251 / 0.250 / 0.249 | 0.076 | 0.066 | 0.066 | 0.027 |

### The frost

For each state the ground at which the better of outline and fill is lowest, and that contrast: the worst of every pixel in the outer 16 pixels of the scene, whatever stands there (ground, sky, trunks, walls, props, grains), without a campfire and with one in full flame, in both layouts (streak 0 and full streak at two moments each). These are the literals of the test. Martwa strefa has no frost at 37 C.

| Map | streak 0 | full streak | completed | death of cold | outline alone reaches 3:1 on (streak 0) |
|---|---|---|---|---|---|
| forestEdge | #8490a3 3.09 | #ab877e 3.09 | #b68733 3.09 | #7d8fba 3.09 | 97% |
| forest | #9a8b99 3.10 | #ad8684 3.09 | #b8873c 3.12 | #7c8ccc 3.09 | 91% |
| forestDeep | #978c95 3.09 | #b3856f 3.09 | #b68734 3.09 | #7c8dc8 3.09 | 66% |
| forestPack | #b0829a 3.09 | #bf7e7d 3.09 | #ba8540 3.09 | #8a89c9 3.09 | 1% |
| forestDeep2 | #938e8e 3.09 | #9f8b84 3.09 | #b3883b 3.09 | #708fcd 3.09 | 89% |
| forestDeep3 | #b28389 3.09 | #c37d73 3.09 | #bc843a 3.09 | #878bc2 3.09 | 24% |
| forestDeep4 | #ad8493 3.09 | #b98087 3.09 | #bc843c 3.09 | #8889cd 3.09 | 1% |
| forestClearcut | #8a8f9e 3.09 | #a18a88 3.09 | #b3883c 3.09 | #748ece 3.09 | 97% |
| forestClearcut2 | #918e94 3.09 | #b08671 3.09 | #b5873a 3.09 | #788ec8 3.09 | 99% |
| wasteland | #8e8e9c 3.09 | #a48986 3.09 | #c1822d 3.09 | #7e8dc6 3.09 | 65% |
| wastelandDen | #a9887c 3.09 | #bc8260 3.09 | #bd842b 3.09 | #868cbd 3.09 | 64% |
| wastelandDen2 | #c08152 3.09 | #ba835f 3.09 | #b88630 3.09 | #7e8fb9 3.09 | 2% |
| wasteland2 | #c27e6c 3.09 | #ce7864 3.09 | #c1822f 3.09 | #9787bb 3.09 | 48% |
| wasteland3 | #c67c6a 3.09 | #d37657 3.09 | #c08234 3.09 | #9788b4 3.09 | 0% |
| slope | #8c8e9f 3.09 | #a38988 3.09 | #b4873d 3.10 | #738ecf 3.09 | 95% |
| slopeRidge | #8a8dad 3.09 | #ad858b 3.09 | #b78640 3.09 | #788cd4 3.09 | 55% |
| slopeRidge2 | #888fa3 3.09 | #a08a8b 3.09 | #b3883e 3.09 | #748ece 3.09 | 71% |
| slopeRidge3 | #91907f 3.09 | #aa896a 3.09 | #b58833 3.10 | #788fbf 3.09 | 2% |
| slope2 | #8e8d93 3.14 | #ba846a 3.13 | #b38639 3.14 | #778ec9 3.09 | 88% |
| slope3 | #9a8d8e 3.12 | #ac887c 3.12 | #b88739 3.11 | #7f90c7 3.19 | 91% |
| forestLair | #928d9a 3.09 | #af8582 3.09 | #b5873c 3.09 | #7e8cca 3.09 | 77% |
| forestRavine | #af876b 3.09 | #b6846b 3.09 | #b88636 3.09 | #7a8dcb 3.09 | 69% |
| forestRavine2 | #988c92 3.09 | #b18578 3.09 | #b88637 3.09 | #7c8ec2 3.09 | 63% |
| forestRavine3 | #af829c 3.09 | #bf7e7e 3.09 | #bc843d 3.09 | #8889cd 3.09 | 1% |
| forestPack2 | #a5888c 3.09 | #b78371 3.09 | #ba8538 3.09 | #7f8dc3 3.09 | 57% |
| forestPack3 | #76968a 3.09 | #ac886e 3.09 | #b18937 3.09 | #7c8ec2 3.09 | 4% |

The worst is about 3.09 nearly everywhere because a frame holds almost every luminance and the pair is weakest near 0.27, where it gives 3.08.

### Specks and dust

Specks: the better of the light and the dark pixel against the pixel beside it, 48 pairs a map. The few low values lie over a prop or a snowflake. Dust: at 60 ms after the miss or 700 ms into the scuffle, contrast of the cloud with what surrounds it; `fight` is missing on `slope`, where 149 seeds of 300 minutes brought no attack (slope2 and slope3 are the same kind).

| Map | specks, least / median | dust, before > after (l = light pixels, d = dark ones) |
|---|---|---|
| forestEdge | 3.38 / 5.49 | berry 1.5>6.2l ; stick 2.0>3.9d |
| forest | 3.56 / 8.33 | berry 1.5>6.2l ; fiber 1.9>3.7d ; moss 3.1>5.9d ; stick 2.9>5.6d |
| forestDeep | 3.93 / 7.13 | fight 2.9>5.4d ; berry 1.5>5.8l ; fiber 2.0>3.7d ; moss 2.9>5.4d ; stick 2.9>5.4d |
| forestPack | 4.18 / 5.86 | fight 2.2>3.0d ; berry 1.2>3.4l ; fiber 1.5>2.0d ; herb 1.6>2.2d ; moss 2.2>3.0d ; mushroom 1.6>2.2d ; stick 2.0>2.8d |
| forestDeep2 | 3.39 / 8.91 | fight 3.2>6.1d ; berry 1.5>6.3l ; fiber 2.8>5.4d ; moss 3.2>6.1d ; stick 3.1>6.1d |
| forestDeep3 | 3.35 / 3.88 | fight 2.4>3.7d ; berry 2.4>3.4d ; fiber 2.3>3.3d ; moss 2.4>3.7d ; stick 2.4>3.4d |
| forestDeep4 | 2.73 / 4.77 | fight 2.2>2.8d ; berry 1.2>3.5l ; fiber 2.2>2.8d ; moss 1.7>2.8d ; stick 2.2>2.9d |
| forestClearcut | 3.51 / 8.55 | fight 2.9>5.6d ; berry 1.0>4.3l ; fiber 3.1>5.7d ; moss 3.1>6.0d ; stick 3.0>5.3d |
| forestClearcut2 | 3.53 / 8.46 | fight 1.5>4.9d ; berry 1.5>5.6d ; fiber 1.6>5.6d ; moss 2.0>5.9d ; stick 1.5>5.9d |
| wasteland | 2.69 / 4.30 | berry 1.5>6.1l |
| wastelandDen | 2.91 / 4.14 | fight 1.4>2.7d ; berry 1.4>2.4d |
| wastelandDen2 | 3.46 / 5.89 | fight 1.2>2.3l ; berry 1.1>2.1l |
| wasteland2 | 2.98 / 5.84 | berry 1.3>4.3l |
| wasteland3 | 2.69 / 4.94 | berry 1.4>2.5l |
| slope | 1.37 / 7.24 | berry 1.5>6.3l ; herb 2.0>3.2d ; mushroom 2.8>5.2d ; stick 2.9>5.3d ; stone 3.1>5.1d |
| slopeRidge | 3.23 / 6.06 | fight 1.1>3.3l ; berry 1.4>4.9l ; stick 1.1>3.3l |
| slopeRidge2 | 3.27 / 5.65 | fight 1.8>3.0l ; berry 1.6>2.6l ; stick 1.7>2.8l |
| slopeRidge3 | 2.16 / 7.10 | fight 2.2>2.3l ; berry 1.3>2.9l ; stick 1.3>2.9l |
| slope2 | 1.77 / 6.68 | fight 2.9>5.3d ; berry 1.4>5.6l ; herb 1.2>3.2l ; mushroom 2.9>4.8d ; stick 2.9>5.2d ; stone 2.9>5.2d |
| slope3 | 1.13 / 8.65 | fight 2.9>5.5d ; berry 2.7>4.3d ; herb 1.7>4.0d ; mushroom 2.1>3.4d ; stick 2.7>4.3d ; stone 3.0>4.9d |
| forestLair | 2.36 / 5.96 | fight 2.7>4.6d ; berry 1.4>5.0l ; fiber 1.7>2.9d ; moss 1.2>3.1l ; stick 1.2>2.9l |
| forestRavine | 3.42 / 8.79 | fight 3.1>6.1d ; berry 1.5>6.3l ; fiber 2.8>5.4d ; herb 2.3>4.4d ; moss 3.1>6.1d ; mushroom 2.1>3.8d ; stick 3.0>5.9d |
| deadZone | 2.91 / 4.78 | fight 1.6>3.2d ; berry 1.5>6.2l ; fiber 1.5>2.8l ; moss 1.6>2.6l ; stick 1.1>4.0l |
| deadZone2 | 3.47 / 5.34 | fight 1.4>2.3l ; berry 1.4>4.4l ; fiber 1.0>3.1l ; moss 1.4>2.4l ; stick 1.0>3.2l |
| deadZone3 | 3.97 / 7.75 | fight 1.2>1.9d ; berry 1.3>1.8d ; fiber 1.4>1.8d ; moss 1.4>2.0l ; stick 1.4>1.9d |
| forestRavine2 | 3.57 / 7.28 | fight 2.9>5.5d ; berry 2.7>4.5d ; fiber 2.6>4.9d ; herb 2.7>5.1d ; moss 2.9>5.4d ; mushroom 2.6>4.6d ; stick 2.7>5.1d |
| forestRavine3 | 3.63 / 4.70 | fight 2.2>3.1d ; berry 1.2>3.5l ; fiber 1.7>2.4d ; herb 1.7>2.4d ; moss 2.2>3.1d ; mushroom 2.2>2.9d ; stick 2.2>3.1d |
| forestPack2 | 3.49 / 4.84 | fight 2.4>3.8d ; berry 1.4>4.4l ; fiber 1.7>2.7d ; herb 1.7>2.7d ; moss 2.4>3.8d ; mushroom 1.7>2.5d ; stick 1.8>2.9d |
| forestPack3 | 2.83 / 4.34 | fight 2.6>4.1d ; berry 1.3>4.5l ; fiber 1.7>2.6d ; herb 2.1>3.3d ; moss 2.6>4.1d ; mushroom 1.7>2.6d ; stick 1.9>3.0d |

## Screenshots

Only a made-up account, not visible in them. Rows are maps.

![Forest maps: streak 0, full streak, completion, death of cold](https://github.com/mariusznazar/screenshots/blob/a2e357734e100e1e43f75d7b9a057ca32bd159f4/loop2/krajobrazy-map/slice-23-warmth.png?raw=true)

![Pustkowie, Martwa strefa and Zbocze: the same four states; Martwa strefa has no death of cold](https://github.com/mariusznazar/screenshots/blob/a2e357734e100e1e43f75d7b9a057ca32bd159f4/loop2/krajobrazy-map/slice-23-warmth-2.png?raw=true)

![The cloud of dust before (upper row of each pair) and after (lower row)](https://github.com/mariusznazar/screenshots/blob/a2e357734e100e1e43f75d7b9a057ca32bd159f4/loop2/krajobrazy-map/slice-23-dust.png?raw=true)

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 |
| the same test with the row of forestPack3 taken out | 1, "every map on which a body cools has its measured ground" |
| the same test with the fill darkened to #d8e4ee | 1, the test over the whole range of luminance; the test of the measured colours still passed, since the range is the stricter one |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 |
| `npm test -- tests/scene-stills.test.mjs` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `test_design_token_contrast.py`, `test_browser_view_token_values.py`, `test_sprite_file_content.py` of `tests/invariants/` | 0 each |
| `tests/view/scene-timeline-effects.test.mjs`, `scene-marks.test.mjs`, `drawings-page.test.mjs` | 0 each |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" |

Not run: the full `npm test` (CI's run). No check ran longer than 15 minutes; the longest browser run, all states of the light in the computer layout, took about 15.

**Own-work check.** Most likely unmet: "no completion looks like the full streak", at night. The measure on every map showed the two nights above; after the change all are apart, by number and by eye. The second was my own recolouring of the dust, measured against snow as well as against the bush, which rejected the first version.

## Walk

| Case | By what | Verdict |
|---|---|---|
| The full streak shows on every map | 29 maps, screenshots, both layouts | right after the change of the warmth |
| No sunset or afternoon near gold; gold only at a completion | the same | right |
| A solved night is gold and dark | forestPack3, wastelandDen2, slopeRidge3 | right, Y unchanged |
| The frost stands out in every state, after a death of cold and with the full fire | 26 maps, both layouts | right, 3.08:1 or more |
| Specks | 29 completions at 1.3 s of the effect | right |
| Dust of a miss for each resource of each map, dust of a scuffle | 131 states, computer; 21 of them at phone width too | wrong at first, right after the recolouring |
| Campfire on ash-grey ground | deadZone, deadZone2, deadZone3 | right |
| Side observation | console | no errors, no warnings; one request ended in ECONNRESET in one state, which was shot again |

**What I did not check:** a real phone and other browsers; the first frost of two pixels in the browser (slice 15 did; its colours are unchanged); the drawings page; frames of the cloud other than those at 60 and 130 ms of a miss and 700 ms of a scuffle.

## Choices

- A redder warmth for all hours. Rejected: a weaker warmth at night alone (it brings back the grey sky slice 14 found, and does not part the den from its gold); a hue for each hour (six more tokens). Cost if wrong: one token.
- The table of the test holds one colour a map and state, the worst of both layouts, and not the darkest and lightest: the slice asks for it.
- A second test asks that every map below 37 C has a row, so a new cold map cannot enter unmeasured. Cost: whoever adds a map measures it.
- The ring of 16 pixels takes in props and grains too: stricter than the ground alone, and nothing has to be cut out by hand.

## Reaches beyond the dispatch

- D-271 and D-620 in `foundations/decisions.md`: the rule on an effect's colour, and on the warmth and the gold.
- `src/browser/view/stage-overlay.ts`, `stage-finish.ts`, `scene-gathering.ts`, `src/browser/sim/data/scene.ts`: what covers what, and where the dust stands.
- `tests/browser/known-game.mjs` and the scripts of slices 14, 15, 19 and 20: to compose the states.
- The rule on the source of a token in `guidelines/styleguide-browser-view.md`.

## Other places that state what changed

Searched: `e08a4a`, the three old browns, "browns of the scene", brown beside dust in both languages, `frost-contrast`, `dust.png`.

- Changed: the `Source:` of the two tokens and of `--scene-frost-outline`, which named the snow and the sky as what the test holds.
- Left out of the slice and changed in the fix below: `README.md`, `src/browser/sim/data/scene.ts` and D-271 (its *complies* example and its rationale), which said the cloud is in the browns of the scene.
- Code taken over: none.

## Problems observed

- `.claude/skills/loop2-play/SKILL.md:587` (and its copy in `.agents`) says that the pictures of the scene come inside the script of the page and no request can block them. In the built game only the still pictures do; `dust.png` was fetched from `/sprites/dust.png`, and a request to it could be replaced.
- When I closed my browser at 05:18 a second headless browser, of another session (process 52552, phone layout), was gone as well at the next look, 13 s later. I do not know whether it ended by itself or by my `playwright-cli close`.
- The gate asks for 6 GB at the start of a browser; during the runs free memory fell to 4.1 GB, other sessions working beside.

## Working copies

`.runs/executor-23/` (scripts, screenshots, a Python environment, a clone of the screenshots repository) and `.playwright-cli/`: removed. The scripts stand beside this report as `executor-23-*`; their paths point at the removed directory. The local start was stopped.

D-322, D-372, D-415, D-271 and the two invariants were read whole.

**Unread material:** `guidelines/coding.md`: its beginning only (no code of the product was written). `guidelines/testing.md`: lines 46 to 150. `guidelines/coding-browser-module.md`: its beginning only (no module was changed). `.claude/skills/loop2-play/SKILL.md:115-255`: not read; the phone layout was opened by its config file.

**Searches not found or unclear:** none.

# Fix after the review of slice 23

**Status:** done. **Commit:** f06900795f8ad36a56eaa6c1bc3f8320f444281b, on 49c60f12: `README.md` +1 -1, `foundations/decisions.md` +14 -12, `src/browser/sim/data/scene.ts` +4 -3 (a comment alone), `src/browser/tokens.css` +6 -6 (comments alone).

## Findings

1. **Important 1, the dust is no longer in browns: fixed.** The four places now say "a light beige body in a dark brown rim". D-271's rationale gives the reason: the rim stands out on snow, the body on dark ground and at a brown prop such as the berry bush, where a cloud of browns alone is lost. Its *complies* example names the same colours. The binding sentences, the fields and *Rejected* of D-271 are unchanged; the other changed lines of the entry are the same words wrapped anew. Shown by the search below and by the foundation check.
2. **Minor 2, the sources of the six other strengths of the warmth: fixed.** Noon, dawn, morning, sunset, dusk and night name slice-23-warmth.png and slice-23-warmth-2.png at their commit and the date 2026-12-24, like the hue. Values unchanged. Shown by `tests/invariants/test_design_token_sources.py`.

Contested: none. Out of scope of the review (`loop2-play/SKILL.md:587`): not touched.

## Other places that state what changed

Searched: "browns", "recoloured", "przekolorowane", "przebarw", the name of the pack. None is left that calls the dust brown. The credit in the game says only "zmienione (przekolorowane)", which stays true.

## Checks

| Check | Result |
|---|---|
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 error, 0 warn |
| `npm test --` each of `tests/view/icons`, `scene-look`, `scene-picture`, `scene-frost-contrast`, `tests/sim/content-revision` (`.test.mjs`), `tests/invariants/test_design_token_sources.py`, `test_design_token_contrast.py`, `test_browser_view_token_values.py` | exit 0 each |
| Prettier on the three text files outside the foundation | passes |

Not run: the full `npm test` (CI's), a browser (no value and no pixel changed). The wrapping of lines in D-271 was finished while the tests ran; the foundation check and the instruction check ran after it.

## Defects left uncorrected

None.

## Working copies

None made.

**Unread material:** none of what the fix names.

**Searches not found or unclear:** none.
