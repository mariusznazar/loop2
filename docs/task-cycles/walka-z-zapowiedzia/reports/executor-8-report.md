# Slice 8: the reference programs answer the announced move

**Status:** done

The new good programs lose no more than the base's best in every case of `tests/sim/fight-losses.test.mjs` (13 of 13 pass). No number of the game was corrected, and by this test Slice 9 has none to correct for To do 17. The quick measurement is left to the orchestrator.

## Commit and files

`a0b48e6cb` "test: :white_check_mark: answer the announced move in the reference programs", on the slice base `0aef0d14f`.

| File | + | - |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 85 | 49 |
| `tests/sim/fight-losses.test.mjs` (new) | 85 | 0 |

All 46 reference programs that hold a combat action now hold „Odskocz” at a strong blow and an answer at a guard: „Kopnij”, with „Żar” or „Szron” above it in the programs that cast them. „Iskra” stands below the kick, since a guard stops it. „Podmuch” stays above the dodge.

## Health lost, base against new

The least health lost by a reference program that beat the creature, with 100 health, ten sticks, no branch and no bandage. The base column was counted on a copy of `3d32afc5d` with its own programs.

| Creature | Gear | Base | New programs before this slice | New programs after |
|---|---|---|---|---|
| wolf | sticks | 21 | 50 | 12 |
| wolf | nature energy | 21 | 28 | 12 |
| wolf | club | 14 | 22 | 6 |
| wolf | club, hide shield, nature energy | 10 | 18 | 4 |
| wolf | fang knife | 14 | 28 | 12 |
| bear | club | 72 | none wins | 63 |
| bear | club, hide shield, nature energy | 60 | 91 | 49 |
| bear | fang knife | 84 | none wins | 72 |
| fox | sticks | 48 | 63 | 27 |
| fox | nature energy | 40 | 45 | 27 |
| fox | club | 24 | 27 | 18 |
| fox | club, hide shield, nature energy | 18 | 21 | 14 |
| fox | fang knife | 32 | 36 | 18 |

## What the measure leaves out

These are my choices of how to read "for each creature apart, with the same gear and no healing".

- **Only fights won.** „Podmuch” ends a fight with no health lost on the base and now, so counting it would give 0 against 0 and hide every other program. Rejected: counting it. Cost if wrong: the flight is not measured.
- **The five sets of gear** are those the programs' fight rules use. A sword is left out, since no reference program strikes with one. Cost if wrong: a fight with other gear is unmeasured.
- **No branches are bought** on either side. Ranks such as „Mocniejsza iskra” or „Mocniejszy cios” are not measured.
- **No case where the base had no winner:** the bear with sticks alone or with sticks and nature energy.
- **Best over all programs, not per program.** A single program may lose more than before while the best does not; the maps' measurement is what shows that.

## Branches the character may not have

None from this change: „Odskocz” and „Kopnij” need no branch, and „Żar” and „Szron” stand only in programs that cast them already. `REFERENCE_PROGRAM_NEEDS` is unchanged, so no map's program needs a new branch.

## Long measurement left to the orchestrator

On the branch (push first) and on `main` at the base, with the same flags:

```sh
gh workflow run measure-progression.yml --ref task/walka-z-zapowiedzia -f flags="--maps forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wastelandDen,wastelandDen2,slope,slopeRidge,slopeRidge2,slopeRidge3,slope2,slope3,forestGlade,forestGlade2,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,slopeGully2,slopeFurnace,slopeLong,slopeForge,forestLair,forestRavine,deadZone,deadZone2,deadZone3,forestRavine2,forestRavine3,forestPack2,forestPack3"
```

The result has to show, per map, the branch against the base: the share solved, whether each map can be solved and is not harder than its opener, and the line on the rules of the best program. I did not order it.

## Checks

`HEAVY` stands for `python .runs/heavy/heavy.py --`. Free memory before the first build was 13.4 GB.

| Check | Exit code and result |
|---|---|
| `HEAVY node --test tests/sim/fight-losses.test.mjs`, old programs (written first) | 1: 0 of 13 passed, each an assertion on the health lost |
| `HEAVY npm run build` | 0 |
| `HEAVY node --test tests/sim/fight-losses.test.mjs` | 0: 13 of 13 |
| `HEAVY node --test --test-concurrency=2` with the five files of the section | 0: 114 of 114 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 131 errors, the other output lines being none but the count; every error is a quotation, none in a file of this commit (the count is the one Slice 7 reported) |
| `npx --no-install eslint` and `prettier --write` on both files | 0 |

Not run: the full gate, and the other test files that import the reference programs (outside the files of my *Checks*). Whether they still pass is unchecked; CI on the request runs them. No check ran longer than 15 minutes.

## Own-work check

- **Requirement:** what a program is best at besides the fight stays, and every program that fights answers both moves.
- **Check:** a one-off script compared each program of the base with the new one, leaving out the rules under „Przeciwnik szykuje”: trip plan, groups, group conditions, and rules in order.
- **Result:** 65 programs, 46 with a combat action; none changed, none reordered, none left without an answer to a strong blow or a guard.

## Walk

The change alters no behaviour a user sees in the running product: it changes only test programs, which the game does not load.

## Other places that state what changed

Searched the tracked files outside `.the-way` and the programs' file for „Iskra” first, casts „Iskra”, the names of the fight constants and sentences putting reference programs beside a strike, kick or dodge. The one hit, `tests/sim/suppression.test.mjs:255`, speaks of a rule of its own program. Nothing else to change. In the programs' file I updated the comments on the spell order and the bite of the wolf (6, was 7, stale since Slice 7).

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-1240 to D-1245: what the moves and answers are.
- `src/browser/sim/data/actions.ts` and `data/skills.ts`: which actions act through a guard and which need a branch.
- `tests/sim/fight-turns.test.mjs`: the fixture of a fight.

## Working copies

- `.runs/executor-8/base`, a worktree of `3d32afc5d`: compiled with the main checkout's compiler (`tsc -p tsconfig.sim.json --noEmit false --outDir dist/browser/sim`, since `npm run build` finds no compiler in such a copy). Removed and pruned.
- `.runs/executor-8/` with the scripts and logs: removed. The probe that counted the table is kept as `reports/executor-8-probe.mjs` (`node <probe> <tree root>`, on a built tree).

## Unread material

The plan's passages and ranges were read. `.claude/skills/loop2-balance/SKILL.md` was read at lines 272-662.

## Searches not found or unclear

none
