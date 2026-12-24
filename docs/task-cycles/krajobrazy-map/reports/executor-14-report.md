# Report — executor of slice 14, task krajobrazy-map

**Status:** done with concerns

**Commit:** 32e163fbadb06d380bd534e9a877fdacbc4b0ec5, on base 099ffe7c

| File | + | − |
|---|---|---|
| `src/browser/tokens.css` | 14 | 8 |
| `src/browser/view/scene-look.ts` | 16 | 11 |
| `src/browser/view/stage-finish.ts` | 25 | 79 |
| `src/browser/view/stage-overlay.ts` | 19 | 7 |
| `tests/view/scene-host.test.mjs` | 4 | 4 |
| `tests/view/scene-look.test.mjs` | 41 | 21 |

`stage.ts`, `map-landscape.ts` and `map-landscape.test.mjs` needed no change: they pass the look on whole.

## Concerns for the orchestrator

1. **`SCENE_TINT` still has readers.** The plan says that nothing reads it after this slice. `src/browser/drawings/drawings-page.tsx:10,49` and `tests/view/drawings-page.test.mjs:29,375` do. Slice 15 can neither remove it nor pass its check (`git grep SCENE_TINT -- src tests`: nothing) unless those files are in its Change. The drawings page is changed only by a later slice (plan lines 300 to 305). Recommended: Slice 15 leaves the constant, and the slice of the drawings page removes it; or Slice 15 gets the two files.
2. **Two tests of the drawings page fail since Slice 13**, not since this one; measured on the base too (below). Slice 13's section announces only `scene-host.test.mjs` as left failing as far as my handoff says. The cause seen: both files read `strengths.tint`, which is `strengths.warmth` now. CI stays red until they are mended.
3. **The drawings page at "wymagana" shows 0.8 of the warmth**, since it passes `SCENE_TINT.requiredShare` as the share, where the game shows the whole. It goes with point 1.
4. **`shade` of a speck has no reader now.** One pair of tokens serves every speck, so `bright` / `faint` in `src/browser/sim/data/scene.ts` (`SceneSpeckShade`, `SceneSpeck`, 24 rows of `SCENE_MOMENTS.specks`) and in `SceneSpeckShown` of `src/browser/view/scene-timeline.ts:120` choose nothing. Both files are outside my Change; Slice 15 opens the first.

## Checks

| Command | Exit |
|---|---|
| `node --test tests/view/scene-look.test.mjs tests/view/scene-host.test.mjs`, tests written first, before the code | failed as expected: 5 cases of scene-look (token values, strength by time, missing tokens, shares over 1); scene-host passed, since Slice 13 brought its behaviour |
| `npm test -- tests/view/scene-host.test.mjs` | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/view/map-landscape.test.mjs` | 0 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` | 0 |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0, on the old measured colours (Slice 23 measures anew) |
| `git grep -n "scene-tint" -- src tests` | nothing |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 1 first: ESLint `unbound-method` in scene-look.ts:268, my code; corrected (`read.share(…)` called in place), then 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" |
| `npm test -- tests/view/drawings-unit.test.mjs` | 1: "the stage gets the picture where the cell puts it…", "a context lost during a round of backgrounds…" |
| `npm test -- tests/view/drawings-page.test.mjs` | 1: "the map reaches every row but the backgrounds…" |
| the drawings tests and scene-host on the base 099ffe7c, in a worktree | the same three cases fail, and the two of scene-host this slice repairs |

