# Report 5 — one more test

**Status:** done. Commit `ae693b679`, pushed to `task/nowe-mapy-maga`; it changes `tests/sim/data.test.mjs` alone.
No number, no map and no file under `src/` changed, so the measurement running on `fa0839a37` stays valid.

## The finding (M1 of the review of the order of the code) — fixed

New case in `tests/sim/data.test.mjs`: "Pustkowie — głusza suppresses every combat spell of the data".
It takes the combat spells from the data of the actions through `isCombatSpell`, and asks the game's own
`suppressedPair` of each on this map. So it fails for a new combat spell that any skill left working grows,
and for one that no skill grows. A precondition checks that „Iskra” is found, so an empty list cannot pass.

**Seen failing, twice, each trial restored with git afterwards:**

- „Kopnij” given a price in nature energy in the data, which makes it a combat spell: the case failed and named
  `kick`. A second case of the file failed too, "combat actions carry their item requirement…", since it holds
  the row of that action.
- `frostSpell` taken off the list of the map: the case failed and named `frost`, and no other case of the file
  failed.

## Checks

- `tests/sim/data.test.mjs`: exit 0 after the restore. ESLint and Prettier: clean on the file.
  `foundation_check.py`: 0 errors.
- Not run: the full gate, every other test file, `check_instructions.py` (no instruction file changed).

## Foundation entries

none

## Defects left uncorrected

none in the finding. The same review names a similar, older hand list for Martwa strefa in
`src/browser/sim/data/maps.ts` and `src/browser/sim/data/lands.ts`; the handoff does not ask for it, so I left it.

## Unread material

- The rest of `wynik.md`: I searched it for M1 and read the lines around the match.
- `guidelines/testing.md`: read in parts, not whole.

## Own-work check

I read the whole diff before the commit: two imports and one case.

## Working copies

The outputs of the test runs stood in `.runs/author/`, now removed.
