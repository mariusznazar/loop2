# Executor report — Slice 14

**Status:** done

## Commits (on task/tusze-i-mieso, base e228e18d6, not pushed)

- 57b46f6fc feat: :sparkles: dress carcasses and dry meat by the camp program
- 46ca65f58 docs(foundations): :memo: say what a test now holds of the camp dressing

## Files (added/removed lines)

- `src/browser/sim/camp-landing.ts` 18/4
- `src/browser/sim/camp-pick.ts` 34/7
- `src/browser/sim/data/camp-programs.ts` 4/0
- `src/browser/sim/waited-things.ts` 3/5
- `tests/sim/camp-dressing.test.mjs` 240/0 (new)
- `tests/sim/camp-programs.test.mjs` 6/2
- `tests/sim/data.test.mjs` 14/7
- `tests/sim/former-names.test.mjs` 4/0
- `tests/sim/program-closed-lists.test.mjs` 3/1
- `tests/sim/rule-pick-data.test.mjs` 2/1
- `foundations/decisions.md` 8/14: Verification of D-1004, D-992 and D-1313 is now `none`; D-244, D-1310 and D-1312 narrowed to what stays unchecked. Each removed part has a `decision:` line in `tests/sim/camp-dressing.test.mjs` or `tests/sim/camp-programs.test.mjs`.

## Checks

- Test written first: `npm test -- tests/sim/camp-dressing.test.mjs` before the code: 10 tests, 9 failed (the non-cook case passed, since the camp then passed every dressing over). Failures were assertions, and one TypeError on reading `.action` of a null pick (the pick did not start). After the code, one case (save and load) still failed because the test's own hand-built team was not loadable; rebuilt with `createCharacter`, then 10/10.
- `npm test -- <file>` on the final code, all exit 0: camp-dressing 10, camp-programs 25, camp-pick 22, camp-landing 17, camp-minutes 22, camp-cooking 19, waited-things 13, data 94, rule-pick-data 4, program-closed-lists 5, former-names 22; camp-lantern 10 (beyond the Checks: it walks `CAMP_ACTIONS`).
- `npm test -- tests/invariants/test_new_mechanic_entries.py` exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` through the heavy queue, exit 0. An earlier direct `eslint -c tests/quality/eslint-size-rules.mjs <files>` exited 2 ("No files matching the pattern") — a wrong way to call it, not a result.
- Prettier `--check` and ESLint on the changed code files: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Not run: full gate (forbidden by the handoff and the method).

### Tests failing on the base

Measured on e228e18d6 in a working copy:

| File | On base | After |
|---|---|---|
| data.test.mjs | 8 of 94 fail | 0 |
| rule-pick-data.test.mjs | 1 of 4 fails | 0 |
| program-closed-lists.test.mjs | 1 of 5 fails | 0 |
| former-names.test.mjs | 1 of 22 fails | 0 |
| camp-programs.test.mjs | 25 of 25 pass | pass |

Six of the eight `data.test.mjs` failures, and the other three files, are the lists of the action and the tree of Slices 12 and 13, which the Goal gives this slice. The other two, the wolf's and the bear's loot lacking their carcass, come from the slice that added carcass loot (Slice 10 by the plan), which did not have `data.test.mjs` in its Change. No Goal announced them. The file is in this slice's Change and its Checks, and no later slice names it, so I added the two loot rows.

## Own-work check

Requirement picked: "a character with no camp program eats dried meat and not raw meat" (no new test covers it). Probe with `campPick` and no program, hungry: chest 9 meat + 1 dried meat starts `eat driedMeat`; 9 meat alone gives `{"kind":"hunger","cause":"noFood"}`. Exit 0. Holds.

## Walk and screen check

- Walk not made: the Goal leaves the walk of To do, 7 to Slice 18, the card and the report on the screen to Slice 17. Requirements left to Slice 18: all of To do, 7 as seen in the running game.
- The screen does change in this slice: „Opraw” appears in the pick of an action of a camp program, with the new description. No screenshot was taken and the running game was not looked at (`ui_check.md` not performed); left to Slice 18's walk.

## Choices

- `growsSkillOf` in `camp-pick.ts` is now shared by `cooksAt` and the new `dressingRefusalAt` (merged instead of copied). Rejected: a second copy.
- `dressingRefusalAt` serves both start and end, in `camp-pick.ts` beside the cooking's refusal; `dressing.ts` is unchanged. Rejected: moving it into `dressing.ts`, which would make that file import `camp-pick.ts` and close a cycle. Cost if wrong: a move of one function.
- `camp-landing.ts` and `waited-things.ts` read the made thing through `madeBy` in place of `addsBy(…, "makes")`.
- Description of „Opraw” at the camp: „Oprawia tuszę ze skrzynki na mięso, które trafia do skrzynki.”
- Existing expectations changed, cause in each case the new action or tree (D-992, D-1312, D-1313) or the carcass loot: see the diff of the four list tests and of `camp-programs.test.mjs` (the last three actions became the last four).

## Reaches beyond the dispatch

- D-244 was in the Read; D-1312 and D-1315 I met by searching „Opraw” in `decisions.md`, D-1312 read whole for its Verification.
- `.the-way/elements/decisions/template.md`, "Verification": for the `decision:` lines.
- `src/browser/sim/camp-programs.ts`, `dressing.ts`, `landing.ts` (lines 470-500), `items.ts` and `item-rows-meat.ts` (rows), `dressing-tree.test.mjs` (head), `camp-fixture.mjs`, `waited-things.test.mjs` (head).
- A search of the plan for `data.test` and `loot`, which also showed lines of other slices, to see whether a later slice repairs the loot rows.

## Working copies

`.runs/executor-14/base` (worktree of e228e18d6, with `node_modules` as a junction to the task worktree's). The junction was removed first with `rmdir`, then the worktree with `git worktree remove --force` and `prune`. The main `node_modules` is intact. Scripts `.runs-tmp.py` / `.runs-tmp.mjs` at the worktree root were removed. Logs `/tmp/e14-*.log` (outside the repository, a slip from the working-copy rule) were removed.

## Other places that state what changed

Searched `makes or cooks`, hunger stopping a making, `despiteHunger`, `CAMP_ACTIONS`, `makersOf` over tracked files outside `.the-way`, and „Opraw”/„oprawi” in the glossary, invariants and skills. Changed: the comment of `Refusal` and of `landedUse`, the field comment of `WaitedThing.makers`. `src/browser/view/camp-lines.ts:79` reads `craft` alone for the card: outside this slice's Change, left to Slice 17 as the Goal says.

Repeats in test code, named and not merged (their files are outside my Change): the camp minute loop `passed` of `camp-dressing.test.mjs` also stands in `tests/sim/camp-cooking.test.mjs:75`, `camp-minutes.test.mjs:65` and `camp-energy.test.mjs:120`; its `team` builder is close to those of `camp-cooking.test.mjs:42` and `waited-things.test.mjs`.

## Unread material

The three `data.test.mjs` ranges and `camp-cooking.test.mjs` were read (ranges in part where printed by `sed`); D-64 whole; invariants `new-mechanic-entries` and `catch-up-state` and the two glossary terms were read after the code was written, and change nothing. Otherwise none.

## Searches not found or unclear

none
