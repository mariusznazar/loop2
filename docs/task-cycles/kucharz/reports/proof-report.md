# Proof report — slice 2 (2175a309) changes nothing

**Result: identical.** All 60 reference programs, swept on the seeds 1-500 on e3bcef95 and on 2175a309: 60 of 60 `--out` files equal by `cmp`, none differs, none failed. The derived flags of both sides are equal too.

- 60 is the whole of `REFERENCE_PROGRAMS`. The slice-2 report's "90 programs" (and "other 89") is wrong.
- Sanity: `forestLairClub.json` of the base also equals the file slice 2 made by hand (`.runs/executor-2/before/forestLairClub.json`).
- e3bcef95..2175a309 also holds the three commits before slice 2 (foundation docs and test wording); the sweeps cover them too.

## Time (4 jobs, through `heavy.py`, one side after the other)

| Side | Sweeps | Side with build (and queue) |
|---|---|---|
| before, e3bcef95 | 112 s | 119 s |
| after, 2175a309 | 103 s | 156 s (48 s of it in the queue) |

## Limits of this proof

- `sweep` plays no enchanted thing: `slopeRidgeWarmTunic` and `forestLairFlameClub` ran without their enchantment. The skill asks for two full measurements instead where the rebuild touches the code of enchanted things. My judgement: slice 2 does not (it moves `equipSlot`, `equipRefusal`, `equipped`; `equipped` still calls the unmoved `putOn` of `pieces.ts`, which carries the piece). No full measurement was run, as the handoff orders.
- As the skill says, it covers no program on a map other than its own and no code that runs only with practice gained.

## How to run the script

`docs/task-cycles/kucharz/reports/sweep-all.mjs`:

```sh
python .runs/heavy/heavy.py -- node docs/task-cycles/kucharz/reports/sweep-all.mjs <checkout> <outdir> [jobs, at most 4]
```

- The checkout needs its `node_modules` (`npm ci`); the script builds it, derives the flags from its programs and data, and writes `<id>.json`, `_flags.txt` and `_state.txt` into `<outdir>`. A craftsman's overlay is written as `<checkout>/.runs/craftsman-<map>.json`.
- It skips files already written. It refuses an `<outdir>` that holds results of another commit or other uncommitted changes of `src`, `tests/sim`, `balance` or `scripts` (untracked files are not counted).
- Compare two directories file by file with `cmp`, over the `*.json` files and `_flags.txt`.

## Kept files and working copies

- `.runs/proof/out-before/` (e3bcef95) and `.runs/proof/out-after/` (2175a309), 91 MB each, kept so later slices can compare against `out-before` without sweeping the base again.
- `docs/task-cycles/kucharz/reports/proof-run.log` and `proof-flags.txt` (the flags of every program).
- Worktrees `.runs/proof/before` and `.runs/proof/after` (each with `.the-way` at bc3ad67e and `node_modules`): removed with `git worktree remove --force`, then `git worktree prune`. No remainder.

No tracked file changed by this stage, nothing committed. The task worktree has uncommitted changes of others (four test files and `assets/icons/chef-toque.svg`), left untouched.
