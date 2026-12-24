# Report: executor of slice 3, `podpowiedzi-bledow-programu`

- **Status:** done

## Files and commits

Commit `b75b7703` (feat: find rules whose stock threshold is too low and give one fault a rule).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/rule-faults.ts` (new) | 387 | 0 |
| `tests/sim/rule-faults.test.mjs` (new) | 438 | 0 |
| `tests/sim/rule-faults-reference.test.mjs` (new) | 109 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `src/browser/sim/rule-conditions.ts` (outside *Change*, see Adaptations) | 2 | 2 |

## Interface for the next slice

- `ruleFaults(inputs: FaultInputs): Record<RuleId, RuleFault>`; a rule with no fault has no key.
  `FaultInputs = { program, reach, skills /* skillsOn */, mapId, backpack, gear }`.
- `RuleFault = RuleConditionFault | ThresholdFault`;
  `ThresholdFault = { kind: "threshold", item, needed, neededBy: "action" | "rule" | "group", gatherer: RuleId, below: number }`.
- `faultInSight(run: RunView & Pick<MapRun, "activeCombat">, program, reach, ruleId): boolean`.
  It computes the fault from the run itself (skills as its map lets them act, backpack, gear).
- The silence about a rule that already fired in the map run is not in this module (it takes no rule counts).

## Checks

- Tests written first, against an empty `ruleFaults` and `faultInSight`: `node --test --test-concurrency=3 tests/sim/rule-faults.test.mjs tests/sim/rule-faults-reference.test.mjs`: exit 1, 96 tests, 36 failed on assertions.
- First build with the module written: `npm run build` exit 1, `rule-faults.ts(149,13): error TS2698`; fixed. The test run that followed it in the same command failed on the missing build.
- After the fix: 160 tests (with `simulation-inputs` and `rule-conditions`), 12 failed, all from wrong inputs in my new tests (recipes the mage cannot make, a map with no attacker, a game with no character); the inputs were corrected, the expected behaviour was not weakened.
- Final, on the committed code:
  - `npm run build`: exit 0
  - `node --test --test-concurrency=3 tests/sim/rule-faults.test.mjs tests/sim/rule-faults-reference.test.mjs tests/sim/simulation-inputs.test.mjs`: exit 0, 100 of 100
  - `python -B tests/invariants/test_simulation_isolation.py`: exit 0
  - `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (two earlier runs exit 1 on the wording of my two `decision:` quotations; fixed)
  - `python -B tests/quality/test_function_and_file_size.py`: exit 0
  - `npx eslint` and `npx prettier --check` on the changed source: exit 0 (one earlier eslint exit 1, an unused import; fixed)
- `tests/sim/rule-conditions.test.mjs`: exit 0 in the run of 162 tests; after it only `rule-faults.ts` changed.
- Not run: `npm test` (left to CI by the cycle's limits); StrykerJS (the reviewer's).
- No command ran longer than 15 minutes; the heavy queue made the last build wait 518 s.

## Acceptance criterion: reference programs

Every program of `REFERENCE_PROGRAMS` has no fault, and no rule of any of them shows a reason of its own (asserted as a precondition, so the check judges every rule). No program had to be excepted; `tests/sim/reference-programs.mjs` is not changed. The second test: `forestWorkingS4B2M4F4` with its stick threshold lowered from 4 to 3 and „Zabierz” emptied has the threshold fault at „Wytwórz — ognisko” (6 needed, below 3).

## Own-work check

Requirement most likely missed: „reguła zbierająca bez „Zapas poniżej” tego przedmiotu nie ma granicy” when a bounded and an unbounded gathering rule of one item stand together, and the group's „Zapas poniżej” read as „Zawsze” in the in-sight judging (my first tests held only the single unbounded rule and the rule-level number). Added both cases to `tests/sim/rule-faults.test.mjs`; both passed with the code as it was.

## Walk

None: the slice adds a pure module nothing calls yet, so nothing a player sees changes.

## Choices

