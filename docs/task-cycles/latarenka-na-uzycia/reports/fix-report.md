# Fix of the review of the whole change: latarenka-na-uzycia

**Status:** done

Commit `0b374c7a8` on `task/latarenka-na-uzycia`, over `136db5b10`; not pushed.

Files (added/removed): `foundations/decisions.md` 15/21, `src/browser/sim/carried-team.ts` 2/2, `src/browser/sim/landing.ts` 14/9, `src/browser/sim/run.ts` 2/1, `tests/sim/first-tools.test.mjs` 18/1, `tests/view/tutorial-archetype-window.test.mjs` 17/0.

## Findings

1. **Fixed.** The reset test passes the whole scope with only `discoveries` true, makes a new mage (the characters leave with the discoveries), meets the cook again and finds a second lantern and `toolsLeftBy` `["cook"]`. Check: 8/8 green; with `toolsLeftBy: state.toolsLeftBy` in the built `reset-scope.js` exactly this test fails.
2. **Fixed.** D-476 rewritten in place (see below); its old clause `tests:` is gone, as the decisions' template gives for a touched entry. The test of the second sentence keeps its line unchanged; the craftsman flint test now carries a line `decision: D-476` for the first tool.
3. **Fixed.** A new test in `tutorial-archetype-window.test.mjs` reads the window after a real meeting with the archetype in `toolsLeftBy` and without it, with a line `decision: D-1019`. Check: green; with the window taking `def.points` unfiltered it fails, and with the filter given an empty list it fails, one failure each.
4. **Fixed.** Double spaces, the leading space in D-121, the trailing space in D-71 and the six added double empty lines are removed. The double empty lines the base already had stay. `git diff --check f3b324a5b` reports nothing.
5. **Fixed.** The three comments are rewrapped (`run.ts`, `landing.ts`, `carried-team.ts`).
6. **Fixed.** `flintUsed` is `lightingToolUsed`; the comment no longer explains the lantern.

## Foundation entry

- **the cycle's** (D-476, changed; no row carries it). EN: Besides making, the game gives a piece kept piece by piece only as the first tool a met figure leaves in the chest. PL: Poza wytworzeniem gra daje sztukę liczoną osobno tylko jako pierwsze narzędzie, które spotkana postać zostawia w skrzynce.
  Added pair, word for word:
  - complies: the clubs of the game all made by „Wytwórz — tłuk” and no creature or tile giving one, while the meeting of the cook leaves a lantern; a further way of winning that a later change brings giving its pieces numbers by the function the making uses
  - violates: a creature that leaves a club as loot in a map of the game; a draw of the numbers of a won piece by a mechanism of its own, apart from the one the making uses
  Also changed: *Relations* (adds D-541), *Rationale*, and *Rejected* (adds the making alone, with no tool at a meeting, taken from the rationale of D-541; keeps the loot way).

## Checks

- `npm run build`: exit 0. `npm run typecheck` (queue): exit 0.
- `node --test --test-concurrency=2` over the changed test files and every `tests/view/tutorial-*.test.mjs` (queue): 857/857.
- `python -B -m unittest discover -s tests/quality -p 'test_*.py'` (queue): 128 tests, OK.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 error, 0 warn.
- `eslint` and `prettier --check` on the changed code and tests: clean (`landing.ts` reformatted once after the rename).
- One failing run of my own: the first form of the reset test failed with „send: no character 1 in the team”; the test was wrong, not the code.
- Not run: `npm test` (left to CI); no walk, as the fix of a review does not repeat it.

## Other places that state what changed

Searched `foundations/`, `guidelines/`, `src/` and `tests/` for „by its making alone”, „way of winning”, „won piece”, „piece won” and „only by making”. Changed: D-476. Still true and only named: the comments on the won piece in `src/browser/sim/pieces.ts`, the sentences of the decisions on a piece „made or won”, `tests/sim/pieces.test.mjs`. `flintUsed` had no user outside `landing.ts`.

**Defects left uncorrected:** none.

**Unread material:** the template of decisions, its sections on binding sentences, changing a decision and *Verification* read; the rest of it and `decide_entry.md` not read whole.

**Searches not found or unclear:** none.

**Working copies:** `.runs/author/` (built-file backups and a copy of the base log for the whitespace comparison) removed.
