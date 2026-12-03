# Report — executor of slice 17, task mapy-maga

## Status

done

## For the orchestrator

1. **The change:** the chance of the wolf's attack on Martwa strefa goes from 0.03 to 0.034 a game minute. Quiet time 29, streak 540, three beaten attacks, 37 °C, the six suppressed trees and the wolf stay.
2. **Result on `ec5bad19`:** Martwa strefa's best share is 6 % (30 of 500, P29), with the character of Las — jar also 6 %, against 6.4 % (32 of 500) of Las — jar. `Harder than the opener: yes`, `Can be solved: yes`. The margin is two seeds.
3. **No stop condition of *To do* 5 or 7 is raised.** Every map but Las — matecznik can be solved, every map with an opener is harder than it, and the thing does better in all three comparisons. No row of any other map differs from `executor-16-progression.md`.
4. **A fact that is not the measure of D-448:** in the comparison of Martwa strefa, whose stock is widened and does bring stone, the thing program solves 6.8 %, which is above the 6.4 % best share of Las — jar. The verdict "harder" is read from the check of the map, whose stock is the chain's alone (P29 goes there without a club).
5. **The first run of the comparison of Martwa strefa did not end in 30 minutes** (five lanes side by side) and was stopped. I ran it again alone on the same build; it ended after 1174 s.
6. "Smallest" across numbers of unlike units is my judgement; the figures of each are below.

## Commits and files

- `ec5bad19` fix: the wolf of Martwa strefa attacks with a chance of 0.034 a minute, the smallest measured move of a free number of the map under which it is harder than Las — jar again; the walk-end case of the load test takes a seed on which its precondition holds with this number (slice 17, D-438, D-448, D-449)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 1 | 1 |
| `tests/sim/saved-game-suppression.test.mjs` | 1 | 1 |

## Screening: what each move gave, and why the one taken is the smallest

Overlay of the instrument, every reference program, seeds 1-500, from the map's own chain and with the character of Las — jar (both gave the same figures in every variant). Solved map runs of 500 as `thing program P29 / best other program`. To be harder, the map's best must be 31 or fewer. The base variant gave 48 / 27, as slice 16 measured (9.6 %, 5.4 %). All lines: `executor-17-screening.txt`.

| Free number | Values and results (first that passes in bold) |
|---|---|
| chance a minute, from 0.03 | 0.031: 42/22 · 0.032: 37/17 · 0.033: 34/15 · **0.034: 30/14** · 0.035: 28/11 · 0.036: 23/9 · 0.037: 23/7 |
| quiet minutes, from 29 | 28: 43/22 · 27: 37/22 · 26: 34/22 · 25: 33/20 · **24: 31/17** · 23: 25/14 · 22: 20/12 |
| streak, from 540 | 541: 48/27 · 545, 550, 560: 46/22 · 570: 43/17 · 575: 43/15 · 580: 43/13 · 590: 40/12 · 600: 37/10 · 610: 36/7 · 620: 34/6 · 625, 630: 33/6 · 635, 640, 645, 650, 651-655: 32/5 · **656: 31/5** · 657-660: 30/5 |
| beaten attacks, from 3 | 4: 48/27 · 6: 40/5 · 7: 39/0 · 8: 35/0 · **9: 26/0** |

Values of the streak and the count of attacks that were not screened lie between screened ones, and the screened series of both never rise; I take it from that, not from a trace of the code, that none of them passes earlier.

Why the chance 0.034:

| Smallest passing move | Change of the number | Mean gap between attacks the card shows (from 62 min) | Card sentences written by hand |
|---|---|---|---|
| chance 0.03 → 0.034 | +0.004, +13 % | 58 min | unchanged |
| quiet 29 → 24 | −5 min, −17 % | 57 min | unchanged |
| streak 540 → 656 | +116 min, +21 % | 62 min | `solvingText` and `goalText` change |
| attacks 3 → 9 | +6, three times | 62 min | `solvingText` and `goalText` change |

It is the smallest relative change and the smaller change of the gap between attacks of the two that keep the written sentences. A chance finer than 0.001 was not screened: the card writes the chance with one decimal of a percent, so a finer value would show a number the map does not have. Moves of two numbers at once were not screened.

## The measurement on `ec5bad19`

### The three comparisons, seeds 1-500, with the thing each row holds or lacks

| Map | Program | The thing | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | without Otul | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | with Otul | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Martwa strefa | P9 | without the club and the bandages | 2.8 % | 540 | combat 476, hunger 10 | 0 |
| Martwa strefa | P29 | with the club and the bandages | 6.8 % | 540 | combat 446, hunger 20 | 0 |
| Las — jar | P10 | without the club | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | with the club | 7 % | 586 | combat 362, cold 103 | 0 |

