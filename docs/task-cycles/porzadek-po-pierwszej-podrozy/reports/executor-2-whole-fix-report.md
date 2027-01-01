# Fix of the findings of the review of the whole change — report

**Status:** done

**Commits** (task branch `task/porzadek-po-pierwszej-podrozy`, on `e2c6b258c`, not pushed): `6b9715a89` (finding 1 and 3), `629c72ab7` (findings 2 and 4).

## Findings

1. **Fixed.** `newUnderstanding(lessons = JOURNEY_LESSONS)` leaves out the actions and the conditions the list names. The mark `notRevealedYet` had no other use and is gone from `data/actions.ts`. How the game plays is unchanged: a new game holds `explore`, `always` and the mage, as before. New test in `tests/sim/journey-opening.test.mjs`: an action and a condition no event reveals (`explore`, `always`), named by a list, are not held by a new game and are announced by the solving. `tests/sim/data.test.mjs` no longer asserts the mark; cause: the requirement of To do 3, by which the list alone is enough. Its assertion that a new game holds only `explore` stays. No import circle (`import-cycles` passes).
2. **Fixed.** `tests/view/journey-picks.test.mjs` carries the `decision: D-310` line; D-310 *Verification* no longer names that part as unchecked and its journey pair is removed.
3. **Fixed** by 1: the comment above the list now says that no new game holds an added entry, which the code makes true; no data row needs a mark.
4. **Fixed.** The header comment of `tests/view/journey-scene.test.mjs` is rewrapped.

## Files (added / removed)

understanding.ts 12/8 · data/actions.ts 1/8 · journey-opening.ts 1/1 · data.test.mjs 1/5 · journey-opening.test.mjs 24/1 · foundations/decisions.md 1/3 · journey-picks.test.mjs 1/0 · journey-scene.test.mjs 2/2

## Foundation entries

- D-310 (`the cycle's` mark: none from this edit, which only drops a part a test now holds and its pair; no binding sentence changes). EN: the entry now counts the reason a journey gives for a missing resource as checked by a test. PL: wpis przestaje mówić, że żaden test nie sprawdza powodu, który podróż daje przy braku zasobu.

## Checks

- Failing run first: `npm run build` exit 0, `node --test tests/sim/journey-opening.test.mjs` 12 pass, 1 fail (the new test).
- `npm run typecheck` 0, `npm run build` 0; ESLint and Prettier `--check` on the changed files 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Through the heavy queue, `node --test --test-concurrency=2` on sim `journey-opening, data, map-recipe, reset-scope, repertoire, completed-understanding, camp-walk, unusable-rules, saved-game, carried-save, saved-game-journey, journey-run, import-cycles, rule-signs, suppression, flint, carcass-discovery` and view `journey-picks, journey-scene`: exit 1, 553 of 554. The one failure was a mistake in my new test: its list left out `walkToCamp`, which no event reveals, so a new game with that list rightly held it. The list now extends the game's list. Rerun of `journey-opening.test.mjs` alone: 13 of 13. No product code changed between the two runs, so the other files were not run again.
- The corrected test seen failing: with `newUnderstanding` in `dist` made to ignore the list, it and the reset test fail; `dist` rebuilt afterwards.
- `python -B tests/invariants/test_simulation_isolation.py`: exit 0.
- The `sweep` comparison was not run here (see `executor-2-report.md`). If it has not run yet, run it on a head that holds `6b9715a89`.

## Other places that state what changed

Searched `src`, `tests`, `balance`, `scripts`, `foundations`, `guidelines` for `notRevealedYet` and `newUnderstanding`, and for "revealing event", "no revealedBy" and "mark … journey". Changed: the doc comments of `newUnderstanding` and of `revealedBy`. Nothing else names the mark. D-118 and D-128 still hold. No code repeated.

## Defects left uncorrected

none

## Working copies

`.runs/executor-2/` in the task worktree (a test log): removed. Edit scripts went to the session's scratchpad. `dist` is build output.

## Unread material

none of the findings file, the probe and `foundation_step.md`. Of the decisions element: its `SKILL.md` in part (the start and the steps), `read.md` whole, of `template.md` the section "Verification", of `way_of_working.md` step 4.

## Searches not found or unclear

none
