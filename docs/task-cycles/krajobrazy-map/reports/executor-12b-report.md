# Report — executor of slice 12b, the stage draws the weather

**Status:** done

**Commit:** f4e07c69ddff951ff4665d280c8b42ae9d637400 (base 65a1f7b2). Not pushed.

| File | + | − |
|---|---|---|
| `src/browser/view/stage-weather.ts` (new) | 392 | 0 |
| `tests/view/scene-stage-weather.test.mjs` (new) | 255 | 0 |
| `src/browser/view/stage-landscape.ts` | 71 | 9 |
| `src/browser/view/stage.ts` | 12 | 3 |
| `src/browser/tokens.css` | 14 | 14 |
| `guidelines/coding-browser-module.md` | 4 | 2 |

## What was made

- `grainsAt(weather, time)`: place, size and speed of each grain follow from its number through a hash; each comes back at the edge across. Light snow 90 grains, thick snow 360, blizzard 240 streaks (fast, slanted), dust 170 below line 88, almost level. The gust of blizzard and dust is a slow sine of 11 s in the way travelled; no opacity changes with time.
- `bandsAt(weather, time)`: five soft bands in mist, blizzard and dust, between the landscape and the props.
- Heat: `heatShift(line, time)`; the shader of the landscape reads one value for every second line. A corner on a side of the frame stays, so no gap to the sky opens.
- Grains and bands are lit as the ground under them, so a night blizzard is dark; they pass under the finish and lie under frost, specks and the elements of the page.
- The three maps of the ravine: mended here, no layout has to change. The foot of a far strip now goes into the colour of the sky by four times the haze of its weather (at most whole), since the fog hides the ground under it. In weather without haze (clear) nothing changes.
- The two passages named by the Goal are reworded.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-stage-weather.test.mjs`, with a stub that places no grain (8 tests, all failing on assertions) | 1 |
| the same, second run on the full code: one test failed, `a band of blizzard comes and goes …` (see Choices) | 1 |
| the same, final (21 pass) | 0 |
| `npm test -- tests/view/scene-timeline.test.mjs` (33) | 0 |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` (26) | 0 |
| `npm test -- tests/view/scene-look.test.mjs` (10) | 0 |
| `npm test -- tests/view/scene-host.test.mjs` (55) | 0 |
| `npm test -- tests/view/scene-stage-landscape.test.mjs` (17), `scene-stage-shader.test.mjs` (1), `drawings-unit.test.mjs` (23) | 0 each |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npx eslint` on the four changed code and test files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 13 errors |

The 13 errors of the foundation check are quotations of D-316 in tests this slice does not touch (`scene-host`, `scene-memory`, `scene-picture`, `scene-timeline-moments`). On the slice's base, in a working copy, the output is the same line for line, exit 1.

The full `npm test` was not run, as the handoff rules. No check ran over 15 minutes.

**Own-work check.** The requirement most likely missed: no flash and standing weather in the running game, which no test sees. Checked in the browser, below; it holds.

## Walk

Where: Windows 11, the browser of Playwright CLI 0.1.22 with no window, `npm run local`'s start at `https://127.0.0.1:<port>`, one session, 8.4 to 11.8 GB free, closed after each pass. Graphics card, read from the game's own canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, still picture absent. The runs stood on a made-up account whose saved game was composed with `tests/browser/known-game.mjs` and put by the request of the save.

| Case | By what | Verdict |
|---|---|---|
| Each weather is seen, at time near 0 already full, and tells itself from the others | screenshots of 12 maps, computer layout | holds |
| The mage stays readable, also at night and at phone width | screenshots, four maps in the phone layout (336 × 152) | holds |
| The weather moves while the run goes | two screenshots 0.5 s apart, 7 maps | differ on all |
| It stands in the player's pause | two screenshots 1.5 s apart, 7 maps | equal byte for byte |
| It stands under reduced motion | two screenshots 1.5 s apart of the inner upper part, 7 maps | no channel differs by more than 1 of 255, so nothing of the weather moved; the byte comparison itself says "different" for that level (see below) |
| Held clock gives one picture | skill's held clock at 2300 ms, 7 maps | equal byte for byte |
| No flash | skill's `flashes.mjs`, 3 s on each of 7 maps, table below | far under the threshold |
| Heat leaves props and characters still, bends the landscape most at the horizon | two screenshots 0.7 s apart enlarged four times | holds |
| The ravine has no band of plain sky under a hanging strip | screenshots of its three maps | mended |
| Side observation | — | the frost comes up within the 3 s and is part of the counts below |

The most pixels of one field that moved between two frames; the threshold of WCAG at this scale is 8525:

| Weather, map | One field | Whole scene |
|---|---|---|
| mist, `forestRavine` | 1556 | 5.75 % |
| light snow, `forestRavine2` | 1407 | 5.19 % |
| thick snow, `slope3` | 2728 | 8.86 % |
| blizzard, `forestClearcut2` | 2745 | 9.22 % |
| blizzard at night, `slopeRidge3` | 1982 | 6.43 % |
| dust, `wastelandDen` | 1710 | 6.22 % |
| heat, `deadZone` | 729 | 1.05 % |

