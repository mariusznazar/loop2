# Report: executor of slice 15

**Status:** done

## Commits and files

- `090dd229` feat: keep the furnace alight from its embers with „Żar pod popiołem” and „Rozdmuchaj — piec”
- Base 418ec0b6. Line counts: see `git show --numstat 090dd229`; the files are:
  - `src/browser/sim/data/branches-of-furnace.ts` (the branch `embersUnderAsh`, cost 2, tier 3)
  - `src/browser/sim/furnace.ts` (`rekindleFurnaceRefusal`, `rekindledFurnace`)
  - `src/browser/sim/program.ts` (price of 2 sticks, refusals)
  - `src/browser/sim/landing.ts` (the effect at the end of the action)
  - `src/browser/sim/run.ts` (the minutes of the action; outside *Change*)
  - `tests/sim/furnace-embers.test.mjs` (new)
  - `tests/sim/tiers.test.mjs`
  - `tests/sim/former-names.test.mjs` (the branch in the register; outside *Change*)
- `tests/sim/data.test.mjs`, named in *Change*, is unchanged: its 86 tests pass with the new branch, the action row and its reveal already stand there, the tier is held by `tiers.test.mjs`, and a row repeating the branch's data would test a constant.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/sim/furnace-embers.test.mjs` before the code | non-zero (output piped, code not read) | the tests of the last minute, the order of reasons and the price failed on their assertions; the other two passed already (nothing happened to the run without the code) |
| `npm test -- tests/sim/furnace-embers.test.mjs` | 0 | 5 pass |
| `npm test -- tests/sim/tiers.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/branch-condition.test.mjs` | 0 | 8 pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | 86 pass |
| `npm test -- tests/sim/counter.test.mjs` | 0 | 10 pass; the test left failing by slice 13 (D-493) is mended |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 1 | a quotation of D-380 in the new test did not begin a sentence; corrected |
| the same, second run | 0 | 0 errors |
| `npx prettier --check` of the staged files, first run | 1 | `furnace.ts`; formatted |
| the same, second run | 0 | clean |
| `npx eslint` of the staged files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | nothing over a threshold |
| `node --test tests/sim/*.test.mjs tests/view/*.test.mjs` through the heavy queue | tests failed | 7426 tests, 17 fail, all in `tests/view` |

The sim and view run was made before the reformat of `furnace.ts` (layout only) and before the change of one comment in the new test.

**The 17 failures fail on the base too.** The files `action-coverage`, `doing-movements`, `fight-coverage`, `held-things`, `program-editor`, `rule-pick-view`, `rule-picks` and `weapon-hand` of `tests/view` were run on 418ec0b6 in a worktree: 118 tests, 17 fail, and the sorted list of failing names is identical to the one after my slice (`diff` exit 0). They concern movements, held drawings and the groups of the pick of an action for what earlier slices added; they are no failing check of this slice. Lists: `.runs/executor-15/base-fail.txt`, `head-fail.txt`.

Not run: the full gate (`npm test`), `tests/balance`, `tests/quality`, the mutation tool (the reviewer's).

## Own-work check

Requirement most likely unmet: an action begun in the last minute of the embers is carried through, although the embers are gone when it ends. Check: the first test of `furnace-embers.test.mjs` lets the furnace go out, waits 59 minutes, rekindles with one minute of embers left and reads 60 minutes of burning, 0 of embers and 0 sticks at the end; one minute later the reason is „piec nie trzyma żaru”. It passes.

## Walk

No walk: the slice alters nothing a user can reach in the running product. No map of the game holds a furnace, and the tree „Praca przy piecu” enters the Understanding only on such a map (D-998) or with an action done at a furnace.

## Choices

- The rekindling takes `FURNACE.light` (2 sticks) rather than a field of its own in `data/furnace.ts`, which is outside *Change*. Cost if wrong: one field and two reads, when the two prices are to differ.
- `rekindledFurnace` is `litFurnace`: at the end of the action the embers are not asked, only the furnace of the tile and that it does not burn.
- Description of the branch, written by me: „Rozpalanie wygasłego pieca od żaru, bez krzesiwa”. Cost if wrong: one string.

## Other places that state what changed

Changed: the comment in `program.ts` that said neither „Rozdmuchaj” nor „Przekuj” starts (now „Przekuj” alone); the register of branches in `tests/sim/former-names.test.mjs`. Searched over the files git lists, without `.the-way`, for „three branches”, „three with a number”, „trzy gałęzie … Prac”, „Neither starts”, „does not start yet”, „not startable”, „cannot start yet”: no place about the furnace states the old thing (the hits in `foundations/decisions.md` are about other things). No code was taken over that needed a merge: the effect of the rekindling pays its sticks with the same `using` helper as the other actions.

## Reaches beyond the dispatch

- `tests/sim/furnace-fire.test.mjs`, `furnace.test.mjs`, `furnace-tree.test.mjs`: the shape of the fixtures of the furnace.
- `src/browser/sim/run.ts`, `skills.ts` (`branchActionAvailable`), `data/actions.ts` (the row of `rekindleFurnace`), `data/furnace.ts`, `branches-of-extraction.ts`: how a branch opens an action and how an action is timed.
- `tests/sim/former-names.test.mjs`: `guidelines/coding-content-data.md` requires every new identifier in its register.
- Foundation entries D-995 and D-999 by their headings, which rows 3 and 22 name.
- `foundations/decisions.md` D-425: the thresholds of size, since `program.ts` is long.

## Working copies

A worktree of 418ec0b6 at `.runs/executor-15/base`, with a junction `node_modules` to the worktree's own; the junction was deleted first, then the worktree removed and pruned. A one-off edit script `.runs/executor-15-edit.py`, removed. Kept in `.runs/executor-15/`: the outputs of the test runs and the two lists of failures.

## Unread material

`foundations/part_map.md`, `task.md` item 6 and the foundation ranges were read as named. `tests/sim/data.test.mjs:2084-2387` was read from line 2080 to 2390. None other.

## Searches not found or unclear

none
