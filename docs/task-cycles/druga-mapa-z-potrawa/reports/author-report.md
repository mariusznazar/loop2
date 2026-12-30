# Report of the author: druga-mapa-z-potrawa

- **Status:** done.
- **Commits** on `task/druga-mapa-z-potrawa`, on base `e35c7bcb0`, not pushed:
  - `587729598` feat(simulation): add the map Zbocze — hala, the second that asks for a dish
  - `907a54de5` docs(skills): name Zbocze — hala and its two programs in the skills of the balance and of the scene
- No new version of the saved game was needed.

## What was made

- `slopeAlp`, „Zbocze — hala”, after `slopeGully2` and before `slopeFurnace`, opened by Zbocze, with the numbers and the texts of the task. Its scene layout is `slope11`, night and clear, from pictures the slope already has.
- Two programs of the mage, one idea, no clothes, the same seven branches:
  - `slopeAlpLanterns` (label P68): brings nothing, **no dish**.
  - `slopeAlpSoups` (label P69): brings 4 berry soups, eats one below satiety 50, seeks no berries while it holds one. **This one holds the dish.**
- The test „no thing a map orders is one a skill of the mage makes” now covers the order maps whose data have them measured with the craftsman. The request has to say so. Its new name says it too, and it first asserts that there are such maps.

Added and removed lines (`git diff --numstat e35c7bcb0`):

| File | + | - |
|---|---|---|
| `.agents/skills/loop2-balance/SKILL.md` | 10 | 5 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 7 | 6 |
| `.claude/skills/loop2-balance/SKILL.md` | 10 | 5 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 7 | 6 |
| `foundations/decisions.md` | 10 | 8 |
| `src/browser/sim/data/landscape-slope.ts` | 23 | 0 |
| `src/browser/sim/data/landscape-words.ts` | 1 | 0 |
| `src/browser/sim/data/map-rows-ore.ts` | 37 | 3 |
| `src/browser/sim/data/maps.ts` | 2 | 2 |
| `tests/balance/dishes.test.mjs` | 4 | 3 |
| `tests/sim/archetype-meeting.test.mjs` | 1 | 0 |
| `tests/sim/content-identifiers.test.mjs` | 1 | 0 |
| `tests/sim/data.test.mjs` | 8 | 2 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/furnace-map.test.mjs` | 4 | 3 |
| `tests/sim/kept-out-items.test.mjs` | 30 | 19 |
| `tests/sim/map-run-tiles.test.mjs` | 5 | 0 |
| `tests/sim/order-data.test.mjs` | 10 | 4 |
| `tests/sim/ore-maps.test.mjs` | 3 | 2 |
| `tests/sim/reference-programs.mjs` | 104 | 0 |
| `tests/view/catalog-lines.test.mjs` | 19 | 18 |
| `tests/view/drawings-list.test.mjs` | 1 | 0 |
| `tests/view/end-window-lines.test.mjs` | 4 | 2 |
| `tests/view/map-catalog.test.mjs` | 15 | 14 |
| `tests/view/map-lines.test.mjs` | 4 | 2 |
| `tests/view/maps-screen.test.mjs` | 1 | 1 |
| `tests/view/region-strips.test.mjs` | 6 | 6 |
| `tests/view/scene-frost-contrast.test.mjs` | 2 | 1 |
| `tests/view/strip-lines.test.mjs` | 14 | 4 |

## Measurements for the orchestrator (none ordered by me)

The branch has to be pushed first.

1. The short check: `gh workflow run measure-progression.yml --ref task/druga-mapa-z-potrawa -f flags="--maps slopeAlp --tuning-seeds 1-100"`. It has to show `Can be solved` = yes. Where it says no, the same without `--tuning-seeds` decides.
2. The comparison: `gh workflow run measure-progression.yml --ref task/druga-mapa-z-potrawa -f flags="--maps slopeAlp --thing-program slopeAlpSoups"`, seeds 1-500. It has to show:
   - the row with the soup at least 2 times the best row without it;
   - the best row without it at least 10 %;
   - `Harder than the opener` = yes, read on the best program of the map, the one with the soup included.

**Does the instrument bring the ingredients of 4 soups? Yes**, by the task's own trial of the real instrument on seeds 1-60, which lies in the read-only folder of the task's numbers: the ingredients came in 7 map runs. That trial read 20 % without a dish and 98.3 % with it, solvable, and harder than the opener. I did not repeat it with the code of this branch.

**My probe of the two programs** (500 seeds; my own script on the engine of the instrument, not the instrument itself):

| Practice of the mage | No dish | Soups |
|---|---|---|
| after Zbocze III (nearest to the map's own character) | 16.2 % | 98.8 % |
| after Pustkowie III (the character of the opener) | 0.2 % | 42.2 % |

- Zbocze by `slopeStoneCarrier` gave 82.0 % and 81.6 % on the same two characters.
- **The likeliest failure is „Harder than the opener”**: on one same character the map with the soup reads 98.8 % against 82 % of Zbocze, and the condition holds because the opener's own character is weaker (42.2 % against 81.6 % here; the task's trial of the instrument read 50 % against 80 %). The second likeliest is the floor of 10 %, passed by 6 points.
- I tried changed programs before settling: another order of the store and the lanterns, no exploring, other thresholds of satiety and of the store. None without a dish passed 16.2 %. Of those with soups, eating at another threshold gave at most 99.8 %. So the first shape stayed. From here only the map's numbers change.

## Checks

| Check | Result |
|---|---|
| `npm run build`; `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `npx prettier --check`, `npx eslint` on the changed `.ts` and `.mjs` files | clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `node --test`, 57 named files through the queue: the changed test files, `tests/balance/`, and the files of the layouts and the reference programs | exit 0, 908 pass, 0 fail |
| `node --test`, 55 files of `tests/sim/` and `tests/view/` that count or list the maps | first run 889 pass, 19 fail; each of the 19 was corrected and its file passes since |
| `node --test`, the other 193 files outside `tests/browser/` and `tests/quality/` that read the maps, the layouts or the reference programs, through the queue | exit 0, 2963 pass, 0 fail |

