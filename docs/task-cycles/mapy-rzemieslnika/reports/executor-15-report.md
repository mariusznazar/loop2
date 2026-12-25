# Report: executor-15, Slice 15 — each rung that stayed has a layout of its own

**Status:** done

**Commit:** `ece9ba93` on `task/mapy-rzemieslnika`, not pushed.

All four rungs stand in the data after Slice 14, so all four got a layout: `forest3` („Las — polana II”), `slope5` („Zbocze — rumowisko II”), `ridge5` („Zbocze — przełęcz II”), `packGround5` („Las — wilczy trop II”). No picture was added or changed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/landscape-pack.ts` | 44 | 0 |
| `src/browser/sim/data/landscape-ridge.ts` | 54 | 0 |
| `src/browser/sim/data/landscape-slope.ts` | 58 | 0 |
| `src/browser/sim/data/landscape-words.ts` | 4 | 0 |
| `src/browser/sim/data/map-rows-orders.ts` | 4 | 4 |
| `src/browser/sim/data/scene-landscape.ts` | 37 | 0 |
| `tests/view/drawings-list.test.mjs` | 12 | 5 |
| `tests/view/scene-frost-contrast.test.mjs` | 5 | 1 |
| `tests/view/scene-look.test.mjs` | 2 | 0 |

## Checks

Failing first, on the rungs with their new layouts and the tests not yet changed:

| Command | Exit | What failed |
|---|---|---|
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 1 | "every map on which a body cools has its measured ground" |
| `npm test -- tests/view/scene-look.test.mjs` | 1 | "every pair of a time and a weather that a map uses joins into one light" |
| `npm test -- tests/view/drawings-list.test.mjs` | 1 | the names of the present data; the two tests of a landscape variant, which count the cells of the forest |

These fail because the data hold four more maps, not because of a fault in the code. After the change:

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 |
| `npm test -- tests/scene-stills.test.mjs` (beyond the slice's list) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" |
| `npx eslint` on the nine files | 0 |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/sim/data.test.mjs` (beyond the slice's list) | **1** |

`tests/sim/data.test.mjs` fails in three tests: the openers of the maps ("Las — głębiej opens the wolf pack …"), "each map's data name its region …" and "the maps stand in the order D-466 gives …". On the slice's base `77aa8a95`, in a worktree of it, `node scripts/build.mjs` (0) and `node --test tests/sim/data.test.mjs` (1) fail in the same three. The file is not in my *Change*, so I left it. Their being the four rungs' missing entries in that file is a guess.

Not run: the full gate and the rest of `tests/quality`, by the handoff's limits. No check ran longer than 15 minutes.

## The measured ground of the frost

Measured as the comment in `tests/view/scene-frost-contrast.test.mjs` gives: screenshots of the built game at density 1, the clock held, at both sizes of the scene, without a campfire and with one in full flame, each at four instants 130 ms apart. The served `main.js` was changed on its way to the page so that the frost is 0 and the strengths of the warmth, the gold and the cold layer are those of the four states; the game's files stayed as built. The states were therefore set, not reached by play.

Control on the four openers, whose values were already recorded: „rumowisko” and „wilczy trop” came out equal in all four states and „przełęcz” in three. The fourth of „przełęcz” gave `#a08a8b` (3.0861) against the recorded `#a38989` (3.0867). „Polana” gave four other colours whose ratios (3.09–3.14) are lower by 0.007 to 0.05 than those of the recorded ones (3.12–3.15). All stay over 3:1. I left the recorded values of the openers as they are.

After the last move of elements in `slope5` and `packGround5` those two were measured again; the colours in the test are from that run. The two later swaps in the order of their lists (below) change no pixel's place: the stage draws by line.

## Own-work check

The requirement most likely unmet: that each rung looks like a place of its own in its own light, since the rules and the still pictures show no weather. The check: the scene of each rung in the built game under its time and weather. It showed two faults, both corrected before the commit: the fog of „rumowisko II” hid the tall rock entirely, and the berry bush stood over the skull of „wilczy trop II”. The rock now stands nearer and the skull clear of the bush. No test holds either: whether something shows through fog or behind a prop is judged by eye (D-415).

## Walk

The change alters what a player sees: the scenes of four maps. Checked on Windows 11, headless Chromium of playwright-core with the graphics card (`ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU … Direct3D11)`), the local start at `https://127.0.0.1:<port>`; computer 1280 × 900, phone 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| 1. With the openers unsolved no rung is offered: no link to it, and its address does not open it | screen Mapy; the address, for „polana II” only | right in both layouts: 0 links to each of the four rungs, 1 to each opener; the address leads to Siedziba |
| 2. With the openers solved each rung waits as a circle under its name and opens its page | screen Mapy, click and tap | right for all four in both layouts („Czeka Las — polana II” and so on) |
| 3. The page holds the short sentence and the sentence of the condition; the numbers fit the rung | page of the map, text read in code against the data; the wording read against the task's table | right for all four in both layouts: bars 0/9, 0/5, three of 0/1, 0/6; „przełęcz II” gives −10 °C and „na mrozie” |
| 4. „Co daje” lists each rung with what is to be made | tab „Co daje” | right for all four in both layouts |
| 5. The scene of each rung is drawn in its own layout, not the still picture | screen of the map run, state of the canvas and a look at the screenshots | right for all four in both layouts: `still` 0, no note, canvas 672 and 336 px wide |
| 6. A rung solved by its craftsman program ends with its own text | a run of the simulation up to three minutes before the solving, loaded into the game, which then ended it itself | right for all four in both layouts: the title of the end window holds the completion text of the task |
| 7. Phone layout of the pages, „Co daje”, the run and the end window | `phone-measure.js` | nothing scrolls to the side, no text over its frame, no touch area under 48 px |
| 8. Side observation | console and screens | console empty in every page. „Teren” writes „-10 °C” with a hyphen where the sentence above writes „−10 °C” with a minus sign; the same code writes it for every cold map, so it lies outside this slice |

What fell wrong in the cases: nothing. The two faults of the look came out before the walk, in the own-work check.

**What I did not check:** the search on Mapy and the tab „Postęp”; the address of the other three locked rungs; the flight of the discovery plaques from the new points (only the rule in `scene-landscape.test.mjs` holds them); a fight, a death and „Oceń na 12 ziarnach” on the rungs; reduced motion; whether the rungs can be won often enough, which is the measurement's work. The handoff does not say which requirements Slice 14 left to this one; I walked the ones the *Goal* names.

Requirements left to a later slice: none that I know of.

Errors outside the task's scope: none beyond the hyphen in case 8.

## Screenshots for the request

Pushed to `github.com/mariusznazar/screenshots`, branch `loop2/mapy-rzemieslnika`, commit `d2268563d57b1fabe40a719e73a80bebe42911de`; they show only a made-up character.

```text
![Las — polana II](https://github.com/mariusznazar/screenshots/blob/d2268563d57b1fabe40a719e73a80bebe42911de/loop2/mapy-rzemieslnika/rung-forestGlade2.png?raw=true)
![Zbocze — rumowisko II](https://github.com/mariusznazar/screenshots/blob/d2268563d57b1fabe40a719e73a80bebe42911de/loop2/mapy-rzemieslnika/rung-slopeScree2.png?raw=true)
![Zbocze — przełęcz II](https://github.com/mariusznazar/screenshots/blob/d2268563d57b1fabe40a719e73a80bebe42911de/loop2/mapy-rzemieslnika/rung-slopePass2.png?raw=true)
![Las — wilczy trop II](https://github.com/mariusznazar/screenshots/blob/d2268563d57b1fabe40a719e73a80bebe42911de/loop2/mapy-rzemieslnika/rung-forestWolfTrail2.png?raw=true)
```

## Choices

- Each layout differs from its opener in what a player recognises, not only in places: a stand of trees in the middle of the glade; a slope climbing the other way with the great rock on the right; the pass between a blade and a needle of rock with snow and no ice; the trail leading to bones under two dead trees, with no boulder. Rejected: moving a few elements of the opener, which passes the tests and looks like the same place. Cost if wrong: one layout set again and its frost measured again.
- The time and the weather of the rungs stay as Slice 14 set them.
- `scene-look.test.mjs` got the pairs morning with heavy snow and sunset with overcast, their values reckoned by hand from the made-up strengths of that test.
- The Playwright library, not Playwright CLI, drove the browser, for the held clock over many states.
- After the frost was measured I ordered the things of `slope5` and `packGround5` from the farthest line, as the other layouts mostly are; the stills were drawn again and `scene-landscape` ran after it.

## Reaches beyond the dispatch

- `src/browser/view/scene-depth.ts`, `scene-picture.ts`, `scene-timeline.ts`, `stage-overlay.ts`, `src/browser/sim/data/scene.ts`: sizes by line, and how the frost and the four states reach the canvas.
- `tests/browser/local-game.mjs`, `known-game.mjs`, `screens.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/reference-programs.mjs`, `tests/sim/craftsman-first-maps.test.mjs`, `balance/character.mjs`, passages of `src/browser/sim/game.ts`, `saved-game.ts`, `made-here.ts`: to compose the states of the walk.
- `scripts/scene-stills.mjs`, its head: to draw a layout before play.

## Working copies

- `.runs/executor-15/` held the scripts, screenshots, the clone of the screenshots repository and a worktree of `77aa8a95` (`base-wt`, with a junction to `node_modules`). The worktree went with `git worktree remove --force` and `git worktree prune`, the junction before it; the directory was removed at the end.
- Kept beside this report, in `reports/executor-15-probes/`: `game.mjs`, `frost.mjs`, `worst.py` (the measurement: `node .runs/executor-15/frost.mjs <map ids>`, then `python worst.py <map ids>` in that directory), `near.mjs`, `walk.mjs`. They read their paths from `.runs/executor-15/`, so they run from there.

**Other places that state what changed:** searched over the files git lists, without `.the-way`: the number of order maps, layouts and maps of the forest, "layouts of their openers", the names of the layouts and "29 maps". Changed: the two comments on the maps of the forest in `tests/view/drawings-list.test.mjs` and the "four order maps" in the comment of `tests/view/scene-frost-contrast.test.mjs`. Only named, outside my *Change*: "29 maps" in `.claude/skills/loop2-balance/SKILL.md:346`, `:641`, `:676` and its copy in `.agents/`, which belongs to the maps added earlier and not to the layouts; the game now has 37. Code taken over: none.

**Unread material:** none

**Searches not found or unclear:** none
