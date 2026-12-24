# Report — executor of slice 6

**Status:** done with concerns

Concerns: one hand-written list the *Goal* did not announce (repaired here, outside *Change*), and two view places outside *Change* that do not know the new actions (named below).

## Commits and files

- `01433f21` feat: :sparkles: enchant the weapon in the hand or the clothing worn with a program rule
- A second commit, sent back by the orchestrator: the comment over `TAKE_FROM_BACKPACK` in `src/browser/view/rule-picks.ts` (+2 -1), changed outside *Change*; comment only.

| File | + | - |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 65 | 0 |
| `src/browser/sim/data/enchanting.ts` | 3 | 0 |
| `src/browser/sim/enchanting.ts` | 92 | 2 |
| `src/browser/sim/landing.ts` | 9 | 0 |
| `src/browser/sim/program-check.ts` | 4 | 0 |
| `src/browser/sim/program.ts` | 15 | 1 |
| `src/browser/sim/run.ts` | 4 | 0 |
| `src/browser/sim/types.ts` | 9 | 1 |
| `tests/sim/enchanting.test.mjs` (new) | 269 | 0 |
| `tests/sim/saved-game-fixture.mjs` (two lists of minutes by action) | 8 | 0 |
| `tests/view/scene-picture.test.mjs` (outside *Change*) | 7 | 2 |

## Checks