The 19 failures of the first run: 18 were literals of the maps' list (45 maps, 16 of Zbocze, a longer strip, one more button after Zbocze, the missing ground of the frost), which the requirement changes. One was my own new row in `kept-out-items`, which named a stick as a weapon to wear; it now names none.

Breaks made on purpose, in the built data, each with its test alone, then restored:

| Break | Result |
|---|---|
| no dried berry in `keepsOut` | `kept-out-items` fails, 2 cases |
| „i zupę” in the goal text | `kept-out-items` fails, the case of the texts |
| Las — polana, a map of the craftsman, orders a lantern | `order-data` fails, the narrowed test, „forestGlade orders lantern” |

**Not run, left to CI:** the full gate, `tests/browser/`, the Python files of `tests/quality/` (the checks above that they run ran directly).

**Own-work check.** The requirement most likely unmet is the acceptance by the comparison, which only the ordered run can show.

## Walk through the running product

`npm run local`, headless Chromium on the graphics card (ANGLE, NVIDIA RTX 3070 Ti, D3D11, no still picture), account `agent@example.test`, computer 1280 x 720 and phone 360 x 740. Composed save: a mage with the practice of the probe, 6 soups, 9 berries, 9 sticks, 5 fiber and 3 lanterns in the chest.

| Case | By what | Verdict |
|---|---|---|
| With Zbocze unsolved the map is a padlock „? · po: Zbocze”, and its address leads to Siedziba | screen Mapy, both; the text of the address read on the computer | right |
| With Zbocze solved it stands open, 13th on the strip, between the padlocks of Zbocze — żleb II and Zbocze — stary piec | screen Mapy, both | right |
| The page gives the goal text, 4 h and 5 lanterns, −12 °C, step 8 min, 5 x 5 | page of the map; the whole text read on the computer, its top seen on the phone | right |
| Berries say „nie odnawia się”; sticks +1 per 40 min, fiber +1 per 60 min | page of the map, computer | right |
| „Na tę mapę nie wniesiesz: patyk, włókno, jagoda, suszona jagoda, grzyb.” | page and card, computer | right |
| Soups and ready lanterns go in, sticks and berries stay | entry with 4 soups, 2 sticks, 2 berries, 2 lanterns on the list: the backpack holds 4 soups and 2 lanterns | right |
| Ready lanterns do not count | the same entry: „Zrobione tutaj: latarenka 0/5” | right |
| The map is solved, its window says „Zbocze — hala rozwiązana”, and the strip shows „✓” | a run of `slopeAlpSoups` counted in the simulation to 6 minutes before its end, then played out in the browser, both | right |
| Night, clear sky, a mountain meadow with creeping pine | scene, both | right |
| Nothing scrolls to the side but the strips, no text over its frame, no touch area under 48 px | `phone-measure.js` on the strip, the page, the entry and after the completion | right |
| Side observation: the console holds no line of the game's own errors | the saved console | right |

