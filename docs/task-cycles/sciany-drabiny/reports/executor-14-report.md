# Report — executor of Slice 14 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** both walls pass the check of D-438 and D-448 on seeds 1-500 (Las — wyręb 92.6 % against 100 %, Pustkowie — legowisko 98 % against 100 %), the bear's calm of the legowisko went from 60 to 50, and five new reference programs make the "harder than the opener" check fail on six maps that passed it on the slice's base (Las, Las — głębiej, II, III, IV, Pustkowie), left to Slice 17.

## Concerns, in order of weight

1. **Six maps of the game lose "Harder than the opener".** Las, Las — głębiej, Las — głębiej II, III, IV and Pustkowie read `no` (100 % against 100 %) on seeds 1-500; on the same instrument with the reference programs of the base `fb81634a` all six read `yes`. The cause is the new programs: a mage that casts „Otul”, fights with „Iskra” and eats berries solves those maps in every run of the measurement. On Las — głębiej II-IV and Pustkowie the program without „Podmuch” (P34) is among those at 100 % (on IV it alone). Slice 17 settles these. A guess, not verified: it may not be able to by numbers alone, since D-388 names the numbers of Las and Las — głębiej and answer 5 a of the task says Pustkowie is not changed; that would then be the human's question.
2. **„Czysty płomień” on Pustkowie hangs on a thin margin.** The wood program holds it because the practice of „Płomyk” before Pustkowie is 16 against the third threshold of 14, and that practice comes from `forestClearcutStay` being the best program of Las and Las — wataha. With an intermediate set of this slice's programs (seeds 1-100), in which no fire-lighting program of mine was best there, the practice before the legowisko, which holds that before Pustkowie, read 7 and the branch could not be bought. A later program that takes those two places can drop it again.
3. **The legowisko is close to its opener:** 98 % against 100 %, 10 of 500 runs not solved.
4. Slices 15 and 16 add programs, which are measured on every map before theirs too; the figures below stand for the programs of this commit.

## Commits

Branch `task/sciany-drabiny`, base `fb81634a`, nothing pushed to it, worktree clean.

- `658fd0e3` test: the reference programs of the two walls and of Pustkowie, and the branches they name
- `ce10aaa1` docs: the comment of Las — wyręb no longer calls its numbers starting numbers
- `82b67185` docs: the skill `loop2-balance` lists the three walls and counts 35 programs
- `0d08b3ae` feat: the bear of Pustkowie — legowisko keeps a calm of 50 game minutes in place of 60

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 147 | 1 |
| `src/browser/sim/data/maps.ts` | 3 | 4 |
| `.claude/skills/loop2-balance/SKILL.md` | 7 | 5 |
| `.agents/skills/loop2-balance/SKILL.md` | 7 | 5 |

`tests/invariants/test_map_run_tiles.py` is unchanged: no stock changed.

## The new reference programs

| Label | Identifier | What it is | Names (`REFERENCE_PROGRAM_NEEDS`) |
|---|---|---|---|
| P22 | `wastelandCleanFlame` (existing) | Pustkowie with wood carried in | `cleanFlame` (new entry) |
| P31 | `forestClearcutStay` | wyręb, stays at its field: the settling program with „Iskra” and „Otul” | `strongerSpark` |
| P32 | `forestClearcutRoam` | P31 that goes further when its field empties; same take list | `strongerSpark` |
| P33 | `wastelandWrap` | Pustkowie with „Otul”, no campfire | `longerWrap`, `cheaperWrap` |
| P34 | `wastelandDenFight` | legowisko without „Podmuch”: P33 that fights with „Iskra”, stick, kick | `strongerSpark` |
| P35 | `wastelandDenGust` | P34 with „Podmuch” above „Iskra” | `strongerSpark` |

No program names gear: no map before the legowisko gives bandages, moss or a wolf's fang to the stock (the best programs there gather none), and a stick as gear changed no result in a probe on seeds 1-100.

## For the request's description

All figures on seeds 1-500, at `0d08b3ae`, on 19 threads. No result is in the repository (D-429).

### Las — wyręb

Data row: grid 5 × 5, entrance drawn, 7 °C, step 5 min; stick density 0.7 stock 12, berry 0.5 / 8, moss 0.4 / 6, fiber 0.4 / 6, none renews; wolf 0.014 a minute, calm 100; streak 780 and six beaten attacks; opened by Las — głębiej IV. **No number changed:** the starting numbers pass.

