# Fix of the review of the return step, task samouczek

## Status

done with concerns

The two concerns:

1. Expected values changed in four further cases of `tests/view/hint-frame.test.mjs`, beside the one the handoff names (see "Choices", item 5).
2. In the measured layouts the character's name and „Zatrzymaj” are never both under the frame of hint 1 at once. With an earning loop the frame covers „Zatrzymaj” (and the resurrection line), and the name stands just above it. With no loop it covers the name. Each one is out of reach whenever it is covered.

## Files and commits

Range: `b6fd0e7de7e44438fe1ef927ed3f097232bb0318..4a4a861b7092beccbcbceae95823e90db0ed659f`

- `61a25ecc0a95be36aed18bea56db3b960b71b941` fix: the reach under a standing frame
- `4a4a861b7092beccbcbceae95823e90db0ed659f` docs: the clause of the styleguide on the focus a frame's „✕” takes

| File | Added | Removed |
|---|---|---|
| `src/browser/view/controls/react-hint.tsx` | 17 | 10 |
| `src/browser/view/maps-screen.tsx` | 3 | 2 |
| `tests/view/hint-frame.test.mjs` | 34 | 15 |
| `tests/view/hints-maps-screen.test.mjs` | 137 | 3 |
| `guidelines/styleguide-browser-view.md` | 4 | 4 |

## Findings

### I-1: fixed

How:

- `lay` in `react-hint.tsx` no longer skips the controls that stand before the stack in the document. Every control of the screen under a frame's box, outside the stacks and the window, is made `inert`.
- An element that holds the stack is skipped, so that no ancestor takes the „✕” with it. The old order test excluded ancestors without saying so.
- `CONTROLS` no longer matches an element that is no control and takes the focus from a script alone (`tabindex="-1"`). Hint 1 lies over the lower edge of the heading „Kto idzie”, and „Wejdź — wybierz postać” gives that heading the focus.
- `maps-screen.tsx` gives its owed focus through `focusClearOfHints`. Otherwise „Puść w pętlę”, with hint 1 brought back, would send the focus to an inert „Zatrzymaj” and it would fall to the page.
- The sentence of D-482 and its clause `tests:` are unchanged; the code now does what they say.
- The case of `hint-frame.test.mjs` the finding names now expects `["before", "under"]`; its title and `Breaks:` comment follow. Cause: the requirement, task *To do* 1, last paragraph. Its other expectations are unchanged.
- New cases: in `hints-maps-screen.test.mjs`, the reach under hint 1 on the real screen Mapy and the way back at „✕”; the focus after „Puść w pętlę”; the heading „Kto idzie” staying in reach. In `hint-frame.test.mjs`, an element holding the stack staying in reach.

