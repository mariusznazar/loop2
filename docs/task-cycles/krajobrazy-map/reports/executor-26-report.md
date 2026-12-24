# Report — executor of slice 26, the walk of every map

**Status:** done with concerns (see *Concerns*; none is a fault left in the change)

## Commits and files

On base 5569e32d, not pushed.

| Commit | What |
|---|---|
| 94fb8747 | docs: how to block the pictures of one kind of place (`.claude/` and `.agents/skills/loop2-play/SKILL.md`, +8/-3 each) |
| 1baae8d8 | docs: in whose light the drawings page shows each drawing (`guidelines/styleguide-browser-view.md`, +6/-1) |
| 27a96cca | fix: the ribs and the low rock of the den show through the dust (`src/browser/tokens.css` +1/-1, `tests/view/scene-frost-contrast.test.mjs` +1/-1) |

Outside the *Change* (`tokens.css`): the two documents, which the *Goal* asks for, and one row of the frost test, which the style guide asks to be measured again after a change of the fog.

## Concerns

1. **One browser at a time was broken once**, for about half a minute at 06:48: my browser and one of another session opened in the same second, both having seen the computer free. I closed mine; the walk was run again from its start. After that my script looked again after opening and would have closed mine.
2. **Five maps have no animal in the game**: „Skraj lasu", „Las" and „Pustkowie" I to III have no attackers in the data. The task asks for an animal on every picture, so I put a wolf's fight into their saved states by hand. The request should say so.
3. The branch stood 20 commits behind `origin/main` when I fetched (PR 252 and 255 among them). Not merged; not mine.

## What I corrected

**The dust of „Pustkowie — legowisko".** Its ribs and low rock nearly vanished. `--scene-dust-fog-strength` goes from 0.07 to 0.045. I looked at 0.07, 0.05, 0.04 and 0.03 on the four maps with dust and chose between 0.05 and 0.04; 0.045 itself was then looked at in both layouts. It stays above the fog of overcast (0.04). The dead trees of „Pustkowie III" and „Martwa strefa III" gained too. Way rejected: painting the ribs darker, which would change a drawing for one weather. Cost if wrong: one number.

**The frost on the three of those maps that cool, measured again** (frost taken out of the picture, both layouts, with and without a campfire, 72 screenshots; worst pixel of the outer 16):

| Map | streak 0 | full streak | completion | death of cold |
|---|---|---|---|---|
| wastelandDen | #a9887c 3.085 | #c97c56 3.085 | #c1822c 3.087 | #858cbf 3.085 |
| wastelandDen2 | #c08152 3.086 | #ba835f 3.085 | #b88630 3.090 | #7e8fb9 3.093 |
| wasteland3 | #c67c6a 3.089 | #d37657 3.086 | #c08234 3.093 | #9788b4 3.087 |

Only the last three colours of `wastelandDen` differ from the test's old row.

**Documents.** The claim of `loop2-play` was false: only the still pictures are inside `main.js`; every other picture is a request under `/sprites/`. Seen in the browser: 11 files `slope-*` asked for and blocked. The skill now says so and gives the pattern for one kind. The section „The drawings page" says which light and weather each drawing stands in.

## The walk

Windows 11, Chromium of Playwright CLI without a window, `npm run local` at `https://127.0.0.1:49758`, one account at `example.test`, clock held by the browser tool. Page 1280 x 720 (scene 672 x 304) and 360 x 740 with touch (scene 336 x 152). States were composed with the functions of the simulation and sent by the save request.

**Card, read from the game's own canvas:** `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, still picture absent (`still` false), in both layouts. It was read at the end of a batch of up to 12 maps, not on every picture.

