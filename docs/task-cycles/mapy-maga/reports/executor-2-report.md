# Executor report — slice 2 (Pustkowie and Martwa strefa in the game's data), task mapy-maga

Status: done with concerns

Worktree: `the task's worktree`, branch `task/mapy-maga`. Base: `3862efaeabb37c4843bbbf04cd7eb2d0d09faa0e`.

## Commits

- `83781fd8` feat: :sparkles: the maps Pustkowie and Martwa strefa join the game's data as whole rows, in a new region Pustkowie, with the field of the map that suppresses character skills

## Files changed

- `src/browser/sim/data/maps.ts`: +65 / −1 lines (git stat: 66 changed, of which 1 removed line is the old REGIONS line).
  - `REGIONS` gains `"Pustkowie"` as the last entry.
  - `MapDef` gains optional `suppresses?: readonly SkillId[]` with a doc comment; `RungRow` gains `suppresses?: never`, so a rung takes it from its opener through the existing `...opener` spread.
  - Type-only import `import type { SkillId } from "./skills.js";`.
  - Row `wasteland` (Pustkowie), placed after `forestDeep4` and before `slope`, opened by `forest`.
  - Row `deadZone` (Martwa strefa), placed after `forestRavine` at the end of the rows, opened by `forestRavine`, with `suppresses` listing `flameSpell`, `wrapSpell`, `sparkSpell`, `gustSpell`, `senseSpell`, `renewSpell`.
  - Comments at the values carry the content of settlement rows 6–10 in English, without references to the task record.
- `tests/sim/data.test.mjs`: +8 / −1 lines.
  - Region map test now includes `wasteland: "Pustkowie"` and `deadZone: "Pustkowie"`.
  - Order test now includes `wasteland` after `forestDeep4` and `deadZone` last.
  - `openedBy` assertions: `openedBy("forest")` is `["forestDeep", "wasteland"]`, `openedBy("forestRavine")` is `["deadZone"]`, and `openedBy("wasteland")` and `openedBy("deadZone")` are `[]`.

## Choices

- Values for `wasteland` come from the predecessor overlay `balance/overlays/wasteland.json` at `0f1152a8`: 5×5, entrance null, 5 °C, step 5, berry only (density 0.3, stock 6, renew 60), no attackers, streak 480, `carryIn` 10, no `carryOut`. The `goalText` was written by hand: "Osiem godzin bez jednej zmiany programu, na mrozie i bez jednego patyka."
- Values for `deadZone` come from `balance/overlays/dead-zone.json` at `0f1152a8`: 5×5, entrance null, 37 °C, step 5, the four Las resources (stick 0.7/12/30, berry 0.5/8/40, moss 0.4/6/60, fiber 0.4/6/60), wolf chance 0.015 with cooldown 90 unchanged (D-144). Solving is `{ streak: 540, defeatedAttacks: 3 }`.
  - Free number: the streak is 540, picked to match Las — jar, which opens the map. The comment says so.
  - The first solving-text sentence starts with "540 minut", as the data test requires.
  - `goalText` is "Dziewięć godzin bez zmiany programu i trzy pokonane wilki."; `completionText` is "Martwa strefa rozwiązana".
- Rejected alternative for the field name: none considered beyond the name `suppresses` used in the task's settlement row 9 and the Context; the handoff named the field only as "the list of the character skills the map suppresses".
- No entry condition, no solving condition asking for a missing thing, no wall mark (D-448). No new test expects a number of either map (D-449).
- The data test for `suppresses` content was not added; the handoff did not ask for one, and the list is not a number.

## Checks

Each run is `npm test -- <file>` unless stated; exit codes from the run:

- `npm test -- tests/sim/data.test.mjs`: exit 0, 61 pass, 0 fail (log `.runs/executor-2/data.test.log`).
- `npm test -- tests/sim/discovery.test.mjs`: exit 0, 52 pass, 0 fail.
- `npm test -- tests/sim/map-card.test.mjs`: exit 0, 11 pass, 0 fail.
- `npm test -- tests/sim/action-targets.test.mjs`: exit 0, 15 pass, 0 fail.
- `npm test -- tests/sim/rules.test.mjs`: exit 0, 6 pass, 0 fail.
- `npm test -- tests/view/maps-screen.test.mjs`: exit 1, 51 pass, 2 fail. Failing tests, both caused by the new map being open when Las is solved:
  - "with no map named the catalog holds the open maps alone, the solved ones folded, and the right area says to pick from it" (`tests/view/maps-screen.test.mjs:229`): expected `["Las — głębiej"]`, got `["Las — głębiej","Pustkowie"]`.
  - "a row is a link to the map's address, its circle says whether the map is solved, and the map named is the marked row" (`tests/view/maps-screen.test.mjs:273`): expected `["#/mapy/forestDeep"]`, got `["#/mapy/forestDeep","#/mapy/wasteland"]`.
  - These tests state the open-map list as it was before Pustkowie. Per the handoff I left them as they stand and report them. Their result on the base was not measured by a separate run; the failure is attributable to the new map's opener (`forest`) being solved in the fixture.
