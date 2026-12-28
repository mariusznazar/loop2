# Executor report: slice 7

**Status:** done with concerns

## Commits (base 86cd859f)

- e7ab5ba6 feat: add the sword and the place of work of a recipe to the items
- 20aea6cb test: hold the sword in the lists of items, weapons and saved documents
- 02f82179 test: name the sword in the titles that count the weapons and the gear

## Files (added / removed)

- src/browser/sim/data/items.ts 36/1
- tests/sim/sword.test.mjs 162/0 (new)
- tests/sim: data 12/0, content-identifiers 1/0, former-names 1/0 (the Change list)
- Outside the Change list, broken by the slice and repaired: tests/sim action-targets, combat, gear-state, gear-wear, pieces, saved-game-fixture.mjs, saved-game-pieces, saved-game, throw; tests/view action-suggestion, gear-editor, gear-rule-panel, judging-cache, program-editor, repair-pick. Cause in every case is the new item in the data: lists of items or weapons gain the sword, saved documents of the current version gain `sword: 0`, and where "sword" stood for an identifier the data lack it is now "sabre". No assertion weakened; the test title "each of the four made weapons can be thrown" now reads "each made weapon of wood, stone and fang".

## Concerns: failing tests the slice's Goal does not announce (base: all pass)

1. Page tests, 98 in 16 files of tests/view (accounts-screen, headquarters-screen, login-card, login-card-focus, own-save-page, owner-panel, page-around-card, page-carried-save, page-emailed-links, page-saved-game, page-screens-by-address, page-session-and-forms, previous-save, refused-load-mark, reset-unknown, uncaught-failure): `credit-lines: no credit for the icon broadsword`. The built game throws wherever the credits are drawn, the login card included, until the credit of `broadsword` exists. Probe (reports/executor-7-probe.py on a copy of the base with this items.ts): with a credit added, the 16 files give 281/281. The credit's author and page in the probe are placeholders, not verified. Slice 8 has to bring the credit with the file.
2. tests/sim/action-targets "both verb pairs with the bandage ..." and tests/sim/repertoire "Wytwórz and Opatrz with the bandage leave the repertoire ...": no skill grows „Wytwórz — Miecz” yet, so by the rule "open where no skill grows it" `craft` stays in every repertoire. Repaired when a skill (`furnaceWork`) grows the pair, if that skill is in the predispositions the tests expect (not verified). Not changed: the expectations are right.
3. tests/view/fight-coverage (2 tests): `sword has no picture in THINGS`. Presumably the slice of the held things (17); the Goal does not name this file.

Announced and failing: icons (16), icon-credits (1), held-things (1), weapon-hand (3), ready-hands (2). Announced "where they break" and passing: standing-figure, scene-pictures, drawings-list.

## Checks

- Written first: `npm test -- tests/sim/sword.test.mjs` exit 1 (6 of 7 failing: no `ITEMS.sword`); after the change exit 0 (7/7).
- `npm test -- tests/sim/content-identifiers.test.mjs` 0; `... former-names.test.mjs` 0; `... data.test.mjs` 0 (83/83)
- `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors)
- `npm test -- tests/quality/test_function_and_file_size.py` 0
- eslint and prettier --check on the changed files: 0. The extra eslint run with the size rules alone, typed by hand, stopped on its arguments; the size test above covers it.
- `node --test` over tests/sim, tests/view, tests/balance, tests/ready-hands (queue, 6 processes): 7756 tests, 185 failed before the test repairs; every repaired file and every file reading the saved-game fixtures was run again and passes but for items 1-3 above. The whole set was not run a second time.
- Not run: the other root tests/*.test.mjs, tests/browser, the Python tests but the size test, the full gate. StrykerJS is the reviewer's.

## Own-work check

Requirement most likely unmet: "„Napraw” and „Odnów” do not take it" and "„Wielka odnowa” takes it". tests/sim/sword.test.mjs checks both (item targets and program check for repair and renew; wear 39 to 20 by the great renewal): pass.

## Walk

None: the section leaves it to slice 27. Note that concern 1 does change what a user sees at this commit (the credits throw), until slice 8.

## Choices

- The place of work is `recipe.workplace?: "furnace"` (rejected: `place`, which reads as a gear place). Cost if wrong: a rename in one file and one test before slice 14.
- The sword carries `genitive: "miecza"`, a field so far held by tools; its comment now says it is the genitive of the name (rejected: leave the form out of the data).
- Description: „Ciężka i ostra broń do walki wręcz.” (my wording, no source gives it).
- The event row `furnaceLit` -> sword added to ROWS of data.test.mjs.

## Other places that state what changed

Searched: "sixteen the data give", "(three|four|five) weapons", "weapons of the data", "every weapon kept", "fang knife|nóż z kła|fangKnife".
- Changed: the titles in tests/sim/gear-wear (sixteen to seventeen) and tests/view/repair-pick; comment in action-targets.
- Named only: foundations/decisions.md, the Verification of D-996 ("No invariant and no test checks any part"), of D-469 and D-144 (no test of the sword): tests/sim/sword.test.mjs now holds sentences of D-996 and D-144 by `decision:` lines. foundations/decisions.md about line 7981, a Verification naming "each of the four weapons" for the throw; tests/view/combat-line.test.mjs:424 "for each of the four weapons"; tests/sim/catalog-loot-weapons speaks of its own three weapons and stays true.
- src/browser/sim/data/held-things.ts (weapons with pictures) is slice 17's.

## Reaches beyond the dispatch

`foundations/decisions.md` D-996 whole and D-998 whole (the place of work and the revealing event); src/browser/sim/data/revelations.ts, furnace names by search; tests named above, for their helpers.

## Working copies

.runs/executor-7/base (worktree of 86cd859f, with its own npm ci): removed with `git worktree remove --force`, pruned. .runs/executor-7/ (scripts, logs): removed. Kept beside the report: executor-7-probe.py, whose input is the base commit with this slice's items.ts copied in; command: `python executor-7-probe.py` from that copy's root, `node scripts/build.mjs`, then `node --test` on the 16 files.

## Unread material

task.md line 31 and the named foundation ranges read; tests/sim/data.test.mjs ranges read in part (the items, draws, words, places and revealing rows).

## Searches not found or unclear

- The plan's section does not say which skill „Wytwórz — Miecz” grows in this slice, and announces none of concerns 1-3.
