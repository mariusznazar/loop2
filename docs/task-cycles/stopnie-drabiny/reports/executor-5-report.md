# Report of the executor of Slice 5 — Pustkowie harder than Las, and Pustkowie — legowisko after it

**Status:** done with concerns (the concerns are listed under "Problems as observed" — one test of the view fails on the slice's base too; the margin of Pustkowie — legowisko stays thin as it was).

**Commit:** `bd2925de` on `task/stopnie-drabiny` (base `a9fa0129`).

**Files changed:** `src/browser/sim/data/maps.ts` (+5 −5). `tests/invariants/test_map_run_tiles.py` and `tests/sim/saved-game-suppression.test.mjs` are unchanged: no number they write out changed (the stock of the berry stays 6 on both maps; Pustkowie's streak stays 196 minutes, and the cases of the saved-game test that rest on it still pass).

## Each changed number

1. **Pustkowie (`wasteland`) — `ambientTemperature`: 5 → -5** (degrees Celsius). No other number of Pustkowie changed: grid, entrance, `stepMinutes` 5, berry (density 0.3, stock 6, renewal 60), streak 196, `carryIn` 10, kinds of resources and attackers, lack of sticks stay. The comment above its row lost "so it is the one map let through as not harder than its opener (D-448)" and says now that its frost is what makes it harder than Las.
2. **Pustkowie — legowisko (`wastelandDen`): no number changed.** Its check stays `yes` in both columns with the changed Pustkowie (98 % against Pustkowie's best of 100 %, margin 10 runs, the same as at the base), so by the second exception of task To do 3 nothing was due. Its comment is unchanged because its numbers are.

## The shares and margins of both maps (full run, seeds 1-500; table in `.runs/task-cycles/stopnie-drabiny/reports/executor-5-progression.md`)

| Map | Opener | Opener's best share | Best share with the opener's character | Margin (runs of 500) | Base margin |
|---|---|---|---|---|---|
| Pustkowie | Las | 94 % | 86.4 % (432 of 500; the bound is 469) | **38** | −30 (read `no`) |
| Pustkowie — legowisko | Pustkowie | 100 % | 98 % | **10** | 10 |

Pustkowie's own best share (its own character) is 100 % (P33); `Can be solved` is `yes` for both. Every map of the run reads `yes` in `Can be solved` and in `Harder than the opener`; 16 maps stand in the data. Margins of all maps in runs of 500, computed as the baseline file shows: Las 126, Las — głębiej 6, Las — wataha 231, Las — głębiej II 14, III 41, IV 68, Las — wyręb 75, Las — wyręb II 43, Pustkowie 38, Pustkowie — legowisko 10, Zbocze 55, Zbocze — grań 168, Las — matecznik 233, Las — jar 118, Martwa strefa 272. Every other map's shares equal those of Slice 4's table (no map after Pustkowie moved: the practice its first solving pays is unchanged).

## The comparison of D-468 for Pustkowie (`pustkowie-otul.md`)

Command: `npm run --silent balance -- progression --maps wasteland --thing-program wastelandWrap --holder-programs forestSettledWrap,forestClearcutStay,forestClearcutRoam,wastelandDenFight,wastelandDenGust,forestClearcutMaker,slopeStoneCarrier,slopeRidgeFire,slopeRidgeTunic,forestLairClub --out .runs/executor-5/pustkowie-otul.md` (the program that casts „Otul” written for Pustkowie is `wastelandWrap` = P33; the holders are the other programs of the data that contain the rule „Otul”, found by reading each reference program for the `wrap` action: P27, P31, P32, P34–P40). Output file: `.runs/executor-5/pustkowie-otul.md`.

| Row | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths |
|---|---|---|---|---|
| without „Otul” (best of the other programs that count on Pustkowie) | P22 | 91.8 % | 281 | cold 41 |
| with „Otul” | P33 | 100 % | 227 | none |

The row without „Otul” solves 459 seeds of 500 (one seed or more, as the Goal asks). Base for the same row: P22 94.6 %.

## The time of the full run

`npm run --silent balance -- progression --out .runs/executor-5/progression.md` — started 2026-12-06 14:27:28, ended 14:35:27: **7 min 59 s**, counting on 19 threads (the default; nothing else of mine ran beside it). The comparison run above: 14:24:35 – 14:27:28 (2 min 53 s), 19 threads. Neither ran over 15 minutes. The Goal's estimate of 20-25 minutes was too long for this computer by a factor of about three.

## Checks (command → exit code)

| Check | Exit code |
|---|---|
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 (5 pass) |
| `npm test -- tests/sim/discovery.test.mjs` | 0 (56 pass; covers `first-exploration-discovery` on every map) |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 (6 tests OK) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66 pass) |
| `npm test -- tests/balance/check-map.test.mjs` | 0 (8 pass) |
| `npm test -- tests/balance/progression.test.mjs` | 0 (35 pass) |
| `npm test -- tests/view/end-window.test.mjs` | 0 (15 pass) |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 (12 pass) |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 (5 tests OK) |
| `npm test -- tests/view/maps-screen.test.mjs` | **1** (53 pass, 1 fail) — fails on the base `a9fa0129` too, same message, see below |
| `git ls-files -z \| xargs -0 rg -U -n "one\s+map\s+let\s+through\s+as\s+not\s+harder"` | **127** — `rg` is not on the PATH of the shell of this computer. The equivalent search ran two ways: the Grep tool (ripgrep, multiline, whole worktree outside `.runs/`) found no match; a PowerShell read of every file `git ls-files` lists, matched with the same pattern, found 0 files. The check "finds nothing" holds by those two. |
| `npm run --silent balance -- progression --maps wasteland --thing-program … --out …` | 0 (file written, "wrote 1 file") |
| `npm run --silent balance -- progression --out .runs/executor-5/progression.md` | 0 (file written, "wrote 1 file") |

Held back by the handoff: the full gate (`npm test` with no file); not run. The foundation check and the instruction-files check were not run (not in the slice's *Checks*; not run by `npm test -- <file>`).

No test was written first: the change is one number of data, and no test of the repository expects it (D-449); a test that expected `-5` would hold a number of the moment and check nothing worth keeping (section 2 of the method).

## The tuning (how the number was found)

The numbers that may change were tried with an overlay laid on `MAPS` in memory by a script of mine, `.runs/executor-5/tune.mjs` (untracked; it calls `measureProgression` of the instrument on a shortened order of maps, which is exact for the column "Best share with the opener's character", since that character is built from the maps before Las alone). Shares of the best program with Las's character, seeds 1-500, a subset of 17 programs for the quick scan, all 40 for the two full-order runs:

| `ambientTemperature` | best share with Las's character | run |
|---|---|---|
| 5 (base) | 100 % | full order |
| -3 | 99.6 % | subset |
| -4 | 96.4 % (reads `no`; Pustkowie — legowisko `yes`, margin 10) | full order |
| **-5** | **86.4 %** | full order |
| -6 | 52.4 % | subset |
| -7 | 40 % | subset |
| -8 | 1.4 % | subset |
| -10 | 0 % (nothing solves it) | shortened order, all 40 programs |

At -5 every program written for a map up to Pustkowie that casts „Otul” gets less than Las's 94 % (P33 86.4 %, P32 74.8 %, P40 63.6 % …) with Las's character, while with Pustkowie's own character (more practice from the maps between Las and Pustkowie) P33 stays at 100 %, which is why Pustkowie — legowisko, measured against it, needed no change. The other levers of the Choice (carry-in cap, berry density, step minutes) were not tried: one number passed.

## Own-work check

- **Requirement most likely unmet:** "Pustkowie … can be passed without „Otul” with wood carried in" and "every other map keeps `yes`" (a colder Pustkowie could close the way without „Otul”, and a changed first solving of Pustkowie could move the practice of the maps after it).
- **Check:** the comparison run above, and the full run. **Showed:** the row without „Otul” solves 91.8 % (P22); all 16 maps read `yes` twice; the shares of every map after Pustkowie equal Slice 4's.
- Second requirement: "never refuses entry": in the running game an empty program enters Pustkowie (below, walk).

## The walk in the running game (`.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/walkthrough.md`)

The change alters what a user sees: the card and the body row of Pustkowie show the new frost. Where checked: Windows 11, Chromium through `playwright-cli` 0.1.22, `https://127.0.0.1:53952` (`npm run local` of this worktree), a made-up account `walk5@example.test`, a saved game composed by the game's own functions with Skraj lasu, Las and Pustkowie solved (`.runs/executor-5/compose.mjs`, checked with `loadSavedGame`, sent by `PUT /api/saved-game`).

| Case | By what | Verdict |
|---|---|---|
| The card of Pustkowie shows the new frost and the shorter time without fire | screen Mapy, `#/mapy/wasteland`, text of the card | right: "bez ognia 23 min — otoczenie -5 °C"; the list row reads "196 min · ⊘ wnosisz 10 · bez ognia 23 min"; streak 196 min, grid, entrance, step, berries and „wnosisz najwyżej 10" unchanged |
| A map run of Pustkowie enters, runs and cools as -5 °C says | „Wejdź: Agent, mapa Pustkowie" with an empty program; reading of the page | right: "Minuta 5" → "Minuta 13", temperature 36,5 °C at minute 5 and 35,9 °C at minute 13 (37 − 13 × 0.084 = 35.9: cooling 0.002 × 42 °C below 37); no console error |
| Pustkowie does not refuse entry without „Otul" | the same click, a program with no rule | right: it entered with no rule and the sentence "Czeka — żadna reguła nie pasuje" |
| The card of Pustkowie — legowisko is as it was | `#/mapy/wastelandDen`, text of the card | right: "bez ognia 31 min — otoczenie 5 °C", bear 70 health, 2 % per minute, 50 min calm, 240 min streak |
| A map run of Pustkowie — legowisko enters and runs | „Wejdź: Agent, mapa Pustkowie — legowisko" | right: "Minuta 6", temperature 36,6 °C (37 − 6 × 0.064 = 36.6), no console error |
| Side observation | — | the catalog shows "Las · 2 z 11" and "Pustkowie · 1 z 3" (Slice 4's rung counted); nothing else noticed |

**What I did not check:** a map run of either map to its end (the measurement and the saved-game test cover the solving); the phone layout and a screenshot (no layout or code of the view changed, only a number the card prints; `ui_check.md` not read for that reason); a player's saved game from before the change loaded on the new number (the saved-game test loads documents the game makes now; the check of tiles reads grid and stock, not the temperature, so a saved map run on Pustkowie loads — by reading `saved-game.ts:663-694`, and by the test of the load of Pustkowie's runs passing); the requirements of the task left to later slices: D-448/D-438/skill text (below). No case fell wrong.

## Other places that state what changed

Searched: the whole repository outside `.the-way` for "Pustkowi", "wasteland", "let through", "not harder than", "exception"; the phrase of the *Checks* (no match); Pustkowie's temperature in the foundation, guidelines and tests (none cites it outside the data).

- Changed: the comment above `wasteland` in `src/browser/sim/data/maps.ts`.
- Named, outside my *Change*, not changed:
  - `foundations/decisions.md` D-448: the paragraph "Pustkowie is let through as the one map … Las. The exception ends with …" (line 6306), the *Verification* line "Pustkowie reading „not harder than the opener" … Pustkowie let through after a change of its numbers that still measures it not harder than Las" (6312) and "Pustkowie let through as not harder than Las by a later change … Pustkowie taken as harder than Las with no measurement that shows it" (6313), and the *Rationale* sentences "Pustkowie's exception is the cycle's answer …" and "Accepted with it: the check says nothing of Pustkowie until the exception ends" (6316).
  - `foundations/decisions.md` D-438 *Rationale*: "the one map let through by name, Pustkowie (D-448), is the cycle's answer to the conflict …" (6295).
  - `.claude/skills/loop2-balance/SKILL.md:284-285` and `.agents/skills/loop2-balance/SKILL.md:284-285`: "Pustkowie reads `no` there and is let through, the one map D-448 names, until a change of its numbers makes it harder than Las … any other `no` is a failure" — both copies written by Slice 17 by the handoff.
  - D-448 *Rationale* quotes the measurement of 2026-11-25 and the trials at 0 °C and -3 °C: records of an earlier measurement, left as they stand.

## Problems as observed

- `tests/view/maps-screen.test.mjs` fails with `expected ["Las · 0 z 10"], got ["Las · 0 z 11"]` (case "with no map named the catalog holds the open maps alone …", line 229). On the base `a9fa0129` (a working copy of it in `.runs/executor-5/base`, `.the-way` copied, `node_modules` joined, then removed) the same case fails with the same message: 53 pass, 1 fail, exit 1. Cause (read from the message and the data, not changed): Slice 4's rung makes Las count 11 maps. The handoff names three view tests that fail by plan (`map-lines`, `catalog-lines`, `map-catalog`); this fourth is not named. Not mine to repair (outside my *Change*).
- The margin of Pustkowie — legowisko, 10 runs, is as thin as at the base. It rests on Pustkowie's own best of 100 % against the legowisko's 98 %; a later change that lowers Pustkowie's best with its own character below 98 % turns it to `no`.
- The temperature is a cliff, not a slope: -4 → 96.4 %, -5 → 86.4 %, -8 → 1.4 %, below -9 nothing solves it with „Otul" alone (guess of the mechanism: the first 20-minute exploration and the 5-minute cast cool the body below 35 °C, and the spell's 0.1 °C a minute leaves little to warm it again; not verified beyond a trace at -10, where the body stayed under 35 °C and died of cold at minute 309). Choosing -5 leaves 38 runs of margin and room above the cliff; a later change of Otul or of the cooling would move it.
- `rg` is missing on the PATH of the shell of this computer, so the command of the *Checks* cannot run as written.

## Choices

- **-5 °C as the one number**, not -4.5 or a combination with the berry or the carry-in cap: -4 does not pass (96.4 %), -5 passes with 38 runs and leaves the legowisko untouched; a combination would have changed more numbers than the check needs (To do 3, D-449). Rejected: -6 (52.4 % in the subset; more room, but leaves less margin for the wood-carrying row and moves toward the cliff). Cost if wrong: a later retuning of the cold, nothing saved is affected (no saved-game version change; the check of tiles in `saved-game.ts` does not read the temperature).
- **No change to Pustkowie — legowisko:** it keeps `yes` (see above); the second exception of To do 3 did not apply.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (named by the method), `src/browser/sim/body.ts`, `run.ts`, `spells.ts`, `data/actions.ts`, `data/balance.ts`, `data/items.ts`, `data/campfire.ts`, `src/browser/sim/map-card.ts`: to understand the cooling, the spell and the card, for the choice of the lever and the walk.
- `balance/progression.mjs`, `balance/cli.mjs`, `balance/threads.mjs`, `balance/overlay.mjs`, `tests/sim/reference-programs.mjs`, `tests/sim/understanding-fixture.mjs`, `.claude/skills/loop2-play/compose-state.mjs`: to build the tuning script, find the programs that cast „Otul" for the `--holder-programs` list and compose the state of the walk.
- `tests/sim/saved-game-suppression.test.mjs` lines 1-290 and the docstring of `tests/invariants/test_map_run_tiles.py`: to see what number each test writes out.
- `git.md` of the user's rules, shown by a hook before the first git call.

## Working copies

- `.runs/executor-5/` (my directory for working copies, ignored by git) stands: the tuning script `tune.mjs`, `compose.mjs`, the overlays `c3.json … c8.json`, `base.json`, `cold*.json`, `berry01.json` (unused), the outputs `scan1.out`, `full1.out`, `batch1.out`, `pustkowie-otul.md`, `progression.md`, `final-times.txt`. They are the evidence of the shares above and are left for the cycle to remove. The working copy of the base commit (`.runs/executor-5/base`) was removed with `git worktree remove` after its `node_modules` junction was taken off.
- `.playwright-cli/` made by the walk was deleted; the local start was stopped (`npm run local:stop`: 1 start stopped); its database directory `.runs/local-start/36420-53952-b1e26f1024db1d5d/` stays until the next start removes it, as the skill says.

## Unread material

- `foundations/decisions.md` D-206 and D-386: read the first 2500 characters of each line (some long lines of the *Verification* and *Rationale* of D-386 may be cut); D-485 (new): not read, since no fact of the slice rests on it (the line stays at one rung where it is, Slice 4's).
- `foundations/invariants.md:297-307` (map-run-tiles) and `:1048-1056` (save-version): not read; I read the docstring of `tests/invariants/test_map_run_tiles.py` and the load code `src/browser/sim/saved-game.ts:655-700`. `first-exploration-discovery` (1388-1396): read.
- `.runs/task-cycles/stopnie-drabiny/reports/baseline-progression.md`: read by search for the Pustkowie rows and the second table, not whole.
- `.the-way/task-cycle/change/ui_check.md`: not read (no screen or style changed; the walk read a number the card prints).
- `.claude/skills/loop2-scene-art/SKILL.md`: not read (no picture or effect touched).

## Searches not found or unclear

- `rg` is not installed in the shell used for the *Checks* command; the command cannot run as written.
- The handoff gives the program of „Otul” written for Pustkowie and the other programs of „Otul" only by description; I took them by reading the reference programs for the `wrap` action (P33 and P27, P31, P32, P34–P40). The *Checks* line names no list.
- The handoff's estimate of the full run (20-25 minutes) did not hold: 8 minutes.
- D-485 not looked up (see Unread).
