# Report of the author — proby-podrozy

**Status:** done with concerns

**The stop that fired:** "in the final check a threshold is unmet". On the seeds 101-200, with the final numbers, the sensible character died before minute 1800 in 89 of 100 worlds (fresh) and in 79 of 100 (grown); the threshold is 90. Every other threshold is met and no other stop fired. On the tuning seeds 1-100 the same numbers gave 94 and 91. I stopped tuning there, ran nothing more on 101-200 and committed these numbers.

What the human decides: whether to play with these numbers now or to have them tuned further.

- Play with them (my recommendation): the better program leads far farther (1.5 and 4.25 times) and fights end almost every journey; 21 of 100 grown characters live past minute 1800, which the human may or may not feel as too long. D-1625 already says the numbers are corrected after the author has played. Cost: the goal number of the task stays unmet for the grown mage.
- Tune further: needs the second set of numbers (the chance of an attack), since with a quiet near zero the wait for an attack comes almost only from the chance. Round 4 tried a bear chance of 0.01 with a shortest quiet of 0 and gave 93 of 100 for the grown mage on the tuning seeds, the same as without it, so a larger change would be needed, and new check seeds.
- The shortest quiet at 0 (round 3: 94 and 93 on the tuning seeds) is not open without changing D-1162, which rejects attacks with no shortest time between them.

## Numbers changed (`src/browser/sim/data/lands.ts`)

| number | before | after |
| --- | --- | --- |
| `opponentGrowthPercent` | 2 | 2.3 |
| `quietShorterPerTile` | 2 | 4 |
| `shortestQuietMinutes` | 40 | 5 |

Unchanged: `JOURNEY_QUIET_MINUTES` 120, every `chancePerMinute` and `fromTile`.

Growth 2.3 is the most the stop on health allows: nearer than 100 tiles the fox has at most 98 health and the wolf at most 79 (computed at 99 tiles).

## The four pairs on seeds 101-200

### Today's numbers (growth 2, 2 per tile, shortest 40)

| pair | farthest: median (10th–90th) | minutes: median (10th–90th) | fox | wolf | bear | cold | hunger | alive at 3600 | fights | won | fled | left after 40 rounds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fresh careless | 14 (10–21) | 155.5 (109–292) | 24 | 71 | 3 | 2 | 0 | 0 | 102 | 4 | 0 | 0 (0.0 %) |
| fresh sensible | 27 (17–37) | 1279.5 (737–2426) | 23 | 51 | 14 | 10 | 2 | 0 | 987 | 506 | 393 | 0 (0.0 %) |
| grown careless | 17 (12–30) | 233 (185–326) | 6 | 45 | 7 | 40 | 2 | 0 | 135 | 77 | 0 | 0 (0.0 %) |
| grown sensible | 98 (57–133) | 1987.5 (593–3007) | 9 | 42 | 39 | 2 | 4 | 4 | 2064 | 1015 | 959 | 0 (0.0 %) |

Tiles of the deaths:

