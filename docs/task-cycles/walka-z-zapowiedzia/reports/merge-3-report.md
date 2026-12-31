# Report: merge-3

**Status:** done

**Commit:** `2d8813888` — merge of `origin/main` (`0614ae2fb`, PR 313) into `task/walka-z-zapowiedzia` (parents `512690ea2`, `0614ae2fb`). Not pushed, no rebase. `SAVED_GAME_VERSION` stays 45.

## Conflicts and resolution

| File | Resolution |
| --- | --- |
| `foundations/decisions.md` | The new entries D-1200 to D-1209 of `main` stand whole; nothing of the branch stood in the conflict. The doubled blank lines between entries that `main` holds (17) were made single, as the branch has them everywhere. |
| `src/browser/view/condition-edits.ts` | The branch had moved `newCondition` and its closed list of keys to `src/browser/sim/new-condition.ts`. The branch's side stays, and the change of `main` (the marks `thingVariable` and `numberVariable` beside `opposite`) went into `new-condition.ts`, beside the branch's `move`. |
| `tests/sim/carried-document-44.mjs` | Both sides added the same document; only the heads differed. One head names the commit `3d32afc5d` and both causes. |

The other 12 files both sides changed merged by themselves; their result was read against both sides.

One test failed because of the two sides together and is corrected: in `tests/sim/carried-versions.test.mjs` the case of `main` on the document of 44 expected the programs as they stood; they come with „Kopnij w łapę” as „Kopnij” (D-1244), as the case of 43 already said.

## Rules of the reactions inside functions with variables

The merge gives this with no change of code: the fight, the signs, the faults and the counts read the program after the values of the use are written in (`expandedProgram`), so whose turn a rule works in and what its condition reads come from the call. „Wytrzymałość” takes a number variable, as „Energia natury” does. „Przeciwnik szykuje” takes none, since `main` allows only things and numbers (D-1200).

Tests added, each seen failing by a deliberate break of the built code, then passing:

| Test | Break | Result with the break |
| --- | --- | --- |
| `fight-turns.test.mjs`, „a function acts in the character's turn and defends in the creature's, by the values of its use” | the number of the use not written in; the thing not written in | fails at both |
| `fight-turns.test.mjs`, „the sign of a rule of a function that defends reads the value of its use after the first turn” | the number not written in | fails |
| `function-variables-check.test.mjs`, „a number of „Wytrzymałość” may be a variable beside „Przeciwnik szykuje”, which takes none” | any number variable let stand on any condition | fails |
| `program-functions.test.mjs`, the case of `main` „functions with variables give on a map and in a fight the course…”, widened | the number not written in | fails |

The last case failed after the merge alone: its mage has 0.5 nature energy left when it is attacked, and a strike costs a mage 4 now. It gained a run of a craftsman, who fights with stamina, and a function that dodges at „Wytrzymałość co najmniej {variable}”, with the check that this dodge really happened.

## Decision numbers

`main` bears none of D-1240 to D-1264. Its new ones are D-1200 to D-1209. No heading stands twice.

## Checks

- `node scripts/build.mjs` in the merged state: exit 0.
- 34 test files (all that `main` changed or added, those both sides changed, and those of the condition, the fight, the signs and the faults), `node --test --test-concurrency=2` through the queue, after all edits: 761 tests, 727 pass, 34 fail, exit 1 (316 s).
- The same files at `512690ea2` (those that exist there): 611 tests, 577 pass, 34 fail, exit 1. At `0614ae2fb`: exit 0.
- **Failures added by the merge: none left.** The names that fail are the same set before and after. Before the corrections the merge added two: the case of the document of 44 and the case of `program-functions`, both above.
- The 34 failures: `saved-game-pieces` and `saved-game-spells` 28 names, `saved-game-functions` 1 (the document of 43 relabelled), all of Slice 19; `joined-program` 1, Slice 9; `rule-faults` 1, Slice 45 (one name with a nested case); `fight-turns` 2, with **no owner in the plan** (see below).
- `tests/quality/test_function_and_file_size.py`: exit 0. `tests/invariants/test_new_mechanic_entries.py`: exit 0. `tests/invariants/test_design_token_contrast.py`: exit 0.
- Prettier on the changed code and tests, ESLint on `src/browser/sim`, `src/browser/view` and the four test files edited: clean.
- `foundation_check.py`: exit 1, 127 errors, the same set as at `512690ea2` (compared without line numbers). No new finding.
- `check_instructions.py`: 0 errors, 0 warnings.
- Not run: the other test files, those of the editor that import `condition-edits.ts` among them (`program-editor`, `rule-picks`, `gear-editor`, `gone-part-edits`, `item-at-least-editor`); the rest of `tests/quality` and `tests/invariants`; the full gate; the running game in a browser.

## Places of the plan that this merge made out of date

