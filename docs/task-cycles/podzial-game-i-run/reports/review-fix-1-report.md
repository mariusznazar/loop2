PASS 02271471

# Review of fix 1 — task podzial-game-i-run

Variant: the fix of a review's findings (`.the-way/task-cycle/review/SKILL.md` with `fix.md`). Range `4b01f04d..02271471`,
one commit; `git rev-parse HEAD` in the reviewed worktree gave `02271471de8baf27140a58a9755ed49350dbb49d`, the head
given. Findings file: `reports/fix-1-findings.md` (M1, M7, both Minor and within the task; M2 is named there as out of
scope and is not part of this fix). Fix report: `reports/author-fix-1-report.md`.

Counts: blocking 0; Minor 0 new; out of scope 0.

## Findings of the findings file

- **M1 — fixed.** The comment over `settleCompletion`, `src/browser/sim/game.ts:508-516`, is rewrapped with its
  words unchanged (the diff removes and adds the same text in other line breaks). Evidence: an awk run over
  `src/browser/sim/game.ts` for comment lines above 100 characters gives only lines 112, 113, 114 (`programOf`), 343
  (`send`) and 637 (`passMinutes`), each 101–103 characters and none in the comment of M1. The 144-character line is
  gone.
- **M7 — fixed.** The comment over `setProgram`, `src/browser/sim/game.ts:266-269`, now reads "It differs where its
  rule groups do, each whole and in their order — a group's identity, name, condition and rules, each rule with its
  identity, condition and action — or its counters of identities do, so a renamed group or a change of the counters
  alone resets them too; the trip plan is no part of it." Evidence: `withCopyProgram`
  (`src/browser/sim/programs.ts:414-417`) compares `[groups, nextGroupId, nextRuleId]` with `sameData`, and
  `RuleGroup` (`src/browser/sim/types.ts:132-137`) holds exactly `id`, `name`, `condition` and `rules`, `ProgramRule`
  (`:126-130`) `id`, `condition` and `action`. The comment now names the group's name, and it agrees with D-131,
  "changing a rule group".

## The fix diff

- Comments only: `git diff -U0 4b01f04d 02271471`, with every `+`/`-` line that is a doc comment line (`^[+-] \*`)
  filtered out, prints nothing (grep exit 1).
- `withCopyProgram`'s docstring (`src/browser/sim/programs.ts:400-408`) is changed the same way. My M7 named it as
  sharing the gap; it states the definition the fix altered, so changing it is what `fix.md` asks (WAY-420), not an
  addition. Its new list ("the rule groups, each whole and in order with its identity, name, condition and rules, and
  the identity counters") agrees with the code above.
- Other places that state the same definition: `git grep` for "groups and rules in order" / "groups and rules, in
  their order" finds none left. "identity counters" and "counters of identities" otherwise appear only in
  `judging-record.ts`, `programs.ts:115` and `:447`, and in tests about the content revision and judging, which are
  another definition (what counts as a change of content), not the reset of the streak.
- No new finding. Behaviour cannot change through comment lines.

## Declined to judge

- The comment lines of 101–103 characters at `src/browser/sim/game.ts:112-114`, `:343` and `:637`, and those of
  `programs.ts` the author lists: outside the fix diff and outside the findings file. Grading them would reopen what
  `fix.md` says a fix review does not reopen; none reaches the 108 characters M1 named as the file's usual reach.

## Checks run

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` | `02271471…`, as given |
| Diff | `git log` / `git diff 4b01f04d..02271471` read whole | 2 files, +14 / −11 |
| Comment-only diff | `git diff -U0 4b01f04d 02271471 \| grep -E "^[+-]" \| grep -vE "^(\+\+\+\|---)" \| grep -vE "^[+-] \*"` | 1 (nothing printed) |
| Line lengths | `awk 'length > 100 && /^ \*\|^\/\//'` over `src/browser/sim/game.ts` | 5 lines of 101–103, none in the edited comments |
| Code read | `src/browser/sim/types.ts:126-137`, `src/browser/sim/programs.ts:400-417` | as above |
| Other statements | `git grep` for the old wording and for "identity counters" / "counters of identities" | none of the old wording left |

Not run, as the dispatch gives: `npm test`, `progression`, a full Stryker run. I ran no typecheck or tests of my own
for a diff of comment lines alone; the author reports typecheck, build, ESLint, Prettier and `tests/sim` passing.

## Reaches beyond the dispatch

- `src/browser/sim/types.ts:126-137`, to check the fields the new comment names.

## Working copies

None made in this review; the directory `.runs/review-whole/` was not created again.

## Unread material

none — the findings file, the fix report and the fix diff were read whole.

## Searches not found or unclear

none
