# Report — executor of Slice 15 (task cycle `sciany-drabiny`)

**Status:** questions

**Note:** nothing is committed. A program of Zbocze that takes „nosidło ze skóry” from a stock makes the mode `progression` throw `send: map forestClearcut is not available`; the cause is a defect of `balance/progression.mjs`, outside this slice's *Change*. With a one-line temporary edit (reverted) the rest of the slice looks feasible on seeds 1-100.

## Questions

### 1. May this slice repair the fed stock attempt in `balance/progression.mjs`?

**What the plan expected.** Slice 15 changes `items.ts`, `maps.ts`, `reference-programs.mjs` and `test_map_run_tiles.py`, and measures with the instrument as it stands.

**What I found.** `fedAttempt` (`balance/progression.mjs:184`) runs the candidate and its supplier in one state made by `stockState` (`:105-112`), whose solved maps are the maps that open the candidate's map one after another, and that map. Since the candidates are every map before the measured one in the order of the data (D-438), a supplier may be a map outside that chain; the game's `send` then refuses it (`src/browser/sim/game.ts:552-553`) and the whole measurement throws. D-477 gives the supplier as the map the candidate's own best program took its stock from, with no condition that it open the candidate.

- Probe on the base `0d08b3ae`: `node .runs/task-cycles/sciany-drabiny/reports/executor-15-probe-feed.mjs` (after `npm run build`), exit 1, `Error: send: map forestClearcut is not available`.
- The same probe with `executor-15-probe-feed.diff` applied: exit 0, `runs 100, complete false`.
- The chain measurement with my draft programs, without the edit: exit 1 with the same error after 2 min 12 s; with it: exit 0.

**Why it matters.** No best program of a map before Zbocze brings wolf hides out, and none gathers fibre, so no stock can hold the carrier or any clothing until a program of a wolf map makes or brings them, a new one or a changed one; I take a new one, so that the programs of earlier slices stay as they are. The one wolf map among those that open Zbocze is Las — głębiej, whose best program already solves 100 % at the shortest median (540, its streak), so a program added after it can only tie there and lose by order. The maker therefore stands on a map outside Zbocze's chain, here Las — wyręb. Zbocze's best program then takes its stock from Las — wyręb, Zbocze gets that map as its supplier, and any later list with stone tries a fed attempt on Zbocze and throws.

**Recommended answer: yes, here.** The edit: in `fedAttempt`, add `prerequisitesOf(feed.mapId)` and `feed.mapId` to the state's solved maps (the diff file holds it, unformatted). With it a test in `tests/balance/progression-feed.test.mjs`, on overlay maps where the supplier does not open the candidate, seen failing first. By reading the code, no measurement that ran before changes: where the supplier is in the chain, the added maps are already there. `npm test -- tests/balance/progression-feed.test.mjs` with the edit applied: exit 0, 13 of 13.

| Way | What it costs |
|---|---|
| Repair in this slice (recommended) | one line and one test in the part `balance-tools`, outside the slice's *Change* |
| A slice of its own before this one | the same code, one more dispatch and review; this slice waits |
| Leave the instrument and shape the programs' lists „Przynieś” so that no fed attempt starts on Zbocze | no code outside the slice, but the defect stays, the next list that needs stone can throw again, and programs would be shaped around a fault. I do not recommend it |

### 2. The new maker makes Las — wyręb read not harder than its opener. Keep it?

The slice's *Goal* names no program for a map before Zbocze, but without one the stock holds nothing the two named programs wear (above). My draft `forestClearcutMaker` (in `executor-15-probe-spec-chain.mjs`) casts „Otul”, fights with „Iskra”, stick and kick, gathers up to seven berries and three fibres, makes „nosidło ze skóry” and „kaftan ze skóry” from the hides and brings both out. It wears neither.

With it, on seeds 1-100: Las — wyręb 100 % (the best before was `wastelandDenFight`, 94 %), and 100 % with the character of Las — głębiej IV against that map's 100 %, so **Harder than the opener: no**. Slice 14 passed this wall (92.6 % against 100 % on seeds 1-500).