- **A contradictory alternative of „którykolwiek” is left out** of the gathering bound and of the condition's need. Rejected: counting it, which gives a too high bound in `any(below 5, all(atLeast 12, below 10))` and misses a certain fault. Cost if wrong: one line.
- **More than 256 alternatives:** a gathering rule has no limit and the judged rule gets no threshold fault (silence).
- **In sight, „each lacking item”** is every item the rule lacks, those of all blocked alternatives of „którykolwiek” included, so the game waits until none of them is gathered any more. Rejected: per alternative, which shows the mark earlier. Cost if wrong: a later mark in a program with two gathered items in two alternatives.
- **The written number a gathering stops at** is, per rule, the highest over its alternatives of the lowest number, group included.
- **„Załóż” and places of several slots:** as the plan words it, „Załóż” of another item of the same place silences also for the pockets, where it never swaps a piece out. No pocket item is gathered today, so it shows nowhere.
- **Silences of crafting and loot** cannot occur with today's data (no gathered item has a recipe or lies in a creature's loot), so their tests set the data row for one case and restore it (`withData`); the same is done for recipes of more than one piece.
- **Reference test skills:** one rank of each branch a program's actions need or `REFERENCE_PROGRAM_NEEDS` names, the lowest amounts and so the strictest check. Rejected: `skillsFor` of `balance/character.mjs`, which needs a practice and imports another part.

## Adaptations

- `src/browser/sim/rule-conditions.ts`, outside my *Change*: `judged` and `contradictionIn` are now exported, so that `rule-faults.ts` calls them instead of holding a copy. No behaviour changed.

## Other places that state what changed

- The list of simulation files in `guidelines/coding-simulation-module.md`: row added (in *Change*). Searched `git ls-files` for `rule-conditions`: the guideline table, the import in `rule-faults.ts`, `tests/sim/rule-conditions.test.mjs`; nothing else to change.
- Repeat merged after the first return, at the orchestrator's request (section "Merge of the attack context"): the combat context of an attack stood in `rule-faults.ts` and inline in `ruleSigns`.

## Reaches beyond the dispatch

- `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`: read whole in one call, though my *Read* names ranges of it; an error against `slice.md`, nothing in the change rests on the rest.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: named by the method.
- `foundations/decisions.md` D-305: whole, for the sentences the `decision:` lines quote.
- `balance/character.mjs`: how the balance instrument gives a reference program its branches and gear.
- `src/browser/sim/character.ts`, `gear.ts` data, `resources.ts`, `items.ts` (recipe and `fits` rows), `gone-parts.ts`, `skills.ts` (`skillBonus`), parts of `understanding.ts` (`joinedConditionInRepertoire`, `editorRepertoire`): signatures the module and the tests call.
- `tests/sim/rule-conditions.test.mjs`, `time.test.mjs`, the head of `simulation-inputs.test.mjs`: the shape of existing tests.

## Working copies

No worktree or clone. `.runs/executor-3/` held check logs, two run scripts and one probe script; removed.

## Unread material

- `src/browser/sim/data/maps.ts:1-140` read whole; `src/browser/sim/types.ts` read in part (lines 1-200 and 385-470).
- `src/browser/sim/understanding.ts`: the ranges named, printed as lines 105-192 and 440-540.
- `tests/sim/reference-programs.mjs`: read in part (lines 1-200, 585-660, 1430-1590 and the list of exports); the programs are run whole by the reference test.
- Everything else named: whole or the named ranges.

## Searches not found or unclear

none

## Merge of the attack context (sent back by the orchestrator)

Commit `3167a475`, after `b75b7703`: `refactor: :recycle: share the context of an attack between the rule signs and the rule faults`. No behaviour change.

- `attackContext(run)` now stands in `src/browser/sim/combat.ts`, the module of combat, which both callers can import with no cycle. Not `program.ts`, which the plan says does not change, and not `run-readouts.ts`, which imports `game.js`.
- `src/browser/sim/run-readouts.ts` and `src/browser/sim/combat.ts` are **changed outside my *Change*, at the orchestrator's request**; `rule-faults.ts` lost its own `combatContext`.
- Other places: searched `src/browser` for `opponentHealth` and `activeCombat.creatureId`; no third copy of this context.

Checks:

- `npx prettier --check` and `npx eslint` on the three files: exit 0.
- `npm run build` (heavy queue): exit 0.
- `node --test --test-concurrency=3` on every `tests/sim` file that imports `run-readouts.js`, `sim/combat.js` or `rule-faults.js` (rule signs, encounter turns, combat and rule faults among them) and `simulation-inputs.test.mjs`: exit 0, 563 of 563.
- `python -B tests/invariants/test_simulation_isolation.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0.
- `python -B tests/quality/test_function_and_file_size.py`: exit 0.

`.runs/executor-3/`, made again for these checks, is removed.
