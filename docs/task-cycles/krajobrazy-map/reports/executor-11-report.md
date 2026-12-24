# Slice 11 — the light of the map's hour and weather — report

**Status:** done with concerns (one side observation for slices 10/12: far strips of the ravine float in fog, see "Problems as observed")

## Commit and files

`02416cc9` feat: light the scene by the time of day and the weather of the map (10 files, +684 −45)

- `src/browser/tokens.css` +105: six groups of a time (noon's group is today's common tokens) and seven of a weather (clear's group is today's `--scene-fog-strength`)
- `src/browser/view/scene-look.ts` 249 lines changed: reading of the groups, pure `joinedLight(time, weather)`, `haze` and `moving` in the look
- `src/browser/view/map-landscape.ts` +10: `mapLook(styles, map?)`; `scene-host.ts` +18: `readLook(map?)`, called with the map of the run
- `src/browser/view/stage-landscape.ts` +5: the haze on far strips; `stage-light.ts` +13: comments only
- `tests/view/map-landscape.test.mjs` +36, `scene-look.test.mjs` +250, `scene-stage-landscape.test.mjs` +27, `scene-host.test.mjs` +16 (**outside my Change**, see Choices)

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-look.test.mjs`, join written as a stub that returns the time unchanged | 1: 3 fail on assertions (every pair joins; light spread from the side; colour of a weather in the sky), 7 pass |
| `npm test -- tests/view/scene-look.test.mjs` | 0 (10 pass) |
| `npm test -- tests/view/map-landscape.test.mjs` | 0 (6) |
| `npm test -- tests/view/scene-stage-landscape.test.mjs` | 0 (17) |
| `npm test -- tests/view/scene-host.test.mjs` | 0 (55) |
| `npm test -- tests/scene-stills.test.mjs` | 0 (12) |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 1, only `drawings-list.ts:340`, the failure the handoff names on the base; I did not re-run it on the base |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1: 13 errors, all quotations of D-316 in tests; none about `tests/view/scene-look.test.mjs` |
| `prettier --check` and `eslint` on the changed files | 0 |

Not run: the full `npm test` (rule of the session), mutation tests (browser-view is outside the tool). The tests of haze, host and `mapLook` were not seen failing; only the join was written against a stub. No check ran over 15 minutes.

## Own-work check

Requirement most likely unmet: "far strips stay visible in every weather, faintly in mist and blizzard". Only the ravine has strips today and its maps use mist and light snow alone, so I put the values of each of the seven weathers in the place of those of mist, by custom properties set in the page of the built game, and looked at „Las — jar” (noon) and „Las — jar III” (dusk). The strip shows in all, faintest in mist and blizzard. Not kept as a file.

## Walk

System: Windows 11, Chromium of playwright-cli 0.1.22, local starts at `https://127.0.0.1:<port>`; renderer read from the game's own canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `still` false. Clock held by the browser tool. One browser at a time, 11.5 GB free before the first open and 13.5 GB before the last; closed after each run. Each map was reached by a composed saved game sent by the ordinary save request, with a burning campfire. Kinds not drawn yet show the stand-in forest, so their light is seen on that forest and is to be seen again in the slices that draw them.

What a user sees: each map stands in the light of its hour and weather; before, all stood in one.

| Case | By what | Verdict |
|---|---|---|
| Each of the 29 maps draws, with its own light, no line in the console | running game, 672 × 304, 1.5 s after „Wznów” | passed, 0 console errors |
| Overcast differs from clear at the same hour | median sky / ground read from the screenshots, noon: clear `#afb2b0` / `#c1cfd0`, overcast `#919f9a` / `#b9c8cb`; afternoon: `#bbba9d` / `#babfb7` and `#98a69a` / `#b2b8b3` | passed: darker, shadows nearly gone |
| No hour or weather greys the scene as the pause does | mean distance of the largest and smallest channel over the picture: 15 to 36 on every map, 0 in the pause; the paused scene looked at too | passed; lowest are „Las — matecznik” and „Las — jar III” with 15 |
| Night is not the blue of the cold layer | hue of the ground at night 142–144°, that of `--scene-chill` 222° | passed |
| No hour lies in that blue | with today's cool tint the ground of dusk reads 223–227° at a weak chroma (about 18 of 255); without the tint it is violet and the trees stay green | passed by eye, not by number: slice 13/14 takes the tint away, look again there |
| Character at night standing and walking, page area 360 px, scene 336 × 152 | „Las — wataha III”, „Pustkowie — legowisko II”, „Zbocze — grań III”, nine frames 160 ms apart over the walk from the edge | passed after I raised the night light from 1.1/1.6 to 1.25/1.9; ground against the figure's outline 5.8:1, against its robe about 2.9–3.3:1 |
| The campfire keeps its strength at night | the same frames | passed: its lit place is the brightest of the ground |
| Side observation | — | the floating strip below |

Not checked: a death of cold, a completion and the streak in the new lights (slices 13, 14); an attack at night; the drawings page (its branch is not merged; `readLook()` with no map gives clear noon, held by a test); noon compared pixel by pixel with the base (the values of clear noon are held by a test on `readSceneLook`).