- `npm test -- tests/view/maps-record.test.mjs`: exit 0, 10 pass, 0 fail.
- `npm test -- tests/balance/progression.test.mjs`: exit 0, 22 pass, 0 fail.
- `npm test -- tests/balance/check-map.test.mjs`: exit 0, 8 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npx prettier --check` on both changed files: exit 0.

Red run of the changed data tests on the base was not performed. The changes to the order, region and opens tests are list expectations, not invariant tests, so no failing-first run was required by the method.

Not run by this slice: the full `npm test` gate (forbidden by the session rule), and the remaining checks named elsewhere in the plan.

## Own-work check

Requirement most likely unmet: the order of the data (D-466) and the rule that a rung is a row of numbers only. The check: list the keys of `MAPS` and assert `Object.keys(MAPS)` equals the expected order with `wasteland` after `forestDeep4` and `deadZone` last; also confirm `wasteland` and `deadZone` are full rows rather than rungs (they have `name` and `region`). Result: the order test in `tests/sim/data.test.mjs` passes with the expected order (exit 0 above), and both maps carry their own name and region in their rows.

## Unread material

- `foundations/decisions.md` D-316 (range 12402-12542): read through the Rationale, but the long lines were cut to 600 characters by `cut -c1-600`, so the tail of its "Rejected" list was not read in full. Nothing in the slice depends on that tail (the slice only uses the tint-follows-streak sentence, which was read).
- `guidelines/testing.md`: read whole (510 lines in three reads).
- `guidelines/coding.md`, `guidelines/coding-content-data.md`: read whole.
- Foundation entries D-24, D-136, D-58, D-144, D-187, D-448, D-449, D-464, D-465, D-466 and the invariants and glossary passages were read as the handoff gives them.
- The task passages, the spec, the plan and the decisions list were not opened; the handoff copied the passages the slice needs, and those were used as given.

## Searches not found or unclear

- None unresolved. The names of the six spell skill identifiers were found in `src/browser/sim/data/skills.ts` (`flameSpell`, `wrapSpell`, `sparkSpell`, `gustSpell`, `senseSpell`, `renewSpell`).

## Reaches beyond the dispatch

- Read `src/browser/sim/data/skills.ts` to find the skill identifiers, since the type `SkillId` is needed for the new field. Reason: the field's type must name the skill identifiers.
- Read the predecessor overlays with `git show 0f1152a8:...`, as the handoff directed.

## Working copies

- No worktree or clone was made. The check logs are written to `.runs/executor-2/`, which is the working-copy directory the handoff names; they are outputs of the checks, not copies, and they stay there. Nothing needs removing.

## Questions for the orchestrator

1. The two `maps-screen.test.mjs` failures are the test expectations of the open-map list. Should Slice 2 leave them failing, or does a later slice repair them? The handoff says to leave them as they stand, so I did.
2. The free streak length of Martwa strefa is set to 540 (matching Las — jar). If the orchestrator prefers another value, it is a one-line change in the row and its comment.

## Base measurement of the two failing maps-screen cases (added after coordinator request)

Working copy: `.runs\executor-2\base`, a detached `git worktree` at `3862efaeabb37c4843bbbf04cd7eb2d0d09faa0e`. Its `.the-way` was copied from the main worktree (same pin `45802dc2`), and its `node_modules` was a junction to the main worktree's. No code was changed and no commit was made.

- Command, run from the base copy: `npm test -- tests/view/maps-screen.test.mjs`, exit 0, 53 pass, 0 fail (log `.runs/executor-2/base-maps-screen.log`).
- On the base both cases pass:
  - "with no map named the catalog holds the open maps alone, the solved ones folded, and the right area says to pick from it": pass.
  - "a row is a link to the map's address, its circle says whether the map is solved, and the map named is the marked row": pass.
- Reading: on the base, neither case has the new map, so both pass. On the slice's commit `83781fd8` the same two cases fail with the Pustkowie entry added to the open-map list. Both failures are therefore caused by the slice's data change, not by a failure already present on the base.

Working copy removal: the junction was removed with `rmdir` (the target `node_modules` was left intact and verified), then `git worktree remove --force` on `.runs/executor-2/base` and `git worktree prune`. The path no longer exists and `git worktree list` no longer shows it.
