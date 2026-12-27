PASS 73e3caa58000525ec9c35ca6f8dd67bfdec1b5cf

Review of slice 10, range `f7f3a73d..73e3caa5` (one commit, eight files, all in the slice's *Change*). `git rev-parse HEAD` is the head given.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

What was compared with the slice's *Goal* and task points 1 and 4, and holds: name, group, no target, no unit, both direction words, range 0 to 50 step 1 start 1, the description word for word, `revealedBy` `backpackFull`; the reading by `backpackRoom` in `kindHolds`; the program check in both directions; lowest value 0 in `LOWEST_READ`; save version still 34; the register and the closed list; the comments with old names in `types.ts`, `rule-conditions.ts` and `program-check.ts`. The new kind follows „Zapas” because the pick's sort (`src/browser/view/rule-picks.ts:172`) keeps the data's order on a tie, as `ConditionDef.place` documents.

Trust boundary, `src/browser/sim/program-check.ts`: null, array, object, text, boolean, BigInt, NaN, Infinity, a missing number and an object that refuses to become text are refused by the edit check and by the stored check. The edit also refuses -1, 0.5 and 1e308; the stored reading keeps them as they stand, as D-376 and D-213 give. Extra keys and an own `__proto__` do not reach the built condition. `opposite` takes `true` alone. A loaded save with the condition in either direction comes back unchanged; one with an extra key, a text for the number or no number is refused as `shape`. Probe: `reports/review-slice-10-probe.mjs`.

Tests: no assertion got weaker; the two changed files only gained the new kind. No code of the product is written for a test's input. The first run after the author's removal of two comment lines from `free-places.test.mjs` is mine, and passes. No changed invariant test other than `program-closed-lists.test.mjs` (`program-closed-lists`) and `former-names.test.mjs` (`former-identifiers`), both widened.

The author's own-work check fits: its requirement (the first full backpack brings the condition with „Wyrzuć”) has no code of its own, and the case goes red when `revealedBy` changes (mutant below). The walk's judgment that the change alters visible behaviour is right, its cases follow from the task, and each unchecked case has a reason. No screenshot in the range.

## Declined to judge

- `fulfillable` and `implies` of `rule-conditions.ts` do not read `opposite`, so „Wolne miejsca w plecaku co najmniej 0”, which always holds, is read as a condition no value fulfils (the probe prints `alternatives atLeast 0 => []`), and by reading the code a „co najmniej” is compared in the wrong direction for „covered”. It affects every kind with a number since the second direction came in; the plan gives it to Slice 12. The new kind must be among that slice's cases.
- `REVERSIBLE` of `tests/sim/condition-direction-check.test.mjs` lacks the kind: Slice 25.
- The *Verification* of D-376 and D-121 says no test checks „Wolne miejsca w plecaku” or its coming with the first full backpack. That stopped being true with this slice; the return step should correct it.
- The description holds the number 1, which D-487 could be read to bar as also the row's `defaultValue`. The task asks for this sentence and D-376 relies on it; the 1 there is the threshold of a full backpack, true whatever the starting number.
- `itemAtLeast` shares `place: 2`: allowed by the documented tie, and that kind goes when it joins „Zapas”.
- Old names of conditions in comments of `rule-faults.ts`, `gear-places.ts`, `element-words.ts`, `condition-edits.ts`, `program-editor.ts`, `rule-picks.ts` and `rule-sentence.ts:104`: outside the slice's three named places. The author's list lacks the last one.
- Failing tests of files the *Goal* leaves to Slices 19 to 21, and those the author measured as failing on the base (`condition-tree`, `joined-program` among them, which the *Goal* does not name): not run by me.

## Checks run

Through `heavy.py`, one after another:

- `npm run typecheck` — exit 0.
- `npm test -- tests/sim/free-places.test.mjs` — exit 0, 8 of 8.
- `npm test -- tests/sim/former-names.test.mjs` — exit 0, 17 of 17.
- `npm test -- tests/sim/program-closed-lists.test.mjs` — exit 0, 5 of 5.
- `npm test -- tests/sim/descriptions.test.mjs` — exit 0, 2 of 2.
- `npm test -- tests/sim/simulation-inputs.test.mjs` — exit 0, 2 of 2.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0.

Others:

- `node .runs/task-cycles/brakujace-warunki-regul/reports/review-slice-10-probe.mjs` — exit 0, results above.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1; no line of its output names a test file of this slice. I did not compare it with the base; the author reports the same output there.
- Five hand-made faults, each alone in a copy of the build, against `free-places.test.mjs`; every one makes it fail: `<` to `<=` (3 fail), the cap without the thing on the back (1), free places allowed below 0 (1), `LOWEST_READ` null (1), revealed by the first exploration (2).

Not run: the walk in the browser — I judged the author's report of it and did not repeat it, so the look of the condition on both layouts rests on that report; „co najmniej” of this kind in a browser is unchecked by anyone, no switch being on the screen yet. StrykerJS belongs to the review of the whole change. The full suite is CI's.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/revealing-events.ts` and `newlyRevealed` of `understanding.ts`: how `backpackFull` brings a condition, also where „Wyrzuć” is known already (each list is filtered on its own).
- `src/browser/view/rule-picks.ts:172` and `rule-sentence.ts`: the order on a tie, and a number with no unit.
- `tests/sim/condition-direction-check.test.mjs`, its first 60 lines: how a saved document is built.
- Search over `src`, `tests`, `balance`, `scripts`, `.claude` for `opponentHealthBelow`, `backpackFull` and the old names: other lists of kinds.

## Working copies

- `.runs/review-slice-10/` (check log, probe, a copy of `dist` and `tests/sim` for the faults) — removed. No worktree was made.

## Unread material

The passages of `.claude/skills/loop2-play/SKILL.md` that *Read* names: not read, since I made no walk. The rest was read whole.

## Searches not found or unclear

none