| Case | By what | Verdict |
|---|---|---|
| Every map, both layouts, with character, animal and props | 58 screenshots | passed: 29 landscapes, none empty; the attacking animal covers the herb and most of the mushroom, both seen on the pictures without it |
| Hours and weathers as the task's table | data of the built game compared by script | passed, 29 of 29 |
| Night at phone width, standing, moving, in a fight | screenshots, three maps | passed, sentences below |
| The wolf on snow at night at phone width | „Las — wataha III" | passed: its pale chest and dark back stand off the snow; the light was not changed |
| Plaques of the den | both dens at 1280 px, 1150 and 1350 ms; den I also at 360 px | passed: they come from the ledge on one side and from the low rock or skull on the other, and are read on all |
| Twelve kinds at equal scale | `FAR_SCALE` set to `equal`, built, 12 screenshots, set back; `git diff` of `scene-depth.ts` empty | passed: whole, nothing covers the character or a prop |
| Discovery, death, completion with weather | „Zbocze III" and „Pustkowie — legowisko"; death and completion also „Las — wataha III" | passed: two screenshots 1.5 s apart are equal byte for byte after each; a death at night is blue, the night itself green and dark, a completion at night gold and dark |
| Player's pause, a load | the same two maps | passed: equal byte for byte 1.5 s apart |
| Lost streak | the same two maps, 0.9 to 3.9 s | passed: full warmth, half way, then the map's own light |
| „Restart" | the same two maps | passed: minute 0, the map's own light at once |
| Reduced motion | the same two maps | passed for snow: the upper part 1.5 s apart differs by at most 1 of 255. For dust the part compared holds hardly any grains, so it proves little there; slice 12b saw it |
| Pictures of one kind blocked | `slope-*` blocked, map „Zbocze" | passed: still picture of the slope, after the retry the sentence and `code=pictures-missing`; next entry unblocked draws the scene; another kind draws while the slope stays blocked |
| A map asks for its own kind only | requests of „Zbocze" and „Las — matecznik" | passed: `slope-*` alone, `lair-*` alone |
| Return to the screen | „Las — matecznik" | passed: the still picture never appeared |
| Drawing context lost and given back | the same | passed |
| A browser with no WebGL | „Zbocze", „Las — matecznik" | passed: each its own still picture and the sentence, `code=webgl-unavailable` |
| New landscapes beside the map page, the expedition card and the header of a map run (PR 249) | whole pages, both layouts | passed, below |
| Every action keeps its picture | diff of `sim/data/scene.ts` against the merge base | **by code, not in the browser:** no prop, figure or movement changed; only the colours of the dust cloud (slice 23) |
| Side observation | console | only the ordinary 401 before signing in, and the lines above |

**Flashes**, 3 s of frames each, most pixels moved in one field; the threshold of WCAG at this scale is 8525:

| Weather | Map | One field | Whole scene |
|---|---|---|---|
| mist | forestLair | 703 | 2.32 % |
| light snow | forestDeep3 | 121 | 0.18 % |
| heavy snow | slope3 | 1088 | 2.40 % |
| blizzard | forestClearcut2 | 1549 | 3.48 % |
| blizzard at night | slopeRidge3 | 1280 | 4.08 % |
| dust | wastelandDen | 218 | 0.30 % |
| heat | deadZone | 189 | 0.27 % |

**The nights, for the request:**

- „Las — wataha III": the character stands out clearly, standing and running; the red robe and hat are the only red on green snow.
- „Pustkowie — legowisko II": readable standing and running; the darkest of the three, where the hat and robe carry the figure and the dark boots come near the ground.
- „Zbocze — grań III": readable standing and running, through the blizzard too.

**The new landscapes beside PR 249:** they go well together. The page of a map and the strips of regions keep the pack's drawings seen from above, in daylight, so „Zbocze III" shows pack firs and ice crystals in its header and our own rocks and pines in the scene; the palette of snow and rock is the same and nothing looks foreign. The card was seen only with „Wejdź" disabled, since the character was on a map run.

**What I did not check:** other browsers, real phones, frame rate, a campfire on the new landscapes (slice 23 did), 16x pace, discoveries on every map (seen on eight), the balance results before and after, the drawings page (slice 25b).

## For the request

