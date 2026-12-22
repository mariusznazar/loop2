# Executor report, slice 12: a character without nature energy, and a character of a chosen archetype, in the simulation

**Status:** done with concerns

- Concern 1: the judging path (`src/browser/sim/judging.ts`) has no test of its own in `tests/sim/craftsman-run.test.mjs`; see "Checks not run or not covered".
- Concern 2: during the work I edited five files of the main checkout `` by a wrong path; I reverted them there and re-applied the same edits in the worktree. The main checkout is clean again. Details under "Incident".

## Commits

- `3835da9f` feat: :sparkles: never hold the nature energy condition for a character without nature energy (base `ba10d48d`, not pushed)

## Files changed (against base ba10d48d)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program.ts` | 3 | 1 |
| `src/browser/sim/game.ts` | 20 | 6 |
| `src/browser/sim/loop.ts` | 2 | 0 |
| `src/browser/sim/judging.ts` | 2 | 0 |
| `balance/engine.mjs` | 6 | 1 |
| `tests/sim/craftsman-run.test.mjs` (new) | 155 | 0 |

Total: 6 files, 186 added, 10 removed.

What changed:
- `program.ts`: `RunView` picks `hasNatureEnergy`; `conditionHolds` for `natureEnergyBelow` returns `run.hasNatureEnergy && run.natureEnergy < condition.value`. The rule stays in the repertoire, the condition never holds for a character without nature energy (D-175).
- `game.ts`: `createCharacter(state, name, archetype = CREATED_ARCHETYPE)` creates the given archetype and throws `createCharacter: the archetype … is not known` where `state.understanding.archetypes` lacks it. `startMapRun` (the manual run in `send`) passes `hasNatureEnergy: ARCHETYPES[listed.archetypeId].hasNatureEnergy`.
- `loop.ts` (`beginRun`) and `judging.ts` (the twelve seeds): the same option, from the character's archetype.
- `balance/engine.mjs`: `startOf` passes the same option; `makeState` takes an optional `archetype` (default: the mage, as before).
- `newMapRun` in `run.ts` already took `hasNatureEnergy` (option, default true) and `MapRun` already carried it (slice 10); I did not change `run.ts`. The handoff's "calls gain an argument" was read as these four call sites.

## Tests

`tests/sim/craftsman-run.test.mjs` — six tests, written first:
1. Craftsman, manual run (`send`), numbers 30, 100, 101, 1000: `natureEnergyBelow` alone and in `all` never starts the rule; in `any` with an always-part it does.
2. Control: the mage (hasNatureEnergy true, energy 100) starts a rule of `natureEnergyBelow 101`.
3. Acceptance criterion: full Understanding, program `[sense moss, explore, wander]`: the craftsman's first pick is rule 2 (`explore`, a survival action); the mage's is rule 1 (the spell).
4. Earning loop (`startLoop`): the craftsman's loop run has `hasNatureEnergy` false and no rule starts.
5. Balance instrument (`startOf` from `makeState({archetype: "craftsman"})`): same as 4.
6. `createCharacter` with an archetype: `craftsman` is kept; the default is `elementalMage`; refused for `newGame()` (no craftsman in the Understanding) and for an unknown `dragon`.

The number 101 cannot go through `setProgram` (the program check refuses it, D-376). The test stores the program into the state directly (`storing`), as a saved program may hold it (D-213).

Decision lines: test 1 quotes D-175 "A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury poniżej” never holds, whatever number it asks for, while the condition stays in its repertoire."; test 2 quotes D-176; test 3 quotes D-126. `python -B .the-way/elements/common/foundation_check.py` passes with them.

## Checks

Failing run of the new test on the base (before the change), `npm test -- tests/sim/craftsman-run.test.mjs`, log `.runs/executor-12/run4.log`: exit 1, 5 of 6 failing (the mage control passed, as it should). Assertions: `true !== false` for `hasNatureEnergy` (run 1), `the spell is passed over` (acceptance), loop and balance `hasNatureEnergy`, and the `createCharacter` archetype.

