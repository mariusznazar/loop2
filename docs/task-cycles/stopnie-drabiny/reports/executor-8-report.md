# Executor report — Slice 8 (bandages before Las — matecznik)

**Status:** done

**Stop reached (the words of the Goal):** "where it reaches only price 2 or 1, measured with the overlay, the report names the highest price p it reaches, Slice 9 lowers the price to p, and `forestLairClub` keeps its rule of „Ucisk”, which acts once Slice 9 is made". The practice of „Opatrywanie małych ran” that the maps before Las — matecznik give to its measured character is **11** (seeds 1-500). The thresholds of the tree are 10, 28 and 60, so the character holds 1 point. Price 3 is not reached (needs 60), price 2 is not reached (needs 28), price 1 is.

**p = 1.** Slice 9 is to lower the price of „Ucisk” to **1** (not 2). The orchestrator does not drop Slices 9 and 16.

The margin over the threshold is one point of practice (11 against 10): the three numbers that make it are medians of 500 runs each (5 + 3 + 3). On seeds 1-100 the same chain gave exactly 10. Slice 9 should be measured again after it is made, and a later change of a host (below) can take the practice under 10.

## Commits and files

- `5e6217f3` on `task/stopnie-drabiny` (base `1ba14451`): `feat: :sparkles: add the bandage programs of Las — wyręb II and of Zbocze II, the pockets of the program of Las — matecznik hold bandages again, and the wolves of Zbocze II and III come oftener, so that the practice of dressing reaches the character measured on Las — matecznik`
- `tests/sim/reference-programs.mjs`: +131 / -59
- `src/browser/sim/data/maps.ts`: +2 / -2 (two attacker rows)
- Copy of the two tables of the full run: `.runs/task-cycles/stopnie-drabiny/reports/executor-8-progression.md` (copy of `.runs/executor-8/progression.md`).
- No test was written or changed (see "Own-work check": the numbers are data of the moment, D-449). `skills.ts` was not touched; the price of „Ucisk” stays 3.

## What the change is

1. **Two programs written for rungs, in `REFERENCE_PROGRAMS`, `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS`, appended at the end of the list so that no label of an older program moves (they are P41 and P42):**
   - `forestClearcut2Bandages`, written for `forestClearcut2` (Las — wyręb II): the groups of `forestClearcutMaker` (now `clearcutMakerGroups()`, which gives `forestClearcutMaker` exactly its old groups) plus a group of dressing below 70 health (the existing `DRESSING`) and a group `Opatrunki` that, while it holds no bandage, makes one from the moss of the map, gathers moss and walks to moss it knows. It brings out up to three bandages. Needs: the branches `secondSkin` and `strongerSpark`, as the maker has.
   - `slopeBandages`, written for `slope2` (Zbocze II): `slopeStoneCarrier` (now `stoneCarrier()`, which gives `slopeStoneCarrier` exactly its old groups and take list) that takes three bandages from the chest and dresses below 90 health with one, in a group under its group of combat. Needs: `secondSkin`, `strongerSpark`, gear `hideCarrier`, as the carrier has.
2. **`forestLairClub` names bandages again among its gear, in the pockets:** `gear: ["club", "bandage", "bandage", "bandage"]`. Its rule `[healthBelow(50), pressure("bandage")]` stays. Its comment says what buys „Ucisk” and where the bandages come from.
3. **Two host rungs retuned (`src/browser/sim/data/maps.ts`), each number before and after:**

   | Rung | Number | Before | After |
   |---|---|---|---|
   | Zbocze II (`slope2`) | wolf, chance per minute | 0.008 | 0.012 |
   | Zbocze II (`slope2`) | wolf, cooldown (min) | 180 | 120 |
   | Zbocze III (`slope3`) | wolf, chance per minute | 0.014 | 0.02 |
   | Zbocze III (`slope3`) | wolf, cooldown (min) | 100 | 100 (unchanged) |

   Why: with the old wolves the program that dresses (`slopeBandages`) only tied the program that does not (94.4 % both on Zbocze III on 500 seeds), so it was not the best program of the map and paid no practice; and it dressed once or twice a run. A tie is settled by the median minutes and then by the order, so the carrier won. With the wolves above it wins Zbocze II (98.6 % against 97.4 %) and Zbocze III (93.2 % against 90.2 %, run on an overlay on seeds 1-500) and pays 3 practice on each. No other number of a map changed; no resource changed (every stock per tile stays); no old map was touched.

## The route: what each kind of host measured

