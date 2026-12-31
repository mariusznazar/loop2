# Fix report: porzadek-po-walce, Minor findings of the review of the whole change

**Status:** done

**Commit:** `625df2036` on `task/porzadek-po-walce`, fix range `558ce62c2..625df2036`, not pushed, tree clean.

| File | + | - |
|---|---|---|
| foundations/decisions.md | 1 | 1 |
| tests/sim/data.test.mjs | 11 | 0 |

## Findings

1. **Fixed.** In D-213 *Verification*, "the agreement of fields of one document" is removed from the list of what no invariant and no test checks. Test lines `decision:` of saved-game-fight.test.mjs quote both sentences on agreement, so by the template the part is checked. No binding sentence, example pair or test line changed. The entry keeps the mark `the cycle's` with the meaning sentences of the author report.
2. **Fixed.** New test in tests/sim/data.test.mjs, "a creature strikes back only at actions it defends against": every action of `strikesBackAt` stands in the creature's `against`. Shown failing with the bear set to `against: ["strike"]`, `strikesBackAt: ["kick"]` (`bear: kick`), then the data restored. The type is left as it is, as the finding asks for the check.

## Checks

- With the data broken: `npm run build` exit 0; `node --test --test-name-pattern="strikes back only at actions" tests/sim/data.test.mjs` exit 1, 1 test, 1 fail.
- `npm run build` exit 0 (data restored).
- `node --test tests/sim/data.test.mjs` exit 0, 92 of 92.
- `npx eslint tests/sim/data.test.mjs` exit 0.
- `npx prettier --check tests/sim/data.test.mjs` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` exit 0, 0 error, 0 warn.
- Not run: the other tests (no product code changed), `tests/quality`, `tests/invariants`, `npm test` (CI).

## Other places that state what changed

- Searched tracked files outside `.the-way` for "agreement of fields of one", "zgodność pól" and `strikesBackAt`. `guidelines/coding-saved-game.md` (line 110, the agreements that read no game data) says nothing about what is unchecked and stays true; the reaction agreement stands in its own paragraph there. `foundations/decisions.md` *Rationale* stays true. Nothing else to change.
- Repeats: none, the new test repeats no code.

**Defects left uncorrected:** none

**Walk:** none, the fix changes a test and a *Verification* field only.

**Working copies:** `.runs/author/` under the worktree held one backup of creatures.ts; removed.

**Unread material:** none

**Searches not found or unclear:** none