After the ESLint correction only scene-look, scene-host, map-landscape, the quality test and the foundation check were run again. Not run: the full `npm test` (CI's run).

## The look

Windows, Chromium of Playwright CLI at 1280 × 720, `https://127.0.0.1:53512` (`npm run local`), clock held. Card, read from the game's own canvas: ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11), `still` false in every shot; 10.3 GB of memory free before; browser and server closed after. Console: 0 errors, 0 warnings in the last page. States were composed and sent by the save request.

Screenshots (public repository, only a made-up account, not visible in them):

![Rows: morning, noon, afternoon, sunset, night; columns: streak 0, full streak, completion](https://github.com/mariusznazar/screenshots/blob/d233f9bb811c5299cb0251fd5eb3e93a56e3c1e6/loop2/krajobrazy-map/slice-14-warmth-gold.png?raw=true)

![Specks at a completion, three times enlarged; rows: morning, noon, afternoon, sunset, night, dusk](https://github.com/mariusznazar/screenshots/blob/d233f9bb811c5299cb0251fd5eb3e93a56e3c1e6/loop2/krajobrazy-map/slice-14-specks.png?raw=true)

Values: warmth #e08a4a, at the full streak 0.28 dawn, 0.28 morning, 0.27 noon, 0.27 afternoon, 0.38 sunset, 0.35 dusk, 0.45 night. Gold #e8a838 at 0.72. Specks #fff2c2 and #4a2410.

Ground, mean of one patch of open ground (x 210–240, y 125–131 of the scene): luminance Y, and the distance in OKLab.

| Map | Hour | Y at 0 / full / solved | 0 to full | full to solved |
|---|---|---|---|---|
| forestEdge | morning, clear | 0.594 / 0.594 / 0.593 | 0.038 | 0.097 |
| forest | noon, clear | 0.587 / 0.588 / 0.589 | 0.037 | 0.098 |
| forestDeep | afternoon, clear | 0.494 / 0.494 / 0.497 | 0.037 | 0.087 |
| wasteland2 | sunset, clear | 0.228 / 0.229 / 0.230 | 0.054 | 0.074 |
| forestDeep3 | sunset, light snow | 0.243 / 0.243 / 0.239 | 0.054 | 0.071 |
| forestPack3 | night | 0.206 / 0.204 / 0.204 | 0.070 | 0.052 |
| slopeRidge3 | night, blizzard | 0.254 / 0.251 / 0.251 | 0.072 | 0.057 |
| forestPack | dusk, clear | 0.123 / 0.123 / 0.123 | 0.071 | 0.082 |
| slopeRidge | dawn, clear | 0.308 / 0.308 / 0.308 | 0.051 | 0.102 |

The ravine (forestRavine, noon, fog) was looked at too; its patch lay on the stream, so its numbers are not used. The two den maps in dust were looked at with the final values but for the night (0.42 in place of 0.45).

Specks, contrast of the light and of the dark pixel to the ground beside them (24 pairs counted in every shot):

| Hour | light | dark |
|---|---|---|
| morning | 1.54 | 7.86 |
| noon | 1.54 | 7.82 |
| afternoon | 1.81 | 6.67 |
| sunset | 3.51 | 3.44 |
| night | 4.28 | 2.82 |
| dusk | 5.47 | 2.21 |

They lie over everything the canvas draws; over the character and the props they stay seen, and nothing covered one.

## Walk

| Case | By what | Verdict |
|---|---|---|
| The full streak shows at every hour, night too | shots at streak 0 and at the required one less 2 or 3 | passes; subtlest at noon, morning and afternoon |
| No afternoon or sunset at the full streak comes near gold | the same shots against the completion of the same map | passes by my eye: rose and orange against gold |
| A completion at night is gold and dark | completion of forestPack3, slopeRidge3 | passes: Y unchanged |
| The light keeps its brightness | Y above | passes: differences up to 0.004 |
| A lost streak goes back over 2 s | hunger at streak 476 on forest, forestDeep, forestPack3; one pixel at 0.6, 1.1, 1.6, 2.1, 2.6 and 3.3 s | passes: from 1.1 s it moves evenly to the colour of streak 0, no jump |
| Specks on light and dark ground | table above | passes |
| Side observation | — | the warmth takes most of the blue out of noon snow, so it turns near white with a trace of rose; night at the full streak is a brown tan, the hour nearest to its own gold |

What I did not check: the phone layout; the frost and the cold layer after a death of cold in the browser (neither colour nor code of theirs changed); the return in the pause and under reduced motion (held by tests of Slice 13); Otulina's glow in the browser (its tokens are untouched); maps not in the table; most kinds of place are not drawn yet and stand on the forest. Slice 23 measures every map.

**Own-work check:** the requirement most likely missed was "Over a blue night it gives grey". At my first night strength, 0.35, the sky at the full streak had an OKLab chroma of 0.027 and looked grey; at 0.45 the ground has 0.051 and the sky 0.034, a brown. At 0.5 it came too near the gold.

## Choices

- Gold takes the place of the warmth and does not lie over it, so a completion looks the same after any streak. Rejected: both layers, which would make the gold depend on the streak. Cost if wrong: two lines.
- Gold keeps Mariusz's hue #e8a838 at 0.72. At 0.8 the mage's red robe turned brown and the picture nearly one colour; at 0.6 the night of the full streak and the solved one were hard to tell apart. Cost: one token.
- One colour of warmth and a strength for each hour. Rejected: a colour for each hour, not needed. Cost: tokens.
- The dark pixel stands at the right of the light one. The tokens are renamed `--scene-speck-light` and `--scene-speck-dark`, since bright and faint no longer say what they are.
- The opacities are read as shares, so one over 1 fails with an error.
- The mixing in OKLCH went with the cool tint.
- The painting of a speck pair has no test of its own: `stage-overlay.ts` has none and needs a graphics card. The pairs were counted on the screenshots instead.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-271, D-315, D-317 in part, for the specks and what the light falls on.
- `guidelines/styleguide-browser-view.md`, the rules on tokens, on sources, on the drawings page and on the screen of a map run, since AGENTS.md asks for the guide.
- `.claude/skills/loop2-scene-art/SKILL.md` whole, for the same reason.
- `.claude/skills/loop2-play/SKILL.md:385-475, 640-700`: composing a state, showing a screenshot.
- The plan, by search for `speck`, `SCENE_TINT` and `drawings`, to see who removes what; `src/browser/sim/data/scene.ts`, the specks and the tint.

## Other places that state what changed

Searched: `tint`, `odcień`, `SCENE_TINT`, `scene-tint`, `scene-speck`, over the files git lists without `.the-way`.

- Changed: the `Source:` of `--scene-otulina-glow` in `tokens.css`, which named `scene-tint-warm`; it names `scene-gold` now, value untouched.
- Only named, outside my Change: `guidelines/styleguide-browser-view.md:175, 747, 751-754 (the specks' colours as Mariusz's choice), 856, 1842-1843, 1854, 1855, 1858`; `.claude/skills/loop2-scene-art/SKILL.md:15, 133` and its copy in `.agents`; `src/browser/sim/data/scene.ts:256-264, 278, 407`; `src/browser/drawings/drawing-unit.ts` and `drawings-page.tsx`; `tests/view/drawings-*.test.mjs`; `tests/view/scene-frost-contrast.test.mjs:39-41, 109-110`.
- Code taken over: none.

## Working copies

`.runs/executor-14/` (scripts, shots, a copy of the built simulation, a clone of the screenshots repository, the worktree `base`) and `.playwright-cli/`: removed. Kept beside this report: `executor-14-states.mjs` (composes the states), `executor-14-shoot.mjs` (builds the browser script), `executor-14-sheet.py` (the numbers); their paths point at the removed directory.

**Unread material:** `guidelines/testing.md`: read lines 46–160 and 284–347, not the rest (trust boundaries, recipes, examples). `guidelines/coding.md`: read to "Reformatting commits", not the end. `guidelines/coding-browser-module.md`: read about the first 28 KB, not the end. `guidelines/styleguide-browser-view.md`: only the rules named above. D-317, D-271 and D-315: their beginnings.

**Searches not found or unclear:** the handoff's "SCENE_TINT … then has no reader" does not hold (concern 1).
