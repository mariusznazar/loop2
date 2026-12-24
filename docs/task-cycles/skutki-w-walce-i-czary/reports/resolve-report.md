# Resolve report: merge of de19ef78 into task/skutki-w-walce-i-czary

**Status:** done with concerns. One quality test is red, and it was already red on 93374e0a (see "Red for another reason").

**Commit:** 1640b1ad2865ba264973bd351ebbc3513780d17c (merge, git's message kept, nothing pushed). 30 files against the first parent, +355 / -215.

## Conflicts

### `foundations/decisions.md` (four blocks)

Each block takes the other task's text, with this task's changes applied to it. That task moved parts of the *Verification* pairs into "tests:", and its form is kept.

- **D-199:** added „Podsycenie” and „Kruchy lód” to the branches with no before-and-after value.
- **D-495:** "twenty" character skills, and "which no test holds yet". The pair's examples about the rope, hide shield and bandage trees are gone, as the other side removed them.
- **D-121:** "attack of a creature" (not "wolf attack") brings „Zawierucha”. Added that the first bear attack brings the bear, „Żar” and „Szron”, and the wolf's neither spell. This task's "fox, alone to one who knows the set of combat" had merged without a marker and stands.
  - The pair's „Skrzesaj” examples are gone, because the other side moved them into "tests:".
- **D-290:** added „Żar” and „Szron” right after „Zawierucha”, and "which no test holds yet".

### `src/browser/sim/data/skills.ts`

The other side's copy of `BranchEffect` and `UnitForms` is dropped, since both live in `data/branch-effects.ts`.

## Other repairs

- `src/browser/sim/data/branch-effects.ts`: the other side's change of the type applied there. `flintSpare` and `cleanFlint` are members of their own, each with its comment.
- Entries both sides changed (D-416, D-199, D-479, D-495, D-121, D-290) were read merged. The counts stand as twenty trees, sixty-three branches and 83 rows. No further wrong merge found.
- Entries changed only by the other side, and its other files: searched for stale counts (eighteen, fifty-seven, five/three spells). Nothing made stale by the merge was found.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx prettier --check src tests` | 0 |
| `node --test --test-concurrency=3 tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs tests/*.test.mjs` | 0 (6427 pass, 0 fail, about 15 min; 12.4 GB free at start) |
| `npm test -- tests/invariants` | 2: "The selected test file does not exist." The command takes one file only. |
| `npm test -- <file>` for each `tests/invariants/test_*.py` | 0 for every file (about 21 min in total, run one after another) |
| `npm test -- tests/quality/test_mutation_test_selection.py` (extra) | 1, see below |
| `git diff --cached --check` | 0 |

The `node --test` run took close to 15 minutes. It was limited to concurrency 3 by the handoff.

Not run: the full gate and `progression` (handoff), and the other `tests/quality`, `tests/deploy` and `tests/agent_workflow` files.

## Red for another reason

`tests/quality/test_mutation_test_selection.py` fails. `stryker.config.json` does not list five simulation tests this task added:

- `tests/sim/carried-combat-set.test.mjs`
- `tests/sim/combat-discovery.test.mjs`
- `tests/sim/combat-effects.test.mjs`
- `tests/sim/effect-branches.test.mjs`
- `tests/sim/effect-spells.test.mjs`

All five files exist on 93374e0a and are absent from its list, so the merge did not cause this. I did not fix it. The full gate will fail until the five paths are added to `tap.testFiles`.

## Noticed, not corrected

- D-199, *Verification*, says "each of the five spell trees". This task has seven spell trees. The sentence was the same on 93374e0a; it may be deliberate if the named test covers only the five original ones (guess, not verified against the test body).

## Other

- **Working copies:** `.runs/resolve/` (comparison and resolution scripts, logs) was removed.
- **Unread material:** the `decisions.md` entries changed by the other side only were not read one by one. They merged without conflict and were covered by the foundation check and the count search.
- **Searches not found or unclear:** the handoff's `npm test -- tests/invariants` is not a form `scripts/test.py` accepts.