- fresh careless: fox 11 11 11 11 12 12 13 13 14 14 14 14 14 14 15 15 15 15 16 17 17 18 18 19; wolf 7 8 8 8 9 9 9 9 10 10 10 10 10 10 10 11 11 11 11 12 12 12 12 12 12 12 12 12 12 12 13 13 13 13 13 13 13 13 14 14 14 14 14 15 15 15 15 15 15 15 15 16 16 16 17 17 18 18 18 19 20 20 20 21 21 21 22 22 22 24 24; bear 20 31 33; cold 9 12
- fresh sensible: fox 11 13 14 16 18 18 20 24 25 25 26 26 28 28 30 30 30 31 31 32 32 39 54; wolf 13 16 16 17 17 17 17 18 18 18 19 19 19 20 20 20 21 21 22 22 22 24 25 25 26 26 27 27 27 27 28 28 28 29 29 29 30 30 30 30 31 31 32 32 33 33 34 35 37 54 59; bear 21 26 26 26 28 29 29 29 31 32 33 36 43 45; cold 9 10 17 21 24 30 37 39 50 58; hunger 32 33
- grown careless: fox 11 13 13 14 16 24; wolf 9 9 11 11 14 15 15 15 15 15 15 15 15 16 17 17 17 17 18 20 20 20 20 21 21 22 23 23 23 23 24 25 25 25 26 26 26 28 28 29 30 30 31 31 35; bear 20 21 24 30 30 31 34; cold 11 11 11 12 12 12 12 12 13 13 13 13 13 13 14 14 14 14 14 14 14 14 14 15 15 15 15 16 17 18 19 19 20 20 21 22 23 24 24 35; hunger 20 21
- grown sensible: fox 71 88 93 93 96 101 111 125 142; wolf 57 58 72 74 75 75 87 88 89 91 93 94 96 99 99 99 102 102 105 105 105 107 111 111 112 112 117 117 118 122 122 125 125 126 126 129 130 133 137 138 146 153; bear 36 41 47 48 49 51 55 56 56 57 57 58 58 59 59 60 62 69 69 70 80 81 82 83 86 89 96 99 109 115 116 117 117 119 122 129 129 137 138; cold 97 119; hunger 26 70 110 138

### Final numbers, played with the built game (growth 2.3, 4 per tile, shortest 5)

| pair | farthest: median (10th–90th) | minutes: median (10th–90th) | fox | wolf | bear | cold | hunger | alive at 3600 | fights | won | fled | left after 40 rounds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fresh careless | 14 (10–20) | 139 (90–261) | 26 | 71 | 2 | 1 | 0 | 0 | 103 | 4 | 0 | 0 (0.0 %) |
| fresh sensible | 21 (14–33) | 1009 (528–1909) | 23 | 61 | 11 | 5 | 0 | 0 | 817 | 473 | 249 | 0 (0.0 %) |
| grown careless | 16 (12–25) | 209 (154–322) | 7 | 60 | 3 | 30 | 0 | 0 | 145 | 75 | 0 | 0 (0.0 %) |
| grown sensible | 68 (40–106) | 1255.5 (448–2171) | 15 | 44 | 41 | 0 | 0 | 0 | 1750 | 902 | 748 | 0 (0.0 %) |

Tiles of the deaths:

- fresh careless: fox 10 11 11 11 12 13 13 14 14 14 14 14 14 14 14 15 15 15 15 15 16 17 17 18 18 19; wolf 6 6 7 7 8 8 9 9 9 9 10 10 10 10 10 10 11 11 11 11 11 11 11 11 12 12 12 12 12 12 12 12 12 13 13 13 13 13 13 13 14 14 14 14 14 14 14 14 15 15 15 15 15 15 16 16 16 16 16 17 17 18 19 20 20 21 21 21 21 24 24; bear 31 32; cold 10
- fresh sensible: fox 12 14 14 14 15 15 16 16 16 16 17 18 19 24 24 25 26 26 28 29 31 38 52; wolf 11 13 13 14 14 14 14 14 14 15 15 15 15 15 15 16 16 16 17 18 18 18 18 18 18 19 19 19 19 20 21 21 21 21 21 22 22 22 23 23 23 23 23 24 25 25 26 26 26 27 27 28 28 28 30 32 33 33 36 39 41; bear 21 21 22 27 28 30 32 32 34 34 34; cold 12 21 24 27 33
- grown careless: fox 11 13 14 19 20 24 24; wolf 9 9 10 11 11 12 12 13 13 13 14 14 14 14 15 15 15 15 15 15 15 15 16 16 16 17 17 17 18 18 18 19 19 19 19 19 19 20 20 20 21 21 21 21 21 21 22 22 23 23 23 24 24 25 26 27 31 31 32 34; bear 20 31 33; cold 11 11 12 12 12 13 13 13 13 13 13 13 13 14 14 14 14 14 14 14 15 15 16 16 16 19 20 21 23 35
- grown sensible: fox 33 44 50 57 58 59 59 68 69 70 73 77 84 111 115; wolf 38 43 45 49 49 49 52 52 56 56 58 62 68 70 70 70 71 71 77 77 78 78 81 81 83 83 85 88 88 92 93 93 94 95 96 97 97 100 106 106 106 107 118 122; bear 25 30 32 36 37 38 39 40 40 42 42 43 46 48 48 52 52 53 53 54 55 56 57 57 57 60 61 61 66 66 68 73 74 76 83 85 86 90 95 106 121

