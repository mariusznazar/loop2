# Author's report — nowe-mapy-maga

**Status:** done with concerns

The concerns, in order of weight (details under *Problems*):

1. The hide carrier hardly changes the result of Las — łowisko: 93 % with it, 92 % without it.
2. On Pustkowie — głusza and Las — łowisko the enchantment of the sword changes nothing.
3. A merged test asked each map of Pustkowie to suppress exactly what its land does, against what the task asks of głusza. I changed that test and wrote D-1340, which needs the human's eye at the merge.

## For the request's description

### (c) The short check, both tables as printed

Counted on GitHub on commit 0140d8718. The two later commits touch no game data and no program.

Run 52915326303 (`--maps forestHunt,forestThreeBears,wastelandHush --tuning-seeds 1-100`):

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — naganka | P70 | 96 % | 490 | combat 3, cold 1 | 0 |
| Las — trzy niedźwiedzie | P70 | 91 % | 540 | combat 9 | 0 |
| Pustkowie — głusza | P72 | 99 % | 300 | combat 1 | 0 |

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — naganka | 96 % | yes | Las — wataha III | 99 % | 0 % | yes |
| Las — trzy niedźwiedzie | 91 % | yes | Las — naganka | 96 % | 91 % | yes |
| Pustkowie — głusza | 99 % | yes | Las — naganka | 96 % | 84 % | yes |

Every rule of the best program usable by the character built for its map: 3 maps checked, none failed.
Worn enchanted: the sword (flame) on all three.

Run 52915329423 (`--maps forestHides,slopeBlizzard --tuning-seeds 1-100`):

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — łowisko | P73 | 93 % | 600 | combat 4, cold 3 | 0 |
| Zbocze — zamieć | P74 | 73 % | 660 | cold 27 | 0 |

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — łowisko | 93 % | yes | Las — wataha III | 99 % | 0 % | yes |
| Zbocze — zamieć | 73 % | yes | Las — łowisko | 93 % | 73 % | yes |

Every rule of the best program usable by the character built for its map: 2 maps checked, none failed.
Worn enchanted: Las — łowisko the sword (flame), Zbocze — zamieć the leather tunic (warmth).

The checks took 3424 s (57 min) and 4045 s (67 min), above the 30 minutes the skill asks the request to name.

**Tries under the acceptance criteria: none.** The instrument calls every map solvable and harder than its opener. For głusza that "yes" rests on the share with the opener's character (84 % against 96 %); its own share, 99 %, is above the opener's 96 %.

**Numbers changed from the task, chosen by local measurement before the check:**

| Map | Task | Now | Why |
|---|---|---|---|
| Las — trzy niedźwiedzie, bear | 0.02 a minute, 100 min | 0.05, 30 min | too easy after the new combat |
| Pustkowie — głusza, attacker | fox 0.03, 45 min | wolf 0.1, 12 min | the wolf by the task's note of 2026-12-30; frequent, since a wolf is easy for the sword |
| Pustkowie — głusza, temperature | −14 °C | −22 °C | the region now stands at −21 and −22 °C; the clear night is its cold end (D-1029) |
| Las — łowisko, wolf | 0.05, 40 min | 0.1, 25 min | the map was easier; more wolves bring the 12 hides sooner |

All other numbers are the task's.

### (a) With and without the craftsman's things, same seeds

My harness, not the instrument. It gives hand-set gear and the practice the instrument adds; on the seeds 1-100 it repeats the instrument's share on all five maps. "Without" takes away all the things at once and leaves bandages and the campfire; on łowisko only the carrier goes.

| Map | With, seeds 1-100 | Without, seeds 1-100 | With, 1-500 | Without, 1-500 |
|---|---|---|---|---|
| Las — naganka | 96 % | 0 % | 92 % | 0 % |
| Las — trzy niedźwiedzie | 91 % | 0 % | 89 % | 0 % |
| Pustkowie — głusza | 99 % | 0 % | 98 % | 0 % |
| Las — łowisko (carrier only) | 93 % | 92 % | 94 % | 93 % |
| Zbocze — zamieć | 73 % | 62 % | 77 % | 66 % |