**Recommended answer: keep it and leave the check of Las — wyręb to the slice that settles the maps before Zbocze (Slice 17), with Las — wyręb added to its list.** It follows the handoff's note not to weaken a program to keep an earlier map's figure. Cost: one of the three walls fails its check until then, and if numbers cannot settle it, it reaches the human. The other way: a weaker maker (a variant with six berries read 99 % with the wall's own character; with the opener's character it is not measured), which may keep the verdict by a margin of a few seeds and is a program chosen for the figure.

I know of no further question.

## What is ready for the resume (preliminary, seeds 1-100, with the temporary edit)

These figures stand for draft programs that are not in the repository. None is a figure for the request.

- **Base, no edit, no new program:** Zbocze 0 % on seeds 1-100 (`Can be solved: no` on these seeds); Zbocze — grań 98 %, not harder.
- **Drafts:** `forestClearcutMaker`, and `slopeCarrier` for Zbocze („Otul”, „Iskra” in combat, berries up to four, stones up to ten, „Wyrzuć — skóra wilka” and „Wyrzuć — kieł wilka” while it holds fewer than ten stones, gear „nosidło ze skóry”).

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — wyręb | 100 % | yes | Las — głębiej IV | 100 % | 100 % | no |
| Zbocze | 97 % | yes | Las — głębiej | 100 % | 81 % | yes |
| Zbocze — grań | 99 % | yes | Zbocze | 97 % | 99 % | no |

- Zbocze needs no change of its own numbers on these figures. The 81 % is the same program with no carrier, since the maps before Las — głębiej give none.
- Carrier and „Wyrzuć” on Zbocze, a probe with the carrier given as the caller's gear on the base chain: with „Wyrzuć” 81 % without and 97 % with the carrier; without „Wyrzuć” 72 % and 97 % (this probe's input was not kept; it is to be measured again for the request). Only the raise 5 was measured; the other values are still to be tried.
- The maker on the other maps: Las — głębiej 100 % (median 540, a tie), II-IV 100 %, Las — wataha 62 %.
- Zbocze — grań by frost alone, with Zbocze's character (`executor-15-probe-ridge-frost.txt`); „clothed” is `wastelandDenFight` with the gear „kaftan ze skóry”, „without clothing” the best of `forestClearcutStay`, `forestClearcutRoam` and `wastelandDenFight`:

| Ambient temperature | Clothed | Best without clothing |
| --- | --- | --- |
| -12 °C | 98 % | 22 % |
| -15 °C | 95 % | 21 % |
| -18 °C | 88 % | 16 % |
| -22 °C | 52 % | 11 % |
| -28 °C | 0 % | 0 % |
| -34 °C | 0 % | 1 % |

  So the wall can be made harder than Zbocze and stay solvable by the frost, with the sticks as they are. Other programs without clothing may read higher than these three; the full ladder on seeds 1-500 decides.

## Files changed and commits

None. `HEAD` is `0d08b3ae`; the worktree is clean.

## Checks

Run from the worktree's root. No command ran longer than 15 minutes (the longest, a chain measurement on 19 threads, 2 min 12 s). The full gate was not run, by the handoff.

| Command | Exit |
|---|---|
| `npm run --silent build` (base) | 0 |
| chain measurement of Zbocze and Zbocze — grań on the base's programs, seeds 1-100 (`executor-15-probe-lab.mjs chain`) | 0 |
| chain measurement with the draft programs, base instrument | **1** (the defect) |
| the same with the temporary edit | 0 |
| `node .runs/task-cycles/sciany-drabiny/reports/executor-15-probe-feed.mjs`, base | **1** |
| the same with the temporary edit | 0 |
| `npm test -- tests/balance/progression-feed.test.mjs`, temporary edit applied | 0 (13 pass) |
| `node scripts/build.mjs` after the edit was reverted, then the probe again | 0, probe **1** |

