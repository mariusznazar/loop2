# Slice 29 — report of the executor

**Status:** done with concerns

The rung „Zbocze — żleb II” is in the game with its reference program, and every comparison holds at the numbers of the task with no tuning. The question of the first return was answered: way a, decided by the day's advisor for the human and **not confirmed by the human**. The instrument is unchanged.

The concerns: the program departs from To do 8, which wants one that takes a whetstone, so the request must say so; and with a whetstone from home the rung is about as hard as the gully, not measurably harder.

## With a whetstone from home, on both maps

Same seeds, same character (the rung's), same entrance pickaxe per seed; solved in 100:

| What he brings to sharpen with | „Zbocze — żleb”, 1-1000 | „Zbocze — żleb II”, 1-1000 | „Zbocze — żleb”, 1-4000 | „Zbocze — żleb II”, 1-4000 |
| --- | --- | --- | --- | --- |
| `progression`, the reference program: 6 stones, 1 rope (seeds 1-500) | 43.4 % | 40 % | — | — |
| 6 stones, 4 berries | 45.1 % | 42.6 % | 42.3 % | 39.3 % |
| 7 stones, 4 berries (the best stones) | 46 % | 44.8 % | 43.3 % | 41.8 % |
| 1 whetstone, 7 berries | 46.8 % | 44.1 % | 43.6 % | 40.7 % |
| 1 whetstone, 1 stone, 7 berries | 47.8 % | 46.3 % | 44.5 % | 43.1 % |
| 1 whetstone, 2 stones, 7 berries | 47.9 % | 47 % | 44.7 % | 43.9 % |
| 1 whetstone, 3 stones, 7 berries (the best with one) | 47.9 % | 47.1 % | 44.8 % | 44.1 % |
| 2 whetstones, 7 berries (the best with two; 1 or 2 stones more change nothing) | 47.9 % | 47.1 % | 44.8 % | 44.1 % |

**Verdict: no, the rung with a whetstone does not come out easier than the gully with a whetstone.** At the best list of each it gives 44.1 against 44.8 on 1-4000. It is lower in every row, but 0.7 is under the 2 that count, so the measure does not show it harder either: the two are about equal. On the rung a whetstone brings 2.3 more than the best stones and 4.8 more than 6 stones.

The check of D-448 is another one and holds: `progression` with one character gives 40 % on the rung against 43.4 % on the gully.

## The question of the first return, answered with a

**1. Which reference program does the rung get?** The one with a whetstone solves 0 of 500 in `progression`, so the rung would read „Can be solved: no”.

Cause, seen in the counted stock attempts:

- A craftsman gets ore only by a fed attempt (D-477) on „Zbocze — żleb”. There the supplier must first fill the chest with what the gully's program takes, fiber among it, for the ropes in the pickaxe and the hide carrier.
- That supplier is Zbocze II, whose map lays no fiber. In the gully's own measurement the fiber came from the supplier of Zbocze II, Las — wyręb II.
- D-477 feeds one level deep and says a supplier is never fed. So the fill never ends full: 200 runs, 14 stones in the chest, no fiber, no ore.

The ways:

- **a. The program of the opener with nine ores: 6 stones, 1 rope, no whetstone. I recommend this.** `progression` on seeds 1-500: 40 %, can be solved, harder than its opener (40 % against 43.4 % with one character). It needs no change of the foundation or the instrument. Cost: it departs from the sentence of To do 8 that the program of żleb II takes a whetstone, so the request must say so. That a whetstone from home is useful is then shown by the cycle's script alone, as the criterion asks. Ready: `reports/executor-29-program-stones.patch`.
- **b. Change the instrument so that the ore reaches the craftsman,** by a supplier fed in its turn or by ore brought out apart, as D-956 does for the mage. It changes D-477 or D-956, code outside my *Change*, and puts aside the saved results of every measurement. The program is ready: `reports/executor-29-program-whetstone.patch`.
- **c. Drop the rung.** Nothing in its numbers asks for that.

With 7 stones and a rope the program gives 42.4 % and the rung is still harder. With 7 stones and no rope it gives 44.4 % and reads „not harder”, because the gully's own program does not use the best list for its map. So keep the opener's list.

## Commits and files

- `1e567427` feat: lay the rung Zbocze — żleb II with its layout higher in the gully
- `f786a539` fix: light it with a pair of time and weather whose light the tests already hold

- `a63afdf9` test: add the reference program of Zbocze — żleb II, `tests/sim/reference-programs.mjs` +43 −33

The first two together against `655f6a6f`: `landscape-slope.ts` +41, `landscape-words.ts` +1, `map-rows-ore.ts` +12 (all in `src/browser/sim/data/`), `tests/sim/ore-maps.test.mjs` +35 −2.

`maps.ts` and `scene-landscape.ts` stand in the *Change* and needed nothing: they take the rows and layouts by spread. `balance/program-needs.mjs` needs nothing either, since the needs of a program stand in `tests/sim/reference-programs.mjs`.

In the record, uncommitted: `trial/compare.mjs` (flags `--map slopeGully2` and `--character`), `trial/suites.mjs` (the suite `home`), `trial/settings.mjs`, `trial/prepare.mjs` (`rung`), `trial/character-rung.json`, `trial/results.jsonl`, `trial/results.md`; the two patches and `executor-29-stock-probe.mjs` in `reports/`.

## The comparisons

Seeds 1-1000, solved in 100. The whole tables are in `trial/results.md`, its last section.

- Sharpening against none: 41.1-47.4 against 0; „Bogata żyła” with full „Wytrzymałe narzędzia” 47.4 against 14.4.
- Against new pickaxes: 42.6 against 20.5 at 6 places, 41.8 against 32.5 at 9. With „Rozłupanie” on both sides: 44.3 against 23.3, and 42.1 against 33.5.
- 3 stones with a whetstone made there 43.9 against 8.6 without. A whetstone made there and no stone 36.1 at best, against 44.8 for the best stones.
- Best stones (7) against two whetstones brought: 44.8 against 45.6; against one with two stones: 44.8 against 45.5. Both differences are under 4, so repeated on 1-4000: 41.8 against 42.7 and 42.5. The stones do not win.
- One whetstone alone: 40.7 at best on 1-4000, which need not suffice.

## Checks

| Command | Exit code |
|---|---|
| `node --test tests/sim/ore-maps.test.mjs`, the test written and the data not yet built | 1, „the rung stands in the data” and the order of the maps |
| `npm test -- tests/sim/ore-maps.test.mjs` after the change | 0 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 |
| `npm test -- tests/view/scene-landscape.test.mjs`, first layout | 1, the great rock left the frame and touched the paths of the specks |
| the same with the rock moved | 0 |
| `npm test -- tests/view/scene-look.test.mjs` with dawn and overcast | 1 (in the wide run), no case of that pair |
| the same with sunset and overcast | 0 |
| the comparisons: seeds 1-20 first, then the suites, 2 threads, through `heavy.py` | 0 |
| `progression --maps slopeGully,slopeGully2 --tuning-seeds 1-100 --jobs 2 --saved …`, with the whetstone program in the worktree | 0; the gully 40 %, **the rung 0 %, „Can be solved: no”** |
| the rung on seeds 1-500 with five lists, by a script over `measureProgression` | 0, the table in `trial/results.md` |
| `node --test --test-concurrency=6` over `tests/sim`, `tests/view`, `tests/scene-stills.test.mjs`, through `heavy.py --free 10` | 1, 26 of 7175 failed, below; about 5 minutes |
| `foundation_check.py` | 0, 0 errors |
| `eslint` on the changed files, `prettier --check` | 0, 0 |

After the answer, with the program applied:

| Command | Exit code |
|---|---|
| `npm test -- tests/sim/ore-maps.test.mjs` | 0 |
| the `progression` of *Checks*, seeds 1-100 | 0; the gully 40 %, the rung 39 %, can be solved, harder than its opener |
| the same on the default seeds 1-500 | 0; 43.4 % and 40 %, can be solved, harder; every rule usable |
| the suite `home` on both maps, 1-20, 1-1000 and 1-4000 | 0 |
| the test files of `tests/sim`, `tests/balance` and `tests/view` that name the reference programs, 6 processes through `heavy.py --free 10` | 0, 719 passed, about 2 minutes |
| `eslint`, `prettier --check` on `tests/sim/reference-programs.mjs` | 0, 0 |

Not run: `progression` of every map, which the change of the reference programs needs before the merge; the other files of `tests/balance`; `tests/browser`, `tests/quality` and the full `npm test`. No run was longer than 15 minutes. Free memory was about 16.8 GB, read once during the wide run; no test failed for time or memory.

### Tests left failing

The wide run was made at `1e567427`. I did not repeat it after `f786a539`; I ran `scene-look` and the three focused files again.

- Fail with my slice and pass on the base, both in the list of the *Goal*: three tests of `tests/sim/data.test.mjs` (113, 163, 215), one of `tests/view/drawings-list.test.mjs` (336).
- Fail on the base too, in the list of the *Goal*: `content-identifiers`, `former-names`, `map-run-tiles`, `catalog-lines`, `map-catalog`, `strip-lines`, `map-lines`, `region-strips`, `maps-screen`, `scene-frost-contrast`, `end-window-lines`.
- **Fails on the base too, and is not in that list:** `tests/sim/rules.test.mjs:191`, „`src/browser/view/credits.ts` names the content id ore”. `content-identifiers.test.mjs:235` fails as well; slice 27 reported the same cause for it. No slice named in my section repairs `credits.ts`.
- Named in the *Goal* but passing: `order-data`, `kept-out-items`, `maps-scroll`.

The base was measured in this worktree with my four files set back to `655f6a6f` and the game built, then restored.

## Own-work check

Most at risk: that the rung's program gets its whetstone from ore of the gully. The probe `reports/executor-29-stock-probe.mjs <saved results>` prints every stock attempt; it needs the whetstone patch applied. It showed the failure of question 1.

## Walk

Windows 11, headless Chromium of Playwright CLI, local start on 127.0.0.1, a composed craftsman with every map solved but the rung. He held the whetstone program and no hide carrier.

| Case | By what | Verdict |
|---|---|---|
| The page gives the name, the region, nine ores, 7 °C, no stone, and „ruda, kilof” as what does not go in | text of the page, computer layout | right |
| The rung stands on the screen Mapy, its opener solved | links of the screen | right |
| A whetstone, stones and a rope go in | „Wejdzie” of the page, and the backpack | right |
| The scene shows the new layout, with ore, sticks, berry bush, campfire and figure not covered | screenshots, both layouts | right for the props that stood there; the eight places by `scene-landscape.test.mjs` |
| „Odłup” runs and the counter reads 0/9 | the line „Teraz” and the bar | right |
| Phone layout, 360 × 740: nothing scrolls aside, no text over its frame, no small touch area | `phone-measure.js` on the page and the scene | right |
| Side observation | the console | no error |

The page, the phone measure and the first frames were seen with dawn and overcast. After the change to sunset and overcast I looked at the scene again in the computer layout only.

Not checked: a run played to its solving in the browser, the text after solving (held by the test alone), the strips and the catalog of Mapy (slices 31 and 32).

## Choices

- **Sunset and overcast,** free in the kind `slope`. Dawn and overcast was first; no test holds its light, and `scene-look.test.mjs` is outside my *Change*. Cost if wrong: one word.
- **The layout `slope7`:** a summit behind, the great rock on the left, tall rock and a pine on the right. Cost if wrong: one entry.
- **No tuning,** since every comparison holds.
- **The character of the rung on both maps** in the comparison with a whetstone, since a player with ore has solved the gully. With the character of the gully the results on 1-1000 at 7 berries are the same.

## Problems

- A build of the local start ran while two measurements did, and it rewrites `dist`. Both ended with no error, on unchanged code.
- The same gap may touch D-956: `tests/balance/extraction-stock.test.mjs` holds that a map of ore whose supplier the mage measures goes without it, and Zbocze II is a map of the mage. Whether a program of the mage could then ever get ore, I did not test. It matters for the furnace of task 13.

## Reaches beyond the dispatch

- `balance/progression.mjs`, `stock.mjs`, `craftwork.mjs`, `extraction-stock.mjs` in part, D-477 and D-956: why the ore does not come.
- `.claude/skills/loop2-balance/SKILL.md:283-360`: the stock and the fed attempt.
- `reports/executor-27-report.md`: how the script was made; the handoff did not name it.
- D-465, D-621; `tests/view/layout-rules.mjs`, `scene-look.test.mjs`, `tests/browser/known-game.mjs`: the name, the light, the layout and the composed state.

## Working copies

`.runs/executor-29/` held logs, scripts and screenshots, and is removed. The files of my browser session in `.playwright-cli/` are removed too. No worktree was made and no `node_modules` touched. The saved results of `progression` went to `.runs/pomiary/saved`, as the check asks.

**Other places that state what changed:** searched `slope6`, `slope1`, „Zbocze — żleb”, „five layouts” and „six layouts” in the tracked files. D-466 already names the rung and its place. The lists of maps in `tests/sim/data.test.mjs` and `tests/view/drawings-list.test.mjs` lack the rung; both belong to later slices. Code taken over: the program of the gully, repeated by that of the rung, so both come from one helper, `oreCamp`, with the program of the gully unchanged (compared as JSON).

**Unread material:**

- `guidelines/testing.md`: the first part and the table under „Trust boundaries” only in part, as the output was cut.
- `guidelines/coding-simulation-module.md` and `guidelines/coding-balance-instrument.md`: in part, for the same reason; I changed no file of either kind.
- `foundations/part_map.md`: the two ranges, whole.
- `tests/sim/reference-programs.mjs`: the notation, the craftsman's programs and the tables.

**Searches not found or unclear:** none