The columns fox, wolf and bear are the characters each opponent killed. Creatures beaten by the character, same runs:

| pair | today: fox / wolf / bear | final: fox / wolf / bear |
| --- | --- | --- |
| fresh careless | 0 / 4 / 0 | 0 / 4 / 0 |
| fresh sensible | 207 / 299 / 0 | 201 / 272 / 0 |
| grown careless | 28 / 49 / 0 | 28 / 47 / 0 |
| grown sensible | 302 / 705 / 8 | 255 / 635 / 12 |

Fights that ended after 40 rounds: 0 in every pair, in both runs.

Verdicts of the final check:

- ok  fresh: farthest 1.50 times the careless one
- NOT fresh: 89 dead before 1800, 84 of them in a fight
- ok  fresh: median 1009 minutes
- ok  fresh: 0 dead before the 10th tile
- ok  fresh: stop: cold and hunger 5, fights 95
- ok  grown: farthest 4.25 times the careless one
- NOT grown: 79 dead before 1800, 79 of them in a fight
- ok  grown: median 1255.5 minutes
- ok  grown: 0 dead before the 10th tile
- ok  grown: stop: cold and hunger 0, fights 100
- ok  fresh careless: stop: 0 of 103 fights ended after 40 rounds
- ok  fresh sensible: stop: 0 of 817 fights ended after 40 rounds
- ok  grown careless: stop: 0 of 145 fights ended after 40 rounds
- ok  grown sensible: stop: 0 of 1750 fights ended after 40 rounds

Verdicts of today's numbers on the same seeds:

- ok  fresh: farthest 1.93 times the careless one
- NOT fresh: 80 dead before 1800, 71 of them in a fight
- ok  fresh: median 1279.5 minutes
- ok  fresh: 1 dead before the 10th tile
- ok  fresh: stop: cold and hunger 12, fights 88
- ok  grown: farthest 5.76 times the careless one
- NOT grown: 38 dead before 1800, 35 of them in a fight
- NOT grown: median 1987.5 minutes
- ok  grown: 0 dead before the 10th tile
- ok  grown: stop: cold and hunger 6, fights 90
- ok  fresh careless: stop: 0 of 102 fights ended after 40 rounds
- ok  fresh sensible: stop: 0 of 987 fights ended after 40 rounds
- ok  grown careless: stop: 0 of 135 fights ended after 40 rounds
- ok  grown sensible: stop: 0 of 2064 fights ended after 40 rounds

## Rounds on seeds 1-100

| | growth | per tile | shortest | bear chance | fresh: times farther / dead before 1800 / median min | grown: times farther / dead before 1800 / median min |
| --- | --- | --- | --- | --- | --- | --- |
| today | 2 | 2 | 40 | 0.005 | 2.08 / 77 / 1188.5 | 6.93 / 43 / 1880 |
| round 1 | 2.3 | 4 | 15 | 0.005 | 1.77 / 94 / 944.5 | 4.60 / 77 / 1298.5 |
| round 2, taken | 2.3 | 4 | 5 | 0.005 | 1.77 / 94 / 930.5 | 4.30 / 91 / 1172.5 |
| round 3 | 2.3 | 4 | 0 | 0.005 | 1.77 / 94 / 930.5 | 4.00 / 93 / 1033 |
| round 4 | 2.3 | 4 | 0 | 0.01 | 1.77 / 94 / 923.5 | 3.63 / 93 / 857 |

