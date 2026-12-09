# Author report — the fix of the Minor findings M1–M3

**Status:** done

## Files and commits

Commit `b20bcb65` on `task/program-w-przejsciu-bez-kopii`, on top of `78f2e831`. Not pushed, no request.

| File | + | − |
|---|---|---|
| `src/browser/view/program-panel.tsx` | 8 | 5 |
| `tests/view/program-panel.test.mjs` | 16 | 0 |
| `tests/view/run-screen.test.mjs` | 10 | 2 |

No foundation entry changed (see M1 and "Other places").

## Findings

### M1 — fixed

`showProgram` of a panel in mode `run` now goes through `asPlayed`: the program the character plays is shown as the copy, never as a saved program, so the interface keeps D-166's sentence. Its doc comment says so. The D-336 case („while the program panel shows a saved program a click on Teraz scrolls nothing”) now builds a game of two saved programs (program 2 is a copy of program 1 with the same rule numbers, so its rows still carry the numbers of the copy's) and calls `showProgram(2)`, a state a pick can reach.

- Way chosen: `asPlayed` in `showProgram`. Rejected: only a comment that `showProgram` serves Programy alone — the interface would still contradict D-166 for any later caller. Cost if wrong: one line.
- Test first: new case „showProgram of the panel of a map run shows the program the character plays as the copy, and another program as a saved one” (`tests/view/program-panel.test.mjs`), carrying the line `decision:` of D-166's sentence. Run before the code: `node --test --test-name-pattern="showProgram of the panel" tests/view/program-panel.test.mjs` — exit 1, failing on `expected ["Program 2"], got []` (the panel showed program 2 as a saved program). After the code: passes. A first version of it asserted `list.value`, which a select gives as its first option for a value it does not offer, so it passed for the wrong reason; the case reads `copyTexts` and the target of an edit instead.
- Break each test catches: the new case fails if `showProgram` stops going through `asPlayed` (a bug against D-166). The D-336 case: with the guard `shown.kind !== "copy"` removed from `scrollToRule` (mutation made in `program-panel.tsx`, built) the case fails — exit 1, 0 pass, 1 fail — and passes with it restored; its two preconditions (rows drawn, the copy not shown) hold on the second program.

### M2 — fixed

Dropped the condition `run.copy.programId !== shown.programId` from `canSwitchTo`. Its comment now says the saved program shown there is never the one the copy belongs to, because the panel shows that one as the copy (`asPlayed`, D-166, D-174). With M1 fixed, every path that sets what the panel shows (`nextShown`, a pick of the list's options, `showProgram`) goes through `asPlayed` or offers no such value, so the dropped condition could not be false. D-174's sentences stay true as they stand („a saved program other than the program the copy belongs to”). Rejected: keeping it with a comment — a line no test can fail that repeats what `asPlayed` already guarantees in three places. Cost if wrong: if a later path shows the played program as saved, „Przełącz postać na ten program” would stand beside it; the new `showProgram` case and the cases of `nextShown` guard the paths that exist.

### M3 — contested, left uncorrected

The mark „ — niezapisane zmiany” is the format the task gives (*To do* 1), and the task is not mine to widen. Every way to separate a program the player named „Las — niezapisane zmiany” from the played „Las” with unsaved changes changes that format or D-169's naming rule: refusing the name changes D-169 and the name rule of `simulation`, a second mark or a different mark changes the text *To do* 1 quotes. None stays within the task's text. Evidence: the two positions are told apart by place (the top position is always the played program, the player's own name stands below), as the reviewer says; the first author's report lists the same as a side observation. Goes to the request's list of Minor findings.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-name-pattern="showProgram of the panel" tests/view/program-panel.test.mjs`, before the code | 1 (the assertion above) |
| `node --test tests/view/program-panel.test.mjs tests/view/run-screen.test.mjs tests/view/account-screen.test.mjs tests/view/rule-signs.test.mjs tests/view/end-question.test.mjs` | 0 — 248 of 248 |
| `node --test "tests/view/*.test.mjs"` | 0 — 2240 of 2240 |
| `npx eslint` and `npx prettier --check` on the three changed files | 0, 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 — nothing over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 0 — 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 errors, 0 warnings |

Not run: the full `npm test` (handoff: the full gate starts only on the signal of the human's advisor; CI on the request is the gate); `tests/sim`, since no file of `simulation` changed. No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet by the fix: D-166's „the panel of that screen shows it as the copy alone, never as the saved program”, for the one path the first change left open. Check: the new `showProgram` case (copy shown after the number of the played program, an edit going to `editCopy`, and program 1 still shown as saved). Showed: passes only with the fix. The behaviour a user sees is untouched (no product code calls `showProgram` in mode `run`), so no walk was made (the fix reports none).

## Choices

Named under M1 and M2. The test file `run-screen.test.mjs` builds the second program in the case itself, as a plain copy of program 1 under a new id and name, since `createProgram` makes an empty program with no rule rows.

## Reaches beyond the dispatch

`foundations/decisions.md` D-166 and D-174 *Verification* and *Rationale*, whole; D-384 first paragraph — to see whether a sentence states what `showProgram` or `canSwitchTo` did. None does.

## Working copies

None made.

## Other places that state what changed

Searched the tracked files outside `.the-way`, across line breaks, for `showProgram` and `canSwitchTo`, and for the sentence of `canSwitchTo` („other than the one the copy belongs to”) in `foundations/` and `src/`. Found `showProgram` in `src/browser/view/programs-entry.ts:111` (the Programy caller, unchanged in meaning), the module comment at `program-panel.tsx:5`, the comment at `program-panel.tsx:907` („a pick on the list and `showProgram` change it”, still true) and the type's doc comment (changed). The decisions say nothing of `showProgram`; D-174's sentences hold as written. Changed: the doc comment of `showProgram` and the comment of `canSwitchTo`. Nothing else.

## Defects left uncorrected

- M3 above (the mark of the format of *To do* 1 can read like a name the player typed), contested, for the request's list.
- None other met.

## Unread material

none

## Searches not found or unclear

none
