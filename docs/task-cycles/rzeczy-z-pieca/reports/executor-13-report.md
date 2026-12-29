# Report — executor of slice 13

**Status:** done with concerns (two test files outside *Change* and *Checks* changed; documents outside *Change* now state the old state).

## Commit and files

`6fb2f9d4` feat: add the maps Zbocze — długi stok and Zbocze — kuźnia pod granią. Not pushed.

| File | + / − (approx. from the stat) |
|---|---|
| `src/browser/sim/data/landscape-slope.ts` (`slope9`, `slope10`) | +88 |
| `src/browser/sim/data/landscape-words.ts` | +2 |
| `src/browser/sim/data/map-rows-furnace.ts` (two rows; `ironPickaxe` in `slopeFurnace.keepsOut`) | 77 lines touched, 1 replaced |
| `src/browser/sim/data/map-rows-ore.ts` (`ironPickaxe` in `slopeGully.keepsOut`; the rung inherits) | +1 −1 |
| `tests/sim/former-names.test.mjs` | +2 |
| `tests/sim/furnace-maps-two.test.mjs` (new, 6 tests) | +176 |
| `tests/sim/furnace-map.test.mjs` | 11 lines touched |
| `tests/sim/kept-out-items.test.mjs` | +2 −2 |
| `tests/sim/ore-maps.test.mjs` | 9 lines touched |

Stat of the commit: 9 files, 355 insertions, 16 deletions. `balance/engine.mjs` and `tests/sim/understanding-fixture.mjs`, named in *Change*, needed no change: both read every list from the data, and nothing in my goal asked anything of them.

## Starting values (slices 17-19 tune them)

- `slopeLong`: 6 × 6, furnace (1,1), 7 °C, noon + clear; ore density 0.5, stock 3, `minFurnaceDistance: 3`; stone 0.3 / 15; stick 0.4; berry 0.4; wolf 0.004 / 240. Stone lies on the map because the pickaxe is kept out; rope comes from home.
- `slopeForge`: 5 × 5, furnace (2,2), −5 °C, dusk + lightSnow; stick 0.5; berry 0.4; wolf 0.05 / 40 (as `forestWolfTrail`).
- Goal sentences: „Cztery godziny bez jednej zmiany programu i dwa miecze z rudy, która leży daleko od pieca.” and „Cztery godziny bez jednej zmiany programu, miecz i napierśnik w mrozie i wśród wilków, a 12 rud na nie trzeba przynieść z domu.”
- Kit of `slopeForge` (the data type requires one for two items): name „miecz i napierśnik” (catalog and bar), `many` „uzbrojenia” (warning „... nie robi uzbrojenia ...”).

## Checks

| Command | Exit / result |
|---|---|
| `npm test -- tests/sim/furnace-maps-two.test.mjs`, written first, before the data | failed as expected: assertion `slopeGully` `false !== true`, `send: no map slopeForge` and the missing-map preconditions |
| same, after | 0, 6 of 6 (last run after the final edit: `node --test`, 6 of 6) |
| `npm test -- tests/sim/former-names.test.mjs` | 0, 20 of 20 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0, 9 of 9 |
| `npm test -- tests/sim/furnace-map.test.mjs` | first 1 (the order test expected `forestLair` right after `slopeFurnace`), after changing the test 0, 5 of 5 |
| `npm test -- tests/view/scene-landscape.test.mjs` | first 1 (rules 3, 4, 5, 8 broken by the first placement of `slope9`/`slope10`), after moving elements 0, 27 of 27 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | first 1 (my `decision:` quote of D-959 did not begin a sentence), then 0 errors |
| `npx eslint tests/sim src/browser/sim/data`, `npx prettier --check src tests` | 0 |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` through the queue | 1: 7764 tests, 32 fail (see below); run before my edits of `kept-out-items` and `ore-maps` |

The last run ended within about 15.5 minutes of its start, build and queue included (times of the task output files; the runner's own duration was not kept). It ran in 2 processes. Two earlier tries of it did not start the tests (command line too long; `npm test` takes one file only).

Not run: the whole gate, `tests/balance/`, `tests/browser/`, `tests/quality/`, the invariants, any balance measurement (the short check of the changed maps belongs to the later tuning).

### The 32 failures, measured on the base (HEAD at my start, own worktree with `npm ci`)

The 16 files that failed, run on the base: 290 tests, 289 pass, 1 fails.

- **Fails on the base too, not mine:** `tests/sim/catalog-loot-weapons.test.mjs:196` (the tree of tools lacks the `ironPickaxe` entries in the test's expectation; an earlier slice's work).
- **Fixed by me** (changed behaviour of item 8 or the new maps' place): 3 tests of `kept-out-items.test.mjs`, 3 of `ore-maps.test.mjs`. Both files stand outside my *Change*; they write out the keep-out lists of the older maps and not every map, so my *Goal* does not leave them failing.
- **Left, as the *Goal* announces** (they write out every map): `tests/sim/` `content-identifiers` 1, `data` 3, `map-run-tiles` 1 (slice 14); `tests/view/` `catalog-lines` 4, `drawings-list` 1, `end-window-lines` 1, `map-catalog` 4, `map-lines` 2, `maps-screen` 1, `region-strips` 4, `scene-frost-contrast` 1, `scene-look` 1, `strip-lines` 1 (slices 15, 16). Note for slice 15/16: `scene-frost-contrast` needs a measured ground for both new maps and `scene-look` the two new pairs of time and weather.

## Own-work check

The requirement most likely missed: ore never nearer than 3 tiles to the furnace, including the forced placement when no tile drew ore. Check: 50 map runs of `slopeLong` through `send`, every ore tile at distance ≥ 3, and ore present in some (test in `furnace-maps-two.test.mjs`): passed. It does not force the no-tile-drew branch; slice 2's datum covers it.

Concern for tuning: on `slopeForge` 12 ore brought from home take 12 of the craftsman's 15 backpack places, leaving 3 for rope, flint, sticks, berries and, before the breastplate, 2 hides. I did not play the map to its completion, so whether it can be solved with these values is unchecked.

## Walk through the running product

Where: Windows 11, headless Chromium of Playwright CLI, `npm run local` at `https://127.0.0.1:63457`, computer layout 1280 × 900. State composed with the simulation: a craftsman with a sword and a breastplate worn, maps up to `slopeFurnace` solved.