Inputs kept beside this report: `executor-12b-walk.mjs` (makes the script that walks the maps), `executor-12b-checks.mjs` (pause, reduced motion, held clock), `executor-12b-flashes.txt` (raw output). The two scripts name paths of a working directory that is gone.

Screenshots, seen by me and pushed to the place the foundation settles:

- ![The weathers in the computer layout](https://github.com/mariusznazar/screenshots/blob/c8f9f0895b280b1a7a399c6ab2e02ad5314be70d/loop2/krajobrazy-map/slice-12b-weathers.png?raw=true) — left to right, top to bottom: `forestRavine`, `forestRavine2`, `forestRavine3`, `forestDeep3`, `slope3`, `forestDeep4`, `forestClearcut2`, `slopeRidge3`, `wastelandDen`, `wastelandDen2`, `deadZone`, `forestDeep2`.
- ![Night blizzard, blizzard, thick snow and night dust in the phone layout, enlarged twice](https://github.com/mariusznazar/screenshots/blob/c8f9f0895b280b1a7a399c6ab2e02ad5314be70d/loop2/krajobrazy-map/slice-12b-phone.png?raw=true)

**What I did not check:**

- The look at a discovery, a death and a completion, and with a burning campfire or a creature on the screen. That the time of the weather stands in the three moments is held by the tests of slice 12a. That a grain at the fire does not glow is reasoned from the light (the whitest thing at the fire has 2.2, the glow starts at 2.3), not seen.
- The cause of the 1-of-255 difference under reduced motion. A guess: a strength of the finish that still changes a little.
- Blizzard, dust and heat on their own landscapes: only the ravine and the forest are drawn, so all other maps were seen over the stand-in forest and are left to the slices that draw their kinds.
- The console: the reading at the end of the computer pass showed 0 messages, but it covers only the page open then.
- Heat with a side wall or at equal far scale: no map has the first and the game does not use the second.

Errors outside the task's scope: none met.

## Choices

- **Lit grains and bands** instead of their token colours unlit: unlit snow would shine at night. Price: snow at dusk and over snowy ground is faint. Cost if wrong: one material.
- **Heat bends corners of a finer landscape** rather than a shift of the finished picture (the spec rejects that) or of the pictures' own points, which cuts them at their boxes. Only the heat pays for the finer cards.
- **The strip's foot by shader** instead of changed layouts, a weaker fog, or mist alone, which would leave the light snow of `forestRavine2` unmended. It acts on every later kind with a far strip in a hazy weather. Cost if wrong: one function in `stage-landscape.ts`.
- **Token values changed by eye:** dust grain `#d2a468` to `#a86f38` and 0.8 to 0.85, dust band 0.25 to 0.4, mist band 0.35 to 0.5. The other nine moving values stay. All fourteen now name the screenshot.
- **A bound of my own new test widened** after its first run: a band may be up to 2 px in sight when it comes back, not 1, since a fast blizzard band goes 1.4 px in a frame. The test still allows no move of 2 px or more in sight.
- The tests of the haze and of the bend of the landscape stand in the new test file, the only test in my *Change*.

**Adaptations:** the plan gives the tokens of light snow, thick snow, blizzard and dust as grains and bands; heat has neither, so it has no token of its own here.

**Reaches beyond the dispatch:** `src/browser/view/stage-finish.ts`, `stage-light.ts`, `stage-things.ts`, `stage-overlay.ts`, `scene-depth.ts` (order, light, glow); `map-landscape.ts`, `run-entry.ts` (the reworded passage); `tests/browser/known-game.mjs`, `local-game.mjs` (a saved game that reaches every map); `tests/view/scene-stage-landscape.test.mjs`; the parts of `loop2-play` and `loop2-scene-art` on screenshots.

**Working copies:** `.runs/executor-12b/`, with the base worktree `base/` and a clone of the screenshots, and `.playwright-cli/` of the browser tool; all removed. `.runs/executor-7/` stands there from an earlier slice and is not mine.

**Other places that state what changed:** searched the tracked files for "whole set", "nothing moves in the scene", "adres… nieruchom…", "pogod…" and "weather" in the guidelines.

- Changed: the fourteen comments of `tokens.css`, the comment of `StagePictures` in `stage.ts`, the passage of `coding-browser-module.md`.
- Only named, outside my *Change*: `guidelines/styleguide-browser-view.md`, "The screen of a map run", the rule "Warstwy sceny od dołu" lists the layers of the scene without the weather. The bands belong between the landscape and the props, the grains over the characters and under the finish.
- Code taken over: none.

**Unread material:** `guidelines/testing.md`: the table of trust boundaries and the long table cells were read cut short, and lines 284-300 not at all; `guidelines/coding-browser-module.md`: read whole.

**Searches not found or unclear:** none
