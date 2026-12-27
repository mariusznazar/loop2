FAIL b99fa2c3474e9d91c210e83101ff5c7078aad738

Review of the whole change, range `7f5d665880ca9d8818600aa72b07c5dc7f5e9719..b99fa2c3474e9d91c210e83101ff5c7078aad738`. I found no defect in the running code. Both blocking findings are binding sentences written by this change that no test holds: I broke each in the built code and all 4243 tests of `tests/view/` stayed green.

## Findings

### Critical

None.

### Important

**1. No test holds that a change of a copied group leaves the original as it is (D-987).**
- Place: `foundations/decisions.md:11640`, "a later change of one leaves the other as it is", with *Verification* `none`; `tests/view/program-copy.test.mjs:202` cites the sentence but checks only the counts „Wykonano”; the comment at line 127 of that file says the test catches "a copy reached by an edit of the original", but the test only deletes the copied rule and compares ids.
- What is wrong: after a copy, no test edits either side and reads the other. The task names this as a requirement („Zmiana kopii nie zmienia oryginału”), and neither an invariant, a test nor *Verification* mentions it (WAY-419).
- Why it matters: the copy exists to be changed. If an edit reached the original too, the player would lose rules already written, and the tests would pass.
- Evidence: mutation M4 (`review-whole-mutations-m4.py`) makes an edit of a group's rules in `replaceRules` of `condition-edits.js` reach every group with equal rules. `tests/view/`: 4243 of 4243 pass. My probe "a change of a copied group's rule leaves the original" (`review-whole-probe.test.mjs`) passes on the head and fails on M4, so the code is right today and only the check is missing.
- Extent: for a single rule the gap is smaller. M1, an edit that reaches every rule with equal content, fails 3 existing tests, though none of them copies a rule.

**2. No test holds two parts of the new last sentence of D-306: "the one held included" and "even after another was picked".**
- Place: `foundations/decisions.md`, D-306, last binding paragraph; code in `after()` of `src/browser/view/action-suggestion.ts:175-181`; the citing test is "an action the player picks starts from the thing of the condition…" in `tests/view/action-suggestion.test.mjs`.
- What is wrong: the tests never click the action the rule already holds while its thing differs from the condition's, and never pick another thing in step „2” and then click an action. The *Verification* of D-306 does not name these parts as unchecked (WAY-419).
- Why it matters: this is what the entry's rationale gives as the reason for the rule, that a wrong click costs no more than the click on the right action. A later simplification of `after()` can remove it unseen.
- Evidence: M2 (a click on the held action does not start from the condition's thing) and M3 (picking another thing forgets the condition's thing), both in `review-whole-mutations.py`, each leave 4243 of 4243 tests of `tests/view/` passing. The probe "held action starts from the condition's thing; and after another thing was picked" passes on the head and fails on both. As a control, "suggestions never end" fails 2 tests.

### Minor

**3.** `src/browser/sim/programs.ts`, comment above `freeName` (about line 218): the added words leave one line far longer than its neighbours. Prettier does not wrap comments, so nothing reports it. The same holds for one line of `.claude/skills/loop2-play/SKILL.md` (line 17, 169 characters) and its copy in `.agents/skills/`. Style only.

## Declined to judge

- The older error named in the author's report: an edit of the copy of a map run throws when the copy holds a rule naming a resource the map lacks. The code (`program-check.ts`, `setProgram`) is unchanged here, I did not reproduce it, and it is outside the task. It limits copying too, since copying is such an edit; the new browser test works around it with `runExploring`.
- Whether the hint about unsaved changes covering the list after the first copied group bothers a player: a judgement on the look, not checked in a browser.

## Parts neither checked nor named

- D-987, "a later change of one leaves the other as it is", for a rule group (finding 1).
- D-306, "the one held included" and "even after another was picked" (finding 2).
- D-988, a "moved" rule takes no suggestion: no test moves a rule. I raise no finding, because a move is done on the list, where the editing is closed, so a moved rule is always a rule opened again, which a test holds.

## Checks the product gives this review

