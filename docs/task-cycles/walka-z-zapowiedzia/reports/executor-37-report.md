# Report: executor-37 (Slice 37)

**Status:** done with concerns

## Commit and files

`bc31c9123` feat: :sparkles: add the condition on the stamina of the character in a fight

| File | + | - |
|---|---|---|
| src/browser/sim/data/conditions.ts | 16 | 0 |
| src/browser/sim/program-check.ts | 6 | 4 |
| src/browser/sim/program.ts | 5 | 0 |
| src/browser/sim/rule-conditions.ts | 1 | 0 |
| src/browser/sim/types.ts | 2 | 0 |
| tests/sim/stamina-condition.test.mjs (new) | 187 | 0 |
| tests/sim/former-names.test.mjs | 1 | 0 |
| tests/sim/program-closed-lists.test.mjs | 4 | 1 |
| tests/sim/completed-understanding.test.mjs | 1 | 0 |
| tests/sim/rule-pick-data.test.mjs (outside Change) | 2 | 0 |
| tests/sim/carried-decisions.test.mjs (outside Change) | 3 | 2 |

The two tests outside Change list every condition today's data give, or every condition a carried game gets. Both change because of the requirement: there is one more condition, and the first attack of a creature brings it, so carrying adds it too (D-548). The Goal does not announce either file as left failing. `carried-decisions` was seen failing with the change before its edit (3 cases); `rule-pick-data` was edited in advance, from reading it.

## Plan mismatch

`src/browser/sim/camp-pick.ts` is in Change and is not changed. `READ_BY_CONDITION` is keyed by the camp conditions only (`data/camp-programs.ts`), and „Wytrzymałość” is not one; an entry there would not type-check.

## Checks

Every heavy command ran through `heavy.py`. Free memory read before the first build: 15.1 GB.

| Command | Exit |
|---|---|
| Test first, with `src/` reverted to the base: `npm run build` | 0 |
| the same state: `node --test --test-concurrency=2 tests/sim/stamina-condition.test.mjs` | 1 (8 of 8 fail) |
| Break for the refusal test (`checkKind` returns `staminaBelow` without reading its number): `npm run build` | 0 |
| the same state: `node --test --test-name-pattern="program check takes" tests/sim/stamina-condition.test.mjs` | 1, `Missing expected exception (ProgramCheckError): {"kind":"staminaBelow"}` |
| Final `npm run build` | 0 |
| Final `node --test --test-concurrency=2` on the ten files of the section's Checks | 0 (216 of 216) |
| `node --test tests/sim/carried-decisions.test.mjs` after its edit | 0 (9 of 9) |
| `python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"` | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `prettier --check src tests/sim`; `eslint src/browser/sim` and the changed tests named above (stamina-condition, carried-decisions) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 (127 errors) |

- In the base run, 3 of the 8 cases stopped on an error and not on an assertion (`newCondition` on an unknown kind, the program check's "not on the closed list", a missing data row). That is why the refusal test was also broken on purpose.
- One failing run after the change was my test's fault: it expected `checkStoredProgram` to refuse a number outside the range or off the step. A stored program keeps any finite number (`program-check.ts`, `storedReading`). The test now expects those three refusals from `checkProgram` only. That run: the ten files, exit 1, 215 of 216.
- A further run on 26 other test files that name conditions (`rule-pick-data`, `carried-combat-set`, `carried-decisions`, `carried-save`, `carried-programs`, `condition-discovery`, `condition-tree`, `condition-direction-check`, `conditions`, `fight-turns`, `gear-condition`, `new-condition`, `program-functions`, `weakening`, `acceptance`, `free-places`, `first-map-balance` in `tests/sim/`; `condition-direction-switch`, `condition-edits`, `condition-lines`, `gear-editor`, `gear-rule-panel`, `rule-fault-words`, `rule-editor`, `rule-panel-descriptions`, `gone-part-editing` in `tests/view/`): exit 1, 378 of 381, the only failures the 3 cases of `carried-decisions` named above.
- Not run: the tests the Goal announces as left failing, and the full gate (CI on the request).

### Foundation check, for the orchestrator

- All 127 errors are quotations in test files; none is in a file this slice changed. I did not run the check on the base.
- Some of those files are not in the Goal's list of tests left failing, for example `catch-up`, `eating-time`, `judging`, `scene-fight-plan`, `scene-fight-plan-changes`, `creature-movements`. I could not tell from my section which later slice owns them.
- One more line is not a quotation: `foundations/invariants.md:248`, `program-rule-pick` reads `test`, its sentence is changed by this change and no file citing it changed; the check asks to name it in the request.

## Own-work check

Requirement most likely unmet: "in the creature's turn after the character's action was paid". Check: a real fight with a fox, „Uderz” takes 40 of 100, „Wytrzymałość poniżej 61” defends in the creature's turn and „poniżej 60” does not. Both passed (in `stamina-condition.test.mjs`).

## Walk

Not made: the section leaves the cell, the words and the walk to Slice 26. That covers what a player sees of task item 12: the cell in the pick, its words, and the marks of a rule with this condition. The behaviour in the simulation is covered by the tests above.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| No `suggests`: picking the condition writes no action and opens no group (no decision gives one for it, D-988) | opening „Walka”, as „Zdrowie” does | one data line |
| Description „Porównuje w walce wytrzymałość postaci z liczbą.”, unit „pkt” | the wording without „w walce” | words; Slice 26 may change them |
| `place: 4`, standing after „Energia natury” in the data, so the tie puts it right after (D-290) | renumbering the places of the group | none in play |

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-143, D-151, D-290 whole or their binding text, and D-988 for what a condition suggests.
- `.the-way/task-cycle/change/walkthrough.md`, because the section leaves a walk to a later slice.
- `src/browser/sim/combat.ts` (ranges) and `tests/sim/fight-turns.test.mjs` (first 140 lines), to see what a turn's context holds and to build a fight in the test.
- `tests/sim/rule-pick-data.test.mjs` and `tests/sim/carried-decisions.test.mjs` (ranges), found by search.

## Working copies

No worktree or clone. `.runs/executor-37/` held logs, a patch of `src/` for the base run and a kept copy of `program-check.ts`; it was removed.

## Other places that state what changed

- Searched `git ls-files` outside `.the-way`, `foundations` and `tests` for `natureEnergyBelow`, „Energia natury” and „nature energy's”, the neighbouring entry of each list of conditions. Changed: the comment of `checkKind` in `program-check.ts` that lists the conditions naming nothing. `camp-pick.ts` and `data/camp-programs.ts` are camp tables and take no entry; `view/body-row.ts` names the resource, not the condition.
- In tests, the closed lists: `former-names`, `program-closed-lists`, `completed-understanding`, `rule-pick-data` (the last outside Change) and the comment and list in `carried-decisions` (outside Change).
- `tests/sim/data.test.mjs` also lists the conditions; the Goal leaves it failing for Slice 13.
- No code was taken over.

## Unread material

The files the section's Read names were read whole. Files I changed that I read only in part, by search and the passage around each place: `types.ts` (lines 1-200), `program.ts`, `program-check.ts`, `former-names.test.mjs`, `program-closed-lists.test.mjs`, `completed-understanding.test.mjs`, `rule-pick-data.test.mjs`, `carried-decisions.test.mjs`. `data/conditions.ts` and `rule-conditions.ts` were read whole.

## Searches not found or unclear

- Which later slice owns the foundation check's quotation errors in test files outside the Goal's list.
