FAIL 19d2df14c69ed6071aaf0d93385d5c0a6060afd7

# Review of the whole change, `5e4e7628a..19d2df14c`

Two blocking findings. Both are parts of binding sentences this change writes that no test holds and *Verification* does not name. I found no fault in how the product behaves. Both can be closed with tests alone.

## Findings

### Critical

none

### Important

**I-1. D-1193: two new parts of the sentence have no test, and one line `decision:` points at a test that does not hold its sentence.** Blocking, within the task. Comes from no slice (there is no plan); commit `7ab1b242f`.

- Place: `foundations/decisions.md`, D-1193; `src/browser/view/controls/react-tutorial-step.tsx`, `topCover`; `tests/view/tutorial-step.test.mjs:1099` and `:1265`.
- What is wrong:
  - "In both layouts that row lies so over an element that stands after it in the page." Only a page 360 px wide is tested. The computer layout is the new part, since a bar of tabs counts on a phone alone.
  - "a bar of tabs that sticks ... there to the foot of the row of a journey that waits ... takes it to the foot of the bar". No test puts the row and a bar of tabs over one element, so nothing holds that the two heights add up. `tests/view/journey-links.test.mjs` holds only the style `top` of the bar.
  - The line `decision: D-1193 "In both layouts that row lies so ..."` at `tests/view/tutorial-step.test.mjs:1099` stands at the test of the bar of tabs, which has no row of a journey in it.
  - *Verification* of D-1193 names other unchecked parts and neither of these.
- Evidence, in a copy of the head with the built file changed, running `tutorial-step`, `tutorial-step-place` and `journey-links`:
  - the row counted only where `phoneLayout()` holds: exit 0, 66 pass, 0 fail;
  - `Math.max(row, bar)` in place of their sum: exit 0, 66 pass, 0 fail.
- Why it matters: on a computer a step could leave its element under the row, and on a phone under the bar of tabs, with every test green.
- Fix: one case at a computer's width; one on a phone with the row and the bar together, whose scroll leaves room for both heights; take the wrong `decision:` line off the test of the bar.

**I-2. D-283: "and neither the player nor a discovery had" has no test for the discovery.** Blocking, within the task. Comes from no slice; commit `fd658d37c`.

- Place: `foundations/decisions.md`, D-283 (*Verification*: `none`); `src/browser/view/run-screen-state.ts`, `goesOn`; `tests/view/journey-screen.test.mjs:282` and following.
- What is wrong: the test of the question and the animation runs each case on a journey that goes and on one the player paused. No case starts from a journey that stands at a discovery. Both tests with this `decision:` line quote the whole sentence.
- Evidence: in the copy, `goesOn` was changed to count a journey standing at a discovery as going on. `journey-screen`, `journey-links`, `run-screen-state` and `journey-hints`: exit 0, 63 pass, 0 fail.
- Why it matters: with that fault, a player who opens the question or the animation at a discovery and leaves sets the journey going and loses the sign of the discovery without „Wznów”. This breaks D-1550 and D-1472. The code at the head does it right: it reads the pause, which a discovery sets.
- Fix: a third starting state in that test, paused with a discovery; after leaving, the journey is still paused and its discovery still stands.

### Minor

**M-1. `guidelines/coding-browser-module.md`, "Pasek menu w Reactcie", no longer describes the boundary of the menu bar.** Within the task. It says `createMenuBar` returns `element`, `update(props)` and `dispose()`. It now returns `sign` too, which `createPagePlaces` puts first in `main` (`src/browser/view/menu-bar.tsx`, `src/browser/view/page-places.ts`). One sentence closes it.

**M-2. D-250: *Verification* says "No invariant and no test checks a stop at a discovery or the screen after an end", with no word that this concerns earning loops and the camp alone.** Within the task. The new test "a discovery, a pause and an end stop the outing they fell in and not the other" checks both stops for a map run and a journey. The examples below the sentence show what is meant, so it misleads little.

**M-3. D-1472: the sign after a return is tested for its text, not for going away at „Restart” and „Zakończ”.** Within the task. The author's report names it, *Verification* does not. The discovery and the death are tested with the buttons, and the code path of a return is that of a death, so one more row in the table of that test is enough.

**M-4. `.claude/skills/loop2-play/SKILL.md` and its copy, step 3 "Read its sign": one line runs far past the width of the text around it** ("bar of tabs on a phone, stands under it. They stand until ..."), and "They" stands after two sentences about the row. Within the task.

**M-5. Outside the task: on the screen Postać, tab „Umiejętności”, „Kup” and „Cofnij” of the travelling character are inactive while the journey goes, with no reason given.** `purchaseOpen` (`src/browser/sim/skills.ts`) refuses as D-200 settles. Until this change the journey was always paused on that screen, so the state could not be met. The sentence there (D-287, `src/browser/view/character-trees.tsx:220`) says when a bought rank acts, not that „Pauza” opens the purchase. The author raised it and I agree with the proposal: a small later task, since the words are a decision's text that no row of the task covers.

## The change against the task