Check: solvable, best share 92.6 % (P34); opener Las — głębiej IV, its best 100 %; best with the opener's character 92.6 %; **harder: yes**.

Command:

```
npm run --silent balance -- progression --maps forestClearcut --thing-program forestClearcutRoam --holder-programs forestOldAcceptance,forestDecent,forestBest,forestDeepNaive,forestDeepDecent,deadZoneNoFire,slopeStoneKeeper,deadZoneClubAndBandages,slopeToporekKeeper,wastelandWrap,wastelandDenFight,wastelandDenGust --out .runs/<name>.md
```

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — wyręb | 92.6 % | yes | Las — głębiej IV | 100 % | 92.6 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wyręb | P2 | 0 % | — | combat 442, cold 30, hunger 28 | 0 |
| Las — wyręb | P32 | 46.8 % | 1075 | cold 184, combat 51, hunger 31 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P32 and the programs named with it (P1, P3, P4, P8, P9, P21, P25, P29, P30, P33, P34, P35) and then with P32, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Las — wyręb, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV: P2 no manual run, P32 4 manual runs).

What the rows stand for: the first is the best program that stays (every other program that does not go further solves 0 %, the stayer P31 among them; P2 is shown as the first of equals, a naive program); the second goes further from the stayer P31. Beside the comparison: the wall's best program, P34 (92.6 %), also goes further, lights no fire, and stands among the holders.

Rows of the check for the pair and for P34:

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wyręb | P31 | 0 % | — | cold 342, combat 114, hunger 44 | 0 |
| Las — wyręb | P32 | 46.8 % | 1075 | cold 184, combat 51, hunger 31 | 0 |
| Las — wyręb | P34 | 92.6 % | 1083 | hunger 13, cold 14, combat 10 | 0 |

### Pustkowie — legowisko

Data row: grid 5 × 5, entrance drawn, 5 °C, step 5 min, at most 10 pieces carried in; berry 0.3 / 6, renews in 60 min; bear 0.02 a minute, **calm 50 (was 60)**; streak 240; opened by Pustkowie. The bear's own numbers (70, 12) are unchanged.

Check: solvable, best share 98 % (P35); opener Pustkowie, its best 100 %; best with the opener's character 98 %; **harder: yes**. On the tuning seeds 1-100: 97 % against 100 %, yes.

Before the change (calm 60): seeds 1-500, 99 % against 100 %, yes; seeds 1-100, 100 % against 100 %, **no**.

Command:

```
npm run --silent balance -- progression --maps wastelandDen --thing-program wastelandDenGust --out .runs/<name>.md
```

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie — legowisko | P34 | 22.4 % | 240 | combat 388 | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P35 and then with P35, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Pustkowie — legowisko, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Pustkowie: P34 3 manual runs, P35 3 manual runs).

What the rows stand for: P34 without „Podmuch” (fights with „Iskra”, no stone, no club), P35 the same with „Podmuch”. No other reference program uses „Podmuch”, so no holders are named. Neither wall refuses entry or solving for the lack of its thing: no rule of the data does, and the rows without the thing solve a share of the legowisko.

### Pustkowie with „Otul” and with wood (answer 5 a)

From the full ladder (command below):

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie | P22 | 94.6 % | 277 | cold 27 | 0 |
| Pustkowie | P27 | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Pustkowie | P33 | 100 % | 196 | none | 0 |

P22 is wood with „Czysty płomień” (rank 1 held); P33 is „Otul” (longer wrap 2 ranks, cheaper wrap 1 held); P27 is the older settling program with „Otul”, which walks on looking for sticks the map does not lay. The data comment "Pustkowie asks for Otul … Without Otul the map is passed with wood carried in" stays true (the carried question of the task), so it is unchanged. A probe on seeds 1-100 of a program of P33's shape (casting below 36 degrees) with no branch also solved 100 %.

### The whole ladder

`npm run --silent balance -- progression --out .runs/<name>.md`, 6 min 40 s:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 100 % | no |
| Las — głębiej | 100 % | yes | Las | 100 % | 100 % | no |
| Las — wataha | 93.6 % | yes | Las — głębiej | 100 % | 93.6 % | yes |
| Las — głębiej II | 100 % | yes | Las — głębiej | 100 % | 100 % | no |
| Las — głębiej III | 100 % | yes | Las — głębiej II | 100 % | 100 % | no |
| Las — głębiej IV | 100 % | yes | Las — głębiej III | 100 % | 100 % | no |
| Las — wyręb | 92.6 % | yes | Las — głębiej IV | 100 % | 92.6 % | yes |
| Pustkowie | 100 % | yes | Las | 100 % | 100 % | no |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Zbocze | 0.2 % | yes | Las — głębiej | 100 % | 0.2 % | yes |
| Zbocze — grań | 98.8 % | yes | Zbocze | 0.2 % | 98.8 % | no |
| Las — matecznik | 29.6 % | yes | Las — wataha | 93.6 % | 0 % | yes |
| Las — jar | 99.6 % | yes | Las — wataha | 93.6 % | 23 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 99.6 % | 2.8 % | yes |

