# Report: correction 1 after the blocked request

**Status:** done

Head 581a45c1 (from 7764ccdf), tree clean.

## The remarks, as made

- **Remark 1 (F1).** Done. The change of `nextShared` that held the advice is taken back: `src/browser/view/tutorial-shared.ts` and `src/browser/view/program-panel.tsx` stand as before cc175d1a (the report of the panel holds no `place` and no `groups`), and its test file `tests/view/tutorial-shared-held.test.mjs` is deleted. The other fixes stay. New case in `tests/view/program-panel-advice.test.mjs`, "the step's text names the condition of the rule it marks, also once the first group folds": seen failing before the revert, passing after. The smaller flaw returns, as the remark says: the advice moves to another fitting group with that group's own text, for example when the first one folds. The second case of F1 (a held advice kept after a drag) goes with the revert.
- **Remark 2 (F2).** Done. `tests/browser/screen-layout.test.mjs`: the unused import `programOf` dropped, the page read through `row.ownerDocument`. ESLint and Prettier over the 53 code files the branch changes against 6f6a61a5 exit 0.
- **Remark 3 (F3).** Done. Rationale of D-93 in `foundations/decisions.md` now reads "...stays silent for a whole map run, and a mark with an explanation says why only where D-305 is certain of the cause." Binding sentences unchanged; no new entry. In one sentence, in English: the count shows a dead rule, and the mark explains only a certain cause. In Polish: licznik pokazuje martwą regułę, a znak wyjaśnia przyczynę tylko wtedy, gdy gra jest jej pewna.
- **f1 (Minor).** Done. The layout test no longer cites D-811 for the cause staying in sight: the number is gone from the comment over `far`, and the line `decision: D-811` is gone from that test, which held nothing of the sentence. No decision states that the cause stays in sight; the test now cites none.
- **Remark 5.** Done, verdicts below. No fault of this change found.
- Remarks 4, 6 and 7: not mine.

## The walk (remark 5)

Where: the local game (`scripts/local-start.mjs`, HTTPS, a database of its own), headless Chromium of the pinned `playwright-core`, one browser at a time, Windows 11; computer 1280 x 720 and phone 360 x 740 with touch and tap. Free memory at each start 6.7 to 8.4 GB, with a bounded wait for 6 GB in the script. States composed with the simulation functions and sent by the ordinary save request; every hint but the advice marked as shown for (a), (b), (d).

