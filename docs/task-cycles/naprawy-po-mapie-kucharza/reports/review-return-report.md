PASS bc692d0a220d76a3196f15123dacc5836766b09d

Review of the return step, `b6d34f87e..bc692d0a2`, and, under its own heading, of the decisions the review of the whole change left unread, against `b287155ad..bc692d0a2`.

## Findings of the return step

### Critical

None.

### Important

None.

### Minor

**R1 (outside the task: the words stand so on the base). Two parts of D-131 and its lines `decision:` do not agree.**

- `foundations/decisions.md`, D-131, *Verification*, still lists "what cold and hunger leave of the beaten attacks" as unchecked. For cold a test holds it: `tests/sim/completion.test.mjs`, "an actual program edit resets the streak and defeated attacks; cold loss keeps defeated attacks", with its line `decision: D-131 "A map run starts with zero beaten attacks, …"` and one beaten attack staying 1. Only hunger is unchecked.
- `tests/sim/fed.test.mjs`, "the character's loss of health leaves the count of the fed", holds the sentence that a game minute with health lost leaves that count, but carries no line `decision:`. The line stands only at the test of a minute of a fight, which checks another part of the sentence.
- Why it matters: a reader of the field takes a checked part for unchecked, and the search by `decision:` misses a test. No behaviour is at stake. The return step edited this field without touching these words.

## What was checked in the return step

- **D-302**, `none`: right. All four sentences are held: the plain one in `program-panel.test.mjs` and `rule-editing.test.mjs`, the order and those fed in `rule-editing.test.mjs`, extraction in `extraction-words.test.mjs`. The plain sentence is compared as the whole text of the note, so no word of the firing counts can stand there. With the branch of those fed taken out of the built code, exactly the two new cases fail.
- **D-131**, the count of those fed at a discard taken off the unchecked part and off both examples: right. With the zeroing of that count taken out, exactly the case of a change and a switch and the case of a discard fail. The beaten attacks at a switch and at a discard rightly stay listed: the tests that name them start from 0 and could not see the fault.
- **D-396**, the description of the tests removed, the unchecked part named: right. I compared the binding sentences with the tests that carry `decision: D-396`: the two layouts at 1280 px, no scroll of the page or of a frame, no text over its frame, 48 px of touch and the area that takes it are held on the measured screens. The five parts named as unchecked have no test. The parts of the old description I looked up (the row and the header with no button, the name in a cell of a pick, the mark of D-305, the run controls) have tests.
- **The added line** in `tests/browser/screen-layout.test.mjs`: the quotation stands in the entry, and the test holds it. The probe below makes a frame of the program scroll sideways while the page does not, and the test fails with `framesThatScrollToTheSide`. The two exceptions the sentence names are the two in `ALLOWED`.
- **M1** of the review of the whole change is fixed in both places. No binding sentence changed in this range, so no mark is due. No invariant test changed.
- The pair of examples of D-396 kept whole: accepted. Some examples speak of parts that are measured, but each still tells a right from a wrong layout in a state no test measures.
- The author's judgment that the step alters nothing a user sees agrees with the diff: a decision log and one comment.

## Decisions the review of the whole change did not read

**What I read.** I wrote the index as that review did: the sections "Rule panel and the signs of a rule" and "Tutorial", the parts `simulation` and `browser-view`, and the five decisions the task names. It lists 39 decisions in full and 544 by heading. That review counted 50 and 533, since it added the decisions that the changed tests cite; the sum is the same.

- All 39 were read in the index with every binding sentence, the whole section of the rule panel among them (17 decisions). In that section no decision follows D-1111; after it the index holds D-1097 and the tutorial, which I read too.
- All 544 headings were read, to the end of the list.
- Read whole, 17: D-302, D-131, D-396, D-1097, D-318, D-532, D-395, D-931, D-421, D-501, D-1040, D-1070, D-244, D-992, D-1091, D-407, D-720.
- Read without *Rationale* and *Rejected*, 26: D-536, D-1090, D-136, D-341, D-348, D-515, D-75, D-88, D-84, D-78, D-351, D-425, D-479, D-276, D-1004, D-1008, D-380, D-1026, D-164, D-1147, D-1095, D-265, D-43, D-482, D-529, D-519.

**Result: no blocking finding.** Those nearest to the change:

- D-318 and D-720 (where the character goes): `withNoPlace` keeps each place as before, so the change departs from neither.
- D-244, D-992, D-1026 (who makes a waited thing): the removed condition refused nothing that `campProgramFor` does not already cut.
- D-1091, D-479, D-341, D-348: the portion, its event and the loss of the streak keep their conditions and their order.
- D-532 and D-407: the mark that a hint scrolls the page is no memory the view draws the game from.
- D-395: `tutorial-reach.ts` imports no screen. D-1040 is kept: `programs.ts` now imports `fed.ts`, and `fed.ts` imports neither it nor `run.ts`.
- D-931: the styleguide has 144 719 characters of the 170 000 allowed.

