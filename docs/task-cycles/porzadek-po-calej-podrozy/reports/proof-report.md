# Proof report: "A rebuild of the simulation"

Status: done. The two sides are identical for all 78 reference programs on seeds 1-500.

- Base: 99facb88304c40e60d2d9b2017e404be195c6f6a
- Change: 147d4ca2a9afe05ddf345446cad6a127778c4ab7
- `.the-way` on both sides: 05c7b2724b8d246d007518ad38d3e955c977fef8 (equal to the gitlink)
- The task worktree stood at e5fa732af at the end; since 147d4ca2a it differs only in `.agents/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-play/SKILL.md`.

## Check of the diff

No file of `src/browser/sim/data/`, `tests/sim/reference-programs.mjs` or `balance/` differs, and no code of enchanted things is touched. The proof by `sweep` therefore applies, and no full measurement is needed.

## Commands

Run from the task worktree unless said otherwise; `heavy` is `python .runs/heavy/heavy.py --`. The same steps ran for `<side>` = `base` (at the base commit) and `change` (at the change commit).

| Command | Exit code (base, change) |
|---|---|
| `git worktree add --detach .runs/proof/<side> <commit>` | 0, 0 |
| `git -C .runs/proof/<side> submodule update --init -- .the-way` | 0, 0 |
| in `.runs/proof/<side>`: `heavy npm ci` | 0, 0 |
| there: `heavy node scripts/build.mjs` | 0, 0 |
| there: `heavy node ../../proof-out/run-side.mjs . ../../proof-out/<side>` | 0, 0 |
| `git worktree remove --force .runs/worktrees/porzadek-po-calej-podrozy/.runs/proof/<side>` | 0, 0 |
| `git worktree prune` | 0, 0 |

Comparison, in `.runs/proof-out`:

| Command | Result |
|---|---|
| `diff <(ls base) <(ls change)` | exit 0, same files |
| `cmp base/<file> change/<file>` for each file | 81 compared (78 result files, `plan.txt`, `exits.txt`, `notes.txt`), 0 differing, each exit 0 |

Each side: 78 sweeps, all exit 0. The flags of each program are in `.runs/proof-out/<side>/plan.txt`. Overlays: slopeFlintCamp (craftsman-slope), forestDeepSoup (cook-forestDeep), forestPackCook (cook-forestPack).

## What the proof does not cover

- Most of the simulation change is journey code (`branch-ranks.ts`, `closed-outings.ts`, `journey-opening.ts`, `journey-records.ts`, `journey-tiles.ts`, `loop-state.ts`, `skills.ts`). `sweep` plays map runs only, so it does not play a journey.
- `program.ts` changed how the conditions `campDistanceBelow` and `farthestBelow` are computed. No reference program names either condition, so the sweeps do not run that path. The identical results say nothing about behaviour on a journey; that rests on the tests and the review.
- From the skill: `sweep` plays no enchanted thing, no program on a map other than its own, and no code that runs only with practice gained.

## Unread material

- The diff of the change was read for `src/browser/sim/` only; the other changed files were seen by name.
- `.the-way/installation/README.md` and the other files of the record directory: not needed for this stage.
- The sweep logs were read only at their end; the exit codes come from `exits.txt`.

## Searches not found or unclear

- `campDistanceBelow|farthestBelow|inLand|away: true` in `tests/sim/reference-programs.mjs`: no match (count 0).

## Working copies

- `.runs/worktrees/porzadek-po-calej-podrozy/.runs/proof/base` (git worktree with submodule and node_modules): removed.
- `.runs/worktrees/porzadek-po-calej-podrozy/.runs/proof/change` (the same): removed.
- Kept: `.runs/worktrees/porzadek-po-calej-podrozy/.runs/proof-out/` (script, results of both sides, logs).
