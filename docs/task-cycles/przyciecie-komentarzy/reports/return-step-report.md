# Return step report — przyciecie-komentarzy

**Status:** done. One commit: see below (decisions.md only). Worktree clean.

## What was compared

- Rule `### Comments` (`guidelines/coding.md`): fields D-28 / `none` / Good / Bad as the task gives; text matches the template's point "Comments" and the loop2 sentence of settlement row 2; row 3 (Good and Bad of loop2) present word for word. The invariant is `none`; the rule is held by the review of each change, as the template says.
- D-82 (row 1): binding sentence, *Verification* and *Rationale* no longer speak of comments; `guidelines/testing.md` "Where the expected value comes from" keeps the separate sentence about 2 + 2 = 4. Search of the whole repository (outside `.the-way`, with `\s+` between words) for the old sentences ("carries nothing the code needs", "understood by itself", "przenosi ją do fundamentu", "komentarz bez takiej informacji") → no place left stating them as what holds today. Two places quote the old text and stay as they are: *Rejected* of D-83-area entry at `foundations/decisions.md:1201` ("the testing guidelines forbid a comment that carries information important to the code") is a rejected-ways quotation. `guidelines/testing.md:17` and `:100` state D-82 as the departure on the source-naming comment, which D-82 still holds.
- Part map: no file added or removed; `foundations/part_map.md` unchanged. Glossary, invariants, environment facts: nothing written; the change uses no word in a meaning WAY-95 gives an entry and rests on no outside source.
- Code against the entries: comments only; compiled output of every touched code file equal to base (checked in the author and fix reports).

## Corrected in this step (commit "docs: name in the tests clauses of D-411 and D-44 …")

- D-411 *Verification*, clause `tests:`: added "„Zablokuj” drawn as the destructive button", which the test with the line `decision: D-411 "„Zablokuj” is a destructive button and opens a confirmation"` holds (review Minor M-3: judged to correct).
- D-44 *Verification*, clause `tests:`: "the button of the kind `positive` drawn as that kind" now ends "and as the plain button in all else", which the „Odbierz” test holds through the line that now quotes the whole sentence of D-44.
No binding sentence changed; neither decision carries a pair of examples.

## Where each settlement went

- Row 1 (D-82 stays with sources of test expectations): sentence of D-82, written in the author step (commit 99ee3182).
- Row 2 (Loop2 adopts the template's rule with its own sentence): guidelines: coding, `### Comments`, written in 99ee3182.
- Row 3 (Good and Bad from loop2 code): guidelines: coding, same rule, 99ee3182.
No settlement missed; no choice binds after the merge that has no row; no environment fact or glossary term written.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` → 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` → 0 error, 0 warn, 136 info.
- Not run: the full gate.

## Unread material

`.the-way/elements/decisions/skill/SKILL.md` was read at the author step; the glossary and invariants files were searched (`D-82`), not read whole. `reports/review-fix-report.md` not read (the handoff gives its result).

## Searches not found or unclear

none.

## Working copies

None made in this step (`.runs/author/` already removed).
