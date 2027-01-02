# Report of the return step: pomiary-po-projektach

**Status:** `done`. Nothing had to be corrected, so there is no commit; the head stays `dbb3fed6e`.

## What was compared

- The entries the change wrote or altered: D-207, D-208, D-239, D-247 and D-397, the withdrawn row of D-404 and the invariant `new-account-first-pass`, with the test, the raw outputs in `scripts/` and the code of the save and the catch-up. They match.
- The entries the task names: D-121 and D-397. D-121 gives „Sytość” with the first gathered berry, as the comment of the test says, and already names the invariant in its *Verification*.
- The invariant `catch-up-minutes`, which derives from D-247: the binding text of D-247 did not change, so it holds as it stands.
- The part map: the one test file changed falls under `tests/sim/**` of its part. No file was added, moved or removed.
- `src/` does not differ from `060e67a25`.

## Settlements and the places they went to

- Row 1: the withdrawn row of D-404, with no successor, in "Withdrawn identifiers" of `foundations/decisions.md`. The number stands in `tests/sim/new-account-first-pass.test.mjs` and in the invariant `new-account-first-pass`.

Nothing the foundation step missed:

- No source outside the product is new to the change, so no environment fact.
- No new word with a meaning of its own. The advanced account is described where D-208 uses it.
- No choice of the change binds after the merge. How the measurements were made stands in the rationales and in the request.

**Parts and their checks:** none. The change writes and alters no binding sentence of a decision, and no part lost its invariant: `new-account-first-pass` stays, held by its test, with the same number.

**Findings taken over:** none.

**Other places that state what changed:** none beyond the entries above. Searched over every tracked file but the pinned the-way, `assets` and `package-lock.json`, across line ends: `D-404`, the name of the invariant, 289, 290 of or seeds, "first pass of", "accepted number", "both accounts", "account with nothing / everything discovered", the old sizes (9.8 KB, 157 KB, 9 838, 12 402, 3 202), a number of earning loops in English and „pętli” in Polish, the seconds of a catch-up, "week of absence", "1800 minutes", "65 536" and `diagnostic(`. The other matches state something the change did not alter, such as the limit of 65 536 bytes or the half second of D-240.

**Unread material:** none.

**Searches not found or unclear:** none.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | 0 | 3 pass; "solved of 300 seeds: the new account 289, the account with everything discovered 290" |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npx prettier --check tests/sim/new-account-first-pass.test.mjs` | 0 | clean |
| `git diff --check 060e67a25 HEAD` | 0 | clean |
| `git diff --quiet 060e67a25 HEAD -- src` | 0 | nothing in `src/` changed |

Not run: the whole suite, by the rules of the computer, and CI, since nothing is pushed.

Own-work check: the requirement is that each entry touched says what the code and the measurements give. The comparison above showed no difference.

Reaches beyond the handoff: none.

Working copies: none but a list of files in `.runs/author/`, removed.
