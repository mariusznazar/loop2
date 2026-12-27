PASS 8ba5ba8356c85428666530124b14fce26495837f

# Review of the fix of the Minor findings — loop2: brakujące warunki reguł

Range `9c5350609673dfc54c8cd67d78662b1ad99d9a37..8ba5ba8356c85428666530124b14fce26495837f`, five commits, 22 files. All fifteen findings are fixed; the author contested none. The fix brings no new finding.

## The findings of the file

- **M1 — fixed.** `tests/sim/condition-contradictions.test.mjs:232-236` adds a program with „Zapas poniżej 8” beside a gathering. With `&& isOpposite(condition)` taken out of `src/browser/sim/rule-faults.ts:251` in a copy, that test fails (33 pass, 1 fail); on the head all 34 pass.
- **M2 — fixed.** The `itemAtLeast` filters and their comments are gone from `item-at-least-editor`, `program-editor` and `rule-picks`; the three files pass.
- **M3 — fixed.** The *Verification* of D-376 now names as unchecked only the number field and the first number in the program editor for „Wolne miejsca w plecaku” and „Czas do możliwej napaści”. The first numbers of the other kinds are checked in `tests/view/program-editor.test.mjs:178-187`. The entry is on the careful side for „Czas do możliwej napaści”: `tests/view/condition-edits.test.mjs:534-551` does check its first number, 40. This is a remark on wording, not a finding: it asks an agent to look at one thing a test also holds.
- **M4 — fixed.** D-151 says „outside combat in both its directions”.
- **M5 — fixed.** D-376 opens with the two directions, and the second telling of „mam co najmniej N sztuk” is gone. What that paragraph bound is held by the first one. The `decision:` lines that quoted it now quote the first paragraph, and the assertions under them are unchanged.
- **M6 — fixed.** The rejected alternative no longer states a first number that does not hold.
- **M7 — fixed.** `guidelines/coding-saved-game.md:93` names `opposite` among the keys a document may leave out, with its one value `true`.
- **M8 — fixed.** `carried-programs.ts` keeps `namedOpposite` for the name alone. The value `opposite` that goes to the check is as before, so a value that is no direction is still refused and becomes a gone part, now „Zapas co najmniej 8 szt. · Patyk”. The changed expectation in `tests/sim/carried-programs.test.mjs:201` is the behaviour the finding asked for.
- **M9 — fixed.** `balance/describe.mjs` imports `directionPiece` from the simulation. Its own copy is gone.
- **M10 — fixed.** `rule-sentence.ts` and `rule-pick.tsx` call `isOpposite`. The only other tests of `opposite` are in `former-names-lookup.ts:83`, which reads a row of former names, and `describe.mjs:72`, which reads a plain object.
- **M11 — fixed.** The type check of the keys in `condition-edits.ts:45-54` works: with one key taken out of its list in a copy, the type check fails there (`condition-edits.ts(48,6): error TS1360`).
- **M12 — fixed.** `carried-decisions.test.mjs` compares the whole list of known conditions, in all three cases.
- **M13 — fixed.** The four tests use today's names.
- **M14 — fixed.** The description of „Wolne miejsca w plecaku” is one sentence, in the data and in `free-places.test.mjs`; `descriptions.test.mjs` passes. A search for the old text in `src`, `tests`, `foundations`, `guidelines`, `.claude/skills` and `balance` finds nothing.
- **M15 — fixed.** The trailing space in D-121 is gone.

## New findings in the fix

Critical: none. Important: none. Minor: none.

## Out of scope

None.

## Declined to judge

None.

## Checks

On the reviewed worktree:

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings, 146 notes.

In a copy of the head, through the shared queue unless said otherwise:

- `npm ci` — exit 0.
- `npm run typecheck` — exit 0.
- `npm test -- <file>`, one file at a time, each exit 0 with no skipped test: `tests/sim/` `condition-contradictions` (34), `carried-programs` (23), `carried-decisions` (9), `item-at-least` (7), `free-places` (8), `element-words` (15), `descriptions` (2); `tests/view/` `condition-lines` (11), `condition-direction-switch` (5), `item-at-least-editor` (9), `program-editor` (61), `rule-picks` (15), `condition-edits` (23); `tests/balance/cli` (36).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests.
- `npx eslint` on the four changed source files with logic and `balance/describe.mjs` — exit 0; run outside the queue.
- Change of `rule-faults.ts:251` against M1 — exit 1, as it should.
- Change of the key list in `condition-edits.ts` against M11 — exit 1, as it should. An earlier try, a further key added to a condition in `types.ts`, also failed the type check, but in `program-check.ts` only, so it said nothing of this guard.

Not run:

- The full gate: the limits of the session leave it to CI on the pull request.
- Changed test files `carried-versions`, `completed-understanding`, `former-names` and `extraction-pick`: the fix changed only a title, a comment or a quotation in them.
- `tests/quality/test_guideline_tables.py` and the format check: left to CI.
- A browser: the fix changes one description and no layout.

No command took more than 15 minutes.

## Reaches beyond the dispatch

The working copy stood in `.runs/review-fix/`, while the handoff allows only `.runs/review-whole/`. This was my mistake. The directory lay inside the same worktree, in the ignored `.runs/`, and nothing else was written there.

## Working copies

One, `.runs/review-fix/head`, a detached worktree of the head. Both trial changes were made in it. It was removed with `git worktree remove --force` and `git worktree prune`, and the directory `.runs/review-fix` was deleted. The reviewed worktree is clean, on the same head.

## Unread material

The long `decision:` quotation lines of the test diff were read cut at 330 characters. That each quotes its entry rests on the two checks above, not on my reading.

## Searches not found or unclear

None.
