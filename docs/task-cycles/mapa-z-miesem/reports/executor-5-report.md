# Report — executor of Slice 5

- **Status:** done. The one test this slice broke without the *Goal* announcing it is repaired at the orchestrator's request (below, "The unannounced failing test").
- **Slice base:** 8c4faf77520f7a9b3023f05e9ffcbaa4df7d1aa1
- **Commits:** fad3789b7ceddca1a0bc2c53acc55bbd7f6d3962, b3d3654c46bd6814442427896c345ddcb58c1c76 (the repair of the test)

## Files

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/landscape-lair.ts` | 51 | 1 |
| `src/browser/sim/data/landscape-words.ts` | 1 | 0 |
| `src/browser/sim/data/map-rows-cook.ts` | 40 | 4 |
| `src/browser/sim/data/maps.ts` | 4 | 2 |
| `tests/sim/uprooted-map.test.mjs` (new) | 144 | 0 |
| `tests/view/scene-stage-landscape.test.mjs` (outside my *Change*, at the orchestrator's request) | 2 | 1 |

`tests/sim/map-landscapes.test.mjs` and `tests/sim/map-recipe.test.mjs` stand in my *Change* and needed no edit: both read the data and pass with the new map.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm test -- tests/sim/uprooted-map.test.mjs`, before the data | 1 | 5 fail, each at its assertion „precondition: the map stands” |
| the same, after | 0 | 5 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/map-recipe.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/fed-map.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/scene-look.test.mjs` | 0 | 12 pass |
| `npm test -- tests/scene-stills.test.mjs` | 0 | 12 pass; the still of the lair, drawn from `lair1`, is unchanged |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test -- tests/view/scene-stage-landscape.test.mjs` (added, see below) | 1 | 19 pass, 1 fail |
| the same with `src/` of the slice base | 0 | 20 pass |
| `npm test -- tests/view/scene-stage-landscape.test.mjs`, after the repair (b3d3654c4) | 0 | 20 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Prettier check of the changed files | 0 | clean |

The tests ran one file at a time. Free memory was read twice, 17 GB before the first test and 10 GB before the browser, and not again before each later run.

Not run: the lists of maps that the *Goal* announces as failing until Slices 6, 10, 11, 12 and 13, so I do not know how far each fails; the full set and the directories (rules of this computer); the short check of a new map, which goes to GitHub.

### The unannounced failing test

`tests/view/scene-stage-landscape.test.mjs:432`, „a layout bounds how much of the sky the foot of its strips, the ground and what stands before them take, and only two ravines do”. Its list of the layouts with `mostFootHaze` is `ravine1`, `ravine3`; now `lair3` has it too.

Cause: the first look in the running game showed the root plate and its hollow almost gone in the haze of light snow. The hollow has to stand behind the animals, and the place kept clear for those fed (columns 160 to 240, from line 102) lets no standing thing there come nearer than line 102, where the haze takes nearly the whole picture. The weather is given by the task. `mostFootHaze` is the existing field of a layout for this; at 0.4 the hollow is dark and plain.

Repaired in b3d3654c4, changed outside my *Change* because the orchestrator sent me back to it: `"lair3"` stands in the list and the title says „only two ravines and one lair do”. The cause lies in the requirement: the hollow is to be seen behind the animals. No recorded decision is quoted there. Without the field the *Goal* („with the hollow under the roots behind the place where the animals stand”) is met in the data and not on the screen.

## Own-work check

The requirement most likely to be missed: the hollow is seen behind the animals in both sizes of the scene. The rules of the layouts (`tests/view/layout-rules.mjs`) passed while the running game hid the hollow, which is how the haze was found. After the correction I looked again at 672 × 304 and at 336 × 152: the hollow stands dark over the heads of the lynxes.

A probe of the built data: `forestUprooted` stands between `forestPack3` and `forestHunt`, opens no map, `forestPack` opens it last of its four, and it has no `carryIn` and no `carryOut`.

## Walk

Checked on Windows 11 in headless Chromium through Playwright CLI at `https://127.0.0.1:51947`, the scene drawn by the graphics card (ANGLE, NVIDIA RTX 3070 Ti, Direct3D 11, `still` false). The states were composed with the game's own functions and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| With „Las — wataha” solved, „Las — wykrot” stands on Mapy and can be entered | screen Mapy, page of the map | right; „● czeka” |
| The page gives the goal, the condition, the ground, the resources, the wolf and the reward | text of the page | right: the three sentences as in the task, 5 × 5, −6 °C, 5 min, drawn entrance, four resources, 3 % and 45 min, „Nagroda: przepis na gulasz” |
| No food, carcass or meat enters from the chest | „Na tę mapę nie wniesiesz” on the page | right as text: eleven things, the stew, the carcasses, „mięso” and „suszone mięso” among them. Not tried with a full chest |
| Sending the cook starts the map run with both lynxes at 100 | „Wejdź jako Ola →” | right |
| Raw meat fed goes to the hungrier one | composed run with the kitten at 32 | right: „Rysiątko jest głodne”, „Rysiątko zjadło mięso” |
| A hungry kitten sets the count back and the run goes on | the same run | right: the count read 4/360 at minute 49 and the run went on |
| Solving by hand gives the recipe | composed run at 355 of 360 minutes | right: „Las — wykrot rozwiązany”, „Poznano przepis: gulasz.”; the page then says „poznany” |
| The layout in the computer size, 672 × 304 | screenshot | fell wrong at first (hollow lost in the haze), corrected with `mostFootHaze: 0.4`; right after it |
| The layout in the phone size, 336 × 152, page area 360 px | screenshot, touch | right; the page does not scroll to the side |
| Side observation | — | during a fight the signs over the wolf lie over the root plate; „!” and the green sign were plain in the one fight seen. While an action goes on, the badge over the character covers the hollow in the phone size |