Round 2 already met every threshold on the tuning seeds. Rounds 3 and 4 were run for a wider margin. All four rounds are used. Round 2 was chosen before any run of the final numbers on 101-200; the baseline on 101-200 had been seen by then. After the numbers were built in, seeds 1-100 gave the same table as round 2.

## The probe

`.runs/proby-podrozy/`, outside git, stays: `probe.mjs` (one part), `run.mjs` (all pairs), `summary.mjs`, `programs.mjs` (the two programs, frozen before round 1), `character-*.json`, `build-characters.mjs`, `results/`. `frozen.sha256` holds the digests, checked again before the final run. The programs were developed on seeds 301-320 only. "Sensible" rests under 45 nature energy, which is the reserve for a dodge and „Podmuch”. On 301-320 every rule of a sensible program that "To do" 2 names fired for both characters; „Ucisk” with a bandage never did.

How the characters were built: by the instrument's mode `progression`, with the sensible program added as a reference program. For the grown mage a copy of Las — naganka without an opener stands as a map after the last one. **The build of the grown mage differs from a plain run of the instrument:** on each map only that map's best program was counted, taken from the saved full measurement of commit 092ce3bf (`.runs/pomiary/full/progression-092ce3bf.txt`), by a load hook in the probe; no file of `balance/` changed. The best programs of today's tree were not measured anew. Changes of the game and of `balance/` since that commit could in principle give another best program somewhere; I judged that they touch the cook only and did not prove it. The fresh mage was built with every program counted.

## Foundation entries

| entry | mark | English | Polish |
| --- | --- | --- | --- |
| D-151 | row 1 | „Zdrowie przeciwnika” takes numbers 0-100 also where an opponent on a journey has more health. | „Zdrowie przeciwnika” przyjmuje liczby 0–100 także wtedy, gdy przeciwnik w podróży ma więcej zdrowia. |
| D-146 | row 2 | The limit of 40 rounds holds on a journey as on a map, however strong the opponent. | Granica 40 rund obowiązuje w podróży tak jak na mapie, bez względu na siłę przeciwnika. |
| D-1625 (new) | projected | The balance instrument does not measure journeys; an agent's trials give the first numbers and the author's playing corrects them. | Przyrząd do balansu nie mierzy podróży; pierwsze liczby dają próby agenta, a poprawia się je po zagraniu przez autora gry. |

Added by me, mark `the cycle's`:

- D-146 and D-151 now name `derives from D-1162` in *Relations*.
- D-1625 takes `derives from D-1160 · derives from D-1162` in place of the `TODO`, and this pair of examples in *Verification*, which says that no invariant and no test checks any part of it:
  - complies: the growth of the opponents of a journey changed after the author of the game has played journeys, with no journey in the balance instrument
  - violates: a mode of the balance instrument that plays journeys and says how far a program gets

D-1162, D-142 and D-1161 need no change.

## Files and commits

- `9ddd015b6` fix(sim): `src/browser/sim/opponent.ts` +4 -3
- `932c55815` docs: `foundations/decisions.md` +26 -6, `tests/sim/data.test.mjs` +1 -0 (a line `decision:` for D-151)
- `3c22b0516` feat: `src/browser/sim/data/lands.ts` +4 -4, `tests/sim/journey-attacks.test.mjs` +49 -28 (one new test, for D-146), `tests/view/combat-line.test.mjs` +2 -2, `tests/view/fight-strength.test.mjs` +1 -1, `tests/view/opponent-row.test.mjs` +2 -2, `.claude/skills/loop2-play/SKILL.md` +1 -1, `.agents/skills/loop2-play/SKILL.md` +1 -1

## Checks