| Case | Verdict | What was seen |
|---|---|---|
| (a) three at the start, editing closed | pass | no step on entry; after "Gotowe": "Trzy pierwsze reguły ... „Temperatura poniżej 36,5 °C” ... nad nią grupę", lit at rule 1 |
| (a) three at the end, editing closed | pass | "Trzy ostatnie reguły ... „Temperatura poniżej 35 °C” ... pod nią grupę", lit at rule 2, the first of the three |
| (a), added: two fitting groups, the first folded (F1's way) | pass | the step moves to rule 2.1 and names its own „Temperatura poniżej 34 °C” |
| (b) rules A, A, B, A; the last A dragged above B | pass | order 1, 2, 4, 3; no step after 3 s, nor after leaving to Siedziba and entering again |
| (c) mark standing, "Pełna garść" bought in the paused run, then "Zakończ" | pass | mark stays in the going run (D-200); none on Programy afterwards |
| (c) the same, the run ended by a death | pass | mark stays after the purchase; after the death, the end window closed, none beside the run's rules; none on Programy after "Zakończ" |
| (c) another character takes the program | pass | Ala's mark on Programy; Bob sent with the program: none in his run, none on Programy during it or after his "Zakończ" |
| (d) the first case of (a) on Programy at 360 px | pass | the same advice at rule 1, the step readable with "Rozumiem" in sight (screenshot looked at, not shown) |

Not checked: the finger drag of (b) in the phone layout (the case was walked with the mouse; the handoff's 360 px case is (a) only). Script: `reports/correction-1-walk.test.mjs`; to run it, copy it to `.runs/correction-1/walk.test.mjs` and run `node --test --test-concurrency=1` on it after a build.

## Files and commits

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 1 | 1 |
| `src/browser/view/program-panel.tsx` | 2 | 8 |
| `src/browser/view/tutorial-shared.ts` | 6 | 18 |
| `tests/browser/screen-layout.test.mjs` | 2 | 4 |
| `tests/view/program-panel-advice.test.mjs` | 37 | 0 |
| `tests/view/tutorial-shared-held.test.mjs` | 0 | 66 |

- 9bd3f2ad test: compare the condition in the text of the advice with the marked rule's (failing)
- 25ab4fad fix: take back the holding of the advice, so that its text names the group its step stands at (D-810)
- 3b9fca08 docs: say in the rationale of D-93 that the mark explains only a certain cause
- 581a45c1 test: drop an unused import and a citation of D-811 from the layout test

## Checks

| Command | Exit |
|---|---|
| `node scripts/build.mjs` (heavy queue) | 0 |
| `node --test tests/view/program-panel-advice.test.mjs`, before the revert | 1: "the step at rule 20, „Zapas poniżej 7 szt. · Patyk”, says: ... „Zapas poniżej 5 szt. · Patyk” ..." |
| `node --test --test-concurrency=3` on program-panel-advice, tutorial-shared-condition, tutorial-tracker, shared-condition-words, sim/shared-condition, rule-fault-both, after | 0, 57 pass |
| `node --test tests/browser/screen-layout.test.mjs` | 0, 27 pass, 37 s |
| `npx eslint` on the changed code files against 6f6a61a5 | 0 |
| `npx prettier --check` on the same | 0 |
| `node scripts/build.mjs --check` (heavy queue) | 0 |
| `foundation_check.py` | 0, 0 errors |
| `check_instructions.py` | 0 |

A run of the three tutorial and panel test files made on the unreverted code (the revert command had been stopped by a session hook before it ran) exited 1 with 27 pass and 1 fail, the new case; the same files after the revert exited 0 with 28 pass.

Not run: `npm test` (limit of the cycle), `tests/quality` and `tests/invariants`; CI on the request is the gate. No `progression` (remark 4, not mine). The walk script's first runs of (c) exited 1 on wrong selectors of the script (the tree of skills is opened by its labelled button), and its first death run read the marks under the end window, which hides the run; the verdicts above are from the corrected runs.

## Own-work check

Requirement most likely unmet: task, point 6 and remark 1, the text of the advice belongs to the rule the step stands at. Check: the new case, and the folded-group walk in the browser. Both pass.

## Choices

- The new case takes the panel's reports through `nextShared` and words them with `sharedConditionAdvice`, on jsdom. Rejected: driving the real store's tracker from the panel test. Cost if wrong: a later change that holds the advice in the tracker outside `nextShared` would pass the case.
- The walk ran as a `playwright-core` script on the helpers of the browser tests, not through Playwright CLI: the composed states and eight cases in one run. Cost if wrong: nil for the product.

## Reaches beyond the dispatch

- D-93, D-305, D-810, D-525 (heading and verification), D-811 as quoted by the test: to word the rationale and check the citation.
- Sources and test helpers for the walk (`fault-marks.ts`, `rule-faults.ts`, `shared-condition.ts`, `tests/browser/local-game.mjs`, `tests/sim/fault-marks-fixture.mjs`): to compose states.

## Working copies

`.runs/correction-1/` (walk script, logs, screenshots) and `.runs/build.log`, `red.log`, `green.log`, `fc.log`, `d93.txt` under the worktree; all removed. The walk script is kept beside this report. The local game starts removed their own directories under `.runs/local-start/`.

## Other places that state what changed

Searched: `nextShared`, `SharedHeld`, "waits for its group" over `src`, `tests`, `guidelines`, `foundations`; "one sign", "only sign", "jedyny znak", "jedynym znakiem" for the sentence of D-93. Found no other place that states the holding of the advice or the old sentence. Changed: nothing beyond the files above.

## Defects left uncorrected

Both from the last review, not among my remarks:

- `tests/sim/saved-game.test.mjs:694`, the test "a document of another version is refused as version, whatever its game holds" still lacks the line that was cut from it (m9 of the review; I did not establish which line).
- `tests/sim/saved-game.test.mjs:696-699` says "28 is the current version" and its list ends at 27 (m10, the fourth place).

## Unread material

D-525: the long lines of its binding sentences and rationale were not read (search output omitted them). `elements/decisions/examples.md` of the-way and the entries it names were not read.

## Searches not found or unclear

None.
