# Executor report — slice 10, the condition „Wolne miejsca w plecaku”

**Status:** done

## Files and commits

Commit `73e3caa58000525ec9c35ca6f8dd67bfdec1b5cf` — `feat: :sparkles: add the condition on the free places of the backpack`. Not pushed. Worktree clean.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/conditions.ts` | 14 | 0 |
| `src/browser/sim/program-check.ts` | 5 | 4 |
| `src/browser/sim/program.ts` | 3 | 0 |
| `src/browser/sim/rule-conditions.ts` | 2 | 1 |
| `src/browser/sim/types.ts` | 4 | 2 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/free-places.test.mjs` (new) | 198 | 0 |
| `tests/sim/program-closed-lists.test.mjs` | 6 | 3 |

## Checks

Each `npm` run went through `heavy.py`.

- Failing run first: `npm test -- tests/sim/free-places.test.mjs` on the base code, 7 of 8 failed on assertions or on „not on the closed list”. The refusal case passed there, because the unknown kind was refused anyway; it gets its force only with the kind in the data.
- After the code: `npm run typecheck` exit 0; `npm test --` for `free-places` (8/8), `former-names` (17/17), `program-closed-lists` (5/5), `descriptions` (2/2), `simulation-inputs` (2/2), all exit 0.
- After those runs I removed two `decision:` comment lines from `free-places.test.mjs` (the foundation check refused their quotations). Only comment lines changed; the file was not run again.
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0 (2 tests). The size script on the base: 0 over a threshold.
- `npx eslint` on the eight changed files exit 0; `npx prettier --write` on them (only the new test was reformatted).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with 68 errors, the same output as on the base (diff empty). Not this slice's.
- `node --test` on 15 condition-related files: 520 passed, 19 failed (exit 1). Base measure below.
- Not run: the full suite (CI's), Stryker (the reviewer's).

### Failing tests, measured on the base `f7f3a73d`

- Fail on the base too, so not this slice's: `tests/sim/condition-tree.test.mjs` (2: „one part outside the repertoire…”, „a kind with a target that is not held…”), `tests/sim/joined-program.test.mjs` (1: „a rule with a part outside the repertoire shows amber…”), `tests/sim/data.test.mjs` (3: „Napaść możliwa” minutes, labels and range of hereBelow, health thresholds), `tests/view/program-editor.test.mjs` (2: four named groups, a row reads as a sentence), `tests/view/rule-pick-view.test.mjs` (4). The plan's *Goal* does not name `condition-tree` or `joined-program`; the orchestrator should check which slice repairs them.
- Pass on the base, fail now, all in files the *Goal* announces: `tests/sim/data.test.mjs` (4: group of each condition, unit of a numbered condition — the new one has a number and no unit, as the task says —, rows of the revealing events, one row per action and condition; Slice 21), `tests/sim/rule-pick-data.test.mjs` (2; Slice 20), `tests/view/program-editor.test.mjs` (1: „every program the editor builds…”, a written-out list of kinds; Slice 19).

## Own-work check

Requirement most likely to be missed: the first full backpack brings the condition together with „Wyrzuć” (a data field, with no code of its own). Check: the last case of `free-places.test.mjs` runs a real gathering minute through `advanceMinutes` from 14 to 15 sticks and from 13 to 14. It showed `drop` and `backpackRoomBelow` in one discovery, and nothing below the height.

## Walk

Local start (`npm run local`), headless Chromium by `playwright-cli`, Windows 11, `https://127.0.0.1:59916`, a composed state that knows the condition. Computer layout 1280 x 720, phone layout 360 x 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Pick: group „Plecak” holds „Zapas”, then „Wolne miejsca w plecaku”, with the description word for word; number 1, no target, no unit | programs screen, both layouts | passed |
| A line of the program reads „Wolne miejsca w plecaku poniżej N” | programs screen, both layouts; map run, computer | passed |
| The number field takes 0 to 50 | map run: typed 51, the field held 50; typed 0 and 1 | passed |
| The mark in a map run with an empty backpack (15 free) | rule panel: „poniżej 50” ✓, „poniżej 0” ✗, „poniżej 1” ✗ | passed |
| The edited number reaches the save | `GET /api/saved-game` showed `backpackRoomBelow`, value 16 | passed |
| Phone layout: nothing scrolls to the side, no text over a frame, touch areas | `phone-measure.js` on the open pick and on the line | passed, all lists empty |
| Side observation | console | one 401 of `/api/account` before sign-in, expected; no other error |

