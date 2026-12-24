# Report — foundation entries, stage 4 (row 24)

- Commit: `7d58576c` in `.runs/worktrees/skutki-w-walce-i-czary-wpisy` (parent 6e917033), one file: `foundations/decisions.md`, 8 lines.
- Counted from `src/browser/sim/data/skills.ts`: 20 character skills, 63 branches. This agrees with the expected numbers.

## Entries (all `row 24`, Foundation entries, row 24)

| Entry | What changed | Meaning (en) | Meaning (pl) |
|---|---|---|---|
| D-495 | title, binding sentence, *Verification*: eighteen → twenty | The twenty character skills give a level and a point at the amounts of practice listed. | Dwadzieścia umiejętności postaci daje poziom i punkt przy podanych progach wprawy. |
| D-379 | *Verification* | The test holds the six spell trees among the twenty character skills, before those of „Żar” and „Szron”. | Test trzyma sześć drzew czarów wśród dwudziestu umiejętności, przed drzewami „Żaru” i „Szronu”. |
| D-479 | *Verification*: eighteen → twenty | No character skill stands in the data beyond the twenty. | W danych nie ma umiejętności postaci poza dwudziestoma. |
| D-199 | *Rationale*, *Rejected*: twenty trees, sixty-three branches, about 83 rows | Folded trees keep the rows of all twenty trees in sight, where open ones would take about 83 rows. | Zwinięte drzewa trzymają wiersze wszystkich dwudziestu drzew na widoku, a rozwinięte zajęłyby około 83 wierszy. |
| D-416 | *Rejected*: the same numbers | The trees always open would take about 83 rows at twenty trees and sixty-three branches. | Zawsze rozwinięte drzewa zajęłyby około 83 wierszy przy dwudziestu drzewach i sześćdziesięciu trzech gałęziach. |

In D-379 more than the number changed: „standing last among the eighteen” became „standing among the twenty character skills before those of „Żar” and „Szron””, since the six trees of D-379 are no longer the last ones.

## Tests that quote a changed sentence (slice 14)

Sentence of D-495, old: „The eighteen character skills give a level and a point at each of these amounts of practice”; new: „The twenty character skills give a level and a point at each of these amounts of practice”.

- `tests/sim/data.test.mjs:1746`
- `tests/sim/skills.test.mjs:123`
- `tests/sim/spells-data.test.mjs:176`
- `tests/sim/tending.test.mjs:110` and `:131`
- `tests/sim/tiers.test.mjs:182`, `:206` and `:234`
- `tests/view/character-skills.test.mjs:27`
- `tests/view/spell-trees.test.mjs:34` and `:81`

## Foundation check

`foundation_check.py --skip-test-citations`: exit 1, 13 errors, all of them quotations in tests (the switch does not skip these). 11 are the D-495 lines above. The other 2 are `tests/view/repair-pick.test.mjs:75` and `:139`, which quote a sentence of D-290 that lists the pick's groups. This commit does not touch D-290, so they stood before it; they are also work for slice 14.

No test was run.

## Places outside my files that state what changed (not edited)

- Comments or names in tests with older counts of spell trees: `tests/sim/spells-data.test.mjs:175` (seven), `tests/sim/suppression-effects.test.mjs:4` and `tests/sim/saved-game-suppression.test.mjs:50` (six), `tests/view/spell-trees.test.mjs:32` and `:242` (five). Each may name its own subset; slice 14 should judge them.
- `src/browser/sim/data/skills.ts:151` („eight spell trees”) and `tests/sim/data.test.mjs:1721` are already correct.

## Left as they are

- „the five spell trees” in the *Rationale* of D-495 and D-379 and in the *Verification* of D-199: they name a subset (the trees whose numbers come from the old game, or that one test holds), not the count of the game.
- „nine branches of the spell trees” in the *Verification* of D-379: it was already a subset before this task.
- D-495, *Verification*, says no test holds the thresholds of „Rzucanie czaru Żar” and „Rzucanie czaru Szron”. This is not row 24; the return step should check it once the tests are final.

## Decisions over 600 binding words

None met. No binding word count changed (one number word replaced by another in D-495), and the check reports no length error.

## Searches not found or unclear

- No other place in `foundations/` or `guidelines/` states the old numbers of skills or branches. The search covered English and Polish number words and the digit forms, outside `.runs`, `node_modules`, `.the-way` and `dist`.
- D-479 and D-379 state no count of branches.

## Working copy

`.runs/worktrees/skutki-w-walce-i-czary-wpisy/.runs/foundation4/` (an edit script and the output of two searches), removed.