Check that shows it: `node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs`, exit 0, now prints `PROBE frames=1 stackAfterName=true nameInert=true selectInert=true` (the review's run printed `nameInert=false`). The walk below shows it in the browser.

## Checks

Runs that failed first (each `npm test -- <file>`):

| Code state | File | Exit | What failed |
|---|---|---|---|
| tests written, code untouched | `tests/view/hint-frame.test.mjs` | 1 | the named case (12 pass, 1 fail) |
| tests written, code untouched | `tests/view/hints-maps-screen.test.mjs` | 1 | the reach case and the focus case (5 pass, 2 fail) |
| only the order line removed | `tests/view/hint-frame.test.mjs` | 1 | the holder case and four older cases (8 pass, 5 fail) |
| only the order line removed | `tests/view/hints-maps-screen.test.mjs` | 1 | the focus case (6 pass, 1 fail) |
| order line removed, holder line and owed focus added | `tests/view/hint-frame.test.mjs` | 1 | the four older cases (9 pass, 4 fail) |
| heading case first written | `tests/view/hints-maps-screen.test.mjs` | 0 | passed for the wrong reason: jsdom gives the focus to an inert element |
| heading case with a reach assertion, `CONTROLS` unchanged | `tests/view/hints-maps-screen.test.mjs` | 1 | "the heading is not taken out of reach" (7 pass, 1 fail) |
| holder line removed for a moment, then restored | `tests/view/hint-frame.test.mjs` | 1 | the holder case (12 pass, 1 fail) |

Final runs, one file at a time, all exit 0:

- `tests/view/hint-frame.test.mjs` (13 pass), `hints-maps-screen.test.mjs` (8), `hints-program-panel.test.mjs` (31), `hints-run-screen.test.mjs` (8), `maps-screen.test.mjs` (53), `rule-window.test.mjs` (11), `shared-controls.test.mjs` (78), `email-status.test.mjs` (3)
- `tests/invariants/test_application_build_kitchen_sink.py` (3), `tests/invariants/test_browser_view_focus_outline.py` (3)
- `tests/quality/test_function_and_file_size.py` (2), `tests/quality/test_quality_invariants.py` (8)
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- After a last edit of comments and of one `decision:` line in the two hint test files, run again: those two files, the two quality files and the foundation check, all exit 0.

Not run: the full gate and `npm test` with no file (the handoff); `check_instructions.py` on its own (no instruction file changed); StrykerJS (the testing guidelines give it for `simulation` alone).

## Walk in the running game

Chromium through `playwright-cli` 0.1.22 against `npm run local`, final code, at `https://127.0.0.1:50080`. A first look at Mapy with a loop was made at `https://127.0.0.1:58727`, on the code before the `CONTROLS` change; it was repeated on the final code. Boxes are top..bottom in px.

Mapy, computer layout, 1280 x 720, no touch:

| Case | Observed | Verdict |
|---|---|---|
| hint 1, no loop | frame 374.7..427.5; name 383.1..401.3 inert; heading „Kto idzie” 363.7..379.1 overlapped by 4.4 and reachable by script; „✕” in reach | ok |
| keyboard from „Wejdź — wybierz postać” | Enter: focus on the heading; Tab: „Zamknij podpowiedź”, list „Program:”, „Wejdź”; Shift+Tab from „✕” goes back to „Wejdź — wybierz postać” | ok |
| „✕” | focus on the list „Program:”, no `inert` left | ok |
| hints brought back, „Puść w pętlę”, „Puść mimo to” by keyboard | focus on „Zamknij podpowiedź” | ok |
| hint 1 with the loop | frame 401.5..454.3; „Zatrzymaj” 427.5..450.3 inert; name 383.1..401.3 above the frame, in reach; nothing covered in reach | ok |
| „✕” | no `inert` left; name and „Zatrzymaj” in reach | ok |

Mapy, phone layout, 360 x 740, touch:

| Case | Observed | Verdict |
|---|---|---|
| hint 1 with the loop | frame 1085.0..1169.6; „Zatrzymaj” 1117.6..1165.6 inert; name 1021.2..1069.2 above, in reach; no scroll to the side; „✕” 48 x 48 | ok |
| tap „✕”, tap „Zatrzymaj” | no `inert` left; the loop stops, focus on „Wejdź” | ok |
| hints brought back, no loop | frame 459.9..544.4; name 470.2..518.2 inert; heading 450.8..466.2 overlapped by 6.4, reachable by script | ok |
| tap „Wejdź — wybierz postać” | focus on the heading, at 451 of 740 px | ok |
| „Puść w pętlę”, then tap „Puść mimo to” | focus on „Zamknij podpowiedź”; the element at the middle of „Zatrzymaj” is the hint's text | ok |
| tap „✕” | focus on the list „Program:”, no `inert` left | ok |

Screen of a map run and the column of the program, both layouts: a first map run at 4x, read every 400 ms (computer: minute 0 to the death at about 243, with the rule window open for a stretch; phone: the start and minutes 0 to 105). Hints 2, 3, 4, 5, 6 and 8 stood, with the explanation of a value open and with the rule window open. In every sample: no element `inert` that no frame lies over (rows of the rule list under an open window left out, their reach is the window's), none overlapped by under 3 px, none `inert` that stands before a frame's place in the document, and no control covered by a frame still in reach (the contents of an open window left out). After the run ended: no frame, no `inert`.

Programy, phone layout, hint 7 in the window of a rule after the hints were brought back (state from `compose-state.mjs`): `inert` under the frame „Warunek: Zawsze”, „Eksploruj”, „Wędruj”; „+ reguła” and „+ dodaj grupę” under the window; nothing in the window's heading.

Console: no line `uncaught` or `saved-game-load` at the three points read (after Mapy in each layout and in the last session); the console of the computer map run session was not read.

Not checked in the browser: hint 7 at the band of discovery (not reached in the sampled runs); hint 7's window in the computer layout; Firefox, Edge and a real phone. No screenshot was shown to the human.

## Own-work check

Requirement most likely not met: "what the frame lies over is out of reach", for some control a frame covers, or its opposite, a control out of reach that no frame covers. Check: list in the browser, for each standing frame, every control it overlaps that is not `inert`, and every `inert` element it does not overlap. Showed: the only covered element left in reach is the heading „Kto idzie” on Mapy, which is no control (above); no uncovered element was taken out of reach.

## Choices

1. Reach by the box, whatever the document order. Rejected: qualifying D-482 to "what stands after it", which leaves the requirement unmet.
2. A script-only focus target stays in reach. Rejected: taking the heading out of reach and sending „Wejdź — wybierz postać” to the frame's „✕”; the player would land on „Zamknij podpowiedź”, Enter would close the hint, and the styleguide's rule of the screen Mapy says the button moves the focus to the heading. Cost if wrong: a few lines; as it stands, part of the heading's focus ring may lie under the frame (not looked at).
3. An element holding the stack is skipped explicitly. Rejected: relying on no such ancestor existing today. Cost if wrong: one line.
4. Every owed focus of Mapy goes through `focusClearOfHints`, which is a plain `focus()` for a control in reach. Rejected: a branch for „Zatrzymaj” alone.
5. Changed expectation outside the case the handoff names: the shared probe `before` lies at 120..160, under the frame of four more cases, which expected it in reach only by omitting it: "with a window over the frame…" (two assertions), "a control beside the frame and the close button of a later stack stay in reach", "a change of size of the area or of a frame is read in the next frame…", "a stack that counts in the next frame…". Each now lists `before` too; nothing else in them changed. It is the same expectation the handoff settles, with the same cause (*To do* 1, last paragraph). Rejected: moving the shared box of `before` above the frames so the old values hold, which changes inputs to keep values the requirement rules out; and returning `questions` for a point the handoff already answers for the same expectation. Cost if wrong: revert five expected lists.
6. One clause added to the styleguide rule „Hints of the tutorial”: „Zatrzymaj” on Mapy after „Puść w pętlę” among the cases where the focus goes to the „✕”. Edited directly: it applies the rule's existing meaning, and the skill `the-way-maintain-styleguide` leads a refinement, not a fix. Cost if wrong: revert commit `4a4a861b`.

## Reach beyond the dispatch

- `tests/view/hints-maps-screen.test.mjs` (whole), ranges of `tests/view/maps-screen.test.mjs`: where to put the screen cases and how a judging is stood in.
- `src/browser/view/maps-screen.tsx` and `map-card.tsx`, ranges of `rule-window.tsx`, `run-screen.tsx`, `styles.css`, `maps-screen.css`, `run-screen.css`: where each stack lies and who gives focus on Mapy.
- `.the-way/product-guidelines/styleguide/SKILL.md` (whole): whether the one-clause edit goes through it.
- `.claude/skills/loop2-play/compose-state.mjs`, `.playwright/*.json`: the inputs of the walk.
- The user's rule files on scripts and on git, which a hook of the session delivered.

## Working copies

- `.runs/fix-return/` (edit scripts, logs, composed states, walk scripts): removed.
- `.playwright-cli/` (snapshots, console logs, screenshots): removed. The browser is closed and both local starts were ended with `npm run local:stop`; the start's database under `.runs/local-start/` stays, as the play skill gives.
- No worktree or clone was made.
- Kept in `reports/`: `fix-return-probe-compose.mjs` (`node .runs/task-cycles/samouczek/reports/fix-return-probe-compose.mjs [loop]` after `npm run build`, prints the saved state), `fix-return-probe-reach.js` and `fix-return-probe-sample.js` (`playwright-cli --raw run-code --filename <file>` on the open game).

## Other places that state what changed

Searched with `git grep` over `src`, `tests`, `guidelines` and the foundation for the reach stated by document order ("after it", "after the stack", "controls after", the Polish forms) near hint, frame or reach; for D-482 lines on the reach; and for the focus given to „Zatrzymaj”.

- Changed: `react-hint.tsx` (module comment, comment of `CONTROLS`, comment of `lay` and the one inside it); `tests/view/hint-frame.test.mjs` (header, `Breaks:` and title of the named case); `maps-screen.tsx` (comment of the focus effect); `guidelines/styleguide-browser-view.md`, rule „Hints of the tutorial” (the cases of the focus).
- Read and left, as they hold: D-482 (fourth paragraph and *Verification*) in `foundations/decisions.md`; the reach sentence of the same styleguide rule; the rules „Focus does not fall to the page” and „The screen Mapy” of the styleguide; the comment of `useCoverBelow` in `rule-window.tsx`; the comment of `WhoHint` and of `.maps-who-program > .hint-place` in `maps-screen.css`; the cases of `tests/view/maps-screen.test.mjs` on the focus to „Zatrzymaj”, which mount no tracker of hints.

## Defects left uncorrected

- `src/browser/maps-screen.css`, rule `.maps-who-program > .hint-place`: with no earning loop the frame of hint 1 reaches over the lower edge of the heading „Kto idzie” (4.4 px at 1280 x 720, 6.4 px at 360 px), while the styleguide places it on the first character's name and lines.
- `tests/view/hints-maps-screen.test.mjs`, header comment, lines 5 and 6: "These cases fail until the screen takes the tracker (Slice 14)" is stale and points at a slice of the plan.

## Problems as observed

- jsdom does not apply `inert` to focus: `focus()` on an inert element succeeds there, so a test of a lost focus has to read the attribute (seen with the first form of the heading case).

## Unread material

none

## Searches not found or unclear

- The handoff names one case of `tests/view/hint-frame.test.mjs` whose expectation the requirement settles otherwise; four more cases of the file rest on the same expectation.
- The handoff's walk names "the name and „Zatrzymaj” of an earning loop under it"; in the real layouts the frame does not cover both at once.
