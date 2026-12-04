# Report of the executor of slice 3 — the tests of the simulation name the three verbs with their targets (first part)

**Status:** done with concerns

The slice's nine test files are checked. Six of them needed a change, three needed none. Eight of the nine focused checks pass. The ninth, `tests/sim/acceptance.test.mjs`, fails; it failed the same way on the base, and its cause lies in `tests/sim/reference-programs.mjs`, which is outside this slice's *Change* (see *Defects left uncorrected* and *Searches not found or unclear*).

## Commits (branch `task/katalog-przedmiotow`, worktree `the task's worktree`)

- `86203cd9` — the tests name the verbs with their target (six files, 43 lines added, 42 removed).
- `7c0d9e39` — two comments name „Zapal — Patyk” in place of „Zapal — patyk” (two files, 2 lines added, 2 removed).

## Files

Changed, with added and removed lines:

- `tests/sim/campfire.test.mjs` — 13 added, 13 removed (commit `86203cd9`), plus 1 added and 1 removed in a comment (commit `7c0d9e39`).
- `tests/sim/skills.test.mjs` — 19 added, 18 removed.
- `tests/sim/discovery.test.mjs` — 3 added, 3 removed (commit `86203cd9`), plus 1 added and 1 removed in a comment (commit `7c0d9e39`).
- `tests/sim/gear-state.test.mjs` — 4 added, 4 removed.
- `tests/sim/gear-combat.test.mjs` — 3 added, 3 removed.
- `tests/sim/body.test.mjs` — 1 added, 1 removed.

Needed no change (their checks pass on the base and after the change):

- `tests/sim/repertoire.test.mjs` — its programs use the verbs only as kinds in lists and in rules built without a target; its checks pass.
- `tests/sim/suppression.test.mjs` — the same; its check passes.
- `tests/sim/acceptance.test.mjs` — its own lines needed nothing; its failure comes from the reference programs it imports (see below).

## What changed in the six files

- The three kinds carry their target in the test fixtures: `lightItem` and `feedCampfire` with the stick (`item: "stick"`), `eat` with the berry (`item: "berry"`), in `campfire`, `skills`, `gear-state`, `gear-combat`, `body`, `discovery`.
- The label test in `campfire` expects the labels the verbs now have in the data: „Zapal”, „Zasil”, „Zjedz” (the target is added by the picker on the screen, not in the label).
- The price assertions in `campfire` pass the target as the third argument, `price("lightItem", {}, "stick")` and so on, and the sum of a finished action reads the price from the action's own target (`actionPrice(action.kind, skills, action.item)`).
- The refusal of „Zasil” and „Zapal” with no piece in the backpack is „brakuje 1 × patyk” (in `gear-combat`), in place of the former „brak opału: patyk” for „Zasil”.
- Test titles that name the verb now show the target: „Zapal — Patyk”, „Zasil — Patyk”, „Zjedz — Jagoda”, „Zapal — Patyk” in `gear-state`. The expected values of all cases are unchanged. No decision line changed.

## Checks

Before any change, on the base `a499b4e5`, each focused check run as `npm test -- <file>` (these are the failing runs of the tests the slice must change):

- `tests/sim/campfire.test.mjs`: exit 1 (19 of its tests fail, e.g. "the six actions are on the closed list…", "eating adds 25 satiety…", "the price of an action names…").
- `tests/sim/skills.test.mjs`: exit 1 (5 fail with `Cannot read properties of undefined (reading 'name')` and `(reading 'fuel')`/`(reading 'food')`).
- `tests/sim/repertoire.test.mjs`: exit 0.
- `tests/sim/discovery.test.mjs`: exit 1 (`(reading 'lightable')` in the rows for a stick and for a lighting that takes no hold).
- `tests/sim/gear-state.test.mjs`: exit 1 (2 fail).
- `tests/sim/gear-combat.test.mjs`: exit 1 (1 fails: expected „brak opału: patyk”, the code throws).
- `tests/sim/body.test.mjs`: exit 1 (`item undefined is not a target of the action kind lightItem`).
- `tests/sim/acceptance.test.mjs`: exit 1 (`item undefined is not a target of the action kind eat`, from the program `forestBest` of `reference-programs.mjs`).
- `tests/sim/suppression.test.mjs`: exit 0.

After the change (commit `86203cd9`):

- `npm test -- tests/sim/campfire.test.mjs`: exit 0
- `npm test -- tests/sim/skills.test.mjs`: exit 0
- `npm test -- tests/sim/repertoire.test.mjs`: exit 0
- `npm test -- tests/sim/discovery.test.mjs`: exit 0
- `npm test -- tests/sim/gear-state.test.mjs`: exit 0
- `npm test -- tests/sim/gear-combat.test.mjs`: exit 0
- `npm test -- tests/sim/body.test.mjs`: exit 0
- `npm test -- tests/sim/acceptance.test.mjs`: exit 1 — the same failure as on the base (see below).
- `npm test -- tests/sim/suppression.test.mjs`: exit 0

After the second commit (`7c0d9e39`), which changes comments only: `campfire` exit 0 and `discovery` exit 0 (rerun).

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, output "0 errors".