The practice is paid only by the best program of a map, as the median of its solved runs, and a program of dressing pays „Opatrywanie małych ran” by one for each bandage made and one for each bandage used. Numbers are runs of 500 unless said otherwise.

| Route (Choice „route of the bandages”) | What was measured | Practice it gives | Verdict |
|---|---|---|---|
| A program written for Las — wataha | `forestDeepSparkBest`, the best program of the map (46.6 %), with a dressing group and a group that makes a bandage put at four places, seeds 1-100: 28-35 % against 49 %, tending 0 in the solved runs (the settling program never leaves its camp, so it never finds moss). A program that roams, as `forestClearcutMaker`, makes the bandages, but it solves Las — głębiej II, III and IV at 100 % (table of the baseline run on 100 seeds, written for Las — wyręb and so counting there only from Las — wyręb on); written for Las — wataha it would count on those three maps, whose margins are 14, 41 and 68 runs, and pass them | not reached by a program that keeps the margins | Not built. The roaming program would flip the margins of Las — głębiej II-IV, the settling one pays nothing. A program of the second kind that I did not write and did not measure is not excluded |
| Programs written for the rungs of Las — wyręb (one rung: Las — wyręb II) | `forestClearcut2Bandages` | **5** on Las — wyręb II alone (3 bandages made and 2 used, median of solved runs); the bandage group that makes up to two or three, or dresses below 80-99, wins less: 67-76 % against the maker's 75.4 % | Kept. Wyręb II 75.4 % → 80.2 % (the maker's 75.4 % stays beaten with 5 points) |
| Programs written for the rungs of Zbocze — grań (II and III) | a copy of the grań program that takes bandages (2 and 3 of them) and dresses below 70 and 90, seeds 1-100 and 500 | 0 (median): the wolf of the grań comes rarely, 1 dressing in 5 of 40 runs; and its stock of bandages was "not gathered in full" after 106 runs | Not kept, removed |
| Programs written for the rungs of Zbocze (II and III) | `slopeBandages` | **3** on Zbocze II and **3** on Zbocze III with the retuned wolves (2 and 0 with the old wolves) | Kept. It takes the bandages that `forestClearcut2Bandages` brings out, so it does not stand alone |
| Combination kept | `forestClearcut2Bandages` + `slopeBandages` | **5 + 3 + 3 = 11** (Las — matecznik's `practiceIn`: `"tending":11`) | Reaches price 1 |

I did not measure the Zbocze program without the wyręb one (its bandages come from the stock of the wyręb one, so it measures with none), nor the wyręb program without the Zbocze one as a run of its own: 5 is its median in the combined chain, which changes nothing before it.

Poultices (herbs, which Zbocze lays) were tried in the Zbocze program: the group that makes them cost the program its share (66-87 % against 94-99 %) and was removed.

### The practice at each price (Las — matecznik, seeds 1-500)

The practice 11 does not depend on the price; the price decides what the character buys. Prices measured with an overlay `{"BRANCHES":{"pressure":{"costs":[n]}}}` (`.runs/executor-8/ov/price1.json`, `price2.json`) laid by the one-off script `.runs/executor-8/probe.mjs`:

| Price of „Ucisk” | Points the practice 11 gives | „Ucisk” bought | `forestLairClub` on Las — matecznik |
|---|---|---|---|
| 3 (the data now) | 1 | no | 54.8 % (the rule of „Ucisk” never acts) |
| 2 | 1 | no | 54.8 % |
| 1 | 1 | yes, one rank | **81.2 %** |

Ranks of the measured character at price 1 (script `.runs/executor-8/char.mjs`): `tending: pressure 1`, `wrapSpell: secondSkin 1`, `sparkSpell: strongerSpark 3`; gear: `mainHand: club`, `pocket1`, `pocket2`, `pocket3`: bandage. Its stock took 25 manual runs (it was 17 at the base of the slice): `{"hideCarrier":7,"leatherTunic":9,"moss":3,"fiber":20,"bandage":3,"club":1,"stone":10}`, supplied from Zbocze II (stock map `slope2`, complete).

## Healing shown on Las — matecznik

Commands: `npm run --silent balance -- trace --map forestLair --program forestLairClub --practice exploration=63,smallItemGathering=445,campfireCrafting=8,eating=264,flameSpell=62,sparkSpell=128,toolmaking=12,wrapSpell=47,tending=11,gustSpell=5 --gear mainHand=club,pocket1=bandage,pocket2=bandage,pocket3=bandage --ranks pressure=1,secondSkin=1,strongerSpark=3 --seeds 1` — exit 0, `end: solved at minute 891`. **A mismatch with the handoff:** `trace` writes a fight as the lines `ATTACK niedźwiedź` and `combat ended: creatureDefeated` and does not list the turns of a fight, and it does not print the pockets, so a turn of „Ucisk” does not stand in its lines. In that trace the first bear takes the character from 84.1 to 51.1 health. The turns are written by the one-off script `.runs/executor-8/show.mjs` (it builds the same character as the instrument does from the arguments of the measurement and steps the map run with the game's own `stepMinute`); output `.runs/executor-8/show-1-12.txt` (price 1) and `.runs/executor-8/show-price3-1.txt` (price 3), seed 1, the first fight at minute 211:

```
price 1:  strike club -> 72.1 | strike club -> 60.1 | pressure bandage -> 73.1 (the bear then strikes 12: 48.1)
          strike club -> 61.1 | pressure bandage -> 74.1 (bear strikes: 49.1) | strike club -> 62.1 | strike club -> 50.1, bear 0
price 3:  strike club -> 72.1 | 60.1 | 48.1 | 36.1 | 24.1, bear 0     (the pocket bandages are never used)
```

A turn of „Ucisk” raises the character's health from 60.1 to 73.1 (25 from the bandage less the 12 of the bear's blow that turn) and from 61.1 to 74.1; the fight ends at 50.1 health, against 24.1 without it. The pockets read `bandage ×3` in the gear line of the script.

## Margins in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the head (`executor-8-progression.md`); the baseline is `reports/baseline-margins.md` for the old maps and `executor-7-report.md` for the rungs.

| Map | Opener | Margin | Before this slice |
|---|---|---|---|
| Las | Skraj lasu | 126 | 126 |
| Las — głębiej | Las | 6 | 6 |
| Las — wataha | Las — głębiej | 231 | 231 |
| Las — głębiej II | Las — głębiej | 14 | 14 |
| Las — głębiej III | Las — głębiej II | 41 | 41 |
| Las — głębiej IV | Las — głębiej III | 68 | 68 |
| Las — wyręb | Las — głębiej IV | 75 | 75 |
| Las — wyręb II | Las — wyręb | **19** | 43 |
| Pustkowie | Las | 38 | 38 |
| Pustkowie — legowisko | Pustkowie | 10 | 10 |
| Pustkowie — legowisko II | Pustkowie — legowisko | 16 | 16 |
| Pustkowie II | Pustkowie | 19 | 19 |
| Pustkowie III | Pustkowie II | 22 | 22 |
| Zbocze | Las — głębiej | 55 | 55 |
| Zbocze — grań | Zbocze | 168 | 168 |
| Zbocze — grań II | Zbocze — grań | 18 | 18 |
| Zbocze — grań III | Zbocze — grań II | 24 | 24 |
| Zbocze II | Zbocze | **50** | 28 |
| Zbocze III | Zbocze II | **27** | 22 |
| Las — matecznik | Las — wataha | 233 | 233 |
| Las — jar | Las — wataha | **63** | 118 |
| Martwa strefa | Las — jar | 272 | 272 |

The margins that move are the two host rungs and Las — wyręb II, which is a rung this change added, and **Las — jar, an old map: 118 → 63** (the best program with the character of Las — wataha rose from 23 % to 34 %, as `forestClearcut2Bandages` or `slopeBandages` count on Las — jar, which stands after both rungs, and play it better than the program that was best). Las — jar keeps `yes`; its numbers did not change. The margins of Las — głębiej (6), II (14), III (41), IV (68), Las — wyręb (75) and Zbocze (55) are exactly the baseline's. Every map of the run reads `yes` in „Can be solved” and in „Harder than the opener” (23 maps).

The rows of the first table of every old program on every map that existed are equal to `executor-7-progression.md` except: Zbocze II and Zbocze III (the retuned wolves), and the row P40 of Martwa strefa (`forestLairClub`, whose gear changed).

## Time of the full run

`npm run --silent balance -- progression --out .runs/executor-8/progression.md`, on the head `5e6217f3`: started 19:04:12, ended 19:22:00, **17 min 48 s**, exit 0, 19 threads (the default), nothing running beside it. The handoff estimated 20-25 minutes. Runs over 15 minutes: this one, and the one-off chain on 500 seeds that ended at the last maps (`probe.mjs --seeds 1-500 --maps forestLair`, 941 s = 15 min 41 s, `--jobs 18`, nothing beside it). Both run on the threads of the instrument; I saw nothing of whether they could run faster than the threads give.

## Checks (cwd the worktree root; logs in `.runs/executor-8/`)

Passing, on the committed files:
- `npm test -- tests/balance/progression.test.mjs` — exit 0 (35 pass)
- `npm test -- tests/balance/check-map.test.mjs` — exit 0
- `npm test -- tests/balance/cli.test.mjs` — exit 0 (32 pass)
- `npm test -- tests/sim/data.test.mjs` — exit 0
- `npm test -- tests/sim/discovery.test.mjs` — exit 0
- `npm run --silent balance -- trace …` — exit 0 (above); `npm run --silent balance -- progression …` — exit 0 (above)
- `node .runs/executor-8/probe.mjs …` (the one-off script, price 3, price 2, price 1 and the tuning runs) — exit 0
- Also: `npm test -- tests/sim/dead-zone-program.test.mjs`, `tests/balance/agreement.test.mjs`, `tests/sim/acceptance.test.mjs`, `tests/balance/progression-character.test.mjs`, `tests/balance/progression-feed.test.mjs`, `tests/quality/test_function_and_file_size.py` — each exit 0; `npx prettier --check` and `npx eslint` of the two files — exit 0; `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run from PowerShell; `python` is not found from the Bash tool of this computer).

Not run: the product's full gate (`npm test` with no file), held back by the handoff; `.the-way/instruction-files/check_instructions.py` (not in the *Checks*). No test failed that did not fail by plan; the tests that fail by plan (`tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`, `end-window-lines.test.mjs`, `maps-screen.test.mjs`) were not run, nothing in my change touches what they read except the wolf numbers of two rungs, which none of them expects (`git grep` of 0.008 and 0.014 in `tests/`: none).

## Own-work check

- Requirement of the task my work most likely does not meet: the acceptance criterion, "the reference program of Las — matecznik has no rule that never acts for the measured character". It does not hold on the data of the head: at the price 3 the rule `[healthBelow(50), pressure("bandage")]` never acts (first line of the price table: 54.8 %, the pocket bandages unused, the trace of seed 1 above). It holds only once Slice 9 lowers the price to 1 (81.2 %, two turns of „Ucisk” in the first fight). The Goal states this ("keeps its rule of „Ucisk”, which acts once Slice 9 is made"), so the criterion rests on Slice 9.
- The check: the one-off script run on the data with the price laid as 3, 2 and 1, and the turns of the fight written by `show.mjs`. It showed what the table says: no purchase at 3 and 2, purchase and a healing turn at 1.
- A second requirement: "Mapa, która już stoi w grze, zachowuje swoje liczby" (row 2). No old map changed a number; two rungs this change adds changed their wolves. But the margin of the old map Las — jar moved 118 → 63, since a program written for a rung that stands before it counts on it: a program written for a rung of Las — wyręb or of Zbocze counts on every map after it, and `forestClearcut2Bandages` and `slopeBandages` play Las — jar better with the character of Las — wataha. No number of Las — jar changed and it reads `yes`; I did not retune it (an old map). I name it so that it is not read as unchanged.
- Mutation in my head: `slopeBandages` without its bandages in the take list (it happened once during the work: the program then equals the carrier, ties, pays nothing) — no test of the repository catches it, by design (D-449: the practice is data of the moment); the instrument's full run catches it as the lost practice. A `forestLairClub` without the bandages in its gear leaves the rule of „Ucisk” with nothing to press: not caught by any test, caught by the trace. I wrote no test for these, since a test that expected "tending 11" would hold a number of the moment, and a test that expected the program to name bandages would only copy its text (guidelines/testing.md, "Where the expected value comes from").

## Walk of the running product (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22 at the default window, `https://127.0.0.1:59978` (`npm run local`, since stopped), a made-up account `walk8@example.test`. State composed with the copy of Slice 7's `compose.mjs` (`SOLVED=forestEdge,forest,forestDeep,slope`, then `…,slope2`) and sent by the skill's PUT.

What changes for a player: the cards of two maps. Zbocze II reads the wolf „1,2 % szansy na minutę, 120 min spokoju od wejścia i po każdej walce — średnio co ≈ 203 min” (before „0,8 %, 180 min”); Zbocze III reads „2 % szansy na minutę, 100 min spokoju … średnio co ≈ 150 min” (before „1,4 %”). Shared code: the card, the rows of „Dokąd”, the opening rule, the map run — no code of the view changed.

| Case | By what | Verdict |
|---|---|---|
| With Zbocze solved, the row of Zbocze II in „Dokąd” reads „9 h · 10 × Kamień · bez ognia 27 min · krok 8 min” and the region „Zbocze · 1 z 6” | screen Mapy, text of the page | passed |
| Card of Zbocze II: `Żąda` 9 h and 10 stones, `Teren` 5 × 5, „bez ognia 27 min — otoczenie 0 °C”, `Czyha` „wilk · 24 zdrowia · cios 7”, „1,2 % szansy na minutę, 120 min spokoju … średnio co ≈ 203 min”, the five resources as before | click on the row, text of the page | passed |
| With Zbocze II solved: the row of Zbocze III reads „570 min · 10 × Kamień · bez ognia 25 min · krok 8 min”; its card reads „2 % szansy na minutę, 100 min spokoju … średnio co ≈ 150 min”, „otoczenie -2 °C” | same | passed |
| Entering Zbocze III with the character: the map run opens at `#/postac/1/przejscie`, „Zbocze III”, „Minuta 3” | click on „Wejdź: Agent, mapa Zbocze III” | passed |
| No console error | `playwright-cli console error` — 0 errors | passed |
| Side observation | — | the card computes the mean „co ≈ 203 min” itself from the chance and the cooldown, so the new numbers needed no text change |

What I did not check: the phone layout (360 px) — no screen or style changed; the cards of the rungs of Las — wyręb (no number of them changed; only a program was written for Las — wyręb II); a completed run of either rung; `ui_check.md` not read (no screen, style or picture changed). Requirements left to later slices: the price of „Ucisk” (Slice 9), the foundation entries (Slice 17), the view tests that fail by plan (Slices 12-15, 18). Errors outside the task's scope: none observed.

## Choices

- **A combination of two kinds of host, not one.** Each kind alone measures 5 (wyręb II) or 6 at best, under 10; the Zbocze program needs the bandages the wyręb one brings out. Rejected: a program for Las — wataha (above: flips or pays nothing), the grań rungs (pays nothing). Cost if wrong: the practice is 11 and stands on three medians; a change of any of the three programs or of the two rungs' numbers can drop it under 10 and leave Slice 9's price 1 with no point to buy it.
- **The two Zbocze rungs retuned (wolves oftener) rather than a program that wins by a better design.** Rejected: more bandages (4) and dressing below 99 (it lost 1 point of share at Zbocze II), poultices (it lost 8-30 points). Cost if wrong: the cards of Zbocze II and III differ from what Slice 7 reported; their margins are 50 and 27, as thick as the other rungs'.
- **Dressing below 70 for the wyręb program, below 90 for the Zbocze one.** Dressing below 80, 90 or 99 made the wyręb program lose to the maker (75.4 %); the Zbocze one wins at 90 and loses at 99 with 4 bandages.
- **New programs appended at the end of `REFERENCE_PROGRAMS`** so that the labels P1-P40 of every earlier table stay.
- **`clearcutMakerGroups` and `stoneCarrier` as functions**, so that `forestClearcutMaker` and `slopeStoneCarrier` keep their groups exactly (rows of the first table of both programs unchanged where a map did not change: checked by a diff against `executor-7-progression.md`) and the new programs share their text with them.
- **No test written** (above).

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md` and `walkthrough.md` (both named by `SKILL.md`); `balance/progression.mjs` lines 440-560 (`candidatesOf`, `measureFrom`, `measureMap`), `balance/engine.mjs` (`makeState`, `startOf`, `runOnce`), `balance/threads.mjs` lines 1-80, `src/browser/sim/skills.ts` lines 195-260 (how practice is paid), `src/browser/sim/types.ts` (the combat exchange), `src/browser/sim/run.ts` lines 835-870 (the events of a fight), `src/browser/sim/data/maps.ts` lines 300-720; `git show ff2cb8c7` and `06987e2f` (the earlier bandage design of the maker and of `forestLairClub`) — to see what the removal of the bandages took out.
- Read `reports/executor-7-report.md` and `executor-7-progression.md` (named by the handoff) and used `.runs/executor-7/compose.mjs`.

## Other places that state what changed

Searched for: `forestLairClub`, `forestClearcutMaker`, `slopeStoneCarrier`, "club alone", the number of reference programs ("40", "forty"), the wolf numbers 0.008 / 0.014 / "0,8 %", across the repository outside `.the-way`, `.runs`, `node_modules`, `dist`.

- Changed in the files of my *Change*: the comment of `forestLairClub` (names the bandages, „Ucisk” and where the bandages come from), the comments of the two programs and of the two functions, the two wolf rows of Zbocze II and III in `maps.ts` (their comment in the data names no wolf number).
- Found outside my *Change*, named, not changed:
  - `.claude/skills/loop2-balance/SKILL.md:121` and `:442` and `.agents/skills/loop2-balance/SKILL.md:121` and `:442`: "40 programs" and "the 40 reference programs"; there are 42 programs now. Slice 17 writes the skill (both copies).
  - `.claude/skills/loop2-balance/SKILL.md:42-50` and the copy: the list of the maps of `--map` (unchanged by this slice, already short of the rungs; Slice 17).
  - The comment above `slopeStoneCarrier` in `tests/sim/reference-programs.mjs` (in my *Change*) is unchanged and still true.
  - `foundations/decisions.md`, D-379 (the price of „Ucisk”, 3) and the lines about the exception and the bandages of D-438 / D-448: Slices 9 and 17.
- No test states the wolf numbers of Zbocze II and III or the gear of `forestLairClub`.

## Unread material

- `guidelines/testing.md`: read whole (509 lines; four reads of lines 1-125, 126-195, 196-250 and 251-509 after the first two were refused for size); the table of trust boundaries only by scanning.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`: read whole.
- `.runs/task-cycles/stopnie-drabiny/task.md`: read whole (it was read as a file, not by the ranges the Read row gives).
- `foundations/decisions.md`: D-438, D-448, D-449, D-464 (6279-6350), D-427 (13341-13357), D-379 and D-479 (7983-8076) read whole. D-451, D-457 (13614-13731) and D-485 not read: nothing of my change needed them (the lines of rungs I touched were not lengthened or shortened).
- `foundations/invariants.md:1438-1446` (instrument-game-agreement): not read; `tests/balance/agreement.test.mjs` passes.
- `balance/progression.mjs`: lines 1-70, 290-415, 440-560 and 790-870 read; the rest (fed attempts, `stockFor` internals, tables) not read whole.
- `src/browser/sim/data/items.ts:325-335` (the poultice): read the poultice and bandage rows; `skills.ts:83-94` and `345-377`: read.
- `.claude/skills/loop2-scene-art/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`: not read (no picture, effect or screen changed).
- `reports/baseline-progression.md`: not read (the margins are in `baseline-margins.md`).

## Searches not found or unclear

- The handoff's estimate of the full run (20-25 minutes) did not hold: 17 min 48 s.
- The Goal says the trace of `forestLairClub` shows "a turn of „Ucisk” raises the character's health"; the `trace` command does not list the turns of a fight or the pockets (above). I used a one-off script.
- The Goal names a route "programs written for the rungs of Las — wyręb" in the plural; the data hold one rung of Las — wyręb (`forestClearcut2`).
- The Goal's "the practice of „Opatrywanie małych ran” the maps before Las — matecznik gave with the overlay of price 1" is the same number as with price 3 (11); the price changes what is bought, not the practice. I give the number and the purchase.
- The instrument has no flag for an overlay in `progression` (`help` lists none), so the prices were measured with the one-off script, which calls `measureProgression` and lays an overlay as the command `check-map` does (`balance/overlay.mjs`).
- `python` is not found from the Bash tool of this computer; the foundation check ran from PowerShell.
- `rg` is not installed; searches were made with `git grep` and the Grep tool.
- The system clock of this session ran slower than the waits of the tools; the times above are read from the clock of the files and of `date` at the start and the end of each run.

## Working copies

- `.runs/executor-8/` (ignored by git) stands: the one-off scripts `probe.mjs` (the measurement and the cache of its rows), `char.mjs`, `show.mjs`, `dig.mjs`, `dig2.mjs`, `stk.mjs`, `quick.mjs`, `q1-q5.mjs`, the overlays `ov/*.json`, the outputs of the runs (`g0.out`, `g1.out`, `g2.out`, `b5.out`, `progression.md`, `f1.*`), the traces (`trace-*.out`, `show-*.txt`) and the logs of the checks (`t-*.log`). They are the evidence of the numbers above and are left for the cycle to remove. The cache of rows (1.5 GB) was deleted.
- `.playwright-cli/` was deleted; the Playwright session was closed and `npm run local:stop` ended the start (1 start stopped); the database directory under `.runs/local-start/` stays until the next start removes it.

## Defects left uncorrected

- none observed in the slice's scope.