**Growth of `main.js`**, built at the merge base 6f6a61a5 and on this branch: 1,390,076 to 1,580,507 bytes (+190,431, 13.7 %); by `gzip -9` 406,044 to 531,303 (+125,259, 30.8 %). Most of it is the still pictures inside the script (125,729 bytes of PNG for all twelve, 114,974 without the forest's).

**Landscapes that cannot hold seven props:** none; `ROOM_EXCEPTIONS` in `tests/view/layout-rules.mjs` is empty.

**Hours and weathers:**

| Mapa | Pora dnia | Pogoda |
|---|---|---|
| Skraj lasu | ranek | pogodnie |
| Las | południe | pogodnie |
| Las — głębiej | popołudnie | pogodnie |
| Las — głębiej II | ranek | mgła |
| Las — głębiej III | zachód | prószy śnieg |
| Las — głębiej IV | zmierzch | gęsty śnieg |
| Las — wataha | zmierzch | pogodnie |
| Las — wataha II | zachód | mgła |
| Las — wataha III | noc | pogodnie |
| Las — wyręb | południe | prószy śnieg |
| Las — wyręb II | ranek | zawieja |
| Las — matecznik | świt | mgła |
| Las — jar | południe | mgła |
| Las — jar II | popołudnie | prószy śnieg |
| Las — jar III | zmierzch | mgła |
| Pustkowie | południe | pochmurno |
| Pustkowie II | zachód | pogodnie |
| Pustkowie III | świt | pył na wietrze |
| Pustkowie — legowisko | popołudnie | pył na wietrze |
| Pustkowie — legowisko II | noc | pył na wietrze |
| Martwa strefa | południe | drżące gorące powietrze |
| Martwa strefa II | zachód | drżące gorące powietrze |
| Martwa strefa III | zmierzch | pył na wietrze |
| Zbocze | ranek | prószy śnieg |
| Zbocze II | popołudnie | pochmurno |
| Zbocze III | południe | gęsty śnieg |
| Zbocze — grań | świt | pogodnie |
| Zbocze — grań II | południe | zawieja |
| Zbocze — grań III | noc | zawieja |

**Pictures**, in `mariusznazar/screenshots`, branch `loop2/krajobrazy-map`:

- ![Every map in the computer layout and, beside it, at a page 360 px wide](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-maps.png?raw=true)
- ![The three nights at phone width, enlarged twice: standing, running, in a fight](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-night-phone.png?raw=true)
- ![The twelve kinds at equal scale](https://github.com/mariusznazar/screenshots/blob/10d35951b8b0f09adc27c45120e24f53ed4f62ed/loop2/krajobrazy-map/slice-26-equal-scale.png?raw=true)
- ![Zbocze III: discovery, pause, full streak, a lost streak at 1.9 and 2.9 s, Restart, reduced motion, death, completion](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-events.png?raw=true)
- ![The dens with the dust before (left) and after (right), and their plaques, shot before the change of the dust](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-den-dust.png?raw=true)
- ![A map run, the page of a map and the list of maps](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-pages.png?raw=true)
- ![The same at phone width](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-pages-phone.png?raw=true)
- ![Pictures of the slope blocked; a browser that cannot draw](https://github.com/mariusznazar/screenshots/blob/765c51f03c705acb6b4ba2664532cb5e52573940/loop2/krajobrazy-map/slice-26-blocked.png?raw=true)
- The first frost before and after, from slice 15: light [before](https://github.com/mariusznazar/screenshots/blob/ea200bec3c9b13f4b7293f6274e9ae8f88094fdb/loop2/krajobrazy-map/slice-15-frost-before-light.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/228919164ff6b8c1de1708dba52435f14d019109/loop2/krajobrazy-map/slice-15-frost-after-light.png?raw=true); dark [before](https://github.com/mariusznazar/screenshots/blob/414de39bd2d58a8330d5828b5e62f7030acba77a/loop2/krajobrazy-map/slice-15-frost-before-dark.png?raw=true), [after](https://github.com/mariusznazar/screenshots/blob/51040b8e5ba1be3b49acfd49014e1bee54aac9bf/loop2/krajobrazy-map/slice-15-frost-after-dark.png?raw=true)

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 |
| `npm test -- tests/scene-stills.test.mjs` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/view/scene-stage-weather.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `git diff 5569e32d HEAD -- src/browser/view/scene-depth.ts` | empty: the far scale unchanged |

Not run: the whole `npm test` (CI's run). No test was written first: the change is a value judged by eye. No check ran over 15 minutes.

**Own-work check.** Most likely unmet: that a softer fog keeps the frost at 3:1. Measured again as above: the worst is 3.085.

## Other places that state what changed

Searched the tracked files for `scene-dust-fog-strength` (only `tokens.css`) and for "no request can" and "inside the script" (only the two copies of `loop2-play`, both changed). No code was taken over.

## The rest

- **Choice:** the fight and the losses were written into saved states and not waited for; the load accepted each. Cost if wrong: a picture of a state that play reaches more slowly.
- **Reaches beyond the handoff:** reports and scripts of slices 12b, 15, 20, 23 and 25b (the handoff says other files of the record are not mine; the slice carries their findings, and I reused their scripts), `scene-look.ts`, `scene-pictures.ts`, `scene-picture.ts`, `scene-fight.ts`, `landscape-den.ts`, `scripts/build.mjs`, `tests/browser/known-game.mjs`.
- **Unread material:** `guidelines/coding.md` and `guidelines/coding-browser-module.md` not read (no code was written); `guidelines/testing.md` not read, though I changed one row of measured colours in a test; `guidelines/styleguide-browser-view.md` read in the sections „The drawings page" and „The screen of a map run"; of the decisions D-317, D-322, D-551, D-315, D-415 and D-271 only parts, D-418, D-554, D-555 and D-620 up to their rationale; `src/browser/AGENTS.md` read only after the change of the token, which keeps its rule.
- **Working copies:** `.runs/executor-26/` (scripts, screenshots, a clone of the screenshots repository, a worktree of the merge base) and `.playwright-cli/`, removed; the local start stopped and its directory removed; the browser closed. Scripts and raw output kept here as `executor-26-*`; their paths name the removed directory. `dist/` holds the build of this branch.
- **Searches not found or unclear:** none.
- **Questions:** none.