| Case | By what | Verdict |
|---|---|---|
| The catalog shows „długi stok” and „kuźnia pod granią” after „stary piec”, open once it is solved | screen „Mapy” | pass |
| Page of `slopeLong`: name, goal sentence, condition (2 swords, 240 min), 6 × 6, furnace, resources, wolf, „Na tę mapę nie wniesiesz: miecz, ruda, kilof, żelazny kilof.” | screen of the page | pass |
| Page of `slopeForge`: name, goal with 12 ore from home, sword and breastplate, −5 °C, no ore, wolf 5 % / 40 min, „miecz, napierśnik, skóra wilka” kept out | screen of the page | pass |
| Pages of „stary piec” and „żleb” list „żelazny kilof” as kept out | screen of the pages | pass |
| Worn sword and breastplate enter both new maps and count for nothing (0/2, 0/1) | screen of the map run | pass |
| The two map runs start and draw their scene; layouts look distinct | screen of the map run, `scene-stills.mjs --layout` | pass |
| Kept-out things in the chest stay there when a take list names them; a pickaxe in hand enters | — | unchecked in the browser (no program with a take list composed); held by `kept-out-items.test.mjs` and `furnace-maps-two.test.mjs` |
| Warming at the lit furnace on the new maps | — | unchecked: the walk lit no furnace; no code of warming changed |
| Side observation | | nothing |

What I did not check: the phone layout, a completion of either new map, the lit furnace in the new scenes. No defect found in the walk. The requirements of items 4-8 that the *Goal* leaves to later slices: reference programs and tuned numbers (items 6 in part; slices 17-19).

## Other places that state what changed

Searched: „slope1 to slope8”, „map with a furnace”, „stary piec”, „40 maps”, „maps of ore”, `ironPickaxe`, `slopeFurnace`.

Changed: the tests named above. Only named, all outside my *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:594-600` and its copy `.agents/skills/loop2-scene-art/SKILL.md:594-600`: „`slope1` to `slope8` each belong to a map” and the list of pairs of time and weather of the slope maps (now also `slope9`, `slope10`; `noon` + `clear`, `dusk` + `lightSnow`).
- `.claude/skills/loop2-balance/SKILL.md:47-70` and the `.agents` copy: the list of the game's maps in the order of the data lacks `slopeLong`, `slopeForge` and calls `slopeFurnace` „the map with a furnace”.
- `.claude/skills/loop2-balance/SKILL.md:830` and copy: „the game now has 40 maps and 60 programs” (line 426 is a sample of output).
- `tests/view/map-lines.test.mjs:84`: „all 40 maps” (slice 15/16).

## Choices (rejected way; cost if wrong)

- Stone on `slopeLong`, no fiber (rejected: stone only from home — a player without stones could not make the pickaxe; fiber too — makes rope free). Cost: one data line in tuning.
- −5 °C and dusk + lightSnow for `slopeForge`; noon + clear for `slopeLong` (free pairs of D-621). Cost: data only.
- Kit words as above (rejected: „komplet”, which is the word of the fiber clothing). Cost: two strings, written out by the view tests of slices 15/16.
- The order assertions of `furnace-map.test.mjs` and `ore-maps.test.mjs` no longer name `forestLair` as the next map (changed invariant tests: none; `kept-out-items.test.mjs` carries `invariant: trip-transfer` lines and only its two expected lists grew by `ironPickaxe`, as task item 8 asks).

## Reaches beyond the dispatch

`tests/sim/kept-out-items.test.mjs` lines 213-250 and `tests/sim/ore-maps.test.mjs` (failing tests); `src/browser/view/send-lines.ts` and `catalog-lines.ts` (what a kit's words are used for); `tests/view/layout-rules.mjs` and `scene-depth.ts` `thingBox` (rules of a layout); `.claude/skills/loop2-play/compose-state.mjs` (walk).

## Working copies

All under `.runs/executor-13/` of the task's worktree: scripts of edit and walk, state, screenshots, stills, logs, and the base worktree `.runs/executor-13/base`. The worktree was removed with `git worktree remove --force` and pruned, the directory removed. The local server was stopped and the browser session closed. Playwright CLI's own files stay in the ignored `.playwright-cli/`.

**Unread material:** none of the dispatch's foundation entries and guideline files. `guidelines/testing.md`, `guidelines/coding.md` and most of the entries I read whole only after the commit, because earlier output was truncated; they asked for no change. `guidelines/coding-content-data.md` and `coding-balance-instrument.md` were read before the change.

**Searches not found or unclear:** „cold” of item 5 has no number; `balance/engine.mjs` and `understanding-fixture.mjs` stand in *Change* with no stated reason.
