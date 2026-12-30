# Report of the author: mapy-z-potrawa

- **Status:** done with concerns. The concern: by my own probe the soup gives about 1.83 times the result without it, below the 2 times the task asks. The measurement you order decides (section "Measurements").
- **Commits** on `task/mapy-z-potrawa`, on base `3d32afc5d`, not pushed:
  - `84fc92c47` feat(simulation): add the map Las — młodnik, the first that asks for a dish
  - `cb94bc198` feat(balance-tools): cook the dishes a program takes along from the stock of earlier maps
  - `e85ad8c9a` test: take the drying of berries out of the programs that never hold four of them
- No new version of the saved game was needed.

## What was made

- `forestSaplings`, „Las — młodnik”, after `forestGlade2` and before `slopeScree`, opened by Las — polana, with the numbers of the task. Of food only dishes go in; fiber stays out too. Its scene layout is `forest5`.
- The balance instrument cooks the dishes a program's „Zabierz” names out of the stock, on the maps after the cook's meeting map.
- Two programs of the craftsman, one idea:
  - `forestSaplingsRopes` (label P66): flint, 14 sticks, **no dish**.
  - `forestSaplingsSoups` (label P67): flint, 10 sticks, 4 berry soups. **This one holds the dish.**

Added and removed lines (`git diff --numstat 3d32afc5d`):

| File | + | - |
|---|---|---|
| `.agents/skills/loop2-balance/SKILL.md` | 22 | 7 |
| `.claude/skills/loop2-balance/SKILL.md` | 22 | 7 |
| `balance/character.mjs` | 27 | 12 |
| `balance/craftwork.mjs` | 59 | 21 |
| `balance/progression.mjs` | 3 | 1 |
| `foundations/decisions.md` | 50 | 3 |
| `src/browser/sim/data/landscape-words.ts` | 1 | 0 |
| `src/browser/sim/data/map-rows-orders.ts` | 30 | 0 |
| `src/browser/sim/data/maps.ts` | 3 | 2 |
| `src/browser/sim/data/scene-landscape.ts` | 49 | 0 |
| `tests/balance/dishes-unmeasured.test.mjs` (renamed to the next) | 0 | 98 |
| `tests/balance/dishes.test.mjs` | 220 | 0 |
| `tests/balance/fingerprint.test.mjs` | 1 | 0 |
| `tests/sim/content-identifiers.test.mjs` | 1 | 0 |
| `tests/sim/data.test.mjs` | 10 | 8 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/kept-out-items.test.mjs` | 28 | 0 |
| `tests/sim/map-run-tiles.test.mjs` | 5 | 0 |
| `tests/sim/order-data.test.mjs` | 1 | 0 |
| `tests/sim/reference-programs.mjs` | 55 | 14 |
| `tests/view/catalog-lines.test.mjs` | 13 | 13 |
| `tests/view/drawings-list.test.mjs` | 5 | 4 |
| `tests/view/end-window-lines.test.mjs` | 10 | 2 |
| `tests/view/map-catalog.test.mjs` | 15 | 15 |
| `tests/view/map-lines.test.mjs` | 2 | 1 |
| `tests/view/maps-screen.test.mjs` | 2 | 2 |
| `tests/view/maps-who.test.mjs` | 3 | 3 |
| `tests/view/region-strips.test.mjs` | 25 | 24 |
| `tests/view/scene-frost-contrast.test.mjs` | 2 | 1 |
| `tests/view/strip-lines.test.mjs` | 28 | 17 |

## Measurements for the orchestrator (none ordered or run by me)

The branch has to be pushed first; the instrument's code changed, so they count on GitHub.

1. The short check: `gh workflow run measure-progression.yml --ref task/mapy-z-potrawa -f flags="--maps forestSaplings --tuning-seeds 1-100"`. It has to show `Can be solved` = yes. Where it says no, the same without `--tuning-seeds` decides.
2. The comparison: `gh workflow run measure-progression.yml --ref task/mapy-z-potrawa -f flags="--maps forestSaplings --thing-program forestSaplingsSoups"`, seeds 1-500. It has to show:
   - the row with the soup at least 2 times the best row without it;
   - the best row without it at least 10 %;
   - `Harder than the opener` = yes.

**Can the instrument bring 12 berries for 4 soups? Yes.** The list it asks for is 1 stone, 11 sticks and 12 berries (one stick is for making the flint). In my probe of the stock step it was complete through a fed attempt on Zbocze by `slopeFlintCamp`, fed by an earlier map of Las: 353 to 559 map runs, giving 13-14 berries, at least 11 sticks and 1 stone. The list without the dish was complete in 12-27 map runs. The probe used rough practice, so the run counts are an order of size.

**My probe of the two programs** (500 seeds; my own script, not the instrument):

| Practice of the craftsman | Ropes, no dish | Soups | Ratio |
|---|---|---|---|
| before Las — polana (the character of the opener) | 18.2 % | 49.0 % | 2.69 |
| after Las — polana II (nearest to the map's own character) | 38.0 % | 69.4 % | 1.83 |

- On the first character Las — polana by its own program gave 52.4 % in the probe and 43.2 % in the last full measurement, so the probe reads about 9 points high. That is 52.4 % against 49.0 % for the new map: "harder than the opener" is likely yes, by a small margin.
- **The likeliest failure is the ratio.** The single number I would change first, at 300 seeds on the second character: stock of the stick 9 gives 31.3 % / 63.7 %, ratio 2.03; 10 gives 35.7 / 68.3; 8 gives 30.0 / 55.7. All lie inside the task's bounds.
- Stronger variants exist that I did not adopt, because they change the common shape of the order programs, and so other maps, or leave the program the task describes. Walking to the fire at any temperature below 36 °C gave 50.7 % / 79.7 %. Settling without fiber when cold gave 44.6 % without a dish and about 61 % with soups. So a better program without a dish exists, and the ratio depends on the level of refinement, which I kept at that of the program of Las — polana.

## Checks

| Check | Result |
|---|---|
| `npm run build`; `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `npx prettier --check`, `npx eslint` on the changed `.ts` and `.mjs` files | clean, after formatting 3 files |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `node --test` of single files, through the queue | all pass on the last commit: every changed test file, every test file that reads the reference programs (56 files in the last batch, 0 failed), and on the earlier commits the other files of maps, scenes and screens |

