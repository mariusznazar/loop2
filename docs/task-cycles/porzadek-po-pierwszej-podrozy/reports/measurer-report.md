# Measurer report — phase 1 (base 62b15e56e)

Phase 1 is done. Nothing is compared yet: this is the "before" side.

## What was run on the base

All paths below are under `.runs/measurer/`.

- Sweeps: every reference program (76) on its map, seeds 1-500 in 5 parts of 100, 3 processes side by side. 380 files in `out-base/sweep/`, 0 failed. Flags are frozen in `flags.json`; `sweeps.mjs` reuses that file, so phase 2 gets the same flags. Log: `sweeps-base.log`.
  - Three programs of another archetype on a mage's map use an overlay (`slopeFlintCamp`, `forestDeepSoup`, `forestPackCook`), written to `<checkout>/.runs/measurer-overlays/`.
  - 8 programs solve 0 of 500: `deadZoneClubAndBandages`, `deadZoneNoFire`, `emptyProgram`, `forestDeepNaive`, `forestOldAcceptance`, `forestSettledWrap`, `measureFireOnly`, `measureFireOnlyWithSticks`. Their rows still compare.
- Journeys and map runs: `journeys.mjs`, 48 files in `out-base/journeys/` (234 MB), one line per step with the state and the events, keys sorted. Two runs on the base gave identical files. Log with one summary line per file: `journeys-base.log`.
  - 23 journeys (seeds fixed by fixed real times): returns to the camp and deaths of cold, all three lands, discoveries on the way, real-time passing with `passJourneyTime`.
  - 25 map runs, among them solvings of `forestDeep` by a game that does not yet know „Idź — obóz” (the solving teaches it).
  - At the ends (and every 100 minutes of a journey): the saved document, its load, the load without „Idź — obóz”, the carrying of it as an older version, the five one-field resets, and for journeys „Restart” and „Zakończ”.

## Limits of the proof

- `sweep` plays no enchanted thing (the seven programs that wear one run without it) and no practice gained, as the skill says. The change is not expected to touch enchanted things.
- The journey script calls the built simulation only. The view (for example `journey-store.ts`, which swaps the run and the journey) is not played by it.

## Phase 2 — exact commands

Run in Git Bash, with the changed tree being the task worktree and at least 5 GB of memory free. `node_modules` is already there.

```sh
cd .runs/worktrees/porzadek-po-pierwszej-podrozy
python .runs/heavy/heavy.py -- npm run build
python .runs/heavy/heavy.py -- node .runs/measurer/sweeps.mjs . after > .runs/measurer/sweeps-after.log 2>&1
python .runs/heavy/heavy.py -- node .runs/measurer/journeys.mjs . after > .runs/measurer/journeys-after.log 2>&1
cd .runs/measurer
for f in out-base/sweep/*.json; do cmp "$f" "out-after/sweep/${f##*/}" || echo "DIFF ${f##*/}"; done
ls out-base/sweep | wc -l; ls out-after/sweep | wc -l          # both 380
diff -rq out-base/journeys out-after/journeys && echo SAME     # 48 files each
```

- The sweeps take roughly 10 minutes: run them in the background. The last log line must be `done 380, failed 0`.
- `sweeps.mjs` skips files that exist. If the product code changes after an `after` run, remove `.runs/measurer/out-after` first, by its full path.
- If a journey file differs, compare the first differing line; each line starts with a label such as `minute 42` and a tab.

## Copies and remainders

- Kept for phase 2, as the handoff says: `.runs/measurer/` (scripts, `flags.json`, `out-base/`, `programs-base/`, logs).
- The base checkout `.runs/base` was made by the orchestrator and is left in place. I added to it `node_modules` (`npm ci`, needed because the build takes `tsc` from its own root), `dist/` and `.runs/measurer-overlays/`. Its removal is the orchestrator's. `.runs/base` is no longer needed by the phase 2 commands.
- A temporary probe script and the second journey output used for the repeat check were removed.
