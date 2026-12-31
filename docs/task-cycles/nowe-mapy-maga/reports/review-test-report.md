PASS ae693b679225c61553178181c63408dd3accb522

# Review of a later change — the test of the combat spells on Pustkowie — głusza

Range `e7e1809acda48940bfde903039b187caeb05107c..ae693b679225c61553178181c63408dd3accb522`; HEAD confirmed. One commit, `tests/sim/data.test.mjs` alone, +17 lines.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## Against the handoff

- **The list comes from the data: met.** The spells are the actions of `ACTIONS` for which the game's `isCombatSpell` holds: today spark, gust, gale, ember and frost. The expected result, an empty list of spells that work, does not come from the code under test but from the goal of the map, „bez czarów walki”.
- **It fails when a combat spell works on the map: met.** Each of the four trees taken off the map's list turns this case red, and so does an action newly made a combat spell („Kopnij” given a price in nature energy). `suppressedPair` returns false for an action that no skill grows, so such a spell is caught too.
- **It cannot pass on an empty list: met.** The precondition asks for „Iskra”.
- **No number and no map changed: met.** Nothing under `src/` is in the range, so the measurement of all maps running on fa0839a37 stays valid.
- **Guidelines:** the case names the error it catches, picks the map and the spell by identifier and adds no hand list. It stands in Node beside the other tests of the maps' data.
- **The author's walk:** none is due, since the change alters nothing a user sees.

## Declined to judge

- The similar hand list for Martwa strefa in `src/browser/sim/data/maps.ts` and `src/browser/sim/data/lands.ts`: older than this task and not asked for by the handoff.

## Checks run

- `npm test -- tests/sim/data.test.mjs`: exit 0.
- Mutations on a copy of the built game, each with `node --test tests/sim/data.test.mjs`: the unchanged copy exits 0; without `sparkSpell`, `emberSpell`, `frostSpell` or `gustSpell`, one at a time, exit 1 with this case as the one that fails; with „Kopnij” made a combat spell, exit 1 and this case names `kick`.
- ESLint and Prettier on the file: clean.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.

Not run: the full gate and `tests/browser/` (the cycle's own run); `check_instructions.py`, since no instruction file changed. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/combat-spells.ts` and `src/browser/sim/understanding.ts`, the functions the test calls.
- `.runs/przeglad-porzadku-walka-i-mapy/wynik.md`, the finding M1 that the handoff names.

## Working copies

`.runs/review-test/`, a copy of the built game and the tests; removed.

## Unread material

Of `wynik.md` I read the finding M1 alone.

## Searches not found or unclear

None.
