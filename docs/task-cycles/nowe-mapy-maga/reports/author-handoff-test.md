# Handoff 5 — author, one more test

Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings", with this file in
place of a findings file. The person's day advisor asks, before the request opens: **one small test, no
number and no map changed**, so that the running full measurement stays valid.

The finding (a review of the order of the code): `wastelandHush` in `src/browser/sim/data/map-rows-mage.ts`
suppresses the combat spells by a hand list of four trees. What a combat spell is, the data of the actions
already say (`isCombatSpell`, `src/browser/sim/combat-spells.ts`). A new combat spell would work on this map,
against its goal „bez czarów walki", and nothing would report it. Add a test that fails when the data hold a
combat spell this map does not suppress; take the list of combat spells from the data, not from a hand list.
The full text: `.runs/przeglad-porzadku-walka-i-mapy/wynik.md`, the part on the maps of
the mage, M1. See the test fail once on trial (only with that test), then restore.

Same worktree, rules and working directory (`.runs/author/`). Commit and push to the task branch. Report:
`.runs/task-cycles/nowe-mapy-maga/reports/author-test-report.md`.
