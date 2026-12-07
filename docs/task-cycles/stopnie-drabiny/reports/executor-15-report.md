# Executor report — Slice 15 of `stopnie-drabiny`: the „Otwarte” buttons of the end-of-run window take the new maps

**Status:** done

**Worktree:** `the worktree's root` (branch `task/stopnie-drabiny`)
**Slice base:** `79a5c04d`
**Commit:** `59242833` — `test: :white_check_mark: expect the way-on buttons of Las — wataha, Las — jar, Pustkowie, Zbocze and Martwa strefa the rungs of the data that these maps open, in the data's order (D-466)`

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/end-window-lines.test.mjs` | 23 | 6 |

No product code, no data and no foundation file changed. The slice is a test-file change only, as the handoff says.

## What changed, and why each expectation changed

All changes are in the case "the way-on buttons after a completion of Las name the maps it opens, and none after a death or a completion of a map that opens none" (lines 430–498 after the edit). The cause of every change is a new row of the data (D-464 to D-466). Each map's openers were read from the `opensAfter` fields of `src/browser/sim/data/maps.ts`, in the data's key order (`wayOnButtons` filters `Object.entries(MAPS)` on `opensAfter`, with no other filter).

1. **Las — wataha** (`forestPack`), completion at 540: added `forestPack2` → „Otwarte: Las — wataha II →" after „Las — matecznik" and „Las — jar" (the test failed here first, at line 450, with the extra entry in `actual`).
2. **Las — jar** (`forestRavine`), completion at 540: added `forestRavine2` → „Otwarte: Las — jar II →" after „Martwa strefa".
3. **Pustkowie** (`wasteland`), completion at 480: added `wasteland2` → „Otwarte: Pustkowie II →" after „Pustkowie — legowisko".
4. **Zbocze** (`slope`), completion at 540: added `slope2` → „Otwarte: Zbocze II →" after „Zbocze — grań".
5. **Martwa strefa** (`deadZone`): it used to sit in the "opens no map" loop. It now opens `deadZone2` (Martwa strefa II), so its expectation is now its own assertion: `[{ mapId: "deadZone2", text: "Otwarte: Martwa strefa II →" }]`. The loop keeps `forestLair` and now checks `deadZone3` (Martwa strefa III), which opens nothing (no `opensAfter: "deadZone3"` in the data). This is the only structural change to the case: one loop element was replaced by a map whose empty result is still true. No assertion was removed; the `deadZone` case is new, and the loop's guard for "a map that opens none" stays.

Comments above the changed asserts were updated to name the new openers. Keys and values are copied from the data (ids, not positions); the names match the composed rung names of D-465 (the test passes, which confirms each name against the game's own composition).

No other case of the file needed a change: the other 11 cases passed before the edit.

## Checks

| # | Command | When | Exit | Result |
|---|---|---|---|---|
| 1 | `npm test -- tests/view/end-window-lines.test.mjs` | before the edit (the failing run, written first in the sense of the slice's expectations) | 1 | 11 pass, 1 fail: the way-on case at line 450, `actual` has the extra `forestPack2` entry |
| 2 | `npm test -- tests/view/end-window-lines.test.mjs` | after the edit | 0 | 12 pass, 0 fail (`build` ran first, as the gate's `*.test.mjs` path does) |
| 3 | `python -B .the-way/elements/common/foundation_check.py` | after the commit's file was staged | 0 | `0 errors` |
| 4 | `npx prettier --check tests/view/end-window-lines.test.mjs` | after the edit (extra, not in the handoff's checks; the repository's Prettier invariant covers test files) | 0 | `All matched files use Prettier code style!` |

Not run, by the handoff's instruction: the product's full gate (`npm test` with no file), which the orchestrator holds back. No check ran longer than 15 minutes; no `progression` run was needed (no product screen or balance value changed).

## Own-work check (section 3 of make-change)

- **Requirement of the slice:** the way-on buttons name the maps the opener opens, including its rungs, in the data's order (D-466), and no case loses an assertion.
- **Check that would catch a miss:** the case uses `deepEqual` on arrays, so a missing rung, an extra rung, or a rung out of data order fails it. Test 1 above showed this on the first run.
- **What it showed:** after the edit the case passes (run 2). The arrays of the other openers (Las, Las — głębiej, Las — głębiej II, Las — głębiej IV, Las — wataha's deep rung lines, Zbocze — grań, Pustkowie — legowisko, Las — głębiej III) were unchanged and still pass.
- **Mutation thought (in head):** a wrong order in `wayOnButtons` (e.g. reversed `Object.entries`) fails the arrays with two or more openers (forest, forestDeep, forestPack, forestRavine, wasteland, slope); a dropped `opensAfter` filter fails the "opens none" cases (`forestLair`, `deadZone3`). A branch that returns a fixed list fails the other cases. No new mutation gap was found.

## Reaches beyond the dispatch

- `foundations/decisions.md:6366-6380` (D-466): read whole, as the handoff names it.
- `foundations/decisions.md`, D-485: located by its heading (`:6381`); **not read** (not in my slice's Read list, and the slice does not depend on the count of rungs in a line).
- D-465: not opened (the orchestrator's note names it); its name rule is confirmed by the passing test, not by reading the entry.
- `.runs/task-cycles/stopnie-drabiny/task.md:28-31` (item 2 of To do): read, as named.
- `tests/sim/data.test.mjs:96-171`: read, as named; it confirms the region and order lists that I relied on.
- `src/browser/sim/data/maps.ts`: **read in part**: searched for `opensAfter` and the block ranges, and read the rung blocks at lines 376–405 whole. The openers were taken from the `opensAfter` values and the key order, not from a whole-file read.
- `src/browser/view/end-window-lines.ts:258-267` (`wayOnButtons`): read by a grep with 25 lines of context, which is the whole function.

## Unread material

- `foundations/decisions.md`, D-485 (`:6381`) — heading located, body not read; reason as above.
- D-465 — not opened; reason as above.
- `src/browser/sim/data/maps.ts` — read in part, as above.

## Other places that state what changed

Searched: `git grep "Otwarte: "` across the repository (excluding `.the-way`). The hits are in `foundations/decisions.md` (D-53, D-132, D-173, D-368, D-466 *Verification* and examples such as „Otwarte: Las — głębiej →” and „Otwarte: Las — wataha →” followed by „Otwarte: Las — głębiej II →"). Each is a true statement of today's data and I did not change any of them: the examples name a first or second button, not the full list. None states the full list of openers of a map, so my change alters no statement elsewhere. Other place changed: none.

## Searches not found or unclear

- None. The handoff notes `rg` is not installed; `git grep` and the Grep tool were used instead.

## Process notes

- The first commit attempt was stopped by a PreToolUse hook (`rules-on-demand`) that asked for the git rules to be read first. I read `.ai/rules/git.md` (the hook's text), then committed by path with `git add tests/view/end-window-lines.test.mjs` and `git commit -m …` in Bash. Nothing was committed by the blocked attempt.
- Commit author is `mariusznn@gmail.com`, the same address as the earlier commits of this branch (`79a5c04d`, `fbc268fa`, `adae5009`).
- Working copies: none made; `.runs/executor-15/` was not created.

## Defects left uncorrected

- None met beside this slice.