- Pustkowie: the first row is the best program other than P27; stock from Skraj lasu, Las, Las — głębiej; no manual run for either row.
- Martwa strefa: the first row is the best program other than P29, P26 and P24; stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — jar, Las — głębiej II, Pustkowie, Zbocze: P9 4 manual runs, P29 12 manual runs on Zbocze fed by manual runs of Skraj lasu.
- Las — jar: the first row is the best program other than P26 and P29; stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Pustkowie, Zbocze: P10 4 manual runs, P26 14 manual runs on Zbocze fed by manual runs of Skraj lasu.

### The club and hunger in the map runs of the thing programs

The character of the comparison with a chest of the program's take list, seeds 1-500 (`executor-17-club-check.mjs`, output `executor-17-club.txt`). `base` on Martwa strefa is the chance 0.03, laid with the overlay on the same build; it repeats slice 16's figures.

| Map | Program | Version | Solved runs | Runs that make the club | Runs that die of hunger | Runs that do both | Solved runs ending with a club |
|---|---|---|---|---|---|---|---|
| Martwa strefa | P29 | base | 57 | 27 | 22 | 0 | 14 |
| Martwa strefa | P29 | slice | 34 | 22 | 20 | 0 | 8 |
| Las — jar | P26 | slice | 35 | 18 | 0 | 0 | 6 |

On Martwa strefa the runs that dress went from 77 to 58, those that gather moss from 150 to 132, those that gather fibre from 64 to 56. Las — jar's row equals slice 16's.

### Every row of a map that differs from `executor-16-progression.md`

The full table is `executor-17-progression.md` (put together from the three runs; the differences in `executor-17-diff-progression.txt`). 359 entries are identical. All that differ are of Martwa strefa; each median of solved runs stays 540 where runs are solved.

| Program | Solved before | Solved after | Deaths before | Deaths after |
|---|---|---|---|---|
| P8 | 0 % | 0.2 % | combat 416, hunger 84 | combat 441, hunger 58 |
| P9 | 5.4 % | 2.8 % | combat 462, hunger 11 | combat 476, hunger 10 |
| P10 | 5.4 % | 2.8 % | combat 473 | combat 486 |
| P11 | 1.2 % | 0.4 % | combat 481, hunger 13 | combat 488, hunger 10 |
| P12 | 0 % | 0 % | combat 296, hunger 204 | combat 327, hunger 173 |
| P13 | 0 % | 0 % | combat 493, hunger 7 | combat 499, hunger 1 |
| P21 | 3 % | 1.4 % | combat 463, hunger 22 | combat 473, hunger 20 |
| P24 | 5.4 % | 2.8 % | combat 473 | combat 486 |
| P25 | 5.2 % | 2.6 % | combat 471, hunger 3 | combat 487 |
| P26 | 5.2 % | 2.6 % | combat 472, hunger 2 | combat 485, hunger 2 |
| P28 | 5.4 % | 2.8 % | combat 473 | combat 486 |
| P29 | 9.6 % | 6 % | combat 430, hunger 22 | combat 450, hunger 20 |

The stock sentence of every map is unchanged (Martwa strefa: 100 manual runs, the stock not gathered in full). The comparisons of Pustkowie and Las — jar are identical to slice 16's; the comparison of Martwa strefa differs in its rows above, its verdict and its two rows (P9 5.4 % → 2.8 %, P29 11.4 % → 6.8 %).

### The second table, every map

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 47.4 % | yes | Las — głębiej | 92.8 % | 47.4 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 92.8 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 47.4 % | 6.4 % | yes |
| Martwa strefa | 6 % | yes | Las — jar | 6.4 % | 6 % | yes |

## Checks

| Command | Exit | Note |
|---|---|---|
| `node scripts/build.mjs` | 0 | on the base before screening, and on `ec5bad19` before the measurements |
| `npm test -- tests/sim/saved-game-suppression.test.mjs`, new number, old seed | 1 | 4 of 5; "a map run completed in the minute in which a walk ended loads back …" stops on `precondition: completed` |
| the same file on the base `b423115d`, in a worktree of it | 0 | 5 of 5, that case included, so the failure was this slice's |
| `npm test -- tests/sim/saved-game-suppression.test.mjs`, new seed | 0 | 5 of 5 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 61 of 61 |
| `npm test -- tests/sim/discovery.test.mjs` | 0 | 52 of 52 |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | 2 of 2 |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 18 of 18 |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 53 of 53 |
| `npm test -- tests/sim/suppression.test.mjs` | 0 | 10 of 10 |
| `npm test -- tests/sim/suppression-effects.test.mjs` | 0 | 11 of 11 |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | 10 of 10 |
| `npm test -- tests/view/suppressed-pick.test.mjs` | 0 | 5 of 5 |
| `npm test -- tests/balance/agreement.test.mjs` · `tests/balance/check-map.test.mjs` | 0, 0 | 20 of 20, 8 of 8 |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 | 6 tests |
| `npx --no-install prettier --check` and `npx --no-install eslint` on the two changed files | 0, 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, on the worktree with the content then committed |
| `node balance/cli.mjs progression --maps forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone --out …` | 0 | 1010 s |
| `… --maps forestDeep2,forestDeep3,forestDeep4 --out …` | 0 | 812 s |
| `… --maps slope,forestLair,wasteland --out …` | 0 | 1390 s |
| `… --maps wasteland --thing-program forestSettledWrap --out …` | 0 | 863 s |
| `… --maps forestRavine --thing-program ravineClub --holder-programs deadZoneClubAndBandages --out …` | 0 | 1705 s |
| `… --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages --out …`, first run | 124 | stopped after 1801 s, unfinished, no output file and nothing in its log |
| the same command, second run, alone | 0 | 1174 s |
| `node chain.mjs` (the chain for screening and the club counts), on the base and again on `ec5bad19` | 0, 0 | Las — jar 6.4 % both times |
| `node club-check.mjs` | 0 | |

