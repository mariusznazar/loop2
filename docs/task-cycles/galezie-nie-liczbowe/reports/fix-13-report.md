# Fix report — review of Slice 13 (findings in reports/review-13-findings.md)

**Status:** done

**Commit:** `113c3891` on `task/galezie-nie-liczbowe`, on top of `8d357980`. Only `tests/sim/spells-data.test.mjs` changed (10 added, 5 removed). Not pushed.

## Finding 1 (Important): three tests of `tests/sim/spells-data.test.mjs` fail — fixed

Each expected value was written from the decision text, then compared with the data. The data was not changed, and no assertion was weakened.

1. "the group Czary ..." (D-290, second paragraph: „Przywołaj” right after „Wyczuj”, „Wielka odnowa” right after „Odnów”, both in Czary). Expected keys: `wrap, sense, summon, renew, greatRenewal`. The title now says the group holds the three ordinary spells and the two that branches open.
2. "the combat spells stand in Żywność i walka ..." (D-290: „Rzuć” right after „Uderz”, „Kopnij w łapę” right after „Kopnij”, „Ucisk” and „Załóż” last as before). Added `throwWeapon` after `strike` and `kickPaw` after `kick`.
3. "the seven spell trees after „Płomyk” ..." (D-495 "two amounts more": „Rzucanie czaru Wyczucie” at 500 and 710; „Rzucanie czaru Odnowa” at 220 and 325). Thresholds now `[10, 30, 70, 130, 220, 340, 500, 710]` and `[5, 15, 35, 80, 140, 220, 325]`.

## The line the earlier failure hid: `SKILLS.renewSpell.grownBy`

Expected `[{ action: "renew" }, { action: "greatRenewal" }]`. D-773: "One finished „Wielka odnowa” gives one practice of „Rzucanie czaru Odnowa”". The data already holds exactly this, so the data agrees with the decision and the test was stale. Nothing was reported against the data.

## Checks

| Check | Command | Result |
|---|---|---|
| Focused test | `node --test --test-concurrency=2 tests/sim/spells-data.test.mjs` | exit 0, 16 tests pass |
| Formatting | `node_modules/.bin/prettier --check tests/sim/spells-data.test.mjs` | exit 0 |

Memory: 7.8 GB free before the test run (at least 5 GB required). No build was run: the fix touches only a test file, and `dist/` was built from the same source at `8d357980` (`npm run build`, exit 0). Two test processes at most: one, as above.

Not re-run: `icon-credits` and `icons` tests (their files did not change in this fix). The full gate was not run (forbidden by the handoff).

## Other places

Search: none. The change only updates expected values inside this one test file; no other file states these thresholds, group members or grownBy lists in the same form besides the data and the decisions, which are unchanged.

## Defects left uncorrected

none