### Minor finding of the whole change

**W1 (within the task, point 4; slice 2). The scroll a window of the tutorial makes is still taken for the player's.**

- Place: `src/browser/view/controls/react-tutorial-window.tsx:128`, `if (by !== 0) window.scrollTo({ top: window.scrollY + by });` in `makeRoomFor`. Only the step scrolls through `scrollPageForHint`.
- What is wrong: by D-482 a window is a hint of the tutorial as a step is. The styleguide now says that a scroll by „podpowiedź samouczka” leaves the sheet open, and the comment of `over-screen.tsx` says "save the scroll a hint of the tutorial makes". A sheet that stands under such a window would close at its scroll.
- Why Minor: this scroll comes only when a button of the window takes the focus from the keyboard while a long sentence of a loss leaves less room than the button needs. With a sheet open too, that takes a keyboard in the phone layout and three rare things at once, and the player loses only an open sheet.
- Way out: scroll there through `scrollPageForHint`, or say "a step" in place of a hint in the styleguide and in the comment.
- Evidence: reading of the code; not reproduced in a browser.

## Declined to judge

- A sheet left open under a step of a first visit stays in the reach of a touch, though D-482 and D-529 put everything under such a step out of reach: the parts taken out of reach are the menu bar and the block of the screens (`page-places.ts:224`), and the sheet is drawn in the body, outside both. Outside the task: the same state stood on the base wherever the step scrolled nothing, and point 4 itself asks that the sheet stay. The change makes it more frequent, since the scroll no longer closes the sheet. Read in the code, not tried in a browser. Worth a sentence to the human beside the note of the review of the whole change on the sheet „Autorzy grafiki”.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given; tree clean before and after |
| `node --test --test-concurrency=2` on `tests/view/rule-editing`, `tests/view/program-panel`, `tests/view/extraction-words`, `tests/sim/fed` (`.test.mjs`) | 108 pass, 0 fail |
| Probe A: in the built `dist/browser/view/rule-editing.js`, `solving?.fedStreak !== undefined` replaced with `false`; `tests/view/rule-editing.test.mjs` | 2 fail, the two cases of those fed |
| Probe B: in the built `dist/browser/sim/fed.js`, `return { ...run, fedStreak: 0 }` replaced with `return run`; `tests/sim/fed.test.mjs` | 2 fail, the change with the switch, and the discard |
| `node --test --test-concurrency=1 --test-name-pattern="^program fits the phone layout" tests/browser/screen-layout.test.mjs`, headless Chromium, 15 GB free | pass |
| Probe C: the same test with `.rule-list { overflow-x: auto; }` and `.rule-list::after { content: ""; display: block; width: 600px; height: 1px; }` added to the built `dist/public/program-panel.css` | fails: `framesThatScrollToTheSide: div.rule-list … content 600 > frame 318` |
| `npx --no-install eslint` and `prettier --check` on `tests/browser/screen-layout.test.mjs` | exit 0 each (I1 of the review of the whole change is gone) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 152 info |

The tests ran on a copy of the `dist` already built in the worktree; the range changes no source, so I did not build anew.

Not run: the full test run on this head. The latest GitHub run listed for the branch is 52705506512, which failed on the earlier head `3bba6534e`; none is listed for `bc692d0a2`. `tests/quality` was not run either; the limits leave both to the orchestrator. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, the sections on the fields and "Verification": to judge the three fields.
- `.the-way/elements/common/way_of_working.md`, "Reading the foundation", and `.the-way/task-cycle/review/whole_change.md`: to select as the review of the whole change did.
- `.claude/skills/loop2-play/phone-measure.js`: what the measure of D-396 holds.
- `tests/sim/completion.test.mjs`, `copy-actions.test.mjs`, `encounters.test.mjs`, `tests/view/rule-drag.test.mjs`, `rule-editor.test.mjs`, `condition-window.test.mjs`: the parts of D-131 and D-396.
- `src/browser/view/controls/react-tutorial-window.tsx`, `tutorial-reach.ts`, `over-screen.tsx`, `tutorial-layer.tsx`, `page-places.ts`: W1 and the line of Declined to judge.

## Working copies

`.runs/review-return/`, with the index of decisions and, in `head/`, a worktree of the head with a copy of `dist`: removed with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains.

## Unread material

- *Rationale* and *Rejected* of the 26 decisions named above.
- No guideline file was read whole; the dispatch names none for this review, and the review of the whole change read them.

## Searches not found or unclear

- The dispatch speaks of decisions of the rule panel "after D-1111". Its section holds none after it, so I read the whole section and what follows it in the index.