Two failures the runs found, both corrected:

- `tests/view/region-strips.test.mjs`, 7 cases: the literals counted 20 maps of Las. The requirement (a 21st map) changes them. Now 29 of 29 pass.
- `tests/sim/rule-faults-reference.test.mjs`, both new programs: the group that dries berries waited for 4 berries while the program picks at most 3. The defect was in my programs, so the group is gone from both; the test is unchanged and passes, 69 of 69. The probe gives the same results before and after.

Breaks made on purpose, each with its test alone, then restored:

| Break | Result |
|---|---|
| no dried berry in `keepsOut` (in the built data) | `kept-out-items` exit 1, 2 cases |
| „weź zupę” in the goal text (in the built data) | `kept-out-items` exit 1, the case of the texts |
| a dish cooked on every map | `dishes` exit 1, 4 cases |
| a dish cooked on the cook's meeting map too | `dishes` exit 1, 4 cases |

**Not run, left to CI:** the full gate, `tests/browser/`, the Python files of `tests/quality/` (their two checks above ran directly).

**Own-work check.** The requirement most likely unmet is the 2 times; the probe above is its check and says it is at risk.

## Walk through the running product

The built game of `scripts/local-start.mjs`, headless Chromium on the graphics card (ANGLE, D3D11), account `player1@example.test`, computer 1280 x 720 and phone 360 x 740. Composed save: a craftsman with 9 berries, 3 dried berries, 4 soups and 20 sticks in the chest.

| Case | By what | Verdict |
|---|---|---|
| With Las — polana unsolved the map is a padlock „? · po: Las — polana” | screen Mapy, both | right |
| With Las — polana solved it stands open between Las — polana II and Las — wilczy trop | screen Mapy, both | right |
| The page gives the goal text, 4 h and 6 ropes, −8 °C, step 5 min, 5 x 5 | page of the map, both | right |
| Sticks say „nie odnawia się”; berries +1 per 50 min, fiber +1 per 60 min | page of the map, both | right |
| „Na tę mapę nie wniesiesz: włókno, jagoda, suszona jagoda, grzyb.” | page of the map, both | right |
| Soup and sticks go in, berries and dried berries stay | entry with 4 soups, 5 berries, 3 dried berries, 10 sticks on the list: the backpack shows 10 sticks and 4 soups | right |
| Dusk, light snow, an empty clearing with saplings on both sides | scene, both | right |
| Nothing scrolls to the side, no touch area under 48 px | `phone-measure.js` on the phone page | right |
| Side observation: a solved run opens the window „Las — młodnik rozwiązany” | composed solved run | right |