- Failing run first: `npm test -- tests/sim/enchanting.test.mjs`, exit 1. First with the data rows and empty stubs: 9 of 9 failing (refusals `null` or out of order, price with no piece, program check refusing; two of them for faults of the test setup: a `current: null` that never picks and an attack one minute late). After the code: 7 pass, 2 fail for faults of the test (map `forest` not unlocked, tunic put in a slot `body` that does not exist). After fixing the test: exit 0, 9 of 9. The test of leaving with the club and the test of the breaking tunic were therefore never seen failing for a fault of the product code.
- `npm test -- tests/sim/enchanting.test.mjs` exit 0 (9/9, on the committed files)
- `npm test -- tests/sim/mending.test.mjs` exit 0 (25/25)
- `npm test -- tests/sim/rule-signs.test.mjs` exit 0 (53/53)
- `npm test -- tests/sim/saved-game.test.mjs` first exit 1 (54 pass, 30 fail, load refused as `shape`: the second list of minutes by action, inside the full document of the fixture, lacked the four kinds); after adding them exit 0 (84/84)
- `npm test -- tests/sim/combat-spells.test.mjs` exit 0 (9/9)
- `npm test -- tests/quality/test_function_and_file_size.py` (heavy queue) exit 0; product code unchanged since
- `npm run typecheck` exit 0
- `npx eslint` on `src/browser/sim` and the changed tests, exit 0; `npx prettier --check` on `src/browser/sim`, exit 0
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` exit 1, 27 errors; the run without the switch gives the same 27, and the same command on the base `4dee7ef8` gives the identical output (`diff` empty). All are quotations in tests of other files. None is of this slice.
- `npm test -- tests/view/scene-picture.test.mjs` exit 0 (86/86)
- Beyond *Checks*, to find unannounced failures: `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` (heavy queue): 6290 tests, 6274 pass, 16 fail; exit 1. Run before the repair of `scene-picture.test.mjs`.
- `npm test` whole, the browser tests, the other directories of tests and the Python quality tests other than the size rule: not run (limits of the computer, full gate in CI).

**Long command (over 15 minutes):** the broad run above, about 17 minutes from start to end including the wait in the heavy queue; the test run itself 929 s. It already ran files in parallel with 2 processes, the limit of this computer.

## The 16 failures of the broad run

Announced by the *Goal*:
- `tests/sim/data.test.mjs` (4 cases, lines 812, 1003, 1586, 2078)
- `tests/sim/former-names.test.mjs` (1), `tests/sim/program-closed-lists.test.mjs` (1), `tests/sim/rule-pick-data.test.mjs` (1), `tests/sim/spells-data.test.mjs` (1)
- `tests/view/icons.test.mjs` (2), `tests/view/program-editor.test.mjs` (2), `tests/view/rule-pick-view.test.mjs` (1), `tests/view/rule-picks.test.mjs` (1), `tests/view/spells-pick.test.mjs` (1)

Not announced:
- `tests/view/scene-picture.test.mjs`, „the badge shows the icon of the action”: its hand-written map of targets lacked the four kinds (`TypeError` in `badgeWords`). Repaired here by adding them; the cause is the requirement (four new actions with a target). Passes on the base.

Announced as left red but passing: `tests/sim/content-identifiers.test.mjs`, `tests/sim/carried-versions.test.mjs`. Slice 14 and slice 7 may find nothing to repair in them.

Base result (`4dee7ef8`, the eleven files above): 353 tests, 352 pass, 1 fail, so every one of these cases passes on the base except `data.test.mjs` „the items are the seven resources, …”, which already fails there. Output: `executor-6-base-tests.txt` beside this report.

## Own-work check

Requirement most likely unmet: the four new kinds work everywhere the closed list of actions is read, not only along the paths of the new tests. Check: the broad run of the simulation, view and balance tests. It showed the unannounced failure of `scene-picture.test.mjs` and the lacking list in the fixture was caught by `saved-game.test.mjs`. Also checked: no import closes a circle (`character`, `pieces`, `skills`, `tools`, `wear`, `action-targets` import none of `program`, `combat`, `run`, `landing`, `enchanting`).

Not checkable yet: „no practice” where the piece is gone, and one practice for a finished enchanting. No skill grows these actions until slice 7, so practice is empty either way; the test of the breaking tunic carries no `decision:` line for that sentence.

## Walk

Not performed; the *Goal* leaves it to slice 7, which makes the actions discoverable. Left to slice 7: all of task point 2 on screen (the four actions in the group „Czary”, price, status „Zaklina”, question, reasons, interruption). A new game shows nothing new. A carried older save that holds „Odnów” gets the three weapon actions from the reader already, so there the change is visible before slice 7.

## Foundation entries (left as they are)

- D-380: its *Verification* says no test holds the order of the reasons of „Zaklnij” yet; `tests/sim/enchanting.test.mjs` now holds it, with a `decision:` line.
- D-791 and D-792: their *Verification* is „an agent compares”; the new tests hold the sentence of D-791 on one enchantment for good and the sentence of D-792 on the price leaving in the last minute, with `decision:` lines.

## Choices

- The action's row names its power in a new field `enchants` of `ActionDef`. Rejected: a map from kind to power in `enchanting.ts`, a second list of the kinds. Cost if wrong: one field to move.
- The fang is `ENCHANTING_PIECE` in `data/enchanting.ts`; the 40 energy and 60 minutes stand in the action rows like every other action's.
- A weapon is looked for in the main hand only; clothing in the slots its row fits, where it is worn. This is close to `wornPlace` of `mending.ts`, left apart on purpose: that one names the place also where nothing is worn.
- `enchanted` takes no skills: the number of the power is the base number until slice 7 passes the mage's skills in (landing and `enchanted` then gain the argument).
- No constant test of `revealedBy`: the event of the four actions is held by no test until slice 7 makes a play that fires it. A wrong `revealedBy` would not be caught now.

## Problems observed, outside *Change*, not changed

- `src/browser/view/scene-gathering.ts`, `USES_BACKPACK` (and its comment): the list of actions whose end takes pieces out of the backpack lacks the four kinds, which take a fang. Effect (from reading the code and its comment, not reproduced): a reading that carries both the end of a gathering and the end of an enchanting is not skipped by that rule. No slice of what I was given names it.
- `src/browser/view/item-target-pick.ts`, `itemTargetPick`: it prices every target with `actionPrice`, so each target of „Zaklnij” will also read „(1 kieł wilka, 40 energii natury)”, beside the price at the verb's cell (from reading the code; D-363 puts the price at targets for actions whose price the target gives). To be judged by slice 16 or the orchestrator.

## Other places that state what changed

Searched: `renew` / `patch` as kinds over `src/browser`, `balance`, `scripts`; „Odnów”, „Załataj”, „spell of”, „czary” over `src/browser`; `actionPrice` callers; lists of minutes by action in `tests/sim`.
- Changed: the comment of `actionPrice` in `program.ts`; the two lists of minutes in `saved-game-fixture.mjs`; the map of targets in `scene-picture.test.mjs` (outside *Change*, to repair the failing test).
- Named only, outside *Change*: `src/browser/view/scene-gathering.ts` `USES_BACKPACK` and its comment.
- Changed outside *Change* because the orchestrator sent me back to it: the comment over `TAKE_FROM_BACKPACK` in `src/browser/view/rule-picks.ts`, which lists the actions that take no note.

## Reach beyond the dispatch

- Entries D-791, D-792 and glossary `enchantment` whole, named by the copied rows.
- `src/browser/sim/enchanting.ts`, `pieces.ts`, `skills.ts` (parts), `completed-understanding.ts`, `tools.ts` (start), `data/enchanting.ts`, `data/revelations.ts`, `data/items.ts` (parts), to write the refusal and the price.
- `src/browser/view/item-target-pick.ts`, `rule-picks.ts`, `scene-gathering.ts`, `scene-picture.ts` (parts), for the other places and the failing test; D-425 and `eslint-size-rules.mjs`, for the size limit; `walkthrough.md`, `slice.md`.

## Working copies

- `.runs/executor-6/` (test logs and the worktree `base` of `4dee7ef8`, with a junction `node_modules` to the worktree's): the junction removed first with `rmdir` (the target checked intact), then `git worktree remove --force`, `git worktree prune` and the directory removed. A temporary `.runs/executor-6-red.txt` was removed too. No remainder. Kept: `reports/executor-6-base-tests.txt`.

## Limits of the computer

Free memory was read once before the first build (5.6 GB) and not before each later build or single test file; at the end it read 4.8 GB. Broad and heavy runs went through the queue.

## Unread material

none (`tests/sim/mending.test.mjs` was read to line 200, beyond the range named)

## Searches not found or unclear

- The handoff's *Checks* and the *Goal* did not name `tests/view/scene-picture.test.mjs`, which lists targets by hand.
