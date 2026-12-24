# Report — executor of slice 1

- **Status:** done with concerns

## Files and commits

Commit `ac1f7e9e` — refactor: „Zawierucha” leaves a stun through the shared mechanism of lasting effects, and the record of a turn can hold burning and slowing (slice 1, D-140).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/combat-spells.ts` | 37 | 18 |
| `src/browser/sim/combat.ts` | 5 | 2 |
| `src/browser/sim/data/actions.ts` | 15 | 4 |
| `src/browser/sim/types.ts` | 15 | 2 |
| `tests/sim/spells-data.test.mjs` | 3 | 1 |

## Checks

- Test first: `npm test -- tests/sim/spells-data.test.mjs` before the code: exit 1 (14 pass, 1 fail: the case of the three spells of combat, actual `{ losesTurns: 2 }`); after the code: exit 0 (15/15).
- After `git add`, on the committed content:
  - `npm test -- tests/sim/spells-data.test.mjs` — 0
  - `npm test -- tests/sim/combat-spells.test.mjs` — 0
  - `npm test -- tests/sim/rozblysk.test.mjs` — 0
  - `npm test -- tests/sim/saved-game-spells-cast.test.mjs` — 0
  - `npm test -- tests/view/combat-line-spells.test.mjs` — 0
  - `npm run typecheck` — 0
  - `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — 0 (0 errors)
  - `prettier --check` and `eslint` on the five files — 0 (the first `prettier --check` flagged `combat-spells.ts`; fixed with `--write` before these runs)
- `npm test -- tests/quality/test_function_and_file_size.py` — 0 (run after the prettier fix).
- Not run: the full gate (the cycle's run). The full `progression` measurement, see below.

## Own-work check

- Requirement most likely missed: the slice changes nothing in play.
- Check: `reports/executor-1-probe.mjs` compared `resolveCombat` of the base (`dba8ff75`) with that of the change, as JSON: 5 actions in every ordered triple, the first rule also gated by the opponent's health, 9 amounts of nature energy, every creature, with and without „Rozbłysk”.
- Result: 13500 cases, 0 differ; 2330 of them cast „Zawierucha” and hold a lost turn.
- To repeat: put the probe in `.runs/executor-1/`, compile the base's `src/browser/sim/combat.ts` and `run.ts` into `.runs/executor-1/base/out`, `npm run build`, `node .runs/executor-1/probe.mjs`.
- The first attempt to build the base with `scripts/build.mjs` in the base worktree failed (exit 1: it looks for `node_modules` under its own root). I compiled with the worktree's `tsc` instead (exit 0).

## Concern for the cycle, not blocking

`guidelines/coding-simulation-module.md` asks a change of the simulation that is not to change play to show identical full `progression` runs before and after. I did not run it: the slice's *Checks* do not name it, and my grep found no „Zawierucha” in `balance/` or `tests/sim/reference-programs.mjs`, so the measurement would not reach the changed path. The probe above stands in its place. It is not that measurement.

## Choices

- **Shape of `leaves`:** `LastingEffect = { turns; recast: "refreshes" | "refused" }` with `kind` `stun` / `burn` (with `damage`) / `slow`; `CombatEffect` is today's union (with `{ leaves }` as the "alone" member) intersected with `{ leaves? }`. Rejected: a bare `leaves?` beside an empty member, which would admit an effect that does nothing. Cost if wrong: a type change in one file.
- **`Fight.lasting`:** at most one entry per kind, holding the data's object with `turns` meaning turns still to come; an entry is removed after its last turn. Rejected: separate counters per kind. Slowing's "first, third, fifth" is not derivable from turns left alone for every total; slice 2 adds what it needs. Cost if wrong: one internal type.
- **Where an effect is left:** `leftOn(fight, kind)` in `combat-spells.ts`, called once in `characterTurn` after any action, so that the type's promise holds for every combat action. Rejected: inside `castInCombat` only, where `leaves` on a strike or a kick would be silently ignored. Today only „Zawierucha” has the data, so the non-spell path has no test. A slice that needs the effect applied before or after a part of a cast (e.g. „Podsycenie”) must mind this order: `leftOn` runs after `castInCombat`.
- **`CombatCreatureEffects`** is a named type in `types.ts`, `creatureEffects?` on `CombatExchange`. No code writes it; `saved-game.ts` is untouched.

## Other places that state what changed

Searched tracked files (without `.the-way`) for `losesTurns|lostTurns|lost turns|creature's part is none|no action of the creature|turn it lost|lost to „Zawierucha”` with any whitespace between the words.

- Changed: the docstrings of `Fight`, `castInCombat`, `losingTurn`, `CombatEffect`, `characterTurn` and `CombatExchange` in the files of my *Change*.
- Still true, left: `types.ts` (the creature's part: "lost to „Zawierucha”"), `combat.ts` (`creatureTurn`, `combatTurn`), test names and comments.
- Outside my *Change*, only named: `src/browser/sim/saved-game.ts:1016` ("A turn holds no action of the creature only where the character acted…") — true today, no longer complete once slice 2 lets the fire beat the creature before its action; slice 9's file. `foundations/decisions.md:7627-7630` (D-140) and `:7890` (D-147) — the entries of *Foundation entries*, written by another agent.
- Code taken over: none.

## Reaches beyond the dispatch

- `src/browser/sim/program.ts` around `combatDamage`, `combatItem`, `combatPiece`, and `src/browser/view/combat-line.ts` — to see that readers of `CombatEffect` take an effect of `leaves` alone.
- `.claude/skills/loop2-balance/SKILL.md`, section "Changes that need a full measurement before the merge" — the coding guidelines of the simulation point to it.
- `.the-way/task-cycle/change/slice.md` — the method names it.

## Working copies

- `.runs/executor-1/base` (worktree of `dba8ff75`): removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-1/` (probe, build log) and `.runs/executor-1-edit.py`, `.runs/executor-1-test.log`: removed; the probe is kept in `reports/executor-1-probe.mjs`.

## Unread material

none — of `foundations/`, the passages the dispatch named were read; rows 1 and 2 of *Foundation entries* have no written entry yet.

## Searches not found or unclear

none
