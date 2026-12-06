# Report — executor of Slice 16 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** Las — matecznik passes both checks on seeds 1-500 (54.8 %, harder than Las — wataha: 0 % with its character against 93.6 %), its best program being the new `forestLairClub` (P40) with the club in the hand and three bandages in the pockets, all put on from a stock gathered in full; the bear stays at 70 / 12; **the bandages in the pockets do nothing**, because the character cannot buy „Ucisk”.

## Concerns, in order of weight

1. **The pocket bandages are inert.** Only „Ucisk” uses a piece of a pocket, and it costs 3 points of „Opatrywanie małych ran”, that is a practice of 60. The maps before Las — matecznik pay a practice of 1. With the same stock, the program solves 54.8 % with the club and three pocket bandages and 54.8 % with the club alone; with a made-up practice of 60, from which „Ucisk” is bought, 81.2 %. What the program gains from bandages comes from those it makes from the moss of Las — matecznik and puts on outside a fight. The *Goal* and To do 5 are met as worded (a program with bandages in the pockets and the club in the hand), not in the sense that the pockets help. Reaching 60 would need the best programs of several maps to make bandages by the dozen for the practice; I did not try it (see *Choices*).
2. **The whole stock of Matecznik, the carrier and the tunic hang on `forestClearcutMaker` (P36) being the best program of Las — wyręb, by one seed of 500** (100 % against 99.8 % of P37). On Las — głębiej IV it no longer is the best (P34, median 865 against its 893). A program of a later slice that becomes best on Las — wyręb and brings neither carrier, tunic nor bandages breaks the figures of Zbocze, Zbocze — grań and Las — matecznik.
3. **The club reaches the stock only through a fed attempt of a narrow shape** (D-477). A one-map attempt starts from an empty chest, Zbocze lays no fibre and no other map before Matecznik lays stone, so no single map gives a club. The attempt on Zbocze fed by Las — wyręb happens because the list of P40 names one stone, which its entry cap keeps out, and because the three bandages make an attempt without stone the nearest one. With the club alone as its gear the program gets no club at all (probe below).
4. **Martwa strefa's best share went from 2.8 % to 45.4 %** (P40, the club and bandage program), still harder than Las — jar (45.4 % against 99.8 %). The task's carried question on Martwa strefa and the club, and a comparison there, would read this program.
5. **Zbocze — grań passes by 3 seeds of 500** (98.8 % against Zbocze's 99.4 %).
6. **The comparisons of walls of Slices 14 and 15 are stale** for the request. P40 walks to other fields, so a new comparison of Las — wyręb has to name it among the holders as well; P38 and P39 read 97.6 % on Las — wyręb where they read 99.6 % for P39 before. No comparison was measured anew here.
7. `tests/view/maps-record.test.mjs` fails 7 of 10, the same 7 on the base (it expects the bear's 120 health).

## Commits

Branch `task/sciany-drabiny`, base `760a138f`, head `cff31917`, nothing pushed, worktree clean.

- `06987e2f` test: the reference programs hold the program of Las — matecznik, the maker of Las — wyręb brings bandages out and the program of Zbocze brings a club out
- `aabad7fd` docs: the comment of the bear no longer calls its numbers starting numbers
- `cff31917` docs: the comment of the fight with the spark says it is the fight with no club

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 97 | 13 |
| `src/browser/sim/data/creatures.ts` | 2 | 2 |

`src/browser/sim/data/maps.ts` and `tests/invariants/test_map_run_tiles.py` are unchanged: no number of a map and no stock changed.

## The reference programs

| Label | Identifier | What changed | Names (`REFERENCE_PROGRAM_NEEDS`) |
|---|---|---|---|
| P40 (new) | `forestLairClub` | Matecznik: fights „Uderz — Tłuk” first, then „Iskra”, stick, kick; „Ucisk — Opatrunek” below 50 health; „Opatrz” below 70; makes a bandage from the map's moss while it holds none; „Otul”, no campfire; 8 berries, 2 sticks; takes 1 stone | `secondSkin`, `strongerSpark`; gear `club`, `bandage` ×3 |
| P37 | `slopeStoneCarrier` | Zbocze: takes 3 fibres, 5 berries (was 4), 2 sticks; makes the rope and a club while it holds none; brings out the club and the stone | unchanged |
| P36 | `forestClearcutMaker` | the maker: makes a bandage while it holds none, gathers moss and walks to it below its berries, sticks and fibres; brings out up to 3 bandages | unchanged |

## For the request's description

All figures on seeds 1-500, on 18 threads, on the content of `aabad7fd` (`cff31917` changes one comment of the reference programs). No result is in the repository (D-429). The full output is `executor-16-probe-ladder-500.md` beside this report.

Command: `npm run --silent balance -- progression --jobs 18 --out .runs/executor-16/ladder500.md`, exit 0, about 10 min (02:04:30 to 02:14:25).

### Las — matecznik

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — matecznik | 54.8 % | yes | Las — wataha | 93.6 % | 0 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — matecznik | P31 | 14.6 % | 600 | combat 378, hunger 9, cold 40 | 0 |
| Las — matecznik | P34 | 29.6 % | 600 | combat 351, cold 1 | 0 |
| Las — matecznik | P37 | 29.2 % | 600 | combat 352, hunger 2 | 0 |
| Las — matecznik | P39 | 25.2 % | 600 | combat 368, hunger 6 | 0 |
| Las — matecznik | P40 | 54.8 % | 600 | combat 186, hunger 40 | 0 |

Before the slice (the ladder of Slice 15 at `760a138f`): best 29.6 % (P34), with no reference program that names a club or a bandage as gear.

- Program: P40; gear „tłuk” in the hand, „opatrunek” in each of the three pockets; stock complete in 8 manual runs, on Zbocze fed by manual runs of Las — wyręb.
- The bear: **70 health, strike 12, before and after this slice** (120 and 20 before the task). The base of the slice already held 70 and 12, and the check passes with them, so no number of the bear changed (D-449).
- Matecznik's own numbers, unchanged: grid 6 × 6, entrance drawn, 7 °C, step 5 min, entry cap 0; stick density 0.5 stock 12 renewing in 30 min, berry 0.4 / 8 / 40, moss 0.3 / 6 / 60, fibre 0.3 / 6 / 60; bear 0.01 a minute, calm 180; streak 600 and one beaten attack; opened by Las — wataha.

### Pustkowie — legowisko

The bear did not change, so the *Goal* asks no new check. From the same ladder: 98 % (P35), harder than Pustkowie (100 %), as before; the best program without „Podmuch” P39 at 22.6 %, as before.

### The whole ladder

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 100 % | no |
| Las — głębiej | 100 % | yes | Las | 100 % | 100 % | no |
| Las — wataha | 93.6 % | yes | Las — głębiej | 100 % | 93.6 % | yes |
| Las — głębiej II | 100 % | yes | Las — głębiej | 100 % | 100 % | no |
| Las — głębiej III | 100 % | yes | Las — głębiej II | 100 % | 100 % | no |
| Las — głębiej IV | 100 % | yes | Las — głębiej III | 100 % | 100 % | no |
| Las — wyręb | 100 % | yes | Las — głębiej IV | 100 % | 100 % | no |
| Pustkowie | 100 % | yes | Las | 100 % | 100 % | no |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Zbocze | 99.4 % | yes | Las — głębiej | 100 % | 81.8 % | yes |
| Zbocze — grań | 98.8 % | yes | Zbocze | 99.4 % | 98.8 % | yes |
| Las — matecznik | 54.8 % | yes | Las — wataha | 93.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 93.6 % | 23 % | yes |
| Martwa strefa | 45.4 % | yes | Las — jar | 99.8 % | 45.4 % | yes |

Against the ladder of Slice 15: Zbocze with its opener's character 79.6 % to 81.8 %; Zbocze — grań 98.6 % to 98.8 %; Las — matecznik 29.6 % to 54.8 %; Martwa strefa 2.8 % to 45.4 %. Every best share else and every „Harder than the opener” is the same. The seven maps that read „no” are Slice 17's.

Zbocze and Zbocze — grań, as the handoff asks: Zbocze 99.4 % (P37, median 480, hunger 3), harder; Zbocze — grań 98.8 % (P39, median 569, deaths hunger 1, cold 4, combat 1), P38 40.4 %, harder.

## Checks

Run from the worktree's root on the content of `aabad7fd`; the one-comment edit of `cff31917` was made in the tree while they ran, and after that commit `npm test -- tests/balance/agreement.test.mjs` and `npx prettier --check tests/sim/reference-programs.mjs` ran again, exit 0. Each `npm test -- <file>` builds first. The full gate was not run, by the handoff.

| Command | Exit |
|---|---|
| progression of every map, seeds 1-500 (above) | 0 |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 (6 OK) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66) |
| `npm test -- tests/sim/shield.test.mjs` | 0 (11) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (21) |
| `npm test --` each of `tests/balance/progression-feed.test.mjs` (14), `progression.test.mjs` (29), `progression-character.test.mjs` (9), `cli.test.mjs` (31), `check-map.test.mjs` (8), `threads.test.mjs` (10), `campaign.test.mjs` (19) | 0 |
| `npm test --` each of `tests/sim/judging.test.mjs` (21), `tests/sim/weapon-wear-runs.test.mjs` (9), `tests/view/judging-cache-gear.test.mjs` (11), `tests/agent_workflow/test_loop2_balance_skill.py` (3) | 0 |
| `npm test -- tests/view/maps-record.test.mjs` | **1**, 3 pass, 7 fail |
| the same on a worktree of the base `760a138f` | **1**, the same 7 cases fail: no failing check of this slice |
| `python -B .the-way/elements/common/foundation_check.py` | **1**, 5 errors, „the quotation stands in no binding sentence of `D-188`” (`tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158`), which the handoff leaves to other slices; not run on the base here |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx prettier --check` and `npx eslint` on the two changed files | 0 |

No test was written or changed: the slice changes reference programs and a comment. No check or measurement ran longer than 15 minutes; the longest was the full ladder, about 10 min.

## Own-work check

- **Requirement judged most likely unmet:** „one with bandages in the pockets and the club in the hand … with the character the maps before it built and the gear put on from the stock they gave”: a stock that lacks a named piece leaves the slot empty and still prints a row, and a worn piece need not do anything.
- **Check:** `node .runs/task-cycles/sciany-drabiny/reports/executor-16-probe-ownwork.mjs` after a build: the mode `progression` on seeds 1-500 for Las — matecznik; it asserts that its best program is `forestLairClub`, solvable, harder than Las — wataha, with the club and three bandages put on from a complete stock; then it measures the same inputs with changed gear or practice.
- **Showed:** exit 0, run twice (on `aabad7fd`, with one changed measurement fewer; on `cff31917`, 02:25:58 to 02:32:13). The second output (`executor-16-probe-ownwork.log`):

```
best of Las — matecznik: forestLairClub 54.8 %; opener best 93.6 %, with the opener's character 0 %, harder true
own character: solved 54.8 % (274 of 500); stock complete true from slope fed by forestClearcut in 8 runs; hand club, pockets bandage bandage bandage; practice of tending 1; ranks secondSkin 1, strongerSpark 3
character of the opener: solved 0 % (0 of 500); stock complete false from forestEdge fed by - in 100 runs; hand -, pockets - - -; practice of tending 0; ranks 
gear: the club alone: solved 49.6 % (248 of 500); stock complete false from slope fed by - in 100 runs; hand -, pockets - - -; practice of tending 1; ranks secondSkin 1, strongerSpark 3
gear: the club alone, the stock of the four pieces: solved 54.8 % (274 of 500); stock complete true from slope fed by forestClearcut in 8 runs; hand club, pockets - - -; practice of tending 1; ranks secondSkin 1, strongerSpark 3
gear: none, the stock of the four pieces: solved 49.6 % (248 of 500); stock complete true from slope fed by forestClearcut in 8 runs; hand -, pockets - - -; practice of tending 1; ranks secondSkin 1, strongerSpark 3
with a made-up practice of 60 of tending: solved 81.2 % (406 of 500); stock complete true from slope fed by forestClearcut in 8 runs; hand club, pockets bandage bandage bandage; practice of tending 60; ranks pressure 1, secondSkin 1, strongerSpark 3
```

- So the wording is met; the pockets give nothing (concern 1); the club gives 5.2 points (54.8 % against 49.6 %).

## Walk through the running product

The slice changes no number a screen shows; the *Goal* asks the walk of the card of Las — matecznik, which shows the bear. Windows 11, Git Bash; the browser of `playwright-cli` 0.1.22, page area 1280 × 720; local start of `npm run local` at `https://127.0.0.1:64469`; made-up account `walk16@example.test`; state composed by `executor-16-probe-walk-compose.mjs` with the simulation's functions (Las — wataha solved, one character with the club and three bandages put on, going with P40's program) and sent by the page's own save request: a walk aid, not a state reached by play.

| Case | By what | Verdict |
|---|---|---|
| The card of Las — matecznik shows the bear and the map's numbers | page text and a screenshot | pass: „niedźwiedź · 70 zdrowia · cios 12”, 1 % a minute and 180 min, 6 × 6, „wnosisz najwyżej 0”, „600 minut … oraz jedna pokonana napaść niedźwiedzia” |
| A character with that gear and program sees what goes in | page text | pass: „Wejdzie: nic”, „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 0 sztuk.” (the stone) |
| „Oceń na 12 ziarnach” judges, and the bear's record stands | page text | pass: 4 of 12 solved (a character with no practice); „niedźwiedź: 70 z 70” in the row and on the card |
| In a map run the gear goes in whole and the backpack empty | page text | pass: „Plecak 0/15”, „Wyposażenie: tłuk w ręku (Tłuk — 20/20 ciosów, 12 obrażeń), 3 × opatrunek pod ręką”; rule „Ucisk — Opatrunek” reads „gałąź niewykupiona” |
| The program beats the bear with the club | chronicle and page text | pass: at minute 188 six blows of 12 against six bites of 12, „Niedźwiedź pokonany.”, „Pokonane napaści 1/1”, health 28, the bear's fur in the backpack, the three pocket bandages untouched |
| side observation | console, server log, screenshot | no console error after the sign-in and the walk (2 console errors stood on the login page before any session; not read); the server log holds the expected mail failure; no text crosses a frame in the screenshot |

Screenshot, published by D-418 and D-419 to `mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, commit `13d3f66eefc993e2ab9cc48692eb9567e72127f4`:

![Card of the map Las — matecznik with the bear of 70 health and a strike of 12](https://github.com/mariusznazar/screenshots/blob/13d3f66eefc993e2ab9cc48692eb9567e72127f4/loop2/sciany-drabiny/card-matecznik-bear-70-12.png?raw=true)

**What I did not check:** a solved run or a death on Las — matecznik in the browser; the phone layout (no layout changed); the card of Pustkowie — legowisko (the bear did not change). **Errors outside the task's scope:** none found on the screens walked. No requirement of my slice is left to a later slice.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The bear and Matecznik keep their numbers | Tuning the bear further: no check asks it (D-449) | none found |
| The club comes from P37 changed in place: it takes 3 fibres, makes the club on Zbocze and brings it out, in a fed attempt | A new program of Zbocze, which would have had to beat P37's 99.4 % at a median of 480, the shortest the condition allows. The maker making the club on a forest map from a stone it takes: its stock would read „not gathered in full” on every map, since no map before it gives stone (not measured) | Zbocze's best program carries one more job |
| P37 takes and keeps 5 berries | 4 berries with the club: 98.8 %, median 550 or 510, on seeds 1-500 on Zbocze; 5 berries: 99.4 %, median 480 | one number of a program |
| P36 changed in place to bring bandages: the stock of Zbocze comes from the maker's map, which therefore supplies the fed attempt | Variants on seeds 1-500, Las — wyręb / Las — głębiej IV: unchanged maker 100 % / 100 % with no bandage; bandages after all stores 99.8 / 99.6 and none brought; up to 1 bandage from moss of the tile only 99.8 / 99.8; up to 2 99.4 / 100; up to 3 with moss gathered among the stores 96.8 / 97.8; 1 with moss gathered among the stores, no walk to it, 99.8 / 100, and with 7 berries 99.6 / 100; **chosen** (1 bandage, moss gathered and walked to among the stores) 100 / 100 | concern 2 |
| P40's list takes one stone | No stone: no fed attempt, so no club (concern 3). A change of D-477 or of the instrument: outside my *Change* | the list names a thing its own map keeps out; maps after Zbocze without a cap let the stone in |
| No attempt to reach the practice of 60 that „Ucisk” needs | Making best programs of several maps farm bandages: it would redo the chain Slices 14 and 15 tuned, for a practice with 59 to find, where the maps with moss include several whose best share is already 100 % | concern 1 |
| P40: the club before „Iskra”, 8 berries, one bandage held, „Opatrz” below 70 | On seeds 1-100 on Las — matecznik: „Iskra” first 39 %, club first with 4 berries 42 %, chosen shape 50 %, „Iskra” first with 8 berries 44 %, no „Iskra” with 4 berries 41 %; „Iskra” first with 4 berries and „Opatrz” below 50 17 %, below 90 26 %; holding 2 bandages 28 %, 3 19 %, none made 20 %. A leather tunic and the carrier added to the gear changed nothing (28 % with and without) | a better program raises the share only |

## Adaptations

- The *Goal* speaks of tuning the bear from 70 and 12: the base already held them and the check passes with them.
- `test_map_run_tiles.py` is in my *Change*, but no stock changed.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-477 by its identifier (the fed attempt), the start of D-478.
- `task.md`: searched for „Matecznik”; read passages around lines 40-50 and 100-153 (questions 6, 8, 9, 10), for how the gear and the stock were settled.
- Reports of Slices 14 and 15 and Slice 15's probes (lab, own-work, ladder), which the handoff allows or my directory reused.
- In the main checkout, read only: `.runs/sciany-drabiny-refine/` (`stan.md`, `att/lairA3.json`, `ov/`), the refinement's trial program and overlays that question 2 names.
- Instrument: `balance/progression.mjs`, `character.mjs`, parts of `engine.mjs` and `cli.mjs`. Simulation, whole or in parts: `data/maps.ts`, `creatures.ts`, `items.ts`, `gear.ts`, `skills.ts`, `balance.ts`, `actions.ts`, `resources.ts`, `combat.ts`, `solving.ts`, `skills.ts`, `program.ts`, `pieces.ts`, `run.ts`, `trip.ts`.
- `tests/invariants/test_map_run_tiles.py`; part of `tests/view/maps-record.test.mjs`; `.claude/skills/loop2-play/compose-state.mjs`; `task-cycle/change/walkthrough.md`, `ui_check.md`; the computer's rule files `scripts.md` and `git.md`.

## Working copies

- `.runs/executor-16/`: probe specifications, outputs, logs, a script of the checks, a worktree of the base at `.runs/executor-16/base` (removed with `git worktree remove --force`, then `git worktree prune`) and a clone of the screenshots repository. Removed whole.
- `.playwright-cli/`: the composer, the composed state, the send file, the screenshot and the CLI's files. Removed whole. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` is the product's own.
- Kept beside this report: `executor-16-probe-ladder-500.md`, `executor-16-probe-ownwork.mjs`, `executor-16-probe-ownwork.log`, `executor-16-probe-walk-compose.mjs`.
- I put no file into the session's scratch directory or the system's temporary directory; the harness keeps the output of background commands there by itself, and the existing tests make and remove their own directories.
- Probes with trial programs ran on seeds 1-100 and 1-500 through a copy of Slice 15's lab script, which calls the instrument's `measureProgression` and `measureProgram`; every figure of „For the request's description” comes from the instrument's own command.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for the count of reference programs („35 programs”, „35 reference”, „39 programs”, „40 programs”, „30 reference programs”), „starting numbers”, `slopeStoneCarrier`, `forestClearcutMaker`, „Zbocze alone lays”, „brings stone out”, and the bear's numbers („health: 70”, „strikeDamage: 12”, „70 zdrowia”, „cios 12”).

- Changed, in my *Change*: the comment of the bear in `src/browser/sim/data/creatures.ts`; in `tests/sim/reference-programs.mjs` the comments of `forestClearcutMaker`, `slopeStoneCarrier` and of `SPARK_FIGHT`.
- Named, not changed, **outside my *Change***: `.claude/skills/loop2-balance/SKILL.md:121` and `.agents/skills/loop2-balance/SKILL.md:121` say „35 programs, about 1 minute for one map”; there are 40, and that time was not measured anew.
- Named, not changed, **outside my *Change***: section „Timing” of both copies says a run of `progression` over every map has no measured time; one reading here, seeds 1-500, 18 threads, 40 programs: about 10 min.
- Named, not changed, a defect that stood before my slice, in a file of my *Change*: `tests/sim/reference-programs.mjs`, comment of `slopeStoneKeeper`, „so the stone of the maps after Zbocze comes from it”: since Slice 15 the best program of Zbocze is `slopeStoneCarrier`.

## Unread material

none

## Searches not found or unclear

- The *Goal* has „the program of Zbocze or another map before it that brings one out … made best by its measurement”, and does not say that no run of a single map can bring a club out (an empty chest at the start, no fibre on Zbocze, no stone elsewhere): only a fed attempt of D-477 can, and only for a list that holds an item of Zbocze which the nearest one-map attempt lacks.
- Neither the *Goal* nor the task says whether the pocket bandages have to be usable; „Ucisk” needs a practice that the maps before do not pay.
- The instrument prints neither the practice nor the ranks a map is measured with; I read them through a probe.