**Not run**, since nothing of the slice is committed: the progression and the comparison on seeds 1-500, `npm test -- tests/invariants/test_map_run_tiles.py`, `tests/sim/data.test.mjs`, `tests/sim/traits.test.mjs`, `tests/balance/agreement.test.mjs`, `foundation_check.py`.

## Own-work check

- **Requirement judged most likely unmet:** the slice's *Goal*, „for Zbocze a program that wears „nosidło ze skóry””, measured by the instrument.
- **Check:** whether a stock that gives the carrier can be measured at all on the base: the probe of question 1.
- **Showed:** exit 1 on the base, exit 0 with the temporary edit. The requirement is **not met**: no part of the slice is in the branch, and none of its measurements on seeds 1-500 is made.

## Walk through the running product

The slice's work so far alters no behaviour a user sees: nothing is committed. The walk through the card of Zbocze — grań and the crafting of „nosidło ze skóry” is still to be made after the resume.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Stop with `questions` instead of repairing the instrument unasked: the plan assumes a measurement that throws, and the repair is in a part the slice does not change (`slice.md`, a structural mismatch where unsure) | Repairing and reporting it as an adaptation | one resume |
| Explored further with the edit applied for a time, then reverted it, to put every question in one batch | Stopping at the first throw | some measurement time spent before the answer |

## Reaches beyond the dispatch

- Instrument: `balance/progression.mjs`, `character.mjs`, `threads.mjs`, `worker.mjs`, `overlay.mjs`, parts of `cli.mjs` and `engine.mjs`: how a stock is brought out and how to probe it.
- Simulation, whole or in part: `data/items.ts`, `maps.ts`, `gear.ts`, `traits.ts`, `creatures.ts`, `balance.ts`, `actions.ts`, `skills.ts`, `archetypes.ts`, `campfire.ts`, `character.ts`, `body.ts`, `loot.ts`, `trip.ts`, `run.ts`, `program.ts`: to write programs whose rules can be carried out.
- Tests, parts: `tests/sim/data.test.mjs`, `traits.test.mjs`, `judging.test.mjs`, `saved-game.test.mjs`, searched for the carrier and its raise. `saved-game.test.mjs` writes the heights 20 and 21 out, so a raise other than 5 would need that file, which is not in the slice's *Change*; `data`, `traits` and `judging` read the raise from the data.
- `foundations/decisions.md` D-477, by its identifier: what a fed attempt must do.
- `reports/executor-14-report.md` (whole), `executor-13-report.md` (first part); `task-cycle/change/walkthrough.md`, `ui_check.md`; the computer's rule files `scripts.md` and `git.md`.

## Working copies

- `.runs/executor-15/`: probe scripts, logs and measurement outputs. Removed whole.
- A temporary edit of `balance/progression.mjs` in the worktree: reverted with `git checkout`, and the game built again.
- Kept beside this report: `executor-15-probe-feed.mjs`, `executor-15-probe-feed.diff`, `executor-15-probe-lab.mjs`, `executor-15-probe-spec-chain.mjs`, `executor-15-probe-ridge-frost.mjs`, `executor-15-probe-ridge-frost.txt`, `executor-15-probe-chain.txt`. The lab, the chain spec and the frost spec import by paths relative to `.runs/executor-15/` and run from there under the names `lab.mjs`, `spec-chain.mjs` and `exp7.mjs`: `node .runs/executor-15/lab.mjs chain --spec .runs/executor-15/spec-chain.mjs --seeds 1-100 --maps forestClearcut,slope,slopeRidge --out .runs/executor-15/chain1`, then `node .runs/executor-15/lab.mjs jobs --spec .runs/executor-15/exp7.mjs --base .runs/executor-15/chain1.json --seeds 1-100 --out .runs/executor-15/exp7.txt`.
- I put no file into the session's scratch directory or the system's temporary directory; the existing test makes and removes its own.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

- Neither the plan's section nor the copied task passages say how the stock before Zbocze comes to hold „nosidło ze skóry”, wolf hides, fibre or clothing; no reference program of a map before Zbocze brings any of them out as its map's best.