What I did not check: the discovery band in the browser at the first full backpack (held by the test only); the direction „co najmniej” in the browser and the switch of point 2 of the task (no switch stands on the screen yet, left to the view slices); the hide carrier and the backpack over its height in the browser (held by tests).

Screenshots: I inspected them and removed them with my directory. None was published to the screenshot repository of D-418, since none is shown to the human from this slice.

## Choices

- `itemAtLeast` keeps `place: 2`; the new row also has `place: 2` and stands before it in the data, so the tie order puts it right after „Zapas”. Rejected: moving `itemAtLeast` to 3 — `tests/sim/item-at-least.test.mjs`, outside my *Change*, asserts 2. Cost if wrong: two numbers in the data.
- `program-closed-lists.test.mjs`: the new kind also stands in the valid rules and in the groups program (now twelve groups, `nextGroupId` 13), so the check admits it for real, not only in the written-out list. No assertion got weaker.
- Comments renamed as the *Goal* gives: in `types.ts`, „Miejsce wyposażenia” and „Czas do możliwej napaści”; in `rule-conditions.ts`, „Zapas” in the direction „poniżej”; in `program-check.ts`, „Miejsce wyposażenia”. „Mam co najmniej” stays, the condition still exists.

## Reach beyond the dispatch

- `data/actions.ts`, `revealing-events.ts`, `understanding.ts`, `completed-understanding.ts`, `carried-programs.ts` (passages): how a condition is revealed and whether a carried program needs more for a new kind. It needs nothing.
- `rule-sentence.ts`, `condition-edits.ts`, `rule-faults.ts` (passages): whether a numbered condition with no target and no unit needs code. It does not.
- Tests `descriptions`, `item-at-least`, `discovery`, `condition-direction-check`, `understanding-fixture` (passages): fixtures and what asserts the places.

## Working copies

- `.runs/executor-10/` (logs, screenshots, one edit script) — removed.
- `.runs/executor-10/base`, a worktree of `f7f3a73d` with `.the-way` initialised and a junction `node_modules` to the worktree's — junction removed first with `rmdir`, then `git worktree remove --force` and `git worktree prune`. The worktree's `node_modules` was checked to be intact.
- `.playwright-cli/` (composed state, walk scripts) — removed; the local start was stopped with `npm run local:stop`.

## Other places that state what changed

Searched: `opponentHealthBelow` over tracked files outside `foundations` (lists of kinds); a count of conditions in words (English and Polish); the old names of conditions in `src/`.

- Changed: the count and the lists in `former-names.test.mjs` and `program-closed-lists.test.mjs`; the comments named under *Choices*.
- Named only, outside my *Change*:
  - `tests/sim/condition-direction-check.test.mjs`, `REVERSIBLE` — „One condition of each kind of today that has a second direction” lacks `backpackRoomBelow`.
  - Written-out lists of kinds in the tests the *Goal* leaves to Slices 19 to 21 (above).
  - Old names in comments: `src/browser/sim/rule-faults.ts` (about lines 62, 66, 112, 301: „Zapas poniżej”), `src/browser/sim/gear-places.ts:16` and `src/browser/sim/element-words.ts:43` („Puste — …”), `src/browser/view/condition-edits.ts` (about line 257), `src/browser/view/program-editor.ts` (about line 137), `src/browser/view/rule-picks.ts` (about lines 362-363).
- Repeats of code taken over: none.

## Problems observed

- `src/browser/sim/rule-conditions.ts`, `fulfillable` and `implies`, read `kind` and `value` only, never `opposite`. By the code, „Wolne miejsca w plecaku co najmniej 0” (and every „co najmniej 0” of a count) reads as a condition no value fulfils, though it always holds. This stands since the second direction came in; I did not run a case for it and did not change it. A guess: the slice of point 7 of the task (the „!” of contradicting conditions) repairs it — please check that one does.
- `program-closed-lists.test.mjs`: `VALID` says it holds every listed kind and lacks `emptyPlace` and `attackPossibleWithin`; the groups program lacks them too. Older than this slice.

## Unread material

The passages of the `loop2-play` skill and of the foundation that *Read* names were read; `guidelines/testing.md` was read whole. `src/browser/sim/character.ts` was read whole. None left unread.

## Searches not found or unclear

none