- **To do 1–8:** met in code. Checked by reading and by the tests named in the author's reports: both outings pass in one reading; each stops alone; the question and the animation let the journey go on leaving, also after „Rozumiem”; the sign has five texts with their roles; an end goes before a discovery; the row sticks and what else sticks stands under it; the scene is drawn anew on entry; one save follows a reading; the 30-second save runs while either passes.
- **Settlements 1–6 and the projected entry:** written. D-1550 holds the projected text word for word. Row 2 is met by a row of its own under the bar, which the cycle chose and D-1472 says.
- **Where the two agents' work meets:** the sign reads the state the clock leaves, and the registry tells the page after each result, off the journey's screen too. The step and the window of the tutorial watch the row come and leave. I found no collision.
- **Changed order, loops before the map run:** required by To do 2. The changed expectation in `tests/view/clock.test.mjs` and the sentence taken out of D-242 follow row 4.
- **Removed test** "an ended journey keeps its way back, with the minute it ended at": To do 5 changes that text, and new cases hold the way back.
- **Changed invariant tests:** none.
- **Reserved choice:** none taken. **Code made for a test:** none found.
- **Trust boundary:** `src/browser/view/screen-address.ts` is one in the part map. The change touches only the making of a link's text, not the reading of an address.
- **Author's claim** that events of one outing reach the other's fight without effect: confirmed in `followFight`. Events are read only at the first sight of a fight, and the clock has already followed a new fight with its own events.
- **Own-work check of the sign author** (nothing stuck at the top is covered): fits the weakest place. My search of every `position: sticky` and `position: fixed` in `src/browser/*.css` found nothing it missed.
- **Walk:** the behaviour author made none and says so; the sign author lists what was not looked at, with reasons. The cases of both lists are still open for the later walk.
- **Structure:** no function or file over a threshold. The largest growths are `menu-bar.tsx` 514 to 582 lines, `styles.css` 2603 to 2654 and `react-tutorial-step.tsx` 871 to 914. `resumeHeld` merges a repeated act. No code was moved because of a threshold except the helper `endIn` in `tutorial-tracker.ts`, which stands with the memory it changes. I found no code left without a user.

## Declined to judge

- M-5 above: outside the task, since D-287 and D-200 settle it and no row changes them.
- Smoothness with a map at 16× beside a journey: a requirement of the task, but it needs the running game, which the handoff leaves to the later walk.
- The look of the row and the screenshots in the request: the walk's and the human's, as the acceptance criteria say.

## Parts neither checked nor named

- D-1193: "In both layouts that row lies so over an element that stands after it in the page", for the computer layout (I-1).
- D-1193: the foot of a bar of tabs that stands under the row, as the place a scroll takes the element to (I-1).
- D-283: "nor a discovery had" (I-2).
- D-1472: the last three stand until „Restart” or „Zakończ”, for a return (M-3; graded Minor, since a death holds the same path).

## Checks the product gives this review

- Mutation testing with StrykerJS (`guidelines/testing.md`, "Mutation testing"), due where a change touches the rules of the game in `simulation`: not run, not due. The range changes no file of `src/browser/sim/`.
- The source of each expected value, and whether a correct change could break an assertion: done by reading; no finding.
- Changed and removed tests have a cause in a requirement: done; above.
- The condition of return of each category "Not tested on purpose": done. The change repairs no fault that only a browser shows, so no new browser test is due.
- Comments against `### Comments` and the rule of size of `guidelines/coding.md`: done; no finding.

## Checks I ran

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `git -C .the-way rev-parse HEAD` against the gitlink | the same commit |
| `python -B .the-way/task-cycle/change_file_sizes.py 5e4e7628a 19d2df14c` | 40 files, +1006 lines |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py`, through the queue, in the reviewed worktree and not in a separate one | exit 0, 2 tests, 55 s |
| `node --test --test-concurrency=2` on `tutorial-step` and `journey-screen`, in the copy, unchanged | exit 0, 61 pass |
| the three broken versions of I-1 and I-2, in the copy | exit 0 each: no test caught them |
| comparison of the two copies of `loop2-play` | identical |

The copy used the `dist/` already built in the worktree; I did not build it anew. 50 GB of disk were free before the tests; I did not read free memory.

Not run: the full gate, whole `tests/sim` and `tests/view`, `tests/browser` and `tests/invariants` (limits of the handoff; CI runs them on this head, and I have not seen its result). No browser (handoff).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none: the review of the whole change selects for itself.

## Working copies

`.runs/review-whole/`, with a copy of the head's files and `dist/`: removed. `git status` of the worktree is clean.

## Unread material

Decisions of the index read whole: 10 (D-21, D-118, D-212, D-240, D-242, D-250, D-283, D-287, D-1472, D-1193), and D-1550 whole in the diff. Of the written index of the selection (1722 lines) I read the lines that name a journey or the resurrection and the headings of its first part, not the whole.

Decisions that bear on the change and were read in part: D-200, D-207, D-280, D-518, D-529, D-830, D-1470, D-1471, D-1474 (binding sentences; long lines cut). Of the decisions the task names, D-122, D-173, D-190, D-322, D-339, D-368 and D-482 were read only in the task's quotation or the index.

Guideline files not read whole:
- `guidelines/styleguide-browser-view.md`: the changed passages and the start of the section on the menu bar;
- `guidelines/coding-browser-module.md`: all but the rows of its table of files;
- `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md` and `guidelines/coding-content-data.md`: not read, since no file of their kinds changed.

`guidelines/testing.md` and `guidelines/coding.md` were read whole; the last lines of the list "Where in code" of each were read after the first version of this report, and changed no finding. The glossary was not read.

## Searches not found or unclear

none
