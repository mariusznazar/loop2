# Fix of the finding of the review of the fix

**Status:** done

Commit `7c8290b80` on `task/kolejne-mapy-kucharza-s14`, not pushed. One file: `tests/balance/meat-stock.test.mjs`, +7 -3.

1. **One part of D-1352's new sentence had no test: fixed.** The case "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes" has two more suppliers, each to get no carcass: the same one with `archetype: MAGE`, and `DEEP` (Las — głębiej). The case's helper takes the supplier as a third argument, and the comment above the case names the new break. The `decision:` line already stood there. *Verification* stays `none`.

The Minor finding was left unfixed, as the dispatch says.

| Check | Exit code |
|---|---|
| `npm test -- tests/balance/meat-stock.test.mjs`, 10 pass | 0 |
| The same with `triedFor` taking every supplier as the cook: the case fails at line 225, the assertion on the mage | 1 |
| The same with `triedFor` taking every supplier's map as Las — wataha: the case fails at line 226, the assertion on `DEEP` | 1 |
| `foundation_check.py`, 0 errors | 0 |
| `eslint` and `prettier --check` on the file | 0 |

Each break also fails "a list with pemmican is filled whole…", because the break as I wrote it hands the altered supplier on to its runs; the reviewer's form of the break did not. `balance/stock.mjs` is restored. No other test was run.

**Other places that state what changed:** none. **Defects left uncorrected:** none met beside the Minor finding. **Working copies:** none left. **Unread material:** none. **Searches not found or unclear:** none.