- StrykerJS on what the change alters in `simulation` (D-94, `guidelines/testing.md`, "Mutation testing"): run on `src/browser/sim/numbered-group.ts` whole, `programs.ts:68-75` and `understanding.ts:860-879`. 31 mutants, 31 killed, 0 survived, 0 without coverage.
- Left out of that run: `data/actions.ts` and `data/conditions.ts`, which I took as data. `conditions.ts` also gains one small helper, `opens`, that builds rows; its output is pinned as literals in `tests/sim/data.test.mjs`. In `programs.ts` near `freeName` only a comment changed.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 150 info |
| `.the-way` at the pinned commit | matches |
| `python -B .the-way/task-cycle/change_file_sizes.py` on the range | ran; 64 files, 57487 to 58874 lines |
| `npm run build` in the working copy | ran, `dist/` built and used by the tests below; I read its output, not its exit code |
| 538 tests of the touched areas of `tests/view/` and `tests/sim/` | 538 pass |
| every `tests/view/*.test.mjs` | 4243 pass, exit 0 |
| mutations M1 to M4 and one control on `tests/view/` | M1 and the control caught; M2, M3, M4 survive |
| my probe on the head and on M2, M3, M4 | passes on the head, fails on each |
| `tests/browser/screen-acts.test.mjs`, one headless browser | 6 pass, exit 0 |
| `tests/quality/test_function_and_file_size.py`, through the queue | 2 tests OK, exit 0 |
| Prettier on the changed TypeScript, JavaScript and CSS files | clean |
| ESLint on the changed TypeScript and JavaScript files | exit 0 |
| StrykerJS | exit 0, 31 of 31 killed |

Not run: the full gate (`npm test`), which the handoff leaves to CI; with it the rest of `tests/quality`, `tests/invariants`, `tests/balance`, the server tests, and the other files of `tests/browser/`. The tests of `tests/sim/` outside the 538 ran only as StrykerJS's initial run (209 test files, as it counts them), which passed. I did not look at the changed screens in a browser by eye, and no real phone was used.

## Commands over 15 minutes

StrykerJS: 15 min 58 s, of which 13 min 10 s was its initial test run. That run goes one test file after another; the mutants then ran in 4 processes. My mutation runs on `tests/view/` stood beside it on the same computer and will have slowed it.

## Reaches beyond the dispatch

- `the author's private rules for writing scripts` and `git.md`: read because the user's instructions require it before writing a script and before git work.
- One scratch file with an extract of the diff was written by mistake to the session scratch directory, `a file in the session's scratch directory`, outside the directory the handoff allows. Deleted.

## Working copies

One worktree at the reviewed commit, `.runs/review-whole/head`, with `node_modules` as a junction to that of the reviewed worktree. The mutations changed only its `dist/`. The junction was removed first, then the worktree with `git worktree remove --force` and `git worktree prune`, then the directory `.runs/review-whole`. The reviewed worktree is clean and its `node_modules` whole.

Kept beside this report: `review-whole-probe.test.mjs` (to run it, copy it to `tests/view/` of a working copy, build, `node --test`), `review-whole-mutations.py` (M1 to M3 and the control) and `review-whole-mutations-m4.py` (M4). The scripts run from the root of a built working copy; the second reads the first at `../mut/run.py`.

## Unread material

Of the decision index (82 decisions listed in full, 426 by heading) I opened 13 decisions whole in the log, rationale included: D-91, D-123, D-124, D-167, D-169, D-288, D-290, D-296, D-306, D-547, D-987, D-988, D-989. Of the other decisions listed in full I read the binding text in the index, not the rationale and *Verification*; those bearing on the change are D-289, D-293, D-297, D-342, D-350 and D-363. Of the headings alone, D-131 (which changes reset the streak) bears on copying and stayed unread. The invariants of the two parts I read through a filtered extract, not each whole. Guideline files not read whole: `guidelines/coding.md` was read in parts that together cover it; the kinds the change does not touch were not opened. The mockup `grupy.png` was not opened.

## Searches not found or unclear

The old values („Żywność i walka”, `foodAndCombat`, "six groups" of the pick, the group name „Program” as the name of a first group) were searched in every tracked file outside `.the-way`: no hits left.