Best programs of the maps that fail: Las P31-P35 at 100 %; Las — głębiej P31, P32, P34; II P31, P32, P34; III P31, P34; IV P34; Pustkowie P32-P35; Zbocze — grań P34 (98.8 %) against Zbocze's P25.

The same on the base's reference programs (the base's `tests/sim/reference-programs.mjs` beside a copy of the current `balance/` and built game, the maps as on the base), seeds 1-500, 4 min 16 s:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 0 % | no | Las — głębiej IV | 68.2 % | 0 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Pustkowie — legowisko | 0 % | no | Pustkowie | 0.2 % | 0 % | yes |
| Zbocze | 0.2 % | yes | Las — głębiej | 92.8 % | 0.2 % | yes |
| Zbocze — grań | 32.6 % | yes | Zbocze | 0.2 % | 32.6 % | no |
| Las — matecznik | 0 % | no | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 8.8 % | yes | Las — wataha | 46.6 % | 8.8 % | yes |
| Martwa strefa | 2.8 % | yes | Las — jar | 8.8 % | 2.8 % | yes |

So: **newly failing** with this slice, the six of concern 1; **failing before too**, Zbocze — grań (Slice 13's wall); Las — matecznik reads solvable now (29.6 %), which it did not.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Legowisko: calm 60 → 50, chance kept 0.02. Tuning is on seeds 1-100 (C19), where calm 60 reads not harder | Keep 60, which passes the reported seeds 1-500 (99 % against 100 %) with 5 runs of margin. Also on seeds 1-100 with the opener's character: chance 0.022 or 0.025 at calm 60, and calm 55, read 100 %; calm 58 read 99 % by one death of cold | One number changed that the 500-seed check did not need; one line to revert |
| Wyręb: no resource changed | Thinning the fields for a wider margin: no check asks it (D-449) | none found |
| The wyręb pair is built on the settling program with „Iskra” **and „Otul”**, the idea alone parting them | `forestDeepSparkBest` as the stayer. A pair without „Otul” was probed: the one that went further read 45 % on seeds 1-100 while „Czysty płomień” could be bought, and about 5 % once the legowisko programs changed the practice and it could not | P31 raises Las — wataha from 62.4 % (P34) to 93.6 % and takes part in concern 1; it also carries concern 2 |
| Thing program of the wyręb: P32, the one built from the stayer; holders: every other program that, short of sticks or berries, walks or wanders to another field | P34 as the thing program: the wall's best, but it differs from the stayer by far more than the idea. Not counted as holders: programs that wander only to find a camp site, patrol on their tile, or walk to fibre alone (`ravineClub`) | The table shows 46.8 % where the wall's best going-further program gets 92.6 % |
| Pustkowie's program with „Otul” is new (`wastelandWrap`) | Naming the branches on `forestSettledWrap`: it looks for sticks on a map with none, so its 0.2 % says nothing of „Otul” | If the task meant that older program, its branches are not named; its row is above |
| `wastelandWrap` names `longerWrap` and `cheaperWrap`, though it needs neither to solve | Naming none, against the *Goal*; `secondSkin`, which takes all three points | The two are bought on later maps for this program alone |
| P34 lives with „Otul” and fights with „Iskra” | A program on carried wood and „Czysty płomień” that fights: 7 % against 38 % on seeds 1-100 at calm 60 | This is the program that most causes concern 1; a weaker one would hide what a player can do |
| The comment of Las — wyręb in the data lost "starting numbers that the balance measurement tunes" | Leaving it | wording |
| In both copies of the skill, "30 programs" → "35 programs" (`check-map` on `balance/overlays/example.json` took 64 s with 35, so "about 1 minute" holds) | Leaving a wrong count | none |

## Checks

Run from the worktree's root. Each `npm test -- <file>` builds first. No check or measurement ran longer than 15 minutes; the longest was one full ladder, 6 min 40 s. The full gate was not run, by the handoff.

After `82b67185`'s content (calm 60), each exit 0: `npm test -- tests/invariants/test_map_run_tiles.py` (6 OK), `tests/sim/data.test.mjs` (66), `tests/balance/agreement.test.mjs` (21), `tests/sim/acceptance.test.mjs` (5), `tests/agent_workflow/test_loop2_balance_skill.py` (3 OK), and, beyond the slice's list because they read every reference program or its needs, `tests/balance/cli.test.mjs` (31), `check-map.test.mjs` (8), `progression.test.mjs` (29), `progression-character.test.mjs` (9), `progression-feed.test.mjs` (13), `threads.test.mjs` (10). `python -B .the-way/instruction-files/check_instructions.py` exit 0. `npx prettier --check` and `npx eslint` on the two changed code files, exit 0.

After `0d08b3ae` (calm 50), each exit 0: `test_map_run_tiles.py`, `data.test.mjs`, `agreement.test.mjs`, `acceptance.test.mjs`, `test_loop2_balance_skill.py`, `tests/sim/map-card.test.mjs` (11). The six balance test files beyond the list were not run again after this one number.

`python -B .the-way/elements/common/foundation_check.py`: exit 1 both times, 5 errors, all "the quotation stands in no binding sentence of `D-188`" (`tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157` and `:158`), left to other slices by the handoff. Not run on a copy of the base.

Measurements named by *Checks*: the progression and the comparison of both walls on seeds 1-500, above; times at calm 50: legowisko comparison 2 min 33 s, wyręb comparison 1 min 57 s, legowisko on seeds 1-100 1 min 30 s. The first table of the wyręb comparison was identical to the character before and after the calm change.

No test was written or changed: the slice changes data, reference programs and a skill's text.

## Own-work check

- **Requirement judged most likely unmet:** "so that the character of Pustkowie, the wall's opener, holds them": the instrument buys a named branch only as far as the practice of the maps before reaches, and that practice moves with every program added.
- **Check:** `reports/executor-14-probe-ownwork.mjs` (`node .runs/task-cycles/sciany-drabiny/reports/executor-14-probe-ownwork.mjs` after `npm run build`): the practice before Pustkowie from the mode `progression` on the game's data, seeds 1-500, and the ranks `skillsFor` buys for P22 and P33.
- **Showed:** exit 0, run twice (from my working directory and from the kept file, the second 2 min 43 s): practice `flameSpell` 16, `wrapSpell` 65; `wastelandCleanFlame` holds `cleanFlame` 1; `wastelandWrap` holds `longerWrap` 2 and `cheaperWrap` 1. The first run was made before the calm change and the second after it; the change concerns a map after Pustkowie, and both printed the same ranks. P22's 94.6 % on the final ladder agrees. The earlier failing reading with an intermediate set of programs is concern 2.

## Walk through the running product

The slice changes what the card of Pustkowie — legowisko shows (the bear's calm) and what the instrument prints. Windows 11, Git Bash; browser: the one of `playwright-cli` 0.1.22; local starts of `npm run local` at `https://127.0.0.1:62448` (calm 60) and `https://127.0.0.1:53041` (calm 50), made-up accounts at `example.test`; state composed by a copy of `compose-state.mjs` with a list of solved maps added (a walk aid, not a state reached by play) and sent by the page's own save request.

| Case | By what | Verdict |
|---|---|---|
| The five new programs are listed in the game's words under P31-P35, „Podmuch”, „Otul”, „Iskra” among them | `balance programs --out` | pass |
| Each wall reads solvable and harder than its opener; the comparison prints two labelled rows and its sentence | the `progression` commands above | pass |
| Card of Las — wyręb shows its data row: 780 minutes and six wolves, wolf 24 / 7, 1,4 % and 100 min (≈ 171), four resources "nie odnawia się" | page text on the Mapy screen | pass, both starts |
| Card of Pustkowie — legowisko shows its data row: 240 minutes, bear 70 / 12, 2 %, calm, berry ≈ 8 of 25, "wnosisz najwyżej 10" | page text and a screenshot | pass: 60 min (≈ 110) at the first start, **50 min (≈ 100)** at the second; no text crosses a frame in the screenshot |
| side observation | `playwright-cli console error` | 0 errors after sign-in and the walk; the card still does not name „Podmuch” (observed by Slice 13 too) |

Screenshot, published by D-418 and D-419 to `mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, commit `c4e74e025748fb7e418b1b35247e6ce71d47d93c`:

![Card of the map Pustkowie — legowisko with the bear's calm of 50 game minutes](https://github.com/mariusznazar/screenshots/blob/c4e74e025748fb7e418b1b35247e6ce71d47d93c/loop2/sciany-drabiny/card-legowisko-calm-50.png?raw=true)

**What I did not check:** a map run or a completion of either wall in the browser (hours of game time); the bear in a fight on the screen; the phone layout (no layout changed); the cards of other maps; the screens „Co daje” and „Postęp”. **Errors outside the task's scope:** none found on the screen; the failing checks of maps are concern 1 and the base's Zbocze — grań.

No requirement of my slice is left to a later slice.

## Adaptations

- The *Goal* speaks of tuning the resources of Las — wyręb; its starting resources already pass, so nothing was tuned there, and `test_map_run_tiles.py` had nothing to follow.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for the count of reference programs ("30 programs", "P30", `REFERENCE_PROGRAMS).length`), the calm of the legowisko (`cooldownMinutes: 60`, "60 min spokoju", "cooldown of 60"), `wastelandDen` / "legowisk" in `tests/`, the users of `REFERENCE_PROGRAMS` and `REFERENCE_PROGRAM_NEEDS`, and read the comments of the maps I touched and of Pustkowie.

- Changed, in my *Change*: both copies of the skill (the maps of `--map`; the count of programs, about line 121); the comment of Las — wyręb and the calm in `maps.ts`.
- Named, not changed, in my *Change*: `.claude/skills/loop2-balance/SKILL.md` and its copy, section "Timing": "A run of `progression` over every map … has no measured time". It now has one reading taken through `npm run` on this computer on 19 threads: 6 min 40 s on seeds 1-500, 3 min 31 s on seeds 1-100 (the latter with an intermediate set of programs). Not written there: outside my *Goal*. The same section's "with all 30 reference programs took 56 seconds" records a past measurement and stays.
- Named, outside my *Change*: nothing further found; the calm of 60 stood in `maps.ts` alone.

## Reaches beyond the dispatch

- `task.md`, by search for "9.1", "Czysty płomień", "Podmuch" and by lines 52-62 and 112-130 (answers 2, 8, 9.1, 9.2): my section cites question 9.1 and answer 2.2 a, which the copied passages lack.
- Simulation: `data/skills.ts`, `items.ts`, `creatures.ts`, `balance.ts`, `campfire.ts`, `archetypes.ts`, `gear.ts`, parts of `actions.ts`, `conditions.ts`, `program.ts`, `combat.ts`, `combat-spells.ts`, `spells.ts`, `gathering.ts`, `run.ts`: to write programs whose rules can be carried out.
- Instrument: `balance/progression.mjs`, `character.mjs`, `engine.mjs`, `threads.mjs`, `worker.mjs`, parts of `cli.mjs`; parts of `tests/balance/cli.test.mjs`, `check-map.test.mjs`, `progression.test.mjs`: how to measure, and what reads every program.
- `reports/executor-11-report.md` (first part), `executor-12-report.md` (first part), `executor-13-report.md`, which the handoff allows.
- `task-cycle/change/walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/compose-state.mjs`; the computer's rule files `scripts.md` and `git.md`.

## Working copies

- `.runs/executor-14/`: probe scripts and variants, logs, measurement outputs, a copy of the instrument with the base's reference programs (`base/`, no worktree), a copy of the state composer, a clone of the screenshots repository, commit message files. Removed whole.
- `.playwright-cli/`: the composed state, the send file, screenshots and the CLI's snapshots of my two walks. Removed whole.
- `.runs/local-start/` holds the local game's database, which the product makes; both starts were ended with `npm run local:stop`.
- Kept beside this report: `executor-14-probe-ownwork.mjs`.
- I put no file into the session's scratch directory or the system's temporary directory; the existing tests make and remove their own temporary directories.

## Unread material

none

## Searches not found or unclear

- "its program with „Otul”" of the *Goal*: no reference program of Pustkowie with „Otul” stood in the file; the only one with „Otul”, `forestSettledWrap`, is written for Las. I wrote one (Choices).
- Probes with variants of programs and map numbers ran on seeds 1-100 beside the commands the *Checks* name, to design and tune; one set used a script of mine that rebuilt the candidates of a map from a run's summaries. Every figure reported on seeds 1-500 above comes from the instrument's own command, except the ranks of the own-work check.
- Whether the six newly failing checks can be settled by numbers within D-388 and answer 5 a: not examined; it is Slice 17's.
