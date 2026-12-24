# Report: executor of Slice 4, „Rozbierz — ognisko”

**Status:** done with concerns. The concern is the 52 simulation tests this slice leaves red (list below); the slice's own *Checks* pass.

## Change

Commit `f889894b` on base `f6ce5125`, not pushed.

| File | + | - |
|---|---|---|
| `src/browser/sim/branch-actions.ts` (new) | 50 | 0 |
| `src/browser/sim/data/actions.ts` | 17 | 1 |
| `src/browser/sim/data/branches-without-number.ts` (new) | 15 | 0 |
| `src/browser/sim/data/skills.ts` | 4 | 1 |
| `src/browser/sim/landing.ts` | 6 | 2 |
| `src/browser/sim/program-check.ts` | 2 | 0 |
| `src/browser/sim/program.ts` | 3 | 8 |
| `src/browser/sim/run.ts` | 1 | 0 |
| `src/browser/sim/types.ts` | 2 | 0 |
| `tests/sim/dismantle.test.mjs` (new) | 252 | 0 |

Lines of code after the change (no blanks, no comments, counted by a side script): `skills.ts` 655, `program.ts` 755, `run.ts` 650, `actions.ts` 463.

## Checks

| Command | Exit / result |
|---|---|
| `npm run build` then `node --test --test-concurrency=2 tests/sim/dismantle.test.mjs`, test written first, before the code | 10 of 11 fail at their assertions; the attack case passes already, since the attack drops any activity |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/dismantle.test.mjs tests/sim/campfire.test.mjs` | 47 of 47 pass |
| `npm run typecheck` | 0 |
| `python -B tests/quality/test_function_and_file_size.py` (through the queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | first run 1: three quotations in the new test did not begin a sentence of D-68 and D-772; after the fix 0 errors |
| `npx prettier --check`, `npx eslint` on the changed sources | 0 |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs"` (through the queue), head | 2414 of 2466 pass, 52 fail |
| the 12 failing files on the base, in a working copy | 332 of 332 pass |

Not run: `npm test`, `tests/view`, `tests/balance`, `tests/browser`, stryker, the `progression` measurement. Nothing here ran longer than 15 minutes.

## Tests left red (pass on the base, fail after the slice)

I read the first lines of every failure. Each is a list, a count or a document written out by hand that now misses the action, the branch, the practice pair or the two thresholds. I could not read the plan, so I could not match each file to the slice (13, 17 to 23, 25) that repairs it; the orchestrator should check the list against the plan.

- `saved-game.test.mjs` (30) and `saved-game-made-here.test.mjs` (3): the hand-written documents list `minutesByAction` without `dismantleCampfire` (`tests/sim/saved-game-fixture.mjs`), so the load refuses them as `shape`. I confirmed the refusing function is the record reader for the first case; the others show the same `shape` or the same precondition. A document of version 30 made before this commit is refused the same way; version 30 exists only on this branch.
- `discovery.test.mjs` (7), `flint.test.mjs` (1), `tree-entry.test.mjs` (1): the lists of what is revealed now include `dismantleCampfire`.
- `data.test.mjs` (3): action groups, grown pairs, and the row of each action.
- `deeper-branches.test.mjs` (1), `tiers.test.mjs` (1): order of the branches of the campfire tree.
- `skills.test.mjs` (2): thresholds of the campfire tree (900 and 1200).
- `former-names.test.mjs` (1): `dismantleCampfire` is not in the register (`guidelines/coding-content-data.md` asks for it in the change that adds an identifier; the file is outside my *Change*).
- `program-closed-lists.test.mjs` (1): the closed list of action kinds.
- `carried-fields.test.mjs` (1): its precondition builds a current document by hand.

## Own-work check

Requirement most likely missed: „Przy pełnym plecaku czynność się nie wykonuje” together with the surplus rule, also at the end of the 10 minutes and not only at the pick. Check: the cases „a taking apart that ends where the campfire is gone, burns or the backpack is full changes nothing” and „the sticks with no room are lost” in `dismantle.test.mjs`. Both pass.

## Walk in the running game

`npm run local`, headless Chromium through `playwright-cli`, Windows 11, `https://127.0.0.1:64451`, computer layout. State composed with the built simulation and sent by the ordinary save request (made-up account at `example.test`): practice 110 in the campfire tree, program „Rozbierz — ognisko”, „Wytwórz — ognisko”, „Zbierz — Patyk”, „Eksploruj”, map Skraj lasu.

