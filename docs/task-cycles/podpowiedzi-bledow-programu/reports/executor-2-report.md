# Executor of slice 2 — The simulation finds contradictory and covered rules

- **Status:** done
- **Commit:** `f09ad0bb` feat: find rules whose conditions contradict each other or that a walk above always covers
- **Files (all new lines, none removed):**
  - `src/browser/sim/rule-conditions.ts` — new, about 250 lines
  - `tests/sim/rule-conditions.test.mjs` — new, about 420 lines
  - `guidelines/coding-simulation-module.md` — +1 (the row of the module)

## Interface for Slice 3

- `conditionAlternatives(group: JoinedCondition, rule: JoinedCondition): ConditionAlternative[] | null` — `ConditionAlternative` is `{ condition, place: "group" | "rule" }[]`; `[]` is a rule switched off; `null` is past 256.
- `ruleConditionFault(program, ruleId, reach, skills = {}, mapId?): RuleConditionFault | null` — `{ kind: "contradictory", item, below: { value, place }, atLeast: { value, place } }` or `{ kind: "covered", by: RuleId }`. It holds no words.

## Checks

| Command | Exit |
|---|---|
| `npm run build` with a stub `ruleConditionFault` returning null | 0 |
| `node --test tests/sim/rule-conditions.test.mjs` on the stub (written first; assertions fail) | 1 |
| `python .../heavy.py -- npm.cmd run build` | 0 |
| `node --test --test-concurrency=3 tests/sim/rule-conditions.test.mjs tests/sim/simulation-inputs.test.mjs` | 0 (63 of 63) |
| `python -B tests/invariants/test_simulation_isolation.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors), run again after the last test edit |
| `node node_modules/.bin/prettier --write` / `eslint` on the two new files | 0 |
| `node --test tests/sim/rule-conditions.test.mjs` after the last added case | 0 (62 of 62) |

Not run: the rule-of-size pass (`tests/quality/test_function_and_file_size.py`; my direct call of its ESLint config exited 2 because it was given no files the way the test gives them, so it checked nothing), the rest of `tests/quality`, `npm test` (the handoff excludes it) and StrykerJS (the reviewer's).

## Own-work check

Requirement judged most likely unmet: an answer is never false — „contradictory” only where no backpack fulfils the two conditions, „covered” only where the upper condition holds whenever the lower one does, however „wszystkie” and „którykolwiek” nest. Check: a one-off brute force of 100 000 random pairs of group and rule conditions over „Zawsze”, „Zapas poniżej”, „Mam co najmniej” of two items and nested lists, each answer compared with every backpack of 0–8 pieces through `joinedConditionHolds`; also that every unsatisfiable rule that is not switched off is answered „contradictory”. Result: 10 127 contradictory, 15 054 covered, 0 wrong. It covers backpack conditions only; the other kinds stand on the cases of the test.

The slice alters no behaviour a user sees: nothing calls the module yet, so there is no walk and no screen check.

## Choices (way rejected, cost if wrong)

- A temperature has no lowest value: nothing in `body.ts` clamps it from below, so „Temperatura poniżej 30” is not left out. Rejected: the condition's `min` (30.0) as the floor. Cost if wrong: a mark at a rule the player switched off that way; one line of `LOWEST_READ`.
- The other floors are 0, „Zdrowie” and „Przeciwnik” included, kept in `LOWEST_READ` in the module, typed by the „below” kinds so that a new numbered kind does not compile without a row. Rejected: a field in `data/conditions.ts` (outside *Change*).
- A group whose condition is outside the repertoire or holds a gone part silences its rules and makes its „Wędruj” no cover (D-127, D-547). Rejected: silence only for the rule's own `outsideReason`, which would mark a rule of a group the character cannot use.
- The 256 limit counts the alternatives left after the unfulfillable ones are dropped at each leaf, over group and rule together; an intermediate list over 256 also gives no answer. Rejected: counting before dropping. Cost: a difference only for conditions of that size.
- Pairs within one rank are taken in the reading order of „Zapas poniżej”, then of „Mam co najmniej”.
- For covering, a contradictory alternative of the lower rule must still imply an alternative of the upper one (the task's words taken literally); the miss is silence.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-305 and D-811, by search: the sentences the `decision:` lines of the test quote.
- `.the-way/elements/decisions/template.md`, passage on the line `decision:`: its form.
- `src/browser/sim/body.ts`: whether temperature has a floor.
- `tests/sim/simulation-inputs.test.mjs` (head and table) and `src/browser/sim/program-check.ts` (by search, empty lists): how a new module is picked up.

## Other places

- **Other places that state what changed:** the change adds a module; the one list of the simulation's modules found, the table of `guidelines/coding-simulation-module.md`, has its row. The part map takes `src/browser/sim/**` by pattern. Named, not changed (outside *Change*): the clause `tests:` in *Verification* of D-305 (`foundations/decisions.md`) names only the absence of „⊘” and of the class `warning`, while `tests/sim/rule-conditions.test.mjs` now holds parts of its sentences on the reasons and on silence.

## Working copies

`.runs/executor-2/` of the worktree held the build and test logs and the brute-force script `probe.mjs`; the whole directory is removed.

## Unread material

`src/browser/sim/types.ts`: read the condition, action and program types (to about line 200), not the rest. Everything else the handoff names was read at the ranges given.

## Searches not found or unclear

none