Screenshots (repository `mariusznazar/screenshots`, branch `loop2/krajobrazy-map`, commit `81fae478941caaf8b8e8d1e076908117d3cdb9e0`; they show the made-up account's scene alone):

- ![the seven times of day](https://github.com/mariusznazar/screenshots/blob/81fae478941caaf8b8e8d1e076908117d3cdb9e0/loop2/krajobrazy-map/slice-11-times.png?raw=true)
- ![the weathers](https://github.com/mariusznazar/screenshots/blob/81fae478941caaf8b8e8d1e076908117d3cdb9e0/loop2/krajobrazy-map/slice-11-weathers.png?raw=true)
- ![the three maps of night at 336 × 152, standing and walking](https://github.com/mariusznazar/screenshots/blob/81fae478941caaf8b8e8d1e076908117d3cdb9e0/loop2/krajobrazy-map/slice-11-night-phone.png?raw=true)

## Choices

- **Noon's group is the common tokens** (`--scene-sky`, `--scene-daylight-*`, `--scene-shadow-strength`). Rejected: `--scene-noon-*`, since the still script and its test read `--scene-sky` and lie outside my Change. Cost: one group is named unlike the rest; a comment in the file says so.
- **Clear weather's group is only `--scene-fog-strength`**; the code gives it no other change. Rejected: six tokens with the value 0 and a meaningless colour, which a later edit could turn into a change of clear weather. Cost: a little code.
- **The colour of a weather is made as dark as the hour's sky before the sky is drawn toward it.** The spec says only "toward a colour of its own"; drawn as it stands, a snowfall lights up the night. Cost: one line of `skyUnder`.
- **Haze by the material** (its colour dimmed by the share, the sky's colour added), in linear light. Rejected: a change of the shader, which can break at an update of the library. Cost: the same share looks slightly lighter than one mixed as the fog is.
- **The join sits in `readSceneLook(styles, hour?)` and `mapLook` in `map-landscape.ts` hands it the map.** `readLook` keeps an optional argument, so the call of the drawings page stays as it is.
- **`moving` holds the word of the weather and its layers `grain` and `band`** (null where it has none; null as a whole in clear and overcast). Slice 12 reads it. First values of these tokens were seen in no picture, and their sources say so; slice 12 must renew those sources with its values.
- **`fog` of the data is `--scene-mist-*` in the tokens**, since `--scene-fog-strength` already names the fog by distance.
- **One case added to `tests/view/scene-host.test.mjs`, outside my Change:** nothing else holds that the host passes the map of the run to `readLook`. The drawings branch changes this file too, so its merge may touch the place.
- The case "each colour and strength of the look comes from its own token" now also expects `haze: 0` and `moving: null`; cause: the look gained the two fields.

## Reaches beyond the dispatch

- `spec.md` sections 7 and 8 and `plan.md` slice 12: what slice 12 reads of the moving parts, to name their tokens.
- D-620, D-621, D-554, D-415, the opening of D-271 in `foundations/decisions.md`: the binding words of the light, the check of the scene and who picks colours.
- `stage-finish.ts`, `stage.ts`, `scene-frost-contrast.test.mjs`: how the finish and the frost use the look.
- `.claude/skills/loop2-play/SKILL.md`, "Compose a game state", "Show a screenshot", "End the check"; `.claude/skills/loop2-scene-art/SKILL.md`.
- Branch `task/strona-przegladu-rysunkow`: how the drawings page calls `readLook`.

## Working copies

All stood in the worktree and are removed: `.runs/executor-11/` (scripts, composed states), `.playwright-cli/` (screenshots, scripts, console files), `.runs/screenshots/` (clone). Local starts stopped. The local start's own database under `.runs/local-start/` stays, as the skill gives.

## Other places that state what changed

Searched, outside `.the-way`: `D-553`, `scene-look`, `readSceneLook`, `SceneLook`, `StageLight`, `--scene-`, `daylight`, `scene-fog`, "scene's light", „światło sceny / dnia”.

- Changed: the two quotations of D-553 in `tests/view/scene-look.test.mjs`; the head comments of `stage-light.ts`, `map-landscape.ts`, `scene-look.ts`.
- Named only: `.claude/skills/loop2-scene-art/SKILL.md:120` and its twin `.agents/skills/loop2-scene-art/SKILL.md:120` say the canvas lays "its daylight"; still understandable, but the light is now that of the hour. `tests/view/scene-frost-contrast.test.mjs` holds grounds measured in the one former light; its own comment says the author of a change of the light measures again.
- Repeats of code taken over: none.

## Unread material

- `guidelines/testing.md`: read except the table of "Trust boundaries" (about lines 185–281), which concerns no part of this change.
- `guidelines/coding-browser-module.md`: the last part of its Examples (server answers and later) not read, and a few long lines cut at 1500 characters.
- Everything else named was read as the handoff gives it.

## Searches not found or unclear

- `task.md` "one for each of the eight weathers" against "clear weather changes nothing": unclear what a group of clear weather is to hold; see Choices.

## Problems as observed

- **The far strip of the ravine floats.** On „Las — jar”, „Las — jar II” and „Las — jar III” the strip ends near line 84, while the fog turns the ground behind about line 100 wholly into the colour of the sky, so between the strip and the visible ground lies a band of plain sky. It shows in mist, light snow and even in the weakest fogs tried. The layout is slice 10's and this slice only makes the fog of weathers thicker. Possible ways: the strip set lower in the layout, or the bands of mist of slice 12 over its foot. Not corrected here.
- **The frost has to be measured again.** At night the ground reads about `#769180`; by reckoning the frost's outline reaches about 2.9:1 on it and its fill about 3.3:1, so the case that asks 3:1 of the outline alone would not hold there. For the slice that measures the frost.
- With today's cool tint the hours look greener and paler than without it; I judged the values both ways, and the published screenshots show the game as it stands, with the tint.