All measuring commands ran on the build of `ec5bad19` (`executor-17-runs.txt`, `executor-17-measure.sh`). I changed no process priority or affinity.

Not run: the full `npm test` (the session's rule and the method); StrykerJS (the reviewer's); `tests/invariants/test_content_identifiers.py`, which holds names and identifiers that this slice does not touch. No new test was written first: D-449 makes no share of a map a number a test expects, and the *Change* names one test file, whose preconditions broke.

**Changed invariant test:** in `tests/sim/saved-game-suppression.test.mjs`, marked `invariant: save-version`, the case "a map run completed in the minute in which a walk ended loads back, and its walk heading elsewhere is refused whole as shape" plays Martwa strefa from the seed 119 instead of 176. No assertion changed. The cause is the data: with the new chance the run of seed 176 does not complete. 119 is the smallest seed from 0 that meets the case's preconditions (the search found 119, 374, 545, 631, 1118 below 3000; `executor-17-seed-search.mjs`). The other seeds of the file still meet theirs.

## Own-work check

- Requirement most likely unmet: Martwa strefa harder than Las — jar and solvable in the real instrument, by a move of one free number that leaves what the task keeps.
- Check: the full runs of the mode `progression` on the committed build, not the screening alone; the screening's base against slice 16; the diff against the base.
- Showed: two separate full runs give Martwa strefa 6 % against 6.4 %, `yes`, `yes`; the screening's figures for 0.034 (P29 30, P9 14) equal the instrument's (6 %, 2.8 %); its base (48, 27) equals slice 16's; `git diff b423115d..ec5bad19` changes `chancePerMinute` of `deadZone` and one seed, nothing else.

## Walk of the running product

The change alters what a user sees: the card of Martwa strefa writes the wolf's chance and mean gap, and attacks come more often.

