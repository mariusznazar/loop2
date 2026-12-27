# Executor report — slice 14

**Status:** done with concerns — two test files outside *Change* had to change, and two tests that use the shared programs fail on the slice's base too.

## Files changed and commits

Commits:

- `694733f9` feat: :sparkles: describe a condition with its direction and place in the balance instrument
- `4de3fd23` test: :white_check_mark: write the stock from a number up in its new shape in the shared inputs

| File | + | - |
| --- | --- | --- |
| balance/describe.mjs | 40 | 19 |
| tests/balance/cli.test.mjs (outside *Change*) | 42 | 11 |
| tests/sim/carried-fields.test.mjs (outside *Change*) | 2 | 0 |
| tests/sim/fault-marks-fixture.mjs | 7 | 2 |
| tests/sim/fault-marks-kept.test.mjs | 6 | 1 |
| tests/sim/reference-programs.mjs | 2 | 1 |
| tests/sim/rule-conditions.test.mjs | 6 | 6 |
| tests/sim/rule-faults.test.mjs | 5 | 4 |
| tests/sim/saved-game-fixture.mjs | 72 | 13 |
| tests/sim/saved-game-suppression.test.mjs | 1 | 1 |
| tests/sim/saved-game.test.mjs | 11 | 4 |

`tests/balance/progression-archetype.test.mjs`, named in *Change*, is unchanged: it only calls the helper `itemAtLeast`, which keeps its name, and it states nothing else that the slice alters. It passes.

## Checks

Each through `heavy.py`:

