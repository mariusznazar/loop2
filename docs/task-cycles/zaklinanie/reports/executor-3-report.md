# Report — executor of slice 3

**Status:** done

## Commits and files

`d31302c5 feat: :sparkles: give the power of an enchanted weapon once a fight at a strike` (base `8fc223c3`)

| File | + | - |
|---|---|---|
| `src/browser/sim/enchanting.ts` (new) | 67 | 0 |
| `src/browser/sim/combat.ts` | 21 | 4 |
| `src/browser/sim/combat-spells.ts` | 6 | 1 |
| `src/browser/sim/types.ts` | 8 | 0 |
| `src/browser/sim/saved-game.ts` | 19 | 4 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `tests/sim/weapon-powers.test.mjs` (new) | 421 | 0 |
| `tests/sim/saved-game.test.mjs` | 11 | 2 |
| `tests/sim/saved-game-fixture.mjs` | 1 | 0 |
| `tests/sim/carried-fields.test.mjs` | 1 | 1 |

## Checks

- `npm test -- tests/sim/weapon-powers.test.mjs`, first run before the code: failed on assertions (flame, powers, last blow among them). The exit code was not recorded, since the output went through a pipe.
- The same file after the code: 18 of 18 passed. After I added the „Rozbłysk” case: 18 passed, 1 failed, because my expectation was wrong (the weapon's own burning starts in the turn of its blow). After correcting the expectation: 19 passed, 0 failed.
- `npm test -- tests/sim/<file>.test.mjs`, exit 0 each: `combat-effects` (10), `combat` (20), `combat-spells` (9), `weakening` (12), `shield` (13), `counter` (10), `saved-game` (84), `carried-fields` (6).
- `npm run typecheck` through the heavy queue: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 27 errors. The output on the base `8fc223c3` is identical, so none comes from this slice.
- The same script with citations: 27 errors, none naming `weapon-powers` or `saved-game`.
- `npx prettier --check` on the changed files: one warning on the new test, fixed with `--write` and checked again. `npx eslint` on the changed code files: no output.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- Not run: `npm test` whole (the handoff forbids it).

## Own-work check

The requirement most likely to be unmet was "A power that waits acts at the first blow with the same weapon after the last turn of that effect" for a character that acts before the creature („Rozbłysk”). I added a case to the new test file for it: the burning of „Żar” takes creature turns 1 to 4 and the weapon's „żar” acts in turn 5. It passes.

Trust boundary: the strict load reads `power` as an own key only, takes it only from `flame`, `ember` and `frost`, and only on a strike that left the creature health. Refused cases in `saved-game.test.mjs`: `warmth`, `null`, a power on „Załóż”, a power with creature health 0.

## Walk through the running product

Not made. The slice's *Goal* says the words of a power come in slice 11, which takes the walk over (`task.md:80`). Left to slice 11: what the player sees of each power in a fight (point 3 of *To do*, including the waiting and the one power a fight).

## Choices

- `powerOf(piece)` is the one function for "which power a piece carries now" (slice 10 adds the map's silencing there), `powerAtBlow(fight, piece)` is what it does at a blow, and `afterFlame(blow, flame)` holds the floor of 1. Rejected: the same arithmetic inline in `combat.ts`, which would widen the conflict with task 11.
- The waiting flame and the spent power are two fields of `Fight` (`flame`, `powerActed`). Rejected: reading "spent" from the exchanges, which `combat.ts` does not pass into a turn.
- `WeaponPower` is a literal union in `types.ts`, and `saved-game.ts` holds the closed list `WEAPON_POWERS`, like `COMBAT_VERBS`. Rejected: deriving it from `ENCHANTMENTS`; cost if wrong, a fourth weapon power is added in two more places.
- The case "waits while the creature dodges" replaces the wolf's rules for its own time, since the data's wolf never strikes again once it starts dodging.

## Adaptations

- The comment in `saved-game.test.mjs` read "28 is the current version", not 29. It now says 30, and both 28 and 29 joined the refused list beside it. The small document of version 29 was already there.
- `carried-fields.test.mjs` already skips `lastCombat` as a whole branch. I named `power` in the reason of that row.

## Foundation entries left as they are

My tests now hold sentences that these entries say no test holds. I left them unchanged, as the handoff says.

- D-144, *Verification*: "No test holds yet what an enchanted weapon adds." `tests/sim/weapon-powers.test.mjs` now does.
- D-582, *Verification*: "For an effect that a weapon left, which no test holds yet". The test of „Żar” refused under a weapon's burning now holds it, with a `decision:` line.

## Reach beyond the dispatch

- D-425 (`foundations/decisions.md:919`), for the size thresholds before adding to `combat.ts`.
- `src/browser/sim/combat.ts`, `combat-spells.ts`, parts of `program.ts`, `run.ts`, `data/actions.ts`, `data/items.ts`, `data/creatures.ts`, `data/skills.ts`, to build the test's fights.

## Working copies

`.runs/executor-3/base`, a detached worktree of `8fc223c3` for the foundation check: removed with `git worktree remove --force` and `git worktree prune`. The text outputs beside it were removed. One helper script of edits stood in the session's scratch directory (`scratchpad/edit.py`), against the rule on working copies; it was removed.

## Other places that state what changed

Searched for the optional keys of the strict load and for "one reduction" / "czeka jedno".

- Outside my *Change*, named only: `guidelines/coding-saved-game.md:91-93` says the only optional keys are `enchantment` and `madeHere`. The record of a turn now has the optional `power` (and already had the optional `creatureEffects`).
- `src/browser/sim/combat-spells.ts:17` ("the one reduction waiting") stays true; the comment now also names the waiting „płomyk”.

## Unread material

- `guidelines/testing.md:1-155` and `:199`: read, lines 46-155 only after the commit.
- `tests/sim/combat-effects.test.mjs`: read 1-100. `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-fixture.mjs`: the named parts read in part, by search.
- `guidelines/coding-saved-game.md:84-118`: read whole. `src/browser/AGENTS.md`: read after the commit (it concerns browser-view files, which this slice does not change).
- `.runs/task-cycles/zaklinanie/task.md:85` and `:64`: read. `foundations/decisions.md`, D-580, D-582, D-481, D-140, D-144: read whole.

## Searches not found or unclear

none