- **No owner:** two cases of `tests/sim/fight-turns.test.mjs` fail since the fox came on Las — głębiej, before this merge too: „the signs of the rules at an attack know the announcement of the first round, in a function too” (expects a wolf) and „the counts of a map run hold the starts of a rule that defends as of one that acts” (8 rounds, not 11). Slice 45 fits, whose *Change* does not name the file.
- **Slice 26:** `rule-panel.tsx:155-245` no longer holds the pick in a field. It is `changedProgram` in `src/browser/view/rule-panel-edits.ts`, a new file its *Change* needs. There „conditionTarget” gives every condition but „Miejsce wyposażenia” and „Tu leży” to `withConditionItem`, so a pick of a move changes nothing today. „Version 45, not yet on `main`” is no longer true: the pick of a target draws the variables beside the plain cells (`rule-pick.tsx`, `ConditionPickView`), and the walk inside a function has to cover „Wytrzymałość” with a variable as its number; „Przeciwnik szykuje” takes none.
- **Slice 27:** the pieces of a sentence are now `SentencePiece` of `rule-sentence.ts`, with a field `variable`. A sentence without a variable is one piece, so the sign needs a piece of its own. `src/browser/view/variable-choice.tsx`, new, draws the same pieces and relies on a sentence being parted at the marks of variables alone; it has to be covered and tested. New places: `rule-row.tsx` `SentenceParts` 189, `RuleFrame` 519, `GroupHeader` 769; `condition-field.tsx` `rowPieces` 659, `ConditionRow` 675.
- **Slice 43:** `rule-row.tsx`: what a row is given 332, `RuleSide` 433, `RuleFrame` 519, `RuleRow` 669. The rows of a function now show values and names of variables, so the caption is walked beside them at 360 px.
- **Slices 16 and 29:** `chronicle-entries.ts` and `end-window-lines.ts` now fill the rules of a function with the values of the use before they name them; new lines on a defending rule of a function have to go through the same filling.
- **Slices 16, 18 and 36, ranges of `types.ts`:** the record of a fight stands at 369-545, `CombatExchange` at 505. **Slice 18:** the version stays at `saved-game.ts:137`, the reader of a round at about 1165-1450 (`CREATURE_ACTIONS` 1196, `exchange` 1304).
- **Slices 18 and 19:** the raise is from 45 to 46, so „where 45 is not on `main`” falls away. `tests/sim/saved-game-dish.test.mjs` writes the current version as a number (45 now) and stands in the *Change* of neither. In `saved-game-functions.test.mjs` the places of the relabelled document of 43 are lines 135 and 371.
- **Slice 20:** the step on 45 applies. The full document of 45 is `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `0614ae2fb`; it holds „Kopnij w łapę”, which the branch's fixture does not. `tests/sim/carried-fields-44.test.mjs` exists and passes. No exception for 45 is needed. The new cases have to carry a function with variables whose rules hold „Kopnij w łapę”. Ranges: the words of a gone part `carried-programs.ts:253-315`, D-547 at `decisions.md:10298`.
- **Slice 21:** the report of the carrying is at `carried-save.ts:121-160`.
- **Step 3 of the orchestrator** (this merge) is made ahead of Slice 31.
- Ranges of `foundations/decisions.md` in *Read* are off against the plan as it stands, by the branch's own entries and by this merge: D-206 is still at 4124, D-140 at 7903, D-771 at 8253, D-1241 at 8316, D-193 at 8630, D-547 at 10298, D-833 at 15650, D-791 at 16664, the withdrawn identifiers at 17279. Find an entry by its number.

## Other places that state what changed

Searched: `kickPaw` and `pawKick` over `src`, `tests`, `guidelines`, `foundations`; `new-condition`, `DOCUMENT_OF_44`, `conditionTarget`; the version 45 in tests. The merge added no use of the removed action outside the older documents. Named only: the places of the plan above.

## Choices

- `main`'s test was widened with a craftsman, instead of another seed: none of the six seeds tried on Las — głębiej gave the mage a blow of a function. Cost if wrong: one more course in a slow test (about 4 s in all).
- The blank lines of `decisions.md` were made single, a difference from `main` without a change of words.
- The tests were seen failing by a break of the built files in `dist/`, restored each time and built anew before the last run.

## Working copies

In `.runs/merge-3/`: worktrees `before` (`512690ea2`, with a clone of the-way in its `.the-way`) and `main` (`0614ae2fb`), each with a junction `node_modules` to that of the task worktree; logs and one script. Junctions removed first, then the worktrees with `git worktree remove --force` and `git worktree prune`, then the directory. The task worktree's `node_modules` is intact. A probe written into `tests/sim/zz-probe.mjs` was removed before the commit.

## Reach beyond the dispatch

`merge-2-report.md` (the form); the slices 16 to 48 of the plan by search and Slices 18, 19, 20, 21, 26, 27, 30, 33 and 43 read, to find what went out of date.

**Unread material:** the task document; the plan outside the parts named above; `guidelines/testing.md` to the section on test files in the gate, and it and `guidelines/coding.md` were read after the tests were written, not before; the tests were then compared with them and need no change. `coding-saved-game.md` to its first 150 lines; `coding-simulation-module.md`, `coding-browser-module.md` and `styleguide-browser-view.md` only in what the merge changed.

**Searches not found or unclear:** the handoff names the programs' editing and the chronicle as likely conflicts; neither conflicted.
