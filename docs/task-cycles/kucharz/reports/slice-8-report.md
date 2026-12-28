# Slice 8 report — the data may keep an action for archetypes without nature energy

**Status:** done

**Commit:** `e6dfff2b4edac6e03e43199fc5e5f49bbdbfc6e7` on `task/kucharz`, based on 57d9563c.

## Files changed

| File | + | - |
|---|---|---|
| `src/browser/sim/understanding.ts` | 80 | 33 |
| `src/browser/sim/game.ts` | 3 | 4 |
| `src/browser/sim/camp-pick.ts` | 6 | 4 |
| `src/browser/sim/data/actions.ts` | 5 | 0 |
| `tests/sim/archetype-condition.test.mjs` (new) | 227 | 0 |

All five are in the slice's *Change*.

## What the slice did

- The mark is `onlyWithoutNatureEnergy?: true` on `ActionDef`. No action carries it yet; **slice 10 sets it on „Rozpal latarenką — ognisko”**.
- `pairOpen`, the one place that judges a pair of verb and target, asks a marked action of the skills of the archetypes with no nature energy alone.
- The repertoire holds those skills in a new optional field, `skillsWithoutEnergy`. It is absent where no such archetype is among those the repertoire was computed through; a marked action is then closed.
- New `repertoireThrough(understanding, archetypes, skills, suppressed)` computes both lists from the archetypes' rows. It is used by `programOf`, `campProgramFor`, the editor's offer, the two knowledge repertoires, the teacher of „robi to …” and the reason of a cell. The only direct product call of `repertoireOf` left outside it is the camp's cut for „Zasil”, which adds a skill to the character's own and passes the field on.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/archetype-condition.test.mjs`, before the code, first run | 1 | 1 pass (the precondition), 7 fail: 6 by assertion, 1 by a TypeError from a wrong field name in my test (`run.activity` for `run.current.activity`), corrected |
| the same, corrected test, `src` put back to the base for the run | 1 | 1 pass, 7 fail, all 7 by assertion |
| the same, with the code | 0 | 8 pass |
| `npm run typecheck` | 0 | |
| `npm test -- tests/sim/repertoire.test.mjs` | 0 | 35 pass, file unchanged |
| `npm test -- tests/sim/archetype-reason.test.mjs` | 0 | 6 pass |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | 10 pass |
| `npm test -- tests/sim/camp-pick.test.mjs` | 0 | 22 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on the five files | 0 | |
| `python -B tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| through `heavy.py`: `node --test --test-concurrency=2` on every `tests/sim` file that names `understanding.js`, `camp-pick` or `programOf`, and the `tests/view` files of the picks and the sending | 0 | 1146 pass, 0 fail, 30 s |

Not run:

- The full `npm test`: CI's, by the handoff.
- `sweep`: `guidelines/coding-simulation-module.md` asks an identical `sweep` of a rebuild that is not to change the play. The slice's *Checks* do not name one. No action carries the mark, so for every action of today `pairOpen` returns what it returned before; the 1146 tests above agree. The task's criterion of an unchanged result from the same seed still needs its measurement in a later step.
- StrykerJS: the reviewer's, by the testing guidelines.

No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: every caller of the repertoire gives what the judgement needs. Two checks:

- A search for `repertoireOf(` in `src`, `balance` and `scripts` finds only the call inside `repertoireThrough` and the camp's cut named above.
- The new test goes through each path with a marked action: a real sending to a map, the reason of a rule, of a target and of a cell, the offer outside a run, and the camp program. It also covers a mage beside a cook who lacks the skill (the skill of one and the missing energy of the other must not join), a map that suppresses the skill, and a marked action no skill grows.

A caller that forgets the field closes the marked action to everyone; it cannot open it to the mage.

## Walk

None: the slice alters no behaviour a user sees, since no action of the game carries the mark.

## Other places that state what changed

Searched: `(no|without)\s+nature\s+energy` over the tracked files, `kept for archetypes` and `keep an action` in `foundations/`, `repertoireOf(` and `predispositions` in `src` and `balance`.

- **Named, outside my *Change*:** `foundations/decisions.md:9063`, D-120, *Verification*: "No invariant and no test checks … an action kept for archetypes with no nature energy." The new test now checks it, with a `decision:` line quoting that sentence of D-120. The part on the lantern itself stays unchecked until slice 10.
- Code taken over: none. `withRow` in the new test does in general what `tests/sim/camp-pick.test.mjs` does by hand for one field in one test (changes a row of the data and puts it back); I left that test as it is.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-560 and D-120 whole: rows 1 and 12 name them without a range.
- `src/browser/view/rule-picks.ts` and `src/browser/view/item-target-pick.ts` in part, to see that the picks read the repertoire only through functions this slice changed.
- `src/browser/sim/carried-programs.ts:50-125` and `src/browser/sim/types.ts`, in part: other readers of predispositions, and the shapes the test uses.
- `tests/sim/camp-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/repertoire.test.mjs`, `tests/sim/camp-pick.test.mjs`, `tests/sim/suppression-reasons.test.mjs`: fixtures, and the shape of the repertoire the existing tests hold.

## Working copies

`.runs/executor-8/` in the task worktree held logs, a script of the edits and a patch. Removed.

**Unread material:** none

**Searches not found or unclear:** none

## Choices

- **An optional field and an optional last parameter of `repertoireOf`.** Rejected: a required parameter, which would make a forgotten caller a type error, but breaks the existing tests that call it with two arguments and compare the whole repertoire, files outside my *Change*. Cost if wrong: a new caller that uses `repertoireOf` where it should use `repertoireThrough` closes a marked action to everyone; the comment of `repertoireThrough` says which to use.
- **A list of skills, not a yes or no.** Rejected: one flag "some known archetype has no nature energy", which would join the mage's skill with another archetype's missing energy, against the slice's goal.
- **The test marks the data in its own process and puts the row back**, as `camp-pick.test.mjs` does. Rejected: loading a second copy of the modules, as `suppression-reasons.test.mjs` does, which would repeat its loader. Each test file runs in a process of its own, so no other file sees the mark.
- **`couldEverMake` and `couldEverExtract`** (the hints before a sending) take only predispositions from `src/browser/view/send-lines.ts`, outside my *Change*. They would call a marked „Wytwórz” or a marked extraction closed to everyone. Neither is planned; a later task that marks one has to give them the archetype.

## Problems

None.
