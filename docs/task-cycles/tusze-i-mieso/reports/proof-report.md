# Report — preparation of the rebuild proof

Status: done. The script is written and works on the base; the whole measurement was not run.

## How to run

From the worktree root `the worktree of the task`, in the background, with a fresh `<outdir>` for each side:

```sh
# before (base checkout, kept, dependencies installed)
python -u <the shared queue script of the main checkout> -- python -u .runs/proof/sweep_all.py .runs/proof/base .runs/proof/out-base
# after Slice 5
python -u <the shared queue script of the main checkout> -- python -u .runs/proof/sweep_all.py . .runs/proof/out-slice5
# after the last slice
python -u <the shared queue script of the main checkout> -- python -u .runs/proof/sweep_all.py . .runs/proof/out-final
# compare
for f in .runs/proof/out-base/*.json; do cmp "$f" ".runs/proof/out-slice5/${f##*/}" || echo "DIFF ${f##*/}"; done
```

- The comparison holds only when each side holds all 74 files: count the `*.json` of both directories, and read the `failed:` line and the exit code of each run.
- Each run rebuilds `dist` of its checkout, so nothing else may build or test in the worktree while the "after" side runs. The worktree needs its dependencies installed.
- A rerun into the same `<outdir>` resumes. The script refuses an `<outdir>` filled from another HEAD, diff of `src`, `balance`, `tests/sim`, `scripts`, or seed list (`_side.txt`).
- Options: `--programs a,b` (subset), `--list` (prints the derived flags, builds first), `--jobs 1|2` (default 2), `--seeds` (smoke runs only).

## Number of programs and time

- 74 programs; two take an overlay, `slopeFlintCamp` and `forestDeepSoup`, as the skill says.
- Measured on the base, seeds 1-500, 2 processes: `forestLairClub` 11 s, `slopeFlintCamp` 15-16 s, `forestDeepSoup` 5-6 s; the build 5-6 s.
- A smoke run of all 74 on seeds 1-10 had no failure and took 36 s; `slopeLongSwords` and `slopeLongIronSwords` were the slowest (3 s each against 0-1 s).
- Estimate for one side: about 5 to 15 minutes. This is an extrapolation from the figures above, not a measurement. The results take about 1.8 MB a program, about 135 MB a side.

## Checks of the script

- The derived flags of `forestLairClub` and `slopeFlintCamp` equal the two examples of the skill.
- Two runs of the three programs on the base gave identical files (`cmp`).
- `out-base` already holds the three results of the base, so the full "before" run measures the other 71.

## What could not be derived

Nothing: all 74 programs got their flags and ran. Limits of the proof itself, as the skill states them: enchanted things play without their enchantment, a program plays only the map it is written for, and code that runs only with practice gained is not covered. Where the rebuild touches the code of enchanted things, the skill asks for two full measurements instead; I did not check whether the slices of this plan do.

## Unread material

- The part "The ore brought from home" of `.claude/skills/loop2-balance/SKILL.md`, which the section points at only to name four of the programs that wear an enchanted thing; the flags do not depend on it.

## Searches not found or unclear

none