| Case | By what | Verdict |
|---|---|---|
| „Rozbiórka” stands in „Wytwarzanie ogniska” from level 4, one rank, price 3, the task's description, no „teraz → po kupnie” | screen Postać | pass |
| The branch is bought with 3 points | button „Kup” | pass: the rule reads a world reason and not „gałąź niewykupiona” |
| With no campfire the rule names „tu nie stoi ognisko” | rule list | pass |
| It lasts 10 minutes; „Teraz” shows the rule's sentence | screen of the map run | pass („zostało 10 z 10 min”) |
| The finished action removes the campfire from scene and drawing, 3 sticks in the backpack, practice of the tree +1, chronicle entry | screen, backpack, chronicle | pass: backpack 3 × patyk, „Wytwarzanie ogniska +2” after one making and one taking apart |
| It stands in the pick in „Ogień” at the end, with the task's description and 10 min | pick of a rule | pass for the group, text and time; „Zasil” was not yet revealed, so „behind Zasil” rests on the order of the data |
| It is in Wiedza with its tree | screen Wiedza | pass |
| Side observation | console | `console error` read during the map run: 0 errors, 0 warnings; nothing unplanned seen |

What I did not check: „ognisko jeszcze płonie”, „plecak pełny”, the lost surplus, the interrupting attack and „Idź — ognisko” in the browser (held by the unit tests); the phone layout; the states of „Cofnij”. Left to later slices: the icon „Crowbar” (Slice 13; the action borrows „Logging icon”), and, as I understand the plan's split, the scene rules of the task (no hit or miss shown when a gathering ends in the same read, `USES_BACKPACK` in `src/browser/view/scene-gathering.ts`). The walk to the campfire's place (D-318) was seen only in a still frame, so it is unchecked.

Screenshots were looked at and are not shown: the icon is borrowed until Slice 13, so I pushed nothing to the screenshots repository.

## Reaches beyond the dispatch

- `guidelines/coding.md`, whole: `AGENTS.md` asks for it.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`: the method and the walk.
- `src/browser/sim/character.ts` (`backpackRoom`), parts of `understanding.ts`, `skills.ts`, `saved-game.ts`, `run-record.ts`, and tests (`campfire`, `mending`, `encounters`, `discovery`): names and fixtures the change and its test needed.

## Working copies

`.runs/executor-4/` (base worktree `.runs/executor-4/base`, edit scripts, logs, state, screenshots) and `.playwright-cli/`: removed. The local game is stopped and the browser closed. `.runs/checks/executor-4-console.txt` stays as `loop2-play` asks.

## Other places that state what changed

Searched with `rg -U` over tracked files (without `.the-way`) for the old thresholds, „Zgrabna konstrukcja”, `mending.ts` and phrases about the fire group and the campfire tree.

- `guidelines/coding-simulation-module.md`, table „Files of this kind” (about line 57): does not list `src/browser/sim/branch-actions.ts`. Outside my *Change*, named only.
- `tests/sim/skills.test.mjs:126`: the old thresholds (in the red list above).
- `foundations/`: the entries of this task were written before Slice 1.

Code taken over: the lookup „the campfire on the character's tile” stood in `program.ts` (`campfireHere`) and `landing.ts`, and the new module needed it too. It is now one exported `campfireHere` in `branch-actions.ts`, used by all three. Named only: the same one-line lookup in `src/browser/view/scene-picture.ts` (about line 216), outside my *Change*.

## Choices

- The 3 sticks are a new optional field `returns` of `ActionDef`. Rejected: a constant in the module (the plan puts the number in the row). Cost if wrong: small.
- `campfireHere` lives in `branch-actions.ts`. Rejected: leaving three copies; a move to `hex.ts` or `character.ts`, both outside *Change*. Cost if wrong: one function to move.
- The borrowed icon is „Logging icon”, that of „Zasil”.
- Slice 8 to 11 style branches will join `BRANCHES_WITHOUT_NUMBER` and each take one line in `BRANCHES`, as `dismantling` does (not one spread).

## Unread material

`foundations/decisions.md` entries of the *Read* and D-770, D-772, D-775 read whole; D-771, D-773, D-774 not read, this slice implements none of them. The other files of the *Read* were read at their ranges; `program.ts` in the parts the change touches and around them.

## Searches not found or unclear

- The handoff does not say which of the red tests each later slice repairs; the section names the slices by number only.