"Without" plays the same program, written for the sword. 0 % says that program fails without the things, not that no other program could win.

### (b) Trial with „żar” in the sword, same draws as „płomyk”

A trial, not a measurement of the instrument. The game itself was not altered: the harness puts „żar” (5 damage for 4 turns) on the piece.

| Map | płomyk, 1-100 | żar, 1-100 | płomyk, 1-500 | żar, 1-500 | no enchantment, 1-500 |
|---|---|---|---|---|---|
| Las — naganka | 96 % | 100 % | 92 % | 100 % | 92 % |
| Las — trzy niedźwiedzie | 91 % | 52 % | 89 % | 53 % | 53 % |
| Pustkowie — głusza | 99 % | 99 % | 98 % | 98 % | 98 % |
| Las — łowisko | 93 % | 93 % | 94 % | 94 % | 94 % |

„Żar” makes naganka nearly certain. On the bears it does no better than a plain sword, and „płomyk” is worth 36 points there.

### Screenshots

Branch `loop2/nowe-mapy-maga` of the public repository `mariusznazar/screenshots`, commit `bbfafbcf05940cb93d3857d29d577d9a64383c4d`. They show only a made-up account. Link form: `https://github.com/mariusznazar/screenshots/blob/bbfafbcf05940cb93d3857d29d577d9a64383c4d/loop2/nowe-mapy-maga/<file>?raw=true`

Local copies, kept on purpose, in `.runs\checks\nowe-mapy-maga\`:

| Map | Desktop, 1280 × 720 | Phone, 360 × 740 |
|---|---|---|
| Las — naganka | `forestHunt-desktop.png` | `forestHunt-phone.png` |
| Las — trzy niedźwiedzie | `forestThreeBears-desktop.png` | `forestThreeBears-phone.png` |
| Pustkowie — głusza | `wastelandHush-desktop.png` | `wastelandHush-phone.png` |
| Las — łowisko | `forestHides-desktop.png` | `forestHides-phone.png` |
| Zbocze — zamieć | `slopeBlizzard-desktop.png` | `slopeBlizzard-phone.png` |

## Commits and files

Base fb2698582; all pushed to `task/nowe-mapy-maga`.

- 75193aa20 feat: add five maps for a mage with the craftsman's things
- 0140d8718 test: add the reference programs of the five new maps
- e09523e93 test: count and light the five new maps, and hold the frost on their ground
- 762ab9255 docs: place the five new maps, and let a map suppress more skills than its land

Added/removed lines (all paths from the repository's root):

- `.agents/skills/loop2-balance/SKILL.md` +14 −7
- `.claude/skills/loop2-balance/SKILL.md` +14 −7
- `foundations/decisions.md` +20 −5
- `guidelines/coding-content-data.md` +1 −0
- `src/browser/sim/data/landscape-deep.ts` +21 −1
- `src/browser/sim/data/landscape-lair.ts` +45 −1
- `src/browser/sim/data/landscape-pack.ts` +49 −0
- `src/browser/sim/data/landscape-slope.ts` +38 −0
- `src/browser/sim/data/landscape-wasteland.ts` +45 −1
- `src/browser/sim/data/landscape-words.ts` +5 −0
- `src/browser/sim/data/map-rows-mage.ts` +153 −0
- `src/browser/sim/data/maps.ts` +3 −0
- `tests/sim/content-identifiers.test.mjs` +5 −0
- `tests/sim/data.test.mjs` +21 −3
- `tests/sim/former-names.test.mjs` +5 −0
- `tests/sim/land-bounds.test.mjs` +14 −6
- `tests/sim/map-run-tiles.test.mjs` +26 −0
- `tests/sim/reference-programs.mjs` +165 −0
- `tests/view/catalog-lines.test.mjs` +30 −30
- `tests/view/drawings-list.test.mjs` +2 −0
- `tests/view/map-catalog.test.mjs` +18 −18
- `tests/view/map-lines.test.mjs` +7 −2
- `tests/view/maps-screen.test.mjs` +4 −4
- `tests/view/maps-who.test.mjs` +5 −5
- `tests/view/region-strips.test.mjs` +32 −29
- `tests/view/scene-frost-contrast.test.mjs` +7 −0
- `tests/view/scene-look.test.mjs` +3 −0
- `tests/view/strip-lines.test.mjs` +55 −10

## Foundation entries

- D-1340, `the cycle's`. EN: a map of a land must suppress every skill its land suppresses and may suppress more of its own. PL: mapa krainy wyłącza wszystkie umiejętności, które wyłącza jej kraina, i może wyłączyć jeszcze inne, tylko u siebie.
- D-466 changed, `the cycle's`. EN: the five new maps stand at the end of the data, each opener followed by the maps it opens. PL: pięć nowych map stoi na końcu danych, a za każdą mapą otwierającą stoją te, które ona otwiera.
- D-794, reason only, `the cycle's`. EN: maps now ask for enchanted weapons, and the measurement does not say how easy „żar” makes them. PL: są już mapy z zaklętą bronią w programie, a pomiar nie mówi, jak bardzo ułatwia je „żar”.