Not checked in the browser: a whole map run from its entry to its end.

The frost: four states, with and without a campfire, both sizes, 8 pictures each, every pixel of the outer 16; the lowest contrast counts. `#998f6c`, `#a98970`, `#b18937`, `#848eb3`, each at least 3.08:1. In place of taking the drawing of the frost out of the page I set the body to 38 °C, at which the game draws none, and hid the badge. The clock was not held, although the comment of the test says it was for the earlier maps.

Screenshots, in the public repository of screenshots, branch `loop2/druga-mapa-z-potrawa`:

- ![The strip of Zbocze with the new map, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-strip-computer.png?raw=true)
- ![The strip of Zbocze with the new map, phone](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-strip-phone.png?raw=true)
- ![The page of the map, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-page-computer.png?raw=true)
- ![The page of the map, phone](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-page-phone.png?raw=true)
- ![The scene while a lantern is made, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-scene-computer.png?raw=true)
- ![The scene while a lantern is made, phone](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-scene-phone.png?raw=true)
- ![The scene in four states, with and without a campfire: the start, the full streak, the map solved, a death of cold](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-states-scene.png?raw=true)

## Foundation entries

No new decision was needed; D-1300 to D-1309 stay free.

- **D-466**, changed, `row 1`, the adviser's answer, unconfirmed by the author of the game.
  - EN: Zbocze — hala stands right after Zbocze — żleb II and before Zbocze — stary piec; Zbocze — stary piec now stands right after Zbocze — hala.
  - PL: Zbocze — hala stoi zaraz po Zbocze — żleb II, przed Zbocze — stary piec; Zbocze — stary piec stoi teraz zaraz po Zbocze — hala.
  - *Rationale* and *Rejected* got the accepted cost and the rejected opener, Las — rozstaje, from question 5 of the task.
- **D-542, D-1290, D-1291**, the field *Verification* only, as the task's „Decisions in play” says.
  - EN: tests now hold these rules for Zbocze — hala beside Las — młodnik.
  - PL: testy pilnują teraz tych reguł także dla mapy Zbocze — hala.
  - In D-1290 the two examples now speak of a third such map, since the second exists.

## Other places that state what changed

Searched for the counts of maps (44, fifteen of Zbocze) and programs (67), the layouts `slope1` to `slope10`, the neighbours Zbocze — żleb II and Zbocze — stary piec, and every place that names Las — młodnik. Changed: comments of `maps.ts` and `map-rows-ore.ts`, both copies of the skills `loop2-balance` and `loop2-scene-art`, and the tests. Reach beyond the task's list: `loop2-scene-art`, which said that `slope1` to `slope10` are taken and which pairs of time and weather are free.

## Choices

- The row stands in `map-rows-ore.ts`, last, though the map has no ore, because D-466 puts it between that file's rows and those of the furnaces. Rejected: a file of its own for one row. If wrong: one row moves.
- The layout keeps the look of the chosen mock, with four things moved by a few pixels, since the mock's places broke the rules of the layouts' test (a plant left the frame, another touched the ground's specks).
- The two programs share one function with the dish as its option, so the idea cannot drift apart.

## Rest

- **Working copies:** `.runs/author/`, `.playwright-cli/` and `.runs/screenshots/` (the clone for the push), all under the worktree root, all removed. The code of the probes and of the browser scripts is kept in `reports/author-probes.txt`. `.runs/checks/hala-console*.txt` stay until the end of the cycle, as the skill `loop2-play` says. The local start is ended.
- **Unread material:** `guidelines/styleguide-browser-view.md` in part (roles, the drawings page, the phone layout, both layouts, the start of the screen Mapy); `loop2-scene-art` from its line 430; of the decisions the handoff lists, D-133, D-327, D-427, D-428, D-429, D-438, D-449, D-479, D-620, D-621, D-982, D-1016 and D-1023 not whole, and the listed invariants not whole.
- **Searches not found or unclear:** none.
- **Free memory** was read before the browser and the larger packs (over 9 GB each time), not before every single test file.
- **Commands over 10 minutes:** the pack of 57 test files, about 13 minutes, mostly the files of `tests/balance/` that measure.