Not checked in the browser: a whole map run played to its end by a program (the probe plays it in the simulation), and the line of the completion.

The frost on the new ground was measured in the same way for the four states, with and without a campfire, at both sizes: `#ac8497`, `#bf7e7d`, `#bc843c`, `#868aca`, all above 3:1. In place of taking the drawing of the frost out of the page I set the body to 38 °C, at which the game draws none. The scene was not held by a clock; I took 8 pictures of each state and the lowest one counts.

Screenshots, pushed as the skill `loop2-play` gives, to the public repository of screenshots, branch `loop2/mapy-z-potrawa`:

- ![The strip of Las with the new map, computer](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/strip-computer.png?raw=true)
- ![The page of the map, computer](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/map-computer.png?raw=true)
- ![The page of the map, phone](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/map-phone.png?raw=true)
- ![The scene after entry with soups, computer](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/entry-computer.png?raw=true)
- ![The scene after entry, phone](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/entry-phone.png?raw=true)

## Foundation entries

- **D-1290**, new, `row 1`, the adviser's answer, unconfirmed by the author.
  - EN: onto a map that asks for a dish only dishes go in of all food, and the keep-out list names every other food.
  - PL: na mapę, która prosi o potrawę, z całego jedzenia wchodzą tylko potrawy, a lista rzeczy niewpuszczanych wymienia każde inne jedzenie.
- **D-1291**, new, `row 2`, answered by the author.
  - EN: the texts of such a map name the trouble and not the dish as its solution.
  - PL: teksty takiej mapy nazywają kłopot, a nie podpowiadają potrawy.
- **D-466**, changed, `row 4`, the adviser's answer, unconfirmed.
  - EN: Las — młodnik stands right after Las — polana II and before Zbocze — rumowisko.
  - PL: Las — młodnik stoi zaraz po Las — polana II, przed Zbocze — rumowisko.
- **D-1292**, new, `row 3`, the adviser's answer, unconfirmed.
  - EN: the balance instrument cooks a dish of the list „Zabierz” from ingredients gathered on earlier maps, only after the map where the player meets the cook.
  - PL: przyrząd do balansu gotuje potrawę z listy „Zabierz” ze składników zebranych na wcześniejszych mapach, dopiero za mapą spotkania z kucharzem.
- **D-477**, one sentence of pointers now names D-1292; `the cycle's`; its meaning is unchanged.
  - PL: jedno zdanie z odesłaniami wskazuje teraz także D-1292.

**Departure from the task:** it asks for a sentence in D-477. That decision stood at 596 of the 600 words an entry may hold, so the rule stands in D-1292, which derives from it.

## Other places that state what changed

Searched the repository for the counts of maps (43, twenty of Las), programs and forest layouts, the neighbours „Las — polana II” and „Zbocze — rumowisko”, and the file `dishes-unmeasured`. Changed: the comments of `maps.ts`, both copies of the balance skill, and the counts in tests of the screens. Found and left: D-448 says "about twenty maps" of a rejected way, a past estimate.

## Choices

- The two programs share `orderCamp` with the other order maps through the options `dish` and `dries`. Rejected: a program of their own, which would let the idea drift apart from the other maps. If wrong: one more change of the tests' data.
- A dish program with an ingredient short gets fewer portions, not none. If wrong, the measured share with soups reads low.

## Rules of this computer

- One slip: early on I started 255 test files at once, against the rule on tests, and stopped it at once; I ended only my own two processes and used no result of it.
- One browser run overran its time limit and was ended; no process of it was left.
- For a few seconds I broke `balance/craftwork.mjs` while a batch of balance tests ran beside it. The balance files that read that code ran again afterwards, in the last batch.
- Free memory was read before the browser and the last batch (14-15 GB), not before every single test file.

## Rest

- **Working copies:** `.runs/author/` (probes, browser scripts, pictures) and `.runs/screenshots/` (the clone for the push), both under the worktree root and both removed.
- **Unread material:** `guidelines/styleguide-browser-view.md` read in part: the drawings page, both layouts and the screen Mapy.
- **Searches not found or unclear:** none.
- **Commands over 15 minutes:** the last batch of 56 test files ran for about 17 minutes, file after file with 2 processes each; the long ones are the files of `tests/balance/` that measure. Several files could run beside each other, which I did not try.
