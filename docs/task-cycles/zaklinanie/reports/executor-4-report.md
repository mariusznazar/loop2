# Report — executor of slice 4

**Status:** done

## Files and commits

Commit `18d8cb51` feat: :sparkles: warm the body by worn clothing enchanted with warmth at the start of a map run

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/enchanting.ts` | 36 | 2 |
| `src/browser/sim/run.ts` | 8 | 6 |
| `tests/sim/loot.test.mjs` | 17 | 0 |
| `tests/sim/warm-clothing.test.mjs` (new) | 200 | 0 |

What slice 12 takes: `clothingWarmthLeft(run)` (minutes left after `run.minute`, null where none warms) and `clothingWarmth(run)` (degrees in the step of the next minute) in `src/browser/sim/enchanting.ts`; both take `Pick<MapRun, "minute" | "character">`.

`tests/sim/clothing.test.mjs` is unchanged: the rule "worn clothing wears in the body's step, before the ending action lands" already has a test there, the case of „Załóż” ("in the minute in which „Załóż” changes the tunic..."). The loot rule had no test where loot itself completes the map; `loot.test.mjs` has one now, with no citation. No map of the data asks for loot, so the test lays such a solving condition on Las.

The new tests cite sentences of D-58 and D-71 that the entries' *Verification* still says no test holds; the entries are left as they are.

## Checks

- `npm test -- tests/sim/warm-clothing.test.mjs`, written first against empty functions: assertions failed (for example `actual: null, expected: 5`; `actual: [0.452], expected: [0.552]`). Exit code not recorded, the output was piped.
- Same command after the code: 8 pass, 1 fail. The failure was the test's own fixture: with the idle program the wolf killed the character in the encounter. Fixed by giving that case the kicking program; the expected values did not change. Then 9 pass, exit 0.
- Loot test seen failing with the completion condition read before the loot (temporary break of `run.ts`, restored): 13 pass, 1 fail. A first attempt at that break did not compile (TS2339) and was discarded.
- `npm test -- tests/sim/warm-clothing.test.mjs` exit 0 (9/9) · `clothing` exit 0 (17/17) · `loot` exit 0 (14/14) · `otulina` exit 0 (14/14) · `body` exit 0 (40/40)
- `npm run typecheck` exit 0
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 27 errors ("the quotation stands in no binding sentence" of D-495, D-337, D-306). The output on the base `d31302c5` is identical (`diff` empty), so none is this slice's.
- `python -B .the-way/elements/common/foundation_check.py` (run because tests gained `decision:` lines): exit 1, 27 errors, none in a file of this slice.
- `npx eslint` on the four files: exit 0. `npx prettier --check` on them: clean.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold (`run.ts` has 770 lines by `wc`, limit 800).
- Not run: the full suite and `tests/quality` (CI's), Stryker (the reviewer's).

## Own-work check

Requirement most likely missed: "taking the piece off and putting it on renews nothing", over a whole run and not only the first put-on. Check: a one-off script on the built game, warm tunic worn 10 minutes, taken off, put on again by „Załóż” in minute 41. Result: no warmth left while off (`null`), 19 minutes left after minute 41 (60 − 41), wear 10. Holds.

## Walk

None in this slice: the *Goal* leaves it to slice 12. Left to slice 12: the note "ciepłe ubranie {n} min", the sentence of the temperature explanation and the amber frame of the temperature cell. Until then `needNotes` (`src/browser/sim/body.ts`) and `temperatureFrame` (`src/browser/view/body-row.ts`) do not know of the clothing's warmth, so a warmed body can read "bez ognia {n} min".

## Choices

- „Otulina wins” is written as `warmth || clothingWarmth(run)` in `run.ts`, not inside `enchanting.ts`. Rejected: passing the Otulina to `clothingWarmth`, which would tie the module to spells. Cost if wrong: small.
- The minutes left are `min(value − run.minute, limit − wear)`: minutes of a fight lower the first term and not the second, as the *Goal* words it ("to the end of `value` or to the break of that piece, whichever comes first"). Fight minutes wear nothing, so where a fight lies ahead the piece breaks later on the run's clock than the second term says; the number counts minutes of the body's step, as "bez ognia {n} min" does.
- The warm pieces are found by the power they carry, over all gear slots, with no filter on clothing, since only clothing takes `warmth`.

## Reach beyond the dispatch

- `task.md` lines 55–104 read, wider than points 3 and 11, to see the passage around them.
- `src/browser/view/body-row.ts:150-200`, to see whether the view reads the warmth itself (it does not).
- `src/browser/sim/data/maps.ts`, searched for a map that asks for loot (none).

## Other places that state what changed

Searched `src balance scripts tests .claude guidelines` for "warmed by", "warms the body", "Otulina warms", "warmth of what". Changed: the doc comment of `minuteBeforePick` in `src/browser/sim/run.ts`. Named only: the doc comment of `bodyMinute`, `src/browser/sim/body.ts:85` (outside my *Change*), speaks of "the warmth of what burns on the character's tile"; it already left Otulina out before this slice. The foundation was not searched, as the plan's entries are already written.

## Requirements noticed outside the *Goal*

To do, point 4 (on a map that extinguishes „Zaklinanie przedmiotów” the power in things does not act) is not in this slice: neither `clothingWarmth` nor the existing `powerAtBlow` reads the map. I did not check which slice of the plan holds it.

## Unread material

`foundations/*` named ranges, the guideline files and `src/browser/AGENTS.md` were read. `src/browser/sim/body.ts`, `worn.ts`, `pieces.ts` read whole. `src/browser/sim/spells.ts` in part (lines 25–115). `tests/sim/otulina.test.mjs` in part (lines 1–200).

## Working copies

- `.runs/executor-4/` held a probe script, a backup of `run.ts` for the temporary break and a worktree of `d31302c5` (`.runs/executor-4/base`) for the base comparison. The worktree was removed (`git worktree remove --force`, `git worktree prune`) and the directory deleted.
- Test logs went to the session's scratch directory (`s4-*.log`), against the handoff's rule on working copies. They were removed.

## Searches not found or unclear

None.
