PASS 562d7c7dc2669803f8646e44a6dd4122714530b8

# Review of the fix — przyciecie-komentarzy

Range `e367c94c..562d7c7d`, one commit by the author. `git rev-parse HEAD` in the reviewed worktree is
`562d7c7dc2669803f8646e44a6dd4122714530b8`, the head given. The findings come from my review of the
whole change (`reports/review-whole-report.md`): I-1, I-2, M-1..M-4. Method: `review-change`, fix
variant (`.the-way/task-cycle/review/fix.md`). Fix diff: `.runs/review-whole/fix.diff`.

## Findings of the findings file

- **I-1 — fixed.** All six reasons are back, word for word or shortened without losing the because
  clause:
  1. `game.ts` `advanceMinutes`: "…, as a saved document holding a death unsettled is refused at the
     load (D-221)".
  2. `saved-game.ts` `neverPicked`: "its end adds to the campfire there, one that burns no more
     included (D-69, D-71), so it would light there what nothing else could".
  3. `saved-game.ts` `resurrectionUsed` (comment inside the function): "From one, as the death spent
     one, up to the data's count: …", as on the base.
  4. `saved-game.ts` `lostGeneration`: "from 2 up, as such a death leaves".
  5. `game-view.ts` `createGameView`: "which the times to the next resurrection need and the state
     never holds".
  6. `maps-screen.tsx` `useVerticalPlace`: "The screen entered from another screen opens at the top,
     since it begins with no place kept."
- **I-2 — fixed.** Each of the five sentences now agrees with the code:
  1. `restart` and `end` carry the qualifier "A run ended before its completion and a death". `end`
     adds "at a completion the gear and the bring list went already", which is true: `advanceMinutes`
     deposits and calls `teamAtRunEnd` at the completion, and `teamAtRunStop` changes nothing for an
     ended run.
  2. `teamAfterDeath` now reads "the uses and the character stay as they are" and "taken where no use
     is left at `nowMs`, a character with no practice included". This matches the code, where
     `geared` comes before `hasNoPractice`.
  3. `advanceMinutes` adds "where the copy holds no rule with the action "Eksploruj"", which matches
     `!holdsRuleWith(copy.program, "explore")`.
  4. `loadSavedGame` gives the order `shape` (no whole `version`), then `version`, `archetype`,
     `shape`. This matches lines 2013–2016 of the code and the rule "Odmowa zamiast wyjątku" in
     `guidelines/coding-saved-game.md`.
- **M-1 — fixed.** `startRun` (`game.ts:313-319`) is now two sentences. It names both marks (practice,
  D-489, and a use of the resurrection, D-190). It gives D-214's reason: the run stays judged so to
  its end, on the screen after it and after a load, and a restart after the first completion pays no
  practice.
- **M-2 — fixed.** `nowAndNext` now says "so that the row does not betray an attack, a discovery or an
  end before it comes (D-335, …)", which is D-335's reason.
- **M-3 — fixed in the test; one part remains (Minor, blocks nothing).** The `decision: D-411` line at
  `tests/view/accounts-screen.test.mjs:351` now quotes only "„Zablokuj” is a destructive button and
  opens a confirmation", which the test holds, and `foundation_check.py` accepts it. The side note of
  M-3 still stands: the `tests:` clause in D-411's *Verification* does not name the destructive button.
  No script reads that clause, and the fix left the foundation untouched.
- **M-4 — fixed.** `account-policy.ts:16-17` reads "The limits of account messages (D-105), counted for
  the account, whose address never changes (D-159, D-161)." `:24` reads "A link lives from the moment
  it is recorded (D-155)." Neither copies the numbers of the constants any more, and the because clause
  stays.

## The places the author also restored

I checked each against the code or the base text:

- `saved-game.ts`:
  - `resurrectionUses`: "none with none spent, and one with some spent" matches
    `(nextValue === null) !== (spent === 0)`.
  - `piece`: "from 0".
  - `agreeCountsWithPieces` and `agreeGearWithPieces`: the base contract, the same in other words.
  - `wear`: "every such weapon present and no other item".
  - `wrap`: "from 1 up to"; "which a character that did not buy it has none of".
- `game.ts` `settleCompletion`: "returns one use … where one is spent, and leaves a full stock as it
  is" matches `renewed = spent > 0`.
- `types.ts` `DeathSettlement`: "(from 1 up to the data's count)" matches `integer(read.usesSpent, 1)`
  and the bound in `saved-game.ts`.
- `program-editor.ts` `actionPriceText`: "branches of a skill the map suppresses left out (D-120)" is
  the base's own qualifier, shortened.
- `balance/engine.mjs` `makeState`: the defaults sentence matches the base.
- `database.ts` `resetPassword`: "returns the account's address" matches
  `ResetOutcome = { outcome: "reset"; accountId; email }`.

None of them adds a history of changes, a pointer to a task document, or a decision number in place
of a reason. I found no new Critical or Important finding in the fix diff, and no new Minor one.

## Checks run

- Code compared token by token with the base: `.runs/review-whole/tokens.mjs` on a fresh worktree of
  `90de073b` against the head `562d7c7d` → 0 differences in 13 files: the 11 code files and both test
  files (`.runs/review-whole/tokens-result-fix.txt`). The script's positive control (one changed
  operator is found) was run in the review of the whole change. `src/browser/styles.css` is not in the
  fix diff.
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors"
  (`.runs/review-whole/fix-fc.txt`).
- `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 136 info"
  (`.runs/review-whole/fix-ci.txt`).
- `npx prettier --check` on the 10 files of the fix → exit 0.
- Not run: `npm test` (the cycle's own run). The focused test run and ESLint were also not run,
  because no code token changed.
- No command ran longer than 15 minutes.

## Declined to judge

- The wording of "the character stay as they are" in `teamAfterDeath`. The next sentence says the gear
  is taken from a character with no practice too, so "the character" reads as its practice, ranks and
  generation. I did not raise it.

## Reaches beyond the dispatch

- `game.ts` `settleCompletion`, `saved-game.ts` `resurrectionUses`, the type `ResetOutcome` in
  `database.ts`: the code that the restored comments describe.

## Working copies

- `.runs/review-whole/base`, a worktree of `90de073b` for the token comparison, is removed; `git
  worktree list` holds no entry for it.
- What remains is evidence: `.runs/review-whole/`
  (`fix.diff`, `tokens-result-fix.txt`, `fix-fc.txt`, `fix-ci.txt`, and the files of the earlier
  review). This directory lies under the ignored `.runs/`, and `git status` is clean.

## Unread material

- The fix report and the findings were read whole.
- `reports/review-whole-findings.md` was not opened. I checked the findings against my own report,
  which the findings file was cut from.
- In the files of the fix I read the whole changed blocks and the code they describe, not the rest of
  the files. The rest was read in the review of the whole change and has not changed since.
- Foundation: D-221, D-183, D-214 and D-335 were read whole in the earlier review. Nothing new was
  selected.

## Searches not found or unclear

none