Where: Windows, Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:62112`, a local start on the build of `ec5bad19`. I started it with `node scripts/local-start.mjs` instead of `npm run local`, so that no second build went into `dist/` during the measurements. Made-up account at `example.test`; the state (one character, the maps up to Las — jar solved) composed with the game's functions, checked with `loadSavedGame` and sent by the ordinary save request (`executor-17-compose-dead-zone.mjs`).

| Case | By what | Verdict |
|---|---|---|
| The card of Martwa strefa writes „3,4 % szansy na minutę, 29 min spokoju … średnio co ≈ 58 min” (29 + 1/0.034 = 58.4); „Żąda” keeps 540 minutes and three attacks, the short sentence is unchanged, six lines „gasi:” stand | screen, page text, 1280 × 720 | pass |
| The card of Las — jar keeps „1,5 % …, 90 min …, ≈ 157 min” | screen, page text | pass |
| „Wejdź” on Martwa strefa starts a map run („Passa 5/540”, „Pokonane napaści 0/3”) with no console error | screen, `console error` | pass |
| The card in the phone layout, page area 360 × 740 with touch: the same line, no scrolling to the side, nothing wider than its box or outside the window | screen, the measuring script of the play skill | pass |
| Side observation | screen | with the map run unfinished, the card's link „Wróć do niego i je zakończ, żeby wysłać postać.” measures 283 × 17 px, under the 48 px of the touch target; this slice changes no view code. Whether D-396's exemption for a link in a sentence covers it, I did not check |

What I did not check: an attack arriving at the new rate in a played map run (one run shows no chance per minute; the instrument measures it). The console held only the 401 of the account before sign-in and the 404 of the favicon.

Nothing fell wrong, so nothing was corrected.

Screenshots, looked at and pushed to the public repository of screenshots (D-418, D-419), branch `loop2/mapy-maga`, commit `60431ff8e60fa9c78e6dfab770d4d14b59db52d8`:

![Card of Martwa strefa, 1280 px](https://github.com/mariusznazar/screenshots/blob/60431ff8e60fa9c78e6dfab770d4d14b59db52d8/loop2/mapy-maga/karta-martwa-strefa-szansa-34-1280.png?raw=true)

![Card of Martwa strefa, phone 360 px](https://github.com/mariusznazar/screenshots/blob/60431ff8e60fa9c78e6dfab770d4d14b59db52d8/loop2/mapy-maga/karta-martwa-strefa-szansa-34-360.png?raw=true)

## Choices, the ways rejected and the cost if wrong

- The chance 0.034 (table above). Rejected: quiet 24 — one fewer seed of margin and a larger move; streak 656 and nine attacks — larger, and they rewrite the card's sentences. Cost if the order of "smallest" is judged otherwise: one number in the data, one seed of the test and a new measurement.
- The comment of the map in `maps.ts` is unchanged: it names no figure, and its sentences still hold.
- The second, lone run of the unfinished comparison. Rejected: reporting the comparison as not run — the goal asks for it; raising the process's priority. Cost if wrong: none to the tree.

## Problems observed

- With five lanes side by side the comparisons are at the 30-minute bound: Martwa strefa's did not end in it, Las — jar's took 1705 s. My walk (the local start and the browser) and the run of one test file in the worktree of the base ran during a part of that time; whether they made the difference I did not measure.
- A hook of this session (`rules-on-demand`) refused two Bash calls before they ran, to hand over the author's rules on scripts and on git; I read them and repeated the calls.
- The Playwright MCP server of the session failed to connect; the CLI, the first way of D-417, worked.

## Reaches beyond the dispatch

- `task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md` of `.the-way` (the method names them).
- `.claude/skills/loop2-balance/SKILL.md` whole, `balance/overlay.mjs`, parts of `balance/progression.mjs` and `balance/engine.mjs`: to screen as the instrument measures.
- `.claude/skills/loop2-play/SKILL.md` whole, its `compose-state.mjs`, `.playwright/cli*.json`, scripts of `package.json`: the walk.
- `src/browser/sim/data/maps.ts` and `tests/sim/saved-game-suppression.test.mjs` whole: the files changed. `src/browser/sim/map-card.ts` lines 1-48 and `src/browser/view/map-lines.ts` lines 200-274: what the card computes from the number.
- Searches and passages of `tests/` (`dead-zone-program.test.mjs` whole, parts of `data`, `map-lines`, `discovery`, `maps-screen`, `agreement`, `check-map`, `test_map_run_tiles.py`) for what depends on Martwa strefa's numbers; a search of `src/` for the two attack fields.
- Searches of `foundations/` for "Martwa strefa" (fragments of D-466, D-120, D-468), to see that no other decision holds its numbers.
- Of the record directory, beside the files the handoff names: a listing of `reports/`, and `executor-16-compare.mjs`, `executor-16-run.sh`, `executor-16-runs.txt` (files beside slice 16's report that the handoff's list does not name; I reused the two scripts).
- The author's `.ai/rules/scripts.md` and `git.md` (the hook).

## Working copies

- `.runs/executor-17/` (scripts, stocks, screening outputs, measurement outputs and logs): removed. Kept beside this report: `executor-17-progression.md`, `-cmp-wasteland.md`, `-cmp-deadzone.md`, `-cmp-ravine.md`, `-club.txt`, `-diff-progression.txt`, `-diff-cmp-deadzone.txt`, `-runs.txt`, `-screening.txt`, and the scripts `-run.sh`, `-measure.sh`, `-chain.mjs`, `-club-check.mjs`, `-compare.mjs`, `-assemble.mjs`, `-screen-lib.mjs`, `-stock.mjs`, `-screen.mjs`, `-screen-run.sh`, `-variants.mjs`, `-seed-search.mjs`, `-compose-dead-zone.mjs`. The paths inside the scripts name the removed directory and the names without the `executor-17-` prefix; to run one again, put it back there.
- `.runs/executor-17/base`, a worktree of `b423115d` with `.the-way` and its dependencies: removed with `git worktree remove --force`, then pruned.
- `.runs/executor-17/screenshots`, a clone of the screenshots repository, and `.playwright-cli/` (the browser's files, the composed state): removed.
- `.runs/local-start/32040-62112-9807a49101b4a179/`, the database the local start made, stays until the next start, as the play skill gives; it is the product's own file.
- The browser is closed, the local start is stopped, and no process of mine is left running.

## Unread material

none

## Searches not found or unclear

- „The smallest move” gives no common measure for numbers of unlike units; I compared the relative change and the gap between attacks.
- The *Goal* points at slice 16's *Goal* for the measurement; the handoff does not carry it. I took its content from this handoff's restatement and `executor-16-report.md`.