What fell wrong has no test of its own from me: how the hollow looks is judged by eye, and the repaired test above is where the field is listed.

**What I did not check:** the campfire and the props beside the lynxes in the running game (the berry bush only on a preview over the still; `scene-landscape` holds their places); a whole solving played from minute 0, so nothing about the difficulty; the measure of the phone page (`phone-measure.js`), since I changed no element of a page.

Left to later slices, as seen: the page and the bars still say „wędrowcy” („Najedzeni wędrowcy”, „Do nakarmienia: 2 wędrowców”) and the scene draws the log under the lynxes (Slice 6 for the log).

The console held no error of the game. Two 401 answers before signing in are ordinary. One 404 for `/icons/wolf.svg` came once, about when I rebuilt the game under the open page; the file stands in `assets/icons/` and in the finished build. That the rebuild caused it is a guess.

Screenshots, in `github.com/mariusznazar/screenshots`, branch `loop2/mapa-z-miesem`, which I made, commit 308faf198c961121908f26e6251b83a7e83e9b1d:

![„Las — wykrot” in the computer size](https://github.com/mariusznazar/screenshots/blob/308faf198c961121908f26e6251b83a7e83e9b1d/loop2/mapa-z-miesem/slice-5-lair3-computer.png?raw=true)

![„Las — wykrot” in the phone size](https://github.com/mariusznazar/screenshots/blob/308faf198c961121908f26e6251b83a7e83e9b1d/loop2/mapa-z-miesem/slice-5-lair3-phone.png?raw=true)

Both show the log under the lynxes, so take new ones after Slice 6 for the request.

## Choices

- `mostFootHaze: 0.4` in `lair3`. Rejected: leaving the haze whole — the hollow is not seen; the hollow at the side on a nearer line — not behind the animals. Cost if wrong: one number.
- The second table is named `LYNX_ROWS`. Cost if wrong: a rename in two files.
- The order of the map has no assertion of its own in `uprooted-map.test.mjs`: the whole order is held by the list in `tests/sim/data.test.mjs`, which Slice 10 repairs. Until then only my probe shows it.
- A case for an earning loop, which brings no recipe, stands beside the case of the first solving by hand.

## Other places that state what changed

Searched: „rozstaje”, „maps of the cook”, „mapy kucharza”, „two maps of”, „knows one group” and `mostFootHaze` over the files git tracks outside `.the-way`; the log of decisions for D-1330 and the place of the map; the tests for `lair1`, `lair2`, `forestHunt` and `forestCrossroads`.

Changed: the headers of `landscape-lair.ts` („its two maps”) and `map-rows-cook.ts`, and the comment over the first table in `maps.ts`.

Changed outside my *Change*, because the orchestrator sent me back to it: `tests/view/scene-stage-landscape.test.mjs:432` and the list under it.

Named only, outside my *Change*:

- `foundations/decisions.md:7047` and on, D-1330, *Verification*: „No invariant and no test checks any part of this decision.” The new test holds the opener, the goal and the lack of a number of wolves, so the sentence is no longer true.
- `foundations/decisions.md:6941`, D-466, *Verification*: no test checks the place of „Las — wykrot”. True today; false once Slice 10 puts the map into the list of `tests/sim/data.test.mjs`.
- `.claude/skills/loop2-balance/SKILL.md:244` and its copy `.agents/skills/loop2-balance/SKILL.md:244` — „The cook measures one map alone, Las — rozstaje”; line 61 of both names `forestCrossroads` as the map of the cook. Now there are two.

No code was taken over from elsewhere; the rows and the layout repeat the shape of their kind.

## Reach beyond the dispatch

- `src/browser/view/stage-landscape.ts`, `tests/view/scene-stage-landscape.test.mjs`, `landscape-ravine.ts`: how the haze hides a far thing and how a layout bounds it.
- `tests/view/layout-rules.mjs`, `src/browser/view/scene-depth.ts`: the rules and sizes the layout is composed by.
- `.claude/skills/loop2-play/SKILL.md`: the running game, both sizes, the screenshots.
- `src/browser/sim/fed.ts`, `fed-people.ts`, `map-food.ts`, `map-rows-mage.ts`, `tests/sim/fed.test.mjs`, `fed-goal.test.mjs`, `understanding-fixture.mjs`: the setup of the new cases and the maps beside the new one.
- D-1330, D-1090 and D-1243, by search.

## Working copies

`.runs/executor-5/` (scripts, states, logs, previews), `.playwright-cli/`, `.runs/screenshots/` (the clone) and `.runs/checks/`, all in the task's worktree, were removed. For the run on the base I set `src/` to the base's files in the worktree itself and restored it; no worktree was made. The browser was closed and the local start ended.

**Unread material:** of `guidelines/testing.md`, a few lines lost between two cut prints; of `tests/view/scene-landscape.test.mjs` and `src/browser/sim/data/scene-landscape.ts`, only parts; of `.claude/skills/loop2-scene-art/SKILL.md`, the named ranges.

**Searches not found or unclear:** the plan does not say what `map-landscapes.test.mjs` and `map-recipe.test.mjs` were to change; I found nothing in them that the new map needs.