- `npm test -- <file>`, after the last change: `tests/sim/journey-attacks`, `tests/sim/data`, `tests/view/combat-line`, `tests/view/fight-strength`, `tests/view/opponent-row` (`.test.mjs`): exit 0 each.
- Before their expectations followed the numbers, the last three failed with exit 1 (99/99 read 104/104; 34 read 35; the share of the bar). In the same loop 52 files ran with exit 0: the `*journey*` tests of `tests/sim` and `tests/view` and the neighbours named in the loop. They ran on the final numbers and code.
- The new test for D-146 first failed with exit 1 through a fault of the test itself (the health was set before the minute of the attack and was capped); corrected, it passes. It was not run against a broken limit.
- Deliberate break: `opponent.ts` back to percent with a growth of 2.3. `tests/sim/journey-attacks` exit 1 (271 for 272). An earlier run of this break passed, since no test reached a distance where the error shows; I then added the fox at 350 tiles.
- `npm run typecheck`, no error printed. `npx eslint` on the changed files, exit 0. `npx prettier --check` on the changed files: clean except the two copies of the play skill, which fail at the base too.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- Not run: the whole suite and `tests/quality` (left to GitHub by the handoff), and the browser tests.

**Long runs:** the build of the grown mage, `node build-characters.mjs grown`, ran about 31 minutes on 8 threads before I stopped it. The balance skill limits a measurement on this computer to 15 minutes; I noticed the limit late. I did not order it on GitHub, which needs a push. Two narrower versions were cut off at their own limits of 860 and 590 seconds. With only each map's best program counted it took 115 seconds, resting on the lines the earlier runs had saved.

**Own-work check:** the requirement most likely unmet was "dies before minute 1800 in at least 90 of 100 worlds". Checked by the final run on 101-200: unmet, 89 and 79.

**Walk:** not made by me. The change alters what a player sees, and the walks in a browser ("To do" 6) are left to the separate agent.

## Choices

- Shortest quiet 5, not 0: D-1162 rejects no shortest time. 5 minutes are room for one meal (3 minutes) or one „Otul” (5). Cost if wrong: the grown mage lives longer.
- Growth counted in whole tenths of a percent (`opponent.ts`): 2.3 is not exact in binary, so halves far from the camp were rounded down against the stated rule. Rejected: a growth of 2.25, exact but never tried. Cost: a growth with two decimals would be rounded silently; the comment at the number says one decimal at most.
- The sentence of D-151 is held by the existing test of the range 0-100, which does not play a journey.
- `tests/view/opponent-row` now fights at 18 tiles, not 20, so that the bar still stands at one half.

## Reaches beyond the dispatch

Read or imported: `balance/` (`character`, `progression`, `progression-refusals`, `stock`, `engine`, `threads`, `overlay`, `lines`, `counted-programs`, `describe`, `fingerprint`, `cli`), `tests/sim/reference-programs.mjs`, the skill loop2-balance, files of `src/browser/sim/`; in the main checkout, read only, `.runs/pomiary/full/` and the file names of `.runs/pomiary/saved/`. Changed outside the dispatch: `src/browser/sim/opponent.ts`.

## Working copies

`.runs/author/` in the worktree held small scripts and outputs; removed. No worktree was made. In the probe's directory I removed my first scratch trials; `t-fresh-*` and `t-grown-*` (seeds 301-320) stay.

**Other places that state what changed:** searched the tracked files outside `.the-way` for the three names of the numbers, "2 fewer", "never under 40", "two percent", "forty", "99/99" and the quiet of a journey in minutes. Found and changed: both copies of the play skill and the tests above. No other place found.

**Unread material:** none

**Searches not found or unclear:** none

## Problems observed

- A test run rebuilds `dist`, so the first start of the final run on 101-200, made beside a running test loop, failed with a missing module and gave no summary. I deleted its folder and ran it again once the loop had ended.
- The results on the two sets of seeds differ much for the grown mage (91 and 79 of 100). I did not look for a cause.
