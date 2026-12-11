FAIL 8f75600f70fc883cf77a54cd61493db0cc1b0878

# Review of slice 9, range `39bb8013..8f75600f`

The product code (`takeBackBranch`, the cache's count and key version 4) does what D-492, D-200, D-463, D-440 and D-441 give. A probe confirmed it through save and load. The three blocking findings are all in the slice's test side.

## Important (blocking)

### I-1. The new test file is not formatted, so a gate test fails
- **Place:** `tests/sim/take-back.test.mjs:66-67`, `:86-87`, `:94-95`.
- **What:** Prettier would rewrite the three `buyBranch(...).state` expressions.
- **Why it matters:** `npm test` is red. The invariant `prettier-source-format` and the rule "Formatter" of `guidelines/coding.md` are broken.
- **Evidence:** `npm test -- tests/quality/test_quality_invariants.py` exits 1 (`test_prettier_source_format`; 1 of 8 fails). `npx prettier --check` over `src`, `tests`, `scripts` and `balance` names this one file.
- **Fix:** `npx prettier --write tests/sim/take-back.test.mjs`.
- **Contradiction: yes — invariant `prettier-source-format` (D-32)**

### I-2. The new simulation test is not registered for the mutation tool, so a gate test fails
- **Place:** `stryker.config.json`, `tap.testFiles`. `tests/sim/take-back.test.mjs` is missing.
- **Why it matters:** `npm test` is red. Mutation runs also skip the one simulation test that covers `takeBackBranch`.
- **Evidence:** `npm test -- tests/quality/test_mutation_test_selection.py` exits 1.
- **Already failing on the base:** the same assertion lists five files of earlier slices, missing at `39bb8013` too: `cheaper-spells`, `counter`, `deeper-branches`, `tiers`, `weakening` (`.test.mjs`). Those five are out of scope for this slice, but the test stays red until all six are listed. I did not read the plan, so I cannot say whether a later slice is meant to list them.
- **Contradiction: yes — invariant `mutation-test-selection` (D-94)**

### I-3. No test notices a take-back that erases other branches or acts on the wrong character
- **Place:** `tests/sim/take-back.test.mjs`. It guards `src/browser/sim/skills.ts:367-369` and `:374`.
- **What:** two one-line breaks of required behaviour pass every test of the slice.
  - `const ranks = { ...skill.ranks };` changed to `const ranks = {};` survives. One take-back then removes every rank of the tree, which D-492 *Verification* names as a violation ("one control that takes back every rank of a tree at once"). No case holds a second branch in the same tree.
  - The `find` predicate `entry.id === characterId` changed to `true` survives. A take-back for any character then acts on the first one. No case takes back for character 2. The "unknown character" assertion (`:111`) runs on a state where nobody has a rank, so it passes whatever the lookup returns.
- **Why it matters:** the cases „refuses an unknown character” and „changes the one character alone” pass while what they name is broken. The view case of `judging-cache-gear.test.mjs` also uses character 1 with one branch, so it catches neither.
- **Evidence:** StrykerJS on `skills.ts:358-399` with `take-back.test.mjs` and `skills.test.mjs`: 40 mutants, 34 killed, 6 survived.
  - The two above are real gaps.
  - The other four turn `events: []` into a non-empty list. I judge them not worth pinning.
- **Fix:** add a case with two bought branches of one tree, where the other branch keeps its rank. Add a case where character 2 holds the rank and is the one taken back, with the unknown-character refusal asserted on a state where a rank is bought.
- **Contradiction: no**

## Minor

- **M-1. Restart and the next map run after a take-back are untested** (task, *To do* 5; D-492 second sentence; the slice's *Goal*; D-200). `tests/sim/take-back.test.mjs` only checks that the paused run keeps the rank. The behaviour is correct in my probe:
  - paused manual run: team rank 0, run rank 1;
  - `restart`: run rank 1;
  - `end` then `send`: run rank 0;
  - earning loop: the run going on keeps rank 1, and the run after `endLoopRun` has rank 0;
  - each of these states loads again through `loadSavedGame`.
  The code that does this (`startRun`, `loop.ts`) is unchanged, so this is coverage only.
- **M-2. Two comments still say the stored form is version 3.** `tests/view/judging-cache.test.mjs:4` ("the stored form of version 3 of the cache") and `tests/view/judging-cache-gear.test.mjs:257` ("put under the key of version 3", while `ALA_KEY` is now the version-4 key).
- **M-3. A stray assertion.** `tests/sim/take-back.test.mjs:128` asserts `BRANCHES.keenEye.costs[0]` after the actions, in a case about the count. It guards nothing there. `guidelines/testing.md`, "Behaviour, not implementation", asks for a precondition before the action, labelled as one.
- **M-4. The testing guideline row does not name the new version.** The row of `src/browser/view/judging-cache.ts` in `guidelines/testing.md` names the new count and the new case, and the old version 3. It never says the version is now 4, which the slice's *Goal* asks for ("names the new count, the new version and the new cases").
- **M-5 (out of scope: foundation text, not in the slice's *Change*).** *Verification* of D-492, D-463 and D-440 says that no test holds the take-back yet. After this slice, tests do. The return step should correct it.

## Out of scope

- M-5 above.
- The five unregistered simulation tests of earlier slices (under I-2).

## Declined to judge

- The „Cofnij” control and the screen Postać: not in this slice, which has no walk (the control is Slice 11).
- The three errors of `foundation_check.py` (`character-screen.test.mjs:415`, `knowledge-screen.test.mjs:410`, `maps-screen.test.mjs:1446`): the handoff places them in Slices 12 and 15.

## Claims of the executor's report

- Its focused test counts and exit codes: confirmed.
- "No existing test fails after my change": not true of the gate. `test_quality_invariants.py` fails because of this slice (I-1), and `test_mutation_test_selection.py` fails (I-2). It ran neither.
- It had not read the coding guidelines. I compared the change with the three of them: apart from I-1, I found no breach (new state without writing into arguments, size, ESLint).
- Its repaired edits in the main checkout: `git -C the repository's main checkout status --short` prints nothing.

## Checks

All run from the worktree's root.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/take-back.test.mjs` | 0 | 6 pass |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 27 pass |
| `npm test -- tests/sim/gear-acts.test.mjs` | 0 | 28 pass |
| `npm test -- tests/view/judging-cache.test.mjs` | 0 | 118 pass |
| `npm test -- tests/view/judging-cache-gear.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/judging-cache-record.test.mjs` | 0 | 70 pass |
| `npm test -- tests/view/judging-cache-page.test.mjs` | 0 | 6 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | OK |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | OK |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | OK |
| `npm test -- tests/quality/test_quality_invariants.py` | 1 | I-1 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 1 | I-2 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the three known errors only |
| `npx prettier --check` (changed files, then `src`, `tests`, `scripts`, `balance`) | 1 | `take-back.test.mjs` only |
| `npx eslint` (the six changed code and test files) | 0 | clean |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/skills.ts:358-399"` (in the copy, `testFiles` set to the two files of I-3) | 0 | I-3 |
| `node probe.mjs` (take-back, then `savedGame` / `loadSavedGame`, `restart`, `end` and `send`, `advanceLoopRun`, `endLoopRun`, `stopLoop`) | 0 | M-1 |

- In the probe, one state did not load: a loop run ended in death and not yet taken by `endLoopRun`. The same happens with no take-back, so it is not this change.
- Manual check of the cache's trust boundary, by reading: `KEY_PREFIX` ends in `4|`, so a version-3 key is never matched. The count is read through the same `isCount` check as before, now as `judgingResets`.
- Not run: the full gate `npm test` (held back by the orchestrator). No walk (the slice has none).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `task.md` lines 1-153, not only 97-99: to see the *To do* points and answers around the take-back.
- `loop.ts`, `game.ts` (`startRun`, `restart`, `programOf`), `gear.ts` (`teamAtRunEnd`), `saved-game.ts` (`characterSkills`, `plainMapRun`, `loadSavedGame`), `program.ts` (`actionRefusal`): the callers and contracts a rank that goes down could break.
- `stryker.config.json`, `tests/quality/test_mutation_test_selection.py`, the invariant `mutation-test-selection`: for the mutation run that `guidelines/testing.md` asks of the reviewer, and for I-2.
- `tests/sim` fixtures and `gear-acts.test.mjs`: to build the probe.

## Working copies and an incident

- `.runs/review-slice-9/` held the probe, a copy of the head's files with its own `node_modules` for StrykerJS, and the archive. All of it is removed. No git worktree was made.
- **Incident, repaired.** My first `git archive` failed on a path that does not exist, so the copy was empty. The `npm ci --ignore-scripts` that followed walked up and reinstalled the task worktree's own ignored `node_modules` with install scripts off. I then ran a normal `npm ci` at the worktree's root: exit 0, 268 top-level entries as in the main checkout, `argon2` and `esbuild` load. No tracked file changed, and `git status --short` is empty. The focused tests above ran before this.
- The test runs made `.runs/quality-venv`, the product's own tool environment. It stays.

**Unread material:** none of what the slice's dispatch names. The two ranges of `spec.md` I read as the handoff carries them word for word.

**Searches not found or unclear:** whether a later slice of the plan registers the new simulation tests in `stryker.config.json` (the plan is not mine to read).