| Command | Exit |
| --- | --- |
| `npm test -- tests/balance/cli.test.mjs`, new expectations before the change of `describe.mjs` | 1 (4 assertions fail: no direction word, no place of the gear; 32 pass) |
| `npm test -- tests/balance/cli.test.mjs`, after | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 |
| `npm test -- tests/sim/fault-marks-kept.test.mjs` | 0 |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 |
| `npm test -- tests/sim/rule-conditions.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 |
| `npm test -- tests/balance/progression-archetype.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/sim/carried-fields.test.mjs`, after its two rows | 0 (10 of 10) |
| `npm test -- tests/browser/screen-layout.test.mjs` (imports `fault-marks-fixture.mjs`) | 0 (28 of 28) |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 67 errors, none names a file of this slice (`cli.test.mjs` and `carried-fields.test.mjs` included); not run on the base |
| `npx eslint balance/describe.mjs tests/balance/cli.test.mjs tests/sim` | 0 |
| `npx prettier --check ... balance tests/sim tests/balance` | 0 |

Also run, beyond the *Checks*: `node --test --test-concurrency=2` on the other 48 Node test files outside `tests/browser/` that import `reference-programs.mjs`, `saved-game-fixture.mjs`, `saved-game-documents.mjs` or `fault-marks-fixture.mjs` — exit 1, 599 of 603 pass. The four failures, each run again on the base `38cd2c00`:

| Test | Base | After |
| --- | --- | --- |
| `carried-fields`: „every field of a full document of the current version is carried or listed as skipped” | passes | failed: my fault, repaired (below) |
| `condition-tree`: „one part outside the repertoire puts the whole condition outside it…” | fails | fails |
| `condition-tree`: „a kind with a target that is not held is named by its kind…” | fails | fails |
| `joined-program`: „a rule with a part outside the repertoire shows amber…” | fails | fails |

The three that fail on the base expect „Energia natury poniżej” / „Zapas poniżej” where the game now says „Energia natury” / „Zapas”. They are not in my *Change*, and I left them.

The full suite was not run, as the method and the handoff give.

## Own-work check

Requirement: the reference programs written in the new shape decide as before (task, To do 9), and the shared inputs hold no `itemAtLeast`.

- Probe `executor-14-probe.mjs` (beside this report), run as `node .runs/executor-14/probe.mjs`, exit 0: 14 reference programs, 48 rewritten conditions, seeds 1-3 each — all 42 map runs equal, field for field, to the same programs with `itemAtLeast`. This is no substitute for the `sweep` of Slice 23. To run it again, put it two directories under the worktree root (its imports are relative).
- `rg itemAtLeast` over the changed files finds only the helper's name and its uses in `reference-programs.mjs`.

## Walk

The change alters what a command in a terminal prints: `npm run balance -- programs`.

| Case | By what | Verdict |
| --- | --- | --- |
| Conditions of the reference programs carry name, direction, number and target | `npm run --silent balance -- programs` | passes: „Zapas co najmniej 8 szt. · Patyk”, „Ognisko tutaj: nie ma”, „Miejsce wyposażenia puste — Ręka główna”, „Tu leży mniej niż 1 szt. · Jagoda” |
| No identifier, old name or empty value in the text | same output, searched | passes: no „Mam co”, `itemBelow`, `itemAtLeast`, `undefined`, `NaN` |
| Side observation | same output | trip plan lines keep the instrument's `15 × patyk` form and action targets keep lowercase resource names („Zbierz — patyk”); both unchanged by this slice |

Checked on Windows 11 in Git Bash. Not checked: `programs --out`, which writes the same words to a file; `check-map` and `progression`, which use only the program labels of `describe.mjs`.

## Choices and adaptations

- **`describe.mjs` composes a condition with `conditionName` and `targetName` of `src/browser/sim/element-words.ts`**, the game's own composer, so the joint „:”, „·” and „—” and the decimal comma are written as in the program editor, and the local `capitalized` is gone. Rejected: keeping `label number × name` and inserting the direction word — a second composer of the same sentence that already differs from the game. Cost if wrong: the printed form changes more than the plan asked („Zapas poniżej 8 szt. · Patyk” instead of „Zapas 8 × patyk”, „36,4” instead of „36.4”); nothing parses it.
- **`cli.test.mjs` changed, though not in *Change*:** it is in *Checks* and asserted the old form. Source of the new expectations: the Goal of slice 14 and To do 1 of the task. The expected condition texts are now literals instead of labels read from the data, and one case is added for the second direction, the place of the gear, the campfire and the room of the backpack.
- **`carried-fields.test.mjs` changed, though not in *Change*** (a changed invariant test, `saved-game-reader`): the loop programs of the shared documents now hold `opposite` inside lists, two field paths the list of skipped fields did not name. I added them under the existing reason for loop programs, which are not carried (D-546). No assertion is weaker.
- **`saved-game.test.mjs`:** the precondition on the Understanding now asks for `itemBelow` and a rule with `opposite`; the length of the conditions list in the Wiedza test is 10, not 11, since the fixture's list lost one entry.
- **Coverage moved:** the current-version document no longer holds the kind `itemAtLeast`, which the game still reads in this slice; `tests/sim/item-at-least.test.mjs` still loads and judges it.

## Reaches beyond the dispatch

- `task.md`: read whole, though my *Read* named line 70 only.
- `src/browser/sim/element-words.ts`, `src/browser/view/rule-sentence.ts` (lines 55-124), `src/browser/sim/data/conditions.ts`, `rule-conditions.ts`: how the game words a condition and the shape of a contradiction.
- `tests/balance/overlay.test.mjs` (lines 200-289), `carried-fields.test.mjs` (whole).

## Working copies

- `.runs/executor-14/base` — worktree of `38cd2c00` with a copy of `dist`, removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-14/` (probe, logs, printed programs) — removed; the probe is kept beside this report.
- Edit scripts in the session's scratch directory (`edit_*.py`, `a file in the session's temporary directory`) — they belonged in `.runs/executor-14/`; removed.

## Other places that state what changed

Searched: `describeProgram|describe.mjs` in `balance`, `tests` and the balance skill; `Mam co najmniej|Napaść możliwa za mniej` over the repository without `.the-way` and `foundations`.

- Changed: the old names in test names and comments of `rule-conditions.test.mjs`, `rule-faults.test.mjs`, `saved-game.test.mjs`; the quotation of D-305 in `rule-faults.test.mjs`; the description's form in `cli.test.mjs` (outside *Change*).
- Only named, outside *Change* (old condition names): `src/browser/sim/types.ts:48`, `rule-conditions.ts:35,148`, `data/conditions.ts:98,195`, `src/browser/view/rule-picks.ts:363`; in `tests/sim/`: `item-at-least`, `extraction-discovery`, `craft-and-tend`, `condition-tree`, `condition-contradictions`, `condition-direction-check`, `data`, `order-run`, `simulation-inputs`, `branch-condition`, `carried-versions`, `completed-understanding`, `rule-pick-data`; in `tests/view/`: `item-at-least-editor`, `condition-window`, `condition-edits`, `condition-frames`, `discovery-band`, `program-editor`, `rule-fault-words`, `rule-pick-view`, `tutorial-bracket`. Several state the kind as it still exists until it is removed.

## Unread material

- `tests/sim/reference-programs.mjs`: lines 1-420 and searches; the change is the one helper.
- `tests/sim/saved-game-fixture.mjs`: the passages of the changed lines and searches.
- `tests/sim/saved-game.test.mjs`: lines 1-420 (with the passage *Read* names) and searches.
- `tests/balance/cli.test.mjs` (outside *Change*): lines 1-60 and 180-419.
- `foundations/decisions.md` and `part_map.md`: the ranges named.

## Searches not found or unclear

none