`guidelines/coding-content-data.md` got the row of the new data file.

## Checks

Each file ran alone as `npm test -- <file>`. Exit 0 on the final state of the code:

- the changed tests: `tests/sim/` content-identifiers, data, former-names, land-bounds, map-run-tiles; `tests/view/` catalog-lines, drawings-list, map-catalog, map-lines, maps-screen, maps-who, region-strips, scene-frost-contrast, scene-look, strip-lines
- `tests/sim/`: action-targets, archetype-meeting, carried-versions, catalog-maps, dead-zone-program, discovery, fed-map, furnace-map, furnace-maps-two, hints, journey-tiles, judging, kept-out-items, layout, map-attackers, map-card, map-landscapes, order-data, ore-maps, ore-mark, rule-faults-reference, rules, shared-condition, suppression, unusable-rules, weapon-wear-runs, world
- `tests/view/`: end-window, end-window-lines, fed-pictures, forest-variants, map-landscape, map-page, maps-record, scene-host, scene-host-fight, scene-landscape, scene-props, screen-address, send-card, tutorial-maps-catalogue, tutorial-paths
- `tests/balance/`: campaign, check-map, cli, craftwork, dishes, extraction-stock, fingerprint, map-watch, measured-archetype, ore-mark, progression, progression-archetype, progression-character, progression-feed, quick-progression, threads
- `tests/quality/`: test_function_and_file_size, test_guideline_tables, test_quality_invariants

Also exit 0 or clean: `npm run build`; ESLint on the changed files; Prettier on the changed tests (`map-run-tiles` failed once and was formatted); `foundation_check.py`, 0 errors; `check_instructions.py`, 0 errors, 0 warnings.

Failed first and were then corrected: map-run-tiles, strip-lines, drawings-list, scene-frost-contrast, catalog-lines, map-catalog, maps-screen, region-strips, maps-who, scene-look and land-bounds. All but the last held counts, lists or cases without the new maps.

**Not run:** the full gate (the handoff forbids it here; CI on the request runs it), `tests/browser/`, and the other test files. I chose the files that go through all maps by a search, so one that counts maps in another way could still fail in CI. I broke no code on trial.

**Longer than 15 minutes:** the two short checks, 57 and 67 min, already with `--jobs 4` and run beside each other.

**Left to the orchestrator:** the measurement of all maps, `gh workflow run measure-progression.yml -R mariusznazar/loop2 --ref task/nowe-mapy-maga -f flags="--full"`. It has to show every map as solvable.

## The walk

Built game from `npm run local` on Windows 11, headless Chrome through playwright-core, `https://127.0.0.1:<port>`, states composed with the game's own code and saved through the ordinary request.