Not run: the full `npm test` with no file. The handoff forbids it here; the cycle runs it before the request.

## Own-work check

Requirement: every case still checks what it checked; prices and refusals follow the words of slice 1 („brakuje 1 × {rzecz}” and the price read from the target); no decision line changed.

Check: the nine focused runs above, plus reading the diff for each expected value. The price, refusal and feasibility assertions still hold with the target given. The refusal test in `gear-combat` now expects „brakuje 1 × patyk” for „Zasil” with the stick as target, and it passes. The sum tests in `campfire` and `skills` pass with the same expected numbers. No expected value was changed to make a test pass; the only expected values that changed are the labels, which slice 1 changed in the data, and the refusal text, which slice 1 changed in the code.

Result: passes on each of the eight files; acceptance fails as on the base.

## Choices made

- The label test expects „Zapal”, „Zasil”, „Zjedz” (the verb in the data), not the full text with the target. Rejected: expecting „Zapal — Patyk” there, because the label in the data holds the verb alone and the target is added by the pick. Cost if wrong: one line of the test changes.
- The price of the bare verb with no target is not asserted by a new test. Rejected: adding a bare-verb check, which the Goal does not ask for.
- In `skills.test.mjs`, the loop over the four actions of the „crafting, feeding, item lighting and eating” test now takes the action object (`{kind, item}`) instead of a kind alone, so each action carries its target. Rejected: a lookup table from kind to item. Cost: none known.

## Changed invariant tests

None.

## Each reach beyond the dispatch

- `git show acea52f5 -- src/browser/sim/` — read slice 1's source diff to learn the shape of the three kinds (`{kind, item}`) and the refusal words, so the fixtures match the code.
- `foundations/decisions.md:6440-6470` (D-58, its text and its *Verification*) and line 6768 (the D-387 sentence quoted by `body.test.mjs`) — read for settlement row 2 (see below).
- `tests/sim/reference-programs.mjs:40-42` — grep only, to find the cause of the acceptance failure.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`, the method; the two rules files of the user's second brain that the hook showed for the script and the commit.

## Working copies

- `.runs/executor-3/` held the run script, the logs and the foundation check output. It is removed (`rm -rf` of that full path); nothing of it is kept, since the command and exit codes are above. No worktree, clone or screenshot was made.

## Other places that state what changed

- Searched: `brak opału`, in `src`, `tests`, `balance` and `guidelines` — no place left.
- Searched: `Zapal — patyk`, `Zasil — ognisko`, `Zjedz — jagoda` in the nine test files, outside the lines quoting decisions — none left after commit `7c0d9e39`.
- The decision lines quoting D-443, D-380 and D-63 in the nine files stand as they were (the foundation agent set them).
- Outside my *Change*: `tests/sim/reference-programs.mjs:40-42` still builds `lightItem`, `feedCampfire` and `eat` without a target (`export const lightItem = { kind: "lightItem" };`, `feedFire`, `eat`). Not changed by me; it is named here as a place that states the old form.

## Defects left uncorrected

- `tests/sim/reference-programs.mjs:40-42` — the three exports build the verbs without a target; `tests/sim/acceptance.test.mjs` (via `forestBest`) and possibly the other tests that import this file fail as a result. Outside my *Change*; the cycle's slice that owns the reference programs must correct it. The acceptance test fails on the base too (`a499b4e5`), so it is not a failing check of this slice under the method's rule for a test that fails on the base.

## Unread material

- `.runs/task-cycles/katalog-przedmiotow/task.md:44` — read only as the handoff gives it.
- `.runs/task-cycles/katalog-przedmiotow/plan.md` — my section and the one row of its *Foundation entries* as the handoff gives them; the plan's *Choices C1–C3* and *Decisions in play* were not read.
- The task's *Settlements to record* table — not read (see below).
- `foundations/decisions.md:8817-8866` (D-380 and D-443) and `foundations/part_map.md:34-65` — read in full at the ranges given.
- `guidelines/coding.md` and `guidelines/testing.md` — read in full.
- `tests/sim/acceptance.test.mjs` — read in part (its setup and the test at line 144), and `tests/sim/body.test.mjs` read in part around the changed line.

## Searches not found or unclear

- Settlements row 2, "Noszona odzież spowalnia wychładzanie ciała.": the handoff names it for this slice, but the slice's section gives it no test to write, none of the nine files holds a test of worn clothing (`D-58`'s *Verification* says "For worn clothing, which no test holds yet"), and `src/browser/sim/body.ts` shows no clothing effect on cooling. I did not read the task's *Settlements to record* table, so I cannot say what row 2 asks of this slice. The one quotation of D-387 in `body.test.mjs` ("with no clothing worn (D-58)") matches the current text at `foundations/decisions.md:6768`, so no decision line needs a change here.

## Question for the orchestrator

1. Settlements row 2 (clothing slows cooling): does the task's *Settlements to record* table expect this slice to record the row, or a later slice (the one that adds clothing), to settle it? My recommendation: record it as not settled by slice 3, since none of the nine files holds a clothing test and the slice's Goal names none; the cost if wrong is one more slice that must carry the row.