After the change:
- `npm test -- tests/sim/craftsman-run.test.mjs`: exit 0, 6 pass (log `run6.log`).
- `npm test -- tests/sim/body.test.mjs`: exit 0, 40 pass.
- `npm test -- tests/sim/character-team.test.mjs`: exit 0, 6 pass.
- `npm test -- tests/sim/judging.test.mjs`: exit 0, 21 pass.
- `npm test -- tests/balance/agreement.test.mjs`: exit 0, 21 pass.
- `npm test -- tests/balance/engine.test.mjs`: exit 0, 11 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npm run build`: exit 0.
- `npx prettier --check` on the six files: exit 0 (the new test was reformatted once with `--write` before the commit).
- `npx eslint` on the six files: exit 0.

Mutation in the head, not run with a tool: removing `run.hasNatureEnergy &&` from `conditionHolds` makes tests 1, 4 and 5 fail (the craftsman's energy 100 is below 101 and the rule starts); reading the flag from the mage instead of the archetype breaks test 2 or 3.

## Checks not run or not covered

- **Judging path: no test that observes it.** Probe `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-12-probe.mjs` (copy of `.runs/executor-12/probe.mjs`): `judgeOnSeeds` results are identical with and without a rule of `natureEnergyBelow 101` and each of `explore`, `wander`, `gather stick`, `gather berry`, `sense moss`, both for the mage and the craftsman. So `judgeOnSeeds`'s `results` do not show whether a rule started. I dropped the judging test rather than keep one that passed before the change. The `judging.ts` edit is one line, covered by `judging.test.mjs` (21 pass) and by the shared option; no test proves the craftsman's judged runs skip the rule. The handoff asks for judging in "each kind of run"; this is a gap to decide on (possible follow-up: expose the seeds' runs or the judged minute count in a test seam).
- Full `npm test` (no argument) not run, per the handoff limits. No full `progression` measurement (not needed: no balance curve changed; the calls gain an argument only).

## Incident

While editing, I used the path `src/...` and `balance/engine.mjs` for five edits instead of the worktree path. Those five files in the main checkout got my edits. I checked the main checkout's diff before anything else: it contained only those edits (`git diff --stat` on the five files, and the lines reviewed). I restored them with `git checkout -- balance/engine.mjs src/browser/sim/game.ts src/browser/sim/judging.ts src/browser/sim/loop.ts src/browser/sim/program.ts` in `the main checkout`, after which `git status` there is empty. I then re-applied the same edits under ``. Nothing else in the main checkout was touched. The orchestrator may want to confirm the main checkout is clean.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-310 entry at 11484-11524: not read (named in the handoff's foundation list, not in my Read list).
- `src/browser/sim/run.ts` 1-300: read (the options and `newMapRun`, `stepMinute`).
- `src/browser/sim/combat.ts:120-135` (`viewOf`): read, to see that a `RunView` is built by spreading the run, so the new pick needs no change there.
- `src/browser/sim/archetypes` data, `balance/engine.mjs` `makeState`/`startOf`, `tests/sim/program-fixture.mjs`, `tests/sim/loop.test.mjs` (helper `game`), `tests/sim/conditions.test.mjs` header: read to write the test and the balance change.
- `a rule file of the author's private notes` and `.ai/rules/git.md`: read because the hook delivered them before a script and before the commit.

## Working copies

- `.runs/executor-12/` (ignored): logs `run1.log` … `run6.log`, `build.log`, `prettier*.log`, `eslint.log`, `foundation*.log`, and the probe, which I moved to `reports/executor-12-probe.mjs`. No worktree or clone was made; nothing to remove under the rule of working copies beyond the directory's logs, which stay as evidence.

## Other places that state what changed

- Searched for `createCharacter`, `natureEnergyBelow`, `Energia natury poniżej` and `hasNatureEnergy` across the repository (excluding `dist`, `node_modules`, `.runs`). The places that state the condition are the foundation entries (already written), the data and view tests that show the label, and the comments of `data.test.mjs` quoting D-121. None states what this slice changed: the signature of `createCharacter` gained an optional argument and no text lists its parameters; the program-check and the saved-game reader are unchanged.
- Changed: none outside the Change list.

## Searches not found or unclear

- Nothing looked for and not found, beyond the judging observation above.

## Unread material

- `foundations/decisions.md` D-310 (11484-11524): not read, not named in my slice's Read list.
- `guidelines/styleguide-browser-view.md`, `guidelines/coding-saved-game.md`: not read; not in the slice's files.
- `.claude/skills/loop2-balance/SKILL.md`: not read; the slice does not need the full measurement (handoff).
- Task passages: used as quoted in the handoff; `task.md` itself not read (handoff asks not to).

## Choices

- Judging test dropped instead of a test that passes before the change (see above). Cost if wrong: the judging path has only the shared option, so a later edit that drops the flag in `judging.ts` would not be caught by a test of this slice.
- `makeState` gained `archetype`, instead of a new helper; cost: a balance-engine signature change, no caller breaks (default unchanged).
- The `createCharacter` refusal throws, as the name refusal does; cost: a caller that passes an unknown archetype gets an exception, not a result. Only the new tests and the default call pass it.

## Follow-up: cross-part import of the balance instrument

The coordinator reported that `tests/sim/craftsman-run.test.mjs:5` imported `balance/engine.mjs`, and the part `simulation` does not depend on `balance-tools`. Fix:

- Commit `bd2e97c2` test: :white_check_mark: move the balance instrument's craftsman start to a test of balance-tools, on the branch head (on top of `ead113e3`).
- `tests/sim/craftsman-run.test.mjs`: the balance case (`startOf`, `makeState`) and the two imports are removed; the header says where the instrument's case lives.
- New `tests/balance/craftsman-start.test.mjs`: the craftsman's start passes over the `natureEnergyBelow 101` rule (`hasNatureEnergy` false, activity `wait`), and the mage control starts it (`rule`). The program is written out in the file, so the test imports no part of the simulation's tests.
- No part map change.

Checks, each exit code read directly:
- `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0 (before the fix: exit 1, the one failing assertion named `tests/sim/craftsman-run.test.mjs:5`; log `.runs/executor-12/cross2.log`).
- `npm test -- tests/sim/craftsman-run.test.mjs`: exit 0, 5 pass.
- `npm test -- tests/balance/craftsman-start.test.mjs`: exit 0, 2 pass.
- `npx prettier --check` on the two new test files and the five source files of the slice: exit 0.
- `npx eslint` on the same files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".

The judging gap noted above still stands.