| Case | By what | Verdict |
|---|---|---|
| Before Las — wataha III all five are padlocks; after it naganka and łowisko wait | strips on Mapy | right |
| Naganka opens the bears and głusza; łowisko opens zamieć | strips, after a composed solving and after a run completed in the browser | right |
| Counters 24, 17 and 9 | strips | right |
| Page of each map: goal, demand, terrain, attackers | map pages | right |
| Głusza: at most 10 pieces carried in, four combat spells off; zamieć: Otulina off; łowisko: no wolf hide from the chest | the part „Odbiera” of the pages | right as shown; a send with hides in the chest was not tried in the browser |
| Each reference program runs and completes its map | last minute played in the browser, seed 1 | right on all five; the minutes before it were counted by the simulation |
| The text after a solving | end window | unchecked: I read only that the window opens, not its text |
| Phone: nothing scrolls sideways, no small touch areas, no text over its frame | `phone-measure.js` on the run and the page of each map | clean on all ten |
| Frost visible on the ground of the five maps | screenshots at both sizes, colours computed | at least 3.09:1, above the 3:1 of D-271 |
| Side observation | — | none; no error line in the console |

Not checked: a fight in głusza with a spell rule in the program (held by the suppression tests in general), an earning loop on the new maps, other browsers. The chronicle and the console were not saved to files; the script collected the console's error lines, and there were none.

## Own-work check against the task

- To do 1-3 (rows, order, openers, places, light, layouts): done, held by data, map-lines, scene-landscape and map-landscapes tests; numbers as in the table above.
- To do 4 (a program each, with the named enchantments): done, tests rule-faults-reference and unusable-rules.
- To do 5-6 (short check, trial with „żar”): done, above.
- To do 7 (sentences): done, read on the pages.
- To do 8 (balance skill): done, both copies identical.
- Acceptance: all five "Can be solved: yes".

## Choices

- **D-1340 and the test `land-bounds`.** The test demanded the same suppressed skills as the land, and głusza must suppress four more. The decision behind it (D-1161) binds the *numbers* of a map. I let a map suppress more, never less. Rejected: suppressing the spells in all of Pustkowie, which changes other maps and the journeys. If wrong: głusza has to drop its idea, or the land has to change.
- **Bears not marked as recording a creature**, since the task does not mention it. If wrong: one field.
- **New data file `map-rows-mage.ts`**, for the size limit of a file.
- **Frost colours** measured with the clock running and four pictures of each state, as for Zbocze — hala. The same script on Las — wataha III gave exactly the recorded colours, and on Zbocze it differed by at most one step in a channel.
- **No separate data test** repeating the new rows.

## Problems

- **The carrier on łowisko.** It moves the share by one point and the median time not at all (600 min both ways). With the task's rarer wolves (0.05, 40 min) it was 98 % against 97 %, with a median of 771 against 803 minutes. The project's own sign of failure is a map won without the craftsman's things; I measured only the carrier, as the task asks, so how łowisko goes without the sword is not known.
- **The enchantment on głusza and łowisko.** The runs with „płomyk”, „żar” and a plain sword come out the same. With less practice (the character before naganka) „żar” did help on głusza, 99 % against 84 %. My guess: with the practice from the maps before, a wolf dies before the enchantment counts.
- **Bears.** The program written for naganka is the instrument's best on the bears too (P70). The project names a map passed with an earlier program as a sign of failure.
- Both could be taken up in the measurement at the end of the project; nothing here holds the merge.

## Reaches beyond the dispatch

`tests/sim/land-bounds.test.mjs` and D-1340, as above. Nothing else outside the task.

## Other places that state what changed

Searched the repository for `45 maps`, `forty-five`, `69 programs`, `forestPack3` and `Las — wataha III`. Changed: both copies of the balance skill, D-466, D-794, the guideline table and the counts in the tests above. D-438 and D-1029 were read and stay true. No other place found.

**Unread material:** none of what the handoff names.

**Searches not found or unclear:** the land rule that collides with głusza stands in neither the task nor the handoff; I met it as a failing test.

## Working copies

- `.runs/author/` of this worktree and the clone `.runs/screenshots/`: removed. No git worktree was made.
- Kept in `reports/probes/`: the outputs of the comparisons and of the short checks, and the scripts. The scripts expect to stand in `.runs/author/`. Commands: `node .runs/author/compare.mjs 100` and `500`; `node .runs/author/frost.mjs <maps>` then `python .runs/author/worst.py <maps>`; `node .runs/author/walk.mjs`; `node .runs/author/runs.mjs [phone]`.
- Kept until the pictures are sent on: `.runs\checks\nowe-mapy-maga\`.
